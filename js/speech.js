/* ===========================================================
   句读 · speech — 朗读引擎（Web Speech API + 在线兜底）
   自动挑选「在线自然音色」，支持美音／英音、男声／女声、语速
   接口做成可替换：日后接云端 TTS 只需替换 Speech.speak

   【关键设计】全局播放序号 seq：
   - 每次 stop() 时 seq++
   - 所有 utter / speakSequence / speakRepeated 内部都检查 mySeq === seq
   - 不等则立即终止，彻底解决"声音叠加 / 混音 / 好几句同时响"
   =========================================================== */

(function () {
  var synth = window.speechSynthesis || null;
  var all = [];
  var ready = false;
  var waiters = [];

  /* 运行环境：移动端（尤其 iOS）对 speechSynthesis 有严格限制 */
  var UA = navigator.userAgent || "";
  var isIOS = /iPad|iPhone|iPod/.test(UA) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isMobile = isIOS || /Android|Mobile|Silk/i.test(UA);
  var isAndroid = /Android/i.test(UA);
  var lastError = "";
  var everStarted = false;
  var speaking = false;   /* 当前是否正在播放（用于判断是否允许打断） */
  var suppressed = false; /* 全局静音锁：stop() 后短时间内拒绝所有新播放，防止链式回调漏网 */
  var suppressTimer = null;

  /* ========== 全局播放序号：核心防叠加机制 ========== */
  var seq = 0;
  function nextSeq() { seq++; return seq; }
  function currentSeq() { return seq; }

  var MALE = ["guy", "ryan", "andrew", "brian", "christopher", "eric", "roger", "steffan", "david",
    "mark", "james", "thomas", "alex", "daniel", "fred", "aaron", "arthur", "liam", "george",
    "oliver", "tom", "male"];
  var FEMALE = ["aria", "jenny", "michelle", "ana", "emma", "ava", "sonia", "libby", "clara",
    "natasha", "zira", "hazel", "susan", "samantha", "karen", "serena", "joanna", "amy",
    "olivia", "female", "google us english", "google uk english female"];

  function loadVoices() {
    if (!synth) return;
    var v = synth.getVoices() || [];
    all = v.filter(function (x) { return /^en(-|_|$)/i.test(x.lang || ""); });
    if (all.length) {
      ready = true;
      waiters.splice(0).forEach(function (fn) { fn(all); });
    }
  }

  if (synth) {
    loadVoices();
    synth.addEventListener && synth.addEventListener("voiceschanged", loadVoices);
    synth.onvoiceschanged = loadVoices;
    setTimeout(loadVoices, 120);
    setTimeout(loadVoices, 600);
    setTimeout(loadVoices, 1600);
  }

  function whenReady(cb) {
    if (ready && all.length) return cb(all);
    waiters.push(cb);
    setTimeout(function () { if (all.length) cb(all); }, 1800);
  }

  function genderOf(v) {
    var n = (v.name || "").toLowerCase();
    for (var i = 0; i < FEMALE.length; i++) if (n.indexOf(FEMALE[i]) > -1) return "female";
    for (var j = 0; j < MALE.length; j++) if (n.indexOf(MALE[j]) > -1) return "male";
    return "unknown";
  }

  /* -----------------------------------------------------------
     音质分级：这是「听起来机械」的根因所在
     系统老音色（David / Zira / Hazel）非常机械，必须让位给
     真人音色（Natural / Neural）、Google 网络音色和在线音色。
     ----------------------------------------------------------- */
  var BAD = /novelty|whisper|bells|bubbles|boing|zarvox|trinoids|albert|bad news|good news|jester|organ|superstar|wobble|bahh|cellos/i;

  function qualityOf(v) {
    var n = (v.name || "").toLowerCase();
    if (BAD.test(n)) return { score: -120, tier: "bad", label: "不适合朗读" };
    if (/natural|neural/.test(n)) return { score: 100, tier: "natural", label: "真人音色" };
    if (/premium|enhanced|siri/.test(n)) return { score: 85, tier: "enhanced", label: "增强音色" };
    if (/^google\b|google (us|uk|au|in)/.test(n)) return { score: 75, tier: "google", label: "网络音色" };
    if (/online/.test(n)) return { score: 65, tier: "online", label: "在线音色" };
    if (v.localService === false) return { score: 50, tier: "network", label: "网络音色" };
    if (/compact/.test(n)) return { score: -25, tier: "compact", label: "精简音色" };
    return { score: 12, tier: "local", label: "系统音色" };
  }

  function accentOf(v) {
    var l = (v.lang || "").toLowerCase().replace("_", "-");
    if (l.indexOf("en-gb") === 0) return "uk";
    if (l.indexOf("en-us") === 0) return "us";
    return "other";
  }

  function score(v, opt) {
    var q = qualityOf(v);
    var s = q.score * 10;                       /* 音质决定一切 */

    var a = accentOf(v);
    var want = opt.accent === "uk" ? "uk" : "us";
    if (a === want) s += 45;
    else if (a === "other") s += 4;
    else s -= 40;

    var g = genderOf(v);
    if (g === opt.gender) s += 18;
    else if (g === "unknown") s += 0;
    else s -= 10;

    /* 关掉「优先自然音色」时，只在本地音色里挑（离线可用） */
    if (window.Store && window.Store.state.settings.preferHuman === false) {
      s += v.localService ? 140 : -140;
    }

    return s;
  }

  function byURI(uri) {
    for (var i = 0; i < all.length; i++) {
      if (all[i].voiceURI === uri || all[i].name === uri) return all[i];
    }
    return null;
  }

  function pick(opt) {
    if (!all.length) return null;
    var forced = opt.voiceURI || (window.Store ? window.Store.state.settings.voiceURI : "");
    if (forced) {
      var f = byURI(forced);
      if (f) return f;
    }
    var best = null, bestScore = -1e9;
    for (var i = 0; i < all.length; i++) {
      var sc = score(all[i], opt);
      if (sc > bestScore) { bestScore = sc; best = all[i]; }
    }
    return best;
  }

  /* 给设置面板用的音色清单 */
  function listVoices() {
    var opt = {
      accent: window.Store ? window.Store.state.settings.accent : "us",
      gender: window.Store ? window.Store.state.settings.gender : "male"
    };
    var best = pick(opt);
    return all.map(function (v) {
      var q = qualityOf(v);
      return {
        uri: v.voiceURI,
        name: v.name,
        lang: v.lang,
        accent: accentOf(v),
        gender: genderOf(v),
        tier: q.tier,
        tierLabel: q.label,
        score: score(v, opt),
        isBest: best && best.voiceURI === v.voiceURI
      };
    }).sort(function (a, b) { return b.score - a.score; });
  }

  /* 当前环境最高音质等级 */
  function qualityLevel() {
    var opt = {
      accent: window.Store ? window.Store.state.settings.accent : "us",
      gender: window.Store ? window.Store.state.settings.gender : "male"
    };
    var v = pick(opt);
    if (!v) return { tier: "none", label: "未检测到英文音色", natural: false, voice: null };
    var q = qualityOf(v);
    return {
      tier: q.tier, label: q.label, voice: v.name,
      natural: q.tier === "natural" || q.tier === "enhanced" || q.tier === "google" || q.tier === "online" || q.tier === "network"
    };
  }

  function estimateDuration(text, rate) {
    var words = String(text).trim().split(/\s+/).length;
    return Math.max(900, (words / (2.6 * (rate || 1))) * 1000 + 700);
  }

  var currentUtter = null;
  var primedAt = 0;

  /* 判定系统语音是否"可靠"：
     - 没有英文 voice → 不可靠
     - Android 只有本地音色（非 Google 网络音色）→ 大概率是中文TTS，不可靠
     - 有 Google / Natural / Online / Network 音色 → 可靠
  */
  function systemIsReliable() {
    if (!synth) return false;
    if (!all.length) return false;
    /* Android 设备：必须有 Google/网络/在线音色才算可靠，
       否则系统自带的很可能是中文TTS或者发音很差 */
    if (isAndroid) {
      for (var i = 0; i < all.length; i++) {
        var q = qualityOf(all[i]);
        if (q.tier === "google" || q.tier === "natural" || q.tier === "online" || q.tier === "network") {
          return true;
        }
      }
      return false;
    }
    return true;
  }

  /* 在用户手势栈内同步调用：唤醒引擎，避免 Edge/Chrome 手机的
     「首次 speak 被吞」和「闲置后 paused」两个坑。
     只做静音解锁，不播任何可听声音。 */
  function prime() {
    /* 同时解锁系统语音与在线音频（都在用户手势栈内） */
    if (window.WebTTS) { try { window.WebTTS.unlock(); } catch (e) {} }
    if (!synth) return false;
    try { if (synth.paused) synth.resume(); } catch (e) {}
    var now = Date.now();
    if (now - primedAt < 800) return true;   /* 去抖加长，避免频繁 prime */
    primedAt = now;
    if (!all.length) loadVoices();
    /* 只做静音解锁，不播任何可听声音——否则每次点击都多出一个 "a"，
       和真正的朗读叠在一起变成"好几个声音"。 */
    try {
      var u = new SpeechSynthesisUtterance(" ");
      u.volume = 0; u.rate = 2;
      synth.speak(u);
      setTimeout(function () { try { synth.cancel(); } catch (e) {} }, 40);
    } catch (e) { lastError = String(e && e.message || e); }
    return true;
  }

  /* Chrome / Edge 长时间不用会把语音队列卡在 paused，定时轻推一下 */
  if (synth && typeof setInterval === "function") {
    setInterval(function () {
      if (!synth.speaking && !synth.pending && synth.paused) {
        try { synth.resume(); } catch (e) {}
      }
    }, 3000);
  }

  /* 判定系统语音是否"看起来能用"：没有英文 voice 就别指望它 */
  function systemHasVoice() {
    if (!synth) return false;
    if (!all.length) loadVoices();
    return all.length > 0;
  }

  /* 在线兜底：设备没有系统语音包、或系统 speak 迟迟不出声时走这里 */
  function webFallback(text, rate, resolve, mySeq) {
    if (window.WebTTS && window.WebTTS.available()) {
      everStarted = true;
      window.WebTTS.speak(text, rate).then(function (ok) {
        speaking = false;
        if (mySeq !== seq) { resolve(false); return; }  /* 已被新播放取代 */
        resolve(ok !== false);
      });
    } else {
      speaking = false;
      resolve(false);
    }
  }

  function utter(text, opt) {
    /* 静音锁生效中：直接拒绝，防止 stop() 之后链式回调又触发新播放 */
    if (suppressed) {
      return Promise.resolve(false);
    }
    var mySeq = nextSeq();  /* 每次调用都拿新序号，旧的自动失效 */
    return new Promise(function (resolve) {
      text = String(text || "").trim();
      if (!text) { resolve(false); return; }
      var rate = Math.max(0.5, Math.min(1.6, opt.rate || 1));
      speaking = true;   /* 标记开始播放 */

      /* 固定音色优先：内置内容全部走预合成的同一神经音色；
         Android 上即使没有内置文本也走在线 MP3，避免系统无声或换声 */
      var hasClip = !!(window.WebTTS && window.WebTTS.hasClip && window.WebTTS.hasClip(text));
      if (window.WebTTS && window.WebTTS.available() &&
          (hasClip || isAndroid || (window.WebTTS.hasPack && window.WebTTS.hasPack(text)))) {
        if (synth) { try { synth.cancel(); } catch (e) {} }
        webFallback(text, rate, resolve, mySeq);
        return;
      }

      /* 系统语音不可靠 → 直接用在线 MP3，不浪费时间在系统引擎上
         （很多国内 Android 有 voice 列表但实际不发声） */
      if (!systemIsReliable()) {
        /* 先把系统队列清空，避免残留 */
        if (synth) { try { synth.cancel(); } catch (e) {} }
        webFallback(text, rate, resolve, mySeq);
        return;
      }

      var v = pick(opt);
      var u = new SpeechSynthesisUtterance(text);
      if (v) { u.voice = v; u.lang = v.lang; }
      else u.lang = opt.accent === "uk" ? "en-GB" : "en-US";
      u.rate = rate;
      u.pitch = opt.pitch != null ? Math.max(0.6, Math.min(1.6, opt.pitch)) : 1;
      u.volume = 1;

      var done = false;
      var started = false;
      var silentTimer = null;
      function fin(ok) {
        if (done) return;
        done = true;
        speaking = false;
        clearTimeout(guard);
        clearTimeout(silentTimer);
        if (mySeq !== seq) { resolve(false); return; }
        resolve(ok !== false);
      }
      function fire() {
        try { synth.speak(u); }
        catch (e) {
          lastError = String(e && e.message || e);
          /* 系统报错 → 立刻切在线 */
          if (!done && mySeq === seq) { done = true; clearTimeout(guard); clearTimeout(silentTimer); webFallback(text, rate, resolve, mySeq); return; }
          fin(false);
          return;
        }
        /* 检查是否卡在 paused 状态，及时 resume */
        setTimeout(function () {
          if (mySeq !== seq || done) return;
          if (synth.paused) { try { synth.resume(); } catch (e) {} }
        }, 150);
      }

      u.onstart = function () {
        if (mySeq !== seq) return;
        started = true; everStarted = true; speaking = true; clearTimeout(silentTimer);
      };
      u.onend = function () {
        if (mySeq !== seq) return;
        speaking = false;
        fin(true);
      };
      u.onerror = function (e) {
        if (mySeq !== seq) return;
        speaking = false;
        lastError = (e && e.error) || "error";
        /* 系统报错且还没开始 → 立刻切在线 */
        if (!started && !done) { done = true; clearTimeout(guard); clearTimeout(silentTimer); webFallback(text, rate, resolve, mySeq); return; }
        fin(false);
      };

      /* 静音检测：系统 speak 后若 800ms 仍未 onstart，判定为"静音引擎"，
         取消它并切在线 MP3。比原来的 1100ms 更快切换，减少等待感。 */
      silentTimer = setTimeout(function () {
        if (mySeq !== seq) return;
        if (!started && !done) {
          done = true;
          clearTimeout(guard);
          try { synth.cancel(); } catch (e) {}
          webFallback(text, rate, resolve, mySeq);
        }
      }, 800);

      /* 某些浏览器不触发 onend，用估算时长兜底 */
      var guard = setTimeout(function () {
        if (mySeq !== seq) return;
        fin(started);
      }, estimateDuration(text, u.rate) + 1200);

      currentUtter = u;
      speaking = true;   /* 开始播放，不管走系统还是在线 */
      try {
        /* 每次都先清空队列，不管桌面还是移动端——
           这是防止"点一下响好几声"的根本办法 */
        if (synth.speaking || synth.pending) { try { synth.cancel(); } catch (e) {} }
        /* 在线TTS也要停，防止两边同时响 */
        if (window.WebTTS) { try { window.WebTTS.stop(); } catch (e) {} }
        fire();
      } catch (e) {
        lastError = String(e && e.message || e);
        if (!done && mySeq === seq) {
          speaking = false;
          done = true; clearTimeout(guard); clearTimeout(silentTimer); webFallback(text, rate, resolve, mySeq); return;
        }
        fin(false);
      }
    });
  }

  var Speech = {
    supported: !!synth,

    ready: function (cb) { whenReady(cb); },

    voices: function () { return all.slice(); },

    voiceLabel: function () {
      /* 句子/单词已统一走预合成音色，标签直接显示这个固定音色 */
      if (window.WebTTS && window.WebTTS.packReady && window.WebTTS.packReady()) {
        return window.WebTTS.packLabel();
      }
      var s = window.Store ? window.Store.state.settings : { accent: "us", gender: "male" };
      var v = pick(s);
      if (!v) return "在线朗读";
      var q = qualityOf(v);
      var a = accentOf(v) === "uk" ? "英音" : (accentOf(v) === "us" ? "美音" : "英语");
      var g = genderOf(v) === "female" ? "女声" : (genderOf(v) === "male" ? "男声" : "");
      var nm = v.name
        .replace(/^Microsoft\s+/i, "")
        .replace(/\s*-\s*English.*$/i, "")
        .replace(/\s*Online.*$/i, "")
        .replace(/\s*\(Natural\)\s*/i, "")
        .trim();
      return nm + " · " + a + g + (q.tier === "local" ? "（系统音色）" : "");
    },

    /* 音色清单与音质分级，供设置面板使用 */
    list: function () { return listVoices(); },
    quality: function () { return qualityLevel(); },
    qualityOf: qualityOf,
    accentOf: accentOf,
    isIOS: isIOS,
    isMobile: isMobile,

    /* 自检：返回声库状态，供「试音」时给出准确提示 */
    status: function () {
      if (!synth) return { supported: false, voices: 0, ui: !!(window.webkitSpeechSynthesisUtterance) };
      return {
        supported: true,
        voices: all.length,
        everStarted: everStarted,
        lastError: lastError,
        isIOS: isIOS,
        isMobile: isMobile,
        reliable: systemIsReliable()
      };
    },

    /* 试音：走与主朗读完全相同的链路（含在线兜底），返回是否真的出声 */
    test: function () {
      if (window.WebTTS) { try { window.WebTTS.unlock(); } catch (e) {} }
      var hadVoice = systemHasVoice();
      return Speech.speak("Hello, can you hear me?", { rate: 0.9 }).then(function (ok) {
        return {
          ok: !!ok,
          why: ok ? "" : "silent",
          voices: all.length,
          hadVoice: hadVoice,
          isIOS: isIOS,
          online: window.WebTTS ? window.WebTTS.available() : false
        };
      });
    },

    /* 主接口：朗读一句话 */
    speak: function (text, override) {
      var st = (window.Store ? window.Store.state.settings : {}) || {};
      var opt = {
        accent: st.accent || "us",
        gender: st.gender || "male",
        rate: st.rate || 1,
        pitch: st.pitch,
        voiceURI: st.voiceURI
      };
      if (override) Object.keys(override).forEach(function (k) { opt[k] = override[k]; });
      return utter(text, opt);
    },

    /* 重复朗读 n 次，间隔 interval 秒
       支持中断：每次循环前检查 seq，变了就立刻停止 */
    speakRepeated: function (text, override) {
      var st = (window.Store ? window.Store.state.settings : {}) || {};
      var n = Math.max(1, Math.min(5, override && override.repeat || st.repeat || 1));
      var gap = (override && override.interval != null ? override.interval : (st.interval || 0)) * 1000;
      var i = 0;
      var startSeq = currentSeq();
      function once() {
        if (currentSeq() !== startSeq) return Promise.resolve(false);  /* 被中断 */
        if (i >= n) return Promise.resolve(true);
        i++;
        return utter(text, {
          accent: (override && override.accent) || st.accent || "us",
          gender: (override && override.gender) || st.gender || "male",
          rate: (override && override.rate) || st.rate || 1,
          pitch: st.pitch,
          voiceURI: st.voiceURI
        }).then(function (ok) {
          if (!ok || currentSeq() !== startSeq) return Promise.resolve(false);
          if (i >= n) return true;
          return new Promise(function (r) {
            setTimeout(function () {
              if (currentSeq() !== startSeq) r(false);
              else once().then(r);
            }, gap + 120);
          });
        });
      }
      return once();
    },

    /* 朗读一个单词（与句子同一语速，保证整段听感一致） */
    speakWord: function (word) {
      var st = (window.Store ? window.Store.state.settings : {}) || {};
      return utter(word, {
        accent: st.accent || "us",
        gender: st.gender || "male",
        rate: st.rate || 1,
        pitch: st.pitch,
        voiceURI: st.voiceURI
      });
    },

    /* 顺序朗读一组词／语块，用于分级播放
       支持中断：每步都检查 seq */
    speakSequence: function (list, rate) {
      var st = (window.Store ? window.Store.state.settings : {}) || {};
      var i = 0;
      var startSeq = currentSeq();
      function step() {
        if (currentSeq() !== startSeq) return Promise.resolve(false);
        if (i >= list.length) return Promise.resolve(true);
        var t = list[i++];
        return utter(t, {
          accent: st.accent || "us",
          gender: st.gender || "male",
          rate: rate || 0.9,
          pitch: st.pitch,
          voiceURI: st.voiceURI
        }).then(function (ok) {
          if (!ok || currentSeq() !== startSeq) return Promise.resolve(false);
          return new Promise(function (r) {
            setTimeout(function () {
              if (currentSeq() !== startSeq) r(false);
              else step().then(r);
            }, 170);
          });
        });
      }
      return step();
    },

    /* 依次朗读语法词块，块间留白
       支持中断 */
    speakChunks: function (chunks) {
      var i = 0;
      var startSeq = currentSeq();
      function step() {
        if (currentSeq() !== startSeq) return Promise.resolve(false);
        if (i >= chunks.length) return Promise.resolve(true);
        var c = chunks[i++];
        return utter(c.text, {
          accent: (window.Store.state.settings.accent) || "us",
          gender: (window.Store.state.settings.gender) || "male",
          rate: (window.Store && window.Store.state.settings.rate) || 1,
          pitch: window.Store.state.settings.pitch,
          voiceURI: window.Store.state.settings.voiceURI
        }).then(function (ok) {
          if (!ok || currentSeq() !== startSeq) return Promise.resolve(false);
          return new Promise(function (r) {
            setTimeout(function () {
              if (currentSeq() !== startSeq) r(false);
              else step().then(r);
            }, 260);
          });
        });
      }
      return step();
    },

    stop: function () {
      nextSeq();  /* 先递增序号，所有旧播放自动失效 */
      speaking = false;
      /* 开启静音锁：800ms 内所有新的 speak 请求直接拒绝
         防止 playByLevel 等链式回调在 stop 之后又触发新播放 */
      suppressed = true;
      if (suppressTimer) clearTimeout(suppressTimer);
      suppressTimer = setTimeout(function () { suppressed = false; suppressTimer = null; }, 800);
      if (synth) {
        try { synth.cancel(); } catch (e) {}
        try { synth.cancel(); } catch (e) {}  /* 连停两次，安卓上更保险 */
      }
      if (window.WebTTS) {
        try { window.WebTTS.hardMute(); } catch (e) {}  /* 强制静音：切断所有在线音频 */
      }
      currentUtter = null;
    },

    /* 主动解除静音锁：用户主动点击播放时调用，确保能正常发声 */
    resume: function () {
      suppressed = false;
      if (suppressTimer) { clearTimeout(suppressTimer); suppressTimer = null; }
      if (window.WebTTS) { try { window.WebTTS.hardUnmute(); } catch (e) {} }
    },

    /* 当前是否正在播放 */
    isSpeaking: function () { return speaking; },

    /* 手势内同步唤醒引擎（app.js 首次交互调用） */
    prime: prime,

    genderOf: genderOf
  };

  window.Speech = Speech;
})();
