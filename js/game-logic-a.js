/* 冬相特写版交互 A：塔门冰厅 gate 四面（n/s/e/w）与特写柜统一回退 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = {};
  function say(t) { return RL.evSay(t); }

  function zoomCabFallback(s, id, item) {
    if (!item) return null;
    var z = RL.ZOOMABLE && RL.ZOOMABLE[id];
    if (id === 'cab_shrine' && item === 'ice_key' && z && z.itemUnlock) {
      var r = RL.cuUnlockWithItem(s, id, 'ice_key');
      var ev = r.events || [];
      if (r.ok) ev.push({ t: 'closeup', id: 'cab_shrine' });
      return ev;
    }
    return say('空手点柜子拉近，在特写里拉开。');
  }
  RL.zoomCabFallback = zoomCabFallback;

  function pz(key, name) {
    return function (s, id, item) {
      if (item) return say('机关台用不上这个。');
      if (!s.flags['pzDone_' + key]) return RL.evModal(key);
      return say(name + '已经归位。');
    };
  }
  function pedDl(which, flag, okText) {
    return function (s, id, item) {
      if (item) return say('碑座锁要拨三位数字，空手点碑座。');
      if (!s.flags[flag]) return RL.evModal('dlock', which);
      return say(okText);
    };
  }
  function place(itemId, flag, okLine, emptyLine, doneLine) {
    return function (s, id, item) {
      if (item === itemId) {
        if (s.flags[flag]) return say(doneLine);
        RL.take(s, itemId);
        s.flags[flag] = true;
        return say(okLine);
      }
      if (item) return say('这里嵌不上这件东西。');
      return say(s.flags[flag] ? doneLine : emptyLine);
    };
  }
  function useOnce(itemId, flag, revealItems, okLine, doneLine, hintLine, needItemLine) {
    return function (s, id, item) {
      if (item === itemId) {
        if (s.flags[flag]) return say(doneLine);
        s.flags[flag] = true;
        if (revealItems) RL.revealLoot(s, id, revealItems);
        return say(okLine);
      }
      if (item) return say(needItemLine || '用不上这个。');
      return say(s.flags[flag] ? doneLine : hintLine);
    };
  }
  function readMeta() {
    try {
      if (typeof localStorage === 'undefined' || !localStorage.getItem) return {};
      return JSON.parse(localStorage.getItem('lake_four_phases_meta') || '{}') || {};
    } catch (e) { return {}; }
  }
  function resonance(phaseKey, dlockFlag, pedHs, memId, phaseName, noneLine) {
    return function (s, id, item) {
      if (item) return say('水晶只回应前相的印章回声。');
      var m = readMeta()[phaseKey];
      if (m && (m.normal || m.true)) {
        if (s.flags[dlockFlag]) return say('前相回声已化作忆晶入座。');
        s.flags[dlockFlag] = true;
        RL.revealLoot(s, pedHs, [memId]);
        return say(phaseName + '在共鸣，祭座应声开了。');
      }
      return say(noneLine);
    };
  }

  // gate_n：白/黑/金三相碑座（A/C/D）+ 三颗前相同源共鸣水晶（B/E/F）
  RL.HANDLERS.gate_n = function (s, id, item) {
    if (id === 'ped_sp') return pedDl('w_code_sp', 'dl_w_code_sp_open', '白相祭座已开。')(s, id, item);
    if (id === 'ped_su') return pedDl('w_code_su', 'dl_w_code_su_open', '黑相祭座已开。')(s, id, item);
    if (id === 'ped_au') return pedDl('w_code_au', 'dl_w_code_au_open', '金相祭座已开。')(s, id, item);
    if (id === 'res_sp') return resonance('spring', 'dl_w_code_sp_open', 'ped_sp', 'mem_white', '春相', '尚无春相回声，可去北墙手拨碑座锁。')(s, id, item);
    if (id === 'res_su') return resonance('summer', 'dl_w_code_su_open', 'ped_su', 'mem_black', '夏相', '尚无夏相回声，可去北墙手拨碑座锁。')(s, id, item);
    if (id === 'res_au') return resonance('autumn', 'dl_w_code_au_open', 'ped_au', 'mem_gold', '秋相', '尚无秋相回声，可去北墙手拨碑座锁。')(s, id, item);
    return null;
  };

  // gate_s：四相之门终局墙（蓝方主座、三忆晶凹槽、四相之门双扇巨门、霜晶立柜）
  RL.HANDLERS.gate_s = function (s, id, item) {
    if (id === 'slot_blue') return place('blue_core', 'bluePlaced', '蓝方块落座，四相门亮了第一圈。', '蓝方主座空着，缺蓝方块核心。', '蓝方主座上的蓝方块亮着。')(s, id, item);
    if (id === 'slot_sp') return place('mem_white', 'memPlaced_sp', '白相忆晶落进白槽，亮了一圈。', '凹槽空着，缺白相忆晶。', '白相忆晶在槽里发光。')(s, id, item);
    if (id === 'slot_su') return place('mem_black', 'memPlaced_su', '黑相忆晶落进黑槽。', '凹槽空着，缺黑相忆晶。', '黑相忆晶在柱座里发光。')(s, id, item);
    if (id === 'slot_au') return place('mem_gold', 'memPlaced_au', '金相忆晶落进金槽。', '凹槽空着，缺金相忆晶。', '金相忆晶在嵌板里发光。')(s, id, item);
    if (id === 'finale_door') {
      if (item === 'star_flame') {
        if (s.flags.doorIgnited) return say('白夜星火已在门芯里燃烧。');
        RL.take(s, 'star_flame');
        s.flags.doorIgnited = true;
        return say('白夜星火注进门芯，倒悬的门纹一点点转正！');
      }
      if (item) return say('门芯只认白夜星火，空手点门可启门。');
      return RL.evModal('confirmEnd', 'normal');
    }
    if (id === 'cab_grav') return zoomCabFallback(s, id, item);
    return null;
  };

  // gate_e：通往炉窟的唯一互通门、门牌、霜纹台 wi_rule、四象台 wi_sudoku、冰窗、塔门高立柜
  RL.HANDLERS.gate_e = function (s, id, item) {
    if (id === 'door_to_forge') return RL.evGoto('forge', 'forge_w', ['炉火烘脸，暖光扑面。']);
    if (id === 'hs_forge_plaque') return say('门后是暖橙色的熔冰炉窟。');
    if (id === 'pz_rul') return pz('wi_rule', '霜纹台')(s, id, item);
    if (id === 'pz_sud') return pz('wi_sudoku', '四象台')(s, id, item);
    if (id === 'hs_frost_window') {
      if (item) return say('冰窗用不上这个。');
      return say('冰玻璃外极光贴着冰湖流动。');
    }
    if (id === 'cab_gate') return zoomCabFallback(s, id, item);
    return null;
  };

  // gate_w：地面铁栅、滚珠提示牌、旋冰台 wi_rotmaze、蓝铜星柜、260 铜牌、全空冰柜
  RL.HANDLERS.gate_w = function (s, id, item) {
    if (id === 'grate') return useOnce('wedge', 'grateOpen', ['brass_frame'], '冰楔撬开铁栅，下面卡着一圈黄铜镜框——点 ▼ 收。', '铁栅已经撬开了。', '铁栅钉死，缝里卡着金属光。', '铁栅得用硬楔子撬。')(s, id, item);
    if (id === 'hs_maze_clue') {
      if (item) return say('提示牌用不上这个。');
      return say('三颗珠子顺着斜坡滚进同色的洞，转盘只转直角。');
    }
    if (id === 'pz_rot') return pz('wi_rotmaze', '旋冰台')(s, id, item);
    if (id === 'star_cab') {
      if (item) return say('蓝铜星柜要拨三位数字，空手点它。');
      if (!s.flags.dl_w_code_bl_open) return RL.evModal('dlock', 'w_code_bl');
      return say('蓝铜星柜已开。');
    }
    if (id === 'observ_260_plate') {
      if (item) return say('铜牌上用不上这个。');
      return RL.evModal('doc', 'note_260');
    }
    if (id === 'cab_frost_locker') return zoomCabFallback(s, id, item);
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
