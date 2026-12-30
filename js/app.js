/* ===========================================================
   句读 · app — 启动
   =========================================================== */

(function () {
  /* 把真实视口高度写进 CSS 变量，老浏览器（无 dvh）靠它避免底部被工具栏盖住。
     dvh 支持的浏览器会忽略它，但保留也无害。 */
  function setViewportHeight() {
    var h = window.innerHeight;
    if (h && h > 0) document.documentElement.style.setProperty("--vh", (h / 100) + "px");
  }
  setViewportHeight();
  window.addEventListener("resize", setViewportHeight);
  window.addEventListener("orientationchange", function () { setTimeout(setViewportHeight, 120); });

  function boot() {
    /* 音标课程是运行时生成的，先装进语料再读状态 */
    if (window.Phonetics) window.Phonetics.install();
    window.Store.init();
    var st = window.Store.state.settings;

    document.documentElement.style.setProperty("--stage-scale", "1");

    window.Settings.applyTheme(st.theme || "mint");
    window.Settings.applyDensity(st.density || "normal");
    window.Sfx.setVolume(st.sfxVolume == null ? 0.7 : st.sfxVolume);

    window.UI.init();
    window.Importer.init();

    /* 学习时长统计：练习界面打开且页面可见时，每 15 秒累计一次；
       当天累计满 20 分钟自动签到（见 Store.isCheckedIn） */
    (function trackStudy() {
      var TICK = 15;
      setInterval(function () {
        if (document.visibilityState !== "visible") return;
        if (!window.Practice || !window.Practice.state || !window.Practice.state.open) return;
        if (window.Store && window.Store.addStudySeconds) window.Store.addStudySeconds(TICK);
      }, TICK * 1000);
    })();
    window.UI.refreshHome();
    /* 触屏设备启用内置虚拟键盘（整句听写模式） */
    if (window.VKeyboard) window.VKeyboard.init();

    /* 注册音频缓存 SW：语音包重复播放时直接读本地缓存，不再走网络 */
    if ("serviceWorker" in navigator) {
      try {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      } catch (e) {}
    }

    /* 首次交互解锁音频。
       注意：iOS 要求 speak 必须在用户手势的同步调用栈里第一次触发；
       用一个极短、静音的词比空字符串可靠得多。 */
    /* 移动端只需在「首次交互」静音解锁一次。
       之前每次点击都 prime 会因唤醒音与朗读叠加，造成多个声音同时响。 */
    var speechUnlocked = false;
    function unlockSpeech() {
      if (speechUnlocked || !window.speechSynthesis) return;
      speechUnlocked = true;
      if (window.WebTTS) { try { window.WebTTS.unlock(); } catch (e) {} }
      if (window.Speech && window.Speech.prime) { window.Speech.prime(); return; }
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        var u = new SpeechSynthesisUtterance(" ");
        u.volume = 0; u.rate = 2; u.lang = "en-US";
        window.speechSynthesis.speak(u);
        setTimeout(function () { try { window.speechSynthesis.cancel(); } catch (e) {} }, 60);
      } catch (e) {}
    }
    function unlock() {
      window.Sfx.unlock();
      unlockSpeech();
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    }
    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
    /* 某些嵌入式 WebView 不派发 pointerdown，补一个 touchend */
    document.addEventListener("touchend", unlock, { passive: true });

    /* 解锁只在首次 pointerdown/keydown/touchend 完成，不再对每次 click 触发，
       避免唤醒音与朗读叠加。 */

    /* 语音引擎就绪后再刷新一次音色标签 */
    if (window.Speech.supported) {
      window.Speech.ready(function () {
        var vn = document.getElementById("voiceNow");
        if (vn) vn.textContent = window.Speech.voiceLabel();
      });
    }

    console.log("[句读] 已就绪 · 课程 " + window.Store.courses().length + " 门");

    /* 首屏骨架淡出 */
    document.body.classList.add("is-ready");
    setTimeout(function () {
      var boot = document.getElementById("boot");
      if (boot) boot.remove();
    }, 420);

    /* 预览参数：?demo=dictation&level=advanced&idx=0 */
    var qs = new URLSearchParams(location.search);
    if (qs.has("noanim")) {
      var st2 = document.createElement("style");
      st2.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}";
      document.head.appendChild(st2);
    }
    var demo = qs.get("demo");
    if (demo) {
      window.Practice.open({
        courseId: qs.get("course") || "c1",
        idx: parseInt(qs.get("idx") || "0", 10),
        mode: demo,
        level: qs.get("level") || undefined
      });
    }
    if (qs.get("settings")) {
      setTimeout(function () { window.UI.openSettings(); }, 150);
    }
    if (qs.get("modes")) {
      window.UI.openModeModal(qs.get("course") || "c1", 0);
    }
    /* 预览参数：?view=courses|words|me 直接切页；?word=apple 打开单词详情 */
    if (qs.get("view")) {
      window.UI.go(qs.get("view"));
    }
    if (qs.get("word")) {
      setTimeout(function () { window.UI.previewWord(qs.get("word")); }, 80);
    }

    /* 真机诊断：?diag=1 时在页面底部显示语音链路诊断面板（临时调试用） */
    if (qs.get("diag")) {
      setTimeout(function () {
        try {
          var st = window.Speech.status();
          var voices = window.Speech.list();
          var html = "<div style='position:fixed;left:0;right:0;bottom:0;z-index:999999;background:#0b0b0b;color:#7cfc7c;font:11px/1.5 monospace;padding:10px;max-height:55vh;overflow:auto;word-break:break-all'>";
          html += "<b>UA:</b> " + navigator.userAgent + "<br>";
          html += "<b>STATUS:</b> " + JSON.stringify(st) + "<br>";
          html += "<b>VOICES(" + voices.length + "):</b><br>";
          for (var i = 0; i < voices.length && i < 40; i++) {
            var v = voices[i];
            html += "&nbsp;&nbsp;[" + v.tier + "] " + v.name + " (" + v.lang + ", " + v.gender + ")<br>";
          }
          html += "</div>";
          var d = document.createElement("div");
          d.innerHTML = html;
          document.body.appendChild(d);
        } catch (e) {
          console.error("diag err", e);
        }
      }, 2500);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
