/* 冬相标题主视觉、双结局过场插画与帮助/底脚文本 */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G;

  function stars(seed, w, h, n) {
    var r = Art.rng(seed), o = '';
    for (var i = 0; i < n; i++) {
      var x = (r() * w).toFixed(1), y = (r() * h).toFixed(1), rad = (0.7 + r() * 1.6).toFixed(1);
      o += '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="#e8fbff" opacity="' + (0.3 + r() * 0.65).toFixed(2) + '"/>';
    }
    return o;
  }
  function auroraRibbons(w, topY, strength, seed) {
    var r = Art.rng(seed || 5), o = '', cols = ['#4ad6a4', '#6fe8b8', '#9b7bf0', '#3b8fe8', '#7ff0d8'];
    for (var i = 0; i < 5; i++) {
      var y0 = topY + i * 18 + r() * 16, h = 70 + r() * 70, amp = 24 + r() * 30;
      o += '<path d="M -40 ' + (y0 + h) + ' C ' + (w * 0.22) + ' ' + (y0 - amp) + ' ' + (w * 0.42) + ' ' + (y0 + h * 0.6) + ' ' + (w * 0.62) + ' ' + (y0 + 8) + ' S ' + (w * 0.88) + ' ' + (y0 - amp * 0.4) + ' ' + (w + 40) + ' ' + (y0 + 26) +
        ' L ' + (w + 40) + ' ' + (y0 + 26 + h) + ' C ' + (w * 0.86) + ' ' + (y0 + h) + ' ' + (w * 0.68) + ' ' + (y0 + h * 0.8) + ' ' + (w * 0.5) + ' ' + (y0 + h * 0.9) + ' S ' + (w * 0.2) + ' ' + (y0 + h * 1.4) + ' -40 ' + (y0 + h * 1.3) + ' Z" fill="' + cols[i] + '" opacity="' + (0.16 * strength).toFixed(2) + '"/>';
      for (var k = 0; k < 16; k++) {
        var sx = 20 + k * (w / 16) + r() * 20;
        o += '<line x1="' + sx.toFixed(0) + '" y1="' + (y0 - 6).toFixed(0) + '" x2="' + (sx + 10).toFixed(0) + '" y2="' + (y0 + h * 0.85).toFixed(0) + '" stroke="' + cols[i] + '" stroke-width="' + (2 + r() * 4).toFixed(1) + '" opacity="' + (0.12 * strength).toFixed(2) + '"/>';
      }
    }
    return o;
  }
  // 白塔：本地坐标底为 (0,0)，向上延伸至 y=-380；inverted 时上下翻转
  function whiteTower(cx, baseY, scale, inverted, litRatio) {
    var sy = inverted ? -scale : scale, o = '<g transform="translate(' + cx + ',' + baseY + ') scale(' + scale + ',' + sy + ')">';
    o += '<polygon points="-72,0 72,0 58,-190 -58,-190" fill="#dceaf2" stroke="#1d3a50" stroke-width="3"/>';
    o += '<polygon points="0,0 72,0 58,-190 0,-190" fill="#9dbccb"/>';
    o += '<polygon points="-58,-190 58,-190 42,-300 -42,-300" fill="#e8f4fa" stroke="#1d3a50" stroke-width="3"/>';
    o += '<polygon points="0,-190 58,-190 42,-300 0,-300" fill="#abc8d8"/>';
    o += '<polygon points="-50,-190 50,-190 62,-176 -62,-176" fill="#c4dde9" stroke="#1d3a50" stroke-width="2.5"/>';
    o += '<polygon points="-40,-300 40,-300 52,-286 -52,-286" fill="#c4dde9" stroke="#1d3a50" stroke-width="2.5"/>';
    o += '<polygon points="-42,-300 42,-300 0,-386" fill="#f2faff" stroke="#1d3a50" stroke-width="3"/>';
    o += '<polygon points="0,-300 42,-300 0,-386" fill="#b2d0e0"/>';
    for (var t = 0; t < 2; t++) {
      var yy = t === 0 ? -120 : -240, ww = t === 0 ? 44 : 32;
      for (var k = -1; k <= 1; k++) {
        var on = ((t * 3 + (k + 1)) / 6) < (litRatio || 0);
        var wx = k * (t === 0 ? 34 : 26);
        o += '<path d="M' + (wx - 7) + ',' + (yy + 22) + ' L' + (wx - 7) + ',' + (yy - 8) + ' A7 9 0 0 1 ' + (wx + 7) + ',' + (yy - 8) + ' L' + (wx + 7) + ',' + (yy + 22) + ' Z" fill="' + (on ? '#6fe8ff' : '#27485e') + '" stroke="#1d3a50" stroke-width="2"/>';
      }
    }
    o += '<rect x="-14" y="-52" width="28" height="52" rx="3" fill="#1d3a50"/><circle cx="0" cy="-36" r="5" fill="#3b8fe8"/>';
    return o + '</g>';
  }
  function gateRing(cx, cy, r, openGap, litMask) {
    litMask = litMask || [true, true, true, true];
    var cols = ['#eef4f2', '#6a6278', '#e6b94c', '#3b8fe8'], o = '';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#071523" stroke="#2c506b" stroke-width="' + (r * 0.13).toFixed(1) + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.07).toFixed(1) + '" fill="none" stroke="#c99a4b" stroke-width="3"/>';
    for (var i = 0; i < 4; i++) {
      var a0 = (-150 + i * 90) * Math.PI / 180, a1 = (-102 + i * 90) * Math.PI / 180, rr = r * 1.02;
      var x0 = cx + Math.cos(a0) * rr, y0 = cy + Math.sin(a0) * rr, x1 = cx + Math.cos(a1) * rr, y1 = cy + Math.sin(a1) * rr;
      o += '<path d="M' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + rr + ',' + rr + ' 0 0 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + '" fill="none" stroke="' + cols[i] + '" stroke-width="' + (r * 0.07).toFixed(1) + '" stroke-linecap="round" opacity="' + (litMask[i] ? 1 : 0.25) + '"/>';
    }
    if (openGap > 0) {
      var gw = r * openGap;
      o += '<polygon points="' + (cx - gw) + ',' + (cy - r * 0.86) + ' ' + (cx + gw) + ',' + (cy - r * 0.86) + ' ' + (cx + gw * 0.8) + ',' + (cy + r * 0.86) + ' ' + (cx - gw * 0.8) + ',' + (cy + r * 0.86) + '" fill="#e8fbff" opacity=".92"/>';
      o += '<polygon points="' + (cx - gw * 2.2) + ',' + (cy - r * 0.86) + ' ' + (cx + gw * 2.2) + ',' + (cy - r * 0.86) + ' ' + (cx + gw * 1.8) + ',' + (cy + r * 0.86) + ' ' + (cx - gw * 2.2) + ',' + (cy + r * 0.86) + '" fill="#8fe8ff" opacity=".25"/>';
    }
    return o;
  }
  function walker(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="22" ry="4" fill="#000" opacity=".45"/><path d="M-12 0 L-16 -44 C-18 -58 16 -58 16 -44 L12 0 Z" fill="#101d2b" stroke="#4d86a8" stroke-width="1.5"/><circle cx="0" cy="-54" r="11" fill="#101d2b" stroke="#4d86a8" stroke-width="1.5"/><line x1="-6" y1="-42" x2="-6" y2="-4" stroke="#8fd0dc" stroke-width="2" opacity=".6"/></g>';
  }
  function lake(y, auroraAmt, thaw) {
    var o = '<rect x="0" y="' + y + '" width="960" height="' + (540 - y) + '" fill="' + (thaw ? '#10364e' : '#0d263b') + '"/>';
    o += '<path d="M0 ' + y + ' H960" stroke="#8fd0dc" stroke-width="3" opacity=".7"/>';
    o += '<polygon points="160,' + y + ' 340,' + y + ' 420,540 80,540" fill="#4ad6a4" opacity="' + (0.12 * auroraAmt).toFixed(2) + '"/><polygon points="560,' + y + ' 760,' + y + ' 860,540 500,540" fill="#9b7bf0" opacity="' + (0.12 * auroraAmt).toFixed(2) + '"/>';
    for (var i = 0; i < 6; i++) o += '<path d="M' + (60 + i * 150) + ',' + (y + 18 + i * 12) + ' l48 10 l-22 12 l64 8" stroke="#061420" stroke-width="2" fill="none" opacity=".6"/>';
    if (thaw) o += '<ellipse cx="480" cy="' + (y + 52) + '" rx="250" ry="28" fill="#1e6a8c"/><ellipse cx="480" cy="' + (y + 52) + '" rx="230" ry="20" fill="#3b8fe8" opacity=".45"/>';
    return o;
  }
  function slideDefs(c1, c2, c3) {
    return '<linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".7" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c3 + '"/></linearGradient>';
  }
  function wrapSlide(inner) {
    return Art.svgWrap('0 0 960 540', inner + '<rect width="960" height="540" filter="url(#grainF)" opacity=".1"/><rect width="960" height="540" fill="url(#vig)"/>', '', '');
  }

  Art.titleBG = function () {
    var o = '<rect width="1280" height="720" fill="url(#tsky)"/>' + stars(260, 1280, 480, 120);
    o += auroraRibbons(1280, 42, 1.5, 260);
    o += '<circle cx="1040" cy="140" r="66" fill="#e8f6fc" opacity=".88"/><circle cx="1040" cy="140" r="96" fill="none" stroke="#8fd0dc" stroke-width="2" opacity=".25"/><circle cx="1062" cy="128" r="58" fill="#0c2238" opacity=".55"/>';
    // 四相之门远景巨环与倒悬白塔
    o += '<circle cx="640" cy="452" r="176" fill="#081a2b" stroke="#2c506b" stroke-width="20"/><circle cx="640" cy="452" r="188" fill="none" stroke="#c99a4b" stroke-width="4"/>';
    o += '<ellipse cx="640" cy="452" rx="130" ry="150" fill="#3b8fe8" opacity=".22" filter="url(#blur14)"/>';
    o += whiteTower(640, 176, 0.46, true, 0.66);
    o += '<polygon points="430,0 850,0 760,36 520,36" fill="#dff4fc" opacity=".85"/><polygon points="450,0 830,0 760,28 520,28" fill="#8fbcd4"/>';
    o += lake(544, 1.4, false);
    o += '<polygon points="0,544 1280,544 1280,720 0,720" fill="url(#tice)" opacity=".6"/>';
    // 两侧冰崖框景
    o += '<polygon points="0,180 130,150 240,320 290,544 0,544" fill="#173a56" stroke="#5c98b8" stroke-width="2.5"/><polygon points="0,180 70,210 120,544 0,544" fill="#2b6285" opacity=".65"/><polygon points="1280,160 1150,150 1040,330 990,544 1280,544" fill="#173a56" stroke="#5c98b8" stroke-width="2.5"/><polygon points="1280,160 1200,210 1150,544 1280,544" fill="#2b6285" opacity=".65"/>';
    o += '<polygon points="0,220 1280,220 1280,544 0,544" fill="none"/>';
    o += G.miniCubeAt(496, 630, 22, '#eef4f2') + G.miniCubeAt(590, 646, 20, '#3c364d') + G.miniCubeAt(690, 646, 20, '#e6b94c') + G.miniCubeAt(784, 630, 24, '#3b8fe8');
    o += '<ellipse cx="784" cy="626" rx="70" ry="46" fill="#3b8fe8" opacity=".22" filter="url(#blur14)"/>';
    return Art.svgWrap('0 0 1280 720', o + Art.grain(), '<linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030a16"/><stop offset=".6" stop-color="#0e2b46"/><stop offset="1" stop-color="#1b4d70"/></linearGradient><linearGradient id="tice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c6b8c"/><stop offset="1" stop-color="#061523"/></linearGradient>', 'title-svg');
  };

  Art.ENDING_LINES = {
    normal: ['蓝方块落进中央座，冰面静了一瞬。', '四相之门开了一线，只容一人侧身。', '白黑金三格仍暗着，像三只没睁的眼。', '你走进白夜里，身后的塔轻轻合拢。', '湖还在冻着，密符留在掌心。'],
    true: ['三枚忆晶同时亮起，往事沿着冰纹回流。', '白鸦、帷幕与沉钟，在极光下依次应答。', '蓝方块升起，四块方结成一只环。', '倒悬的门正了过来，雪向天上落。', '湖冰化开一线，春天从门后走来。']
  };

  Art.endingSlide = function (which, idx) {
    var inner = '', defs = '';
    if (which !== 'true') {
      if (idx === 0) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + stars(11, 960, 360, 70) + auroraRibbons(960, 30, 1.2, 11);
        inner += lake(420, 1.0, false);
        inner += whiteTower(230, 270, 0.68, true, 0.4);
        inner += '<polygon points="80,0 390,0 330,22 120,22" fill="#dceef8" opacity=".85"/>';
        inner += gateRing(708, 330, 86, 0, [false, false, false, true]);
        inner += Art.cubeSVG(708, 336, 36, '#3b8fe8', true) + walker(520, 428, 0.8);
      } else if (idx === 1) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + stars(12, 960, 300, 40) + auroraRibbons(960, 10, 0.9, 12);
        inner += '<polygon points="0,0 220,0 170,540 0,540" fill="#1b3e58"/><polygon points="0,0 90,0 60,540 0,540" fill="#35698a" opacity=".55"/>';
        inner += '<polygon points="80,120 880,120 960,540 0,540" fill="none"/>';
        inner += gateRing(590, 290, 205, 0, [false, false, false, true]);
        inner += '<polygon points="560,290 620,290 500,40 480,40" fill="#3b8fe8" opacity=".25"/>';
        inner += Art.cubeSVG(590, 300, 54, '#3b8fe8', true) + walker(238, 510, 1.25);
        inner += '<polygon points="0,470 960,440 960,540 0,540" fill="#16344b" stroke="#5d94b8" stroke-width="2"/>';
      } else if (idx === 2) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + auroraRibbons(960, 20, 1.0, 13);
        inner += '<circle cx="480" cy="240" r="230" fill="none" stroke="#2c506b" stroke-width="24"/><circle cx="480" cy="240" r="246" fill="none" stroke="#3b8fe8" stroke-width="6"/>';
        inner += '<rect x="360" y="300" width="240" height="240" fill="#25485e" stroke="#0d1d2b" stroke-width="5"/><rect x="340" y="286" width="280" height="24" fill="#4d7d99" stroke="#0d1d2b" stroke-width="3"/>';
        inner += '<polygon points="420,310 540,310 560,470 400,470" fill="#0b1d2c" stroke="#3b8fe8" stroke-width="3"/>';
        inner += '<polygon points="480,70 760,460 200,460" fill="#3b8fe8" opacity=".1"/>';
        inner += Art.cubeSVG(480, 236, 92, '#3b8fe8', true);
        inner += '<rect x="210" y="430" width="90" height="110" fill="#1c384c" stroke="#4d768e" stroke-width="3"/><rect x="660" y="430" width="90" height="110" fill="#1c384c" stroke="#4d768e" stroke-width="3"/>';
      } else if (idx === 3) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + stars(14, 960, 360, 50);
        inner += lake(446, 1.3, false);
        inner += gateRing(480, 272, 204, 0.11, [false, false, false, true]);
        inner += '<polygon points="286,130 366,106 366,438 286,420" fill="#2c536e" stroke="#c99a4b" stroke-width="4"/>';
        inner += '<rect x="468" y="112" width="24" height="320" fill="#ffffff" filter="url(#blur6)" opacity=".85"/>';
        inner += walker(482, 434, 1.0);
        inner += '<ellipse cx="480" cy="452" rx="180" ry="18" fill="#8fe8ff" opacity=".3"/>';
      } else {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + auroraRibbons(960, 40, 0.8, 15);
        inner += lake(410, 0.6, false);
        inner += '<ellipse cx="820" cy="300" rx="240" ry="220" fill="#e8fbff" opacity=".28" filter="url(#blur14)"/>';
        inner += whiteTower(160, 412, 0.52, false, 0.5);
        inner += '<polygon points="680,0 960,0 960,540 820,540" fill="#cdeef8" opacity=".2"/>';
        inner += walker(700, 418, 0.85) + walker(628, 422, 0.72);
        inner += '<polygon points="40,462 250,450 310,500 40,512" fill="#1c384c" stroke="#4d768e" stroke-width="3"/>';
        inner += G.miniCubeAt(100, 452, 12, '#eef4f2') + G.miniCubeAt(156, 452, 12, '#3c364d') + G.miniCubeAt(212, 452, 12, '#e6b94c');
      }
      defs = slideDefs('#061527', '#12344f', '#235b7d');
      if (idx === 4) defs = slideDefs('#0b2238', '#2b6180', '#7fbcd8');
    } else {
      if (idx === 0) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + stars(21, 960, 340, 60) + auroraRibbons(960, 20, 1.3, 21);
        inner += lake(430, 1.4, false);
        var mems = [['#eef4f2', 210, 'mem_white'], ['#8a7fb0', 480, 'mem_black'], ['#e6b94c', 750, 'mem_gold']];
        mems.forEach(function (m) {
          inner += '<polygon points="' + (m[1] - 16) + ',120 ' + (m[1] + 16) + ',120 ' + (m[1] + 70) + ',420 ' + (m[1] - 70) + ',420" fill="' + m[0] + '" opacity=".22"/>';
          inner += '<rect x="' + (m[1] - 62) + '" y="360" width="124" height="110" fill="#25485e" stroke="#c99a4b" stroke-width="3"/>';
          inner += '<circle cx="' + m[1] + '" cy="316" r="62" fill="' + m[0] + '" opacity=".22" filter="url(#blur14)"/>' + G.gem(m[1], 314, 34, 52, m[2] === 'mem_black' ? '#3c364d' : m[0], '#ffffff');
        });
      } else if (idx === 1) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + auroraRibbons(960, 10, 1.6, 22);
        inner += lake(436, 1.8, false);
        inner += G.drawMural('spring', 200, 196) + G.drawMural('summer', 480, 172) + G.drawMural('autumn', 760, 196);
        inner += '<path d="M200 280 L470 410 M480 256 L480 410 M760 280 L490 410" stroke="#8fe8ff" stroke-width="4" opacity=".55"/>';
        inner += gateRing(480, 424, 72, 0.2, [true, true, true, true]);
      } else if (idx === 2) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + stars(23, 960, 420, 110) + auroraRibbons(960, 20, 1.8, 23);
        inner += lake(446, 2.2, false);
        inner += '<circle cx="480" cy="226" r="150" fill="none" stroke="#f0cf7c" stroke-width="3" stroke-dasharray="10 8"/><circle cx="480" cy="226" r="184" fill="none" stroke="#6fd8ea" stroke-width="2" opacity=".6"/>';
        inner += Art.cubeSVG(480, 80, 54, '#eef4f2', true) + Art.cubeSVG(636, 226, 54, '#4a445c', true) + Art.cubeSVG(480, 372, 54, '#e6b94c', true) + Art.cubeSVG(324, 226, 54, '#3b8fe8', true);
        inner += '<circle cx="480" cy="226" r="52" fill="#fff0c8" opacity=".22" filter="url(#blur14)"/><circle cx="480" cy="226" r="9" fill="#fff4d8" opacity=".85"/>';
      } else if (idx === 3) {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + auroraRibbons(960, 24, 2.0, 24);
        inner += lake(430, 2.4, true);
        inner += '<ellipse cx="480" cy="430" rx="360" ry="38" fill="none" stroke="#f0cf7c" stroke-width="4" opacity=".8"/><ellipse cx="480" cy="430" rx="280" ry="26" fill="none" stroke="#8fe8ff" stroke-width="4" opacity=".85"/>';
        inner += whiteTower(480, 430, 0.92, false, 1.0);
        for (var i = 0; i < 14; i++) {
          var a = i * 25.7 * Math.PI / 180;
          inner += '<polygon points="' + (480 + Math.cos(a) * 240).toFixed(1) + ',' + (210 + Math.sin(a) * 170).toFixed(1) + ' ' + (492 + Math.cos(a) * 240).toFixed(1) + ',' + (222 + Math.sin(a) * 170).toFixed(1) + ' ' + (476 + Math.cos(a) * 250).toFixed(1) + ',' + (226 + Math.sin(a) * 175).toFixed(1) + '" fill="#dff8ff"/>';
        }
      } else {
        inner += '<rect width="960" height="540" fill="url(#esky)"/>' + auroraRibbons(960, 14, 2.4, 25);
        inner += '<circle cx="480" cy="290" r="220" fill="#ffe8b0" opacity=".22" filter="url(#blur14)"/>';
        inner += lake(424, 2.6, true);
        inner += whiteTower(130, 428, 0.56, false, 1.0);
        inner += gateRing(500, 268, 172, 0.52, [true, true, true, true]);
        inner += '<rect x="448" y="120" width="104" height="296" fill="#fff3cf" opacity=".9"/>';
        inner += Art.cubeSVG(330, 112, 30, '#eef4f2', true) + Art.cubeSVG(676, 108, 30, '#4a445c', true) + Art.cubeSVG(724, 360, 30, '#e6b94c', true) + Art.cubeSVG(290, 356, 32, '#3b8fe8', true);
        inner += '<g transform="translate(610 476) scale(0.62)"><path d="M-34 0 L-28 -130 C-30 -180 30 -180 28 -130 L34 0 Z" fill="#eef7fb" stroke="#223a4a" stroke-width="4"/><circle cx="0" cy="-154" r="22" fill="#0b1620"/></g>';
      }
      defs = slideDefs(idx === 4 ? '#0a2942' : '#051323', idx === 4 ? '#1f6f78' : '#133b59', idx === 4 ? '#e8c87a' : '#2c6b8c');
    }
    return Art.svgWrap('0 0 960 540', inner + '<rect width="960" height="540" filter="url(#grainF)" opacity=".1"/><rect width="960" height="540" fill="url(#vig)"/>', defs, '');
  };
  void wrapSlide;

  Art.helpHTML = function (s) {
    var lensState = s && (s.flags.lensUnlocked || (s.inventory || []).indexOf('frost_lens') >= 0)
      ? '已持有极星冰镜：点右上角「灵视」开关显影。'
      : '尚未制成极星冰镜：炉窟北墙融冻铁盒取冰楔 → 撬冰厅西墙铁栅得黄铜镜框，与旋冰台冰晶合毛坯，再用蓝铜星柜的星银砂合成。';
    return {
      title: '玩法说明', sub: '白夜塔 · 特写版',
      html: '<div class="doc-paper" style="font-size:13px;line-height:1.62;text-align:left">' +
        '<p style="margin:4px 0">· <b>两房八面与罗盘</b>：只有「塔门冰厅」（冰蓝极光）与「熔冰炉窟」（暖橙炉火）两间房，各四面墙。左右 ‹ › 或方向键转身，左上角罗盘金格是你朝向，房名旁色点区分两房。</p>' +
        '<p style="margin:4px 0">· <b>唯一互通门与门牌</b>：冰厅东墙铁包木门（铜牌「炉窟」、门缝透暖橙光）去炉窟西墙；炉窟西墙铜门（铜牌「冰厅」、雪花纹）回冰厅东墙。门旁图标牌告诉你门后是哪间。</p>' +
        '<p style="margin:4px 0">· <b>柜子特写与长按</b>：空手点带抽屉把手的柜子会拉近进特写。按住抽屉面板约 0.65 秒（或按住往下拖）拉开，里面东西带 ▼，亲手点 ▼ 才收进背包；有的抽屉是空的。</p>' +
        '<p style="margin:4px 0">· <b>退出特写与挂锁柜</b>：拉开、拿物都<b>不会自动退出</b>，点下方金色 <b>↓</b>（或 Esc / ↓ 键）才回房间。挂锁柜（炉窟南墙霜纹冰龛柜）在特写里先点右侧背包的霜纹铜钥，再点柜顶挂锁。</p>' +
        '<p style="margin:4px 0">· <b>右侧竖背包</b>：贴在最右侧，<b>每列 6 格</b>；右下 <b>←</b> 按钮折叠：多于 6 件时折起多出的列并显示 <b>+N</b> 角标，不超过 6 件时收起整条背包，再点展开。</p>' +
        '<p style="margin:4px 0">· <b>极星冰镜 · 灵视</b>：' + lensState + '开灵视可看清炉窟东墙极光冰壁的隐藏符文；非柜机关、锁匣、水池、火盆等原地直接点，解开露出 ▼ 后再空手点一下收走。</p>' +
        '<p style="margin:4px 0">· <b>同源共鸣</b>：若本机星图记录里前三相已有结局印章，点塔门冰厅<b>北墙三相碑旁的共鸣水晶</b>（白羽、黑面具、金钟水晶）即可与对应前相共鸣，直接开对应碑座锁并露出忆晶；无印章则按碑顶刻的数字（白 417、黑 682、金 935）手拨碑座锁，蓝铜星柜密码看冰厅西墙 260 铜牌。</p>' +
        '<p style="margin:4px 0">· <b>双结局 · 必须先启门再归一</b>：四相之门面板上方「启门 / 归一」标签切换两套带名条件清单，按钮亮绿可开、灰暗未齐（点灰钮只提示缺项，面板不跳动）。安放蓝方块并解开六座机关可<b>「启门」</b>（普通结局）。<b>「归一」（真结局）必须先完成一次「启门」、在结算卡点「回到门前」</b>，再做封后仪式：在四相之门上收 ▼ <b>极夜星髓</b> → 去炉窟北墙熔冰炉投进炼成 <b>白夜星火</b> 并点 ▼ 收 → 注回冰厅南墙四相之门门芯。再点四相之门开「归一」（还需三相忆晶入槽与五页星图集齐）。</p>' +
        '</div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>'
    };
  };

  Art.titleFootText = function (meta) {
    meta = meta || {};
    var ks = ['spring', 'summer', 'autumn', 'winter'], n = 0, t = 0;
    ks.forEach(function (k) {
      var m = meta[k];
      if (m && (m.normal || m.true)) n++;
      if (m && m.true) t++;
    });
    return '湖之四相 终章 · 2 房 8 面 · 长按开柜 · 方块亮 ' + n + '/4（真结局 ' + t + '/4）';
  };
})(typeof window !== 'undefined' ? window : globalThis);
