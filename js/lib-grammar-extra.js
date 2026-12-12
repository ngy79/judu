/* ===========================================================
   句读 · lib-grammar-extra — 语法专项扩充
   时态 / 从句 / 非谓语与被动
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "gr-tense",
      title: "时态综合 · 一门课理清",
      subtitle: "3 个单元 · 四大时态、完成时、易错点",
      tag: "语法专项",
      level: "intermediate",
      tone: "blue",
      scene: "desk",
      palette: "blue",
      category: "grammar",
      intro: "同样是“上学”，goes、went、is going、has gone 到底差在哪？用同一组场景横向对比，时态就不再是靠背的规则。",
      units: [
        {
          title: "Unit 1 四大基本时态",
          desc: "同一件事的四种说法",
          lines: [
            ["She goes to school by bike every day.", "她每天骑车上学。"],
            ["She went to school by bike yesterday.", "她昨天骑车上学。"],
            ["She is going to school by bike now.", "她现在正骑车上学。"],
            ["She has gone to school by bike.", "她已经骑车上学去了。"],
            ["I have already finished my homework.", "我已经完成作业了。"],
            ["I finished my homework two hours ago.", "我两小时前完成了作业。"],
            ["They were watching TV when I called.", "我打电话时他们正在看电视。"],
            ["He will be a doctor in the future.", "他将来会成为一名医生。"],
            ["We are having an English class at the moment.", "此刻我们正在上英语课。"],
            ["It has been raining since this morning.", "从今天早上起一直在下雨。"]
          ]
        },
        {
          title: "Unit 2 完成时与过去完成",
          desc: "since / for / by the time",
          lines: [
            ["I have lived here since I was born.", "我从出生起就住在这里。"],
            ["He has worked in the factory for five years.", "他在工厂工作五年了。"],
            ["By the time we arrived, the film had begun.", "我们到达时，电影已经开始了。"],
            ["She had never seen the sea before last summer.", "去年夏天之前她从未见过大海。"],
            ["This is the most interesting book I have ever read.", "这是我读过的最有趣的书。"],
            ["It was the first time that he had spoken in public.", "那是他第一次公开发言。"],
            ["I haven't seen him since last month.", "从上个月起我就没见过他。"],
            ["The train had left when we got to the station.", "我们到车站时火车已经开走了。"]
          ]
        },
        {
          title: "Unit 3 时态易错点",
          desc: "主将从现、进行时与客观真理",
          lines: [
            ["When I got home, my mother was cooking.", "我到家时，妈妈正在做饭。"],
            ["While she was reading, the phone rang.", "她看书时电话响了。"],
            ["I will tell him the news as soon as he comes back.", "他一回来我就告诉他这个消息。"],
            ["If you don't hurry, you will miss the bus.", "如果你不快点，就会错过公交车。"],
            ["Look! The children are playing football.", "看！孩子们正在踢足球。"],
            ["Listen! Someone is knocking at the door.", "听！有人在敲门。"],
            ["He usually gets up early, but this morning he got up late.", "他通常早起，但今天早上起晚了。"],
            ["The earth moves around the sun.", "地球绕着太阳转。"]
          ]
        }
      ]
    },

    {
      id: "gr-clause",
      title: "从句综合 · 一门课理清",
      subtitle: "3 个单元 · 定语、名词性、状语从句",
      tag: "语法专项",
      level: "advanced",
      tone: "violet",
      scene: "library",
      palette: "violet",
      category: "grammar",
      intro: "定语从句、名词性从句、状语从句，三大从句其实各有“位置感”。这门课用 24 个完整句，把关系词和连接词放进真实语境。",
      units: [
        {
          title: "Unit 1 定语从句",
          desc: "who / which / where / when",
          lines: [
            ["The man who is talking to my father is a doctor.", "正在和我爸爸说话的人是一位医生。"],
            ["This is the house where I was born.", "这就是我出生的房子。"],
            ["I still remember the day when we first met.", "我仍记得我们第一次见面的那一天。"],
            ["The book which you lent me is very interesting.", "你借给我的那本书很有趣。"],
            ["He is the only person that can solve the problem.", "他是唯一能解决这个问题的人。"],
            ["The reason why he was late is unknown.", "他迟到的原因还不清楚。"],
            ["Those who work hard will succeed.", "努力的人会成功。"],
            ["This is the best film that has ever been made.", "这是有史以来最好的电影。"]
          ]
        },
        {
          title: "Unit 2 名词性从句",
          desc: "主语、宾语、表语、同位语",
          lines: [
            ["What he said made us laugh.", "他说的话让我们笑了。"],
            ["I don't know whether he will come or not.", "我不知道他会不会来。"],
            ["The question is who will take charge of the project.", "问题是谁会负责这个项目。"],
            ["It is believed that exercise is good for health.", "人们相信锻炼有益健康。"],
            ["He asked me where I had bought the book.", "他问我在哪里买的这本书。"],
            ["That she passed the exam made her parents happy.", "她通过考试让父母很高兴。"],
            ["Whatever you do, do it well.", "无论你做什么，都要做好。"],
            ["I have no idea when the meeting will start.", "我不知道会议何时开始。"]
          ]
        },
        {
          title: "Unit 3 状语从句",
          desc: "时间、条件、让步与目的",
          lines: [
            ["Although it was raining, they went on playing.", "虽然下雨，他们仍继续玩。"],
            ["If I were you, I would accept the offer.", "如果我是你，我会接受这个提议。"],
            ["So that we can catch the early bus, we got up at five.", "为了赶上早班车，我们五点就起床了。"],
            ["She spoke slowly in order that everyone could understand her.", "她慢慢地说，以便每个人都能听懂。"],
            ["No matter where you go, remember to write to me.", "无论你去哪里，记得给我写信。"],
            ["Even if it takes years, we must not give up.", "即使需要数年，我们也不能放弃。"],
            ["Once you start, you should never stop.", "一旦开始，你就不应停止。"],
            ["As long as you try, you will improve.", "只要你尝试，就会有进步。"]
          ]
        }
      ]
    },

    {
      id: "gr-verb",
      title: "非谓语与被动 · 一门课理清",
      subtitle: "2 个单元 · to do / doing / done 与被动语态",
      tag: "语法专项",
      level: "advanced",
      tone: "slate",
      scene: "classroom",
      palette: "slate",
      category: "grammar",
      intro: "非谓语和被动是高中语法的两座山。这一课不堆术语，只用 16 个句子让你感受 to do、doing、done 的分工，以及被动语态怎么用。",
      units: [
        {
          title: "Unit 1 非谓语动词",
          desc: "不定式、动名词与分词",
          lines: [
            ["I enjoy listening to music after school.", "我放学后喜欢听音乐。"],
            ["She wants to become a scientist.", "她想成为一名科学家。"],
            ["The boy standing there is my cousin.", "站在那里的男孩是我表弟。"],
            ["Having finished his homework, he went out to play.", "完成作业后，他出去玩。"],
            ["The teacher asked us to keep quiet.", "老师让我们保持安静。"],
            ["It is important to keep a regular schedule.", "保持规律作息很重要。"],
            ["I saw him crossing the road.", "我看见他正在过马路。"],
            ["Given more time, we can do it better.", "如果给更多时间，我们能做得更好。"]
          ]
        },
        {
          title: "Unit 2 被动语态",
          desc: "各时态的被动与固定搭配",
          lines: [
            ["The bridge was built in 1998.", "这座桥建于 1998 年。"],
            ["English is spoken all over the world.", "全世界都说英语。"],
            ["The homework must be finished before dinner.", "作业必须在晚饭前完成。"],
            ["The meeting is being held in the hall.", "会议正在大厅举行。"],
            ["He was seen to enter the building.", "有人看见他进了大楼。"],
            ["The problem has been solved.", "问题已经解决了。"],
            ["The old man should be taken care of.", "这位老人应该受到照顾。"],
            ["The plan is considered very useful.", "这个计划被认为非常有用。"]
          ]
        }
      ]
    }
  ]);
})();
