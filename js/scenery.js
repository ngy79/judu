/* ===========================================================
   句读 · scenery — 课程封面矢量风景插画
   纯 SVG 生成，无外部图片，任意缩放都清晰
   =========================================================== */

(function () {

  var PAL = {
    mint:   { sky1: "#EDFAF4", sky2: "#C8EDDE", glow: "#FFFFFF", far: "#B6E3D1", mid: "#7CCBB0", near: "#45AB8D", dark: "#2C8A70" },
    blue:   { sky1: "#EFF5FE", sky2: "#D0E1FB", glow: "#FFFFFF", far: "#B9CFF3", mid: "#87ACE7", near: "#5787D0", dark: "#3A64A8" },
    violet: { sky1: "#F7F3FE", sky2: "#E1D8FB", glow: "#FFFFFF", far: "#CDC0F4", mid: "#A691E2", near: "#8069CA", dark: "#5F49A6" },
    amber:  { sky1: "#FFF9F0", sky2: "#FAE6C8", glow: "#FFF6E2", far: "#F4D6AA", mid: "#E6B578", near: "#CB8F4A", dark: "#A26D2E" },
    pink:   { sky1: "#FFF4F8", sky2: "#F9DCEA", glow: "#FFFFFF", far: "#F4C6DA", mid: "#E398BB", near: "#CA6D97", dark: "#A24C74" },
    dawn:   { sky1: "#FFF5EC", sky2: "#FBdAC4", glow: "#FFEBCE", far: "#F6C9B1", mid: "#DE9D83", near: "#C0735C", dark: "#96513F" },
    slate:  { sky1: "#EFF3F8", sky2: "#D5DDEA", glow: "#F8FAFD", far: "#B7C2D5", mid: "#8C9BB5", near: "#687691", dark: "#4A566D" },
    teal:   { sky1: "#EEFAF8", sky2: "#C6E9E4", glow: "#FFFFFF", far: "#B2DFD9", mid: "#7CC5BD", near: "#47A198", dark: "#2C7D76" },
    indigo: { sky1: "#F2F4FD", sky2: "#D8DEF9", glow: "#FFFFFF", far: "#BEC8F1", mid: "#909EE1", near: "#6877C6", dark: "#4B599B" },
    sand:   { sky1: "#FDFAF2", sky2: "#F2E7D0", glow: "#FFFDF6", far: "#E7D7B5", mid: "#D0B98A", near: "#B19968", dark: "#8A7446" }
  };

  var uidSeq = 0;
  function uid() { return "s" + (++uidSeq); }

  /* 同一 scene+palette 的渐变 id 固定，避免重复生成时 id 漂移 */
  function stableId(scene, palette) {
    return "sc-" + String(scene || "m") + "-" + String(palette || "p");
  }

  function open(c, id) {
    return '<defs><linearGradient id="sky' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + c.sky1 + '"/>' +
      '<stop offset="1" stop-color="' + c.sky2 + '"/>' +
      "</linearGradient></defs>" +
      '<rect width="400" height="160" fill="url(#sky' + id + ')"/>';
  }

  var SCENES = {

    /* 远山 */
    mountains: function (c) {
      return '<circle cx="318" cy="40" r="19" fill="' + c.glow + '" opacity=".95"/>' +
        '<ellipse cx="96" cy="38" rx="34" ry="9" fill="' + c.glow + '" opacity=".55"/>' +
        '<ellipse cx="128" cy="34" rx="22" ry="8" fill="' + c.glow + '" opacity=".45"/>' +
        '<path d="M-10 120 L58 60 L104 98 L166 40 L236 120 Z" fill="' + c.far + '"/>' +
        '<path d="M150 130 L232 56 L316 130 Z" fill="' + c.mid + '"/>' +
        '<path d="M-10 160 L-10 128 L56 108 L140 136 L228 114 L318 138 L410 116 L410 160 Z" fill="' + c.near + '"/>';
    },

    /* 城市天际线 */
    city: function (c) {
      return '<circle cx="330" cy="36" r="16" fill="' + c.glow + '" opacity=".9"/>' +
        '<rect x="0" y="92" width="34" height="68" fill="' + c.far + '"/>' +
        '<rect x="40" y="72" width="26" height="88" fill="' + c.far + '"/>' +
        '<rect x="72" y="100" width="30" height="60" fill="' + c.far + '"/>' +
        '<rect x="110" y="64" width="22" height="96" fill="' + c.far + '"/>' +
        '<rect x="140" y="86" width="36" height="74" fill="' + c.far + '"/>' +
        '<rect x="186" y="56" width="26" height="104" fill="' + c.mid + '"/>' +
        '<rect x="220" y="92" width="32" height="68" fill="' + c.mid + '"/>' +
        '<rect x="260" y="74" width="24" height="86" fill="' + c.mid + '"/>' +
        '<rect x="292" y="98" width="40" height="62" fill="' + c.mid + '"/>' +
        '<rect x="340" y="80" width="26" height="80" fill="' + c.mid + '"/>' +
        '<rect x="374" y="104" width="34" height="56" fill="' + c.mid + '"/>' +
        '<g fill="' + c.glow + '" opacity=".55">' +
        '<rect x="194" y="66" width="5" height="5"/><rect x="206" y="66" width="5" height="5"/>' +
        '<rect x="194" y="80" width="5" height="5"/><rect x="206" y="80" width="5" height="5"/>' +
        '<rect x="194" y="94" width="5" height="5"/><rect x="206" y="94" width="5" height="5"/>' +
        '<rect x="266" y="84" width="5" height="5"/><rect x="276" y="84" width="5" height="5"/>' +
        '<rect x="266" y="98" width="5" height="5"/><rect x="276" y="98" width="5" height="5"/>' +
        '<rect x="300" y="108" width="5" height="5"/><rect x="312" y="108" width="5" height="5"/>' +
        '<rect x="300" y="122" width="5" height="5"/><rect x="312" y="122" width="5" height="5"/>' +
        "</g>" +
        '<rect x="0" y="148" width="400" height="12" fill="' + c.near + '" opacity=".85"/>';
    },

    /* 海面日落 */
    sea: function (c) {
      return '<circle cx="200" cy="92" r="26" fill="' + c.glow + '" opacity=".95"/>' +
        '<ellipse cx="90" cy="46" rx="40" ry="8" fill="' + c.glow + '" opacity=".45"/>' +
        '<ellipse cx="300" cy="34" rx="30" ry="7" fill="' + c.glow + '" opacity=".4"/>' +
        '<rect x="0" y="96" width="400" height="64" fill="' + c.mid + '"/>' +
        '<rect x="0" y="96" width="400" height="64" fill="' + c.near + '" opacity=".55"/>' +
        '<g stroke="' + c.glow + '" stroke-linecap="round" opacity=".6">' +
        '<path d="M40 112 h44" stroke-width="3"/><path d="M130 122 h30" stroke-width="3"/>' +
        '<path d="M250 114 h52" stroke-width="3"/><path d="M320 132 h40" stroke-width="3"/>' +
        '<path d="M70 140 h60" stroke-width="3"/><path d="M186 104 h26" stroke-width="3"/>' +
        "</g>" +
        '<path d="M176 96 h48" stroke="' + c.glow + '" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
    },

    /* 树林 */
    forest: function (c) {
      function tree(x, base, h, fill, op) {
        var w = h * 0.52;
        return '<path d="M' + x + " " + (base - h) + " L" + (x + w) + " " + base + " L" + (x - w) + " " + base +
          ' Z" fill="' + fill + '" opacity="' + op + '"/>';
      }
      return '<circle cx="86" cy="42" r="17" fill="' + c.glow + '" opacity=".9"/>' +
        tree(40, 148, 62, c.far, ".8") + tree(96, 150, 84, c.far, ".75") +
        tree(160, 146, 58, c.far, ".7") + tree(214, 152, 76, c.mid, ".9") +
        tree(272, 148, 64, c.mid, ".85") + tree(330, 150, 88, c.near, ".95") +
        tree(382, 146, 54, c.near, ".9") +
        '<rect x="0" y="146" width="400" height="14" fill="' + c.dark + '" opacity=".55"/>';
    },

    /* 书桌 */
    desk: function (c) {
      return '<circle cx="332" cy="26" r="13" fill="' + c.glow + '" opacity=".85"/>' +
        /* 窗 */
        '<rect x="28" y="18" width="92" height="60" rx="5" fill="' + c.far + '" opacity=".7"/>' +
        '<path d="M74 18v60M28 48h92" stroke="' + c.glow + '" stroke-width="2.6" opacity=".9"/>' +
        /* 桌面 */
        '<rect x="0" y="120" width="400" height="40" fill="' + c.near + '"/>' +
        '<rect x="0" y="120" width="400" height="6" fill="' + c.dark + '" opacity=".35"/>' +
        /* 两本厚书，用白/深双色拉开对比 */
        '<rect x="146" y="98" width="122" height="22" rx="4" fill="' + c.glow + '" opacity=".95"/>' +
        '<rect x="146" y="98" width="11" height="22" rx="4" fill="' + c.dark + '" opacity=".55"/>' +
        '<rect x="160" y="76" width="98" height="22" rx="4" fill="' + c.dark + '" opacity=".8"/>' +
        '<rect x="160" y="76" width="9" height="22" rx="4" fill="' + c.glow + '" opacity=".45"/>' +
        /* 杯子 */
        '<rect x="298" y="92" width="26" height="28" rx="6" fill="' + c.glow + '"/>' +
        '<path d="M324 100h8a8 8 0 0 1 0 14h-8" stroke="' + c.dark + '" stroke-width="3" fill="none" opacity=".65"/>';
    },

    /* 教室黑板 */
    classroom: function (c) {
      return '<rect x="0" y="0" width="400" height="160" fill="' + c.sky1 + '"/>' +
        '<rect x="34" y="26" width="240" height="98" rx="6" fill="' + c.near + '"/>' +
        '<rect x="34" y="26" width="240" height="98" rx="6" fill="' + c.dark + '" opacity=".28"/>' +
        '<g stroke="' + c.glow + '" stroke-linecap="round" opacity=".72">' +
        '<path d="M56 52 h96" stroke-width="3"/>' +
        '<path d="M56 70 h150" stroke-width="3"/>' +
        '<path d="M56 88 h72" stroke-width="3"/>' +
        '<path d="M56 104 h120" stroke-width="3" opacity=".6"/>' +
        "</g>" +
        '<rect x="298" y="26" width="76" height="66" rx="4" fill="' + c.glow + '" opacity=".85"/>' +
        '<path d="M336 26 v66 M298 59 h76" stroke="' + c.mid + '" stroke-width="3"/>' +
        '<rect x="0" y="126" width="400" height="34" fill="' + c.mid + '"/>' +
        '<rect x="0" y="126" width="400" height="5" fill="' + c.dark + '" opacity=".3"/>';
    },

    /* 日出地平线 */
    sunrise: function (c) {
      return '<circle cx="200" cy="104" r="46" fill="' + c.glow + '" opacity=".9"/>' +
        '<circle cx="200" cy="104" r="62" fill="' + c.glow + '" opacity=".28"/>' +
        '<ellipse cx="88" cy="52" rx="42" ry="9" fill="' + c.glow + '" opacity=".5"/>' +
        '<ellipse cx="300" cy="40" rx="34" ry="8" fill="' + c.glow + '" opacity=".42"/>' +
        '<ellipse cx="230" cy="66" rx="26" ry="7" fill="' + c.glow + '" opacity=".35"/>' +
        '<rect x="0" y="108" width="400" height="52" fill="' + c.near + '"/>' +
        '<path d="M0 108 Q100 96 200 108 T400 108 L400 118 L0 118 Z" fill="' + c.mid + '" opacity=".8"/>';
    },

    /* 书架 */
    library: function (c) {
      var xs = [34, 72, 106, 148, 184, 222, 258, 296, 334];
      var hs = [58, 72, 50, 66, 78, 54, 70, 62, 74];
      var books = "";
      xs.forEach(function (x, i) {
        books += '<rect x="' + x + '" y="' + (118 - hs[i]) + '" width="26" height="' + hs[i] +
          '" rx="3" fill="' + (i % 2 ? c.dark : c.far) + '" opacity="' + (i % 2 ? ".78" : ".92") + '"/>' +
          '<rect x="' + (x + 5) + '" y="' + (118 - hs[i] + 9) + '" width="16" height="2.5" rx="1" fill="' + c.glow + '" opacity=".65"/>';
      });
      return '<circle cx="336" cy="26" r="13" fill="' + c.glow + '" opacity=".75"/>' +
        books +
        '<rect x="0" y="118" width="400" height="7" fill="' + c.dark + '" opacity=".42"/>' +
        '<rect x="0" y="125" width="400" height="35" fill="' + c.near + '"/>';
    },

    /* 星空夜读 */
    night: function (c) {
      var stars = "";
      [[40, 26], [88, 46], [130, 20], [176, 38], [222, 24], [262, 48], [302, 18],
       [350, 40], [374, 66], [62, 62], [196, 58], [246, 70], [110, 78]].forEach(function (p, i) {
        stars += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 1.5 : 2.3) +
          '" fill="' + c.glow + '" opacity="' + (i % 3 ? ".7" : ".95") + '"/>';
      });
      return stars +
        '<circle cx="316" cy="44" r="21" fill="' + c.glow + '" opacity=".95"/>' +
        '<circle cx="308" cy="38" r="21" fill="' + c.sky2 + '" opacity=".72"/>' +
        '<path d="M-10 160 L-10 120 L72 94 L152 122 L238 90 L322 124 L410 98 L410 160 Z" fill="' + c.far + '" opacity=".85"/>' +
        '<path d="M-10 160 L-10 142 L92 120 L192 146 L292 118 L410 142 L410 160 Z" fill="' + c.near + '"/>';
    },

    /* 花园 */
    garden: function (c) {
      var f = "";
      [[58, 118, 10], [108, 130, 8], [168, 116, 11], [228, 128, 9], [298, 118, 10], [354, 132, 8]].forEach(function (p, i) {
        f += '<rect x="' + (p[0] - 1.5) + '" y="' + p[1] + '" width="3" height="' + (152 - p[1]) + '" fill="' + c.mid + '" opacity=".8"/>' +
          '<circle cx="' + p[0] + '" cy="' + (p[1] - p[2] * 0.7) + '" r="' + p[2] + '" fill="' + (i % 2 ? c.far : c.mid) + '"/>' +
          '<circle cx="' + p[0] + '" cy="' + (p[1] - p[2] * 0.7) + '" r="' + (p[2] * 0.34) + '" fill="' + c.glow + '" opacity=".8"/>';
      });
      return '<circle cx="86" cy="34" r="15" fill="' + c.glow + '" opacity=".85"/>' +
        '<path d="M-10 160 L-10 134 Q100 114 200 136 T410 128 L410 160 Z" fill="' + c.near + '"/>' + f;
    },

    /* 声波（音标专题） */
    wave: function (c) {
      var arcs = "";
      for (var i = 1; i <= 4; i++) {
        arcs += '<circle cx="104" cy="84" r="' + (i * 25) + '" fill="none" stroke="' + c.far +
          '" stroke-width="2.4" opacity="' + (0.85 - i * 0.15).toFixed(2) + '"/>';
      }
      var hs = [16, 30, 46, 26, 56, 38, 20, 48, 32, 60, 24, 42];
      var bars = "";
      hs.forEach(function (h, i) {
        bars += '<rect x="' + (206 + i * 13) + '" y="' + (88 - h / 2) + '" width="6" height="' + h +
          '" rx="3" fill="' + (i % 2 ? c.mid : c.near) + '" opacity=".9"/>';
      });
      return arcs + bars +
        '<path d="M0 132 Q100 120 200 132 T400 126 L400 160 L0 160 Z" fill="' + c.near + '" opacity=".32"/>';
    }
  };

  var renderCache = {};
  var urlCache = {};

  var Scenery = {
    palettes: Object.keys(PAL),

    /* 返回可直接插入 DOM 的 SVG 字符串 */
    render: function (scene, palette) {
      var key = String(scene || "mountains") + "|" + String(palette || "mint");
      if (renderCache[key]) return renderCache[key];
      var c = PAL[palette] || PAL.mint;
      var fn = SCENES[scene] || SCENES.mountains;
      var id = stableId(scene, palette);
      var svg = '<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" ' +
        'xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        open(c, id) + fn(c, id) + "</svg>";
      renderCache[key] = svg;
      return svg;
    },

    /* 用作 CSS background-image（带缓存，避免每次重建首页都重算） */
    cssUrl: function (scene, palette) {
      var key = String(scene || "mountains") + "|" + String(palette || "mint");
      if (urlCache[key]) return urlCache[key];
      var url = 'url("data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(Scenery.render(scene, palette)) + '")';
      urlCache[key] = url;
      return url;
    },

    color: function (palette) {
      return PAL[palette] || PAL.mint;
    }
  };

  window.Scenery = Scenery;
})();
