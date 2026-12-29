/* 《湖之四相》通用音频层（四部共用）：真实 CC0 拟音（内嵌 base64 → Web Audio，file:// 零 fetch）+ 已调低的柔和环境底音 + 稀疏小调八音盒泛音 + 长按木抽屉摩擦实时声 */
(function (root) {
  'use strict';
  function getSamples() { try { if (typeof SFX_B64 !== 'undefined' && SFX_B64) return SFX_B64; } catch (e) {} return root.SFX_B64 || {}; }
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    root.AVA = { isRunning: function () { return false; }, setMuted: function () {}, getMuted: function () { return false; }, decodedCount: function () { return 0; }, totalSamples: function () { return Object.keys(getSamples()).length; }, ctxState: function () { return 'node'; } };
    return;
  }

  var ctx = null, master = null, sfxBus = null, musicBus = null, verb = null;
  var buffers = {}, decoded = 0, decodeFailed = 0;
  var muted = false, onMuteChange = null;
  var pinkBuf = null, decodedStarted = false;
  var drone = null, motifTimer = null, rub = null;
  var lastT = {}, prev = null;

  function nowMs() { return (typeof performance !== 'undefined' ? performance.now() : Date.now()); }
  function throttle(key, ms) {
    var t = nowMs();
    if (lastT[key] && t - lastT[key] < ms) return false;
    lastT[key] = t; return true;
  }
  function makeImpulse(sec, decay) {
    var len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }
  function makeNoiseBuf(seconds) {
    var len = Math.floor(ctx.sampleRate * seconds), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    return buf;
  }

  function ensure() {
    if (typeof window.AudioContext === 'undefined' && typeof window.webkitAudioContext === 'undefined') return null;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      try { ctx = new AC(); } catch (e) { return null; }
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.85; master.connect(ctx.destination);
      sfxBus = ctx.createGain(); sfxBus.gain.value = 0.88; sfxBus.connect(master);
      musicBus = ctx.createGain(); musicBus.gain.value = 0.42; musicBus.connect(master);
      verb = ctx.createConvolver(); verb.buffer = makeImpulse(3.2, 2.8);
      var vg = ctx.createGain(); vg.gain.value = 0.45; verb.connect(vg); vg.connect(master);
      musicBus.connect(verb);
      var send = ctx.createGain(); send.gain.value = 0.15; sfxBus.connect(send); send.connect(verb);
      pinkBuf = makeNoiseBuf(3.0);
      startDrone();
      maybeDecodeAll();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function maybeDecodeAll() {
    if (decodedStarted || !ctx) return;
    var map = getSamples(), keys = Object.keys(map || {});
    if (!keys.length) return;
    decodedStarted = true;
    decodeMap(map, keys);
  }
  function decodeMap(SAMPLES, keys) {
    keys.forEach(function (k) {
      try {
        var bin = atob(SAMPLES[k].split(',')[1]), ab = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) ab[i] = bin.charCodeAt(i);
        ctx.decodeAudioData(ab.buffer, function (buf) { buffers[k] = buf; decoded++; }, function () { decodeFailed++; });
      } catch (e) { decodeFailed++; }
    });
  }

  function play(name, o) {
    o = o || {};
    if (muted || !ctx || ctx.state !== 'running') return;
    var b = buffers[name]; if (!b) return;
    if (!o.noThrottle && !throttle('s_' + name, o.cooldown || 45)) return;
    var src = ctx.createBufferSource(); src.buffer = b;
    try { var lg = root.__sfxLog = root.__sfxLog || []; lg.push(name); if (lg.length > 200) lg.shift(); } catch (e) {}
    src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() - 0.5) * (o.spread === undefined ? 0.07 : o.spread));
    var g = ctx.createGain(); g.gain.value = o.vol === undefined ? 0.6 : o.vol;
    src.connect(g); g.connect(o.bus || sfxBus);
    src.start(ctx.currentTime);
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function bellNote(freq, when, dur, vol, dest) {
    if (!ctx) return;
    var t = when || ctx.currentTime;
    [[1, 1, dur], [2.0, 0.22, dur * 0.55], [2.98, 0.08, dur * 0.3]].forEach(function (p) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = freq * p[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * p[1], t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      o.connect(g); g.connect(dest || verb);
      o.start(t); o.stop(t + p[2] + 0.05);
    });
  }

  function chimeSolve() {
    if (!ctx || muted) return;
    var t = ctx.currentTime;
    [293.66, 349.23, 440, 587.33].forEach(function (f, i) { bellNote(f, t + i * 0.11, 3.4, 0.11, verb); });
    play('metalMed', { vol: 0.4, rate: 0.95 });
    play('latch', { vol: 0.36, rate: 1.05 });
  }
  function chimeLock() {
    if (!ctx || muted) return;
    play('latch', { vol: 0.62, rate: 1.0, cooldown: 0 });
    play('metalMed', { vol: 0.32, rate: 1.25, cooldown: 0 });
    bellNote(587.33, ctx.currentTime + 0.05, 1.8, 0.07, verb);
  }
  function shimmer() {
    if (!ctx || muted || ctx.state !== 'running') return;
    var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(1240, t + 0.45);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g); g.connect(verb); o.start(t); o.stop(t + 1.5);
  }
  function whoosh(down) {
    if (!ctx || muted || ctx.state !== 'running') return;
    var t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = pinkBuf; src.loop = true;
    f.type = 'bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(down ? 900 : 350, t); f.frequency.exponentialRampToValueAtTime(down ? 300 : 950, t + 0.22);
    g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.18, t + 0.05); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    src.connect(f); f.connect(g); g.connect(sfxBus); src.start(t); src.stop(t + 0.3);
  }

  // 已按试玩反馈降晕处理：音量降到约原来的 1/4、基频提高一个八度去掉 73Hz 低频轰鸣、风声空气层降到约 1/3
  function startDrone() {
    if (drone || !ctx) return;
    var g = ctx.createGain(); g.gain.value = 0.055; g.connect(musicBus);
    var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; f.Q.value = 0.5; f.connect(g);
    var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 146.83; // D3 而非 D2
    var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 220.0;   // A3 柔五度
    var o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = 147.0;  // 极轻微失谐暖色
    var g2 = ctx.createGain(); g2.gain.value = 0.25;
    o1.connect(f); o3.connect(f); o2.connect(g2); g2.connect(f);
    o1.start(); o2.start(); o3.start();
    var n = ctx.createBufferSource(); n.buffer = pinkBuf; n.loop = true;
    var nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 340; nf.Q.value = 0.6;
    var ng = ctx.createGain(); ng.gain.value = 0.016; // 原 0.05 → 0.016
    n.connect(nf); nf.connect(ng); ng.connect(musicBus);
    var lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.06;
    var lg = ctx.createGain(); lg.gain.value = 60;
    lfo.connect(lg); lg.connect(nf.frequency);
    n.start(); lfo.start();
    drone = { o1: o1, o2: o2, o3: o3, f: f, g: g };
    scheduleMotif();
  }

  function scheduleMotif() {
    if (motifTimer) clearTimeout(motifTimer);
    motifTimer = setTimeout(function () {
      try {
        if (ctx && ctx.state === 'running' && !muted && !document.hidden) {
          var scale = [293.66, 329.63, 349.23, 440.0, 493.88, 587.33]; // D 多利亚柔和音阶，减少刺耳半音
          var base = ctx.currentTime + 0.05, len = Math.random() < 0.6 ? 1 : 2;
          var idx = Math.floor(Math.random() * scale.length);
          for (var i = 0; i < len; i++) {
            idx = Math.max(0, Math.min(scale.length - 1, idx + (i === 0 ? 0 : (Math.random() < 0.5 ? -1 : 1))));
            bellNote(scale[idx], base + i * 0.72, 4.0, 0.062, verb);
          }
          if (Math.random() < 0.05) {
            var bg = ctx.createBiquadFilter(); bg.type = 'lowpass'; bg.frequency.value = 420; bg.connect(verb);
            play('bell', { vol: 0.16, rate: 0.82, bus: bg, noThrottle: true });
          }
        }
      } catch (e) {}
      scheduleMotif();
    }, 11000 + Math.random() * 12000);
  }

  function startRub(key) {
    if (!ensure() || ctx.state !== 'running' || muted) return;
    stopRubSilent();
    var src = ctx.createBufferSource(); src.buffer = pinkBuf; src.loop = true;
    var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 380; f.Q.value = 2.2;
    var g = ctx.createGain(); g.gain.setValueAtTime(0.001, ctx.currentTime); g.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.25);
    src.connect(f); f.connect(g); g.connect(sfxBus); src.start();
    var t0 = performance.now();
    rub = { key: key, src: src, f: f, g: g, t0: t0, timer: setInterval(function () {
      if (!rub || !ctx) return;
      var st = window.__QUAD && window.__QUAD.getState();
      if (st && st.closeUp && RL.cuIsOpen(st, st.closeUp, key)) { stopRub(true); return; }
      var el = (performance.now() - t0) / 1000;
      f.frequency.setTargetAtTime(360 + Math.min(1, el / 0.65) * 240, ctx.currentTime, 0.05);
      g.gain.setTargetAtTime(0.12 + Math.min(1, el / 0.65) * 0.1, ctx.currentTime, 0.06);
    }, 35) };
    play('creak1', { vol: 0.3, rate: 1.1, cooldown: 0 });
  }
  function stopRubSilent() {
    if (!rub) return;
    clearInterval(rub.timer);
    try { rub.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.03); rub.src.stop(ctx.currentTime + 0.12); } catch (e) {}
    rub = null;
  }
  function playDrawerOpen() {
    if (!throttle('drawer_open_fx', 340)) return;
    play(Math.random() < 0.5 ? 'drawerOpen1' : 'drawerOpen2', { vol: 0.68, rate: 1.0, noThrottle: true });
  }
  function stopRub(opened) {
    if (!rub) return;
    stopRubSilent();
    if (opened) {
      playDrawerOpen();
      play('latch', { vol: 0.25, rate: 1.2, cooldown: 0 });
    } else play('drawerClose', { vol: 0.3, rate: 1.05, cooldown: 180 });
  }

  function openPartCount(s) {
    if (!s || !RL.ZOOMABLE) return 0;
    var n = 0;
    Object.keys(RL.ZOOMABLE).forEach(function (cid) { RL.ZOOMABLE[cid].parts.forEach(function (p) { if (RL.cuIsOpen(s, cid, p.key)) n++; }); });
    return n;
  }
  function lockFlagCount() {
    var n = 0, st = window.__QUAD.getState(); if (!st) return 0;
    ['DLOCKS', 'SLOCKS'].forEach(function (k) {
      var d = RL[k] || {};
      Object.keys(d).forEach(function (id) { if (d[id].flag && st.flags[d[id].flag]) n++; });
    });
    return n;
  }
  function solvedCount(s) {
    var n = 0; for (var k in s.flags) if (k.indexOf('pzDone_') === 0 && s.flags[k]) n++; return n;
  }

  function poll() {
    if (!ctx || ctx.state !== 'running') return;
    var Q = window.__QUAD; if (!Q || !Q.getState) return;
    var s = Q.getState(), inG = Q.isInGame() && !!s;
    if (!inG) { stopRubSilent(); prev = null; return; }
    var cu = s.closeUp || null;
    if (!prev) {
      prev = { view: s.view, scene: s.scene, cu: cu, inv: s.inventory.length, pages: s.pages.length, openP: openPartCount(s), solved: solvedCount(s), locks: lockFlagCount(), lens: !!s.lensOn, cine: Q.isCinema() };
      return;
    }
    var cur = { view: s.view, scene: s.scene, cu: cu, inv: s.inventory.length, pages: s.pages.length, openP: openPartCount(s), solved: solvedCount(s), locks: lockFlagCount(), lens: !!s.lensOn, cine: Q.isCinema() };
    if (!prev.cu && cur.cu) whoosh(false);
    else if (prev.cu && !cur.cu) { play('bookClose', { vol: 0.3, rate: 1.15 }); whoosh(true); }

    if (!cu && prev.view !== cur.view) {
      play(pick(['step1', 'step2', 'step3']), { vol: 0.4, rate: 0.95, cooldown: 150 });
      if (prev.scene !== cur.scene) {
        play('drawerOpen2', { vol: 0.32, rate: 0.78, cooldown: 200 });
        if (drone) {
          var t = ctx.currentTime, warm = cur.scene === Object.keys(RL.VIEWS).map(function (k) { return RL.VIEWS[k].room; }).filter(function (v, i, a) { return a.indexOf(v) === i; })[1];
          var rootF = cur.scene === warm ? 174.61 : 146.83; // 第一房 D3、第二房 F3
          drone.o1.frequency.setTargetAtTime(rootF, t, 1.2);
          drone.o3.frequency.setTargetAtTime(rootF * 1.001, t, 1.2);
          drone.o2.frequency.setTargetAtTime(rootF * 1.5, t, 1.2);
          drone.g.gain.setTargetAtTime(cur.scene === warm ? 0.045 : 0.055, t, 1.2);
        }
      }
    }
    if (cur.openP > prev.openP && !rub) playDrawerOpen();
    if (cur.pages > prev.pages) { play(Math.random() < 0.5 ? 'paper1' : 'paper2', { vol: 0.72, cooldown: 80 }); bellNote(880, ctx.currentTime, 1.4, 0.04, verb); }
    if (cur.inv > prev.inv) { play('leather', { vol: 0.52, cooldown: 90 }); bellNote(660, ctx.currentTime, 1.2, 0.04, verb); }
    if (cur.inv < prev.inv && cur.cu === prev.cu && !Q.hasModal()) { play('cloth1', { vol: 0.25, rate: 1.15, cooldown: 180 }); }
    if (cur.solved > prev.solved) chimeSolve();
    if (cur.locks > prev.locks) chimeLock();
    if (cur.lens !== prev.lens) { play('switch', { vol: 0.42, cooldown: 80 }); shimmer(); }
    if (!prev.cine && cur.cine) { play('bell', { vol: 0.42, rate: 0.68, cooldown: 200 }); bellNote(146.83, ctx.currentTime, 5.0, 0.11, verb); }
    prev = cur;
  }

  function onClickCapture(ev) {
    if (!ctx || ctx.state !== 'running' || muted) return;
    var t = ev.target; if (!t || !t.closest) return;
    if (t.closest('#turn-left, #turn-right, #cu-back, [data-close-modal]')) return;
    if (t.closest('#inv-fold')) { play('woodLight', { vol: 0.38, rate: 1.2, cooldown: 0 }); return; }
    if (t.closest('.inv-slot')) { play('cloth1', { vol: 0.36, cooldown: 40 }); return; }
    if (t.closest('[data-cu-item]')) { play('leather', { vol: 0.48, cooldown: 0 }); return; }
    if (t.closest('[data-digit-up], [data-digit-down]')) { play('metalTick', { vol: 0.4, rate: 1.35, cooldown: 25 }); return; }
    if (t.closest('[data-sym-prev], [data-sym-next]')) { play('metalTick', { vol: 0.38, rate: 1.1, cooldown: 25 }); return; }
    if (t.closest('[data-dlock-ok], [data-slock-ok]')) {
      setTimeout(function () {
        if (!ctx || muted) return;
        var m = window.__QUAD.getModal();
        if (m && (m.id === 'dlock' || m.id === 'slock')) play('woodHeavy', { vol: 0.48, rate: 0.7, cooldown: 0 });
      }, 240);
      return;
    }
    var inPlib = t.closest('.modal-card [data-act]');
    if (inPlib && !t.closest('[data-idx="normal"], [data-idx="true"]')) play('woodLight', { vol: 0.18, rate: 1.3, spread: 0.14, cooldown: 35 });
  }

  function initListeners() {
    window.addEventListener('pointerdown', function () { if (!muted) ensure(); }, true);
    window.addEventListener('keydown', function () { if (!muted) ensure(); }, true);
    document.addEventListener('click', onClickCapture, true);
    window.addEventListener('mousedown', function (ev) {
      if (!ev.target || !ev.target.closest) return;
      var el = ev.target.closest('[data-cu-pull]');
      if (!el) return;
      var st = window.__QUAD && window.__QUAD.getState();
      if (!st || !st.closeUp) return;
      var key = el.getAttribute('data-cu-pull');
      if (RL.cuIsLocked(st, st.closeUp, key)) {
        play('latch', { vol: 0.52, rate: 1.35, cooldown: 0 });
        play('metalTick', { vol: 0.38, rate: 0.85, cooldown: 0 });
      } else startRub(key);
    }, true);
    window.addEventListener('mouseup', function () { if (rub) stopRub(false); }, true);
    window.addEventListener('blur', function () { if (rub) stopRub(false); }, true);
    setInterval(poll, 65);
    setInterval(maybeDecodeAll, 500);
    if (!Object.keys(getSamples()).length && !document.querySelector('script[data-av-data]')) {
      var sc = document.createElement('script');
      sc.src = 'js/phase-audio-data.js';
      sc.async = true;
      sc.setAttribute('data-av-data', '1');
      (document.head || document.body).appendChild(sc);
    }
  }

  root.AVA = {
    ensure: ensure,
    setMuted: function (m) {
      muted = !!m;
      if (ctx && master) master.gain.setTargetAtTime(muted ? 0 : 0.85, ctx.currentTime, 0.08);
      if (!muted) ensure();
      if (onMuteChange) onMuteChange(muted);
    },
    getMuted: function () { return muted; },
    setOnMuteChange: function (fn) { onMuteChange = fn; },
    isRunning: function () { return !!(ctx && ctx.state === 'running'); },
    ctxState: function () { return ctx ? ctx.state : 'none'; },
    decodedCount: function () { return decoded; },
    decodeFailed: function () { return decodeFailed; },
    totalSamples: function () { return Object.keys(getSamples()).length; },
    isRubbing: function () { return !!rub; },
    debugDrone: function () { return drone ? { gain: drone.g.gain.value, root: drone.o1.frequency.value, windGain: 0.016 } : null; },
    play: play
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initListeners);
  else initListeners();
})(typeof window !== 'undefined' ? window : globalThis);
