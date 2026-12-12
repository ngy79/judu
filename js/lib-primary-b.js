/* ===========================================================
   句读 · lib-primary-b — 小学课本（五、六年级）
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "p5a",
      title: "五年级上册 · 人物课本",
      subtitle: "Unit 1–4 · 老师、一周、饮食、能力",
      tag: "小学课本",
      level: "beginner",
      tone: "amber",
      scene: "forest",
      palette: "amber",
      category: "primary",
      intro: "这一册开始用英语“说人”：老师什么样、一周怎么过、喜欢吃什么、会做什么。句型从 What's he like 到 What can you do，都是小学高年级最常考的口语与写作素材。",
      units: [
        {
          title: "Unit 1 What's he like?",
          desc: "外貌与性格描述",
          lines: [
            ["Who is your English teacher?", "你的英语老师是谁？"],
            ["She is kind and patient.", "她善良又有耐心。"],
            ["He is strict, but we all like him.", "他很严格，但我们都喜欢他。"],
            ["Is she young? Yes, she is.", "她年轻吗？是的。"],
            ["Our maths teacher is hard-working.", "我们的数学老师很勤奋。"],
            ["They are friendly to all the students.", "他们对所有学生都很友好。"],
            ["I'm shy, so I don't speak much.", "我很害羞，所以话不多。"],
            ["Don't be afraid. Just try your best.", "别害怕，尽力就好。"]
          ]
        },
        {
          title: "Unit 2 My week",
          desc: "课程表与周末活动",
          lines: [
            ["What do you have on Mondays?", "你周一有什么课？"],
            ["We have Chinese and maths.", "我们有语文和数学。"],
            ["What do you often do on weekends?", "你周末经常做什么？"],
            ["I often read books and play football.", "我经常看书和踢足球。"],
            ["I do my homework first, then help my mother.", "我先做作业，然后帮妈妈。"],
            ["Saturday is my favourite day.", "星期六是我最喜欢的一天。"],
            ["Do you have music class on Friday?", "你周五有音乐课吗？"],
            ["No, but we have art.", "没有，但我们有美术课。"]
          ]
        },
        {
          title: "Unit 3 What would you like?",
          desc: "点餐、食物与味道",
          lines: [
            ["What would you like to eat?", "你想吃什么？"],
            ["I'd like a sandwich and some juice.", "我想要一个三明治和一些果汁。"],
            ["Would you like some tea?", "你想喝点茶吗？"],
            ["Yes, please. No, thanks.", "好的，请来点。不了，谢谢。"],
            ["My favourite food is noodles.", "我最喜欢的食物是面条。"],
            ["They are delicious and healthy.", "它们既美味又健康。"],
            ["I'm hungry. Let's order some food.", "我饿了，我们点些吃的吧。"],
            ["What would you like for dinner?", "你晚饭想吃什么？"]
          ]
        },
        {
          title: "Unit 4 What can you do?",
          desc: "能力表达与派对计划",
          lines: [
            ["What can you do?", "你会做什么？"],
            ["I can sing English songs.", "我会唱英文歌。"],
            ["She can play the piano well.", "她钢琴弹得很好。"],
            ["Can you swim? Yes, I can.", "你会游泳吗？我会。"],
            ["I can cook noodles for my family.", "我会给家人煮面条。"],
            ["Let's have an English party.", "我们办一个英语派对吧。"],
            ["I can draw pictures of animals.", "我会画动物。"],
            ["Practice makes perfect.", "熟能生巧。"]
          ]
        }
      ]
    },

    {
      id: "p5b",
      title: "五年级下册 · 季节课本",
      subtitle: "Unit 1–4 · 作息、季节、日历、进行时",
      tag: "小学课本",
      level: "beginner",
      tone: "amber",
      scene: "garden",
      palette: "amber",
      category: "primary",
      intro: "作息、四季、月份和正在进行的事，四个单元把 When、Which season、现在进行时串起来。日期与序数词的读法，这一册会反复练到。",
      units: [
        {
          title: "Unit 1 My day",
          desc: "作息时间与日常活动",
          lines: [
            ["When do you get up every day?", "你每天什么时候起床？"],
            ["I usually get up at six thirty.", "我通常六点半起床。"],
            ["I play sports at four in the afternoon.", "我下午四点运动。"],
            ["What do you do on the weekend?", "你周末做什么？"],
            ["I often clean my room and go shopping.", "我经常打扫房间和购物。"],
            ["My father usually works at night.", "我爸爸通常晚上工作。"],
            ["Let's go for a walk after dinner.", "晚饭后我们去散步吧。"],
            ["Early to bed and early to rise.", "早睡早起。"]
          ]
        },
        {
          title: "Unit 2 My favourite season",
          desc: "四季与理由",
          lines: [
            ["Which season do you like best?", "你最喜欢哪个季节？"],
            ["I like spring best because it is warm.", "我最喜欢春天，因为很暖和。"],
            ["Summer is hot, but we can swim.", "夏天很热，但我们可以游泳。"],
            ["Autumn is cool and the leaves turn yellow.", "秋天凉爽，树叶变黄。"],
            ["Winter is cold, and it snows in the north.", "冬天冷，北方会下雪。"],
            ["There are four seasons in a year.", "一年有四个季节。"],
            ["What's the weather like in fall in your city?", "你们城市的秋天天气怎么样？"],
            ["My favourite season is winter, because I like snow.", "我最喜欢冬天，因为我喜欢雪。"]
          ]
        },
        {
          title: "Unit 3 My school calendar",
          desc: "月份、序数与活动安排",
          lines: [
            ["When is the school trip this year?", "今年的学校旅行是什么时候？"],
            ["It's in April.", "在四月。"],
            ["We have a sports meet in October.", "我们十月有运动会。"],
            ["When is your birthday?", "你的生日是什么时候？"],
            ["My birthday is on the first of May.", "我的生日是五月一日。"],
            ["The English test is on June seventh.", "英语考试在六月七日。"],
            ["We have a long holiday in July and August.", "我们七八月有长假。"],
            ["Christmas is on December twenty-fifth.", "圣诞节是十二月二十五日。"]
          ]
        },
        {
          title: "Unit 4 Whose dog is it?",
          desc: "正在进行时与公共规则",
          lines: [
            ["Whose dog is it? It's mine.", "这是谁的狗？是我的。"],
            ["The dog is running after the ball.", "狗正在追球。"],
            ["What are the children doing?", "孩子们在做什么？"],
            ["They are playing in the park.", "他们正在公园玩。"],
            ["Mike is reading a book in his room.", "迈克正在房间里看书。"],
            ["Keep quiet in the library.", "在图书馆要保持安静。"],
            ["Don't run in the hallway.", "不要在走廊里跑。"],
            ["Please wait in line for the bus.", "请排队等公交。"]
          ]
        }
      ]
    },

    {
      id: "p6a",
      title: "六年级上册 · 城市课本",
      subtitle: "Unit 1–4 · 问路交通、周末计划、爱好",
      tag: "小学课本",
      level: "beginner",
      tone: "violet",
      scene: "city",
      palette: "violet",
      category: "primary",
      intro: "从家到学校、从学校到博物馆，这一册把方向、交通方式和周末计划讲清楚。be going to 是主角，学完就能写一小段“我的周末安排”。",
      units: [
        {
          title: "Unit 1 How can I get there?",
          desc: "问路与指路",
          lines: [
            ["How can I get to the museum?", "我怎么去博物馆？"],
            ["Go straight and turn left at the crossing.", "直走，在十字路口左转。"],
            ["The hospital is next to the bookstore.", "医院在书店旁边。"],
            ["Is there a subway station near here?", "这附近有地铁站吗？"],
            ["It's about ten minutes on foot.", "步行大约十分钟。"],
            ["I usually go to school by bike.", "我通常骑车上学。"],
            ["Turn right at the second traffic light.", "在第二个红绿灯处右转。"],
            ["Thank you for telling me the way.", "谢谢你给我指路。"]
          ]
        },
        {
          title: "Unit 2 Ways to go to school",
          desc: "交通方式与安全",
          lines: [
            ["How do you come to school?", "你怎么来学校？"],
            ["I come to school by bus.", "我坐公交来学校。"],
            ["Some students walk to school every day.", "有些学生每天走路上学。"],
            ["In big cities, many people take the subway.", "在大城市，很多人坐地铁。"],
            ["We must pay attention to the traffic lights.", "我们必须注意红绿灯。"],
            ["Don't ride too fast on the road.", "在路上不要骑得太快。"],
            ["My father drives me to school on rainy days.", "下雨天我爸爸开车送我上学。"],
            ["Slow down and stop at a yellow light.", "黄灯要减速停车。"]
          ]
        },
        {
          title: "Unit 3 My weekend plan",
          desc: "be going to 计划",
          lines: [
            ["What are you going to do this weekend?", "这个周末你打算做什么？"],
            ["I'm going to visit my grandparents.", "我打算去看望祖父母。"],
            ["We're going to see a film together.", "我们要一起去看电影。"],
            ["Where are you going to go next week?", "下周你打算去哪里？"],
            ["I'm going to take a trip to Beijing.", "我打算去北京旅行。"],
            ["What are you going to buy?", "你打算买什么？"],
            ["I'm going to buy a new dictionary.", "我打算买一本新词典。"],
            ["Have a good time!", "玩得开心！"]
          ]
        },
        {
          title: "Unit 4 I have a pen pal",
          desc: "爱好、笔友与职业",
          lines: [
            ["I have a pen pal in Australia.", "我在澳大利亚有一个笔友。"],
            ["He likes reading and doing kung fu.", "他喜欢阅读和练功夫。"],
            ["What are your hobbies?", "你的爱好是什么？"],
            ["I like singing and making robots.", "我喜欢唱歌和做机器人。"],
            ["She studies Chinese every day.", "她每天学汉语。"],
            ["My uncle is a police officer.", "我叔叔是一名警察。"],
            ["He works in a big company.", "他在一家大公司工作。"],
            ["What do you want to be one day?", "你将来想成为什么？"]
          ]
        }
      ]
    },

    {
      id: "p6b",
      title: "六年级下册 · 毕业课本",
      subtitle: "Unit 1–4 · 比较、过去时、假期、告别",
      tag: "小学课本",
      level: "intermediate",
      tone: "violet",
      scene: "sea",
      palette: "violet",
      category: "primary",
      intro: "小学最后一册：比较身高、讲上周末、回忆寒假，再说一句毕业告别。比较级和一般过去时在这里打牢，升入初中会轻松很多。",
      units: [
        {
          title: "Unit 1 How tall are you?",
          desc: "比较级与最高级",
          lines: [
            ["How tall are you?", "你多高？"],
            ["I'm one hundred and fifty centimetres tall.", "我一百五十厘米高。"],
            ["You are taller than me.", "你比我高。"],
            ["My brother is stronger than me.", "我哥哥比我强壮。"],
            ["This tree is older than that one.", "这棵树比那棵老。"],
            ["Which is longer, the Yangtze River or the Yellow River?", "长江和黄河哪个更长？"],
            ["The more you read, the smarter you become.", "你读书越多就越聪明。"],
            ["My schoolbag is heavier than yours.", "我的书包比你的重。"]
          ]
        },
        {
          title: "Unit 2 Last weekend",
          desc: "一般过去时讲周末",
          lines: [
            ["What did you do last weekend?", "上周末你做了什么？"],
            ["I stayed at home and washed my clothes.", "我待在家里洗衣服。"],
            ["Did you watch TV last night?", "你昨晚看电视了吗？"],
            ["Yes, I watched a football game.", "是的，我看了一场足球赛。"],
            ["We visited the science museum on Sunday.", "周日我们参观了科学博物馆。"],
            ["It was an interesting weekend.", "这是一个有趣的周末。"],
            ["I didn't finish my homework, so I felt sad.", "我没完成作业，所以有点难过。"],
            ["Did you have a good holiday?", "你假期过得好吗？"]
          ]
        },
        {
          title: "Unit 3 Where did you go?",
          desc: "假期经历与交通",
          lines: [
            ["Where did you go over the winter holiday?", "寒假你去了哪里？"],
            ["I went to Hainan with my family.", "我和家人去了海南。"],
            ["We swam in the sea and ate seafood.", "我们在海里游泳，吃了海鲜。"],
            ["The weather was sunny every day.", "每天天气都很好。"],
            ["How did you go there?", "你们怎么去的？"],
            ["We went there by plane.", "我们坐飞机去的。"],
            ["We took many photos.", "我们拍了很多照片。"],
            ["Tell me more about your trip.", "多给我讲讲你的旅行吧。"]
          ]
        },
        {
          title: "Unit 4 Then and now",
          desc: "过去与现在的变化",
          lines: [
            ["Before, I was quiet. Now, I am active.", "以前我很安静，现在我很活跃。"],
            ["My school has changed a lot.", "我的学校变化很大。"],
            ["There was no library in my old school.", "我以前的学校没有图书馆。"],
            ["Now we can read books in the new library.", "现在我们可以在新图书馆看书。"],
            ["I couldn't ride a bike two years ago.", "两年前我不会骑自行车。"],
            ["Now I go cycling every Sunday.", "现在每个周日我都去骑车。"],
            ["I will miss all my teachers and friends.", "我会想念所有老师和朋友。"],
            ["Keep in touch and good luck!", "保持联系，祝你好运！"]
          ]
        }
      ]
    }
  ]);
})();
