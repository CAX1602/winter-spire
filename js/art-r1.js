/* 冬相特写版美术 R1：塔门冰厅 gate 四面（极寒冰蓝石墙 + 极光冷光） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, G = Art.G, SP = Art.SP, S = RL.SLOT_RECTS;
  var INK = '#0b1a26', BR = '#c99a4b';
  function cxOf(k) { var r = S[k]; return r[0] + r[2] / 2; }
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  // 前相石碑祭座：碑顶大数字+纹章+小铜牌，正面三小方数字窗 + y 428..534 暗龛
  function pedInner(slot, code, col, numCol, label, motif, opened) {
    var r = S[slot], cx = r[0] + r[2] / 2, steleTop = r[1] + 6, steleBot = 384, midY = (steleTop + 7 + steleBot - 8) / 2;
    var o = '<ellipse cx="' + cx + '" cy="582" rx="82" ry="7" fill="#000" opacity=".35"/>';
    o += '<rect x="' + (cx - 80) + '" y="570" width="160" height="12" fill="#1b3d58" stroke="' + INK + '" stroke-width="2.5"/>';
    o += '<rect x="' + (cx - 76) + '" y="386" width="152" height="186" fill="#2a526e" stroke="' + INK + '" stroke-width="3"/>';
    if (opened) {
      o += '<rect x="' + (cx - 56) + '" y="428" width="112" height="106" rx="3" fill="#07131e" stroke="' + BR + '" stroke-width="3"/>';
    } else {
      o += '<rect x="' + (cx - 56) + '" y="428" width="112" height="106" rx="3" fill="#1b3b53" stroke="' + col + '" stroke-width="2.5"/>' +
        '<polygon points="' + cx + ',466 ' + (cx + 14) + ',481 ' + cx + ',496 ' + (cx - 14) + ',481" fill="none" stroke="' + col + '" stroke-width="2" opacity=".6"/>';
    }
    o += '<rect x="' + (cx - 80) + '" y="386" width="160" height="34" fill="#3b6b8a" opacity=".55"/>';
    for (var i = 0; i < 3; i++) {
      var wx = cx - 38 + i * 26;
      o += '<rect x="' + wx + '" y="392" width="24" height="24" rx="2" fill="#102636" stroke="#8c6b35" stroke-width="2"/>';
    }
    o += '<rect x="' + (cx - 70) + '" y="' + steleTop + '" width="140" height="' + (steleBot - steleTop) + '" rx="4" fill="#315e7c" stroke="' + INK + '" stroke-width="3"/>';
    o += '<rect x="' + (cx - 62) + '" y="' + (steleTop + 7) + '" width="124" height="' + (steleBot - steleTop - 15) + '" fill="none" stroke="' + col + '" stroke-width="2" opacity=".7"/>';
    o += Art.brassPlate(cx, steleBot - 2, 78, 20, label, 13);
    var em = '';
    if (motif === 'feather') {
      em = '<path d="M0 -13 C10 -7 9 7 0 14 C-9 7 -10 -7 0 -13 Z" fill="#ffffff" stroke="#2b5a70" stroke-width="2"/><line x1="0" y1="-11" x2="0" y2="16" stroke="#4d7d99" stroke-width="1.8"/>';
    } else if (motif === 'mask') {
      em = '<ellipse cx="0" cy="0" rx="11" ry="13" fill="#161220" stroke="#c8b8ff" stroke-width="2"/><ellipse cx="-4" cy="-2" rx="2.4" ry="3.4" fill="#e8dcff"/><ellipse cx="4" cy="-2" rx="2.4" ry="3.4" fill="#e8dcff"/>';
    } else {
      em = '<path d="M-11 9 L-7 -5 A7 8 0 0 1 7 -5 L11 9 Z" fill="#e6b94c" stroke="#3a2812" stroke-width="2"/><circle cx="0" cy="11" r="3" fill="#3a2812"/>';
    }
    o += '<g transform="translate(' + (cx - 40) + ',' + midY + ') scale(0.78)">' + em + '</g>';
    o += Art.txt(cx + 19, midY + 12, code.join(''), 34, numCol, 'font-weight="bold" letter-spacing="2"');
    return o;
  }

  // 同源共鸣水晶簇（悬浮发光菱形水晶 + 纹章 + 下方光环）
  function resInner(slot, col, rim, motif) {
    var r = S[slot], cx = r[0] + r[2] / 2, cy = r[1] + (r[3] < 200 ? r[3] * 0.4 : 86);
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="52" fill="' + col + '" opacity=".2" filter="url(#blur14)"/>';
    o += G.gem(cx - 30, cy + 12, 12, 20, col, rim) + G.gem(cx + 30, cy + 12, 12, 20, col, rim);
    o += G.gem(cx, cy, 25, 35, col, rim);
    var mark = '';
    if (motif === 'feather') mark = '<path d="M0 -11 C7 -6 6 5 0 10 C-6 5 -7 -6 0 -11 Z" fill="none" stroke="#2b6a88" stroke-width="2"/><line x1="0" y1="-10" x2="0" y2="13" stroke="#2b6a88" stroke-width="1.8"/>';
    else if (motif === 'mask') mark = '<ellipse cx="0" cy="0" rx="8" ry="10" fill="#1d162e"/><circle cx="-3" cy="-1" r="1.6" fill="#d8c8ff"/><circle cx="3" cy="-1" r="1.6" fill="#d8c8ff"/>';
    else mark = '<path d="M-7 6 L-4 -4 A4 5 0 0 1 4 -4 L7 6 Z" fill="#7d5320"/><circle cx="0" cy="8" r="2" fill="#7d5320"/>';
    o += '<g transform="translate(' + cx + ',' + cy + ')">' + mark + '</g>';
    o += '<ellipse cx="' + cx + '" cy="' + (cy + 50) + '" rx="52" ry="11" fill="none" stroke="' + col + '" stroke-width="2" opacity=".45"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 50) + '" rx="38" ry="7" fill="none" stroke="' + col + '" stroke-width="3"/>';
    if (r[3] >= 250) {
      o += '<polygon points="' + (cx - 22) + ',' + (cy + 66) + ' ' + (cx + 22) + ',' + (cy + 66) + ' ' + cx + ',' + (cy + 104) + '" fill="' + col + '" opacity=".28" stroke="' + rim + '" stroke-width="1.5"/>';
    }
    return o;
  }

  // 蓝方主座（A 落地石座）
  function bluePedInner(placed) {
    var cx = 172, o = '<rect x="92" y="552" width="160" height="28" fill="#1b3d58" stroke="' + INK + '" stroke-width="3"/>';
    o += '<rect x="102" y="360" width="140" height="194" fill="#2a5675" stroke="' + INK + '" stroke-width="3"/><rect x="94" y="344" width="156" height="18" fill="#4d86a8" stroke="' + INK + '" stroke-width="2.5"/>';
    o += '<rect x="116" y="382" width="112" height="126" rx="4" fill="#0d2233" stroke="#3b8fe8" stroke-width="3"/>';
    o += placed ? Art.cubeSVG(cx, 444, 44, '#3b8fe8', true) : '<polygon points="172,404 206,424 206,464 172,484 138,464 138,424" fill="#102c44" stroke="#3b8fe8" stroke-width="2.5" stroke-dasharray="6 4"/>';
    o += G.miniCubeAt(cx, 324, 14, '#3b8fe8') + Art.brassPlate(cx, 518, 58, 24, '蓝', 15);
    return o;
  }

  // 白/黑/金忆晶凹槽（B 铜板嵌框、C 柱座、E 嵌板）
  function memRecessInner(slot, flag, itemCol, rimCol, label, kind) {
    var r = S[slot], cx = r[0] + r[2] / 2, placed = flag;
    var o = '', cy = kind === 'C' ? 438 : (kind === 'B' ? 158 : 154);
    if (kind === 'C') {
      o += '<rect x="' + (cx - 72) + '" y="568" width="144" height="16" fill="#1b3d58" stroke="' + INK + '" stroke-width="2.5"/>';
      o += '<rect x="' + (cx - 58) + '" y="368" width="116" height="200" fill="#274c66" stroke="' + INK + '" stroke-width="3"/><rect x="' + (cx - 68) + '" y="350" width="136" height="20" fill="#3f6f90" stroke="' + INK + '" stroke-width="2.5"/>';
      o += '<rect x="' + (cx - 44) + '" y="382" width="88" height="114" rx="4" fill="#0f2233" stroke="' + rimCol + '" stroke-width="2.5"/>';
      if (placed) o += '<circle cx="' + cx + '" cy="' + cy + '" r="38" fill="' + itemCol + '" opacity=".35" filter="url(#blur6)"/>';
      o += G.gem(cx, cy, 20, 29, placed ? itemCol : '#0c1c2b', rimCol);
      o += G.gem(cx, 326, 10, 14, '#3c364d', rimCol) + Art.brassPlate(cx, 514, 56, 24, label, 15);
      return o;
    }
    o += '<rect x="' + (cx - 82) + '" y="102" width="164" height="140" rx="6" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/>';
    o += '<rect x="' + (cx - 68) + '" y="114" width="136" height="88" rx="3" fill="' + (kind === 'B' ? '#1d3346' : '#2a2214') + '" stroke="#6e5228" stroke-width="2"/>';
    if (placed) o += '<circle cx="' + cx + '" cy="' + cy + '" r="36" fill="' + itemCol + '" opacity=".4" filter="url(#blur6)"/>';
    o += G.gem(cx, cy, 19, 27, placed ? itemCol : (kind === 'B' ? '#10283a' : '#3a2c14'), rimCol);
    o += Art.brassPlate(cx, kind === 'B' ? 212 : 206, 56, 24, label, 15);
    return o;
  }

  // 四相之门双扇巨门（D 槽，门前供阶 y≈505 供封后星髓 ▼）
  function finaleDoorInner(s) {
    var cx = 647, f = s.flags, o = '';
    o += '<ellipse cx="' + cx + '" cy="576" rx="122" ry="10" fill="#000" opacity=".38"/>';
    if (f.doorIgnited) o += '<circle cx="' + cx + '" cy="420" r="150" fill="#ffd966" opacity=".16" filter="url(#blur14)"/>';
    o += '<rect x="532" y="274" width="230" height="296" rx="4" fill="#3a6e8e" stroke="' + INK + '" stroke-width="4"/>';
    o += '<rect x="542" y="284" width="103" height="280" fill="#23597e" stroke="#0e2c40" stroke-width="2.5"/><rect x="649" y="284" width="103" height="280" fill="#2a648a" stroke="#0e2c40" stroke-width="2.5"/>';
    o += '<rect x="552" y="372" width="82" height="108" fill="none" stroke="#6fb2d4" stroke-width="2" opacity=".45"/><rect x="660" y="372" width="82" height="108" fill="none" stroke="#6fb2d4" stroke-width="2" opacity=".45"/>';
    if (f.doorIgnited) {
      o += '<rect x="528" y="270" width="238" height="302" fill="none" stroke="#ffd966" stroke-width="4" opacity=".85"/>';
      o += '<path d="M560 480 C552 444 574 428 572 396 C590 418 604 438 598 480 Z" fill="#8fe8ff" stroke="#f0cf7c" stroke-width="2"/><path d="M696 480 C688 444 710 428 708 396 C726 418 740 438 734 480 Z" fill="#8fe8ff" stroke="#f0cf7c" stroke-width="2"/>' +
        '<path d="M616 484 C608 446 634 424 647 378 C660 424 686 446 678 484 Z" fill="#e8fbff" stroke="#ffd966" stroke-width="2.5"/><path d="M632 484 C630 458 642 446 647 424 C652 446 664 458 662 484 Z" fill="#ffd966"/>';
    }
    // 门楣四相符号圆环（4 粒色灯随 flag 亮）
    o += '<circle cx="' + cx + '" cy="314" r="26" fill="#10283a" stroke="' + BR + '" stroke-width="3"/>';
    [[647, 300, '#eef4f2', f.memPlaced_sp], [661, 314, '#3b8fe8', f.bluePlaced], [647, 328, '#e6b94c', f.memPlaced_au], [633, 314, '#9b7bf0', f.memPlaced_su]].forEach(function (p) {
      o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="' + p[2] + '" opacity="' + (p[3] ? '1' : '0.3') + '"/>';
    });
    // 三枚忆晶灯
    [[599, '#eef4f2', f.memPlaced_sp], [647, '#7a6bb0', f.memPlaced_su], [695, '#e6b94c', f.memPlaced_au]].forEach(function (m) {
      o += '<circle cx="' + m[0] + '" cy="358" r="11" fill="' + m[1] + '" opacity="' + (m[2] ? '.28' : '0') + '" filter="url(#blur6)"/><circle cx="' + m[0] + '" cy="358" r="7" fill="' + m[1] + '" opacity="' + (m[2] ? '1' : '0.3') + '" stroke="#0e2233" stroke-width="2"/>';
    });
    o += f.bluePlaced ? Art.cubeSVG(cx, 412, 40, '#3b8fe8', true) : '<rect x="625" y="390" width="44" height="44" fill="#12334d" stroke="#3b8fe8" stroke-width="2.5" stroke-dasharray="5 4"/>';
    // 门前供阶（徽章 647,505 落在深色供垫上）
    o += '<polygon points="538,494 756,494 766,514 528,514" fill="#5c93b2" stroke="#0d2233" stroke-width="3"/><rect x="528" y="514" width="238" height="50" fill="#234b66" stroke="#0d2233" stroke-width="3"/>';
    o += '<ellipse cx="647" cy="505" rx="68" ry="9" fill="#0d2233"/>';
    return o;
  }

  // 特写柜（房间中统一画 rows:2 闭合柜，与 parts.length=2 对应）
  function cabInner(color, topCol, extra) {
    var o = SP.cabinet(821, 306, 176, 270, { rows: 2, col: color, top: topCol, openRow: -1 });
    o += '<polygon points="815,298 1003,298 996,288 822,288" fill="#dff4fc" opacity=".75"/>';
    return o + (extra || '');
  }
  function padlockMark() {
    return '<g transform="translate(909,388)"><path d="M-10 -4 V-14 A10 10 0 0 1 10 -14 V-4" fill="none" stroke="#f0cf7c" stroke-width="5"/><rect x="-15" y="-4" width="30" height="26" rx="4" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/><circle cx="0" cy="7" r="3.5" fill="#2b1e0e"/></g>';
  }

  Art.SCENES.gate_n = function (s) {
    var o = G.baseRoomA(101) + SP.rug(640, 622, 300, 20, '#1d4660');
    o += hs('ped_sp', pedInner('A', [4, 1, 7], '#eef4f2', '#f4fbff', '白相', 'feather', !!s.flags.dl_w_code_sp_open), 'A');
    o += hs('res_sp', resInner('B', '#dff6ff', '#ffffff', 'feather'), 'B');
    o += hs('ped_su', pedInner('C', [6, 8, 2], '#9b7bf0', '#e8dcff', '黑相', 'mask', !!s.flags.dl_w_code_su_open), 'C');
    o += hs('ped_au', pedInner('D', [9, 3, 5], '#e6b94c', '#ffe8a0', '金相', 'bell', !!s.flags.dl_w_code_au_open), 'D');
    o += hs('res_su', resInner('E', '#7c68b8', '#d8c8ff', 'mask'), 'E');
    o += hs('res_au', resInner('F', '#e6b94c', '#ffe8a0', 'bell'), 'F');
    return o + G.lensOverlayCorners(s);
  };

  Art.SCENES.gate_s = function (s) {
    var o = G.baseRoomA(102) + SP.rug(647, 622, 290, 20, '#1d4660');
    o += hs('slot_blue', bluePedInner(!!s.flags.bluePlaced), 'A');
    o += hs('slot_sp', memRecessInner('B', !!s.flags.memPlaced_sp, '#eef4f2', '#ffffff', '白', 'B'), 'B');
    o += hs('slot_su', memRecessInner('C', !!s.flags.memPlaced_su, '#3c364d', '#cfe2ee', '黑', 'C'), 'C');
    o += hs('finale_door', finaleDoorInner(s), 'D');
    o += hs('slot_au', memRecessInner('E', !!s.flags.memPlaced_au, '#e6b94c', '#ffe8a0', '金', 'E'), 'E');
    o += hs('cab_grav', cabInner('#7fa8bd', '#a8d0e2', ''), 'F');
    return o + G.lensOverlayCorners(s);
  };

  Art.SCENES.gate_e = function (s) {
    var o = G.baseRoomA(103);
    o += SP.rug(560, 622, 280, 20, '#1d4660');
    // A 冰蓝铁包木门通炉窟：铜牌「炉窟」+ 门缝暖橙火光
    var d = '<ellipse cx="172" cy="584" rx="92" ry="7" fill="#000" opacity=".35"/>';
    d += '<rect x="86" y="248" width="172" height="334" fill="#234c68" stroke="' + INK + '" stroke-width="4"/>';
    d += '<polygon points="98,578 246,578 260,588 84,588" fill="#ff9a3c" opacity=".45"/>';
    d += '<rect x="96" y="260" width="152" height="320" fill="#2e5f7e" stroke="#0e2636" stroke-width="3"/>';
    d += '<rect x="96" y="320" width="152" height="14" fill="#647e8e" stroke="#14242e" stroke-width="2"/><rect x="96" y="512" width="152" height="14" fill="#647e8e" stroke="#14242e" stroke-width="2"/>';
    d += '<rect x="163" y="260" width="18" height="320" fill="#ff8a2a" opacity=".22"/><rect x="169" y="260" width="6" height="320" fill="#ffb35c"/><rect x="100" y="575" width="144" height="5" fill="#ffb35c"/>';
    d += Art.brassPlate(172, 272, 100, 28, '炉窟', 18) + Art.vicon('flame', 136, 414, 42);
    d += '<circle cx="218" cy="428" r="12" fill="none" stroke="' + BR + '" stroke-width="4"/><circle cx="218" cy="416" r="4" fill="' + BR + '"/>';
    o += hs('door_to_forge', d, 'A');
    // B 目的地图标牌：小熔炉火苗 + 冰晶箭头
    var pl = '<rect x="300" y="104" width="182" height="132" rx="8" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/><rect x="310" y="114" width="162" height="112" rx="5" fill="#173249"/>';
    pl += '<polygon points="330,168 348,148 366,168 348,188" fill="#9fd8ee" stroke="#e8fbff" stroke-width="2"/>';
    pl += '<path d="M374 168 H412 M402 158 L414 168 L402 178" stroke="#bfefff" stroke-width="4" fill="none" stroke-linecap="round"/>' + Art.vicon('flame', 446, 168, 48);
    o += hs('hs_forge_plaque', pl, 'B');
    o += hs('pz_rul', G.stand(s, 'wi_rule', 'C', '#8fd0dc', G.miniPl.wi_rule(s.flags.pzDone_wi_rule)), 'C');
    o += hs('pz_sud', G.stand(s, 'wi_sudoku', 'D', '#3b8fe8', G.miniPl.wi_sudoku(s.flags.pzDone_wi_sudoku)), 'D');
    o += hs('hs_frost_window', SP.window(909, { w: 156, top: 104, sill: 234, view: 'moon', glass: '#6ea8c4', far: '#2d6a88', near: '#1d4b66' }), 'E');
    o += hs('cab_gate', cabInner('#8fb8c9', '#b5d6e4', ''), 'F');
    return o + G.lensOverlayCorners(s);
  };

  Art.SCENES.gate_w = function (s) {
    var o = G.baseRoomA(104) + SP.rug(420, 622, 240, 18, '#1d4660');
    // A 地面嵌地铁栅栏（透视铁栅格 + 下方黑洞）
    var gr = '<polygon points="88,434 256,434 260,566 84,566" fill="#2b536e" stroke="' + INK + '" stroke-width="3.5"/>';
    gr += '<polygon points="102,448 242,448 246,552 98,552" fill="#07131e" stroke="#10283a" stroke-width="3"/>';
    if (s.flags.grateOpen) {
      gr += '<polygon points="104,448 240,448 244,552 100,552" fill="#040b12"/><polygon points="102,448 242,448 236,424 108,424" fill="#355d78" stroke="' + INK + '" stroke-width="3"/>';
      for (var k = 0; k < 4; k++) gr += '<line x1="' + (116 + k * 32) + '" y1="448" x2="' + (114 + k * 32) + '" y2="426" stroke="#6d8899" stroke-width="4"/>';
    } else {
      for (var i = 0; i < 6; i++) gr += '<line x1="' + (110 + i * 24) + '" y1="450" x2="' + (108 + i * 25) + '" y2="550" stroke="#7b98aa" stroke-width="6"/>';
      gr += '<line x1="100" y1="476" x2="244" y2="476" stroke="#536f80" stroke-width="5"/><line x1="100" y1="510" x2="244" y2="510" stroke="#536f80" stroke-width="5"/><line x1="100" y1="538" x2="244" y2="538" stroke="#536f80" stroke-width="5"/>';
      gr += '<circle cx="196" cy="524" r="5" fill="#f0cf7c" opacity=".8"/>';
    }
    o += hs('grate', gr, 'A');
    // B 重力滚珠提示牌：三珠入洞几何图
    var mz = '<rect x="298" y="104" width="186" height="136" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3"/><rect x="308" y="114" width="166" height="116" rx="3" fill="#142c3e"/>';
    mz += '<path d="M326 134 H456 M326 134 V166 H386 V198 M456 134 V178 H426 V204 M340 156 H430" fill="none" stroke="#4d86a8" stroke-width="4"/>';
    mz += '<circle cx="336" cy="146" r="7" fill="#eef4f2"/><circle cx="420" cy="146" r="7" fill="#e6b94c"/><circle cx="354" cy="176" r="7" fill="#7fd8c8"/>';
    mz += '<circle cx="340" cy="216" r="8" fill="none" stroke="#eef4f2" stroke-width="2"/><circle cx="390" cy="216" r="8" fill="none" stroke="#e6b94c" stroke-width="2"/><circle cx="440" cy="216" r="8" fill="none" stroke="#7fd8c8" stroke-width="2"/>';
    o += hs('hs_maze_clue', mz, 'B');
    o += hs('pz_rot', G.stand(s, 'wi_rotmaze', 'C', '#7fd8c8', G.miniPl.wi_rotmaze(s.flags.pzDone_wi_rotmaze)), 'C');
    // D 蓝铜星柜：圆盘三位数字密码锁牌铜箱（非抽屉柜），开后暗舱 y 398..496
    var sc = '<ellipse cx="647" cy="578" rx="104" ry="8" fill="#000" opacity=".35"/><rect x="547" y="300" width="200" height="272" rx="10" fill="#1e5578" stroke="' + BR + '" stroke-width="3.5"/>';
    sc += '<rect x="559" y="312" width="176" height="248" rx="6" fill="none" stroke="#7fbcd6" stroke-width="1.6" opacity=".5"/>' + G.symSvg('star', 647, 330, 0.55);
    if (s.flags.dl_w_code_bl_open) {
      for (var j = 0; j < 3; j++) sc += '<rect x="' + (609 + j * 26) + '" y="356" width="24" height="26" rx="3" fill="#f2e4c4" stroke="#3a2812" stroke-width="2"/>' + Art.txt(621 + j * 26, 375, String([2, 6, 0][j]), 16, '#23190c', 'font-weight="bold"');
      sc += '<rect x="587" y="398" width="120" height="98" rx="4" fill="#07131d" stroke="' + BR + '" stroke-width="3"/>';
      sc += '<rect x="547" y="512" width="200" height="10" fill="#163c55"/>';
    } else {
      for (var k = 0; k < 3; k++) sc += '<rect x="' + (599 + k * 32) + '" y="362" width="28" height="32" rx="3" fill="#f2e4c4" stroke="#3a2812" stroke-width="2.5"/><line x1="' + (613 + k * 32) + '" y1="372" x2="' + (613 + k * 32) + '" y2="384" stroke="#8c6b35" stroke-width="3"/>';
      sc += '<circle cx="647" cy="452" r="46" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/><circle cx="647" cy="452" r="30" fill="#1e5578" stroke="#3a2812" stroke-width="2.5"/><line x1="647" y1="452" x2="647" y2="428" stroke="#f0cf7c" stroke-width="4" stroke-linecap="round"/>';
      sc += '<circle cx="647" cy="530" r="18" fill="#163c55" stroke="' + BR + '" stroke-width="3"/>';
    }
    o += hs('star_cab', sc, 'D');
    o += hs('observ_260_plate', G.codePlate(909, 168, '260', '#3b8fe8', false), 'E');
    o += hs('cab_frost_locker', cabInner('#5d7f94', '#7fa4ba', ''), 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
