/* ===========================================================
   句读 · dict — 本地词典（点词查义）
   词形还原：复数 / 三单 / 过去式 / 进行时 / 比较级
   =========================================================== */

(function () {
  var L = {
    /* ---- 代词 / 冠词 / 介词 ---- */
    i: { ipa: "/aɪ/", pos: "pron.", zh: "我" },
    me: { ipa: "/miː/", pos: "pron.", zh: "我（宾格）" },
    my: { ipa: "/maɪ/", pos: "pron.", zh: "我的" },
    you: { ipa: "/juː/", pos: "pron.", zh: "你；你们" },
    your: { ipa: "/jɔːr/", pos: "pron.", zh: "你的" },
    he: { ipa: "/hiː/", pos: "pron.", zh: "他" },
    she: { ipa: "/ʃiː/", pos: "pron.", zh: "她" },
    it: { ipa: "/ɪt/", pos: "pron.", zh: "它" },
    we: { ipa: "/wiː/", pos: "pron.", zh: "我们" },
    they: { ipa: "/ðeɪ/", pos: "pron.", zh: "他们" },
    them: { ipa: "/ðem/", pos: "pron.", zh: "他们（宾格）" },
    her: { ipa: "/hɜːr/", pos: "pron.", zh: "她的；她" },
    this: { ipa: "/ðɪs/", pos: "pron.", zh: "这个" },
    that: { ipa: "/ðæt/", pos: "conj./pron.", zh: "那个；引导从句" },
    there: { ipa: "/ðer/", pos: "adv.", zh: "那里；引导存在句" },
    who: { ipa: "/huː/", pos: "pron.", zh: "谁；关系代词" },
    what: { ipa: "/wʌt/", pos: "pron.", zh: "什么" },
    a: { ipa: "/ə/", pos: "art.", zh: "一个（不定冠词）" },
    an: { ipa: "/ən/", pos: "art.", zh: "一个（元音前）" },
    the: { ipa: "/ðə/", pos: "art.", zh: "这个／那个（定冠词）" },
    to: { ipa: "/tə/", pos: "prep.", zh: "到；不定式标记" },
    of: { ipa: "/əv/", pos: "prep.", zh: "……的" },
    in: { ipa: "/ɪn/", pos: "prep.", zh: "在……里" },
    on: { ipa: "/ɑːn/", pos: "prep.", zh: "在……上" },
    at: { ipa: "/ət/", pos: "prep.", zh: "在（某点／某时）" },
    from: { ipa: "/frəm/", pos: "prep.", zh: "从；来自" },
    with: { ipa: "/wɪð/", pos: "prep.", zh: "和……一起" },
    before: { ipa: "/bɪˈfɔːr/", pos: "prep./conj.", zh: "在……之前" },
    after: { ipa: "/ˈæftər/", pos: "prep./conj.", zh: "在……之后" },
    around: { ipa: "/əˈraʊnd/", pos: "prep.", zh: "环绕；到处" },
    since: { ipa: "/sɪns/", pos: "prep./conj.", zh: "自从" },
    if: { ipa: "/ɪf/", pos: "conj.", zh: "如果" },
    and: { ipa: "/ænd/", pos: "conj.", zh: "和；并且" },
    but: { ipa: "/bʌt/", pos: "conj.", zh: "但是" },
    or: { ipa: "/ɔːr/", pos: "conj.", zh: "或者" },
    when: { ipa: "/wen/", pos: "conj./adv.", zh: "当……时候；什么时候" },
    even: { ipa: "/ˈiːvn/", pos: "adv.", zh: "甚至" },
    not: { ipa: "/nɑːt/", pos: "adv.", zh: "不" },
    never: { ipa: "/ˈnevər/", pos: "adv.", zh: "从不" },
    very: { ipa: "/ˈveri/", pos: "adv.", zh: "非常" },
    much: { ipa: "/mʌtʃ/", pos: "adv.", zh: "很；许多" },
    too: { ipa: "/tuː/", pos: "adv.", zh: "也；太" },
    only: { ipa: "/ˈoʊnli/", pos: "adv.", zh: "仅仅" },
    still: { ipa: "/stɪl/", pos: "adv.", zh: "仍然" },
    often: { ipa: "/ˈɔːfən/", pos: "adv.", zh: "经常" },
    usually: { ipa: "/ˈjuːʒuəli/", pos: "adv.", zh: "通常" },
    sometimes: { ipa: "/ˈsʌmtaɪmz/", pos: "adv.", zh: "有时" },
    always: { ipa: "/ˈɔːlweɪz/", pos: "adv.", zh: "总是" },
    again: { ipa: "/əˈɡen/", pos: "adv.", zh: "再一次" },
    aloud: { ipa: "/əˈlaʊd/", pos: "adv.", zh: "大声地" },
    twice: { ipa: "/twaɪs/", pos: "adv.", zh: "两次" },
    then: { ipa: "/ðen/", pos: "adv.", zh: "然后" },
    now: { ipa: "/naʊ/", pos: "adv.", zh: "现在" },
    today: { ipa: "/təˈdeɪ/", pos: "adv.", zh: "今天" },
    tomorrow: { ipa: "/təˈmɑːroʊ/", pos: "adv.", zh: "明天" },
    here: { ipa: "/hɪr/", pos: "adv.", zh: "在这里" },
    home: { ipa: "/hoʊm/", pos: "n./adv.", zh: "家；在家" },
    down: { ipa: "/daʊn/", pos: "adv.", zh: "向下" },
    up: { ipa: "/ʌp/", pos: "adv.", zh: "向上" },
    away: { ipa: "/əˈweɪ/", pos: "adv.", zh: "离开；远去" },
    how: { ipa: "/haʊ/", pos: "adv.", zh: "怎样" },
    yes: { ipa: "/jes/", pos: "adv.", zh: "是的" },
    no: { ipa: "/noʊ/", pos: "adv.", zh: "不" },
    fine: { ipa: "/faɪn/", pos: "adj.", zh: "好的；健康的" },

    /* ---- 动词 ---- */
    be: { ipa: "/bi/", pos: "v.", zh: "是；存在" },
    am: { ipa: "/æm/", pos: "v.", zh: "是（我）" },
    is: { ipa: "/ɪz/", pos: "v.", zh: "是（第三人称单数）" },
    are: { ipa: "/ɑːr/", pos: "v.", zh: "是（复数／你）" },
    was: { ipa: "/wʌz/", pos: "v.", zh: "是（过去式）" },
    were: { ipa: "/wɜːr/", pos: "v.", zh: "是（过去式复数）" },
    have: { ipa: "/hæv/", pos: "v.", zh: "有" },
    has: { ipa: "/hæz/", pos: "v.", zh: "有（第三人称单数）" },
    had: { ipa: "/hæd/", pos: "v.", zh: "有（过去式）" },
    do: { ipa: "/duː/", pos: "v.", zh: "做" },
    does: { ipa: "/dʌz/", pos: "v.", zh: "做（第三人称单数）" },
    did: { ipa: "/dɪd/", pos: "v.", zh: "做（过去式）" },
    go: { ipa: "/ɡoʊ/", pos: "v.", zh: "去" },
    goes: { ipa: "/ɡoʊz/", pos: "v.", zh: "去（第三人称单数）" },
    get: { ipa: "/ɡet/", pos: "v.", zh: "得到；变得" },
    grow: { ipa: "/ɡroʊ/", pos: "v.", zh: "成长；生长" },
    come: { ipa: "/kʌm/", pos: "v.", zh: "来" },
    like: { ipa: "/laɪk/", pos: "v.", zh: "喜欢" },
    want: { ipa: "/wɑːnt/", pos: "v.", zh: "想要" },
    need: { ipa: "/niːd/", pos: "v.", zh: "需要" },
    help: { ipa: "/help/", pos: "v.", zh: "帮助" },
    make: { ipa: "/meɪk/", pos: "v.", zh: "做；使" },
    makes: { ipa: "/meɪks/", pos: "v.", zh: "使；制作（三单）" },
    take: { ipa: "/teɪk/", pos: "v.", zh: "拿；花费" },
    takes: { ipa: "/teɪks/", pos: "v.", zh: "需要；花费（三单）" },
    study: { ipa: "/ˈstʌdi/", pos: "v.", zh: "学习" },
    work: { ipa: "/wɜːrk/", pos: "v.", zh: "工作" },
    works: { ipa: "/wɜːrks/", pos: "v.", zh: "工作（三单）" },
    teach: { ipa: "/tiːtʃ/", pos: "v.", zh: "教" },
    teaches: { ipa: "/ˈtiːtʃɪz/", pos: "v.", zh: "教（三单）" },
    read: { ipa: "/riːd/", pos: "v.", zh: "读" },
    reads: { ipa: "/riːdz/", pos: "v.", zh: "读（三单）" },
    write: { ipa: "/raɪt/", pos: "v.", zh: "写" },
    writes: { ipa: "/raɪts/", pos: "v.", zh: "写（三单）" },
    play: { ipa: "/pleɪ/", pos: "v.", zh: "玩；打（球）" },
    watch: { ipa: "/wɑːtʃ/", pos: "v.", zh: "观看" },
    ride: { ipa: "/raɪd/", pos: "v.", zh: "骑" },
    begin: { ipa: "/bɪˈɡɪn/", pos: "v.", zh: "开始" },
    end: { ipa: "/end/", pos: "v./n.", zh: "结束；末尾" },
    keep: { ipa: "/kiːp/", pos: "v.", zh: "保持" },
    keeping: { ipa: "/ˈkiːpɪŋ/", pos: "v.", zh: "保持（动名词）" },
    feel: { ipa: "/fiːl/", pos: "v.", zh: "感觉" },
    open: { ipa: "/ˈoʊpən/", pos: "v.", zh: "打开" },
    opens: { ipa: "/ˈoʊpənz/", pos: "v.", zh: "打开（三单）" },
    type: { ipa: "/taɪp/", pos: "v.", zh: "打字" },
    types: { ipa: "/taɪps/", pos: "v.", zh: "打字（三单）" },
    catch: { ipa: "/kætʃ/", pos: "v.", zh: "抓住；听清" },
    slip: { ipa: "/slɪp/", pos: "v.", zh: "滑走；溜走" },
    use: { ipa: "/juːz/", pos: "v.", zh: "使用" },
    used: { ipa: "/juːzd/", pos: "v.", zh: "使用（过去式）；过去常常" },
    learn: { ipa: "/lɜːrn/", pos: "v.", zh: "学习" },
    learned: { ipa: "/lɜːrnd/", pos: "v.", zh: "学会（过去分词）" },
    live: { ipa: "/lɪv/", pos: "v.", zh: "居住" },
    lived: { ipa: "/lɪvd/", pos: "v.", zh: "居住（过去分词）" },
    rain: { ipa: "/reɪn/", pos: "v./n.", zh: "下雨；雨" },
    rains: { ipa: "/reɪnz/", pos: "v.", zh: "下雨（三单）" },
    stay: { ipa: "/steɪ/", pos: "v.", zh: "停留；待" },
    improve: { ipa: "/ɪmˈpruːv/", pos: "v.", zh: "提高；改进" },
    travel: { ipa: "/ˈtrævl/", pos: "v.", zh: "旅行" },
    believe: { ipa: "/bɪˈliːv/", pos: "v.", zh: "相信" },
    practice: { ipa: "/ˈpræktɪs/", pos: "n./v.", zh: "练习" },
    remember: { ipa: "/rɪˈmembər/", pos: "v.", zh: "记住" },
    speak: { ipa: "/spiːk/", pos: "v.", zh: "说话" },
    listen: { ipa: "/ˈlɪsn/", pos: "v.", zh: "听" },
    listening: { ipa: "/ˈlɪsnɪŋ/", pos: "v.", zh: "听（动名词）" },
    excuse: { ipa: "/ɪkˈskjuːz/", pos: "v.", zh: "原谅" },
    thank: { ipa: "/θæŋk/", pos: "v.", zh: "感谢" },
    wake: { ipa: "/weɪk/", pos: "v.", zh: "醒来" },
    wakes: { ipa: "/weɪks/", pos: "v.", zh: "醒来（三单）" },
    buy: { ipa: "/baɪ/", pos: "v.", zh: "买" },
    sleep: { ipa: "/sliːp/", pos: "v.", zh: "睡觉" },
    eat: { ipa: "/iːt/", pos: "v.", zh: "吃" },
    drink: { ipa: "/drɪŋk/", pos: "v.", zh: "喝" },
    know: { ipa: "/noʊ/", pos: "v.", zh: "知道" },
    think: { ipa: "/θɪŋk/", pos: "v.", zh: "想；认为" },
    say: { ipa: "/seɪ/", pos: "v.", zh: "说" },
    see: { ipa: "/siː/", pos: "v.", zh: "看见" },
    look: { ipa: "/lʊk/", pos: "v.", zh: "看" },
    find: { ipa: "/faɪnd/", pos: "v.", zh: "找到" },
    give: { ipa: "/ɡɪv/", pos: "v.", zh: "给" },
    put: { ipa: "/pʊt/", pos: "v.", zh: "放" },
    ask: { ipa: "/æsk/", pos: "v.", zh: "问" },
    answer: { ipa: "/ˈænsər/", pos: "v./n.", zh: "回答；答案" },
    will: { ipa: "/wɪl/", pos: "modal", zh: "将；会" },
    would: { ipa: "/wʊd/", pos: "modal", zh: "将会；愿意（委婉）" },
    can: { ipa: "/kæn/", pos: "modal", zh: "能" },
    could: { ipa: "/kʊd/", pos: "modal", zh: "能够（过去／委婉）" },
    should: { ipa: "/ʃʊd/", pos: "modal", zh: "应该" },
    must: { ipa: "/mʌst/", pos: "modal", zh: "必须" },
    become: { ipa: "/bɪˈkʌm/", pos: "v.", zh: "变成" },

    /* ---- 名词 ---- */
    teacher: { ipa: "/ˈtiːtʃər/", pos: "n.", zh: "老师" },
    name: { ipa: "/neɪm/", pos: "n.", zh: "名字" },
    town: { ipa: "/taʊn/", pos: "n.", zh: "城镇" },
    year: { ipa: "/jɪr/", pos: "n.", zh: "年" },
    years: { ipa: "/jɪrz/", pos: "n.", zh: "年（复数）" },
    school: { ipa: "/skuːl/", pos: "n.", zh: "学校" },
    people: { ipa: "/ˈpiːpl/", pos: "n.", zh: "人们；人" },
    family: { ipa: "/ˈfæməli/", pos: "n.", zh: "家庭" },
    father: { ipa: "/ˈfɑːðər/", pos: "n.", zh: "父亲" },
    mother: { ipa: "/ˈmʌðər/", pos: "n.", zh: "母亲" },
    hospital: { ipa: "/ˈhɑːspɪtl/", pos: "n.", zh: "医院" },
    sister: { ipa: "/ˈsɪstər/", pos: "n.", zh: "姐妹" },
    time: { ipa: "/taɪm/", pos: "n.", zh: "时间" },
    novel: { ipa: "/ˈnɑːvl/", pos: "n.", zh: "小说" },
    novels: { ipa: "/ˈnɑːvlz/", pos: "n.", zh: "小说（复数）" },
    basketball: { ipa: "/ˈbæskɪtbɔːl/", pos: "n.", zh: "篮球" },
    english: { ipa: "/ˈɪŋɡlɪʃ/", pos: "n.", zh: "英语" },
    dream: { ipa: "/driːm/", pos: "n.", zh: "梦想" },
    world: { ipa: "/wɜːrld/", pos: "n.", zh: "世界" },
    day: { ipa: "/deɪ/", pos: "n.", zh: "天；日子" },
    breakfast: { ipa: "/ˈbrekfəst/", pos: "n.", zh: "早餐" },
    bike: { ipa: "/baɪk/", pos: "n.", zh: "自行车" },
    class: { ipa: "/klæs/", pos: "n.", zh: "课；班级" },
    classes: { ipa: "/ˈklæsɪz/", pos: "n.", zh: "课程（复数）" },
    afternoon: { ipa: "/ˌæftərˈnuːn/", pos: "n.", zh: "下午" },
    morning: { ipa: "/ˈmɔːrnɪŋ/", pos: "n.", zh: "早晨" },
    evening: { ipa: "/ˈiːvnɪŋ/", pos: "n.", zh: "傍晚" },
    night: { ipa: "/naɪt/", pos: "n.", zh: "夜晚" },
    lunch: { ipa: "/lʌntʃ/", pos: "n.", zh: "午餐" },
    classmate: { ipa: "/ˈklæsmeɪt/", pos: "n.", zh: "同学" },
    classmates: { ipa: "/ˈklæsmeɪts/", pos: "n.", zh: "同学们" },
    dining: { ipa: "/ˈdaɪnɪŋ/", pos: "n.", zh: "用餐" },
    hall: { ipa: "/hɔːl/", pos: "n.", zh: "大厅；食堂" },
    weekend: { ipa: "/ˈwiːkend/", pos: "n.", zh: "周末" },
    weekends: { ipa: "/ˈwiːkendz/", pos: "n.", zh: "周末（复数）" },
    shopping: { ipa: "/ˈʃɑːpɪŋ/", pos: "n.", zh: "购物" },
    movie: { ipa: "/ˈmuːvi/", pos: "n.", zh: "电影" },
    friend: { ipa: "/frend/", pos: "n.", zh: "朋友" },
    friends: { ipa: "/frendz/", pos: "n.", zh: "朋友们" },
    saturday: { ipa: "/ˈsætərdeɪ/", pos: "n.", zh: "星期六" },
    bed: { ipa: "/bed/", pos: "n.", zh: "床" },
    schedule: { ipa: "/ˈskedʒuːl/", pos: "n.", zh: "日程；作息" },
    language: { ipa: "/ˈlæŋɡwɪdʒ/", pos: "n.", zh: "语言" },
    patience: { ipa: "/ˈpeɪʃns/", pos: "n.", zh: "耐心" },
    mistake: { ipa: "/mɪˈsteɪk/", pos: "n.", zh: "错误" },
    mistakes: { ipa: "/mɪˈsteɪks/", pos: "n.", zh: "错误（复数）" },
    part: { ipa: "/pɑːrt/", pos: "n.", zh: "部分" },
    process: { ipa: "/ˈprɑːses/", pos: "n.", zh: "过程" },
    word: { ipa: "/wɜːrd/", pos: "n.", zh: "单词" },
    notebook: { ipa: "/ˈnoʊtbʊk/", pos: "n.", zh: "笔记本" },
    song: { ipa: "/sɔːŋ/", pos: "n.", zh: "歌曲" },
    songs: { ipa: "/sɔːŋz/", pos: "n.", zh: "歌曲（复数）" },
    pronunciation: { ipa: "/prəˌnʌnsiˈeɪʃn/", pos: "n.", zh: "发音" },
    handbag: { ipa: "/ˈhændbæɡ/", pos: "n.", zh: "手提包" },
    city: { ipa: "/ˈsɪti/", pos: "n.", zh: "城市" },
    sentence: { ipa: "/ˈsentəns/", pos: "n.", zh: "句子" },
    sentences: { ipa: "/ˈsentənsɪz/", pos: "n.", zh: "句子（复数）" },
    memory: { ipa: "/ˈmeməri/", pos: "n.", zh: "记忆" },
    minute: { ipa: "/ˈmɪnɪt/", pos: "n.", zh: "分钟" },
    minutes: { ipa: "/ˈmɪnɪts/", pos: "n.", zh: "分钟（复数）" },
    ear: { ipa: "/ɪr/", pos: "n.", zh: "耳朵" },
    ears: { ipa: "/ɪrz/", pos: "n.", zh: "耳朵（复数）" },
    lin: { ipa: "/lɪn/", pos: "n.", zh: "林（人名）" },
    li: { ipa: "/liː/", pos: "n.", zh: "李（姓）" },
    ming: { ipa: "/mɪŋ/", pos: "n.", zh: "明（名）" },

    /* ---- 形容词 / 数词 ---- */
    good: { ipa: "/ɡʊd/", pos: "adj.", zh: "好的" },
    new: { ipa: "/nuː/", pos: "adj.", zh: "新的" },
    old: { ipa: "/oʊld/", pos: "adj.", zh: "老的；……岁的" },
    small: { ipa: "/smɔːl/", pos: "adj.", zh: "小的" },
    big: { ipa: "/bɪɡ/", pos: "adj.", zh: "大的" },
    high: { ipa: "/haɪ/", pos: "adj.", zh: "高的" },
    young: { ipa: "/jʌŋ/", pos: "adj.", zh: "年轻的" },
    younger: { ipa: "/ˈjʌŋɡər/", pos: "adj.", zh: "更小的（比较级）" },
    primary: { ipa: "/ˈpraɪmeri/", pos: "adj.", zh: "初级的；小学的" },
    free: { ipa: "/friː/", pos: "adj.", zh: "空闲的；免费的" },
    spoken: { ipa: "/ˈspoʊkən/", pos: "adj.", zh: "口语的" },
    perfect: { ipa: "/ˈpɜːrfɪkt/", pos: "adj.", zh: "完美的" },
    regular: { ipa: "/ˈreɡjələr/", pos: "adj.", zh: "规律的" },
    energetic: { ipa: "/ˌenərˈdʒetɪk/", pos: "adj.", zh: "精力充沛的" },
    natural: { ipa: "/ˈnætʃrəl/", pos: "adj.", zh: "自然的" },
    confident: { ipa: "/ˈkɑːnfɪdənt/", pos: "adj.", zh: "自信的" },
    afraid: { ipa: "/əˈfreɪd/", pos: "adj.", zh: "害怕的" },
    sure: { ipa: "/ʃʊr/", pos: "adj.", zh: "确定的" },
    one: { ipa: "/wʌn/", pos: "num.", zh: "一" },
    two: { ipa: "/tuː/", pos: "num.", zh: "二" },
    three: { ipa: "/θriː/", pos: "num.", zh: "三" },
    four: { ipa: "/fɔːr/", pos: "num.", zh: "四" },
    six: { ipa: "/sɪks/", pos: "num.", zh: "六" },
    eight: { ipa: "/eɪt/", pos: "num.", zh: "八" },
    ten: { ipa: "/ten/", pos: "num.", zh: "十" },
    eleven: { ipa: "/ɪˈlevn/", pos: "num.", zh: "十一" },
    eighteen: { ipa: "/ˌeɪˈtiːn/", pos: "num.", zh: "十八" },
    thirty: { ipa: "/ˈθɜːrti/", pos: "num.", zh: "三十" },
    more: { ipa: "/mɔːr/", pos: "adv./adj.", zh: "更多；更" }
  };

  /* 课程扩充词库（dict-ext.js）：只补缺失词条和字段，精编词条优先 */
  var EXT = window.DICT_EXT || {};
  Object.keys(EXT).forEach(function (k) {
    var e = EXT[k];
    if (!e || !e.length) return;
    if (!L[k]) {
      L[k] = { ipa: e[2] || "", pos: e[0] || "", zh: e[1] || "" };
    } else {
      if (!L[k].ipa && e[2]) L[k].ipa = e[2];
      if (!L[k].zh && e[1]) L[k].zh = e[1];
    }
  });

  var cache = {};

  function norm(w) {
    return String(w || "")
      .toLowerCase()
      .replace(/^[^a-z']+|[^a-z']+$/g, "")
      .replace(/^'+|'+$/g, "");
  }

  function candidates(w) {
    var out = [w];
    if (w.length > 4 && /ies$/.test(w)) out.push(w.slice(0, -3) + "y");
    if (w.length > 3 && /es$/.test(w)) out.push(w.slice(0, -2));
    if (w.length > 2 && /s$/.test(w)) out.push(w.slice(0, -1));
    if (w.length > 5 && /ing$/.test(w)) {
      out.push(w.slice(0, -3));
      out.push(w.slice(0, -3) + "e");
      if (/([a-z])\1$/.test(w.slice(0, -3))) out.push(w.slice(0, -4));
    }
    if (w.length > 4 && /ed$/.test(w)) {
      out.push(w.slice(0, -2));
      out.push(w.slice(0, -1));
      if (/([a-z])\1$/.test(w.slice(0, -2))) out.push(w.slice(0, -3));
    }
    if (w.length > 4 && /er$/.test(w)) out.push(w.slice(0, -2));
    if (w.length > 4 && /est$/.test(w)) out.push(w.slice(0, -3));
    return out;
  }

  var Dict = {
    norm: norm,

    lookup: function (raw) {
      var w = norm(raw);
      if (!w) return null;
      if (cache[w] !== undefined) return cache[w];
      var found = null;
      var cs = candidates(w);
      for (var i = 0; i < cs.length; i++) {
        if (L[cs[i]]) { found = L[cs[i]]; found.form = cs[i]; break; }
      }
      cache[w] = found;
      return found;
    },

    /* 用于「点词查义」的兜底展示 */
    describe: function (raw) {
      var w = norm(raw);
      var e = Dict.lookup(w);
      if (e) return { word: raw.replace(/[.,!?;:"“”]/g, ""), ipa: e.ipa, pos: e.pos, zh: e.zh };
      return {
        word: raw.replace(/[.,!?;:"“”]/g, ""),
        ipa: "",
        pos: "",
        zh: "词典释义整理中，可先听发音、看例句并收藏。"
      };
    },

    has: function (raw) { return !!Dict.lookup(raw); }
  };

  window.Dict = Dict;
})();
