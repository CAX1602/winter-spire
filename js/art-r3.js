/* 冬相场景美术 R3：prism（4 面）与 cube（4 面） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, S = G.S;
  var INK = '#0d1822', BR = '#c99a4b', BL = '#f0cf7c';

  Art.SCENES.prism_n = function (s) {
    var o = G.shell(501);
    o += '<polygon points="60,60 90,60 520,250 480,250" fill="#eef4f2" opacity=".12"/><polygon points="510,230 536,230 480,290 440,290" fill="#3b8fe8" opacity=".22"/><polygon points="530,230 556,230 640,286 596,286" fill="#e6b94c" opacity=".2"/>';
    o += Art.SP.curtain(296, 298, 182, 286, '#8a241a', 0.5) + Art.SP.curtain(844, 298, 152, 286, '#8a241a', 0.4);
    o += G.snow(640, 608, 140) + Art.SP.rug(662, 626, 220, 18, '#2b2a4d');
    var ca = '<rect x="88" y="246" width="168" height="10" fill="url(#brassG)" stroke="#3a2812" stroke-width="2"/><circle cx="92" cy="251" r="8" fill="#f0cf7c"/><circle cx="252" cy="251" r="8" fill="#f0cf7c"/>';
    ca += '<path d="M96 256 L158 256 C144 330 138 392 150 430 C124 486 114 540 110 580 L96 580 Z" fill="#9c2318" stroke="#4a0f08" stroke-width="3"/>';
    ca += '<path d="M104 260 C118 330 120 380 128 424 M132 260 C132 330 132 380 138 418" stroke="#d8523a" stroke-width="3" fill="none" opacity=".7"/>';
    ca += '<path d="M112 430 Q132 444 152 428" stroke="#f0cf7c" stroke-width="6" fill="none"/><circle cx="132" cy="442" r="7" fill="#f0cf7c"/>';
    o += G.HS('prism_curtain_a', ca, 'A');
    var pb = '<rect x="290" y="92" width="212" height="186" rx="6" fill="#0f2233" stroke="#7c93b8" stroke-width="2.5"/><polygon points="312,136 486,102 486,132" fill="#eef4f2" opacity=".5"/><polygon points="362,166 488,178 488,196" fill="#3b8fe8" opacity=".6"/><polygon points="362,166 488,208 488,226" fill="#4ad6a4" opacity=".55"/><polygon points="362,166 488,238 488,254" fill="#e6b94c" opacity=".6"/>';
    pb += '<line x1="354" y1="92" x2="354" y2="128" stroke="#c99a4b" stroke-width="3"/><polygon points="354,124 384,178 324,178" fill="#bfefff" opacity=".7" stroke="#e8fbff" stroke-width="2.5"/>';
    o += G.HS('prism_beams', pb, 'B');
    var phs = '';
    [['#eef4f2', -22], ['#8fd0dc', -8], ['#bd93f9', 8], ['#f0cf7c', 22]].forEach(function (p, i) {
      phs += '<g transform="rotate(' + p[1] + ' ' + (662 + (i - 1.5) * 6) + ' 402)"><rect x="' + (638 + (i - 1.5) * 6) + '" y="380" width="48" height="44" fill="' + p[0] + '" fill-opacity=".28" stroke="' + p[0] + '" stroke-width="2.5"/></g>';
    });
    o += G.puzzleAt(s, 'D', 'wi_phase', '#bd93f9', phs);
    o += G.door('prism_door_gate', 'G', 'cube', '#e8f4f8');
    var ch = '<rect x="586" y="94" width="152" height="8" rx="3" fill="url(#brassG)" stroke="#3a2812" stroke-width="2"/>';
    [[604, 52], [632, 78], [662, 98], [692, 78], [720, 52]].forEach(function (p, i) {
      ch += '<line x1="' + p[0] + '" y1="102" x2="' + p[0] + '" y2="' + (112 + p[1] * 0.3) + '" stroke="#c99a4b" stroke-width="2"/>';
      ch += G.gem(p[0], 122 + p[1] * 0.55, 11, p[1] * 0.42, i % 2 ? '#9fd8ee' : '#c4b0f0', '#e8fbff');
    });
    o += G.HS('prism_crystal_hang', ch, 'H');
    return o;
  };

  Art.SCENES.prism_e = function (s) {
    var o = G.shell(502);
    o += Art.SP.curtain(92, 236, 152, 348, '#8a241a', 0.42) + G.auroraWin(914, 96, 122, 150, 51);
    o += Art.SP.bottles(852, 570, ['#4ad6a4', '#9b7bf0', '#f0cf7c', '#8fd0dc']) + '<rect x="842" y="572" width="152" height="10" fill="#3a2c20"/>';
    o += G.snow(640, 606, 120) + G.symSvg('star', 662, 158, 1.1);
    var pl = '<rect x="296" y="96" width="200" height="176" rx="6" fill="#12263a" stroke="#c99a4b" stroke-width="3"/><circle cx="452" cy="176" r="34" fill="#2b536e" stroke="#8fd0dc" stroke-width="3"/><path d="M312 132 L434 176 L312 238" fill="none" stroke="#f0cf7c" stroke-width="4"/><path d="M434 176 L478 140 M434 176 L480 174 M434 176 L476 212" stroke="#6fd8ea" stroke-width="3"/><path d="M396 158 A40 40 0 0 0 396 194" fill="none" stroke="#e6b94c" stroke-width="2"/>';
    o += G.HS('prism_light_clue', pl, 'B');
    var ms = '';
    if (s.flags.mirrorSet) {
      for (var i = 0; i < 12; i++) {
        var a = i * 30 * Math.PI / 180;
        ms += '<line x1="' + (396 + Math.cos(a) * 80).toFixed(1) + '" y1="' + (430 + Math.sin(a) * 80).toFixed(1) + '" x2="' + (396 + Math.cos(a) * 102).toFixed(1) + '" y2="' + (430 + Math.sin(a) * 102).toFixed(1) + '" stroke="#f0cf7c" stroke-width="2.5" opacity=".65"/>';
      }
    }
    ms += '<path d="M316 564 L316 380 A80 72 0 0 1 476 380 L476 564 Z" fill="url(#brassG)" stroke="#3a2812" stroke-width="4"/>';
    ms += '<path d="M330 552 L330 384 A66 58 0 0 1 462 384 L462 552 Z" fill="' + (s.flags.mirrorSet ? '#9fd8ee' : '#13232f') + '" stroke="#5c422c" stroke-width="2.5"/>';
    if (s.flags.mirrorSet) {
      ms += '<polygon points="334,540 434,346 456,352 356,550" fill="#4ad6a4" opacity=".3"/><polygon points="366,550 460,390 460,430 396,550" fill="#9b7bf0" opacity=".3"/><path d="M344 480 L430 366 M358 512 L448 394" stroke="#ffffff" stroke-width="5" opacity=".7"/>';
    } else {
      ms += '<circle cx="396" cy="446" r="44" fill="none" stroke="#56788e" stroke-width="2.5" stroke-dasharray="6 6"/><path d="M358 404 L440 490" stroke="#56788e" stroke-width="2" opacity=".5"/>';
    }
    ms += '<rect x="304" y="562" width="184" height="20" fill="#3a2c20" stroke="#1c140d" stroke-width="2.5"/>';
    o += G.HS('mirror_socket', ms, 'C');
    o += G.pageFrame('D', 'page_3', 3, s.flags.mirrorSet, !!s.flags.pg3);
    o += G.door('prism_door_cube', 'G', 'cube', '#3b8fe8');
    return o;
  };

  Art.SCENES.prism_s = function (s) {
    var o = G.shell(503);
    o += Art.SP.curtain(92, 236, 152, 348, '#8a241a', 0.35) + Art.SP.picture(914, 176, 154, 130, 'eye', '#c99a4b');
    o += Art.SP.bottles(852, 562, ['#f0cf7c', '#e8874a', '#8fd0dc']) + '<rect x="842" y="564" width="152" height="10" fill="#3a2c20"/>';
    o += G.snow(640, 606, 110) + G.symSvg('moon', 662, 162, 1.0);
    var sn = '<circle cx="396" cy="180" r="74" fill="url(#lampGlow)"/><rect x="376" y="102" width="40" height="110" rx="4" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/><path d="M332 216 H460 L444 232 H348 Z" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/>';
    [[354, 54], [396, 74], [438, 48]].forEach(function (c) {
      sn += '<rect x="' + (c[0] - 9) + '" y="' + (216 - c[1]) + '" width="18" height="' + c[1] + '" rx="3" fill="#f2ead2" stroke="#5c4d32" stroke-width="2"/><path d="M' + c[0] + ',' + (210 - c[1]) + ' C' + (c[0] - 8) + ',' + (198 - c[1]) + ' ' + c[0] + ',' + (186 - c[1]) + ' ' + c[0] + ',' + (184 - c[1]) + ' C' + (c[0] + 2) + ',' + (188 - c[1]) + ' ' + (c[0] + 8) + ',' + (198 - c[1]) + ' ' + c[0] + ',' + (210 - c[1]) + '" fill="#ffb84d" stroke="#a84810" stroke-width="1.5"/>';
    });
    o += G.HS('prism_sconce', sn, 'B');
    var bz = '';
    if (s.flags.brazierLit) bz += '<circle cx="396" cy="470" r="96" fill="#f08a2e" opacity=".22" filter="url(#blur14)"/>';
    bz += '<path d="M330 482 V404 H462 V482" fill="none" stroke="#c99a4b" stroke-width="7"/><path d="M396 404 V420" stroke="#f0cf7c" stroke-width="3"/><circle cx="396" cy="422" r="4" fill="none" stroke="#f0cf7c" stroke-width="2.5"/>';
    bz += '<path d="M352 520 L338 582 M396 524 V582 M440 520 L454 582" stroke="#3a2812" stroke-width="9" stroke-linecap="round"/><rect x="336" y="512" width="120" height="10" rx="4" fill="#c99a4b" stroke="#3a2812" stroke-width="2"/>';
    if (s.flags.brazierLit) {
      bz += '<path d="M336 480 C330 440 360 426 366 404 C378 426 386 410 396 388 C408 414 420 404 428 424 C442 432 456 452 454 480 Z" fill="#f08a2e" stroke="#6e2308" stroke-width="2.5"/><path d="M362 480 C360 456 380 448 396 424 C410 448 430 456 428 480 Z" fill="#ffe58a"/>';
    }
    bz += '<path d="M316 478 Q320 522 396 524 Q472 522 476 478 Z" fill="url(#brassG)" stroke="#3a2812" stroke-width="3.5"/><ellipse cx="396" cy="478" rx="80" ry="16" fill="' + (s.flags.brazierLit ? '#a83814' : '#182834') + '" stroke="#3a2812" stroke-width="3"/>';
    o += G.HS('brazier', bz, 'C');
    var st = '<polygon points="556,448 768,448 736,580 586,580" fill="#07131e" stroke="#2d526b" stroke-width="4"/>';
    for (var i = 0; i < 5; i++) st += '<line x1="' + (566 + i * 6) + '" y1="' + (468 + i * 22) + '" x2="' + (758 - i * 6) + '" y2="' + (468 + i * 22) + '" stroke="#4d7d99" stroke-width="4"/>';
    st += '<path d="M550 440 V360 M550 440 L582 450 M582 450 V396" stroke="#c99a4b" stroke-width="5" fill="none"/>';
    o += G.HS('prism_stairs', st, 'D');
    o += G.door('prism_door_forge', 'G', 'flame', '#e8874a');
    return o;
  };

  Art.SCENES.prism_w = function (s) {
    var o = G.shell(504);
    o += Art.SP.curtain(92, 236, 152, 348, '#8a241a', 0.3) + G.auroraWin(914, 96, 122, 150, 52) + G.icePillar(1120, 130, 588, 72);
    o += Art.SP.bottles(852, 562, ['#bd93f9', '#6fd8ea', '#f0cf7c']) + '<rect x="842" y="564" width="152" height="10" fill="#3a2c20"/>' + G.snow(640, 606, 100);
    var rc = '<rect x="292" y="92" width="208" height="184" rx="6" fill="#102233" stroke="#c99a4b" stroke-width="3"/>';
    rc += '<polygon points="396,108 422,144 370,144" fill="#bfefff" opacity=".65" stroke="#e8fbff" stroke-width="2"/><line x1="300" y1="128" x2="374" y2="128" stroke="#eef4f2" stroke-width="3"/>';
    rc += '<line x1="396" y1="144" x2="336" y2="186" stroke="#e6b94c" stroke-width="3"/><line x1="396" y1="144" x2="396" y2="186" stroke="#4ad6a4" stroke-width="3"/><line x1="396" y1="144" x2="456" y2="186" stroke="#8fd0dc" stroke-width="3"/>';
    [[336, 'diamond'], [396, 'sun'], [456, 'tri']].forEach(function (p, i) {
      rc += '<circle cx="' + p[0] + '" cy="192" r="23" fill="#1b364c" stroke="#6fa2ba" stroke-width="2"/>' + G.symSvg(p[1], p[0], 192, 0.62);
      for (var k = 0; k <= i; k++) rc += '<circle cx="' + (p[0] - i * 5 + k * 10) + '" cy="242" r="3.2" fill="#f0cf7c"/>';
    });
    o += G.HS('prism_rune_clue', rc, 'B');
    o += G.boxProp('C', 'prism_box', s.flags.sl_prism_open, '#bd93f9', G.symSvg('diamond', 396, 496, 0.65));
    var ob = Art.SP.table(552, 220, 458, { col: '#3a2c20', topCol: '#566a76' }) + '<line x1="558" y1="412" x2="766" y2="412" stroke="#8fe8ff" stroke-width="3.5"/>';
    [602, 662, 722].forEach(function (lx, i) {
      ob += '<rect x="' + (lx - 3) + '" y="412" width="6" height="48" fill="#c99a4b"/><ellipse cx="' + lx + '" cy="406" rx="' + (12 + i * 3) + '" ry="26" fill="#8fd0dc" opacity=".55" stroke="#dff8ff" stroke-width="2.5"/>';
    });
    o += G.HS('prism_optics', ob, 'D');
    var hp = '<line x1="662" y1="86" x2="662" y2="116" stroke="#c99a4b" stroke-width="3"/><polygon points="662,112 706,174 618,174" fill="#9fd8ee" opacity=".75" stroke="#e8fbff" stroke-width="3"/><polygon points="662,112 684,174 662,192 640,174" fill="#e8fbff" opacity=".55"/><polygon points="640,174 662,192 684,174 684,182 662,202 640,182" fill="#5d94b8"/><rect x="614" y="216" width="28" height="8" fill="#e6b94c"/><rect x="648" y="216" width="28" height="8" fill="#4ad6a4"/><rect x="682" y="216" width="28" height="8" fill="#3b8fe8"/>';
    o += G.HS('prism_hang_prism', hp, 'H');
    return o;
  };

  // ---------------- cube 方体圣所 ----------------
  Art.SCENES.cube_n = function (s) {
    var o = G.shell(601);
    o += G.miniCubeAt(396, 440, 48, '#26527a') + G.icePillar(914, 110, 586, 64) + G.miniCubeAt(919, 480, 32, '#3b8fe8');
    o += G.snow(640, 608, 140) + '<ellipse cx="662" cy="608" rx="200" ry="22" fill="#3b8fe8" opacity=".14"/>';
    var mo = '<polygon points="118,262 172,238 226,262 234,582 110,582" fill="#12283d" stroke="#07141f" stroke-width="3.5"/><polygon points="118,262 172,238 172,582 110,582" fill="#1d405e"/><rect x="146" y="318" width="52" height="52" fill="none" stroke="#3b8fe8" stroke-width="3.5"/><rect x="160" y="332" width="24" height="24" fill="#3b8fe8" opacity=".7"/>';
    o += G.HS('cube_monolith_l', mo, 'A');
    var nc = '<rect x="294" y="92" width="204" height="184" rx="6" fill="#102437" stroke="#c99a4b" stroke-width="3"/>';
    [[368, 100], [330, 140], [368, 140], [406, 140], [444, 140], [368, 180]].forEach(function (p, i) {
      nc += '<rect x="' + p[0] + '" y="' + p[1] + '" width="38" height="38" fill="' + (i === 2 ? '#3b8fe8' : '#214863') + '" stroke="#9fd8ee" stroke-width="2"/>';
      nc += '<circle cx="' + (p[0] + 19) + '" cy="' + (p[1] + 19) + '" r="4" fill="#f0cf7c"/>';
    });
    o += G.HS('cube_net_clue', nc, 'B');
    var ns = '';
    [[650, 374], [634, 390], [650, 390], [666, 390], [682, 390], [650, 406]].forEach(function (p, i) {
      ns += '<rect x="' + p[0] + '" y="' + p[1] + '" width="16" height="16" fill="' + (i === 2 ? '#3b8fe8' : '#dcecf4') + '" stroke="#102233" stroke-width="1.5"/>';
    });
    o += G.puzzleAt(s, 'D', 'wi_net', '#3b8fe8', ns);
    o += G.door('cube_door_gate', 'G', 'cube', '#e8f4f8');
    var hl = '<ellipse cx="662" cy="162" rx="100" ry="26" fill="none" stroke="#6fd8ea" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="662" cy="158" r="52" fill="#3b8fe8" opacity=".2" filter="url(#blur14)"/>' + Art.cubeSVG(662, 154, 44, '#3b8fe8', false);
    o += G.HS('cube_halo', hl, 'H');
    return o;
  };

  Art.SCENES.cube_e = function (s) {
    var o = G.shell(602);
    o += '<g transform="rotate(45 662 400)"><rect x="574" y="312" width="176" height="176" fill="none" stroke="#3b8fe8" stroke-width="4" opacity=".4"/><rect x="596" y="334" width="132" height="132" fill="none" stroke="#8fd0dc" stroke-width="2.5" opacity=".4"/><rect x="618" y="356" width="88" height="88" fill="#3b8fe8" opacity=".12"/></g>';
    o += G.auroraWin(914, 96, 122, 150, 61) + Art.SP.shelf(846, 290, 140, 'low', 61) + G.snow(640, 608, 120);
    var bp = '<polygon points="152,242 192,242 226,574 118,574" fill="#2d78b8" stroke="#0b2238" stroke-width="3"/><polygon points="152,242 172,256 172,574 118,574" fill="#6fc4f2" opacity=".6"/><polygon points="172,256 192,242 226,574 172,574" fill="#1b4d80"/><rect x="106" y="570" width="132" height="14" fill="#25485e" stroke="#0d1d2b" stroke-width="2.5"/><circle cx="172" cy="360" r="60" fill="#3b8fe8" opacity=".18" filter="url(#blur14)"/>';
    o += G.HS('cube_blue_pillar', bp, 'A');
    o += G.HS('cube_260_altar', G.codePlate(396, 184, '260', '#3b8fe8', s.lensOn) + G.miniCubeAt(396, 114, 9, '#3b8fe8'), 'B');
    var cs = '<rect x="320" y="508" width="152" height="70" fill="#25485e" stroke="#0d1d2b" stroke-width="3"/><rect x="310" y="498" width="172" height="14" fill="#3d6b8c" stroke="#0d1d2b" stroke-width="2.5"/>' + Art.cubeSVG(396, 442, 84, '#3b8fe8', true) + '<ellipse cx="396" cy="492" rx="56" ry="8" fill="#3b8fe8" opacity=".4"/>';
    o += G.HS('cube_cube_statue', cs, 'C');
    o += G.door('cube_door_observ', 'G', 'star', '#b8a4f0');
    return o;
  };

  Art.SCENES.cube_s = function (s) {
    var o = G.shell(603);
    o += G.icePillar(172, 130, 588, 80) + G.auroraWin(914, 96, 122, 150, 62) + Art.SP.shelf(846, 290, 140, 'low', 62) + G.snow(640, 608, 120);
    var kc = '<rect x="296" y="96" width="200" height="176" rx="8" fill="#152d42" stroke="#c99a4b" stroke-width="3"/>' + Art.vicon('key', 396, 168, 58, '#8fd0dc') + '<path d="M330 238 H462" stroke="#8fd0dc" stroke-width="2.5" stroke-dasharray="6 5"/><polygon points="462,231 476,238 462,245" fill="#8fd0dc"/>';
    o += G.HS('cube_shrine_clue', kc, 'B');
    var dPath = 'M320 576 L320 390 A76 72 0 0 1 472 390 L472 576 Z';
    var sh = '<path d="M310 576 L310 388 A86 80 0 0 1 482 388 L482 576 Z" fill="#365d78" stroke="#0d1d2b" stroke-width="3.5"/><path d="' + dPath + '" fill="' + (s.flags.iceShrineOpen ? '#0a2033' : '#4d7f9c') + '" stroke="#c99a4b" stroke-width="3"/>';
    if (s.flags.iceShrineOpen) {
      sh += '<ellipse cx="396" cy="470" rx="52" ry="72" fill="#3b8fe8" opacity=".2"/>' + G.symSvg('star', 396, 430, 0.8) + G.symSvg('wave', 396, 496, 0.8);
      sh += '<polygon points="472,392 494,380 494,576 472,576" fill="#6fa2ba" stroke="#0d1d2b" stroke-width="2.5"/>';
    } else {
      sh += '<path d="M338 400 L454 560 M454 400 L338 560" stroke="#bfefff" stroke-width="3" opacity=".35"/><circle cx="396" cy="452" r="20" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><circle cx="396" cy="448" r="6" fill="#1d3547"/><polygon points="393,452 399,452 401,464 391,464" fill="#1d3547"/>' + G.drawIcicles(324, 468, 570, 63);
    }
    o += G.HS('ice_shrine', sh, 'C');
    o += G.pageFrame('D', 'page_5', 5, s.flags.iceShrineOpen, !!s.flags.pg5);
    o += G.door('cube_door_prism', 'G', 'tri', '#bd93f9');
    return o;
  };

  Art.SCENES.cube_w = function (s) {
    var o = G.shell(604);
    o += G.icePillar(172, 120, 588, 96) + G.auroraWin(914, 96, 122, 150, 63) + G.icePillar(1120, 130, 588, 74) + G.snow(640, 606, 120);
    var rm = '<rect x="296" y="96" width="200" height="176" rx="8" fill="#102336" stroke="#c99a4b" stroke-width="3"/><circle cx="396" cy="182" r="54" fill="none" stroke="#8fd0dc" stroke-width="2.5" stroke-dasharray="5 4"/>' +
      G.miniCubeAt(396, 116, 12, '#eef4f2') + G.miniCubeAt(462, 174, 12, '#4a445c') + G.miniCubeAt(396, 232, 12, '#e6b94c') + G.miniCubeAt(330, 174, 12, '#3b8fe8');
    o += G.HS('cube_ring_mural', rm, 'B');
    var mp = '<ellipse cx="396" cy="506" rx="104" ry="42" fill="#3a637f" stroke="#0d1d2b" stroke-width="3.5"/><ellipse cx="396" cy="506" rx="90" ry="32" fill="#050f1a"/><polygon points="362,484 396,534 430,484" fill="#dceef8" opacity=".28"/><path d="M320 522 Q396 548 472 522" stroke="#8fd0dc" stroke-width="2" fill="none" opacity=".4"/>' + G.drawIcicles(306, 486, 548, 65);
    o += G.HS('cube_mirror_pool', mp, 'C');
    var al = '<rect x="548" y="444" width="228" height="24" fill="#3d627c" stroke="#0d1d2b" stroke-width="3"/><rect x="580" y="468" width="164" height="114" fill="#27485e" stroke="#0d1d2b" stroke-width="3"/>';
    [['#eef4f2', 574], ['#4a445c', 622], ['#e6b94c', 670], ['#3b8fe8', 718]].forEach(function (c) {
      al += '<rect x="' + c[1] + '" y="432" width="34" height="12" fill="#0b1c2b" stroke="' + c[0] + '" stroke-width="2"/>';
    });
    o += G.HS('cube_altar_off', al, 'D');
    var lt = '<line x1="919" y1="288" x2="919" y2="338" stroke="#c99a4b" stroke-width="4"/><polygon points="883,338 955,338 966,356 872,356" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/><rect x="876" y="356" width="86" height="94" fill="#1c4d70" stroke="#c99a4b" stroke-width="4"/><rect x="886" y="366" width="66" height="74" fill="#3b8fe8" opacity=".55"/><path d="M919 358 V448 M878 403 H960" stroke="#c99a4b" stroke-width="4"/><polygon points="876,450 962,450 919,492" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/>';
    o += G.HS('cube_lantern', lt, 'F');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
