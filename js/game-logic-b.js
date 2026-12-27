/* 冬相特写版交互 B：熔冰炉窟 forge 四面（w/n/e/s） */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = RL.HANDLERS || {};
  function say(t) { return RL.evSay(t); }
  function cab(s, id, item) { return RL.zoomCabFallback(s, id, item); }
  function pz(key, name) {
    return function (s, id, item) {
      if (item) return say('机关台用不上这个。');
      if (!s.flags['pzDone_' + key]) return RL.evModal(key);
      return say(name + '已经归位。');
    };
  }

  // forge_w：回冰厅门、聚光铭牌、主镜石柱铜座、日轮铜盘、镜匣残页 3、星匣残页 4
  RL.HANDLERS.forge_w = function (s, id, item) {
    if (id === 'door_to_gate') return RL.evGoto('gate', 'gate_e', ['塔门冰厅到了。']);
    if (id === 'prism_light_clue') return say('铜镜归座聚光，日轮转开星匣。');
    if (id === 'mirror_socket') {
      if (item === 'star_mirror') {
        if (s.flags.mirrorSet) return say('铜镜已经嵌在镜座里了。');
        s.flags.mirrorSet = true;
        return say('铜镜归座，折光室亮起暖光！');
      }
      if (item) return say('镜座只嵌星象铜镜。');
      return say(s.flags.mirrorSet ? '铜镜映着暖光，主光束已经聚齐。' : '主镜铜座空着，缺一面星象铜镜。');
    }
    if (id === 'sun_dial') {
      if (item === 'sun_sigil') {
        if (s.flags.sunSealOpen) return say('日芒铜印已经嵌在日轮中心。');
        s.flags.sunSealOpen = true;
        return say('日芒铜印嵌入，日轮转动，星匣封门开了！');
      }
      if (item) return say('日轮中心只嵌日芒铜印。');
      return say(s.flags.sunSealOpen ? '日轮盘转得正稳。' : '日轮心空着，缺一枚日芒铜印。');
    }
    if (id === 'page_3') {
      if (item) return say('空手点展框取这页星图。');
      if (s.flags.mirrorSet && !RL.hasPage(s, 3)) {
        s.flags.pg3 = true;
        return RL.pushPageNote(s, say('镜匣光启，取下星图残页。'), 3);
      }
      return say(s.flags.mirrorSet ? '镜匣已空。' : '光没聚齐，镜匣封着。');
    }
    if (id === 'page_4') {
      if (item) return say('空手点开星匣取这页星图。');
      if (s.flags.sunSealOpen && !RL.hasPage(s, 4)) {
        s.flags.pg4 = true;
        return RL.pushPageNote(s, say('星匣开启，取出第四页星图。'), 4);
      }
      return say(s.flags.sunSealOpen ? '星匣已空。' : '星匣被日轮封着。');
    }
    return null;
  };

  // forge_n：熔冰炉膛（封后炼星火）、烟道铜管、道岔台 wi_marble、冻铁盒、料斗牌、旧档案铁柜
  RL.HANDLERS.forge_n = function (s, id, item) {
    if (id === 'forge_furnace') {
      if (item === 'ember_star') {
        if (s.flags.starForged) return say('星髓已经炼成了炉火。');
        RL.take(s, 'ember_star');
        s.flags.starForged = true;
        RL.revealLoot(s, 'forge_furnace', ['star_flame']);
        return say('星髓在炉心里炸开一朵白火——点 ▼ 收白夜星火。');
      }
      if (item) return say('炉膛用不上这个。');
      if (s.flags.starForged) return say('炉口里烧着白蓝星火，暖得发烫。');
      return say('炉膛有余温，像在等一颗极夜星髓。');
    }
    if (id === 'forge_duct') {
      if (item) return say('铜管接不上这个。');
      return say('烟道铜管烫得发红，把热气送往塔顶。');
    }
    if (id === 'pz_mar') return pz('wi_marble', '道岔台')(s, id, item);
    if (id === 'ice_box') {
      if (item === 'ember') {
        if (s.flags.iceMelted) return say('冰壳已经化了。');
        s.flags.iceMelted = true;
        RL.revealLoot(s, 'ice_box', ['wedge']);
        return say('冰壳嘶嘶融化，露出精钢冰楔——点 ▼ 收。');
      }
      if (item) return say('厚冰得用火种来融。');
      return say(s.flags.iceMelted ? '冰壳化了，铁盒敞着。' : '铁盒冻在厚冰里，得用火种融。');
    }
    if (id === 'forge_note') {
      if (item) return say('料斗牌用不上这个。');
      return say('牌上画着三瓶分色：同色冰珠进同色瓶。');
    }
    if (id === 'cab_archive') return cab(s, id, item);
    return null;
  };

  // forge_e：冰窟冰钓、极光灵视冰壁、极光符匣、折面符匣、分光棱镜图牌、空工具木箱
  RL.HANDLERS.forge_e = function (s, id, item) {
    if (id === 'ice_hole') {
      if (item === 'mag_fish') {
        if (s.flags.fishedUp) return say('铜印已经钓上来了。');
        s.flags.fishedUp = true;
        RL.revealLoot(s, 'ice_hole', ['sun_sigil']);
        return say('磁钓器从黑水里吸起一枚日芒铜印——点 ▼ 收。');
      }
      if (item) return say('钓鱼得用磁钓器。');
      return say(s.flags.fishedUp ? '冰窟下只剩黑水。' : '冰窟深不见底，得用磁钓器。');
    }
    if (id === 'lens_wall') {
      return say(s.lensOn ? '冰蓝荧光里浮出三枚符文。' : '冰面刻痕模糊，开灵视看看。');
    }
    if (id === 'rune_box') {
      if (item) return say('符匣要拨符文转盘，空手点它。');
      if (!s.flags.sl_aur_open) return RL.evModal('slock', 'slock_aur');
      return say('极光符匣已开。');
    }
    if (id === 'prism_box') {
      if (item) return say('符匣要拨符文转盘，空手点它。');
      if (!s.flags.sl_prism_open) return RL.evModal('slock', 'slock_prism');
      return say('折面符匣已开。');
    }
    if (id === 'prism_rune_clue') {
      return say('白光过棱镜，三束光末端依次是菱、日、三角。');
    }
    if (id === 'cab_tools') return cab(s, id, item);
    return null;
  };

  // forge_s：三足火盆、四色叠光挂图、叠片台 wi_phase、折面台 wi_net、冰凌壁灯、霜纹冰龛柜
  RL.HANDLERS.forge_s = function (s, id, item) {
    if (id === 'brazier') {
      if (item === 'oil_flask') {
        if (s.flags.brazierLit) return say('火盆已经点着了。');
        s.flags.brazierLit = true;
        RL.revealLoot(s, 'brazier', ['star_mirror']);
        return say('火油燃起暖焰，火盆铜架上落下一面星象铜镜——点 ▼ 收。');
      }
      if (item) return say('火盆要点火油瓶里的火油。');
      return say(s.flags.brazierLit ? '火盆烧得正暖。' : '火盆冷透了，缺火油。');
    }
    if (id === 'prism_beams') {
      if (item) return say('挂图用不上这个。');
      return say('四色光叠在一起，中心会并成一道白光。');
    }
    if (id === 'pz_pha') return pz('wi_phase', '叠片台')(s, id, item);
    if (id === 'pz_net') return pz('wi_net', '折面台')(s, id, item);
    if (id === 'prism_sconce') {
      if (item) return say('壁灯用不上这个。');
      return say('冰凌罩子里燃着一点蓝白火苗。');
    }
    if (id === 'cab_shrine') return cab(s, id, item);
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
