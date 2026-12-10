/* ===========================================================
   句读 · sfx — 键盘敲击音效（Web Audio 实时合成，无需素材）
   五种手感预设，全部由噪声 + 金属泛音实时合成
   =========================================================== */

(function () {
  var ctx = null;
  var master = null;
  var noiseBuf = null;
  var customBuf = null;
  var lastPlay = 0;

  var PRESETS = {
    crisp: {
      name: "清脆青轴",
      desc: "高频咔哒 · 最亮",
      noiseFreq: 3400, q: 1.1, noiseGain: 0.55, noiseDecay: 0.035,
      ping: 3150, pingGain: 0.18, pingDecay: 0.028,
      thock: 150, thockGain: 0.1, thockDecay: 0.05
    },
    blue: {
      name: "利落蓝轴",
      desc: "脆响带金属感",
      noiseFreq: 4200, q: 1.6, noiseGain: 0.6, noiseDecay: 0.028,
      ping: 4100, pingGain: 0.22, pingDecay: 0.04,
      thock: 190, thockGain: 0.08, thockDecay: 0.04
    },
    brown: {
      name: "闷响茶轴",
      desc: "低沉 thock · 不吵",
      noiseFreq: 1800, q: 0.8, noiseGain: 0.34, noiseDecay: 0.045,
      ping: 1500, pingGain: 0.1, pingDecay: 0.03,
      thock: 110, thockGain: 0.24, thockDecay: 0.075
    },
    typewriter: {
      name: "复古打字机",
      desc: "机械撞击 + 回响",
      noiseFreq: 2600, q: 2.2, noiseGain: 0.5, noiseDecay: 0.05,
      ping: 2400, pingGain: 0.3, pingDecay: 0.09,
      thock: 90, thockGain: 0.3, thockDecay: 0.1
    },
    soft: {
      name: "静音薄膜",
      desc: "轻触感 · 图书馆可用",
      noiseFreq: 1200, q: 0.6, noiseGain: 0.16, noiseDecay: 0.03,
      ping: 900, pingGain: 0.04, pingDecay: 0.02,
      thock: 130, thockGain: 0.12, thockDecay: 0.05
    }
  };

  function ensure() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(ctx.destination);

    var len = Math.floor(ctx.sampleRate * 0.14);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    return ctx;
  }

  function resume() {
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  var Sfx = {
    PRESETS: PRESETS,

    unlock: function () {
      ensure();
      resume();
    },

    setVolume: function (v) {
      if (!ensure()) return;
      master.gain.value = Math.max(0, Math.min(1, v));
    },

    setCustom: function (dataUrl) {
      if (!ensure() || !dataUrl) { customBuf = null; return Promise.resolve(false); }
      return fetch(dataUrl)
        .then(function (r) { return r.arrayBuffer(); })
        .then(function (ab) { return new Promise(function (res, rej) { ctx.decodeAudioData(ab, res, rej); }); })
        .then(function (buf) { customBuf = buf; return true; })
        .catch(function () { customBuf = null; return false; });
    },

    play: function (presetName, opts) {
      opts = opts || {};
      if (!ensure()) return;
      resume();
      if (master.gain.value <= 0.001) return;

      /* 防止同一帧内叠太多 */
      var t = performance.now();
      if (t - lastPlay < 8) return;
      lastPlay = t;

      if (customBuf) {
        var s = ctx.createBufferSource();
        s.buffer = customBuf;
        s.playbackRate.value = 0.96 + Math.random() * 0.1;
        var g0 = ctx.createGain();
        g0.gain.value = opts.soft ? 0.5 : 0.85;
        s.connect(g0).connect(master);
        s.start();
        return;
      }

      var p = PRESETS[presetName] || PRESETS.crisp;
      var now = ctx.currentTime;
      var jitter = 0.93 + Math.random() * 0.15;

      /* 1. 噪声撞击 */
      var src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.playbackRate.value = jitter;
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = p.noiseFreq * jitter;
      bp.Q.value = p.q;
      var hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 700;
      var gn = ctx.createGain();
      gn.gain.setValueAtTime(0, now);
      gn.gain.linearRampToValueAtTime(p.noiseGain * (opts.soft ? 0.55 : 1), now + 0.0015);
      gn.gain.exponentialRampToValueAtTime(0.0001, now + p.noiseDecay);
      src.connect(bp).connect(hp).connect(gn).connect(master);
      src.start(now);
      src.stop(now + p.noiseDecay + 0.03);

      /* 2. 金属泛音 */
      var osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.ping * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(p.ping * jitter * 0.72, now + p.pingDecay);
      var gp = ctx.createGain();
      gp.gain.setValueAtTime(0, now);
      gp.gain.linearRampToValueAtTime(p.pingGain, now + 0.001);
      gp.gain.exponentialRampToValueAtTime(0.0001, now + p.pingDecay);
      osc.connect(gp).connect(master);
      osc.start(now);
      osc.stop(now + p.pingDecay + 0.02);

      /* 3. 低频撞击体 */
      var o2 = ctx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(p.thock * jitter, now);
      o2.frequency.exponentialRampToValueAtTime(p.thock * 0.6, now + p.thockDecay);
      var g2 = ctx.createGain();
      g2.gain.setValueAtTime(0, now);
      g2.gain.linearRampToValueAtTime(p.thockGain, now + 0.002);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + p.thockDecay);
      o2.connect(g2).connect(master);
      o2.start(now);
      o2.stop(now + p.thockDecay + 0.02);
    },

    /* 敲错时的钝响 */
    error: function (presetName) {
      if (!ensure()) return;
      resume();
      var now = ctx.currentTime;
      var o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(180, now);
      o.frequency.exponentialRampToValueAtTime(90, now + 0.13);
      var f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 900;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.16, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      o.connect(f).connect(g).connect(master);
      o.start(now); o.stop(now + 0.18);
    },

    /* 完成一题的小上扬：E5→G5→C6 大三和弦琶音 + 高频亮片，
       比原来的三声短音更饱满，接近参考产品的「答对」激励音 */
    success: function () {
      if (!ensure()) return;
      resume();
      if (master.gain.value <= 0.001) return;
      var now = ctx.currentTime + 0.015;

      var notes = [
        { f: 659.25, t: 0.00, g: 0.20, d: 0.34 },
        { f: 783.99, t: 0.075, g: 0.18, d: 0.38 },
        { f: 1046.5, t: 0.15, g: 0.22, d: 0.60 }
      ];
      notes.forEach(function (n) {
        [1, 2, 3].forEach(function (mul, k) {
          var o = ctx.createOscillator();
          o.type = k === 0 ? "triangle" : "sine";
          o.frequency.value = n.f * (mul === 2 ? 2.002 : (mul === 3 ? 2.997 : 1));
          var g = ctx.createGain();
          var t0 = now + n.t;
          var peak = n.g / (1 + k * 1.7);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(peak, t0 + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.d - k * 0.11);
          o.connect(g).connect(master);
          o.start(t0);
          o.stop(t0 + n.d + 0.05);
        });
      });

      /* 尾音亮片：一小段高频噪声，让声音更有「完成感」 */
      if (noiseBuf) {
        var src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        src.playbackRate.value = 2.6;
        var hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 5200;
        var gn = ctx.createGain();
        var t1 = now + 0.15;
        gn.gain.setValueAtTime(0.0001, t1);
        gn.gain.linearRampToValueAtTime(0.05, t1 + 0.01);
        gn.gain.exponentialRampToValueAtTime(0.0001, t1 + 0.42);
        src.connect(hp).connect(gn).connect(master);
        src.start(t1);
        src.stop(t1 + 0.45);
      }
    }
  };

  window.Sfx = Sfx;
})();
