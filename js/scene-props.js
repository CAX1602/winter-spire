/* 四相共享场景陈设组件库 Art.SP：高质量锈湖风矢量家具/道具/装饰（内嵌坐标绝对像素，统一尺度，纯函数可复现） */
(function (root) {
  'use strict';
  var Art = root.Art;
  var SP = Art.SP = {};

  function rr(seed) { return Art.rng(seed || 42); }
  function shadEll(cx, cy, rx, ry, op) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || 9) + '" fill="#000" opacity="' + (op || 0.32) + '"/>'; }

  // 木门（复用 Art.door，可加门牌短字或圆窗）
  SP.door = function (cx, opt) {
    opt = opt || {};
    var o = Art.door(cx, { color: opt.color || '#4a3523', knobLeft: opt.knobLeft, plate: opt.plate || '', plateSize: opt.plateSize || 15 });
    if (opt.roundWin) o += '<circle cx="' + cx + '" cy="318" r="26" fill="' + (opt.roundWin === 'glow' ? '#d8b46a' : '#26343a') + '" stroke="#22180e" stroke-width="5"/><line x1="' + (cx - 26) + '" y1="318" x2="' + (cx + 26) + '" y2="318" stroke="#22180e" stroke-width="3"/>';
    if (opt.boards) {
      // 封门木板（横钉木板封住门）
      o += '<g transform="rotate(-6 ' + cx + ' 380)"><rect x="' + (cx - 92) + '" y="352" width="184" height="26" fill="#6b4e31" stroke="#1d140b" stroke-width="3"/></g><g transform="rotate(8 ' + cx + ' 440)"><rect x="' + (cx - 92) + '" y="426" width="184" height="26" fill="#755737" stroke="#1d140b" stroke-width="3"/></g>';
    }
    return o;
  };
  // 石拱通道门（石砌拱门框 + 深处暗门/阶梯）
  SP.archDoor = function (cx, opt) {
    opt = opt || {}; var w = opt.w || 150, h = opt.h || 340, x = cx - w / 2, y = 588 - h;
    var o = shadEll(cx, 590, w * 0.6, 8, 0.35);
    o += '<path d="M ' + (x - 18) + ' 588 L ' + (x - 18) + ' ' + (y + w * 0.4) + ' A ' + (w / 2 + 18) + ' ' + (w * 0.42) + ' 0 0 1 ' + (x + w + 18) + ' ' + (y + w * 0.4) + ' L ' + (x + w + 18) + ' 588 Z" fill="' + (opt.stone || '#4d544e') + '" stroke="#191d19" stroke-width="3.5"/>';
    o += '<path d="M ' + x + ' 588 L ' + x + ' ' + (y + w * 0.4) + ' A ' + (w / 2) + ' ' + (w * 0.38) + ' 0 0 1 ' + (x + w) + ' ' + (y + w * 0.4) + ' L ' + (x + w) + ' 588 Z" fill="' + (opt.inner || '#141b19') + '" stroke="#111512" stroke-width="3"/>';
    // 石缝块
    for (var i = 0; i < 5; i++) {
      o += '<line x1="' + (x - 16) + '" y1="' + (410 + i * 34) + '" x2="' + x + '" y2="' + (410 + i * 34) + '" stroke="#262c27" stroke-width="2"/><line x1="' + (x + w) + '" y1="' + (410 + i * 34) + '" x2="' + (x + w + 16) + '" y2="' + (410 + i * 34) + '" stroke="#262c27" stroke-width="2"/>';
    }
    // 门内可见阶石或深处微光
    o += '<path d="M ' + (cx - 40) + ' 560 L ' + (cx + 40) + ' 560 L ' + (cx + 48) + ' 575 L ' + (cx - 48) + ' 575 Z" fill="' + (opt.glow || '#253c38') + '" opacity=".5"/>';
    if (opt.keyhole) o += '<circle cx="' + (cx + w / 2 - 24) + '" cy="438" r="8" fill="url(#brassG)" stroke="#1a1207" stroke-width="2"/>';
    return o;
  };
  // 窗（玻璃色、可选远景剪影：lake/tree/city/moon/sun/tower）
  SP.window = function (cx, opt) {
    opt = opt || {}; var w = opt.w || 170, h = (opt.sill || 408) - (opt.top || 164), y = opt.top || 164, x = cx - w / 2;
    var glass = opt.glass || '#334d52';
    var o = Art.window(cx, { w: w, glass: glass, top: y, sill: y + h });
    o += '<g><clipPath id="wc_' + Math.round(cx) + '_' + Math.round(y) + '"><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '"/></clipPath><g clip-path="url(#wc_' + Math.round(cx) + '_' + Math.round(y) + ')">';
    if (opt.view === 'sun') o += '<circle cx="' + cx + '" cy="' + (y + 55) + '" r="34" fill="#fff3c4" opacity=".85"/>';
    if (opt.view === 'moon') o += '<circle cx="' + (cx + 26) + '" cy="' + (y + 52) + '" r="24" fill="#e8eef0" opacity=".8"/>';
    if (opt.view !== 'none') {
      // 远山与湖平线
      o += '<path d="M ' + (x - 5) + ' ' + (y + h * .58) + ' L ' + (x + w * .3) + ' ' + (y + h * .44) + ' L ' + (x + w * .62) + ' ' + (y + h * .55) + ' L ' + (x + w + 5) + ' ' + (y + h * .4) + ' L ' + (x + w + 5) + ' ' + (y + h + 5) + ' L ' + (x - 5) + ' ' + (y + h + 5) + ' Z" fill="' + (opt.far || '#263d40') + '" opacity=".65"/>';
      o += '<rect x="' + (x - 4) + '" y="' + (y + h * .62) + '" width="' + (w + 8) + '" height="' + (h * .38 + 4) + '" fill="' + (opt.near || '#1d3134') + '" opacity=".55"/>';
    }
    if (opt.bars) for (var b = -1; b <= 1; b++) o += '<line x1="' + (cx + b * 44) + '" y1="' + y + '" x2="' + (cx + b * 44) + '" y2="' + (y + h) + '" stroke="#1e1a14" stroke-width="6"/>';
    o += '</g></g>';
    // 窗台高光与两侧窗帘（可选）
    if (opt.curtain) {
      var cc = opt.curtain;
      o += '<path d="M ' + (x - 22) + ' ' + (y - 16) + ' L ' + (x + 24) + ' ' + (y - 16) + ' C ' + (x + 14) + ' ' + (y + h * .4) + ' ' + (x + 20) + ' ' + (y + h * .8) + ' ' + (x + 8) + ' ' + (y + h + 10) + ' L ' + (x - 24) + ' ' + (y + h + 10) + ' Z" fill="' + cc + '" stroke="#1b110c" stroke-width="3"/>' +
        '<path d="M ' + (x + w + 22) + ' ' + (y - 16) + ' L ' + (x + w - 24) + ' ' + (y - 16) + ' C ' + (x + w - 14) + ' ' + (y + h * .4) + ' ' + (x + w - 20) + ' ' + (y + h * .8) + ' ' + (x + w - 8) + ' ' + (y + h + 10) + ' L ' + (x + w + 24) + ' ' + (y + h + 10) + ' Z" fill="' + cc + '" stroke="#1b110c" stroke-width="3"/>';
    }
    return o;
  };
  // 挂画（方框 + 主题微缩画：eye/egg/moth/cube/tree/skull/spiral/boat）
  SP.picture = function (cx, cy, w, h, motif, frameCol) {
    var x = cx - w / 2, y = cy - h / 2;
    var o = '<rect x="' + (x + 3) + '" y="' + (y + 5) + '" width="' + w + '" height="' + h + '" fill="#000" opacity=".25"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (frameCol || '#5a3f26') + '" stroke="#17100a" stroke-width="3.5"/><rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" fill="#d8caa6" stroke="#2b2114" stroke-width="2"/>';
    var mx = cx, my = cy;
    if (motif === 'eye') o += '<ellipse cx="' + mx + '" cy="' + my + '" rx="' + (w * .28) + '" ry="' + (h * .18) + '" fill="#efe5cb" stroke="#241a10" stroke-width="3"/><circle cx="' + mx + '" cy="' + my + '" r="' + (h * .13) + '" fill="#1a1410"/>';
    else if (motif === 'egg') o += '<ellipse cx="' + mx + '" cy="' + my + '" rx="' + (w * .2) + '" ry="' + (h * .28) + '" fill="#f3ecda" stroke="#3a2f20" stroke-width="3"/><path d="M ' + (mx - 8) + ' ' + (my - 12) + ' L ' + mx + ' ' + (my + 2) + ' L ' + (mx - 4) + ' ' + (my + 16) + '" stroke="#8a3b2b" stroke-width="2.5" fill="none"/>';
    else if (motif === 'cube') o += Art.cubeSVG(mx, my, Math.min(w, h) * .42, '#eef4f2', false);
    else if (motif === 'skull') o += '<circle cx="' + mx + '" cy="' + (my - 4) + '" r="' + (w * .2) + '" fill="#e5dabd" stroke="#2b2114" stroke-width="3"/><rect x="' + (mx - w * .1) + '" y="' + (my + h * .1) + '" width="' + (w * .2) + '" height="' + (h * .1) + '" fill="#e5dabd" stroke="#2b2114" stroke-width="2"/><circle cx="' + (mx - 6) + '" cy="' + (my - 4) + '" r="4" fill="#1a140d"/><circle cx="' + (mx + 6) + '" cy="' + (my - 4) + '" r="4" fill="#1a140d"/>';
    else if (motif === 'moth') o += '<g fill="#4d3b28" stroke="#1c140c" stroke-width="2"><polygon points="' + mx + ',' + my + ' ' + (mx - 26) + ',' + (my - 20) + ' ' + (mx - 22) + ',' + (my + 16) + '"/><polygon points="' + mx + ',' + my + ' ' + (mx + 26) + ',' + (my - 20) + ' ' + (mx + 22) + ',' + (my + 16) + '"/></g><line x1="' + mx + '" y1="' + (my - 20) + '" x2="' + mx + '" y2="' + (my + 20) + '" stroke="#1c140c" stroke-width="3"/>';
    else if (motif === 'spiral') {
      var d = 'M ' + mx + ' ' + my;
      for (var t = 0; t < 40; t++) { var a = t * 0.45, r = t * 0.9; d += ' L ' + (mx + Math.cos(a) * r).toFixed(1) + ' ' + (my + Math.sin(a) * r).toFixed(1); }
      o += '<path d="' + d + '" fill="none" stroke="#3a2b1a" stroke-width="2.5"/>';
    } else {
      o += '<path d="M ' + (mx - 24) + ' ' + (my + 14) + ' L ' + mx + ' ' + (my - 24) + ' L ' + (mx + 24) + ' ' + (my + 14) + ' Z" fill="#3c5b52" stroke="#1d2d28" stroke-width="2.5"/><circle cx="' + (mx + 14) + '" cy="' + (my - 14) + '" r="7" fill="#c99a4b"/>';
    }
    return o;
  };
  // 书柜/置物架（两层木架放瓶罐/书堆/小盒子）
  SP.shelf = function (x, y, w, kind, seed) {
    var r = rr(seed || 11), h = kind === 'tall' ? 230 : 112;
    var o = '<rect x="' + (x + 4) + '" y="' + (y + 6) + '" width="' + w + '" height="' + h + '" fill="#000" opacity=".2"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#3b2a1b" stroke="#17100a" stroke-width="3.5"/>';
    var tiers = kind === 'tall' ? 3 : 2, th = (h - 16) / tiers;
    var bcols = ['#6e2c22', '#3f5b4c', '#3c4d63', '#7d5a2c', '#5a3d59'];
    for (var t = 0; t < tiers; t++) {
      var ty = y + 8 + t * th, by = ty + th - 6;
      var cx = x + 10;
      while (cx < x + w - 22) {
        var pick = r();
        if (pick < 0.55) {
          // 一排书
          var n = 2 + Math.floor(r() * 3);
          for (var i = 0; i < n && cx < x + w - 18; i++) {
            var bw = 10 + r() * 8, bh = th - 16 - r() * 10;
            o += '<rect x="' + cx.toFixed(1) + '" y="' + (by - bh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="' + bcols[Math.floor(r() * bcols.length)] + '" stroke="#16100a" stroke-width="1.8"/>';
            cx += bw + 1;
          }
          cx += 6;
        } else if (pick < 0.8) {
          // 药瓶
          var bcol = ['#6fb7b2', '#c9624c', '#d8b456', '#8a70b0'][Math.floor(r() * 4)], bh2 = th - 22;
          o += '<rect x="' + (cx + 4) + '" y="' + (by - bh2 - 9) + '" width="9" height="11" fill="#b9d4cc" stroke="#1b2422" stroke-width="1.5"/><path d="M ' + cx + ' ' + by + ' L ' + cx + ' ' + (by - bh2 + 4) + ' Q ' + (cx + 8) + ' ' + (by - bh2 - 3) + ' ' + (cx + 16) + ' ' + (by - bh2 + 4) + ' L ' + (cx + 16) + ' ' + by + ' Z" fill="' + bcol + '" stroke="#1b2422" stroke-width="2"/><rect x="' + (cx + 3) + '" y="' + (by - bh2 * .55) + '" width="10" height="9" fill="#e8dcbc" opacity=".8"/>';
          cx += 25;
        } else {
          // 小盒/罐
          o += '<rect x="' + cx + '" y="' + (by - 24) + '" width="26" height="24" rx="2" fill="#5d4630" stroke="#19120b" stroke-width="2"/><rect x="' + (cx - 2) + '" y="' + (by - 27) + '" width="30" height="5" fill="#7d5e3e" stroke="#19120b" stroke-width="1.5"/>';
          cx += 34;
        }
      }
      o += '<rect x="' + (x - 4) + '" y="' + (by) + '" width="' + (w + 8) + '" height="9" fill="#5a412b" stroke="#1b130b" stroke-width="2.5"/>';
    }
    return o;
  };
  // 抽屉柜/立柜（可画开某格抽屉露出黑洞）
  SP.cabinet = function (x, y, w, h, opt) {
    opt = opt || {}; var o = shadEll(x + w / 2, y + h + 4, w * .55, 8);
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (opt.col || '#523b26') + '" stroke="#19110a" stroke-width="3.5"/>';
    o += '<rect x="' + (x - 6) + '" y="' + (y - 8) + '" width="' + (w + 12) + '" height="10" rx="2" fill="' + (opt.top || '#6b4f33') + '" stroke="#19110a" stroke-width="3"/>';
    var rows = opt.rows || 3, cols = opt.cols || 1, rh = (h - 16) / rows, cw = (w - 16) / cols;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var dx = x + 8 + c * cw, dy = y + 10 + r * rh, open = opt.openRow === r && (opt.openCol === undefined || opt.openCol === c);
      if (open) {
        // 黑洞内腔 + 向外拉出的抽屉盒（左右侧板与带铜拉手的前板）
        o += '<rect x="' + dx + '" y="' + dy + '" width="' + (cw - 8) + '" height="' + (rh - 8) + '" fill="#100b07" stroke="#1b130b" stroke-width="2.5"/>';
        var fy = dy + rh - 14;
        o += '<polygon points="' + dx + ',' + fy + ' ' + (dx + 18) + ',' + (fy + 14) + ' ' + (dx + 18) + ',' + (fy + 42) + ' ' + dx + ',' + (fy + 28) + '" fill="#3d2b1b" stroke="#1b130b" stroke-width="2"/>';
        o += '<polygon points="' + (dx + cw - 8) + ',' + fy + ' ' + (dx + cw + 10) + ',' + (fy + 14) + ' ' + (dx + cw + 10) + ',' + (fy + 42) + ' ' + (dx + cw - 8) + ',' + (fy + 28) + '" fill="#3d2b1b" stroke="#1b130b" stroke-width="2"/>';
        o += '<rect x="' + (dx + 18) + '" y="' + (fy + 14) + '" width="' + (cw - 16) + '" height="30" rx="2" fill="' + (opt.col || '#5d432c') + '" stroke="#1b130b" stroke-width="2.5"/><circle cx="' + (dx + 18 + (cw - 16) / 2) + '" cy="' + (fy + 29) + '" r="5" fill="url(#brassG)" stroke="#1b130b" stroke-width="1.5"/>';
      } else {
        o += '<rect x="' + dx + '" y="' + dy + '" width="' + (cw - 8) + '" height="' + (rh - 8) + '" fill="rgba(0,0,0,.12)" stroke="#2a1d11" stroke-width="2"/><rect x="' + (dx + 6) + '" y="' + (dy + 6) + '" width="' + (cw - 20) + '" height="' + (rh - 20) + '" fill="' + (opt.col || '#523b26') + '" opacity=".45"/>';
        o += '<circle cx="' + (dx + (cw - 8) / 2) + '" cy="' + (dy + (rh - 8) / 2) + '" r="5.5" fill="url(#brassG)" stroke="#1d1409" stroke-width="1.8"/>';
      }
    }
    return o;
  };
  // 长桌/工作台（桌高默认顶面 y=top，四腿到 588）
  SP.table = function (x, w, top, opt) {
    opt = opt || {}; var bot = 588, o = shadEll(x + w / 2, 588, w * .54, 9, .38);
    var col = opt.col || '#5a412a';
    o += '<rect x="' + (x + 14) + '" y="' + (top + 16) + '" width="16" height="' + (bot - top - 16) + '" fill="' + col + '" stroke="#19110a" stroke-width="3"/><rect x="' + (x + w - 30) + '" y="' + (top + 16) + '" width="16" height="' + (bot - top - 16) + '" fill="' + col + '" stroke="#19110a" stroke-width="3"/>';
    if (opt.apron !== false) o += '<rect x="' + (x + 16) + '" y="' + (top + 16) + '" width="' + (w - 32) + '" height="34" fill="#45301e" stroke="#1a120a" stroke-width="3"/>';
    o += '<rect x="' + (x - 8) + '" y="' + top + '" width="' + (w + 16) + '" height="18" rx="2" fill="' + (opt.topCol || '#6f5135') + '" stroke="#19110a" stroke-width="3.5"/><line x1="' + x + '" y1="' + (top + 6) + '" x2="' + (x + w) + '" y2="' + (top + 6) + '" stroke="#9a7850" stroke-width="2" opacity=".5"/>';
    return o;
  };
  // 长椅（锈湖绿绒长椅）
  SP.bench = function (x, w, col) {
    var c = col || '#3f5b46', o = shadEll(x + w / 2, 588, w * .55, 8, .35);
    o += '<rect x="' + (x + 10) + '" y="440" width="' + (w - 20) + '" height="64" rx="10" fill="' + c + '" stroke="#141b15" stroke-width="3.5"/><rect x="' + x + '" y="498" width="' + w + '" height="24" rx="6" fill="' + c + '" stroke="#141b15" stroke-width="3.5"/>';
    o += '<rect x="' + (x + 12) + '" y="522" width="12" height="66" fill="#2c2014" stroke="#120d08" stroke-width="2.5"/><rect x="' + (x + w - 24) + '" y="522" width="12" height="66" fill="#2c2014" stroke="#120d08" stroke-width="2.5"/>';
    for (var k = 1; k < 5; k++) o += '<circle cx="' + (x + w * k / 5) + '" cy="470" r="2.6" fill="#1a241d"/>';
    return o;
  };
  // 烛台/蜡烛组（带火苗与光晕）
  SP.candles = function (x, baseY, n, lit, scale) {
    scale = scale || 1; var o = '<g transform="translate(' + x + ',' + baseY + ') scale(' + scale + ')">';
    if (lit !== false) o += '<circle cx="0" cy="-64" r="70" fill="url(#lampGlow)"/>';
    o += '<path d="M -26 0 L 26 0 L 14 -10 L -14 -10 Z" fill="url(#brassG)" stroke="#1c1409" stroke-width="2.5"/>';
    for (var i = 0; i < n; i++) {
      var cx = (i - (n - 1) / 2) * 20, h = 34 + ((i * 13) % 17);
      o += '<rect x="' + (cx - 6) + '" y="' + (-10 - h) + '" width="12" height="' + h + '" rx="2" fill="#ece0be" stroke="#3b2f1d" stroke-width="2"/><line x1="' + cx + '" y1="' + (-10 - h) + '" x2="' + cx + '" y2="' + (-15 - h) + '" stroke="#1b140b" stroke-width="2"/>';
      if (lit !== false) o += '<path d="M ' + cx + ' ' + (-38 - h) + ' C ' + (cx + 8) + ' ' + (-28 - h) + ' ' + (cx + 6) + ' ' + (-19 - h) + ' ' + cx + ' ' + (-18 - h) + ' C ' + (cx - 6) + ' ' + (-19 - h) + ' ' + (cx - 8) + ' ' + (-28 - h) + ' ' + cx + ' ' + (-38 - h) + ' Z" fill="#ffcc55" stroke="#d86a1e" stroke-width="1.5"/>';
    }
    return o + '</g>';
  };
  // 壁灯（壁挂铜灯带光晕）
  SP.lamp = function (cx, cy, on) {
    var o = '';
    if (on !== false) o += '<circle cx="' + cx + '" cy="' + cy + '" r="95" fill="url(#lampGlow)"/>';
    o += '<rect x="' + (cx - 8) + '" y="' + (cy - 28) + '" width="16" height="50" rx="4" fill="#3a2c19" stroke="#14100a" stroke-width="2.5"/><path d="M ' + (cx - 24) + ' ' + (cy + 18) + ' L ' + (cx + 24) + ' ' + (cy + 18) + ' L ' + (cx + 14) + ' ' + (cy - 14) + ' L ' + (cx - 14) + ' ' + (cy - 14) + ' Z" fill="' + (on !== false ? '#f3cf78' : '#6d634c') + '" stroke="#241a0d" stroke-width="3"/>';
    return o;
  };
  // 盆栽（阔叶/枯枝）
  SP.plant = function (x, potTop, scale, lush) {
    scale = scale || 1; var o = '<g transform="translate(' + x + ',' + potTop + ') scale(' + scale + ')">' + shadEll(0, 6, 36, 7, .3);
    if (lush !== false) {
      o += '<g fill="#446b4c" stroke="#1b2e20" stroke-width="2.5"><path d="M 0 0 C -36 -34 -48 -74 -28 -96 C -12 -74 -4 -38 0 0 Z"/><path d="M 0 0 C 34 -40 50 -78 32 -102 C 14 -78 4 -40 0 0 Z"/><path d="M 0 0 C -12 -52 4 -104 0 -118 C 18 -92 14 -42 0 0 Z" fill="#55855e"/><path d="M 0 0 C -40 -12 -64 -36 -60 -58 C -34 -52 -12 -26 0 0 Z"/></g>';
    } else {
      o += '<path d="M 0 0 C -4 -40 -12 -68 -24 -92 M -8 -48 L 20 -78 M -14 -68 L -36 -74 M 0 -30 L 26 -46" stroke="#3d3020" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }
    o += '<path d="M -26 -10 L 26 -10 L 20 34 L -20 34 Z" fill="#8a4b2c" stroke="#2c180c" stroke-width="3"/><rect x="-30" y="-14" width="60" height="10" rx="2" fill="#a35d38" stroke="#2c180c" stroke-width="2.5"/>';
    return o + '</g>';
  };
  // 管道折线（铜管/铁管）+ 法兰盘
  SP.pipes = function (pts, color, width) {
    color = color || '#6d7c75'; width = width || 14;
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + ' ' + p[0] + ' ' + p[1]; }).join(' ');
    var o = '<path d="' + d + '" fill="none" stroke="#151b18" stroke-width="' + (width + 5) + '" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>';
    for (var i = 1; i < pts.length - 1; i++) o += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + (width * .68) + '" fill="' + color + '" stroke="#151b18" stroke-width="3"/>';
    return o;
  };
  // 阀轮
  SP.valve = function (cx, cy, r, col) {
    r = r || 24; var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#18110a" stroke-width="8"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (col || '#a8422e') + '" stroke-width="5"/>';
    for (var i = 0; i < 4; i++) o += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(i * Math.PI / 2) * r) + '" y2="' + (cy + Math.sin(i * Math.PI / 2) * r) + '" stroke="' + (col || '#a8422e') + '" stroke-width="4"/>';
    return o + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#d8b46a" stroke="#18110a" stroke-width="2"/>';
  };
  // 挂钟（带钟摆）
  SP.clock = function (cx, cy, hour, minute) {
    var o = '<rect x="' + (cx - 38) + '" y="' + (cy - 20) + '" width="76" height="170" rx="6" fill="#4b3521" stroke="#19110a" stroke-width="3.5"/>';
    o += '<rect x="' + (cx - 26) + '" y="' + (cy + 62) + '" width="52" height="70" fill="#22180e" stroke="#19110a" stroke-width="2.5"/>';
    o += '<g><animateTransform attributeName="transform" type="rotate" values="-8 ' + cx + ' ' + (cy + 62) + ';8 ' + cx + ' ' + (cy + 62) + ';-8 ' + cx + ' ' + (cy + 62) + '" dur="2s" repeatCount="indefinite"/><line x1="' + cx + '" y1="' + (cy + 62) + '" x2="' + cx + '" y2="' + (cy + 112) + '" stroke="#c99a4b" stroke-width="4"/><circle cx="' + cx + '" cy="' + (cy + 114) + '" r="11" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/></g>';
    o += Art.clockFace(cx, cy + 26, 32, hour || 3, minute || 0);
    return o;
  };
  // 地毯/椭圆仪式毯（画在地板 y≈618 的装饰，不是热点也行）
  SP.rug = function (cx, cy, rx, ry, col) {
    var o = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (col || '#6d2b22') + '" stroke="#1b110c" stroke-width="3"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx * .82) + '" ry="' + (ry * .76) + '" fill="none" stroke="#c99a4b" stroke-width="2" opacity=".55"/>';
    return o;
  };
  // 金属鸟笼（悬吊或落地）
  SP.cage = function (cx, topY, w, h, bird) {
    var x = cx - w / 2, o = '<line x1="' + cx + '" y1="' + (topY - 34) + '" x2="' + cx + '" y2="' + topY + '" stroke="#1d1a14" stroke-width="3"/><ellipse cx="' + cx + '" cy="' + topY + '" rx="' + (w / 2) + '" ry="16" fill="none" stroke="#c99a4b" stroke-width="4"/>';
    o += '<rect x="' + x + '" y="' + topY + '" width="' + w + '" height="' + h + '" fill="rgba(30,40,38,.18)" stroke="#c99a4b" stroke-width="3.5"/><rect x="' + (x - 5) + '" y="' + (topY + h - 10) + '" width="' + (w + 10) + '" height="14" rx="3" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/>';
    for (var b = 1; b < 8; b++) o += '<line x1="' + (x + w * b / 8) + '" y1="' + (topY + 4) + '" x2="' + (x + w * b / 8) + '" y2="' + (topY + h - 10) + '" stroke="#b88c42" stroke-width="2.5"/>';
    if (bird) o += '<g fill="#ece7d8" stroke="#2b261c" stroke-width="2"><ellipse cx="' + cx + '" cy="' + (topY + h - 30) + '" rx="18" ry="12"/><circle cx="' + (cx + 14) + '" cy="' + (topY + h - 42) + '" r="9"/><polygon points="' + (cx + 22) + ',' + (topY + h - 43) + ' ' + (cx + 30) + ',' + (topY + h - 40) + ' ' + (cx + 22) + ',' + (topY + h - 38) + '" fill="#d8a43b"/></g>';
    return o;
  };
  // 标本罐（玻璃圆柱内泡异物）
  SP.jar = function (cx, baseY, w, h, contentCol, liquidCol) {
    var x = cx - w / 2, y = baseY - h, o = shadEll(cx, baseY + 2, w * .6, 5, .3);
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#9cc4bd" opacity=".28"/>';
    o += '<rect x="' + (x + 4) + '" y="' + (y + 12) + '" width="' + (w - 8) + '" height="' + (h - 14) + '" rx="5" fill="' + (liquidCol || '#6fb7ab') + '" opacity=".35"/>';
    o += '<ellipse cx="' + cx + '" cy="' + (y + h * .58) + '" rx="' + (w * .26) + '" ry="' + (h * .22) + '" fill="' + (contentCol || '#d8ccb0') + '" stroke="#2b2418" stroke-width="2" opacity=".85"/>';
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="none" stroke="#222b28" stroke-width="3"/><rect x="' + (x - 2) + '" y="' + (y - 8) + '" width="' + (w + 4) + '" height="12" rx="3" fill="#4b3a28" stroke="#19120a" stroke-width="2.5"/><line x1="' + (x + 7) + '" y1="' + (y + 14) + '" x2="' + (x + 7) + '" y2="' + (y + h - 12) + '" stroke="#fff" stroke-width="3" opacity=".32"/>';
    return o;
  };
  // 石柱/拱柱（古典或修道院）
  SP.pillar = function (x, topY, w, botY, col) {
    botY = botY || 588; col = col || '#6a7067';
    var o = '<rect x="' + (x + 6) + '" y="' + topY + '" width="' + w + '" height="' + (botY - topY) + '" fill="' + col + '" stroke="#1c201c" stroke-width="3"/>';
    o += '<rect x="' + (x + 12) + '" y="' + topY + '" width="' + (w * .22) + '" height="' + (botY - topY) + '" fill="#000" opacity=".14"/>';
    o += '<rect x="' + (x - 8) + '" y="' + (topY - 14) + '" width="' + (w + 16) + '" height="18" fill="' + col + '" stroke="#1c201c" stroke-width="3"/><rect x="' + (x - 10) + '" y="' + (botY - 22) + '" width="' + (w + 20) + '" height="22" fill="' + col + '" stroke="#1c201c" stroke-width="3"/>';
    for (var y = topY + 60; y < botY - 30; y += 72) o += '<line x1="' + (x + 8) + '" y1="' + y + '" x2="' + (x + w - 4) + '" y2="' + (y - 4) + '" stroke="#2d332d" stroke-width="1.6" opacity=".5"/>';
    return o;
  };
  // 蛛网（角落装饰）
  SP.web = function (cx, cy, r, flip) {
    var s = flip ? -1 : 1, o = '<g stroke="#e6e0d0" stroke-width="1.2" opacity=".32" fill="none"><path d="M ' + cx + ' ' + cy + ' L ' + (cx + s * r) + ' ' + cy + ' M ' + cx + ' ' + cy + ' L ' + (cx + s * r * .7) + ' ' + (cy + r * .7) + ' M ' + cx + ' ' + cy + ' L ' + cx + ' ' + (cy + r) + '"/>';
    for (var k = 1; k <= 3; k++) { var rr2 = r * k / 3.5; o += '<path d="M ' + (cx + s * rr2) + ' ' + cy + ' Q ' + (cx + s * rr2 * .7) + ' ' + (cy + rr2 * .2) + ' ' + (cx + s * rr2 * .72) + ' ' + (cy + rr2 * .72) + ' Q ' + (cx + s * rr2 * .2) + ' ' + (cy + rr2 * .7) + ' ' + cx + ' ' + (cy + rr2) + '"/>'; }
    return o + '</g>';
  };
  // 红毯（剧院舞台垂幔或门厅红帘，open 0..1 表示向两边拉开的程度）
  SP.curtain = function (x, y, w, h, col, openRatio) {
    col = col || '#8a241a'; openRatio = openRatio === undefined ? 0.12 : openRatio;
    var panelW = w * (1 - openRatio) * 0.5, o = '<rect x="' + (x - 10) + '" y="' + y + '" width="' + (w + 20) + '" height="30" fill="' + col + '" stroke="#2a0d09" stroke-width="3.5"/><rect x="' + (x - 10) + '" y="' + (y + 28) + '" width="' + (w + 20) + '" height="6" fill="#c99a4b"/>';
    for (var side = 0; side < 2; side++) {
      var px = side === 0 ? x : x + w - panelW;
      o += '<path d="M ' + px + ' ' + (y + 34) + ' L ' + (px + panelW) + ' ' + (y + 34) + ' C ' + (px + panelW * (side === 0 ? .85 : .15)) + ' ' + (y + h * .55) + ' ' + (px + panelW * (side === 0 ? 1.05 : -.05)) + ' ' + (y + h * .85) + ' ' + (px + panelW * .92) + ' ' + (y + h) + ' L ' + (px + panelW * .06) + ' ' + (y + h) + ' Z" fill="' + col + '" stroke="#260c08" stroke-width="3.5"/>';
      for (var k = 1; k <= 4; k++) {
        var lx = px + panelW * k / 5;
        o += '<path d="M ' + lx + ' ' + (y + 36) + ' C ' + (lx + (side === 0 ? 8 : -8)) + ' ' + (y + h * .4) + ' ' + (lx + (side === 0 ? 18 : -18)) + ' ' + (y + h * .75) + ' ' + (lx + (side === 0 ? 10 : -10)) + ' ' + (y + h - 4) + '" stroke="rgba(0,0,0,.28)" stroke-width="5" fill="none"/>';
      }
    }
    return o;
  };
  // 箱子/木箱
  SP.crate = function (x, y, w, h) {
    var o = shadEll(x + w / 2, y + h + 3, w * .55, 6, .3) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#6b4e31" stroke="#1d140b" stroke-width="3"/><line x1="' + x + '" y1="' + y + '" x2="' + (x + w) + '" y2="' + (y + h) + '" stroke="#3b2917" stroke-width="5"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" fill="none" stroke="#3b2917" stroke-width="2.5"/>';
    return o;
  };
  // 铁桶
  SP.barrel = function (x, y, w, h) {
    var o = shadEll(x + w / 2, y + h + 3, w * .6, 6, .3) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#5d452c" stroke="#1b120a" stroke-width="3"/>';
    o += '<rect x="' + (x - 2) + '" y="' + (y + 14) + '" width="' + (w + 4) + '" height="7" fill="#3a3f3e" stroke="#141716" stroke-width="1.5"/><rect x="' + (x - 2) + '" y="' + (y + h - 22) + '" width="' + (w + 4) + '" height="7" fill="#3a3f3e" stroke="#141716" stroke-width="1.5"/>';
    return o;
  };
  // 桌面小瓶/试剂组（装饰排）
  SP.bottles = function (x, baseY, cols) {
    cols = cols || ['#6fb7b2', '#c94b38', '#e0b848']; var o = '';
    for (var i = 0; i < cols.length; i++) {
      var bx = x + i * 30, h = 34 + (i % 3) * 8;
      o += '<rect x="' + (bx + 8) + '" y="' + (baseY - h - 10) + '" width="8" height="12" fill="#d8e8e2" stroke="#1d2624" stroke-width="2"/><path d="M ' + bx + ' ' + baseY + ' L ' + bx + ' ' + (baseY - h + 6) + ' L ' + (bx + 12) + ' ' + (baseY - h - 2) + ' L ' + (bx + 24) + ' ' + (baseY - h + 6) + ' L ' + (bx + 24) + ' ' + baseY + ' Z" fill="' + cols[i] + '" stroke="#1d2624" stroke-width="2.5"/><line x1="' + (bx + 4) + '" y1="' + (baseY - h + 10) + '" x2="' + (bx + 4) + '" y2="' + (baseY - 4) + '" stroke="#fff" stroke-width="2.5" opacity=".4"/>';
    }
    return o;
  };
  // 圆顶/圆形机关台座（放置 Plib 机关面板的物理载体：铜框斜面台）
  SP.puzzleStand = function (cx, topY, w, h, accent, glowOn) {
    accent = accent || '#c99a4b'; var x = cx - w / 2, o = shadEll(cx, topY + h + 4, w * .52, 7, .35);
    if (glowOn) o += '<ellipse cx="' + cx + '" cy="' + (topY + 30) + '" rx="' + (w * .7) + '" ry="60" fill="' + accent + '" opacity=".16" filter="url(#blur14)"/>';
    o += '<polygon points="' + x + ',' + (topY + 38) + ' ' + (x + w) + ',' + (topY + 38) + ' ' + (x + w - 14) + ',' + topY + ' ' + (x + 14) + ',' + topY + '" fill="#39463f" stroke="#141a17" stroke-width="3.5"/>';
    o += '<rect x="' + (x + 10) + '" y="' + (topY + 38) + '" width="' + (w - 20) + '" height="' + (h - 38) + '" fill="#2c3732" stroke="#141a17" stroke-width="3.5"/>';
    // 正面铜框嵌板与神秘齿轮/四相徽章（纯装饰纹样，点击打开机关）
    var ix = x + 26, iy = topY + 56, iw = w - 52, ih = h - 78, fcx = cx, fcy = iy + ih * 0.44;
    o += '<rect x="' + ix + '" y="' + iy + '" width="' + iw + '" height="' + ih + '" rx="6" fill="#22302b" stroke="#8c6b35" stroke-width="2.5"/><rect x="' + (ix + 6) + '" y="' + (iy + 6) + '" width="' + (iw - 12) + '" height="' + (ih - 12) + '" rx="4" fill="none" stroke="#5d4b2b" stroke-width="1.5"/>';
    o += '<circle cx="' + fcx + '" cy="' + fcy + '" r="' + Math.min(iw, ih) * 0.3 + '" fill="#18221e" stroke="' + accent + '" stroke-width="3"/><circle cx="' + fcx + '" cy="' + fcy + '" r="' + Math.min(iw, ih) * 0.19 + '" fill="none" stroke="' + accent + '" stroke-width="1.8" stroke-dasharray="4 3"/>' + Art.cubeSVG(fcx, fcy, Math.min(iw, ih) * 0.2, accent, false);
    o += '<circle cx="' + (ix + 10) + '" cy="' + (iy + 10) + '" r="2.5" fill="#c99a4b"/><circle cx="' + (ix + iw - 10) + '" cy="' + (iy + 10) + '" r="2.5" fill="#c99a4b"/><circle cx="' + (ix + 10) + '" cy="' + (iy + ih - 10) + '" r="2.5" fill="#c99a4b"/><circle cx="' + (ix + iw - 10) + '" cy="' + (iy + ih - 10) + '" r="2.5" fill="#c99a4b"/>';
    // 台面上的迷你仪表符号（装饰性，纯几何）
    o += '<circle cx="' + (cx - w * .22) + '" cy="' + (topY + 19) + '" r="9" fill="' + accent + '" opacity=".85" stroke="#161c18" stroke-width="2"/><circle cx="' + (cx + w * .22) + '" cy="' + (topY + 19) + '" r="9" fill="' + accent + '" opacity=".55" stroke="#161c18" stroke-width="2"/><rect x="' + (cx - 24) + '" y="' + (topY + 13) + '" width="48" height="12" rx="3" fill="#18211d" stroke="' + accent + '" stroke-width="1.8"/>';
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
