/* 四相引擎 · 纯逻辑状态机核心（配置驱动；与浏览器 UI 解耦，可在 Node 直接测试） */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  var Plib = root.Plib;

  // 游戏配置字段（由 game-data.js 注入）：ITEMS, VIEWS, VIEW_DEFAULT, VIEW_HS, SCENE_NAMES, TOOL_RULES, PERMANENT_TOOLS, DLOCKS, SLOCKS, PAGES, MILESTONES, LOOT_PLACE, PZ_REWARDS, COMBO_LIST, HANDLERS
  RL.HANDLERS = RL.HANDLERS || {};
  RL.TOOL_RULES = RL.TOOL_RULES || {};
  RL.PERMANENT_TOOLS = RL.PERMANENT_TOOLS || [];
  RL.DLOCKS = RL.DLOCKS || {};
  RL.SLOCKS = RL.SLOCKS || {};
  RL.PZ_REWARDS = RL.PZ_REWARDS || {};
  RL.COMBO_LIST = RL.COMBO_LIST || [];
  RL.MILESTONES = RL.MILESTONES || [];
  RL.LOOT_PLACE = RL.LOOT_PLACE || {};

  function setHidden(s, key, val) {
    try { Object.defineProperty(s, key, { value: val, writable: true, configurable: true, enumerable: false }); } catch (e) { s[key] = val; }
  }
  RL.setHidden = setHidden;

  RL.newState = function () {
    return {
      v: 1, game: RL.GAME_ID, scene: RL.START_SCENE || Object.keys(RL.VIEWS)[0].split('.')[0],
      view: RL.START_VIEW || RL.VIEW_DEFAULT[RL.START_SCENE],
      inventory: (RL.START_ITEMS || []).slice(), flags: {}, loot: {}, notes: [], pages: [],
      hintsUsed: 0, elapsed: 0, lensOn: false, pz: {}, closeUp: null, invCollapsed: false
    };
  };

  RL.has = function (s, item) { return s.inventory.indexOf(item) >= 0; };
  RL.give = function (s, item) {
    if (!RL.ITEMS[item] || RL.has(s, item)) return false;
    s.inventory.push(item);
    setHidden(s, '_lastPickup', item);
    return true;
  };
  RL.take = function (s, item) {
    var i = s.inventory.indexOf(item);
    if (i < 0) return false;
    s.inventory.splice(i, 1);
    return true;
  };
  RL.note = function (s, id, title, text) {
    for (var i = 0; i < s.notes.length; i++) if (s.notes[i].id === id) { s.notes[i].title = title; s.notes[i].text = text; return; }
    s.notes.push({ id: id, title: title, text: text });
  };
  RL.page = function (s, n) {
    if (s.pages.indexOf(n) >= 0) return false;
    s.pages.push(n); s.pages.sort(function (a, b) { return a - b; });
    return true;
  };
  RL.hasPage = function (s, n) { return s.pages.indexOf(n) >= 0; };
  RL.pageTotal = function () { return RL.PAGE_TOTAL || 4; };

  function normLine(l) { return typeof l === 'string' ? { who: 'narr', text: l } : l; }
  RL.evSay = function (lines) { if (typeof lines === 'string') lines = [lines]; return [{ t: 'say', lines: lines.map(normLine) }]; };
  RL.evLines = function (arr) { return [{ t: 'say', lines: arr.map(normLine) }]; };
  RL.evModal = function (id, key) { return [{ t: 'modal', id: id, key: key || '' }]; };
  RL.evGoto = function (scene, view, lines) { var ev = lines ? RL.evLines(lines) : []; ev.push({ t: 'goto', scene: scene, view: view }); return ev; };
  RL.pickupLine = function (id) { var it = RL.ITEMS[id]; return { who: 'pickup', item: id, text: '「' + it.name + '」 · ' + (it.desc || '') }; };

  RL.pushPageNote = function (s, ev, n) {
    if (RL.page(s, n)) {
      ev.push({ t: 'say', lines: [{ who: 'narr', text: '相印残页 ' + s.pages.length + '/' + RL.pageTotal() }] });
      if (s.pages.length === RL.pageTotal() && RL.ON_ALL_PAGES) RL.ON_ALL_PAGES(s, ev);
    }
    return ev;
  };

  // ---------------- 露出 -> 亲手点取 ----------------
  RL.ensureLoot = function (s) { if (!s.loot || typeof s.loot !== 'object') s.loot = {}; return s.loot; };
  RL.isPendingLoot = function (s, hsId) { var l = s && s.loot && s.loot[hsId]; return !!(l && l.length); };
  RL.hasAnyPendingLoot = function (s) {
    var l = (s && s.loot) || {}, ks = Object.keys(l);
    for (var i = 0; i < ks.length; i++) if (l[ks[i]] && l[ks[i]].length) return ks[i];
    return null;
  };
  RL.revealLoot = function (s, hsId, items) {
    var l = RL.ensureLoot(s), arr = Array.isArray(items) ? items : [items], cur = l[hsId] ? l[hsId].slice() : [];
    arr.forEach(function (id) {
      if (!RL.ITEMS[id]) return;
      var k = 'looted_' + hsId + '_' + id;
      if (!s.flags[k] && s.inventory.indexOf(id) < 0 && cur.indexOf(id) < 0) cur.push(id);
    });
    if (cur.length) l[hsId] = cur; else delete l[hsId];
  };
  RL.claimLoot = function (s, hsId) {
    var l = RL.ensureLoot(s), arr = l[hsId];
    if (!arr || !arr.length) return null;
    var id = arr.shift();
    if (!arr.length) delete l[hsId];
    s.flags['looted_' + hsId + '_' + id] = true;
    if (RL.COLLECT_FLAGS && RL.COLLECT_FLAGS[id]) s.flags[RL.COLLECT_FLAGS[id]] = true;
    RL.give(s, id);
    return id;
  };
  RL.claimLootEvents = function (s, hsId) {
    var id = RL.claimLoot(s, hsId);
    if (!id) return RL.evSay('……');
    var ev = RL.evLines([RL.pickupLine(id)]);
    if (RL.CLAIM_ITEM_HOOKS && RL.CLAIM_ITEM_HOOKS[id]) RL.CLAIM_ITEM_HOOKS[id](s, ev);
    if (RL.CLAIM_SPOT_HOOKS && RL.CLAIM_SPOT_HOOKS[hsId]) RL.CLAIM_SPOT_HOOKS[hsId](s, ev);
    return ev;
  };

  // ---------------- 工具自动收纳（仅不可逆一次性用途全完成才收；永久工具绝不收且误收可恢复） ----------------
  RL.sweepTools = function (s) {
    if (!s || !Array.isArray(s.inventory)) return [];
    s.inventory = s.inventory.filter(function (id) { return !!RL.ITEMS[id]; });
    var removed = [];
    for (var i = s.inventory.length - 1; i >= 0; i--) {
      var id = s.inventory[i], rule = RL.TOOL_RULES[id];
      if (rule && rule(s)) { s.inventory.splice(i, 1); removed.unshift(id); }
    }
    // 永久工具恢复保护
    RL.PERMANENT_TOOLS.forEach(function (pt) {
      var everMade = s.flags[pt.flag] || RL.has(s, pt.id) || (pt.noteId && s.notes.some(function (n) { return n.id === pt.noteId; }));
      if (everMade) {
        s.flags[pt.flag] = true;
        if (!RL.has(s, pt.id)) s.inventory.push(pt.id);
      }
    });
    if (removed.length) RL.note(s, 'sweep_info', '收纳', '一次性工具用完即收。');
    setHidden(s, '_swept', removed);
    return removed;
  };

  // ---------------- 组合与场景交互 ----------------
  RL.combine = function (s, a, b) {
    var ev = null;
    if (RL.has(s, a) && RL.has(s, b) && a !== b) {
      for (var i = 0; i < RL.COMBO_LIST.length; i++) {
        var c = RL.COMBO_LIST[i];
        if ((c.a === a && c.b === b) || (c.a === b && c.b === a)) { ev = c.run(s, a, b); break; }
      }
    }
    RL.sweepTools(s);
    return ev || RL.evSay('组合不了。');
  };

  RL.HOTSPOT_VIEW = RL.HOTSPOT_VIEW || {};
  RL.hotspotView = function (id) {
    if (!RL._hsMapBuilt || !RL.HOTSPOT_VIEW[id]) {
      if (!RL._hsMapBuilt && RL.VIEW_HS) {
        Object.keys(RL.VIEW_HS).forEach(function (v) {
          (RL.VIEW_HS[v] || []).forEach(function (hs) { if (hs !== 'left' && hs !== 'right') RL.HOTSPOT_VIEW[hs] = v; });
        });
        RL._hsMapBuilt = true;
      }
    }
    return RL.HOTSPOT_VIEW[id] || null;
  };
  RL.interact = function (s, id, item) {
    if (!s || !RL.VIEWS[s.view]) return RL.evSay('……');
    if (item && !RL.has(s, item)) item = null;
    var hv = RL.hotspotView(id);
    if (hv && hv !== s.view) return RL.evSay('不在这面。');
    RL.ensureLoot(s);
    if (RL.isPendingLoot(s, id)) {
      var cEv = RL.claimLootEvents(s, id);
      RL.sweepTools(s);
      return cEv;
    }
    var fn = RL.HANDLERS[s.view];
    var ev = fn ? fn(s, id, item || null) : null;
    RL.sweepTools(s);
    if (!ev) return item ? RL.evSay('用不上。') : RL.evSay('……');
    return ev;
  };

  // ---------------- 通用数字锁与符号锁 ----------------
  RL.submitDLock = function (s, which, digits) {
    var cfg = RL.DLOCKS[which];
    if (!cfg) return { ok: false };
    if (cfg.flag && s.flags[cfg.flag]) return { ok: true, close: true, events: [] };
    var ok = cfg.answer.every(function (v, i) { return digits[i] === v; });
    if (!ok) return { ok: false, bad: true };
    if (cfg.flag) s.flags[cfg.flag] = true;
    var ev = [];
    if (cfg.revealHs && cfg.revealItems) RL.revealLoot(s, cfg.revealHs, typeof cfg.revealItems === 'function' ? cfg.revealItems(s) : cfg.revealItems);
    if (cfg.customSuccess) { var r = cfg.customSuccess(s); if (r) ev = ev.concat(r); }
    if (!ev.length) ev = cfg.revealHs ? RL.evSay('锁开了，里面的东西露出来了。') : RL.evSay('锁开了。');
    RL.sweepTools(s);
    return { ok: true, close: true, events: ev };
  };

  RL.submitSLock = function (s, which, values) {
    var cfg = RL.SLOCKS[which];
    if (!cfg) return { ok: false };
    if (cfg.flag && s.flags[cfg.flag]) return { ok: true, close: true, events: [] };
    var ok = cfg.answer.every(function (v, i) { return values[i] === v; });
    if (!ok) return { ok: false, bad: true };
    if (cfg.flag) s.flags[cfg.flag] = true;
    var ev = [];
    if (cfg.revealHs && cfg.revealItems) RL.revealLoot(s, cfg.revealHs, typeof cfg.revealItems === 'function' ? cfg.revealItems(s) : cfg.revealItems);
    if (cfg.customSuccess) { var r = cfg.customSuccess(s); if (r) ev = ev.concat(r); }
    if (!ev.length) ev = cfg.revealHs ? RL.evSay('锁开了，里面的东西露出来了。') : RL.evSay('锁开了。');
    RL.sweepTools(s);
    return { ok: true, close: true, events: ev };
  };

  // ---------------- 弹窗动作统一入口（Plib 机关 + 结局确认） ----------------
  RL.pzAction = function (s, modalId, action, idx, extra) {
    if (!s || !s.pz) return { ok: false };
    if (action === 'confirm_end') {
      var which = idx === 'true' ? 'true' : 'normal';
      if (RL.ENDING_CHECK) {
        var chk = RL.ENDING_CHECK(s, which);
        if (chk && !chk.ok) return { ok: false, close: false, wrong: true, extra: { which: which } };
      }
      var guard = RL.ENDING_GUARD ? RL.ENDING_GUARD(s, which) : null;
      if (guard) return { ok: false, close: false, wrong: true, extra: { which: which } };
      RL.sweepTools(s);
      return { ok: true, close: true, events: [{ t: 'ending', which: which }] };
    }
    if (action === 'select_end_mode') return { ok: true, close: false, extra: { which: idx === 'true' ? 'true' : 'normal' } };
    if (Plib.defs[modalId]) {
      Plib.init(modalId, s);
      var r = Plib.act(modalId, s, action, idx, extra) || { ok: true };
      var events = r.events || [];
      if (r.solvedNow && !s.flags['pzDone_' + modalId]) {
        s.flags['pzDone_' + modalId] = true;
        if (RL.PZ_REWARDS[modalId]) { var rewEv = RL.PZ_REWARDS[modalId](s); if (rewEv) events = events.concat(rewEv); }
        if (r.close === undefined) r.close = true;
      }
      RL.sweepTools(s);
      return { ok: r.ok !== false, close: !!r.close, wrong: !!r.wrong, events: events };
    }
    RL.sweepTools(s);
    return { ok: false };
  };

  RL.pzHint = function (modalId, s, tier, local) {
    tier = (tier === 2 || tier === 3) ? tier : 1;
    if (Plib.defs[modalId]) return Plib.hint(modalId, s, tier);
    if (modalId === 'dlock') {
      var dc = RL.DLOCKS[local && local.which]; if (!dc) return '';
      return (dc.hints && dc.hints[tier - 1]) || ('密码：' + dc.answer.join(' ') + ' → 钥匙钮');
    }
    if (modalId === 'slock') {
      var sc = RL.SLOCKS[local && local.which]; if (!sc) return '';
      return (sc.hints && sc.hints[tier - 1]) || '按对应图案顺序拨好后点钥匙钮。';
    }
    return '对照面板上的目标图调整机关。';
  };

  RL.getObjective = function (s) {
    var pk = RL.hasAnyPendingLoot(s);
    if (pk) return '点取：' + (RL.LOOT_PLACE[pk] || '场景') + '的 ▼ 物件';
    return RL.getObjectiveCustom ? RL.getObjectiveCustom(s) : ('相印 ' + s.pages.length + '/' + RL.pageTotal());
  };
  RL.getHint = function (s, tier) {
    tier = (tier === 2 || tier === 3) ? tier : 1;
    if (s.closeUp && RL.ZOOMABLE && RL.ZOOMABLE[s.closeUp]) {
      var zc = RL.ZOOMABLE[s.closeUp];
      var locked = zc.lockFlag && !s.flags[zc.lockFlag];
      var anyOpen = zc.parts.some(function (p) { return s.flags['cuOpen_' + s.closeUp + '_' + p.key]; });
      var hasContents = RL.cuAllContents ? RL.cuAllContents(s, s.closeUp).length > 0 : false;
      if (hasContents) {
        if (tier === 1) return '抽屉里还有东西没拿。';
        if (tier === 2) return '直接点抽屉里带 ▼ 的物件图标，一个一个收进右侧背包。';
        return '点特写画面里带金色 ▼ 的物件图标即可入包（纸图标是残页）；拿完点下方 ↓ 向下箭头返回。';
      }
      if (locked) {
        if (tier === 1) return '这柜子锁着，得先开锁。';
        if (tier === 2) return '在右侧物品栏点钥匙选中它，再点特写上方的挂锁；没钥匙就点 ↓ 回去找。';
        return '选中对应钥匙后点挂锁（或退出去在房间里用钥匙点柜身），解锁后再长按抽屉拉开。';
      }
      if (!anyOpen) {
        if (tier === 1) return '这是柜子特写，按住面板拉开。';
        if (tier === 2) return '把鼠标放在抽屉面板或把手上，按住左键别松手约半秒（也可边按住往下拖），看抽屉滑出来。';
        return '长按抽屉面板约 0.65 秒直到进度环转满，抽屉就完全拉开；点下方 ↓ 向下箭头退出特写。';
      }
      if (tier === 1) return '这层已经看完了（可能是空柜）。';
      if (tier === 2) return '空的柜子不用拿东西，点画面下方正中间的向下箭头 ↓ 回到房间。';
      return '直接点下方 ↓ 向下箭头退出特写，不会丢任何进度。';
    }
    var pk = RL.hasAnyPendingLoot(s);
    if (pk) {
      var it = RL.ITEMS[s.loot[pk][0]], place = RL.LOOT_PLACE[pk] || '场景里';
      if (tier === 1) return '还有露出未收的物件（看金色 ▼）。';
      if (tier === 2) return place + '，点带 ▼ 的「' + it.short + '」';
      return '空手点' + place + '的 ▼ 物件，收进「' + it.name + '」';
    }
    var view = RL.VIEWS[s.view], room = view ? view.room : '';
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < RL.MILESTONES.length; i++) {
        var m = RL.MILESTONES[i];
        if (pass === 0 ? (m.room !== room) : !(m.room === 'any' || m.room === null || m.room === undefined)) continue;
        if (m.done(s) || (m.prereq && !m.prereq(s))) continue;
        if (tier === 3 && m.h3) return typeof m.h3 === 'function' ? m.h3(s) : m.h3;
        return tier === 2 ? m.h2 : m.h1;
      }
    }
    if (RL.FALLBACK_HINT) return RL.FALLBACK_HINT(s, tier);
    return '四处看看机关和图形。';
  };

  // ---------------- 弹窗 HTML 总调度（Plib 零汉字弹窗 + 引擎锁/文档） ----------------
  function crossSVG() { return '<svg viewBox="0 0 40 40" width="26" height="26" style="display:block;margin:0 auto"><path d="M 9 9 L 31 31 M 31 9 L 9 31" stroke="#eb9b82" stroke-width="6" stroke-linecap="round"/></svg>'; }
  RL.renderDLock = function (s, ctl) {
    var cfg = RL.DLOCKS[ctl.which || 'd1'], digits = ctl.digits || [0, 0, 0], h = '<div class="lock-wheels">';
    for (var i = 0; i < cfg.len; i++) {
      h += '<div class="lock-wheel"><button class="wheel-btn" data-digit-up="' + i + '">▲</button><div class="wheel-face" id="dl-d' + i + '">' + digits[i] + '</div><button class="wheel-btn" data-digit-down="' + i + '">▼</button></div>';
    }
    return h + '</div><div id="modal-msg" class="modal-msg lock-icon-msg">' + (ctl.msgBad ? crossSVG() : '') + '</div>' +
      '<div class="modal-btns"><button class="btn btn-primary icon-btn" data-dlock-ok="1">' + Art.viconSVG('key', 36) + '</button><button class="btn icon-btn" data-modal-hint="1">?</button></div>';
  };
  RL.symIconHTML = function (cfg, sym, size) {
    if (cfg.kind === 'arrow') return Art.arrowSVG ? Art.arrowSVG(sym, size || 64) : sym;
    if (cfg.customRender) return cfg.customRender(sym);
    var ArtRef = root.Art;
    // 内置符文绘制
    var s = '', sizeV = size || 64;
    if (sym === 'sun') s = '<circle cx="0" cy="0" r="14" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/><g stroke="#f0cf7c" stroke-width="4"><line x1="0" y1="-25" x2="0" y2="-19"/><line x1="0" y1="19" x2="0" y2="25"/><line x1="-25" y1="0" x2="-19" y2="0"/><line x1="19" y1="0" x2="25" y2="0"/></g>';
    else if (sym === 'moon') s = '<path d="M 12 -24 A 25 25 0 1 0 12 24 A 19 19 0 1 1 12 -24 Z" fill="#e8dbb0" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'wave') s = '<path d="M -24 -10 Q -12 -22 0 -10 T 24 -10 M -24 6 Q -12 -6 0 6 T 24 6" fill="none" stroke="#8fd0dc" stroke-width="5" stroke-linecap="round"/>';
    else if (sym === 'tri') s = '<polygon points="0,-24 24,20 -24,20" fill="#c9a24e" stroke="#1c140a" stroke-width="3.5"/>';
    else if (sym === 'cross') s = '<path d="M -7 -24 L 7 -24 L 7 -7 L 24 -7 L 24 7 L 7 7 L 7 24 L -7 24 L -7 7 L -24 7 L -24 -7 L -7 -7 Z" fill="#d8d2c2" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'star') s = '<polygon points="0,-26 7,-7 26,0 7,7 0,26 -7,7 -26,0 -7,-7" fill="#f0cf7c" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'diamond') s = '<polygon points="0,-24 20,0 0,24 -20,0" fill="#d8b46a" stroke="#1c140a" stroke-width="3"/>';
    else if (sym === 'eye') s = '<ellipse cx="0" cy="0" rx="24" ry="14" fill="#efe5cb" stroke="#1c140a" stroke-width="3"/><circle cx="0" cy="0" r="8" fill="#14110d"/>';
    else s = '<circle cx="0" cy="0" r="18" fill="' + sym + '" stroke="#111" stroke-width="3"/>';
    if (ArtRef) void ArtRef;
    return '<svg viewBox="-32 -32 64 64" width="' + sizeV + '" height="' + sizeV + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  };
  RL.renderSLock = function (s, ctl) {
    var cfg = RL.SLOCKS[ctl.which || 's1'], vals = ctl.values || cfg.symbols.slice(0, 4);
    var h = '<div class="lock-wheels">';
    for (var i = 0; i < cfg.answer.length; i++) {
      h += '<div class="lock-wheel"><button class="wheel-btn" data-sym-prev="' + i + '">◀</button><div class="wheel-face" id="sl-d' + i + '">' + RL.symIconHTML(cfg, vals[i], 64) + '</div><button class="wheel-btn" data-sym-next="' + i + '">▶</button></div>';
    }
    h += '</div>';
    if (cfg.showLegend !== false) h += '<div class="rune-icon-row">' + cfg.symbols.map(function (sym) { return RL.symIconHTML(cfg, sym, 30); }).join('') + '</div>';
    return h + '<div id="modal-msg" class="modal-msg lock-icon-msg">' + (ctl.msgBad ? crossSVG() : '') + '</div>' +
      '<div class="modal-btns"><button class="btn btn-primary icon-btn" data-slock-ok="1">' + Art.viconSVG('key', 36) + '</button><button class="btn icon-btn" data-modal-hint="1">?</button></div>';
  };
  if (!root.Art.arrowSVG) {
    root.Art.arrowSVG = function (sym, size) {
      size = size || 64; var rot = { U: 0, UR: 45, R: 90, DR: 135, D: 180, DL: 225, L: 270, UL: 315 }[sym] || 0;
      return '<svg viewBox="-32 -32 64 64" width="' + size + '" height="' + size + '" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(' + rot + ')"><path d="M 0 -24 L 20 -2 L 8 -2 L 8 24 L -8 24 L -8 -2 L -20 -2 Z" fill="#f0cf7c" stroke="#1c140a" stroke-width="3" stroke-linejoin="round"/></g></svg>';
    };
  }

  RL.modalHTML = function (id, key, s, ctl) {
    ctl = ctl || {}; var ArtRef = root.Art;
    if (id === 'dlock') { var dc = RL.DLOCKS[ctl.which || key || Object.keys(RL.DLOCKS)[0]]; return { title: dc.title || '锁', sub: '', html: RL.renderDLock(s, Object.assign({ which: ctl.which || key }, ctl)) }; }
    if (id === 'slock') { var sc = RL.SLOCKS[ctl.which || key || Object.keys(RL.SLOCKS)[0]]; return { title: sc.title || '符锁', sub: '', html: RL.renderSLock(s, Object.assign({ which: ctl.which || key }, ctl)) }; }
    if (Plib.defs[id]) {
      Plib.init(id, s);
      return { title: Plib.defs[id].title || '', sub: '', html: '<div class="pz-wrap" data-pz="' + id + '">' + Plib.render(id, s, ctl) + '</div>' };
    }
    if (id === 'confirmEnd') {
      var which = ctl.which || key || (s.flags && RL.endMode ? RL.endMode(s) : 'normal');
      return ArtRef.confirmEndHTML(s, which, ctl);
    }
    if (ArtRef.CUSTOM_MODALS && ArtRef.CUSTOM_MODALS[id]) return ArtRef.CUSTOM_MODALS[id](key, s, ctl);
    if (id === 'item') {
      var it = RL.ITEMS[key]; if (!it) return { title: '', sub: '', html: '' };
      return { title: it.name, sub: '', html: '<div class="inspect-wrap">' + ArtRef.itemLargeSVG(key) + '<div class="doc-paper" style="font-size:15px;padding:10px 18px"><p style="margin:0">' + ArtRef.esc(it.desc + (it.back ? ' · ' + it.back : '')) + '</p></div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div></div>' };
    }
    if (id === 'doc' && RL.DOCS && RL.DOCS[key]) { var d = RL.DOCS[key]; return { title: d.title || '', sub: '', html: '<div class="doc-paper">' + (typeof d.html === 'function' ? d.html(s) : d.html) + '</div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>' }; }
    if (id === 'help') return ArtRef.helpHTML(s);
    if (id === 'menu') return ArtRef.menuHTML(s, ctl);
    return { title: '', sub: '', html: '' };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = RL;
})(typeof window !== 'undefined' ? window : globalThis);

/* ---------------- 内置双结局元数据 / 跨作记忆 ---------------- */
(function (root) {
  var RL = root.RL;
  RL.ON_ENDING = function (s, which) {
    var m = RL.ENDING_META;
    if (m && m.gameKey) {
      var write = RL._writeMeta || function (fn) {
        try {
          var cur = JSON.parse(localStorage.getItem('lake_four_phases_meta') || '{}') || {};
          fn(cur);
          localStorage.setItem('lake_four_phases_meta', JSON.stringify(cur));
        } catch (e) { /* ignore */ }
      };
      write(function (meta) {
        meta[m.gameKey] = meta[m.gameKey] || {};
        meta[m.gameKey][which] = true;
        meta[m.gameKey].code = m.code;
        meta[m.gameKey].cube = m.cubeColor;
        meta[m.gameKey].time = s.elapsed || 0;
        meta[m.gameKey].pagesFull = (s.pages || []).length >= (RL.PAGE_TOTAL || 4);
      });
    }
    if (RL.ON_ENDING_GAME) RL.ON_ENDING_GAME(s, which);
  };
  RL.ON_RETURN_ENDING = function (s) {
    var m = RL.ENDING_META;
    if (m && m.returnView && RL.VIEWS[m.returnView]) {
      s.view = m.returnView;
      s.scene = RL.VIEWS[m.returnView].room;
    }
    s.flags.returnedFromEnding = true;
    if (RL.ON_RETURN_ENDING_GAME) RL.ON_RETURN_ENDING_GAME(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);


/* ---------------- 锈湖式柜子特写：长按拉开、柜内逐个点取、绝不自动退出 ---------------- */
(function (root) {
  var RL = root.RL;
  RL.ZOOMABLE = RL.ZOOMABLE || {};
  function zdef(cuId) { return (RL.ZOOMABLE && RL.ZOOMABLE[cuId]) || null; }
  function partDef(z, key) {
    if (!z) return null;
    for (var i = 0; i < z.parts.length; i++) if (z.parts[i].key === key) return z.parts[i];
    return null;
  }
  RL.cuIsOpen = function (s, cuId, key) { return !!(s.flags && s.flags['cuOpen_' + cuId + '_' + key]); };
  RL.cuIsLocked = function (s, cuId, key) {
    var z = zdef(cuId), p = partDef(z, key);
    if (!z || !p) return false;
    if (p.lockFlag) return !s.flags[p.lockFlag];
    if (z.lockFlag) return !s.flags[z.lockFlag];
    return false;
  };
  RL.cuPartContents = function (s, cuId, key) {
    var z = zdef(cuId), out = [];
    if (!z) return out;
    if (key === undefined || key === null) {
      z.parts.forEach(function (pp) { out = out.concat(RL.cuPartContents(s, cuId, pp.key)); });
      return out;
    }
    var p = partDef(z, key);
    if (!p || !RL.cuIsOpen(s, cuId, key)) return out;
    (p.items || []).forEach(function (id) {
      if (s.flags['cuCl_' + cuId + '_' + key + '_' + id]) return;
      if (!RL.ITEMS[id]) return;
      // 已经在背包里的不重复显示（防异常重复领）
      if (RL.has(s, id)) return;
      out.push({ kind: 'item', id: id, token: 'item:' + id });
    });
    (p.pages || []).forEach(function (n) {
      if (RL.hasPage(s, n)) return;
      out.push({ kind: 'page', id: n, token: 'page:' + n });
    });
    return out;
  };
  RL.cuAllContents = function (s, cuId) {
    var z = zdef(cuId), out = [];
    if (!z) return out;
    z.parts.forEach(function (p) { out = out.concat(RL.cuPartContents(s, cuId, p.key)); });
    return out;
  };
  RL.cuOpenPart = function (s, cuId, key) {
    var z = zdef(cuId), p = partDef(z, key);
    if (!z || !p) return { ok: false };
    if (RL.cuIsLocked(s, cuId, key)) return { ok: false, locked: true };
    if (RL.cuIsOpen(s, cuId, key)) return { ok: true, already: true };
    s.flags['cuOpen_' + cuId + '_' + key] = true;
    s.flags.cuEverOpened = true;
    if (p.flag) s.flags[p.flag] = true;
    var ev = [];
    if (typeof p.onOpen === 'function') { var r = p.onOpen(s); if (r) ev = ev.concat(r); }
    RL.sweepTools(s);
    return { ok: true, first: true, events: ev };
  };
  RL.cuClaim = function (s, cuId, key, kind, id) {
    var z = zdef(cuId), p = partDef(z, key);
    if (!z || !p || !RL.cuIsOpen(s, cuId, key)) return { ok: false };
    if (kind === 'item') {
      id = id || p.items && p.items[0];
      if ((p.items || []).indexOf(id) < 0 || s.flags['cuCl_' + cuId + '_' + key + '_' + id] || RL.has(s, id)) return { ok: false };
      s.flags['cuCl_' + cuId + '_' + key + '_' + id] = true;
      s.flags['looted_' + cuId + '_' + id] = true;
      if (RL.COLLECT_FLAGS && RL.COLLECT_FLAGS[id]) s.flags[RL.COLLECT_FLAGS[id]] = true;
      RL.give(s, id);
      var ev = RL.evLines([RL.pickupLine(id)]);
      if (RL.CLAIM_ITEM_HOOKS && RL.CLAIM_ITEM_HOOKS[id]) RL.CLAIM_ITEM_HOOKS[id](s, ev);
      RL.sweepTools(s);
      return { ok: true, item: id, events: ev };
    }
    if (kind === 'page') {
      var n = parseInt(id, 10);
      if ((p.pages || []).indexOf(n) < 0 || RL.hasPage(s, n)) return { ok: false };
      s.flags['cuCl_' + cuId + '_' + key + '_p' + n] = true;
      var ev2 = RL.evSay('残页。');
      RL.pushPageNote(s, ev2, n);
      RL.sweepTools(s);
      return { ok: true, page: n, events: ev2 };
    }
    return { ok: false };
  };
  // 下一个可拿的物品（供测试/提示取第一个未拿的）
  RL.cuNextContent = function (s, cuId, key) {
    var list = key ? RL.cuPartContents(s, cuId, key) : RL.cuAllContents(s, cuId);
    return list.length ? list[0] : null;
  };
  RL.cuUnlockWithItem = function (s, cuId, itemId) {
    var z = zdef(cuId);
    if (!z || !z.itemUnlock) return { ok: false };
    if (z.itemUnlock.flag && s.flags[z.itemUnlock.flag]) return { ok: true, already: true, events: RL.evSay('已经开了。') };
    if (z.itemUnlock.item !== itemId || !RL.has(s, itemId)) return { ok: false, events: RL.evSay('钥匙不对。') };
    RL.take(s, itemId);
    if (z.itemUnlock.flag) s.flags[z.itemUnlock.flag] = true;
    s.flags['cuUnlocked_' + cuId] = true;
    RL.sweepTools(s);
    return { ok: true, events: RL.evSay('锁开了。') };
  };
})(typeof window !== 'undefined' ? window : globalThis);
