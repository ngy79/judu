/* ===========================================================
   句读 · 内置虚拟键盘
   手机练习不用系统键盘：自己画一个，固定在底部，
   答题区紧贴其上，彻底避开系统键盘顶飞页面 / 浏览器地址栏问题。
   所有需要文字输入的模式（整句听写 / 填空 / 阅读跟打 / 打字练习）统一启用；
   语块拼句只点词块、无需键盘，不弹出。

   【优化要点】
   - 键盘常驻：进入听写后默认显示，换句不消失
   - ensureShow()：每次换句 / 页面切回 / 横竖屏切换 时调用，确保键盘在
   - 监听 orientationchange / resize：重新测量高度
   - 监听 visibilitychange：页面回到前台时重新显示
   - 点击答题区始终能唤起键盘
   - 防止系统键盘弹出：不 focus 任何 input
   =========================================================== */

(function () {
  var kb = null;
  var stage = null;
  var enabled = false;
  var open = false;
  var locked = false;   /* 键盘锁定：锁定后 hide() 无效，确保常驻 */
  var dismissed = false; /* 临时收起：锁定状态下用户主动收起的，点答题区会恢复 */
  var inited = false;   /* 是否已初始化，防止重复绑定事件 */

  /* 需要文字输入的练习模式；语块拼句只点词块，不需要键盘 */
  function inputMode(mode) {
    return mode === "dictation" || mode === "blank" || mode === "read" || mode === "typing";
  }
  function practiceState() {
    return window.Practice && window.Practice.current ? window.Practice.current() : null;
  }
  function shouldShow() {
    var P = practiceState();
    return !!(enabled && P && P.open && !P.finished && inputMode(P.mode));
  }

  var ROWS = [
    "qwertyuiop",
    "asdfghjkl",
    "zxcvbnm"
  ];
  var SYMBOLS = ["'", "-", ".", ",", "?", "!", "\"", ";", ":", "("];
  var shiftOn = false;
  var symbolsOn = false;

  function build() {
    if (kb) return;
    kb = document.createElement("div");
    kb.className = "vkbd";
    kb.setAttribute("role", "group");
    kb.setAttribute("aria-label", "内置输入键盘");

    var head = document.createElement("div");
    head.className = "vk-head";
    var tools = document.createElement("div");
    tools.className = "vk-tools";
    [["发音", function () { if (window.Practice) window.Practice.replay(); }],
     ["答案", function () { if (window.Practice) window.Practice.reveal(); }]].forEach(function (pair) {
      var b = document.createElement("button");
      b.className = "vk-tool";
      b.textContent = pair[0];
      b.addEventListener("click", pair[1]);
      tools.appendChild(b);
    });
    var more = document.createElement("button");
    more.className = "vk-tool vk-more";
    more.textContent = "更多";
    more.addEventListener("click", function () {
      if (window.UI && window.UI.openMask) window.UI.openMask("maskList");
    });
    head.appendChild(tools);
    head.appendChild(more);
    kb.appendChild(head);

    /* 第 1、2 行字母 */
    ROWS.slice(0, 2).forEach(function (row) {
      var line = document.createElement("div");
      line.className = "vk-row";
      row.split("").forEach(function (ch) { line.appendChild(letterKey(ch)); });
      kb.appendChild(line);
    });

    /* 第 3 行：Shift + 字母 + 删除键，和系统键盘一致 */
    var row3 = document.createElement("div");
    row3.className = "vk-row";
    var shift = key("⇧", "__shift", "vk-fn vk-shift");
    shift.setAttribute("aria-label", "大小写切换");
    row3.appendChild(shift);
    ROWS[2].split("").forEach(function (ch) { row3.appendChild(letterKey(ch)); });
    row3.appendChild(key("⌫", "Backspace", "vk-fn vk-back"));
    kb.appendChild(row3);

    /* 第 4 行：符号 / ' / 下一词 / 提交 */
    var last = document.createElement("div");
    last.className = "vk-row vk-last";
    var sym = key("符号", "__symbols", "vk-fn vk-symbol");
    last.appendChild(sym);
    last.appendChild(key("'", "'", "vk-quote"));
    last.appendChild(key("下一词", " ", "vk-space"));
    last.appendChild(key("提交", "Enter", "vk-enter"));
    kb.appendChild(last);

    document.body.appendChild(kb);
    stage = document.getElementById("pStage");
  }

  function key(label, value, cls) {
    var b = document.createElement("button");
    b.className = "vk-key" + (cls ? " " + cls : "");
    b.type = "button";
    b.textContent = label;
    /* 用 touchstart 替代 click 减少延迟，但要防止重复触发 */
    b.addEventListener("touchstart", function (e) {
      e.preventDefault();
      handleKey.call(this, value);
    }, { passive: false });
    b.addEventListener("click", function (e) {
      e.preventDefault();
      /* 移动端 touchstart 已经处理过了，click 不再处理（避免双击）
         桌面端/鼠标点击仍然走 click */
      if (!("ontouchstart" in window)) {
        handleKey.call(this, value);
      }
    });
    return b;
  }

  function handleKey(value) {
    if (value === "__shift") { toggleShift(); return; }
    if (value === "__symbols") { toggleSymbols(); return; }
    var send = this._value || value;
    if (window.Practice) window.Practice.keyInput(send);
  }

  /* 字母键：跟随 Shift 状态显示大小写并输入对应字符 */
  function letterKey(ch) {
    var b = key(ch, ch, "vk-letter");
    b._letter = ch;
    return b;
  }

  function toggleShift() {
    shiftOn = !shiftOn;
    if (!kb) return;
    var ls = kb.querySelectorAll(".vk-letter");
    for (var i = 0; i < ls.length; i++) {
      var ch = ls[i]._letter;
      if (!ch) continue;  /* 符号键没有 _letter */
      var show = shiftOn ? ch.toUpperCase() : ch;
      ls[i].textContent = show;
      ls[i]._value = shiftOn ? ch.toUpperCase() : ch;
    }
    var sh = kb.querySelector(".vk-shift");
    if (sh) sh.classList.toggle("is-on", shiftOn);
  }

  /* 符号面板：把字母区临时替换成常用标点 */
  function toggleSymbols() {
    symbolsOn = !symbolsOn;
    if (!kb) return;
    var rows = kb.querySelectorAll(".vk-row");
    var letters = [rows[0], rows[1], rows[2]];
    if (symbolsOn) {
      letters.forEach(function (r) { r.innerHTML = ""; });
      SYMBOLS.forEach(function (s, i) {
        var target = letters[Math.floor(i / 5)];
        if (target) {
          var k = key(s, s, "vk-letter vk-sym");
          target.appendChild(k);
        }
      });
      var sh = kb.querySelector(".vk-shift");
      if (sh) sh.classList.remove("is-on");
    } else {
      /* 重建字母区 */
      letters[0].innerHTML = ""; letters[1].innerHTML = ""; letters[2].innerHTML = "";
      ROWS[0].split("").forEach(function (ch) { letters[0].appendChild(letterKey(ch)); });
      ROWS[1].split("").forEach(function (ch) { letters[1].appendChild(letterKey(ch)); });
      var sh2 = key("⇧", "__shift", "vk-fn vk-shift");
      letters[2].appendChild(sh2);
      ROWS[2].split("").forEach(function (ch) { letters[2].appendChild(letterKey(ch)); });
      letters[2].appendChild(key("⌫", "Backspace", "vk-fn vk-back"));
      if (shiftOn) {
        /* 重新应用 shift 状态 */
        var ls = letters[0].querySelectorAll(".vk-letter");
        for (var i = 0; i < ls.length; i++) {
          var chh = ls[i]._letter;
          if (chh) { ls[i].textContent = chh.toUpperCase(); ls[i]._value = chh.toUpperCase(); }
        }
        ls = letters[1].querySelectorAll(".vk-letter");
        for (var j = 0; j < ls.length; j++) {
          var chh2 = ls[j]._letter;
          if (chh2) { ls[j].textContent = chh2.toUpperCase(); ls[j]._value = chh2.toUpperCase(); }
        }
        ls = letters[2].querySelectorAll(".vk-letter");
        for (var k = 0; k < ls.length; k++) {
          var chh3 = ls[k]._letter;
          if (chh3) { ls[k].textContent = chh3.toUpperCase(); ls[k]._value = chh3.toUpperCase(); }
        }
        sh2.classList.add("is-on");
      }
    }
    var symBtn = kb.querySelector(".vk-symbol");
    if (symBtn) symBtn.classList.toggle("is-on", symbolsOn);
  }

  /* 重新测量键盘高度并写入 CSS 变量 */
  function measureHeight() {
    if (!kb || !open) return;
    requestAnimationFrame(function () {
      try {
        var h = kb.offsetHeight;
        if (h > 0) {
          document.documentElement.style.setProperty("--vk-h", h + "px");
        }
      } catch (e) {}
      /* 键盘显示后，滚动到底部，确保答题区可见
         填空模式由 practice.js 自己定位当前空位，这里不动 */
      if (stage) {
        var P = practiceState();
        if (!P || P.mode === "dictation" || P.mode === "read" || P.mode === "typing") {
          try { stage.scrollTop = stage.scrollHeight; } catch (e) {}
        }
      }
    });
  }

  function show() {
    build();
    if (!enabled) return;
    open = true;
    dismissed = false;
    syncLabels();
    document.body.classList.add("vk-open");
    if (kb) kb.classList.add("is-open");
    /* 把键盘实测高度写进 CSS 变量，让答题区 padding-bottom 精确让位 */
    measureHeight();
    /* 确保没有任何 input 被 focus（防止系统键盘弹出） */
    try {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
    } catch (e) {}
  }

  /* 空格键 / 确认键文案随练习模式变化 */
  function syncLabels() {
    if (!kb) return;
    var P = practiceState();
    var mode = P ? P.mode : "";
    var space = kb.querySelector(".vk-space");
    if (space) {
      space.textContent = mode === "blank" ? "下一空"
        : mode === "read" ? "空格"
        : mode === "typing" ? "检查" : "下一词";
    }
    var enter = kb.querySelector(".vk-enter");
    if (enter) enter.textContent = mode === "read" ? "下一句" : "提交";
  }

  function hide() {
    if (!open) return;
    /* 锁定状态下不允许普通 hide（防止误触收起按钮） */
    if (locked) return;
    open = false;
    document.body.classList.remove("vk-open");
    if (kb) kb.classList.remove("is-open");
  }

  /* 临时收起：锁定状态下也能用，用户主动收起看内容
     点答题区会自动恢复 */
  function dismiss() {
    if (!open) return;
    open = false;
    dismissed = true;
    document.body.classList.remove("vk-open");
    if (kb) kb.classList.remove("is-open");
  }

  function isDismissed() { return dismissed; }

  /* 确保键盘显示：如果没显示就显示，如果已显示就重新测量高度
     用于换句、页面切回、横竖屏切换等场景 */
  function ensureShow() {
    if (!shouldShow()) return;
    show();
  }

  function isEnabled() { return enabled; }
  function isOpen() { return open; }
  function isLocked() { return locked; }

  /* 设置键盘锁定：锁定后 hide() 不生效，确保键盘常驻
     进入整句听写时锁定，退出时解锁 */
  function setLocked(v) {
    locked = !!v;
  }

  function init() {
    /* 已经初始化过了：只更新 enabled 状态，不重复绑定事件 */
    if (inited) {
      /* 重新检测是否应该启用（设置可能变了） */
      var touch2 = false;
      try {
        touch2 = window.matchMedia("(pointer: coarse)").matches
          || ("ontouchstart" in window)
          || ("ontouchstart" in document.documentElement)
          || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
      } catch (e) {}
      var isSmall2 = false;
      try { isSmall2 = window.innerWidth < 760; } catch (e) {}
      var force2 = false;
      try { force2 = !!(window.Store && window.Store.state.settings.vkbdForce); } catch (e) {}
      enabled = !!(touch2 || isSmall2 || force2);
      return;
    }

    /* 多重检测：触屏 + 小屏 + 强制设置，只要满足一个就启用
       有些浏览器 matchMedia 检测不准，所以多备几种手段 */
    var touch = false;
    try {
      touch = window.matchMedia("(pointer: coarse)").matches
        || ("ontouchstart" in window)
        || ("ontouchstart" in document.documentElement)
        || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    } catch (e) { touch = false; }

    /* 小屏也启用（宽度 < 760px，基本是手机） */
    var isSmallScreen = false;
    try { isSmallScreen = window.innerWidth < 760; } catch (e) {}

    /* 设置里强制启用 */
    var forceOn = false;
    try { forceOn = !!(window.Store && window.Store.state.settings.vkbdForce); } catch (e) {}

    /* 三重检测，任一通过就启用 */
    if (!touch && !isSmallScreen && !forceOn) return;

    inited = true;
    enabled = true;
    build();

    /* 点答题区（含输入框）弹出内置键盘 */
    if (stage) {
      stage.addEventListener("click", function () {
        if (shouldShow()) show();
      });
      /* touchend 也兜底一次，确保点击总能唤起 */
      stage.addEventListener("touchend", function () {
        if (shouldShow()) show();
      }, { passive: true });
    }

    /* 横竖屏切换：重新测量键盘高度 */
    window.addEventListener("orientationchange", function () {
      setTimeout(function () {
        measureHeight();
        if (open) ensureShow();
      }, 200);
    });

    /* 窗口大小变化：重新测量（软键盘弹出、地址栏隐藏等都会触发） */
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (open) measureHeight();
      }, 120);
    });

    /* 页面切回前台：确保键盘还在 */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && open) {
        setTimeout(ensureShow, 100);
      }
    });

    /* 防止系统键盘弹出：练习区里任何 input/textarea 获得焦点都立即 blur，
       统一由内置键盘输入（语块拼句没有输入框，不受影响） */
    document.addEventListener("focusin", function (e) {
      if (!enabled) return;
      var pr = document.getElementById("practice");
      if (!pr || !pr.contains(e.target)) return;
      var P = practiceState();
      if (!P || !P.open || P.mode === "chunks") return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") {
        try { e.target.blur(); } catch (err) {}
      }
    });
  }

  window.VKeyboard = {
    init: init,
    show: show,
    hide: hide,
    dismiss: dismiss,
    ensureShow: ensureShow,
    isEnabled: isEnabled,
    isOpen: isOpen,
    setLocked: setLocked,
    isLocked: isLocked,
    isDismissed: isDismissed,
    measureHeight: measureHeight
  };
})();
