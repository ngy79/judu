/* ===========================================================
   句读 · lib-classic-a — 名著经典（一）
   小王子 / 伊索寓言 / 安徒生童话
   基于公版作品情节改写的简读本，每本 3 个单元
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "cl-prince",
      title: "小王子 · 简读本",
      subtitle: "The Little Prince · 3 个章节，24 句",
      tag: "名著经典",
      level: "intermediate",
      tone: "amber",
      scene: "night",
      palette: "amber",
      category: "classic",
      intro: "飞行员、玫瑰、狐狸和满天的星星。用最简单的英语，读懂这本关于爱与责任的小书；每一句都值得慢慢听、慢慢跟读。",
      units: [
        {
          title: "第 1 章 沙漠里的相遇",
          desc: "飞行员与小王子",
          lines: [
            ["The pilot landed in the desert with a broken plane.", "飞行员因飞机故障降落在沙漠里。"],
            ["In the morning, a small voice woke him up.", "早晨，一个细小的声音唤醒了他。"],
            ["Please draw me a sheep, the little prince said.", "“请给我画一只羊，”小王子说。"],
            ["The pilot drew a box and said the sheep was inside.", "飞行员画了一个盒子，说羊就在里面。"],
            ["The little prince came from a very small planet.", "小王子来自一颗很小的星球。"],
            ["On his planet, there were three volcanoes and one rose.", "在他的星球上，有三座火山和一朵玫瑰。"],
            ["He often watched the sunset when he felt sad.", "伤心时，他常常看日落。"],
            ["One sees clearly only with the heart, the fox had said.", "“只有用心才能看得清楚，”狐狸曾说。"]
          ]
        },
        {
          title: "第 2 章 星球之旅",
          desc: "国王、商人、点灯人与狐狸",
          lines: [
            ["The little prince visited several planets on his way.", "小王子在旅途中拜访了几个星球。"],
            ["He met a king who had no subjects.", "他遇到一位没有子民的国王。"],
            ["He met a businessman who counted stars all day.", "他遇到一个整天数星星的商人。"],
            ["He met a lamplighter who lit his lamp every minute.", "他遇到一个每分钟点灯的点灯人。"],
            ["Each planet taught him something about grown-ups.", "每个星球都让他对大人有所了解。"],
            ["He walked through the desert and met a snake.", "他走过沙漠，遇到一条蛇。"],
            ["He found a garden full of roses and felt unhappy.", "他发现一座满是玫瑰的花园，感到难过。"],
            ["Then the fox taught him about taming and friendship.", "后来狐狸教会他驯养与友谊。"]
          ]
        },
        {
          title: "第 3 章 玫瑰与星星",
          desc: "责任、告别与看不见的东西",
          lines: [
            ["His rose was special because he had cared for her.", "他的玫瑰很特别，因为他曾用心照料她。"],
            ["It is the time you spend on your rose that makes it important.", "正是你花在玫瑰上的时间让它变得重要。"],
            ["You become responsible for what you have tamed.", "你要对你驯养的东西负责。"],
            ["The prince missed his rose and decided to go home.", "王子想念他的玫瑰，决定回家。"],
            ["He left the pilot a gift: the stars would laugh for him.", "他给飞行员留下礼物：星星会为他而笑。"],
            ["When you look at the stars, one of them will be laughing.", "当你仰望星空，其中一颗会对你笑。"],
            ["The pilot never forgot the little prince.", "飞行员从未忘记小王子。"],
            ["What is essential is invisible to the eye.", "真正重要的东西，用眼睛是看不见的。"]
          ]
        }
      ]
    },

    {
      id: "cl-aesop",
      title: "伊索寓言 · 简读本",
      subtitle: "Aesop's Fables · 3 个章节，24 句",
      tag: "名著经典",
      level: "beginner",
      tone: "mint",
      scene: "forest",
      palette: "mint",
      category: "classic",
      intro: "狮子和老鼠、龟兔赛跑、狐狸与葡萄。三组寓言故事，句子短、道理长，特别适合小学高年级和初一跟读。",
      units: [
        {
          title: "第 1 章 狮子与老鼠",
          desc: "小善举也能救大命",
          lines: [
            ["A lion was sleeping in the forest.", "一只狮子在森林里睡觉。"],
            ["A little mouse ran over his face and woke him up.", "一只小老鼠跑过它的脸，把它弄醒了。"],
            ["The lion caught the mouse and opened his mouth.", "狮子抓住老鼠，张开嘴。"],
            ["Please let me go, said the mouse.", "“请放我走，”老鼠说。"],
            ["One day I may help you.", "“也许有一天我能帮你。”"],
            ["The lion laughed and let the mouse go.", "狮子笑了，放走了老鼠。"],
            ["Later, hunters caught the lion in a net.", "后来，猎人用网抓住了狮子。"],
            ["The mouse bit the net and set the lion free.", "老鼠咬断网，救了狮子。"]
          ]
        },
        {
          title: "第 2 章 龟兔赛跑",
          desc: "慢而稳也能赢",
          lines: [
            ["A hare laughed at a slow tortoise.", "一只兔子嘲笑一只慢吞吞的乌龟。"],
            ["Let's have a race, said the tortoise.", "“我们比一场吧，”乌龟说。"],
            ["The hare ran very fast and soon was far ahead.", "兔子跑得很快，很快遥遥领先。"],
            ["He thought he had plenty of time, so he took a rest.", "它觉得时间充裕，就休息了。"],
            ["The tortoise kept walking slowly and steadily.", "乌龟缓慢而稳定地向前走。"],
            ["The hare fell asleep under a tree.", "兔子在树下睡着了。"],
            ["When he woke up, the tortoise was near the finish line.", "它醒来时，乌龟已快到终点。"],
            ["Slow and steady wins the race.", "稳扎稳打，赢得比赛。"]
          ]
        },
        {
          title: "第 3 章 狐狸与葡萄",
          desc: "酸葡萄与金蛋鹅",
          lines: [
            ["A hungry fox wanted to eat some grapes.", "一只饥饿的狐狸想吃葡萄。"],
            ["The grapes were too high for him to reach.", "葡萄太高，它够不到。"],
            ["He jumped again and again but failed.", "它跳了一次又一次，都失败了。"],
            ["The grapes must be sour, he said and walked away.", "“葡萄一定是酸的，”它说着走开了。"],
            ["A farmer had a goose that laid a golden egg every day.", "一个农夫有一只每天下金蛋的鹅。"],
            ["The farmer wanted all the gold at once and killed the goose.", "农夫想立刻得到所有金蛋，就杀死了鹅。"],
            ["The north wind and the sun argued about who was stronger.", "北风和太阳争论谁更强。"],
            ["The sun made the traveller take off his coat, so the sun won.", "太阳让行人脱下外套，所以太阳赢了。"]
          ]
        }
      ]
    },

    {
      id: "cl-andersen",
      title: "安徒生童话 · 简读本",
      subtitle: "Andersen's Fairy Tales · 3 个章节，24 句",
      tag: "名著经典",
      level: "beginner",
      tone: "blue",
      scene: "sea",
      palette: "blue",
      category: "classic",
      intro: "丑小鸭、卖火柴的小女孩、皇帝的新衣。三个陪伴无数人长大的故事，用浅显英语重讲一遍，故事听懂了，句子自然就记住了。",
      units: [
        {
          title: "第 1 章 丑小鸭",
          desc: "从被嘲笑到变成天鹅",
          lines: [
            ["A mother duck had six eggs, and one was larger than the others.", "鸭妈妈有六个蛋，其中一个比其他都大。"],
            ["When it hatched, the big grey duckling looked different.", "它孵出来时，那只灰色的大鸭子看起来与众不同。"],
            ["The other animals laughed at him and drove him away.", "其他动物嘲笑他，把他赶走。"],
            ["He lived alone through a cold and hungry winter.", "他孤独地度过了一个饥寒交迫的冬天。"],
            ["In spring, he saw a group of beautiful white birds.", "春天，他看见一群美丽的白鸟。"],
            ["He bent his head and saw his own reflection.", "他低下头，看到了自己的倒影。"],
            ["He had become a beautiful swan.", "他已经变成了美丽的天鹅。"],
            ["It does not matter how you start; it matters how you grow.", "起点不重要，重要的是你如何成长。"]
          ]
        },
        {
          title: "第 2 章 卖火柴的小女孩",
          desc: "火光里的温暖",
          lines: [
            ["It was the last night of the year, and the snow was falling.", "那是一年的最后一夜，雪花纷纷落下。"],
            ["A little girl was selling matches in the street.", "一个小女孩在街上卖火柴。"],
            ["She was cold and hungry, but no one bought anything.", "她又冷又饿，却没人买。"],
            ["She lit a match to warm her hands.", "她点燃一根火柴暖手。"],
            ["In the light, she saw a warm stove and a beautiful table.", "在火光中，她看到了温暖的炉子和丰盛的餐桌。"],
            ["She lit another match and saw her grandmother.", "她再点燃一根火柴，看见了奶奶。"],
            ["Her grandmother took her to a place without cold or hunger.", "奶奶带她去了一个没有寒冷和饥饿的地方。"],
            ["The next morning, people found her smiling in the snow.", "第二天早晨，人们在雪中发现了微笑的她。"]
          ]
        },
        {
          title: "第 3 章 皇帝的新衣",
          desc: "真话与骄傲",
          lines: [
            ["An emperor loved beautiful clothes more than anything.", "一位皇帝爱漂亮衣服胜过一切。"],
            ["Two men promised to make him magical clothes.", "两个人承诺为他做神奇的衣服。"],
            ["They said only clever people could see the clothes.", "他们说只有聪明人才能看见这件衣服。"],
            ["No one could see anything, but everyone was afraid to say so.", "谁也看不见什么，却没人敢说。"],
            ["The emperor walked through the street in his new clothes.", "皇帝穿着“新衣”走过街道。"],
            ["A little child said, he isn't wearing anything at all.", "一个孩子说：“他什么也没穿！”"],
            ["People began to laugh and repeat the child's words.", "人们开始大笑，并重复孩子的话。"],
            ["Truth is easy to see until pride hides it.", "真相本不难见，只是骄傲遮住了它。"]
          ]
        }
      ]
    }
  ]);
})();
