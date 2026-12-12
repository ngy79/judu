/* ===========================================================
   句读 · practice — 五种练习模式引擎
   整句听写 / 语块拼句 / 填空模式 / 阅读跟打 / 打字练习
   =========================================================== */

(function () {

  function $(id) { return document.getElementById(id); }

  var MODES = [
    {
      id: "dictation", name: "整句听写", badge: "推荐", icon: "i-volume",
      desc: "跟着听到的内容，把句子完整敲出来，练熟拼写、语序和整句表达。",
      levels: [
        { id: "beginner", b: "初级", s: "单词·词组·句子", d: "一句分三步：先逐词拼写，再用词组拼句，最后整句听写。" },
        { id: "intermediate", b: "中级", s: "词组·整句", d: "先拼写词组，再用这些词组拼接整句。" },
        { id: "advanced", b: "高级", s: "仅句子", d: "整句盲听，不给任何提示，专注语序、连读和地道表达。" }
      ]
    },
    {
      id: "chunks", name: "语块拼句", icon: "i-grid",
      desc: "把打散的语块按正确顺序拼回原句，训练语序直觉。",
      levels: [
        { id: "standard", b: "标准", s: "按语法词块", d: "以语法成分（主语／谓语／状语…）为最小单位拼句，先建立结构感。" },
        { id: "advanced", b: "高级", s: "单词全打散", d: "拆到单词级别，顺序完全打乱，考验真正的语序掌握。" }
      ]
    },
    {
      id: "blank", name: "填空模式", icon: "i-cards",
      desc: "整句只留几个空位，填出关键词，兼顾理解与拼写。",
      levels: [
        { id: "partial", b: "部分", s: "只挖重点词", d: "只挖掉实词，虚词保留，适合先熟悉句子轮廓。" },
        { id: "full", b: "全部", s: "关键词全挖", d: "所有实词都挖空，只剩语法骨架，难度更高。" }
      ]
    },
    {
      id: "read", name: "阅读跟打", icon: "i-article",
      desc: "句子或文章直接摆在眼前，照着敲一遍，练手速与准确度。",
      levels: [
        { id: "sentence", b: "单句", s: "逐句跟打", d: "一句一句照着敲，逐字符实时校对。" },
        { id: "article", b: "整段", s: "整段连打", d: "整段连续输入，练节奏和长句耐力。" }
      ]
    },
    {
      id: "typing", name: "打字练习", icon: "i-keyboard",
      desc: "单词只露一部分字母，打对一个才浮现下一个。",
      levels: [
        { id: "easy", b: "简单", s: "露前两个字母", d: "每个单词露出前两个字母，其余用点遮住。" },
        { id: "normal", b: "标准", s: "只露首字母", d: "只露首字母，其余边打边显现。" },
        { id: "hard", b: "困难", s: "完全隐藏", d: "完全遮住，全靠听音拼写。" }
      ]
    }
  ];

  var FUNC = ("a an the to of in on at for with from by and or but so that this it is am are was were be been " +
    "my your his her its our their me you he she we they i not do does did have has had will would can could " +
    "should must as if when while than then there here").split(" ");

  function isFunc(w) { return FUNC.indexOf(String(w).toLowerCase()) > -1; }

  function tokenize(en) {
    return String(en).split(/\s+/).filter(Boolean).map(function (raw) {
      var m = raw.match(/^([^A-Za-z']*)([A-Za-z'’\-]*)(.*)$/) || [];
      var lead = m[1] || "";
      var core = m[2] || raw;
      var tail = m[3] || "";
      return { raw: raw, lead: lead, core: core, punct: tail };
    });
  }

  /* 从语法词块提取每个单词的 tone 颜色
     返回和 tokens 等长的数组，每项是 tone 字符串或 null */
  function extractWordTones(chunks, tokens) {
    if (!chunks || !chunks.length) return [];
    var wordTones = [];
    chunks.forEach(function (c) {
      var tone = c.tone || null;
      var parts = c.parts || (c.text ? [{ t: c.text }] : []);
      parts.forEach(function (p) {
        var words = String(p.t || "").split(/\s+/).filter(Boolean);
        words.forEach(function (w) {
          /* 去掉可能的标点，只留单词主体 */
          var clean = w.replace(/^[^A-Za-z']+/, "").replace(/[^A-Za-z']+$/, "");
          if (clean) wordTones.push({ word: clean.toLowerCase(), tone: tone });
        });
      });
    });

    /* 和 tokens 对应，按顺序匹配 */
    var result = [];
    var j = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tCore = (tokens[i].core || "").toLowerCase();
      var found = null;
      /* 在 wordTones 中从 j 开始找匹配的 */
      for (var k = j; k < wordTones.length; k++) {
        if (wordTones[k].word === tCore) {
          found = wordTones[k].tone;
          j = k + 1;
          break;
        }
      }
      result.push(found);
    }
    return result;
  }

  function same(a, b) {
    var strict = window.Store.state.settings.strict;
    if (strict) return a === b;
    return String(a).toLowerCase().replace(/[’]/g, "'") === String(b).toLowerCase().replace(/[’]/g, "'");
  }

  var P = {
    course: null,
    idx: 0,
    mode: "dictation",
    level: "advanced",
    stage: 0,          // 听写内部分阶段（初级：单词→词组→整句；中级：词组→整句）
    sentence: null,
    tokens: [],
    slots: [],
    active: 0,
    revealed: false,
    finished: false,
    startedAt: 0,
    timer: null,
    slotEls: [],
    bank: [],
    answer: [],
    blanks: [],
    typingIdx: 0,
    typingWords: [],
    open: false,
    /* 按档位展开的练习单元表（单词 / 词组 / 整句） */
    units: [],
    unit: 0,
    unitTyped: "",
    unitDone: false,
    unitWrong: 0,
    hintOn: false,       // 答案提示：空格上临时显示灰色答案
    /* 答题统计 */
    wrongCount: 0,       // 写错次数
    submitCount: 0,      // 提交次数
    /* 语法颜色 */
    wordTones: []        // 每个单词对应的语法 tone
  };

  /* ===========================================================
     工具
     =========================================================== */

  function sfx(soft) {
    var st = window.Store.state.settings;
    if (!st.sfxEnabled) return;
    window.Sfx.play(st.sfxPreset, { soft: !!soft });
  }

  function toast(msg) { if (window.UI) window.UI.toast(msg); }

  function levelInfo() {
    var m = MODES.filter(function (x) { return x.id === P.mode; })[0] || MODES[0];
    var lv = m.levels.filter(function (x) { return x.id === P.level; })[0] || m.levels[0];
    return { mode: m, level: lv };
  }

  function updateModeTag() {
    var li = levelInfo();
    var tag = li.mode.name + " · " + li.level.b;
    $("modeTag").textContent = tag;
  }

  /* ===========================================================
     渲染：通用
     =========================================================== */

  function renderHeader() {
    var c = P.course;
    $("pLesson").textContent = (c.title || "课程");
    var li = levelInfo();
    var stageName = "整句";
    var pos = "";
    if (P.mode === "dictation" && P.units.length) {
      /* 分母是「这一档的练习单元数」，不是句子数 */
      var u = P.units[P.unit];
      if (u) stageName = u.kind === "word" ? "单词" : (u.kind === "phrase" ? "词组" : "整句");
      pos = (P.unit + 1) + "/" + P.units.length;
      var upct = ((P.unit + 1) / Math.max(1, P.units.length)) * 100;
      $("pProgressBar").style.width = upct + "%";
    } else {
      var n = (c.sentences || []).length;
      pos = (P.idx + 1) + "/" + n;
      $("pProgressBar").style.width = ((P.idx + 1) / Math.max(1, n)) * 100 + "%";
    }
    var sub = li.mode.name + " · " + li.level.b + " · " + stageName + " · " + pos;
    var el = $("pSub");
    if (el) el.textContent = sub;
  }

  function renderImage() {
    var host = $("pImage");
    var src = window.Store.getImage(P.course.id, P.idx);
    var st = window.Store.state.settings;
    var on = st.showImage !== false;
    if (src && on) {
      $("pImageEl").src = src;
      host.hidden = false;
    } else {
      host.hidden = true;
      $("pImageEl").removeAttribute("src");
    }
    var hint = $("pImageHint");
    if (hint) hint.hidden = !(on && !src);
  }

  /* 课程级背景插画：让练习页不至于一片空白，也给句子一个视觉锚点 */
  function renderScene() {
    var host = $("pScene");
    if (!host) return;
    var st = window.Store.state.settings;
    if (!window.Scenery || !P.course || !P.course.scene || st.showImage === false) {
      host.innerHTML = "";
      return;
    }
    host.innerHTML = window.Scenery.render(P.course.scene, P.course.palette);
  }

  function renderZh() {
    var st = window.Store.state.settings;
    var z = $("pZh");
    z.textContent = P.sentence.zh || "";
    z.style.display = st.showZh && P.sentence.zh ? "" : "none";
  }

  function renderGrammar() {
    var st = window.Store.state.settings;
    var strip = $("grammarStrip");
    if (st.showGrammar && P.sentence.chunks && P.sentence.chunks.length) {
      strip.hidden = false;
      window.Grammar.renderStrip(P.sentence.chunks, $("gsInner"));
    } else {
      strip.hidden = true;
    }
  }

  function showPane(id) {
    ["pane-unit", "pane-dictation", "pane-chunks", "pane-blank", "pane-read", "pane-typing"].forEach(function (k) {
      $(k).hidden = (k !== id);
    });
  }

  function clearFeedback() {
    var f = $("feedback");
    f.hidden = true;
    f.className = "feedback";
    f.innerHTML = "";
    $("answerReveal").hidden = true;
  }

  function setFeedback(ok, text) {
    var f = $("feedback");
    var cls = ok === true ? "ok" : (ok === "hint" ? "hint" : "err");
    var icon = cls === "ok" ? "i-check" : (cls === "hint" ? "i-bulb" : "i-close");
    f.hidden = false;
    f.className = "feedback " + cls;
    f.innerHTML = '<svg><use href="#' + icon + '"/></svg><span>' + text + "</span>";
  }

  /* ===========================================================
     模式 1：整句听写
     =========================================================== */

  function renderDictation() {
    showPane("pane-dictation");
    P.tokens = tokenize(P.sentence.en);
    P.slots = P.tokens.map(function (t) { return { typed: "", right: false, wrong: false }; });
    P.active = 0;
    P.revealed = false;
    P.finished = false;
    P.slotEls = [];
    P.wrongCount = 0;
    P.submitCount = 0;
    /* 计算每个单词的语法颜色 */
    P.wordTones = extractWordTones(P.sentence.chunks, P.tokens);

    var host = $("slots");
    host.innerHTML = "";

    P.tokens.forEach(function (tk, i) {
      var s = document.createElement("div");
      s.className = "slot";
      s.dataset.i = i;

      var txt = document.createElement("div");
      txt.className = "slot-text";
      var line = document.createElement("div");
      line.className = "slot-line";
      s.appendChild(txt);
      s.appendChild(line);

      /* 单词音标（设置开启时显示） */
      var ipa = document.createElement("div");
      ipa.className = "slot-ipa";
      if (window.Dict) {
        var entry = window.Dict.lookup(tk.core);
        if (entry && entry.ipa) ipa.textContent = entry.ipa;
      }
      s.appendChild(ipa);

      s.addEventListener("click", function () {
        if (!P.slots[i].right && !P.finished) { P.active = i; paintSlots(); }
        /* 键盘被临时收起了，点答题区就弹回来 */
        if (window.VKeyboard && window.VKeyboard.isDismissed() && !P.finished) {
          window.VKeyboard.show();
        }
        if (window.Store.state.settings.clickWordPlay) {
          /* 整句正在播放时不发单词音：等整句读完，再点单词才响 */
          if (window.Speech && window.Speech.isSpeaking()) return;
          window.Speech.resume && window.Speech.resume();  /* 用户主动点击，解除静音锁 */
          window.Speech.speakWord(tk.core);
        }
        focusTyper();
      });

      host.appendChild(s);
      P.slotEls.push(s);
    });

    $("slotsHint").style.visibility = "";
    $("slotsHint").innerHTML = isTouch
      ? '轻触题目区域唤起键盘 · 按 <kbd>空格</kbd> 确认单词'
      : '按 <kbd>空格</kbd> 确认单词 · <kbd>Enter</kbd> 提交整句 · <kbd>Ctrl+\'</kbd> 重听';
    paintSlots();
    focusStage();
  }

  function paintSlots() {
    var st = window.Store.state.settings;
    var showIpa = st.showWordIpa;
    var showGramColor = (P.revealed || P.finished) && st.showGrammar !== false;
    P.tokens.forEach(function (tk, i) {
      var s = P.slotEls[i];
      if (!s) return;
      var txt = s.querySelector(".slot-text");
      var ipaEl = s.querySelector(".slot-ipa");
      var slot = P.slots[i];
      s.classList.toggle("is-active", i === P.active && !P.finished);
      s.classList.toggle("is-right", slot.right);
      s.classList.toggle("is-wrong", slot.wrong && !slot.right);
      s.classList.toggle("has-ipa", !!(showIpa && ipaEl && ipaEl.textContent));
      /* 语法颜色：
         - 中级：下划线就带颜色（帮助看清语块分组）
         - 初级/高级：答案揭晓后才显示颜色
         - 已揭晓或完成时：文字也着色 */
      var tone = P.wordTones && P.wordTones[i];
      var showToneLine = (P.level === "intermediate") || P.revealed || P.finished;
      var showToneText = (P.revealed || P.finished) && st.showGrammar !== false;
      ["t-mint", "t-pink", "t-blue", "t-violet", "t-amber",
       "tl-mint", "tl-pink", "tl-blue", "tl-violet", "tl-amber"].forEach(function (c) {
        s.classList.remove(c);
      });
      if (showToneLine && tone) s.classList.add("tl-" + tone);
      if (showToneText && tone) s.classList.add("t-" + tone);

      var showPunct = (slot.right || P.revealed);
      var text = slot.typed;

      if (slot.right || P.revealed) {
        text = tk.core + (showPunct ? tk.punct : "");
      }

      if (i === P.active && !P.finished && !slot.right) {
        txt.innerHTML = "";
        /* 三档全部取消首字母提示：只显示已输入的字母和光标 */
        txt.appendChild(document.createTextNode(text));
        var caret = document.createElement("span");
        caret.className = "slot-caret";
        txt.appendChild(caret);
      } else {
        txt.textContent = text;
      }
    });
  }

  function typeChar(ch) {
    var u = curUnit();
    if (!u || P.unitDone) return;
    var sl = P.slots[P.active];
    if (!sl || sl.right) return;
    /* 提交判错后重新输入：自动清掉旧错词，直接重打 */
    if (sl.wrong) { sl.typed = ""; sl.wrong = false; }
    if (sl.typed.length >= P.tokens[P.active].core.length + 4) return;
    sl.typed += ch;
    sl.wrong = false;
    sfx();
    paintUnit();
  }

  function backspaceOne() {
    var u = curUnit();
    if (!u || P.unitDone) return;
    var slot = P.slots[P.active];
    if (slot && slot.typed.length) {
      slot.typed = slot.typed.slice(0, -1);
      slot.wrong = false;
    } else if (P.active > 0 && !P.slots[P.active - 1].right) {
      /* 空格只是换词、不判对错，所以这里的回退也不会把已对的词清掉 */
      P.active--;
    }
    sfx();
    paintUnit();
  }

  function dictKey(e) {
    var k = e.key;
    if (P.unitDone) {
      if (k === "Enter" || k === " ") { e.preventDefault(); next(); }
      return;
    }
    if (k === " ") { e.preventDefault(); commitUnit(false); return; }
    if (k === "Enter") { e.preventDefault(); commitUnit(true); return; }
    if (k === "Backspace") { e.preventDefault(); backspaceOne(); return; }
    if (k.length === 1 && /[A-Za-z'’\-]/.test(k) && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      typeChar(k);
      return;
    }
    var u = curUnit();
    if (u && u.kind === "sentence") {
      if (k === "ArrowRight" && P.active < P.slots.length - 1) {
        e.preventDefault(); P.active++; paintUnit();
      }
      if (k === "ArrowLeft" && P.active > 0) {
        e.preventDefault(); P.active--; paintUnit();
      }
    }
  }

  /* 当前单元的「下一词 / 提交」 */
  function commitUnit(all) {
    var u = curUnit();
    if (!u || P.unitDone) return;
    /* Enter/提交 = 整句判对错；空格 = 只换到下一个词，不判对错 */
    if (all) { checkAll(); return; }
    nextWord();
  }

  /* 空格：不判对错，直接移到下一个还没答对的词 */
  function nextWord() {
    var u = curUnit();
    if (!u || P.unitDone) return;
    var next = P.active + 1;
    while (next < P.slots.length && P.slots[next].right) next++;
    if (next < P.slots.length) P.active = next;
    paintUnit();
  }

  /* ---------------- 移动端：软键盘承接 ---------------- */
  var isTouch = false;
  try {
    isTouch = window.matchMedia("(pointer: coarse)").matches || ("ontouchstart" in window);
  } catch (e) { isTouch = false; }

  function focusTyper() {
    if (!isTouch) return;
    /* 内置虚拟键盘启用时，所有模式都不再弹出系统键盘 */
    if (window.VKeyboard && window.VKeyboard.isEnabled()) return;
    var t = document.getElementById("hiddenTyper");
    if (!t) return;
    try { t.value = ""; t.focus({ preventScroll: true }); } catch (e2) { try { t.focus(); } catch (e3) {} }
  }

  /* 内置键盘是否接管输入（手机端全模式统一） */
  function vkOn() {
    return !!(window.VKeyboard && window.VKeyboard.isEnabled());
  }
  /* 一条答对 / 本句完成：收起键盘让反馈页占满屏幕 */
  function hideVK() {
    if (!vkOn()) return;
    window.VKeyboard.setLocked(false);
    window.VKeyboard.hide();
  }

  /* 提交整句：一次性判对错，对的变绿、错的/空着的变红 */
  function checkAll() {
    var u = curUnit();
    if (!u || P.unitDone) return;
    P.submitCount++;
    var bad = 0;
    var firstBad = -1;

    P.slots.forEach(function (slot, i) {
      if (slot.right) return;
      if (slot.typed && same(slot.typed, P.tokens[i].core)) {
        slot.right = true;
        slot.wrong = false;
      } else {
        slot.wrong = true;
        bad++;
        if (firstBad < 0) firstBad = i;
      }
    });

    if (!bad) {
      paintUnit();
      correctUnit();
      return;
    }

    P.wrongCount += bad;
    if (firstBad > -1) P.active = firstBad;
    paintUnit();
    /* 不再弹「错了几个」统计，直接在每个错词下方显示正确拼写 */
    clearFeedback();
    if (window.Store.state.settings.sfxOnError) window.Sfx.error();
    focusTyper();
  }

  function finishAll() {
    correctUnit();
  }

  /* ---------- 答题结果面板 ---------- */
  function showResultPanel() {
    var host = $("resultPanel");
    if (!host) return;
    host.hidden = false;

    /* 统计数据 */
    var st = window.Store.state.settings;
    var wrongs = P.wrongCount;
    var submits = P.submitCount || 1;
    var perf = "一遍过";
    if (wrongs > 0) perf = "错了 " + wrongs + " 次";
    else if (submits > 1) perf = "提交 " + submits + " 次";

    $("resStats").innerHTML =
      '<span class="res-stat"><em>' + submits + '</em>次提交</span>' +
      '<span class="res-stat"><em>' + wrongs + '</em>次写错</span>' +
      '<span class="res-stat res-tag">' + perf + '</span>';

    /* 练完这一句：英文可点词发音 + 看意思，整句中文常显 */
    renderTapWords($("resSentence"), P.sentence.en || "", $("resMeaning"));
    var rz = $("resZh");
    if (rz) rz.textContent = P.sentence.zh || "";

    /* 语法词块 */
    var gsHost = $("resGrammar");
    if (gsHost && P.sentence.chunks && P.sentence.chunks.length && st.showGrammar !== false) {
      gsHost.hidden = false;
      window.Grammar.renderStrip(P.sentence.chunks, $("resGrammarInner"));
    } else if (gsHost) {
      gsHost.hidden = true;
    }

    /* 收藏状态：统一看生词本 */
    syncResultFav();
  }

  function hideResultPanel() {
    var host = $("resultPanel");
    if (host) host.hidden = true;
  }

  /* ===========================================================
     收藏：单元感知
     单词 → 收单词 / 词组 → 收词组 / 句子 → 收整句
     词组、句子还能逐层拆开，单独收藏里面的单词或词组
     =========================================================== */

  function favSrc() {
    var title = (P.course && P.course.title) ? P.course.title : "";
    return title + (P.sentence ? " · 第" + (P.idx + 1) + "句" : "");
  }

  function unitFavPayload(u) {
    var src = favSrc();
    if (!u) {
      return { kind: "sentence", data: { en: P.sentence.en, zh: P.sentence.zh || "", src: src } };
    }
    if (u.kind === "word") {
      var d = (window.Dict && window.Dict.lookup) ? window.Dict.lookup(u.text) : null;
      return {
        kind: "word",
        data: {
          word: u.text,
          ipa: (d && d.ipa) || "",
          pos: (d && d.pos) || "",
          zh: (d && d.zh) || u.zh || "",
          src: src
        }
      };
    }
    if (u.kind === "phrase") {
      return { kind: "phrase", data: { en: u.text, zh: u.zh || "", src: src } };
    }
    return { kind: "sentence", data: { en: P.sentence.en, zh: P.sentence.zh || "", src: src } };
  }

  function favKindLabel(kind) {
    return kind === "word" ? "这个单词" : (kind === "phrase" ? "这个词组" : "整句");
  }

  function isFavPayload(p) {
    if (!p) return false;
    var key = p.kind === "word" ? p.data.word : p.data.en;
    return window.Store.inNotebook(p.kind, key);
  }

  function toggleFavPayload(p) {
    if (!p) return false;
    var fn = p.kind === "word" ? "toggleWordItem"
      : (p.kind === "phrase" ? "togglePhraseItem" : "toggleSentenceItem");
    var now = window.Store[fn](p.data);
    toast(now ? "已收藏" + favKindLabel(p.kind) : "已取消收藏");
    if (window.UI && window.UI.refreshHome) window.UI.refreshHome();
    return now;
  }

  function syncUnitFav() {
    var u = curUnit();
    var btn = $("udFav");
    if (btn) {
      var on = u ? isFavPayload(unitFavPayload(u)) : false;
      btn.classList.toggle("is-on", on);
      btn.innerHTML = on
        ? '<svg><use href="#i-check"/></svg>已收藏'
        : '<svg><use href="#i-bookmark"/></svg>收藏';
    }
    var more = $("udFavMore");
    if (more) more.hidden = !(u && u.kind !== "word");
  }

  function syncResultFav() {
    var favBtn = $("resFavBtn");
    if (!favBtn || !P.sentence) return;
    var on = window.Store.inNotebook("sentence", P.sentence.en);
    favBtn.classList.toggle("is-on", on);
    favBtn.innerHTML = on
      ? '<svg><use href="#i-check"/></svg>已收藏'
      : '<svg><use href="#i-bookmark"/></svg>收藏';
  }

  function syncLessonFav() {
    var btn = $("ldFav");
    if (!btn) return;
    var p = unitFavPayload(curUnit());
    var on = isFavPayload(p);
    btn.classList.toggle("is-on", on);
    btn.textContent = on ? "已收藏最后一句" : "收藏最后一句";
  }

  /* 完成面板 / 结果面板的「收藏」：按当前单元类型走 */
  function toggleFavorite() {
    if (!P.course || !P.sentence) return;
    var u = (P.mode === "dictation") ? curUnit() : null;
    toggleFavPayload(unitFavPayload(u));
    syncUnitFav();
    syncResultFav();
    syncLessonFav();
  }

  /* ---------- 逐词 / 逐词组收藏面板 ---------- */
  var favCache = { phrases: [], words: [] };
  var _favBound = false;

  function escFav(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function favWordsOf(text) {
    var seen = {};
    var out = [];
    tokenize(text).forEach(function (t) {
      var core = String(t.core || "").trim();
      var low = core.toLowerCase();
      if (!low || seen[low]) return;
      seen[low] = 1;
      var d = (window.Dict && window.Dict.lookup) ? window.Dict.lookup(core) : null;
      var zh = (d && d.zh) || zhOfWord(P.sentence, core) || "";
      if (zh === "—") zh = "";
      out.push({ key: core, ipa: (d && d.ipa) || "", pos: (d && d.pos) || "", zh: zh });
    });
    return out;
  }

  function favPhrasesOf() {
    if (!P.sentence) return [];
    return mergeShortChunks(chunkUnitsOf(P.sentence)).map(function (c) {
      return { key: c.text, zh: c.zh || "" };
    });
  }

  function favChipHtml(kind, item) {
    var on = window.Store.inNotebook(kind, item.key);
    return '<button class="fav-chip' + (on ? " is-on" : "") + '" data-kind="' + kind +
      '" data-key="' + escFav(item.key) + '">' +
      '<b>' + escFav(item.key) + '</b>' +
      (item.zh ? '<small>' + escFav(item.zh) + '</small>' : "") +
      '<i class="fav-tick"><svg><use href="#i-check"/></svg></i></button>';
  }

  function renderFavSheet() {
    if (!P.sentence) return;
    var u = (P.mode === "dictation") ? curUnit() : null;
    var kind = u ? u.kind : "sentence";
    var text = u ? u.text : P.sentence.en;
    var zh = u ? (u.zh || "") : (P.sentence.zh || "");
    var p = unitFavPayload(u);
    var on = isFavPayload(p);

    if ($("favSub")) $("favSub").textContent = text + (zh ? " · " + zh : "");
    var all = $("favAll");
    if (all) {
      all.classList.toggle("is-on", on);
      all.innerHTML = on
        ? '<svg><use href="#i-check"/></svg>已收藏' + favKindLabel(kind)
        : '<svg><use href="#i-bookmark"/></svg>收藏' + favKindLabel(kind);
    }

    favCache.phrases = (kind === "sentence") ? favPhrasesOf() : [];
    favCache.words = (kind === "word") ? [] : favWordsOf(text);

    var psec = $("favPhraseSec"), pbox = $("favPhrases");
    if (psec) psec.hidden = !favCache.phrases.length;
    if (pbox) pbox.innerHTML = favCache.phrases.map(function (c) {
      return favChipHtml("phrase", c);
    }).join("");

    var wsec = $("favWordSec"), wbox = $("favWords");
    if (wsec) wsec.hidden = !favCache.words.length;
    if (wbox) wbox.innerHTML = favCache.words.map(function (c) {
      return favChipHtml("word", c);
    }).join("");
  }

  function toggleFavChip(kind, key) {
    var now = false;
    if (kind === "phrase") {
      var pc = favCache.phrases.filter(function (c) { return c.key === key; })[0];
      if (!pc) return;
      now = window.Store.togglePhraseItem({ en: pc.key, zh: pc.zh, src: favSrc() });
    } else {
      var low = String(key).toLowerCase();
      var wc = favCache.words.filter(function (c) { return c.key.toLowerCase() === low; })[0];
      if (!wc) return;
      now = window.Store.toggleWordItem({
        word: wc.key, ipa: wc.ipa, pos: wc.pos, zh: wc.zh, src: favSrc()
      });
    }
    toast(now ? "已收藏 " + key : "已取消收藏 " + key);
    renderFavSheet();
    syncUnitFav();
    syncLessonFav();
    if (window.UI && window.UI.refreshHome) window.UI.refreshHome();
  }

  function bindFavSheet() {
    if (_favBound) return;
    _favBound = true;
    var mask = $("maskFav");
    if (!mask) return;
    mask.addEventListener("click", function (e) {
      if (e.target.closest("#favAll")) {
        var u = (P.mode === "dictation") ? curUnit() : null;
        toggleFavPayload(unitFavPayload(u));
        renderFavSheet();
        syncUnitFav();
        syncLessonFav();
        return;
      }
      var chip = e.target.closest(".fav-chip");
      if (chip && chip.dataset) toggleFavChip(chip.dataset.kind, chip.dataset.key);
    });
  }

  function openFavSheet() {
    if (!P.open || !P.sentence) return;
    var u = (P.mode === "dictation") ? curUnit() : null;
    if (u && u.kind === "word") { toggleFavorite(); return; }
    bindFavSheet();
    renderFavSheet();
    if (window.VKeyboard) { try { window.VKeyboard.dismiss(); } catch (e) {} }
    if (window.UI && window.UI.openMask) window.UI.openMask("maskFav");
    else { var m = $("maskFav"); if (m) m.hidden = false; }
  }

  /* ---------- 点击空白收起键盘 ---------- */
  var _blankTapBound = false;
  function bindBlankTap() {
    if (_blankTapBound) return;
    _blankTapBound = true;

    var pInner = document.querySelector(".p-inner");
    if (!pInner) return;

    function onBlankTap(ev) {
      if (!P.open || P.mode === "chunks" || !window.VKeyboard || !window.VKeyboard.isOpen()) return;
      /* 只响应直接点在 p-inner 上的（空白区域），点在子元素上的不算 */
      if (ev.target !== pInner) return;
      window.VKeyboard.dismiss();
    }

    pInner.addEventListener("click", onBlankTap);
    pInner.addEventListener("touchend", function (e) {
      if (e.target === pInner) { e.preventDefault(); onBlankTap(e); }
    }, { passive: false });
  }

  function showReveal() {
    var r = $("answerReveal");
    var en = P.sentence.en || "";
    var zh = P.sentence.zh || "";
    /* 单词/词组阶段只揭示当前单元，别把整句答案提前泄露出来 */
    if (P.mode === "dictation") {
      var u = curUnit();
      if (u && u.kind !== "sentence") {
        en = u.text || en;
        zh = u.zh || "";
      }
    }
    renderTapWords($("arEn"), en, $("arMeaning"));
    $("arZh").textContent = zh;
    r.hidden = false;
  }

  /* ===========================================================
     整句听写 · 三档独立内容
     初级：单词 → 词组拼句 → 整句
     中级：词组 → 词组拼句
     高级：整句盲听
     =========================================================== */

  var STAGE_SETS = {
    beginner: ["words", "assemble", "sentence"],
    intermediate: ["phrases", "assemble"],
    advanced: ["sentence"]
  };
  var STAGE_LABELS = { words: "单词", phrases: "词组", assemble: "词组拼句", sentence: "整句" };

  function stageSet() {
    return (P.mode === "dictation") ? (STAGE_SETS[P.level] || ["sentence"]) : ["sentence"];
  }

  function curStage() {
    var arr = stageSet();
    return arr[Math.min(P.stage || 0, arr.length - 1)];
  }

  /* 本句的词组单元（语块）；没有语块数据时按语法规则临时切分 */
  function chunkUnits() {
    return chunkUnitsOf(P.sentence);
  }

  function chunkUnitsOf(s) {
    var chunks = (s.chunks && s.chunks.length)
      ? s.chunks
      : (window.Grammar ? window.Grammar.inferChunks(s.en) : []);
    return chunks.map(function (c) {
      var parts = c.parts || [{ t: c.text || "", zh: "" }];
      var text = parts.map(function (p) { return p.t; }).join(" ").trim();
      var zh = parts.map(function (p) { return p.zh || ""; })
        .filter(function (z) { return z && z !== "—"; }).join("·");
      return { text: text, zh: zh };
    }).filter(function (u) { return u.text; });
  }

  /* 把「单个词」的语块并进相邻语块，中级练到的是真正的词组，
     而不是又回到一个词一个词 */
  function mergeShortChunks(list) {
    var out = [];
    list.forEach(function (c) {
      var text = String(c.text || "").trim();
      if (!text) return;
      var n = text.split(/\s+/).length;
      var last = out[out.length - 1];

      /* 句首孤词：先留着，和下一个语块合并（如 I + would like） */
      if (n < 2 && !last) {
        out.push({ text: text, zh: c.zh, single: true });
        return;
      }
      if (last && last.single) {
        last.text += " " + text;
        last.zh = [last.zh, c.zh].filter(Boolean).join("·");
        last.single = false;
        return;
      }
      /* 句中的孤词并到前一个语块，最多拼到 4 个词 */
      if (n < 2 && last && last.text.split(/\s+/).length < 4) {
        last.text += " " + text;
        last.zh = [last.zh, c.zh].filter(Boolean).join("·");
        return;
      }
      out.push({ text: text, zh: c.zh });
    });
    return out.map(function (o) {
      return { text: o.text, zh: o.zh };
    });
  }

  /* ===========================================================
     逐单元题单：初级 词+词组+整句 / 中级 词组+整句 / 高级 整句
     整课拉平成一条序列，分母就是这条序列的长度
     =========================================================== */

  function zhWordsOf(s) {
    var out = [];
    (s.chunks || []).forEach(function (c) {
      (c.parts || []).forEach(function (p) {
        String(p.t || "").split(/\s+/).filter(Boolean).forEach(function (w) {
          var core = w.replace(/^[^A-Za-z']+/, "").replace(/[^A-Za-z']+$/, "").toLowerCase();
          if (core) out.push({ w: core, zh: p.zh || "" });
        });
      });
    });
    return out;
  }

  /* 单词的中文：按顺序在语块 parts 里找同名单词，找不到就空着 */
  function zhOfWord(s, core) {
    var list = zhWordsOf(s);
    var key = String(core).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (list[i].w === key) {
        var z = list[i].zh;
        list.splice(0, i + 1);
        return z === "—" ? "" : z;
      }
    }
    return "";
  }

  function buildUnits() {
    var out = [];
    (P.course.sentences || []).forEach(function (s, si) {
      var toks = tokenize(s.en);
      /* 初级：每句只挑两个「重点实词」练拼写，再练词组和整句。
         和参考产品一致：题量明显多于中级，但不会把每个词都拆出来。 */
      if (P.level === "beginner") {
        var cand = [];
        var seen = {};
        toks.forEach(function (tk, ti) {
          var core = tk.core || "";
          var low = core.toLowerCase();
          if (!core || isFunc(low) || low.length < 2) return;
          if (seen[low]) return;
          seen[low] = 1;
          cand.push({ ti: ti, core: core, len: core.length });
        });
        /* 先按词长挑最值得练的两个，再按句中顺序排回去 */
        cand.sort(function (a, b) { return b.len - a.len; });
        cand.slice(0, 2).sort(function (a, b) { return a.ti - b.ti; }).forEach(function (c) {
          /* 单词释义优先用本地词典，拿不到再用语块中文兜底 */
          var zh = "";
          if (window.Dict && window.Dict.lookup) {
            var ent = window.Dict.lookup(c.core);
            if (ent && ent.zh) zh = ent.zh;
          }
          if (!zh) zh = zhOfWord(s, c.core);
          out.push({ kind: "word", si: si, ti: c.ti, text: c.core, zh: zh });
        });
      }
      if (P.level !== "advanced") {
        mergeShortChunks(chunkUnitsOf(s)).forEach(function (c, ci) {
          out.push({ kind: "phrase", si: si, ci: ci, text: c.text, zh: c.zh });
        });
      }
      out.push({ kind: "sentence", si: si, text: s.en, zh: s.zh || "" });
    });
    return out;
  }

  function curUnit() { return P.units[P.unit]; }

  function firstUnitOfSentence(si) {
    for (var i = 0; i < P.units.length; i++) {
      if (P.units[i].si === si) return i;
    }
    return 0;
  }

  /* ---------------- 单元渲染 ---------------- */

  function renderUnit() {
    var u = curUnit();
    if (!u) return;
    P.idx = u.si;
    P.sentence = P.course.sentences[P.idx];
    P.tokens = tokenize(P.sentence.en);
    P.unitDone = false;
    P.finished = false;
    P.revealed = false;
    P.unitWrong = 0;
    P.unitTyped = "";
    P.wrongCount = 0;
    P.submitCount = 0;

    showPane("pane-unit");
    clearFeedback();
    $("unitDone").hidden = true;
    $("practice").classList.remove("is-unit-done");

    /* 三档统一：当前单元（词 / 词组 / 整句）都拆成逐词槽，按词确认，
       区别只在单元内容与题量——和参考产品一致 */
    P.tokens = tokenize(u.text);
    P.slots = P.tokens.map(function () { return { typed: "", right: false, wrong: false }; });
    P.active = 0;
    P.slotEls = [];
    P.wordTones = (u.kind === "sentence")
      ? extractWordTones(P.sentence.chunks, P.tokens) : [];

    renderHeader();
    renderImage();
    renderScene();
    renderGrammar();
    updateModeTag();
    setDockNextLabel("提交");

    var st0 = window.Store.state.settings;
    /* 答案灰字 / 进入新词块自动显示答案：打开后自动亮起「提示」 */
    if (st0.showGhost || st0.autoGhost) P.hintOn = true;
    syncHintBtn();
    var hint = $("unitHint");
    hint.textContent = u.kind === "sentence" ? (P.sentence.zh || "") : (u.zh || "");
    hint.classList.toggle("is-sentence", u.kind === "sentence");
    hint.style.display = st0.showZh ? "" : "none";
    /* 听写单元已有单元级中文提示，隐藏整句译文，避免提前泄露整句意思 */
    $("pZh").style.display = "none";

    paintUnit();
    focusStage();

    if (window.WebTTS && window.WebTTS.prefetch && P.sentence) {
      try { window.WebTTS.prefetch(P.sentence.en); } catch (e) {}
    }
  }

  function paintUnit() {
    var u = curUnit();
    if (!u) return;
    var card = $("unitCard");
    var host = $("unitText");
    card.classList.toggle("is-sentence", u.kind === "sentence");
    card.classList.toggle("is-word", u.kind === "word");
    card.classList.toggle("is-phrase", u.kind === "phrase");
    host.innerHTML = "";
    P.slotEls = [];

    /* 单词 / 词组 / 整句统一按「逐词槽」渲染：一个词一个下划线槽 */
    P.tokens.forEach(function (tk, i) {
      var slot = P.slots[i];
      if (!slot) return;
      var s = document.createElement("span");
      s.className = "uc-word";
      s.dataset.i = i;
      s.style.minWidth = Math.max(30, tk.core.length * 10) + "px";
      s.classList.toggle("is-right", !!slot.right);
      s.classList.toggle("is-wrong", !!slot.wrong && !slot.right);
      s.classList.toggle("is-active", i === P.active && !P.unitDone && !slot.right);

      if (slot.right || P.revealed) {
        s.textContent = tk.core + (P.revealed ? tk.punct : "");
      } else {
        /* 整句连续输入：每个词都显示已输入的内容，不再只显示当前格 */
        s.textContent = slot.typed || "";
        /* 提交判错后：错词下方直接给出正确拼写，看得具体清楚 */
        if (slot.wrong && P.submitCount > 0) {
          var fix = document.createElement("em");
          fix.className = "uc-fix";
          fix.textContent = tk.core;
          s.appendChild(fix);
        }
        /* 答案提示 / 答案灰字：空格上显示灰色答案，输入后自然覆盖 */
        if (!slot.typed && P.hintOn && !slot.wrong) {
          var ghost = document.createElement("em");
          ghost.className = "uc-ghost";
          ghost.textContent = tk.core;
          s.appendChild(ghost);
        }
        if (i === P.active && !P.unitDone && !slot.wrong) {
          var caret = document.createElement("i");
          caret.className = "uc-caret";
          s.appendChild(caret);
        }
      }

      s.addEventListener("click", function () {
        if (P.unitDone || slot.right) return;
        /* 提交后点红色的词 = 清掉重打 */
        if (P.submitCount > 0 && slot.wrong && slot.typed) {
          slot.typed = "";
          slot.wrong = false;
        }
        P.active = i;
        paintUnit();
        window.Speech.resume && window.Speech.resume();
        window.Speech.speakWord(tk.core);
        window.VKeyboard && window.VKeyboard.show();
      });

      host.appendChild(s);
      P.slotEls[i] = s;
    });
  }

  function paintUnitTyped() {
    paintUnit();
  }

  /* ---------------- 判题 ---------------- */

  function unitShake() {
    var card = $("unitCard");
    card.classList.remove("is-wrong");
    void card.offsetWidth;
    card.classList.add("is-wrong");
    if (window.Store.state.settings.sfxOnError) window.Sfx.error();
  }

  /* 底部主按钮：练习中是「提交」，答完变「下一题」 */
  function setDockNextLabel(txt) {
    var b = document.getElementById("btnNext");
    var sp = b && b.querySelector("span");
    if (sp) sp.textContent = txt;
  }

  /* 答案提示按钮的高亮状态 */
  function syncHintBtn() {
    var b = document.getElementById("btnHint");
    if (b) b.classList.toggle("is-on", !!P.hintOn);
  }

  /* ---------- 练完后的可点单词：点词发音 + 查看意思 ---------- */
  function showTapMeaning(host, core) {
    if (!host) return;
    var d = (window.Dict && window.Dict.lookup) ? window.Dict.lookup(core) : null;
    host.innerHTML = "";
    if (!d || (!d.ipa && !d.zh)) { host.hidden = true; return; }
    if (d.ipa) {
      var b = document.createElement("b");
      b.textContent = d.ipa;
      host.appendChild(b);
    }
    var s = document.createElement("span");
    s.textContent = d.zh || "";
    host.appendChild(s);
    host.hidden = false;
  }

  function speakTapWord(core, meanHost) {
    if (!core) return;
    if (window.Speech) {
      try { window.Speech.stop(); } catch (e) {}
      if (window.Speech.resume) window.Speech.resume();
      window.Speech.speakWord(core);
    }
    showTapMeaning(meanHost, core);
  }

  function renderTapWords(host, text, meanHost) {
    if (!host) return;
    host.innerHTML = "";
    if (meanHost) { meanHost.hidden = true; meanHost.innerHTML = ""; }
    var toks = tokenize(text || "");
    toks.forEach(function (tk, i) {
      if (tk.lead) host.appendChild(document.createTextNode(tk.lead));
      if (tk.core) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tap-word";
        b.textContent = tk.core;
        b.addEventListener("click", function () {
          var ons = host.querySelectorAll(".tap-word.is-on");
          for (var k = 0; k < ons.length; k++) ons[k].classList.remove("is-on");
          b.classList.add("is-on");
          speakTapWord(tk.core, meanHost);
        });
        host.appendChild(b);
      } else {
        host.appendChild(document.createTextNode(tk.raw || ""));
      }
      if (tk.punct) host.appendChild(document.createTextNode(tk.punct));
      if (i < toks.length - 1) host.appendChild(document.createTextNode(" "));
    });
  }

  function correctUnit() {
    var u = curUnit();
    if (!u || P.unitDone) return;
    P.unitDone = true;
    P.finished = true;
    setDockNextLabel("下一题");

    clearFeedback();
    renderTapWords($("udWord"), u.text, $("udMeaning"));
    $("udWord").classList.toggle("is-long", u.text.length > 16);
    /* 单词单元：释义行已带音标+中文，就不要再重复一行 */
    if (u.kind === "word") {
      showTapMeaning($("udMeaning"), u.text);
      $("udZh").textContent = $("udMeaning").hidden ? (u.zh || "") : "";
    } else {
      $("udZh").textContent = u.zh || "";
    }
    $("udPillText").textContent = P.wrongCount > 0 ? "写错 " + P.wrongCount + " 次" : "一遍过";
    $("unitDone").hidden = false;
    $("pane-unit").hidden = true;
    $("practice").classList.add("is-unit-done");
    syncUnitFav();
    window.Sfx.success();
    /* 完成单词后立刻读一遍这个词，强化音形对应 */
    if (u.kind === "word" && window.Speech) {
      if (window.Speech.resume) window.Speech.resume();
      window.Speech.speakWord(u.text);
    }

    if (u.kind === "sentence") {
      window.Store.markDone(P.course.id, P.idx, true, P.mode);
    }
    /* 答对后收起键盘，让反馈页占满整屏 */
    hideVK();
  }

  function retryUnit() {
    var u = curUnit();
    if (!u) return;
    P.unitDone = false;
    P.finished = false;
    P.revealed = false;
    P.unitTyped = "";
    P.wrongCount = 0;
    $("unitDone").hidden = true;
    $("practice").classList.remove("is-unit-done");
    setDockNextLabel("提交");
    showPane("pane-unit");
    /* 三档统一：再练时把当前单元重新拆成逐词槽 */
    P.tokens = tokenize(u.text);
    P.slots = P.tokens.map(function () { return { typed: "", right: false, wrong: false }; });
    P.active = 0;
    paintUnit();
    playCurrent(true);
    /* 重新答题时把键盘叫回来 */
    if (window.VKeyboard && window.VKeyboard.isEnabled()) {
      window.VKeyboard.setLocked(true);
      window.VKeyboard.show();
    }
  }

  /* ---------------- 播放 ---------------- */

  function playCurrent(force) {
    if (!P.open || !P.sentence) return;
    var st = window.Store.state.settings;
    if (!force && !st.autoPlayNext) return;
    var u = curUnit();
    primeSpeech();
    if (!u) return;
    /* 解除上一次 stop() 留下的 800ms 静音锁，否则这次自动读音会被直接吞掉 */
    if (window.Speech && window.Speech.resume) window.Speech.resume();
    if (u.kind === "word") window.Speech.speakWord(u.text);
    else if (u.kind === "phrase") window.Speech.speakSequence([u.text], st.rate || 1);
    else window.Speech.speakRepeated(P.sentence.en);
  }

  function enterUnit() {
    renderUnit();
    var u = curUnit();
    /* 单词/词组是当前题目的「听力题干」，每次进入都自动读一遍；
       整句仍遵循「切换句子自动播放」设置 */
    playCurrent(!!u && u.kind !== "sentence");
  }

  /* 本阶段要依次播放的内容；返回 null 表示直接读整句 */
  function stageAudioTexts() {
    var stg = curStage();
    if (stg === "words") return P.tokens.map(function (t) { return t.core; });
    if (stg === "phrases") return chunkUnits().map(function (u) { return u.text; });
    return null;
  }

  function playStage() {
    if (!P.sentence || !P.open) return;
    var texts = stageAudioTexts();
    var st = window.Store.state.settings;
    if (texts && texts.length) window.Speech.speakSequence(texts, st.rate || 1);
    else window.Speech.speakRepeated(P.sentence.en);
  }

  /* 一句里所有会被朗读的文本：整句、每个单词、语法词块、合并后的词组 */
  function audioTextsOfSentence(s) {
    var out = [s.en];
    tokenize(s.en).forEach(function (t) { if (t.core) out.push(t.core); });
    var chunks = chunkUnitsOf(s);
    chunks.forEach(function (u) { out.push(u.text); });
    mergeShortChunks(chunks).forEach(function (u) { out.push(u.text); });
    return out;
  }

  /* 预取当前句与下一句的全部音频：切换单元/句子时不再等网络 */
  function warmAudio() {
    if (!window.WebTTS || !window.WebTTS.preload || !P.course) return;
    var list = [];
    [P.idx, P.idx + 1].forEach(function (i) {
      var s = (P.course.sentences || [])[i];
      if (s) list = list.concat(audioTextsOfSentence(s));
    });
    try { window.WebTTS.preload(list); } catch (e) {}
  }

  /* 按阶段切换内置键盘：整句听写全程用内置键盘（单词阶段也要手动拼写） */
  function applyStageKeyboard() {
    if (!window.VKeyboard || !window.VKeyboard.isEnabled()) return;
    /* 语块拼句只点词块，不需要键盘 */
    if (P.mode === "chunks") {
      window.VKeyboard.setLocked(false);
      window.VKeyboard.hide();
      return;
    }
    window.VKeyboard.setLocked(true);
    window.VKeyboard.show();
  }

  /* 输入框式听写：逐个拼写 unit（单词/词组） */
  function renderInputDrill(units) {
    showPane("pane-blank");
    P.revealed = false;
    P.finished = false;
    P.blanks = [];

    var host = $("blankLine");
    host.innerHTML = "";

    units.forEach(function (u, k) {
      if (k > 0) {
        var sep = document.createElement("span");
        sep.className = "blank-sep";
        sep.textContent = "／";
        host.appendChild(sep);
      }
      var inp = document.createElement("input");
      inp.className = "blank-input";
      inp.type = "text";
      inp.autocomplete = "off";
      inp.autocapitalize = "off";
      inp.spellcheck = false;
      inp.style.width = Math.max(72, u.text.length * 13 + 24) + "px";
      inp.addEventListener("input", function () {
        sfx();
        inp.classList.remove("is-wrong");
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        e.preventDefault();
        var next = null;
        for (var j = k + 1; j < P.blanks.length; j++) {
          if (!P.blanks[j].el.value.trim()) { next = P.blanks[j].el; break; }
        }
        if (next) next.focus();
        else checkInputDrill();
      });
      host.appendChild(inp);
      P.blanks.push({ el: inp, core: u.text });
    });

    setTimeout(function () {
      if (P.blanks[0]) P.blanks[0].el.focus();
    }, 150);
  }

  function checkInputDrill() {
    var ok = true;
    P.blanks.forEach(function (b) {
      var v = b.el.value.trim().replace(/\s+/g, " ");
      if (v && same(v, b.core)) {
        b.el.classList.remove("is-wrong");
        b.el.classList.add("is-right");
        b.el.value = b.core;
      } else {
        b.el.classList.remove("is-right");
        b.el.classList.add("is-wrong");
        ok = false;
      }
    });
    if (ok) {
      P.finished = true;
      window.Sfx.success();
      setFeedback(true, "这一关过了");
      finishStage();
    } else {
      if (window.Store.state.settings.sfxOnError) window.Sfx.error();
      setFeedback(false, "还有没写对的地方，再听一遍？");
    }
  }

  /* 一关完成：还有下一关就自动进入，否则本句完成 */
  function finishStage() {
    var arr = stageSet();
    var i = Math.min(P.stage || 0, arr.length - 1);
    if (i < arr.length - 1) {
      P.stage = i + 1;
      setFeedback(true, "过关 · 下一关：" + (STAGE_LABELS[arr[P.stage]] || ""));
      setTimeout(function () {
        if (!P.open) return;
        render();
        playStage();
      }, 1000);
      return;
    }
    var st = window.Store.state.settings;
    window.Store.markDone(P.course.id, P.idx, true, P.mode);
    hideVK();
    showReveal();
    if (st.showResult) showResultPanel();
    if (st.autoNext) setTimeout(function () { next(); }, 1500);
  }

  /* ===========================================================
     模式 2：语块拼句
     =========================================================== */

  function buildChunkItems() {
    if (P.level === "advanced") {
      return P.tokens.map(function (t, i) {
        return { id: "w" + i, text: t.core, order: i };
      });
    }
    var chunks = P.sentence.chunks || window.Grammar.inferChunks(P.sentence.en);
    var out = [];
    var order = 0;
    chunks.forEach(function (c, ci) {
      var parts = c.parts || [{ t: c.text || "" }];
      var text = parts.map(function (p) { return p.t; }).join(" ");
      out.push({ id: "c" + ci, text: text, order: order++, tone: c.tone || window.Grammar.TONES[ci % 5] });
    });
    return out;
  }

  function renderChunks() {
    showPane("pane-chunks");
    P.revealed = false;
    P.finished = false;

    var items = buildChunkItems();
    P.bank = items.slice();
    P.answer = [];

    /* 打乱，确保不是原顺序 */
    var shuffled = items.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t;
    }
    if (items.length > 2 && shuffled.every(function (x, k) { return x.order === k; })) {
      shuffled.push(shuffled.shift());
    }
    P.bankOrder = shuffled;

    paintChunks();
    focusStage();
  }

  function paintChunks() {
    var ans = $("chunkAnswer");
    ans.innerHTML = "";
    ans.className = "answer-line";
    if (!P.answer.length) {
      var ph = document.createElement("span");
      ph.className = "al-placeholder";
      ph.textContent = P.level === "advanced" ? "点击下方单词，按顺序拼成句子" : "点击下方词块，按顺序拼成句子";
      ans.appendChild(ph);
    } else {
      P.answer.forEach(function (item, i) {
        var b = document.createElement("button");
        b.className = "wchip in-answer";
        b.textContent = item.text;
        b.title = "点击移回";
        b.addEventListener("click", function () {
          P.answer.splice(i, 1);
          P.bank.push(item);
          sfx();
          paintChunks();
        });
        ans.appendChild(b);
      });
    }

    var bank = $("wordbank");
    bank.innerHTML = "";
    P.bankOrder.forEach(function (item) {
      if (P.bank.indexOf(item) < 0) return;
      var b = document.createElement("button");
      b.className = "wchip";
      b.textContent = item.text;
      if (item.tone) b.classList.add("t-" + item.tone);
      b.addEventListener("click", function () {
        P.bank.splice(P.bank.indexOf(item), 1);
        P.answer.push(item);
        sfx();
        paintChunks();
        if (!P.bank.length) setTimeout(checkChunks, 220);
      });
      bank.appendChild(b);
    });
  }

  function checkChunks() {
    var ok = P.answer.length === P.bankOrder.length &&
      P.answer.every(function (it, i) { return it.order === i; });

    var ans = $("chunkAnswer");
    if (ok) {
      ans.classList.add("is-right");
      P.finished = true;
      window.Sfx.success();
      setFeedback(true, "语序完全正确");
      finishStage();
    } else {
      ans.classList.add("is-wrong");
      if (window.Store.state.settings.sfxOnError) window.Sfx.error();
      setFeedback(false, "顺序还不对，再想想主干在哪");
      setTimeout(function () {
        ans.classList.remove("is-wrong");
      }, 900);
    }
  }

  /* ===========================================================
     模式 3：填空
     =========================================================== */

  function renderBlank() {
    showPane("pane-blank");
    P.tokens = tokenize(P.sentence.en);
    P.blanks = [];
    P.blankActive = 0;
    P.finished = false;
    P.revealed = false;
    var vk = vkOn();

    var content = P.tokens.map(function (t, i) { return { t: t, i: i }; })
      .filter(function (o) { return !isFunc(o.t.core); });

    var pick;
    if (P.level === "full") pick = content;
    else pick = content.filter(function (_, k) { return k % 2 === 0; });
    if (!pick.length) pick = content.slice(0, 1);

    var blankSet = {};
    pick.forEach(function (o) { blankSet[o.i] = true; });

    var host = $("blankLine");
    host.innerHTML = "";

    P.tokens.forEach(function (tk, i) {
      if (blankSet[i]) {
        var inp = document.createElement("input");
        inp.className = "blank-input";
        inp.dataset.i = i;
        inp.autocomplete = "off";
        inp.spellcheck = false;
        inp.style.width = Math.max(56, tk.core.length * 14 + 18) + "px";
        /* 手机端由内置键盘输入：输入框只负责显示，禁止唤起系统键盘 */
        if (vk) {
          inp.readOnly = true;
          inp.setAttribute("inputmode", "none");
        }
        var bi = P.blanks.length;
        inp.addEventListener("focus", function () {
          P.blankActive = bi;
          paintBlankFocus();
        });
        inp.addEventListener("click", function () {
          P.blankActive = bi;
          paintBlankFocus();
        });
        inp.addEventListener("input", function () {
          sfx();
          inp.classList.remove("is-wrong");
          if (inp.value.length >= tk.core.length + 1) blankFocusNext(bi);
        });
        inp.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); checkBlank(); }
        });
        host.appendChild(inp);
        P.blanks.push({ i: i, el: inp, core: tk.core });
        if (tk.punct) {
          var p = document.createElement("span");
          p.className = "blank-word";
          p.textContent = tk.punct;
          host.appendChild(p);
        }
      } else {
        var sp = document.createElement("span");
        sp.className = "blank-word";
        sp.textContent = tk.core + tk.punct;
        host.appendChild(sp);
      }
    });

    paintBlankFocus();
    var first = P.blanks[0] && P.blanks[0].el;
    if (first && !vk) setTimeout(function () { first.focus(); }, 120);
  }

  /* 填空：高亮当前空位，并保证它在键盘上方可见 */
  function paintBlankFocus() {
    if (!P.blanks) return;
    P.blanks.forEach(function (b, i) {
      b.el.classList.toggle("is-active", i === P.blankActive);
    });
    var cur = P.blanks[P.blankActive];
    if (cur && vkOn()) {
      try { cur.el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
  }

  function blankFocusNext(bi) {
    if (!P.blanks || bi + 1 >= P.blanks.length) return;
    P.blankActive = bi + 1;
    paintBlankFocus();
    var nb = P.blanks[P.blankActive];
    if (nb && !vkOn()) { try { nb.el.focus(); } catch (e) {} }
  }

  /* 内置键盘 → 填空模式 */
  function blankKey(k) {
    if (!P.blanks || !P.blanks.length) return;
    if (P.finished) {
      if (k === "Enter" || k === " ") next();
      return;
    }
    var cur = P.blanks[P.blankActive] || P.blanks[0];
    if (!cur) return;
    if (k === "Backspace") {
      cur.el.value = cur.el.value.slice(0, -1);
      cur.el.classList.remove("is-wrong");
      sfx();
      return;
    }
    if (k === " ") { blankFocusNext(P.blankActive); return; }
    if (k === "Enter") { checkBlank(); return; }
    if (k.length === 1 && /[A-Za-z'’\-]/.test(k)) {
      cur.el.value += k;
      cur.el.classList.remove("is-wrong");
      sfx();
      if (cur.el.value.length >= cur.core.length + 1) blankFocusNext(P.blankActive);
    }
  }

  function checkBlank() {
    var ok = true;
    P.blanks.forEach(function (b) {
      if (same(b.el.value.trim(), b.core)) {
        b.el.classList.add("is-right");
        b.el.classList.remove("is-wrong");
        b.el.value = b.core;
      } else {
        b.el.classList.add("is-wrong");
        b.el.classList.remove("is-right");
        ok = false;
      }
    });
    if (ok) {
      P.finished = true;
      hideVK();
      window.Sfx.success();
      setFeedback(true, "填空全部正确");
      finishStage();
    } else {
      if (window.Store.state.settings.sfxOnError) window.Sfx.error();
      setFeedback(false, "红色的空再想想");
    }
  }

  /* ===========================================================
     模式 4：阅读跟打
     =========================================================== */

  function renderRead() {
    showPane("pane-read");
    P.finished = false;
    P.revealed = true;

    var text = P.sentence.en;
    var src = $("readSource");
    src.innerHTML = "";
    var span = document.createElement("div");
    span.style.whiteSpace = "pre-wrap";
    P.readChars = [];

    for (var i = 0; i < text.length; i++) {
      var ch = document.createElement("span");
      ch.className = "ch";
      ch.textContent = text[i];
      span.appendChild(ch);
      P.readChars.push(ch);
    }
    src.appendChild(span);

    if (P.sentence.zh) {
      var zh = document.createElement("span");
      zh.className = "rs-zh";
      zh.textContent = P.sentence.zh;
      src.appendChild(zh);
    }

    var ta = $("readInput");
    var vk = vkOn();
    ta.value = "";
    ta.classList.remove("is-wrong");
    /* 手机端由内置键盘输入：textarea 只负责显示，禁止唤起系统键盘 */
    if (vk) {
      ta.readOnly = true;
      ta.setAttribute("inputmode", "none");
    } else {
      ta.readOnly = false;
      ta.removeAttribute("inputmode");
    }
    ta.oninput = onReadInput;
    ta.onkeydown = function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); next(); }
    };
    if (!vk) setTimeout(function () { ta.focus(); }, 100);
  }

  function onReadInput() {
    var ta = $("readInput");
    var typed = ta.value;
    var text = P.sentence.en;
    var wrong = 0;

    for (var i = 0; i < P.readChars.length; i++) {
      var c = P.readChars[i];
      c.classList.remove("ok", "bad", "cur");
      if (i < typed.length) {
        if (typed[i].toLowerCase() === text[i].toLowerCase()) c.classList.add("ok");
        else { c.classList.add("bad"); wrong++; }
      } else if (i === typed.length) {
        c.classList.add("cur");
      }
    }

    ta.classList.toggle("is-wrong", wrong > 0);

    if (typed.length >= text.length && !P.finished) {
      if (wrong === 0) {
        P.finished = true;
        hideVK();
        window.Sfx.success();
        setFeedback(true, "整句跟打完成，一字不差");
        window.Store.markDone(P.course.id, P.idx, true, P.mode);
        showReveal();
        if (window.Store.state.settings.autoNext) setTimeout(next, 1400);
      } else {
        setFeedback(false, "有 " + wrong + " 个字符不对，红色的地方看一下");
      }
    }
  }

  /* 内置键盘 → 阅读跟打 */
  function readKey(k) {
    var ta = $("readInput");
    if (!ta) return;
    if (P.finished) {
      if (k === "Enter" || k === " ") next();
      return;
    }
    if (k === "Backspace") {
      ta.value = ta.value.slice(0, -1);
      onReadInput();
      return;
    }
    if (k === "Enter") return;   /* 跟打不需要换行 */
    if (k.length === 1) {
      ta.value += k;
      onReadInput();
    }
  }

  /* ===========================================================
     模式 5：打字练习
     =========================================================== */

  function maskOf(word) {
    var lvl = P.level;
    var n = word.length;
    if (lvl === "easy") return Math.min(2, n);
    if (lvl === "normal") return Math.min(1, n);
    return 0;
  }

  function renderTyping() {
    showPane("pane-typing");
    P.typingWords = P.tokens.map(function (t) { return t.core; });
    P.typingIdx = 0;
    P.finished = false;
    P.revealed = true;

    var dots = $("typingProgress");
    dots.textContent = "第 1 / " + P.typingWords.length + " 个单词";

    var inp = $("typingInput");
    var vk = vkOn();
    inp.value = "";
    /* 手机端由内置键盘输入：输入框只负责显示，禁止唤起系统键盘 */
    if (vk) {
      inp.readOnly = true;
      inp.setAttribute("inputmode", "none");
    } else {
      inp.readOnly = false;
      inp.removeAttribute("inputmode");
    }
    inp.oninput = onTypingInput;
    inp.onkeydown = function (e) {
      if (e.key === "Enter") { e.preventDefault(); onTypingInput(); }
    };
    paintTypingWord();
    if (!vk) setTimeout(function () { inp.focus(); }, 100);
  }

  function paintTypingWord() {
    var host = $("typingWord");
    var word = P.typingWords[P.typingIdx] || "";
    var typed = $("typingInput").value || "";
    var show = maskOf(word);
    host.innerHTML = "";

    for (var i = 0; i < word.length; i++) {
      var s = document.createElement("span");
      var ch = word[i];
      if (i < typed.length && typed[i].toLowerCase() === ch.toLowerCase()) {
        s.className = "tw-done";
        s.textContent = ch;
      } else if (i < show) {
        s.className = "tw-shown";
        s.textContent = ch;
      } else {
        s.className = "tw-mask";
        s.textContent = ch === " " ? " " : "_";
      }
      host.appendChild(s);
    }

    var dots = $("typingProgress");
    if (dots) dots.textContent = "第 " + Math.min(P.typingIdx + 1, P.typingWords.length) + " / " + P.typingWords.length + " 个单词";
  }

  function onTypingInput() {
    var inp = $("typingInput");
    var word = P.typingWords[P.typingIdx] || "";
    sfx();
    paintTypingWord();

    if (inp.value.toLowerCase() === word.toLowerCase()) {
      P.typingIdx++;
      inp.value = "";
      /* 完成一个单词后立刻读一遍刚打完的词（含最后一个） */
      if (window.Store.state.settings.autoPlayWord && window.Speech) {
        if (window.Speech.resume) window.Speech.resume();
        window.Speech.speakWord(word);
      }
      if (P.typingIdx >= P.typingWords.length) {
        P.finished = true;
        hideVK();
        window.Sfx.success();
        setFeedback(true, "全部单词打完");
        window.Store.markDone(P.course.id, P.idx, true, P.mode);
        showReveal();
        if (window.Store.state.settings.autoNext) setTimeout(next, 1400);
        return;
      }
      paintTypingWord();
    }
  }

  /* 内置键盘 → 打字练习 */
  function typingKey(k) {
    var inp = $("typingInput");
    if (!inp || P.finished) return;
    if (k === "Backspace") {
      inp.value = inp.value.slice(0, -1);
      sfx();
      paintTypingWord();
      return;
    }
    if (k === "Enter" || k === " ") { onTypingInput(); return; }
    if (k.length === 1 && /[A-Za-z'’\-]/.test(k)) {
      inp.value += k;
      onTypingInput();
    }
  }

  /* ===========================================================
     渲染入口
     =========================================================== */

  function render() {
    P.sentence = P.course.sentences[P.idx];
    P.tokens = tokenize(P.sentence.en);
    P.finished = false;
    P.revealed = false;

    clearFeedback();
    renderHeader();
    renderImage();
    renderScene();
    renderZh();
    renderGrammar();
    updateModeTag();
    /* 隐藏结果面板 */
    hideResultPanel();
    /* 收起上一题遗留的完成页：从听写切到其它模式时不能挡住新题 */
    var udEl = $("unitDone");
    if (udEl) udEl.hidden = true;
    $("practice").classList.remove("is-unit-done");

    if (P.mode === "dictation") {
      /* 听写走逐单元题单：一屏一个单元（词 / 词组 / 整句） */
      $("practice").classList.add("is-unit");
      renderUnit();
    }
    else {
      setDockNextLabel("下一题");
      $("practice").classList.remove("is-unit");
      if (P.mode === "chunks") renderChunks();
      else if (P.mode === "blank") renderBlank();
      else if (P.mode === "read") renderRead();
      else if (P.mode === "typing") renderTyping();
    }

    applyStageKeyboard();

    var st = window.Store.state.settings;
    var pt = $("pTimer");
    if (pt) pt.hidden = (P.mode === "dictation" || !st.showTimer);
    $("btnGrammarToggle").classList.toggle("is-on", !!st.showGrammar);

    /* 提前把当前句和下一句的音频缓存好，切句/重听时几乎没有延迟 */
    if (window.WebTTS && window.WebTTS.prefetch && P.sentence) {
      try {
        window.WebTTS.prefetch(P.sentence.en);
        var nx = P.course.sentences[P.idx + 1];
        if (nx) window.WebTTS.prefetch(nx.en);
      } catch (e) {}
    }
  }

  function focusStage() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }

  /* ===========================================================
     计时
     =========================================================== */

  function startTimer() {
    P.startedAt = Date.now();
    stopTimer();
    P.timer = setInterval(function () {
      var s = Math.floor((Date.now() - P.startedAt) / 1000);
      $("pTimer").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    }, 500);
  }
  function stopTimer() {
    if (P.timer) clearInterval(P.timer);
    P.timer = null;
  }

  /* ===========================================================
     导航
     =========================================================== */

  /* 自动播放：听写按当前单元内容读，其它模式读整句 */
  function playSentence() {
    if (P.mode === "dictation") playCurrent(false);
    else playStage();
  }

  function next() {
    if (!P.course) return;
    if (P.mode === "dictation") {
      if (P.unit < P.units.length - 1) {
        P.unit++;
        enterUnit();
      } else {
        showLessonDone();
      }
      return;
    }
    if (P.idx < P.course.sentences.length - 1) {
      P.idx++;
      render();
      warmAudio();
      playSentence();
    } else {
      toast("这一课练完了，换一课试试？");
      setFeedback(true, "本课已练到最后一句");
    }
  }

  function prev() {
    if (!P.course) return;
    if (P.mode === "dictation") {
      if (P.unit > 0) {
        P.unit--;
        enterUnit();
      }
      return;
    }
    if (P.idx > 0) {
      P.idx--;
      render();
      warmAudio();
      playSentence();
    }
  }

  function goto(i) {
    if (i < 0 || i >= P.course.sentences.length) return;
    /* 先关列表弹窗（会停掉旧声音），再渲染并播放新句子 */
    if (window.UI) window.UI.closeMask("maskList");
    if (P.mode === "dictation") {
      warmAudio();
      P.unit = firstUnitOfSentence(i);
      window.Speech.resume && window.Speech.resume();
      enterUnit();
      return;
    }
    P.idx = i;
    render();
    warmAudio();
    playSentence();
  }

  /* 移动端：延迟发声前先在（可能存在的）手势栈里 prime 一次引擎。
     Edge/Chrome 手机会把「非用户触发的 speak」静默丢弃，先 prime 可显著降低概率。 */
  function primeSpeech() {
    if (window.Speech && window.Speech.prime) window.Speech.prime();
  }

  /* ===========================================================
     课时完成：成功页 + 下一关 / 上一关
     =========================================================== */

  function showLessonDone() {
    var list = window.Store.courses() || [];
    var i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].id === P.course.id) { i = k; break; }
    var li = levelInfo();
    var sub = document.getElementById("ldSub");
    if (sub) sub.textContent = (P.course.title || "本课") + " · " + li.level.b + " · 共 " + (P.course.sentences || []).length + " 句";
    var stats = document.getElementById("ldStats");
    if (stats) {
      stats.innerHTML =
        '<span class="ld-stat"><b>' + (P.course.sentences || []).length + '</b>句完成</span>' +
        '<span class="ld-stat"><b>' + (i >= 0 ? (i + 1) : "-") + '/' + list.length + '</b>课程进度</span>';
    }
    var prevB = document.getElementById("ldPrev"), nextB = document.getElementById("ldNext");
    if (prevB) prevB.disabled = i <= 0;
    if (nextB) {
      var hasNext = i >= 0 && i < list.length - 1;
      nextB.disabled = !hasNext;
      nextB.textContent = hasNext ? "下一关" : "已是最后一关";
    }
    syncLessonFav();
    if (window.UI && window.UI.openMask) window.UI.openMask("maskLessonDone");
    else { var m = document.getElementById("maskLessonDone"); if (m) m.hidden = false; }
    /* 成功页要占满屏幕：收起内置键盘，否则会挡住统计和按钮 */
    if (window.VKeyboard && window.VKeyboard.isEnabled()) {
      window.VKeyboard.setLocked(false);
      window.VKeyboard.hide();
    }
    /* 课时完成：比单句更隆重，成功音连响两次 */
    window.Sfx.success();
    setTimeout(function () {
      var m = document.getElementById("maskLessonDone");
      if (m && !m.hidden) window.Sfx.success();
    }, 430);
  }

  function lessonStep(delta) {
    var list = window.Store.courses() || [];
    var i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].id === P.course.id) { i = k; break; }
    var ni = i + delta;
    if (i < 0 || ni < 0 || ni >= list.length) return;
    var id = list[ni].id;
    if (window.UI && window.UI.closeMask) window.UI.closeMask("maskLessonDone");
    Practice.open({ courseId: id, idx: 0, mode: P.mode, level: P.level });
  }

  /* ===========================================================
     对外接口
     =========================================================== */

  var Practice = {
    MODES: MODES,
    state: P,

    modeById: function (id) {
      return MODES.filter(function (m) { return m.id === id; })[0] || MODES[0];
    },

    open: function (opts) {
      opts = opts || {};
      var courseId = opts.courseId || window.Store.state.lastCourse || "c1";
      P.course = window.Store.course(courseId) || window.Store.courses()[0];
      P.idx = Math.max(0, Math.min((P.course.sentences || []).length - 1, opts.idx || 0));
      P.mode = opts.mode || window.Store.state.lastMode || "dictation";
      var m = Practice.modeById(P.mode);
      var lastLv = window.Store.state.lastDictLevel;
      P.level = opts.level
        || (P.mode === "dictation" && lastLv ? lastLv : "")
        || (m.levels[0] && m.levels[0].id) || "advanced";
      if (!m.levels.some(function (l) { return l.id === P.level; })) P.level = m.levels[0].id;
      if (P.mode === "dictation") window.Store.set("lastDictLevel", P.level);
      P.stage = 0;

      /* 按档位把整课拆成单元序列，定位到点进来的那句的第一个单元 */
      P.units = (P.mode === "dictation") ? buildUnits() : [];
      P.unit = (P.mode === "dictation") ? firstUnitOfSentence(P.idx) : 0;

      P.open = true;
      P.hintOn = false;
      $("practice").hidden = false;
      document.body.classList.add("in-practice");
      document.body.style.overflow = "hidden";

      window.Store.set("lastCourse", P.course.id);
      window.Store.set("lastMode", P.mode);

      /* 绑定空白点击收起键盘（只绑一次） */
      bindBlankTap();

      /* 先停掉所有旧声音，避免叠加 */
      if (window.Speech) { try { window.Speech.stop(); } catch (e) {} }

      render();
      startTimer();
      /* 音频预取：当前单元优先，其次当前句+下一句的全部单元 */
      if (window.WebTTS && window.WebTTS.preload) {
        var cu = (P.mode === "dictation") ? curUnit() : null;
        if (cu && cu.text) window.WebTTS.preload([cu.text]);
      }
      warmAudio();
      /* 内置键盘在所有需要输入的模式下常驻，语块拼句除外 */
      primeSpeech();               /* 手势内先唤醒语音引擎 */
      window.Speech.resume && window.Speech.resume();  /* 进入练习，解除静音锁确保自动播放正常 */
      if (P.mode === "dictation") playCurrent(true);   /* 听写：立即播放当前单元 */
      else playStage();                                /* 其它模式：播放整句 */
      window.Sfx.unlock();
    },

    close: function () {
      P.open = false;
      /* 退出练习：解锁键盘并隐藏 */
      if (window.VKeyboard) {
        window.VKeyboard.setLocked(false);
        window.VKeyboard.hide();
      }
      $("practice").hidden = true;
      document.body.classList.remove("in-practice");
      document.body.style.overflow = "";
      stopTimer();
      /* 彻底停止所有声音：连停两次 + 延后再停一次，防止排队中的音频漏网 */
      if (window.Speech) {
        try { window.Speech.stop(); } catch (e) {}
        try { window.Speech.stop(); } catch (e) {}
        setTimeout(function () { try { window.Speech.stop(); } catch (e) {} }, 100);
        setTimeout(function () { try { window.Speech.stop(); } catch (e) {} }, 300);
      }
      if (window.UI) window.UI.refreshHome();
    },

    next: next,
    prev: prev,
    goto: goto,
    retry: retryUnit,
    submit: function () { if (P.mode === "dictation") checkAll(); },

    replay: function () {
      if (!P.sentence) return;
      /* 一次点击 = 停掉当前声音，朗读当前单元 */
      window.Speech.stop();
      window.Speech.resume();  /* 用户主动点击，解除静音锁 */
      if (P.mode === "dictation") playCurrent(true);
      else playStage();
    },

    /* 逐词朗读：把当前句子按单词一个个读出来 */
    speakWords: function () {
      if (!P.sentence) return;
      window.Speech.stop();
      window.Speech.resume && window.Speech.resume();
      var words = P.tokens.map(function (t) { return t.core; }).filter(Boolean);
      if (words.length) window.Speech.speakSequence(words, window.Store.state.settings.rate || 1);
      else playStage();
    },

    /* 预取一句的全部音频（整句+单词+词组），供首页/课程详情提前热身 */
    preloadSentence: function (s) {
      if (!s || !window.WebTTS || !window.WebTTS.preload) return;
      try { window.WebTTS.preload(audioTextsOfSentence(s)); } catch (e) {}
    },

    toggleGrammar: function () {
      var on = !window.Store.state.settings.showGrammar;
      window.Store.set("settings.showGrammar", on);
      renderGrammar();
      $("btnGrammarToggle").classList.toggle("is-on", on);
      sfx(true);
    },

    reveal: function () {
      if (!P.sentence) return;
      P.revealed = true;
      if (P.mode === "dictation") {
        var u = curUnit();
        if (u) {
          P.slots.forEach(function (s, i) {
            if (!s.right) { s.typed = P.tokens[i].core; s.wrong = false; }
          });
        }
        paintUnit();
      } else if (P.mode === "blank") {
        P.blanks.forEach(function (b) {
          b.el.value = b.core;
          b.el.classList.add("is-right");
          b.el.classList.remove("is-wrong");
        });
      } else if (P.mode === "chunks") {
        P.answer = P.bankOrder.slice().sort(function (a, b) { return a.order - b.order; });
        P.bank = [];
        paintChunks();
        $("chunkAnswer").classList.add("is-right");
      } else if (P.mode === "typing") {
        $("typingWord").textContent = P.typingWords[P.typingIdx] || "";
      }
      showReveal();
      window.Store.markDone(P.course.id, P.idx, false, P.mode);
      setFeedback("hint", "已显示答案，再听一遍试试");
    },

    setImage: function (src) {
      if (!P.course) return;
      window.Store.setImage(P.course.id, P.idx, src);
      renderImage();
    },

    currentKey: function () {
      return P.course ? window.Store.imageKey(P.course.id, P.idx) : "";
    },

    master: function () {
      if (!P.course || !P.sentence) return;
      var si = P.idx;
      window.Store.markMastered(P.course.id, si);
      toast('已标记为掌握 👑 "' + String(P.sentence.en || "").slice(0, 24) + '..."');
      if (P.mode === "dictation") {
        /* 掌握的是整句：直接跳到下一句的第一个单元 */
        var ni = si + 1;
        if (ni < (P.course.sentences || []).length) {
          P.idx = ni;
          P.unit = firstUnitOfSentence(ni);
          window.Speech.resume && window.Speech.resume();
          enterUnit();
        } else {
          showLessonDone();
        }
        return;
      }
      if (si < (P.course.sentences || []).length - 1) next();
      else showLessonDone();
    },

    /* 答案提示：临时灰字，点一下开、再点关 */
    toggleHint: function () {
      if (!P.open || P.mode !== "dictation" || !P.sentence) return;
      P.hintOn = !P.hintOn;
      syncHintBtn();
      paintUnit();
      sfx();
    },

    /* 设置面板：答案灰字开关直接同步到当前练习 */
    setHint: function (on) {
      P.hintOn = !!on;
      syncHintBtn();
      if (P.open && P.mode === "dictation") paintUnit();
    },

    lessonStep: lessonStep,

    /* 收藏 / 取消收藏 */
    toggleFav: function () { toggleFavorite(); },
    openFavSheet: openFavSheet,

    lookupCurrent: function () {
      if (!P.sentence) return;
      var w = P.tokens[P.active] ? P.tokens[P.active].core : P.tokens[0].core;
      if (window.UI) window.UI.showWord(w, P.sentence, P.slotEls[P.active]);
    },

    askTutor: function () {
      if (window.UI) window.UI.openTutor(P.sentence);
    },

    isTouch: function () { return isTouch; },

    initMobile: function () {
      var t = document.getElementById("hiddenTyper");
      if (!t) return;

      t.addEventListener("input", function () {
        var v = t.value;
        t.value = "";
        if (!P.open || P.mode !== "dictation") return;
        for (var i = 0; i < v.length; i++) {
          var ch = v[i];
          if (ch === " ") commitUnit(false);
          else if (/[A-Za-z'’\-]/.test(ch)) typeChar(ch);
        }
      });

      t.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          if (P.unitDone) next(); else commitUnit(true);
        } else if (e.key === "Backspace") {
          e.preventDefault();
          backspaceOne();
        }
      });

      /* click 比 pointerdown 更可靠：iOS 会在 touchend 之后才允许 focus 生效 */
      var stage = document.getElementById("pStage");
      if (stage) {
        stage.addEventListener("click", function (e) {
          if (e.target.closest("button") || e.target.closest("input")) return;
          focusTyper();
        });
        stage.addEventListener("touchend", function (e) {
          if (e.target.closest("button") || e.target.closest("input")) return;
          focusTyper();
        });
      }
    },

    current: function () { return P; },

    sentenceList: function () {
      return (P.course && P.course.sentences) || [];
    },

    /* 全局键盘 */
    /* 内置虚拟键盘调用：与物理键盘走完全相同的输入逻辑 */
    keyInput: function (key) {
      if (!P.open) return;
      if (P.mode === "blank") { blankKey(key); return; }
      if (P.mode === "read") { readKey(key); return; }
      if (P.mode === "typing") { typingKey(key); return; }
      dictKey({ key: key, preventDefault: function () {} });
    },

    onKey: function (e) {
      if (!P.open) return false;
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      var inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.ctrlKey || e.metaKey) {
        if (e.key === "'") { e.preventDefault(); Practice.replay(); return true; }
        if (e.key === "ArrowUp") { e.preventDefault(); Practice.lookupCurrent(); return true; }
        if (e.key === "ArrowDown") { e.preventDefault(); Practice.reveal(); return true; }
        if (e.key.toLowerCase() === "m") { e.preventDefault(); Practice.master(); return true; }
        if (e.key.toLowerCase() === "g") { e.preventDefault(); Practice.toggleGrammar(); return true; }
        return false;
      }

      if (e.key === "Escape") {
        if (!document.querySelector(".mask:not([hidden])")) { Practice.close(); return true; }
        return false;
      }

      if (P.mode === "dictation" && !inInput) {
        dictKey(e);
        return true;
      }
      return false;
    }
  };

  window.Practice = Practice;
})();
