/* ===========================================================
   句读 · lib-daily-extra — 日常口语扩展
   6 个真实生活场景，每个 2 个单元
   =========================================================== */
(function () {
  var B = window.SEED && window.SEED.registerBooks;
  if (!B) return;

  B([
    {
      id: "d-phone",
      title: "打电话与预约",
      subtitle: "2 个单元 · 打电话、留言、订位、改约",
      tag: "日常口语",
      level: "intermediate",
      tone: "mint",
      scene: "desk",
      palette: "mint",
      category: "daily",
      intro: "电话里没有表情和手势，全靠句子撑住场面。这一课把找人、留言、打错、订位、改约的常用表达练成条件反射。",
      units: [
        {
          title: "Unit 1 打电话",
          desc: "找人与留言",
          lines: [
            ["Hello, this is Li Ming speaking.", "你好，我是李明。"],
            ["May I speak to Mr. Smith, please?", "请问史密斯先生在吗？"],
            ["Hold on, please. I'll put you through.", "请稍等，我帮您转接。"],
            ["Sorry, he's not available right now.", "抱歉，他现在不在。"],
            ["Can I take a message?", "需要我留言吗？"],
            ["Please tell him to call me back.", "请让他给我回电话。"],
            ["I'm sorry, I think I have the wrong number.", "抱歉，我可能打错了。"],
            ["The line is busy. Please try again later.", "电话占线，请稍后再拨。"]
          ]
        },
        {
          title: "Unit 2 预约",
          desc: "订餐、看医生与改约",
          lines: [
            ["I'd like to book a table for four.", "我想订一张四人桌。"],
            ["We have a table at seven thirty.", "我们七点半有一张桌子。"],
            ["Could I make an appointment for Monday?", "我可以预约周一吗？"],
            ["The doctor is fully booked until Friday.", "医生到周五都排满了。"],
            ["I need to change my appointment.", "我需要更改预约。"],
            ["Can I cancel the booking without a fee?", "取消预订要收费吗？"],
            ["Please arrive ten minutes early.", "请提前十分钟到。"],
            ["See you then. Thank you.", "到时见，谢谢。"]
          ]
        }
      ]
    },

    {
      id: "d-bank",
      title: "银行与办事",
      subtitle: "2 个单元 · 开户取钱、邮寄包裹",
      tag: "日常口语",
      level: "intermediate",
      tone: "blue",
      scene: "city",
      palette: "blue",
      category: "daily",
      intro: "开户、取钱、挂失、寄包裹，这些事看着琐碎，真到了柜台一句都说不出来就麻烦了。八句一个单元，把流程用英语走一遍。",
      units: [
        {
          title: "Unit 1 银行业务",
          desc: "开户、取钱与挂失",
          lines: [
            ["I'd like to open a bank account.", "我想开一个银行账户。"],
            ["Could you fill in this form, please?", "请填一下这张表。"],
            ["I want to withdraw some money.", "我想取一些钱。"],
            ["The ATM is around the corner.", "自动取款机在拐角处。"],
            ["I lost my bank card yesterday.", "我昨天丢了银行卡。"],
            ["We'll send a new card to your address.", "我们会把新卡寄到您的地址。"],
            ["Is there a service charge for this?", "这个收手续费吗？"],
            ["Please keep your receipt and password safe.", "请保管好您的回执和密码。"]
          ]
        },
        {
          title: "Unit 2 邮局与快递",
          desc: "寄件与取件",
          lines: [
            ["What time does the post office close?", "邮局几点关门？"],
            ["I need to mail this package to Shanghai.", "我要把这个包裹寄到上海。"],
            ["How long will it take to arrive?", "多久能到？"],
            ["It usually takes two or three days.", "通常需要两三天。"],
            ["Could you weigh it for me?", "你能帮我称一下吗？"],
            ["I'd like to send this by express.", "我想用快递寄这个。"],
            ["I'm here to pick up my parcel.", "我来取我的包裹。"],
            ["Please show me your ID and tracking number.", "请出示您的身份证和单号。"]
          ]
        }
      ]
    },

    {
      id: "d-job",
      title: "求职面试",
      subtitle: "2 个单元 · 自我介绍、经历、提问",
      tag: "日常口语",
      level: "advanced",
      tone: "slate",
      scene: "city",
      palette: "slate",
      category: "daily",
      intro: "面试不是背答案，而是把“我是谁、我能做什么、我为什么来”说清楚。这一课给你一套能直接用的句子框架。",
      units: [
        {
          title: "Unit 1 面试开场",
          desc: "自我介绍与优势",
          lines: [
            ["I'm here for the interview at ten.", "我是来参加十点面试的。"],
            ["Please tell me about yourself.", "请介绍一下你自己。"],
            ["I graduated from university last year.", "我去年大学毕业。"],
            ["I'm good at communication and teamwork.", "我擅长沟通和团队合作。"],
            ["What are your strengths and weaknesses?", "你的优点和缺点是什么？"],
            ["I learn quickly and I'm not afraid of challenges.", "我学得快，也不怕挑战。"],
            ["Why do you want this job?", "你为什么想要这份工作？"],
            ["I believe my skills can help the team grow.", "我相信我的能力可以帮助团队成长。"]
          ]
        },
        {
          title: "Unit 2 经历与结果",
          desc: "工作经验、提问与等待",
          lines: [
            ["I worked as an intern in a tech company.", "我在一家科技公司实习过。"],
            ["My main task was to organise weekly meetings.", "我的主要任务是组织每周例会。"],
            ["I improved the process and saved time.", "我改进了流程，节省了时间。"],
            ["Can you give me an example?", "你能举个例子吗？"],
            ["Sure. Let me tell you about a project.", "当然，我讲一个项目的情况。"],
            ["Do you have any questions for us?", "你有什么问题要问我们吗？"],
            ["When can I expect to hear from you?", "我什么时候能收到回复？"],
            ["Thank you for your time. Have a nice day.", "感谢您的时间，祝您愉快。"]
          ]
        }
      ]
    },

    {
      id: "d-school",
      title: "校园生活口语",
      subtitle: "2 个单元 · 请假、笔记、考试",
      tag: "日常口语",
      level: "beginner",
      tone: "mint",
      scene: "classroom",
      palette: "mint",
      category: "daily",
      intro: "请假、借笔记、交报告、组学习小组——每天都在发生的校园对话。句子短，场景真，学完就能开口。",
      units: [
        {
          title: "Unit 1 课堂与作业",
          desc: "请假、笔记与截止日期",
          lines: [
            ["I missed class yesterday because I was ill.", "我昨天生病没去上课。"],
            ["Could you share the notes with me?", "你能把笔记分享给我吗？"],
            ["The teacher explained the rule again.", "老师又讲了一遍这条规则。"],
            ["I have to hand in my report by Friday.", "我必须在周五前交报告。"],
            ["Do you know what the homework is?", "你知道作业是什么吗？"],
            ["We need to finish the group project this week.", "我们这周要完成小组项目。"],
            ["I'm not sure about question three.", "我对第三题不太确定。"],
            ["Let's ask the teacher after class.", "下课后我们问问老师吧。"]
          ]
        },
        {
          title: "Unit 2 考试与活动",
          desc: "备考、运动会与信心",
          lines: [
            ["Our class is preparing for the sports meet.", "我们班正在为运动会做准备。"],
            ["The library is a quiet place to study.", "图书馆是安静学习的地方。"],
            ["Let's form a study group before the exam.", "考试前我们组个学习小组吧。"],
            ["I'm confident that hard work will pay off.", "我相信努力会有回报。"],
            ["Remember to review your notes every day.", "记得每天复习笔记。"],
            ["Don't stay up too late before the test.", "考试前不要熬夜太晚。"],
            ["Good luck with your exam tomorrow.", "祝你明天考试顺利。"],
            ["Thanks. The same to you.", "谢谢，也祝你好运。"]
          ]
        }
      ]
    },

    {
      id: "d-hospital",
      title: "看病就医口语",
      subtitle: "2 个单元 · 描述症状、买药复诊",
      tag: "日常口语",
      level: "intermediate",
      tone: "amber",
      scene: "city",
      palette: "amber",
      category: "daily",
      intro: "头疼、发烧、咳嗽怎么用英语说清楚？这一课从挂号到取药，把就医流程里最需要的句子都练一遍。",
      units: [
        {
          title: "Unit 1 描述症状",
          desc: "头痛、发烧与咳嗽",
          lines: [
            ["I've had a headache for three days.", "我头疼三天了。"],
            ["Do you have a fever?", "你发烧吗？"],
            ["I'll take your temperature first.", "我先给你量体温。"],
            ["You need to take this medicine after meals.", "这药需要饭后服用。"],
            ["Is it serious, doctor?", "医生，严重吗？"],
            ["Don't worry. It's only a common cold.", "别担心，只是普通感冒。"],
            ["Stay home and rest for two days.", "在家休息两天。"],
            ["Remember to drink plenty of water.", "记得多喝水。"]
          ]
        },
        {
          title: "Unit 2 买药与复诊",
          desc: "药店、过敏与复诊",
          lines: [
            ["I'd like some medicine for a cough.", "我想买一些治咳嗽的药。"],
            ["Do you have anything for a sore throat?", "有治嗓子疼的药吗？"],
            ["Are you allergic to any medicine?", "你对什么药过敏吗？"],
            ["Take one pill three times a day.", "一天三次，一次一片。"],
            ["How much should I take each time?", "每次吃多少？"],
            ["I feel much better now, thank you.", "我现在好多了，谢谢。"],
            ["I'd like to make a follow-up appointment.", "我想预约复诊。"],
            ["Keep warm and get enough sleep.", "注意保暖，保证睡眠。"]
          ]
        }
      ]
    },

    {
      id: "d-travel",
      title: "机场与出行口语",
      subtitle: "2 个单元 · 值机、安检、延误",
      tag: "日常口语",
      level: "intermediate",
      tone: "violet",
      scene: "sea",
      palette: "violet",
      category: "daily",
      intro: "值机选座、托运行李、安检、航班延误——出国旅行最常遇到的就是这些场面。把句子准备好，机场里不慌。",
      units: [
        {
          title: "Unit 1 值机与登机",
          desc: "选座、行李与登机口",
          lines: [
            ["I'd like a window seat, please.", "我想要靠窗的座位。"],
            ["Is this flight direct or does it stop over?", "这趟航班是直飞还是经停？"],
            ["Where can I check in my luggage?", "我在哪里托运行李？"],
            ["How long is the boarding time?", "登机时间有多长？"],
            ["Follow the signs to Gate 12.", "跟着指示牌去 12 号登机口。"],
            ["Could you help me with my suitcase?", "你能帮我拿一下行李箱吗？"],
            ["Please have your passport ready.", "请准备好护照。"],
            ["Have a safe trip!", "一路平安！"]
          ]
        },
        {
          title: "Unit 2 延误与转机",
          desc: "延误、改签与问路",
          lines: [
            ["My flight was delayed for two hours.", "我的航班延误了两个小时。"],
            ["What time will the plane take off?", "飞机什么时候起飞？"],
            ["Can I change to an earlier flight?", "我可以改签到更早的航班吗？"],
            ["I have a connecting flight at three.", "我三点有一趟转机航班。"],
            ["Where is the transfer counter?", "转机柜台在哪里？"],
            ["Is there a shuttle bus to the city centre?", "有去市中心的摆渡车吗？"],
            ["How much does a taxi to the hotel cost?", "打车去酒店要多少钱？"],
            ["Could you show me on the map?", "你能在地图上指给我看吗？"]
          ]
        }
      ]
    }
  ]);
})();
