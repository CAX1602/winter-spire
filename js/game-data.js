/* 冬相《白夜塔》特写版静态配置：塔门冰厅 gate + 熔冰炉窟 forge，共 8 面 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.GAME_ID = 'winter-spire';
  RL.SAVE_KEY = 'quad_save_winter_spire_v2';
  RL.LENS_ITEM = 'frost_lens';
  RL.START_SCENE = 'gate';
  RL.START_VIEW = 'gate_n';
  RL.START_ITEMS = [];
  RL.UI_CFG = { verticalInventory: true, invPerCol: 6, closeUp: true, holdMs: 650, compass: true };
  RL.DESIGN_TARGET = { minViews: 8, minRooms: 2 };

  RL.SLOT_RECTS = {
    A: [80, 236, 184, 350],
    B: [286, 90, 210, 172],
    C: [286, 290, 210, 296],
    D: [522, 270, 250, 316],
    E: [798, 90, 222, 164],
    F: [798, 278, 222, 308]
  };

  RL.ITEMS = {
    frost_lens: { name: '极星冰镜', short: '冰镜', desc: '灵视显影照出隐形冰纹', back: '守塔人从不照镜子。' },
    blue_core: { name: '蓝方块核心', short: '蓝核', desc: '安放四相门蓝方主座' },
    mem_white: { name: '白相忆晶', short: '白忆', desc: '嵌入四相门白相凹槽' },
    mem_black: { name: '黑相忆晶', short: '黑忆', desc: '嵌入四相门黑相凹槽' },
    mem_gold: { name: '金相忆晶', short: '金忆', desc: '嵌入四相门金相凹槽' },
    ice_ore: { name: '六棱冰晶', short: '冰晶', desc: '与黄铜镜框合成冰镜毛坯' },
    brass_frame: { name: '黄铜镜框', short: '镜框', desc: '与六棱冰晶合成冰镜毛坯' },
    lens_blank: { name: '冰晶毛坯', short: '毛坯', desc: '与星银砂合成极星冰镜' },
    star_silver: { name: '星银砂', short: '银砂', desc: '抛亮冰镜毛坯的星砂' },
    flint: { name: '黑燧石', short: '燧石', desc: '与干苔火绒合成火种' },
    tinder: { name: '干苔火绒', short: '火绒', desc: '与黑燧石合成火种' },
    ember: { name: '火绒火种', short: '火种', desc: '融化熔冰坊的冻铁盒' },
    wedge: { name: '精钢冰楔', short: '冰楔', desc: '撬开旋冰廊地面铁栅' },
    magnet: { name: '马蹄磁石', short: '磁石', desc: '与铜线合成磁钓器' },
    copper_wire: { name: '一卷铜线', short: '铜线', desc: '与马蹄磁石合成磁钓器' },
    mag_fish: { name: '磁钓器', short: '磁钓', desc: '钓出冰窟下的沉物' },
    oil_flask: { name: '火油瓶', short: '火油', desc: '点燃长明火盆取暖取物' },
    sun_sigil: { name: '日芒铜印', short: '铜印', desc: '嵌进星象室日轮铜盘' },
    star_mirror: { name: '星象铜镜', short: '铜镜', desc: '嵌回棱镜窟主镜铜座' },
    ice_key: { name: '霜纹铜钥', short: '铜钥', desc: '开霜纹冰龛挂锁（特写里点锁）' },
    ember_star: { name: '极夜星髓', short: '星髓', desc: '投进炉窟北墙熔冰炉炼成星火' },
    star_flame: { name: '白夜星火', short: '星火', desc: '注进四相之门冰芯点亮归一' }
  };

  RL.VIEWS = {};
  RL.VIEW_HS = {};
  RL.VIEW_DEFAULT = { gate: 'gate_n', forge: 'forge_w' };
  var roomSpec = [
    { room: 'gate', name: '塔门冰厅', dot: '#7fd8c8' },
    { room: 'forge', name: '熔冰炉窟', dot: '#f0a44c' }
  ];
  var dirCN = { n: '北', e: '东', s: '南', w: '西' };
  var hsTable = {
    gate_n: ['ped_sp', 'res_sp', 'ped_su', 'ped_au', 'res_su', 'res_au'],
    gate_s: ['slot_blue', 'slot_sp', 'slot_su', 'finale_door', 'slot_au', 'cab_grav'],
    gate_e: ['door_to_forge', 'hs_forge_plaque', 'pz_rul', 'pz_sud', 'hs_frost_window', 'cab_gate'],
    gate_w: ['grate', 'hs_maze_clue', 'pz_rot', 'star_cab', 'observ_260_plate', 'cab_frost_locker'],
    forge_w: ['door_to_gate', 'prism_light_clue', 'mirror_socket', 'sun_dial', 'page_3', 'page_4'],
    forge_n: ['forge_furnace', 'forge_duct', 'pz_mar', 'ice_box', 'forge_note', 'cab_archive'],
    forge_e: ['ice_hole', 'lens_wall', 'rune_box', 'prism_box', 'prism_rune_clue', 'cab_tools'],
    forge_s: ['brazier', 'prism_beams', 'pz_pha', 'pz_net', 'prism_sconce', 'cab_shrine']
  };
  roomSpec.forEach(function (rs) {
    var order = ['n', 'e', 's', 'w'];
    order.forEach(function (d, i) {
      var id = rs.room + '_' + d;
      RL.VIEWS[id] = {
        room: rs.room,
        title: rs.name + ' · ' + dirCN[d],
        dir: d,
        roomDot: rs.dot,
        left: rs.room + '_' + order[(i + 3) % 4],
        right: rs.room + '_' + order[(i + 1) % 4]
      };
      RL.VIEW_HS[id] = hsTable[id].slice();
    });
  });

  function twoDrawers(items0, pages0, items1, pages1) {
    return [
      { key: 'd0', kind: 'drawer', rect: [392, 172, 496, 108], pullDy: 20, items: items0 || [], pages: pages0 || [] },
      { key: 'd1', kind: 'drawer', rect: [392, 342, 496, 108], pullDy: 20, items: items1 || [], pages: pages1 || [] }
    ];
  }
  RL.ZOOMABLE = {
    cab_gate: {
      label: '塔门高立柜', color: '#8fb8c9', wall: '#1d4260', box: [356, 108, 568, 400],
      parts: twoDrawers([], [1], [], [])
    },
    cab_grav: {
      label: '霜晶立柜', color: '#7fa8bd', wall: '#1d4260', box: [356, 108, 568, 400],
      parts: twoDrawers([], [2], [], [])
    },
    cab_frost_locker: {
      label: '霜冻空铁柜', color: '#5d7f94', wall: '#1d4260', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], [])
    },
    cab_archive: {
      label: '旧档案铁柜', color: '#4f4238', wall: '#33221b', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], [])
    },
    cab_tools: {
      label: '空工具木箱', color: '#6e4c30', wall: '#33221b', box: [356, 108, 568, 400],
      parts: twoDrawers([], [], [], [])
    },
    cab_shrine: {
      label: '霜纹冰龛柜', color: '#6fa8c8', wall: '#33221b', box: [356, 108, 568, 400],
      lockFlag: 'iceShrineOpen', itemUnlock: { item: 'ice_key', flag: 'iceShrineOpen' },
      parts: twoDrawers([], [5], [], [])
    }
  };

  RL.LOOT_PLACE = {
    pz_rul: '冰厅东墙霜纹台', pz_sud: '冰厅东墙四象台', pz_rot: '冰厅西墙旋冰台',
    pz_mar: '炉窟北墙道岔台', pz_pha: '炉窟南墙叠片台', pz_net: '炉窟南墙折面台',
    ped_sp: '冰厅北墙白相碑座', ped_su: '冰厅北墙黑相碑座', ped_au: '冰厅北墙金相碑座',
    star_cab: '冰厅西墙蓝铜星柜', rune_box: '炉窟东墙极光符匣', prism_box: '炉窟东墙折面符匣',
    grate: '冰厅西墙地面铁栅', ice_box: '炉窟北墙冻铁盒', ice_hole: '炉窟东墙冰窟口',
    brazier: '炉窟南墙火盆架', finale_door: '冰厅南墙四相门阶', forge_furnace: '炉窟北墙熔冰炉膛'
  };

  RL.DLOCKS = {
    w_code_sp: {
      title: '白相锁', len: 3, answer: [4, 1, 7], flag: 'dl_w_code_sp_open',
      revealHs: 'ped_sp', revealItems: ['mem_white'], initDigits: [2, 2, 2],
      hints: [
        '三位密码刻在塔门冰厅北墙白相碑座的碑顶上。',
        '看冰厅北墙白羽纹碑座上的大数字，也可点旁边白羽共鸣水晶借春相印章。',
        '碑上刻的是 4、1、7，拨到 4、1、7 后点钥匙钮。'
      ]
    },
    w_code_su: {
      title: '黑相锁', len: 3, answer: [6, 8, 2], flag: 'dl_w_code_su_open',
      revealHs: 'ped_su', revealItems: ['mem_black'], initDigits: [3, 3, 3],
      hints: [
        '三位密码刻在塔门冰厅北墙黑相碑座的碑顶上。',
        '看冰厅北墙白相碑座右侧的黑面具纹碑座，或点上方紫黑共鸣水晶借夏相印章。',
        '碑上刻的是 6、8、2，拨到 6、8、2 后点钥匙钮。'
      ]
    },
    w_code_au: {
      title: '金相锁', len: 3, answer: [9, 3, 5], flag: 'dl_w_code_au_open',
      revealHs: 'ped_au', revealItems: ['mem_gold'], initDigits: [5, 5, 5],
      hints: [
        '三位密码刻在塔门冰厅北墙金相碑座的碑顶上。',
        '看冰厅北墙金铜钟纹碑座上的大数字，或点金钟共鸣水晶借秋相印章。',
        '碑上刻的是 9、3、5，拨到 9、3、5 后点钥匙钮。'
      ]
    },
    w_code_bl: {
      title: '蓝相锁', len: 3, answer: [2, 6, 0], flag: 'dl_w_code_bl_open',
      revealHs: 'star_cab', revealItems: ['star_silver'], initDigits: [8, 8, 8],
      hints: [
        '三位密码写在塔门冰厅西墙的大铜牌上。',
        '看冰厅西墙蓝铜星柜右侧的 260 大铜牌，点开铜牌也能细看。',
        '冰厅西墙铜牌上是 2、6、0，拨到 2、6、0 后点钥匙钮。'
      ]
    }
  };

  RL.SLOCKS = {
    slock_aur: {
      title: '极光符锁', symbols: ['sun', 'moon', 'wave', 'star', 'diamond'],
      answer: ['star', 'wave', 'moon'], initVals: ['sun', 'sun', 'sun'],
      flag: 'sl_aur_open', revealHs: 'rune_box', revealItems: ['magnet'],
      hints: [
        '炉窟东墙极光符匣左侧那面冰壁，要开极星冰镜灵视才显符文',
        '开灵视看冰壁三枚发光符文从左到右',
        '依次拨星芒、波浪、弯月。'
      ]
    },
    slock_prism: {
      title: '折面符锁', symbols: ['diamond', 'sun', 'tri', 'moon', 'cross'],
      answer: ['diamond', 'sun', 'tri'], initVals: ['sun', 'sun', 'sun'],
      flag: 'sl_prism_open', revealHs: 'prism_box', revealItems: ['ice_key'],
      hints: [
        '看炉窟东墙符匣上方的分光棱镜图',
        '图里白光过棱镜后三束光末端是菱形、日轮、三角',
        '依次拨菱形、日轮、三角。'
      ]
    }
  };

  RL.TOOL_RULES = {
    ember: function (s) { return !!s.flags.iceMelted; },
    wedge: function (s) { return !!s.flags.grateOpen; },
    mag_fish: function (s) { return !!s.flags.fishedUp; },
    oil_flask: function (s) { return !!s.flags.brazierLit; },
    sun_sigil: function (s) { return !!s.flags.sunSealOpen; },
    star_mirror: function (s) { return !!s.flags.mirrorSet; },
    ice_key: function (s) { return !!s.flags.iceShrineOpen; }
  };
  RL.PERMANENT_TOOLS = [{ id: 'frost_lens', flag: 'lensUnlocked', noteId: 'lens_note' }];

  function pgCube(cx, cy, s, col) {
    var h = s * 0.58;
    return '<polygon points="' + cx + ',' + (cy - h) + ' ' + (cx + s) + ',' + (cy - h * 0.45) + ' ' + cx + ',' + (cy + h * 0.1) + ' ' + (cx - s) + ',' + (cy - h * 0.45) + '" fill="' + col + '" stroke="#101820" stroke-width="2"/>' +
      '<polygon points="' + (cx - s) + ',' + (cy - h * 0.45) + ' ' + cx + ',' + (cy + h * 0.1) + ' ' + cx + ',' + (cy + h * 1.6) + ' ' + (cx - s) + ',' + (cy + h * 1.05) + '" fill="' + col + '" opacity=".72" stroke="#101820" stroke-width="2"/>' +
      '<polygon points="' + cx + ',' + (cy + h * 0.1) + ' ' + (cx + s) + ',' + (cy - h * 0.45) + ' ' + (cx + s) + ',' + (cy + h * 1.05) + ' ' + (cx + s) + ',' + (cy + h * 1.6) + '" fill="' + col + '" opacity=".88" stroke="#101820" stroke-width="2"/>';
  }
  function pgWrap(inner) {
    return '<svg viewBox="0 0 340 96" width="320" height="90" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="332" height="88" rx="6" fill="#0c1c2c" stroke="#4c7d96" stroke-width="1.5"/>' +
      '<ellipse cx="170" cy="48" rx="138" ry="32" fill="none" stroke="#3c6b86" stroke-width="1.2" stroke-dasharray="4 5"/>' + inner + '</svg>';
  }
  RL.PAGE_TOTAL = 5;
  RL.PAGES = {
    1: { title: '星图残页·一', iconsHTML: function () { return pgWrap(pgCube(80, 40, 15, '#eef4f2') + '<path d="M110 48 H225" stroke="#8fd0dc" stroke-width="2" stroke-dasharray="5 4"/>' + pgCube(262, 40, 15, '#3b8fe8') + '<circle cx="170" cy="48" r="7" fill="#f0cf7c"/>'); }, text: '白相在西，蓝相在环心。' },
    2: { title: '星图残页·二', iconsHTML: function () { return pgWrap(pgCube(70, 40, 14, '#46404f') + '<circle cx="170" cy="48" r="24" fill="none" stroke="#7fd8c8" stroke-width="2"/><circle cx="170" cy="24" r="4" fill="#7fd8c8"/><circle cx="194" cy="48" r="4" fill="#7fd8c8"/>' + pgCube(272, 40, 14, '#3b8fe8')); }, text: '夏影入轨，两极相牵。' },
    3: { title: '星图残页·三', iconsHTML: function () { return pgWrap(pgCube(80, 40, 14, '#e6b94c') + '<polygon points="170,20 194,68 146,68" fill="none" stroke="#e6b94c" stroke-width="2.5"/>' + pgCube(262, 40, 14, '#3b8fe8')); }, text: '秋钟三鸣，光折向蓝。' },
    4: { title: '星图残页·四', iconsHTML: function () { return pgWrap('<circle cx="80" cy="44" r="18" fill="#f0cf7c" stroke="#5c3f10" stroke-width="2"/>' + '<path d="M112 44 H222 M212 36 L224 44 L212 52" stroke="#8fd0dc" stroke-width="3" fill="none"/>' + pgCube(274, 40, 15, '#3b8fe8')); }, text: '日芒所指，门开一线。' },
    5: { title: '星图残页·五', iconsHTML: function () { return pgWrap(pgCube(70, 36, 11, '#eef4f2') + pgCube(105, 58, 11, '#46404f') + pgCube(130, 26, 11, '#e6b94c') + '<circle cx="252" cy="44" r="30" fill="none" stroke="#3b8fe8" stroke-width="2.5"/>' + pgCube(252, 36, 16, '#3b8fe8')); }, text: '三晶环蓝，四相方归一。' }
  };
  RL.pageMergeHTML = function () {
    return '<div style="text-align:center"><svg viewBox="0 0 380 140" width="340" height="125" xmlns="http://www.w3.org/2000/svg">' +
      '<circle cx="190" cy="70" r="54" fill="none" stroke="#7fd8c8" stroke-width="2" stroke-dasharray="6 4"/>' +
      pgCube(190, 24, 15, '#eef4f2') + pgCube(134, 66, 15, '#46404f') + pgCube(246, 66, 15, '#e6b94c') + pgCube(190, 96, 20, '#3b8fe8') +
      '</svg><p style="color:#bfe9f5;margin:6px 0">白黑金三晶归槽，蓝方核心镇门。</p></div>';
  };
  RL.ON_ALL_PAGES = function (s, ev) {
    s.flags.allPages = true;
    ev.push({ t: 'say', lines: [{ who: 'narr', text: '五页星图合上了。' }] });
  };

  RL.WHO_NAMES = { keeper: '守塔人' };
  RL.DOCS = {
    note_260: {
      title: '蓝相铜牌',
      html: '<div style="text-align:center"><svg viewBox="0 0 300 110" width="280" height="103" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="10" y="8" width="280" height="94" rx="6" fill="#c99a4b" stroke="#3a2812" stroke-width="3"/>' +
        '<text x="150" y="62" text-anchor="middle" font-size="44" font-family="Georgia,serif" font-weight="bold" fill="#1e160c">260</text>' +
        '<circle cx="62" cy="86" r="4" fill="#1e160c"/><circle cx="76" cy="86" r="4" fill="#1e160c"/>' +
        '<circle cx="128" cy="86" r="4" fill="#1e160c"/><circle cx="140" cy="86" r="4" fill="#1e160c"/><circle cx="152" cy="86" r="4" fill="#1e160c"/><circle cx="164" cy="86" r="4" fill="#1e160c"/><circle cx="176" cy="86" r="4" fill="#1e160c"/><circle cx="188" cy="86" r="4" fill="#1e160c"/>' +
        '<circle cx="238" cy="86" r="5" fill="none" stroke="#1e160c" stroke-width="2.5"/></svg>' +
        '<p>蓝方块底下的密符：2、6、0。西墙的蓝铜星柜也用这把锁。</p></div>'
    }
  };

  RL.ENDING_META = {
    gameKey: 'winter', code: '260', cubeColor: '#3b8fe8', cubeName: '蓝方块',
    confirmTitle: '四相之门', normalLabel: '启门', trueLabel: '归一', backLabel: '再看',
    normalEndTitle: '白夜独行', trueEndTitle: '四相归湖',
    normalEndDesc: '蓝方归座，白塔让出一条路。点「回到门前」看看门芯里的变化。',
    trueEndDesc: '四相忆晶齐鸣，倒悬的门终于正了过来。',
    codeLabel: '冬相密符', codeTip: '四相已齐，请回湖之四相星图。',
    normalNote: '归一须先「启门」：回来后在门上取星髓，熔炉炼火再注回门芯。',
    trueNote: '下面条件全部打勾后，「归一」即点亮可开。',
    otherHint: '归一须先启门一次，点「回到门前」完成启后仪式再来。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 冬相 白夜塔', returnView: 'gate_s'
  };
})(typeof window !== 'undefined' ? window : globalThis);
