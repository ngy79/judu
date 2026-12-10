/* ===========================================================
   句读 · phonetics — 音标专题（美式 K.K. / 英式 DJ）
   每个音标：符号 · 中文近似 · 发音要点 · 三个例词（标出是哪些字母发的这个音）
            · 一句「满是这个音」的例句，可直接进听写
   =========================================================== */

(function () {

  var V = "vowel", D = "diph", C = "cons";

  var ITEMS = [

    /* ---------------- 单元音 ---------------- */
    {
      g: V, us: "/i/", uk: "/iː/", zh: "长音「衣」",
      tip: "嘴角向两边拉开像微笑，舌位高而靠前，声音拉长、平稳。别读成短促的「一」。",
      words: ["see", "green", "tea"], hi: ["ee", "ee", "ea"],
      en: "We see three green trees.", zhSent: "我们看见三棵绿树。"
    },
    {
      g: V, us: "/ɪ/", uk: "/ɪ/", zh: "短音「衣」",
      tip: "比长音短一半，嘴角放松，下巴微垂，介于「衣」和「诶」之间。",
      words: ["sit", "big", "fish"], hi: ["i", "i", "i"],
      en: "This is a big fish.", zhSent: "这是一条大鱼。"
    },
    {
      g: V, us: "/ɛ/", uk: "/e/", zh: "「诶」",
      tip: "口型半开，舌尖抵下齿，短促不拖音。美式开口比英式略大。",
      words: ["bed", "red", "ten"], hi: ["e", "e", "e"],
      en: "Ten red pens are on the bed.", zhSent: "床上有十支红笔。"
    },
    {
      g: V, us: "/æ/", uk: "/æ/", zh: "大嘴「阿」",
      tip: "嘴张到能塞进两根手指，舌位低而前，比 /e/ 更扁更开。",
      words: ["cat", "hat", "bad"], hi: ["a", "a", "a"],
      en: "That fat cat has a black hat.", zhSent: "那只胖猫有一顶黑帽子。"
    },
    {
      g: V, us: "/ɑ/", uk: "/ɑː/", zh: "张口「啊」",
      tip: "嘴巴张大，舌头后缩下沉，声音从喉咙深处出来，英式要拉长。",
      words: ["car", "park", "dark"], hi: ["ar", "ar", "ar"],
      en: "My father parks the car in the dark.", zhSent: "我父亲把车停在暗处。"
    },
    {
      g: V, us: "/ɑ/", uk: "/ɒ/", zh: "圆「哦」（短）",
      tip: "英式短促圆唇「哦」；美式同 /ɑ/，口型更开。hot、box、dog 都是这一类。",
      words: ["hot", "box", "dog"], hi: ["o", "o", "o"],
      en: "The dog is hot in the box.", zhSent: "狗在箱子里很热。"
    },
    {
      g: V, us: "/ɔ/", uk: "/ɔː/", zh: "圆唇「哦」（长）",
      tip: "双唇收圆前突，舌后部抬起，声音拉长；美式常带一点 r 化。",
      words: ["door", "four", "floor"], hi: ["oor", "our", "oor"],
      en: "Four doors are on the fourth floor.", zhSent: "四扇门在四楼。"
    },
    {
      g: V, us: "/ʊ/", uk: "/ʊ/", zh: "短「乌」",
      tip: "双唇微圆但不前突，发音短促松弛，别读成长长的「呜」。",
      words: ["book", "good", "look"], hi: ["oo", "oo", "oo"],
      en: "Look at this good book.", zhSent: "看看这本好书。"
    },
    {
      g: V, us: "/u/", uk: "/uː/", zh: "长「乌」",
      tip: "双唇用力收圆前突成小孔，舌后部高抬，声音拉长。",
      words: ["food", "moon", "blue"], hi: ["oo", "oo", "ue"],
      en: "The blue moon is over the cool room.", zhSent: "蓝色的月亮挂在凉爽的房间上方。"
    },
    {
      g: V, us: "/ʌ/", uk: "/ʌ/", zh: "短「啊」",
      tip: "口型半开、双唇放松，短促有力，像被吓一跳时轻轻发出的「啊」。",
      words: ["cup", "bus", "much"], hi: ["u", "u", "u"],
      en: "Hurry up, the bus is coming.", zhSent: "快点，公交车来了。"
    },
    {
      g: V, us: "/ə/", uk: "/ə/", zh: "弱读「呃」",
      tip: "英语里出现最多的音。口腔完全放松、轻轻带过，只出现在非重读音节。",
      words: ["about", "teacher", "sofa"], hi: ["a", "er", "a"],
      en: "My mother and my teacher are over there.", zhSent: "我妈妈和我的老师在那儿。"
    },
    {
      g: V, us: "/ɝ/", uk: "/ɜː/", zh: "卷舌「儿」",
      tip: "英式是长音「呃」，舌位居中；美式要卷舌，舌尖上翘但不碰上颚。",
      words: ["bird", "girl", "work"], hi: ["ir", "ir", "or"],
      en: "The girl in the purple shirt is working.", zhSent: "穿紫衬衫的女孩在工作。"
    },

    /* ---------------- 双元音 ---------------- */
    {
      g: D, us: "/e/", uk: "/eɪ/", zh: "「诶」滑向「衣」",
      tip: "从 /e/ 平滑滑向 /ɪ/，前重后轻，像一个音而不是两个音。",
      words: ["name", "day", "late"], hi: ["a", "ay", "a"],
      en: "They came late on the same day.", zhSent: "他们同一天来晚了。"
    },
    {
      g: D, us: "/aɪ/", uk: "/aɪ/", zh: "「阿」滑向「衣」",
      tip: "先张大嘴发 /ɑ/，再迅速收向 /ɪ/，口型由大到小。",
      words: ["time", "five", "night"], hi: ["i", "i", "igh"],
      en: "I like to ride my bike at night.", zhSent: "我喜欢夜里骑自行车。"
    },
    {
      g: D, us: "/ɔɪ/", uk: "/ɔɪ/", zh: "「哦」滑向「衣」",
      tip: "圆唇起音，滑向扁唇，中间不断开。boy、toy、enjoy 都是它。",
      words: ["boy", "toy", "join"], hi: ["oy", "oy", "oi"],
      en: "The boy enjoys his new toy.", zhSent: "男孩很喜欢他的新玩具。"
    },
    {
      g: D, us: "/o/", uk: "/əʊ/", zh: "「欧」",
      tip: "英式从 /ə/ 滑向 /ʊ/，口型由扁到圆；美式更接近单元音 /o/。",
      words: ["go", "home", "road"], hi: ["o", "o", "oa"],
      en: "I know the road that leads to my home.", zhSent: "我认得那条通向我家的路。"
    },
    {
      g: D, us: "/aʊ/", uk: "/aʊ/", zh: "「阿」滑向「乌」",
      tip: "大嘴起音，收圆双唇，像被掐了一下发出的「嗷」。",
      words: ["now", "house", "out"], hi: ["ow", "ou", "ou"],
      en: "Get out of the house right now.", zhSent: "马上从房子里出去。"
    },
    {
      g: D, us: "/ɪr/", uk: "/ɪə/", zh: "「衣」滑向「呃」",
      tip: "英式不卷舌，是 /ɪ/ 滑向 /ə/；美式直接卷舌成 /ɪr/。",
      words: ["here", "near", "year"], hi: ["ere", "ear", "ear"],
      en: "We are here near the clear water.", zhSent: "我们就在清澈的水边。"
    },
    {
      g: D, us: "/ɛr/", uk: "/eə/", zh: "「诶」滑向「呃」",
      tip: "英式 /e/ 滑向 /ə/，嘴由半开到放松；美式卷舌。",
      words: ["hair", "chair", "where"], hi: ["air", "air", "ere"],
      en: "Where is the pair of chairs?", zhSent: "那对椅子在哪儿？"
    },
    {
      g: D, us: "/ʊr/", uk: "/ʊə/", zh: "「乌」滑向「呃」",
      tip: "英式 /ʊ/ 滑向 /ə/，现代英音里常简化为 /ɔː/；美式卷舌。",
      words: ["tour", "sure", "poor"], hi: ["our", "ure", "oor"],
      en: "Are you sure about the tour?", zhSent: "你确定这个行程吗？"
    },

    /* ---------------- 辅音 ---------------- */
    {
      g: C, us: "/p/", uk: "/p/", zh: "清「泼」",
      tip: "双唇紧闭再突然放开，送气要强；声带不振动，手放喉部不麻。",
      words: ["pen", "happy", "stop"], hi: ["p", "pp", "p"],
      en: "Please stop and pick up the pen.", zhSent: "请停下来把笔捡起来。"
    },
    {
      g: C, us: "/b/", uk: "/b/", zh: "浊「波」",
      tip: "口型同 /p/，但声带振动、送气弱。手放喉部能感到麻。",
      words: ["book", "big", "job"], hi: ["b", "b", "b"],
      en: "Bob has a big blue book.", zhSent: "鲍勃有一本大蓝书。"
    },
    {
      g: C, us: "/t/", uk: "/t/", zh: "清「特」",
      tip: "舌尖抵上齿龈后弹开，送气明显；美式在两个元音之间常浊化成 d。",
      words: ["tea", "sit", "water"], hi: ["t", "t", "t"],
      en: "Take a seat and drink some tea.", zhSent: "找个座位坐下喝点茶。"
    },
    {
      g: C, us: "/d/", uk: "/d/", zh: "浊「得」",
      tip: "口型同 /t/，声带振动、送气弱，舌尖弹开要轻。",
      words: ["day", "read", "dad"], hi: ["d", "d", "d"],
      en: "Dad read a good book today.", zhSent: "爸爸今天读了一本好书。"
    },
    {
      g: C, us: "/k/", uk: "/k/", zh: "清「克」",
      tip: "舌后部抵软颚再放开，送气强；c、k、ck 都可能发这个音。",
      words: ["cat", "back", "school"], hi: ["c", "ck", "ch"],
      en: "Kate came back from school.", zhSent: "凯特从学校回来了。"
    },
    {
      g: C, us: "/g/", uk: "/g/", zh: "浊「格」",
      tip: "口型同 /k/，声带振动，送气弱。",
      words: ["go", "big", "bag"], hi: ["g", "g", "g"],
      en: "Go and get the big green bag.", zhSent: "去把那个绿色大包拿来。"
    },
    {
      g: C, us: "/f/", uk: "/f/", zh: "清「夫」",
      tip: "上齿轻触下唇吹气，声带不振动；ph、gh 也可能发这个音。",
      words: ["five", "life", "coffee"], hi: ["f", "f", "ff"],
      en: "Five friends left for the coffee shop.", zhSent: "五个朋友出发去了咖啡店。"
    },
    {
      g: C, us: "/v/", uk: "/v/", zh: "浊「夫」",
      tip: "口型同 /f/，但声带振动。别读成 /w/，上齿一定要碰下唇。",
      words: ["very", "love", "seven"], hi: ["v", "v", "v"],
      en: "I love this very vivid video.", zhSent: "我很喜欢这段生动的视频。"
    },
    {
      g: C, us: "/θ/", uk: "/θ/", zh: "咬舌清音",
      tip: "舌尖轻放在上下齿之间吹气，不振动。中文没有，必须咬舌。",
      words: ["think", "three", "month"], hi: ["th", "th", "th"],
      en: "I think three months is enough.", zhSent: "我觉得三个月就够了。"
    },
    {
      g: C, us: "/ð/", uk: "/ð/", zh: "咬舌浊音",
      tip: "口型同 /θ/，加声带振动。this、that、the 开头都是它。",
      words: ["this", "that", "brother"], hi: ["th", "th", "th"],
      en: "This and that are for my brother.", zhSent: "这个和那个都是给我弟弟的。"
    },
    {
      g: C, us: "/s/", uk: "/s/", zh: "清「丝」",
      tip: "舌尖靠近齿龈留细缝，气流摩擦而出；c 在 i、e 前也读 /s/。",
      words: ["see", "city", "class"], hi: ["s", "c", "ss"],
      en: "See you after the science class.", zhSent: "科学课下课后见。"
    },
    {
      g: C, us: "/z/", uk: "/z/", zh: "浊「丝」",
      tip: "口型同 /s/，声带振动。复数 -s 在浊音后读 /z/。",
      words: ["zoo", "easy", "is"], hi: ["z", "s", "s"],
      en: "It is easy to visit the zoo.", zhSent: "去动物园很方便。"
    },
    {
      g: C, us: "/ʃ/", uk: "/ʃ/", zh: "「嘘」",
      tip: "双唇稍前突，舌面抬向硬颚，气流摩擦；sh、ti、ci 都可能发它。",
      words: ["she", "fish", "station"], hi: ["sh", "sh", "ti"],
      en: "She sells fresh fish at the station.", zhSent: "她在车站卖新鲜的鱼。"
    },
    {
      g: C, us: "/ʒ/", uk: "/ʒ/", zh: "浊「嘘」",
      tip: "口型同 /ʃ/，声带振动。多出现在外来词和 -sion、-sure 里。",
      words: ["usually", "vision", "measure"], hi: ["s", "si", "s"],
      en: "Usually, television gives us pleasure.", zhSent: "通常，电视给我们带来乐趣。"
    },
    {
      g: C, us: "/tʃ/", uk: "/tʃ/", zh: "「吃」",
      tip: "先像 /t/ 一样抵住，再放开摩擦成 /ʃ/，是一个音不是两个。",
      words: ["chair", "watch", "teacher"], hi: ["ch", "tch", "ch"],
      en: "The teacher chose a cheap chair.", zhSent: "老师挑了一把便宜的椅子。"
    },
    {
      g: C, us: "/dʒ/", uk: "/dʒ/", zh: "浊「吃」",
      tip: "口型同 /tʃ/，声带振动；j、g 在 e/i 前都发这个音。",
      words: ["job", "age", "bridge"], hi: ["j", "g", "dg"],
      en: "Jack jumped over the old bridge.", zhSent: "杰克跳过了那座旧桥。"
    },
    {
      g: C, us: "/m/", uk: "/m/", zh: "「姆」",
      tip: "双唇闭合，气流从鼻腔出，声带振动。词尾要闭上嘴，不能张开。",
      words: ["me", "come", "time"], hi: ["m", "m", "m"],
      en: "Come and meet me at the same time.", zhSent: "同一时间过来见我。"
    },
    {
      g: C, us: "/n/", uk: "/n/", zh: "「嗯」",
      tip: "舌尖抵上齿龈，气流从鼻腔出。别和 /ŋ/ 混，后者舌根抬起。",
      words: ["no", "name", "nine"], hi: ["n", "n", "n"],
      en: "Nine new names are on the note.", zhSent: "便条上有九个新名字。"
    },
    {
      g: C, us: "/ŋ/", uk: "/ŋ/", zh: "后鼻音「嗯」",
      tip: "舌根抵住软颚，气流从鼻腔出。sing、long、-ing 结尾都是它。",
      words: ["sing", "long", "morning"], hi: ["ng", "ng", "ng"],
      en: "We sing a long song in the morning.", zhSent: "我们早上唱一首长歌。"
    },
    {
      g: C, us: "/l/", uk: "/l/", zh: "「勒」",
      tip: "舌尖抵上齿龈。词尾的 l 要舌后部抬起，听起来像「欧」。",
      words: ["look", "little", "girl"], hi: ["l", "l", "l"],
      en: "The little girl looks lovely.", zhSent: "这个小女孩看起来很可爱。"
    },
    {
      g: C, us: "/r/", uk: "/r/", zh: "「若」",
      tip: "舌尖上翘但不碰上颚，双唇略圆。英式词尾 r 不发音，美式要卷。",
      words: ["red", "very", "carry"], hi: ["r", "r", "rr"],
      en: "Robert really likes red roses.", zhSent: "罗伯特真的很喜欢红玫瑰。"
    },
    {
      g: C, us: "/j/", uk: "/j/", zh: "「耶」",
      tip: "舌面抬向硬颚，快速滑向后面的元音，像「一」但更短。",
      words: ["yes", "you", "year"], hi: ["y", "y", "y"],
      en: "Yes, you can use it this year.", zhSent: "可以，你今年就能用。"
    },
    {
      g: C, us: "/w/", uk: "/w/", zh: "「喔」",
      tip: "双唇收圆前突再放开。别读成 /v/，牙齿不碰嘴唇。",
      words: ["we", "water", "one"], hi: ["w", "w", "o"],
      en: "We will wait for the warm water.", zhSent: "我们会等热水。"
    },
    {
      g: C, us: "/h/", uk: "/h/", zh: "「喝」",
      tip: "口型随后面的元音变化，气流轻擦声门而出，声带不振动。",
      words: ["he", "home", "happy"], hi: ["h", "h", "h"],
      en: "He is happy to be home.", zhSent: "他很高兴回到家。"
    }
  ];

  var GROUPS = [
    { id: V, name: "单元音", desc: "口型不变，一个音到底" },
    { id: D, name: "双元音", desc: "从一个音滑向另一个音" },
    { id: C, name: "辅音", desc: "气流受阻而成，分清浊" }
  ];

  /* 每个音标在例句里的序号，用于「练这一组」定位 */
  function indexOfItem(item) { return ITEMS.indexOf(item); }

  /* ---------------- 生成两门音标课程 ---------------- */
  function buildCourse(accent) {
    var us = accent === "uk" ? false : true;
    var sentences = ITEMS.map(function (it) {
      var chunks = null;
      try { chunks = window.Grammar ? window.Grammar.inferChunks(it.en) : null; } catch (e) { chunks = null; }
      return {
        en: it.en,
        zh: it.zhSent,
        ipa: us ? it.us : it.uk,
        ph: us ? it.us : it.uk,
        chunks: chunks || undefined
      };
    });

    var outline = GROUPS.map(function (g) {
      var from = -1, to = -1;
      ITEMS.forEach(function (it, i) {
        if (it.g !== g.id) return;
        if (from < 0) from = i;
        to = i + 1;
      });
      return { title: g.name, desc: g.desc + " · " + (to - from) + " 个音标", from: from, to: to };
    }).filter(function (o) { return o.from >= 0; });

    return {
      id: accent === "uk" ? "ph-uk" : "ph-us",
      title: accent === "uk" ? "英式音标 · 44 音精讲" : "美式音标 · 44 音精讲",
      subtitle: accent === "uk" ? "DJ 音标 · 每个音配三个例词一句例句" : "K.K. 音标 · 每个音配三个例词一句例句",
      tag: "音标",
      level: "beginner",
      tone: "mint",
      scene: "wave",
      palette: accent === "uk" ? "sand" : "teal",
      category: "phonetics",
      intro: (accent === "uk"
        ? "英式音标（DJ）共 44 个：20 个元音 + 24 个辅音。这一课把每个音拆开讲：口型怎么摆、例词里是哪些字母发的这个音、再用一句满是这个音的短句听写一遍。"
        : "美式音标（K.K.）共 44 个：20 个元音 + 24 个辅音。这一课把每个音拆开讲：口型怎么摆、例词里是哪些字母发的这个音、再用一句满是这个音的短句听写一遍。")
        + " 练完这一轮，看到音标就能读，听到音就能拼。",
      outline: outline,
      sentences: sentences,
      phonetics: true
    };
  }

  function installCourses() {
    if (!window.SEED || !window.SEED.courses) return;
    ["us", "uk"].forEach(function (a) {
      var c = buildCourse(a);
      var exists = window.SEED.courses.some(function (x) { return x.id === c.id; });
      if (!exists) window.SEED.courses.push(c);
    });
  }

  var Phonetics = {
    items: ITEMS,
    groups: GROUPS,
    courseId: function (accent) { return accent === "uk" ? "ph-uk" : "ph-us"; },
    indexOf: indexOfItem,
    install: installCourses,
    /* 把例词按高亮字母切开，供 UI 渲染「是哪些字母发的这个音」 */
    split: function (word, hi) {
      var w = String(word);
      var h = String(hi || "");
      if (!h) return [{ t: w, on: false }];
      var i = w.toLowerCase().indexOf(h.toLowerCase());
      if (i < 0) return [{ t: w, on: false }];
      var out = [];
      if (i > 0) out.push({ t: w.slice(0, i), on: false });
      out.push({ t: w.slice(i, i + h.length), on: true });
      if (i + h.length < w.length) out.push({ t: w.slice(i + h.length), on: false });
      return out;
    }
  };

  window.Phonetics = Phonetics;
})();
