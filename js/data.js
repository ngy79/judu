/* ===========================================================
   句读 · data — 内置课程语料
   每句都带语法词块标注：role（成分）+ parts（词 + 音标 + 中文）
   =========================================================== */

window.SEED = {
  version: 1,

  courses: [

    /* ---------------- 1. 个人情况 ---------------- */
    {
      id: "c1",
      title: "个人情况 · 自我介绍",
      subtitle: "初次见面，把自己说清楚",
      tag: "日常口语",
      level: "advanced",
      tone: "mint",
      cover: "linear-gradient(135deg,#8FE0C4,#2FAE86)",
      scene: "mountains",
      palette: "mint",
      category: "daily",
      intro: "从一句自我介绍开始。这 10 句覆盖姓名、年龄、家庭、兴趣和梦想——把一个人完整地讲清楚，是最实用的口语基本功。",
      outline: [
        { title: "我是谁", desc: "姓名、年龄、来自哪里，三句话立住人设", from: 0, to: 3 },
        { title: "我的家人", desc: "用 there be 和定语从句介绍家庭结构", from: 3, to: 6 },
        { title: "兴趣与梦想", desc: "爱好、愿望，以及一句能当座右铭的话", from: 6, to: 10 }
      ],
      sentences: [
        {
          en: "I would like to be a teacher when I grow up.",
          zh: "我长大后想成为一名老师。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "would like", role: "谓语", ipa: "/wʊd laɪk/", zh: "想要" }] },
            { role: "不定式短语", tone: "blue", parts: [
              { t: "to", role: "不定式标记", ipa: "/tə/", zh: "—" },
              { t: "be", role: "谓语", ipa: "/bi/", zh: "是" },
              { t: "a teacher", role: "宾语", ipa: "/ə ˈtiːtʃər/", zh: "老师" }
            ] },
            { role: "时间状语从句", tone: "violet", parts: [
              { t: "when", role: "从属连词", ipa: "/wen/", zh: "当…时候" },
              { t: "I", role: "主语", ipa: "/aɪ/", zh: "我" },
              { t: "grow up", role: "谓语", ipa: "/ɡroʊ ʌp/", zh: "长大" }
            ] }
          ]
        },
        {
          en: "My name is Li Ming, and I come from a small town.",
          zh: "我叫李明，来自一个小镇。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "My name", role: "主语", ipa: "/maɪ neɪm/", zh: "我的名字" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "Li Ming", role: "表语", ipa: "/ˌliː ˈmɪŋ/", zh: "李明" }] },
            { role: "并列连词", tone: "amber", parts: [{ t: "and", role: "连词", ipa: "/ænd/", zh: "并且" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "come from", role: "谓语", ipa: "/kʌm frəm/", zh: "来自" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "a small town", role: "宾语", ipa: "/ə smɔːl taʊn/", zh: "一个小镇" }] }
          ]
        },
        {
          en: "I am eighteen years old and I study at a high school.",
          zh: "我十八岁，在一所高中读书。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "am", role: "谓语", ipa: "/æm/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "eighteen years old", role: "表语", ipa: "/ˌeɪˈtiːn jɪrz oʊld/", zh: "十八岁" }] },
            { role: "并列连词", tone: "amber", parts: [{ t: "and", role: "连词", ipa: "/ænd/", zh: "并且" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "study", role: "谓语", ipa: "/ˈstʌdi/", zh: "学习" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "at a high school", role: "地点状语", ipa: "/ət ə haɪ skuːl/", zh: "在一所高中" }] }
          ]
        },
        {
          en: "There are four people in my family.",
          zh: "我家有四口人。",
          chunks: [
            { role: "引导词", tone: "amber", parts: [{ t: "There", role: "引导词", ipa: "/ðer/", zh: "引导存在句" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "are", role: "谓语", ipa: "/ɑːr/", zh: "有" }] },
            { role: "主语", tone: "mint", parts: [{ t: "four people", role: "主语", ipa: "/fɔːr ˈpiːpl/", zh: "四口人" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "in my family", role: "地点状语", ipa: "/ɪn maɪ ˈfæməli/", zh: "在我家" }] }
          ]
        },
        {
          en: "My father works in a hospital and my mother teaches English.",
          zh: "我爸爸在医院工作，我妈妈教英语。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "My father", role: "主语", ipa: "/maɪ ˈfɑːðər/", zh: "我父亲" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "works", role: "谓语", ipa: "/wɜːrks/", zh: "工作" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "in a hospital", role: "地点状语", ipa: "/ɪn ə ˈhɑːspɪtl/", zh: "在医院" }] },
            { role: "并列连词", tone: "amber", parts: [{ t: "and", role: "连词", ipa: "/ænd/", zh: "而" }] },
            { role: "主语", tone: "mint", parts: [{ t: "my mother", role: "主语", ipa: "/maɪ ˈmʌðər/", zh: "我母亲" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "teaches", role: "谓语", ipa: "/ˈtiːtʃɪz/", zh: "教" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "English", role: "宾语", ipa: "/ˈɪŋɡlɪʃ/", zh: "英语" }] }
          ]
        },
        {
          en: "I have a younger sister who is still in primary school.",
          zh: "我有一个还在上小学的妹妹。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "have", role: "谓语", ipa: "/hæv/", zh: "有" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "a younger sister", role: "宾语", ipa: "/ə ˈjʌŋɡər ˈsɪstər/", zh: "一个妹妹" }] },
            { role: "定语从句", tone: "violet", parts: [
              { t: "who", role: "关系代词", ipa: "/huː/", zh: "她" },
              { t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" },
              { t: "still", role: "状语", ipa: "/stɪl/", zh: "仍然" },
              { t: "in primary school", role: "表语", ipa: "/ɪn ˈpraɪmeri skuːl/", zh: "在小学" }
            ] }
          ]
        },
        {
          en: "In my free time, I like reading novels and playing basketball.",
          zh: "空闲时我喜欢读小说和打篮球。",
          chunks: [
            { role: "时间状语", tone: "violet", parts: [{ t: "In my free time", role: "时间状语", ipa: "/ɪn maɪ friː taɪm/", zh: "在我的空闲时间" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "like", role: "谓语", ipa: "/laɪk/", zh: "喜欢" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "reading novels", role: "动名词宾语", ipa: "/ˈriːdɪŋ ˈnɑːvlz/", zh: "读小说" }] },
            { role: "并列连词", tone: "amber", parts: [{ t: "and", role: "连词", ipa: "/ænd/", zh: "和" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "playing basketball", role: "动名词宾语", ipa: "/ˈpleɪɪŋ ˈbæskɪtbɔːl/", zh: "打篮球" }] }
          ]
        },
        {
          en: "I want to improve my spoken English this year.",
          zh: "今年我想提高我的英语口语。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "want", role: "谓语", ipa: "/wɑːnt/", zh: "想要" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "to improve my spoken English", role: "不定式宾语", ipa: "/tə ɪmˈpruːv maɪ ˈspoʊkən ˈɪŋɡlɪʃ/", zh: "提高我的英语口语" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "this year", role: "时间状语", ipa: "/ðɪs jɪr/", zh: "今年" }] }
          ]
        },
        {
          en: "My dream is to travel around the world one day.",
          zh: "我的梦想是有一天环游世界。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "My dream", role: "主语", ipa: "/maɪ driːm/", zh: "我的梦想" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "to travel around the world", role: "不定式表语", ipa: "/tə ˈtrævl əˈraʊnd ðə wɜːrld/", zh: "环游世界" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "one day", role: "时间状语", ipa: "/wʌn deɪ/", zh: "有一天" }] }
          ]
        },
        {
          en: "I believe that practice makes perfect.",
          zh: "我相信熟能生巧。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "believe", role: "谓语", ipa: "/bɪˈliːv/", zh: "相信" }] },
            { role: "宾语从句", tone: "violet", parts: [
              { t: "that", role: "连词", ipa: "/ðæt/", zh: "—" },
              { t: "practice", role: "主语", ipa: "/ˈpræktɪs/", zh: "练习" },
              { t: "makes", role: "谓语", ipa: "/meɪks/", zh: "使…成为" },
              { t: "perfect", role: "宾语补足语", ipa: "/ˈpɜːrfɪkt/", zh: "完美" }
            ] }
          ]
        }
      ]
    },

    /* ---------------- 2. 日常生活 ---------------- */
    {
      id: "c2",
      title: "日常生活 · 我的一天",
      subtitle: "从起床到睡前，把一天讲成英文",
      tag: "生活场景",
      level: "intermediate",
      tone: "blue",
      cover: "linear-gradient(135deg,#A8C8F5,#3E7BD6)",
      scene: "sunrise",
      palette: "dawn",
      category: "daily",
      intro: "把一天拆成时间轴：起床、上学、上课、午饭、周末、睡觉。学完这一课，你能用英语把自己的作息完整说一遍。",
      outline: [
        { title: "一天的开始", desc: "起床、早饭、骑车上学", from: 0, to: 3 },
        { title: "白天的节奏", desc: "上课时间、午饭、周末安排", from: 3, to: 6 },
        { title: "夜晚与作息", desc: "睡觉时间，以及规律作息带来的变化", from: 6, to: 8 }
      ],
      sentences: [
        {
          en: "I usually get up at six thirty in the morning.",
          zh: "我通常早上六点半起床。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "频度状语", tone: "amber", parts: [{ t: "usually", role: "频度副词", ipa: "/ˈjuːʒuəli/", zh: "通常" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "get up", role: "谓语", ipa: "/ɡet ʌp/", zh: "起床" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "at six thirty in the morning", role: "时间状语", ipa: "/ət sɪks ˈθɜːrti ɪn ðə ˈmɔːrnɪŋ/", zh: "早上六点半" }] }
          ]
        },
        {
          en: "After breakfast, I ride my bike to school.",
          zh: "早饭后我骑自行车去学校。",
          chunks: [
            { role: "时间状语", tone: "violet", parts: [{ t: "After breakfast", role: "时间状语", ipa: "/ˈæftər ˈbrekfəst/", zh: "早饭后" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "ride", role: "谓语", ipa: "/raɪd/", zh: "骑" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "my bike", role: "宾语", ipa: "/maɪ baɪk/", zh: "我的自行车" }] },
            { role: "方向状语", tone: "amber", parts: [{ t: "to school", role: "方向状语", ipa: "/tə skuːl/", zh: "去学校" }] }
          ]
        },
        {
          en: "Classes begin at eight and end at four in the afternoon.",
          zh: "课程八点开始，下午四点结束。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "Classes", role: "主语", ipa: "/ˈklæsɪz/", zh: "课程" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "begin", role: "谓语", ipa: "/bɪˈɡɪn/", zh: "开始" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "at eight", role: "时间状语", ipa: "/ət eɪt/", zh: "八点" }] },
            { role: "并列连词", tone: "amber", parts: [{ t: "and", role: "连词", ipa: "/ænd/", zh: "并且" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "end", role: "谓语", ipa: "/end/", zh: "结束" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "at four in the afternoon", role: "时间状语", ipa: "/ət fɔːr ɪn ði ˌæftərˈnuːn/", zh: "下午四点" }] }
          ]
        },
        {
          en: "I often have lunch with my classmates in the school dining hall.",
          zh: "我常和同学在学校食堂吃午饭。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "频度状语", tone: "amber", parts: [{ t: "often", role: "频度副词", ipa: "/ˈɔːfən/", zh: "经常" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "have lunch", role: "谓语", ipa: "/hæv lʌntʃ/", zh: "吃午饭" }] },
            { role: "伴随状语", tone: "amber", parts: [{ t: "with my classmates", role: "伴随状语", ipa: "/wɪð maɪ ˈklæsmeɪts/", zh: "和同学一起" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "in the school dining hall", role: "地点状语", ipa: "/ɪn ðə skuːl ˈdaɪnɪŋ hɔːl/", zh: "在学校食堂" }] }
          ]
        },
        {
          en: "On weekends, I help my mother do the shopping.",
          zh: "周末我帮妈妈买东西。",
          chunks: [
            { role: "时间状语", tone: "violet", parts: [{ t: "On weekends", role: "时间状语", ipa: "/ɑːn ˈwiːkendz/", zh: "在周末" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "help", role: "谓语", ipa: "/help/", zh: "帮助" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "my mother", role: "宾语", ipa: "/maɪ ˈmʌðər/", zh: "我妈妈" }] },
            { role: "宾语补足语", tone: "amber", parts: [{ t: "do the shopping", role: "宾语补足语", ipa: "/duː ðə ˈʃɑːpɪŋ/", zh: "买东西" }] }
          ]
        },
        {
          en: "Sometimes I watch a movie with my friends on Saturday evening.",
          zh: "有时周六晚上我和朋友看电影。",
          chunks: [
            { role: "时间状语", tone: "violet", parts: [{ t: "Sometimes", role: "频度副词", ipa: "/ˈsʌmtaɪmz/", zh: "有时" }] },
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "watch", role: "谓语", ipa: "/wɑːtʃ/", zh: "看" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "a movie", role: "宾语", ipa: "/ə ˈmuːvi/", zh: "一部电影" }] },
            { role: "伴随状语", tone: "amber", parts: [{ t: "with my friends", role: "伴随状语", ipa: "/wɪð maɪ frendz/", zh: "和朋友们" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "on Saturday evening", role: "时间状语", ipa: "/ɑːn ˈsætərdeɪ ˈiːvnɪŋ/", zh: "周六晚上" }] }
          ]
        },
        {
          en: "I go to bed before eleven every night.",
          zh: "我每晚十一点前睡觉。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "go to bed", role: "谓语", ipa: "/ɡoʊ tə bed/", zh: "上床睡觉" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "before eleven every night", role: "时间状语", ipa: "/bɪˈfɔːr ɪˈlevn ˈevri naɪt/", zh: "每晚十一点前" }] }
          ]
        },
        {
          en: "Keeping a regular schedule makes me feel energetic.",
          zh: "保持规律的作息让我精力充沛。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "Keeping a regular schedule", role: "动名词主语", ipa: "/ˈkiːpɪŋ ə ˈreɡjələr ˈskedʒuːl/", zh: "保持规律作息" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "makes", role: "谓语", ipa: "/meɪks/", zh: "使" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "me", role: "宾语", ipa: "/miː/", zh: "我" }] },
            { role: "宾语补足语", tone: "amber", parts: [{ t: "feel energetic", role: "宾语补足语", ipa: "/fiːl ˌenərˈdʒetɪk/", zh: "感觉精力充沛" }] }
          ]
        }
      ]
    },

    /* ---------------- 3. 学习与成长 ---------------- */
    {
      id: "c3",
      title: "学习与成长",
      subtitle: "关于方法、耐心和自我对话",
      tag: "观点表达",
      level: "advanced",
      tone: "violet",
      cover: "linear-gradient(135deg,#C3B4F2,#7B61C9)",
      scene: "forest",
      palette: "violet",
      category: "daily",
      intro: "六句话，讲清楚「怎么学」和「怎么想」。适合想用英语表达观点的学习者，也适合整段背下来当口语素材。",
      outline: [
        { title: "学习这件事", desc: "时间、耐心、犯错，三个绕不开的词", from: 0, to: 3 },
        { title: "方法与心态", desc: "记录、听歌、开口，具体可执行的做法", from: 3, to: 6 }
      ],
      sentences: [
        {
          en: "Learning a language takes time and patience.",
          zh: "学一门语言需要时间和耐心。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "Learning a language", role: "动名词主语", ipa: "/ˈlɜːrnɪŋ ə ˈlæŋɡwɪdʒ/", zh: "学一门语言" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "takes", role: "谓语", ipa: "/teɪks/", zh: "需要" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "time and patience", role: "宾语", ipa: "/taɪm ænd ˈpeɪʃns/", zh: "时间和耐心" }] }
          ]
        },
        {
          en: "The more you practice, the more confident you become.",
          zh: "练得越多，你就越自信。",
          chunks: [
            { role: "比较状语从句", tone: "violet", parts: [
              { t: "The more", role: "比较级", ipa: "/ðə mɔːr/", zh: "越…" },
              { t: "you practice", role: "主谓", ipa: "/juː ˈpræktɪs/", zh: "你练习" }
            ] },
            { role: "主句", tone: "mint", parts: [
              { t: "the more confident", role: "比较级表语", ipa: "/ðə mɔːr ˈkɑːnfɪdənt/", zh: "越自信" },
              { t: "you become", role: "主谓", ipa: "/juː bɪˈkʌm/", zh: "你变得" }
            ] }
          ]
        },
        {
          en: "Mistakes are a natural part of the learning process.",
          zh: "犯错是学习过程中自然的一部分。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "Mistakes", role: "主语", ipa: "/mɪˈsteɪks/", zh: "错误" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "are", role: "谓语", ipa: "/ɑːr/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "a natural part", role: "表语", ipa: "/ə ˈnætʃrəl pɑːrt/", zh: "自然的一部分" }] },
            { role: "定语", tone: "amber", parts: [{ t: "of the learning process", role: "定语", ipa: "/əv ðə ˈlɜːrnɪŋ ˈprɑːses/", zh: "学习过程的" }] }
          ]
        },
        {
          en: "I write down every new word in a small notebook.",
          zh: "我把每个生词记在一个小本子上。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "write down", role: "谓语", ipa: "/raɪt daʊn/", zh: "记下" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "every new word", role: "宾语", ipa: "/ˈevri nuː wɜːrd/", zh: "每个生词" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "in a small notebook", role: "地点状语", ipa: "/ɪn ə smɔːl ˈnoʊtbʊk/", zh: "在一个小本子上" }] }
          ]
        },
        {
          en: "Listening to English songs helps me remember pronunciation.",
          zh: "听英文歌帮助我记住发音。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "Listening to English songs", role: "动名词主语", ipa: "/ˈlɪsnɪŋ tə ˈɪŋɡlɪʃ sɔːŋz/", zh: "听英文歌" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "helps", role: "谓语", ipa: "/helps/", zh: "帮助" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "me", role: "宾语", ipa: "/miː/", zh: "我" }] },
            { role: "宾语补足语", tone: "amber", parts: [{ t: "remember pronunciation", role: "宾语补足语", ipa: "/rɪˈmembər prəˌnʌnsiˈeɪʃn/", zh: "记住发音" }] }
          ]
        },
        {
          en: "Never be afraid to speak, even if you are not sure.",
          zh: "别怕开口，即使你不确定。",
          chunks: [
            { role: "状语", tone: "amber", parts: [{ t: "Never", role: "否定副词", ipa: "/ˈnevər/", zh: "从不" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "be", role: "谓语", ipa: "/bi/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "afraid to speak", role: "表语", ipa: "/əˈfreɪd tə spiːk/", zh: "害怕开口" }] },
            { role: "让步状语从句", tone: "violet", parts: [
              { t: "even if", role: "连词", ipa: "/ˈiːvn ɪf/", zh: "即使" },
              { t: "you are not sure", role: "主谓", ipa: "/juː ɑːr nɑːt ʃʊr/", zh: "你不确定" }
            ] }
          ]
        }
      ]
    },

    /* ---------------- 4. 新概念第一册 ---------------- */
    {
      id: "c4",
      title: "新概念第一册 · 精选",
      subtitle: "从最简单的句子开始听",
      tag: "入门",
      level: "beginner",
      tone: "amber",
      cover: "linear-gradient(135deg,#F7D9A8,#D98324)",
      scene: "desk",
      palette: "amber",
      category: "textbook",
      intro: "从最简单的四句开始。短句、常用词、礼貌表达——新概念第一册的开头，就是为「敢开口」设计的。",
      outline: [
        { title: "打招呼与确认", desc: "Excuse me / Is this...? 的问答节奏", from: 0, to: 2 },
        { title: "礼貌回应", desc: "Yes, it is. / Thank you very much.", from: 2, to: 4 }
      ],
      sentences: [
        {
          en: "Excuse me.",
          zh: "打扰一下。",
          chunks: [
            { role: "固定表达", tone: "amber", parts: [{ t: "Excuse me", role: "礼貌用语", ipa: "/ɪkˈskjuːz miː/", zh: "打扰一下" }] }
          ]
        },
        {
          en: "Is this your handbag?",
          zh: "这是你的手提包吗？",
          chunks: [
            { role: "系动词", tone: "pink", parts: [{ t: "Is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "主语", tone: "mint", parts: [{ t: "this", role: "主语", ipa: "/ðɪs/", zh: "这个" }] },
            { role: "表语", tone: "blue", parts: [{ t: "your handbag", role: "表语", ipa: "/jɔːr ˈhændbæɡ/", zh: "你的手提包" }] }
          ]
        },
        {
          en: "Yes, it is.",
          zh: "是的。",
          chunks: [
            { role: "应答", tone: "amber", parts: [{ t: "Yes", role: "应答词", ipa: "/jes/", zh: "是的" }] },
            { role: "主语", tone: "mint", parts: [{ t: "it", role: "主语", ipa: "/ɪt/", zh: "它" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] }
          ]
        },
        {
          en: "Thank you very much.",
          zh: "非常感谢。",
          chunks: [
            { role: "谓语", tone: "pink", parts: [{ t: "Thank", role: "谓语", ipa: "/θæŋk/", zh: "感谢" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "you", role: "宾语", ipa: "/juː/", zh: "你" }] },
            { role: "程度状语", tone: "amber", parts: [{ t: "very much", role: "程度状语", ipa: "/ˈveri mʌtʃ/", zh: "非常" }] }
          ]
        }
      ]
    },

    /* ---------------- 5. 初中英语最强 300 句 ---------------- */
    {
      id: "c5",
      title: "初中英语最强 300 句",
      subtitle: "考试与日常都能用上的高频句",
      tag: "应试高频",
      level: "beginner",
      tone: "pink",
      cover: "linear-gradient(135deg,#F5C2D8,#D8558E)",
      scene: "city",
      palette: "pink",
      category: "exam",
      intro: "考试和日常都绕不开的高频句。句子短、结构清楚，适合初中阶段反复听写，直到脱口而出。",
      outline: [
        { title: "问候与时间", desc: "How are you / What time is it 这类必考问答", from: 0, to: 3 }
      ],
      sentences: [
        {
          en: "How are you today?",
          zh: "你今天好吗？",
          chunks: [
            { role: "疑问词", tone: "amber", parts: [{ t: "How", role: "疑问副词", ipa: "/haʊ/", zh: "怎么样" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "are", role: "谓语", ipa: "/ɑːr/", zh: "是" }] },
            { role: "主语", tone: "mint", parts: [{ t: "you", role: "主语", ipa: "/juː/", zh: "你" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "today", role: "时间状语", ipa: "/təˈdeɪ/", zh: "今天" }] }
          ]
        },
        {
          en: "I am fine, thank you.",
          zh: "我很好，谢谢。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "I", role: "主语", ipa: "/aɪ/", zh: "我" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "am", role: "谓语", ipa: "/æm/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "fine", role: "表语", ipa: "/faɪn/", zh: "很好" }] },
            { role: "插入语", tone: "amber", parts: [{ t: "thank you", role: "礼貌用语", ipa: "/θæŋk juː/", zh: "谢谢" }] }
          ]
        },
        {
          en: "What time is it now?",
          zh: "现在几点了？",
          chunks: [
            { role: "疑问词", tone: "amber", parts: [{ t: "What time", role: "疑问词组", ipa: "/wʌt taɪm/", zh: "几点" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "主语", tone: "mint", parts: [{ t: "it", role: "主语", ipa: "/ɪt/", zh: "它" }] },
            { role: "时间状语", tone: "violet", parts: [{ t: "now", role: "时间状语", ipa: "/naʊ/", zh: "现在" }] }
          ]
        }
      ]
    },

    /* ---------------- 6. 语法 200 句 ---------------- */
    {
      id: "c6",
      title: "英语语法 200 句",
      subtitle: "一句话吃透一个语法点",
      tag: "语法专项",
      level: "intermediate",
      tone: "blue",
      cover: "linear-gradient(135deg,#B6D4F8,#3E7BD6)",
      scene: "classroom",
      palette: "blue",
      category: "grammar",
      intro: "一句话吃透一个语法点。先听懂句子，再看结构，比背规则表有效得多。",
      outline: [
        { title: "现在完成时", desc: "has lived + since，动作从过去延续到现在", from: 0, to: 1 },
        { title: "条件句", desc: "主将从现：if 从句用一般现在时", from: 1, to: 2 }
      ],
      sentences: [
        {
          en: "She has lived here since 2010.",
          zh: "她自 2010 年起就住在这里。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "She", role: "主语", ipa: "/ʃiː/", zh: "她" }] },
            { role: "谓语", tone: "pink", parts: [{ t: "has lived", role: "现在完成时", ipa: "/hæz lɪvd/", zh: "已经住" }] },
            { role: "地点状语", tone: "violet", parts: [{ t: "here", role: "地点状语", ipa: "/hɪr/", zh: "在这里" }] },
            { role: "时间状语", tone: "amber", parts: [{ t: "since 2010", role: "时间状语", ipa: "/sɪns ˈtwenti ten/", zh: "自 2010 年起" }] }
          ]
        },
        {
          en: "If it rains tomorrow, we will stay at home.",
          zh: "如果明天下雨，我们就待在家里。",
          chunks: [
            { role: "条件状语从句", tone: "violet", parts: [
              { t: "If", role: "连词", ipa: "/ɪf/", zh: "如果" },
              { t: "it rains", role: "主谓", ipa: "/ɪt reɪnz/", zh: "下雨" },
              { t: "tomorrow", role: "时间状语", ipa: "/təˈmɑːroʊ/", zh: "明天" }
            ] },
            { role: "主句", tone: "mint", parts: [
              { t: "we", role: "主语", ipa: "/wiː/", zh: "我们" },
              { t: "will stay", role: "谓语", ipa: "/wɪl steɪ/", zh: "将待" },
              { t: "at home", role: "地点状语", ipa: "/ət hoʊm/", zh: "在家" }
            ] }
          ]
        }
      ]
    },

    /* ---------------- 7. 文章跟打 ---------------- */
    {
      id: "c7",
      title: "短文跟打 · A Small Habit",
      subtitle: "整段连读，练节奏与语流",
      tag: "文章",
      level: "intermediate",
      tone: "mint",
      cover: "linear-gradient(135deg,#9EE3CB,#17957A)",
      scene: "night",
      palette: "indigo",
      category: "article",
      intro: "三句话组成一段小短文。练的不再是单句，而是句与句之间的停顿、重音和语流。",
      outline: [
        { title: "整段跟打", desc: "从第一句连到最后一句，练节奏与耐力", from: 0, to: 3 }
      ],
      type: "article",
      sentences: [
        {
          en: "Every morning, before the city wakes up, Lin opens her notebook and writes down three English sentences.",
          zh: "每天清晨，在城市醒来之前，林会打开笔记本，写下三个英文句子。"
        },
        {
          en: "She reads them aloud twice, then types them again from memory.",
          zh: "她大声读两遍，然后凭记忆再打一遍。"
        },
        {
          en: "It takes only ten minutes, but after two years, her ears have learned to catch what used to slip away.",
          zh: "这只花十分钟，但两年之后，她的耳朵已经学会抓住那些曾经溜走的声音。"
        }
      ]
    },

    /* ---------------- 8. 人教版七年级上 ---------------- */
    {
      id: "c8",
      title: "人教版 · 七年级上册精选",
      subtitle: "Unit 1-2 课本原句，考试直接考",
      tag: "课本同步",
      level: "beginner",
      tone: "slate",
      cover: "linear-gradient(135deg,#D6DEEB,#68758F)",
      scene: "library",
      palette: "slate",
      category: "textbook",
      intro: "课本原句，考试直接考。六句话覆盖七年级上册前两个单元的核心句型：问名字、介绍他人、确认物品。",
      outline: [
        { title: "Unit 1 打招呼", desc: "What's your name? / Nice to meet you.", from: 0, to: 3 },
        { title: "Unit 2 介绍与确认", desc: "This is... / Is this...?", from: 3, to: 6 }
      ],
      sentences: [
        {
          en: "What's your name?",
          zh: "你叫什么名字？",
          chunks: [
            { role: "疑问词", tone: "amber", parts: [{ t: "What's", role: "疑问词", ipa: "/wʌts/", zh: "是什么" }] },
            { role: "主语", tone: "mint", parts: [{ t: "your name", role: "主语", ipa: "/jɔːr neɪm/", zh: "你的名字" }] }
          ]
        },
        {
          en: "My name is Gina.",
          zh: "我叫吉娜。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "My name", role: "主语", ipa: "/maɪ neɪm/", zh: "我的名字" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "Gina", role: "表语", ipa: "/ˈdʒiːnə/", zh: "吉娜" }] }
          ]
        },
        {
          en: "Nice to meet you.",
          zh: "很高兴见到你。",
          chunks: [
            { role: "表语", tone: "blue", parts: [{ t: "Nice", role: "表语", ipa: "/naɪs/", zh: "愉快的" }] },
            { role: "不定式短语", tone: "violet", parts: [{ t: "to meet you", role: "不定式", ipa: "/tə miːt juː/", zh: "见到你" }] }
          ]
        },
        {
          en: "This is my sister, Kate.",
          zh: "这是我的妹妹凯特。",
          chunks: [
            { role: "主语", tone: "mint", parts: [{ t: "This", role: "主语", ipa: "/ðɪs/", zh: "这个" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "表语", tone: "blue", parts: [{ t: "my sister", role: "表语", ipa: "/maɪ ˈsɪstər/", zh: "我的妹妹" }] },
            { role: "同位语", tone: "amber", parts: [{ t: "Kate", role: "同位语", ipa: "/keɪt/", zh: "凯特" }] }
          ]
        },
        {
          en: "Is this your pencil?",
          zh: "这是你的铅笔吗？",
          chunks: [
            { role: "系动词", tone: "pink", parts: [{ t: "Is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "主语", tone: "mint", parts: [{ t: "this", role: "主语", ipa: "/ðɪs/", zh: "这个" }] },
            { role: "表语", tone: "blue", parts: [{ t: "your pencil", role: "表语", ipa: "/jɔːr ˈpensl/", zh: "你的铅笔" }] }
          ]
        },
        {
          en: "Yes, it is. Thank you.",
          zh: "是的。谢谢。",
          chunks: [
            { role: "应答", tone: "amber", parts: [{ t: "Yes", role: "应答词", ipa: "/jes/", zh: "是的" }] },
            { role: "主语", tone: "mint", parts: [{ t: "it", role: "主语", ipa: "/ɪt/", zh: "它" }] },
            { role: "系动词", tone: "pink", parts: [{ t: "is", role: "谓语", ipa: "/ɪz/", zh: "是" }] },
            { role: "谓语", tone: "violet", parts: [{ t: "Thank", role: "谓语", ipa: "/θæŋk/", zh: "感谢" }] },
            { role: "宾语", tone: "blue", parts: [{ t: "you", role: "宾语", ipa: "/juː/", zh: "你" }] }
          ]
        }
      ]
    }
  ],

  categories: [
    { id: "daily", name: "日常口语", desc: "从自我介绍到一天作息，先把身边的事说清楚" },
    { id: "textbook", name: "课本同步", desc: "新概念、人教版等课本原句，跟着教材走" },
    { id: "exam", name: "应试高频", desc: "中高考高频句型，听写一遍等于复习一遍" },
    { id: "grammar", name: "语法专项", desc: "一句话一个语法点，用句子理解规则" },
    { id: "article", name: "文章跟打", desc: "整段连读跟打，练语流与耐力" },
    { id: "phonetics", name: "音标专题", desc: "美式 K.K. / 英式 DJ 逐音精讲，配例词与例句" }
  ]
};
