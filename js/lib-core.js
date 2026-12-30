/* ===========================================================
   句读 · lib-core — 课程库基础设施
   1) 重写课程分类：小学 / 初中 / 高中 / 名著 / 童谣 / 口语 / 应试 / 语法 / 音标 / 故事
   2) registerBooks：把「课本」结构（units + lines）展开成课程（outline + sentences）
   3) 隐藏旧的零散小课本，数据与练习记录仍保留
   =========================================================== */
(function () {
  var S = window.SEED;
  if (!S) return;

  S.categories = [
    { id: "nce", name: "新概念英语", icon: "book", desc: "全四册逐课导入，听原声、写整句，经典教材一次练透" },
    { id: "primary", name: "小学课本", icon: "book", desc: "三到六年级，每册四个单元，从打招呼一路读到小短文" },
    { id: "junior", name: "初中课本", icon: "cards", desc: "七上到九年级，单元同步，中考考点都藏在句子里" },
    { id: "senior", name: "高中课本", icon: "article", desc: "必修一到必修三，长难句与高考句型逐句吃透" },
    { id: "classic", name: "名著经典", icon: "bookmark", desc: "小王子、伊索寓言、爱丽丝……公版名著精简读本" },
    { id: "rhyme", name: "童谣诗歌", icon: "volume", desc: "经典英文童谣与短诗，押韵好记，跟读最舒服" },
    { id: "daily", name: "日常口语", icon: "user", desc: "自我介绍、点餐、问路、购物、旅行，把生活说清楚" },
    { id: "exam", name: "应试高频", icon: "chart", desc: "中考、高考高频句型，听写一遍等于复习一遍" },
    { id: "grammar", name: "语法专项", icon: "tools", desc: "时态、从句、被动、非谓语，一门课吃透一个语法点" },
    { id: "phonetics", name: "音标专题", icon: "ipa", desc: "美式 K.K. / 英式 DJ 逐音精讲，配例词与例句" },
    { id: "story", name: "故事阅读", icon: "article", desc: "分级短篇故事，先预习生词和语法，再读整篇" }
  ];

  /* 旧版零散小课本：每课只有几句、大纲不成体系，不再出现在课程列表；
     历史练习记录与收藏仍能通过 Store.course 正常打开 */
  var LEGACY = ["c4", "c5", "c6", "c8", "c9", "c10", "c11", "c27", "c28"];
  S.courses.forEach(function (c) {
    if (LEGACY.indexOf(c.id) > -1) c.hidden = true;
  });

  /* 把课本数据展开成标准课程：
     book = { id, title, subtitle, tag, level, tone, scene, palette, category, intro,
              units: [ { title, desc, lines: [[en, zh], ...] } ] }
     大纲（outline）自动按单元累计句子区间，课程详情页可直接点单元开练 */
  S.registerBooks = function (books) {
    (books || []).forEach(function (b) {
      var sentences = [];
      var outline = [];
      var from = 0;
      (b.units || []).forEach(function (u) {
        var lines = u.lines || [];
        if (!lines.length) return;
        lines.forEach(function (ln) {
          if (typeof ln === "string") { sentences.push({ en: ln, zh: "" }); return; }
          var s = { en: ln[0], zh: ln[1] || "" };
          if (ln[2]) s.audio = ln[2];   /* 原声音频片段 {u: mp3 地址, s: 开始秒, e: 结束秒} */
          sentences.push(s);
        });
        outline.push({ title: u.title, desc: u.desc || "", from: from, to: from + lines.length });
        from += lines.length;
      });
      if (!sentences.length) return;
      S.courses.push({
        id: b.id,
        title: b.title,
        subtitle: b.subtitle || "",
        tag: b.tag || "课本",
        level: b.level || "beginner",
        tone: b.tone || "mint",
        cover: b.cover || "",
        scene: b.scene || "classroom",
        palette: b.palette || "mint",
        category: b.category || "primary",
        intro: b.intro || "",
        outline: outline,
        sentences: sentences,
        units: (b.units || []).length
      });
    });
  };
})();
