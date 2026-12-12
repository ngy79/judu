/* ===========================================================
   句读 · lib-primary-a — 小学课本（三、四年级）
   每册 4 个单元，每单元 8 句，按话题与句型递进
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "p3a",
      title: "三年级上册 · 起步课本",
      subtitle: "Unit 1–4 · 打招呼、颜色、身体、动物",
      tag: "小学课本",
      level: "beginner",
      tone: "mint",
      scene: "classroom",
      palette: "mint",
      category: "primary",
      intro: "从第一句 Hello 开始，把最常用的招呼、颜色、身体部位和动物名称放进完整句子里。每句都短、都敢开口，八句一个单元，一天一个单元刚刚好。",
      units: [
        {
          title: "Unit 1 Hello!",
          desc: "问候、自我介绍、道别",
          lines: [
            ["Hello! I'm Sarah.", "你好！我是萨拉。"],
            ["Good morning, Miss White.", "早上好，怀特老师。"],
            ["What's your name?", "你叫什么名字？"],
            ["My name is Mike.", "我叫迈克。"],
            ["Nice to meet you.", "很高兴见到你。"],
            ["How are you? I'm fine, thank you.", "你好吗？我很好，谢谢你。"],
            ["This is my friend, Amy.", "这是我的朋友艾米。"],
            ["Goodbye! See you tomorrow.", "再见！明天见。"]
          ]
        },
        {
          title: "Unit 2 Colours",
          desc: "颜色问答与描述",
          lines: [
            ["What colour is your bag?", "你的书包是什么颜色的？"],
            ["It's blue and white.", "它是蓝白相间的。"],
            ["I see a red apple and a green leaf.", "我看到一个红苹果和一片绿叶。"],
            ["Show me your yellow pencil.", "给我看看你的黄色铅笔。"],
            ["My favourite colour is orange.", "我最喜欢的颜色是橙色。"],
            ["The sky is blue and the cloud is white.", "天空是蓝的，云是白的。"],
            ["Colour the sun yellow, please.", "请把太阳涂成黄色。"],
            ["Black and white make grey.", "黑色和白色混在一起变成灰色。"]
          ]
        },
        {
          title: "Unit 3 Look at me!",
          desc: "身体部位与动作指令",
          lines: [
            ["Look at my nose.", "看我的鼻子。"],
            ["This is my face and these are my eyes.", "这是我的脸，这些是我的眼睛。"],
            ["Touch your ear with your hand.", "用手摸一摸你的耳朵。"],
            ["I have two small ears.", "我有两只小耳朵。"],
            ["Open your mouth and say ah.", "张开嘴说“啊”。"],
            ["My arms are long and my legs are short.", "我的胳膊长，腿短。"],
            ["Clap your hands and stamp your feet.", "拍拍手，跺跺脚。"],
            ["Wave your arms and shake your body.", "挥挥胳膊，摇摇身体。"]
          ]
        },
        {
          title: "Unit 4 We love animals",
          desc: "动物名称与简单描述",
          lines: [
            ["Look! A cat and a dog.", "看！一只猫和一只狗。"],
            ["What's this? It's a duck.", "这是什么？是一只鸭子。"],
            ["I like pandas because they are cute.", "我喜欢熊猫，因为它们很可爱。"],
            ["The monkey is climbing the tree.", "猴子正在爬树。"],
            ["Elephants have long noses.", "大象有长长的鼻子。"],
            ["Can you see the bird in the sky?", "你能看见天上的鸟吗？"],
            ["The tiger is strong and the rabbit is fast.", "老虎很强壮，兔子跑得快。"],
            ["Let's go to the zoo on Saturday.", "我们周六去动物园吧。"]
          ]
        }
      ]
    },

    {
      id: "p3b",
      title: "三年级下册 · 校园课本",
      subtitle: "Unit 1–4 · 返校、家庭、位置、水果",
      tag: "小学课本",
      level: "beginner",
      tone: "mint",
      scene: "garden",
      palette: "mint",
      category: "primary",
      intro: "返校、家人、动物园里的位置和水果购物，四个话题把 there be、方位词和 How many 一次练顺。句子依然很短，但已经能连成一小段话。",
      units: [
        {
          title: "Unit 1 Welcome back",
          desc: "返校问候与国籍",
          lines: [
            ["Welcome back to school, boys and girls.", "欢迎回到学校，孩子们。"],
            ["This is my new friend, Amy.", "这是我的新朋友艾米。"],
            ["Where are you from?", "你来自哪里？"],
            ["I'm from China.", "我来自中国。"],
            ["She is from the UK.", "她来自英国。"],
            ["We are in the same class.", "我们在同一个班。"],
            ["Let's play together after school.", "放学后我们一起玩吧。"],
            ["That's a good idea.", "那是个好主意。"]
          ]
        },
        {
          title: "Unit 2 My family",
          desc: "家庭成员与人数",
          lines: [
            ["This is my family photo.", "这是我的全家福。"],
            ["This is my father and that is my mother.", "这是我爸爸，那是我妈妈。"],
            ["Who's that woman? She is my aunt.", "那个女人是谁？她是我姑姑。"],
            ["My grandpa likes reading newspapers.", "我爷爷喜欢看报纸。"],
            ["My grandma can cook very well.", "我奶奶做饭很好吃。"],
            ["I have a brother and a sister.", "我有一个哥哥和一个妹妹。"],
            ["How many people are there in your family?", "你家有几口人？"],
            ["There are five people in my family.", "我家有五口人。"]
          ]
        },
        {
          title: "Unit 3 At the zoo",
          desc: "方位、外形与比较",
          lines: [
            ["The giraffe is tall and the deer is short.", "长颈鹿很高，鹿很矮。"],
            ["It has a long tail and big eyes.", "它有长尾巴和大眼睛。"],
            ["The elephant is bigger than the cat.", "大象比猫大。"],
            ["Where is the panda? It's under the tree.", "熊猫在哪里？在树下。"],
            ["The bird is on the branch.", "鸟在树枝上。"],
            ["The fish is in the water.", "鱼在水里。"],
            ["Look at that fat monkey.", "看那只胖猴子。"],
            ["Don't feed the animals.", "不要给动物喂食。"]
          ]
        },
        {
          title: "Unit 4 Do you like pears?",
          desc: "水果、数量与购物",
          lines: [
            ["Do you like pears? Yes, I do.", "你喜欢梨吗？是的，我喜欢。"],
            ["I don't like grapes, but I like watermelons.", "我不喜欢葡萄，但我喜欢西瓜。"],
            ["How many apples do you want?", "你想要几个苹果？"],
            ["I want three apples, please.", "我要三个苹果。"],
            ["How much is this banana?", "这根香蕉多少钱？"],
            ["It's two yuan.", "两元。"],
            ["Let's buy some fruit for the picnic.", "我们买些水果去野餐吧。"],
            ["Here you are. Thank you.", "给你。谢谢。"]
          ]
        }
      ]
    },

    {
      id: "p4a",
      title: "四年级上册 · 教室课本",
      subtitle: "Unit 1–4 · 教室、书包、朋友、我的家",
      tag: "小学课本",
      level: "beginner",
      tone: "blue",
      scene: "classroom",
      palette: "blue",
      category: "primary",
      intro: "教室、书包、朋友、家，四个孩子每天都能看到的场景。这一册重点练 there be、Whose 和方位表达，学完就能用英语介绍自己身边的一切。",
      units: [
        {
          title: "Unit 1 My classroom",
          desc: "教室陈设与打扫指令",
          lines: [
            ["This is our new classroom.", "这是我们的新教室。"],
            ["There is a blackboard on the wall.", "墙上有一块黑板。"],
            ["There are forty desks in the room.", "教室里有四十张桌子。"],
            ["Let's clean the classroom.", "我们打扫教室吧。"],
            ["Clean the window and sweep the floor.", "擦窗户，扫地。"],
            ["Where is my schoolbag? It's near the door.", "我的书包在哪里？在门旁边。"],
            ["Put up the picture and turn on the light.", "把画挂起来，打开灯。"],
            ["The classroom is clean and bright.", "教室又干净又明亮。"]
          ]
        },
        {
          title: "Unit 2 My schoolbag",
          desc: "文具、归属与寻找",
          lines: [
            ["I have a new schoolbag.", "我有一个新书包。"],
            ["What's in your schoolbag?", "你的书包里有什么？"],
            ["There are three books and a pencil box.", "有三本书和一个文具盒。"],
            ["My English book is under the chair.", "我的英语书在椅子下面。"],
            ["Whose notebook is this? It's mine.", "这是谁的笔记本？是我的。"],
            ["I lost my keys yesterday.", "我昨天把钥匙弄丢了。"],
            ["Let's look for it together.", "我们一起找找吧。"],
            ["Thank you for your help.", "谢谢你的帮助。"]
          ]
        },
        {
          title: "Unit 3 My friends",
          desc: "外貌、性格与友谊",
          lines: [
            ["I have a good friend. His name is Tom.", "我有一个好朋友，他叫汤姆。"],
            ["He is tall and strong.", "他又高又壮。"],
            ["She has long hair and a big smile.", "她留着长发，笑容灿烂。"],
            ["He is quiet, but he plays basketball well.", "他很安静，但篮球打得很好。"],
            ["My friend often helps me with my maths.", "我的朋友经常帮我学数学。"],
            ["We share our snacks at lunch.", "午饭时我们分享零食。"],
            ["What do you usually do with your friends?", "你通常和朋友做什么？"],
            ["A friend in need is a friend indeed.", "患难见真情。"]
          ]
        },
        {
          title: "Unit 4 My home",
          desc: "房间、家具与位置",
          lines: [
            ["Welcome to my home.", "欢迎来到我家。"],
            ["There is a sofa in the living room.", "客厅里有一张沙发。"],
            ["The cat is sleeping in the bedroom.", "猫正在卧室里睡觉。"],
            ["The kitchen is small but clean.", "厨房虽小但很干净。"],
            ["My books are on the shelf.", "我的书在书架上。"],
            ["Where are the glasses? They are on the table.", "眼镜在哪里？在桌子上。"],
            ["My mother is cooking in the kitchen.", "我妈妈正在厨房做饭。"],
            ["I love my home.", "我爱我的家。"]
          ]
        }
      ]
    },

    {
      id: "p4b",
      title: "四年级下册 · 校园与天气",
      subtitle: "Unit 1–4 · 学校、时间、天气、农场",
      tag: "小学课本",
      level: "beginner",
      tone: "blue",
      scene: "sunrise",
      palette: "blue",
      category: "primary",
      intro: "学校楼层、时间表达、天气问答和农场购物，这一册开始让孩子说完整的日常信息。What time、What's the weather like 都是后面考试的常客。",
      units: [
        {
          title: "Unit 1 My school",
          desc: "学校场所与楼层",
          lines: [
            ["This is my school. It is big and beautiful.", "这是我的学校，又大又漂亮。"],
            ["The library is on the second floor.", "图书馆在二楼。"],
            ["The teachers' office is next to the library.", "教师办公室在图书馆旁边。"],
            ["Is there a music room in your school?", "你们学校有音乐教室吗？"],
            ["Yes, it's on the first floor.", "有，在一楼。"],
            ["Where is the art room?", "美术教室在哪里？"],
            ["We have thirty classrooms in our school.", "我们学校有三十间教室。"],
            ["Welcome to our school. Let me show you around.", "欢迎来我们学校，我带你参观。"]
          ]
        },
        {
          title: "Unit 2 What time is it?",
          desc: "时间与作息安排",
          lines: [
            ["What time is it now?", "现在几点了？"],
            ["It's nine o'clock.", "九点了。"],
            ["It's time for English class.", "该上英语课了。"],
            ["It's time to go to bed.", "该睡觉了。"],
            ["I get up at six in the morning.", "我早上六点起床。"],
            ["We have lunch at twelve.", "我们十二点吃午饭。"],
            ["Hurry up! It's time for school.", "快点！该上学了。"],
            ["Breakfast is ready.", "早饭准备好了。"]
          ]
        },
        {
          title: "Unit 3 Weather",
          desc: "天气、温度与建议",
          lines: [
            ["What's the weather like today?", "今天天气怎么样？"],
            ["It's sunny and warm.", "晴天，很暖和。"],
            ["It's cold outside. Put on your coat.", "外面很冷，穿上外套。"],
            ["It's rainy in Shanghai, but it's snowy in Beijing.", "上海下雨，北京下雪。"],
            ["Can I go outside now?", "我现在可以出去吗？"],
            ["Yes, but don't forget your umbrella.", "可以，但别忘了带伞。"],
            ["What's the temperature?", "温度是多少？"],
            ["It's twenty degrees today.", "今天二十度。"]
          ]
        },
        {
          title: "Unit 4 At the farm",
          desc: "农场动物与购物试穿",
          lines: [
            ["Look at the farm. There are many animals.", "看那个农场，有很多动物。"],
            ["These are carrots and those are tomatoes.", "这些是胡萝卜，那些是西红柿。"],
            ["Are these cows or horses?", "这些是奶牛还是马？"],
            ["How many sheep are there?", "有多少只羊？"],
            ["I like this red dress.", "我喜欢这条红裙子。"],
            ["How much is this T-shirt?", "这件T恤多少钱？"],
            ["Can I try it on?", "我可以试穿吗？"],
            ["They are too expensive.", "它们太贵了。"]
          ]
        }
      ]
    }
  ]);
})();
