/* 冬相特写版美术 R2：熔冰炉窟 forge 四面（暗铁暖褐砖壁 + 橙红炉火光晕） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, G = Art.G, SP = Art.SP, S = RL.SLOT_RECTS;
  var INK = '#140d09', BR = '#c99a4b';
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }

  function cabInner(color, topCol, extra) {
    var o = SP.cabinet(821, 306, 176, 270, { rows: 2, col: color, top: topCol, openRow: -1 });
    return o + (extra || '');
  }
  function padlockMark() {
    return '<g transform="translate(909,388)"><path d="M-10 -4 V-14 A10 10 0 0 1 10 -14 V-4" fill="none" stroke="#f0cf7c" stroke-width="5"/><rect x="-15" y="-4" width="30" height="26" rx="4" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/><circle cx="0" cy="7" r="3.5" fill="#2b1e0e"/></g>';
  }

  // 符文转盘盒（非抽屉柜：圆拨盘三联，开后暗舱 y 398..496 供 ▼）
  function slockBoxInner(slot, accent, bodyCol, frameCol, opened, prismStyle) {
    var r = S[slot], cx = r[0] + r[2] / 2;
    var o = '<ellipse cx="' + cx + '" cy="578" rx="94" ry="8" fill="#000" opacity=".35"/>';
    o += '<rect x="' + (cx - 88) + '" y="300" width="176" height="276" rx="8" fill="' + bodyCol + '" stroke="' + frameCol + '" stroke-width="4"/>';
    if (prismStyle) {
      o += '<polygon points="' + (cx - 76) + ',316 ' + cx + ',304 ' + (cx + 76) + ',316 ' + (cx + 64) + ',388 ' + (cx - 64) + ',388" fill="#f0cf7c" opacity=".16"/>';
      o += '<polygon points="' + cx + ',310 ' + (cx + 16) + ',338 ' + (cx - 16) + ',338" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/>';
    } else {
      o += '<polygon points="' + (cx - 78) + ',300 ' + (cx - 40) + ',288 ' + (cx + 40) + ',288 ' + (cx + 78) + ',300" fill="#9fe8ff" opacity=".35" stroke="' + frameCol + '" stroke-width="2"/>';
      o += '<polygon points="' + cx + ',310 ' + (cx + 16) + ',326 ' + cx + ',342 ' + (cx - 16) + ',326" fill="' + accent + '" stroke="#0d2233" stroke-width="2"/>';
    }
    // 三枚圆形符文转盘（只画刻度环不剧透顺序）
    for (var i = 0; i < 3; i++) {
      var dx = cx - 44 + i * 44, dy = prismStyle ? 362 : 364;
      o += '<circle cx="' + dx + '" cy="' + dy + '" r="16" fill="#16222c" stroke="' + accent + '" stroke-width="2.5"/>';
      for (var k = 0; k < 4; k++) {
        var a = k * 90 * Math.PI / 180;
        o += '<line x1="' + (dx + Math.cos(a) * 11).toFixed(1) + '" y1="' + (dy + Math.sin(a) * 11).toFixed(1) + '" x2="' + (dx + Math.cos(a) * 15).toFixed(1) + '" y2="' + (dy + Math.sin(a) * 15).toFixed(1) + '" stroke="' + accent + '" stroke-width="2"/>';
      }
    }
    if (opened) {
      o += '<rect x="' + (cx - 60) + '" y="398" width="120" height="98" rx="4" fill="#080d12" stroke="' + accent + '" stroke-width="3"/>';
    } else {
      o += '<rect x="' + (cx - 60) + '" y="398" width="120" height="98" rx="4" fill="' + Art.shade(bodyCol, 0.8) + '" stroke="' + frameCol + '" stroke-width="2.5"/>';
      o += '<circle cx="' + cx + '" cy="447" r="22" fill="none" stroke="' + accent + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="447" r="8" fill="' + accent + '" opacity=".65"/>';
    }
    o += '<rect x="' + (cx - 70) + '" y="514" width="140" height="40" rx="4" fill="none" stroke="' + accent + '" stroke-width="1.6" opacity=".4"/>';
    return o;
  }

  // forge_w（西墙）：回冰厅门 A、聚光铭牌 B、主镜铜座 C、日轮铜盘 D、残页 3 展框 E、残页 4 星匣 F
  Art.SCENES.forge_w = function (s) {
    var o = G.baseRoomB(201);
    o += SP.pipes([[1040, 84], [1040, 240]], '#8f5f38', 10);
    // A 回冰厅门：铜牌「冰厅」+ 冰蓝雪花纹 + 门缝冰蓝冷光
    var d = '<rect x="84" y="246" width="176" height="336" fill="#4a3426" stroke="' + INK + '" stroke-width="4"/>';
    d += '<polygon points="98,578 246,578 260,588 84,588" fill="#8fe8ff" opacity=".35"/>';
    d += '<rect x="96" y="260" width="152" height="320" fill="#5c4030" stroke="#22150d" stroke-width="3"/>';
    d += '<rect x="96" y="322" width="152" height="12" fill="#6d5a4c" stroke="#1e140e" stroke-width="2"/><rect x="96" y="514" width="152" height="12" fill="#6d5a4c" stroke="#1e140e" stroke-width="2"/>';
    d += '<rect x="169" y="260" width="5" height="320" fill="#9fe8ff" opacity=".85"/>';
    d += Art.brassPlate(172, 274, 100, 28, '冰厅', 18);
    var sf = '<g transform="translate(172,430)" stroke="#bfefff" stroke-width="4" stroke-linecap="round">';
    for (var i = 0; i < 6; i++) sf += '<line x1="0" y1="0" x2="0" y2="-32" transform="rotate(' + (i * 60) + ')"/><line x1="-9" y1="-21" x2="0" y2="-28" transform="rotate(' + (i * 60) + ')"/><line x1="9" y1="-21" x2="0" y2="-28" transform="rotate(' + (i * 60) + ')"/>';
    d += sf + '</g><circle cx="172" cy="430" r="7" fill="#e8fbff"/>';
    o += hs('door_to_gate', d, 'A');
    // B 聚光提示铜铭牌：铜镜 → 光束 → 星页三图标
    var pc = '<rect x="296" y="104" width="190" height="136" rx="8" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3"/><rect x="306" y="114" width="170" height="116" rx="4" fill="#2b1d14"/>';
    pc += '<circle cx="334" cy="170" r="20" fill="#c99a4b" stroke="#f0cf7c" stroke-width="3"/><circle cx="334" cy="170" r="13" fill="#9fd8ee"/><rect x="330" y="190" width="8" height="18" fill="#c99a4b"/>';
    pc += '<polygon points="356,164 418,152 418,188 356,176" fill="#ffe8a0" opacity=".32"/><path d="M358 164 L418 152 M358 176 L418 188" stroke="#ffd966" stroke-width="2.5"/>';
    pc += '<rect x="430" y="144" width="34" height="48" rx="2" fill="#f1e6c6" stroke="#3b2b14" stroke-width="2.5"/><polygon points="447,154 451,164 461,165 453,172 456,182 447,176 438,182 441,172 433,165 443,164" fill="#3b8fe8"/>';
    o += hs('prism_light_clue', pc, 'B');
    // C 主镜石柱铜座：圆镜框石柱，mirrorSet 画亮铜镜与放射光束
    var ms = '';
    if (s.flags.mirrorSet) {
      ms += '<circle cx="391" cy="356" r="76" fill="#ffd966" opacity=".2" filter="url(#blur14)"/>';
      for (var j = 0; j < 8; j++) {
        var a = (j * 45 - 90) * Math.PI / 180;
        ms += '<line x1="' + (391 + Math.cos(a) * 70).toFixed(1) + '" y1="' + (356 + Math.sin(a) * 70).toFixed(1) + '" x2="' + (391 + Math.cos(a) * 88).toFixed(1) + '" y2="' + (356 + Math.sin(a) * 88).toFixed(1) + '" stroke="#ffd966" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
      }
    }
    ms += '<ellipse cx="391" cy="580" rx="60" ry="7" fill="#000" opacity=".35"/><rect x="351" y="420" width="80" height="146" fill="#4f3d33" stroke="#1e140e" stroke-width="3"/><rect x="339" y="562" width="104" height="20" fill="#3a2c24" stroke="#1e140e" stroke-width="2.5"/><rect x="343" y="406" width="96" height="18" fill="#6a5446" stroke="#1e140e" stroke-width="2.5"/>';
    ms += '<circle cx="391" cy="356" r="64" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>';
    ms += s.flags.mirrorSet ? '<circle cx="391" cy="356" r="50" fill="#d8f6ff" stroke="#4d7d99" stroke-width="2.5"/><path d="M370 374 L404 338 M380 380 L414 344" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".8"/>' : '<circle cx="391" cy="356" r="50" fill="#1c130e" stroke="#5c3f22" stroke-width="3"/>';
    ms += Art.brassPlate(391, 434, 70, 20, '', 12);
    o += hs('mirror_socket', ms, 'C');
    // D 大日轮铜盘：多层同心铜环 + 日芒齿 + 中心圆孔随 sunSealOpen 画铜印
    var sd = '<rect x="613" y="506" width="68" height="66" fill="#4f3d33" stroke="#1e140e" stroke-width="3"/><rect x="593" y="566" width="108" height="16" fill="#3a2c24" stroke="#1e140e" stroke-width="2.5"/>';
    for (var t = 0; t < 12; t++) {
      var ta = t * 30;
      sd += '<polygon points="0,-112 12,-90 -12,-90" fill="url(#brassG)" stroke="#3a2812" stroke-width="2" transform="translate(647,414) rotate(' + ta + ')"/>';
    }
    sd += '<circle cx="647" cy="414" r="92" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="4"/><circle cx="647" cy="414" r="74" fill="#6b4b24" stroke="#2b1e0e" stroke-width="2.5"/><circle cx="647" cy="414" r="58" fill="#c99a4b" stroke="#3a2812" stroke-width="2.5"/><circle cx="647" cy="414" r="32" fill="#1b120b" stroke="#3a2812" stroke-width="3"/>';
    if (s.flags.sunSealOpen) sd += '<circle cx="647" cy="414" r="30" fill="#ffd966" opacity=".45" filter="url(#blur6)"/><g transform="translate(615,382)">' + Art.itemInner('sun_sigil') + '</g>';
    o += hs('sun_dial', sd, 'D');
    // E 镜匣残页玻璃展框
    var f3 = '<rect x="817" y="102" width="184" height="140" rx="6" fill="#3a2a1e" stroke="' + BR + '" stroke-width="3.5"/>';
    if (RL.hasPage(s, 3)) {
      f3 += '<rect x="829" y="114" width="160" height="116" fill="#1b2d3a"/>' + '<circle cx="846" cy="131" r="3" fill="#7fbcd6"/><circle cx="972" cy="131" r="3" fill="#7fbcd6"/><circle cx="846" cy="213" r="3" fill="#7fbcd6"/><circle cx="972" cy="213" r="3" fill="#7fbcd6"/>';
    } else {
      f3 += '<rect x="829" y="114" width="160" height="116" fill="' + (s.flags.mirrorSet ? '#d8f4ff' : '#4d7d99') + '"/>';
      if (s.flags.mirrorSet) {
        f3 += '<rect x="869" y="126" width="82" height="92" fill="#f2f8fc" stroke="#4d7d99" stroke-width="2"/><ellipse cx="910" cy="168" rx="30" ry="18" fill="none" stroke="#3b8fe8" stroke-width="2"/><circle cx="910" cy="168" r="7" fill="#e6b94c"/><path d="M884 148 L936 188" stroke="#7fbcd6" stroke-width="2"/>';
      } else {
        f3 += '<polygon points="836,218 892,120 914,120 858,218" fill="#ffffff" opacity=".28"/><path d="M842 126 L876 158 L864 204 M972 128 L946 174 L968 216" stroke="#dff8ff" stroke-width="3" fill="none" opacity=".7"/>';
      }
    }
    o += hs('page_3', f3, 'E');
    // F 星匣残页落地展台
    var f4 = '<ellipse cx="909" cy="580" rx="66" ry="7" fill="#000" opacity=".35"/><rect x="879" y="446" width="60" height="124" fill="#5c4228" stroke="#24180c" stroke-width="3"/><rect x="851" y="566" width="116" height="14" fill="#7d5928" stroke="#24180c" stroke-width="2.5"/><rect x="835" y="430" width="148" height="20" fill="url(#brassG)" stroke="#3a2812" stroke-width="2.5"/>';
    if (s.flags.sunSealOpen) {
      f4 += '<polygon points="843,406 975,406 962,356 856,356" fill="#8c622c" stroke="#3a2812" stroke-width="3"/>';
      f4 += '<rect x="867" y="368" width="84" height="46" fill="#f2f8fc" stroke="#4d7d99" stroke-width="2"/><circle cx="909" cy="390" r="11" fill="none" stroke="#3b8fe8" stroke-width="2"/><circle cx="909" cy="390" r="4" fill="#e6b94c"/>';
    }
    f4 += '<rect x="843" y="406" width="132" height="26" fill="#5c4228" stroke="#24180c" stroke-width="3"/>';
    if (!s.flags.sunSealOpen) {
      f4 += '<rect x="837" y="382" width="144" height="26" rx="3" fill="url(#brassG)" stroke="#3a2812" stroke-width="3"/><circle cx="909" cy="395" r="8" fill="none" stroke="#5c3f10" stroke-width="2.5"/>';
    }
    o += hs('page_4', f4, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // forge_n（北墙）：熔冰炉 A、烟道铜管 B、道岔台 C、冻铁盒 D、分拣料斗牌 E、旧档案铁柜 F
  Art.SCENES.forge_n = function (s) {
    var o = G.baseRoomB(202);
    o += '<ellipse cx="172" cy="470" rx="150" ry="160" fill="url(#lampGlow)" opacity="' + (s.flags.starForged ? '1' : '0.5') + '"/>';
    // A 砖石大熔冰炉膛（拱形炉口 y 334..548，▼ 落点 450 在炉口内）
    var fu = '<rect x="86" y="252" width="172" height="326" rx="8" fill="#4b342a" stroke="#180e09" stroke-width="4"/><rect x="78" y="240" width="188" height="18" rx="3" fill="#6e4c3a" stroke="#180e09" stroke-width="3"/>';
    for (var r = 0; r < 6; r++) fu += '<line x1="88" y1="' + (290 + r * 46) + '" x2="256" y2="' + (290 + r * 46) + '" stroke="#2b1b14" stroke-width="2.5"/>';
    fu += '<path d="M110 548 L110 396 A62 62 0 0 1 234 396 L234 548 Z" fill="#120a07" stroke="#b87a44" stroke-width="5"/>';
    if (s.flags.starForged) {
      fu += '<circle cx="172" cy="470" r="62" fill="#8fe8ff" opacity=".35" filter="url(#blur14)"/><path d="M120 546 C112 500 140 482 136 436 C158 464 166 444 172 404 C182 444 198 464 210 438 C214 486 232 504 224 546 Z" fill="#7fd8f0" stroke="#e8fbff" stroke-width="2.5"/><path d="M144 546 C140 514 160 500 172 468 C184 500 204 514 200 546 Z" fill="#ffffff"/>';
    } else {
      fu += '<ellipse cx="172" cy="536" rx="52" ry="12" fill="#e86428" opacity=".65" filter="url(#blur6)"/><path d="M132 544 Q144 518 156 536 Q172 510 186 534 Q198 520 212 544 Z" fill="#f08a2e" opacity=".85"/>';
    }
    fu += '<rect x="104" y="552" width="136" height="22" fill="#2b1d17" stroke="#140b07" stroke-width="2.5"/>';
    o += hs('forge_furnace', fu, 'A');
    // B 烟道铜管弱交互
    var du = SP.pipes([[310, 110], [310, 196], [470, 196], [470, 112]], '#b87a44', 22) + SP.valve(391, 196, 24, '#d8964c') + Art.clockFace(452, 132, 24, 2, 20);
    o += hs('forge_duct', du, 'B');
    o += hs('pz_mar', G.stand(s, 'wi_marble', 'C', '#f0a44c', G.miniPl.wi_marble(s.flags.pzDone_wi_marble)), 'C');
    // D 冻在厚冰里的铁盒（纯冰块，非柜子）
    var ib = '';
    if (s.flags.iceMelted) {
      ib += '<ellipse cx="647" cy="560" rx="96" ry="14" fill="#8fd8f0" opacity=".35"/>';
      ib += '<polygon points="581,388 713,388 700,350 594,350" fill="#4a5864" stroke="#141d24" stroke-width="3"/>';
      ib += '<rect x="577" y="386" width="140" height="164" rx="5" fill="#3a4650" stroke="#141d24" stroke-width="3.5"/>';
      ib += '<rect x="581" y="388" width="132" height="96" fill="#0b141b" stroke="' + BR + '" stroke-width="2.5"/>';
      ib += '<rect x="589" y="494" width="116" height="46" fill="#2d3842" stroke="#141d24" stroke-width="2"/>';
    } else {
      ib += '<rect x="583" y="366" width="128" height="134" rx="5" fill="#36434e" stroke="#162028" stroke-width="3"/><line x1="583" y1="392" x2="711" y2="392" stroke="#162028" stroke-width="3"/>';
      ib += '<polygon points="556,322 738,316 744,550 550,558" fill="#8fd8f0" opacity=".52" stroke="#e8fbff" stroke-width="3.5"/>';
      ib += '<polygon points="568,334 604,332 580,544 560,546" fill="#ffffff" opacity=".22"/><path d="M592 324 L624 376 L606 430 M722 360 L684 412 L718 488" stroke="#e8fbff" stroke-width="2.5" fill="none" opacity=".75"/>';
      ib += '<ellipse cx="647" cy="562" rx="90" ry="10" fill="#9fd8ee" opacity=".4"/>';
    }
    o += hs('ice_box', ib, 'D');
    // E 分拣料斗牌：三瓶分色小图形
    var nt = '<rect x="808" y="102" width="202" height="140" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3"/><rect x="818" y="112" width="182" height="120" rx="4" fill="#2b1d14"/>';
    ['#f08a2e', '#7fd8c8', '#e6b94c'].forEach(function (c, i) {
      var bx = 842 + i * 56;
      nt += '<circle cx="' + (bx + 12) + '" cy="130" r="7" fill="' + c + '" stroke="#120c08" stroke-width="2"/><path d="M' + (bx - 6) + ' 142 L' + (bx + 30) + ' 142 L' + (bx + 22) + ' 158 L' + (bx + 2) + ' 158 Z" fill="#7d5a34" stroke="#1e140a" stroke-width="2"/>';
      nt += '<path d="M' + (bx + 4) + ' 158 L' + (bx + 20) + ' 158 L' + (bx + 25) + ' 172 L' + (bx + 25) + ' 216 Q' + (bx + 12) + ' 222 ' + (bx - 1) + ' 216 L' + (bx - 1) + ' 172 Z" fill="#d8e8e2" opacity=".25" stroke="#d8c89c" stroke-width="2"/><rect x="' + (bx + 1) + '" y="192" width="22" height="24" fill="' + c + '" opacity=".85"/>';
    });
    o += hs('forge_note', nt, 'E');
    o += hs('cab_archive', cabInner('#4f4238', '#6a5a4c', ''), 'F');
    return o + G.lensOverlayCorners(s);
  };

  // forge_e（东墙）：冰窟冰钓 A、极光灵视冰壁 B、极光符匣 C、折面符匣 D、分光棱镜图牌 E、空工具木箱 F
  Art.SCENES.forge_e = function (s) {
    var o = G.baseRoomB(203);
    // A 冰面冰窟黑洞口（椭圆黑水洞 172,490 + 冰裂纹 + 垂绳圈）
    var ih = '';
    for (var i = 0; i < 10; i++) {
      var a = i * 36 * Math.PI / 180;
      ih += '<line x1="' + (172 + Math.cos(a) * 86).toFixed(1) + '" y1="' + (490 + Math.sin(a) * 58).toFixed(1) + '" x2="' + (172 + Math.cos(a) * 96).toFixed(1) + '" y2="' + (490 + Math.sin(a) * 68).toFixed(1) + '" stroke="#bfe6f5" stroke-width="2.5" opacity=".7"/>';
    }
    ih += '<ellipse cx="172" cy="490" rx="86" ry="58" fill="#bfe6f5" stroke="#e8fbff" stroke-width="3"/><ellipse cx="172" cy="490" rx="75" ry="50" fill="#050f1a" stroke="#5c98b8" stroke-width="3"/>';
    ih += '<path d="M214 462 Q236 450 240 474 Q242 494 222 496" fill="none" stroke="#c99a4b" stroke-width="4"/>' +
      '<circle cx="228" cy="558" r="14" fill="none" stroke="#c99a4b" stroke-width="4"/><circle cx="228" cy="558" r="7" fill="none" stroke="#e6b94c" stroke-width="2.5"/>';
    o += hs('ice_hole', ih, 'A');
    // B 极光冰壁：仅灵视画三枚发光符文（左到右 star / wave / moon），非灵视只画模糊冰纹
    var lw = '<rect x="296" y="102" width="190" height="148" rx="10" fill="#2e6a88" stroke="#9fd8ee" stroke-width="3"/><rect x="304" y="110" width="174" height="132" rx="8" fill="#3b82a4" opacity=".55"/>';
    if (s.lensOn) {
      lw += '<rect x="306" y="112" width="170" height="128" rx="7" fill="#08283c" opacity=".86"/>';
      lw += '<circle cx="336" cy="176" r="28" fill="#7ff0ff" opacity=".22" filter="url(#blur6)"/><circle cx="391" cy="176" r="28" fill="#7ff0ff" opacity=".22" filter="url(#blur6)"/><circle cx="446" cy="176" r="28" fill="#7ff0ff" opacity=".22" filter="url(#blur6)"/>';
      lw += G.symSvg('star', 336, 176, 1.0) + G.symSvg('wave', 391, 176, 1.0) + G.symSvg('moon', 446, 176, 1.0);
      lw += '<path d="M362 176 H366 M418 176 H422" stroke="#bfefff" stroke-width="3" stroke-linecap="round"/>';
    } else {
      lw += '<g filter="url(#blur6)" opacity=".5" stroke="#cdeef8" stroke-width="5" stroke-linecap="round" fill="none">' +
        '<path d="M324 152 L344 146"/><path d="M368 192 L392 188"/><path d="M424 150 L446 156"/><path d="M446 206 L462 200"/><path d="M330 204 L348 210"/></g>' +
        '<polygon points="312,116 352,114 324,236 310,236" fill="#ffffff" opacity=".12"/>';
    }
    o += hs('lens_wall', lw, 'B');
    o += hs('rune_box', slockBoxInner('C', '#8fe8ff', '#2c7ea8', '#bfefff', !!s.flags.sl_aur_open, false), 'C');
    o += hs('prism_box', slockBoxInner('D', '#ffd966', '#a87832', '#f0cf7c', !!s.flags.sl_prism_open, true), 'D');
    // E 分光棱镜图牌（物理光学图，肉眼可见：白光→棱镜→三束光末端从左到右 菱、日、三角）
    var pc = '<rect x="802" y="98" width="214" height="148" rx="6" fill="#182630" stroke="' + BR + '" stroke-width="3"/>';
    pc += '<path d="M808 126 L898 126" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><polygon points="898,124 903,126 898,128" fill="#ffffff"/>';
    pc += '<polygon points="889,142 909,108 929,142" fill="#bfefff" opacity=".38" stroke="#e8fbff" stroke-width="2.5"/>';
    pc += '<line x1="898" y1="126" x2="912" y2="134" stroke="#ffffff" stroke-width="2.5"/>';
    pc += '<line x1="912" y1="134" x2="856" y2="184" stroke="#9fd8ff" stroke-width="3"/><line x1="912" y1="134" x2="909" y2="184" stroke="#ffd966" stroke-width="3"/><line x1="912" y1="134" x2="962" y2="184" stroke="#d8b4ff" stroke-width="3"/>';
    pc += G.symSvg('diamond', 856, 208, 0.62) + G.symSvg('sun', 909, 208, 0.62) + G.symSvg('tri', 962, 208, 0.62);
    o += hs('prism_rune_clue', pc, 'E');
    o += hs('cab_tools', cabInner('#6e4c30', '#8a623e', ''), 'F');
    return o + G.lensOverlayCorners(s);
  };

  // forge_s（南墙）：三足火盆 A、四色叠光挂图 B、叠片台 C、折面台 D、冰凌壁灯 E、霜纹冰龛柜 F
  Art.SCENES.forge_s = function (s) {
    var o = G.baseRoomB(204);
    // A 三足铜火盆（炭火盆架非柜）
    var bz = '';
    if (s.flags.brazierLit) {
      bz += '<circle cx="172" cy="392" r="96" fill="url(#lampGlow)"/>';
      bz += '<path d="M122 424 C114 386 140 366 138 332 C158 358 166 344 174 302 C186 344 206 364 214 336 C224 374 230 396 220 424 Z" fill="#f08a2e" stroke="#6e2a0c" stroke-width="2.5"/><path d="M140 424 C136 398 156 384 172 346 C188 384 208 398 204 424 Z" fill="#ffd966"/><path d="M158 424 C156 408 166 400 172 384 C178 400 188 408 186 424 Z" fill="#fff6d0"/>';
    }
    bz += '<path d="M122 504 L108 580 M172 510 L172 582 M222 504 L236 580" stroke="#8c622c" stroke-width="11" stroke-linecap="round"/>';
    bz += '<path d="M94 452 L250 452 L226 516 Q172 530 118 516 Z" fill="#a87434" stroke="#2b1a0c" stroke-width="3.5"/><path d="M110 482 Q172 494 234 482" fill="none" stroke="#e6b94c" stroke-width="3" opacity=".6"/>';
    bz += '<ellipse cx="172" cy="452" rx="78" ry="36" fill="' + (s.flags.brazierLit ? '#3a1c0c' : '#1d1712') + '" stroke="url(#brassG)" stroke-width="5"/>';
    bz += s.flags.brazierLit ? '<circle cx="150" cy="454" r="5" fill="#ff9a3c"/><circle cx="188" cy="462" r="4" fill="#ff9a3c"/><circle cx="172" cy="470" r="4" fill="#ffd966"/>' : '<path d="M132 446 L148 454 M194 444 L210 452" stroke="#6d7680" stroke-width="5" stroke-linecap="round"/>';
    o += hs('brazier', bz, 'A');
    // B 四色叠光挂图
    var pb = '<rect x="300" y="102" width="182" height="140" rx="6" fill="#241811" stroke="' + BR + '" stroke-width="3.5"/><rect x="310" y="112" width="162" height="120" fill="#e8dcc4"/>';
    pb += '<circle cx="372" cy="162" r="34" fill="#3b8fe8" opacity=".38"/><circle cx="410" cy="162" r="34" fill="#e6b94c" opacity=".42"/><circle cx="391" cy="144" r="34" fill="#9b7bf0" opacity=".34"/><circle cx="391" cy="182" r="34" fill="#4ad6a4" opacity=".38"/>';
    pb += '<polygon points="391,148 401,170 391,192 381,170" fill="#ffffff" stroke="#3b2b14" stroke-width="2"/>';
    o += hs('prism_beams', pb, 'B');
    o += hs('pz_pha', G.stand(s, 'wi_phase', 'C', '#c9a4ff', G.miniPl.wi_phase(s.flags.pzDone_wi_phase)), 'C');
    o += hs('pz_net', G.stand(s, 'wi_net', 'D', '#3b8fe8', G.miniPl.wi_net(s.flags.pzDone_wi_net)), 'D');
    // E 冰凌壁灯
    var sc = '<rect x="893" y="124" width="32" height="86" rx="4" fill="#3a2c22" stroke="#140d09" stroke-width="3"/><path d="M909 200 L869 214 L869 190" fill="none" stroke="#c99a4b" stroke-width="6" stroke-linecap="round"/>';
    sc += '<circle cx="909" cy="158" r="58" fill="url(#lampGlow)" opacity=".6"/><polygon points="881,120 937,120 947,166 909,198 871,166" fill="#9fe8ff" opacity=".35" stroke="#bfefff" stroke-width="2.5"/>';
    sc += '<path d="M909 136 C920 150 920 170 909 176 C898 170 898 150 909 136 Z" fill="#e8fbff" stroke="#7fbcd6" stroke-width="2"/>';
    sc += '<polygon points="878,168 886,168 882,194" fill="#d8f4ff"/><polygon points="902,190 912,190 907,218" fill="#d8f4ff"/><polygon points="932,168 940,168 936,194" fill="#d8f4ff"/>';
    o += hs('prism_sconce', sc, 'E');
    o += hs('cab_shrine', cabInner('#6fa8c8', '#a5d4ea', s.flags.iceShrineOpen ? '' : padlockMark()), 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
