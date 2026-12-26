/* 冬相组合、机关奖励、里程碑、结局判定 */
(function (root) {
  'use strict';
  var RL = root.RL;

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

  function pzRew(key, hsId, items, flag, line) {
    RL.PZ_REWARDS[key] = function (s) {
      s.flags[flag] = true;
      RL.revealLoot(s, hsId, items);
      return RL.evSay(line);
    };
  }
  RL.PZ_REWARDS = {};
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

  function all6(s) {
    return !!(s.flags.pzDone_wi_rotmaze && s.flags.pzDone_wi_marble && s.flags.pzDone_wi_sudoku &&
      s.flags.pzDone_wi_phase && s.flags.pzDone_wi_net && s.flags.pzDone_wi_rule);
  }
  RL.ENDING_CHECK = function (s, which) {
    var ok = !!s.flags.bluePlaced && all6(s);
    if (which === 'true') {
      ok = ok && !!(s.flags.memPlaced_sp && s.flags.memPlaced_su && s.flags.memPlaced_au) && (s.pages || []).length >= 5;
    }
    return { ok: ok };
  };

  function miniCubeSvg(x, y, s, col) {
    var h = s * 0.6;
    return '<polygon points="' + (x + s) + ',' + (y - h) + ' ' + (x + 2 * s) + ',' + (y - h * 0.5) + ' ' + (x + s) + ',' + (y) + ' ' + (x) + ',' + (y - h * 0.5) + '" fill="' + col + '" stroke="#0e1a24" stroke-width="1.5"/>' +
      '<polygon points="' + x + ',' + (y - h * 0.5) + ' ' + (x + s) + ',' + y + ' ' + (x + s) + ',' + (y + h) + ' ' + x + ',' + (y + h * 0.5) + '" fill="' + col + '" opacity=".72"/>' +
      '<polygon points="' + (x + s) + ',' + y + ' ' + (x + 2 * s) + ',' + (y - h * 0.5) + ' ' + (x + 2 * s) + ',' + (y + h * 0.5) + ' ' + (x + s) + ',' + (y + h) + '" fill="' + col + '" opacity=".9"/>';
  }
  function reqRow(svgInner, label, ok) {
    return { html: '<svg viewBox="0 0 190 34" width="150" height="27" xmlns="http://www.w3.org/2000/svg">' + svgInner + '</svg><b style="font-size:18px;color:#d6f3ff;margin-left:6px">' + label + '</b>', ok: !!ok };
  }
  RL.endingRequirements = function (s, which) {
    var f = s.flags, p = (s.pages || []).length;
    var n1 = (f.pzDone_wi_rotmaze ? 1 : 0) + (f.pzDone_wi_marble ? 1 : 0) + (f.pzDone_wi_sudoku ? 1 : 0);
    var n2 = (f.pzDone_wi_phase ? 1 : 0) + (f.pzDone_wi_net ? 1 : 0) + (f.pzDone_wi_rule ? 1 : 0);
    var memN = (f.memPlaced_sp ? 1 : 0) + (f.memPlaced_su ? 1 : 0) + (f.memPlaced_au ? 1 : 0);
    var s6 = '';
    for (var i = 0; i < 6; i++) s6 += miniCubeSvg(4 + i * 30, 14, 10, i < (n1 + n2) ? '#8fd0dc' : '#263c4d');
    if (which !== 'true') {
      var aSvg = miniCubeSvg(4, 12, 11, '#6fd8ea') + miniCubeSvg(40, 12, 11, '#6fd8ea') + miniCubeSvg(76, 12, 11, '#6fd8ea');
      return [
        reqRow(miniCubeSvg(30, 14, 12, '#3b8fe8'), (f.bluePlaced ? '1' : '0') + '/1', !!f.bluePlaced),
        reqRow(aSvg, n1 + '/3', n1 === 3),
        reqRow(aSvg.replace(/#6fd8ea/g, '#b8a4f0'), n2 + '/3', n2 === 3)
      ];
    }
    var crystals = '<polygon points="20,2 30,17 20,32 10,17" fill="#eef4f2" stroke="#162430" stroke-width="2"/>' +
      '<polygon points="56,2 66,17 56,32 46,17" fill="#4a445c" stroke="#c8d6e2" stroke-width="2"/>' +
      '<polygon points="92,2 102,17 92,32 82,17" fill="#e6b94c" stroke="#162430" stroke-width="2"/>';
    var pagesIc = '<polygon points="10,6 40,2 40,30 10,32" fill="#dcecf4" stroke="#4c7d96" stroke-width="2"/><circle cx="25" cy="17" r="5" fill="#3b8fe8"/>';
    return [
      reqRow(miniCubeSvg(30, 14, 12, '#3b8fe8'), (f.bluePlaced ? '1' : '0') + '/1', !!f.bluePlaced),
      reqRow(s6, (n1 + n2) + '/6', all6(s)),
      reqRow(crystals, memN + '/3', memN === 3),
      reqRow(pagesIc, p + '/5', p >= 5)
    ];
  };

  RL.getObjectiveCustom = function (s) {
    if (!s.flags.lensUnlocked) return '磨制极星冰镜';
    if (!all6(s)) return '解开六座冰机关';
    if (!s.flags.bluePlaced) return '安放蓝方块核心';
    if (s.flags.endingSeen_normal) return '四相归一';
    return '推开四相之门';
  };

  var MS = [
    // 各房间就地提示（12 条）
    { room: 'gate', done: function (s) { return s.flags.pzDone_wi_rule; }, h1: '门厅西墙有座霜纹机关台。', h2: '西墙控制台能推出一瓶火油。', h3: '去门厅西墙点控制台解开 wi_rule，再点暗格收火油瓶。' },
    { room: 'gate', done: function (s) { return s.flags.dl_w_code_sp_open && s.flags.dl_w_code_su_open && s.flags.dl_w_code_au_open; }, h1: '三座前相祭座要旧密符。', h2: '答案就在南墙三幅前相壁画铜牌上。', h3: '北墙白、黑、金祭座依次拨 417、682、935（或去南墙点共鸣水晶借星图记忆）。' },
    { room: 'grav', done: function (s) { return s.flags.pzDone_wi_rotmaze; }, h1: '北墙旋冰盘压着一枚冰晶。', h2: '旋转迷宫让三珠落进三洞。', h3: '点旋冰廊北墙机关台解开 wi_rotmaze，点收六棱冰晶。' },
    { room: 'grav', done: function (s) { return s.flags.grateOpen; }, h1: '西墙铁栅下卡着金属物。', h2: '铁栅要用熔冰坊冻铁盒里的冰楔撬。', h3: '先用火种融冻铁盒拿冰楔，再用冰楔撬开西墙铁栅收黄铜镜框。' },
    { room: 'forge', done: function (s) { return s.flags.pzDone_wi_marble; }, h1: '道岔机里卡着黑燧石。', h2: '把同色冰珠分进对应瓶里。', h3: '解熔冰坊北墙 wi_marble，点料斗暗格收黑燧石。' },
    { room: 'forge', done: function (s) { return s.flags.iceMelted; }, h1: '东墙铁盒冻在厚冰里。', h2: '黑燧石与干苔火绒能合成火种。', h3: '组合燧石与火绒得火种，拿火种点东墙冻铁盒，收精钢冰楔。' },
    { room: 'observ', done: function (s) { return s.flags.pzDone_wi_sudoku; }, h1: '四象冰宫格底藏着铜线。', h2: '按 4×4 符号不重复填满宫格。', h3: '解星象室北墙 wi_sudoku，点暗格收一卷铜线。' },
    { room: 'observ', done: function (s) { return s.flags.dl_w_code_bl_open; }, h1: '蓝铜星柜藏着星银砂。', h2: '三位密码是冬相蓝方块密符 260。', h3: '西墙蓝铜星柜拨 260（方圣所东墙铜牌也写着），开柜收星银砂。' },
    { room: 'prism', done: function (s) { return s.flags.pzDone_wi_phase; }, h1: '叠片机夹层有火绒。', h2: '转动玻璃底片叠出目标线纹。', h3: '解棱镜窟北墙 wi_phase，点暗格收干苔火绒。' },
    { room: 'prism', done: function (s) { return s.flags.sl_prism_open; }, h1: '折面符匣的图案在上方光束里。', h2: '看白光过三棱镜后落下的三个图形。', h3: '西墙折面符锁依次拨菱形、日轮、三角，开后收霜纹铜钥。' },
    { room: 'cube', done: function (s) { return s.flags.pzDone_wi_net; }, h1: '立方折面仪藏着蓝方块核心。', h2: '对照三视图旋转展开图的六个面。', h3: '解方圣所北墙 wi_net，点暗格收蓝方块核心。' },
    { room: 'cube', done: function (s) { return s.flags.iceShrineOpen; }, h1: '南墙霜纹冰龛锁着残页。', h2: '铜钥在棱镜窟西墙的折面符匣里。', h3: '解开折面符锁拿到霜纹铜钥，用它点开方圣所南墙冰龛。' }
  ];

  // 主线贯穿 any 链（19 条，prereq/done 全部使用持久 flag）
  var chain = [
    ['pzDone_wi_rule', null, '先修门厅西墙霜纹台。', '西墙控制台能推出火油瓶。', '点门厅西墙控制台解开 wi_rule，点暗格收火油瓶。'],
    ['pzDone_wi_marble', 'c1', '去熔冰坊找黑燧石。', '熔冰坊北墙道岔机料斗有燧石。', '从门厅南墙门去熔冰坊，解北墙 wi_marble 收黑燧石。'],
    ['pzDone_wi_phase', 'c2', '去棱镜窟找干苔火绒。', '棱镜窟北墙四相叠片夹层有火绒。', '从熔冰坊东墙侧门去棱镜窟，解北墙 wi_phase 收干苔火绒。'],
    ['combEmber', 'c3', '把燧石和火绒合成火种。', '背包里点一件再点另一件组合。', '背包组合黑燧石 + 干苔火绒，得到火绒火种。'],
    ['iceMelted', 'c4', '用火种融开冻铁盒。', '冻铁盒在熔冰坊东墙。', '到熔冰坊东墙，拿火绒火种点冻铁盒，再空手点收冰楔。'],
    ['pzDone_wi_rotmaze', 'c5', '去旋冰廊解旋冰盘。', '旋冰廊北墙机关盘奖励六棱冰晶。', '回门厅走北门进旋冰廊，解北墙 wi_rotmaze 收六棱冰晶。'],
    ['grateOpen', 'c6', '用冰楔撬开旋冰廊铁栅。', '铁栅在旋冰廊西墙地面。', '到旋冰廊西墙用精钢冰楔点铁栅，再空手点收黄铜镜框。'],
    ['combLensBlank', 'c7', '合成冰镜毛坯。', '六棱冰晶配黄铜镜框。', '背包组合六棱冰晶 + 黄铜镜框，得到冰晶毛坯。'],
    ['dl_w_code_bl_open', 'c8', '去星象室开蓝铜星柜。', '星柜密码是冬相密符 260。', '从旋冰廊西墙侧门进星象室，西墙蓝铜星柜拨 260 收星银砂。'],
    ['lensUnlocked', 'c9', '用星银砂抛亮冰镜毛坯。', '毛坯与星银砂组合成极星冰镜。', '背包组合冰晶毛坯 + 星银砂，获得永久透镜极星冰镜。'],
    ['sl_aur_open', 'c10', '用灵视看极光符锁的符文。', '旋冰廊东墙冰壁在灵视下显字。', '到旋冰廊东墙开右上角灵视看符文（星、浪、月），关灵视后拨符匣 slock_aur 收磁石。'],
    ['sudokuAndFish', 'c11', '做磁钓器去冰窟钓沉物。', '四象宫给铜线，磁石配铜线成磁钓器。', '先解星象室北墙 wi_sudoku 收铜线，组合磁石+铜线，到旋冰廊南墙用磁钓器点冰窟并收日芒铜印。'],
    ['cubeAndBrazier', 'c12', '拿蓝方核心并点亮火盆。', '蓝核在方圣所，火油点棱镜窟火盆。', '解方圣所北墙 wi_net 收蓝方块核心；去棱镜窟南墙用火油瓶点火盆收星象铜镜，再把铜镜嵌进棱镜窟东墙主镜座。'],
    ['nichesOpen', 'c13', '打开日轮星匣与霜纹冰龛。', '铜印嵌日轮盘，铜钥开冰龛。', '把日芒铜印用在星象室东墙日轮盘；把折面符匣开出的霜纹铜钥用在方圣所南墙冰龛。'],
    ['pages5', 'c14', '把五页星图残页收齐。', '五页分在五间房的星图框里。', '收齐五处残页：门厅西墙、旋冰廊南墙、棱镜窟东墙（需铜镜归座）、星象室东墙（需日轮开）、方圣所南墙（需冰龛开）。'],
    ['mem3open', 'c15', '开三座前相祭座拿忆晶。', '南墙壁画铜牌写着前三相密符。', '回门厅北墙分别给白、黑、金祭座拨 417、682、935，开一座就立刻空手点祭座收忆晶。'],
    ['mem3placed', 'c16', '把三枚忆晶嵌进四相门凹槽。', '凹槽在门厅东墙主门两侧。', '在门厅东墙分别拿白、黑、金忆晶点对应的 slot_sp、slot_su、slot_au 凹槽。'],
    ['bluePlaced', 'c17', '把蓝方块核心放上主座。', '蓝方主座在门厅东墙。', '在门厅东墙拿蓝方块核心点蓝方主座（slot_blue）。'],
    ['endingSeen_true', 'c18', '四相已备，去推四相之门。', '点门厅东墙中央主祭台选结局。', '点门厅东墙中央四相门主祭台：选「启门」普通结局；三忆晶与五残页齐备时可选「归一」真结局。']
  ];
  var doneFns = {
    c0: function () { return true; },
    c1: function (s) { return s.flags.pzDone_wi_rule; },
    c2: function (s) { return s.flags.pzDone_wi_marble; },
    c3: function (s) { return s.flags.pzDone_wi_phase; },
    c4: function (s) { return s.flags.combEmber; },
    c5: function (s) { return s.flags.iceMelted; },
    c6: function (s) { return s.flags.pzDone_wi_rotmaze; },
    c7: function (s) { return s.flags.grateOpen; },
    c8: function (s) { return s.flags.combLensBlank; },
    c9: function (s) { return s.flags.dl_w_code_bl_open; },
    c10: function (s) { return s.flags.lensUnlocked; },
    c11: function (s) { return s.flags.sl_aur_open; },
    c12: function (s) { return !!(s.flags.pzDone_wi_sudoku && s.flags.fishedUp); },
    c13: function (s) { return !!(s.flags.pzDone_wi_net && s.flags.brazierLit && s.flags.mirrorSet); },
    c14: function (s) { return !!(s.flags.sunSealOpen && s.flags.iceShrineOpen); },
    c15: function (s) { return s.pages.length >= 5; },
    c16: function (s) { return !!(s.flags.dl_w_code_sp_open && s.flags.dl_w_code_su_open && s.flags.dl_w_code_au_open); },
    c17: function (s) { return !!(s.flags.memPlaced_sp && s.flags.memPlaced_su && s.flags.memPlaced_au); },
    c18: function (s) { return !!s.flags.bluePlaced; }
  };
  chain.forEach(function (c) {
    var realDone = {
      pzDone_wi_rule: function (s) { return s.flags.pzDone_wi_rule; },
      pzDone_wi_marble: function (s) { return s.flags.pzDone_wi_marble; },
      pzDone_wi_phase: function (s) { return s.flags.pzDone_wi_phase; },
      combEmber: function (s) { return s.flags.combEmber; },
      iceMelted: function (s) { return s.flags.iceMelted; },
      pzDone_wi_rotmaze: function (s) { return s.flags.pzDone_wi_rotmaze; },
      grateOpen: function (s) { return s.flags.grateOpen; },
      combLensBlank: function (s) { return s.flags.combLensBlank; },
      dl_w_code_bl_open: function (s) { return s.flags.dl_w_code_bl_open; },
      lensUnlocked: function (s) { return s.flags.lensUnlocked; },
      sl_aur_open: function (s) { return s.flags.sl_aur_open; },
      sudokuAndFish: doneFns.c12,
      cubeAndBrazier: doneFns.c13,
      nichesOpen: doneFns.c14,
      pages5: doneFns.c15,
      mem3open: doneFns.c16,
      mem3placed: doneFns.c17,
      bluePlaced: doneFns.c18,
      endingSeen_true: function (s) { return !!s.flags.endingSeen_true; }
    }[c[0]];
    MS.push({ room: 'any', prereq: doneFns[c[1]] || function () { return true; }, done: realDone, h1: c[2], h2: c[3], h3: c[4] });
  });
  RL.MILESTONES = MS;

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
