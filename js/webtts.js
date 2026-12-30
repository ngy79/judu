/* ===========================================================
   句读 · webtts — 在线朗读兜底引擎
   当设备系统里没有英文语音包（Web Speech API 无声）时，
   改用在线 TTS 返回的 MP3 直接播放，不依赖系统音色。
   接口与 Speech 对齐：speak / speakWord / stop / available

   【优化要点】
   - 加载超时 6s → 3s，减少等待感
   - 优先同源 /tts 代理（规避跨域和广告拦截）
   - 每次新播放先 stop 旧的，杜绝叠加
   - 简单的音频缓存（相同文本+语速复用），减少重复请求
   =========================================================== */

(function () {
  var SILENT = "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg==";

  var cur = null;          // 当前 <audio>
  var seq = 0;             // 播放序号，用于取消旧播放
  var unlocked = false;
  var hardMuted = false;  /* 强制静音：true 时所有 audio 都被 pause，且不允许新播放 */
  var shared = null;      /* 全局复用同一个 <audio>：手势内解锁一次，后续自动播放才不会被拦 */

  /* ---------- WebAudio 即时播放 ----------
     本地语音包的 MP3 提前 fetch 进内存并解码成 AudioBuffer，
     播放时直接 start()，不再等网络；且 AudioContext 在手势内
     resume 一次后，自动播放不受 <audio> 自动播放策略限制 */
  var actx = null;
  var curSrc = null;
  var rawCache = {};       // url -> ArrayBuffer
  var rawLoading = {};     // url -> Promise
  var rawOrder = [];       // 控制内存：超出上限时丢弃最早的
  var bufCache = {};       // url -> AudioBuffer
  var bufLoading = {};     // url -> Promise
  var bufOrder = [];
  var blobUrls = {};       // url -> blob: URL（给 <audio> 回退路径用）

  function dropBlobUrl(url) {
    if (!blobUrls[url]) return;
    try { URL.revokeObjectURL(blobUrls[url]); } catch (e) {}
    delete blobUrls[url];
  }

  /* 手机上内存有限：只保留最近的音频，避免练得越久占用越大 */
  function trimAudioCache() {
    while (rawOrder.length > 300) {
      var k = rawOrder.shift();
      delete rawCache[k];
      dropBlobUrl(k);
    }
    while (bufOrder.length > 80) {
      var b = bufOrder.shift();
      delete bufCache[b];
    }
  }

  /* 移动端自动播放策略只认「被手势解锁过的那一个 audio 元素」，
     每次 new Audio 都可能被静默拦截，所以全程复用同一个元素 */
  function audioEl() {
    if (shared) return shared;
    shared = new Audio();
    shared.preload = "auto";
    try {
      shared.setAttribute("playsinline", "");
      shared.setAttribute("webkit-playsinline", "");
      shared.playsInline = true;
    } catch (e) {}
    return shared;
  }

  /* 简单的音频 URL 缓存：相同文本+语速 → 相同 URL，
     浏览器会自己缓存 MP3，这里主要避免重复构造 URL */
  var urlCache = {};
  var CACHE_MAX = 50;

  function cacheKey(text, rate, idx) {
    return idx + "_" + rate + "_" + text;
  }

  /* 用户手势内调用：解锁移动端自动播放
     - <audio>：播放一段静音
     - AudioContext：resume，之后 WebAudio 可随时发声 */
  function unlock() {
    resumeCtx();
    if (unlocked) return;
    unlocked = true;
    try {
      var a = audioEl();
      a.src = SILENT;
      a.muted = false;
      a.volume = 0.01;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
    /* 手势内播一个 0 长度静音 buffer，彻底激活 AudioContext */
    var ctx = audioCtx();
    if (ctx) {
      try {
        var b = ctx.createBuffer(1, 1, 22050);
        var s = ctx.createBufferSource();
        s.buffer = b;
        s.connect(ctx.destination);
        s.start(0);
      } catch (e) {}
    }
  }

  function audioCtx() {
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC(); } catch (e) { actx = null; }
    return actx;
  }

  function resumeCtx() {
    var ctx = audioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        var p = ctx.resume();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }
  }

  function stopSource() {
    if (!curSrc) return;
    try { curSrc.onended = null; } catch (e) {}
    try { curSrc.stop(); } catch (e) {}
    try { curSrc.disconnect(); } catch (e) {}
    curSrc = null;
  }

  /* 本地语音包：提前把 MP3 读进内存（ArrayBuffer），播放时才解码 */
  function fetchRaw(url) {
    if (rawCache[url]) return Promise.resolve(rawCache[url]);
    if (rawLoading[url]) return rawLoading[url];
    rawLoading[url] = fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.arrayBuffer();
    }).then(function (ab) {
      rawCache[url] = ab;
      rawOrder.push(url);
      trimAudioCache();
      delete rawLoading[url];
      return ab;
    }, function (err) {
      delete rawLoading[url];
      throw err;
    });
    return rawLoading[url];
  }

  function decodeBuf(url) {
    if (bufCache[url]) return Promise.resolve(bufCache[url]);
    if (bufLoading[url]) return bufLoading[url];
    var ctx = audioCtx();
    if (!ctx) return Promise.reject(new Error("no audio context"));
    bufLoading[url] = fetchRaw(url).then(function (ab) {
      return new Promise(function (res, rej) {
        var copy = ab.slice(0);   /* decodeAudioData 会 detach 原 buffer */
        try {
          var p = ctx.decodeAudioData(copy, res, rej);
          if (p && p.then) p.then(res, rej);
        } catch (e) { rej(e); }
      });
    }).then(function (buf) {
      bufCache[url] = buf;
      bufOrder.push(url);
      trimAudioCache();
      delete bufLoading[url];
      return buf;
    }, function (err) {
      delete bufLoading[url];
      throw err;
    });
    return bufLoading[url];
  }

  /* 预加载一组文本对应的本地音频（当前句 + 下一句的所有单元） */
  function preload(texts) {
    var seen = {};
    (texts || []).forEach(function (t) {
      var pack = packInfo(String(t || "").trim());
      if (!pack || seen[pack.url] || rawCache[pack.url]) return;
      seen[pack.url] = 1;
      try { fetchRaw(pack.url).catch(function () {}); } catch (e) {}
    });
  }


  /* 从 URL 缓存取；没有则生成并存入
     返回 [{url, fitRate}]：fitRate=true 表示该接口不支持变速，
     需要用 <audio>.playbackRate 在本地微调 */
  function getProviders(text, rate) {
    var spd = rate && rate < 0.85 ? 2 : (rate && rate > 1.2 ? 5 : 3);
    var q = encodeURIComponent(text);
    var accent = (window.Store && window.Store.state.settings.accent) === "uk" ? "uk" : "us";
    /* 线上托管网关要求每个请求都带 sharecode；从当前页面 URL 提取 */
    var sc = "";
    try {
      var m = new URLSearchParams(location.search).get("sharecode");
      if (m) sc = "&sharecode=" + encodeURIComponent(m);
    } catch (e) {}

    var key = cacheKey(text, rate, sc ? 1 : 0);
    if (urlCache[key]) return urlCache[key];

    var list = [];

    /* 自建同源后端优先（仅非 GitHub Pages 环境；GitHub Pages 下 /tts 必定 404） */
    if (!/(^|\.)github\.io$/i.test(location.hostname)) {
      list.push({ url: "/tts?text=" + q + "&spd=" + spd + sc, fitRate: false });
    }

    /* 首选在线直连：ResponsiveVoice，支持 en-US / en-GB 与语速，
       国内网络可访问，且不校验来源页（百度 TTS 会因为来源页被拦截） */
    var rvRate = Math.max(0.25, Math.min(0.9, 0.5 * (rate || 1)));
    list.push({
      url: "https://code.responsivevoice.org/getvoice.php?t=" + q +
        "&tl=" + (accent === "uk" ? "en-GB" : "en-US") +
        "&sv=g1&vn=&pitch=0.5&rate=" + rvRate.toFixed(2) + "&vol=1",
      fitRate: false
    });

    /* 退路：有道词典发音（偶发 500，所以放在第二位） */
    list.push({
      url: "https://dict.youdao.com/dictvoice?audio=" + q + "&type=" + (accent === "uk" ? 1 : 2),
      fitRate: true
    });

    /* 退路：百度翻译直连（部分浏览器会因来源页被拒绝） */
    list.push({
      url: "https://fanyi.baidu.com/gettts?lan=en&text=" + q + "&spd=" + spd + "&source=web",
      fitRate: false
    });

    /* 退路：Google 翻译直连（国内网络通常不可达，仅作最后兜底） */
    list.push({
      url: "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=" + q,
      fitRate: false
    });

    /* 存入缓存，控制大小 */
    var keys = Object.keys(urlCache);
    if (keys.length >= CACHE_MAX) delete urlCache[keys[0]];
    urlCache[key] = list;

    return list;
  }

  /* -----------------------------------------------------------
     固定音色本地语音包：内置句子/单词/语块全部预合成，
     同一台设备永远用同一个神经音色，不会因网络兜底换声音。
     ----------------------------------------------------------- */
  var PACK_LABELS = {
    "us-male": "Andrew · 美音男声",
    "us-female": "Ava · 美音女声",
    "uk-male": "Ryan · 英音男声",
    "uk-female": "Sonia · 英音女声"
  };

  function packKey() {
    var st = (window.Store && window.Store.state && window.Store.state.settings) || {};
    return ((st.accent === "uk") ? "uk" : "us") + "-" + (st.gender === "female" ? "female" : "male");
  }

  /* 实际可用的音色目录：没生成对应音色时固定回落到美音男声，
     宁可音色与设置不同，也绝不中途换人声 */
  function packVoiceKey() {
    var pk = window.AudioPack || {};
    var dirs = pk.dirs || {};
    var key = packKey();
    if (dirs[key]) return key;
    if (dirs["us-male"]) return "us-male";
    var first = Object.keys(dirs)[0];
    return first || key;
  }

  function packInfo(text) {
    var pk = window.AudioPack;
    if (!pk || !pk.index) return null;
    var t = String(text || "").replace(/\s+/g, " ").trim();
    if (!t) return null;
    var idx = pk.index[t];
    if (!idx) idx = pk.index[t.toLowerCase()];
    if (!idx) return null;
    var key = packVoiceKey();
    var dir = (pk.dirs && pk.dirs[key]) || "";
    if (!dir) return null;
    var s = String(idx);
    while (s.length < (pk.pad || 4)) s = "0" + s;
    return { url: dir + s + ".mp3", key: key };
  }

  function hasPack(text) { return !!packInfo(text); }

  /* -----------------------------------------------------------
     原声音频片段（新概念等外挂资源）：{u: mp3 地址, s: 开始秒, e: 结束秒}
     播放同一课 mp3，定位到 s 秒开始，到 e 秒停止 —— 手机也听到原声
     ----------------------------------------------------------- */
  function clipInfo(text) {
    var m = window.NCE_CLIPS;
    if (!m) return null;
    var t = String(text || "").replace(/\s+/g, " ").trim();
    if (!t) return null;
    return m[t] || m[t.toLowerCase()] || null;
  }
  function hasClip(text) { return !!clipInfo(text); }

  function playClip(clip, rate, mySeq, resolve) {
    var a = audioEl();
    cur = a;
    a.preload = "auto";
    try { a.muted = false; a.volume = 1; a.playbackRate = 1; } catch (e) {}
    var started = false, settled = false, stopTimer = null, loadTimer = null;
    var rateUsed = Math.max(0.6, Math.min(1.5, rate || 1));
    var s = Math.max(0, Number(clip.s) || 0);
    var e = Math.max(s + 0.3, Number(clip.e) || s + 6);

    function finish(ok) {
      if (settled) return;
      settled = true;
      clearTimeout(loadTimer); clearTimeout(stopTimer);
      a.ontimeupdate = null;
      try { a.pause(); } catch (err) {}
      resolve(ok);
    }

    loadTimer = setTimeout(function () { if (!started) finish(false); }, 5000);

    a.oncanplay = function () {
      if (settled || started || mySeq !== seq) return;
      started = true;
      clearTimeout(loadTimer);
      try {
        a.preservesPitch = true; a.mozPreservesPitch = true; a.webkitPreservesPitch = true;
        a.playbackRate = rateUsed;
        a.currentTime = s;
      } catch (err) {}
      var p = a.play();
      if (p && p.catch) p.catch(function () { unlocked = false; finish(false); });
      stopTimer = setTimeout(function () { finish(true); }, Math.max(0.3, (e - s) / rateUsed) * 1000 + 250);
    };
    a.ontimeupdate = function () {
      if (settled || mySeq !== seq) return;
      if (a.currentTime >= e - 0.03) finish(true);
    };
    a.onended = function () { if (mySeq === seq) finish(true); };
    a.onerror = function () { finish(false); };

    try { a.src = clip.u; a.load(); } catch (err) { finish(false); }
  }

  /* 预取：把音频提前拉进内存，真正播放时几乎零等待 */
  var prefetched = {};
  function prefetch(text, rate) {
    text = String(text || "").trim();
    if (!text) return;
    var pack = packInfo(text);
    var spd = rate && rate < 0.85 ? 2 : (rate && rate > 1.2 ? 5 : 3);
    var k = (pack ? "pack" : spd) + "_" + text;
    if (prefetched[k]) return;
    prefetched[k] = true;
    if (pack) {
      try { fetchRaw(pack.url).catch(function () {}); } catch (e) {}
      return;
    }
    var url = getProviders(text, rate)[0].url;
    try {
      fetch(url, { cache: "force-cache" }).catch(function () {});
    } catch (e) {}
  }

  function safeStop(a) {
    if (!a) return;
    try { a.pause(); } catch (e) {}
    try {
      a.removeAttribute("src");
      a.load();
    } catch (e) {}
  }

  function stop() {
    seq++;
    if (cur) { safeStop(cur); cur = null; }
    stopSource();
    /* 暴力兜底：停掉页面上所有 <audio> 元素 */
    try {
      var audios = document.querySelectorAll("audio");
      for (var i = 0; i < audios.length; i++) {
        try { audios[i].pause(); } catch (e) {}
        try { audios[i].currentTime = 0; } catch (e) {}
      }
    } catch (e) {}
  }

  /* 强制静音：切断所有音频，且不允许新播放
     用于退出练习等场景，确保声音完全消失 */
  function hardMute() {
    hardMuted = true;
    stop();
  }

  /* 解除强制静音 */
  function hardUnmute() {
    hardMuted = false;
  }

  /* 依次尝试各 provider，某个能 canplay 就用它播放到底 */
  function playAudioList(trimmed, rate, mySeq, resolve) {
    var pack = packInfo(trimmed);
    var localList = pack ? [{ url: pack.url, fitRate: true, local: true }] : null;
    var list = localList || getProviders(trimmed, rate);
    var i = 0;
    var started = false;

    function attempt() {
      if (mySeq !== seq) { resolve(false); return; }
      if (i >= list.length) {
        /* 本地语音包文件缺失/损坏时，再退回在线音源 */
        if (localList && list === localList) {
          list = getProviders(trimmed, rate);
          i = 0;
          attempt();
          return;
        }
        resolve(false);
        return;
      }
      var item = list[i++];
      var url = item.url;
      var a = audioEl();
      cur = a;
      a.preload = "auto";
      /* 复用同一个元素：恢复默认音量/语速，避免上一次的 0.01 解锁音量或倍速残留 */
      try { a.muted = false; a.volume = 1; a.playbackRate = 1; } catch (e) {}
      var settled = false;

      /* 加载超时：4秒还没 canplay 就换下一个 */
      var loadTimer = setTimeout(function () {
        if (!started && !settled) { settled = true; safeStop(a); attempt(); }
      }, 4000);
      var playTimer = null;

      var rateUsed = 1;
      a.oncanplay = function () {
        if (settled || started || mySeq !== seq) return;
        if (hardMuted) { safeStop(a); return; }  /* 强制静音中，直接停掉 */
        started = true;
        clearTimeout(loadTimer);
        /* 本地语音包与有道等接口不支持语速参数，用播放速率补上
           保持音高不变，听感仍是同一个人声 */
        if (item.fitRate) {
          try {
            a.preservesPitch = true;
            a.mozPreservesPitch = true;
            a.webkitPreservesPitch = true;
          } catch (e) {}
          var lim = item.local ? [0.5, 1.6] : [0.6, 1.4];
          rateUsed = Math.max(lim[0], Math.min(lim[1], rate || 1));
          try { a.playbackRate = rateUsed; } catch (e) {}
        }
        var p = a.play();
        if (p && p.catch) p.catch(function () {
          if (mySeq !== seq) return;
          /* 自动播放被策略拦截：标记为未解锁，下一次用户点击时重新解锁 */
          unlocked = false;
          settled = true; clearTimeout(loadTimer); attempt();
        });
        /* 兜底：以真实音频时长结束，避免 onended 不触发时"以为还在播" */
        var words = trimmed.split(/\s+/).length;
        var secs = (isFinite(a.duration) && a.duration > 0.3)
          ? a.duration / rateUsed
          : Math.max(1.2, words / (2.2 * (rate || 1)));
        playTimer = setTimeout(function () {
          if (mySeq !== seq) return;
          if (!settled) { settled = true; resolve(true); }
        }, secs * 1000 + 400);
      };
      a.onended = function () {
        if (mySeq !== seq) return;
        if (settled) return;
        settled = true; clearTimeout(loadTimer); clearTimeout(playTimer);
        resolve(true);
      };
      a.onerror = function () {
        if (mySeq !== seq) return;
        if (settled || started) return;
        settled = true; clearTimeout(loadTimer); attempt();
      };
      /* 内存里已有音频时直接用 blob，避免二次请求 */
      var srcUrl = url;
      if (rawCache[url]) {
        if (!blobUrls[url]) {
          try { blobUrls[url] = URL.createObjectURL(new Blob([rawCache[url]], { type: "audio/mpeg" })); } catch (e) {}
        }
        if (blobUrls[url]) srcUrl = blobUrls[url];
      }
      try { a.src = srcUrl; a.load(); }
      catch (e) {
        if (mySeq !== seq) return;
        settled = true; clearTimeout(loadTimer); attempt();
      }
    }
    attempt();
  }

  /* 本地语音包 + 默认语速：WebAudio 直接播放（零网络、零自动播放拦截） */
  function playPackBuffer(trimmed, pack, rate, mySeq, resolve) {
    var ctx = audioCtx();
    if (!ctx) { playAudioList(trimmed, rate, mySeq, resolve); return; }
    /* 手势内 resume 是异步的：等它完成再 start，否则会静音 */
    var resumeP;
    try {
      resumeP = (ctx.state === "suspended") ? ctx.resume() : Promise.resolve();
    } catch (e) {
      resumeP = Promise.resolve();
    }
    decodeBuf(pack.url).then(function (buf) {
      return resumeP.catch(function () {}).then(function () {
        if (mySeq !== seq) { resolve(false); return; }
        if (hardMuted) { resolve(false); return; }
        if (ctx.state !== "running") {
          /* AudioContext 无法解锁（非手势环境）→ 退回 <audio> */
          playAudioList(trimmed, rate, mySeq, resolve);
          return;
        }
        try {
          var src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          curSrc = src;
          src.onended = function () {
            if (curSrc === src) curSrc = null;
            if (mySeq !== seq) { resolve(false); return; }
            resolve(true);
          };
          src.start(0);
        } catch (e) {
          playAudioList(trimmed, rate, mySeq, resolve);
        }
      });
    }, function () {
      /* 解码失败 → 走原来的 <audio> 列表 */
      playAudioList(trimmed, rate, mySeq, resolve);
    });
  }

  function play(text, rate) {
    return new Promise(function (resolve) {
      if (!text || !String(text).trim()) { resolve(false); return; }
      /* 强制静音：直接拒绝，不允许播放 */
      if (hardMuted) { resolve(false); return; }
      unlock();

      /* 先停掉旧的，防止叠加 */
      if (cur) { safeStop(cur); cur = null; }
      stopSource();

      var trimmed = String(text).trim();
      var mySeq = ++seq;

      /* 原声片段优先（新概念等）：同一课 mp3 按时间段播放 */
      var clip = clipInfo(trimmed);
      if (clip) { playClip(clip, rate, mySeq, resolve); return; }

      var pack = packInfo(trimmed);

      /* 默认语速 + 本地语音包：走 WebAudio，点击即响 */
      if (pack && Math.abs((rate || 1) - 1) <= 0.03 && audioCtx()) {
        playPackBuffer(trimmed, pack, rate, mySeq, resolve);
        return;
      }

      playAudioList(trimmed, rate, mySeq, resolve);
    });
  }

  var WebTTS = {
    unlock: unlock,
    available: function () { return true; },   // 只要能播 MP3 就可用
    speak: play,
    speakWord: function (word) { return play(word, 1); },
    preload: preload,
    prefetch: prefetch,
    hasPack: hasPack,
    hasClip: hasClip,
    packReady: function () { return !!(window.AudioPack && window.AudioPack.index); },
    packLabel: function () {
      if (!window.AudioPack) return "";
      return (PACK_LABELS[packVoiceKey()] || PACK_LABELS["us-male"]) + "（固定音色）";
    },
    stop: stop,
    hardMute: hardMute,
    hardUnmute: hardUnmute,
    isMuted: function () { return hardMuted; }
  };
  window.WebTTS = WebTTS;
})();
