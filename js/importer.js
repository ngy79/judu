/* ===========================================================
   句读 · importer — 课程导入（CSV / JSON / TXT / 粘贴）
   支持整本书自动切句，并自动推断语法词块
   =========================================================== */

(function () {
  function $(id) { return document.getElementById(id); }

  var pending = null;

  /* ---------- CSV ---------- */
  function parseCSV(text) {
    var rows = [];
    var row = [];
    var cur = "";
    var q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; }
          else q = false;
        } else cur += c;
      } else {
        if (c === '"') q = true;
        else if (c === ",") { row.push(cur); cur = ""; }
        else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
        else if (c === "\r") { /* skip */ }
        else cur += c;
      }
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim(); }); });
  }

  function fromCSV(text) {
    var rows = parseCSV(text);
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return String(h).trim().toLowerCase(); });
    var iEn = head.indexOf("en");
    var iZh = head.indexOf("zh");
    var iLv = head.indexOf("level");
    var hasHeader = iEn > -1 || head.indexOf("english") > -1;
    if (!hasHeader) { iEn = 0; iZh = 1; iLv = 2; }

    var out = [];
    rows.slice(hasHeader ? 1 : 0).forEach(function (r) {
      var en = String(r[iEn] || "").trim();
      if (!en) return;
      out.push({
        en: en,
        zh: String(r[iZh] || "").trim(),
        level: String(r[iLv] || "").trim() || undefined
      });
    });
    return out;
  }

  /* ---------- JSON ---------- */
  function fromJSON(text) {
    var data = JSON.parse(text);
    var arr = Array.isArray(data) ? data : (data.sentences || []);
    var title = (!Array.isArray(data) && data.title) || "";
    return {
      title: title,
      items: arr.map(function (o) {
        if (typeof o === "string") return { en: o, zh: "" };
        return {
          en: o.en || o.english || o.sentence || "",
          zh: o.zh || o.chinese || o.translation || "",
          level: o.level,
          chunks: o.chunks
        };
      }).filter(function (o) { return o.en; })
    };
  }

  /* ---------- TXT ---------- */
  function splitSentences(block) {
    return String(block)
      .replace(/\s+/g, " ")
      .split(/(?<=[.!?])\s+(?=[A-Z"'“])/)
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 1; });
  }

  function fromTXT(text) {
    var out = [];
    var lines = text.split(/\r?\n/);

    lines.forEach(function (line) {
      var t = line.trim();
      if (!t) return;

      /* 形如 "English | 中文" */
      if (t.indexOf("|") > -1) {
        var parts = t.split("|");
        var en = parts[0].trim();
        var zh = parts.slice(1).join("|").trim();
        if (en) {
          splitSentences(en).forEach(function (s, i) {
            out.push({ en: s, zh: i === 0 ? zh : "" });
          });
        }
        return;
      }

      /* 形如 "1. English sentence" */
      var clean = t.replace(/^\d+[.)、]\s*/, "");

      /* 跳过明显的章节标题 */
      if (/^(chapter|lesson|unit|第.{1,3}[课章])/i.test(clean) && clean.split(/\s+/).length < 8) return;
      if (clean.length < 4) return;

      splitSentences(clean).forEach(function (s) {
        out.push({ en: s, zh: "" });
      });
    });

    return out;
  }

  /* ---------- 归一化 ---------- */
  function normalize(items) {
    return items.map(function (o) {
      var en = String(o.en || "").trim().replace(/\s+/g, " ");
      if (en && !/[.!?]$/.test(en) && /[A-Za-z]/.test(en)) en += ".";
      var chunks = o.chunks && o.chunks.length ? o.chunks : window.Grammar.inferChunks(en);
      return { en: en, zh: o.zh || "", level: o.level || "", chunks: chunks };
    }).filter(function (o) { return o.en; });
  }

  function guessLevel(en) {
    var n = en.split(/\s+/).length;
    if (n <= 6) return "beginner";
    if (n <= 12) return "intermediate";
    return "advanced";
  }

  /* ---------- 预览 ---------- */
  function showPreview(items, title, level) {
    var host = $("importPreview");
    host.innerHTML = "";
    $("importPreviewMeta").textContent = items.length + " 句 · 已自动标注语法词块";

    items.slice(0, 200).forEach(function (it, i) {
      var r = document.createElement("div");
      r.className = "ip-row";
      r.innerHTML =
        '<span class="ip-i">' + (i + 1) + "</span>" +
        "<div>" +
        '<div class="ip-en">' + escapeHtml(it.en) + "</div>" +
        (it.zh ? '<div class="ip-zh">' + escapeHtml(it.zh) + "</div>" : "") +
        "</div>" +
        '<span class="ip-lv">' + lvName(it.level || guessLevel(it.en)) + "</span>";
      host.appendChild(r);
    });

    pending = { items: items, title: title, level: level };
    $("importPreviewPanel").hidden = false;
    $("importPreviewPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function lvName(l) {
    return { beginner: "初级", intermediate: "中级", advanced: "高级" }[l] || "中级";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- 入口 ---------- */
  function handleText(text, filename) {
    var name = ($("importCourseName").value || "").trim() ||
      (filename ? filename.replace(/\.[^.]+$/, "") : "") || "我的课程";
    var lvl = $("importLevel").value;

    var items;
    try {
      if (/^\s*[\[{]/.test(text)) {
        var j = fromJSON(text);
        items = j.items;
        if (j.title && !$("importCourseName").value) name = j.title;
      } else if (/\.csv$/i.test(filename || "") || /^en\s*,/i.test(text.slice(0, 20))) {
        items = fromCSV(text);
      } else {
        items = fromTXT(text);
      }
    } catch (e) {
      window.UI.toast("文件解析失败：" + e.message);
      return;
    }

    items = normalize(items);
    if (!items.length) {
      window.UI.toast("没读到可用的句子，检查一下格式");
      return;
    }
    showPreview(items, name, lvl);
  }

  function commit() {
    if (!pending) return;
    var lvl = pending.level;
    var tones = ["mint", "blue", "violet", "amber", "pink"];
    var course = {
      title: pending.title,
      subtitle: "自定义导入 · " + pending.items.length + " 句",
      tag: "自定义",
      level: lvl,
      tone: tones[Math.floor(Math.random() * tones.length)],
      cover: "linear-gradient(135deg,#CFE9DE,#4FB894)",
      sentences: pending.items.map(function (it) {
        return {
          en: it.en,
          zh: it.zh,
          level: it.level || guessLevel(it.en),
          chunks: it.chunks
        };
      })
    };
    var c = window.Store.addImportedCourse(course);
    window.UI.toast("已导入「" + c.title + "」，共 " + course.sentences.length + " 句");
    pending = null;
    $("importPreviewPanel").hidden = true;
    $("pasteArea").value = "";
    $("importCourseName").value = "";
    window.UI.refreshHome();
    window.UI.go("home");
  }

  /* ---------- 模板 ---------- */
  function templateCSV() {
    var lines = [
      "en,zh,level",
      '"I would like to be a teacher when I grow up.","我长大后想成为一名老师。",advanced',
      '"My name is Li Ming.","我叫李明。",beginner',
      '"She has lived here since 2010.","她自 2010 年起就住在这里。",intermediate'
    ];
    return "\ufeff" + lines.join("\r\n");
  }

  function downloadTemplate() {
    var blob = new Blob([templateCSV()], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "judu-course-template.csv";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function init() {
    var dz = $("dropZone");
    if (!dz) return;

    ["dragenter", "dragover"].forEach(function (ev) {
      dz.addEventListener(ev, function (e) {
        e.preventDefault();
        dz.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      dz.addEventListener(ev, function (e) {
        e.preventDefault();
        dz.classList.remove("is-over");
      });
    });
    dz.addEventListener("drop", function (e) {
      var f = e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) readFile(f);
    });

    $("fileInput").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (f) readFile(f);
    });

    function readFile(f) {
      if (f.size > 4 * 1024 * 1024) {
        window.UI.toast("文件有点大，建议拆分后再导入");
        return;
      }
      var fr = new FileReader();
      fr.onload = function () { handleText(String(fr.result), f.name); };
      fr.readAsText(f);
    }

    $("btnImportPaste").addEventListener("click", function () {
      var t = $("pasteArea").value.trim();
      if (!t) { window.UI.toast("先粘贴一些内容"); return; }
      handleText(t, "");
    });

    $("btnConfirmImport").addEventListener("click", commit);
    $("btnCancelImport").addEventListener("click", function () {
      pending = null;
      $("importPreviewPanel").hidden = true;
    });
    $("btnDownloadTemplate").addEventListener("click", downloadTemplate);
  }

  window.Importer = { init: init, downloadTemplate: downloadTemplate };
})();
