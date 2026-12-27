/* 四相引擎 · 通用 UI 层（浏览器运行；所有房间/道具/结局细节均由 game-data / game-art 注入） */
(function () {
  'use strict';
  var RL = window.RL, Art = window.Art, Plib = window.Plib;
  var SAVE_KEY = RL.SAVE_KEY || ('quad_save_' + (RL.GAME_ID || 'x'));

  var state = null, selected = null, busy = false, inGame = false;
  var modalCtl = null, dlg = null, cine = null, hintCache = null;
  var sweepNotice = '', sweepTimer = null, modalTimers = [];
  var dlgTimer = null, dlgHover = false, cineTimer = null, cineHover = false;

  var $ = function (id) { return document.getElementById(id); };
  var stage, dlgEl, inventoryEl, invInfo, modalLayer, fade, cinema, titleScreen, gameEl, roomName, lensOverlay;
  var turnLeftEl, turnRightEl;

  function show(el) { if (el) el.classList.remove('hidden'); }
  function hide(el) { if (el) el.classList.add('hidden'); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function clearModalTimers() { modalTimers.forEach(function (t) { clearTimeout(t); }); modalTimers = []; }
  RL._clearModalTimers = clearModalTimers;
  RL._addModalTimer = function (t) { modalTimers.push(t); return t; };

  // ---------------- 存档 ----------------
  function save() { if (!state || !inGame) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  function normalizeState(s) {
    if (!s || s.v !== 1 || !s.flags || !s.pz || !RL.VIEWS[s.view]) return null;
    s.scene = RL.VIEWS[s.view].room;
    if (!Array.isArray(s.inventory)) s.inventory = [];
    var seen = {}, inv = [];
    s.inventory.forEach(function (id) { if (RL.ITEMS[id] && !seen[id]) { seen[id] = true; inv.push(id); } });
    s.inventory = inv;
    if (!Array.isArray(s.notes)) s.notes = [];
    if (!Array.isArray(s.pages)) s.pages = [];
    if (typeof s.hintsUsed !== 'number') s.hintsUsed = 0;
    if (typeof s.elapsed !== 'number') s.elapsed = 0;
    if (typeof s.lensOn !== 'boolean') s.lensOn = false;
    if (!s.loot || typeof s.loot !== 'object') s.loot = {};
    if (s.closeUp && (!RL.ZOOMABLE || !RL.ZOOMABLE[s.closeUp])) s.closeUp = null;
    if (typeof s.closeUp === 'undefined') s.closeUp = null;
    s.invCollapsed = !!s.invCollapsed;
    if (RL.EXTRA_NORMALIZE) RL.EXTRA_NORMALIZE(s);
    RL.sweepTools(s);
    return s;
  }
  function loadSave() { try { var r = localStorage.getItem(SAVE_KEY); return r ? normalizeState(JSON.parse(r)) : null; } catch (e) { return null; } }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } }
  function getMeta() {
    try { return JSON.parse(localStorage.getItem('lake_four_phases_meta') || '{}') || {}; } catch (e) { return {}; }
  }
  function writeMeta(fn) {
    try { var m = getMeta(); fn(m); localStorage.setItem('lake_four_phases_meta', JSON.stringify(m)); } catch (e) { /* file:// 受限忽略 */ }
  }
  RL._getMeta = getMeta; RL._writeMeta = writeMeta;

  setInterval(function () {
    if (state && inGame && !document.hidden && !(cine && cine.phase === 'final')) {
      state.elapsed = (state.elapsed || 0) + 1;
      if (state.elapsed % 15 === 0) save();
    }
  }, 1000);

  // ---------------- 渲染 ----------------
  function viewOf() {
    if (!state) return null;
    var v = RL.VIEWS[state.view];
    if (!v) { state.view = RL.VIEW_DEFAULT[state.scene] || Object.keys(RL.VIEWS)[0]; v = RL.VIEWS[state.view]; }
    state.scene = v.room;
    return v;
  }
  function isVertInv() { return !!(RL.UI_CFG && RL.UI_CFG.verticalInventory); }
  function renderTurnButtons() {
    var v = viewOf(); if (!v) return;
    if (state.closeUp) { turnLeftEl.classList.add('hidden'); turnRightEl.classList.add('hidden'); return; }
    turnLeftEl.classList.toggle('hidden', !v.left || !RL.VIEWS[v.left]);
    turnRightEl.classList.toggle('hidden', !v.right || !RL.VIEWS[v.right]);
  }
  function compassSVG(v) {
    var dirs = ['n', 'e', 's', 'w'], pos = { n: [12, 4], e: [20, 12], s: [12, 20], w: [4, 12] };
    var s = '<svg viewBox="0 0 24 24" width="24" height="24" style="margin-left:10px;vertical-align:middle;display:inline-block">';
    if (v.roomDot) s += '<circle cx="22" cy="2" r="3.2" fill="' + v.roomDot + '"/>';
    dirs.forEach(function (d) {
      var p = pos[d], on = v.dir === d;
      s += '<rect x="' + (p[0] - 3.2) + '" y="' + (p[1] - 3.2) + '" width="6.4" height="6.4" rx="1.2" fill="' + (on ? '#ffd966' : '#26312b') + '" stroke="' + (on ? '#fff2bc' : '#7d8c80') + '" stroke-width="1.2"/>';
    });
    return s + '</svg>';
  }
  function renderTopbar() {
    var v = viewOf();
    if (state.closeUp && RL.ZOOMABLE && RL.ZOOMABLE[state.closeUp]) { roomName.textContent = RL.ZOOMABLE[state.closeUp].label || (v ? v.title : ''); return; }
    if (RL.UI_CFG && RL.UI_CFG.compass) roomName.innerHTML = '<span>' + esc(v ? v.title : '') + '</span>' + (v ? compassSVG(v) : '');
    else roomName.textContent = v ? v.title : '';
  }
  function renderLens() {
    var perm = RL.LENS_ITEM;
    var hasLens = !!(perm && state && (RL.has(state, perm) || state.flags.lensUnlocked));
    $('btn-lens').classList.toggle('hidden', !hasLens);
    $('btn-lens').classList.toggle('btn-lens-on', hasLens && !!state.lensOn);
    lensOverlay.classList.toggle('hidden', !(state && state.lensOn && inGame));
  }
  function renderScene() {
    viewOf();
    var cuBack = $('cu-back');
    if (state.closeUp && Art.closeUpScene) { stage.innerHTML = Art.closeUpScene(state, state.closeUp); show(cuBack); }
    else { stage.innerHTML = Art.scene(state.view, state); hide(cuBack); }
  }
  function foldBtnSVG(collapsed) {
    // 向左箭头为主造型：收拢态左箭头贴近一竖条；展开态左箭头指向栏框、右侧多画一条虚竖条表示多列
    var bars = collapsed ? '<line x1="46" y1="10" x2="46" y2="42" stroke="#b89a52" stroke-width="2" stroke-dasharray="3 3"/>' : '<line x1="40" y1="10" x2="40" y2="42" stroke="#b89a52" stroke-width="2"/><line x1="48" y1="10" x2="48" y2="42" stroke="#6d5b38" stroke-width="2"/>';
    return '<svg viewBox="0 0 56 52" xmlns="http://www.w3.org/2000/svg"><path d="M 6 26 L 24 11 L 24 20 L 37 20 L 37 32 L 24 32 L 24 41 Z" fill="#ffe08a" stroke="#1d1407" stroke-width="2.2" stroke-linejoin="round"/>' + bars + '</svg>';
  }
  function renderFoldBtn() {
    var fb = $('inv-fold');
    if (!fb) return;
    if (!isVertInv() || !state || !inGame) { fb.classList.add('hidden'); return; }
    fb.classList.remove('hidden');
    var perCol = RL.UI_CFG.invPerCol || 6;
    var hiddenN = state.invCollapsed ? Math.max(0, state.inventory.length - perCol) : 0;
    fb.innerHTML = foldBtnSVG(!!state.invCollapsed) + (hiddenN > 0 ? '<span class="inv-fold-badge">+' + hiddenN + '</span>' : '');
    fb.setAttribute('data-collapsed', state.invCollapsed ? '1' : '0');
  }
  function renderInventory() {
    if (selected && !RL.has(state, selected)) selected = null;
    var html = '';
    if (isVertInv()) {
      var perCol = RL.UI_CFG.invPerCol || 6, cols = [];
      for (var i = 0; i < state.inventory.length; i += perCol) cols.push(state.inventory.slice(i, i + perCol));
      if (state.invCollapsed) {
        if (state.inventory.length > perCol && cols.length) cols = [cols[0]];
        else if (state.inventory.length <= perCol) cols = []; // 一列以内时再折一下，把整个条收起来
      }
      cols.forEach(function (colItems) {
        html += '<div class="inv-col">';
        colItems.forEach(function (id) {
          var it = RL.ITEMS[id]; if (!it) return;
          html += '<div class="inv-slot' + (selected === id ? ' selected' : '') + '" data-item="' + id + '">' + Art.itemIcon(id) + '<span class="inv-label">' + esc(it.short || it.name) + '</span></div>';
        });
        html += '</div>';
      });
      inventoryEl.classList.toggle('inv-empty-box', html === '');
    } else {
      inventoryEl.classList.remove('inv-empty-box');
      state.inventory.forEach(function (id) {
        var it = RL.ITEMS[id]; if (!it) return;
        html += '<div class="inv-slot' + (selected === id ? ' selected' : '') + '" data-item="' + id + '">' + Art.itemIcon(id) + '<span class="inv-label">' + esc(it.short || it.name) + '</span></div>';
      });
    }
    inventoryEl.innerHTML = html;
    renderFoldBtn();
    updateInvInfo();
  }
  function updateInvInfo() {
    if (selected && RL.ITEMS[selected]) { invInfo.textContent = RL.ITEMS[selected].name + '：' + (RL.ITEMS[selected].desc || ''); invInfo.style.color = '#ffd98a'; }
    else if (sweepNotice) { invInfo.textContent = sweepNotice; invInfo.style.color = '#9fe3b4'; }
    else { invInfo.textContent = ''; }
  }
  function renderAll() {
    if (!state) return;
    if (state._swept && state._swept.length) {
      sweepNotice = '已收起：' + state._swept.map(function (id) { return RL.ITEMS[id] ? (RL.ITEMS[id].short || id) : id; }).join('、');
      clearTimeout(sweepTimer);
      sweepTimer = setTimeout(function () { sweepNotice = ''; if (state && !modalCtl) updateInvInfo(); }, 4500);
      state._swept = [];
    }
    renderTurnButtons(); renderTopbar(); renderLens(); renderScene(); renderInventory();
  }
  function turnView(dir) {
    if (!state || busy || modalCtl || cine || !inGame || state.closeUp) return;
    var v = viewOf(); if (!v) return;
    var target = dir < 0 ? v.left : v.right;
    if (!target || !RL.VIEWS[target]) return;
    state.view = target; state.scene = RL.VIEWS[target].room;
    save(); renderAll();
    stage.classList.remove('turn-l', 'turn-r'); void stage.offsetWidth; stage.classList.add(dir < 0 ? 'turn-l' : 'turn-r');
    setTimeout(function () { stage.classList.remove('turn-l', 'turn-r'); }, 280);
  }

  // ---------------- 字幕（顶部、非阻塞、自动推进、悬停暂停、点击快进） ----------------
  var WHO_NAMES = RL.WHO_NAMES || { npc: 'npc', you: '我', hint: '提示', doc: '医师' };
  function clearDlgTimer() { if (dlgTimer) { clearTimeout(dlgTimer); dlgTimer = null; } }
  function scheduleDlg() {
    clearDlgTimer();
    if (!dlg || dlgHover) return;
    var line = dlg.lines[dlg.idx], len = line && line.text ? line.text.length : 10;
    var dur = line && line.who === 'pickup' ? 4600 : Math.max(1600, Math.min(6000, 1100 + len * 95));
    dlgTimer = setTimeout(advanceDialogue, dur);
  }
  function flushDialogue() { clearDlgTimer(); dlg = null; hide(dlgEl); }
  function showDialogue(lines) {
    clearDlgTimer();
    if (!lines || !lines.length) return;
    dlg = { lines: lines, idx: 0 };
    show(dlgEl); renderDlgLine();
  }
  function renderDlgLine() {
    if (!dlg) return;
    var line = dlg.lines[dlg.idx] || { who: 'narr', text: '' }, whoEl = $('dlg-who'), textEl = $('dlg-text');
    if (line.who === 'pickup') {
      whoEl.style.display = 'none'; textEl.className = '';
      textEl.style.display = 'flex'; textEl.style.alignItems = 'center'; textEl.style.justifyContent = 'center';
      textEl.innerHTML = '<span class="dlg-pick-ic">' + Art.itemIcon(line.item) + '</span><span>' + esc(line.text) + '</span>';
    } else {
      textEl.style.display = ''; textEl.style.alignItems = ''; textEl.style.justifyContent = '';
      if (line.who && WHO_NAMES[line.who]) { whoEl.textContent = WHO_NAMES[line.who]; whoEl.className = 'who-' + line.who; whoEl.style.display = ''; }
      else whoEl.style.display = 'none';
      textEl.textContent = line.text;
      textEl.className = line.who === 'narr' || !line.who ? 'narr' : '';
    }
    scheduleDlg();
  }
  function advanceDialogue() {
    if (!dlg) return;
    dlg.idx++;
    if (dlg.idx >= dlg.lines.length) { clearDlgTimer(); dlg = null; hide(dlgEl); }
    else renderDlgLine();
  }
  function fadeTransition(mid, cb) {
    fade.classList.add('active');
    setTimeout(function () {
      try { if (mid) mid(); } finally { setTimeout(function () { fade.classList.remove('active'); if (cb) cb(); }, 260); }
    }, 240);
  }

  // ---------------- 事件队列 ----------------
  function mergeSays(events) {
    var out = [];
    (events || []).forEach(function (e) {
      if (!e) return;
      if (e.t === 'say' && out.length && out[out.length - 1].t === 'say') out[out.length - 1].lines = out[out.length - 1].lines.concat(e.lines || []);
      else out.push(e);
    });
    return out;
  }
  function startEvents(events, done) {
    var list = mergeSays(events), i = 0;
    busy = true;
    function next() {
      if (i >= list.length) { busy = false; save(); renderAll(); if (done) done(); return; }
      var e = list[i++];
      if (e.t === 'say') { showDialogue(e.lines); next(); }
      else if (e.t === 'goto') {
        busy = true;
        fadeTransition(function () {
          state.scene = e.scene; state.view = (e.view && RL.VIEWS[e.view]) ? e.view : RL.VIEW_DEFAULT[e.scene];
          renderAll(); save();
        }, next);
      } else if (e.t === 'closeup') {
        if (e.id && RL.ZOOMABLE && RL.ZOOMABLE[e.id]) { state.closeUp = e.id; cancelCuHold(false); renderAll(); save(); }
        next();
      }
      else if (e.t === 'modal') { flushDialogue(); busy = true; openModal(e.id, e.key, next); }
      else if (e.t === 'ending') {
        busy = false; flushDialogue(); closeModalImmediate(); hide(gameEl);
        if (RL.ON_ENDING) RL.ON_ENDING(state, e.which);
        save(); playEnding(e.which);
      } else next();
    }
    next();
  }

  // ---------------- 弹窗 ----------------
  function closeModalImmediate() {
    clearModalTimers();
    if (modalCtl && Art.modalHooks && Art.modalHooks[modalCtl.id] && Art.modalHooks[modalCtl.id].close) Art.modalHooks[modalCtl.id].close();
    modalCtl = null;
    if (modalLayer) { modalLayer.classList.add('hidden'); modalLayer.innerHTML = ''; }
  }
  function closeModalGeneric() {
    if (!modalCtl) return;
    var done = modalCtl.onClose, fromTitle = modalCtl.fromTitle;
    closeModalImmediate();
    if (fromTitle) { if (!inGame) state = null; return; }
    if (done) done();
    else { busy = false; save(); renderAll(); }
  }
  function closeModalWithEvents(events, doneOverride) {
    var outer = doneOverride !== undefined ? doneOverride : (modalCtl ? modalCtl.onClose : null);
    closeModalImmediate();
    startEvents(events || [], function () { if (outer) outer(); });
  }
  function openModal(id, key, onClose) {
    closeModalImmediate();
    modalCtl = { id: id, key: key || '', onClose: onClose || null, sel: null, hintTier: 0, msg: '', msgBad: false, confirmRestart: false, tab: 'notes', extra: {} };
    if (id === 'dlock') { modalCtl.which = key || Object.keys(RL.DLOCKS)[0]; var dc = RL.DLOCKS[modalCtl.which]; modalCtl.digits = (dc.initDigits || new Array(dc.len).fill(0)).slice(); }
    if (id === 'slock') {
      modalCtl.which = key || Object.keys(RL.SLOCKS)[0]; var sc = RL.SLOCKS[modalCtl.which];
      modalCtl.values = (sc.initVals || sc.symbols.slice(0, 1).concat(new Array(Math.max(0, sc.answer.length - 1)).fill(sc.symbols[0]))).slice(0, sc.answer.length);
      while (modalCtl.values.length < sc.answer.length) modalCtl.values.push(sc.symbols[0]);
    }
    if (Plib.defs[id]) Plib.init(id, state);
    flushDialogue();
    refreshModal(true);
    if (Art.modalHooks && Art.modalHooks[id] && Art.modalHooks[id].open) Art.modalHooks[id].open();
  }

  function refreshModal(initial) {
    if (!modalCtl) return;
    if (inventoryEl && state) renderInventory();
    var out;
    if (modalCtl.id === 'journal') out = journalModalOut();
    else if (modalCtl.id === 'hintView') out = hintModalOut();
    else out = RL.modalHTML(modalCtl.id, modalCtl.key, state, modalCtl);
    var inner = '<button class="modal-close" data-close-modal="1" aria-label="关闭">×</button><div class="modal-title">' + esc(out.title || '') + '</div>' + (out.sub ? '<div class="modal-sub">' + esc(out.sub) + '</div>' : '') + out.html;
    var existing = modalLayer.querySelector('.modal-card');
    if (!initial && existing) {
      var sc = existing.scrollTop;
      existing.className = 'modal-card modal-' + modalCtl.id + ' no-anim';
      existing.setAttribute('data-modal-id', modalCtl.id);
      existing.innerHTML = inner;
      existing.scrollTop = sc;
    } else {
      modalLayer.innerHTML = '<div class="modal-card modal-' + modalCtl.id + '" data-modal-id="' + modalCtl.id + '">' + inner + '</div>';
    }
    modalLayer.classList.remove('hidden');
  }
  function shakeCard() {
    // 只做红框光晕反馈，绝不位移弹窗、绝不删除 no-anim（避免结束后重播 popIn 缩放）
    var c = modalLayer.querySelector('.modal-card');
    if (!c) return;
    c.classList.add('no-anim');
    c.classList.remove('shake-flash'); void c.offsetWidth; c.classList.add('shake-flash');
    setTimeout(function () { try { c.classList.remove('shake-flash'); } catch (e) {} }, 320);
  }

  // ---------------- 笔记（极简图标版） ----------------
  function pageIconsHTML(p) {
    if (p.iconsHTML) return '<div class="page-icon-row">' + p.iconsHTML() + '</div>';
    return '';
  }
  function journalModalOut() {
    var s = state, t = s.elapsed || 0, mm = Math.floor(t / 60), ss = t % 60;
    var obj = '<div class="journal-objective">' + esc(RL.getObjective(s)) + '</div>';
    var tabs = '<div class="journal-tabs">' +
      '<button class="journal-tab' + (modalCtl.tab === 'notes' ? ' active' : '') + '" data-jtab="notes">线索 ' + s.notes.length + '</button>' +
      '<button class="journal-tab' + (modalCtl.tab === 'pages' ? ' active' : '') + '" data-jtab="pages">残页 ' + s.pages.length + '/' + RL.pageTotal() + '</button></div>';
    var body = '<div class="journal-notes">';
    if (modalCtl.tab === 'pages') {
      if (s.pages.length >= RL.pageTotal() && RL.pageMergeHTML) body += '<div class="handout-merge page-icon-row">' + RL.pageMergeHTML(s) + '</div>';
      s.pages.slice().sort(function (a, b) { return a - b; }).forEach(function (n) {
        var p = RL.PAGES[n]; if (!p) return;
        body += '<div class="page-card"><h4>' + esc(p.title) + '</h4>' + pageIconsHTML(p) + (p.text ? '<p>' + esc(p.text) + '</p>' : '') + '</div>';
      });
      if (!s.pages.length) body += '<div class="note-item"><p>——</p></div>';
    } else {
      if (s.notes.length) s.notes.slice().reverse().forEach(function (n) { body += '<div class="note-item"><h4>' + esc(n.title) + '</h4><p>' + esc(n.text) + '</p></div>'; });
      else body += '<div class="note-item"><p>——</p></div>';
    }
    body += '</div>';
    var foot = '<div class="journal-foot"><button class="btn btn-small btn-danger" data-journal-restart="1">' + (modalCtl.confirmRestart ? '确认重开？' : '重开') + '</button><button class="btn btn-primary" data-close-modal="1">合上</button></div>';
    return { title: '笔记', sub: '', html: '<div class="journal">' + obj + '<div class="journal-meta" style="margin-bottom:4px">' + mm + ':' + (ss < 10 ? '0' : '') + ss + '</div>' + tabs + body + foot + '</div>' };
  }

  // ---------------- 分级提示（独立提示页，可回到原机关） ----------------
  function openHintModal() {
    var base = RL.getHint(state, 1);
    var tier = (hintCache && hintCache.base === base) ? ((hintCache.tier % 3) + 1) : 1;
    hintCache = { base: base, tier: tier };
    state.hintsUsed = (state.hintsUsed || 0) + 1;
    save();
    modalCtl = { id: 'hintView', key: '', tier: tier, onClose: null };
    refreshModal(true);
  }
  function closePuzzleHintBack() {
    if (modalCtl && modalCtl.fromPuzzle && modalCtl.returnModal) { modalCtl = modalCtl.returnModal; refreshModal(); }
  }
  function hintModalOut() {
    var tier = modalCtl.tier, text, sub;
    if (modalCtl.fromPuzzle) { text = RL.pzHint(modalCtl.pzId, state, tier, modalCtl.local); sub = '提示 ' + tier + '/3 · 不丢进度'; }
    else { text = RL.getHint(state, tier); sub = '提示 ' + tier + '/3'; }
    return {
      title: '提示', sub: sub,
      html: '<div class="doc-paper hint-view-paper"><p style="font-size:18px;line-height:1.8;margin:0;white-space:pre-line">' + esc(text) + '</p></div>' +
        '<div class="modal-btns">' +
        (tier < 3 ? '<button class="btn btn-primary" data-hint-more="1">再具体点 (' + (tier + 1) + '/3)</button>' : '') +
        (modalCtl.fromPuzzle ? '<button class="btn btn-primary" data-hint-back="1">返回机关</button>' : '<button class="btn" data-close-modal="1">关闭</button>') + '</div>'
    };
  }

  // ---------------- 弹窗点击分发 ----------------
  function bumpDigitUI(idx, delta) {
    if (!modalCtl || !modalCtl.digits) return;
    modalCtl.digits[idx] = (modalCtl.digits[idx] + delta + 10) % 10;
    var el = document.getElementById('dl-d' + idx); if (el) el.textContent = modalCtl.digits[idx];
    modalCtl.msgBad = false; var m = $('modal-msg'); if (m) m.innerHTML = '';
  }
  function bumpSymUI(idx, delta) {
    if (!modalCtl || !modalCtl.values) return;
    var cfg = RL.SLOCKS[modalCtl.which], cur = cfg.symbols.indexOf(modalCtl.values[idx]);
    modalCtl.values[idx] = cfg.symbols[(cur + delta + cfg.symbols.length) % cfg.symbols.length];
    var el = document.getElementById('sl-d' + idx); if (el) el.innerHTML = RL.symIconHTML(cfg, modalCtl.values[idx], 64);
    modalCtl.msgBad = false; var m = $('modal-msg'); if (m) m.innerHTML = '';
  }

  function onModalClick(ev) {
    if (!modalCtl) return;
    var sel = '[data-close-modal],[data-act],[data-digit-up],[data-digit-down],[data-dlock-ok],[data-sym-prev],[data-sym-next],[data-slock-ok],[data-modal-hint],[data-jtab],[data-journal-restart],[data-menu-help],[data-menu-title],[data-menu-restart],[data-hint-more],[data-hint-back],[data-custom-modal]';
    var t = ev.target.closest ? ev.target.closest(sel) : null;
    if (!t) { if (ev.target === modalLayer) { if (modalCtl.fromPuzzle) closePuzzleHintBack(); else closeModalGeneric(); } return; }
    if (t.hasAttribute('data-custom-modal')) {
      var cm = t.getAttribute('data-custom-modal'); if (Art.modalHooks && Art.modalHooks[cm] && Art.modalHooks[cm].click) Art.modalHooks[cm].click(t, ev); return;
    }
    if (t.hasAttribute('data-hint-back')) { closePuzzleHintBack(); return; }
    if (t.hasAttribute('data-close-modal') || t.classList.contains('modal-close')) { if (modalCtl.fromPuzzle) closePuzzleHintBack(); else closeModalGeneric(); return; }
    if (t.hasAttribute('data-modal-hint')) {
      var prev = modalCtl, mid = (prev.id === 'dlock' || prev.id === 'slock') ? prev.id : prev.id;
      var local = (prev.id === 'dlock' || prev.id === 'slock') ? { which: prev.which } : null;
      prev.hintTier = (prev.hintTier % 3) + 1;
      state.hintsUsed = (state.hintsUsed || 0) + 1;
      clearModalTimers();
      modalCtl = { id: 'hintView', key: '', fromPuzzle: true, returnModal: prev, pzId: mid, local: local, tier: prev.hintTier, onClose: null };
      save(); refreshModal();
      return;
    }
    if (t.hasAttribute('data-hint-more')) {
      modalCtl.tier = Math.min(3, modalCtl.tier + 1);
      if (!modalCtl.fromPuzzle) hintCache = { base: RL.getHint(state, 1), tier: modalCtl.tier };
      if (modalCtl.fromPuzzle && modalCtl.returnModal) modalCtl.returnModal.hintTier = modalCtl.tier;
      state.hintsUsed = (state.hintsUsed || 0) + 1;
      save(); refreshModal(); return;
    }
    if (t.hasAttribute('data-jtab')) { modalCtl.tab = t.getAttribute('data-jtab'); refreshModal(); return; }
    if (t.hasAttribute('data-journal-restart')) {
      if (!modalCtl.confirmRestart) { modalCtl.confirmRestart = true; refreshModal(); } else { closeModalImmediate(); startNew(); }
      return;
    }
    if (t.hasAttribute('data-menu-help')) { modalCtl.id = 'help'; modalCtl.key = ''; modalCtl.onClose = null; refreshModal(); return; }
    if (t.hasAttribute('data-menu-title')) { save(); closeModalImmediate(); busy = false; showTitle(); return; }
    if (t.hasAttribute('data-menu-restart')) {
      if (!modalCtl.confirmRestart) { modalCtl.confirmRestart = true; refreshModal(); } else { closeModalImmediate(); startNew(); }
      return;
    }
    if (!modalCtl || modalCtl.id === 'journal' || modalCtl.id === 'help' || modalCtl.id === 'hintView') return;

    var attr;
    if ((attr = t.getAttribute('data-digit-up')) !== null) return bumpDigitUI(parseInt(attr, 10), 1);
    if ((attr = t.getAttribute('data-digit-down')) !== null) return bumpDigitUI(parseInt(attr, 10), -1);
    if ((attr = t.getAttribute('data-sym-prev')) !== null) return bumpSymUI(parseInt(attr, 10), -1);
    if ((attr = t.getAttribute('data-sym-next')) !== null) return bumpSymUI(parseInt(attr, 10), 1);

    if (t.hasAttribute('data-dlock-ok')) {
      var rd = RL.submitDLock(state, modalCtl.which, modalCtl.digits.slice());
      if (rd.close) { save(); closeModalWithEvents(rd.events || []); }
      else { modalCtl.msgBad = true; save(); refreshModal(); shakeCard(); }
      return;
    }
    if (t.hasAttribute('data-slock-ok')) {
      var rs = RL.submitSLock(state, modalCtl.which, modalCtl.values.slice());
      if (rs.close) { save(); closeModalWithEvents(rs.events || []); }
      else { modalCtl.msgBad = true; save(); refreshModal(); shakeCard(); }
      return;
    }
    var act = t.getAttribute('data-act');
    if (act) {
      var rawIdx = t.getAttribute('data-idx'), idx;
      if (rawIdx === null || rawIdx === undefined) idx = undefined;
      else if (/^-?\d+$/.test(rawIdx)) idx = parseInt(rawIdx, 10);
      else idx = rawIdx;
      var extra = modalCtl.extra || modalCtl.sel;
      var res = RL.pzAction(state, modalCtl.id, act, idx, extra);
      if (res.close) { save(); closeModalWithEvents(res.events || []); return; }
      modalCtl.msgBad = !!(res.wrong || res.bad);
      if (res.select !== undefined) modalCtl.sel = res.select;
      if (res.extra !== undefined) modalCtl.extra = res.extra;
      if (res.extra && res.extra.which) modalCtl.which = res.extra.which;
      if (Art.modalHooks && Art.modalHooks[modalCtl.id] && Art.modalHooks[modalCtl.id].onAction) {
        clearModalTimers();
        var keep = modalCtl; refreshModal(); Art.modalHooks[keep.id].onAction(res, state);
      } else { save(); refreshModal(); }
      if (res.wrong && !Plib.defs[modalCtl.id]) shakeCard();
      return;
    }
  }

  // ---------------- 结局过场与结算 ----------------
  function clearCineTimer() { if (cineTimer) { clearTimeout(cineTimer); cineTimer = null; } }
  function scheduleCine() {
    clearCineTimer();
    if (!cine || cine.phase !== 'lines' || cineHover) return;
    cineTimer = setTimeout(advanceCinema, 7800);
  }
  function playEnding(which) {
    flushDialogue(); closeModalImmediate(); busy = false; selected = null;
    state.flags['endingSeen_' + which] = true; save();
    var lines = (Art.ENDING_LINES && Art.ENDING_LINES[which]) || ['……'];
    cine = { which: which, lines: lines, idx: 0, phase: 'lines' };
    cinema.classList.remove('hidden');
    showCineSlide();
  }
  function showCineSlide() {
    if (!cine) return;
    if (cine.idx >= cine.lines.length) {
      clearCineTimer(); cine.phase = 'final';
      cinema.innerHTML = '<div class="end-card">' + Art.endCardHTML(state, cine.which) + '</div>';
      return;
    }
    cinema.innerHTML = '<div class="cine-art">' + Art.endingSlide(cine.which, cine.idx) + '</div>' +
      '<div class="cine-line">' + esc(cine.lines[cine.idx]) + '</div>' +
      '<div style="display:flex;gap:16px;align-items:center;margin-top:14px"><span class="cine-hint" style="margin:0">' + (cine.idx + 1) + '/' + cine.lines.length + '</span><button class="btn btn-small" data-cine-skip="1">跳过 ›</button></div>';
    scheduleCine();
  }
  function advanceCinema() { if (!cine || cine.phase === 'final') return; cine.idx++; showCineSlide(); }
  function skipCinema() { if (!cine) return; cine.idx = cine.lines.length; showCineSlide(); }
  function returnFromEnding() {
    clearCineTimer();
    if (RL.ON_RETURN_ENDING) RL.ON_RETURN_ENDING(state);
    state.scene = RL.VIEWS[state.view] ? RL.VIEWS[state.view].room : state.scene;
    cine = null; hide(cinema); cinema.innerHTML = '';
    inGame = true; busy = false; selected = null; modalCtl = null;
    resetTransient(); inGame = true; show(gameEl);
    renderAll(); save();
    var rLines = RL.ON_RETURN_ENDING_LINES ? RL.ON_RETURN_ENDING_LINES(state) : null;
    showDialogue(rLines || [{ who: 'hint', text: '已回到结局前。' }]);
  }

  // ---------------- 开始 / 继续 / 标题 ----------------
  function resetTransient() {
    selected = null; busy = false; modalCtl = null; hintCache = null; cine = null; cancelCuHold(false);
    sweepNotice = ''; clearTimeout(sweepTimer); clearDlgTimer(); dlg = null; dlgHover = false; clearCineTimer(); clearModalTimers();
    hide(dlgEl);
    if (modalLayer) { modalLayer.classList.add('hidden'); modalLayer.innerHTML = ''; }
    if (fade) fade.classList.remove('active');
    if (cinema) { cinema.classList.add('hidden'); cinema.innerHTML = ''; }
  }
  function startNew() {
    clearSave(); resetTransient();
    state = RL.newState(); inGame = true;
    $('title-bg').innerHTML = '';
    hide(titleScreen); show(gameEl);
    if (RL.ON_NEW_GAME) RL.ON_NEW_GAME(state);
    renderAll(); save();
    if (RL.INTRO_LINES && RL.INTRO_LINES.length) showDialogue(RL.INTRO_LINES);
  }
  function continueGame() {
    var s = loadSave(); if (!s) return startNew();
    resetTransient(); state = s; inGame = true;
    $('title-bg').innerHTML = '';
    hide(titleScreen); show(gameEl);
    renderAll(); save();
    showDialogue([{ who: 'hint', text: '已读档。' }]);
  }
  function showTitle() {
    inGame = false; state = null; resetTransient();
    hide(gameEl); hide(cinema);
    $('title-bg').innerHTML = Art.titleBG();
    $('btn-continue').classList.toggle('hidden', !loadSave());
    if (Art.titleFootText) document.querySelector('.title-foot').textContent = Art.titleFootText(getMeta());
    show(titleScreen);
  }

  // ---------------- 锈湖式特写：长按拉开（进度环+滑动）、柜内点取、↓ 按钮退出 ----------------
  var cuHold = null, cuSuppressUntil = 0;
  function removeCuHoldListeners() {
    window.removeEventListener('mousemove', cuHoldMove);
    window.removeEventListener('mouseup', cuHoldUp);
    window.removeEventListener('blur', cuHoldCancel);
  }
  function cancelCuHold(resetView) {
    if (!cuHold) return;
    clearInterval(cuHold.timer);
    cuHold = null;
    removeCuHoldListeners();
    if (resetView && state && state.closeUp) renderScene();
  }
  function cuHoldMove(ev) { if (cuHold) cuHold.lastY = ev.clientY || cuHold.startY; }
  function cuHoldUp() { cancelCuHold(true); }
  function cuHoldCancel() { cancelCuHold(true); }
  function closeUpExit() {
    if (!state || !state.closeUp) return;
    cancelCuHold(false);
    state.closeUp = null; selected = null; cuSuppressUntil = performance.now() + 250;
    save(); renderAll();
  }
  function startCuHold(key, ev) {
    cancelCuHold(false);
    if (!state || !state.closeUp) return;
    var z = RL.ZOOMABLE[state.closeUp];
    if (!z) return;
    var pDef = null;
    for (var i = 0; i < z.parts.length; i++) if (z.parts[i].key === key) pDef = z.parts[i];
    if (!pDef) return;
    var holdMs = (RL.UI_CFG && RL.UI_CFG.holdMs) || 650;
    var face = stage.querySelector('[data-cu-face="' + key + '"]');
    var ring = stage.querySelector('[data-cu-ring="' + key + '"]');
    var circ = ring ? parseFloat(ring.getAttribute('stroke-dasharray')) || 210 : 210;
    var pullDx = pDef.pullDx || 0, pullDy = pDef.pullDy === undefined ? 24 : pDef.pullDy;
    var cuId = state.closeUp;
    cuHold = {
      key: key, startT: performance.now(), startY: ev.clientY || 0, lastY: ev.clientY || 0,
      timer: setInterval(function () {
        if (!cuHold || !state || state.closeUp !== cuId) { cancelCuHold(false); return; }
        var p = Math.max(Math.min(1, (performance.now() - cuHold.startT) / holdMs), Math.min(1, Math.max(0, cuHold.lastY - cuHold.startY) / 64));
        if (face) face.setAttribute('transform', 'translate(' + (pullDx * p).toFixed(1) + ',' + (pullDy * p).toFixed(1) + ')');
        if (ring) { ring.setAttribute('opacity', '1'); ring.setAttribute('stroke-dashoffset', (circ * (1 - p)).toFixed(1)); }
        if (p >= 1) {
          clearInterval(cuHold.timer);
          cuHold = null;
          removeCuHoldListeners();
          var r = RL.cuOpenPart(state, cuId, key);
          cuSuppressUntil = performance.now() + 450;
          save(); renderAll();
          if (r && r.events && r.events.length) startEvents(r.events);
        }
      }, 25)
    };
    window.addEventListener('mousemove', cuHoldMove);
    window.addEventListener('mouseup', cuHoldUp);
    window.addEventListener('blur', cuHoldCancel);
  }

  // ---------------- 场景与背包交互 ----------------
  function onHotspotClick(id) {
    if (!state || busy || modalCtl || cine || !inGame || state.closeUp) return;
    var item = selected; if (item && !RL.has(state, item)) item = null;
    flushDialogue();
    if (!item && RL.UI_CFG && RL.UI_CFG.closeUp && RL.ZOOMABLE && RL.ZOOMABLE[id]) {
      state.closeUp = id; cancelCuHold(false); save(); renderAll();
      return;
    }
    var events = RL.interact(state, id, item);
    selected = null; save(); renderAll();
    startEvents(events);
  }
  function onInventoryClick(ev) {
    if (!state || busy || modalCtl || cine || !inGame) return;
    var slot = ev.target.closest ? ev.target.closest('.inv-slot') : null;
    if (!slot) return;
    var id = slot.getAttribute('data-item'); if (!RL.ITEMS[id]) return;
    if (!selected) { selected = id; renderInventory(); return; }
    if (selected === id) { openModal('item', id, null); return; }
    var a = selected, b = id; selected = null; flushDialogue();
    var events = RL.combine(state, a, b);
    save(); renderAll(); startEvents(events);
  }

  function init() {
    stage = $('stage'); dlgEl = $('dlg'); inventoryEl = $('inventory'); invInfo = $('inv-info');
    modalLayer = $('modal-layer'); fade = $('fade'); cinema = $('cinema');
    titleScreen = $('title-screen'); gameEl = $('game'); roomName = $('room-name'); lensOverlay = $('lens-overlay');
    turnLeftEl = $('turn-left'); turnRightEl = $('turn-right');
    if (RL.UI_CFG && RL.UI_CFG.verticalInventory) gameEl.classList.add('ui-vert-inv');
    var cuBackBtn = $('cu-back'), invFoldBtn = $('inv-fold');
    if (cuBackBtn) cuBackBtn.innerHTML = '<svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg"><path d="M 32 42 L 8 18 L 22 18 L 22 4 L 42 4 L 42 18 L 56 18 Z" fill="#ffd966" stroke="#1d1407" stroke-width="3" stroke-linejoin="round"/></svg>';
    if (cuBackBtn) cuBackBtn.addEventListener('click', function (ev) { ev.stopPropagation(); closeUpExit(); });
    if (invFoldBtn) invFoldBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (!state || !inGame || !isVertInv()) return;
      state.invCollapsed = !state.invCollapsed; save(); renderInventory();
    });

    turnLeftEl.addEventListener('click', function () { turnView(-1); });
    turnRightEl.addEventListener('click', function () { turnView(1); });
    $('btn-new').addEventListener('click', startNew);
    $('btn-continue').addEventListener('click', continueGame);
    $('btn-help-title').addEventListener('click', function () { state = RL.newState(); modalCtl = { id: 'help', key: '', onClose: null, fromTitle: true }; refreshModal(true); });
    $('btn-journal').addEventListener('click', function () { if (!state || busy || modalCtl || !inGame) return; modalCtl = { id: 'journal', tab: 'notes', onClose: null, confirmRestart: false }; refreshModal(true); });
    $('btn-hint').addEventListener('click', function () { if (!state || busy || modalCtl || !inGame) return; openHintModal(); });
    $('btn-menu').addEventListener('click', function () { if (!state || busy || modalCtl || !inGame) return; openModal('menu', '', null); });
    $('btn-lens').addEventListener('click', function () {
      if (!state || busy || modalCtl || !inGame || !(RL.has(state, RL.LENS_ITEM) || state.flags.lensUnlocked)) return;
      state.lensOn = !state.lensOn; save(); renderAll();
      if (!state.flags.lensIntroShown) { state.flags.lensIntroShown = true; showDialogue([{ who: 'narr', text: state.lensOn ? '灵视开。' : '灵视关。' }]); }
    });

    dlgEl.addEventListener('click', advanceDialogue);
    dlgEl.addEventListener('mouseenter', function () { dlgHover = true; clearDlgTimer(); });
    dlgEl.addEventListener('mouseleave', function () { dlgHover = false; scheduleDlg(); });
    inventoryEl.addEventListener('click', onInventoryClick);
    stage.addEventListener('click', function (ev) {
      if (state && state.closeUp && inGame) {
        if (modalCtl || cine || performance.now() < cuSuppressUntil) return;
        var itEl = ev.target.closest ? ev.target.closest('[data-cu-item]') : null;
        if (itEl) {
          var token = itEl.getAttribute('data-cu-item'), pKey = itEl.getAttribute('data-cu-part'), ci = token.indexOf(':');
          var r = RL.cuClaim(state, state.closeUp, pKey, token.slice(0, ci), token.slice(ci + 1));
          selected = null; save(); renderAll();
          if (r && r.ok) startEvents(r.events || []);
          return;
        }
        var unEl = ev.target.closest ? ev.target.closest('[data-cu-unlock]') : null;
        if (unEl) {
          var uitem = selected; if (uitem && !RL.has(state, uitem)) uitem = null;
          if (!uitem) { showDialogue([{ who: 'hint', text: '先在右侧背包点选钥匙。' }]); return; }
          var ru = RL.cuUnlockWithItem(state, state.closeUp, uitem);
          selected = null; save(); renderAll(); startEvents(ru.events || []);
          return;
        }
        return;
      }
      var g = ev.target.closest ? ev.target.closest('.hs') : null;
      if (g) onHotspotClick(g.getAttribute('data-hs'));
    });
    stage.addEventListener('mousedown', function (ev) {
      if (!state || !state.closeUp || !inGame || modalCtl || cine || busy || ev.button !== 0) return;
      var t = ev.target.closest ? ev.target.closest('[data-cu-pull]') : null;
      if (!t) return;
      var key = t.getAttribute('data-cu-pull');
      ev.preventDefault();
      if (RL.cuIsLocked(state, state.closeUp, key)) {
        var face = t.querySelector('[data-cu-face]') || t;
        face.classList.remove('cu-rattle'); void face.getBoundingClientRect(); face.classList.add('cu-rattle');
        setTimeout(function () { try { face.classList.remove('cu-rattle'); } catch (e) {} }, 380);
        showDialogue([{ who: 'narr', text: '锁着。' }]);
        return;
      }
      startCuHold(key, ev);
    });
    modalLayer.addEventListener('click', onModalClick);
    cinema.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('[data-cine-skip]')) return skipCinema();
      if (ev.target.closest && ev.target.closest('[data-cine-back]')) return returnFromEnding();
      if (ev.target.closest && ev.target.closest('[data-again]')) { hide(cinema); startNew(); return; }
      if (ev.target.closest && ev.target.closest('[data-portal-link]')) return;
      if (ev.target.closest && ev.target.closest('.end-card')) return;
      advanceCinema();
    });
    cinema.addEventListener('mouseenter', function () { cineHover = true; clearCineTimer(); });
    cinema.addEventListener('mouseleave', function () { cineHover = false; scheduleCine(); });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { if (modalCtl) { ev.preventDefault(); if (modalCtl.fromPuzzle) closePuzzleHintBack(); else closeModalGeneric(); } else if (state && state.closeUp && inGame) { ev.preventDefault(); closeUpExit(); } return; }
      if (ev.key === 'ArrowDown') { if (state && state.closeUp && !modalCtl && inGame) { ev.preventDefault(); closeUpExit(); } return; }
      if (cine && !cinema.classList.contains('hidden')) { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); advanceCinema(); } return; }
      if (ev.key === ' ' || ev.key === 'Enter') { if (dlg && !modalCtl) { ev.preventDefault(); advanceDialogue(); } }
      else if (ev.key === 'ArrowLeft') { if (inGame && !modalCtl) { ev.preventDefault(); turnView(-1); } }
      else if (ev.key === 'ArrowRight') { if (inGame && !modalCtl) { ev.preventDefault(); turnView(1); } }
    });

    var btnLand = $('btn-try-landscape');
    if (btnLand) btnLand.addEventListener('click', function () {
      function lockLand() { try { if (screen.orientation && screen.orientation.lock) { var p = screen.orientation.lock('landscape'); if (p && p.catch) p.catch(function () {}); } } catch (e) { /* ignore */ } }
      try { var de = document.documentElement, req = de.requestFullscreen ? de.requestFullscreen() : null; if (req && req.then) req.then(lockLand, lockLand); else lockLand(); } catch (e) { lockLand(); }
    });
    var btnPort = $('btn-portrait-ok');
    if (btnPort) btnPort.addEventListener('click', function () { document.body.classList.add('allow-portrait'); });

    // 默认帮助与菜单弹窗（游戏可覆盖）
    if (!Art.helpHTML) Art.helpHTML = function () {
      return { title: '玩法', sub: '', html: '<div class="doc-paper" style="font-size:15px;line-height:1.8"><p><b>点与转：</b>点物件互动；左右箭头 / ← → 转身。</p><p><b>拾取：</b>开柜与解谜只把东西露出（看 ▼ 标记），再点一下才入包。拿到时字幕显示用途。</p><p><b>背包：</b>点物选中再点场景；两件互点组合；再点已选物看背面。一次性工具用完自动收，灵视镜/透镜永不收。</p><p><b>提示：</b>机关内 ? 或右上「提示」，分级给思路到具体步骤。</p></div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>' };
    };
    if (!Art.menuHTML) Art.menuHTML = function (s, ctl) {
      return { title: '菜单', sub: '', html: '<div class="modal-btns" style="flex-direction:column;align-items:center;gap:10px"><button class="btn btn-primary" data-close-modal="1">继续</button><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" data-menu-help="1">玩法</button><button class="btn" data-menu-title="1">回标题</button><button class="btn btn-danger" data-menu-restart="1">' + (ctl.confirmRestart ? '确认重开？' : '重开') + '</button></div></div>' };
    };

    showTitle();
  }

  window.__QUAD = {
    getState: function () { return state; }, setView: function (v) { if (state && RL.VIEWS[v]) { state.view = v; state.scene = RL.VIEWS[v].room; renderAll(); save(); } },
    isBusy: function () { return busy; }, hasModal: function () { return !!modalCtl; }, getModal: function () { return modalCtl; },
    isCinema: function () { return !!cine; }, isInGame: function () { return inGame; }, flushDialogue: flushDialogue, closeModal: closeModalGeneric,
    openModal: function (id, key) { if (state) openModal(id, key || '', null); },
    getCinema: function () { return cine; }, isCloseUp: function () { return !!(state && state.closeUp); }, closeUpExit: closeUpExit
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
