/* 冬相场景美术 R2：forge（4 面）与 observ（4 面） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;
  var INK = '#0d1822', BR = '#c99a4b', BL = '#f0cf7c';

  Art.SCENES.forge_n = function (s) {
    var o = G.shell(301);
    o += '<ellipse cx="172" cy="560" rx="150" ry="120" fill="#e8874a" opacity=".09" filter="url(#blur14)"/>';
    o += G.icePillar(396, 316, 588, 80);
    o += Art.SP.pipes([[560, 96], [560, 256], [740, 256], [740, 96]], '#8a6a44', 12) + Art.SP.lamp(662, 172, true);
    o += G.snow(1210, 604, 58) + Art.SP.rug(640, 624, 260, 20, '#263f4f');
    var fu = '<rect x="96" y="282" width="152" height="302" rx="6" fill="#2d353d" stroke="#10161c" stroke-width="4"/><rect x="88" y="266" width="168" height="22" fill="#4a545e" stroke="#10161c" stroke-width="3"/>';
    fu += '<path d="M118 540 L118 400 A54 54 0 0 1 226 400 L226 540 Z" fill="#0c1824" stroke="#87622c" stroke-width="4"/>';
    fu += '<path d="M136 540 Q148 492 168 516 Q188 480 208 540 Z" fill="#5cc8e8" opacity=".65"/><g stroke="#4a545e" stroke-width="5"><line x1="130" y1="466" x2="214" y2="466"/><line x1="130" y1="496" x2="214" y2="496"/></g>';
    fu += Art.brassPlate(172, 304, 110, 24, '', 12);
    o += G.HS('forge_furnace', fu, 'A');
    var du = '<path d="M316 100 V240 H474" fill="none" stroke="#9c784c" stroke-width="24" stroke-linecap="square"/><path d="M316 100 V240 H474" fill="none" stroke="#5c4324" stroke-width="3"/>';
    du += '<rect x="306" y="132" width="20" height="14" fill="#c99a4b" stroke="#2b1e0e" stroke-width="2"/><rect x="428" y="230" width="14" height="20" fill="#c99a4b" stroke="#2b1e0e" stroke-width="2"/><circle cx="420" cy="156" r="26" fill="#e8f4f8" stroke="#3a2812" stroke-width="4"/><path d="M420 156 L408 140" stroke="#b83020" stroke-width="3"/><circle cx="472" cy="240" r="12" fill="#c99a4b" stroke="#2b1e0e" stroke-width="2"/>';
    o += G.HS('forge_duct', du, 'B');
    var mscr = '<g stroke="#f0cf7c" stroke-width="2" fill="#173042"><rect x="602" y="382" width="22" height="40" rx="5"/><rect x="634" y="382" width="22" height="40" rx="5"/><rect x="666" y="382" width="22" height="40" rx="5"/><rect x="698" y="382" width="22" height="40" rx="5"/></g><circle cx="613" cy="406" r="7" fill="#eef4f2"/><circle cx="645" cy="404" r="7" fill="#46404f"/><circle cx="677" cy="408" r="7" fill="#e6b94c"/><circle cx="709" cy="404" r="7" fill="#3b8fe8"/>';
    o += G.puzzleAt(s, 'D', 'wi_marble', '#e8874a', mscr);
    var nt = '<rect x="824" y="96" width="180" height="160" rx="5" fill="url(#brassG)" stroke="#3a2812" stroke-width="3.5"/>';
    for (var i = 0; i < 4; i++) nt += '<rect x="' + (836 + i * 42) + '" y="114" width="34" height="56" rx="4" fill="#1a2c3a" stroke="#6e4f22" stroke-width="2"/>';
    nt += '<circle cx="853" cy="150" r="9" fill="#eef4f2"/><circle cx="895" cy="150" r="9" fill="#46404f"/><circle cx="937" cy="150" r="9" fill="#e6b94c"/><circle cx="979" cy="150" r="9" fill="#3b8fe8"/>';
    nt += Art.brassPlate(914, 196, 140, 34, '417', 0).replace('417', '');
    nt += G.dots([4, 1, 7], 914, 222, '#2b1e0e') + G.snow(914, 256, 88);
    o += G.HS('forge_note', nt, 'E');
    o += G.door('forge_door_gate', 'G', 'cube', '#e8f4f8');
    return o;
  };

  Art.SCENES.forge_e = function (s) {
    var o = G.shell(302);
    o += Art.SP.table(548, 228, 442, { col: '#2d3b44', topCol: '#566a76' });
    o += Art.SP.pipes([[120, 240], [120, 580], [220, 580]], '#7c6244', 18) + G.icePillar(1120, 120, 588, 56);
    o += G.snow(172, 604, 70) + G.snow(910, 604, 80);
    var cr = '<polygon points="300,100 492,96 490,264 304,268" fill="#2e5c76" stroke="#8fd0dc" stroke-width="3"/><g stroke="#cdefff" stroke-width="2.5" fill="none" opacity=".85"><path d="M340 104 L366 152 L350 180 L388 256"/><path d="M366 152 L430 128 L466 168"/><path d="M388 196 L454 232 L478 258"/></g>' + G.drawIcicles(302, 490, 266, 32);
    o += G.HS('forge_ice_crack', cr, 'B');
    var ib = '';
    if (s.flags.iceMelted) {
      ib += '<ellipse cx="396" cy="572" rx="96" ry="12" fill="#6fd8ea" opacity=".4"/>';
      ib += '<polygon points="322,456 470,456 456,418 336,418" fill="#4a5560" stroke="#141a20" stroke-width="3"/>';
      ib += '<rect x="318" y="452" width="156" height="110" rx="5" fill="#3a444e" stroke="#141a20" stroke-width="3.5"/>';
      ib += '<rect x="334" y="462" width="124" height="68" fill="#09141e" stroke="#c99a4b" stroke-width="2.5"/>';
      ib += '<rect x="322" y="534" width="148" height="22" fill="#2b343c"/>';
    } else {
      ib += '<rect x="330" y="462" width="132" height="96" rx="6" fill="#3a444e" stroke="#141a20" stroke-width="3"/><rect x="330" y="462" width="132" height="22" fill="#5b6875"/>';
      ib += '<polygon points="312,430 470,418 484,556 304,566" fill="#8fd8f0" opacity=".44" stroke="#dff8ff" stroke-width="3"/>';
      ib += '<path d="M326 448 L352 438 M458 436 L468 530 M324 548 L380 544" stroke="#ffffff" stroke-width="4" opacity=".65"/>';
      ib += G.drawIcicles(310, 478, 562, 33, '#bfefff');
    }
    o += G.HS('ice_box', ib, 'C');
    var hm = '<rect x="828" y="112" width="172" height="20" fill="#4d3b28" stroke="#1c140d" stroke-width="2.5"/><rect x="848" y="92" width="172" height="0" fill="none"/>';
    for (var k = 0; k < 3; k++) {
      var tx = 856 + k * 52;
      hm += '<rect x="' + (tx - 4) + '" y="130" width="8" height="102" fill="#6e5238" stroke="#1c140d" stroke-width="1.5"/><rect x="' + (tx - 20) + '" y="118" width="40" height="20" rx="2" fill="' + (k === 1 ? '#7c8b94' : '#a9c0cf') + '" stroke="#16222c" stroke-width="2.5"/>';
    }
    hm += '<path d="M836 232 H988" stroke="#c99a4b" stroke-width="4"/>';
    o += G.HS('forge_hammer', hm, 'E');
    o += G.door('forge_door_prism', 'G', 'tri', '#bd93f9');
    return o;
  };

  Art.SCENES.forge_s = function (s) {
    var o = G.shell(303);
    o += G.auroraWin(914, 96, 122, 150, 34);
    o += Art.SP.pipes([[340, 310], [340, 580], [470, 580]], '#7c6244', 16) + Art.SP.pipes([[440, 310], [440, 520]], '#5d4a34', 10);
    o += G.snow(70, 604, 64) + G.snow(1210, 604, 58);
    var br = '';
    function b1(cx, bot, w, h) {
      var y = bot - h;
      return '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#4d3e31" stroke="#1c140d" stroke-width="3"/><line x1="' + (cx - w / 2) + '" y1="' + (y + 24) + '" x2="' + (cx + w / 2) + '" y2="' + (y + 24) + '" stroke="#242d34" stroke-width="7"/><line x1="' + (cx - w / 2) + '" y1="' + (y + h - 24) + '" x2="' + (cx + w / 2) + '" y2="' + (y + h - 24) + '" stroke="#242d34" stroke-width="7"/><ellipse cx="' + cx + '" cy="' + y + '" rx="' + (w / 2 - 2) + '" ry="7" fill="#d8eef8" stroke="#1c140d" stroke-width="2"/>';
    }
    o += G.HS('forge_barrels', b1(172, 582, 108, 132) + b1(172, 450, 88, 106), 'A');
    var vt = '<rect x="304" y="104" width="184" height="160" rx="8" fill="#2b3d4a" stroke="#0d1822" stroke-width="3.5"/><rect x="318" y="118" width="156" height="132" fill="#101f2c" stroke="#566a76" stroke-width="2"/>';
    for (var i = 0; i < 6; i++) vt += '<polygon points="322,' + (126 + i * 20) + ' 470,' + (126 + i * 20) + ' 470,' + (134 + i * 20) + ' 322,' + (140 + i * 20) + '" fill="#4d6474"/>';
    o += G.HS('forge_vent', vt, 'B');
    var an = '<rect x="594" y="492" width="136" height="90" rx="4" fill="#4b3a2a" stroke="#1c140d" stroke-width="3.5"/><rect x="586" y="484" width="152" height="12" fill="#5d4936"/><path d="M564 442 L614 434 H728 L758 448 L722 462 H708 L700 484 H612 L604 462 H592 Z" fill="#6d7d88" stroke="#16222c" stroke-width="3.5"/><polygon points="564,442 614,434 728,434 744,442 600,450" fill="#b8d4e2" opacity=".6"/>';
    o += G.HS('forge_anvil', an, 'D');
    var bl = '<polygon points="866,386 956,410 956,524 866,548" fill="#6e5238" stroke="#1c140d" stroke-width="3"/><polygon points="884,398 944,418 944,514 884,534" fill="#3a2a1e" stroke="#1c140d" stroke-width="2"/><path d="M894 410 V526 M906 414 V522 M918 418 V516" stroke="#7a5c40" stroke-width="3"/><polygon points="866,452 832,460 832,474 866,486" fill="url(#brassG)" stroke="#3a2812" stroke-width="2"/><line x1="956" y1="430" x2="986" y2="398" stroke="#c99a4b" stroke-width="7" stroke-linecap="round"/>';
    o += G.HS('forge_bellows', bl, 'F');
    o += G.door('forge_door_observ', 'G', 'star', '#b8a4f0');
    return o;
  };

  Art.SCENES.forge_w = function (s) {
    var o = G.shell(304);
    o += G.auroraWin(396, 96, 128, 158, 35) + G.auroraWin(914, 96, 120, 150, 36);
    o += G.icePillar(1120, 120, 588, 72) + G.snow(70, 604, 62);
    var cb = '<rect x="92" y="284" width="160" height="298" fill="#2f3e49" stroke="#0d1822" stroke-width="3.5"/><rect x="84" y="272" width="176" height="16" fill="#536875" stroke="#0d1822" stroke-width="2.5"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++) {
      var dx = 102 + c * 74, dy = 300 + r * 90;
      cb += '<rect x="' + dx + '" y="' + dy + '" width="66" height="80" fill="#3d505e" stroke="#18252f" stroke-width="2"/><rect x="' + (dx + 23) + '" y="' + (dy + 36) + '" width="20" height="6" rx="3" fill="#c99a4b"/>';
    }
    o += G.HS('forge_cabinet', cb, 'A');
    var pp = '<rect x="316" y="306" width="26" height="276" fill="#7c6244" stroke="#2b1e0e" stroke-width="2.5"/><rect x="448" y="306" width="26" height="276" fill="#5c4a34" stroke="#2b1e0e" stroke-width="2.5"/><rect x="316" y="350" width="158" height="22" fill="#7c6244" stroke="#2b1e0e" stroke-width="2.5"/>' + Art.SP.valve(329, 446, 34, '#c99a4b') + Art.SP.valve(461, 492, 32, '#c99a4b') + G.drawIcicles(312, 480, 574, 38);
    o += G.HS('forge_pipes', pp, 'C');
    var wn = G.auroraWin(662, 286, 176, 208, 37) + '<rect x="572" y="508" width="180" height="74" fill="#244256" stroke="#0d1d2b" stroke-width="3"/><path d="M592 520 V574 M632 520 V574 M672 520 V574 M712 520 V574" stroke="#132b3c" stroke-width="5"/>';
    o += G.HS('forge_window', wn, 'D');
    var lp = '<ellipse cx="919" cy="578" rx="44" ry="8" fill="#162a38"/><rect x="911" y="404" width="16" height="174" fill="#c99a4b" stroke="#3a2812" stroke-width="2.5"/><path d="M887 576 L951 576 L938 556 L900 556 Z" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/><rect x="891" y="322" width="56" height="82" rx="10" fill="url(#lampGlow)" stroke="#c99a4b" stroke-width="3"/><path d="M908 398 C902 376 910 362 919 348 C928 362 936 376 930 398 Z" fill="#8fe8ff" stroke="#1d4a5e" stroke-width="2"/><circle cx="919" cy="364" r="66" fill="#8fe8ff" opacity=".14" filter="url(#blur14)"/><polygon points="885,322 919,298 953,322" fill="#c99a4b" stroke="#3a2812" stroke-width="2.5"/>';
    o += G.HS('forge_lamp', lp, 'F');
    return o;
  };

  // ---------------- observ 星象室 ----------------
  Art.SCENES.observ_n = function (s) {
    var o = G.shell(401);
    o += G.icePillar(396, 316, 588, 74) + Art.SP.shelf(836, 294, 148, 'low', 42) + G.snow(640, 606, 120);
    var gl = '<path d="M122 568 Q172 524 222 568 L234 582 H110 Z" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><rect x="166" y="480" width="12" height="64" fill="#c99a4b"/><circle cx="172" cy="414" r="60" fill="#245d7d" stroke="#c99a4b" stroke-width="4"/><ellipse cx="172" cy="414" rx="26" ry="58" fill="none" stroke="#8fd0dc" stroke-width="2" opacity=".7"/><ellipse cx="172" cy="414" rx="58" ry="20" fill="none" stroke="#f0cf7c" stroke-width="2"/><ellipse cx="172" cy="414" rx="72" ry="14" fill="none" stroke="#f0cf7c" stroke-width="5" transform="rotate(-24 172 414)"/>';
    o += G.HS('observ_globe', gl, 'A');
    var sd = '<rect x="296" y="96" width="200" height="176" fill="#14283e" stroke="#c99a4b" stroke-width="3"/><path d="M322 140 L368 118 L414 152 L468 126 M346 228 L392 196 L454 232" stroke="#8fd0dc" stroke-width="1.6" fill="none"/>';
    for (var i = 0; i < 8; i++) sd += '<circle cx="' + (322 + (i * 23) % 150) + '" cy="' + (124 + (i * 37) % 110) + '" r="3" fill="#f0cf7c"/>';
    o += G.HS('observ_star_dome', sd, 'B');
    var sscr = '<rect x="634" y="374" width="56" height="56" fill="#eef4f8" stroke="#2b1e4d" stroke-width="2.5"/><line x1="662" y1="374" x2="662" y2="430" stroke="#2b1e4d" stroke-width="3"/><line x1="634" y1="402" x2="690" y2="402" stroke="#2b1e4d" stroke-width="3"/><circle cx="648" cy="388" r="5" fill="#f0cf7c"/><rect x="671" y="383" width="10" height="10" fill="#8fd0dc"/><polygon points="682,413 690,424 674,424" fill="#bd93f9"/><circle cx="648" cy="417" r="5" fill="#ee7b62"/>';
    o += G.puzzleAt(s, 'D', 'wi_sudoku', '#b8a4f0', sscr);
    o += G.door('observ_door_gate', 'G', 'cube', '#e8f4f8');
    var rg = '<line x1="662" y1="86" x2="662" y2="114" stroke="#c99a4b" stroke-width="3"/><ellipse cx="662" cy="170" rx="96" ry="28" fill="none" stroke="#f0cf7c" stroke-width="4"/><ellipse cx="662" cy="170" rx="58" ry="54" fill="none" stroke="#c99a4b" stroke-width="4"/><ellipse cx="662" cy="170" rx="88" ry="26" fill="none" stroke="#8fd0dc" stroke-width="2.5" transform="rotate(32 662 170)"/>' + G.miniCubeAt(662, 160, 14, '#3b8fe8');
    o += G.HS('observ_ring', rg, 'H');
    return o;
  };

  Art.SCENES.observ_e = function (s) {
    var o = G.shell(402);
    o += G.icePillar(172, 130, 588, 72) + G.auroraWin(914, 96, 122, 150, 41) + Art.SP.shelf(846, 292, 140, 'low', 43) + G.snow(640, 606, 110);
    var sc = '<rect x="296" y="96" width="200" height="176" rx="6" fill="#1b3147" stroke="#c99a4b" stroke-width="3"/><circle cx="346" cy="174" r="30" fill="#e6b94c" stroke="#5c3f10" stroke-width="3"/><ellipse cx="406" cy="174" rx="76" ry="44" fill="none" stroke="#8fd0dc" stroke-width="2" stroke-dasharray="5 4"/><path d="M400 174 H468 M456 164 L470 174 L456 184" stroke="#f0cf7c" stroke-width="4" fill="none"/>' + G.gem(472, 174, 14, 20, '#3b8fe8');
    o += G.HS('observ_sun_chart', sc, 'B');
    var sd = '<rect x="362" y="482" width="68" height="94" fill="#2c4d63" stroke="#0d1d2b" stroke-width="3"/><rect x="334" y="564" width="124" height="18" fill="#3a637f" stroke="#0d1d2b" stroke-width="2.5"/><circle cx="396" cy="418" r="76" fill="url(#brassG)" stroke="#3a2812" stroke-width="4"/><circle cx="396" cy="418" r="60" fill="#1d364a" stroke="#87622c" stroke-width="2.5"/>';
    for (var i = 0; i < 12; i++) {
      var a = i * 30 * Math.PI / 180;
      sd += '<line x1="' + (396 + Math.cos(a) * 52).toFixed(1) + '" y1="' + (418 + Math.sin(a) * 52).toFixed(1) + '" x2="' + (396 + Math.cos(a) * 60).toFixed(1) + '" y2="' + (418 + Math.sin(a) * 60).toFixed(1) + '" stroke="#f0cf7c" stroke-width="2.5"/>';
    }
    if (s.flags.sunSealOpen) {
      sd += '<circle cx="396" cy="418" r="44" fill="#f0cf7c" opacity=".25" filter="url(#blur6)"/><g transform="translate(364 386)"><polygon points="32,0 44,20 64,32 44,44 32,64 20,44 0,32 20,20" fill="#f0cf7c" stroke="#5c3f10" stroke-width="3"/></g><circle cx="396" cy="418" r="14" fill="#fff4c8" stroke="#8c6220" stroke-width="2.5"/>';
    } else sd += G.gem(396, 418, 22, 30, '#0e2233', '#f0cf7c');
    o += G.HS('sun_dial', sd, 'C');
    o += G.pageFrame('D', 'page_4', 4, s.flags.sunSealOpen, !!s.flags.pg4);
    o += G.door('observ_door_prism', 'G', 'tri', '#bd93f9');
    return o;
  };

  Art.SCENES.observ_s = function (s) {
    var o = G.shell(403);
    o += Art.SP.picture(396, 184, 176, 138, 'spiral', '#c99a4b') + G.auroraWin(914, 96, 120, 150, 42) + G.snow(640, 606, 100);
    var tl = '<g transform="rotate(-24 172 360)"><rect x="110" y="344" width="126" height="32" rx="4" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><rect x="226" y="339" width="18" height="42" rx="3" fill="#c99a4b" stroke="#3a2812" stroke-width="3"/><rect x="96" y="350" width="16" height="20" fill="#3a2812"/></g><path d="M172 380 L118 580 M172 380 L172 582 M172 380 L226 580" stroke="#5c422c" stroke-width="8" stroke-linecap="round"/><circle cx="172" cy="380" r="10" fill="#c99a4b"/>';
    o += G.HS('observ_telescope', tl, 'A');
    var orr = '<rect x="332" y="540" width="128" height="36" rx="4" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><rect x="388" y="410" width="16" height="132" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/><ellipse cx="396" cy="434" rx="88" ry="30" fill="none" stroke="#f0cf7c" stroke-width="3.5"/><ellipse cx="396" cy="434" rx="62" ry="58" fill="none" stroke="#c99a4b" stroke-width="3"/><circle cx="396" cy="434" r="18" fill="#f0cf7c" stroke="#5c3f10" stroke-width="2.5"/><circle cx="318" cy="424" r="8" fill="#eef4f2" stroke="#1a2c38" stroke-width="2"/><circle cx="474" cy="444" r="8" fill="#3b8fe8" stroke="#0d1d2b" stroke-width="2"/><circle cx="396" cy="376" r="7" fill="#e6b94c"/><circle cx="396" cy="492" r="7" fill="#6a6278" stroke="#d0dae2" stroke-width="1.5"/>';
    o += G.HS('observ_orrery', orr, 'C');
    var lc = Art.SP.table(552, 220, 456, { col: '#3a2c20', topCol: '#6e5238' }) + '<polygon points="568,456 756,456 740,410 584,410" fill="#3a2c20" stroke="#1c140d" stroke-width="3"/><polygon points="662,420 600,416 596,448 662,452" fill="#e8f0f4" stroke="#4d6b80" stroke-width="2"/><polygon points="662,420 724,416 728,448 662,452" fill="#d2e4ec" stroke="#4d6b80" stroke-width="2"/><circle cx="628" cy="434" r="7" fill="none" stroke="#3b8fe8" stroke-width="2"/><circle cx="696" cy="434" r="7" fill="none" stroke="#c99a4b" stroke-width="2"/>';
    o += G.HS('observ_lectern', lc, 'D');
    var jb = '<rect x="842" y="552" width="154" height="12" fill="#4d3b28" stroke="#1c140d" stroke-width="2"/>';
    [[862, 114, '#6fd8ea'], [912, 136, '#e6b94c'], [962, 104, '#9b7bf0']].forEach(function (b) {
      jb += '<rect x="' + (b[0] - 15) + '" y="' + (552 - b[1]) + '" width="30" height="' + b[1] + '" rx="8" fill="#8fd0dc" opacity=".3" stroke="#bfefff" stroke-width="2"/><rect x="' + (b[0] - 8) + '" y="' + (546 - b[1]) + '" width="16" height="10" fill="#8c6b49" stroke="#2b1e0e" stroke-width="2"/><circle cx="' + b[0] + '" cy="' + (530 - b[1] * 0.4) + '" r="6" fill="' + b[2] + '"/>';
    });
    o += G.HS('observ_jars', jb, 'F');
    o += G.door('observ_door_cube', 'G', 'cube', '#3b8fe8');
    return o;
  };

  Art.SCENES.observ_w = function (s) {
    var o = G.shell(404);
    o += G.auroraWin(914, 96, 122, 150, 44) + Art.SP.shelf(846, 292, 140, 'low', 44) + G.icePillar(1120, 130, 588, 74) + G.snow(640, 606, 100);
    var st = '<ellipse cx="172" cy="426" rx="66" ry="16" fill="#3b637d" stroke="#0d1d2b" stroke-width="3"/><rect x="108" y="410" width="128" height="16" rx="6" fill="#5d89a6" stroke="#0d1d2b" stroke-width="2.5"/><path d="M124 436 L112 578 M152 438 L148 578 M192 438 L196 578 M220 436 L232 578" stroke="#4d3b28" stroke-width="9" stroke-linecap="round"/><line x1="118" y1="526" x2="226" y2="526" stroke="#6e5238" stroke-width="6"/><ellipse cx="172" cy="410" rx="60" ry="7" fill="#e8f6fc" opacity=".55"/>';
    o += G.HS('observ_stool', st, 'A');
    o += G.HS('observ_260_plate', G.codePlate(396, 184, '260', '#3b8fe8', s.lensOn), 'B');
    var cab = '<ellipse cx="396" cy="580" rx="92" ry="8" fill="#000" opacity=".35"/>';
    cab += '<polygon points="310,330 396,298 482,330" fill="#1d4c6e" stroke="#c99a4b" stroke-width="3"/>' + G.miniCubeAt(396, 320, 10, '#3b8fe8');
    cab += '<rect x="314" y="330" width="164" height="248" fill="#1d4c6e" stroke="#c99a4b" stroke-width="3.5"/>';
    if (s.flags.dl_w_code_bl_open) {
      cab += '<rect x="334" y="452" width="124" height="88" fill="#07141f" stroke="#f0cf7c" stroke-width="2.5"/><polygon points="314,334 338,344 338,568 314,578" fill="#2b6b94" stroke="#c99a4b" stroke-width="2"/><polygon points="478,334 454,344 454,568 478,578" fill="#2b6b94" stroke="#c99a4b" stroke-width="2"/>';
      cab += '<rect x="346" y="348" width="100" height="86" rx="4" fill="#123349" stroke="#8fd0dc" stroke-width="2"/>' + G.symSvg('star', 396, 390, 1.1);
    } else {
      cab += '<rect x="332" y="352" width="128" height="54" rx="4" fill="#0d2233" stroke="#c99a4b" stroke-width="2.5"/>';
      for (var i = 0; i < 3; i++) cab += '<rect x="' + (340 + i * 40) + '" y="360" width="32" height="38" rx="3" fill="#e8dcc0" stroke="#3a2812" stroke-width="2"/>';
      cab += G.gem(396, 466, 26, 34, '#3b8fe8', '#f0cf7c') + '<circle cx="396" cy="538" r="14" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/>';
    }
    o += G.HS('star_cab', cab, 'C');
    var gr = Art.SP.table(552, 220, 462, { col: '#3a2c20', topCol: '#5d4a34' }) + '<circle cx="652" cy="398" r="56" fill="#7c8b94" stroke="#26343e" stroke-width="5"/><circle cx="652" cy="398" r="44" fill="#93a6b2" stroke="#4d606c" stroke-width="2"/><circle cx="652" cy="398" r="12" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><rect x="644" y="454" width="16" height="12" fill="#5c422c"/><path d="M612 462 L692 462" stroke="#c99a4b" stroke-width="6"/><path d="M724 462 L724 430" stroke="#c99a4b" stroke-width="4"/><ellipse cx="724" cy="428" rx="18" ry="8" fill="#e8f4ff"/>';
    o += G.HS('observ_lens_stand', gr, 'D');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
