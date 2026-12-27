/* 冬相《白夜塔》特写版追加美术：保留 art-core.js 旧 G 与图标，追加槽位/两房底景/机台/落点/封后图标 */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, SP = Art.SP;
  var G = Art.G = Art.G || {};

  G.S = RL.SLOT_RECTS;

  // 18 个 revealLoot 落点（严格对应 LOOT_PLACE，圆心均落在槽位 rect 与暗舱/坑洞内）
  Art.LOOT_SPOTS = {
    pz_rul: [391, 422, 0.85, 38],
    pz_sud: [647, 422, 0.85, 38],
    pz_rot: [391, 422, 0.85, 38],
    pz_mar: [391, 422, 0.85, 38],
    pz_pha: [391, 422, 0.85, 38],
    pz_net: [647, 422, 0.85, 38],
    ped_sp: [172, 475, 0.8, 34],
    ped_su: [391, 475, 0.8, 34],
    ped_au: [647, 475, 0.8, 34],
    star_cab: [647, 445, 0.8, 34],
    rune_box: [391, 445, 0.8, 34],
    prism_box: [647, 445, 0.8, 34],
    grate: [172, 505, 0.85, 30],
    ice_box: [647, 435, 0.85, 34],
    ice_hole: [172, 490, 0.85, 34],
    brazier: [172, 455, 0.85, 34],
    finale_door: [647, 505, 0.85, 34],
    forge_furnace: [172, 450, 0.85, 34]
  };

  // 两个封后道具专属 64×64 图标（纯 SVG 图形字符串，深描边+高光）
  Art.ITEM_ICONS['ember_star'] = function () {
    return '<circle cx="32" cy="32" r="28" fill="#b87aff" opacity=".18"/>' +
      '<polygon points="32,4 38,22 56,14 44,30 60,38 41,40 45,58 32,45 19,58 23,40 4,38 20,30 8,14 26,22" fill="#e6b94c" stroke="#23180a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<polygon points="32,14 38,26 50,32 38,38 32,50 26,38 14,32 26,26" fill="#9b7bf0" stroke="#241640" stroke-width="2"/>' +
      '<circle cx="32" cy="32" r="6.5" fill="#f4fbff" stroke="#4d7d99" stroke-width="2"/>' +
      '<path d="M26 24 L30 19" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>';
  };
  Art.ITEM_ICONS['star_flame'] = function () {
    return '<circle cx="32" cy="34" r="28" fill="#8fe8ff" opacity=".22"/>' +
      '<path d="M32 3 C48 20 55 33 48 48 C42 60 22 60 16 48 C9 35 18 24 24 15 C25 22 28 24 32 3 Z" fill="#7fd8f0" stroke="#14384a" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M32 14 C42 26 46 35 41 45 C37 52 26 52 23 44 C19 35 26 28 32 14 Z" fill="#e8fbff"/>' +
      '<polygon points="32,25 35,31 42,32 37,37 38,44 32,40 26,44 27,37 22,32 29,31" fill="#ffd966" stroke="#5c3f10" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M24 24 C20 30 18 35 20 40" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>';
  };

  function shortIcicles(seed, col) {
    var r = Art.rng(seed || 7), o = '', x = 12;
    while (x < 1260) {
      var w = 10 + r() * 10, len = 14 + r() * 16, gap = 18 + r() * 30;
      o += '<polygon points="' + x.toFixed(0) + ',54 ' + (x + w).toFixed(0) + ',54 ' + (x + w * 0.5).toFixed(0) + ',' + (54 + len).toFixed(0) + '" fill="' + col + '" opacity=".55"/>';
      x += w + gap;
    }
    return o;
  }

  // Room A 塔门冰厅：极寒冰蓝白砖石 + 青白极光冷光（与暖炉窟一眼分清）
  G.baseRoomA = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#2a5675', wall2: '#1b3d58', mortar: '#122b40', floorCol: '#16384f', seed: seed || 11 });
    o += '<g stroke="#4f86a8" stroke-width="1.4" opacity=".28" pointer-events="none">';
    for (var y = 118; y < 462; y += 52) {
      for (var x = ((y / 52) % 2 ? 30 : 90); x < 1260; x += 120) o += '<rect x="' + x + '" y="' + (y + 4) + '" width="108" height="42" fill="#8fd0dc" opacity=".05"/>';
    }
    o += '</g>';
    o += '<ellipse cx="640" cy="150" rx="600" ry="190" fill="#7fd8c8" opacity=".10" filter="url(#blur14)"/>';
    o += '<path d="M0 140 Q320 96 640 132 T1280 118 L1280 156 Q960 186 640 164 T0 176 Z" fill="#6fe8c8" opacity=".08"/>';
    o += '<rect x="0" y="0" width="1280" height="52" fill="#0d2336"/>';
    o += SP.pipes([[0, 70], [1278, 70]], '#5c8aa6', 10);
    o += shortIcicles((seed || 11) + 5, '#bfeaff');
    o += SP.web(64, 60, 56, false) + SP.web(1216, 60, 56, true);
    return o;
  };

  // Room B 熔冰炉窟：暗铁暖褐砖炉壁 + 橙红炉火光晕与暖铜管
  G.baseRoomB = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#47332b', wall2: '#2f211b', mortar: '#1e1410', floorCol: '#261813', seed: seed || 23 });
    o += '<circle cx="640" cy="360" r="560" fill="url(#lampGlow)" opacity=".85"/>';
    o += '<ellipse cx="640" cy="510" rx="540" ry="110" fill="#e86428" opacity=".14" filter="url(#blur14)"/>';
    o += '<g stroke="#6e4a36" stroke-width="1.6" opacity=".35" pointer-events="none">';
    for (var y = 120; y < 462; y += 52) {
      for (var x = ((y / 52) % 2 ? 24 : 84); x < 1260; x += 120) o += '<line x1="' + x + '" y1="' + (y + 2) + '" x2="' + (x + 96) + '" y2="' + (y + 2) + '"/>';
    }
    o += '</g>';
    o += '<rect x="0" y="0" width="1280" height="52" fill="#1b110d"/>';
    o += SP.pipes([[0, 70], [1278, 70]], '#b87a44', 13) + SP.valve(1180, 70, 20, '#d8964c');
    o += '<rect x="0" y="570" width="1280" height="14" fill="#3a251a" stroke="#170e09" stroke-width="2"/>';
    o += SP.web(64, 60, 52, false) + SP.web(1216, 60, 52, true);
    return o;
  };

  // 机关控制台：台面 miniSVG 在 (cx,330)，敞黑洞 y=374..478 专供 (cx,422) ▼ 徽章落位
  G.stand = function (s, plKey, slotKey, accent, miniSVG) {
    var slot = G.S[slotKey], cx = slot[0] + slot[2] / 2, w = Math.min(slot[2] - 12, 230);
    var done = !!s.flags['pzDone_' + plKey];
    var o = SP.puzzleStand(cx, 316, w, 270, accent, done);
    o += '<g transform="translate(' + cx + ',330)">' +
      '<rect x="-50" y="-14" width="100" height="28" rx="5" fill="#16222a" stroke="' + accent + '" stroke-width="2"/>' +
      (miniSVG || '') + '</g>';
    o += '<rect x="' + (cx - w / 2 + 16) + '" y="366" width="' + (w - 32) + '" height="162" rx="5" fill="#202d36" stroke="#111a20" stroke-width="3"/>';
    var hx = cx - (w * 0.5 - 26), hw = w - 52;
    if (done) {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#0b0805" stroke="#c99a4b" stroke-width="3"/>' +
        '<rect x="' + (hx + 4) + '" y="378" width="' + (hw - 8) + '" height="96" fill="#140e08"/>' +
        '<line x1="' + hx + '" y1="478" x2="' + (hx + hw) + '" y2="478" stroke="#6b4e2a" stroke-width="4"/>';
    } else {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#2d424e" stroke="#111c23" stroke-width="3.5"/>' +
        '<rect x="' + (hx + 8) + '" y="382" width="' + (hw - 16) + '" height="88" rx="3" fill="none" stroke="' + accent + '" stroke-width="1.6" opacity=".45"/>' +
        '<circle cx="' + cx + '" cy="426" r="15" fill="#1a2830" stroke="' + accent + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="426" r="5" fill="' + accent + '" opacity=".7"/>';
    }
    for (var i = 0; i < 3; i++) {
      o += '<circle cx="' + (cx - 16 + i * 16) + '" cy="498" r="4" fill="' + (done ? accent : '#4c5c64') + '" stroke="#111a20" stroke-width="1.5"/>';
    }
    for (var k = 0; k < 3; k++) {
      o += '<rect x="' + (cx - w / 2 + 22 + k * 11) + '" y="534" width="6" height="36" rx="2" fill="#10181d"/>';
      o += '<rect x="' + (cx + w / 2 - 50 + k * 11) + '" y="534" width="6" height="36" rx="2" fill="#10181d"/>';
    }
    return o;
  };

  // 6 个机关键微缩符号（画在 0,0 周围半径 ~35 内）
  G.miniPl = {
    wi_rotmaze: function (done) {
      return '<rect x="-30" y="-11" width="26" height="22" rx="2" fill="none" stroke="#7fd8c8" stroke-width="2.5"/><path d="M-22 -11 V4 H-10" fill="none" stroke="#7fd8c8" stroke-width="2"/>' +
        '<circle cx="-18" cy="-4" r="4" fill="#f0cf7c"/><circle cx="18" cy="0" r="11" fill="none" stroke="' + (done ? '#8ef0a0' : '#7fd8c8') + '" stroke-width="2.5"/><circle cx="22" cy="-3" r="3.5" fill="#e6b94c"/>';
    },
    wi_marble: function (done) {
      return '<circle cx="-30" cy="-6" r="6" fill="#eef4f2" stroke="#101820" stroke-width="1.8"/><circle cx="-14" cy="5" r="6" fill="#e6b94c" stroke="#101820" stroke-width="1.8"/><circle cx="2" cy="-5" r="6" fill="#7fd8c8" stroke="#101820" stroke-width="1.8"/>' +
        '<path d="M14 -10 V10 M24 -10 V10 M14 2 H24" stroke="' + (done ? '#8ef0a0' : '#f0a44c') + '" stroke-width="3"/><rect x="27" y="-10" width="8" height="20" rx="2" fill="#f0a44c"/>';
    },
    wi_sudoku: function (done) {
      var c = done ? '#8ef0a0' : '#8fd0dc';
      return '<g fill="none" stroke="' + c + '" stroke-width="2"><rect x="-32" y="-12" width="26" height="24"/><line x1="-19" y1="-12" x2="-19" y2="12"/><line x1="-32" y1="0" x2="-6" y2="0"/>' +
        '<rect x="4" y="-12" width="26" height="24"/><line x1="17" y1="-12" x2="17" y2="12"/><line x1="4" y1="0" x2="30" y2="0"/></g>' +
        '<circle cx="-25" cy="-6" r="3" fill="#f0cf7c"/><rect x="11" y="3" width="6" height="6" fill="#3b8fe8"/>';
    },
    wi_phase: function () {
      return '<circle cx="-18" cy="-3" r="11" fill="#eef4f2" opacity=".55"/><circle cx="-4" cy="4" r="11" fill="#e6b94c" opacity=".55"/>' +
        '<circle cx="12" cy="-4" r="11" fill="#c9a4ff" opacity=".6"/><circle cx="26" cy="4" r="11" fill="#3b8fe8" opacity=".55"/>';
    },
    wi_net: function (done) {
      var c = done ? '#8ef0a0' : '#8fb8d8', s = '';
      [[-8, -12], [-8, 0], [-8, 12], [-20, 0], [4, 0], [16, 0]].forEach(function (p, i) {
        s += '<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="10" height="10" fill="' + (i === 1 ? '#3b8fe8' : 'none') + '" stroke="' + c + '" stroke-width="1.8"/>';
      });
      return s;
    },
    wi_rule: function (done) {
      var c = done ? '#8ef0a0' : '#8fd0dc';
      return '<line x1="-24" y1="-12" x2="-24" y2="12" stroke="' + c + '" stroke-width="1.4" stroke-dasharray="2 2"/>' +
        '<polygon points="-24,-10 -14,10 -34,10" fill="#8fd0dc" opacity=".85"/>' +
        '<rect x="6" y="-10" width="20" height="20" fill="none" stroke="#f0cf7c" stroke-width="2.5"/>';
    }
  };

  G.lensOverlayCorners = function (s) {
    if (!s.lensOn) return '';
    return '<g pointer-events="none"><rect width="1280" height="720" fill="url(#lensGlow)" opacity=".55"/></g>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
