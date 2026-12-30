/* ===========================================================
   句读 · store — 本地状态与持久化（localStorage）
   =========================================================== */

(function () {
  var KEY = "judu.state.v1";

  var DEFAULTS = {
    settings: {
      /* 朗读 */
      voiceMode: "natural",     // natural | system
      accent: "us",             // us | uk
      gender: "male",           // male | female
      voiceURI: "",             // 手动指定的音色，空=自动挑选最佳
      pitch: 1,
      rate: 1,
      repeat: 1,
      interval: 0,              // 秒
      autoPlayNext: true,
      autoPlayWord: true,
      clickWordPlay: true,
      preferHuman: true,
      /* 键盘音效 */
      sfxEnabled: true,
      sfxPreset: "crisp",       // crisp | blue | brown | typewriter | soft
      sfxVolume: 0.7,
      sfxOnError: true,
      /* 外观 */
      theme: "mint",
      density: "normal",
      /* 界面 */
      showZh: true,
      showIpa: true,
      showWordIpa: false,     // 听写模式单词下方显示音标
      showGrammar: false,
      showTimer: true,
      showImage: true,
      /* 键盘 */
      vkbdForce: false,          // 强制启用内置虚拟键盘（手机端检测不到触屏时用）
      /* 规则 */
      strict: false,            // 严格：大小写与标点都要对
      autoNext: false,
      spaceCommit: true,
      showHintOnWrong: true,
      showResult: true,         // 答题后显示结果面板（语法/统计/收藏）
      showGhost: false,         // 答案灰字：空格上常显灰色答案
      autoGhost: false,         // 进入新词块自动显示答案
    },
    notebook: [],
    favorites: {},    // 收藏的句子：{ "courseId|idx": true }
    images: {},
    progress: {},
    history: [],
    study: {},        // 每日学习时长（秒）：{ "2026-12-30": 1320 }
    imported: [],
    lastCourse: "c1",
    lastMode: "dictation",
    lastLevel: "advanced",
    coins: 200
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function deepMerge(base, extra) {
    var out = clone(base);
    if (!extra || typeof extra !== "object") return out;
    Object.keys(extra).forEach(function (k) {
      var v = extra[k];
      if (v && typeof v === "object" && !Array.isArray(v) && out[k] && typeof out[k] === "object" && !Array.isArray(out[k])) {
        out[k] = deepMerge(out[k], v);
      } else if (v !== undefined) {
        out[k] = v;
      }
    });
    return out;
  }

  var state = clone(DEFAULTS);
  var subs = [];

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) state = deepMerge(DEFAULTS, JSON.parse(raw));
    } catch (e) {
      console.warn("[store] 读取失败，使用默认值", e);
    }
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("[store] 保存失败（可能超出配额）", e);
    }
  }

  var emitTimer = null;
  function emit() {
    clearTimeout(emitTimer);
    emitTimer = setTimeout(function () {
      subs.forEach(function (fn) { try { fn(state); } catch (e) { console.error(e); } });
    }, 40);
  }

  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  var Store = {
    state: state,

    init: function () {
      load();
      Store.state = state;
      return state;
    },

    sub: function (fn) { subs.push(fn); return function () { subs = subs.filter(function (f) { return f !== fn; }); }; },

    save: function () { persist(); emit(); },

    set: function (path, value) {
      var parts = path.split(".");
      var o = state;
      for (var i = 0; i < parts.length - 1; i++) {
        if (!o[parts[i]] || typeof o[parts[i]] !== "object") o[parts[i]] = {};
        o = o[parts[i]];
      }
      o[parts[parts.length - 1]] = value;
      persist(); emit();
    },

    get: function (path, fallback) {
      var parts = path.split(".");
      var o = state;
      for (var i = 0; i < parts.length; i++) {
        if (o == null) return fallback;
        o = o[parts[i]];
      }
      return o === undefined ? fallback : o;
    },

    /* ---------- 课程 ---------- */
    courses: function () {
      var seed = (window.SEED && window.SEED.courses) ? window.SEED.courses : [];
      var list = seed.concat(state.imported || []);
      /* 旧版零散小课本标记为 hidden，不再出现在课程列表，
         但通过 course(id) 仍可打开（最近练习、收藏来源） */
      return list.filter(function (c) { return !c.hidden; });
    },

    course: function (id) {
      var seed = (window.SEED && window.SEED.courses) ? window.SEED.courses : [];
      var all = seed.concat(state.imported || []);
      for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
      var list = Store.courses();
      return list[0] || null;
    },

    /* ---------- 进度 ---------- */
    progressOf: function (courseId) {
      return state.progress[courseId] || { done: [], mastered: 0, tries: 0, right: 0 };
    },

    markDone: function (courseId, idx, correct, mode) {
      var p = state.progress[courseId] || { done: [], mastered: 0, tries: 0, right: 0 };
      if (p.done.indexOf(idx) < 0) p.done.push(idx);
      p.tries = (p.tries || 0) + 1;
      if (correct) p.right = (p.right || 0) + 1;
      state.progress[courseId] = p;

      state.history.push({
        ts: Date.now(),
        day: dayKey(),
        courseId: courseId,
        idx: idx,
        mode: mode || "dictation",
        correct: !!correct
      });
      if (state.history.length > 3000) state.history = state.history.slice(-2000);

      persist(); emit();
    },

    markMastered: function (courseId, idx) {
      var p = state.progress[courseId] || { done: [], mastered: 0, tries: 0, right: 0 };
      if (p.done.indexOf(idx) < 0) p.done.push(idx);
      p.mastered = (p.mastered || 0) + 1;
      state.progress[courseId] = p;
      state.coins = (state.coins || 0) + 2;
      persist(); emit();
    },

    /* 重置某门课的练习进度（收藏 / 生词本保留） */
    resetCourse: function (courseId) {
      if (state.progress[courseId]) {
        delete state.progress[courseId];
        persist(); emit();
      }
    },

    /* ---------- 收藏 ---------- */
    favKey: function (courseId, idx) { return courseId + "|" + idx; },
    isFavorited: function (courseId, idx) {
      return !!state.favorites[Store.favKey(courseId, idx)];
    },
    toggleFavorite: function (courseId, idx) {
      var k = Store.favKey(courseId, idx);
      if (state.favorites[k]) {
        delete state.favorites[k];
        persist(); emit();
        return false;
      } else {
        state.favorites[k] = true;
        persist(); emit();
        return true;
      }
    },

    /* ---------- 生词本 ---------- */
    inNotebook: function (kind, key) {
      return state.notebook.some(function (n) {
        return n.kind === kind && (kind === "word" ? n.word.toLowerCase() === String(key).toLowerCase() : n.en === key);
      });
    },

    addWord: function (w) {
      if (Store.inNotebook("word", w.word)) return false;
      state.notebook.unshift({
        id: "w" + Date.now() + Math.random().toString(36).slice(2, 6),
        kind: "word",
        word: w.word,
        ipa: w.ipa || "",
        pos: w.pos || "",
        zh: w.zh || "",
        src: w.src || "",
        ts: Date.now()
      });
      persist(); emit();
      return true;
    },

    addSentence: function (s) {
      if (Store.inNotebook("sentence", s.en)) return false;
      state.notebook.unshift({
        id: "s" + Date.now() + Math.random().toString(36).slice(2, 6),
        kind: "sentence",
        en: s.en,
        zh: s.zh || "",
        src: s.src || "",
        ts: Date.now()
      });
      persist(); emit();
      return true;
    },

    addPhrase: function (p) {
      if (Store.inNotebook("phrase", p.en)) return false;
      state.notebook.unshift({
        id: "p" + Date.now() + Math.random().toString(36).slice(2, 6),
        kind: "phrase",
        en: p.en,
        zh: p.zh || "",
        src: p.src || "",
        ts: Date.now()
      });
      persist(); emit();
      return true;
    },

    /* 收藏切换：返回 true=已收藏，false=已取消 */
    toggleWordItem: function (w) {
      var hit = state.notebook.filter(function (n) {
        return n.kind === "word" && n.word.toLowerCase() === String(w.word).toLowerCase();
      })[0];
      if (hit) { Store.removeNotebook(hit.id); return false; }
      Store.addWord(w);
      return true;
    },

    togglePhraseItem: function (p) {
      var hit = state.notebook.filter(function (n) {
        return n.kind === "phrase" && n.en === p.en;
      })[0];
      if (hit) { Store.removeNotebook(hit.id); return false; }
      Store.addPhrase(p);
      return true;
    },

    toggleSentenceItem: function (s) {
      var hit = state.notebook.filter(function (n) {
        return n.kind === "sentence" && n.en === s.en;
      })[0];
      if (hit) { Store.removeNotebook(hit.id); return false; }
      Store.addSentence(s);
      return true;
    },

    removeNotebook: function (id) {
      state.notebook = state.notebook.filter(function (n) { return n.id !== id; });
      persist(); emit();
    },

    /* ---------- 配图 ---------- */
    imageKey: function (courseId, idx) { return courseId + ":" + idx; },

    getImage: function (courseId, idx) {
      return state.images[Store.imageKey(courseId, idx)] || null;
    },

    setImage: function (courseId, idx, src) {
      var k = Store.imageKey(courseId, idx);
      if (src) state.images[k] = src;
      else delete state.images[k];
      persist(); emit();
    },

    /* ---------- 统计 ---------- */
    todayCount: function () {
      var k = dayKey();
      return state.history.filter(function (h) { return h.day === k; }).length;
    },

    streak: function () {
      var days = {};
      state.history.forEach(function (h) { days[h.day] = 1; });
      var n = 0;
      var d = new Date();
      if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
      while (days[dayKey(d)]) {
        n++;
        d.setDate(d.getDate() - 1);
      }
      return n;
    },

    /* ---------- 学习时长与签到 ---------- */
    CHECKIN_MINUTES: 20,

    addStudySeconds: function (sec) {
      sec = Math.round(sec || 0);
      if (sec <= 0) return;
      var k = dayKey();
      var before = state.study[k] || 0;
      var after = before + sec;
      state.study[k] = after;
      persist();
      /* 每满 1 分钟才通知界面刷新，避免每 15 秒重绘一次 */
      if (Math.floor(before / 60) !== Math.floor(after / 60)) emit();
    },

    studyMinutes: function (day) {
      return Math.floor((state.study[day] || 0) / 60);
    },

    isCheckedIn: function (day) {
      return (state.study[day] || 0) >= 20 * 60;
    },

    checkinStreak: function () {
      var n = 0;
      var d = new Date();
      if (!Store.isCheckedIn(dayKey(d))) d.setDate(d.getDate() - 1);
      while (Store.isCheckedIn(dayKey(d))) {
        n++;
        d.setDate(d.getDate() - 1);
      }
      return n;
    },

    monthCheckin: function (year, month) {
      var days = new Date(year, month + 1, 0).getDate();
      var todayKey = dayKey();
      var out = [];
      for (var i = 1; i <= days; i++) {
        var k = dayKey(new Date(year, month, i));
        out.push({
          day: i,
          key: k,
          minutes: Store.studyMinutes(k),
          checked: Store.isCheckedIn(k),
          isToday: k === todayKey,
          future: k > todayKey
        });
      }
      return out;
    },

    totals: function () {
      var h = state.history;
      var right = h.filter(function (x) { return x.correct; }).length;
      var courses = Store.courses();
      var totalSentences = 0;
      courses.forEach(function (c) { totalSentences += (c.sentences || []).length; });
      var doneSet = {};
      Object.keys(state.progress).forEach(function (cid) {
        (state.progress[cid].done || []).forEach(function (i) { doneSet[cid + ":" + i] = 1; });
      });
      return {
        attempts: h.length,
        right: right,
        accuracy: h.length ? Math.round(right / h.length * 100) : 0,
        sentencesDone: Object.keys(doneSet).length,
        totalSentences: totalSentences,
        words: state.notebook.filter(function (n) { return n.kind === "word"; }).length,
        sentencesSaved: state.notebook.filter(function (n) { return n.kind === "sentence"; }).length
      };
    },

    last14: function () {
      var out = [];
      for (var i = 13; i >= 0; i--) {
        var d = new Date();
        d.setDate(d.getDate() - i);
        var k = dayKey(d);
        out.push({
          day: k,
          label: (d.getMonth() + 1) + "/" + d.getDate(),
          count: state.history.filter(function (h) { return h.day === k; }).length
        });
      }
      return out;
    },

    /* ---------- 导入 ---------- */
    addImportedCourse: function (course) {
      course.id = "imp" + Date.now();
      course.imported = true;
      state.imported.push(course);
      persist(); emit();
      return course;
    },

    resetAll: function () {
      state = clone(DEFAULTS);
      Store.state = state;
      persist(); emit();
    },

    exportJSON: function () { return JSON.stringify(state, null, 2); },

    dayKey: dayKey
  };

  window.Store = Store;
})();
