/* 四相引擎 · 美术与图形符号核心（纯字符串，无 DOM，浏览器与 Node 共用） */
(function (root) {
  'use strict';
  var Art = root.Art = root.Art || {};
  Art.P = {
    ink: '#15120e', wall1: '#8d846b', wall2: '#736a53', wallD: '#4f4837',
    wain1: '#3d2f21', wain2: '#2a2016', floor1: '#36281c', floor2: '#1e160f',
    wood1: '#38281b', wood2: '#533c28', wood3: '#705238', wood4: '#8c6b49',
    brass: '#c99a4b', brassD: '#87622c', brassL: '#f0cf7c', paper: '#e5d7b3', paperD: '#bda980', bone: '#ede3ca',
    red: '#9c3324', redL: '#d8523a', teal: '#4d857e', tealL: '#88bdb0',
    iron: '#2b3032', ironL: '#4c5558', steel: '#7c8587', black: '#0b0a08', grey: '#8a887d'
  };
  Art.DIM = { W: 1280, H: 720, FLOOR: 588, WALL_TOP: 58, DOOR_W: 156, DOOR_H: 350, DOOR_TOP: 238, DOOR_BOT: 588, WIN_W: 170, WIN_TOP: 164, WIN_SILL: 408, BENCH_SEAT: 503, BENCH_BACK: 410, DESK_TOP: 440, COUNTER_TOP: 380, CAB_TOP: 236, CAB_BOT: 588 };
  Art._uid = 0;
  Art._curView = '';
  Art.HS_BOUNDS = {};
  Art.SCENES = Art.SCENES || {};
  Art.LOOT_SPOTS = Art.LOOT_SPOTS || {};
  Art.ITEM_ICONS = Art.ITEM_ICONS || {};
  Art.modalHooks = Art.modalHooks || {};
  Art.CUSTOM_MODALS = Art.CUSTOM_MODALS || {};

  Art.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  Art.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  Art.txt = function (x, y, s, size, fill, extra) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" fill="' + (fill || Art.P.ink) + '" font-family="\'KaiTi\',\'STKaiti\',\'Georgia\',serif" ' + (extra || '') + '>' + Art.esc(s) + '</text>';
  };
  Art.baseDefs = function () {
    return '<filter id="rough" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '<filter id="rough2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G"/></filter>' +
      '<filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '<filter id="blur14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="grainF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch" result="t"/><feColorMatrix in="t" type="saturate" values="0"/></filter>' +
      '<radialGradient id="vig" cx="50%" cy="47%" r="72%"><stop offset="52%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#070605" stop-opacity=".66"/></radialGradient>' +
      '<linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2c1f"/><stop offset="1" stop-color="#1b130d"/></linearGradient>' +
      '<linearGradient id="woodG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5c422c"/><stop offset=".5" stop-color="#432f1f"/><stop offset="1" stop-color="#2e2015"/></linearGradient>' +
      '<linearGradient id="brassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0cf7c"/><stop offset=".45" stop-color="#c99a4b"/><stop offset="1" stop-color="#7d5928"/></linearGradient>' +
      '<linearGradient id="ironG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#222729"/><stop offset=".4" stop-color="#4a5356"/><stop offset="1" stop-color="#1c2022"/></linearGradient>' +
      '<linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cdd8cc" stop-opacity=".42"/><stop offset=".45" stop-color="#8aa195" stop-opacity=".2"/><stop offset="1" stop-color="#dce8dc" stop-opacity=".36"/></linearGradient>' +
      '<radialGradient id="lampGlow"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".55"/><stop offset=".5" stop-color="#e8a64a" stop-opacity=".18"/><stop offset="1" stop-color="#e8a64a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="redGlow"><stop offset="0" stop-color="#e84b30" stop-opacity=".5"/><stop offset=".55" stop-color="#9c2316" stop-opacity=".22"/><stop offset="1" stop-color="#6e130c" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="lensGlow"><stop offset="0" stop-color="#f4d882" stop-opacity=".18"/><stop offset="1" stop-color="#d49c3c" stop-opacity="0"/></radialGradient>';
  };
  Art.grain = function (extra) {
    return '<g pointer-events="none">' + (extra || '') + '<rect width="1280" height="720" filter="url(#grainF)" opacity=".11" style="mix-blend-mode:overlay"/><rect width="1280" height="720" fill="url(#vig)"/></g>';
  };
  Art.hs = function (id, inner, rect) {
    var r = rect || [0, 0, 0, 0];
    if (Art._curView) { Art.HS_BOUNDS[Art._curView] = Art.HS_BOUNDS[Art._curView] || {}; Art.HS_BOUNDS[Art._curView][id] = r.slice(); }
    return '<g class="hs" data-hs="' + id + '"><g class="hs-art" pointer-events="none">' + inner + '</g><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="rgba(0,0,0,0)" pointer-events="all"/></g>';
  };
  Art.scene = function (view, state) {
    Art._curView = view; Art.HS_BOUNDS[view] = {};
    var fn = Art.SCENES[view];
    var body = fn ? fn(state || {}) : '<rect width="1280" height="720" fill="#222"/>';
    Art._curView = '';
    body += Art.pendingLootLayer(state || {}, view);
    if (Art.EXTRA_SCENE_OVERLAY) body += Art.EXTRA_SCENE_OVERLAY(state || {}, view) || '';
    var all = '<defs>' + Art.baseDefs() + (Art._extraDefs || '') + '</defs>' + body + Art.grain(Art._sceneOverlay ? Art._sceneOverlay(state || {}, view) : '');
    Art._extraDefs = ''; Art._sceneOverlay = null;
    var u = 'u' + (++Art._uid) + '_';
    all = all.replace(/id="([^"]+)"/g, 'id="' + u + '$1"').replace(/url\(#([^)]+)\)/g, 'url(#' + u + '$1)');
    return '<svg class="scene-svg" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">' + all + '</svg>';
  };
  Art.svgWrap = function (viewBox, inner, extraDefs, cls) {
    var u = 'u' + (++Art._uid) + '_';
    var all = '<defs>' + Art.baseDefs() + (extraDefs || '') + '</defs>' + inner;
    all = all.replace(/id="([^"]+)"/g, 'id="' + u + '$1"').replace(/url\(#([^)]+)\)/g, 'url(#' + u + '$1)');
    return '<svg class="' + (cls || '') + '" viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg">' + all + '</svg>';
  };

  Art.shell = function (opt) {
    opt = opt || {}; var P = Art.P;
    var kind = opt.kind || 'normal', r = Art.rng(opt.seed || 7), o = '';
    var wc1 = opt.wall1 || P.wall1, wc2 = opt.wall2 || P.wall2;
    if (kind === 'stone') { wc1 = opt.wall1 || '#54564f'; wc2 = opt.wall2 || '#3e403b'; }
    o += '<rect width="1280" height="720" fill="' + wc2 + '"/><rect x="0" y="50" width="1280" height="538" fill="' + wc1 + '"/>';
    if (kind === 'normal') {
      o += '<g filter="url(#rough2)" opacity=".08" pointer-events="none">';
      for (var i = 0; i < 4; i++) {
        var px = 60 + r() * 1100, py = 90 + r() * 320, pw = 60 + r() * 90, ph = 24 + r() * 36;
        o += '<path d="M ' + px.toFixed(0) + ' ' + py.toFixed(0) + ' q ' + (pw * .3).toFixed(0) + ' -12 ' + (pw * .6).toFixed(0) + ' 4 t ' + (pw * .4).toFixed(0) + ' 24 q -10 ' + (ph * .5).toFixed(0) + ' -26 ' + (ph * .6).toFixed(0) + ' Z" fill="' + (i % 2 ? P.wallD : '#a39a80') + '"/>';
      }
      o += '</g>';
      o += '<rect x="0" y="466" width="1280" height="124" fill="' + (opt.wain || P.wain1) + '"/><rect x="0" y="460" width="1280" height="9" fill="' + P.wain2 + '" stroke="#15100b" stroke-width="1.5"/>';
      for (var wx = 14; wx < 1270; wx += 116) o += '<rect x="' + wx + '" y="478" width="96" height="96" rx="2" fill="' + P.wain2 + '" stroke="#18120c" stroke-width="2"/><rect x="' + (wx + 7) + '" y="485" width="82" height="82" fill="' + (opt.wain || P.wain1) + '" stroke="#4e3b28" stroke-width="1.2"/>';
    }
    if (kind === 'stone') {
      o += '<g stroke="' + (opt.mortar || '#2e302b') + '" stroke-width="2.5" opacity=".5" pointer-events="none">';
      for (var ry = 96; ry < 470; ry += 52) {
        o += '<line x1="0" y1="' + ry + '" x2="1280" y2="' + ry + '"/>';
        for (var rx = ((ry / 52) % 2 ? 60 : 10); rx < 1280; rx += 120) o += '<line x1="' + rx + '" y1="' + (ry - 52) + '" x2="' + rx + '" y2="' + ry + '"/>';
      }
      o += '</g>';
    }
    o += '<rect x="0" y="0" width="1280" height="52" fill="#262219"/><rect x="0" y="50" width="1280" height="11" fill="#3a3327" stroke="#17140e" stroke-width="2"/>';
    o += '<rect x="0" y="578" width="1280" height="11" fill="#201811" stroke="#120d09" stroke-width="1.5"/>';
    o += '<rect x="0" y="588" width="1280" height="132" fill="' + (opt.floorCol || 'url(#floorG)') + '"/>';
    o += '<g stroke="#19110b" stroke-width="2" opacity=".65" pointer-events="none">';
    for (var fx = -160; fx <= 1440; fx += 110) o += '<line x1="640" y1="588" x2="' + fx + '" y2="720"/>';
    o += '<line x1="0" y1="612" x2="1280" y2="612"/><line x1="0" y1="642" x2="1280" y2="642"/></g><rect x="0" y="588" width="1280" height="8" fill="#000" opacity=".28"/>';
    return o;
  };
  Art.door = function (cx, opt) {
    opt = opt || {}; var P = Art.P, x = cx - 78, w = 156, y = 238, h = 350, o = '';
    var col = opt.color || '#4a3523';
    o += '<ellipse cx="' + cx + '" cy="588" rx="90" ry="10" fill="#000" opacity=".3"/>';
    o += '<rect x="' + (x - 11) + '" y="' + (y - 11) + '" width="' + (w + 22) + '" height="' + (h + 11) + '" rx="3" fill="#261b12" stroke="#140e09" stroke-width="3"/><rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + h + '" fill="#6d5136" stroke="#2b1e13" stroke-width="2"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + col + '" stroke="#1d140d" stroke-width="3"/>';
    [[x + 18, y + 22, w - 36, 122], [x + 18, y + 168, w - 36, 152]].forEach(function (p) {
      o += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="' + p[3] + '" rx="2" fill="rgba(0,0,0,.16)" stroke="#261b12" stroke-width="2.5"/><rect x="' + (p[0] + 6) + '" y="' + (p[1] + 6) + '" width="' + (p[2] - 12) + '" height="' + (p[3] - 12) + '" fill="' + col + '" opacity=".75"/>';
    });
    var kx = opt.knobLeft ? x + 25 : x + w - 25, ky = 432;
    o += '<circle cx="' + kx + '" cy="' + ky + '" r="12" fill="url(#brassG)" stroke="#1e150b" stroke-width="2.5"/>';
    if (opt.plate) o += Art.brassPlate(cx, 194, 136, 28, opt.plate, opt.plateSize || 16);
    if (opt.lamp) o += '<rect x="' + (cx - 12) + '" y="150" width="24" height="28" rx="4" fill="#2a251d" stroke="#111" stroke-width="2"/><circle cx="' + cx + '" cy="164" r="8" fill="' + (opt.lamp === 'green' ? '#7fe08a' : '#c94432') + '" stroke="#111" stroke-width="2"/>';
    return o;
  };
  Art.window = function (cx, opt) {
    opt = opt || {}; var w = opt.w || 170, x = cx - w / 2, y = opt.top || 164, h = (opt.sill || 408) - y, o = '';
    o += '<rect x="' + (x - 12) + '" y="' + (y - 12) + '" width="' + (w + 24) + '" height="' + (h + 12) + '" fill="#2b2118" stroke="#15100b" stroke-width="3"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (opt.glass || '#2b3b3c') + '" stroke="#18120c" stroke-width="3"/>';
    o += '<line x1="' + cx + '" y1="' + y + '" x2="' + cx + '" y2="' + (y + h) + '" stroke="#2b2118" stroke-width="9"/><line x1="' + x + '" y1="' + (y + h * .48) + '" x2="' + (x + w) + '" y2="' + (y + h * .48) + '" stroke="#2b2118" stroke-width="8"/>';
    o += '<path d="M ' + (x + 14) + ' ' + (y + h - 18) + ' L ' + (x + 58) + ' ' + (y + 16) + '" stroke="#e6efe4" stroke-width="7" opacity=".12"/>';
    o += '<rect x="' + (x - 20) + '" y="' + (y + h) + '" width="' + (w + 40) + '" height="15" rx="2" fill="#4d3a28" stroke="#1b130d" stroke-width="2.5"/>';
    return o;
  };
  Art.brassPlate = function (cx, y, w, h, label, fs) {
    return '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2"/><circle cx="' + (cx - w / 2 + 8) + '" cy="' + (y + h / 2) + '" r="2.2" fill="#3a2812"/><circle cx="' + (cx + w / 2 - 8) + '" cy="' + (y + h / 2) + '" r="2.2" fill="#3a2812"/>' +
      (label ? Art.txt(cx, y + h / 2 + (fs || 16) * .35, label, fs || 16, '#23190c', 'font-weight="bold"') : '');
  };
  Art.clockFace = function (cx, cy, r, hour, minute, opt) {
    opt = opt || {}; var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (opt.rim || '#3a291b') + '" stroke="#15100b" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 7) + '" fill="' + (opt.face || '#e8dcbc') + '" stroke="#5e4b2d" stroke-width="2"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180, r1 = r - 11, r2 = r - (i % 3 === 0 ? 19 : 15);
      o += '<line x1="' + (cx + Math.cos(a) * r1).toFixed(1) + '" y1="' + (cy + Math.sin(a) * r1).toFixed(1) + '" x2="' + (cx + Math.cos(a) * r2).toFixed(1) + '" y2="' + (cy + Math.sin(a) * r2).toFixed(1) + '" stroke="#2b2115" stroke-width="' + (i % 3 === 0 ? 2.6 : 1.5) + '"/>';
    }
    var ha = ((hour % 12) + minute / 60) * 30 - 90, ma = minute * 6 - 90;
    o += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ha * Math.PI / 180) * r * .5).toFixed(1) + '" y2="' + (cy + Math.sin(ha * Math.PI / 180) * r * .5).toFixed(1) + '" stroke="#1a140d" stroke-width="' + Math.max(3, r * .08) + '" stroke-linecap="round"/><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(ma * Math.PI / 180) * r * .72).toFixed(1) + '" y2="' + (cy + Math.sin(ma * Math.PI / 180) * r * .72).toFixed(1) + '" stroke="#1a140d" stroke-width="' + Math.max(2.2, r * .055) + '" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(3, r * .07) + '" fill="#8d2c1f"/>';
    return o;
  };
  Art.doctor = function (x, floorY, scale, opt) {
    scale = scale || 1; opt = opt || {}; var o = '<g transform="translate(' + x + ',' + floorY + ') scale(' + scale + ')">';
    o += '<ellipse cx="0" cy="2" rx="68" ry="11" fill="#000" opacity=".42"/><path d="M -43 -262 C -48 -200 -54 -110 -58 0 L -14 0 L -11 -22 L 12 -22 L 15 0 L 58 0 C 53 -110 48 -200 43 -262 Z" fill="' + (opt.coat || '#171816') + '" stroke="#090a08" stroke-width="3.5" filter="url(#rough2)"/>';
    o += '<path d="M -44 -262 L -34 -292 L -12 -304 L 12 -304 L 34 -292 L 44 -262 Z" fill="#1e1f1c" stroke="#090a08" stroke-width="3"/><path d="M -17 -304 L 0 -278 L 17 -304 Z" fill="#cfc6ad"/>';
    o += '<path d="M -43 -270 C -58 -222 -62 -166 -58 -122 L -46 -122 C -44 -170 -40 -220 -33 -256 Z M 43 -270 C 58 -222 62 -166 58 -122 L 46 -122 C 44 -170 40 -220 33 -256 Z" fill="#141513" stroke="#090a08" stroke-width="2.5"/>';
    o += '<path d="M -58 -124 L -46 -124 L -44 -98 C -48 -90 -56 -92 -58 -100 Z M 58 -124 L 46 -124 L 44 -98 C 48 -90 56 -92 58 -100 Z" fill="#dfd5bc" stroke="#2b2419" stroke-width="2"/>';
    o += '<g transform="rotate(' + (opt.tilt || -3) + ' 0 -312)"><path d="M -24 -338 C -28 -362 26 -364 26 -336 C 27 -320 24 -308 38 -294 C 50 -282 66 -276 70 -270 C 52 -268 26 -272 12 -280 C -4 -286 -24 -294 -25 -312 Z" fill="' + (opt.mask || '#e8dfc7') + '" stroke="#262017" stroke-width="3" filter="url(#rough2)"/><ellipse cx="-7" cy="-323" rx="7.5" ry="10" fill="#14110d"/><ellipse cx="15" cy="-322" rx="5.5" ry="8" fill="#14110d"/><path d="M -14 -346 L -9 -334 L -13 -326" stroke="#7d715a" stroke-width="1.6" fill="none"/></g></g>';
    return o;
  };
  Art.shadow = function (x, floorY, scale, op) {
    scale = scale || 1; op = op === undefined ? 0.88 : op;
    return '<g transform="translate(' + x + ',' + floorY + ') scale(' + scale + ')" opacity="' + op + '" filter="url(#rough)"><path d="M -42 0 C -46 -90 -38 -190 -30 -250 C -26 -285 -32 -318 -14 -336 C -4 -346 14 -344 20 -330 C 30 -308 22 -282 32 -250 C 40 -190 46 -90 42 0 Z" fill="#0b0a09"/><ellipse cx="-6" cy="-320" rx="3.6" ry="2.6" fill="#e8e2d0"/><ellipse cx="9" cy="-320" rx="3.6" ry="2.6" fill="#e8e2d0"/></g>';
  };

  // ---------------- 图形图标库（全部零文字矢量符号） ----------------
  Art.viconInner = function (name, color) {
    switch (name) {
      case 'drop': return '<path d="M 0 -24 C 14 -4 20 6 20 14 A 20 20 0 1 1 -20 14 C -20 6 -14 -4 0 -24 Z" fill="' + (color || '#6fd8ea') + '" stroke="#101614" stroke-width="4"/>';
      case 'tank': return '<path d="M -24 -16 L 24 -16 L 20 22 L -20 22 Z" fill="none" stroke="#d8d2bc" stroke-width="5"/><path d="M -20 2 Q -10 -5 0 2 T 20 2 L 18 20 L -18 20 Z" fill="' + (color || '#6fd8ea') + '" opacity=".85"/>';
      case 'flame': return '<path d="M 2 -26 C 16 -8 22 6 16 18 C 10 28 -10 28 -16 18 C -24 4 -12 -8 -8 -16 C -6 -6 0 -6 2 -26 Z" fill="#f08a2e" stroke="#3a1808" stroke-width="3.5"/><path d="M 1 -6 C 8 4 9 12 4 17 C -2 20 -8 15 -6 8 Z" fill="#ffe58a"/>';
      case 'key': return '<g transform="rotate(-32)"><circle cx="-14" cy="0" r="11" fill="none" stroke="#f0cf7c" stroke-width="7"/><path d="M -3 0 L 24 0 M 14 0 L 14 10 M 21 0 L 21 8" stroke="#f0cf7c" stroke-width="6" stroke-linecap="round"/></g>';
      case 'reset': return '<path d="M 20 -8 A 20 20 0 1 0 22 8" fill="none" stroke="#f0dcaa" stroke-width="6" stroke-linecap="round"/><polygon points="24,-22 30,-2 10,-4" fill="#f0dcaa"/>';
      case 'exit': return '<rect x="-22" y="-24" width="28" height="48" rx="3" fill="none" stroke="#d8c89c" stroke-width="4"/><path d="M -8 0 L 24 0 M 14 -11 L 25 0 L 14 11" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'check': return '<path d="M -20 2 L -6 16 L 22 -16" fill="none" stroke="' + (color || '#8ef0a0') + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'cross': return '<path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke="' + (color || '#eb9b82') + '" stroke-width="7" stroke-linecap="round"/>';
      case 'warn': return '<polygon points="0,-24 25,20 -25,20" fill="' + (color || '#e8b44c') + '" stroke="#1d140a" stroke-width="3.5" stroke-linejoin="round"/><path d="M 0 -10 L 0 6" stroke="#1d140a" stroke-width="5"/><circle cx="0" cy="13" r="2.8" fill="#1d140a"/>';
      case 'turn': return '<path d="M -18 8 A 18 18 0 0 1 12 -14" fill="none" stroke="#f0dcaa" stroke-width="5" stroke-linecap="round"/><polygon points="18,-20 20,2 2,-6" fill="#f0dcaa"/>';
      case 'play': return '<polygon points="-14,-20 22,0 -14,20" fill="' + (color || '#f0cf7c') + '" stroke="#1a1207" stroke-width="3" stroke-linejoin="round"/>';
      case 'swap': return '<path d="M -22 -8 L 18 -8 M 8 -18 L 20 -8 L 8 2 M 22 8 L -18 8 M -8 18 L -20 8 L -8 -2" fill="none" stroke="#f0dcaa" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'magnet': return '<path d="M -18 -20 L -18 4 A 18 18 0 0 0 18 4 L 18 -20 L 8 -20 L 8 4 A 8 8 0 0 1 -8 4 L -8 -20 Z" fill="' + (color || '#d84b38') + '" stroke="#1a120b" stroke-width="3"/><rect x="-18" y="-26" width="10" height="8" fill="#d8d2c4"/><rect x="8" y="-26" width="10" height="8" fill="#d8d2c4"/>';
      case 'sun': return '<circle cx="0" cy="0" r="12" fill="#f4d878" stroke="#5c4618" stroke-width="3"/>';
      default: return '<circle cx="0" cy="0" r="18" fill="none" stroke="#f0cf7c" stroke-width="4"/>';
    }
  };
  Art.vicon = function (name, cx, cy, scale, color) { var s = (scale || 40) / 64; return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' + Art.viconInner(name, color) + '</g>'; };
  Art.viconSVG = function (name, size, color) { return '<svg viewBox="-32 -32 64 64" width="' + (size || 34) + '" height="' + (size || 34) + '" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">' + Art.viconInner(name, color) + '</svg>'; };
  Art.pzBottomIcons = function (extraButtonsHTML, showExitPrimary) {
    return '<div class="modal-btns pz-icon-btns">' + (extraButtonsHTML || '') + '<button class="btn icon-btn" data-modal-hint="1" aria-label="hint">?</button><button class="btn icon-btn' + (showExitPrimary ? ' btn-primary' : '') + '" data-close-modal="1" aria-label="close">' + Art.viconSVG('exit', 30) + '</button></div>';
  };
  Art.iconStatusBar = function (innerSVG) { return '<div class="pz-icon-status">' + innerSVG + '</div>'; };
  Art.statusSvg = function (inner, w) { return '<svg viewBox="0 0 460 44" width="' + (w || 360) + '" height="32" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">' + inner + '</svg>'; };

  Art.itemInner = function (id) { return (Art.ITEM_ICONS[id] || Art.ITEM_ICONS._default) ? Art.ITEM_ICONS[id] || Art.ITEM_ICONS._default() : ''; };
  Art.itemIcon = function (id) { return Art.svgWrap('0 0 64 64', Art.itemInner(id), '', 'icon-svg'); };
  Art.itemLargeSVG = function (id) { return Art.svgWrap('0 0 64 64', Art.itemInner(id), '', 'inspect-svg'); };

  Art.pendingLootLayer = function (s, view) {
    var l = (s && s.loot) || {}, idsOnView = [];
    Object.keys(l).forEach(function (hs) {
      var hv = root.RL && root.RL.hotspotView ? root.RL.hotspotView(hs) : (root.RL && root.RL.HOTSPOT_VIEW[hs]);
      if (hv === view && l[hs] && l[hs].length) idsOnView.push(hs);
    });
    if (!idsOnView.length) return '';
    var o = '<g class="loot-pending-layer" pointer-events="none">';
    idsOnView.forEach(function (hs) {
      var spot = Art.LOOT_SPOTS[hs]; if (!spot) return;
      var cx = spot[0], cy = spot[1], sc = spot[2], ady = spot[3], arr = l[hs];
      arr.slice(0, 3).forEach(function (id, k) {
        var xoff = arr.length === 2 ? (k === 0 ? -36 : 36) : (arr.length >= 3 ? (k - 1) * 44 : 0);
        var px = cx + xoff, mr = (30 * sc + 7);
        o += '<ellipse cx="' + px + '" cy="' + (cy + 8) + '" rx="' + (mr + 8).toFixed(1) + '" ry="' + (mr + 4).toFixed(1) + '" fill="#f0cf7c" opacity=".16" filter="url(#blur6)"/>' +
          '<circle cx="' + px + '" cy="' + cy + '" r="' + mr.toFixed(1) + '" fill="#14110b" stroke="#c99a4b" stroke-width="2.5"/>' +
          '<g transform="translate(' + px + ',' + cy + ') scale(' + sc + ') translate(-32,-32)">' + Art.itemInner(id) + '</g>' +
          '<g transform="translate(' + px + ',' + (cy - ady) + ')"><g><animateTransform attributeName="transform" type="translate" values="0 -3;0 4;0 -3" dur="1.3s" repeatCount="indefinite"/><path d="M -11 -8 L 11 -8 L 0 6 Z" fill="#ffd966" stroke="#1a1207" stroke-width="2.5" stroke-linejoin="round"/></g></g>';
      });
    });
    return o + '</g>';
  };

  // Plib：纯图形机关注册器（每个机关提供 init/act/render/hint/solveSteps，弹窗正文零汉字）
  var Plib = root.Plib = {
    defs: {},
    register: function (key, def) { this.defs[key] = def; this[key] = def; },
    get: function (key) { return this.defs[key]; },
    init: function (key, s) { if (!s.pz[key] && this.defs[key]) s.pz[key] = this.defs[key].init(s); return s.pz[key]; },
    act: function (key, s, action, idx, extra) { return this.defs[key].act(s, action, idx, extra); },
    render: function (key, s, ctl) { return this.defs[key].render(s, ctl || {}); },
    hint: function (key, s, tier) { return this.defs[key].hint(s, tier || 1); },
    solveSteps: function (key, s) { return this.defs[key].solveSteps ? this.defs[key].solveSteps(s) : []; }
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* ---------------- 内置结局视觉：发光方块、结局确认面板、结算卡 ---------------- */
(function (root) {
  var Art = root.Art;
  function hexRgb(hex) {
    var h = String(hex || '#ffffff').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return isNaN(n) ? [255, 255, 255] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function shade(hex, f) {
    var c = hexRgb(hex);
    var r = Math.max(0, Math.min(255, Math.round(c[0] * f)));
    var g = Math.max(0, Math.min(255, Math.round(c[1] * f)));
    var b = Math.max(0, Math.min(255, Math.round(c[2] * f)));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  Art.shade = shade;
  Art.cubeSVG = function (cx, cy, size, color, glow) {
    color = color || '#f4f4f0';
    var s = size || 80, w = s * 0.5, h = s * 0.3, r = s * 0.56, o = '';
    o += '<g transform="translate(' + cx + ',' + cy + ')">';
    if (glow !== false) o += '<circle cx="0" cy="0" r="' + (r * 1.7).toFixed(1) + '" fill="' + color + '" opacity=".18" filter="url(#blur14)"/>';
    o += '<polygon points="0,' + (-h * 2).toFixed(1) + ' ' + (w * 2).toFixed(1) + ',' + (-h).toFixed(1) + ' 0,0 ' + (-w * 2).toFixed(1) + ',' + (-h).toFixed(1) + '" fill="' + shade(color, 1.12) + '" stroke="#1a150d" stroke-width="2.5" stroke-linejoin="round"/>';
    o += '<polygon points="' + (-w * 2).toFixed(1) + ',' + (-h).toFixed(1) + ' 0,0 0,' + (h * 2).toFixed(1) + ' ' + (-w * 2).toFixed(1) + ',' + h.toFixed(1) + '" fill="' + shade(color, 0.78) + '" stroke="#1a150d" stroke-width="2.5" stroke-linejoin="round"/>';
    o += '<polygon points="0,0 ' + (w * 2).toFixed(1) + ',' + (-h).toFixed(1) + ' ' + (w * 2).toFixed(1) + ',' + h.toFixed(1) + ' 0,' + (h * 2).toFixed(1) + '" fill="' + shade(color, 0.9) + '" stroke="#1a150d" stroke-width="2.5" stroke-linejoin="round"/>';
    o += '<path d="M ' + (-w * 1.2).toFixed(1) + ',' + (-h * 1.5).toFixed(1) + ' L 0,' + (-h * 1.35).toFixed(1) + '" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-linecap="round"/>';
    return o + '</g>';
  };
  Art.confirmEndHTML = function (s, which, ctl) {
    ctl = ctl || {};
    var RL = root.RL, m = RL.ENDING_META || {};
    var col = m.cubeColor || '#f0f4f8';
    var reqs = RL.endingRequirements ? RL.endingRequirements(s, which) : [];
    var rows = '<div class="end-req-list">' + reqs.map(function (r) {
      return '<div class="end-req-row"><span class="end-req-ic">' + r.html + '</span><span class="end-req-st">' + Art.viconSVG(r.ok ? 'check' : 'cross', 28, r.ok ? '#8ef0a0' : '#eb9b82') + '</span></div>';
    }).join('') + '</div>';
    var msg = '<div class="end-confirm-msg">' + ((ctl && ctl.msgBad) ? Art.viconSVG('cross', 30, '#eb9b82') : '') + '</div>';
    var nBtn = '<button class="btn btn-primary end-choice-btn" data-act="confirm_end" data-idx="normal">' + Art.esc(m.normalLabel || '封存') + '</button>';
    var tBtn = '<button class="btn end-choice-btn" data-act="confirm_end" data-idx="true">' + Art.esc(m.trueLabel || '归一') + '</button>';
    var head = '<div class="end-confirm-head">' + Art.svgWrap('0 0 200 110', Art.cubeSVG(100, 56, 44, which === 'true' ? col : shade(col, 0.9)), '', 'end-cube-svg') + '</div>';
    var html = '<div class="end-confirm-wrap">' + head + rows + msg + '<div class="modal-btns end-choice-btns">' + nBtn + tBtn + '<button class="btn" data-close-modal="1">' + Art.esc(m.backLabel || '再看') + '</button></div></div>';
    return { title: m.confirmTitle || '四相之门', sub: '', html: html };
  };
  Art.endCardHTML = function (state, which) {
    var RL = root.RL, m = RL.ENDING_META || {};
    var isTrue = which === 'true';
    var t = state.elapsed || 0, mm = Math.floor(t / 60), ss = t % 60, timeStr = mm + ':' + (ss < 10 ? '0' : '') + ss;
    var pagesN = (state.pages || []).length, pagesT = RL.pageTotal ? RL.pageTotal() : 4;
    var seenN = !!state.flags.endingSeen_normal, seenT = !!state.flags.endingSeen_true;
    var title = isTrue ? (m.trueEndTitle || '真结局') : (m.normalEndTitle || '结局');
    var desc = isTrue ? (m.trueEndDesc || '') : (m.normalEndDesc || '');
    // 四相总进度：从 meta 读四个方块印章
    var meta = {};
    try { meta = RL._getMeta ? RL._getMeta() : JSON.parse(localStorage.getItem('lake_four_phases_meta') || '{}'); } catch (e) { meta = {}; }
    var keys = ['spring', 'summer', 'autumn', 'winter'];
    var cols = { spring: '#eef4f2', summer: '#232022', autumn: '#e6b94c', winter: '#3b8fe8' };
    var badges = keys.map(function (k, i) {
      var got = (meta[k] && (meta[k].true || meta[k].normal)) || (k === m.gameKey) ? (k === m.gameKey && isTrue ? 'true' : (k === m.gameKey ? 'normal' : (meta[k].true ? 'true' : 'normal'))) : null;
      var c = got ? (cols[k] || '#fff') : '#2b2a25';
      var ring = got === 'true' ? 'stroke="#f0cf7c" stroke-width="3"' : 'stroke="#4d4635" stroke-width="2"';
      return '<g transform="translate(' + (i * 54 + 24) + ',30)"><circle r="24" fill="#1a1a14" ' + ring + '/>' + Art.cubeSVG(0, 0, 19, c, got ? true : false) + '</g>';
    }).join('');
    var badgeSvg = Art.svgWrap('0 0 240 60', badges, '', 'meta-cubes-svg');
    var codeBlock = m.code ? ('<div class="end-code-box"><div class="end-code-label">' + Art.esc(m.codeLabel || '湖之密符') + '</div><div class="end-code-num">' + Art.esc(m.code) + '</div>' + (m.cubeColor ? Art.svgWrap('0 0 120 80', Art.cubeSVG(60, 40, 28, m.cubeColor), '', 'end-code-cube') : '') + '<div class="end-code-tip">' + Art.esc(m.codeTip || '同站下一相自动继承；离线请记下这组三位密符。') + '</div></div>') : '';
    var portalBtn = m.portalURL ? '<a class="btn end-portal-btn" href="' + Art.esc(m.portalURL) + '" target="_blank" rel="noopener" data-portal-link="1">' + Art.esc(m.portalLabel || '湖之四相总入口') + '</a>' : '';
    var nextBtn = (m.nextURL && isTrue) ? '<a class="btn btn-primary end-portal-btn" href="' + Art.esc(m.nextURL) + '" target="_blank" rel="noopener" data-portal-link="1">' + Art.esc(m.nextLabel || '前往下一相 ›') + '</a>' : '';
    var otherEndingNote = (!isTrue && !seenT) ? ('<div class="end-other-hint">' + Art.esc(m.otherHint || '若已满足真结局条件，可点「回到门前」换一种选择再启门。') + '</div>') : '';
    return '<div class="end-pre">' + Art.esc(m.seriesTag || '湖之四相 · FOUR PHASES OF THE LAKE') + '</div>' +
      '<div class="end-title">' + Art.esc(title) + '</div>' +
      '<div class="end-rank">' + (isTrue ? '✦ 真结局达成 ✦' : '结局达成') + '　' + (seenN ? '◈普通' : '◇普通') + ' / ' + (seenT ? '◈真' : '◇真') + '</div>' +
      '<div style="display:flex;justify-content:center;margin-bottom:8px">' + badgeSvg + '</div>' +
      '<div class="end-stats"><span>用时 ' + timeStr + '</span><span>提示 ' + (state.hintsUsed || 0) + '</span><span>残页 ' + pagesN + '/' + pagesT + '</span></div>' +
      (desc ? '<p class="end-desc" style="text-align:center">' + Art.esc(desc) + '</p>' : '') +
      codeBlock + otherEndingNote +
      '<div class="end-btns"><button class="btn btn-primary" data-cine-back="1">回到门前</button>' + nextBtn + portalBtn + '<button class="btn" data-again="1">重新开始</button></div>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
