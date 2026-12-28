/* 四相机关库 · 冬相《白夜塔》6 机关（弹窗正文零汉字、精确求解器、任意可达局面可解） */
(function (root) {
  'use strict';
  var Art = root.Art, Plib = root.Plib, U = root.PCommon;

  // 通用圆弧箭头（cw=true 顺时针，false 逆时针；屏幕 y 向下坐标系）
  function arcArrow(cx, cy, r, cw, color, sw) {
    var a0 = cw ? -135 : 135, a1 = cw ? 125 : -125;
    function pt(a) { var rad = a * Math.PI / 180; return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r]; }
    var p0 = pt(a0), p1 = pt(a1), ae = a1 * Math.PI / 180;
    var tx = cw ? -Math.sin(ae) : Math.sin(ae), ty = cw ? Math.cos(ae) : -Math.cos(ae);
    var nx = -ty, ny = tx, hs = Math.max(0.36, Math.min(1.4, r / 22));
    var hl = 13 * hs, hw = 9 * hs, tip = 4 * hs, bx = p1[0] - tx * hl, by = p1[1] - ty * hl;
    return '<path d="M ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A ' + r + ' ' + r + ' 0 1 ' + (cw ? 1 : 0) + ' ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) + '" fill="none" stroke="' + color + '" stroke-width="' + (sw || 5) + '" stroke-linecap="round"/>' +
      '<polygon points="' + (p1[0] + tx * tip).toFixed(2) + ',' + (p1[1] + ty * tip).toFixed(2) + ' ' + (bx + nx * hw).toFixed(2) + ',' + (by + ny * hw).toFixed(2) + ' ' + (bx - nx * hw).toFixed(2) + ',' + (by - ny * hw).toFixed(2) + '" fill="' + color + '"/>';
  }

  // 四符文图腾（金日轮 / 银弯月 / 青波浪 / 紫四角星），r 为视觉半径
  function sym4(s, cx, cy, r) {
    var sc = ((r || 20) / 20).toFixed(3), inner = '';
    if (s === 0) {
      for (var i = 0; i < 8; i++) inner += '<polygon points="0,-20 4,-12 -4,-12" fill="#f0cf7c" transform="rotate(' + (i * 45) + ')"/>';
      inner += '<circle cx="0" cy="0" r="10.5" fill="#f0cf7c" stroke="#5c3f10" stroke-width="2.6"/><circle cx="-3" cy="-3" r="3" fill="#fff4c8"/>';
    } else if (s === 1) {
      inner = '<path d="M 8 -16 A 17.5 17.5 0 1 0 8 16 A 17 17 0 0 1 8 -16 Z" fill="#e3eef4" stroke="#334957" stroke-width="2.4" stroke-linejoin="round"/>';
    } else if (s === 2) {
      inner = '<path d="M -18 -5 Q -9 -15 0 -5 T 18 -5" fill="none" stroke="#6fd8ea" stroke-width="4.6" stroke-linecap="round"/>' +
        '<path d="M -18 8 Q -9 -2 0 8 T 18 8" fill="none" stroke="#6fd8ea" stroke-width="4.6" stroke-linecap="round"/>' +
        '<circle cx="11" cy="-14" r="2.6" fill="#bff4ff"/>';
    } else {
      inner = '<polygon points="0,-20 5.5,-5.5 20,0 5.5,5.5 0,20 -5.5,5.5 -20,0 -5.5,-5.5" fill="#bd93f9" stroke="#351d5b" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<polygon points="0,-10 3,0 0,10 -3,0" fill="#f4ecff"/>';
    }
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">' + inner + '</g>';
  }

  // 六符文图腾（日芒 / 弯月 / 水滴 / 十字 / 四角星 / 三角芒），局部坐标 [-20,20]
  function sym6Inner(s) {
    if (s === 0) {
      var g = '';
      for (var i = 0; i < 8; i++) g += '<polygon points="0,-20 4,-12 -4,-12" fill="#f0cf7c" transform="rotate(' + (i * 45) + ')"/>';
      return g + '<circle cx="0" cy="0" r="10" fill="#f0cf7c" stroke="#4d3510" stroke-width="2.4"/><circle cx="-3" cy="-3" r="2.8" fill="#fff5cc"/>';
    }
    if (s === 1) return '<path d="M 8 -16 A 17.5 17.5 0 1 0 8 16 A 17 17 0 0 1 8 -16 Z" fill="#e3eef4" stroke="#263844" stroke-width="2.4" stroke-linejoin="round"/>';
    if (s === 2) return '<path d="M 0 -20 C 8 -8 15 1 15 8 A 15 15 0 1 1 -15 8 C -15 1 -8 -8 0 -20 Z" fill="#6fd8ea" stroke="#10323f" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="-5" cy="7" rx="3" ry="5" fill="#dcfbff" transform="rotate(-18 -5 7)"/>';
    if (s === 3) return '<polygon points="-6,-19 6,-19 6,-6 19,-6 19,6 6,6 6,19 -6,19 -6,6 -19,6 -19,-6 -6,-6" fill="#ee7b62" stroke="#461b10" stroke-width="2.2" stroke-linejoin="round"/>';
    if (s === 4) return '<polygon points="0,-20 5.5,-5.5 20,0 5.5,5.5 0,20 -5.5,5.5 -20,0 -5.5,-5.5" fill="#bd93f9" stroke="#2e1850" stroke-width="2.2" stroke-linejoin="round"/><circle cx="0" cy="0" r="3.4" fill="#f4ecff"/>';
    return '<polygon points="0,-20 19,13 -19,13" fill="#8ce8b0" stroke="#123b24" stroke-width="2.5" stroke-linejoin="round"/><polygon points="0,-8 8.5,6.5 -8.5,6.5" fill="none" stroke="#123b24" stroke-width="2.6" stroke-linejoin="round"/>';
  }
  function sym6(s, cx, cy, r) {
    return '<g transform="translate(' + cx + ',' + cy + ') scale(' + ((r || 20) / 20).toFixed(3) + ')">' + sym6Inner(s) + '</g>';
  }
  function statusCheck(inner, solved, extraBad) {
    if (solved) return Art.vicon('check', 230, 22, 28, '#8ef0a0') + inner;
    if (extraBad) return Art.vicon('warn', 192, 22, 26, '#e8b44c') + inner;
    return inner;
  }

  // ======================================================================
  // 1. wi_rotmaze：旋冰重迷宫（6×6 迷宫盘旋转，重力永远朝屏幕下方，3 珠入 3 洞）
  // ======================================================================
  (function () {
    var S = 54, WALL_LIST = [
      [0, 0, 1, 0], [4, 0, 4, 1], [0, 4, 1, 4], [2, 0, 2, 1], [4, 1, 4, 2], [5, 2, 5, 3],
      [4, 4, 5, 4], [0, 3, 1, 3], [1, 1, 2, 1], [0, 1, 0, 2], [3, 1, 4, 1], [4, 2, 5, 2],
      [4, 4, 4, 5], [3, 4, 4, 4], [2, 4, 2, 5], [3, 3, 3, 4], [1, 0, 1, 1], [1, 2, 1, 3],
      [1, 5, 2, 5], [1, 3, 1, 4], [3, 1, 3, 2]
    ];
    var HOLES = [12, 31, 9], INIT_ROT = 0, INIT_B = [33, 14, 23];
    var D = [{ dr: 1, dc: 0 }, { dr: 0, dc: 1 }, { dr: -1, dc: 0 }, { dr: 0, dc: -1 }];
    var WALLS = {}, IS_HOLE = new Uint8Array(36), HOLE_OF = {};
    WALL_LIST.forEach(function (w) {
      WALLS[w[0] + ',' + w[1] + '>' + w[2] + ',' + w[3]] = true;
      WALLS[w[2] + ',' + w[3] + '>' + w[0] + ',' + w[1]] = true;
    });
    HOLES.forEach(function (h, i) { IS_HOLE[h] = 1; HOLE_OF[h] = i; });
    var RAY = [];
    for (var r0 = 0; r0 < 6; r0++) for (var c0 = 0; c0 < 6; c0++) {
      var rays = [];
      for (var d0 = 0; d0 < 4; d0++) {
        var dr = D[d0].dr, dc = D[d0].dc, arr = [], nr = r0 + dr, nc = c0 + dc, pr = r0, pc = c0;
        while (nr >= 0 && nr < 6 && nc >= 0 && nc < 6 && !WALLS[pr + ',' + pc + '>' + nr + ',' + nc]) {
          arr.push(nr * 6 + nc); pr = nr; pc = nc; nr += dr; nc += dc;
        }
        rays.push(arr);
      }
      RAY.push(rays);
    }
    function stepBalls(rot, bArr) {
      var d = rot & 3, dr = D[d].dr, dc = D[d].dc;
      var ps = [bArr[0], bArr[1], bArr[2]];
      var projs = ps.map(function (p) { return Math.floor(p / 6) * dr + (p % 6) * dc; });
      var order = [0, 1, 2].filter(function (i) { return !IS_HOLE[ps[i]]; }).sort(function (a, b) { return (projs[b] - projs[a]) || (a - b); });
      var occ = [ps[0], ps[1], ps[2]];
      for (var k = 0; k < order.length; k++) {
        var i = order[k], cur = ps[i], ray = RAY[cur][d];
        for (var j = 0; j < ray.length; j++) {
          var np = ray[j];
          if ((occ[0] === np && i !== 0) || (occ[1] === np && i !== 1) || (occ[2] === np && i !== 2)) break;
          cur = np;
          if (IS_HOLE[cur]) break;
        }
        occ[i] = cur;
      }
      return occ;
    }
    function isWinB(b) { return !!(IS_HOLE[b[0]] && IS_HOLE[b[1]] && IS_HOLE[b[2]]); }

    var MAXS = 4 * 46656;
    var bSeen = new Int32Array(MAXS), bPrev = new Int32Array(MAXS), bMove = new Uint8Array(MAXS), bQueue = new Int32Array(MAXS), bStamp = 0;
    var bCache = {};
    function bfsRot(rot0, b0) {
      var ck = rot0 + ':' + b0.join(',');
      if (bCache[ck]) return U.clone(bCache[ck]);
      bStamp++;
      var s0 = rot0 * 46656 + (b0[0] * 36 + b0[1]) * 36 + b0[2];
      var qh = 0, qt = 0;
      bSeen[s0] = bStamp; bPrev[s0] = -1; bQueue[qt++] = s0;
      var found = -1;
      while (qh < qt) {
        var cur = bQueue[qh++], rest = cur % 46656, rot = (cur - rest) / 46656;
        var a = Math.floor(rest / 1296), b = Math.floor((rest % 1296) / 36), c = rest % 36;
        if (IS_HOLE[a] && IS_HOLE[b] && IS_HOLE[c]) { found = cur; break; }
        for (var m = 1; m <= 2; m++) {
          var nr = m === 1 ? (rot + 3) % 4 : (rot + 1) % 4;
          var nb = stepBalls(nr, [a, b, c]);
          var nk = nr * 46656 + (nb[0] * 36 + nb[1]) * 36 + nb[2];
          if (bSeen[nk] === bStamp) continue;
          bSeen[nk] = bStamp; bPrev[nk] = cur; bMove[nk] = m; bQueue[qt++] = nk;
        }
      }
      var out = [];
      if (found !== -1) {
        var k = found;
        while (k !== s0) { out.push({ action: bMove[k] === 1 ? 'rotL' : 'rotR' }); k = bPrev[k]; }
        out.reverse();
      }
      bCache[ck] = out;
      return U.clone(out);
    }
    function computeSteps(pz) {
      if (isWinB(pz.b)) return [];
      var st = bfsRot(pz.rot, pz.b);
      if (st && (st.length || isWinB(pz.b))) return st;
      if (st && st.length === 0) return [];
      var base = bfsRot(INIT_ROT, INIT_B);
      return [{ action: 'reset' }].concat(base);
    }

    U.wrapPuzzle('wi_rotmaze', {
      title: '旋冰盘',
      init: function () { return { rot: INIT_ROT, b: INIT_B.slice() }; },
      isSolved: function (pz) { return isWinB(pz.b); },
      act: function (pz, action) {
        if (action === 'reset') { pz.rot = INIT_ROT; pz.b = INIT_B.slice(); return { ok: true }; }
        if (action === 'rotL') { pz.rot = (pz.rot + 3) % 4; pz.b = stepBalls(pz.rot, pz.b); return { ok: true }; }
        if (action === 'rotR') { pz.rot = (pz.rot + 1) % 4; pz.b = stepBalls(pz.rot, pz.b); return { ok: true }; }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '冰室迷宫盘只能整体旋转，不能直接推球：重力永远朝屏幕正下方。让 3 颗冰蓝钢珠各自落进盘上的 3 个金圈冰洞。';
        if (tier === 2) return '左右两侧的大圆弧钮把整座迷宫转 90°：左钮逆时针（↺）、右钮顺时针（↻）。球进洞后会被金圈锁住不再滚动，还能当挡板帮其他球停在半路；记住盘上金色小三角标记的是盘顶。';
        var ss = computeSteps(pz);
        if (!ss.length) return '三颗球都已入洞锁定。';
        var parts = [], i = 0;
        if (ss[0].action === 'reset') { parts.push('先点下方 ↻ 重置'); i = 1; }
        var runs = [];
        for (; i < ss.length; i++) {
          var nm = ss[i].action === 'rotL' ? '逆时针' : '顺时针';
          if (runs.length && runs[runs.length - 1].nm === nm) runs[runs.length - 1].n++;
          else runs.push({ nm: nm, n: 1 });
        }
        for (var r = 0; r < runs.length; r++) parts.push(runs[r].nm + '转 ' + runs[r].n + ' 次');
        return '最少还需 ' + ss.length + ' 次操作：' + parts.join(' → ') + '。';
      },
      render: function (pz, s, ctl) {
        var o = '', CX = 244, CY = 210, deg = pz.rot * 90;
        o += '<rect x="4" y="12" width="492" height="396" rx="16" fill="#0e1a23" stroke="#4d3d22" stroke-width="2"/>';

        o += '<g transform="translate(' + CX + ',' + CY + ') rotate(' + deg + ')">';
        o += '<rect x="-166" y="-166" width="332" height="332" rx="12" fill="#16242f" stroke="#c99a4b" stroke-width="6"/>';
        o += '<polygon points="-11,-166 11,-166 0,-184" fill="#ffd966" stroke="#2b1e0d" stroke-width="2.5" stroke-linejoin="round"/>';
        for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) {
          var x = (c - 3) * S, y = (r - 3) * S, p = r * 6 + c;
          o += '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (S - 4) + '" height="' + (S - 4) + '" fill="' + ((r + c) % 2 ? '#1c3140' : '#203847') + '" stroke="#2b4a5c" stroke-width="1"/>';
          o += '<path d="M ' + (x + 6) + ' ' + (y + 13) + ' L ' + (x + 13) + ' ' + (y + 6) + '" stroke="#8fd0dc" stroke-width="1.2" opacity=".28"/>';
          if (IS_HOLE[p]) {
            var hidx = HOLE_OF[p], locked = pz.b.indexOf(p) !== -1;
            if (!locked) {
              o += '<circle cx="' + (x + S / 2) + '" cy="' + (y + S / 2) + '" r="21" fill="#070f16" stroke="#f0cf7c" stroke-width="4"/>' +
                '<circle cx="' + (x + S / 2) + '" cy="' + (y + S / 2) + '" r="14" fill="none" stroke="#8fd0dc" stroke-width="2" stroke-dasharray="4 3"/>';
            } else {
              o += '<circle cx="' + (x + S / 2) + '" cy="' + (y + S / 2) + '" r="23" fill="#0b1b26" stroke="#ffd966" stroke-width="4.5"/>';
            }
          }
        }
        // 球体（锁定入洞的球画在洞内，配金圈 ✓ 徽标）
        for (var i = 0; i < 3; i++) {
          var bp = pz.b[i], bx = (bp % 6 - 2.5) * S, by = (Math.floor(bp / 6) - 2.5) * S, lk = !!IS_HOLE[bp];
          o += '<circle cx="' + bx + '" cy="' + by + '" r="' + (lk ? 12 : 19) + '" fill="#79d2ea" stroke="#0c1a24" stroke-width="3"/>' +
            '<circle cx="' + bx + '" cy="' + by + '" r="' + (lk ? 8 : 13.5) + '" fill="none" stroke="#c9f4ff" stroke-width="1.6" opacity=".7"/>' +
            '<circle cx="' + (bx - 4) + '" cy="' + (by - 4) + '" r="' + (lk ? 3.2 : 5) + '" fill="#effdff"/>';
        }
        // 锁定洞金圈 ✓ 徽标（与格子左上角一致的盘内局部坐标）
        for (var bi = 0; bi < 3; bi++) {
          var bpos = pz.b[bi];
          if (IS_HOLE[bpos]) {
            var bx0 = (bpos % 6 - 3) * S, by0 = (Math.floor(bpos / 6) - 3) * S;
            o += '<circle cx="' + (bx0 + 12) + '" cy="' + (by0 + 12) + '" r="8.5" fill="#ffd966" stroke="#1d1407" stroke-width="2"/>' + Art.vicon('check', bx0 + 12, by0 + 12, 15, '#1d1407');
          }
        }
        // 内墙（盘坐标系）
        o += '<g stroke-linecap="round">';
        var _segSeen = {};
        WALL_LIST.forEach(function (w) {
          // w = [r1, c1, r2, c2] 是两个相邻格坐标，墙画在它们的公共边界上（必须与 WALLS/RAY 碰撞逻辑完全一致）
          var x1, y1, x2, y2;
          if (w[0] !== w[2]) {
            var rr = Math.max(w[0], w[2]), cc = Math.min(w[1], w[3]);
            x1 = (cc - 3) * S; x2 = (cc - 2) * S; y1 = y2 = (rr - 3) * S;
          } else {
            var cc2 = Math.max(w[1], w[3]), rr2 = Math.min(w[0], w[2]);
            x1 = x2 = (cc2 - 3) * S; y1 = (rr2 - 3) * S; y2 = (rr2 - 2) * S;
          }
          var segKey = Math.min(x1, x2) + ',' + Math.min(y1, y2) + '-' + Math.max(x1, x2) + ',' + Math.max(y1, y2);
          if (_segSeen[segKey]) return;
          _segSeen[segKey] = 1;
          o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#1a1207" stroke-width="10"/>' +
            '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#c99a4b" stroke-width="6.5"/>';
        });
        o += '</g><rect x="-162" y="-162" width="324" height="324" fill="none" stroke="#f0cf7c" stroke-width="4"/>';
        o += '</g>';

        // 旋转按钮（盘外固定，不随盘转）
        o += '<g class="pz-tile" data-act="rotL">' +
          '<rect class="pz-bg" x="4" y="174" width="66" height="72" rx="14" fill="#1b2f3d" stroke="#c99a4b" stroke-width="3"/>' +
          arcArrow(37, 210, 22, false, '#f0cf7c', 5.5) + '</g>';
        o += '<g class="pz-tile" data-act="rotR">' +
          '<rect class="pz-bg" x="434" y="174" width="66" height="72" rx="14" fill="#1b2f3d" stroke="#c99a4b" stroke-width="3"/>' +
          arcArrow(467, 210, 22, true, '#f0cf7c', 5.5) + '</g>';

        // 右侧状态与重力罗盘
        o += '<rect x="514" y="24" width="252" height="372" rx="14" fill="#14212c" stroke="#8c6b35" stroke-width="3"/>';
        o += '<path d="M 640 48 L 640 108 M 624 92 L 640 112 L 656 92" stroke="#ffd966" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
        o += '<line x1="532" y1="132" x2="748" y2="132" stroke="#3b5260" stroke-width="2"/>';
        o += '<circle cx="640" cy="214" r="52" fill="#0e1a24" stroke="#c99a4b" stroke-width="3"/>';
        o += '<g transform="translate(640,214) rotate(' + deg + ')"><polygon points="0,-46 13,-24 -13,-24" fill="#ffd966" stroke="#2b1e0d" stroke-width="2"/><circle cx="0" cy="0" r="14" fill="#223b4c" stroke="#8fd0dc" stroke-width="2.5"/></g>';
        o += '<circle cx="640" cy="162" r="3.5" fill="#8fd0dc"/><circle cx="640" cy="266" r="3.5" fill="#5b7a8a"/><circle cx="588" cy="214" r="3.5" fill="#5b7a8a"/><circle cx="692" cy="214" r="3.5" fill="#5b7a8a"/>';
        o += '<line x1="532" y1="286" x2="748" y2="286" stroke="#3b5260" stroke-width="2"/>';
        for (var h = 0; h < 3; h++) {
          var hx = 566 + h * 74, occH = pz.b.indexOf(HOLES[h]) !== -1;
          o += '<circle cx="' + hx + '" cy="328" r="20" fill="#0b1720" stroke="' + (occH ? '#8ef0a0' : '#f0cf7c') + '" stroke-width="3.5"/>';
          if (occH) o += Art.vicon('check', hx, 328, 22, '#8ef0a0');
          else o += '<circle cx="' + hx + '" cy="328" r="10" fill="none" stroke="#8fd0dc" stroke-width="2" stroke-dasharray="3 3"/>';
        }
        o += '<circle cx="620" cy="372" r="11" fill="#79d2ea" stroke="#0c1a24" stroke-width="2.5"/><path d="M 636 372 L 660 372" stroke="#8fd0dc" stroke-width="2.5"/><path d="M 654 366 L 662 372 L 654 378" fill="none" stroke="#8fd0dc" stroke-width="2.5"/>';
        var lockedCnt = (IS_HOLE[pz.b[0]] ? 1 : 0) + (IS_HOLE[pz.b[1]] ? 1 : 0) + (IS_HOLE[pz.b[2]] ? 1 : 0);
        var stInner = isWinB(pz.b) ? Art.vicon('check', 230, 22, 28) : statusCheck(Art.txt(252, 30, lockedCnt + ' / 3', 22, '#f0dcaa', 'font-weight="bold"'), false, !!(ctl && ctl.msgBad));
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 780 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(stInner)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 2. wi_marble：冰珠道岔分拣机（固定队列 8 珠、4 道岔 DAG、实时轨迹预览、4 瓶各 2 颗同纹样）
  // ======================================================================
  (function () {
    var QUEUE = [2, 0, 3, 1, 0, 3, 1, 2], TARGET_SYM = [0, 1, 2, 3], INIT_J = [1, 0, 1, 1];
    // 道岔位置与出口坐标：瓶物理顺序从左到右为 [B0, B1, B3, B2]
    var POS = { IN: [380, 86], J0: [380, 132], J1: [212, 202], J2: [548, 202], J3: [380, 260] };
    var BIN_POS = { B0: [110, 294], B1: [270, 294], B3: [490, 294], B2: [650, 294] };
    var BIN_X = [110, 270, 650, 490]; // 逻辑瓶号 b -> 屏幕 x
    var PHYS_ORDER = [0, 1, 3, 2];
    var EDGES = [
      ['in', POS.IN, POS.J0], ['j0_0', POS.J0, POS.J1], ['j0_1', POS.J0, POS.J2],
      ['j1_0', POS.J1, BIN_POS.B0], ['j1_1', POS.J1, POS.J3],
      ['j2_0', POS.J2, BIN_POS.B2], ['j2_1', POS.J2, POS.J3],
      ['j3_0', POS.J3, BIN_POS.B1], ['j3_1', POS.J3, BIN_POS.B3]
    ];
    var TEMPLATES = [
      [[0, 0], [1, 0]],
      [[0, 0], [1, 1], [3, 0]],
      [[0, 1], [2, 0]],
      [[0, 0], [1, 1], [3, 1]]
    ];
    function freshState() { return { j: INIT_J.slice(), next: 0, bins: [[], [], [], []] }; }
    function tracePath(j) {
      var edges = ['in'], node = 'J0', guard = 0;
      while (guard++ < 12) {
        if (node === 'J0') { var k0 = j[0] ? 1 : 0; edges.push('j0_' + k0); node = k0 ? 'J2' : 'J1'; }
        else if (node === 'J1') { var k1 = j[1] ? 1 : 0; edges.push('j1_' + k1); node = k1 ? 'J3' : 'B0'; }
        else if (node === 'J2') { var k2 = j[2] ? 1 : 0; edges.push('j2_' + k2); node = k2 ? 'J3' : 'B2'; }
        else { var k3 = j[3] ? 1 : 0; edges.push('j3_' + k3); node = k3 ? 'B3' : 'B1'; }
        if (node.charAt(0) === 'B') return { edges: edges, bin: parseInt(node.charAt(1), 10) };
      }
      return { edges: edges, bin: 0 };
    }
    function applyTo(st, action, idx) {
      if (action === 'reset') { var f = freshState(); st.j = f.j; st.next = f.next; st.bins = f.bins; return; }
      if (action === 'sw') {
        var k = parseInt(idx, 10);
        if (k >= 0 && k < 4) st.j[k] = 1 - st.j[k];
        return;
      }
      if (action === 'drop') {
        if (st.next >= QUEUE.length) return;
        var b = tracePath(st.j).bin, m = QUEUE[st.next];
        st.bins[b].push(m); st.next++;
      }
    }
    function isWin(st) {
      if (st.next !== QUEUE.length) return false;
      for (var b = 0; b < 4; b++) {
        var arr = st.bins[b];
        if (arr.length !== 2 || arr[0] !== TARGET_SYM[b] || arr[1] !== TARGET_SYM[b]) return false;
      }
      return true;
    }
    function canRecover(st) {
      if (st.next > QUEUE.length) return false;
      for (var b = 0; b < 4; b++) {
        if (st.bins[b].length > 2) return false;
        for (var i = 0; i < st.bins[b].length; i++) if (st.bins[b][i] !== TARGET_SYM[b]) return false;
      }
      for (var s = 0; s < 4; s++) {
        var haveRem = 0, need = 2 - st.bins[s].length;
        for (var q = st.next; q < QUEUE.length; q++) if (QUEUE[q] === s) haveRem++;
        if (haveRem < need) return false;
      }
      return true;
    }
    function computeSteps(pz) {
      var steps = [], sim = { j: pz.j.slice(), next: pz.next, bins: pz.bins.map(function (a) { return a.slice(); }) };
      if (!canRecover(sim)) {
        steps.push({ action: 'reset' });
        applyTo(sim, 'reset');
      }
      while (sim.next < QUEUE.length) {
        var m = QUEUE[sim.next], tb = TARGET_SYM.indexOf(m), tpl = TEMPLATES[tb];
        for (var i = 0; i < tpl.length; i++) {
          var k = tpl[i][0], val = tpl[i][1];
          if (sim.j[k] !== val) { steps.push({ action: 'sw', idx: k }); applyTo(sim, 'sw', k); }
        }
        steps.push({ action: 'drop' }); applyTo(sim, 'drop');
      }
      var chk = { j: pz.j.slice(), next: pz.next, bins: pz.bins.map(function (a) { return a.slice(); }) };
      for (var s = 0; s < steps.length; s++) applyTo(chk, steps[s].action, steps[s].idx);
      if (!isWin(chk)) {
        var alt = [{ action: 'reset' }], clean = freshState();
        while (clean.next < QUEUE.length) {
          var mm = QUEUE[clean.next], b2 = TARGET_SYM.indexOf(mm), tp = TEMPLATES[b2];
          for (var j = 0; j < tp.length; j++) if (clean.j[tp[j][0]] !== tp[j][1]) { alt.push({ action: 'sw', idx: tp[j][0] }); applyTo(clean, 'sw', tp[j][0]); }
          alt.push({ action: 'drop' }); applyTo(clean, 'drop');
        }
        return alt;
      }
      return steps;
    }
    var J_NAMES = ['顶部总道岔', '左侧道岔', '右侧道岔', '底部道岔'];

    U.wrapPuzzle('wi_marble', {
      title: '道岔机',
      init: function () { return freshState(); },
      isSolved: isWin,
      act: function (pz, action, idx) {
        if (action === 'reset') { applyTo(pz, 'reset'); return { ok: true }; }
        if (action === 'sw') {
          var k = parseInt(idx, 10);
          if (!(k >= 0 && k < 4)) return { ok: false };
          applyTo(pz, 'sw', k); return { ok: true };
        }
        if (action === 'drop') {
          if (pz.next >= QUEUE.length) return { ok: false };
          applyTo(pz, 'drop'); return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '上方 8 颗冰珠的队列顺序不能改。调轨道上的 4 个道岔，再按「放珠」，让四种纹样各自落进对应标签的瓶子，每瓶装满 2 颗。';
        if (tier === 2) return '金色手柄拨杆指向当前选中的支路，发光青色虚线是队列第 1 颗珠现在的实时轨迹。瓶里进错纹样会亮红叉；每瓶 2 颗全对亮绿勾。落错了点下方 ↻ 重置。';
        var ss = computeSteps(pz), sim = { j: pz.j.slice(), next: pz.next, bins: pz.bins.map(function (a) { return a.slice(); }) }, out = [], pend = [];
        for (var i = 0; i < ss.length; i++) {
          var st = ss[i];
          if (st.action === 'reset') { applyTo(sim, 'reset'); out.push('先点 ↻ 重置'); continue; }
          if (st.action === 'sw') { pend.push(J_NAMES[st.idx]); applyTo(sim, 'sw', st.idx); }
          else if (st.action === 'drop') {
            var b = tracePath(sim.j).bin, ppos = PHYS_ORDER.indexOf(b) + 1;
            applyTo(sim, 'drop');
            out.push((pend.length ? '把' + pend.join('和') + '切换后，' : '') + '放珠（进从左数第 ' + ppos + ' 瓶）');
            pend = [];
          }
        }
        return out.length ? '按顺序执行：' + out.join(' → ') : '已全部正确分拣。';
      },
      render: function (pz, s, ctl) {
        var o = '', hasNext = pz.next < QUEUE.length, tr = hasNext ? tracePath(pz.j) : null;
        var activeSet = {}, selSet = {};
        if (tr) tr.edges.forEach(function (e) { activeSet[e] = true; });
        if (pz.j[0]) selSet.j0_1 = true; else selSet.j0_0 = true;
        if (pz.j[1]) selSet.j1_1 = true; else selSet.j1_0 = true;
        if (pz.j[2]) selSet.j2_1 = true; else selSet.j2_0 = true;
        if (pz.j[3]) selSet.j3_1 = true; else selSet.j3_0 = true;

        // 顶部队列栏
        o += '<rect x="14" y="10" width="732" height="66" rx="12" fill="#12202b" stroke="#5d4b2b" stroke-width="2.5"/>';
        for (var i = 0; i < QUEUE.length; i++) {
          var qx = 46 + i * 74, m = QUEUE[i], consumed = i < pz.next, cur = i === pz.next;
          o += '<rect x="' + (qx - 27) + '" y="16" width="54" height="54" rx="9" fill="' + (cur ? '#20394a' : '#172b38') + '" stroke="' + (cur ? '#ffd966' : '#3b5b6d') + '" stroke-width="' + (cur ? 3.5 : 2) + '"/>';
          if (consumed) {
            o += '<g opacity=".25">' + sym4(m, qx, 43, 16) + '</g>';
          } else {
            o += sym4(m, qx, 43, cur ? 20 : 17);
            if (cur) o += '<polygon points="' + (qx - 6) + ',65 ' + (qx + 6) + ',65 ' + qx + ',71" fill="#ffd966"/>';
          }
        }

        // 放珠大按钮（始终渲染 data-act）
        o += '<g class="pz-tile" data-act="drop"' + (hasNext ? '' : ' opacity=".42"') + '>' +
          '<rect class="pz-bg" x="626" y="16" width="110" height="54" rx="11" fill="#3a2d18" stroke="#f0cf7c" stroke-width="3"/>' +
          Art.vicon('play', 654, 43, 30) +
          '<path d="M 706 26 L 706 48 M 697 42 L 706 52 L 715 42" stroke="#8fd0dc" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<circle cx="706" cy="59" r="5" fill="#6fd8ea" stroke="#101b24" stroke-width="1.5"/></g>';

        // 轨道管道（全部画出）
        EDGES.forEach(function (e) {
          var p = e[1], q = e[2];
          o += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#0b141c" stroke-width="15" stroke-linecap="round"/>' +
            '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#3c5a6c" stroke-width="10" stroke-linecap="round"/>' +
            '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#162733" stroke-width="5" stroke-linecap="round"/>';
        });
        // 当前各道岔选中支路的金色导引
        EDGES.forEach(function (e) {
          if (!selSet[e[0]]) return;
          var p = e[1], q = e[2];
          o += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#f0cf7c" stroke-width="3" stroke-linecap="round" opacity=".75"/>';
        });
        // 下一颗珠的实时轨迹预览（亮青发光粗虚线）
        if (tr) {
          tr.edges.forEach(function (ek) {
            for (var j = 0; j < EDGES.length; j++) if (EDGES[j][0] === ek) {
              var p = EDGES[j][1], q = EDGES[j][2];
              o += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#6ff0ff" stroke-width="13" stroke-linecap="round" opacity=".22"/>' +
                '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#a8f8ff" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="0" to="-36" dur="1s" repeatCount="indefinite"/></line>';
            }
          });
          var dbx = BIN_X[tr.bin];
          o += '<rect x="' + (dbx - 59) + '" y="287" width="118" height="126" rx="22" fill="none" stroke="#8ff4ff" stroke-width="4" opacity=".8"><animate attributeName="opacity" values=".3;.95;.3" dur="1.4s" repeatCount="indefinite"/></rect>';
        }

        // 入口漏斗
        o += '<polygon points="354,80 406,80 390,98 370,98" fill="#c99a4b" stroke="#2b1e0d" stroke-width="2.5" stroke-linejoin="round"/>';

        // 4 个瓶子
        for (var b = 0; b < 4; b++) {
          var bx = BIN_X[b], arr = pz.bins[b], wrong = false;
          for (var k = 0; k < arr.length; k++) if (arr[k] !== TARGET_SYM[b]) wrong = true;
          if (arr.length > 2) wrong = true;
          var fullOk = arr.length === 2 && !wrong;
          o += '<rect x="' + (bx - 20) + '" y="292" width="40" height="22" fill="#1d3342" stroke="#8fb7c4" stroke-width="2.5"/>';
          o += '<rect x="' + (bx - 54) + '" y="312" width="108" height="96" rx="14" fill="' + (fullOk ? '#1b3a32' : '#152833') + '" stroke="' + (fullOk ? '#8ef0a0' : (wrong ? '#e06a55' : '#8fb7c4')) + '" stroke-width="3"/>';
          // 瓶内标签：目标纹样 + 2 颗金点
          o += sym4(TARGET_SYM[b], bx - 22, 329, 10.5) + U.dotsSVG(2, bx + 10, 329) +
            '<line x1="' + (bx - 46) + '" y1="343" x2="' + (bx + 46) + '" y2="343" stroke="#3b5b6d" stroke-width="1.5"/>';
          if (wrong) o += Art.vicon('cross', bx + 40, 329, 20, '#eb9b82');
          else if (fullOk) o += Art.vicon('check', bx + 40, 329, 20, '#8ef0a0');
          for (var sl = 0; sl < 2; sl++) {
            var mx = bx - 22 + sl * 44, my = 373;
            o += '<circle cx="' + mx + '" cy="' + my + '" r="17" fill="#10202b" stroke="#35586b" stroke-width="1.6" stroke-dasharray="3 3"/>';
            if (sl < arr.length) {
              o += '<circle cx="' + mx + '" cy="' + my + '" r="17" fill="#224357" stroke="' + (arr[sl] === TARGET_SYM[b] ? '#9fd8e8' : '#eb9b82') + '" stroke-width="2.2"/>' + sym4(arr[sl], mx, my, 13);
            }
          }
        }

        // 4 个道岔手柄（画在轨道分岔处，最后画在最上层）
        for (var jk = 0; jk < 4; jk++) {
          var jp = POS['J' + jk], t0, t1;
          if (jk === 0) { t0 = POS.J1; t1 = POS.J2; }
          else if (jk === 1) { t0 = BIN_POS.B0; t1 = POS.J3; }
          else if (jk === 2) { t0 = BIN_POS.B2; t1 = POS.J3; }
          else { t0 = BIN_POS.B1; t1 = BIN_POS.B3; }
          var a0 = Math.atan2(t0[1] - jp[1], t0[0] - jp[0]), a1 = Math.atan2(t1[1] - jp[1], t1[0] - jp[0]);
          var aa = pz.j[jk] ? a1 : a0, lx = jp[0] + Math.cos(aa) * 18, ly = jp[1] + Math.sin(aa) * 18;
          o += '<g class="pz-tile" data-act="sw" data-idx="' + jk + '">' +
            '<rect class="pz-bg" x="' + (jp[0] - 27) + '" y="' + (jp[1] - 27) + '" width="54" height="54" rx="13" fill="#16242f" stroke="#c99a4b" stroke-width="3"/>' +
            '<circle cx="' + jp[0] + '" cy="' + jp[1] + '" r="20" fill="#223744" stroke="#f0cf7c" stroke-width="2"/>' +
            '<circle cx="' + (jp[0] + Math.cos(a0) * 15) + '" cy="' + (jp[1] + Math.sin(a0) * 15) + '" r="3.2" fill="' + (pz.j[jk] === 0 ? '#8ef0a0' : '#425c6b') + '"/>' +
            '<circle cx="' + (jp[0] + Math.cos(a1) * 15) + '" cy="' + (jp[1] + Math.sin(a1) * 15) + '" r="3.2" fill="' + (pz.j[jk] === 1 ? '#8ef0a0' : '#425c6b') + '"/>' +
            '<line x1="' + jp[0] + '" y1="' + jp[1] + '" x2="' + lx.toFixed(2) + '" y2="' + ly.toFixed(2) + '" stroke="#ffd966" stroke-width="5.5" stroke-linecap="round"/>' +
            '<circle cx="' + jp[0] + '" cy="' + jp[1] + '" r="4.5" fill="#fff3c4" stroke="#3b2810" stroke-width="1.5"/></g>';
        }
        var correctBins = 0;
        for (var cb = 0; cb < 4; cb++) if (pz.bins[cb].length === 2 && pz.bins[cb][0] === TARGET_SYM[cb] && pz.bins[cb][1] === TARGET_SYM[cb]) correctBins++;
        var stInner = isWin(pz) ? Art.vicon('check', 230, 22, 28) : Art.txt(230, 30, pz.next + ' / ' + QUEUE.length + '  ·  ' + correctBins + ' / 4', 22, '#f0dcaa', 'font-weight="bold"');
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 760 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(stInner)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 3. wi_sudoku：四象冰宫（4×4 符号数独，5 提示格唯一解，行/列/宫冲突红框）
  // ======================================================================
  (function () {
    var SOLUTION = [0, 1, 3, 2, 3, 2, 0, 1, 1, 3, 2, 0, 2, 0, 1, 3];
    var GIVENS = [4, 7, 9, 12, 14], GIVEN = new Uint8Array(16);
    GIVENS.forEach(function (i) { GIVEN[i] = 1; });
    var NON_GIVEN = 16 - GIVENS.length;
    var RUNE_NAMES = ['金色太阳圆芒', '银色弯月', '青色波浪', '紫色四角星'];

    function idxOf(v) { return v === -1 ? 0 : v + 1; }
    function valOf(k) { return k === 0 ? -1 : k - 1; }
    function isGridSolved(g) {
      for (var r = 0; r < 4; r++) {
        var m = 0, mr = 0;
        for (var c = 0; c < 4; c++) {
          var v = g[r * 4 + c]; if (v < 0) return false; m |= (1 << v);
          var vc = g[c * 4 + r]; if (vc < 0) return false; mr |= (1 << vc);
        }
        if (m !== 15 || mr !== 15) return false;
      }
      for (var br = 0; br < 2; br++) for (var bc = 0; bc < 2; bc++) {
        var mb = 0;
        for (var dr = 0; dr < 2; dr++) for (var dc = 0; dc < 2; dc++) {
          var vv = g[(br * 2 + dr) * 4 + bc * 2 + dc]; if (vv < 0) return false; mb |= (1 << vv);
        }
        if (mb !== 15) return false;
      }
      return true;
    }
    function countSolutions(g, limit) {
      var grid = g.slice(), cnt = 0;
      function bt() {
        if (cnt >= limit) return;
        var idx = -1;
        for (var i = 0; i < 16; i++) if (grid[i] === -1) { idx = i; break; }
        if (idx === -1) { cnt++; return; }
        var r = Math.floor(idx / 4), c = idx % 4, br = r - (r % 2), bc = c - (c % 2);
        for (var v = 0; v < 4; v++) {
          var ok = true, k;
          for (k = 0; k < 4; k++) if (grid[r * 4 + k] === v || grid[k * 4 + c] === v) { ok = false; break; }
          if (!ok) continue;
          for (var dr = 0; dr < 2 && ok; dr++) for (var dc = 0; dc < 2; dc++) if (grid[(br + dr) * 4 + bc + dc] === v) ok = false;
          if (!ok) continue;
          grid[idx] = v; bt(); grid[idx] = -1;
          if (cnt >= limit) return;
        }
      }
      bt();
      return cnt;
    }
    // 模块加载时用回溯法预解并断言唯一解
    var G0 = new Array(16);
    for (var gi = 0; gi < 16; gi++) G0[gi] = GIVEN[gi] ? SOLUTION[gi] : -1;
    var SOL_UNIQ = (function () {
      var g = G0.slice();
      function bt() {
        var idx = -1;
        for (var i = 0; i < 16; i++) if (g[i] === -1) { idx = i; break; }
        if (idx === -1) return g.slice();
        var r = Math.floor(idx / 4), c = idx % 4, br = r - (r % 2), bc = c - (c % 2);
        for (var v = 0; v < 4; v++) {
          var ok = true;
          for (var k = 0; k < 4; k++) if (g[r * 4 + k] === v || g[k * 4 + c] === v) ok = false;
          for (var dr = 0; dr < 2 && ok; dr++) for (var dc = 0; dc < 2; dc++) if (g[(br + dr) * 4 + bc + dc] === v) ok = false;
          if (!ok) continue;
          g[idx] = v;
          if (countSolutions(g, 2) === 1) { var res = bt(); if (res) return res; }
          g[idx] = -1;
        }
        return null;
      }
      return bt() || SOLUTION;
    })();

    function conflictMask(g) {
      var bad = new Array(16);
      for (var i = 0; i < 16; i++) bad[i] = false;
      var groups = [];
      for (var r = 0; r < 4; r++) {
        var row = [], col = [];
        for (var c = 0; c < 4; c++) { row.push(r * 4 + c); col.push(c * 4 + r); }
        groups.push(row); groups.push(col);
      }
      for (var br = 0; br < 2; br++) for (var bc = 0; bc < 2; bc++) {
        var bx = [];
        for (var dr = 0; dr < 2; dr++) for (var dc = 0; dc < 2; dc++) bx.push((br * 2 + dr) * 4 + bc * 2 + dc);
        groups.push(bx);
      }
      groups.forEach(function (gr) {
        for (var a = 0; a < gr.length; a++) for (var b = a + 1; b < gr.length; b++) {
          var va = g[gr[a]], vb = g[gr[b]];
          if (va !== -1 && va === vb) { bad[gr[a]] = true; bad[gr[b]] = true; }
        }
      });
      return bad;
    }
    function computeSteps(pz) {
      var needReset = false, i;
      for (i = 0; i < 16; i++) {
        if (GIVEN[i]) { if (pz.g[i] !== SOL_UNIQ[i]) needReset = true; }
        else if (pz.g[i] !== -1 && pz.g[i] !== SOL_UNIQ[i]) needReset = true;
      }
      var steps = [], sim = pz.g.slice();
      if (needReset) {
        steps.push({ action: 'reset' });
        for (var j = 0; j < 16; j++) sim[j] = GIVEN[j] ? SOL_UNIQ[j] : -1;
      }
      for (var k = 0; k < 16; k++) {
        if (GIVEN[k] || sim[k] === SOL_UNIQ[k]) continue;
        var clicks = (idxOf(SOL_UNIQ[k]) - idxOf(sim[k]) + 5) % 5;
        for (var c = 0; c < clicks; c++) steps.push({ action: 'cell', idx: k });
        sim[k] = SOL_UNIQ[k];
      }
      if (!isGridSolved(sim)) {
        var alt = [{ action: 'reset' }];
        for (var m = 0; m < 16; m++) {
          if (GIVEN[m]) continue;
          var cl = idxOf(SOL_UNIQ[m]);
          for (var q = 0; q < cl; q++) alt.push({ action: 'cell', idx: m });
        }
        return alt;
      }
      return steps;
    }

    U.wrapPuzzle('wi_sudoku', {
      title: '四象宫',
      init: function () {
        var g = [];
        for (var i = 0; i < 16; i++) g.push(GIVEN[i] ? SOL_UNIQ[i] : -1);
        return { g: g };
      },
      isSolved: function (pz) { return isGridSolved(pz.g); },
      act: function (pz, action, idx) {
        if (action === 'reset') {
          for (var i = 0; i < 16; i++) pz.g[i] = GIVEN[i] ? SOL_UNIQ[i] : -1;
          return { ok: true };
        }
        if (action === 'cell') {
          var k = parseInt(idx, 10);
          if (!(k >= 0 && k < 16) || GIVEN[k]) return { ok: false };
          pz.g[k] = valOf((idxOf(pz.g[k]) + 1) % 5);
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '在 4×4 冰宫里填入四种图腾：每一行、每一列、每个粗金线围成的 2×2 宫都要四种各出现一次。带黄铜铆钉的格子是固定提示。';
        if (tier === 2) return '点空格循环切换：空槽 → 金日 → 银月 → 青浪 → 紫星 → 空槽。同一行、列或宫里出现两个相同图腾会亮红框提醒；填乱了点下方 ↻ 清空非提示格。';
        var ss = computeSteps(pz);
        if (!ss.length) return '四象宫已经填好。';
        var out = [], pendIdx = -1, cnt = 0;
        function flush() {
          if (pendIdx < 0) return;
          var r = Math.floor(pendIdx / 4) + 1, c = (pendIdx % 4) + 1;
          out.push('第' + r + '行第' + c + '列点 ' + cnt + ' 下（成' + RUNE_NAMES[SOL_UNIQ[pendIdx]] + '）');
          pendIdx = -1; cnt = 0;
        }
        for (var i = 0; i < ss.length; i++) {
          var st = ss[i];
          if (st.action === 'reset') { flush(); out.push('先点下方 ↻ 重置'); }
          else if (st.action === 'cell') {
            if (pendIdx === st.idx) cnt++;
            else { flush(); pendIdx = st.idx; cnt = 1; }
          }
        }
        flush();
        return '按下面顺序点击非铆钉空格：' + out.join('；') + '。';
      },
      render: function (pz, s, ctl) {
        var o = '', X0 = 34, Y0 = 48, T = 76, bad = conflictMask(pz.g), correct = 0;
        o += '<rect x="26" y="40" width="320" height="320" rx="12" fill="#12202b" stroke="#c99a4b" stroke-width="4"/>';
        for (var i = 0; i < 16; i++) {
          var r = Math.floor(i / 4), c = i % 4, x = X0 + c * T, y = Y0 + r * T, cx = x + T / 2, cy = y + T / 2, v = pz.g[i];
          if (!GIVEN[i] && v === SOL_UNIQ[i]) correct++;
          if (GIVEN[i]) {
            o += '<g><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="70" height="70" rx="6" fill="#3a3020" stroke="#c99a4b" stroke-width="2.5"/>' +
              '<rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="60" height="60" rx="4" fill="none" stroke="#f0cf7c" stroke-width="1" opacity=".5"/>';
            [[x + 12, y + 12], [x + 64, y + 12], [x + 12, y + 64], [x + 64, y + 64]].forEach(function (p) {
              o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#f0cf7c" stroke="#3a2810" stroke-width="1.2"/>';
            });
            o += sym4(SOL_UNIQ[i], cx, cy, 23) + '</g>';
          } else {
            o += '<g class="pz-tile" data-act="cell" data-idx="' + i + '">' +
              '<rect class="pz-bg" x="' + (x + 3) + '" y="' + (y + 3) + '" width="70" height="70" rx="6" fill="' + (v === -1 ? '#27414f' : '#1d3444') + '" stroke="' + (bad[i] ? '#e85d4a' : '#6b96a8') + '" stroke-width="' + (bad[i] ? 3 : 1.6) + '"/>';
            if (v === -1) {
              o += '<rect x="' + (x + 13) + '" y="' + (y + 13) + '" width="50" height="50" rx="4" fill="none" stroke="#8fd0dc" stroke-width="1.4" stroke-dasharray="4 4" opacity=".45"/>';
            } else {
              o += sym4(v, cx, cy, 23);
            }
            if (bad[i]) o += '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="62" height="62" rx="5" fill="none" stroke="#e85d4a" stroke-width="2.4"/>';
            o += '</g>';
          }
        }
        // 粗宫线
        o += '<g stroke="#f0cf7c" stroke-width="4.5" stroke-linecap="round">' +
          '<line x1="' + (X0 + 152) + '" y1="' + Y0 + '" x2="' + (X0 + 152) + '" y2="' + (Y0 + 304) + '"/>' +
          '<line x1="' + X0 + '" y1="' + (Y0 + 152) + '" x2="' + (X0 + 304) + '" y2="' + (Y0 + 152) + '"/></g>';
        o += '<rect x="' + X0 + '" y="' + Y0 + '" width="304" height="304" fill="none" stroke="#8fd0dc" stroke-width="2"/>';
        // 棋盘下方进度条
        o += '<rect x="34" y="378" width="304" height="20" rx="7" fill="#152733" stroke="#4d7385" stroke-width="2"/>' +
          '<rect x="36" y="380" width="' + Math.round(300 * correct / NON_GIVEN) + '" height="16" rx="5" fill="#c99a4b"/>';

        // 右侧符文图例 + 进度 + 行/列/宫规则图例
        for (var k = 0; k < 4; k++) {
          var lx = 374 + k * 92;
          o += '<rect x="' + lx + '" y="44" width="84" height="64" rx="9" fill="#172b38" stroke="#4f778a" stroke-width="2"/>' + sym4(k, lx + 42, 76, 23);
        }
        o += '<rect x="374" y="120" width="360" height="50" rx="9" fill="#14232e" stroke="#5d4b2b" stroke-width="2"/>' +
          Art.txt(446, 153, correct + ' / ' + NON_GIVEN, 25, '#f0cf7c', 'font-weight="bold"');
        for (var d = 0; d < NON_GIVEN; d++) {
          o += '<circle cx="' + (526 + d * 18) + '" cy="145" r="5.5" fill="' + (d < correct ? '#ffd966' : '#263f4f') + '" stroke="#8c6b35" stroke-width="1.2"/>';
        }

        var demos = [
          { cells: [0, 1, 2, 3], hl: [0, 1, 2, 3] },
          { cells: [0, 4, 8, 12], hl: [0, 4, 8, 12] },
          { cells: [0, 1, 4, 5], hl: [0, 1, 4, 5] }
        ];
        var miniVals = [0, 1, 2, 3];
        for (var gIdx = 0; gIdx < 3; gIdx++) {
          var mx = 388 + gIdx * 118, my = 200, ms = 25;
          o += '<rect x="' + (mx - 8) + '" y="' + (my - 8) + '" width="114" height="178" rx="9" fill="#13222d" stroke="#6d5732" stroke-width="2"/>';
          var hlMap = {};
          demos[gIdx].hl.forEach(function (ci) { hlMap[ci] = true; });
          for (var cell = 0; cell < 16; cell++) {
            var rr = Math.floor(cell / 4), cc = cell % 4, xx = mx + cc * ms, yy = my + rr * ms, hi = !!hlMap[cell];
            o += '<rect x="' + (xx + 1) + '" y="' + (yy + 1) + '" width="' + (ms - 2) + '" height="' + (ms - 2) + '" fill="' + (hi ? '#2c4a5a' : '#1a2d39') + '" stroke="#3b5b6d" stroke-width="1"/>';
          }
          demos[gIdx].cells.forEach(function (ci, k2) {
            var rr2 = Math.floor(ci / 4), cc2 = ci % 4;
            o += sym4(miniVals[k2], mx + cc2 * ms + ms / 2, my + rr2 * ms + ms / 2, 9);
          });
          if (gIdx === 0) o += '<rect x="' + mx + '" y="' + my + '" width="' + (4 * ms) + '" height="' + ms + '" fill="none" stroke="#ffd966" stroke-width="3"/>';
          else if (gIdx === 1) o += '<rect x="' + mx + '" y="' + my + '" width="' + ms + '" height="' + (4 * ms) + '" fill="none" stroke="#ffd966" stroke-width="3"/>';
          else o += '<rect x="' + mx + '" y="' + my + '" width="' + (2 * ms) + '" height="' + (2 * ms) + '" fill="none" stroke="#ffd966" stroke-width="3"/>';
          // 未高亮的外框细线补足 4x4 轮廓
          o += '<rect x="' + mx + '" y="' + my + '" width="' + (4 * ms) + '" height="' + (4 * ms) + '" fill="none" stroke="#6b96a8" stroke-width="1.2"/>' +
            '<line x1="' + (mx + 2 * ms) + '" y1="' + my + '" x2="' + (mx + 2 * ms) + '" y2="' + (my + 4 * ms) + '" stroke="#4c7385" stroke-width="1.2"/>' +
            '<line x1="' + mx + '" y1="' + (my + 2 * ms) + '" x2="' + (mx + 4 * ms) + '" y2="' + (my + 2 * ms) + '" stroke="#4c7385" stroke-width="1.2"/>' +
            Art.vicon('check', mx + 50, 340, 22, '#8ef0a0');
        }
        o += '<rect x="374" y="374" width="360" height="32" rx="8" fill="#14232e" stroke="#5d4b2b" stroke-width="1.6"/>';
        for (var rr4 = 0; rr4 < 4; rr4++) {
          o += sym4(rr4, 434 + rr4 * 80, 390, 11);
          if (rr4 < 3) o += '<circle cx="' + (474 + rr4 * 80) + '" cy="390" r="2.5" fill="#c99a4b"/>';
        }

        var hasBad = bad.some(function (b) { return b; });
        var stInner = isGridSolved(pz.g) ? Art.vicon('check', 230, 22, 28) : (hasBad ? Art.vicon('warn', 184, 22, 24, '#e85d4a') : '') + Art.txt(246, 30, correct + ' / ' + NON_GIVEN, 22, '#f0dcaa', 'font-weight="bold"');
        var resetBtn = '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>';
        return Art.svgWrap('0 0 760 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(stInner)) + Art.pzBottomIcons(resetBtn, false);
      }
    });
  })();

  // ======================================================================
  // 4. wi_phase：四相叠片（4 张玻璃底片 × 4 态，线段集精确合成指纹）
  // ======================================================================
  (function () {
    var SLIDES = [[[0,-36,0,-44],[25.5,-25.5,31.1,-31.1],[36,0,44,0],[25.5,25.5,31.1,31.1],[0,36,0,44],[-25.5,25.5,-31.1,31.1],[-36,0,-44,0],[-25.5,-25.5,-31.1,-31.1],[-40,-22,-46,-14],[-46,-14,-40,-6]],[[0,-33,6.9,-16.6],[6.9,-16.6,23.3,-23.3],[23.3,-23.3,16.6,-6.9],[16.6,-6.9,33,0],[33,0,16.6,6.9],[16.6,6.9,23.3,23.3],[23.3,23.3,6.9,16.6],[6.9,16.6,0,33],[0,33,-6.9,16.6],[-6.9,16.6,-23.3,23.3],[-23.3,23.3,-16.6,6.9],[-16.6,6.9,-33,0],[-33,0,-16.6,-6.9],[-16.6,-6.9,-23.3,-23.3],[-23.3,-23.3,-6.9,-16.6],[-6.9,-16.6,0,-33],[22,30,34,30],[34,30,34,40]],[[9.9,-24,24,-9.9],[24,-9.9,24,9.9],[24,9.9,9.9,24],[9.9,24,-9.9,24],[-9.9,24,-24,9.9],[-24,9.9,-24,-9.9],[-24,-9.9,-9.9,-24],[-9.9,-24,9.9,-24],[0,-32,0,-24],[32,0,24,0],[0,32,0,24],[-32,0,-24,0],[-38,26,-30,34],[-30,34,-22,26]],[[0,-18,15.6,9],[15.6,9,-15.6,9],[-15.6,9,0,-18],[-9,3,9,3],[16,16,22,12],[22,12,26,18]]];
    var TARGET_ST = [1,3,1,2], INIT_ST = [3,1,2,3];
    function normSeg(s) {
      var x1 = Math.round(s[0]), y1 = Math.round(s[1]), x2 = Math.round(s[2]), y2 = Math.round(s[3]);
      if (x1 === x2 && y1 === y2) return null;
      if (x1 > x2 || (x1 === x2 && y1 > y2)) { var tx = x1, ty = y1; x1 = x2; y1 = y2; x2 = tx; y2 = ty; }
      return x1 + ',' + y1 + ',' + x2 + ',' + y2;
    }
    function xformSeg(s, st) {
      if (st === 1) return [s[0], s[1], s[2], s[3]];
      if (st === 2) return [-s[0], s[1], -s[2], s[3]];
      if (st === 3) return [-s[1], s[0], -s[3], s[2]];
      return null;
    }
    var T = [], T_SEGS = [];
    for (var k = 0; k < 4; k++) {
      T[k] = []; T_SEGS[k] = [];
      for (var st = 0; st < 4; st++) {
        var set = {};
        if (st > 0) {
          for (var j = 0; j < SLIDES[k].length; j++) {
            var ns = normSeg(xformSeg(SLIDES[k][j], st));
            if (ns) set[ns] = true;
          }
        }
        var keys = Object.keys(set).sort();
        T[k][st] = keys;
        T_SEGS[k][st] = keys.map(function (str) { return str.split(',').map(Number); });
      }
    }
    var COMBOS = [], FP_TO_SOLS = {};
    for (var a = 0; a < 4; a++) for (var b = 0; b < 4; b++) for (var c = 0; c < 4; c++) for (var d = 0; d < 4; d++) {
      var stV = [a, b, c, d], sset = {};
      for (var kk = 0; kk < 4; kk++) T[kk][stV[kk]].forEach(function (sg) { sset[sg] = true; });
      var fps = Object.keys(sset).sort(), fp = fps.join(';');
      var entry = { st: stV, fp: fp, segs: fps.length ? fps.map(function (str) { return str.split(',').map(Number); }) : [] };
      COMBOS[a * 64 + b * 16 + c * 4 + d] = entry;
      if (!FP_TO_SOLS[fp]) FP_TO_SOLS[fp] = [];
      FP_TO_SOLS[fp].push(stV);
    }
    function stIndex(st) { return st[0] * 64 + st[1] * 16 + st[2] * 4 + st[3]; }
    var TARGET_FP = COMBOS[stIndex(TARGET_ST)].fp;
    var SOLS = FP_TO_SOLS[TARGET_FP] || [];

    function bestTarget(pz) {
      var best = SOLS[0] || TARGET_ST, bestCost = 1e9;
      for (var i = 0; i < SOLS.length; i++) {
        var cost = 0;
        for (var k = 0; k < 4; k++) cost += (SOLS[i][k] - pz.st[k] + 4) % 4;
        if (cost < bestCost) { bestCost = cost; best = SOLS[i]; }
      }
      return best;
    }
    function computeSteps(pz) {
      var sol = bestTarget(pz), steps = [], sim = pz.st.slice();
      for (var k = 0; k < 4; k++) {
        var n = (sol[k] - sim[k] + 4) % 4;
        for (var c = 0; c < n; c++) { steps.push({ action: 'cycle', idx: k }); sim[k] = (sim[k] + 1) % 4; }
      }
      if (COMBOS[stIndex(sim)].fp !== TARGET_FP) {
        var alt = [];
        for (var k2 = 0; k2 < 4; k2++) {
          var n2 = (TARGET_ST[k2] - pz.st[k2] + 4) % 4;
          for (var c2 = 0; c2 < n2; c2++) alt.push({ action: 'cycle', idx: k2 });
        }
        return alt;
      }
      return steps;
    }
    function segsSvg(segs, cx, cy, sc, stroke, width, op) {
      var s = '<g stroke="' + stroke + '" stroke-width="' + width + '" stroke-linecap="round"' + (op !== undefined ? ' opacity="' + op + '"' : '') + '>';
      for (var i = 0; i < segs.length; i++) {
        var g = segs[i];
        s += '<line x1="' + (cx + g[0] * sc).toFixed(2) + '" y1="' + (cy + g[1] * sc).toFixed(2) + '" x2="' + (cx + g[2] * sc).toFixed(2) + '" y2="' + (cy + g[3] * sc).toFixed(2) + '"/>';
      }
      return s + '</g>';
    }
    function stateIcon(st, cx, cy) {
      if (st === 0) return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="none" stroke="#9ab4c0" stroke-width="2.4"/><line x1="' + (cx - 6) + '" y1="' + (cy + 6) + '" x2="' + (cx + 6) + '" y2="' + (cy - 6) + '" stroke="#9ab4c0" stroke-width="2.4"/>';
      if (st === 1) return '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#ffe08a"/>';
      if (st === 2) return '<path d="M ' + (cx - 15) + ' ' + cy + ' L ' + (cx + 15) + ' ' + cy + ' M ' + (cx - 15) + ' ' + cy + ' L ' + (cx - 9) + ' ' + (cy - 5) + ' M ' + (cx - 15) + ' ' + cy + ' L ' + (cx - 9) + ' ' + (cy + 5) + ' M ' + (cx + 15) + ' ' + cy + ' L ' + (cx + 9) + ' ' + (cy - 5) + ' M ' + (cx + 15) + ' ' + cy + ' L ' + (cx + 9) + ' ' + (cy + 5) + '" fill="none" stroke="#ffe08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      return arcArrow(cx - 13, cy, 9, true, '#ffe08a', 2.6) + Art.txt(cx + 12, cy + 4.5, '90°', 12, '#ffe08a', 'font-weight="bold"');
    }

    U.wrapPuzzle('wi_phase', {
      title: '叠光片',
      init: function () { return { st: INIT_ST.slice() }; },
      isSolved: function (pz) { return COMBOS[stIndex(pz.st)].fp === TARGET_FP; },
      act: function (pz, action, idx) {
        if (action === 'cycle') {
          var k = parseInt(idx, 10);
          if (!(k >= 0 && k < 4)) return { ok: false };
          pz.st[k] = (pz.st[k] + 1) % 4;
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '四张刻有不同线条的玻璃底片可以叠进中央灯箱。调整每张底片的状态，让灯箱里的暖金线条叠加图与右上角目标图腾完全一致。';
        if (tier === 2) return '点四张缩略卡循环四档：收起（暗纱斜杠）→ 正放（金圆点）→ 左右镜像（双向箭头）→ 顺时针转 90°（旋转箭头）。卡中央亮金线是该片当前变换后的样子，灰蓝线是它原始刻纹；底部四个小圆点指示当前档位。';
        var sol = bestTarget(pz), posN = ['左上卡（第 1 张）', '右上卡（第 2 张）', '左下卡（第 3 张）', '右下卡（第 4 张）'], parts = [];
        for (var k = 0; k < 4; k++) {
          var n = (sol[k] - pz.st[k] + 4) % 4;
          parts.push(posN[k] + '点 ' + n + ' 下');
        }
        return '从当前状态把四张卡各点到对应档位即可：' + parts.join('，') + '（四张卡互不干扰，顺序不限）。';
      },
      render: function (pz) {
        var o = '', curCombo = COMBOS[stIndex(pz.st)];
        // 左侧大灯箱
        o += '<rect x="18" y="18" width="324" height="384" rx="14" fill="#12202b" stroke="#c99a4b" stroke-width="4.5"/>';
        o += '<rect x="32" y="32" width="296" height="356" rx="10" fill="#0b1822" stroke="#4f7a8c" stroke-width="2"/>';
        o += '<circle cx="180" cy="210" r="126" fill="none" stroke="#1b3646" stroke-width="1.5"/>' +
          '<circle cx="180" cy="210" r="72" fill="none" stroke="#1b3646" stroke-width="1.2" stroke-dasharray="4 5"/>' +
          '<line x1="180" y1="40" x2="180" y2="380" stroke="#18303e" stroke-width="1"/>' +
          '<line x1="40" y1="210" x2="320" y2="210" stroke="#18303e" stroke-width="1"/>';
        o += segsSvg(curCombo.segs, 180, 210, 2.6, '#f0b44c', 9, 0.22);
        o += segsSvg(curCombo.segs, 180, 210, 2.6, '#ffe08a', 3.4);
        if (curCombo.fp === TARGET_FP) o += Art.vicon('check', 314, 62, 26, '#8ef0a0');

        // 4 张缩略卡（2×2）
        for (var k = 0; k < 4; k++) {
          var x0 = 354 + (k % 2) * 108, y0 = 18 + Math.floor(k / 2) * 196, st = pz.st[k];
          o += '<g class="pz-tile" data-act="cycle" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="' + x0 + '" y="' + y0 + '" width="100" height="188" rx="10" fill="#16242f" stroke="#c99a4b" stroke-width="2.5"/>';
          var px = x0 + 10, py = y0 + 12;
          o += '<rect x="' + px + '" y="' + py + '" width="80" height="80" rx="6" fill="#0d1b25" stroke="#4d7385" stroke-width="1.6"/>';
          o += segsSvg(T_SEGS[k][1], px + 40, py + 40, 0.68, '#446e82', 2);
          o += segsSvg(T_SEGS[k][st], px + 40, py + 40, 0.68, '#ffe08a', 2.6);
          if (st === 0) {
            o += '<rect x="' + (x0 + 2) + '" y="' + (y0 + 2) + '" width="96" height="184" rx="9" fill="#09131b" opacity=".52"/>';
            o += '<circle cx="' + (px + 40) + '" cy="' + (py + 40) + '" r="20" fill="#0d1b25" stroke="#c2d6de" stroke-width="3.5"/><line x1="' + (px + 26) + '" y1="' + (py + 54) + '" x2="' + (px + 54) + '" y2="' + (py + 26) + '" stroke="#c2d6de" stroke-width="3.5"/>';
          }
          o += stateIcon(st, x0 + 50, y0 + 112);
          for (var d = 0; d < 4; d++) {
            o += '<circle cx="' + (x0 + 28 + d * 15) + '" cy="' + (y0 + 144) + '" r="4.6" fill="' + (d === st ? '#ffd966' : '#1b303d') + '" stroke="' + (d === st ? '#ffd966' : '#6b8a99') + '" stroke-width="1.5"/>';
          }
          o += '<polygon points="' + (x0 + 44) + ',' + (y0 + 174) + ' ' + (x0 + 50) + ',' + (y0 + 164) + ' ' + (x0 + 56) + ',' + (y0 + 174) + '" fill="#c99a4b"/></g>';
        }

        // 右上目标图腾框
        o += '<rect x="576" y="18" width="166" height="264" rx="12" fill="#12202b" stroke="#c99a4b" stroke-width="3.5"/>';
        o += '<rect x="588" y="42" width="142" height="208" rx="8" fill="#0b1822" stroke="#4f7a8c" stroke-width="1.8"/>';
        o += Art.vicon('sun', 659, 30, 22) +
          '<circle cx="659" cy="146" r="66" fill="none" stroke="#1b3646" stroke-width="1.2"/>' +
          segsSvg(COMBOS[stIndex(TARGET_ST)].segs, 659, 146, 1.32, '#f0b44c', 4.5) +
          segsSvg(COMBOS[stIndex(TARGET_ST)].segs, 659, 146, 1.32, '#ffe08a', 2.2);
        // 右下角 4 态图例
        o += '<rect x="576" y="294" width="166" height="108" rx="10" fill="#13222d" stroke="#5d4b2b" stroke-width="2"/>';
        for (var stL = 0; stL < 4; stL++) {
          var yy = 312 + stL * 23;
          for (var pd = 0; pd < 4; pd++) o += '<circle cx="' + (594 + pd * 9) + '" cy="' + yy + '" r="2.6" fill="' + (pd === stL ? '#ffd966' : '#263f4f') + '"/>';
          o += stateIcon(stL, 684, yy);
        }
        var diffN = 0;
        for (var dk = 0; dk < 4; dk++) if (pz.st[dk] !== TARGET_ST[dk]) diffN++;
        var stInner = curCombo.fp === TARGET_FP ? Art.vicon('check', 230, 22, 28) : Art.txt(230, 30, (4 - diffN) + ' / 4', 22, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 760 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(stInner)) + Art.pzBottomIcons('', false);
      }
    });
  })();

  // ======================================================================
  // 5. wi_net：立方折面 · 三视图腾（十字展开图 6 面符号 + 3 个固定旋转视角）
  // ======================================================================
  (function () {
    var T = 84, X0 = 32, Y0 = 24;
    var NET_POS = [[1, 1], [1, 0], [1, 2], [0, 1], [2, 1], [1, 3]];
    var ANCHOR = 0, SOLUTION = [2, 0, 4, 1, 5, 3];
    var U0 = [0, 1, 0], L0 = [0, 0, 1], R0 = [1, 0, 0];
    function neg(a) { return [-a[0], -a[1], -a[2]]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function eq3(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
    function matVec(M, v) { return [0, 1, 2].map(function (i) { return M[i][0] * v[0] + M[i][1] * v[1] + M[i][2] * v[2]; }); }

    // 折叠展开图求 6 面外法向（局部 r=纸面右、d=纸面下、n=r×d 外法向）
    var FRAMES = new Array(6), FACE_N = [];
    FRAMES[0] = { r: [1, 0, 0], d: [0, 1, 0], n: [0, 0, 1] };
    var q = [0], seen = { 0: true };
    while (q.length) {
      var f = q.shift(), c = NET_POS[f][0], rr = NET_POS[f][1], fr = FRAMES[f];
      for (var g = 0; g < 6; g++) {
        if (seen[g]) continue;
        var gc = NET_POS[g][0], gr = NET_POS[g][1], nf = null;
        if (gc === c + 1 && gr === rr) nf = { r: neg(fr.n), d: fr.d, n: fr.r };
        else if (gc === c - 1 && gr === rr) nf = { r: fr.n, d: fr.d, n: neg(fr.r) };
        else if (gc === c && gr === rr + 1) nf = { r: fr.r, d: neg(fr.n), n: fr.d };
        else if (gc === c && gr === rr - 1) nf = { r: fr.r, d: fr.n, n: neg(fr.d) };
        if (nf) { FRAMES[g] = nf; seen[g] = true; q.push(g); }
      }
    }
    FRAMES.forEach(function (fr) { FACE_N.push(fr.n); });

    // 三个观察姿态旋转矩阵 Qk（det=+1 的整数正交矩阵）
    var QS = [
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
      [[0, 0, 1], [0, 1, 0], [-1, 0, 0]],
      [[-1, 0, 0], [0, 0, -1], [0, -1, 0]]
    ];
    // VIEW_FACE[k][s] = 视角 k 在绘制槽位 s（0 顶 / 1 左前 / 2 右前）上对应展开图面号 f
    var VIEW_FACE = QS.map(function (Qk) {
      return [U0, L0, R0].map(function (d) {
        for (var f = 0; f < 6; f++) if (eq3(matVec(Qk, FACE_N[f]), d)) return f;
        return 0;
      });
    });
    var VIEW_SYMS = VIEW_FACE.map(function (row) { return row.map(function (f) { return SOLUTION[f]; }); });

    function matchesViews(faces) {
      for (var k = 0; k < 3; k++) for (var s = 0; s < 3; s++) {
        if (faces[VIEW_FACE[k][s]] !== VIEW_SYMS[k][s]) return false;
      }
      return true;
    }
    function slotMatch(faces, k, s) { return faces[VIEW_FACE[k][s]] === VIEW_SYMS[k][s]; }
    function slotMatchedCount(faces) {
      var m = 0;
      for (var k = 0; k < 3; k++) for (var s = 0; s < 3; s++) if (slotMatch(faces, k, s)) m++;
      return m;
    }
    var INIT_FACES = SOLUTION.map(function (v, i) { return i === ANCHOR ? v : (v + 1 + (i % 3)) % 6; });
    if (matchesViews(INIT_FACES)) INIT_FACES = SOLUTION.map(function (v, i) { return i === ANCHOR ? v : (v + 2) % 6; });

    var SYM_NAMES = ['金色太阳圆芒纹', '银色弯月纹', '青色水滴纹', '橙红十字纹', '紫色四角星纹', '绿色三角芒纹'];
    var POS_NAMES = ['中心铆钉面', '中心正上方格', '中心正下方格', '中心左侧格', '中心右侧格', '最下方格'];

    // 等轴测立方体三个面的仿射矩阵（把 [-20,20]^2 精确映进平行四边形面）
    function isoCube(cx, cy, faces) {
      var s = '';
      // 左前面 (l0)、右前面 (r0)、顶面 (u0)
      s += '<polygon points="' + (cx - 48) + ',' + (cy - 26) + ' ' + cx + ',' + (cy) + ' ' + cx + ',' + (cy + 52) + ' ' + (cx - 48) + ',' + (cy + 26) + '" fill="#274352" stroke="#0d171f" stroke-width="3" stroke-linejoin="round"/>';
      s += '<polygon points="' + cx + ',' + cy + ' ' + (cx + 48) + ',' + (cy - 26) + ' ' + (cx + 48) + ',' + (cy + 26) + ' ' + cx + ',' + (cy + 52) + '" fill="#1e3442" stroke="#0d171f" stroke-width="3" stroke-linejoin="round"/>';
      s += '<polygon points="' + cx + ',' + (cy - 52) + ' ' + (cx + 48) + ',' + (cy - 26) + ' ' + cx + ',' + cy + ' ' + (cx - 48) + ',' + (cy - 26) + '" fill="#35586b" stroke="#0d171f" stroke-width="3" stroke-linejoin="round"/>';
      // 符号贴面：左前 matrix(-1.2,-0.65,0,1.3)，右前 matrix(1.2,-0.65,0,1.3)，顶 matrix(1.2,-0.65,-1.2,-0.65)
      s += '<g transform="matrix(-1.2 -0.65 0 1.3 ' + (cx - 24) + ' ' + (cy + 13) + ')"><g transform="scale(0.82)">' + sym6Inner(faces[1]) + '</g></g>';
      s += '<g transform="matrix(1.2 -0.65 0 1.3 ' + (cx + 24) + ' ' + (cy + 13) + ')"><g transform="scale(0.82)">' + sym6Inner(faces[2]) + '</g></g>';
      s += '<g transform="matrix(1.2 -0.65 -1.2 -0.65 ' + cx + ' ' + (cy - 26) + ')"><g transform="scale(0.82)">' + sym6Inner(faces[0]) + '</g></g>';
      // 棱线高光
      s += '<path d="M ' + (cx - 48) + ' ' + (cy - 26) + ' L ' + cx + ' ' + (cy - 52) + ' L ' + (cx + 48) + ' ' + (cy - 26) + '" fill="none" stroke="#8fb7c4" stroke-width="1.6" opacity=".5"/>';
      return s;
    }

    U.wrapPuzzle('wi_net', {
      title: '折面仪',
      init: function () { return { faces: INIT_FACES.slice() }; },
      isSolved: function (pz) { return matchesViews(pz.faces); },
      act: function (pz, action, idx) {
        if (action === 'cell') {
          var f = parseInt(idx, 10);
          if (!(f >= 1 && f < 6) || f === ANCHOR) return { ok: false };
          pz.faces[f] = (pz.faces[f] + 1) % 6;
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) {
        var steps = [], sim = pz.faces.slice();
        for (var f = 1; f < 6; f++) {
          var n = (SOLUTION[f] - sim[f] + 6) % 6;
          for (var c = 0; c < n; c++) { steps.push({ action: 'cell', idx: f }); sim[f] = (sim[f] + 1) % 6; }
        }
        if (!matchesViews(sim)) {
          var alt = [];
          for (var f2 = 1; f2 < 6; f2++) {
            var n2 = (SOLUTION[f2] - pz.faces[f2] + 6) % 6;
            for (var c2 = 0; c2 < n2; c2++) alt.push({ action: 'cell', idx: f2 });
          }
          return alt;
        }
        return steps;
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return '左边是立方体的十字展开图，右边三张立体图画的是同一个折好的立方体转动到三种姿态时的样子。给展开图的六个面配上正确图腾。';
        if (tier === 2) return '关键：三张立体图里重复出现的图腾就是立方体上的同一个面！先找相邻视图共有的面互相对齐，再顺着展开图的折痕方向推出每个面的位置。带黄铜铆钉的中心面是锚点固定不动。';
        var parts = [];
        for (var f = 1; f < 6; f++) {
          var n = (SOLUTION[f] - pz.faces[f] + 6) % 6;
          parts.push('「' + POS_NAMES[f] + '」点 ' + n + ' 下（换成' + SYM_NAMES[SOLUTION[f]] + '）');
        }
        return '中心铆钉面固定为' + SYM_NAMES[SOLUTION[0]] + '（无需点击）；把其余各面调成如下目标（各格独立循环，点够次数即可）：' + parts.join('；') + '。';
      },
      render: function (pz) {
        var o = '', f;
        // 左侧展开图面板
        o += '<rect x="20" y="12" width="274" height="360" rx="12" fill="#111e28" stroke="#8c6b35" stroke-width="3"/>';
        // 空白角位虚线格（标示网格位置）
        for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
          var used = NET_POS.some(function (p) { return p[0] === c && p[1] === r; });
          if (!used) {
            var ex = X0 + c * T, ey = Y0 + r * T;
            o += '<rect x="' + (ex + 6) + '" y="' + (ey + 6) + '" width="' + (T - 12) + '" height="' + (T - 12) + '" rx="6" fill="none" stroke="#27414f" stroke-width="1.4" stroke-dasharray="4 5"/>';
          }
        }
        for (var fi = 0; fi < 6; fi++) {
          var col = NET_POS[fi][0], row = NET_POS[fi][1], x = X0 + col * T, y = Y0 + row * T, cx = x + T / 2, cy = y + T / 2;
          var inner = '';
          if (fi === ANCHOR) {
            inner = '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (T - 8) + '" height="' + (T - 8) + '" rx="7" fill="#3a3020" stroke="#f0cf7c" stroke-width="3"/>' +
              '<rect x="' + (x + 10) + '" y="' + (y + 10) + '" width="' + (T - 20) + '" height="' + (T - 20) + '" rx="4" fill="none" stroke="#c99a4b" stroke-width="1.6"/>';
            [[x + 13, y + 13], [x + T - 13, y + 13], [x + 13, y + T - 13], [x + T - 13, y + T - 13]].forEach(function (p) {
              inner += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="#f0cf7c" stroke="#3a2810" stroke-width="1.3"/>';
            });
            inner += sym6(pz.faces[fi], cx, cy, 25);
            o += '<g>' + inner + '</g>';
          } else {
            inner = '<rect class="pz-bg" x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (T - 6) + '" height="' + (T - 6) + '" rx="7" fill="#1d3344" stroke="#7fb2c2" stroke-width="2.5"/>';
            inner += sym6(pz.faces[fi], cx, cy, 25);
            // 小循环角标
            inner += '<polygon points="' + (x + T - 22) + ',' + (y + 12) + ' ' + (x + T - 11) + ',' + (y + 16) + ' ' + (x + T - 18) + ',' + (y + 23) + '" fill="#c99a4b"/>';
            o += '<g class="pz-tile" data-act="cell" data-idx="' + fi + '">' + inner + '</g>';
          }
        }
        // 折痕虚线（相邻面共享边）
        o += '<g stroke="#c99a4b" stroke-width="2.4" stroke-dasharray="6 4">';
        for (var a = 0; a < 6; a++) for (var b2 = a + 1; b2 < 6; b2++) {
          var dc = NET_POS[a][0] - NET_POS[b2][0], dr = NET_POS[a][1] - NET_POS[b2][1];
          if (Math.abs(dc) + Math.abs(dr) === 1) {
            if (dc !== 0) {
              var lx = X0 + Math.max(NET_POS[a][0], NET_POS[b2][0]) * T;
              o += '<line x1="' + lx + '" y1="' + (Y0 + NET_POS[a][1] * T + 6) + '" x2="' + lx + '" y2="' + (Y0 + (NET_POS[a][1] + 1) * T - 6) + '"/>';
            } else {
              var ly = Y0 + Math.max(NET_POS[a][1], NET_POS[b2][1]) * T, lc = NET_POS[a][0];
              o += '<line x1="' + (X0 + lc * T + 6) + '" y1="' + ly + '" x2="' + (X0 + (lc + 1) * T - 6) + '" y2="' + ly + '"/>';
            }
          }
        }
        o += '</g>';
        o += '<path d="M 298 150 L 314 150 M 308 144 L 316 150 L 308 156" stroke="#c99a4b" stroke-width="3" fill="none" stroke-linecap="round"/>';

        // 右侧三视图面板
        o += '<rect x="318" y="12" width="444" height="390" rx="12" fill="#13222d" stroke="#8c6b35" stroke-width="3"/>';
        var VX = [392, 540, 688], VY = 106;
        for (var v = 0; v < 3; v++) {
          var vx = VX[v];
          o += '<circle cx="' + vx + '" cy="' + VY + '" r="60" fill="#0d1b24" stroke="#3b5b6d" stroke-width="1.6"/>';
          o += isoCube(vx, VY, [VIEW_SYMS[v][0], VIEW_SYMS[v][1], VIEW_SYMS[v][2]]);
          // 三个槽位对应指示菱（上 / 左 / 右）
          var slotsPos = [[vx, VY + 76], [vx - 24, VY + 92], [vx + 24, VY + 92]];
          for (var s = 0; s < 3; s++) {
            var okS = slotMatch(pz.faces, v, s), sp = slotsPos[s];
            o += '<polygon points="' + sp[0] + ',' + (sp[1] - 8) + ' ' + (sp[0] + 8) + ',' + sp[1] + ' ' + sp[0] + ',' + (sp[1] + 8) + ' ' + (sp[0] - 8) + ',' + sp[1] + '" fill="' + (okS ? '#ffd966' : '#1c3342') + '" stroke="' + (okS ? '#fff0b8' : '#5d8294') + '" stroke-width="2"/>';
          }
        }
        // 三个视角间的旋转示意箭头（表明是同一个方块的转动）
        o += arcArrow(466, 102, 10, true, '#c99a4b', 2.5) + arcArrow(614, 102, 10, true, '#c99a4b', 2.5);

        // 底部浑天环图解：椭圆轨道上的 3 个立方体节点由弧箭头相连，中央显示匹配数
        function orbitArc(cx, cy, rx, ry, a0d, a1d) {
          var a0 = a0d * Math.PI / 180, a1 = a1d * Math.PI / 180;
          var x0 = cx + rx * Math.cos(a0), y0 = cy + ry * Math.sin(a0);
          var x1 = cx + rx * Math.cos(a1), y1 = cy + ry * Math.sin(a1);
          var tx = -rx * Math.sin(a1), ty = ry * Math.cos(a1), tl = Math.sqrt(tx * tx + ty * ty);
          tx /= tl; ty /= tl;
          var nx = -ty, ny = tx, bx = x1 - tx * 10, by = y1 - ty * 10;
          return '<path d="M ' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A ' + rx + ' ' + ry + ' 0 0 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + '" fill="none" stroke="#f0cf7c" stroke-width="2.6" stroke-linecap="round"/>' +
            '<polygon points="' + (x1 + tx * 3).toFixed(2) + ',' + (y1 + ty * 3).toFixed(2) + ' ' + (bx + nx * 6).toFixed(2) + ',' + (by + ny * 6).toFixed(2) + ' ' + (bx - nx * 6).toFixed(2) + ',' + (by - ny * 6).toFixed(2) + '" fill="#f0cf7c"/>';
        }
        o += '<line x1="334" y1="220" x2="746" y2="220" stroke="#3b5260" stroke-width="2"/>';
        o += '<ellipse cx="540" cy="308" rx="165" ry="62" fill="none" stroke="#5d4b2b" stroke-width="1.8"/>';
        o += orbitArc(540, 308, 165, 62, 283, 17) + orbitArc(540, 308, 165, 62, 43, 137) + orbitArc(540, 308, 165, 62, 163, 257);
        o += '<ellipse cx="540" cy="308" rx="112" ry="40" fill="none" stroke="#4d7385" stroke-width="1.5" stroke-dasharray="5 5"/>';
        // 环上三个小立方体节点（顶、右下、左下）
        [[540, 246], [683, 339], [397, 339]].forEach(function (pt) {
          o += '<polygon points="' + pt[0] + ',' + (pt[1] - 16) + ' ' + (pt[0] + 14) + ',' + (pt[1] - 8) + ' ' + (pt[0] + 14) + ',' + (pt[1] + 8) + ' ' + pt[0] + ',' + (pt[1] + 16) + ' ' + (pt[0] - 14) + ',' + (pt[1] + 8) + ' ' + (pt[0] - 14) + ',' + (pt[1] - 8) + '" fill="#1e3442" stroke="#c99a4b" stroke-width="2"/>' +
            '<path d="M ' + pt[0] + ' ' + (pt[1] - 16) + ' L ' + pt[0] + ' ' + pt[1] + ' L ' + (pt[0] + 14) + ' ' + (pt[1] - 8) + ' M ' + pt[0] + ' ' + pt[1] + ' L ' + (pt[0] - 14) + ' ' + (pt[1] - 8) + '" fill="none" stroke="#8fd0dc" stroke-width="1.5"/>';
        });
        o += '<circle cx="540" cy="308" r="30" fill="#0e1b24" stroke="#c99a4b" stroke-width="2.5"/>' +
          Art.txt(540, 316, slotMatchedCount(pz.faces) + '/9', 21, '#f0dcaa', 'font-weight="bold"');

        var mCnt = slotMatchedCount(pz.faces);
        var stInner = matchesViews(pz.faces) ? Art.vicon('check', 230, 22, 28) : Art.txt(242, 30, mCnt + ' / 9', 22, '#f0dcaa', 'font-weight="bold"');
        return Art.svgWrap('0 0 780 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(stInner)) + Art.pzBottomIcons('', false);
      }
    });
  })();

  // ======================================================================
  // 6. wi_rule：对称轴数归纳锁（trapez=1、rect=2、para=0 纯四边形示例排除数角数边）
  // ======================================================================
  U.makeRuleLock('wi_rule', {
    title: '霜纹锁',
    examples: [
      { spec: { type: 'sym', kind: 'trapez' }, val: 1 },
      { spec: { type: 'sym', kind: 'rect' }, val: 2 },
      { spec: { type: 'sym', kind: 'para' }, val: 0 }
    ],
    targets: [
      { spec: { type: 'sym', kind: 'square' }, val: 4 },
      { spec: { type: 'sym', kind: 'hex' }, val: 6 },
      { spec: { type: 'sym', kind: 'tri_eq' }, val: 3 },
      { spec: { type: 'sym', kind: 'pent' }, val: 5 }
    ],
    h1: '上面三张示例图案都是四边形，角和边一样多，为什么对应金点数不同？',
    h2: '把每张卡沿一条线对折试试：有几条线能让折过来的两边完全重合？'
  });
})(typeof window !== 'undefined' ? window : globalThis);
