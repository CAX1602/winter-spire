/* 冬相特写版：组合、机关奖励、持久里程碑、封后仪式、双结局判定与 wi_rule 底部图标补丁 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};

  function mkCombo(a, b, out, flag, extra) {
    return {
      a: a, b: b,
      run: function (s) {
        RL.take(s, a); RL.take(s, b);
        RL.give(s, out);
        s.flags[flag] = true;
        if (extra) extra(s);
        return RL.evLines([RL.pickupLine(out)]);
      }
    };
  }
  RL.COMBO_LIST = [
    mkCombo('flint', 'tinder', 'ember', 'combEmber'),
    mkCombo('ice_ore', 'brass_frame', 'lens_blank', 'combLensBlank'),
    mkCombo('magnet', 'copper_wire', 'mag_fish', 'combMagFish'),
    mkCombo('lens_blank', 'star_silver', 'frost_lens', 'combLens', function (s) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '极星冰镜', '右上角「灵视」开关切换灵视，能显出隐形冰纹。');
    })
  ];

  RL.PZ_REWARDS = {};
  function pzRew(key, hsId, items, flag, line) {
    RL.PZ_REWARDS[key] = function (s) {
      s.flags[flag] = true;
      RL.revealLoot(s, hsId, items);
      return RL.evSay(line);
    };
  }
  pzRew('wi_rotmaze', 'pz_rot', ['ice_ore'], 'rotAligned', '旋冰归位，暗格露出六棱冰晶。');
  pzRew('wi_marble', 'pz_mar', ['flint'], 'marbleSorted', '冰珠入瓶，料斗落出黑燧石。');
  pzRew('wi_sudoku', 'pz_sud', ['copper_wire'], 'sudokuLit', '四象归宫，格底弹出一卷铜线。');
  pzRew('wi_phase', 'pz_pha', ['tinder'], 'phaseSynced', '叠片相合，夹层露出干苔火绒。');
  pzRew('wi_net', 'pz_net', ['blue_core'], 'netAligned', '立方成形，蓝方块核心升起。');
  pzRew('wi_rule', 'pz_rul', ['oil_flask'], 'ruleDecoded', '霜纹锁解，台下推出火油瓶。');

  RL.CLAIM_ITEM_HOOKS = {
    frost_lens: function (s) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '极星冰镜', '右上角「灵视」开关切换灵视，能显出隐形冰纹。');
    }
  };

  RL.INTRO_LINES = [
    { who: 'narr', text: '冬。湖冻成了镜子。' },
    { who: 'narr', text: '白塔倒长进冰里。' },
    { who: 'keeper', text: '三块不够开门，得想起它们。' }
  ];

  var PL_KEYS = ['wi_rotmaze', 'wi_marble', 'wi_sudoku', 'wi_phase', 'wi_net', 'wi_rule'];
  function all6(s) {
    for (var i = 0; i < PL_KEYS.length; i++) if (!s.flags['pzDone_' + PL_KEYS[i]]) return false;
    return true;
  }
  function plCount(s) {
    var n = 0;
    PL_KEYS.forEach(function (k) { if (s.flags['pzDone_' + k]) n++; });
    return n;
  }
  function memN(s) {
    return (s.flags.memPlaced_sp ? 1 : 0) + (s.flags.memPlaced_su ? 1 : 0) + (s.flags.memPlaced_au ? 1 : 0);
  }
  function looted(hsId, itemId) {
    return function (s) { return !!(s.flags['looted_' + hsId + '_' + itemId] || s.flags['cuCl_' + hsId + '_d0_' + itemId]); };
  }

  RL.getObjectiveCustom = function (s) {
    if (s.flags.doorIgnited) return '四相归一已点亮';
    if (s.flags.afterSeal) {
      if (s.flags.starForged) return '星火注回四相门芯';
      if (s.flags.looted_finale_door_ember_star) return '去炉窟熔炉炼星火';
      return '取四相门上的星髓';
    }
    if (s.flags.bluePlaced && all6(s)) return '点四相之门选启门';
    if (!s.flags.lensUnlocked) return '磨制极星冰镜';
    if (!all6(s)) return '解开六座冰机关';
    if (!s.flags.bluePlaced) return '安放蓝方块核心';
    return '备齐忆晶与星图';
  };

  var MS = [
    { room: 'gate', done: function (s) { return !!s.flags.memPlaced_sp && !!s.flags.memPlaced_su && !!s.flags.memPlaced_au; }, h1: '三相忆晶要嵌进四相之门的三个凹槽。', h2: '白、黑、金碑座上的数字刻在碑顶；也可用北墙三相碑旁的共鸣水晶借前相印章。', h3: '冰厅北墙三座碑座分别拨碑顶的 417、682、935（或点共鸣水晶），开后点 ▼ 收忆晶，再去冰厅南墙嵌进白/黑/金槽。' },
    { room: 'gate', done: function (s) { return !!s.flags.pzDone_wi_rule && !!s.flags.looted_pz_rul_oil_flask; }, h1: '冰厅东墙霜纹台压着一瓶火油。', h2: '点冰厅东墙霜纹台解开归纳机关，暗舱露出火油后再点一下 ▼。', h3: '冰厅东墙解 wi_rule（霜纹台），再空手点机台收走「火油瓶」。' },
    { room: 'gate', done: function (s) { return !!s.flags.pzDone_wi_sudoku && !!s.flags.looted_pz_sud_copper_wire; }, h1: '冰厅东墙四象台格底有一卷铜线。', h2: '四象符文冰宫是 4×4 符号不重复数独，解开露出铜线。', h3: '在冰厅东墙解开 wi_sudoku（四象台），再点机台收走「一卷铜线」。' },
    { room: 'gate', prereq: function (s) { return !!s.flags.iceMelted; }, done: function (s) { return !!s.flags.grateOpen && !!s.flags.looted_grate_brass_frame; }, h1: '冰厅西墙地面铁栅下卡着金属光。', h2: '铁栅要用精钢冰楔撬（冰楔在炉窟北墙冻铁盒里，先用火种融冰）。', h3: '拿「精钢冰楔」点冰厅西墙地面铁栅撬开，再空手点铁栅收「黄铜镜框」。' },
    { room: 'gate', prereq: function (s) { return !!s.flags.grateOpen; }, done: function (s) { return !!s.flags.lensUnlocked; }, h1: '冰镜需要冰晶毛坯加星银砂抛亮。', h2: '六棱冰晶在冰厅西墙旋冰台；星银砂在冰厅西墙蓝铜星柜（密码在旁侧 260 铜牌）。', h3: '解 wi_rotmaze 收六棱冰晶；蓝铜星柜拨 260 收星银砂；背包依次合成毛坯与极星冰镜。' },
    { room: 'gate', prereq: function (s) { return !!s.flags.dl_w_code_bl_open; }, done: function (s) { return !!(s.flags.dl_w_code_bl_open && s.flags.looted_star_cab_star_silver); }, h1: '蓝铜星柜开了还要亲手拿走星银砂。', h2: '密码锁解开后东西落在柜前暗舱里（带金色 ▼）。', h3: '空手点冰厅西墙蓝铜星柜，把带 ▼ 的「星银砂」收进背包。' },
    { room: 'gate', prereq: function (s) { return !!s.flags.bluePlaced; }, done: function (s) { return !!s.flags.dl_w_code_bl_open || !!s.flags.pzDone_wi_rotmaze; }, h1: '西墙还有蓝铜星柜与旋冰台可探索。', h2: '260 铜牌点开能看密符；旋冰台解三珠归洞迷宫。', h3: '冰厅西墙点 260 铜牌看提示，蓝铜星柜拨 260，旋冰台解 wi_rotmaze。' },
    { room: 'forge', done: function (s) { return !!s.flags.pzDone_wi_marble && !!s.flags.looted_pz_mar_flint; }, h1: '炉窟北墙道岔台分瓶里卡着黑燧石。', h2: '把同色冰珠分进同色料瓶，解开后道岔料斗露出燧石。', h3: '炉窟北墙解 wi_marble（道岔台），再空手点机台收「黑燧石」。' },
    { room: 'forge', prereq: function (s) { return !!(s.flags.pzDone_wi_phase && s.flags.pzDone_wi_marble); }, done: function (s) { return !!s.flags.iceMelted; }, h1: '把燧石与火绒合成火种去融炉窟北墙冻铁盒。', h2: '火绒在炉窟南墙叠片台；火种点北墙 D 位的蓝色厚冰铁盒。', h3: '背包组合黑燧石+干苔火绒得火种，选中火种点炉窟北墙冻铁盒，冰化后点 ▼ 收冰楔。' },
    { room: 'forge', done: function (s) { return !!s.flags.pzDone_wi_phase && !!s.flags.pzDone_wi_net; }, h1: '炉窟南墙叠片台和折面台各藏着关键物。', h2: '叠片台给干苔火绒（可合火种），折面台给蓝方块核心。', h3: '在炉窟南墙分别解 wi_phase 收火绒、解 wi_net 收蓝方块核心（解完都要点机台收 ▼）。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.lensUnlocked; }, done: function (s) { return !!s.flags.sl_aur_open && !!s.flags.looted_rune_box_magnet; }, h1: '极光符锁的符文藏在炉窟东墙那面模糊冰壁上。', h2: '有极星冰镜后点右上角「灵视」，开灵视点极光冰壁看三枚发光符文，再空手点符匣拨锁。', h3: '炉窟东墙开灵视看冰壁符文（从左到右），点极光符匣按该顺序拨好，开后点符匣收磁石。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.sl_aur_open; }, done: function (s) { return !!s.flags.fishedUp && !!s.flags.looted_ice_hole_sun_sigil; }, h1: '磁石配四象台给的铜线能做磁钓器。', h2: '合成磁钓器后去炉窟东墙冰面冰窟黑洞钓鱼，再点 ▼ 收铜印。', h3: '背包组合马蹄磁石+一卷铜线得磁钓器，拿磁钓器点炉窟东墙冰窟，再空手点冰窟收日芒铜印。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.looted_pz_rul_oil_flask || !!s.flags.brazierLit; }, done: function (s) { return !!s.flags.brazierLit && !!s.flags.looted_brazier_star_mirror; }, h1: '霜纹台给的火油能点炉窟南墙三足火盆。', h2: '拿火油瓶点炉窟南墙火盆，火焰燃起后铜架上会落下一面铜镜。', h3: '用火油瓶点炉窟南墙火盆，再空手点火盆收「星象铜镜」。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.mirrorSet; }, done: function (s) { return RL.hasPage(s, 3); }, h1: '铜镜归座后炉窟西墙镜匣玻璃亮了。', h2: '炉窟西墙 E 位玻璃展框的磨砂冰盖已化开，空手点它取残页 3。', h3: '在炉窟西墙空手点「镜匣残页玻璃展框」（page_3）取下第三页星图。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.sl_prism_open; }, done: function (s) { return !!s.flags.looted_prism_box_ice_key || !!s.flags.iceShrineOpen; }, h1: '折面符匣开了，记得把里面的铜钥拿出来。', h2: '空手点炉窟东墙黄铜折面符匣，收走带 ▼ 的霜纹铜钥。', h3: '点炉窟东墙折面符匣（prism_box）收下「霜纹铜钥」。' },
    { room: 'forge', prereq: function (s) { return !s.flags.sl_prism_open && !!s.flags.lensUnlocked; }, done: function (s) { return !!s.flags.sl_prism_open; }, h1: '折面符锁的答案是东墙分光棱镜图上的三个图形。', h2: '分光图肉眼可见不用灵视：白光过三角棱镜后，看三束光末端从左到右的三个图形。', h3: '点炉窟东墙分光棱镜图牌看顺序（菱形、日轮、三角），空手点折面符匣拨成这三枚再点钥匙。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.looted_prism_box_ice_key || !!s.flags.iceShrineOpen; }, done: function (s) { return !!s.flags.iceShrineOpen && RL.hasPage(s, 5); }, h1: '霜纹冰龛柜要用铜钥在特写里开锁。', h2: '空手点炉窟南墙右侧霜纹冰龛柜进特写，在右侧背包点霜纹铜钥再点柜顶挂锁，然后长按拉开上抽屉。', h3: '进 cab_shrine 特写 → 选中 ice_key 点挂锁 → 长按上抽屉 d0 拉开 → 点纸图标收残页 5 → 点 ↓ 退出。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.sunSealOpen; }, done: function (s) { return RL.hasPage(s, 4); }, h1: '日轮开了，炉窟西墙星匣可以取页了。', h2: '炉窟西墙 F 位落地展台上的星匣盖已经翻开，空手点它取残页 4。', h3: '在炉窟西墙空手点「星匣残页落地展台」（page_4）取出第四页星图。' },
    { room: 'forge', prereq: function (s) { return !!s.flags.afterSeal; }, done: function (s) { return !!s.flags.starForged && !!s.flags.looted_forge_furnace_star_flame; }, h1: '把极夜星髓投进炉窟北墙熔冰炉炼成星火。', h2: '选中背包里的极夜星髓点炉窟北墙 A 位大熔冰炉膛，炉口烧起白火后点 ▼ 收白夜星火。', h3: '炉窟北墙熔冰炉用 ember_star 投入 → 空手点熔冰炉 ▼ 收走 star_flame（白夜星火）。' },
    { room: 'any', done: function (s) { return !!s.flags.combEmber || !!s.flags.iceMelted; }, prereq: function (s) { return !!s.flags.pzDone_wi_marble; }, h1: '黑燧石和干苔火绒能擦出火种。', h2: '在右侧背包先点一件道具再点另一件即可合成。', h3: '背包组合「黑燧石」+「干苔火绒」得到火绒火种（combEmber）。' },
    { room: 'any', done: function (s) { return !!s.flags.combLensBlank || !!s.flags.lensUnlocked; }, prereq: function (s) { return !!s.flags.looted_pz_rot_ice_ore; }, h1: '六棱冰晶缺一圈黄铜镜框才能成毛坯。', h2: '镜框在冰厅西墙地面铁栅下，得先用冰楔撬开铁栅。', h3: '用冰楔撬冰厅西墙铁栅收黄铜镜框，再与六棱冰晶组合成冰晶毛坯。' },
    { room: 'any', done: function (s) { return !!s.flags.sunSealOpen; }, prereq: function (s) { return !!s.flags.looted_ice_hole_sun_sigil; }, h1: '日芒铜印要嵌回日轮中心。', h2: '日轮大铜盘在炉窟西墙 D 位，日轮开了旁边星匣才会开。', h3: '选中「日芒铜印」点炉窟西墙大日轮铜盘（sun_dial），开启后空手点星匣展台取残页 4。' },
    { room: 'any', done: function (s) { return !!s.flags.mirrorSet; }, prereq: function (s) { return !!s.flags.looted_brazier_star_mirror; }, h1: '星象铜镜该嵌回主镜石柱铜座。', h2: '主镜铜座在炉窟西墙 C 位（圆镜框石柱），与门同面。', h3: '在炉窟西墙选中「星象铜镜」点主镜石柱铜座（mirror_socket），随后取残页 3。' },
    { room: 'any', done: function (s) { return !!s.flags.bluePlaced; }, prereq: function (s) { return !!s.flags.pzDone_wi_net; }, h1: '蓝方块核心要放上四相之门的蓝方主座。', h2: '蓝方主座在冰厅南墙 A 位（标「蓝」铜牌的石座）。', h3: '回冰厅南墙选中「蓝方块核心」点蓝方主座（slot_blue）安放。' },
    { room: 'any', done: function (s) { return !!s.flags.endingSeen_normal; }, prereq: function (s) { return !!s.flags.bluePlaced && all6(s); }, h1: '普通结局「启门」的条件已齐，先去启门一次。', h2: '真结局「归一」不能直接开：必须先完成一次启门，再在结算卡点「回到门前」。', h3: '空手点冰厅南墙四相之门选「启门」→ 结算卡点「回到门前」→ 门上会露出极夜星髓。' },
    { room: 'any', done: function (s) { return !!s.flags.afterSeal && (s.flags.doorIgnited || !!s.flags.starForged); }, prereq: function (s) { return !!s.flags.afterSeal; }, h1: '启门回来了，去完成门上星髓的封后仪式。', h2: '先空手点四相之门收 ▼ 极夜星髓，再去炉窟北墙熔冰炉炼成白夜星火并收 ▼，最后注回四相门芯。', h3: '冰厅南墙门上收 ember_star → 炉窟北墙熔冰炉投入炼出 star_flame 并收走 → 回冰厅南墙把 star_flame 注进四相之门。' },
    { room: 'any', prereq: function (s) { return !!s.flags.doorIgnited; }, done: function (s) { return !!s.flags.endingSeen_true; }, h1: '白夜星火已注门芯，看「归一」清单还缺哪项。', h2: '归一需要：先启门回来一次 + 白夜星火注门芯 + 三相忆晶入槽（3/3）+ 五页星图（5/5）。', h3: '补齐残页或忆晶后空手点冰厅南墙四相之门，切到「归一」标签，按钮亮绿即可开启真结局。' }
  ];
  RL.MILESTONES = MS;

  RL.ON_RETURN_ENDING_GAME = function (s) {
    s.flags.afterSeal = true;
    RL.revealLoot(s, 'finale_door', ['ember_star']);
  };
  RL.ON_RETURN_ENDING_LINES = function (s) {
    return s.flags.doorIgnited
      ? [{ who: 'narr', text: '倒悬的门已经正了。' }]
      : [{ who: 'narr', text: '门开了一线，门芯却凝出一点极夜星光。' }, { who: 'narr', text: '四相之门上多了一枚星髓。' }];
  };

  RL.ENDING_CHECK = function (s, which) {
    var base = !!s.flags.bluePlaced && all6(s);
    if (which !== 'true') return { ok: base };
    return { ok: base && !!s.flags.afterSeal && !!s.flags.doorIgnited && memN(s) === 3 && (s.pages || []).length >= 5 };
  };

  RL.endingRequirements = function (s, which) {
    function row(ic, lbl, num, ok) {
      return { html: ic + '<span class="end-lbl">' + lbl + '</span>' + (num ? '<span class="end-num">' + num + '</span>' : ''), ok: !!ok };
    }
    var pzIc = '<svg viewBox="0 0 40 40" width="28" height="28"><polygon points="20,4 35,20 20,36 5,20" fill="#8fd0dc" stroke="#0d1d2b" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="#0d1d2b"/></svg>';
    var cubeIc = '<svg viewBox="0 0 40 40" width="28" height="28"><polygon points="20,4 35,12 35,28 20,36 5,28 5,12" fill="#3b8fe8" stroke="#0d1d2b" stroke-width="3"/></svg>';
    if (which !== 'true') {
      return [
        row(pzIc, '六座冰机关', plCount(s) + '/6', all6(s)),
        row(cubeIc, '蓝方核心入蓝座', '', !!s.flags.bluePlaced)
      ];
    }
    var loopIc = '<svg viewBox="0 0 40 40" width="28" height="28"><circle cx="20" cy="20" r="12" fill="none" stroke="#8fd0dc" stroke-width="3"/><polygon points="33,20 24,14 24,26" fill="#8fd0dc"/></svg>';
    var flameIc = '<svg viewBox="0 0 40 40" width="28" height="28"><path d="M 20 3 C 31 14 34 24 28 33 C 22 38 12 36 10 28 C 8 20 16 14 20 3 Z" fill="#e8fbff" stroke="#2b6a8c" stroke-width="2.5"/><path d="M 20 15 C 25 21 24 28 20 30 C 16 28 15 22 20 15 Z" fill="#ffd966"/></svg>';
    var memIc = '<svg viewBox="0 0 40 40" width="28" height="28"><polygon points="10,12 17,20 10,28 3,20" fill="#eef4f2" stroke="#1d2b38" stroke-width="2"/><polygon points="25,8 33,20 25,32 17,20" fill="#3c364d" stroke="#bfefff" stroke-width="2"/><polygon points="32,12 39,20 32,28 25,20" fill="#e6b94c" stroke="#3a2812" stroke-width="2"/></svg>';
    var pageIc = '<svg viewBox="0 0 40 40" width="28" height="28"><rect x="9" y="5" width="22" height="30" rx="2" fill="#dcecf4" stroke="#2b5a70" stroke-width="2.5"/><circle cx="20" cy="20" r="5" fill="none" stroke="#3b8fe8" stroke-width="2"/></svg>';
    var m = memN(s), p = (s.pages || []).length;
    return [
      row(loopIc, '先启门并回来一次', '', !!s.flags.afterSeal),
      row(flameIc, '白夜星火注门芯', '', !!s.flags.doorIgnited),
      row(memIc, '三相忆晶入槽', m + '/3', m === 3),
      row(pageIc, '五页星图集齐', p + '/5', p >= 5)
    ];
  };

  // pl-common makeRuleLock 原生 render 未带底部提示/退出图标条（其余 5 个 wi_ 机关均有）；
  // 不改 shared，仅在本作 modalHTML 外包一层补齐 Art.pzBottomIcons，行为与其余机关完全一致。
  var baseModalHTML = RL.modalHTML;
  RL.modalHTML = function (id, key, s, ctl) {
    var out = baseModalHTML.call(RL, id, key, s, ctl);
    if (id === 'wi_rule' && out && out.html && out.html.indexOf('data-modal-hint') < 0) {
      out = { title: out.title, sub: out.sub, html: out.html + root.Art.pzBottomIcons('', false) };
    }
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
