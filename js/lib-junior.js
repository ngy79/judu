/* ===========================================================
   句读 · lib-junior — 初中课本（七年级到九年级）
   每册 4 个单元，每单元 8 句
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "j7a",
      title: "七年级上册 · 入学课本",
      subtitle: "Unit 1–4 · 介绍、家人、文具、方位",
      tag: "初中课本",
      level: "beginner",
      tone: "mint",
      scene: "classroom",
      palette: "mint",
      category: "junior",
      intro: "初中第一册，先把名字、家人、自己的东西和它们在哪儿说清楚。名词所有格、this/these、where 问句都在这里打底。",
      units: [
        {
          title: "Unit 1 My name's Gina",
          desc: "姓名、电话与拼写",
          lines: [
            ["Good morning, class!", "同学们，早上好！"],
            ["What's your name? My name's Gina.", "你叫什么名字？我叫吉娜。"],
            ["Nice to meet you, Gina.", "很高兴见到你，吉娜。"],
            ["What's your phone number?", "你的电话号码是多少？"],
            ["It's 281-9176.", "是 281-9176。"],
            ["This is my friend, Alan.", "这是我的朋友艾伦。"],
            ["How do you spell it?", "它怎么拼写？"],
            ["G-I-N-A, Gina.", "G-I-N-A，吉娜。"]
          ]
        },
        {
          title: "Unit 2 This is my sister",
          desc: "家庭成员介绍",
          lines: [
            ["This is my sister, Kate.", "这是我妹妹凯特。"],
            ["These are my parents.", "这是我的父母。"],
            ["Those are my grandparents.", "那些是我的祖父母。"],
            ["Who's she? She's my aunt.", "她是谁？她是我姑姑。"],
            ["Is this your brother?", "这是你哥哥吗？"],
            ["Yes, he is. His name is Tom.", "是的，他叫汤姆。"],
            ["Here is a photo of my family.", "这是我的一张全家福。"],
            ["Thanks for the photo.", "谢谢你的照片。"]
          ]
        },
        {
          title: "Unit 3 Is this your pencil?",
          desc: "文具、归属与拼写",
          lines: [
            ["Is this your pencil?", "这是你的铅笔吗？"],
            ["Yes, it is. It's mine.", "是的，它是我的。"],
            ["What's this in English?", "这个用英语怎么说？"],
            ["It's an eraser.", "是一块橡皮。"],
            ["How do you spell dictionary?", "dictionary 怎么拼写？"],
            ["Excuse me, is that your schoolbag?", "打扰一下，那是你的书包吗？"],
            ["No, it isn't. Mine is black.", "不，不是。我的是黑色的。"],
            ["Please call me at 495-3539.", "请打 495-3539 找我。"]
          ]
        },
        {
          title: "Unit 4 Where's my schoolbag?",
          desc: "家具与方位介词",
          lines: [
            ["Where's my schoolbag?", "我的书包在哪里？"],
            ["It's under the desk.", "在桌子下面。"],
            ["Where are my keys?", "我的钥匙在哪里？"],
            ["They're on the sofa.", "在沙发上。"],
            ["Is the clock on the wall?", "钟在墙上吗？"],
            ["Yes, it is.", "是的。"],
            ["I need my English book and my ruler.", "我需要我的英语书和尺子。"],
            ["Take your things with you.", "把你的东西带上。"]
          ]
        }
      ]
    },

    {
      id: "j7b",
      title: "七年级下册 · 校园课本",
      subtitle: "Unit 1–4 · 社团、作息、交通、校规",
      tag: "初中课本",
      level: "beginner",
      tone: "mint",
      scene: "sunrise",
      palette: "mint",
      category: "junior",
      intro: "能做什么、几点做什么、怎么上学、什么不能做——四个单元都是初中听力与写作的高频场景。情态动词 can 和祈使句在这一册反复出现。",
      units: [
        {
          title: "Unit 1 Can you play the guitar?",
          desc: "能力与社团",
          lines: [
            ["Can you play the guitar?", "你会弹吉他吗？"],
            ["Yes, I can, but I can't sing well.", "会，但我唱得不好。"],
            ["What club do you want to join?", "你想加入什么社团？"],
            ["I want to join the chess club.", "我想加入象棋社。"],
            ["She can speak English and Chinese.", "她会说英语和汉语。"],
            ["Can he swim? No, he can't.", "他会游泳吗？不会。"],
            ["We need help at the old people's home.", "养老院需要帮助。"],
            ["You can call us at 555-3721.", "你可以打 555-3721 联系我们。"]
          ]
        },
        {
          title: "Unit 2 What time do you go to school?",
          desc: "作息时间与频度",
          lines: [
            ["What time do you usually get up?", "你通常几点起床？"],
            ["I usually get up at six thirty.", "我通常六点半起床。"],
            ["He goes to school at seven.", "他七点去上学。"],
            ["When do you have breakfast?", "你什么时候吃早饭？"],
            ["I have breakfast at seven fifteen.", "我七点一刻吃早饭。"],
            ["She does her homework after dinner.", "她晚饭后做作业。"],
            ["Don't be late for class.", "上课不要迟到。"],
            ["That's a healthy habit.", "那是个健康的习惯。"]
          ]
        },
        {
          title: "Unit 3 How do you get to school?",
          desc: "交通方式与距离",
          lines: [
            ["How do you get to school?", "你怎么去学校？"],
            ["I ride my bike to school.", "我骑自行车去学校。"],
            ["How long does it take?", "要花多长时间？"],
            ["It takes about twenty minutes.", "大约二十分钟。"],
            ["How far is it from your home to school?", "从你家到学校有多远？"],
            ["It's about three kilometres.", "大约三公里。"],
            ["Many students take the bus in the city.", "城里很多学生坐公交。"],
            ["Crossing the river by boat is not easy.", "坐船过河并不容易。"]
          ]
        },
        {
          title: "Unit 4 Don't eat in class",
          desc: "校规与祈使句",
          lines: [
            ["Don't eat in class.", "不要在课上吃东西。"],
            ["We must wear school uniforms on Monday.", "周一我们必须穿校服。"],
            ["Can we listen to music in the classroom?", "我们能在教室里听音乐吗？"],
            ["No, we can't.", "不行。"],
            ["We have to be quiet in the library.", "在图书馆我们必须安静。"],
            ["Don't run in the hallways.", "不要在走廊里跑。"],
            ["What are the rules at your school?", "你们学校有什么规定？"],
            ["I think some rules are helpful.", "我觉得有些规定是有帮助的。"]
          ]
        }
      ]
    },

    {
      id: "j8a",
      title: "八年级上册 · 成长课本",
      subtitle: "Unit 1–4 · 假期、习惯、比较、最佳选择",
      tag: "初中课本",
      level: "intermediate",
      tone: "blue",
      scene: "mountains",
      palette: "blue",
      category: "junior",
      intro: "八年级上册的重点就三件事：过去时讲假期、频度副词讲习惯、比较级最高级讲选择。32 句全部围绕这三块，听写一遍等于把语法复习一遍。",
      units: [
        {
          title: "Unit 1 Where did you go on vacation?",
          desc: "假期经历与过去时",
          lines: [
            ["Where did you go on vacation?", "你去哪里度假了？"],
            ["I went to the mountains with my family.", "我和家人去了山里。"],
            ["Did you do anything special there?", "你在那里做了什么特别的事吗？"],
            ["We climbed the mountain and took photos.", "我们爬山、拍照。"],
            ["How was the weather?", "天气怎么样？"],
            ["It was sunny and warm.", "阳光明媚，很暖和。"],
            ["Everything was wonderful.", "一切都棒极了。"],
            ["Nothing is better than a trip with family.", "没有什么比和家人旅行更好了。"]
          ]
        },
        {
          title: "Unit 2 How often do you exercise?",
          desc: "频度副词与健康习惯",
          lines: [
            ["How often do you exercise?", "你多久锻炼一次？"],
            ["I exercise three times a week.", "我一周锻炼三次。"],
            ["She hardly ever eats junk food.", "她几乎从不吃垃圾食品。"],
            ["My father plays basketball every weekend.", "我爸爸每个周末打篮球。"],
            ["Good habits keep us healthy.", "好习惯让我们保持健康。"],
            ["I usually sleep eight hours a night.", "我通常每晚睡八小时。"],
            ["Watching TV too much is bad for your eyes.", "看电视太多对眼睛不好。"],
            ["Let's run for half an hour every day.", "我们每天跑半小时吧。"]
          ]
        },
        {
          title: "Unit 3 I'm more outgoing than my sister",
          desc: "比较级与朋友",
          lines: [
            ["I'm more outgoing than my sister.", "我比我妹妹更外向。"],
            ["She is taller and quieter than me.", "她比我高，也比我安静。"],
            ["My best friend is good at sports.", "我最好的朋友擅长运动。"],
            ["A true friend reaches for your hand.", "真正的朋友会向你伸出手。"],
            ["Tom works harder than before.", "汤姆比以前更努力。"],
            ["The more exercise you do, the healthier you are.", "锻炼越多，越健康。"],
            ["We are different, but we are still good friends.", "我们不同，但仍是好朋友。"],
            ["Which is more important, talent or hard work?", "天赋和努力哪个更重要？"]
          ]
        },
        {
          title: "Unit 4 What's the best movie theater?",
          desc: "最高级与做选择",
          lines: [
            ["What's the best movie theater in town?", "城里最好的电影院是哪家？"],
            ["I think Sun Cinema has the biggest screens.", "我觉得太阳影院屏幕最大。"],
            ["It's the closest to my home.", "它离我家最近。"],
            ["The service there is the best.", "那里的服务最好。"],
            ["This restaurant is more expensive than that one.", "这家餐厅比那家贵。"],
            ["The food in this shop is the most delicious.", "这家店的食物最好吃。"],
            ["Everyone is the best at something.", "每个人都在某方面最出色。"],
            ["Choose what fits you best.", "选择最适合你的。"]
          ]
        }
      ]
    },

    {
      id: "j8b",
      title: "八年级下册 · 生活课本",
      subtitle: "Unit 1–4 · 健康、志愿、家务、阅读",
      tag: "初中课本",
      level: "intermediate",
      tone: "slate",
      scene: "library",
      palette: "slate",
      category: "junior",
      intro: "从生病看医生到做志愿者、分担家务、聊读过的书，这一册把“生活里的事”变成英语。现在完成时和 could you please 是语法重点。",
      units: [
        {
          title: "Unit 1 What's the matter?",
          desc: "身体不适与建议",
          lines: [
            ["What's the matter with you?", "你怎么了？"],
            ["I have a sore throat and a headache.", "我嗓子疼，还头疼。"],
            ["You should drink more water and rest.", "你应该多喝水、多休息。"],
            ["If you have a fever, go to see a doctor.", "如果发烧，就去看医生。"],
            ["Don't eat too much cold food.", "不要吃太多生冷食物。"],
            ["Take this medicine twice a day.", "这药一天吃两次。"],
            ["I hope you feel better soon.", "希望你快点好起来。"],
            ["Health is more important than anything.", "健康比什么都重要。"]
          ]
        },
        {
          title: "Unit 2 I'll help to clean up the city parks",
          desc: "志愿服务与提议",
          lines: [
            ["I'll help to clean up the city parks.", "我会帮忙清理城市公园。"],
            ["We can volunteer at the old people's home.", "我们可以去养老院做志愿者。"],
            ["She gives up her weekend to help others.", "她放弃周末去帮助别人。"],
            ["Why not join us this Saturday?", "这个周六为什么不加入我们呢？"],
            ["He came up with a good idea.", "他想出了一个好主意。"],
            ["Small actions can make a big difference.", "小小的行动能带来大大的改变。"],
            ["Thank you for caring about our community.", "谢谢你关心我们的社区。"],
            ["Helping others is helping ourselves.", "帮助他人就是帮助自己。"]
          ]
        },
        {
          title: "Unit 3 Could you please clean your room?",
          desc: "请求、许可与家务",
          lines: [
            ["Could you please clean your room?", "你能打扫一下你的房间吗？"],
            ["Sorry, I'm busy with my homework.", "抱歉，我正忙着写作业。"],
            ["Could I borrow your bike?", "我能借你的自行车吗？"],
            ["Yes, you can. But return it before six.", "可以，但六点前还回来。"],
            ["You can't go out until you finish your homework.", "作业写完之前你不能出去。"],
            ["Do your share of the housework.", "做好你那份家务。"],
            ["It's polite to ask before you borrow.", "借东西之前先问是礼貌的。"],
            ["Sharing the housework makes the family better.", "分担家务让家庭更好。"]
          ]
        },
        {
          title: "Unit 4 Have you read Treasure Island yet?",
          desc: "阅读与现在完成时",
          lines: [
            ["Have you read Treasure Island yet?", "你读过《金银岛》吗？"],
            ["Yes, I have. It's an exciting adventure.", "读过，那是个很精彩的冒险故事。"],
            ["I have just finished a book about animals.", "我刚读完一本关于动物的书。"],
            ["Have you ever been to the library?", "你去过图书馆吗？"],
            ["She has learned English for three years.", "她学英语三年了。"],
            ["I haven't decided which book to read next.", "我还没决定下一本读什么。"],
            ["Reading opens a new world for us.", "阅读为我们打开一个新世界。"],
            ["A good book is a good friend.", "好书如挚友。"]
          ]
        }
      ]
    },

    {
      id: "j9",
      title: "九年级 · 中考课本",
      subtitle: "Unit 1–4 · 学习方法、节日、礼貌、情绪",
      tag: "初中课本",
      level: "intermediate",
      tone: "violet",
      scene: "desk",
      palette: "violet",
      category: "junior",
      intro: "九年级四单元直指中考：宾语从句、感叹句、礼貌问路和 make 的用法。句子更长了，但每一句都能直接搬进作文。",
      units: [
        {
          title: "Unit 1 How can we become good learners?",
          desc: "学习方法与by doing",
          lines: [
            ["How can we become good learners?", "我们怎样才能成为好的学习者？"],
            ["I learn English by reading aloud.", "我通过大声朗读学英语。"],
            ["Asking questions helps you understand better.", "提问能帮助你理解得更好。"],
            ["Don't be afraid of making mistakes.", "不要害怕犯错。"],
            ["Reviewing what you learned is important.", "复习所学很重要。"],
            ["He keeps a diary in English every day.", "他每天用英语写日记。"],
            ["Practice is the key to improvement.", "练习是提高的关键。"],
            ["Knowledge comes from continuous learning.", "知识来自持续学习。"]
          ]
        },
        {
          title: "Unit 2 I think that mooncakes are delicious!",
          desc: "宾语从句与传统节日",
          lines: [
            ["I think that mooncakes are delicious.", "我觉得月饼很好吃。"],
            ["The Spring Festival is my favourite festival.", "春节是我最喜欢的节日。"],
            ["Families get together and share a big dinner.", "家人团聚，共享丰盛晚餐。"],
            ["Mooncakes are a symbol of family reunion.", "月饼是家庭团圆的象征。"],
            ["Do you know when the Dragon Boat Festival is?", "你知道端午节是什么时候吗？"],
            ["It falls on the fifth day of the fifth lunar month.", "它在农历五月初五。"],
            ["Traditional festivals connect us to our culture.", "传统节日让我们与文化相连。"],
            ["I wonder if you would like to celebrate with us.", "我想知道你是否愿意和我们一起庆祝。"]
          ]
        },
        {
          title: "Unit 3 Could you tell me where the restrooms are?",
          desc: "礼貌问路与宾语从句",
          lines: [
            ["Could you tell me where the restrooms are?", "你能告诉我洗手间在哪里吗？"],
            ["They're on the second floor, next to the lift.", "在二楼，电梯旁边。"],
            ["Excuse me, do you know how to get to the station?", "打扰一下，你知道怎么去车站吗？"],
            ["Pardon me, could you please speak more slowly?", "对不起，你能说慢一点吗？"],
            ["Across from the bank is a small post office.", "银行对面是一家小邮局。"],
            ["Go past the bank and you'll see the park.", "经过银行你就会看到公园。"],
            ["People use different expressions on different occasions.", "人们在不同场合使用不同表达。"],
            ["Being polite makes communication easier.", "有礼貌让交流更顺畅。"]
          ]
        },
        {
          title: "Unit 4 Sad movies make me cry",
          desc: "make 用法与情绪表达",
          lines: [
            ["Sad movies make me cry.", "悲伤的电影让我哭泣。"],
            ["Loud music makes me excited.", "喧闹的音乐让我兴奋。"],
            ["The soft light made the room feel warm.", "柔和的灯光让房间显得温暖。"],
            ["Waiting in line makes me impatient.", "排队让我不耐烦。"],
            ["What makes you happy every day?", "什么让你每天都快乐？"],
            ["A kind word made her smile again.", "一句友善的话让她重新笑了。"],
            ["Let's make our classroom a happier place.", "让我们的教室成为更快乐的地方吧。"],
            ["Happiness comes from small things.", "幸福来自小事。"]
          ]
        }
      ]
    }
  ]);
})();
