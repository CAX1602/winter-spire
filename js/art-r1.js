/* 冬相场景美术 R1：gate（4 面）与 grav（4 面），并补充共享场景道具组件 */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;
  var INK = '#0d1822', BR = '#c99a4b', BL = '#f0cf7c';

  G.motifFor = function (kind, cx, cy) {
    if (kind === 'flame') return Art.vicon('flame', cx, cy, 32);
    if (kind === 'tri') return G.symSvg('tri', cx, cy, 0.78);
    if (kind === 'star') return G.symSvg('star', cx, cy, 0.72);
    if (kind === 'wave') return G.symSvg('wave', cx, cy, 0.72);
    if (kind === 'ring') return '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="none" stroke="#8fd0dc" stroke-width="4"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#e8fbff"/>';
    return G.miniCubeAt(cx, cy - 4, 11, '#8fd0dc');
  };
  G.door = function (id, slotKey, kind, glow) {
    var r = S[slotKey], cx = r[0] + r[2] / 2;
    return G.HS(id, G.archDoorAt(slotKey, { glow: glow, motif: G.motifFor(kind, cx, r[1] + 70) }), slotKey);
  };
  G.icePillar = function (cx, topY, botY, w) {
    return '<rect x="' + (cx - w / 2 - 8) + '" y="' + (topY - 14) + '" width="' + (w + 16) + '" height="18" fill="#355a73" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="' + (cx - w / 2) + '" y="' + topY + '" width="' + w + '" height="' + (botY - topY) + '" fill="#27485e" stroke="#0d1d2b" stroke-width="3"/>' +
      '<rect x="' + (cx - w / 2 + 8) + '" y="' + topY + '" width="' + (w * 0.24) + '" height="' + (botY - topY) + '" fill="#4d7d99" opacity=".35"/>' +
      '<path d="M' + (cx + w * 0.15) + ',' + (topY + 30) + ' L' + (cx + w * 0.05) + ',' + (topY + 90) + ' L' + (cx + w * 0.2) + ',' + (topY + 150) + '" stroke="#8fd0dc" stroke-width="2" fill="none" opacity=".4"/>';
  };
  G.altarOb = function (slotKey, id, col, opened, digits) {
    var r = S[slotKey], cx = r[0] + r[2] / 2, top = r[1] + 6, bot = r[1] + r[3], pw = Math.min(r[2] * 0.82, 152);
    var spotY = Math.round(r[1] + r[3] * 0.68), o = '';
    o += '<ellipse cx="' + cx + '" cy="' + bot + '" rx="' + (pw * 0.64) + '" ry="8" fill="#000" opacity=".4"/>';
    o += '<rect x="' + (cx - pw / 2 - 6) + '" y="' + (bot - 22) + '" width="' + (pw + 12) + '" height="22" fill="#1a3142" stroke="' + INK + '" stroke-width="2.5"/>';
    o += '<rect x="' + (cx - pw * 0.44) + '" y="' + (bot - 42) + '" width="' + (pw * 0.88) + '" height="20" fill="#2d526b" stroke="' + INK + '" stroke-width="2"/>';
    o += '<polygon points="' + (cx - pw * 0.32) + ',' + (top + 64) + ' ' + (cx + pw * 0.32) + ',' + (top + 64) + ' ' + (cx + pw * 0.4) + ',' + (bot - 42) + ' ' + (cx - pw * 0.4) + ',' + (bot - 42) + '" fill="#254459" stroke="#0d1d2b" stroke-width="3"/>';
    o += '<polygon points="' + (cx, top + 64) + ' ' + (cx - pw * 0.32) + ',' + (top + 64) + ' ' + (cx - pw * 0.4) + ',' + (bot - 42) + ' ' + (cx - pw * 0.12) + ',' + (bot - 42) + '" fill="#3f6b88" opacity=".35"/>';
    o += '<polygon points="' + cx + ',' + top + ' ' + (cx + pw * 0.36) + ',' + (top + 64) + ' ' + (cx - pw * 0.36) + ',' + (top + 64) + '" fill="' + col + '" stroke="' + (col === '#3c364d' ? '#cfe2ee' : INK) + '" stroke-width="2.5"/>';
    o += '<rect x="' + (cx - 40) + '" y="' + (top + 76) + '" width="80" height="34" rx="4" fill="url(#brassG)" stroke="#3a2812" stroke-width="2"/>';
    for (var i = 0; i < 3; i++) o += '<rect x="' + (cx - 33 + i * 23) + '" y="' + (top + 82) + '" width="19" height="22" rx="2" fill="#f4e6c4" stroke="#4d3510" stroke-width="1.5"/>' + Art.txt(cx - 23.5 + i * 23, top + 99, String(digits[i]), 15, '#23190c', 'font-weight="bold"');
    o += G.miniCubeAt(cx, spotY - 62, 11, col);
    var nw = 82, nh = 84, ny = spotY - nh / 2;
    if (opened) {
      o += '<rect x="' + (cx - nw / 2) + '" y="' + ny + '" width="' + nw + '" height="' + nh + '" fill="#07141f" stroke="' + BR + '" stroke-width="3"/>';
      o += '<polygon points="' + (cx + nw / 2) + ',' + ny + ' ' + (cx + nw / 2 + 22) + ',' + (ny - 8) + ' ' + (cx + nw / 2 + 22) + ',' + (ny + nh + 8) + ' ' + (cx + nw / 2) + ',' + (ny + nh) + '" fill="#355d78" stroke="#0d1d2b" stroke-width="2"/>';
      o += '<ellipse cx="' + cx + '" cy="' + (ny + nh / 2) + '" rx="32" ry="34" fill="' + col + '" opacity=".16"/>';
    } else {
      o += '<rect x="' + (cx - nw / 2) + '" y="' + ny + '" width="' + nw + '" height="' + nh + '" rx="4" fill="#1a3346" stroke="' + BR + '" stroke-width="2.5"/>';
      o += G.gem(cx, ny + nh / 2, 15, 23, col, '#0d1822');
    }
    return G.HS(id, o, slotKey);
  };
  G.pageFrame = function (slotKey, id, n, unlocked, taken) {
    var r = S[slotKey], cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, fw = Math.min(r[2] - 28, 178), fh = Math.min(r[3] - 26, n === 2 || n === 1 ? 146 : 186);
    var o = '<rect x="' + (cx - fw / 2 - 5) + '" y="' + (cy - fh / 2 - 5) + '" width="' + (fw + 10) + '" height="' + (fh + 10) + '" fill="#22384a" stroke="#c99a4b" stroke-width="3"/>';
    if (taken) {
      o += '<rect x="' + (cx - fw / 2) + '" y="' + (cy - fh / 2) + '" width="' + fw + '" height="' + fh + '" fill="#162c3d"/>';
      o += '<rect x="' + (cx - fw * 0.34) + '" y="' + (cy - fh * 0.32) + '" width="' + (fw * 0.68) + '" height="' + (fh * 0.64) + '" fill="#132a3b"/>' +
        '<g fill="#6e94aa"><circle cx="' + (cx - fw * 0.3) + '" cy="' + (cy - fh * 0.27) + '" r="2.5"/><circle cx="' + (cx + fw * 0.3) + '" cy="' + (cy - fh * 0.27) + '" r="2.5"/><circle cx="' + (cx - fw * 0.3) + '" cy="' + (cy + fh * 0.27) + '" r="2.5"/><circle cx="' + (cx + fw * 0.3) + '" cy="' + (cy + fh * 0.27) + '" r="2.5"/></g>';
    } else if (!unlocked) {
      o += '<rect x="' + (cx - fw / 2) + '" y="' + (cy - fh / 2) + '" width="' + fw + '" height="' + fh + '" fill="#1d3547" stroke="#4d768e" stroke-width="2"/>';
      o += '<rect x="' + (cx - 30) + '" y="' + (cy - 26) + '" width="60" height="52" rx="5" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#1d3547"/>';
      o += G.symSvg('star', cx, cy - fh / 2 + 26, 0.5);
    } else {
      o += '<rect x="' + (cx - fw / 2) + '" y="' + (cy - fh / 2) + '" width="' + fw + '" height="' + fh + '" fill="#dcecf2" stroke="#4d768e" stroke-width="2"/>';
      o += '<ellipse cx="' + cx + '" cy="' + (cy - 6) + '" rx="' + (fw * 0.36) + '" ry="' + (fh * 0.24) + '" fill="none" stroke="#3b8fe8" stroke-width="1.8"/>';
      o += '<ellipse cx="' + cx + '" cy="' + (cy - 6) + '" rx="' + (fw * 0.2) + '" ry="' + (fh * 0.34) + '" fill="none" stroke="#6a8ea6" stroke-width="1.2" transform="rotate(28 ' + cx + ' ' + (cy - 6) + ')"/>';
      o += G.miniCubeAt(cx - fw * 0.28, cy - fh * 0.26, 8, '#eef4f2') + G.miniCubeAt(cx + fw * 0.28, cy - fh * 0.2, 8, '#e6b94c') + G.miniCubeAt(cx, cy - 12, 11, '#3b8fe8');
      for (var i = 0; i < n; i++) o += '<circle cx="' + (cx - (n - 1) * 8 + i * 16) + '" cy="' + (cy + fh / 2 - 16) + '" r="3.2" fill="#1d3b52"/>';
    }
    return G.HS(id, o, slotKey);
  };
  G.boxProp = function (slotKey, id, opened, accent, symTop) {
    var r = S[slotKey], cx = r[0] + r[2] / 2, bot = r[1] + r[3], spotY = Math.round(r[1] + r[3] * 0.68), o = '';
    var bw = Math.min(r[2] - 26, 176), bh = Math.min(132, bot - (spotY - 46) - 12), bx = cx - bw / 2, by = spotY - 46;
    o += '<ellipse cx="' + cx + '" cy="' + bot + '" rx="' + (bw * 0.62) + '" ry="9" fill="#000" opacity=".38"/>';
    if (by > r[1] + 20) {
      o += '<polygon points="' + (bx - 10) + ',' + (by - 14) + ' ' + (bx + bw + 10) + ',' + (by - 14) + ' ' + (bx + bw - 4) + ',' + by + ' ' + bx + ',' + by + '" fill="#355d78" stroke="' + INK + '" stroke-width="2.5"/>';
    }
    if (opened) {
      o += '<polygon points="' + bx + ',' + by + ' ' + (bx + bw) + ',' + by + ' ' + (bx + bw + 16) + ',' + (by - 46) + ' ' + (bx + 16) + ',' + (by - 46) + '" fill="#243f53" stroke="' + INK + '" stroke-width="3"/>';
    } else {
      o += '<path d="M' + bx + ',' + by + ' Q' + cx + ',' + (by - 30) + ' ' + (bx + bw) + ',' + by + ' L' + (bx + bw) + ',' + (by + 16) + ' L' + bx + ',' + (by + 16) + ' Z" fill="#35566e" stroke="' + INK + '" stroke-width="3"/>';
    }
    o += '<rect x="' + bx + '" y="' + (by + 14) + '" width="' + bw + '" height="' + (bot - by - 22) + '" rx="4" fill="#223d52" stroke="' + INK + '" stroke-width="3"/>';
    o += '<rect x="' + (cx - 58) + '" y="' + (spotY - 34) + '" width="116" height="68" rx="3" fill="' + (opened ? '#07141f' : '#2c4d63') + '" stroke="' + (opened ? BR : accent) + '" stroke-width="3"/>';
    if (!opened) {
      o += symTop || G.symSvg('star', cx, spotY, 0.6);
      o += '<circle cx="' + cx + '" cy="' + (spotY + 28) + '" r="6" fill="' + BL + '" stroke="#2b1e0e" stroke-width="2"/>';
    }
    o += '<rect x="' + (bx - 4) + '" y="' + (bot - 22) + '" width="' + (bw + 8) + '" height="14" fill="#3a2812"/>';
    return G.HS(id, o, slotKey);
  };
  G.crateProp = function (slotKey, id, col) {
    var r = S[slotKey], cx = r[0] + r[2] / 2, bot = r[1] + r[3] - 8, w = Math.min(r[2] - 30, 132), h = Math.min(130, r[3] * 0.48), x = cx - w / 2, y = bot - h;
    return G.HS(id, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (col || '#4b3b2c') + '" stroke="#1c140d" stroke-width="3"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" fill="none" stroke="#2a2016" stroke-width="3"/><path d="M' + x + ',' + y + ' L' + (x + w) + ',' + (y + h) + '" stroke="#2a2016" stroke-width="8"/><rect x="' + (x - 2) + '" y="' + (y - 4) + '" width="' + (w + 4) + '" height="9" fill="#d8eef8" opacity=".8"/>', slotKey);
  };
  G.barrelProp = function (slotKey, id) {
    var r = S[slotKey], cx = r[0] + r[2] / 2, bot = r[1] + r[3] - 8, h = 128, w = 104, y = bot - h;
    var o = '<path d="M' + (cx - w * 0.42) + ',' + y + ' Q' + (cx - w * 0.62) + ',' + (y + h / 2) + ' ' + (cx - w * 0.42) + ',' + bot + ' L' + (cx + w * 0.42) + ',' + bot + ' Q' + (cx + w * 0.62) + ',' + (y + h / 2) + ' ' + (cx + w * 0.42) + ',' + y + ' Z" fill="#4f4033" stroke="#1c150e" stroke-width="3"/>';
    o += '<ellipse cx="' + cx + '" cy="' + y + '" rx="' + (w * 0.42) + '" ry="10" fill="#cfe8f2" stroke="#1c150e" stroke-width="2.5"/>';
    o += '<path d="M' + (cx - w * 0.52) + ',' + (y + 28) + ' Q' + cx + ',' + (y + 36) + ' ' + (cx + w * 0.52) + ',' + (y + 28) + ' M' + (cx - w * 0.52) + ',' + (y + h - 26) + ' Q' + cx + ',' + (y + h - 18) + ' ' + (cx + w * 0.52) + ',' + (y + h - 26) + '" stroke="#232c33" stroke-width="7" fill="none"/>';
    return G.HS(id, o, slotKey);
  };

  // ---------------- gate 门厅 ----------------
  Art.SCENES.gate_n = function (s) {
    var o = G.shell(101);
    o += G.auroraWin(396, 96, 128, 158, 11) + G.auroraWin(914, 96, 122, 154, 12);
    o += G.icePillar(258, 120, 588, 26) + G.icePillar(1022, 120, 588, 22);
    o += Art.SP.rug(640, 620, 290, 24, '#1c3b52') + G.snow(70, 604, 68) + G.snow(1210, 604, 62);
    o += G.altarOb('A', 'ped_sp', '#eef4f2', s.flags.dl_w_code_sp_open, [4, 1, 7]);
    o += G.altarOb('C', 'ped_su', '#3c364d', s.flags.dl_w_code_su_open, [6, 8, 2]);
    o += G.altarOb('F', 'ped_au', '#e6b94c', s.flags.dl_w_code_au_open, [9, 3, 5]);
    o += G.door('door_grav', 'G', 'ring', '#6fd8ea');
    o += G.HS('gate_code_plate', G.codePlate(662, 165, '260', '#3b8fe8', s.lensOn), 'H');
    return o;
  };

  Art.SCENES.gate_e = function (s) {
    var o = G.shell(102), cx = 662, cy = 338;
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="244" fill="#0b1d2e" stroke="#2c506b" stroke-width="24"/><circle cx="' + cx + '" cy="' + cy + '" r="256" fill="none" stroke="#c99a4b" stroke-width="4"/>';
    var arcs = [[-160, -100, '#eef4f2', s.flags.memPlaced_sp], [-80, -20, '#e6b94c', s.flags.memPlaced_au], [20, 80, '#a99ae0', s.flags.memPlaced_su], [100, 160, '#3b8fe8', s.flags.bluePlaced]];
    arcs.forEach(function (a) {
      var p0 = a[0] * Math.PI / 180, p1 = a[1] * Math.PI / 180, r = 222;
      var x0 = cx + Math.cos(p0) * r, y0 = cy + Math.sin(p0) * r, x1 = cx + Math.cos(p1) * r, y1 = cy + Math.sin(p1) * r;
      o += '<path d="M' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + '" fill="none" stroke="' + a[2] + '" stroke-width="12" stroke-linecap="round" opacity="' + (a[3] ? 1 : 0.38) + '"/>';
    });
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="194" fill="#071523" stroke="#4d86a8" stroke-width="2"/>';
    o += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="150" ry="176" fill="#3b8fe8" opacity="' + (s.flags.bluePlaced ? 0.24 : 0.08) + '" filter="url(#blur14)"/>';
    for (var i = 0; i < 12; i++) {
      var a = i * 30 * Math.PI / 180;
      o += '<circle cx="' + (cx + Math.cos(a) * 172).toFixed(1) + '" cy="' + (cy + Math.sin(a) * 172).toFixed(1) + '" r="3.5" fill="' + (i % 3 ? '#8fd0dc' : '#f0cf7c') + '" opacity=".7"/>';
    }
    o += '<ellipse cx="662" cy="604" rx="290" ry="28" fill="#1d3c54" stroke="#87622c" stroke-width="3"/>';
    o += '<circle cx="662" cy="162" r="48" fill="#0e2233" stroke="#c99a4b" stroke-width="3"/>';
    o += G.miniCubeAt(644, 148, 11, s.flags.memPlaced_sp ? '#eef4f2' : '#5d7684') + G.miniCubeAt(680, 148, 11, s.flags.memPlaced_su ? '#8a7fb0' : '#333044');
    o += G.miniCubeAt(644, 180, 11, s.flags.memPlaced_au ? '#e6b94c' : '#6b582e') + G.miniCubeAt(680, 180, 11, s.flags.bluePlaced ? '#3b8fe8' : '#1d3d5c');
    o += G.slotPed('A', 'slot_sp', '#eef4f2', s.flags.memPlaced_sp, 'mem_white', false);
    o += G.slotPed('C', 'slot_su', '#b8c8dc', s.flags.memPlaced_su, 'mem_black', false);
    var fo = Art.SP.puzzleStand(662, 316, 236, 270, '#3b8fe8', s.flags.bluePlaced);
    fo += '<rect x="574" y="366" width="176" height="80" rx="6" fill="#0b1b28" stroke="#8fd0dc" stroke-width="2.5"/>';
    fo += G.miniCubeAt(622, 398, 11, '#eef4f2') + G.miniCubeAt(646, 398, 11, '#5e5478') + G.miniCubeAt(670, 398, 11, '#e6b94c') + G.miniCubeAt(700, 398, 12, '#3b8fe8');
    fo += '<circle cx="622" cy="502" r="20" fill="#3b8fe8" stroke="#d6f3ff" stroke-width="3"/><circle cx="702" cy="502" r="20" fill="#c99a4b" stroke="#fff0b8" stroke-width="3"/>';
    fo += '<rect x="586" y="536" width="152" height="34" rx="4" fill="#142c3e" stroke="#4d86a8" stroke-width="1.5"/>';
    o += G.HS('finale_door', fo, 'D');
    o += G.slotPed('F', 'slot_au', '#e6b94c', s.flags.memPlaced_au, 'mem_gold', false);
    o += G.slotPed('G', 'slot_blue', '#3b8fe8', s.flags.bluePlaced, 'blue_core', true);
    return o;
  };

  Art.SCENES.gate_s = function (s) {
    var o = G.shell(103);
    o += '<path d="M180 70 V290 M500 70 V290 M800 70 V290 M1100 70 V220" stroke="#4d86a8" stroke-width="2" opacity=".22"/>';
    o += Art.SP.rug(640, 622, 340, 24, '#1c3b52') + G.snow(60, 606, 60) + G.snow(1220, 606, 60);
    o += G.crystalRes('A', 'res_sp', '#dff4ff');
    o += G.muralHS('B', 'mural_sp', 'spring', s.lensOn);
    o += G.crystalRes('C', 'res_su', '#6b5e8f');
    o += G.door('door_forge', 'D', 'flame', '#e8874a');
    o += G.muralHS('E', 'mural_au', 'autumn', s.lensOn);
    o += G.crystalRes('F', 'res_au', '#e6b94c');
    o += G.door('door_observ', 'G', 'star', '#b8a4f0');
    o += G.muralHS('H', 'mural_su', 'summer', s.lensOn);
    return o;
  };

  Art.SCENES.gate_w = function (s) {
    var o = G.shell(104);
    o += G.auroraWin(914, 96, 128, 158, 14);
    o += Art.SP.shelf(846, 300, 140, 'low', 21);
    o += Art.SP.rug(360, 622, 220, 22, '#1c3b52') + G.snow(1200, 606, 64);
    o += G.door('door_cube', 'A', 'cube', '#3b8fe8');
    o += G.pageFrame('B', 'page_1', 1, true, !!s.flags.pg1);
    o += G.keeper('C');
    o += G.puzzleAt(s, 'D', 'wi_rule', '#8fd0dc',
      '<polygon points="604,388 618,414 590,414" fill="none" stroke="#8fd0dc" stroke-width="2.5"/><rect x="634" y="389" width="24" height="24" fill="none" stroke="#f0cf7c" stroke-width="2.5"/><polygon points="690,390 712,390 718,414 684,414" fill="none" stroke="#8fd8ee" stroke-width="2.5"/>');
    o += G.door('door_prism', 'G', 'tri', '#bd93f9');
    return o;
  };

  // ---------------- grav 旋冰廊 ----------------
  Art.SCENES.grav_n = function (s) {
    var o = G.shell(201);
    o += G.auroraWin(914, 96, 126, 158, 22);
    o += G.icePillar(396, 316, 588, 84);
    o += G.icePillar(614, 120, 262, 30) + G.icePillar(710, 120, 262, 30);
    o += G.snow(70, 604, 60) + Art.SP.rug(662, 624, 240, 20, '#1d465c');
    var runeStele = '<rect x="106" y="258" width="132" height="322" rx="10" fill="#2c536b" stroke="#0d1d2b" stroke-width="3.5"/><rect x="118" y="270" width="108" height="298" fill="none" stroke="#8fd0dc" stroke-width="2" opacity=".5"/>';
    runeStele += G.symSvg('wave', 172, 330, 0.95) + G.symSvg('star', 172, 412, 0.95) + G.symSvg('moon', 172, 494, 0.95);
    o += G.HS('grav_rune_col', runeStele, 'A');
    var mz = '<rect x="302" y="100" width="188" height="168" rx="5" fill="#1a3244" stroke="#c99a4b" stroke-width="3"/><rect x="326" y="118" width="140" height="120" fill="#0d1f2e" stroke="#6fa2ba" stroke-width="2"/>';
    for (var i = 1; i < 4; i++) mz += '<line x1="' + (326 + i * 35) + '" y1="118" x2="' + (326 + i * 35) + '" y2="238" stroke="#2d566e" stroke-width="2"/>';
    mz += '<circle cx="343" cy="136" r="7" fill="#eef4f2"/><circle cx="448" cy="154" r="7" fill="#e6b94c"/><circle cx="361" cy="218" r="7" fill="#3b8fe8"/><circle cx="448" cy="220" r="6" fill="none" stroke="#8fd0dc" stroke-width="2"/><circle cx="343" cy="188" r="6" fill="none" stroke="#8fd0dc" stroke-width="2"/><circle cx="396" cy="170" r="6" fill="none" stroke="#8fd0dc" stroke-width="2"/>';
    o += G.HS('grav_maze_clue', mz, 'B');
    var rotScr = '<circle cx="662" cy="402" r="26" fill="none" stroke="#6fd8ea" stroke-width="3"/><circle cx="650" cy="394" r="4.5" fill="#eef4f2"/><circle cx="672" cy="396" r="4.5" fill="#e6b94c"/><circle cx="662" cy="414" r="4.5" fill="#3b8fe8"/>';
    o += G.puzzleAt(s, 'D', 'wi_rotmaze', '#6fd8ea', rotScr);
    o += G.HS('grav_valve', '<rect x="874" y="286" width="34" height="300" fill="#2c4659" stroke="#0d1d2b" stroke-width="3"/><rect x="866" y="336" width="50" height="12" fill="#87622c"/>' + Art.SP.valve(891, 436, 46, '#c99a4b'), 'F');
    o += G.door('grav_door_gate', 'G', 'cube', '#e8f4f8');
    return o;
  };

  Art.SCENES.grav_e = function (s) {
    var o = G.shell(202);
    o += G.icePillar(1022, 120, 588, 28);
    o += '<rect x="1080" y="260" width="80" height="320" fill="none"/>';
    var lan = '<rect x="156" y="320" width="32" height="260" fill="#28465b" stroke="#0d1d2b" stroke-width="3"/><path d="M132 316 L140 264 L204 264 L212 316 Z" fill="#183244" stroke="#c99a4b" stroke-width="3"/><polygon points="140,310 146,272 198,272 204,310" fill="#8fe8ff" opacity=".8"/><circle cx="172" cy="292" r="58" fill="#8fe8ff" opacity=".16" filter="url(#blur14)"/><rect x="126" y="574" width="92" height="14" fill="#3d637d" stroke="#0d1d2b" stroke-width="2"/>';
    o += G.HS('grav_lantern', lan, 'A');
    var lw = '<rect x="292" y="92" width="208" height="184" rx="8" fill="#2d556e" stroke="#9fd8ee" stroke-width="3"/><path d="M306 116 L340 104 M470 256 L492 232" stroke="#d8f6ff" stroke-width="2" opacity=".5"/>';
    if (s.lensOn) {
      lw += '<rect x="300" y="100" width="192" height="168" rx="6" fill="#0d2b3d" opacity=".72"/>';
      lw += G.symSvg('star', 338, 168, 0.92) + G.symSvg('wave', 396, 168, 0.92) + G.symSvg('moon', 454, 168, 0.92);
      lw += '<path d="M362 168 H374 M422 168 H434" stroke="#8fe8ff" stroke-width="3.5"/><polygon points="374,162 382,168 374,174" fill="#8fe8ff"/><polygon points="434,162 442,168 434,174" fill="#8fe8ff"/>';
      lw += G.dots([1, 2, 3], 396, 236, '#bfefff');
    } else {
      lw += '<g filter="url(#blur6)" opacity=".4" stroke="#a8d8e8" stroke-width="4" fill="none"><path d="M322 164 l24 -14 m-18 24 l20 -8"/><path d="M382 172 q14 -16 28 0"/><path d="M440 156 a12 12 0 1 0 6 22"/></g>';
    }
    o += G.HS('lens_wall', lw, 'B');
    o += G.boxProp('C', 'rune_box', s.flags.sl_aur_open, '#8fd0dc', G.symSvg('moon', 396, 496, 0.62) + G.symSvg('star', 360, 496, 0.42) + G.symSvg('wave', 434, 496, 0.42));
    var ap = Art.SP.puzzleStand(662, 316, 236, 270, '#4ad6a4', false) + '<rect x="580" y="366" width="164" height="176" rx="8" fill="#0c2a36" stroke="#4ad6a4" stroke-width="2.5"/>';
    ap += '<path d="M586 510 Q630 400 672 440 T738 392 L738 540 L586 540 Z" fill="#4ad6a4" opacity=".35"/><path d="M586 470 Q646 386 738 456 L738 480 Q650 414 586 492 Z" fill="#9b7bf0" opacity=".32"/>';
    o += G.HS('grav_aurora_panel', ap, 'D');
    o += G.door('grav_door_forge', 'G', 'flame', '#e8874a');
    return o;
  };

  Art.SCENES.grav_s = function (s) {
    var o = G.shell(203);
    o += G.auroraWin(396, 310, 120, 140, 24) + G.icePillar(940, 110, 278, 44);
    var pipe = '<rect x="136" y="240" width="72" height="344" fill="#34586e" stroke="#0d1d2b" stroke-width="3"/><rect x="128" y="286" width="88" height="14" fill="#87622c"/><circle cx="172" cy="388" r="28" fill="#e8f4f8" stroke="#3a2812" stroke-width="4"/><path d="M172 388 L184 374" stroke="#b83020" stroke-width="3.5"/>' + G.drawIcicles(130, 214, 580, 9);
    o += G.HS('grav_frost_pipe', pipe, 'A');
    o += G.pageFrame('B', 'page_2', 2, true, !!s.flags.pg2);
    var ih = '';
    for (var i = 0; i < 10; i++) {
      var a = i * 36 * Math.PI / 180;
      ih += '<line x1="' + (662 + Math.cos(a) * 102) + '" y1="' + (485 + Math.sin(a) * 42) + '" x2="' + (662 + Math.cos(a) * 126) + '" y2="' + (485 + Math.sin(a) * 54) + '" stroke="#9fd8ee" stroke-width="2.5" opacity=".7"/>';
    }
    ih += '<ellipse cx="662" cy="485" rx="106" ry="44" fill="#d8f2fc" stroke="#7fbcd6" stroke-width="3"/><ellipse cx="662" cy="485" rx="86" ry="32" fill="#061826"/>';
    if (s.flags.fishedUp) ih += '<path d="M690 452 Q680 470 670 494" stroke="#d98b52" stroke-width="3" fill="none"/>';
    ih += '<circle cx="752" cy="520" r="12" fill="none" stroke="#c99a4b" stroke-width="4"/>';
    o += G.HS('ice_hole', ih, 'D');
    o += G.barrelProp('F', 'grav_ice_barrel');
    o += G.door('grav_door_cube', 'G', 'cube', '#3b8fe8');
    return o;
  };

  Art.SCENES.grav_w = function (s) {
    var o = G.shell(204);
    o += G.icePillar(172, 120, 588, 96) + G.auroraWin(919, 96, 130, 158, 26);
    o += G.snow(662, 604, 110) + Art.SP.pipes([[320, 296], [320, 560], [470, 560]], '#3a627a', 14);
    var mp = '<rect x="296" y="100" width="200" height="168" rx="5" fill="#223d52" stroke="#c99a4b" stroke-width="3"/><rect x="310" y="114" width="172" height="140" fill="#d8e8ee"/><path d="M334 224 L380 180 L440 180 L460 138 M380 180 L380 134" stroke="#2b5a78" stroke-width="4" fill="none"/><circle cx="380" cy="180" r="7" fill="#3b8fe8"/><circle cx="460" cy="138" r="6" fill="#e6b94c"/><circle cx="334" cy="224" r="6" fill="#eef4f2"/>';
    o += G.HS('grav_wall_map', mp, 'B');
    var gr = '<polygon points="312,442 480,442 494,548 298,548" fill="#1a3346" stroke="#0d1d2b" stroke-width="4"/>';
    if (s.flags.grateOpen) {
      gr += '<polygon points="316,450 476,450 488,540 304,540" fill="#050f18"/><polygon points="486,446 522,430 532,534 494,552" fill="#35566e" stroke="#0d1d2b" stroke-width="3"/>';
    } else {
      for (var i = 0; i < 6; i++) gr += '<line x1="' + (322 + i * 28) + '" y1="446" x2="' + (314 + i * 30) + '" y2="544" stroke="#6e8796" stroke-width="7"/>';
      gr += '<line x1="308" y1="476" x2="486" y2="476" stroke="#4c6675" stroke-width="6"/><line x1="306" y1="514" x2="490" y2="514" stroke="#4c6675" stroke-width="6"/>';
    }
    o += G.HS('grate', gr, 'C');
    o += G.crateProp('F', 'grav_crate', '#3f4f5c');
    o += G.door('grav_door_observ', 'G', 'star', '#b8a4f0');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
