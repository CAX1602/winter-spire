/* 四相机关公共工具：wrapPuzzle 包装器 / BFS / 图形符号 / 图形方程锁与图形规律归纳锁工厂 */
(function (root) {
  'use strict';
  var Art = root.Art, Plib = root.Plib;
  var U = {
    wrapPuzzle: function (key, impl) {
      Plib.register(key, {
        title: impl.title,
        isSolved: function (s) { return impl.isSolved(s.pz[key]); },
        init: function (s) { if (!s.pz[key]) s.pz[key] = impl.init(s); return s.pz[key]; },
        act: function (s, action, idx, extra) {
          Plib.init(key, s);
          if (s.flags['pzDone_' + key] || impl.isSolved(s.pz[key])) return { ok: false };
          var r = impl.act(s.pz[key], action, idx, extra, s) || { ok: true };
          if (impl.isSolved(s.pz[key])) { r.solvedNow = true; r.close = r.close !== undefined ? r.close : true; r.ok = true; }
          return r;
        },
        render: function (s, ctl) { Plib.init(key, s); return impl.render(s.pz[key], s, ctl || {}); },
        hint: function (s, tier) { Plib.init(key, s); return impl.hint(s.pz[key], s, tier || 1); },
        solveSteps: function (s) { Plib.init(key, s); return impl.solveSteps ? impl.solveSteps(s.pz[key]) : []; }
      });
    },
    bfs: function (startKey, startVal, neighborsFn, isGoalFn, maxNodes) {
      var sk = JSON.stringify(startVal), seen = {}, prev = {};
      seen[sk] = true; prev[sk] = null;
      var q = [{ val: startVal, key: sk }], head = 0, limit = maxNodes || 80000;
      while (head < q.length && head < limit) {
        var cur = q[head++], ck = cur.key, cv = cur.val;
        if (isGoalFn(cv)) {
          var steps = [], walkKey = ck;
          while (prev[walkKey]) { steps.unshift(prev[walkKey].step); walkKey = prev[walkKey].key; }
          return steps;
        }
        var nb = neighborsFn(cv);
        for (var i = 0; i < nb.length; i++) {
          var ns = nb[i].val, nk = JSON.stringify(ns);
          if (seen[nk]) continue;
          seen[nk] = true; prev[nk] = { key: ck, step: nb[i].step }; q.push({ val: ns, key: nk });
        }
      }
      return null;
    },
    clone: function (o) { return JSON.parse(JSON.stringify(o)); },
    // 多边形/线段几何图案 SVG（用于图形归纳锁，按指定坐标画，带外框卡片）
    shapeSvg: function (spec, cx, cy, sc) {
      sc = sc || 1;
      var o = '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">';
      var stroke = 'stroke="#1c150d" stroke-width="4" stroke-linejoin="round" fill="none"';
      if (spec.type === 'poly') {
        var pts = spec.pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
        o += '<polygon points="' + pts + '" fill="#e8d8b0" ' + stroke + '/>';
      } else if (spec.type === 'lines') {
        (spec.segs || []).forEach(function (s) {
          o += '<line x1="' + s[0] + '" y1="' + s[1] + '" x2="' + s[2] + '" y2="' + s[3] + '" stroke="#e8d8b0" stroke-width="8" stroke-linecap="round"/>' +
               '<line x1="' + s[0] + '" y1="' + s[1] + '" x2="' + s[2] + '" y2="' + s[3] + '" stroke="#1c150d" stroke-width="3.5" stroke-linecap="round"/>';
        });
      } else if (spec.type === 'sym') {
        var k = spec.kind;
        o += '<g fill="#e8d8b0" stroke="#1c150d" stroke-width="3.5">';
        if (k === 'tri_eq') o += '<polygon points="0,-34.64 30,17.32 -30,17.32"/>';
        else if (k === 'para') o += '<polygon points="-22,-20 34,-20 22,20 -34,20"/>';
        else if (k === 'square') o += '<rect x="-24" y="-24" width="48" height="48"/>';
        else if (k === 'rect') o += '<rect x="-32" y="-18" width="64" height="36"/>';
        else if (k === 'pent') o += '<polygon points="0,-30 29,-9 18,26 -18,26 -29,-9"/>';
        else if (k === 'hex') o += '<polygon points="-26,-15 0,-30 26,-15 26,15 0,30 -26,15"/>';
        else if (k === 'trapez') o += '<polygon points="-16,-22 16,-22 30,22 -30,22"/>';
        else if (k === 'tshape') o += '<polygon points="-28,-26 28,-26 28,-10 9,-10 9,26 -9,26 -9,-10 -28,-10"/>';
        else if (k === 'lshape') o += '<polygon points="-24,-28 -6,-28 -6,10 26,10 26,28 -24,28"/>';
        else if (k === 'diamond') o += '<polygon points="0,-32 24,0 0,32 -24,0"/>';
        else if (k === 'star5') {
          var p5 = [];
          for (var i = 0; i < 10; i++) { var a = (i * 36 - 90) * Math.PI / 180, r = i % 2 === 0 ? 32 : 13; p5.push((Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1)); }
          o += '<polygon points="' + p5.join(' ') + '"/>';
        }
        o += '</g>';
      }
      return o + '</g>';
    },
    dotsSVG: function (n, cx, cy) {
      if (!n || n <= 0) return '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="#cbbd9c" stroke-width="2.5" stroke-dasharray="3 2.5"/>';
      var o = '', perRow = Math.min(5, Math.max(3, Math.ceil(Math.sqrt(n * 1.5)))), r = 5.5;
      var rows = Math.ceil(n / perRow);
      for (var i = 0; i < n; i++) {
        var row = Math.floor(i / perRow), col = i % perRow, cntRow = Math.min(perRow, n - row * perRow);
        var x = cx + (col - (cntRow - 1) / 2) * 15, y = cy + (row - (rows - 1) / 2) * 15;
        o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#f0cf7c" stroke="#2b1e0d" stroke-width="2"/>';
      }
      return o;
    }
  };
  root.PCommon = U;

  // ---------------- 图形方程锁工厂 ----------------
  // symbols: [{id:'tri', label:'▲ 图形'}] 自定义绘制函数 symDraw(symId, cx, cy, s)
  function makeEqLock(key, cfg) {
    function symDraw(symId, cx, cy, s) {
      s = s || 1;
      if (cfg.symDraw) return cfg.symDraw(symId, cx, cy, s);
      var shapes = {
        tri: '<polygon points="0,-20 19,15 -19,15" fill="#d94b3d" stroke="#1a120a" stroke-width="3"/>',
        cir: '<circle cx="0" cy="0" r="18" fill="#4ba4d9" stroke="#1a120a" stroke-width="3"/>',
        sq: '<rect x="-16" y="-16" width="32" height="32" fill="#e0b844" stroke="#1a120a" stroke-width="3"/>',
        dia: '<polygon points="0,-22 20,0 0,22 -20,0" fill="#7ec98a" stroke="#1a120a" stroke-width="3"/>'
      };
      return '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' + (shapes[symId] || shapes.tri) + '</g>';
    }
    // term: {sym:'tri', n:1} 数组表示加项（每项可多个小图标并排表示系数）；等式行 {terms:[...], eq:'+'|'-', rhs:n} 用 terms 为正负列表更通用：terms 每项 {sym,n,sign}
    function drawTerms(terms, cx, cy) {
      var parts = [], width = 0;
      terms.forEach(function (t) { width += t.n * 30 + 20; });
      width += (terms.length - 1) * 28;
      var x = cx - width / 2 + 10, o = '';
      terms.forEach(function (t, idx) {
        if (idx > 0) o += Art.txt(x + 2, cy + 7, t.sign < 0 ? '−' : '+', 24, '#f0dcaa', 'font-weight="bold"');
        x += idx > 0 ? 28 : 0;
        for (var k = 0; k < t.n; k++) { o += symDraw(t.sym, x + 15 + k * 30, cy, 0.78); }
        x += t.n * 30 + 10;
      });
      return o;
    }
    function evalTerms(terms, vals) {
      var v = 0;
      terms.forEach(function (t) { v += t.sign * t.n * (vals[cfg.syms.indexOf(t.sym)] || 0); });
      return v;
    }
    U.wrapPuzzle(key, {
      title: cfg.title || '方程锁',
      init: function () {
        var initD = cfg.initDigits || cfg.answer.map(function (v, i) { return (v + 3 + i) % 10; });
        return { d: initD.slice(), bad: false };
      },
      isSolved: function (pz) { return pz.d.every(function (v, i) { return v === cfg.answer[i]; }); },
      act: function (pz, action, idx) {
        pz.bad = false;
        if (action === 'up' || action === 'down') {
          var i = parseInt(idx, 10);
          if (i >= 0 && i < cfg.answer.length) pz.d[i] = (pz.d[i] + (action === 'up' ? 1 : -1) + 10) % 10;
          return { ok: true };
        }
        if (action === 'ok') {
          var ok = cfg.answer.every(function (v, j) { return pz.d[j] === v; });
          if (!ok) { pz.bad = true; return { ok: false, wrong: true }; }
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) {
        var steps = [];
        for (var i = 0; i < cfg.answer.length; i++) {
          var clicks = (cfg.answer[i] - pz.d[i] + 10) % 10;
          for (var k = 0; k < clicks; k++) steps.push({ action: 'up', idx: i });
        }
        steps.push({ action: 'ok' });
        return steps;
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return cfg.h1 || '上面几行等式里，相同图标代表同一个数字。算出每个图标的值。';
        if (tier === 2) return cfg.h2 || '用相加相减消掉其中一个图标，先求出只含一种图标的等式。';
        return '四个轮从上到下方程依次对应：' + cfg.answer.join('、') + '（目标 ' + cfg.answer.join('-') + '）';
      },
      render: function (pz) {
        var o = '';
        // 上方 3–4 行等式卡片（紧凑两行排或 4 行竖排不压下方牌：4 行 y=28,76,124,172 各高 40）
        cfg.eqs.forEach(function (eq, i) {
          var y = 26 + i * 47;
          o += '<rect x="20" y="' + (y - 19) + '" width="540" height="40" rx="6" fill="#1b211e" stroke="#5d4b2b" stroke-width="2"/>';
          o += drawTerms(eq.terms, 250, y + 1);
          o += Art.txt(430, y + 8, '=', 24, '#f0dcaa', 'font-weight="bold"');
          o += Art.txt(496, y + 8, eq.rhs + '', 26, '#ffe6a3', 'font-weight="bold"');
        });
        // 右侧图例钥匙卡（装饰金徽说明钥匙=提交）
        o += '<rect x="578" y="8" width="126" height="184" rx="10" fill="#241d14" stroke="#8c6b35" stroke-width="2.5"/>' +
          '<g class="pz-tile" data-act="ok"><rect class="pz-bg" x="592" y="40" width="98" height="116" rx="10" fill="#4b331c" stroke="#c99a4b" stroke-width="3"/>' + Art.vicon('key', 641, 98, 60) + '</g>';
        // 下方 4 个目标拨轮（均匀居中 y 卡片 208..266，按钮 278..302，数字 306..352，下钮 356..380）
        for (var j = 0; j < cfg.targets.length; j++) {
          var tx = 100 + j * 136;
          o += '<rect x="' + (tx - 56) + '" y="206" width="112" height="62" rx="8" fill="#2b2418" stroke="#a8803e" stroke-width="2.5"/>' + drawTerms(cfg.targets[j], tx, 238) +
            '<g class="pz-tile" data-act="up" data-idx="' + j + '"><rect class="pz-bg" x="' + (tx - 44) + '" y="276" width="88" height="24" rx="4" fill="#28322d" stroke="#6d7c75" stroke-width="2"/><polygon points="' + (tx - 8) + ',294 ' + tx + ',283 ' + (tx + 8) + ',294" fill="#f0cf7c"/></g>' +
            '<g class="pz-tile" data-act="up" data-idx="' + j + '"><rect class="pz-bg" x="' + (tx - 42) + '" y="304" width="84" height="48" rx="5" fill="#efe3c2" stroke="#3b2b14" stroke-width="3"/>' + Art.txt(tx, 338, pz.d[j] + '', 32, '#24190b', 'font-weight="bold"') + '</g>' +
            '<g class="pz-tile" data-act="down" data-idx="' + j + '"><rect class="pz-bg" x="' + (tx - 44) + '" y="356" width="88" height="24" rx="4" fill="#28322d" stroke="#6d7c75" stroke-width="2"/><polygon points="' + (tx - 8) + ',364 ' + tx + ',375 ' + (tx + 8) + ',364" fill="#f0cf7c"/></g>';
        }
        var st = pz.bad ? Art.vicon('cross', 230, 22, 28) : Art.vicon('check', 230, 22, 26, pz.d.every(function (v, i) { return v === cfg.answer[i]; }) ? '#8ef0a0' : '#5d5648');
        return Art.svgWrap('0 0 720 392', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st));
      }
    });
  }

  // ---------------- 图形规律归纳锁工厂 ----------------
  // cfg.examples: [{spec:shapeSpec, val:number}], cfg.targets: [{spec:shapeSpec, val:number}]
  function makeRuleLock(key, cfg) {
    U.wrapPuzzle(key, {
      title: cfg.title || '图案锁',
      init: function () { return { d: cfg.targets.map(function (t, i) { return (t.val + 4) % 10; }), bad: false }; },
      isSolved: function (pz) { return pz.d.every(function (v, i) { return v === cfg.targets[i].val; }); },
      act: function (pz, action, idx) {
        pz.bad = false;
        if (action === 'up' || action === 'down') {
          var i = parseInt(idx, 10); if (i >= 0 && i < pz.d.length) pz.d[i] = (pz.d[i] + (action === 'up' ? 1 : -1) + 10) % 10;
          return { ok: true };
        }
        if (action === 'ok') {
          if (!cfg.targets.every(function (t, j) { return pz.d[j] === t.val; })) { pz.bad = true; return { ok: false, wrong: true }; }
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) {
        var steps = [];
        for (var i = 0; i < pz.d.length; i++) {
          var c = (cfg.targets[i].val - pz.d[i] + 10) % 10;
          for (var k = 0; k < c; k++) steps.push({ action: 'up', idx: i });
        }
        steps.push({ action: 'ok' }); return steps;
      },
      hint: function (pz, s, tier) {
        if (tier === 1) return cfg.h1 || '看上半部三张示例卡：左边图案和右边圆点数的对应关系。';
        if (tier === 2) return cfg.h2 || '想想图案上什么可数的几何特征对应圆点个数。';
        return '下方四个图案依次是：' + cfg.targets.map(function (t) { return t.val; }).join('、') + '（然后点钥匙）';
      },
      render: function (pz) {
        var o = '';
        // 上半部三张示例卡：图案 → 圆点数
        cfg.examples.forEach(function (ex, i) {
          var x = 20 + i * 236;
          o += '<rect x="' + x + '" y="14" width="220" height="118" rx="8" fill="#232923" stroke="#7d6234" stroke-width="3"/>' +
            U.shapeSvg(ex.spec, x + 56, 73, 0.92) +
            Art.txt(x + 112, 81, '→', 26, '#f0dcaa', 'font-weight="bold"') +
            U.dotsSVG(ex.val, x + 170, 73);
        });
        o += '<rect x="20" y="146" width="692" height="8" fill="#6d542c"/>';
        // 下半部四张目标卡 + 拨轮
        for (var j = 0; j < cfg.targets.length; j++) {
          var tx = 20 + j * 176;
          o += '<rect x="' + tx + '" y="166" width="160" height="122" rx="8" fill="#2b2419" stroke="#a8803e" stroke-width="3"/>' +
            U.shapeSvg(cfg.targets[j].spec, tx + 80, 227, 0.96) +
            '<g class="pz-tile" data-act="up" data-idx="' + j + '"><rect class="pz-bg" x="' + (tx + 34) + '" y="298" width="92" height="24" rx="4" fill="#28322d" stroke="#6d7c75" stroke-width="2"/><polygon points="' + (tx + 72) + ',314 ' + (tx + 80) + ',304 ' + (tx + 88) + ',314" fill="#f0cf7c"/></g>' +
            '<rect x="' + (tx + 38) + '" y="326" width="84" height="50" rx="5" fill="#efe3c2" stroke="#3b2b14" stroke-width="3"/>' + Art.txt(tx + 80, 361, pz.d[j] + '', 34, '#24190b', 'font-weight="bold"') +
            '<g class="pz-tile" data-act="down" data-idx="' + j + '"><rect class="pz-bg" x="' + (tx + 34) + '" y="380" width="92" height="24" rx="4" fill="#28322d" stroke="#6d7c75" stroke-width="2"/><polygon points="' + (tx + 72) + ',388 ' + (tx + 80) + ',398 ' + (tx + 88) + ',388" fill="#f0cf7c"/></g>';
        }
        o += '<g class="pz-tile" data-act="ok"><rect class="pz-bg" x="736" y="228" width="64" height="122" rx="9" fill="#4b331c" stroke="#c99a4b" stroke-width="3.5"/>' + Art.vicon('key', 768, 289, 50) + '</g>';
        var st = pz.bad ? Art.vicon('cross', 230, 22, 28) : Art.vicon('check', 230, 22, 26, '#8a7d60');
        return Art.svgWrap('0 0 820 414', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons('', false);
      }
    });
  }
  U.makeEqLock = makeEqLock;
  U.makeRuleLock = makeRuleLock;
})(typeof window !== 'undefined' ? window : globalThis);
