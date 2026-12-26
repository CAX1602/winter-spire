/* 冬相交互逻辑 A：门厅 gate、旋冰廊 grav、熔冰坊 forge（12 视角） */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var W = RL._W = RL._W || {};

  W.dispatch = function (table) {
    return function (s, id, item) {
      var h = table[id];
      return h ? h(s, id, item) : null;
    };
  };
  W.amb = function (line) {
    return function (s, id, item) { return item ? null : RL.evSay(line); };
  };
  W.lensLine = function (normalLine, lensLine) {
    return function (s, id, item) { return item ? null : RL.evSay(s.lensOn ? lensLine : normalLine); };
  };
  W.door = function (scene, line) {
    return function (s, id, item) {
      if (item) return null;
      return RL.evGoto(scene, RL.VIEW_DEFAULT[scene], line ? [line] : null);
    };
  };
  W.pz = function (key, okLine) {
    return function (s, id, item) {
      if (item) return null;
      if (!s.flags['pzDone_' + key]) return RL.evModal(key);
      return RL.evSay(okLine || '机关已归位。');
    };
  };
  W.dl = function (which, okLine) {
    return function (s, id, item) {
      if (item) return null;
      if (!s.flags[RL.DLOCKS[which].flag]) return RL.evModal('dlock', which);
      return RL.evSay(okLine || '锁已开。');
    };
  };
  W.sl = function (which, okLine) {
    return function (s, id, item) {
      if (item) return null;
      if (!s.flags[RL.SLOCKS[which].flag]) return RL.evModal('slock', which);
      return RL.evSay(okLine || '符锁已开。');
    };
  };
  W.page = function (n, gateFlag, lockedLine) {
    return function (s, id, item) {
      if (item) return null;
      if (s.flags['pg' + n] || RL.hasPage(s, n)) return RL.evSay('这页已收过了。');
      if (gateFlag && !s.flags[gateFlag]) return RL.evSay(lockedLine || '暗格还封着。');
      s.flags['pg' + n] = true;
      var ev = RL.evSay('拾起一页星图残页。');
      return RL.pushPageNote(s, ev, n);
    };
  };
  W.useOnce = function (itemId, flag, revealItems, okLine, doneLine, hintLine) {
    return function (s, id, item) {
      if (item) {
        if (item !== itemId) return null;
        if (s.flags[flag]) return RL.evSay('已经用过了。');
        s.flags[flag] = true;
        if (revealItems) RL.revealLoot(s, id, revealItems);
        return RL.evSay(okLine);
      }
      return RL.evSay(s.flags[flag] ? doneLine : hintLine);
    };
  };
  W.place = function (itemId, flag, placedLine, emptyLine) {
    return function (s, id, item) {
      if (item) {
        if (item !== itemId) return null;
        if (s.flags[flag]) return RL.evSay('已经嵌好了。');
        RL.take(s, itemId);
        s.flags[flag] = true;
        return RL.evSay(placedLine);
      }
      return RL.evSay(s.flags[flag] ? placedLine : emptyLine);
    };
  };
  W.readMeta = function () {
    try {
      if (typeof localStorage === 'undefined' || !localStorage.getItem) return {};
      return JSON.parse(localStorage.getItem('lake_four_phases_meta') || '{}') || {};
    } catch (e) { return {}; }
  };
  W.res = function (phaseKey, dlockFlag, revealHs, memId, okLine, noneLine) {
    return function (s, id, item) {
      if (item) return null;
      var m = W.readMeta()[phaseKey];
      if (m && (m.normal || m.true)) {
        s.flags[dlockFlag] = true;
        RL.revealLoot(s, revealHs, [memId]);
        return RL.evSay(okLine);
      }
      return RL.evSay(noneLine);
    };
  };
  W.openDoc = function (key) {
    return function (s, id, item) { return item ? null : RL.evModal('doc', key); };
  };

  // ---------------- gate 门厅 ----------------
  RL.HANDLERS.gate_n = W.dispatch({
    ped_sp: W.dl('w_code_sp', '白相祭座已开启。'),
    ped_su: W.dl('w_code_su', '黑相祭座已开启。'),
    ped_au: W.dl('w_code_au', '金相祭座已开启。'),
    door_grav: W.door('grav', '旋冰廊到了。'),
    gate_code_plate: W.openDoc('note_260')
  });

  RL.HANDLERS.gate_e = W.dispatch({
    slot_sp: W.place('mem_white', 'memPlaced_sp', '白相忆晶亮起。', '凹槽空着。'),
    slot_su: W.place('mem_black', 'memPlaced_su', '黑相忆晶归槽。', '凹槽空着。'),
    finale_door: function (s, id, item) {
      if (item) return null;
      return RL.evModal('confirmEnd', 'normal');
    },
    slot_au: W.place('mem_gold', 'memPlaced_au', '金相忆晶归槽。', '凹槽空着。'),
    slot_blue: W.place('blue_core', 'bluePlaced', '蓝方块落座，四相门亮了。', '主座缺一枚蓝方块。')
  });

  RL.HANDLERS.gate_s = W.dispatch({
    res_sp: W.res('spring', 'dl_w_code_sp_open', 'ped_sp', 'mem_white', '春相在共鸣。', '尚无春相回声，可拨锁。'),
    mural_sp: W.lensLine('白鸦巢下刻着 417。', '冰蓝荧光里，417 亮了。'),
    res_su: W.res('summer', 'dl_w_code_su_open', 'ped_su', 'mem_black', '夏相在共鸣。', '尚无夏相回声，可拨锁。'),
    door_forge: W.door('forge', '熔冰坊到了。'),
    mural_au: W.lensLine('铜钟下刻着 935。', '冰蓝荧光里，935 亮了。'),
    res_au: W.res('autumn', 'dl_w_code_au_open', 'ped_au', 'mem_gold', '秋相在共鸣。', '尚无秋相回声，可拨锁。'),
    door_observ: W.door('observ', '星象室到了。'),
    mural_su: W.lensLine('红帷幕下刻着 682。', '冰蓝荧光里，682 亮了。')
  });

  RL.HANDLERS.gate_w = W.dispatch({
    door_cube: W.door('cube', '方体圣所到了。'),
    page_1: W.page(1, null, ''),
    keeper: function (s, id, item) {
      if (item) return null;
      s.flags.keeperTalk = (s.flags.keeperTalk || 0) + 1;
      return RL.evLines([{ who: 'keeper', text: s.flags.keeperTalk % 2 ? '三块不够开门，得想起它们。' : '门倒着长，影子也是。' }]);
    },
    pz_rul: W.pz('wi_rule', '霜纹台已经解开了。'),
    door_prism: W.door('prism', '棱镜窟到了。')
  });

  // ---------------- grav 旋冰廊 ----------------
  RL.HANDLERS.grav_n = W.dispatch({
    grav_rune_col: W.amb('柱上刻着：灵视见真纹。'),
    grav_maze_clue: W.amb('三珠归洞，重力朝下。'),
    pz_rot: W.pz('wi_rotmaze', '旋冰盘已归位。'),
    grav_valve: W.amb('铜阀冻在半开处。'),
    grav_door_gate: W.door('gate', '回门厅。')
  });
  RL.HANDLERS.grav_e = W.dispatch({
    grav_lantern: W.amb('冰灯燃着青白的火。'),
    lens_wall: W.lensLine('冰面刻痕模糊，灵视下才清。', '灵视显出：星、浪、月。'),
    rune_box: W.sl('slock_aur', '极光符匣已开。'),
    grav_aurora_panel: W.amb('极光在冰玻璃后流动。'),
    grav_door_forge: W.door('forge', '去熔冰坊。')
  });
  RL.HANDLERS.grav_s = W.dispatch({
    grav_frost_pipe: W.amb('融水又冻成了冰。'),
    page_2: W.page(2, null, ''),
    ice_hole: W.useOnce('mag_fish', 'fishedUp', ['sun_sigil'], '磁钓器提出日芒铜印！', '冰窟下只剩黑水。', '冰窟深，得用磁钓器。'),
    grav_ice_barrel: W.amb('桶里冻着半截绳。'),
    grav_door_cube: W.door('cube', '去方体圣所。')
  });
  RL.HANDLERS.grav_w = W.dispatch({
    grav_wall_map: W.amb('铁栅下卡着金属光。'),
    grate: W.useOnce('wedge', 'grateOpen', ['brass_frame'], '铁栅撬开，露出黄铜镜框。', '铁栅已经开了。', '铁栅钉死，需要冰楔。'),
    grav_crate: W.amb('箱面印着旧星图。'),
    grav_door_observ: W.door('observ', '去星象室。')
  });

  // ---------------- forge 熔冰坊 ----------------
  RL.HANDLERS.forge_n = W.dispatch({
    forge_furnace: W.amb('炉膛冷，厚冰怕火种。'),
    forge_duct: W.amb('烟道通向棱镜窟。'),
    pz_mar: W.pz('wi_marble', '道岔机已分拣完。'),
    forge_note: W.amb('牌上刻着：同色入瓶。'),
    forge_door_gate: W.door('gate', '回门厅。')
  });
  RL.HANDLERS.forge_e = W.dispatch({
    forge_ice_crack: W.amb('厚冰得用火绒火种。'),
    ice_box: W.useOnce('ember', 'iceMelted', ['wedge'], '冰壳化了，露出精钢冰楔。', '铁盒已经空了。', '铁盒冻在厚冰里。'),
    forge_hammer: W.amb('锤柄冻裂了。'),
    forge_door_prism: W.door('prism', '去棱镜窟。')
  });
  RL.HANDLERS.forge_s = W.dispatch({
    forge_barrels: W.amb('桶里冻着碎冰。'),
    forge_vent: W.amb('风口挂满冰凌。'),
    forge_anvil: W.amb('铁砧凝着蓝霜。'),
    forge_bellows: W.amb('风箱拉杆锈死。'),
    forge_door_observ: W.door('observ', '去星象室。')
  });
  RL.HANDLERS.forge_w = W.dispatch({
    forge_cabinet: W.amb('抽屉冻住了。'),
    forge_pipes: W.amb('铜管里结着冰。'),
    forge_window: W.amb('窗外是倒悬的冰湖。'),
    forge_lamp: W.amb('灯罩凝着霜花。')
  });
})(typeof window !== 'undefined' ? window : globalThis);
