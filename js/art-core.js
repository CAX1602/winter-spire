/* 冬相《白夜塔》美术核心：道具图标、LOOT_SPOTS、G 组件库 */
(function (root) {
  'use strict';
  var Art = root.Art;
  var INK = '#0d1822', BR = '#c99a4b', BL = '#f0cf7c';

  function miniCube(cx, cy, s, col) {
    var h = s * 0.6, x0 = cx - s, x1 = cx + s;
    return '<polygon points="' + cx + ',' + (cy - h * 1.6) + ' ' + x1 + ',' + (cy - h * 0.6) + ' ' + cx + ',' + (cy + h * 0.4) + ' ' + x0 + ',' + (cy - h * 0.6) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<polygon points="' + x0 + ',' + (cy - h * 0.6) + ' ' + cx + ',' + (cy + h * 0.4) + ' ' + cx + ',' + (cy + h * 2) + ' ' + x0 + ',' + (cy + h) + '" fill="' + Art.shade(col, 0.72) + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<polygon points="' + cx + ',' + (cy + h * 0.4) + ' ' + x1 + ',' + (cy - h * 0.6) + ' ' + x1 + ',' + (cy + h) + ' ' + cx + ',' + (cy + h * 2) + '" fill="' + Art.shade(col, 0.9) + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  Art.G = Art.G || {};
  var G = Art.G;
  G.miniCube = miniCube;
  G.miniCubeAt = function (cx, cy, s, col) { return miniCube(cx, cy, s, col); };

  function gem(cx, cy, w, h, col, rim) {
    var pts = cx + ',' + (cy - h) + ' ' + (cx + w) + ',' + cy + ' ' + cx + ',' + (cy + h) + ' ' + (cx - w) + ',' + cy;
    return '<polygon points="' + pts + '" fill="' + col + '" stroke="' + (rim || INK) + '" stroke-width="2.6"/>' +
      '<polygon points="' + cx + ',' + (cy - h) + ' ' + (cx + w * 0.45) + ',' + (cy - h * 0.12) + ' ' + cx + ',' + (cy + h * 0.4) + ' ' + (cx - w * 0.45) + ',' + (cy - h * 0.12) + '" fill="#ffffff" opacity=".34"/>' +
      '<path d="M ' + (cx - w * 0.4) + ' ' + (cy - h * 0.3) + ' L ' + cx + ' ' + (cy - h * 0.8) + '" stroke="#ffffff" stroke-width="2" opacity=".7"/>';
  }
  G.gem = gem;

  Art.ITEM_ICONS = {
    frost_lens: function () { return '<polygon points="32,5 55,18 55,46 32,59 9,46 9,18" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/><polygon points="32,11 49,21 49,43 32,53 15,43 15,21" fill="#8fd8ee" stroke="#16384a" stroke-width="2"/><polygon points="32,11 49,21 32,32 15,21" fill="#dff9ff" opacity=".7"/><path d="M22 26 L30 18 M26 36 L40 22" stroke="#fff" stroke-width="2.4" opacity=".85"/>'; },
    blue_core: function () { return '<circle cx="32" cy="33" r="27" fill="#3b8fe8" opacity=".2"/>' + miniCube(32, 30, 19, '#3b8fe8'); },
    mem_white: function () { return gem(32, 32, 17, 26, '#eef4f2', '#5d7684') + '<circle cx="32" cy="32" r="24" fill="#eef4f2" opacity=".1"/>'; },
    mem_black: function () { return gem(32, 32, 17, 26, '#3c364d', '#cfe2ee') + '<circle cx="32" cy="32" r="24" fill="#9b7bf0" opacity=".12"/>'; },
    mem_gold: function () { return gem(32, 32, 17, 26, '#e6b94c', '#5c3f10'); },
    ice_ore: function () { return '<g stroke="#173a4a" stroke-width="2"><polygon points="18,52 14,22 22,12 30,22 28,52" fill="#8fd8ee"/><polygon points="32,54 30,16 38,6 46,16 45,54" fill="#bfeffb"/><polygon points="44,52 44,26 51,18 57,28 54,52" fill="#6fbcd8"/></g><path d="M36 20 L36 46 M20 25 L21 46" stroke="#fff" stroke-width="2" opacity=".8"/>'; },
    brass_frame: function () { return '<circle cx="32" cy="32" r="25" fill="#1c2c38" stroke="#7d5928" stroke-width="8"/><circle cx="32" cy="32" r="25" fill="none" stroke="#f0cf7c" stroke-width="2.5"/><circle cx="32" cy="32" r="20" fill="none" stroke="#3a2812" stroke-width="2"/><circle cx="32" cy="5" r="3" fill="#f0cf7c"/>'; },
    lens_blank: function () { return '<circle cx="32" cy="32" r="24" fill="#9cc4d4" stroke="#7d5928" stroke-width="5"/><circle cx="32" cy="32" r="24" fill="none" stroke="#e8fbff" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M20 24 L28 20 M24 38 L38 26 M32 43 L43 35" stroke="#dff4fa" stroke-width="2.5" opacity=".8"/>'; },
    star_silver: function () { return '<path d="M10 34 Q32 58 54 34 L48 50 Q32 60 16 50 Z" fill="#c99a4b" stroke="#3a2812" stroke-width="2.5"/><ellipse cx="32" cy="34" rx="22" ry="7" fill="#e8f4ff" stroke="#4d6b80" stroke-width="2"/><g fill="#fff"><circle cx="22" cy="20" r="2.4"/><circle cx="33" cy="12" r="3"/><circle cx="43" cy="22" r="2.4"/><circle cx="28" cy="27" r="2"/><circle cx="39" cy="29" r="1.8"/></g>'; },
    flint: function () { return '<polygon points="12,40 20,16 40,11 54,27 47,49 23,52" fill="#30363f" stroke="#11161c" stroke-width="2.6"/><polygon points="20,16 40,11 34,28" fill="#5b6675"/><path d="M14 18 L4 10 M20 12 L18 3" stroke="#ffd966" stroke-width="2.5" stroke-linecap="round"/>'; },
    tinder: function () { return '<ellipse cx="32" cy="38" rx="24" ry="14" fill="#7a5c38" stroke="#2d1f10" stroke-width="2.5"/><g stroke="#c8a96e" stroke-width="2.2" fill="none"><path d="M12 38 Q24 24 48 34"/><path d="M16 46 Q34 26 52 40"/><path d="M18 30 Q38 42 46 28"/><path d="M22 48 Q30 30 44 44"/></g>'; },
    ember: function () { return Art.ITEM_ICONS.tinder() + '<path d="M33 6 C46 20 48 30 40 36 C32 40 20 34 23 24 C25 18 29 16 33 6 Z" fill="#f08a2e" stroke="#4a1c06" stroke-width="2"/><path d="M32 18 C38 25 37 31 32 33 C27 31 27 25 32 18 Z" fill="#ffe58a"/>'; },
    wedge: function () { return '<g transform="rotate(28 32 32)"><polygon points="24,8 40,8 36,50 28,56" fill="#a9c0cf" stroke="#1b2a35" stroke-width="2.5"/><polygon points="24,8 32,8 30,52 28,56" fill="#e8f6fc"/><rect x="20" y="6" width="24" height="8" rx="2" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/></g>'; },
    magnet: function () { return Art.viconInner('magnet', '#d84b38') && '<g transform="translate(32 35) scale(0.95)">' + Art.viconInner('magnet', '#d84b38') + '</g>'; },
    copper_wire: function () { return '<circle cx="29" cy="34" r="20" fill="none" stroke="#b86b38" stroke-width="7"/><circle cx="29" cy="34" r="20" fill="none" stroke="#f0b07c" stroke-width="2"/><circle cx="29" cy="34" r="12" fill="none" stroke="#d98b52" stroke-width="5"/><path d="M45 44 Q58 50 54 24" fill="none" stroke="#d98b52" stroke-width="4.5" stroke-linecap="round"/>'; },
    mag_fish: function () { return '<circle cx="24" cy="18" r="11" fill="#c99a4b" stroke="#3a2812" stroke-width="2.5"/><circle cx="24" cy="18" r="4" fill="#2c3e4c"/><path d="M30 26 Q42 34 40 40" fill="none" stroke="#d98b52" stroke-width="3"/><g transform="translate(40 47) scale(0.55)">' + Art.viconInner('magnet', '#d84b38') + '</g>'; },
    oil_flask: function () { return '<rect x="26" y="6" width="12" height="9" rx="2" fill="#8c6b49" stroke="#2d1f10" stroke-width="2"/><path d="M24 15 L40 15 L48 28 C52 44 46 56 32 56 C18 56 12 44 16 28 Z" fill="#d8a648" stroke="#3a2812" stroke-width="2.5"/><path d="M18 34 Q32 28 46 34 L44 48 Q32 54 20 48 Z" fill="#b87820" opacity=".65"/><path d="M22 24 L20 40" stroke="#fff4c8" stroke-width="3" opacity=".7"/>'; },
    sun_sigil: function () { var s = ''; for (var i = 0; i < 8; i++) s += '<polygon points="0,-29 5,-18 -5,-18" fill="#f0cf7c" stroke="#4d3510" stroke-width="1.5" transform="rotate(' + (i * 45) + ')"/>'; return '<g transform="translate(32 32)">' + s + '<circle cx="0" cy="0" r="18" fill="#e6b94c" stroke="#4d3510" stroke-width="2.5"/><circle cx="0" cy="0" r="9" fill="#fff0b8" stroke="#8c6220" stroke-width="2"/></g>'; },
    star_mirror: function () { return '<path d="M28 46 L36 46 L38 59 L26 59 Z" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/><circle cx="32" cy="26" r="22" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/><circle cx="32" cy="26" r="16" fill="#9fd8ee" stroke="#2b5a70" stroke-width="2"/><path d="M22 32 L36 18" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="32" cy="26" r="4" fill="#fff6cc"/>'; },
    ice_key: function () { return '<g transform="rotate(-35 32 32)"><polygon points="18,12 26,5 34,12 26,19" fill="none" stroke="#8fd8ee" stroke-width="5"/><path d="M26 19 L26 54 M26 44 L35 44 M26 52 L33 52" stroke="#8fd8ee" stroke-width="6" stroke-linecap="round"/><path d="M26 19 L26 54 M26 44 L35 44 M26 52 L33 52" stroke="#173a4a" stroke-width="1.5"/></g>'; },
    _default: function () { return miniCube(32, 31, 18, '#8fd0dc'); }
  };

  // ---------------- 槽位与通用组件 ----------------
  G.S = {
    A: [80, 234, 184, 354], B: [286, 86, 220, 196], C: [286, 304, 220, 282], D: [534, 270, 256, 316],
    E: [816, 86, 196, 180], F: [834, 286, 170, 300], G: [1034, 230, 172, 358], H: [534, 86, 256, 158]
  };
  G.HS = function (id, inner, slotKey) { return Art.hs(id, inner, G.S[slotKey]); };
  G.center = function (k) { var r = G.S[k]; return [r[0] + r[2] / 2, r[1] + r[3] / 2]; };

  Art.LOOT_SPOTS = {};
  function lootAt(k) { var r = G.S[k]; Art.LOOT_SPOTS._tmp = 1; return [r[0] + r[2] / 2, Math.round(r[1] + r[3] * 0.68), 0.68, 40]; }
  delete Art.LOOT_SPOTS._tmp;
  [['ped_sp', 'A'], ['ped_su', 'C'], ['ped_au', 'F'], ['pz_rul', 'D'], ['pz_rot', 'D'], ['rune_box', 'C'],
    ['ice_hole', 'D'], ['grate', 'C'], ['pz_mar', 'D'], ['ice_box', 'C'], ['pz_sud', 'D'], ['star_cab', 'C'],
    ['pz_pha', 'D'], ['pz_net', 'D']].forEach(function (p) { Art.LOOT_SPOTS[p[0]] = lootAt(p[1]); });
  Art.LOOT_SPOTS.brazier = [396, 434, 0.68, 40];

  G.drawIcicles = function (x0, x1, y, seed, col) {
    var r = Art.rng(seed || 11), o = '', x = x0;
    while (x < x1 - 8) {
      var w = 9 + r() * 12, len = 18 + r() * 44, gap = 6 + r() * 20;
      o += '<polygon points="' + x.toFixed(1) + ',' + y + ' ' + (x + w).toFixed(1) + ',' + y + ' ' + (x + w * 0.45).toFixed(1) + ',' + (y + len).toFixed(1) + '" fill="' + (col || '#9ccfe0') + '" opacity=".72" stroke="#d9f6ff" stroke-width="1"/>';
      x += w + gap;
    }
    return o;
  };
  G.shell = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#233746', wall2: '#192936', mortar: '#101d27', floorCol: '#122433', seed: seed || 7 });
    o += '<rect x="0" y="0" width="1280" height="52" fill="#0d1c2a"/><rect x="0" y="48" width="1280" height="9" fill="#2d4d63" stroke="#0b1722" stroke-width="2"/>';
    o += '<rect x="0" y="574" width="1280" height="14" fill="#1b3344" stroke="#0b1722" stroke-width="2"/>';
    o += '<rect x="0" y="588" width="1280" height="132" fill="#132b3c"/>';
    var r = Art.rng((seed || 7) * 31);
    for (var i = 0; i < 6; i++) {
      var fx = 60 + r() * 1100, fw = 40 + r() * 110;
      o += '<polygon points="' + fx.toFixed(0) + ',588 ' + (fx + fw).toFixed(0) + ',588 ' + (fx + fw * 1.9).toFixed(0) + ',720 ' + (fx - fw * 0.9).toFixed(0) + ',720" fill="' + (i % 2 ? '#6fe8b8' : '#3b8fe8') + '" opacity=".06"/>';
    }
    o += '<g stroke="#0a1a26" stroke-width="2" opacity=".65"><line x1="0" y1="614" x2="1280" y2="614"/><line x1="0" y1="648" x2="1280" y2="648"/><line x1="640" y1="588" x2="120" y2="720"/><line x1="640" y1="588" x2="1160" y2="720"/><line x1="640" y1="588" x2="640" y2="720"/></g>';
    o += '<ellipse cx="640" cy="320" rx="540" ry="270" fill="#8fd0dc" opacity=".05"/>';
    return o + G.drawIcicles(6, 1274, 55, (seed || 7) + 5);
  };
  G.snow = function (cx, cy, w) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="11" fill="#d8eef8" opacity=".8"/><ellipse cx="' + (cx - w * 0.3) + '" cy="' + (cy - 4) + '" rx="' + (w * 0.5) + '" ry="8" fill="#eef9ff" opacity=".85"/>';
  };
  G.auroraWin = function (cx, top, w, h, seed) {
    var x = cx - w / 2, r = Art.rng(seed || 3), o = '';
    o += '<rect x="' + (x - 9) + '" y="' + (top - 9) + '" width="' + (w + 18) + '" height="' + (h + 14) + '" rx="4" fill="#1a3042" stroke="#091520" stroke-width="3"/>';
    o += '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="#0a1d30"/>';
    for (var i = 0; i < 3; i++) {
      var yy = top + 26 + i * 28 + r() * 12, col = ['#4ad6a4', '#6fd8ea', '#9b7bf0'][i];
      o += '<path d="M ' + x + ' ' + (yy + 30) + ' Q ' + (cx - w * 0.2) + ' ' + (yy - 24) + ' ' + (x + w) + ' ' + (yy + 16) + ' L ' + (x + w) + ' ' + (yy + 44) + ' Q ' + (cx - w * 0.2) + ' ' + (yy + 4) + ' ' + x + ' ' + (yy + 56) + ' Z" fill="' + col + '" opacity=".3"/>';
    }
    for (var j = 0; j < 9; j++) o += '<circle cx="' + (x + 8 + r() * (w - 16)).toFixed(1) + '" cy="' + (top + 8 + r() * (h * 0.55)).toFixed(1) + '" r="' + (1 + r() * 1.3).toFixed(1) + '" fill="#e8fbff" opacity=".85"/>';
    o += '<polygon points="' + x + ',' + (top + h - 26) + ' ' + (x + w * 0.28) + ',' + (top + h - 58) + ' ' + (x + w * 0.56) + ',' + (top + h - 30) + ' ' + (x + w * 0.8) + ',' + (top + h - 50) + ' ' + (x + w) + ',' + (top + h - 28) + ' ' + (x + w) + ',' + (top + h) + ' ' + x + ',' + (top + h) + '" fill="#081420"/>';
    o += '<line x1="' + cx + '" y1="' + top + '" x2="' + cx + '" y2="' + (top + h) + '" stroke="#1a3042" stroke-width="8"/><line x1="' + x + '" y1="' + (top + h * 0.52) + '" x2="' + (x + w) + '" y2="' + (top + h * 0.52) + '" stroke="#1a3042" stroke-width="7"/>';
    o += '<rect x="' + (x - 15) + '" y="' + (top + h + 3) + '" width="' + (w + 30) + '" height="11" fill="#35566e" stroke="#0c1b28" stroke-width="2"/>';
    return o;
  };

  G.archDoorAt = function (slotKey, opt) {
    opt = opt || {}; var r = G.S[slotKey];
    var x0 = r[0] + 7, x1 = r[0] + r[2] - 7, dw = x1 - x0, cx = (x0 + x1) / 2;
    var bot = Math.min(588, r[1] + r[3]), top = r[1] + 8, ys = top + 58, glow = opt.glow || '#3b8fe8';
    var dOuter = 'M ' + (x0 - 6) + ' ' + bot + ' L ' + (x0 - 6) + ' ' + ys + ' Q ' + cx + ' ' + (top - 12) + ' ' + (x1 + 6) + ' ' + ys + ' L ' + (x1 + 6) + ' ' + bot + ' Z';
    var dInner = 'M ' + x0 + ' ' + bot + ' L ' + x0 + ' ' + (ys + 4) + ' Q ' + cx + ' ' + (top + 2) + ' ' + x1 + ' ' + (ys + 4) + ' L ' + x1 + ' ' + bot + ' Z';
    var o = '<ellipse cx="' + cx + '" cy="' + bot + '" rx="' + (dw * 0.62) + '" ry="8" fill="#000" opacity=".35"/>';
    o += '<path d="' + dOuter + '" fill="' + (opt.stone || '#36536a') + '" stroke="#0c1a26" stroke-width="3.5"/>';
    o += '<path d="' + dInner + '" fill="#0b1d2c" stroke="#142b3d" stroke-width="2.5"/>';
    o += '<path d="M ' + (cx - 34) + ' ' + bot + ' L ' + (cx - 28) + ' ' + (ys + 22) + ' Q ' + cx + ' ' + (top + 24) + ' ' + (cx + 28) + ' ' + (ys + 22) + ' L ' + (cx + 34) + ' ' + bot + ' Z" fill="' + glow + '" opacity=".14"/>';
    for (var i = 0; i < 3; i++) o += '<rect x="' + (cx - 32 - i * 8) + '" y="' + (bot - 20 - i * 14) + '" width="' + (64 + i * 16) + '" height="6" fill="#2d4b61" opacity=".8"/>';
    o += '<circle cx="' + cx + '" cy="' + (top + 62) + '" r="23" fill="#142c3e" stroke="' + BR + '" stroke-width="2.5"/>';
    o += (opt.motif || G.miniCubeAt(cx, top + 58, 11, glow));
    o += '<circle cx="' + (x1 - 18) + '" cy="' + (bot - 86) + '" r="6" fill="' + BL + '" stroke="#2b1e0e" stroke-width="2"/>';
    return o;
  };

  G.dots = function (digits, cx, y, col) {
    var ws = digits.map(function (d) { return Math.max(10, d * 6.4); }), total = ws[0] + ws[1] + ws[2] + 24, x = cx - total / 2, o = '';
    digits.forEach(function (d, i) {
      if (d === 0) o += '<circle cx="' + (x + 5).toFixed(1) + '" cy="' + y + '" r="3.4" fill="none" stroke="' + col + '" stroke-width="2"/>';
      for (var k = 0; k < d; k++) o += '<circle cx="' + (x + 3 + k * 6.4).toFixed(1) + '" cy="' + y + '" r="2.4" fill="' + col + '"/>';
      x += ws[i] + 12;
    });
    return o;
  };

  G.codePlate = function (cx, cy, code, col, lens) {
    var w = 200, h = 118, x = cx - w / 2, y = cy - h / 2, o = '';
    if (lens) o += '<rect x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="10" fill="' + (col || '#6fd8ea') + '" opacity=".28" filter="url(#blur6)"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>';
    o += '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="4" fill="none" stroke="#6e4f22" stroke-width="1.6"/>';
    o += Art.txt(cx, y + 66, code, 50, '#1e160c', 'font-weight="bold" letter-spacing="6"');
    var ds = String(code).split('').map(Number);
    o += G.dots(ds, cx, y + 96, '#1e160c');
    return o;
  };

  G.drawMural = function (kind, cx, cy) {
    var w = 184, h = 140, x = cx - w / 2, y = cy - h / 2, o = '';
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#2b2117" stroke="#c99a4b" stroke-width="4"/>';
    if (kind === 'spring') {
      o += '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="168" height="124" fill="#cfdfe2"/>';
      o += '<g stroke="#5a4632" stroke-width="3" fill="none"><path d="M' + (cx - 54) + ',' + (cy + 18) + ' Q' + cx + ',' + (cy + 40) + ' ' + (cx + 54) + ',' + (cy + 18) + '"/><path d="M' + (cx - 48) + ',' + (cy + 22) + ' Q' + cx + ',' + (cy + 30) + ' ' + (cx + 48) + ',' + (cy + 22) + '"/><path d="M' + (cx - 36) + ',' + (cy - 30) + ' L' + (cx - 52) + ',' + (cy - 52) + ' M' + (cx + 36) + ',' + (cy - 30) + ' L' + (cx + 52) + ',' + (cy - 52) + '" stroke="#6e5a42"/></g>';
      o += G.miniCubeAt(cx, cy - 12, 21, '#eef4f2');
      o += '<path d="M' + (cx - 40) + ',' + (cy - 4) + ' q-12 -18 -4 -30 q8 12 4 30" fill="#fff" stroke="#5d7684" stroke-width="1.5"/>';
      o += Art.brassPlate(cx, y + 96, 104, 23, '417', 18) + G.dots([4, 1, 7], cx, y + 128, '#2b1e0e');
    } else if (kind === 'summer') {
      o += '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="168" height="124" fill="#24121b"/>';
      o += '<circle cx="' + cx + '" cy="' + (cy - 16) + '" r="34" fill="#e8a64a" opacity=".2"/>';
      o += '<path d="M' + (x + 8) + ',' + (y + 8) + ' L' + (x + 62) + ',' + (y + 8) + ' Q' + (x + 38) + ',' + (cy - 6) + ' ' + (x + 46) + ',' + (cy + 22) + ' L' + (x + 8) + ',' + (cy + 24) + ' Z" fill="#9c2318" stroke="#5e110a" stroke-width="2"/>';
      o += '<path d="M' + (x + w - 8) + ',' + (y + 8) + ' L' + (x + w - 62) + ',' + (y + 8) + ' Q' + (x + w - 38) + ',' + (cy - 6) + ' ' + (x + w - 46) + ',' + (cy + 22) + ' L' + (x + w - 8) + ',' + (cy + 24) + ' Z" fill="#9c2318" stroke="#5e110a" stroke-width="2"/>';
      o += '<g fill="#0c080d" stroke="#f0cf7c" stroke-width="1.2"><circle cx="' + cx + '" cy="' + (cy - 32) + '" r="8"/><polygon points="' + (cx - 7) + ',' + (cy - 24) + ' ' + (cx + 7) + ',' + (cy - 24) + ' ' + (cx + 13) + ',' + (cy + 12) + ' ' + (cx - 13) + ',' + (cy + 12) + '"/><path d="M' + cx + ',' + (cy + 12) + ' L' + cx + ',' + (cy + 24) + '" stroke="#f0cf7c" stroke-width="2"/></g>';
      o += '<path d="M' + (cx - 12) + ',' + (cy - 14) + ' L' + (cx - 34) + ',' + (cy - 28) + ' M' + (cx + 12) + ',' + (cy - 14) + ' L' + (cx + 34) + ',' + (cy - 32) + '" stroke="#0c080d" stroke-width="4" stroke-linecap="round"/>';
      o += Art.brassPlate(cx, y + 96, 104, 23, '682', 18) + G.dots([6, 8, 2], cx, y + 128, '#f0cf7c');
    } else {
      o += '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="168" height="124" fill="#18222b"/>';
      o += '<path d="M' + (cx - 52) + ',' + (cy + 24) + ' L' + (cx - 52) + ',' + (cy - 22) + ' A52 44 0 0 1 ' + (cx + 52) + ',' + (cy - 22) + ' L' + (cx + 52) + ',' + (cy + 24) + '" fill="none" stroke="#5d666c" stroke-width="13"/>';
      o += '<path d="M' + (cx - 26) + ',' + (cy - 24) + ' C' + (cx - 30) + ',' + (cy - 2) + ' ' + (cx - 38) + ',' + (cy + 8) + ' ' + (cx - 38) + ',' + (cy + 12) + ' L' + (cx + 38) + ',' + (cy + 12) + ' C' + (cx + 38) + ',' + (cy + 8) + ' ' + (cx + 30) + ',' + (cy - 2) + ' ' + (cx + 26) + ',' + (cy - 24) + ' Z" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/>';
      o += '<circle cx="' + cx + '" cy="' + (cy + 17) + '" r="5" fill="#5c3f10"/><path d="M' + (cx - 48) + ',' + (cy + 4) + ' q-8 6 0 12 M' + (cx + 48) + ',' + (cy + 4) + ' q8 6 0 12" stroke="#e6b94c" stroke-width="2" fill="none"/>';
      o += Art.brassPlate(cx, y + 96, 104, 23, '935', 18) + G.dots([9, 3, 5], cx, y + 128, '#e6b94c');
    }
    return o;
  };
  G.muralHS = function (slotKey, id, kind, lens) {
    var r = G.S[slotKey], cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2 - 2, inner = G.drawMural(kind, cx, cy);
    if (lens) inner += '<rect x="' + (cx - 94) + '" y="' + (cy - 72) + '" width="188" height="144" fill="none" stroke="#7ff0ff" stroke-width="4" opacity=".85" filter="url(#blur6)"/><rect x="' + (cx - 92) + '" y="' + (cy - 70) + '" width="184" height="140" fill="none" stroke="#bfefff" stroke-width="2"/>';
    return G.HS(id, inner, slotKey);
  };

  G.puzzleAt = function (s, slotKey, key, accent, screenIcon) {
    var r = G.S[slotKey], cx = r[0] + r[2] / 2, done = !!s.flags['pzDone_' + key];
    var o = Art.SP.puzzleStand(cx, 316, 236, 270, accent, done);
    o += '<circle cx="' + cx + '" cy="292" r="19" fill="#122738" stroke="' + accent + '" stroke-width="2.5"/>' + G.miniCubeAt(cx, 288, 9, done ? '#8ef0a0' : accent);
    o += '<rect x="' + (cx - 88) + '" y="366" width="176" height="72" rx="5" fill="#0b1b28" stroke="' + accent + '" stroke-width="2.5"/>' + screenIcon;
    if (done) o += '<rect x="' + (cx - 74) + '" y="452" width="148" height="88" fill="#07131d" stroke="#c99a4b" stroke-width="3"/><rect x="' + (cx - 74) + '" y="452" width="148" height="10" fill="#87622c"/>';
    else o += '<rect x="' + (cx - 74) + '" y="452" width="148" height="88" rx="4" fill="#2c434f" stroke="#87622c" stroke-width="2.5"/><circle cx="' + cx + '" cy="496" r="10" fill="#1a2b36" stroke="#c99a4b" stroke-width="2"/>';
    return G.HS(keyHs(key), o, slotKey);
  };
  function keyHs(key) {
    return { wi_rotmaze: 'pz_rot', wi_marble: 'pz_mar', wi_sudoku: 'pz_sud', wi_phase: 'pz_pha', wi_rule: 'pz_rul', wi_net: 'pz_net' }[key];
  }

  G.crystalRes = function (slotKey, id, col, innerIcon) {
    var r = G.S[slotKey], cx = r[0] + r[2] / 2, bot = r[1] + r[3], cy = bot - 122;
    var o = '<ellipse cx="' + cx + '" cy="' + bot + '" rx="58" ry="8" fill="#000" opacity=".35"/>';
    o += '<path d="M' + (cx - 34) + ',' + bot + ' L' + (cx - 20) + ',' + (bot - 74) + ' L' + (cx + 20) + ',' + (bot - 74) + ' L' + (cx + 34) + ',' + bot + ' Z" fill="#264257" stroke="#0d1d2b" stroke-width="3"/>';
    o += '<ellipse cx="' + cx + '" cy="' + (bot - 74) + '" rx="34" ry="9" fill="#3b617d" stroke="#0d1d2b" stroke-width="2.5"/>';
    o += '<circle cx="' + cx + '" cy="' + (cy - 16) + '" r="52" fill="' + col + '" opacity=".2" filter="url(#blur14)"/>';
    o += gem(cx, cy - 16, 30, 40, col, '#e8fbff') + (innerIcon || '');
    o += '<path d="M' + (cx - 22) + ',' + (bot - 30) + ' h44" stroke="#c99a4b" stroke-width="4"/>';
    return G.HS(id, o, slotKey);
  };

  G.slotPed = function (slotKey, id, col, placed, itemId, isCube) {
    var r = G.S[slotKey], cx = r[0] + r[2] / 2, top = r[1] + 8, bot = r[1] + r[3], w = r[2];
    var pw = Math.min(w * 0.76, 148), o = '<ellipse cx="' + cx + '" cy="' + bot + '" rx="' + (pw * 0.7) + '" ry="8" fill="#000" opacity=".4"/>';
    o += '<rect x="' + (cx - pw / 2 - 8) + '" y="' + (bot - 26) + '" width="' + (pw + 16) + '" height="26" fill="#1a3142" stroke="#0b1924" stroke-width="2.5"/>';
    o += '<polygon points="' + (cx - pw * 0.4) + ',' + (top + 80) + ' ' + (cx + pw * 0.4) + ',' + (top + 80) + ' ' + (cx + pw * 0.46) + ',' + (bot - 26) + ' ' + (cx - pw * 0.46) + ',' + (bot - 26) + '" fill="#25445a" stroke="#0d1d2b" stroke-width="3"/>';
    o += '<rect x="' + (cx - pw * 0.48) + '" y="' + (top + 58) + '" width="' + (pw * 0.96) + '" height="24" fill="#3a637f" stroke="#0d1d2b" stroke-width="2.5"/>';
    o += '<path d="M' + (cx - pw * 0.22) + ',' + (top + 96) + ' L' + (cx - pw * 0.18) + ',' + (bot - 40) + '" stroke="#6fa2ba" stroke-width="3" opacity=".45"/>';
    var ny = top + 104, nh = Math.min(128, bot - 44 - ny);
    o += '<rect x="' + (cx - 44) + '" y="' + ny + '" width="88" height="' + nh + '" rx="4" fill="#0c1e2d" stroke="' + col + '" stroke-width="3"/>';
    if (placed) {
      o += '<circle cx="' + cx + '" cy="' + (ny + nh / 2) + '" r="40" fill="' + col + '" opacity=".3" filter="url(#blur6)"/>';
      if (itemId) o += '<g transform="translate(' + (cx - 32) + ',' + (ny + nh / 2 - 32) + ')">' + Art.itemInner(itemId) + '</g>';
      else o += G.miniCubeAt(cx, ny + nh / 2 - 6, 26, col);
    } else if (isCube) {
      o += G.miniCubeAt(cx, ny + nh / 2 - 4, 22, '#274f78').replace(/fill="#274f78"/g, 'fill="none"');
    } else {
      o += gem(cx, ny + nh / 2, 18, 28, '#10283a', col);
    }
    if (!isCube && !placed) o += '<g transform="translate(' + (cx - 18) + ',' + (top + 12) + ') scale(0.56)">' + Art.itemInner(itemId) + '</g>';
    else if (isCube) o += G.miniCubeAt(cx, top + 30, 15, col);
    return G.HS(id, o, slotKey);
  };

  G.symSvg = function (sym, cx, cy, scale) {
    var s = '';
    if (sym === 'sun') s = '<circle cx="0" cy="0" r="14" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/><g stroke="#f0cf7c" stroke-width="4"><line x1="0" y1="-25" x2="0" y2="-19"/><line x1="0" y1="19" x2="0" y2="25"/><line x1="-25" y1="0" x2="-19" y2="0"/><line x1="19" y1="0" x2="25" y2="0"/></g>';
    else if (sym === 'moon') s = '<path d="M 12 -24 A 25 25 0 1 0 12 24 A 19 19 0 1 1 12 -24 Z" fill="#e8dbb0" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'wave') s = '<path d="M -24 -10 Q -12 -22 0 -10 T 24 -10 M -24 6 Q -12 -6 0 6 T 24 6" fill="none" stroke="#8fd0dc" stroke-width="5" stroke-linecap="round"/>';
    else if (sym === 'star') s = '<polygon points="0,-26 7,-7 26,0 7,7 0,26 -7,7 -26,0 -7,-7" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'diamond') s = '<polygon points="0,-24 20,0 0,24 -20,0" fill="#d8b46a" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'tri') s = '<polygon points="0,-24 24,20 -24,20" fill="#c9a24e" stroke="#1c140a" stroke-width="3.5"/>';
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + (scale || 0.85) + ')">' + s + '</g>';
  };

  G.keeper = function (slotKey) {
    var r = G.S[slotKey], bot = r[1] + r[3] - 4, cx = r[0] + r[2] / 2 + 14;
    var o = Art.shadow(cx - 44, bot, 0.68, 0.72).replace('<g transform="translate(' + (cx - 44) + ',' + bot + ') scale(0.68)"', '<g transform="translate(' + (cx - 44) + ',' + bot + ') scale(-0.68,0.68)"');
    o += '<g transform="translate(' + cx + ',' + bot + ') scale(0.76)">';
    o += '<ellipse cx="0" cy="2" rx="62" ry="10" fill="#000" opacity=".45"/>';
    o += '<path d="M-38 -212 C-48 -150 -56 -70 -60 0 L60 0 C56 -70 48 -150 38 -212 Z" fill="#dcebf2" stroke="#223a4a" stroke-width="3.5"/>';
    o += '<path d="M-20 -206 C-24 -140 -26 -60 -28 0 M18 -206 C22 -140 26 -60 30 0" stroke="#a8c8d8" stroke-width="4" fill="none"/>';
    o += '<path d="M-44 -188 C-62 -140 -64 -102 -52 -88 L-36 -96 C-40 -130 -36 -160 -30 -180 Z M44 -188 C62 -140 64 -102 52 -88 L36 -96 C40 -130 36 -160 30 -180 Z" fill="#c4dde9" stroke="#223a4a" stroke-width="3"/>';
    o += '<rect x="-38" y="-118" width="76" height="10" rx="4" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/>';
    o += '<path d="M-36 -214 C-44 -258 -24 -288 0 -288 C26 -288 44 -258 36 -214 C20 -202 -20 -202 -36 -214 Z" fill="#eef7fb" stroke="#223a4a" stroke-width="3.5"/>';
    o += '<ellipse cx="3" cy="-240" rx="23" ry="29" fill="#0b1620"/><circle cx="-4" cy="-244" r="3" fill="#8fe8ff"/><circle cx="11" cy="-244" r="3" fill="#8fe8ff"/>';
    return G.HS('keeper', o + '</g>', slotKey);
  };
})(typeof window !== 'undefined' ? window : globalThis);
