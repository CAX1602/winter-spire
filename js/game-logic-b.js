/* 冬相交互逻辑 B：星象室 observ、棱镜窟 prism、方体圣所 cube（12 视角） */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var W = RL._W;

  // ---------------- observ 星象室 ----------------
  RL.HANDLERS.observ_n = W.dispatch({
    observ_globe: W.amb('湖在星图的正中央。'),
    observ_star_dome: W.amb('四象各归其宫。'),
    pz_sud: W.pz('wi_sudoku', '四象冰宫已点亮。'),
    observ_door_gate: W.door('gate', '回门厅。'),
    observ_ring: W.amb('铜环指向蓝相。')
  });
  RL.HANDLERS.observ_e = W.dispatch({
    observ_sun_chart: W.amb('铜印应嵌在日轮心。'),
    sun_dial: W.useOnce('sun_sigil', 'sunSealOpen', null, '铜印嵌入，星匣封门开了。', '日轮盘转得正稳。', '日轮心空着，缺一枚铜印。'),
    page_4: W.page(4, 'sunSealOpen', '星匣被日轮封着。'),
    observ_door_prism: W.door('prism', '去棱镜窟。')
  });
  RL.HANDLERS.observ_s = W.dispatch({
    observ_telescope: W.amb('镜筒里只有极光。'),
    observ_orrery: W.amb('五环少了一颗蓝星。'),
    observ_lectern: W.amb('星历停在冬至。'),
    observ_jars: W.amb('瓶里封着星辉。'),
    observ_door_cube: W.door('cube', '去方体圣所。')
  });
  RL.HANDLERS.observ_w = W.dispatch({
    observ_stool: W.amb('凳上落满薄霜。'),
    observ_260_plate: W.amb('铜牌数字：260。'),
    star_cab: W.dl('w_code_bl', '蓝铜星柜已开。'),
    observ_lens_stand: W.amb('磨镜要冰晶与星银砂。')
  });

  // ---------------- prism 棱镜窟 ----------------
  RL.HANDLERS.prism_n = W.dispatch({
    prism_curtain_a: W.amb('红帷幕后空空的。'),
    prism_beams: W.amb('四色光叠成一道白。'),
    pz_pha: W.pz('wi_phase', '四相叠片已重合。'),
    prism_door_gate: W.door('gate', '回门厅。'),
    prism_crystal_hang: W.amb('晶里折着四季。')
  });
  RL.HANDLERS.prism_e = W.dispatch({
    prism_light_clue: W.amb('铜镜归座，光才会聚。'),
    mirror_socket: W.useOnce('star_mirror', 'mirrorSet', null, '铜镜归座，折光室亮了。', '主镜映着极光。', '镜座空着，缺一面铜镜。'),
    page_3: W.page(3, 'mirrorSet', '光没聚齐，镜匣不开。'),
    prism_door_cube: W.door('cube', '去方体圣所。')
  });
  RL.HANDLERS.prism_s = W.dispatch({
    prism_sconce: W.amb('烛火朝门厅斜。'),
    brazier: W.useOnce('oil_flask', 'brazierLit', ['star_mirror'], '火油燃起，落下一面星象铜镜。', '火盆烧得正暖。', '火盆冷透了，缺火油。'),
    prism_stairs: W.amb('阶下封着厚冰。'),
    prism_door_forge: W.door('forge', '去熔冰坊。')
  });
  RL.HANDLERS.prism_w = W.dispatch({
    prism_rune_clue: W.amb('光束依次落在菱、日、三角。'),
    prism_box: W.sl('slock_prism', '折面符匣已开。'),
    prism_optics: W.amb('刻度盘指着蓝相。'),
    prism_hang_prism: W.amb('光在顶上拐了弯。')
  });

  // ---------------- cube 方体圣所 ----------------
  RL.HANDLERS.cube_n = W.dispatch({
    cube_monolith_l: W.amb('碑面朝内，像一口井。'),
    cube_net_clue: W.amb('六面折起，蓝心自现。'),
    pz_net: W.pz('wi_net', '立方折面已成形。'),
    cube_door_gate: W.door('gate', '回门厅。'),
    cube_halo: W.amb('蓝方是最后一块。')
  });
  RL.HANDLERS.cube_e = W.dispatch({
    cube_blue_pillar: W.amb('方尖碑里冻着蓝光。'),
    cube_260_altar: W.lensLine('蓝相铜牌刻着 260。', '灵视里 260 蓝光大盛。'),
    cube_cube_statue: W.amb('四相里它最沉默。'),
    cube_door_observ: W.door('observ', '去星象室。')
  });
  RL.HANDLERS.cube_s = W.dispatch({
    cube_shrine_clue: W.amb('钥匙藏在折光符匣里。'),
    ice_shrine: W.useOnce('ice_key', 'iceShrineOpen', null, '铜钥转动，冰龛封门化了。', '冰龛已经开了。', '冰龛锁着，要霜纹铜钥。'),
    page_5: W.page(5, 'iceShrineOpen', '冰龛未开，这页取不下。'),
    cube_door_prism: W.door('prism', '去棱镜窟。')
  });
  RL.HANDLERS.cube_w = W.dispatch({
    cube_ring_mural: W.amb('白黑金蓝，各归其位。'),
    cube_mirror_pool: W.amb('塔影比塔先动。'),
    cube_altar_off: W.amb('这里供过四块方块。'),
    cube_lantern: W.amb('灯焰一动不动。')
  });
})(typeof window !== 'undefined' ? window : globalThis);
