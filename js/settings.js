/* ===========================================================
   句读 · settings — 学习设置面板
   =========================================================== */

(function () {
  function $(id) { return document.getElementById(id); }
  function S() { return window.Store.state.settings; }
  function set(k, v) { window.Store.set("settings." + k, v); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var THEMES = {
    mint: { name: "薄荷绿", brand: "#00A870", deep: "#007E54", soft: "#E4F7EE", softer: "#F0FBF6", sw: "linear-gradient(135deg,#7FE3BC,#00A870)" },
    blue: { name: "远山蓝", brand: "#3E7BD6", deep: "#2A5EA8", soft: "#E8F0FC", softer: "#F2F7FE", sw: "linear-gradient(135deg,#A9C9F7,#3E7BD6)" },
    violet: { name: "雾紫", brand: "#7B61C9", deep: "#5F48A8", soft: "#F0EBFC", softer: "#F7F4FE", sw: "linear-gradient(135deg,#C4B4F4,#7B61C9)" },
    amber: { name: "暖砂", brand: "#D98324", deep: "#A9661A", soft: "#FDF2E2", softer: "#FEF9F1", sw: "linear-gradient(135deg,#F6D6A4,#D98324)" }
  };

  function applyTheme(key) {
    var t = THEMES[key] || THEMES.mint;
    var r = document.documentElement.style;
    r.setProperty("--brand", t.brand);
    r.setProperty("--brand-deep", t.deep);
    r.setProperty("--brand-soft", t.soft);
    r.setProperty("--brand-softer", t.softer);
    document.body.dataset.theme = key;
  }

  /* ---------- 小组件 ---------- */
  function block(title, desc, inner) {
    var d = document.createElement("div");
    d.className = "set-block";
    var h = document.createElement("h4");
    h.textContent = title;
    d.appendChild(h);
    if (desc) {
      var p = document.createElement("p");
      p.className = "set-desc";
      p.textContent = desc;
      d.appendChild(p);
    }
    if (inner) d.appendChild(inner);
    return d;
  }

  function row(title, desc, control) {
    var d = document.createElement("div");
    d.className = "set-row";
    var m = document.createElement("div");
    m.className = "set-row-main";
    var h = document.createElement("h5");
    h.textContent = title;
    m.appendChild(h);
    if (desc) {
      var p = document.createElement("p");
      p.textContent = desc;
      m.appendChild(p);
    }
    d.appendChild(m);
    var c = document.createElement("div");
    c.className = "set-row-ctl";
    c.appendChild(control);
    d.appendChild(c);
    return d;
  }

  function sw(on, onChange) {
    var b = document.createElement("button");
    b.className = "switch" + (on ? " is-on" : "");
    b.setAttribute("role", "switch");
    b.addEventListener("click", function () {
      var now = !b.classList.contains("is-on");
      b.classList.toggle("is-on", now);
      window.Sfx.play(S().sfxPreset, { soft: true });
      onChange(now);
    });
    return b;
  }

  function select(options, value, onChange) {
    var s = document.createElement("select");
    options.forEach(function (o) {
      var op = document.createElement("option");
      op.value = o.v;
      op.textContent = o.t;
      if (o.v === value) op.selected = true;
      s.appendChild(op);
    });
    s.style.height = "34px";
    s.style.width = "auto";
    s.style.minWidth = "120px";
    s.addEventListener("change", function () { onChange(s.value); });
    return s;
  }

  function slider(min, max, step, value, fmt, onChange) {
    var wrap = document.createElement("div");
    wrap.className = "range-row";
    wrap.style.marginTop = "0";
    wrap.style.minWidth = "220px";
    var i = document.createElement("input");
    i.type = "range";
    i.min = min; i.max = max; i.step = step; i.value = value;
    var b = document.createElement("b");
    b.textContent = fmt(value);
    i.addEventListener("input", function () {
      b.textContent = fmt(parseFloat(i.value));
      onChange(parseFloat(i.value));
    });
    wrap.appendChild(i);
    wrap.appendChild(b);
    return wrap;
  }

  /* ---------- 面板 ---------- */
  function panelSpeech() {
    var box = document.createElement("div");
    var packed = !!(window.WebTTS && window.WebTTS.packReady && window.WebTTS.packReady());
    var packLbl = packed ? window.WebTTS.packLabel() : "";

    box.appendChild(block("音色诊断",
      packed
        ? "内置课程 / 单词 / 音标 / 语块全部使用同一套固定神经音色，离线可用；只有导入的陌生文本才会联网朗读。"
        : "优先用设备自带音色；没有英文语音包时会自动改用在线真人语音（需联网）。",
      (function () {
        var w = document.createElement("div");

        var q = window.Speech.quality();
        var banner = document.createElement("div");
        banner.className = "voice-banner" + (q.natural ? " is-good" : " is-warn");
        if (packed) {
          banner.className = "voice-banner is-good";
          banner.innerHTML = '<svg><use href="#i-check"/></svg><div><b>正在使用固定音色语音包</b>' +
            "<p>" + esc(packLbl) + " · 课程 / 单词 / 音标统一同一人声，不随网络或系统音色变化。</p></div>";
        } else if (q.tier === "none") {
          banner.className = "voice-banner is-good";
          banner.innerHTML = '<svg><use href="#i-check"/></svg><div><b>已自动使用在线朗读</b>' +
            "<p>这台设备没有系统英文语音包，网站已切换为在线真人语音，无需额外设置，直接点「试音」即可。</p></div>";
        } else if (q.natural) {
          banner.innerHTML = '<svg><use href="#i-check"/></svg><div><b>正在使用' + q.label + "</b>" +
            "<p>" + esc(q.voice || "") + " · 已经是这台设备上最好的音色了。</p></div>";
        } else {
          banner.innerHTML = '<svg><use href="#i-bulb"/></svg><div><b>当前只有系统老音色，听起来会偏机械</b>' +
            "<p>两个办法：① 换用 <b>Microsoft Edge</b> 打开本站，Edge 自带 Aria / Guy 等真人音色，会自动启用；" +
            "② 在下面手动挑一个你听着最舒服的音色。</p></div>";
        }
        w.appendChild(banner);

        /* 音色清单：固定语音包启用后，内置内容不经过系统音色，清单不再展示，避免误会 */
        if (!packed) {
          var list = document.createElement("div");
          list.className = "voice-list";
          var voices = window.Speech.list();
          if (!voices.length) {
            list.innerHTML = '<div class="voice-empty">还没有读到音色，稍等一下或刷新页面再试。</div>';
          }
          voices.slice(0, 40).forEach(function (v) {
            var b = document.createElement("button");
            b.className = "voice-row" + (v.isBest && !S().voiceURI ? " is-on" : "") +
              (S().voiceURI && (S().voiceURI === v.uri) ? " is-on" : "");
            var aName = v.accent === "uk" ? "英音" : (v.accent === "us" ? "美音" : "英语");
            var gName = v.gender === "female" ? "女" : (v.gender === "male" ? "男" : "");
            b.innerHTML =
              '<span class="vr-main"><b>' + esc(v.name.replace(/^Microsoft\s+/i, "")) + "</b>" +
              "<small>" + aName + (gName ? " · " + gName + "声" : "") + " · " + esc(v.lang) + "</small></span>" +
              '<em class="vr-tag t-' + v.tier + '">' + v.tierLabel + "</em>" +
              '<span class="vr-play"><svg><use href="#i-volume"/></svg></span>';
            b.addEventListener("click", function () {
              set("voiceURI", v.uri);
              window.Speech.speak("Practice makes perfect. Listen and type what you hear.");
              render();
            });
            list.appendChild(b);
          });
          w.appendChild(list);

          /* 音色是异步加载的：拿到之后如果清单还是空的，重绘一次 */
          window.Speech.ready(function () {
            if (!document.querySelector(".voice-row") && window.Speech.voices().length) {
              if (document.getElementById("setPanel").contains(list)) render();
            }
          });
        }

        var resetRow = document.createElement("div");
        resetRow.className = "set-inline";
        resetRow.style.alignItems = "center";
        var info = document.createElement("div");
        info.style.cssText = "flex:1;font-size:12.5px;color:var(--ink-2)";
        info.innerHTML = "当前音色：<b id=\"voiceNow\">" + window.Speech.voiceLabel() + "</b>" +
          (packed
            ? '　<span style="color:var(--ink-3)">（固定音色 · 全站统一）</span>'
            : (S().voiceURI ? '　<span style="color:var(--ink-3)">（手动指定）</span>' : '　<span style="color:var(--ink-3)">（自动挑选）</span>'));
        var auto = document.createElement("button");
        auto.className = "btn btn-ghost";
        auto.textContent = "恢复自动挑选";
        auto.addEventListener("click", function () { set("voiceURI", ""); render(); });
        var test = document.createElement("button");
        test.className = "btn btn-primary";
        test.innerHTML = '<svg><use href="#i-play"/></svg>试音';
        test.addEventListener("click", function () {
          test.disabled = true;
          test.textContent = "正在播放…";
          window.Speech.test().then(function (r) {
            test.disabled = false;
            test.innerHTML = '<svg><use href="#i-play"/></svg>试音';
            if (r.ok) {
              window.UI.toast("听到声音了？如果听不到，先检查手机的静音键和音量", "check");
              return;
            }
            if (r.voices === 0) {
              window.UI.toast(
                window.Speech.isMobile
                  ? "这台设备没有英文语音包：Android 请到系统「文字转语音」里下载 English 语音；iPhone 用 Safari 更稳"
                  : "这台设备还没有英文语音包，请稍等或换个浏览器",
                "bulb");
            } else if (window.Speech.isIOS) {
              window.UI.toast("请把手机左侧的静音拨键关掉，再点一次试音", "bulb");
            } else {
              window.UI.toast("语音引擎没响应，试着把音量调大再点一次", "bulb");
            }
          });
        });
        resetRow.appendChild(info);
        if (!packed) resetRow.appendChild(auto);
        resetRow.appendChild(test);
        w.appendChild(resetRow);

        /* 手机上最常见的问题是静音键，单独提示，不埋在文案里 */
        if (window.Speech.isIOS || window.Speech.isMobile) {
          var mobileTip = document.createElement("div");
          mobileTip.className = "voice-banner is-warn";
          mobileTip.innerHTML = '<svg><use href="#i-bulb"/></svg><div><b>手机没声音？</b>' +
            "<p>" + (packed
              ? "固定音色已内置，朗读不需要联网；先关掉静音拨键、按几次音量 + 再试。"
              : "先关掉 iPhone 静音拨键、按几次音量 +；仍无声请确认网络畅通（在线朗读需联网）。") + "</p></div>";
          w.appendChild(mobileTip);
        }

        return w;
      })()));

    box.appendChild(block("口音与性别",
      packed
        ? "内置内容切换为对应的固定神经音色（四套均为固定人声，全站统一，不会忽男忽女）。"
        : "选好口音和性别后，系统会自动挑这台设备上最合适的音色。",
      (function () {
        var w = document.createElement("div");

        w.appendChild(row("优先使用自然音色",
          packed
            ? "仅影响导入文本与系统兜底；内置课程始终使用固定音色。"
            : "关闭后只在系统内置音色里挑，离线可用但音质较平。",
          sw(S().preferHuman, function (v) {
            set("preferHuman", v);
            set("voiceMode", v ? "natural" : "system");
            render();
          })));

        var cur = document.createElement("div");
        cur.className = "set-inline";
        var f1 = document.createElement("label");
        f1.className = "field";
        f1.innerHTML = "<span>口音</span>";
        f1.appendChild(select([
          { v: "us", t: "美音 · American" },
          { v: "uk", t: "英音 · British" }
        ], S().accent, function (v) {
          set("accent", v);
          if (S().voiceURI) set("voiceURI", "");
          render();
          window.Speech.speak("This is how I sound.");
        }));
        var f2 = document.createElement("label");
        f2.className = "field";
        f2.innerHTML = "<span>性别</span>";
        f2.appendChild(select([
          { v: "male", t: "男声" },
          { v: "female", t: "女声" }
        ], S().gender, function (v) {
          set("gender", v);
          if (S().voiceURI) set("voiceURI", "");
          render();
          window.Speech.speak("This is how I sound.");
        }));
        cur.appendChild(f1);
        cur.appendChild(f2);
        w.appendChild(cur);

        return w;
      })()));

    box.appendChild(block("播放",
      "句子与单词共用同一套语速与音高设置。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("播放速度", "0.5x 慢速精听 · 1.0x 正常语速",
          slider(0.5, 1.5, 0.05, S().rate, function (v) { return v.toFixed(2) + "x"; }, function (v) { set("rate", v); })));

        w.appendChild(row("音高", "调低会闷、调高会尖，1.00 最自然",
          slider(0.7, 1.3, 0.05, S().pitch == null ? 1 : S().pitch, function (v) { return v.toFixed(2); }, function (v) { set("pitch", v); })));

        w.appendChild(row("重复次数", "点「重听」时连续播放几遍",
          select([1, 2, 3].map(function (n) { return { v: n, t: n + " 次" }; }), S().repeat, function (v) { set("repeat", parseInt(v, 10)); })));

        w.appendChild(row("重复间隔", "两遍之间的停顿",
          slider(0, 3, 0.5, S().interval, function (v) { return v + " 秒"; }, function (v) { set("interval", v); })));

        return w;
      })()));

    box.appendChild(block("自动播放",
      "控制什么时候自动出声，练听力时建议全开。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("切换句子自动播放", "进入下一句时自动播放音频",
          sw(S().autoPlayNext, function (v) { set("autoPlayNext", v); })));
        w.appendChild(row("点击单词发音", "整句读完后再点听写区域的下划线才会发音，避免打断整句",
          sw(S().clickWordPlay, function (v) { set("clickWordPlay", v); })));
        w.appendChild(row("完成单词自动发音", "打字练习中每答对一个单词，立刻朗读这个词",
          sw(S().autoPlayWord, function (v) { set("autoPlayWord", v); })));
        return w;
      })()));

    return box;
  }

  function panelSfx() {
    var box = document.createElement("div");

    box.appendChild(block("键盘音效",
      "所有音效由浏览器实时合成，不依赖任何音频文件。挑选一个你觉得「清脆」的手感。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("开启音效", "关闭后完全静音，适合图书馆",
          sw(S().sfxEnabled, function (v) { set("sfxEnabled", v); })));

        var grid = document.createElement("div");
        grid.className = "sfx-grid";
        Object.keys(window.Sfx.PRESETS).forEach(function (k) {
          var p = window.Sfx.PRESETS[k];
          var b = document.createElement("button");
          b.className = "sfx-opt" + (S().sfxPreset === k ? " is-on" : "");
          var wave = document.createElement("div");
          wave.className = "wave";
          var h = [6, 12, 8, 14, 5, 11, 7, 13];
          h.forEach(function (v) {
            var i = document.createElement("i");
            i.style.height = v + "px";
            wave.appendChild(i);
          });
          b.appendChild(wave);
          var t = document.createElement("b");
          t.textContent = p.name;
          var s = document.createElement("span");
          s.textContent = p.desc;
          b.appendChild(t);
          b.appendChild(s);
          b.addEventListener("click", function () {
            set("sfxPreset", k);
            window.Sfx.play(k);
            grid.querySelectorAll(".sfx-opt").forEach(function (x) { x.classList.remove("is-on"); });
            b.classList.add("is-on");
          });
          grid.appendChild(b);
        });
        w.appendChild(grid);

        w.appendChild(row("音量", "", slider(0, 1, 0.05, S().sfxVolume, function (v) { return Math.round(v * 100) + "%"; }, function (v) {
          set("sfxVolume", v);
          window.Sfx.setVolume(v);
        })));

        w.appendChild(row("错误提示音", "写错时给一个低沉的回馈音",
          sw(S().sfxOnError, function (v) { set("sfxOnError", v); })));

        var custom = document.createElement("div");
        custom.className = "set-inline";
        var lab = document.createElement("label");
        lab.className = "btn btn-ghost";
        lab.style.flex = "1";
        lab.innerHTML = '<svg><use href="#i-upload"/></svg>自定义按键音（wav / mp3）';
        var fi = document.createElement("input");
        fi.type = "file";
        fi.accept = "audio/*";
        fi.hidden = true;
        lab.appendChild(fi);
        fi.addEventListener("change", function () {
          var f = fi.files && fi.files[0];
          if (!f) return;
          var fr = new FileReader();
          fr.onload = function () {
            window.Sfx.setCustom(fr.result).then(function (ok) {
              if (window.UI) window.UI.toast(ok ? "已换成你的按键音" : "这个音频读不出来，换一个试试");
            });
          };
          fr.readAsDataURL(f);
        });
        custom.appendChild(lab);
        w.appendChild(custom);

        return w;
      })()));

    return box;
  }

  function panelLook() {
    var box = document.createElement("div");

    box.appendChild(block("主题色", "只影响强调色，不影响可读性。",
      (function () {
        var grid = document.createElement("div");
        grid.className = "theme-grid";
        Object.keys(THEMES).forEach(function (k) {
          var t = THEMES[k];
          var b = document.createElement("button");
          b.className = "theme-opt" + (S().theme === k ? " is-on" : "");
          var s = document.createElement("div");
          s.className = "swatch";
          s.style.background = t.sw;
          s.textContent = "Aa";
          s.style.color = "#fff";
          s.style.fontWeight = "700";
          var n = document.createElement("div");
          n.className = "name";
          n.textContent = t.name;
          b.appendChild(s);
          b.appendChild(n);
          b.addEventListener("click", function () {
            set("theme", k);
            applyTheme(k);
            grid.querySelectorAll(".theme-opt").forEach(function (x) { x.classList.remove("is-on"); });
            b.classList.add("is-on");
          });
          grid.appendChild(b);
        });
        return grid;
      })()));

    box.appendChild(block("排版密度", "影响句子的字号与行距。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("密度", "宽松更适合大屏精读",
          select([
            { v: "compact", t: "紧凑" },
            { v: "normal", t: "标准" },
            { v: "loose", t: "宽松" }
          ], S().density, function (v) {
            set("density", v);
            applyDensity(v);
          })));
        return w;
      })()));

    return box;
  }

  function panelUI() {
    var box = document.createElement("div");
    box.appendChild(block("练习界面显示",
      "只影响视觉，不改变判题逻辑。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("显示中文提示", "在句子上方显示中文译文",
          sw(S().showZh, function (v) { set("showZh", v); reRender(); })));
        w.appendChild(row("显示音标", "语法词块下方显示 IPA",
          sw(S().showIpa, function (v) { set("showIpa", v); reRender(); })));
        w.appendChild(row("单词下方显示音标", "听写模式每个单词下划线下方显示音标，帮助记忆发音",
          sw(S().showWordIpa, function (v) { set("showWordIpa", v); reRender(); })));
        w.appendChild(row("默认展开语法词块", "进入练习就显示彩色语法条",
          sw(S().showGrammar, function (v) { set("showGrammar", v); reRender(); })));
        w.appendChild(row("显示计时器", "右上角的练习计时",
          sw(S().showTimer, function (v) { set("showTimer", v); reRender(); })));
        w.appendChild(row("显示句子配图", "给句子配的图片会显示在题目上方",
          sw(S().showImage !== false, function (v) { set("showImage", v); reRender(); })));
        w.appendChild(row("答案灰字", "听写时空格上常显灰色答案，方便随时对照",
          sw(S().showGhost, function (v) {
            set("showGhost", v);
            if (window.Practice && window.Practice.state.open) window.Practice.setHint(v);
          })));
        w.appendChild(row("进入新词块自动显示答案", "每进入一个新词块自动亮起答案提示",
          sw(S().autoGhost, function (v) { set("autoGhost", v); })));
        w.appendChild(row("强制启用内置键盘",
          "手机端听写用内置键盘代替系统键盘，避免页面被顶飞。检测不到触屏时可手动开启",
          sw(S().vkbdForce, function (v) {
            set("vkbdForce", v);
            if (v && window.VKeyboard) {
              window.VKeyboard.init ? window.VKeyboard.init() : null;
            }
          })));
        return w;
      })()));
    return box;
  }

  function panelRules() {
    var box = document.createElement("div");
    box.appendChild(block("答题规则",
      "严格模式会连大小写和标点一起判，适合冲刺拼写满分。",
      (function () {
        var w = document.createElement("div");
        w.appendChild(row("严格模式", "大小写、标点必须完全一致",
          sw(S().strict, function (v) { set("strict", v); })));
        w.appendChild(row("空格确认单词", "按空格提交当前单词并跳到下一格",
          sw(S().spaceCommit, function (v) { set("spaceCommit", v); })));
        w.appendChild(row("答对自动下一句", "完成后自动跳到下一题",
          sw(S().autoNext, function (v) { set("autoNext", v); })));
        w.appendChild(row("写错时提示", "给出红色的错误反馈与提示音",
          sw(S().showHintOnWrong, function (v) { set("showHintOnWrong", v); })));
        w.appendChild(row("答题后显示结果面板",
          "完成句子后显示统计、语法拆解和收藏按钮，可关闭以保持简洁",
          sw(S().showResult, function (v) { set("showResult", v); })));
        return w;
      })()));

    box.appendChild(block("数据",
      "所有记录都在这台设备的浏览器里。换设备或清缓存前记得导出。",
      (function () {
        var w = document.createElement("div");
        var bar = document.createElement("div");
        bar.className = "set-inline";

        var exp = document.createElement("button");
        exp.className = "btn btn-ghost";
        exp.style.flex = "1";
        exp.innerHTML = '<svg><use href="#i-download"/></svg>导出全部数据';
        exp.addEventListener("click", function () {
          var blob = new Blob([window.Store.exportJSON()], { type: "application/json" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "judu-backup-" + window.Store.dayKey() + ".json";
          a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        });

        var reset = document.createElement("button");
        reset.className = "btn btn-quiet";
        reset.innerHTML = '<svg><use href="#i-trash"/></svg>清空数据';
        reset.addEventListener("click", function () {
          if (confirm("会清空生词本、进度和设置，且无法恢复。确定吗？")) {
            window.Store.resetAll();
            location.reload();
          }
        });

        bar.appendChild(exp);
        bar.appendChild(reset);
        w.appendChild(bar);
        return w;
      })()));

    return box;
  }

  function panelKeys() {
    var box = document.createElement("div");
    var rows = [
      ["重听整句", "Ctrl + '"],
      ["查看当前单词", "Ctrl + ↑"],
      ["显示答案", "Ctrl + ↓"],
      ["标记掌握并下一句", "Ctrl + M"],
      ["展开／收起语法", "Ctrl + G"],
      ["确认当前单词", "空格"],
      ["提交整句", "Enter"],
      ["上一句 / 下一句", "← / →"],
      ["退出练习", "Esc"]
    ];
    var tb = document.createElement("table");
    tb.className = "kbd-table";
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var a = document.createElement("td");
      a.textContent = r[0];
      var b = document.createElement("td");
      r[1].split(" / ").forEach(function (k, i) {
        if (i) b.appendChild(document.createTextNode(" / "));
        var kk = document.createElement("kbd");
        kk.textContent = k;
        b.appendChild(kk);
      });
      tr.appendChild(a);
      tr.appendChild(b);
      tb.appendChild(tr);
    });
    box.appendChild(block("快捷键", "所有快捷键都在练习界面生效。", tb));
    return box;
  }

  function applyDensity(v) {
    var root = document.documentElement;
    if (v === "compact") { root.style.setProperty("--stage-scale", ".92"); }
    else if (v === "loose") { root.style.setProperty("--stage-scale", "1.1"); }
    else { root.style.setProperty("--stage-scale", "1"); }
    var zh = document.getElementById("pZh");
    if (zh) zh.style.fontSize = v === "compact" ? "21px" : v === "loose" ? "29px" : "";
  }

  function reRender() {
    if (window.Practice && window.Practice.state.open) {
      var p = window.Practice.state;
      var strip = document.getElementById("grammarStrip");
      if (strip) {
        if (S().showGrammar && p.sentence && p.sentence.chunks) {
          strip.hidden = false;
          window.Grammar.renderStrip(p.sentence.chunks, document.getElementById("gsInner"));
        } else strip.hidden = true;
      }
      var zh = document.getElementById("pZh");
      if (zh) zh.style.display = S().showZh && p.sentence && p.sentence.zh ? "" : "none";
      var pt = document.getElementById("pTimer");
      if (pt) pt.hidden = !S().showTimer;
      var pi = document.getElementById("pImage");
      if (pi) {
        var src = p.course ? window.Store.getImage(p.course.id, p.idx) : null;
        pi.hidden = !(src && S().showImage !== false);
      }
    }
  }

  var currentTab = "speech";

  function render() {
    var host = document.getElementById("setPanel");
    if (!host) return;
    host.innerHTML = "";
    var map = {
      speech: panelSpeech, sfx: panelSfx, look: panelLook,
      ui: panelUI, rules: panelRules, keys: panelKeys
    };
    host.appendChild((map[currentTab] || panelSpeech)());
    host.scrollTop = 0;

    var vn = document.getElementById("voiceNow");
    if (vn) vn.textContent = window.Speech.voiceLabel();
  }

  window.Settings = {
    render: render,
    applyTheme: applyTheme,
    applyDensity: applyDensity,
    THEMES: THEMES,
    switchTab: function (tab) {
      currentTab = tab;
      document.querySelectorAll(".set-nav-item").forEach(function (b) {
        b.classList.toggle("is-on", b.dataset.tab === tab);
      });
      render();
    }
  };
})();
