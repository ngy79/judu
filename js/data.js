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
    { id: "textbook", name: "学生课本", desc: "人教版、高中必修，按年级系统同步，考试直接考" },
    { id: "grammar", name: "语法专项", desc: "时态、语态、从句，一门课吃透一个语法点" },
    { id: "story", name: "故事阅读", desc: "分级短篇故事，先预习生词和语法，再读整篇" },
    { id: "daily", name: "日常口语", desc: "自我介绍、点餐、问路、购物、旅行，把生活说清楚" },
    { id: "exam", name: "应试高频", desc: "中考、高考高频句型，听写一遍等于复习一遍" },
    { id: "phonetics", name: "音标专题", desc: "美式 K.K. / 英式 DJ 逐音精讲，配例词与例句" }
  ]
};

/* ===========================================================
   扩充课程库：学生课本 / 语法专项 / 日常口语 / 应试高频 / 分级故事
   所有句子均为原创编写，句式对齐常见教材与考试考点。
   =========================================================== */
(function () {
  var C = window.SEED.courses;

  function S(en, zh) { return { en: en, zh: zh }; }
  function course(o) { return o; }

  /* 原「文章跟打」并入故事阅读分类 */
  C.forEach(function (c) { if (c.id === "c7") c.category = "story"; });

  var extra = [

    /* ---------------- 学生课本 ---------------- */
    course({
      id: "c9",
      title: "人教版 · 七年级下册精选",
      subtitle: "Unit 1-12 核心句型，跟着课本走",
      tag: "课本同步",
      level: "beginner",
      tone: "mint",
      cover: "linear-gradient(135deg,#9EE3CB,#17957A)",
      scene: "classroom",
      palette: "mint",
      category: "textbook",
      intro: "从问时间、校规到周末经历，十句话覆盖七年级下册最常考的核心句型。先听写，再对照课本，句子结构和考点一次记牢。",
      outline: [
        { title: "校园与日常", desc: "时间、上学方式、校规", from: 0, to: 5 },
        { title: "兴趣与周末", desc: "爱好、害怕的事、上个周末", from: 5, to: 10 }
      ],
      sentences: [
        S("Can you play the guitar?", "你会弹吉他吗？"),
        S("I usually get up at six thirty.", "我通常六点半起床。"),
        S("What time do you go to school?", "你几点去上学？"),
        S("Don't run in the hallways.", "不要在走廊里跑。"),
        S("We have to wear a school uniform on Monday.", "周一我们必须穿校服。"),
        S("How far is it from your home to school?", "从你家到学校有多远？"),
        S("It takes me twenty minutes to ride a bike.", "我骑自行车要二十分钟。"),
        S("I'm afraid of snakes.", "我害怕蛇。"),
        S("What did you do last weekend?", "上个周末你做了什么？"),
        S("I visited my grandparents and helped them pick apples.", "我去看了祖父母，还帮他们摘苹果。")
      ]
    }),

    course({
      id: "c10",
      title: "人教版 · 八年级上册精选",
      subtitle: "假期、频率、比较级与条件句",
      tag: "课本同步",
      level: "intermediate",
      tone: "blue",
      cover: "linear-gradient(135deg,#A8C8F5,#3E7BD6)",
      scene: "city",
      palette: "blue",
      category: "textbook",
      intro: "八年级上册的重点就三件事：频率怎么问、两者怎么比、条件句怎么用。十句话把这三块全部串起来，边听写边复习语法。",
      outline: [
        { title: "假期与习惯", desc: "去哪里度假、多久锻炼一次", from: 0, to: 5 },
        { title: "比较与条件", desc: "比较级、最高级、if 条件句", from: 5, to: 10 }
      ],
      sentences: [
        S("Where did you go on vacation?", "你去哪里度假了？"),
        S("I went to the mountains with my family.", "我和家人去了山里。"),
        S("How often do you exercise?", "你多久锻炼一次？"),
        S("I exercise three times a week.", "我一周锻炼三次。"),
        S("She is more outgoing than her sister.", "她比她姐姐更外向。"),
        S("What's the best movie theater in town?", "城里最好的电影院是哪家？"),
        S("I think the blue one is better than the red one.", "我觉得蓝色那个比红色那个好。"),
        S("If you go to the party, you'll have a great time.", "如果你去参加聚会，你会玩得很开心。"),
        S("Could you please clean your room?", "你能打扫一下你的房间吗？"),
        S("The earlier you start, the sooner you will finish.", "你开始得越早，完成得就越早。")
      ]
    }),

    course({
      id: "c11",
      title: "高中必修一 · 精选",
      subtitle: "高中开场白：印象、计划与建议",
      tag: "课本同步",
      level: "advanced",
      tone: "slate",
      cover: "linear-gradient(135deg,#D6DEEB,#68758F)",
      scene: "library",
      palette: "slate",
      category: "textbook",
      intro: "高中英语的第一步不是背难词，而是把长句说顺。这十句覆盖高一必修一的高频结构：不定式、宾语从句、让步状语和 the more...the more 句型。",
      outline: [
        { title: "新学校与新朋友", desc: "第一印象、期待、社团", from: 0, to: 5 },
        { title: "学习与成长", desc: "建议、平衡、坚持与改变", from: 5, to: 10 }
      ],
      sentences: [
        S("I'm a freshman at a senior high school.", "我是高一新生。"),
        S("My first impression of the school was amazing.", "我对学校的第一印象非常好。"),
        S("I'm looking forward to making new friends.", "我期待结交新朋友。"),
        S("The teacher advised us to read more after class.", "老师建议我们课后多读书。"),
        S("It is important to keep a balance between study and rest.", "保持学习和休息的平衡很重要。"),
        S("I have decided to join the school basketball team.", "我决定加入校篮球队。"),
        S("Although I was tired, I finished my homework on time.", "虽然我很累，但我按时完成了作业。"),
        S("We should protect the environment in our daily life.", "我们应该在日常生活中保护环境。"),
        S("The more you practice, the more confident you will become.", "你练习得越多，就会越自信。"),
        S("I believe that small habits can make a big difference.", "我相信小习惯能带来大改变。")
      ]
    }),

    /* ---------------- 语法专项 ---------------- */
    course({
      id: "c12",
      title: "一般现在时 · 习惯与事实",
      subtitle: "三单、频度副词、客观真理",
      tag: "语法专项",
      level: "beginner",
      tone: "mint",
      cover: "linear-gradient(135deg,#B8ECD9,#2FAE86)",
      scene: "sunrise",
      palette: "mint",
      category: "grammar",
      intro: "一般现在时只干两件事：说习惯，说事实。八句话练透三单变化、否定和疑问，每句都能当模板直接套用。",
      outline: [
        { title: "习惯与频度", desc: "usually / often / every day 的位置", from: 0, to: 4 },
        { title: "事实与疑问", desc: "客观真理、三单否定与一般疑问", from: 4, to: 8 }
      ],
      sentences: [
        S("I usually walk to school with my best friend.", "我通常和最好的朋友一起走路去学校。"),
        S("She often helps her mother do the housework.", "她经常帮妈妈做家务。"),
        S("My father works in a hospital near our home.", "我爸爸在我们家附近的一家医院工作。"),
        S("Water boils at one hundred degrees.", "水在一百度时沸腾。"),
        S("The sun rises in the east every morning.", "太阳每天早晨从东方升起。"),
        S("He doesn't like coffee, but he loves tea.", "他不喜欢咖啡，但喜欢茶。"),
        S("Do you read English aloud every day?", "你每天大声读英语吗？"),
        S("Every weekend, we play basketball in the park.", "每个周末，我们都在公园打篮球。")
      ]
    }),

    course({
      id: "c13",
      title: "一般过去时 · 讲昨天的事",
      subtitle: "过去式、否定句、一般疑问句",
      tag: "语法专项",
      level: "beginner",
      tone: "amber",
      cover: "linear-gradient(135deg,#F2D6B0,#C98A45)",
      scene: "desk",
      palette: "amber",
      category: "grammar",
      intro: "讲故事、写日记、说经历，都离不开一般过去时。八句话覆盖规则与不规则动词、didn't 否定和 Did 开头的疑问句。",
      outline: [
        { title: "过去的动作", desc: "规则与不规则动词过去式", from: 0, to: 4 },
        { title: "否定与疑问", desc: "didn't / Did you...? 的用法", from: 4, to: 8 }
      ],
      sentences: [
        S("I visited my grandparents last weekend.", "上个周末我去看望了祖父母。"),
        S("She bought a new notebook yesterday.", "她昨天买了一本新笔记本。"),
        S("We watched a funny movie last night.", "我们昨晚看了一部有趣的电影。"),
        S("He didn't finish his homework on time.", "他没有按时完成作业。"),
        S("Did you see the rainbow after the rain?", "你看到雨后的彩虹了吗？"),
        S("They traveled to Hangzhou by train last summer.", "去年夏天他们坐火车去了杭州。"),
        S("I was very tired after the long walk.", "走了很长的路之后，我非常累。"),
        S("My mother cooked my favorite noodles for dinner.", "妈妈晚饭做了我最爱吃的面条。")
      ]
    }),

    course({
      id: "c14",
      title: "现在完成时 · 经历与结果",
      subtitle: "have done、for / since、ever / never",
      tag: "语法专项",
      level: "intermediate",
      tone: "violet",
      cover: "linear-gradient(135deg,#CDC3F0,#7A63C7)",
      scene: "night",
      palette: "violet",
      category: "grammar",
      intro: "现在完成时最容易被中文思维带偏。八句话讲清三件事：经历（ever / never）、持续（for / since）、结果（already / yet）。",
      outline: [
        { title: "经历与完成", desc: "just / already / ever / never", from: 0, to: 4 },
        { title: "持续与未完成", desc: "for / since、yet 的否定和疑问", from: 4, to: 8 }
      ],
      sentences: [
        S("I have just finished my homework.", "我刚完成作业。"),
        S("She has lived in this city for ten years.", "她在这座城市住了十年。"),
        S("We have known each other since primary school.", "我们从小学就认识。"),
        S("Have you ever been to the Great Wall?", "你去过长城吗？"),
        S("He has never eaten such delicious noodles.", "他从没吃过这么好吃的面条。"),
        S("My father has worked in this factory since 2010.", "我爸爸从 2010 年起就在这家工厂工作。"),
        S("They have already cleaned the classroom.", "他们已经打扫过教室了。"),
        S("I haven't seen that movie yet.", "我还没看过那部电影。")
      ]
    }),

    course({
      id: "c15",
      title: "被动语态 · 事情被谁做",
      subtitle: "is done / was done / will be done",
      tag: "语法专项",
      level: "intermediate",
      tone: "pink",
      cover: "linear-gradient(135deg,#F1C5DD,#C25E95)",
      scene: "city",
      palette: "pink",
      category: "grammar",
      intro: "被动语态并不难，核心只有一条：be + 过去分词。八句话把现在、过去、将来和情态动词的被动一次练全。",
      outline: [
        { title: "现在与过去", desc: "is done / was done", from: 0, to: 4 },
        { title: "将来与情态", desc: "will be done / must be done", from: 4, to: 8 }
      ],
      sentences: [
        S("English is spoken in many countries.", "许多国家都讲英语。"),
        S("The classroom is cleaned every morning.", "教室每天早上都会被打扫。"),
        S("These books were written by a young teacher.", "这些书是一位年轻老师写的。"),
        S("The bridge was built more than fifty years ago.", "这座桥建于五十多年前。"),
        S("A new library will be opened next month.", "一座新图书馆将于下个月开放。"),
        S("The homework must be finished before dinner.", "作业必须在晚饭前完成。"),
        S("Many trees are planted on Tree Planting Day.", "植树节会种下许多树。"),
        S("The song was sung by a girl with a beautiful voice.", "这首歌由一位嗓音优美的女孩演唱。")
      ]
    }),

    course({
      id: "c16",
      title: "定语从句 · who / which / that",
      subtitle: "关系代词怎么选、什么时候不能省",
      tag: "语法专项",
      level: "advanced",
      tone: "blue",
      cover: "linear-gradient(135deg,#B7D2F7,#4B7FD4)",
      scene: "library",
      palette: "blue",
      category: "grammar",
      intro: "定语从句是中考、高考的高频考点。八句话分别练 who、which、that 和 when，读完你能判断先行词、选对关系词。",
      outline: [
        { title: "人用 who，物用 which", desc: "关系代词作主语和宾语", from: 0, to: 4 },
        { title: "that 与关系副词", desc: "只能用 that 的场景、when 引导", from: 4, to: 8 }
      ],
      sentences: [
        S("The boy who sits next to me is good at math.", "坐在我旁边的男孩擅长数学。"),
        S("I like the book which tells a story about the sea.", "我喜欢那本讲海洋故事的书。"),
        S("She lives in a house that has a small garden.", "她住在一栋带小花园的房子里。"),
        S("The teacher who teaches us English is very kind.", "教我们英语的老师非常和善。"),
        S("This is the camera that my father bought last year.", "这就是我爸爸去年买的相机。"),
        S("Do you know the girl who is playing the piano?", "你认识那个正在弹钢琴的女孩吗？"),
        S("The city which I visited last year is very beautiful.", "我去年去过的这座城市非常美。"),
        S("I still remember the day when we first met.", "我仍然记得我们第一次见面的那一天。")
      ]
    }),

    /* ---------------- 日常口语 ---------------- */
    course({
      id: "c17",
      title: "餐厅点餐 · 从进门到结账",
      subtitle: "订位、看菜单、点单、买单",
      tag: "日常口语",
      level: "intermediate",
      tone: "amber",
      cover: "linear-gradient(135deg,#F4D9B8,#C98A45)",
      scene: "city",
      palette: "dawn",
      category: "daily",
      intro: "走进一家餐厅，从订位到结账只需要八句话。这八句全部可以直接背下来用，出国旅行、接待外教都用得上。",
      outline: [
        { title: "进门与点单", desc: "订位、菜单、点菜和饮料", from: 0, to: 5 },
        { title: "口味与结账", desc: "调整口味、表达吃饱、买单", from: 5, to: 8 }
      ],
      sentences: [
        S("Could we have a table for two, please?", "请问有两人的桌子吗？"),
        S("May I see the menu, please?", "可以给我看一下菜单吗？"),
        S("I'd like a bowl of noodles, please.", "我想要一碗面。"),
        S("What would you like to drink?", "你想喝点什么？"),
        S("I'll have a glass of orange juice.", "我要一杯橙汁。"),
        S("Could you make it a little less spicy?", "可以做得不那么辣吗？"),
        S("The food is delicious, but I'm really full.", "菜很好吃，但我真的很饱了。"),
        S("Could we have the bill, please?", "请问可以买单吗？")
      ]
    }),

    course({
      id: "c18",
      title: "问路出行 · 地铁公交打车",
      subtitle: "问路、坐公交、打车不迷路",
      tag: "日常口语",
      level: "intermediate",
      tone: "blue",
      cover: "linear-gradient(135deg,#B7D2F7,#4B7FD4)",
      scene: "city",
      palette: "blue",
      category: "daily",
      intro: "在一个陌生城市，问路和坐车是最刚需的口语。八句话覆盖问路、方向、距离、公交线路、票价和打车。",
      outline: [
        { title: "问路与方向", desc: "怎么走、直走左转、距离远近", from: 0, to: 4 },
        { title: "公交与打车", desc: "坐哪路车、票价、打车赶时间", from: 4, to: 8 }
      ],
      sentences: [
        S("Excuse me, how can I get to the nearest subway station?", "打扰一下，请问最近的地铁站怎么走？"),
        S("Go straight and turn left at the second corner.", "直走，在第二个路口左转。"),
        S("Is it far from here?", "离这里远吗？"),
        S("It's about ten minutes on foot.", "步行大约十分钟。"),
        S("Which bus should I take to the museum?", "去博物馆应该坐哪路公交？"),
        S("You can take the number twenty bus.", "你可以坐 20 路公交。"),
        S("How much is the ticket?", "票价多少钱？"),
        S("Let's take a taxi so we won't be late.", "我们打车吧，这样就不会迟到。")
      ]
    }),

    course({
      id: "c19",
      title: "购物试衣 · 尺寸颜色退换",
      subtitle: "试穿、问价、换码、退换",
      tag: "日常口语",
      level: "intermediate",
      tone: "pink",
      cover: "linear-gradient(135deg,#F1C5DD,#C25E95)",
      scene: "city",
      palette: "pink",
      category: "daily",
      intro: "进店不尴尬，从「我只是看看」到「我买了」只需要八句。练完就能在英文店里独立完成一次购物。",
      outline: [
        { title: "看货与试穿", desc: "尺寸、颜色、试衣间", from: 0, to: 4 },
        { title: "价格与售后", desc: "问价、嫌贵、换货、决定购买", from: 4, to: 8 }
      ],
      sentences: [
        S("I'm just looking, thank you.", "我只是看看，谢谢。"),
        S("Do you have this shirt in a larger size?", "这件衬衫有大一号的吗？"),
        S("Could I try it on?", "我可以试穿吗？"),
        S("The color looks good on you.", "这个颜色很衬你。"),
        S("How much is it?", "这个多少钱？"),
        S("It's a little too expensive for me.", "对我来说有点太贵了。"),
        S("Can I exchange it if it doesn't fit?", "如果不合身可以换吗？"),
        S("I'll take it.", "我买了。")
      ]
    }),

    course({
      id: "c20",
      title: "旅行住宿 · 订房入住退房",
      subtitle: "订房、入住、报修、退房",
      tag: "日常口语",
      level: "intermediate",
      tone: "mint",
      cover: "linear-gradient(135deg,#B8ECD9,#2FAE86)",
      scene: "sea",
      palette: "mint",
      category: "daily",
      intro: "酒店前台是最容易卡壳的场景。八句话覆盖订房、含早、入住时间、房间问题、叫车和退房。",
      outline: [
        { title: "订房与入住", desc: "房型、早餐、入住时间", from: 0, to: 4 },
        { title: "住店与退房", desc: "房间报修、叫车、退房时间", from: 4, to: 8 }
      ],
      sentences: [
        S("I'd like to book a room for two nights.", "我想订一间房，住两晚。"),
        S("Do you have any rooms available this weekend?", "这个周末还有空房吗？"),
        S("Is breakfast included in the price?", "价格里包含早餐吗？"),
        S("What time is check-in?", "几点可以办理入住？"),
        S("Could I have a room with a city view?", "可以给我一间能看到城市景观的房间吗？"),
        S("The air conditioner doesn't work in my room.", "我房间的空调坏了。"),
        S("Could you call a taxi for me?", "可以帮我叫一辆出租车吗？"),
        S("I'd like to check out at ten tomorrow morning.", "我想明天早上十点退房。")
      ]
    }),

    /* ---------------- 应试高频 ---------------- */
    course({
      id: "c27",
      title: "中考高频 · 完形与阅读常见句",
      subtitle: "中考卷子里反复出现的八种句型",
      tag: "应试高频",
      level: "intermediate",
      tone: "amber",
      cover: "linear-gradient(135deg,#F2D6B0,#C98A45)",
      scene: "classroom",
      palette: "amber",
      category: "exam",
      intro: "这八句来自中考完形、阅读和写作的高频结构：it is + adj. + to do、spend time doing、the more...the more、encourage sb. to do。听写一遍，等于把考点复习一遍。",
      outline: [
        { title: "阅读常见结构", desc: "不定式主语、spend doing、比较句", from: 0, to: 4 },
        { title: "写作常用表达", desc: "让步、鼓励、现在完成、观点句", from: 4, to: 8 }
      ],
      sentences: [
        S("It is important for us to learn English well.", "学好英语对我们来说很重要。"),
        S("I spend half an hour reading every day.", "我每天花半小时阅读。"),
        S("The more you read, the more you will know.", "你读得越多，知道的就越多。"),
        S("We should try our best to protect the environment.", "我们应该尽力保护环境。"),
        S("Although it was raining, we still went to school on time.", "虽然当时在下雨，我们仍然按时去了学校。"),
        S("My teacher encourages me to speak in class.", "老师鼓励我在课堂上发言。"),
        S("I have made great progress since last term.", "从上学期以来我取得了很大进步。"),
        S("In my opinion, health is more important than money.", "在我看来，健康比金钱更重要。")
      ]
    }),

    course({
      id: "c28",
      title: "高考高频 · 写作万能句",
      subtitle: "作文开头、过渡、结尾都能用",
      tag: "应试高频",
      level: "advanced",
      tone: "slate",
      cover: "linear-gradient(135deg,#D6DEEB,#68758F)",
      scene: "library",
      palette: "slate",
      category: "exam",
      intro: "八句高考写作万能句，覆盖观点表达、原因分析、建议信和结尾升华。背熟之后，作文不再只会 I think。",
      outline: [
        { title: "开头与观点", desc: "As far as I am concerned、It is widely believed", from: 0, to: 4 },
        { title: "建议与结尾", desc: "I would appreciate it if、There is no doubt that", from: 4, to: 8 }
      ],
      sentences: [
        S("As far as I am concerned, reading is a lifelong habit.", "在我看来，阅读是终身的习惯。"),
        S("It is widely believed that hard work leads to success.", "人们普遍认为努力会带来成功。"),
        S("With the development of technology, our life has become more convenient.", "随着科技的发展，我们的生活变得更加便利。"),
        S("Only by working together can we solve this problem.", "只有齐心协力，我们才能解决这个问题。"),
        S("What impresses me most is the kindness of ordinary people.", "最让我感动的是普通人的善意。"),
        S("I would appreciate it if you could give me some advice.", "如果你能给我一些建议，我将不胜感激。"),
        S("There is no doubt that practice makes perfect.", "毫无疑问，熟能生巧。"),
        S("Taking exercise regularly is beneficial to both body and mind.", "经常锻炼对身心都有益。")
      ]
    }),

    /* ---------------- 分级故事阅读 ---------------- */
    course({
      id: "c21",
      title: "The Lost Key",
      subtitle: "一把钥匙的下午",
      tag: "故事 A1",
      level: "beginner",
      tone: "amber",
      cover: "linear-gradient(135deg,#F4D9B8,#C98A45)",
      scene: "city",
      palette: "dawn",
      category: "story",
      type: "story",
      intro: "米娅放学后发现钥匙不见了。她找遍书桌和书包，最后想起公园里那条旧长椅。一个关于失而复得的小故事。",
      outline: [
        { title: "钥匙不见了", desc: "找书桌、翻书包、想起长椅", from: 0, to: 3 },
        { title: "公园里的答案", desc: "小女孩、钥匙、温暖的晚风", from: 3, to: 6 }
      ],
      story: {
        levelCode: "A1",
        levelLabel: "入门",
        minutes: 3,
        vocab: [
          { w: "key", pos: "n.", ipa: "/kiː/", zh: "钥匙" },
          { w: "lost", pos: "adj.", ipa: "/lɔːst/", zh: "丢失的" },
          { w: "under", pos: "prep.", ipa: "/ˈʌndər/", zh: "在……下面" },
          { w: "inside", pos: "prep.", ipa: "/ˌɪnˈsaɪd/", zh: "在……里面" },
          { w: "remember", pos: "v.", ipa: "/rɪˈmembər/", zh: "记得；想起" },
          { w: "bench", pos: "n.", ipa: "/bentʃ/", zh: "长椅" },
          { w: "sunset", pos: "n.", ipa: "/ˈsʌnset/", zh: "日落" },
          { w: "hold", pos: "v.", ipa: "/hoʊld/", zh: "拿着；举起" },
          { w: "smile", pos: "v.", ipa: "/smaɪl/", zh: "微笑" },
          { w: "warm", pos: "adj.", ipa: "/wɔːrm/", zh: "温暖的" },
          { w: "wind", pos: "n.", ipa: "/wɪnd/", zh: "风" }
        ],
        grammar: [
          { point: "一般过去时", desc: "描述过去发生的动作，动词用过去式：found、looked、ran、smiled。", ex: "She looked under the desk." },
          { point: "过去进行时", desc: "was / were + doing，表示过去某一时刻正在发生的事。", ex: "The sun was setting." },
          { point: "直接引语", desc: "引用原话时用引号，问句保持原语序，句末用问号。", ex: "“Is this yours?” the girl asked." }
        ],
        paragraphs: [
          { en: "On Friday afternoon, Mia found that her key was gone.", zh: "周五下午，米娅发现自己的钥匙不见了。" },
          { en: "She looked under the desk and inside her bag, but the key was not there.", zh: "她找了桌子下面和书包里面，但钥匙不在那里。" },
          { en: "Then she remembered the old bench in the park.", zh: "然后她想起了公园里那条旧长椅。" },
          { en: "She ran to the park. The sun was setting, and a little girl was sitting on the bench.", zh: "她跑到公园。太阳正在落山，一个小女孩坐在长椅上。" },
          { en: "“Is this yours?” the girl asked, holding up the key.", zh: "“这是你的吗？”女孩举起钥匙问。" },
          { en: "Mia smiled and said thank you. On her way home, she felt the warm evening wind.", zh: "米娅笑了，说了谢谢。回家的路上，她感受着温暖的晚风。" }
        ]
      },
      sentences: [
        { en: "On Friday afternoon, Mia found that her key was gone.", zh: "周五下午，米娅发现自己的钥匙不见了。" },
        { en: "She looked under the desk and inside her bag, but the key was not there.", zh: "她找了桌子下面和书包里面，但钥匙不在那里。" },
        { en: "Then she remembered the old bench in the park.", zh: "然后她想起了公园里那条旧长椅。" },
        { en: "She ran to the park. The sun was setting, and a little girl was sitting on the bench.", zh: "她跑到公园。太阳正在落山，一个小女孩坐在长椅上。" },
        { en: "“Is this yours?” the girl asked, holding up the key.", zh: "“这是你的吗？”女孩举起钥匙问。" },
        { en: "Mia smiled and said thank you. On her way home, she felt the warm evening wind.", zh: "米娅笑了，说了谢谢。回家的路上，她感受着温暖的晚风。" }
      ]
    }),

    course({
      id: "c22",
      title: "A Rainy Saturday",
      subtitle: "一个下雨的星期六",
      tag: "故事 A1",
      level: "beginner",
      tone: "blue",
      cover: "linear-gradient(135deg,#A8C8F5,#3E7BD6)",
      scene: "desk",
      palette: "blue",
      category: "story",
      type: "story",
      intro: "雨天不能踢球，利奥只好待在家里。姐姐翻出一盒旧照片，一个普通的下午慢慢变得温暖起来。",
      outline: [
        { title: "雨下个不停", desc: "不能踢球、坐在窗边看雨", from: 0, to: 3 },
        { title: "照片与放晴", desc: "旧照片、笑声、下午踩水坑", from: 3, to: 6 }
      ],
      story: {
        levelCode: "A1",
        levelLabel: "入门",
        minutes: 3,
        vocab: [
          { w: "rain", pos: "v.", ipa: "/reɪn/", zh: "下雨" },
          { w: "wet", pos: "adj.", ipa: "/wet/", zh: "湿的" },
          { w: "ground", pos: "n.", ipa: "/ɡraʊnd/", zh: "地面；场地" },
          { w: "window", pos: "n.", ipa: "/ˈwɪndoʊ/", zh: "窗户" },
          { w: "photo", pos: "n.", ipa: "/ˈfoʊtoʊ/", zh: "照片" },
          { w: "laugh", pos: "v.", ipa: "/læf/", zh: "笑" },
          { w: "hairstyle", pos: "n.", ipa: "/ˈherstaɪl/", zh: "发型" },
          { w: "clear", pos: "v.", ipa: "/klɪr/", zh: "放晴；变清澈" },
          { w: "puddle", pos: "n.", ipa: "/ˈpʌdl/", zh: "水坑" },
          { w: "jump", pos: "v.", ipa: "/dʒʌmp/", zh: "跳" }
        ],
        grammar: [
          { point: "过去进行时", desc: "was / were + doing，描述过去某个时间正在持续的动作。", ex: "It was raining hard on Saturday morning." },
          { point: "but 转折", desc: "前后两个分句意思相反时，用 but 连接。", ex: "Leo wanted to play football, but the ground was wet." },
          { point: "一般过去时连用", desc: "按时间顺序讲述过去的事，动词依次用过去式。", ex: "They looked at the photos and laughed." }
        ],
        paragraphs: [
          { en: "It was raining hard on Saturday morning.", zh: "周六早上，雨下得很大。" },
          { en: "Leo wanted to play football, but the ground was wet.", zh: "利奥想去踢足球，但场地是湿的。" },
          { en: "He sat by the window and watched the rain.", zh: "他坐在窗边看雨。" },
          { en: "Then his sister brought out a big box of old photos.", zh: "然后他姐姐拿出一大盒旧照片。" },
          { en: "They looked at the photos and laughed at their funny hairstyles.", zh: "他们看照片，笑他们好笑的发型。" },
          { en: "In the afternoon, the sky cleared. They went outside and jumped in the puddles.", zh: "下午，天空放晴了。他们跑到外面踩水坑。" }
        ]
      },
      sentences: [
        { en: "It was raining hard on Saturday morning.", zh: "周六早上，雨下得很大。" },
        { en: "Leo wanted to play football, but the ground was wet.", zh: "利奥想去踢足球，但场地是湿的。" },
        { en: "He sat by the window and watched the rain.", zh: "他坐在窗边看雨。" },
        { en: "Then his sister brought out a big box of old photos.", zh: "然后他姐姐拿出一大盒旧照片。" },
        { en: "They looked at the photos and laughed at their funny hairstyles.", zh: "他们看照片，笑他们好笑的发型。" },
        { en: "In the afternoon, the sky cleared. They went outside and jumped in the puddles.", zh: "下午，天空放晴了。他们跑到外面踩水坑。" }
      ]
    }),

    course({
      id: "c23",
      title: "The Little Bookshop",
      subtitle: "格林街尽头的小书店",
      tag: "故事 A2",
      level: "intermediate",
      tone: "amber",
      cover: "linear-gradient(135deg,#EBD5AE,#B5823C)",
      scene: "library",
      palette: "amber",
      category: "story",
      type: "story",
      intro: "格林街尽头有一家很少有人注意的小书店。一个想找星星书的女孩走进去，带走了一本改变她整个夏天的旧书。",
      outline: [
        { title: "小书店与陈先生", desc: "不起眼的店、熟悉每本书的店主", from: 0, to: 3 },
        { title: "一本旧书", desc: "蓝封面的书、整夜阅读、画回来的天空", from: 3, to: 7 }
      ],
      story: {
        levelCode: "A2",
        levelLabel: "初级",
        minutes: 4,
        vocab: [
          { w: "bookshop", pos: "n.", ipa: "/ˈbʊkʃɑːp/", zh: "书店" },
          { w: "notice", pos: "v.", ipa: "/ˈnoʊtɪs/", zh: "注意到" },
          { w: "owner", pos: "n.", ipa: "/ˈoʊnər/", zh: "店主" },
          { w: "shelf", pos: "n.", ipa: "/ʃelf/", zh: "书架" },
          { w: "cover", pos: "n.", ipa: "/ˈkʌvər/", zh: "封面" },
          { w: "change", pos: "v.", ipa: "/tʃeɪndʒ/", zh: "改变" },
          { w: "whole", pos: "adj.", ipa: "/hoʊl/", zh: "整个的" },
          { w: "drawing", pos: "n.", ipa: "/ˈdrɔːɪŋ/", zh: "画；图画" },
          { w: "empty", pos: "adj.", ipa: "/ˈempti/", zh: "空的" }
        ],
        grammar: [
          { point: "定语从句", desc: "that / which 引导的从句修饰前面的名词，紧跟先行词。", ex: "a small bookshop that few people noticed" },
          { point: "一般过去时", desc: "讲述过去发生的故事，主句动词用过去式。", ex: "Mr. Chen smiled and took out an old book." },
          { point: "直接引语", desc: "引用人物原话，用引号包住完整句子。", ex: "“This book changed my life,” he said." }
        ],
        paragraphs: [
          { en: "At the end of Green Street, there was a small bookshop that few people noticed.", zh: "在格林街的尽头，有一家很少有人注意的小书店。" },
          { en: "The owner, Mr. Chen, knew every book on his shelves.", zh: "店主陈先生熟悉书架上的每一本书。" },
          { en: "One day, a girl came in and asked for a book about stars.", zh: "一天，一个女孩走进来，想要一本关于星星的书。" },
          { en: "Mr. Chen smiled and took out an old book with a blue cover.", zh: "陈先生笑了笑，拿出一本蓝色封面的旧书。" },
          { en: "“This book changed my life when I was young,” he said.", zh: "“这本书在我年轻时改变了我的人生，”他说。" },
          { en: "The girl read it all night and came back the next week with a drawing of the sky.", zh: "女孩读了一整夜，第二周带着一幅天空的画回来了。" },
          { en: "From then on, the little bookshop was never empty again.", zh: "从那以后，小书店再也不空荡了。" }
        ]
      },
      sentences: [
        { en: "At the end of Green Street, there was a small bookshop that few people noticed.", zh: "在格林街的尽头，有一家很少有人注意的小书店。" },
        { en: "The owner, Mr. Chen, knew every book on his shelves.", zh: "店主陈先生熟悉书架上的每一本书。" },
        { en: "One day, a girl came in and asked for a book about stars.", zh: "一天，一个女孩走进来，想要一本关于星星的书。" },
        { en: "Mr. Chen smiled and took out an old book with a blue cover.", zh: "陈先生笑了笑，拿出一本蓝色封面的旧书。" },
        { en: "“This book changed my life when I was young,” he said.", zh: "“这本书在我年轻时改变了我的人生，”他说。" },
        { en: "The girl read it all night and came back the next week with a drawing of the sky.", zh: "女孩读了一整夜，第二周带着一幅天空的画回来了。" },
        { en: "From then on, the little bookshop was never empty again.", zh: "从那以后，小书店再也不空荡了。" }
      ]
    }),

    course({
      id: "c24",
      title: "Grandma's Garden",
      subtitle: "奶奶的花园",
      tag: "故事 A2",
      level: "intermediate",
      tone: "mint",
      cover: "linear-gradient(135deg,#B8ECD9,#2FAE86)",
      scene: "garden",
      palette: "mint",
      category: "story",
      type: "story",
      intro: "奶奶每天对着西红柿说话。她说植物能感受到关心，就像人一样。夏天，我们一起摘西红柿、做汤，厨房里全是阳光的味道。",
      outline: [
        { title: "会说话的花园", desc: "浇水、轻声说话、我问为什么", from: 0, to: 4 },
        { title: "夏天的汤", desc: "一起摘西红柿、做汤、阳光的味道", from: 4, to: 6 }
      ],
      story: {
        levelCode: "A2",
        levelLabel: "初级",
        minutes: 3,
        vocab: [
          { w: "garden", pos: "n.", ipa: "/ˈɡɑːrdn/", zh: "花园" },
          { w: "tomato", pos: "n.", ipa: "/təˈmeɪtoʊ/", zh: "西红柿" },
          { w: "water", pos: "v.", ipa: "/ˈwɔːtər/", zh: "浇水" },
          { w: "softly", pos: "adv.", ipa: "/ˈsɔːftli/", zh: "轻柔地" },
          { w: "plant", pos: "n.", ipa: "/plænt/", zh: "植物" },
          { w: "care", pos: "n.", ipa: "/ker/", zh: "关心；照料" },
          { w: "pick", pos: "v.", ipa: "/pɪk/", zh: "采摘" },
          { w: "soup", pos: "n.", ipa: "/suːp/", zh: "汤" },
          { w: "taste", pos: "v.", ipa: "/teɪst/", zh: "尝起来" },
          { w: "sunshine", pos: "n.", ipa: "/ˈsʌnʃaɪn/", zh: "阳光" }
        ],
        grammar: [
          { point: "一般现在时三单", desc: "主语是第三人称单数时，动词加 -s / -es。", ex: "She waters the tomatoes and talks to them." },
          { point: "宾语从句", desc: "动词后接 that / why 等引导的完整句子作宾语。", ex: "She said that plants could feel care." },
          { point: "like 作介词", desc: "just like people 中 like 是介词，意思是「像」。", ex: "Plants could feel care, just like people." }
        ],
        paragraphs: [
          { en: "My grandmother keeps a small garden behind her house.", zh: "我奶奶在房子后面有一个小花园。" },
          { en: "Every morning, she waters the tomatoes and talks to them softly.", zh: "每天早上，她给西红柿浇水，轻声和它们说话。" },
          { en: "I asked her why she talked to plants.", zh: "我问她为什么和植物说话。" },
          { en: "She said that plants could feel care, just like people.", zh: "她说植物能感受到关心，就像人一样。" },
          { en: "In summer, we pick the red tomatoes together and make soup.", zh: "夏天，我们一起摘红西红柿做汤。" },
          { en: "The soup tastes sweet, and the kitchen smells like sunshine.", zh: "汤尝起来很甜，厨房闻起来像阳光。" }
        ]
      },
      sentences: [
        { en: "My grandmother keeps a small garden behind her house.", zh: "我奶奶在房子后面有一个小花园。" },
        { en: "Every morning, she waters the tomatoes and talks to them softly.", zh: "每天早上，她给西红柿浇水，轻声和它们说话。" },
        { en: "I asked her why she talked to plants.", zh: "我问她为什么和植物说话。" },
        { en: "She said that plants could feel care, just like people.", zh: "她说植物能感受到关心，就像人一样。" },
        { en: "In summer, we pick the red tomatoes together and make soup.", zh: "夏天，我们一起摘红西红柿做汤。" },
        { en: "The soup tastes sweet, and the kitchen smells like sunshine.", zh: "汤尝起来很甜，厨房闻起来像阳光。" }
      ]
    }),

    course({
      id: "c25",
      title: "The Midnight Train",
      subtitle: "午夜列车",
      tag: "故事 B1",
      level: "advanced",
      tone: "violet",
      cover: "linear-gradient(135deg,#B9B0E8,#5B4AA8)",
      scene: "night",
      palette: "indigo",
      category: "story",
      type: "story",
      intro: "午夜的最后一班车上只有三个人。一个年轻人攥着一封从未打开的信，一位老妇人织着红围巾。有些温暖，会在最安静的时刻到来。",
      outline: [
        { title: "三个人的车厢", desc: "午夜列车、未拆的信、红围巾", from: 0, to: 4 },
        { title: "围巾与信", desc: "不知道家在哪、围巾、终于拆信", from: 4, to: 7 }
      ],
      story: {
        levelCode: "B1",
        levelLabel: "中级",
        minutes: 5,
        vocab: [
          { w: "midnight", pos: "n.", ipa: "/ˈmɪdnaɪt/", zh: "午夜" },
          { w: "carriage", pos: "n.", ipa: "/ˈkærɪdʒ/", zh: "车厢" },
          { w: "letter", pos: "n.", ipa: "/ˈletər/", zh: "信" },
          { w: "knit", pos: "v.", ipa: "/nɪt/", zh: "编织" },
          { w: "scarf", pos: "n.", ipa: "/skɑːrf/", zh: "围巾" },
          { w: "gently", pos: "adv.", ipa: "/ˈdʒentli/", zh: "温和地；轻轻地" },
          { w: "shake", pos: "v.", ipa: "/ʃeɪk/", zh: "摇动" },
          { w: "sure", pos: "adj.", ipa: "/ʃʊr/", zh: "确定的" },
          { w: "warm", pos: "adj.", ipa: "/wɔːrm/", zh: "温暖的" },
          { w: "until", pos: "conj.", ipa: "/ənˈtɪl/", zh: "直到" }
        ],
        grammar: [
          { point: "过去完成时", desc: "had + 过去分词，表示在过去某个时间之前已经完成的动作。", ex: "a letter that he had never opened" },
          { point: "间接引语", desc: "转述别人的话时用 said that，人称和时态相应变化。", ex: "He said that he was not sure where home was." },
          { point: "until 状语从句", desc: "until 表示「直到……为止」，后面接完整句子。", ex: "It will keep you warm until you find it." }
        ],
        paragraphs: [
          { en: "The last train left the station at midnight, and only three people were in the carriage.", zh: "最后一班火车午夜离站，车厢里只有三个人。" },
          { en: "A young man sat by the window, holding a letter that he had never opened.", zh: "一个年轻人坐在窗边，手里拿着一封他从未打开的信。" },
          { en: "Across from him, an old woman was knitting a red scarf.", zh: "他对面，一位老妇人正在织一条红围巾。" },
          { en: "“Are you going home?” she asked gently.", zh: "“你是回家吗？”她轻声问。" },
          { en: "The young man shook his head and said that he was not sure where home was.", zh: "年轻人摇摇头，说他不知道家在哪里。" },
          { en: "The old woman smiled and gave him the scarf. “Then keep this. It will keep you warm until you find it.”", zh: "老妇人笑了，把围巾递给他。“那就拿着这个。它会让你暖和，直到你找到家。”" },
          { en: "When the train stopped, the young man opened the letter at last.", zh: "火车停下时，年轻人终于打开了那封信。" }
        ]
      },
      sentences: [
        { en: "The last train left the station at midnight, and only three people were in the carriage.", zh: "最后一班火车午夜离站，车厢里只有三个人。" },
        { en: "A young man sat by the window, holding a letter that he had never opened.", zh: "一个年轻人坐在窗边，手里拿着一封他从未打开的信。" },
        { en: "Across from him, an old woman was knitting a red scarf.", zh: "他对面，一位老妇人正在织一条红围巾。" },
        { en: "“Are you going home?” she asked gently.", zh: "“你是回家吗？”她轻声问。" },
        { en: "The young man shook his head and said that he was not sure where home was.", zh: "年轻人摇摇头，说他不知道家在哪里。" },
        { en: "The old woman smiled and gave him the scarf. “Then keep this. It will keep you warm until you find it.”", zh: "老妇人笑了，把围巾递给他。“那就拿着这个。它会让你暖和，直到你找到家。”" },
        { en: "When the train stopped, the young man opened the letter at last.", zh: "火车停下时，年轻人终于打开了那封信。" }
      ]
    }),

    course({
      id: "c26",
      title: "The Boy Who Drew Stars",
      subtitle: "画星星的男孩",
      tag: "故事 B1",
      level: "advanced",
      tone: "slate",
      cover: "linear-gradient(135deg,#C9D3E6,#5E6E8C)",
      scene: "mountains",
      palette: "violet",
      category: "story",
      type: "story",
      intro: "城市灯光太亮，埃文从没见过真正的星星，只能在墙上画。搬到山里后，他终于看见了整片星空，却把笔记本放下了。",
      outline: [
        { title: "墙上的星星", desc: "城市、画星星、从没见过真星星", from: 0, to: 3 },
        { title: "山里的星空", desc: "搬家、抬头、满天星星、放下笔记本", from: 3, to: 7 }
      ],
      story: {
        levelCode: "B1",
        levelLabel: "中级",
        minutes: 5,
        vocab: [
          { w: "draw", pos: "v.", ipa: "/drɔː/", zh: "画" },
          { w: "star", pos: "n.", ipa: "/stɑːr/", zh: "星星" },
          { w: "bright", pos: "adj.", ipa: "/braɪt/", zh: "明亮的" },
          { w: "village", pos: "n.", ipa: "/ˈvɪlɪdʒ/", zh: "村庄" },
          { w: "mountain", pos: "n.", ipa: "/ˈmaʊntn/", zh: "山" },
          { w: "clear", pos: "adj.", ipa: "/klɪr/", zh: "晴朗的" },
          { w: "full", pos: "adj.", ipa: "/fʊl/", zh: "满的" },
          { w: "notebook", pos: "n.", ipa: "/ˈnoʊtbʊk/", zh: "笔记本" },
          { w: "heart", pos: "n.", ipa: "/hɑːrt/", zh: "心" },
          { w: "paper", pos: "n.", ipa: "/ˈpeɪpər/", zh: "纸" }
        ],
        grammar: [
          { point: "过去完成时", desc: "had + 过去分词，表示「过去的过去」。", ex: "more than he had ever drawn" },
          { point: "because 原因状语从句", desc: "because 引导原因，后面接完整句子。", ex: "He had never seen a real star because the city lights were too bright." },
          { point: "比较级", desc: "more than 表示「比……更多」，用于比较数量。", ex: "more than he had ever drawn" },
          { point: "插入语", desc: "he thought 插在句子中间，表示「他想」，不影响句子结构。", ex: "Some things, he thought, were better kept in his heart." }
        ],
        paragraphs: [
          { en: "Every night, a boy named Evan drew stars on the wall of his room.", zh: "每天晚上，一个叫埃文的男孩在房间墙上画星星。" },
          { en: "He had never seen a real star because the city lights were too bright.", zh: "他从未见过真正的星星，因为城市灯光太亮。" },
          { en: "One winter, his family moved to a small village in the mountains.", zh: "有一年冬天，他家搬到了山里的小村庄。" },
          { en: "On the first clear night, Evan stood outside and looked up.", zh: "第一个晴朗的夜晚，埃文站在外面抬头看。" },
          { en: "The sky was full of stars, more than he had ever drawn.", zh: "天空布满星星，比他画过的还要多。" },
          { en: "He ran inside to get his notebook, but then he stopped.", zh: "他跑进屋去拿笔记本，却又停住了。" },
          { en: "Some things, he thought, were better kept in his heart than on paper.", zh: "他想，有些东西留在心里比画在纸上更好。" }
        ]
      },
      sentences: [
        { en: "Every night, a boy named Evan drew stars on the wall of his room.", zh: "每天晚上，一个叫埃文的男孩在房间墙上画星星。" },
        { en: "He had never seen a real star because the city lights were too bright.", zh: "他从未见过真正的星星，因为城市灯光太亮。" },
        { en: "One winter, his family moved to a small village in the mountains.", zh: "有一年冬天，他家搬到了山里的小村庄。" },
        { en: "On the first clear night, Evan stood outside and looked up.", zh: "第一个晴朗的夜晚，埃文站在外面抬头看。" },
        { en: "The sky was full of stars, more than he had ever drawn.", zh: "天空布满星星，比他画过的还要多。" },
        { en: "He ran inside to get his notebook, but then he stopped.", zh: "他跑进屋去拿笔记本，却又停住了。" },
        { en: "Some things, he thought, were better kept in his heart than on paper.", zh: "他想，有些东西留在心里比画在纸上更好。" }
      ]
    })
  ];

  window.SEED.courses = C.concat(extra);
})();
