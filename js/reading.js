/* ===========================================================
   句读 · reading — 分级故事阅读
   纯英文阅读，无任何圆点；点词查音标、词性、释义、收藏
   =========================================================== */

(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var current = null;
  var levelFilter = "all";
  var showZh = false;
  var speaking = false;

  function stories() {
    return window.Store.courses().filter(function (c) { return !!(c.story && c.story.paragraphs); });
  }

  function wordsOf(c) {
    return (c.story.paragraphs || []).map(function (p) { return p.en; }).join(" ").split(/\s+/).filter(Boolean).length;
  }

  function storyLevel(c) {
    return (c.story && c.story.levelCode) || "A1";
  }

  /* ---------------- 故事列表 ---------------- */
  function renderList() {
    var host = $("rdGrid");
    if (!host) return;
    host.innerHTML = "";

    var list = stories().filter(function (c) {
      return levelFilter === "all" || storyLevel(c) === levelFilter;
    });

    if (!list.length) {
      host.innerHTML = '<div class="empty">这个级别还没有故事</div>';
      return;
    }

    list.forEach(function (c) {
      var s = c.story;
      var card = document.createElement("button");
      card.className = "rd-card";
      var coverStyle = window.Scenery
        ? "background-image:" + window.Scenery.cssUrl(c.scene, c.palette)
        : (c.cover ? "background:" + c.cover : "");
      var gram = (s.grammar || []).length;
      var vocab = (s.vocab || []).length;
      card.innerHTML =
        '<span class="rd-cover" style="' + esc(coverStyle) + '">' +
          '<em class="rd-lv">' + esc(s.levelCode + " " + s.levelLabel) + "</em>" +
        "</span>" +
        '<span class="rd-card-body">' +
          "<h3>" + esc(c.title) + "</h3>" +
          "<p>" + esc(c.subtitle || "") + "</p>" +
          '<span class="rd-stats">' +
            "<span><b>" + wordsOf(c) + "</b> 词</span>" +
            "<span><b>" + vocab + "</b> 个生词</span>" +
            "<span><b>" + gram + "</b> 个语法点</span>" +
            "<span><b>" + (s.minutes || 3) + "</b> 分钟</span>" +
          "</span>" +
        "</span>";
      card.addEventListener("click", function () { open(c.id); });
      host.appendChild(card);
    });
  }

  function setLevel(lv) {
    levelFilter = lv;
    var host = $("rdFilter");
    if (host) {
      Array.prototype.forEach.call(host.children, function (b) {
        b.classList.toggle("is-on", b.dataset.rlv === lv);
      });
    }
    renderList();
  }

  /* ---------------- 阅读器 ---------------- */
  function open(courseId) {
    var c = window.Store.course(courseId);
    if (!c || !c.story) return;
    current = c;
    window.UI.go("reader");
  }

  function pinpointWord(core) {
    if (!current) return null;
    var list = (current.story.vocab || []);
    var key = String(core).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].w).toLowerCase() === key) return list[i];
    }
    return null;
  }

  function onWordTap(core) {
    if (!current) return;
    if (window.Speech) { try { window.Speech.speakWord(core); } catch (e) {} }
    if (window.UI && window.UI.openDictWord) {
      window.UI.openDictWord(core, pinpointWord(core), current.title + " 阅读故事");
    }
  }

  /* 把一个段落拆成：普通标点 + 可点单词，保留原始空格 */
  function fillParagraph(p, text) {
    var parts = String(text).split(/(\s+)/);
    parts.forEach(function (part) {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        p.appendChild(document.createTextNode(part));
        return;
      }
      var m = part.match(/^([^A-Za-z']*)([A-Za-z'’-]*)([^A-Za-z']*)$/);
      if (!m) {
        p.appendChild(document.createTextNode(part));
        return;
      }
      var lead = (m && m[1]) || "";
      var core = (m && m[2]) || "";
      var tail = (m && m[3]) || "";
      if (lead) p.appendChild(document.createTextNode(lead));
      if (core) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "rd-word";
        b.textContent = core;
        b.dataset.w = core;
        p.appendChild(b);
      }
      if (tail) p.appendChild(document.createTextNode(tail));
    });
  }

  function setZhMode(on) {
    showZh = !!on;
    var body = $("rdrBody");
    if (body) body.classList.toggle("is-en", !showZh);
    var host = $("rdrMode");
    if (host) {
      Array.prototype.forEach.call(host.children, function (b) {
        b.classList.toggle("is-on", (b.dataset.rmode === "both") === showZh);
      });
    }
  }

  function renderReader() {
    if (!current) { window.UI.go("reading", "reading"); return; }
    var c = current;
    var s = c.story;

    $("rdrTitle").textContent = c.title;
    $("rdrSub").textContent = c.subtitle || "";
    $("rdrMeta").innerHTML =
      '<span class="rdr-pill is-lv">' + esc(s.levelCode + " " + s.levelLabel) + "</span>" +
      '<span class="rdr-pill">' + wordsOf(c) + " 词</span>" +
      '<span class="rdr-pill">' + (s.vocab || []).length + " 个生词</span>" +
      '<span class="rdr-pill">' + (s.grammar || []).length + " 个语法点</span>" +
      '<span class="rdr-pill">约 ' + (s.minutes || 3) + " 分钟</span>";

    if ($("rdrPreviewHint")) {
      $("rdrPreviewHint").textContent = (s.vocab || []).length + " 个生词 / " + (s.grammar || []).length + " 个语法点";
    }

    /* 生词预习 */
    var vHost = $("rdrVocab");
    vHost.innerHTML = "";
    (s.vocab || []).forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "rd-vocab-chip";
      b.innerHTML = "<b>" + esc(v.w) + "</b>" +
        "<span>" + (v.ipa ? esc(v.ipa) + " " : "") + "<i>" + esc(v.pos) + "</i>" + esc(v.zh) + "</span>";
      b.addEventListener("click", function () {
        if (window.Speech) { try { window.Speech.speakWord(v.w); } catch (e) {} }
        if (window.UI && window.UI.openDictWord) {
          window.UI.openDictWord(v.w, v, c.title + " 阅读故事");
        }
      });
      vHost.appendChild(b);
    });

    /* 语法点 */
    var gHost = $("rdrGrammar");
    gHost.innerHTML = "";
    (s.grammar || []).forEach(function (g) {
      var d = document.createElement("div");
      d.className = "rd-grammar-item";
      d.innerHTML = "<b>" + esc(g.point) + "</b>" +
        "<p>" + esc(g.desc) + "</p>" +
        (g.ex ? "<em>" + esc(g.ex) + "</em>" : "");
      gHost.appendChild(d);
    });

    /* 正文：纯英文，每个词可点 */
    var body = $("rdrBody");
    body.innerHTML = "";
    (s.paragraphs || []).forEach(function (para) {
      var p = document.createElement("p");
      fillParagraph(p, para.en);
      if (para.zh) {
        var zh = document.createElement("span");
        zh.className = "rd-zh";
        zh.textContent = para.zh;
        p.appendChild(zh);
      }
      body.appendChild(p);
    });
    setZhMode(showZh);

    stopListening();
    $("rdrPreview").open = true;
    window.scrollTo(0, 0);
  }

  /* ---------------- 整篇朗读 ---------------- */
  function listenBtn(on) {
    var b = $("rdrListen");
    if (!b) return;
    b.classList.toggle("is-on", on);
    var span = b.querySelector("span");
    if (span) span.textContent = on ? "停止" : "听全文";
  }

  function stopListening() {
    speaking = false;
    if (window.Speech) { try { window.Speech.stop(); } catch (e) {} }
    listenBtn(false);
  }

  function playAll() {
    if (!current) return;
    if (speaking) { stopListening(); return; }
    var paras = (current.story.paragraphs || []).map(function (p) { return p.en; });
    if (!paras.length || !window.Speech) return;
    var i = 0;
    speaking = true;
    listenBtn(true);
    function step() {
      if (!speaking || i >= paras.length) { stopListening(); return; }
      window.Speech.speak(paras[i]).then(function (ok) {
        if (!speaking) return;
        if (!ok) { stopListening(); return; }
        i++;
        step();
      });
    }
    step();
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    var f = $("rdFilter");
    if (f) {
      f.addEventListener("click", function (e) {
        var b = e.target.closest("[data-rlv]");
        if (b) setLevel(b.dataset.rlv);
      });
    }
    var back = $("rdrBack");
    if (back) back.addEventListener("click", function () {
      stopListening();
      window.UI.go("reading", "reading");
    });
    var mode = $("rdrMode");
    if (mode) {
      mode.addEventListener("click", function (e) {
        var b = e.target.closest("[data-rmode]");
        if (b) setZhMode(b.dataset.rmode === "both");
      });
    }
    var listen = $("rdrListen");
    if (listen) listen.addEventListener("click", playAll);
    var go = $("rdrPractice");
    if (go) go.addEventListener("click", function () {
      if (!current) return;
      stopListening();
      window.UI.openModeModal(current.id, 0);
    });
    var body = $("rdrBody");
    if (body) body.addEventListener("click", function (e) {
      var w = e.target.closest(".rd-word");
      if (w) onWordTap(w.dataset.w);
    });
  }

  window.Reading = {
    renderList: renderList,
    renderReader: renderReader,
    open: open,
    stop: stopListening
  };

  bind();
})();
