/* ===========================================================
   句读 · lib-rhyme — 童谣诗歌 & 名言格言
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "nursery",
      title: "经典英文童谣",
      subtitle: "Nursery Rhymes · 4 个单元，32 句",
      tag: "童谣诗歌",
      level: "beginner",
      tone: "amber",
      scene: "garden",
      palette: "amber",
      category: "rhyme",
      intro: "黑绵羊、小星星、划小船、蛋头先生——英语世界传唱了几百年的童谣。押韵、短小、朗朗上口，是最适合磨耳朵和跟读的素材。",
      units: [
        {
          title: "Unit 1 动物童谣",
          desc: "绵羊、老鼠与猫",
          lines: [
            ["Baa, baa, black sheep, have you any wool?", "咩，咩，黑绵羊，你有羊毛吗？"],
            ["Yes, sir, yes, sir, three bags full.", "有的，先生，满满三袋。"],
            ["Three blind mice, see how they run.", "三只盲老鼠，看它们怎么跑。"],
            ["Hey diddle diddle, the cat and the fiddle.", "嘿，嘀嗒嘀嗒，猫儿拉提琴。"],
            ["The cow jumped over the moon.", "母牛跳过了月亮。"],
            ["Little Bo Peep has lost her sheep.", "小波比丢了她的羊。"],
            ["Leave them alone, and they'll come home.", "别管它们，它们会自己回家。"],
            ["Baa, baa, black sheep, one for the little boy.", "咩，咩，黑绵羊，一袋送给小男孩。"]
          ]
        },
        {
          title: "Unit 2 动作童谣",
          desc: "星星、小船与数字",
          lines: [
            ["Twinkle, twinkle, little star, how I wonder what you are.", "一闪一闪小星星，我多想知道你是什么。"],
            ["Up above the world so high, like a diamond in the sky.", "高高挂在世上，像天上的一颗钻石。"],
            ["Row, row, row your boat gently down the stream.", "划呀划，轻轻划着小船顺流而下。"],
            ["Merrily, merrily, merrily, life is but a dream.", "快乐呀快乐，人生不过一场梦。"],
            ["Head, shoulders, knees and toes.", "头、肩、膝、脚趾。"],
            ["Clap your hands and turn around.", "拍拍手，转个圈。"],
            ["One, two, three, four, five, once I caught a fish alive.", "一二三四五，我曾活捉一条鱼。"],
            ["Six, seven, eight, nine, ten, then I let it go again.", "六七八九十，我又把它放走了。"]
          ]
        },
        {
          title: "Unit 3 睡前童谣",
          desc: "摇篮曲与晚安",
          lines: [
            ["Hush, little baby, don't say a word.", "嘘，小宝贝，别出声。"],
            ["Papa's going to buy you a mockingbird.", "爸爸要给你买一只知更鸟。"],
            ["Rock-a-bye baby on the tree top.", "摇呀摇，宝宝在树梢。"],
            ["When the wind blows, the cradle will rock.", "风儿吹来，摇篮摇摇。"],
            ["Wee Willie Winkie runs through the town.", "小威利·温基跑遍小镇。"],
            ["Are you sleeping, are you sleeping, Brother John?", "你睡了吗，你睡了吗，约翰哥哥？"],
            ["The stars are shining and the moon is bright.", "星星在闪，月亮很亮。"],
            ["Good night, sleep tight, don't let the bed bugs bite.", "晚安，睡个好觉，别让臭虫咬。"]
          ]
        },
        {
          title: "Unit 4 趣味童谣",
          desc: "蛋头先生、杰克与吉尔",
          lines: [
            ["Humpty Dumpty sat on a wall.", "蛋头先生坐在墙上。"],
            ["Humpty Dumpty had a great fall.", "蛋头先生摔了一大跤。"],
            ["Jack and Jill went up the hill to fetch a pail of water.", "杰克和吉尔上山打一桶水。"],
            ["Jack fell down and broke his crown.", "杰克摔倒，磕破了头。"],
            ["Little Miss Muffet sat on a tuffet, eating her curds and whey.", "小玛菲特坐在垫子上吃凝乳。"],
            ["Along came a spider and sat down beside her.", "爬来一只蜘蛛，坐在她身旁。"],
            ["Rain, rain, go away, come again another day.", "雨呀雨，快走开，改天再来。"],
            ["Little children want to play.", "小孩子们想玩耍。"]
          ]
        }
      ]
    },

    {
      id: "quotes",
      title: "英语名言 · 格言集",
      subtitle: "Famous Quotes · 4 个单元，32 句",
      tag: "童谣诗歌",
      level: "intermediate",
      tone: "mint",
      scene: "desk",
      palette: "mint",
      category: "rhyme",
      intro: "32 句值得背下来的英文名言，按“坚持、学习、时间、品格”四组编排。作文开头结尾直接能用，读一遍也有力量。",
      units: [
        {
          title: "Unit 1 坚持与努力",
          desc: "关于不放弃",
          lines: [
            ["Where there is a will, there is a way.", "有志者，事竟成。"],
            ["Genius is one percent inspiration and ninety-nine percent perspiration.", "天才是百分之一的灵感加百分之九十九的汗水。"],
            ["Success is the sum of small efforts repeated day in and day out.", "成功是日复一日小努力的总和。"],
            ["The journey of a thousand miles begins with a single step.", "千里之行，始于足下。"],
            ["Never put off until tomorrow what you can do today.", "今天能做的事，不要拖到明天。"],
            ["Fall seven times, stand up eight.", "跌倒七次，第八次站起来。"],
            ["Great things never come from comfort zones.", "伟大的事从不来自舒适区。"],
            ["Winners are not people who never fail, but people who never quit.", "赢家不是从不失败的人，而是从不放弃的人。"]
          ]
        },
        {
          title: "Unit 2 学习与知识",
          desc: "关于读书",
          lines: [
            ["Knowledge is power.", "知识就是力量。"],
            ["Live as if you were to die tomorrow. Learn as if you were to live forever.", "活得仿佛明天就会死去，学得仿佛永生不死。"],
            ["The more that you read, the more things you will know.", "读得越多，知道的越多。"],
            ["An investment in knowledge pays the best interest.", "对知识的投资回报最高。"],
            ["A little learning is a dangerous thing.", "一知半解最危险。"],
            ["Learning never exhausts the mind.", "学习永远不会耗尽心智。"],
            ["The beautiful thing about learning is that no one can take it away from you.", "学习最美的地方在于，没有人能把它从你身上夺走。"],
            ["Education is the most powerful weapon which you can use to change the world.", "教育是你用来改变世界的最强大武器。"]
          ]
        },
        {
          title: "Unit 3 时间与行动",
          desc: "关于现在",
          lines: [
            ["Time and tide wait for no man.", "时光与潮水不等人。"],
            ["Lost time is never found again.", "失去的时间再也找不回来。"],
            ["Action speaks louder than words.", "行动胜于言语。"],
            ["Well begun is half done.", "好的开始是成功的一半。"],
            ["Don't watch the clock; do what it does. Keep going.", "别盯着钟，像它一样继续走。"],
            ["Yesterday is history, tomorrow is a mystery, today is a gift.", "昨天是历史，明天是谜，今天是礼物。"],
            ["The best time to plant a tree was twenty years ago. The second best time is now.", "种树最好的时间是二十年前，其次就是现在。"],
            ["Do something today that your future self will thank you for.", "今天就做一件未来的你会感谢自己的事。"]
          ]
        },
        {
          title: "Unit 4 品格与生活",
          desc: "关于善良与幸福",
          lines: [
            ["Honesty is the best policy.", "诚实是上策。"],
            ["A friend in need is a friend indeed.", "患难见真情。"],
            ["Kindness is a language that the deaf can hear.", "善良是一种聋人也能听见的语言。"],
            ["The best way to find yourself is to lose yourself in the service of others.", "寻找自我的最好方式，是投身于为他人的服务。"],
            ["Life is not about waiting for the storm to pass, but learning to dance in the rain.", "生活不是等待风暴过去，而是学会在雨中起舞。"],
            ["To live is the rarest thing in the world.", "真正活着是世上最稀有的事。"],
            ["Be the change you wish to see in the world.", "成为你希望在世界上看到的改变。"],
            ["Happiness depends upon ourselves.", "幸福取决于我们自己。"]
          ]
        }
      ]
    }
  ]);
})();
