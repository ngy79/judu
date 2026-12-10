/* ===========================================================
   句读 · grammar — 语法词块渲染 + 本地语法助教
   =========================================================== */

(function () {

  var TONES = ["mint", "pink", "blue", "violet", "amber"];

  function chunkText(c) {
    if (c.text) return c.text;
    return (c.parts || []).map(function (p) { return p.t; }).join(" ");
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------------- 语法条 ---------------- */
  function renderStrip(chunks, host) {
    host.innerHTML = "";
    (chunks || []).forEach(function (c, i) {
      var tone = c.tone || TONES[i % TONES.length];
      var g = el("div", "gchunk t-" + tone);
      g.title = "点击朗读这个语块";

      var role = el("div", "gchunk-role", c.role || "语块");
      g.appendChild(role);

      var parts = el("div", "gchunk-parts");
      var partsArr = c.parts || [{ t: chunkText(c), role: c.role, ipa: "", zh: "" }];
      var single = partsArr.length === 1;
      partsArr.forEach(function (p) {
        var w = el("div", "gpart");
        if (p.role && !single) w.appendChild(el("div", "gpart-role", p.role));
        w.appendChild(el("div", "gpart-t", p.t));
        if (p.ipa && window.Store.state.settings.showIpa) w.appendChild(el("div", "gpart-ipa", p.ipa));
        if (p.zh) w.appendChild(el("div", "gpart-zh", p.zh));
        parts.appendChild(w);
      });
      g.appendChild(parts);

      g.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (window.Sfx) window.Sfx.play(window.Store.state.settings.sfxPreset, { soft: true });
        window.Speech.speak(chunkText(c), { rate: 0.95 });
      });

      host.appendChild(g);
    });
  }

  /* ---------------- 句子骨架 ---------------- */
  function skeleton(sentence) {
    var cs = sentence.chunks || [];
    return cs.map(function (c) { return c.role || "?"; }).join(" + ");
  }

  function chunkLine(c) {
    var parts = (c.parts || []).map(function (p) { return p.t; }).join(" ");
    var ipa = (c.parts || []).filter(function (p) { return p.ipa; }).map(function (p) { return p.ipa; }).join(" ");
    return { text: parts || chunkText(c), ipa: ipa, zh: (c.parts || []).map(function (p) { return p.zh; }).filter(Boolean).join("，") };
  }

  /* ---------------- 助教：讲解当前句 ---------------- */
  function explain(sentence) {
    var out = [];
    var cs = sentence.chunks || [];

    out.push({
      who: "ai",
      html: "这句的骨架是：<b>" + skeleton(sentence) + "</b>。先抓住主干，再看修饰成分，句子就不会散了。"
    });

    cs.forEach(function (c, i) {
      var line = chunkLine(c);
      var tone = c.tone || TONES[i % TONES.length];
      var head = '<span class="mt-chunk t-' + tone + '">' + line.text + "</span>";
      var body = "";
      if (line.ipa) body += '<code>' + line.ipa + "</code> ";
      if (line.zh) body += "→ " + line.zh + "。";
      out.push({
        who: "ai",
        html: "第 " + (i + 1) + " 块 · <b>" + (c.role || "语块") + "</b>：" + head + " " + body
      });
    });

    var tips = tipsFor(sentence);
    if (tips.length) {
      out.push({ who: "ai", html: "<b>值得注意</b><br>" + tips.map(function (t) { return "· " + t; }).join("<br>") });
    }

    return out;
  }

  function tipsFor(s) {
    var t = [];
    var en = s.en.toLowerCase();

    if (/would like/.test(en)) t.push("<code>would like</code> 比 <code>want</code> 更客气，等于 <code>want</code> 的委婉版；后面接 <code>to do</code>。");
    if (/when i grow up/.test(en)) t.push("时间状语从句用<b>一般现在时</b>表将来：<code>when I grow up</code>，不能写成 <code>when I will grow up</code>。");
    if (/there (is|are)/.test(en)) t.push("<code>There be</code> 句型的主语在 be 动词<b>后面</b>，be 的单复数跟着后面的名词走。");
    if (/who |which |that /.test(en) && /sister|friend|man|woman|book/.test(en)) t.push("定语从句紧跟在被修饰的名词后面，中文习惯把它放在名词前面，这是最容易写反的地方。");
    if (/has (lived|been|worked)/.test(en)) t.push("<code>have/has + 过去分词</code> 是现在完成时；<code>since + 时间点</code> 表示从那时一直延续到现在。");
    if (/if /.test(en) && /will/.test(en)) t.push("条件句遵循<b>主将从现</b>：if 从句用一般现在时，主句才用 will。");
    if (/the more/.test(en)) t.push("<code>the + 比较级, the + 比较级</code> 表示「越…就越…」，两个 the 都不能省。");
    if (/makes? me /.test(en)) t.push("<code>make + 宾语 + 动词原形/形容词</code> 是「使某人怎么样」，feel 前不加 to。");
    if (/even if/.test(en)) t.push("<code>even if</code> 引导让步状语从句，意思是「即使」，语气比 <code>although</code> 更强。");
    if (/\bto (be|travel|improve|speak)\b/.test(en)) t.push("不定式 <code>to + 动词原形</code> 可以作宾语、表语或目的状语，这里不是介词 to。");

    if (!t.length) {
      t.push("注意意群之间的停顿：按上面的语块读，比逐词念更容易被听懂。");
      t.push("听写时先写主干（谁 + 做什么），再补时间、地点这些修饰成分。");
    }
    return t;
  }

  /* ---------------- 助教：问答 ---------------- */
  function answer(q, sentence) {
    var s = (q || "").toLowerCase();
    var en = (sentence && sentence.en || "").toLowerCase();

    if (!q || !q.trim()) {
      return "你可以问我：这句话为什么这么排序、某个词为什么用这个形式、或者让我逐块带你读一遍。";
    }

    if (/读|发音|怎么念|音标|pronounce/.test(q)) {
      var ipa = (sentence.chunks || []).map(function (c) {
        return (c.parts || []).map(function (p) { return p.ipa; }).filter(Boolean).join(" ");
      }).filter(Boolean).join(" | ");
      return "整句音标：<br><code>" + (ipa || "（这句暂无音标标注）") + "</code><br>建议按语块分组跟读，每块读顺了再连起来。";
    }

    if (/成分|结构|语法|骨架|analysis|分析/.test(q)) {
      var rows = (sentence.chunks || []).map(function (c, i) {
        var l = chunkLine(c);
        return "· <b>" + (c.role || "语块") + "</b>：" + l.text + (l.zh ? "（" + l.zh + "）" : "");
      }).join("<br>");
      return "这句话的成分拆解：<br>" + rows + "<br><br>骨架是 <b>" + skeleton(sentence) + "</b>。";
    }

    if (/would like|want/.test(s)) {
      return "<code>would like</code> 是 <code>want</code> 的委婉说法，语气更客气，常用于提出想法或请求。<br>结构：<code>would like to + 动词原形</code>。<br>例：I would like to <b>ask</b> a question.（我想问个问题）";
    }

    if (/时态|tense|过去|完成|将来/.test(s)) {
      if (/has |have /.test(en)) return "这句用的是<b>现在完成时</b>（have/has + 过去分词），强调动作从过去持续到现在，常与 <code>since</code> / <code>for</code> 连用。";
      if (/will /.test(en)) return "这句含 <b>will + 动词原形</b>，表示将来。若前面有条件从句（if…），从句要用一般现在时。";
      return "判断时态先看谓语动词的形式：<code>-ed</code> 多为过去，<code>have/has + 过去分词</code> 为完成，<code>will + 原形</code> 为将来，<code>be + -ing</code> 为进行。";
    }

    if (/为什么|why/.test(s)) {
      return "英语靠<b>语序</b>和<b>形态</b>表达关系，不像中文靠语序加虚词。所以先定主语和谓语，再把时间、地点、条件这些成分往后放；从句则用连词（when / if / that / who）带出来。<br>这句话的骨架是 <b>" + skeleton(sentence) + "</b>。";
    }

    if (/中文|翻译|意思|translate/.test(s)) {
      return "意思是：<b>" + (sentence.zh || "（暂无译文）") + "</b>";
    }

    return "这句话的骨架是 <b>" + skeleton(sentence) + "</b>，共 " + (sentence.chunks || []).length + " 个语块。<br>你可以再具体问某个词，比如「为什么这里用 to 不用 for」，或者点「逐块带读」听一遍节奏。";
  }

  /* ---------------- 导入时自动推断语块 ---------------- */
  var AUX = ["am", "is", "are", "was", "were", "be", "been", "will", "would", "can", "could", "should", "must", "may", "might", "has", "have", "had", "do", "does", "did"];
  var PREP = ["in", "on", "at", "to", "for", "with", "from", "of", "by", "about", "after", "before", "under", "over", "into", "during", "since", "around"];
  var CONJ = ["and", "but", "or", "so", "because", "if", "when", "while", "although", "though", "that", "who", "which", "unless", "even"];

  function inferChunks(en) {
    var words = String(en).replace(/[.,!?;:"“”]/g, "").split(/\s+/).filter(Boolean);
    if (!words.length) return [];

    var groups = [];
    var cur = [];
    var seenVerb = false;

    words.forEach(function (w, i) {
      var lw = w.toLowerCase();

      if (CONJ.indexOf(lw) > -1 && cur.length) {
        groups.push({ role: "连接／从句", words: cur, kind: "conj" });
        cur = [w];
        seenVerb = false;
        return;
      }

      if (PREP.indexOf(lw) > -1 && cur.length >= 2) {
        groups.push({ role: seenVerb ? "状语" : "介词短语", words: cur, kind: "prep" });
        cur = [w];
        return;
      }

      cur.push(w);

      if (AUX.indexOf(lw) > -1 || (i > 0 && /(ed|ing|s)$/.test(lw) && lw.length > 3)) seenVerb = true;

      if (cur.length >= 4) {
        groups.push({ role: seenVerb ? "谓语部分" : "主语部分", words: cur, kind: "auto" });
        cur = [];
      }
    });
    if (cur.length) groups.push({ role: seenVerb ? "补充成分" : "主语部分", words: cur, kind: "auto" });

    return groups.map(function (g, i) {
      return {
        role: g.role,
        tone: TONES[i % TONES.length],
        parts: g.words.map(function (w) {
          var d = window.Dict.lookup(w);
          return { t: w, role: "", ipa: d ? d.ipa : "", zh: d ? d.zh : "" };
        })
      };
    });
  }

  window.Grammar = {
    renderStrip: renderStrip,
    explain: explain,
    answer: answer,
    inferChunks: inferChunks,
    skeleton: skeleton,
    chunkText: chunkText,
    TONES: TONES
  };
})();
