/* ===========================================================
   句读 · lib-classic-b — 名著经典（二）
   爱丽丝梦游仙境 / 鲁滨逊漂流记 / 绿野仙踪
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "cl-alice",
      title: "爱丽丝梦游仙境 · 简读本",
      subtitle: "Alice in Wonderland · 3 个章节，24 句",
      tag: "名著经典",
      level: "intermediate",
      tone: "violet",
      scene: "garden",
      palette: "violet",
      category: "classic",
      intro: "掉进兔子洞，参加永远六点的茶会，陪红心王后打一场奇怪的槌球。奇妙的句子读起来轻松，却能练出很好的语感。",
      units: [
        {
          title: "第 1 章 掉进兔子洞",
          desc: "白兔、小门与变大变小",
          lines: [
            ["Alice was sitting by her sister under a tree.", "爱丽丝和姐姐坐在树下。"],
            ["A white rabbit ran past, looking at its watch.", "一只白兔跑过，还看着怀表。"],
            ["Alice followed it down a large rabbit hole.", "爱丽丝跟着它钻进一个大兔子洞。"],
            ["She fell for a long time and landed safely.", "她掉了很久，最后安全落地。"],
            ["She found a small door and a tiny golden key.", "她发现一扇小门和一把小金钥匙。"],
            ["She drank from a bottle that said Drink me.", "她喝了一瓶写着“喝我”的饮料。"],
            ["Suddenly she became too small to reach the key.", "突然她变得太小，够不到钥匙。"],
            ["She ate a cake and grew taller again.", "她吃了一块蛋糕，又长高了。"]
          ]
        },
        {
          title: "第 2 章 疯狂的茶会",
          desc: "帽匠、三月兔与谜语",
          lines: [
            ["Alice met the March Hare and the Hatter at a tea party.", "爱丽丝在茶会上遇到三月兔和帽匠。"],
            ["Your hair needs a cut, the Hatter said rudely.", "“你的头发该剪了，”帽匠无礼地说。"],
            ["They kept asking riddles with no answers.", "他们不停地问没有答案的谜语。"],
            ["Why is a raven like a writing desk?", "“为什么乌鸦像写字台？”"],
            ["Alice could not understand their jokes.", "爱丽丝听不懂他们的笑话。"],
            ["Time stood still at that tea party.", "那个茶会上的时间停住了。"],
            ["It was always six o'clock, always tea time.", "永远是六点，永远是喝茶时间。"],
            ["Alice left, feeling more puzzled than ever.", "爱丽丝离开了，比之前更困惑。"]
          ]
        },
        {
          title: "第 3 章 王后的槌球",
          desc: "红玫瑰、审判与大梦初醒",
          lines: [
            ["The Queen of Hearts had a garden of red roses.", "红心王后有一座红玫瑰花园。"],
            ["The gardeners were painting white roses red.", "园丁们正在把白玫瑰涂成红色。"],
            ["The Queen ordered her soldiers to cut off heads for small mistakes.", "王后为一点小错就下令砍头。"],
            ["A game of croquet was played with flamingos and hedgehogs.", "人们用火烈鸟和刺猬打槌球。"],
            ["The rules changed every minute.", "规则每分钟都在变。"],
            ["Alice was called to a strange trial.", "爱丽丝被叫去参加一场奇怪的审判。"],
            ["The trial was about stolen tarts.", "审判是关于被偷的馅饼。"],
            ["Alice woke up and found it was only a dream.", "爱丽丝醒来，发现这一切只是一场梦。"]
          ]
        }
      ]
    },

    {
      id: "cl-crusoe",
      title: "鲁滨逊漂流记 · 简读本",
      subtitle: "Robinson Crusoe · 3 个章节，24 句",
      tag: "名著经典",
      level: "intermediate",
      tone: "slate",
      scene: "sea",
      palette: "slate",
      category: "classic",
      intro: "一个人在荒岛上生活二十八年，靠双手和勇气活下来。这是最适合练“叙事过去时”的故事，句子干净，情节抓人。",
      units: [
        {
          title: "第 1 章 海难与安家",
          desc: "幸存、搭棚与种地",
          lines: [
            ["Robinson dreamed of going to sea.", "鲁滨逊梦想出海。"],
            ["A terrible storm broke his ship near an island.", "一场可怕的风暴把他的船毁在一座小岛旁。"],
            ["He was the only survivor.", "他是唯一的幸存者。"],
            ["He made a small shelter with wood and sails.", "他用木头和船帆搭了一个小棚屋。"],
            ["Every day he wrote down his life on the island.", "他每天记下岛上的生活。"],
            ["He learned to catch fish and grow corn.", "他学会了捕鱼和种玉米。"],
            ["A dog and a cat became his good friends.", "一只狗和一只猫成了他的好朋友。"],
            ["Hard work kept him alive and hopeful.", "努力让他活了下来，并保持希望。"]
          ]
        },
        {
          title: "第 2 章 沙滩上的脚印",
          desc: "恐惧与星期五",
          lines: [
            ["One morning, Robinson saw a footprint in the sand.", "一天早晨，鲁滨逊在沙滩上看到一个脚印。"],
            ["He was frightened and stayed in his shelter.", "他害怕极了，躲在棚屋里。"],
            ["Could it be a man from another island?", "会不会是来自另一个岛的人？"],
            ["He built a stronger fence around his house.", "他在房子周围建了更结实的栅栏。"],
            ["Later he found bones and signs of a ceremony.", "后来他发现骨头和仪式的痕迹。"],
            ["He rescued a prisoner from the others.", "他从那些人手里救下一名俘虏。"],
            ["The man became his servant and friend, Friday.", "这个人成了他的仆人和朋友——星期五。"],
            ["Friday became a loyal friend to Robinson.", "星期五成了鲁滨逊忠诚的朋友。"]
          ]
        },
        {
          title: "第 3 章 离开荒岛",
          desc: "船只、平叛与回家",
          lines: [
            ["A British ship appeared near the island.", "一艘英国船出现在小岛附近。"],
            ["The captain needed help, and Robinson agreed.", "船长需要帮助，鲁滨逊同意了。"],
            ["Robinson helped the captain defeat the mutineers.", "鲁滨逊帮船长打败了叛变者。"],
            ["After twenty-eight years, he left the island.", "二十八年后，他离开了这座岛。"],
            ["He returned to England, a rich and wise man.", "他回到英国，成了一个富有而睿智的人。"],
            ["He never forgot the lessons the island taught him.", "他从未忘记小岛教给他的东西。"],
            ["Friday stayed with him as a brother.", "星期五像兄弟一样留在他身边。"],
            ["Adventure changes a person forever.", "冒险会永远改变一个人。"]
          ]
        }
      ]
    },

    {
      id: "cl-oz",
      title: "绿野仙踪 · 简读本",
      subtitle: "The Wizard of Oz · 3 个章节，24 句",
      tag: "名著经典",
      level: "beginner",
      tone: "amber",
      scene: "mountains",
      palette: "amber",
      category: "classic",
      intro: "多萝西和小狗托托被龙卷风带到奥兹国，一路上遇见想要脑子的稻草人、想要心的铁皮人和想要勇气的狮子。旅途的最后，他们发现答案一直在自己身上。",
      units: [
        {
          title: "第 1 章 龙卷风来了",
          desc: "从灰色草原到奥兹国",
          lines: [
            ["Dorothy lived on a grey prairie with her aunt and uncle.", "多萝西和叔叔阿姨住在灰色的草原上。"],
            ["A cyclone lifted her house into the sky.", "一场龙卷风把她的房子卷上了天。"],
            ["The house landed in a strange and colourful land.", "房子降落在一片奇异而绚丽的土地上。"],
            ["She met the good witch of the north.", "她遇到了北方好女巫。"],
            ["Dorothy wanted to go home to Kansas.", "多萝西想回堪萨斯。"],
            ["Follow the yellow brick road, the witch said.", "“沿着黄砖路走，”女巫说。"],
            ["She took her little dog Toto with her.", "她带着小狗托托出发了。"],
            ["Her silver shoes were said to have magic power.", "据说她的银鞋有魔法力量。"]
          ]
        },
        {
          title: "第 2 章 路上的朋友",
          desc: "稻草人、铁皮人与狮子",
          lines: [
            ["On the way, she met a Scarecrow who wanted a brain.", "路上她遇到一个想要脑子的稻草人。"],
            ["Then she met a Tin Man who wanted a heart.", "接着她遇到一个想要心的铁皮人。"],
            ["Finally they met a Lion who wanted courage.", "最后他们遇到一只想要勇气的狮子。"],
            ["Together, the friends travelled to the Emerald City.", "朋友们一起前往翡翠城。"],
            ["The wizard asked them to defeat the Wicked Witch.", "巫师让他们去打败西方坏女巫。"],
            ["They helped each other through many dangers.", "他们互相帮助，闯过许多危险。"],
            ["The Scarecrow often found clever solutions.", "稻草人常常想出聪明的办法。"],
            ["The Tin Man was the kindest of them all.", "铁皮人是最善良的那个。"]
          ]
        },
        {
          title: "第 3 章 回家",
          desc: "帷幕之后与没有比家更好的地方",
          lines: [
            ["It turned out that the wizard was only a man behind a curtain.", "原来巫师只是帷幕后面的普通人。"],
            ["He gave the Scarecrow a brain made of pins and needles.", "他给了稻草人一个用针钉做的脑子。"],
            ["He gave the Tin Man a heart made of silk.", "他给了铁皮人一颗丝绸做的心。"],
            ["He told the Lion that courage is doing what is right.", "他告诉狮子，勇气就是做正确的事。"],
            ["Dorothy learned that her silver shoes could take her home.", "多萝西得知银鞋能带她回家。"],
            ["She clicked her heels three times and said, there's no place like home.", "她脚跟相碰三下，说：“没有比家更好的地方。”"],
            ["She woke up in Kansas beside her family.", "她在堪萨斯的家里醒来，家人在身边。"],
            ["The journey made her value home even more.", "这段旅程让她更珍惜自己的家。"]
          ]
        }
      ]
    }
  ]);
})();
