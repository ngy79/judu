/* ===========================================================
   句读 · ui — 外壳、首页、生词本、统计、弹窗、生词卡、助教
   =========================================================== */

(function () {
  function $(id) { return document.getElementById(id); }
  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function S() { return window.Store.state.settings; }

  var toastTimer = null;
  var currentWord = null;
  var currentSentence = null;
  var tutorSentence = null;
  var courseFilter = "all";
  var courseQuery = "";
  var detailCourse = null;

  /* ===========================================================
     toast
     =========================================================== */
  function toast(msg, icon) {
    var t = $("toast");
    t.innerHTML = '<svg><use href="#' + (icon || "i-check") + '"/></svg><span>' + msg + "</span>";
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }

  /* ===========================================================
     mask
     =========================================================== */
  /* 从练习页弹出的面板：打开时先收起内置键盘，关闭后再叫回来 */
  var PRACTICE_MASKS = {
    maskSettings: 1, maskPracticeMenu: 1, maskStudy: 1, maskSentenceDetail: 1,
    maskFeedback: 1, maskResetConfirm: 1, maskExit: 1, maskMode: 1, maskList: 1,
    maskLessons: 1
  };

  function openMask(id) {
    var m = $(id);
    if (!m) return;
    m.hidden = false;
    document.body.style.overflow = "hidden";
    if (PRACTICE_MASKS[id] && window.VKeyboard) {
      try { window.VKeyboard.dismiss(); } catch (e) {}
    }
  }
  function closeMask(id) {
    var m = $(id);
    if (!m) return;
    m.hidden = true;
    if (!$("practice") || $("practice").hidden) document.body.style.overflow = "";
    /* 从练习页打开的面板：关闭后把内置键盘叫回来 */
    if (PRACTICE_MASKS[id] && window.VKeyboard && window.Practice &&
        window.Practice.state.open &&
        window.Practice.state.mode === "dictation") {
      window.VKeyboard.setLocked(true);
      window.VKeyboard.show();
    }
    /* 弹窗关闭 = 结束当前朗读：立即停掉正在播放的英语音频 */
    if (window.Speech) { try { window.Speech.stop(); } catch (e) {} }
  }

  /* ===========================================================
     路由
     =========================================================== */
  function go(view, navKey, focus) {
    /* 路由切换 = 离开当前页面：先掐断正在播放的声音，避免后台继续响 */
    if (window.Speech) { try { window.Speech.stop(); } catch (e) {} }
    qa(".view").forEach(function (v) { v.classList.remove("is-active"); });
    var v = $("view-" + view);
    if (v) v.classList.add("is-active");

    /* 只高亮被点的那一项：句子库/课程商城/文章跟打 都落在首页，
       但它们各自的 nav 标识不同，不能再按 data-view 判断 */
    var activeKey = navKey || view;
    qa(".nav-item").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.nav === activeKey);
    });
    /* 底部导航高亮 */
    qa("#tabbar .tab").forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.tab === view);
    });

    if (view === "notebook") renderNotebook();
    if (view === "stats") renderStats();
    if (view === "phonetics") renderPhonetics();
    if (view === "sentences") renderSentences();
    if (view === "courses") { renderCourseChips(); renderCourses(); }
    if (view === "reading" && window.Reading) window.Reading.renderList();
    if (view === "reader" && window.Reading) window.Reading.renderReader();
    if (view === "words") renderWordBook();
    if (view === "me") renderMe();
    if (view === "home" && homeDirty) refreshHome(true);

    /* 定位 */
    if (view === "home") {
      setCourseFilter("all");
      scrollTop();
    } else if (view === "courses") {
      setCourseFilter("all");
      renderCourses();
      scrollTop();
    } else {
      scrollTop();
    }
  }

  function scrollBox() { return q(".views"); }

  function scrollTop() {
    var box = scrollBox();
    if (box) box.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollSection(id) {
    var el = $(id);
    var box = scrollBox();
    if (!el || !box) return;
    var top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 12;
    box.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  /* ===========================================================
     首页
     =========================================================== */
  function renderCourses() {
    var host = $("courseGrid");
    host.innerHTML = "";
    var all = window.Store.courses();
    var titleEl = $("courseListTitle");
    var kw = courseQuery.trim().toLowerCase();

    /* ---------- 搜索我的课程：按课程名、单元、句子内容一起找 ---------- */
    if (kw) {
      var hits = [];
      all.forEach(function (c) {
        var sentHits = 0;
        (c.sentences || []).forEach(function (s) {
          if ((s.en || "").toLowerCase().indexOf(kw) > -1 || (s.zh || "").indexOf(kw) > -1) sentHits++;
        });
        var nameHit = ((c.title || "") + " " + (c.subtitle || "") + " " + (c.tag || "") + " " + (c.intro || ""))
          .toLowerCase().indexOf(kw) > -1;
        if (nameHit || sentHits) hits.push({ c: c, sentHits: sentHits, nameHit: nameHit });
      });
      hits.sort(function (a, b) {
        if (a.nameHit !== b.nameHit) return a.nameHit ? -1 : 1;
        return b.sentHits - a.sentHits;
      });
      if (titleEl) titleEl.textContent = "搜索结果";

      if (!hits.length) {
        host.innerHTML = '<div class="empty">没有找到包含“' + esc(courseQuery.trim()) +
          "”的课程。换个关键词试试，比如“小学”“过去时”“爱丽丝”。</div>";
        return;
      }

      var sBlock = document.createElement("div");
      sBlock.className = "cat-block";
      var sHead = document.createElement("div");
      sHead.className = "cat-head";
      var sentTotal = hits.reduce(function (a, h) { return a + h.sentHits; }, 0);
      sHead.innerHTML = "<div><h3>“" + esc(courseQuery.trim()) + "”</h3><p>找到 " + hits.length +
        " 门课程" + (sentTotal ? "，句子命中 " + sentTotal + " 句" : "") + "</p></div>";
      sBlock.appendChild(sHead);

      var sGrid = document.createElement("div");
      sGrid.className = "course-grid";
      hits.forEach(function (h) { sGrid.appendChild(courseCard(h.c, h.sentHits)); });
      sBlock.appendChild(sGrid);
      host.appendChild(sBlock);
      return;
    }

    var cats = catList().filter(function (cat) {
      return all.some(function (c) { return catOf(c) === cat.id; });
    });

    var show = courseFilter === "all" ? cats : cats.filter(function (c) { return c.id === courseFilter; });
    if (titleEl) {
      var cur = cats.filter(function (c) { return c.id === courseFilter; })[0];
      titleEl.textContent = cur ? cur.name : "全部课程";
    }

    show.forEach(function (cat) {
      var list = all.filter(function (c) { return catOf(c) === cat.id; });
      if (!list.length) return;

      var block = document.createElement("div");
      block.className = "cat-block";

      var head = document.createElement("div");
      head.className = "cat-head";
      head.innerHTML =
        "<div><h3>" + esc(cat.name) + "</h3><p>" + esc(cat.desc || "") + "</p></div>" +
        '<span class="cat-count">' + list.length + " 门课 · " + sumSentences(list) + " 句</span>";
      block.appendChild(head);

      var grid = document.createElement("div");
      grid.className = "course-grid";
      list.forEach(function (c) { grid.appendChild(courseCard(c)); });
      block.appendChild(grid);

      host.appendChild(block);
    });

    if (!host.children.length) {
      host.innerHTML = '<div class="empty">这个分类下还没有课程</div>';
    }
  }

  function sumSentences(list) {
    return list.reduce(function (a, c) { return a + (c.sentences || []).length; }, 0);
  }

  function catList() {
    var out = ((window.SEED && window.SEED.categories) || []).slice();
    out.push({ id: "mine", name: "我的导入", desc: "自己导入的课本、词表或整篇文章" });
    return out;
  }

  function catOf(c) { return c.category || "mine"; }

  function courseCard(c, sentHits) {
    var p = window.Store.progressOf(c.id);
    var total = (c.sentences || []).length;
    var done = (p.done || []).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var unitCount = c.units || (c.outline || []).length;

    var card = document.createElement("button");
    card.className = "course-card";
    card.innerHTML =
      '<div class="course-thumb">' +
        '<span class="ct-tag">' + esc(c.tag || "课程") + "</span>" +
        '<em class="ct-lv">' + levelName(c.level) + "</em>" +
      "</div>" +
      "<h4>" + esc(c.title) + "</h4>" +
      "<p>" + esc(c.subtitle || "") + "</p>" +
      (sentHits ? '<p class="course-hit">句子命中 ' + sentHits + " 句</p>" : "") +
      '<div class="course-meta">' +
        "<span>" + total + " 句</span>" +
        "<span>" + (unitCount ? unitCount + " 单元" : levelName(c.level)) + "</span>" +
        '<div class="course-prog"><div class="track"><i style="width:' + pct + '%"></i></div><b>' + pct + "%</b></div>" +
      "</div>";

    var thumb = q(".course-thumb", card);
    if (window.Scenery && c.scene) thumb.style.backgroundImage = window.Scenery.cssUrl(c.scene, c.palette);
    else if (c.cover) thumb.style.background = c.cover;

    card.addEventListener("click", function () {
      if (c.type === "story" && window.Reading) { window.Reading.open(c.id); return; }
      openCourse(c.id);
    });
    return card;
  }

  function renderCourseChips() {
    var host = $("courseFilter");
    if (!host) return;
    var all = window.Store.courses();
    host.innerHTML = "";

    var chips = [{ id: "all", name: "全部", icon: "grid" }].concat(catList().filter(function (cat) {
      return all.some(function (c) { return catOf(c) === cat.id; });
    }));

    chips.forEach(function (cat) {
      var b = document.createElement("button");
      b.className = "seg-item" + (cat.id === courseFilter ? " is-on" : "");
      var icon = cat.icon || (cat.id === "mine" ? "upload" : "book");
      b.innerHTML = '<svg><use href="#i-' + icon + '"/></svg><span>' + esc(cat.name) + "</span>";
      b.addEventListener("click", function () { setCourseFilter(cat.id); });
      host.appendChild(b);
    });
  }

  function setCourseFilter(id) {
    courseFilter = id;
    /* 点分类 = 退出搜索，回到分类浏览 */
    courseQuery = "";
    var cs = $("courseSearch");
    if (cs) cs.value = "";
    var cc = $("courseSearchClear");
    if (cc) cc.hidden = true;
    renderCourseChips();
    renderCourses();
  }

  /* ===========================================================
     句子库
     =========================================================== */
  var libQuery = "";
  var libExpanded = {};
  var LIB_PAGE = 8;

  function renderSentences() {
    var host = $("libList");
    if (!host) return;
    host.innerHTML = "";

    var kw = libQuery.trim().toLowerCase();
    var courses = window.Store.courses();
    var total = 0;

    var statBox = $("libStats");
    if (statBox) {
      var t = window.Store.totals();
      statBox.innerHTML =
        '<div class="pg-sum-item"><b>' + t.totalSentences + '</b><span>全部句子</span></div>' +
        '<div class="pg-sum-item"><b>' + t.sentencesDone + '<small>/' + t.totalSentences + '</small></b><span>已练句子</span></div>' +
        '<div class="pg-sum-item"><b>' + courses.length + '</b><span>课程数</span></div>';
    }

    courses.forEach(function (c) {
      var rows = (c.sentences || []).map(function (s, i) { return { s: s, i: i }; })
        .filter(function (o) {
          if (!kw) return true;
          return (o.s.en || "").toLowerCase().indexOf(kw) > -1 || (o.s.zh || "").indexOf(kw) > -1;
        });
      if (!rows.length) return;
      total += rows.length;

      var prog = window.Store.progressOf(c.id);
      var doneSet = {};
      (prog.done || []).forEach(function (i) { doneSet[i] = 1; });
      var cTotal = (c.sentences || []).length;
      var cPct = cTotal ? Math.round((prog.done || []).length / cTotal * 100) : 0;

      var g = document.createElement("div");
      g.className = "lib-group";

      var head = document.createElement("div");
      head.className = "lib-head";
      head.innerHTML = '<div class="lib-cat"><b>' + esc(c.title) + '</b>' +
        '<small>已练 ' + (prog.done || []).length + ' / ' + cTotal + ' 句</small></div>' +
        '<div class="lib-prog"><i style="width:' + cPct + '%"></i></div>' +
        '<span class="lib-count">' + rows.length + ' 句</span>';
      g.appendChild(head);

      /* 长课程先折起来，手机上不至于一屏滚不完；搜索时全部展开 */
      var open = !!libExpanded[c.id] || !!kw;
      var limit = open ? rows.length : Math.min(LIB_PAGE, rows.length);

      var box = document.createElement("div");
      box.className = "lib-rows";
      rows.slice(0, limit).forEach(function (o) {
        var done = !!doneSet[o.i];
        var b = document.createElement("button");
        b.className = "lib-row" + (done ? " is-done" : "");
        b.innerHTML =
          '<span class="lib-idx">' + (done ? "✓" : o.i + 1) + "</span>" +
          '<span class="lib-main"><b>' + esc(o.s.en) + "</b><small>" + esc(o.s.zh || "") + "</small></span>" +
          '<span class="lib-go"><svg><use href="#i-play"/></svg></span>';
        b.addEventListener("click", function () {
          /* 从句子库进入课程：先选练习模式 */
          openModeModal(c.id, o.i);
        });
        box.appendChild(b);
      });
      g.appendChild(box);

      if (rows.length > limit) {
        var more = document.createElement("button");
        more.className = "lib-more";
        more.innerHTML = "展开其余 " + (rows.length - limit) + " 句 <svg><use href=\"#i-down\"/></svg>";
        more.addEventListener("click", function () {
          libExpanded[c.id] = true;
          renderSentences();
        });
        g.appendChild(more);
      } else if (open && rows.length > LIB_PAGE) {
        var less = document.createElement("button");
        less.className = "lib-more is-less";
        less.innerHTML = "收起";
        less.addEventListener("click", function () {
          delete libExpanded[c.id];
          renderSentences();
        });
        g.appendChild(less);
      }

      host.appendChild(g);
    });

    if (!host.children.length) {
      host.innerHTML = '<div class="empty"><svg><use href="#i-book"/></svg><div>' +
        (kw ? "没有匹配「" + esc(libQuery) + "」的句子" : "还没有句子") + "</div></div>";
      return;
    }

    var meta = document.createElement("div");
    meta.className = "lib-meta";
    meta.textContent = "共 " + total + " 句" + (kw ? "（匹配「" + libQuery + "」）" : "");
    host.insertBefore(meta, host.firstChild);
  }

  /* ---------- 课程详情：简介 + 大纲 ---------- */
  function openCourse(courseId) {
    var c = window.Store.course(courseId);
    if (!c) return;
    detailCourse = c;

    var p = window.Store.progressOf(c.id);
    var total = (c.sentences || []).length;
    var done = (p.done || []).length;

    $("mcCover").innerHTML = window.Scenery
      ? window.Scenery.render(c.scene, c.palette)
      : "";
    $("mcTitle").textContent = c.title;
    $("mcSub").textContent = c.subtitle || "";

    var catName = (catList().filter(function (x) { return x.id === catOf(c); })[0] || {}).name || "课程";
    $("mcMeta").innerHTML =
      '<span class="mc-pill">' + esc(catName) + "</span>" +
      '<span class="mc-pill">' + levelName(c.level) + "</span>" +
      '<span class="mc-pill">' + total + " 句</span>" +
      '<span class="mc-pill mc-pill-soft">已练 ' + done + " / " + total + "</span>";

    $("mcIntro").textContent = c.intro || c.subtitle || "这门课还没有写简介。";

    var ol = $("mcOutline");
    ol.innerHTML = "";
    if (c.outline && c.outline.length) {
      c.outline.forEach(function (o, i) {
        var n = Math.max(0, (o.to || 0) - (o.from || 0));
        var row = document.createElement("button");
        row.className = "mc-ol-row";
        row.innerHTML =
          '<span class="mc-ol-num">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="mc-ol-main"><b>' + esc(o.title) + "</b><small>" + esc(o.desc || "") + "</small></span>" +
          '<span class="mc-ol-range">' + n + " 句</span>" +
          '<svg class="mc-ol-arrow"><use href="#i-right"/></svg>';
        row.addEventListener("click", function () {
          closeMask("maskCourse");
          openModeModal(c.id, o.from || 0);
        });
        ol.appendChild(row);
      });
    } else {
      ol.innerHTML = '<div class="mc-ol-empty">这门课还没有大纲，直接从头开始练吧。</div>';
    }

    $("mcGo").innerHTML = '<svg><use href="#i-play"/></svg>' + (done ? "继续练习" : "开始练习");

    /* 预取目标句的全部音频（整句+单词+词组）：进入练习自动播放立刻出声 */
    try {
      var sList = c.sentences || [];
      if (sList.length && window.Practice && window.Practice.preloadSentence) {
        window.Practice.preloadSentence(sList[Math.min(done, sList.length - 1)]);
      }
    } catch (e) {}
    openMask("maskCourse");
  }


  function renderRecent() {
    var host = $("recentList");
    host.innerHTML = "";
    var h = window.Store.state.history.slice(-6).reverse();
    if (!h.length) {
      host.innerHTML = '<div class="empty"><svg><use href="#i-book"/></svg><div>还没有练习记录，从上面挑一课开始吧</div></div>';
      return;
    }
    h.forEach(function (item) {
      var c = window.Store.course(item.courseId);
      if (!c) return;
      var row = document.createElement("button");
      row.className = "recent-row";
      row.innerHTML =
        '<span class="recent-icon"><svg><use href="#i-play"/></svg></span>' +
        '<span class="recent-main"><b>' + esc((c.sentences[item.idx] || {}).en || "") + "</b>" +
        "<small>" + esc(c.title) + " · 第 " + (item.idx + 1) + " 句</small></span>" +
        '<span class="recent-score">' + (item.correct ? "✓ 正确" : "已看答案") + "</span>";
      row.addEventListener("click", function () {
        /* 最近练习：先选练习模式再进入 */
        openModeModal(item.courseId, item.idx);
      });
      host.appendChild(row);
    });
  }

  var homeDirty = false;

  function refreshHome(force) {
    var t = window.Store.totals();
    var el;
    if ((el = $("statSentences"))) el.textContent = t.attempts;
    if ((el = $("statAccuracy"))) el.textContent = t.attempts ? t.accuracy + "%" : "—";
    if ((el = $("statWords"))) el.textContent = t.words + t.sentencesSaved;
    if ((el = $("todayCount"))) el.textContent = window.Store.todayCount();
    if ((el = $("streakDays"))) el.textContent = Math.max(1, window.Store.streak());
    if ((el = $("navCount"))) el.textContent = window.Store.state.notebook.length;
    if ((el = $("coinNum"))) el.textContent = window.Store.state.coins;
    if ((el = $("navSentences"))) {
      var tt = 0;
      window.Store.courses().forEach(function (c) { tt += (c.sentences || []).length; });
      el.textContent = tt;
    }

    /* 首页仪表盘很轻，直接刷新；课程列表在进入「课程」页时重建 */
    var homeView = $("view-home");
    var visible = homeView && homeView.classList.contains("is-active");
    var busy = window.Practice && window.Practice.state.open;

    renderHomeDash();
    renderMe();
    renderWordSummary();

    if (force || (visible && !busy)) {
      renderRecent();
      homeDirty = false;
    } else {
      homeDirty = true;
    }

    /* 预取「继续练习」那一句的音频，点进去就能立刻出声 */
    try {
      var lc = window.Store.state.lastCourse;
      var lp = window.Store.progressOf(lc);
      var lcc = window.Store.course(lc);
      if (lcc && lcc.sentences && lcc.sentences.length) {
        var li = Math.min((lp.done || []).length, lcc.sentences.length - 1);
        var tgtS = lcc.sentences[Math.max(0, li)];
        if (window.Practice && window.Practice.preloadSentence) {
          window.Practice.preloadSentence(tgtS);
        } else if (window.WebTTS && window.WebTTS.prefetch) {
          window.WebTTS.prefetch(tgtS.en);
        }
      }
    } catch (e) {}
  }

  /* ===========================================================
     首页仪表盘 / 单词模块 / 我的
     =========================================================== */
  var recoOffset = 0;
  var calOffset = 0;   /* 签到日历：0 = 本月，-1 = 上个月 */

  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function dayStr(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  /* 学习签到日历：每天学满 20 分钟自动点亮一格 */
  function renderCheckin() {
    var sub = $("checkinSub"), title = $("calTitle"), grid = $("calGrid");
    if (!grid || !window.Store || !window.Store.monthCheckin) return;
    var now = new Date();
    var base = new Date(now.getFullYear(), now.getMonth() + calOffset, 1);
    var y = base.getFullYear(), m = base.getMonth();
    var need = window.Store.CHECKIN_MINUTES || 20;

    if (title) title.textContent = y + " 年 " + (m + 1) + " 月";

    var todayMin = window.Store.studyMinutes(dayStr(now));
    if (sub) {
      if (todayMin >= need) sub.textContent = "今日已学 " + todayMin + " 分钟 · 已签到 ✓";
      else sub.textContent = "今日已学 " + todayMin + " 分钟 · 还差 " + (need - todayMin) + " 分钟签到";
    }

    grid.innerHTML = "";
    /* 周一开头：先把 1 号之前的空格补上 */
    var lead = (new Date(y, m, 1).getDay() + 6) % 7;
    for (var b = 0; b < lead; b++) {
      var blank = document.createElement("span");
      blank.className = "cal-cell is-blank";
      grid.appendChild(blank);
    }

    window.Store.monthCheckin(y, m).forEach(function (d) {
      var cell = document.createElement("span");
      var cls = "cal-cell";
      if (d.future) cls += " is-future";
      if (d.checked) cls += " is-on";
      else if (d.minutes > 0) cls += " is-part";
      if (d.isToday) cls += " is-today";
      cell.className = cls;
      cell.title = d.key + " · 学习 " + d.minutes + " 分钟" + (d.checked ? "（已签到）" : "");
      cell.innerHTML = '<b>' + d.day + "</b>" +
        (d.checked ? '<i class="cal-ok">✓</i>' : (d.minutes > 0 ? '<i class="cal-min">' + d.minutes + "′</i>" : ""));
      grid.appendChild(cell);
    });
  }
  var wordCache = null;
  var wordStamp = "";
  var curWord = null;

  function todayNewWords() {
    var start = new Date(); start.setHours(0, 0, 0, 0);
    return window.Store.state.notebook.filter(function (n) {
      return n.kind === "word" && (n.ts || 0) >= start.getTime();
    }).length;
  }

  function renderHomeDash() {
    var el;
    var today = window.Store.todayCount();
    var streak = Math.max(1, window.Store.streak());
    var hour = new Date().getHours();
    var greet = hour < 11 ? "早上好" : hour < 18 ? "下午好" : "晚上好";

    if ((el = $("hmGreet"))) el.textContent = greet + "，学习者";
    if ((el = $("hmStreak"))) {
      el.textContent = "已连续学习 " + streak + " 天 · " +
        (today ? "今天已练 " + today + " 句" : "今天还没开始，来一句");
    }
    if ((el = $("hmToday"))) el.textContent = today;
    if ((el = $("hmNewWords"))) el.textContent = todayNewWords();

    /* 今日目标 20 句的完成环 */
    var pct = Math.min(100, Math.round(today / 20 * 100));
    var arc = $("hmRingArc");
    if (arc) arc.style.strokeDashoffset = (113.1 * (1 - pct / 100)).toFixed(1);
    if ((el = $("hmRingPct"))) el.textContent = pct + "%";

    /* 近 14 天热力图 */
    var heat = $("hmHeat");
    if (heat) {
      heat.innerHTML = "";
      window.Store.last14().forEach(function (d) {
        var i = document.createElement("i");
        var n = d.count;
        i.className = n >= 10 ? "lv4" : n >= 5 ? "lv3" : n >= 2 ? "lv2" : n >= 1 ? "lv1" : "";
        i.title = d.label + " · " + n + " 句";
        heat.appendChild(i);
      });
    }

    /* 继续学习卡片 */
    var c = window.Store.course(window.Store.state.lastCourse);
    if (c) {
      var p = window.Store.progressOf(c.id);
      var done = (p.done || []).length;
      var total = (c.sentences || []).length;
      if ((el = $("hmcCover"))) {
        var no = window.Store.courses().map(function (x) { return x.id; }).indexOf(c.id) + 1;
        el.textContent = (no < 10 ? "0" : "") + no;
      }
      if ((el = $("hmcTitle"))) el.textContent = c.title;
      if ((el = $("hmcMeta"))) el.textContent = (c.book || "课程") + " · 已学 " + done + "/" + total;
      if ((el = $("hmcBar"))) el.style.width = Math.min(100, total ? done / total * 100 : 0) + "%";
    }

    renderRecos();
    renderCheckin();
  }

  function renderRecos() {
    var host = $("hmRecos");
    if (!host) return;
    var all = window.Store.courses();
    var last = window.Store.state.lastCourse;
    var pool = all.filter(function (c) { return c.id !== last; });
    if (!pool.length) pool = all;
    host.innerHTML = "";
    var n = Math.min(6, pool.length);
    for (var i = 0; i < n; i++) {
      var c = pool[(i + recoOffset) % pool.length];
      var cat = (catList().filter(function (x) { return x.id === catOf(c); })[0] || {}).name || "课程";
      var b = document.createElement("button");
      b.className = "reco-card";
      b.innerHTML =
        '<span class="reco-tag">' + esc(cat) + "</span>" +
        '<span class="reco-t">' + esc(c.title) + "</span>" +
        '<span class="reco-m">' + (c.sentences || []).length + " 句 · " + esc(levelName(c.level)) + "</span>";
      b.addEventListener("click", function (cid) {
        return function () { openCourse(cid); };
      }(c.id));
      host.appendChild(b);
    }
  }

  /* 把全部课程句子里的词整理成词库（课程数/句数变了就重建缓存） */
  function wordsList() {
    var courses = window.Store.courses();
    var stamp = courses.length + ":";
    courses.forEach(function (c) { stamp += (c.sentences || []).length + ","; });
    if (wordCache && stamp === wordStamp) return wordCache;

    var map = {}, list = [];
    courses.forEach(function (c) {
      (c.sentences || []).forEach(function (s, idx) {
        String(s.en || "").split(/\s+/).forEach(function (raw) {
          var core = raw.replace(/^[^A-Za-z']+/, "").replace(/[^A-Za-z']+$/, "").toLowerCase();
          if (!core || core.length < 2) return;
          var d = window.Dict.lookup(core);
          if (!d || !d.zh) return;
          var w = d.form || core;
          if (!map[w]) {
            map[w] = {
              word: w, ipa: d.ipa || "", pos: d.pos || "", zh: d.zh || "",
              count: 0, examples: []
            };
            list.push(map[w]);
          }
          map[w].count++;
          if (map[w].examples.length < 2) {
            map[w].examples.push({ en: s.en, zh: s.zh, courseId: c.id, idx: idx, courseTitle: c.title });
          }
        });
      });
    });
    list.sort(function (a, b) { return a.word.localeCompare(b.word); });
    wordCache = list;
    wordStamp = stamp;
    return list;
  }

  function savedWordSet() {
    var m = {};
    window.Store.state.notebook.forEach(function (n) {
      if (n.kind === "word") m[String(n.word).toLowerCase()] = n;
    });
    return m;
  }

  function renderWordSummary() {
    var list = wordsList();
    var saved = savedWordSet();
    var nb = window.Store.state.notebook;
    if ($("wdTotal")) $("wdTotal").textContent = list.length;
    if ($("wdSub")) $("wdSub").textContent = "已收藏 " + Object.keys(saved).length + " · 今天新词 " + todayNewWords();
    if ($("meNbCount")) $("meNbCount").textContent = nb.length;
  }

  function renderWordBook() {
    var host = $("wordList");
    if (!host) return;
    renderWordSummary();
    var q = ($("wordSearch") ? $("wordSearch").value : "").trim().toLowerCase();
    var saved = savedWordSet();
    var shown = wordsList().filter(function (w) {
      return !q || w.word.indexOf(q) > -1 || String(w.zh).indexOf(q) > -1 || String(w.ipa).toLowerCase().indexOf(q) > -1;
    });
    host.innerHTML = "";
    if (!shown.length) {
      host.innerHTML = '<div class="wd-empty">没有找到这个词，换个关键词试试</div>';
      return;
    }
    var letter = "";
    shown.forEach(function (w) {
      var l = w.word.charAt(0).toUpperCase();
      if (l !== letter) {
        letter = l;
        var h = document.createElement("div");
        h.className = "wd-letter";
        h.textContent = l;
        host.appendChild(h);
      }
      var row = document.createElement("button");
      row.className = "wd-row";
      row.innerHTML =
        '<span class="wd-row-main"><b>' + esc(w.word) + "</b>" +
        (w.ipa ? "<em>" + esc(w.ipa) + "</em>" : "") +
        "<p>" + esc((w.pos ? w.pos + " " : "") + w.zh) + "</p></span>" +
        (saved[w.word.toLowerCase()] ? '<span class="wd-saved">已收藏</span>' : "") +
        '<svg><use href="#i-right"/></svg>';
      row.addEventListener("click", function () { openWordDetail(w); });
      host.appendChild(row);
    });
  }

  /* ---------- 单词卡：词性与释义 / 语法角色 / 例句 / 读音 / 收藏 ---------- */
  function posTokens(pos) {
    return String(pos || "").split("/").map(function (x) { return x.trim().toLowerCase(); });
  }

  function posRoleHint(pos) {
    var t = posTokens(pos);
    function has() {
      var keys = Array.prototype.slice.call(arguments);
      return t.some(function (x) { return keys.indexOf(x) > -1; });
    }
    var hints = [];
    if (has("n.")) hints.push("名词，常作主语或宾语");
    if (has("v.", "vt.", "vi.")) hints.push("动词，常作谓语");
    if (has("adj.")) hints.push("形容词，常作定语或表语");
    if (has("adv.")) hints.push("副词，修饰动词或形容词");
    if (has("prep.")) hints.push("介词，引导介词短语");
    if (has("pron.")) hints.push("代词，代替名词");
    if (has("conj.")) hints.push("连词，连接句子成分");
    if (has("num.")) hints.push("数词");
    if (has("art.")) hints.push("冠词，限定名词");
    if (has("int.")) hints.push("感叹词");
    return hints.slice(0, 2).join("；");
  }

  /* 在带语块的句子里找出该词的成分：主语 / 谓语 / 宾语… */
  function roleInSentence(raw, sentence) {
    if (!sentence || !sentence.chunks || !sentence.chunks.length) return "";
    var core = String(raw || "").toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, "");
    if (!core) return "";
    var re = new RegExp("(^|[^a-z'])" + core.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z']|$)", "i");
    var out = "";
    sentence.chunks.forEach(function (c) {
      if (out) return;
      (c.parts || []).forEach(function (p) {
        if (out) return;
        if (!re.test(String(p.t || ""))) return;
        var partRole = p.role || "";
        var chunkRole = c.role || "";
        if (partRole && chunkRole && partRole !== chunkRole) {
          out = "本句作 " + partRole + "（在「" + (c.zh || p.zh || p.t || "") + "」中，整体作" + chunkRole + "）";
        } else {
          out = "本句作 " + (partRole || chunkRole || "句子成分") + (p.zh ? "（" + p.zh + "）" : "");
        }
      });
    });
    return out;
  }

  /* 在全部课程里按英文原文找到句子对象（带 chunks 时可精确到句子成分） */
  function findCourseSentence(text) {
    var list = window.Store.courses();
    for (var i = 0; i < list.length; i++) {
      var sents = list[i].sentences || [];
      for (var j = 0; j < sents.length; j++) {
        if (sents[j] && sents[j].en === text) {
          return { sentence: sents[j], courseId: list[i].id, idx: j, courseTitle: list[i].title };
        }
      }
    }
    return null;
  }

  function openWordDetail(w) {
    curWord = w;
    $("wddWord").textContent = w.word;
    var extra = [];
    if (w.base && String(w.base).toLowerCase() !== String(w.word).toLowerCase()) extra.push("原形 " + w.base);
    $("wddIpa").innerHTML = (w.ipa ? esc(w.ipa) : '<span class="wdd-noipa">点击右侧喇叭听发音</span>') +
      (extra.length ? "<em>" + esc(extra.join(" · ")) + "</em>" : "");

    var defsHost = $("wddDefs");
    defsHost.innerHTML = "";
    var defs = (w.defs && w.defs.length) ? w.defs : null;
    if (!defs) {
      var senses = String(w.zh || "词典释义整理中").split(/；/).map(function (s) { return s.trim(); }).filter(Boolean);
      defs = [{ pos: w.pos || "", senses: senses.length ? senses : ["词典释义整理中"] }];
    }
    defs.forEach(function (d) {
      var row = document.createElement("div");
      row.className = "wdd-def";
      var posHtml = d.pos ? '<span class="wdd-pos">' + esc(d.pos) + "</span>" : "";
      var list = d.senses || [d.zh || ""];
      row.innerHTML = posHtml + '<div class="wdd-senses">' + list.map(function (s) {
        return "<p>" + esc(s) + "</p>";
      }).join("") + "</div>";
      defsHost.appendChild(row);
    });

    var role = w.role || (w.pos ? "词性提示：" + posRoleHint(w.pos) : "");
    if ($("wddRoleSec")) $("wddRoleSec").hidden = !role;
    if ($("wddRole")) $("wddRole").textContent = role;

    var ex = $("wddEx");
    ex.innerHTML = "";
    var hasEx = !!(w.examples && w.examples.length);
    if ($("wddExSec")) $("wddExSec").hidden = !hasEx;
    var hl = [w.word, w.base].filter(Boolean).map(function (x) {
      return String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|");
    (w.examples || []).forEach(function (e) {
      var div = document.createElement("div");
      div.className = "wd-ex";
      var html = esc(e.en);
      if (hl) html = html.replace(new RegExp("\\b(" + hl + ")\\b", "gi"), "<em>$1</em>");
      div.innerHTML = '<button class="wd-ex-spk" type="button" title="朗读例句"><svg><use href="#i-volume"/></svg></button>' +
        "<b>" + html + "</b>" +
        "<span>" + esc(e.zh || "") + "</span>";
      div.querySelector(".wd-ex-spk").addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (window.Speech) {
          window.Speech.resume && window.Speech.resume();
          window.Speech.speak(e.en);
        }
      });
      ex.appendChild(div);
    });

    $("wddSrc").textContent = w.srcLabel || (w.count ? "在课程句子里出现 " + w.count + " 次" : "");
    var savedSet = savedWordSet();
    var saved = savedSet[String(w.word).toLowerCase()] || (w.base && savedSet[String(w.base).toLowerCase()]);
    $("wddSave").textContent = saved ? "已收藏 · 点击取消" : "收藏到生词本";
    $("wddSave").classList.toggle("is-on", !!saved);
    var practiceEx = (w.examples || []).filter(function (e) {
      return e.courseId && typeof e.idx === "number";
    })[0];
    $("wddPractice").disabled = !practiceEx;
    $("wddPractice").hidden = !practiceEx;
    openMask("maskWordDetail");
  }

  /* 点任意单词 → 打开完整单词卡（释义 / 语法角色 / 例句 / 收藏） */
  function openWordCard(raw, sentence, opts) {
    opts = opts || {};
    var entry = opts.entry || {};
    var d = (window.Dict && window.Dict.lookup) ? window.Dict.lookup(raw) : null;
    var e = (window.Dict && window.Dict.describe) ? window.Dict.describe(raw) : {};
    var word = entry.w || e.word || String(raw || "");
    var base = (d && d.form && d.form !== word.toLowerCase()) ? d.form : "";
    var examples = [], seen = {};
    function addEx(x) {
      if (!x || !x.en) return;
      var key = String(x.en);
      if (seen[key]) return;
      seen[key] = 1;
      examples.push({
        en: x.en,
        zh: x.zh || "",
        courseId: x.courseId || opts.courseId,
        idx: (typeof x.idx === "number") ? x.idx : opts.idx
      });
    }
    if (sentence && sentence.en) addEx(sentence);
    var keys = [word.toLowerCase()];
    if (base) keys.push(base.toLowerCase());
    var hit = wordsList().filter(function (w) { return keys.indexOf(w.word.toLowerCase()) > -1; })[0];
    if (hit) (hit.examples || []).forEach(addEx);
    examples = examples.slice(0, 3);

    var role = roleInSentence(raw, sentence);
    if (!role && examples.length && examples[0].courseId && typeof examples[0].idx === "number") {
      var exCourse = window.Store.course(examples[0].courseId);
      var exSent = exCourse && exCourse.sentences && exCourse.sentences[examples[0].idx];
      if (exSent) role = roleInSentence(raw, exSent);
    }

    openWordDetail({
      word: word,
      base: base,
      ipa: entry.ipa || (d && d.ipa) || e.ipa || "",
      pos: entry.pos || (d && d.pos) || e.pos || "",
      zh: entry.zh || (d && d.zh) || e.zh || "",
      count: hit ? hit.count : 0,
      role: role,
      examples: examples,
      src: opts.src || "",
      srcLabel: opts.srcLabel || opts.src || (sentence ? "课程原句" : "")
    });
    if (window.Store.state.settings.clickWordPlay && window.Speech && word) {
      try {
        window.Speech.resume && window.Speech.resume();
        window.Speech.speakWord(word);
      } catch (err) {}
    }
  }

  function toggleWordSave() {
    if (!curWord) return;
    var set = savedWordSet();
    var saved = set[String(curWord.word).toLowerCase()] ||
      (curWord.base && set[String(curWord.base).toLowerCase()]);
    if (saved) {
      window.Store.removeNotebook(saved.id);
    } else {
      window.Store.addWord({ word: curWord.word, ipa: curWord.ipa, pos: curWord.pos, zh: curWord.zh, src: curWord.src || "课程词库" });
    }
    set = savedWordSet();
    var now = set[String(curWord.word).toLowerCase()] ||
      (curWord.base && set[String(curWord.base).toLowerCase()]);
    $("wddSave").textContent = now ? "已收藏 · 点击取消" : "收藏到生词本";
    $("wddSave").classList.toggle("is-on", !!now);
    renderWordBook();
    renderNotebook();
    refreshHome();
  }

  function practiceCurWord() {
    if (!curWord || !curWord.examples || !curWord.examples.length) return;
    var e = curWord.examples[0];
    closeMask("maskWordDetail");
    /* 单词例句：先选练习模式 */
    openModeModal(e.courseId, e.idx, "dictation");
  }

  function renderMe() {
    var t = window.Store.totals();
    var el;
    if ((el = $("meSentences"))) el.textContent = t.attempts;
    if ((el = $("meAcc"))) el.textContent = t.attempts ? t.accuracy + "%" : "—";
    if ((el = $("meWords"))) el.textContent = window.Store.state.notebook.length;
    if ((el = $("meSub"))) el.textContent = "本地账户 · 已坚持 " + Math.max(1, window.Store.streak()) + " 天";
  }

  function levelName(l) {
    return { beginner: "初级", intermediate: "中级", advanced: "高级" }[l] || "综合";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ===========================================================
     模式选择弹窗
     =========================================================== */
  var pickMode = "dictation";
  var pickLevel = "advanced";
  var pickCourse = null;
  var pickIdx = 0;

  function modePreview(modeId) {
    var spk = '<div class="pv-spk"><svg><use href="#i-volume"/></svg></div>';
    var zh = '<div class="pv-zh">我去看戏了。</div>';
    var ck = '<div class="pv-ck"><svg><use href="#i-check"/></svg></div>';
    var top = '<div class="pv-top">' + spk + zh + ck + "</div>";
    var dict = {
      dictation:
        top +
        '<div class="pv-en"><span>I</span><span>went</span><span>to</span><span>the</span><span>theatre</span></div>',
      chunks:
        top +
        '<div class="pv-en"><span>I went</span><span>to the</span><span>theatre</span></div>',
      blank:
        top +
        '<div class="pv-line">I <i class="pv-blank"></i> to <i class="pv-blank"></i> theatre.</div>',
      read:
        top +
        '<div class="pv-line">I went to the theatre.<i class="pv-caret"></i></div>',
      typing:
        top +
        '<div class="pv-mask">t h _ _ _ _ _</div>'
    };
    return dict[modeId] || dict.dictation;
  }

  function renderModeModal() {
    var list = $("modeList");
    list.innerHTML = "";
    window.Practice.MODES.forEach(function (m) {
      var b = document.createElement("button");
      b.className = "mode-item" + (m.id === pickMode ? " is-on" : "");
      b.innerHTML = '<svg><use href="#' + (m.icon || "i-grid") + '"/></svg>' +
        "<span>" + m.name + "</span>" +
        (m.badge ? '<em class="mode-badge">' + m.badge + "</em>" : "");
      b.addEventListener("click", function () {
        pickMode = m.id;
        var mm = window.Practice.modeById(m.id);
        pickLevel = mm.levels[0].id;
        renderModeModal();
      });
      list.appendChild(b);
    });

    var m = window.Practice.modeById(pickMode);
    $("mdPreview").innerHTML = modePreview(m.id);
    $("mdDesc").textContent = m.desc;

    var lv = $("mdLevels");
    lv.innerHTML = "";
    if (!m.levels.some(function (x) { return x.id === pickLevel; })) pickLevel = m.levels[0].id;
    m.levels.forEach(function (l) {
      var b = document.createElement("button");
      b.className = "lvl" + (l.id === pickLevel ? " is-on" : "");
      b.innerHTML = "<b>" + l.b + "</b><span>" + l.s + "</span>";
      b.addEventListener("click", function () {
        pickLevel = l.id;
        qa(".lvl", lv).forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        $("mdLevelDesc").textContent = l.d;
      });
      lv.appendChild(b);
    });

    var cur = m.levels.filter(function (x) { return x.id === pickLevel; })[0] || m.levels[0];
    $("mdLevelDesc").textContent = cur.d;
  }

  function openModeModal(courseId, idx, mode, level) {
    pickCourse = courseId || window.Store.state.lastCourse || "c1";
    pickIdx = idx || 0;
    pickMode = mode || window.Store.state.lastMode || "dictation";
    var m = window.Practice.modeById(pickMode);
    pickLevel = (level && m.levels.some(function (l) { return l.id === level; }))
      ? level : m.levels[0].id;
    /* 记住上次选的听写难度，下次打开默认停在同一档 */
    if (!level && pickMode === "dictation" && window.Store.state.lastDictLevel) {
      var lastLv = window.Store.state.lastDictLevel;
      if (m.levels.some(function (l) { return l.id === lastLv; })) pickLevel = lastLv;
    }
    renderModeModal();
    openMask("maskMode");
  }

  /* ===========================================================
     音标专题
     =========================================================== */
  var phAccent = "us";
  var phFilter = "all";

  function phWord(word, hi) {
    return window.Phonetics.split(word, hi).map(function (seg) {
      return seg.on ? "<em>" + esc(seg.t) + "</em>" : esc(seg.t);
    }).join("");
  }

  function visiblePhonemes() {
    return window.Phonetics.items.filter(function (it) {
      return phFilter === "all" || it.g === phFilter;
    });
  }

  function renderPhonetics() {
    var grid = $("phGrid");
    if (!grid) return;
    grid.innerHTML = "";

    /* 顶部概览：按当前口音统计各组数量 */
    var allItems = window.Phonetics.items;
    function phCountOf(g) {
      return allItems.filter(function (x) { return g === "all" || x.g === g; }).length;
    }
    if ($("phTotal")) $("phTotal").textContent = allItems.length;
    if ($("phHeroSub")) {
      $("phHeroSub").textContent = (phAccent === "uk" ? "英式 DJ" : "美式 K.K.") +
        " · 单元音 " + phCountOf("vowel") + " · 双元音 " + phCountOf("diph") +
        " · 辅音 " + phCountOf("cons");
    }
    qa("#phFilter .seg-item").forEach(function (b) {
      var em = b.querySelector("em");
      if (em) em.textContent = phCountOf(b.dataset.g);
    });

    var items = visiblePhonemes();
    var courseId = window.Phonetics.courseId(phAccent);
    if ($("phCount")) {
      var gName = { all: "全部音标", vowel: "单元音", diph: "双元音", cons: "辅音" }[phFilter] || "";
      $("phCount").textContent = gName + " · " + items.length + " 个";
    }

    items.forEach(function (it) {
      var idx = window.Phonetics.indexOf(it);
      var sym = phAccent === "uk" ? it.uk : it.us;
      var other = phAccent === "uk" ? it.us : it.uk;

      var card = document.createElement("div");
      card.className = "ph-card";
      card.innerHTML =
        '<div class="ph-top">' +
          '<b class="ph-sym">' + esc(sym) + "</b>" +
          '<div class="ph-side"><span class="ph-zh">' + esc(it.zh) + "</span>" +
          '<span class="ph-alt">' + (other === sym ? "英美同音" : "另一口音 " + esc(other)) + "</span></div>" +
          '<button class="ph-play" title="听这个音"><svg><use href="#i-volume"/></svg></button>' +
        "</div>" +
        '<p class="ph-tip">' + esc(it.tip) + "</p>" +
        '<div class="ph-words">' +
          it.words.map(function (w, k) {
            return '<button class="ph-word" data-i="' + k + '">' + phWord(w, it.hi[k]) + "</button>";
          }).join("") +
        "</div>" +
        '<div class="ph-foot">' +
          '<button class="ph-sent" title="朗读例句">' + esc(it.en) + "</button>" +
          '<button class="ph-go"><svg><use href="#i-play"/></svg>听写</button>' +
        "</div>";

      q(".ph-play", card).addEventListener("click", function () {
        window.Speech.resume && window.Speech.resume();
        window.Speech.speakSequence(it.words, 0.82);
      });
      qa(".ph-word", card).forEach(function (b) {
        b.addEventListener("click", function () {
          window.Speech.resume && window.Speech.resume();
          window.Speech.speakWord(it.words[+b.dataset.i]);
        });
      });
      q(".ph-sent", card).addEventListener("click", function () {
        window.Speech.resume && window.Speech.resume();
        window.Speech.speak(it.en);
      });
      q(".ph-go", card).addEventListener("click", function () {
        /* 音标专题进入练习：先选练习模式 */
        openModeModal(courseId, idx, "dictation", "beginner");
      });

      grid.appendChild(card);
    });

    if (!items.length) grid.innerHTML = '<div class="empty">这一组暂时没有音标</div>';
  }

  function playPhonemeGroup() {
    var words = [];
    visiblePhonemes().forEach(function (it) { words = words.concat(it.words); });
    window.Speech.speakSequence(words, 0.8);
  }

  /* ===========================================================
     生词本
     =========================================================== */
  var nbFilter = "all";

  function renderNotebook() {
    var host = $("notebookGrid");
    host.innerHTML = "";

    var allNb = window.Store.state.notebook;
    var wordN = allNb.filter(function (n) { return n.kind === "word"; }).length;
    var phraseN = allNb.filter(function (n) { return n.kind === "phrase"; }).length;
    var statBox = $("nbStats");
    if (statBox) {
      statBox.innerHTML =
        '<div class="pg-sum-item"><b>' + allNb.length + '</b><span>全部收藏</span></div>' +
        '<div class="pg-sum-item"><b>' + wordN + '</b><span>单词</span></div>' +
        '<div class="pg-sum-item"><b>' + phraseN + '</b><span>词组</span></div>' +
        '<div class="pg-sum-item"><b>' + allNb.filter(function (n) { return n.kind === "sentence"; }).length + '</b><span>句子</span></div>';
    }

    var list = allNb.filter(function (n) {
      return nbFilter === "all" || n.kind === nbFilter;
    });

    if (!list.length) {
      host.innerHTML = '<div class="empty"><svg><use href="#i-notebook"/></svg><div>还没有收藏。练习完成后点收藏，单词、词组、句子都能收进来。</div></div>';
      return;
    }

    list.forEach(function (n) {
      var card = document.createElement("div");
      card.className = "nb-card " + (n.kind === "word" ? "is-word" : (n.kind === "phrase" ? "is-phrase" : "is-sentence"));
      if (n.kind === "word") {
        card.innerHTML =
          '<span class="nb-kind nb-kind-word">单词</span>' +
          '<div class="nb-word">' + esc(n.word) + "</div>" +
          '<div class="nb-ipa">' + esc(n.ipa || "") + "</div>" +
          '<div class="nb-mean">' + esc((n.pos ? n.pos + " " : "") + n.zh) + "</div>" +
          (n.src ? '<div class="nb-src">' + esc(n.src) + "</div>" : "") +
          '<button class="nb-play" title="发音"><svg><use href="#i-volume"/></svg></button>' +
          '<button class="nb-del" title="移除"><svg><use href="#i-trash"/></svg></button>';
      } else {
        card.innerHTML =
          '<span class="nb-kind nb-kind-' + (n.kind === "phrase" ? "phrase" : "sentence") + '">' +
            (n.kind === "phrase" ? "词组" : "句子") + "</span>" +
          '<div class="nb-en"></div>' +
          '<div class="nb-zh">' + esc(n.zh || "") + "</div>" +
          (n.src ? '<div class="nb-src">' + esc(n.src) + "</div>" : "") +
          '<button class="nb-play" title="朗读"><svg><use href="#i-volume"/></svg></button>' +
          '<button class="nb-del" title="移除"><svg><use href="#i-trash"/></svg></button>';
        renderNbSentence(q(".nb-en", card), n);
      }

      var play = q(".nb-play", card);
      if (play) play.addEventListener("click", function (e) {
        e.stopPropagation();
        if (n.kind === "word") window.Speech.speakWord(n.word);
        else window.Speech.speak(n.en);
      });

      q(".nb-del", card).addEventListener("click", function (e) {
        e.stopPropagation();
        window.Store.removeNotebook(n.id);
        renderNotebook();
        refreshHome();
        toast("已从生词本移除");
      });

      card.addEventListener("click", function () {
        if (n.kind === "word") openNotebookWord(n);
      });

      host.appendChild(card);
    });
  }

  /* 生词本里的词组 / 句子：逐词可点，打开单词卡 */
  function renderNbSentence(host, n) {
    if (!host) return;
    host.innerHTML = "";
    var parts = String(n.en || "").match(/[A-Za-z][A-Za-z'\-]*|[^A-Za-z]+/g) || [];
    parts.forEach(function (p) {
      if (/^[A-Za-z]/.test(p)) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tap-word";
        b.textContent = p;
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var found = findCourseSentence(n.en);
          openWordCard(p, found ? found.sentence : { en: n.en, zh: n.zh }, {
            src: n.src || "",
            srcLabel: n.src || "生词本收藏",
            courseId: found ? found.courseId : "",
            idx: found ? found.idx : undefined
          });
        });
        host.appendChild(b);
      } else {
        host.appendChild(document.createTextNode(p));
      }
    });
  }

  /* 点生词本里的单词：打开完整详情（音标 / 发音 / 释义 / 例句 / 收藏） */
  function openNotebookWord(n) {
    openWordCard(String(n.word || ""), null, {
      src: n.src || "",
      srcLabel: n.src || "生词本收藏",
      entry: { ipa: n.ipa || "", pos: n.pos || "", zh: n.zh || "" }
    });
  }

  /* ===========================================================
     统计
     =========================================================== */
  function renderStats() {
    var t = window.Store.totals();

    /* 顶部大卡 */
    if ($("stAttempts")) $("stAttempts").textContent = t.attempts;
    if ($("stStreak")) $("stStreak").textContent = window.Store.streak();
    if ($("stAccuracy")) $("stAccuracy").textContent = t.accuracy;
    if ($("stDone")) $("stDone").textContent = t.sentencesDone;
    if ($("stHeroHint")) {
      var tc = window.Store.todayCount();
      $("stHeroHint").textContent = tc
        ? "今天已练 " + tc + " 句，继续保持"
        : "今天还没开始练习，来一句吧";
    }

    var cards = [
      { icon: "i-book", label: "已练句子", v: t.sentencesDone, unit: "/ " + t.totalSentences },
      { icon: "i-check", label: "整句正确率", v: t.accuracy, unit: "%" },
      { icon: "i-cards", label: "生词收藏", v: t.words, unit: "个" },
      { icon: "i-notebook", label: "句子收藏", v: t.sentencesSaved, unit: "句" }
    ];
    var host = $("statCards");
    host.innerHTML = "";
    cards.forEach(function (c) {
      var d = document.createElement("div");
      d.className = "stat-card";
      d.innerHTML = '<span class="sc-ic"><svg><use href="#' + c.icon + '"/></svg></span>' +
        '<div class="sc-main"><span>' + c.label + '</span><b>' + c.v +
        '<small>' + c.unit + '</small></b></div>';
      host.appendChild(d);
    });

    var data = window.Store.last14();
    var max = Math.max.apply(null, data.map(function (d) { return d.count; }).concat([1]));
    var chart = $("barChart");
    chart.innerHTML = "";
    data.forEach(function (d) {
      var col = document.createElement("div");
      col.className = "bar-col" + (d.count ? "" : " is-zero");
      var h = d.count ? Math.max(6, (d.count / max) * 100) : 2;
      col.innerHTML = '<i style="height:0"></i><span>' + d.label + "</span>";
      chart.appendChild(col);
      setTimeout(function () {
        q("i", col).style.height = h + "%";
      }, 30);
    });

    var modes = window.Practice.MODES;
    var counts = {};
    window.Store.state.history.forEach(function (h) {
      if (!h.mode) return;
      counts[h.mode] = (counts[h.mode] || 0) + 1;
    });
    var totalMode = Object.keys(counts).reduce(function (a, k) { return a + counts[k]; }, 0) || 1;

    var mb = $("modeBars");
    mb.innerHTML = "";
    modes.forEach(function (m) {
      var n = counts[m.id] || 0;
      var pct = Math.round(n / totalMode * 100);
      var row = document.createElement("div");
      row.className = "mode-bar";
      row.innerHTML = "<span>" + m.name + '</span><div class="track"><i style="width:0"></i></div><b>' + pct + "%</b>";
      mb.appendChild(row);
      setTimeout(function () { q("i", row).style.width = pct + "%"; }, 40);
    });
  }

  /* ===========================================================
     生词卡
     =========================================================== */
  function showWord(raw, sentence, anchor) {
    var d = window.Dict.describe(raw);
    currentWord = { word: d.word, ipa: d.ipa, pos: d.pos, zh: d.zh, sentence: sentence };
    currentSentence = sentence;

    $("wpWord").textContent = d.word;
    $("wpIpa").textContent = d.ipa || "";
    $("wpMean").textContent = (d.pos ? d.pos + "  " : "") + d.zh;

    var saved = window.Store.inNotebook("word", d.word);
    var btn = $("wpSave");
    btn.classList.toggle("is-saved", saved);
    btn.innerHTML = saved
      ? '<svg><use href="#i-check"/></svg>已收藏'
      : '<svg><use href="#i-plus"/></svg>收藏';

    var pop = $("wordPop");
    pop.hidden = false;

    var w = 250, h = pop.offsetHeight || 150;
    var x, y;
    if (anchor && anchor.getBoundingClientRect) {
      var r = anchor.getBoundingClientRect();
      x = r.left + r.width / 2 - w / 2;
      y = r.bottom + 12;
      if (y + h > window.innerHeight - 12) y = r.top - h - 12;
    } else {
      x = window.innerWidth / 2 - w / 2;
      y = window.innerHeight / 2 - h / 2;
    }
    x = Math.max(12, Math.min(window.innerWidth - w - 12, x));
    y = Math.max(12, y);
    pop.style.left = x + "px";
    pop.style.top = y + "px";

    if (window.Store.state.settings.clickWordPlay) window.Speech.speakWord(d.word);
  }

  function hideWord() { $("wordPop").hidden = true; }

  /* ===========================================================
     助教
     =========================================================== */
  function addMsg(who, html) {
    var box = $("tutorBody");
    var m = document.createElement("div");
    m.className = "msg" + (who === "me" ? " me" : "");
    m.innerHTML =
      '<div class="msg-avatar' + (who === "me" ? " me" : "") + '">' + (who === "me" ? "我" : "AI") + "</div>" +
      '<div class="msg-bubble">' + html + "</div>";
    box.appendChild(m);
    box.scrollTop = box.scrollHeight;
  }

  function openTutor(sentence) {
    tutorSentence = sentence || (window.Practice.state.sentence) || null;
    $("tutorBody").innerHTML = "";
    if (!tutorSentence) {
      addMsg("ai", "先选一句正在练的句子，我就能逐块讲给你听。");
      openMask("maskTutor");
      return;
    }
    $("tutorSub").textContent = tutorSentence.en;
    window.Grammar.explain(tutorSentence).forEach(function (m, i) {
      setTimeout(function () { addMsg("ai", m.html); }, i * 120);
    });
    openMask("maskTutor");
  }

  function askTutor(q) {
    if (!q || !q.trim()) return;
    addMsg("me", esc(q));
    var a = window.Grammar.answer(q, tutorSentence || { en: "", zh: "", chunks: [] });
    setTimeout(function () { addMsg("ai", a); }, 320);
  }

  /* ===========================================================
     句子列表
     =========================================================== */
  function renderSentenceList() {
    var host = $("sentenceList");
    host.innerHTML = "";
    var p = window.Practice.state;
    if (!p.course) return;
    var prog = window.Store.progressOf(p.course.id);

    p.course.sentences.forEach(function (s, i) {
      var row = document.createElement("div");
      var done = (prog.done || []).indexOf(i) > -1;
      row.className = "sl-row" + (i === p.idx ? " is-on" : "") + (done ? " is-done" : "");

      var main = document.createElement("button");
      main.className = "sl-main";
      main.innerHTML =
        '<span class="sl-num">' + (done && i !== p.idx ? "✓" : i + 1) + "</span>" +
        '<span class="sl-txt"><b>' + esc(s.en) + "</b><small>" + esc(s.zh || "") + "</small></span>";
      main.addEventListener("click", function () { window.Practice.goto(i); });

      var spk = document.createElement("button");
      spk.className = "sl-spk";
      spk.title = "朗读这句";
      spk.innerHTML = '<svg><use href="#i-volume"/></svg>';
      spk.addEventListener("click", function (e) {
        e.stopPropagation();
        window.Speech.resume && window.Speech.resume();
        window.Speech.speak(s.en);
      });

      row.appendChild(main);
      row.appendChild(spk);
      host.appendChild(row);
    });
  }

  /* ===========================================================
     课时列表（切换课程）
     =========================================================== */
  function renderLessonList() {
    var host = $("lessonList");
    if (!host) return;
    host.innerHTML = "";
    var p = window.Practice.state;
    var list = window.Store.courses() || [];

    list.forEach(function (c, i) {
      var n = (c.sentences || []).length;
      var done = window.Store.progressOf(c.id).done || [];
      var doneN = Math.min(n, done.length);
      var on = !!(p.course && p.course.id === c.id);

      var row = document.createElement("div");
      row.className = "sl-row ls-row" + (on ? " is-on" : "");

      var main = document.createElement("button");
      main.className = "sl-main";
      main.innerHTML =
        '<span class="sl-num">' + (i + 1) + "</span>" +
        '<span class="sl-txt"><b>' + esc(c.title || "") + "</b><small>" +
        esc(c.subtitle || "") + " · " + n + " 句" +
        (doneN ? " · 已练 " + doneN + "/" + n : "") + "</small></span>" +
        (on ? '<span class="ls-flag">当前</span>' : "");

      main.addEventListener("click", function () {
        closeMask("maskLessons");
        if (p.course && p.course.id === c.id) return;
        /* 换课时保留当前练习模式与档位，从还没练过的第一句续上 */
        var idx = 0;
        for (var k = 0; k < n; k++) {
          if (done.indexOf(k) < 0) { idx = k; break; }
        }
        window.Practice.open({ courseId: c.id, idx: idx, mode: p.mode, level: p.level });
      });

      row.appendChild(main);
      host.appendChild(row);
    });
  }

  /* ===========================================================
     查看学习内容（第二批）
     =========================================================== */
  var studyDetailIdx = 0;

  function sentenceChunks(s) {
    if (s.chunks && s.chunks.length) return s.chunks;
    return window.Grammar ? window.Grammar.inferChunks(s.en) : [];
  }

  /* 按语法词块给整句着色（保留原句的逗号、空格等标点） */
  function studyEnHtml(s, withGrammar) {
    if (!withGrammar) return esc(s.en);
    var cs = sentenceChunks(s);
    if (!cs.length) return esc(s.en);
    var tones = (window.Grammar && window.Grammar.TONES) || ["mint", "pink", "blue", "violet", "amber"];
    var en = String(s.en || "");
    var cursor = 0;
    var html = "";

    cs.forEach(function (c, i) {
      var tone = c.tone || tones[i % tones.length];
      var text = (c.parts || [{ t: c.text || "" }]).map(function (p) { return p.t; }).join(" ");
      var at = text ? en.indexOf(text, cursor) : -1;
      if (at < 0) {
        if (html && !/\s$/.test(html)) html += " ";
        html += '<span class="tone-' + tone + '">' + esc(text) + "</span>";
        return;
      }
      html += esc(en.slice(cursor, at));
      html += '<span class="tone-' + tone + '">' + esc(en.slice(at, at + text.length)) + "</span>";
      cursor = at + text.length;
    });
    html += esc(en.slice(cursor));
    return html;
  }

  function renderStudyList() {
    var host = $("studyList");
    var p = window.Practice.state;
    if (!host || !p.course) return;
    var show = window.Store.state.settings.showGrammar !== false;
    var total = (p.course.sentences || []).length;
    $("studySub").textContent = (p.course.title || "本课") + " · 共 " + total + " 句";
    $("studyGrammarSw").classList.toggle("is-on", show);
    host.innerHTML = "";

    (p.course.sentences || []).forEach(function (s, i) {
      var done = (window.Store.progressOf(p.course.id).done || []).indexOf(i) > -1;
      var row = document.createElement("div");
      row.className = "study-row" + (i === p.idx ? " is-on" : "");

      var main = document.createElement("button");
      main.className = "study-main";
      main.innerHTML =
        '<span class="study-num">' + (done ? "✓" : i + 1) + "</span>" +
        '<span class="study-txt">' +
          '<span class="study-en">' + studyEnHtml(s, show) + "</span>" +
          '<span class="study-zh">' + esc(s.zh || "") + "</span>" +
        "</span>";
      main.addEventListener("click", function () { openSentenceDetail(i); });

      var tools = document.createElement("div");
      tools.className = "study-tools";

      var spk = document.createElement("button");
      spk.className = "study-tool";
      spk.title = "朗读这句";
      spk.innerHTML = '<svg><use href="#i-volume"/></svg>';
      spk.addEventListener("click", function (e) {
        e.stopPropagation();
        window.Speech.resume && window.Speech.resume();
        window.Speech.speak(s.en);
      });

      var fav = document.createElement("button");
      fav.className = "study-tool" + (window.Store.isFavorited(p.course.id, i) ? " is-on" : "");
      fav.title = "收藏这句";
      fav.innerHTML = '<svg><use href="#i-bookmark"/></svg>';
      fav.addEventListener("click", function (e) {
        e.stopPropagation();
        var now = window.Store.toggleFavorite(p.course.id, i);
        fav.classList.toggle("is-on", now);
        toast(now ? "已加入收藏夹" : "已取消收藏");
      });

      tools.appendChild(spk);
      tools.appendChild(fav);
      row.appendChild(main);
      row.appendChild(tools);
      host.appendChild(row);
    });
  }

  function openStudyContent() {
    renderStudyList();
    openMask("maskStudy");
  }

  function syncDetailFav() {
    var p = window.Practice.state;
    if (!p.course) return;
    var fav = window.Store.isFavorited(p.course.id, studyDetailIdx);
    var b = $("sdFav");
    b.classList.toggle("is-on", fav);
    b.innerHTML = '<svg><use href="#i-bookmark"/></svg>' + (fav ? "已收藏" : "收藏");
  }

  function openSentenceDetail(i) {
    var p = window.Practice.state;
    if (!p.course || !p.course.sentences[i]) return;
    studyDetailIdx = i;
    var s = p.course.sentences[i];
    var cs = sentenceChunks(s);

    $("sdSub").textContent = (p.course.title || "本课") + " · 第 " + (i + 1) + " / " + p.course.sentences.length + " 句";
    $("sdEn").textContent = s.en;
    $("sdZh").textContent = s.zh || "";

    $("sdSkeleton").innerHTML = cs.length
      ? cs.map(function (c) { return '<span class="sd-skel">' + esc(c.role || "语块") + "</span>"; }).join("")
      : '<span class="sd-skel">暂无语法标注</span>';

    var chunksSec = $("sdChunksSec");
    if (cs.length && window.Grammar) {
      chunksSec.hidden = false;
      window.Grammar.renderStrip(cs, $("sdChunks"));
    } else if (chunksSec) {
      chunksSec.hidden = true;
    }

    var words = [];
    cs.forEach(function (c) {
      (c.parts || []).forEach(function (part) { if (part.t) words.push(part); });
    });
    $("sdWords").innerHTML = words.length
      ? words.map(function (w) {
          return '<div class="sd-word"><b>' + esc(w.t) + "</b><i>" + esc(w.ipa || "") +
            "</i><span>" + esc(w.zh || "") + "</span></div>";
        }).join("")
      : '<div class="sd-word"><b>' + esc(s.en) + "</b><i></i><span>" + esc(s.zh || "") + "</span></div>";

    syncDetailFav();
    openMask("maskSentenceDetail");
  }

  /* ===========================================================
     练习菜单（第二批）：模式 / 全屏 / 反馈 / 重置 / 退出
     =========================================================== */
  function practiceModeLabel() {
    var p = window.Practice.state;
    var m = window.Practice.modeById(p.mode);
    var lv = m.levels.filter(function (x) { return x.id === p.level; })[0] || m.levels[0];
    return m.name + " · " + lv.b;
  }

  function fsOn() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function syncFsVal() {
    var el = $("pmFsVal");
    if (el) el.textContent = fsOn() ? "已开启" : "关闭";
  }

  function syncPracticeMenu() {
    var p = window.Practice.state;
    if (!p.course) return;
    $("pmModeVal").textContent = practiceModeLabel();
    $("pmCatalogVal").textContent = (p.course.sentences || []).length + " 句";
    syncFsVal();
  }

  function toggleFullscreen() {
    if (!fsOn()) {
      var el = document.documentElement;
      var fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!fn) { toast("当前浏览器不支持全屏，iPhone 可“添加到主屏幕”后全屏使用"); return; }
      var r = fn.call(el);
      if (r && r.catch) r.catch(function () { toast("全屏被浏览器拦截了"); });
      toast("已进入全屏，按 Esc 退出");
    } else {
      var ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) ex.call(document);
    }
    setTimeout(syncFsVal, 260);
  }

  function openFeedback() {
    var p = window.Practice.state;
    if (!p.course) return;
    var total = (p.course.sentences || []).length;
    var sent = String((p.sentence && p.sentence.en) || "");
    var chips = [
      "课程：" + (p.course.title || ""),
      "第 " + (p.idx + 1) + " / " + total + " 句",
      "模式：" + practiceModeLabel(),
      "句子：" + (sent.length > 34 ? sent.slice(0, 34) + "…" : sent)
    ];
    $("fbMeta").innerHTML = chips.map(function (c) {
      return '<span class="fb-chip" title="' + esc(c) + '">' + esc(c) + "</span>";
    }).join("");
    openMask("maskFeedback");
  }

  function submitFeedback() {
    var p = window.Practice.state;
    var text = ($("fbText").value || "").trim();
    if (text.length < 4) { toast("先写几句问题描述吧"); return; }
    var arr = (window.Store.state.feedback || []).slice();
    arr.push({
      ts: Date.now(),
      courseId: p.course ? p.course.id : "",
      courseTitle: p.course ? p.course.title : "",
      idx: p.idx,
      sentence: (p.sentence && p.sentence.en) || "",
      mode: p.mode,
      level: p.level,
      text: text
    });
    window.Store.set("feedback", arr);
    $("fbText").value = "";
    closeMask("maskFeedback");
    toast("反馈已提交，谢谢你的帮助");
  }

  function resetCurrentCourse() {
    var p = window.Practice.state;
    if (!p.course) return;
    var opts = { courseId: p.course.id, idx: 0, mode: p.mode, level: p.level };
    window.Store.resetCourse(p.course.id);
    closeMask("maskResetConfirm");
    window.Practice.open(opts);
    toast("进度已重置，从第 1 句重新开始");
  }

  /* ===========================================================
     搜索
     =========================================================== */
  function doSearch(v) {
    var kw = (v || "").trim().toLowerCase();
    if (!kw) { renderCourses(); return; }
    var hit = null;
    window.Store.courses().forEach(function (c) {
      (c.sentences || []).forEach(function (s, i) {
        if (hit) return;
        if ((s.en || "").toLowerCase().indexOf(kw) > -1 || (s.zh || "").indexOf(kw) > -1) {
          hit = { courseId: c.id, idx: i };
        }
      });
    });
    if (hit) {
      /* 搜索结果进入课程：先选练习模式 */
      openModeModal(hit.courseId, hit.idx);
      $("globalSearch").value = "";
    } else {
      renderCourses();
    }
  }

  /* ===========================================================
     初始化
     =========================================================== */
  function init() {
    /* 导航 */
    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-view]");
      if (t && !t.closest(".modal")) {
        if (window.Practice && window.Practice.state.open) window.Practice.close();
        go(t.dataset.view, t.dataset.nav, t.dataset.focus);
        closeNav();
      }
      var o = e.target.closest("[data-open]");
      if (o && o.dataset.open === "settings") { openSettings(); closeNav(); }
      var c = e.target.closest("[data-close]");
      if (c) closeMask(c.dataset.close);
    });

    qa(".mask").forEach(function (m) {
      m.addEventListener("click", function (e) {
        if (e.target === m && m.id !== "maskSettings") closeMask(m.id);
      });
    });

    /* 切到后台 / 离开页面：立刻停声，杜绝"后台还在响" */
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && window.Speech) { try { window.Speech.stop(); } catch (e) {} }
    });
    window.addEventListener("pagehide", function () {
      if (window.Speech) { try { window.Speech.stop(); } catch (e) {} }
    });

    /* 移动端抽屉导航 */
    var navToggle = $("navToggle");
    if (navToggle) navToggle.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) closeNav();
      else openNav();
    });
    var scrim = $("navScrim");
    if (scrim) scrim.addEventListener("click", closeNav);

    /* 顶部搜索 */
    var si = $("globalSearch");
    si.addEventListener("keydown", function (e) {
      if (e.key === "Enter") doSearch(si.value);
    });
    si.addEventListener("input", function () { if (!si.value) renderCourses(); });

    /* 句子库搜索 */
    var ls = $("libSearch");
    if (ls) ls.addEventListener("input", function () {
      libQuery = ls.value;
      renderSentences();
    });

    /* 课程分类筛选（chips 由 renderCourseChips 动态生成并各自绑定） */

    /* 课程页：搜索我的课程 */
    var csBox = $("courseSearch");
    var csClear = $("courseSearchClear");
    if (csBox) {
      csBox.addEventListener("input", function () {
        courseQuery = csBox.value;
        if (csClear) csClear.hidden = !courseQuery;
        renderCourses();
      });
      csBox.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); csBox.blur(); }
        if (e.key === "Escape") {
          csBox.value = ""; courseQuery = "";
          if (csClear) csClear.hidden = true;
          renderCourses();
        }
      });
    }
    if (csClear) csClear.addEventListener("click", function () {
      if (csBox) { csBox.value = ""; csBox.focus(); }
      courseQuery = "";
      csClear.hidden = true;
      renderCourses();
    });

    /* 音标专题 */
    qa("#phAccent .seg-item").forEach(function (b) {
      b.addEventListener("click", function () {
        phAccent = b.dataset.accent;
        qa("#phAccent .seg-item").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        renderPhonetics();
      });
    });
    qa("#phFilter .seg-item").forEach(function (b) {
      b.addEventListener("click", function () {
        phFilter = b.dataset.g;
        qa("#phFilter .seg-item").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        renderPhonetics();
      });
    });
    var phAll = $("phPlayAll");
    if (phAll) phAll.addEventListener("click", playPhonemeGroup);
    var phGo = $("phPractice");
    if (phGo) phGo.addEventListener("click", function () {
      var first = visiblePhonemes()[0];
      var idx = first ? window.Phonetics.indexOf(first) : 0;
      /* 音标专题进入练习：先选练习模式 */
      openModeModal(window.Phonetics.courseId(phAccent), idx, "dictation", "beginner");
    });

    /* 课程详情 */
    var mcGoBtn = $("mcGo");
    if (mcGoBtn) mcGoBtn.addEventListener("click", function () {
      if (!detailCourse) return;
      var p = window.Store.progressOf(detailCourse.id);
      var total = (detailCourse.sentences || []).length;
      var done = (p.done || []).length;
      closeMask("maskCourse");
      openModeModal(detailCourse.id, done && done < total ? done : 0);
    });
    var mcRestart = $("mcRestart");
    if (mcRestart) mcRestart.addEventListener("click", function () {
      if (!detailCourse) return;
      closeMask("maskCourse");
      openModeModal(detailCourse.id, 0);
    });

    /* 生词本筛选 */
    qa("#notebookFilter .seg-item").forEach(function (b) {
      b.addEventListener("click", function () {
        nbFilter = b.dataset.kind;
        qa("#notebookFilter .seg-item").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        renderNotebook();
      });
    });

    /* 首页按钮 */
    $("btnContinue").addEventListener("click", function () {
      var last = window.Store.state.lastCourse;
      var p = window.Store.progressOf(last);
      var c = window.Store.course(last);
      var idx = Math.min((p.done || []).length, (c.sentences || []).length - 1);
      /* 继续练习：先弹出练习模式选择 */
      openModeModal(last, Math.max(0, idx));
    });
    $("btnHeroPlay").addEventListener("click", function (e) {
      e.stopPropagation();
      var lc = window.Store.state.lastCourse;
      var lp = window.Store.progressOf(lc);
      var lcc = window.Store.course(lc);
      var li = Math.min((lp.done || []).length, (lcc.sentences || []).length - 1);
      var sent = (lcc.sentences || [])[Math.max(0, li)];
      window.Speech.resume && window.Speech.resume();
      if (sent) window.Speech.speak(sent.en);
    });
    $("hmContinueCard").addEventListener("click", function () {
      var last = window.Store.state.lastCourse;
      var p = window.Store.progressOf(last);
      var c = window.Store.course(last);
      var idx = Math.min((p.done || []).length, (c.sentences || []).length - 1);
      /* 首页继续学习卡片：先弹出练习模式选择 */
      openModeModal(last, Math.max(0, idx));
    });
    $("hmSwap").addEventListener("click", function () {
      recoOffset += 3;
      renderRecos();
    });

    /* 签到日历翻月 */
    if ($("calPrev")) $("calPrev").addEventListener("click", function () {
      calOffset = Math.max(-24, calOffset - 1);
      renderCheckin();
    });
    if ($("calNext")) $("calNext").addEventListener("click", function () {
      calOffset = Math.min(0, calOffset + 1);
      renderCheckin();
    });

    /* 单词模块 */
    $("wordSearch").addEventListener("input", renderWordBook);
    $("wddSpeak").addEventListener("click", function () {
      if (curWord) { window.Speech.resume && window.Speech.resume(); window.Speech.speakWord(curWord.word); }
    });
    $("wddSave").addEventListener("click", toggleWordSave);
    $("wddPractice").addEventListener("click", practiceCurWord);
    if ($("wddClose")) $("wddClose").addEventListener("click", function () { closeMask("maskWordDetail"); });

    /* 模式弹窗 */
    $("btnStartPractice").addEventListener("click", function () {
      closeMask("maskMode");
      window.Practice.open({ courseId: pickCourse, idx: pickIdx, mode: pickMode, level: pickLevel });
    });

    /* 设置 */
    qa(".set-nav-item").forEach(function (b) {
      b.addEventListener("click", function () { window.Settings.switchTab(b.dataset.tab); });
    });

    /* 练习工具条：只保留「播放 / 更多 / 提交」，其余收进更多弹窗 */
    $("pBack").addEventListener("click", function () { window.Practice.close(); });
    $("btnNext").addEventListener("click", function () {
      var st = window.Practice.state;
      /* 练习中这颗按钮就是「提交」：一次判完整句对错 */
      if (st && st.open && st.mode === "dictation" && !st.unitDone) {
        window.Practice.submit();
        return;
      }
      window.Practice.next();
    });
    $("btnReplay").addEventListener("click", function () { window.Practice.replay(); });
    $("btnGrammarToggle").addEventListener("click", function () { window.Practice.toggleGrammar(); });

    /* 更多弹窗 */
    function closeMorePop() { var mp = $("morePop"); if (mp) mp.hidden = true; }
    $("btnMore").addEventListener("click", function (e) {
      e.stopPropagation();
      var mp = $("morePop");
      if (!mp) return;
      mp.hidden = !mp.hidden;
      $("btnMore").classList.toggle("is-on", !mp.hidden);
    });
    $("btnMorePrev").addEventListener("click", function () { closeMorePop(); window.Practice.prev(); });
    $("btnMoreSkip").addEventListener("click", function () { closeMorePop(); window.Practice.skip(); });
    $("btnMoreHint").addEventListener("click", function () { closeMorePop(); window.Practice.toggleHint(); });
    $("btnMoreMaster").addEventListener("click", function () { closeMorePop(); window.Practice.master(); });
    document.addEventListener("click", function (e) {
      var mp = $("morePop");
      if (!mp || mp.hidden) return;
      if (e.target.closest("#morePop") || e.target.closest("#btnMore")) return;
      closeMorePop();
      $("btnMore").classList.remove("is-on");
    });
    /* 课时完成成功页 */
    $("ldNext").addEventListener("click", function () { window.Practice.lessonStep(1); });
    $("ldPrev").addEventListener("click", function () { window.Practice.lessonStep(-1); });
    $("ldRetry").addEventListener("click", function () {
      var st = window.Practice.state;
      if (!st || !st.course) return;
      closeMask("maskLessonDone");
      window.Practice.open({ courseId: st.course.id, idx: 0, mode: st.mode, level: st.level });
    });
    $("ldHome").addEventListener("click", function () {
      closeMask("maskLessonDone");
      window.Practice.close();
    });
    $("btnMaster").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      window.Practice.master();
    });
    $("pMenuBtn").addEventListener("click", function () {
      syncPracticeMenu();
      openMask("maskPracticeMenu");
    });

    /* ---------- 第二批：练习菜单 7 项 ---------- */
    $("pmMode").addEventListener("click", function () {
      var p = window.Practice.state;
      if (!p.course) return;
      closeMask("maskPracticeMenu");
      openModeModal(p.course.id, p.idx, p.mode, p.level);
    });
    $("pmContent").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      openStudyContent();
    });
    $("pmCatalog").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      renderSentenceList();
      openMask("maskList");
    });
    $("pmFullscreen").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      toggleFullscreen();
    });
    $("pmFeedback").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      openFeedback();
    });
    $("pmReset").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      openMask("maskResetConfirm");
    });
    $("pmExit").addEventListener("click", function () {
      closeMask("maskPracticeMenu");
      openMask("maskExit");
    });
    $("exitHome").addEventListener("click", function () {
      closeMask("maskExit");
      window.Practice.close();
      go("home");
    });
    $("exitContinue").addEventListener("click", function () {
      closeMask("maskExit");
    });

    /* 学习内容：语法结构开关 + 单句详情 */
    $("studyGrammarSw").addEventListener("click", function () {
      window.Practice.toggleGrammar();
      renderStudyList();
    });
    $("sdSpeak").addEventListener("click", function () {
      var p = window.Practice.state;
      var s = p.course && p.course.sentences[studyDetailIdx];
      if (!s) return;
      window.Speech.resume && window.Speech.resume();
      window.Speech.speak(s.en);
    });
    $("sdFav").addEventListener("click", function () {
      var p = window.Practice.state;
      if (!p.course) return;
      var now = window.Store.toggleFavorite(p.course.id, studyDetailIdx);
      syncDetailFav();
      toast(now ? "已加入收藏夹" : "已取消收藏");
    });
    $("sdPractice").addEventListener("click", function () {
      closeMask("maskSentenceDetail");
      closeMask("maskStudy");
      window.Practice.goto(studyDetailIdx);
    });

    /* 反馈 / 重置 */
    $("fbSubmit").addEventListener("click", submitFeedback);
    $("rsConfirm").addEventListener("click", resetCurrentCourse);
    document.addEventListener("fullscreenchange", syncFsVal);
    document.addEventListener("webkitfullscreenchange", syncFsVal);
    $("pTitle").addEventListener("click", function () { renderLessonList(); openMask("maskLessons"); });
    $("pList").addEventListener("click", function () { renderSentenceList(); openMask("maskList"); });
    $("pSub").addEventListener("click", function () { renderSentenceList(); openMask("maskList"); });
    $("pBar").addEventListener("click", function () { renderSentenceList(); openMask("maskList"); });

    /* 配图 */
    function pickImage() { $("pImageFile").click(); }
    $("pImageBtn").addEventListener("click", pickImage);
    $("pImageEdit").addEventListener("click", pickImage);
    var hintBtn = $("pImageHint");
    if (hintBtn) hintBtn.addEventListener("click", pickImage);
    $("pImageFile").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      compressImage(f, function (dataUrl) {
        window.Practice.setImage(dataUrl);
        toast("已配上这张图");
      });
      this.value = "";
    });

    /* 生词卡 */
    $("wpClose").addEventListener("click", hideWord);
    $("wpPlay").addEventListener("click", function () {
      window.Speech.resume && window.Speech.resume();
      if (currentWord) window.Speech.speakWord(currentWord.word);
    });
    $("wpSave").addEventListener("click", function () {
      if (!currentWord) return;
      var ok = window.Store.addWord({
        word: currentWord.word,
        ipa: currentWord.ipa,
        pos: currentWord.pos,
        zh: currentWord.zh,
        src: currentWord.sentence ? currentWord.sentence.en : ""
      });
      var btn = $("wpSave");
      btn.classList.add("is-saved");
      btn.innerHTML = '<svg><use href="#i-check"/></svg>已收藏';
      toast(ok ? "已加入生词本" : "这个词已经在生词本里了");
      refreshHome();
    });
    $("wpAsk").addEventListener("click", function () {
      hideWord();
      openTutor(currentSentence);
    });

    document.addEventListener("click", function (e) {
      var pop = $("wordPop");
      if (pop.hidden) return;
      if (!e.target.closest("#wordPop") && !e.target.closest(".slot")) hideWord();
    });

    /* 助教 */
    $("tutorSend").addEventListener("click", function () {
      var i = $("tutorInput");
      askTutor(i.value);
      i.value = "";
    });
    $("tutorInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        askTutor(this.value);
        this.value = "";
      }
    });

    /* 导出 */
    $("btnExportNotebook").addEventListener("click", function () {
      var rows = [["类型", "内容", "音标", "释义", "来源"]];
      window.Store.state.notebook.forEach(function (n) {
        if (n.kind === "word") rows.push(["单词", n.word, n.ipa || "", (n.pos ? n.pos + " " : "") + (n.zh || ""), n.src || ""]);
        else if (n.kind === "phrase") rows.push(["词组", n.en, "", n.zh || "", n.src || ""]);
        else rows.push(["句子", n.en, "", n.zh || "", n.src || ""]);
      });
      var csv = rows.map(function (r) {
        return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
      }).join("\r\n");
      var blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "judu-notebook-" + window.Store.dayKey() + ".csv";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });

    /* 全局快捷键 */
    document.addEventListener("keydown", function (e) {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        $("globalSearch").focus();
        return;
      }
      if (window.Practice && window.Practice.onKey(e)) return;
      if (e.key === "Escape") {
        qa(".mask:not([hidden])").forEach(function (m) { if (m.id !== "maskSettings") closeMask(m.id); });
      }
    });

    window.Practice.initMobile();

    window.Store.sub(function () { refreshHome(); });
  }

  function compressImage(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 880;
        var scale = Math.min(1, max / Math.max(img.width || 1, img.height || 1));
        var cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(img.width * scale));
        cv.height = Math.max(1, Math.round(img.height * scale));
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        try { cb(cv.toDataURL("image/jpeg", 0.82)); }
        catch (e) { cb(fr.result); }
      };
      img.onerror = function () { toast("这张图读不出来，换一张试试"); };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function openNav() { document.body.classList.add("nav-open"); }
  function closeNav() { document.body.classList.remove("nav-open"); }

  function openSettings() {
    window.Settings.switchTab("speech");
    openMask("maskSettings");
    /* 设置面板要占满屏幕：先收起内置键盘 */
    if (window.VKeyboard && window.Practice && window.Practice.state.open) {
      window.VKeyboard.setLocked(false);
      window.VKeyboard.hide();
    }
  }

  window.UI = {
    init: init,
    go: go,
    toast: toast,
    refreshHome: refreshHome,
    renderNotebook: renderNotebook,
    renderStats: renderStats,
    openModeModal: openModeModal,
    openCourse: openCourse,
    renderPhonetics: renderPhonetics,
    renderSentences: renderSentences,
    setCourseFilter: setCourseFilter,
    openSettings: openSettings,
    openTutor: openTutor,
    showWord: showWord,
    openWordCard: openWordCard,
    closeMask: closeMask,
    openMask: openMask,
    previewWord: function (name) {
      var list = wordsList();
      if (!list.length) return;
      var w = list.filter(function (x) { return x.word === name; })[0] || list[0];
      openWordDetail(w);
    },
    /* 阅读器等场景：按词典/故事生词卡直接打开单词详情 */
    openDictWord: function (raw, info, srcLabel) {
      openWordCard(raw, null, {
        src: srcLabel || "阅读故事",
        srcLabel: srcLabel || "阅读故事",
        entry: {
          w: info && info.w,
          ipa: info && info.ipa,
          pos: info && info.pos,
          zh: info && info.zh
        }
      });
    }
  };
})();
