/* 冬相《白夜塔》静态数据表 */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.GAME_ID = 'winter-spire';
  RL.SAVE_KEY = 'quad_save_winter_spire_v1';
  RL.LENS_ITEM = 'frost_lens';
  RL.START_SCENE = 'gate';
  RL.START_VIEW = 'gate_n';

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
    oil_flask: { name: '火油瓶', short: '火油', desc: '点燃棱镜窟长明火盆' },
    sun_sigil: { name: '日芒铜印', short: '铜印', desc: '嵌进星象室日轮铜盘' },
    star_mirror: { name: '星象铜镜', short: '铜镜', desc: '嵌回棱镜窟主镜铜座' },
    ice_key: { name: '霜纹铜钥', short: '铜钥', desc: '开启方圣所霜纹冰龛' }
  };

  RL.VIEWS = {};
  RL.VIEW_DEFAULT = {};
  var roomDefs = [
    ['gate', '门厅'], ['grav', '旋冰廊'], ['forge', '熔冰坊'],
    ['observ', '星象室'], ['prism', '棱镜窟'], ['cube', '圣所']
  ];
  roomDefs.forEach(function (rd) {
    var k = rd[0], nm = rd[1], dirs = ['n', 'e', 's', 'w'], dnm = ['北', '东', '南', '西'];
    RL.VIEW_DEFAULT[k] = k + '_n';
    for (var i = 0; i < 4; i++) {
      var id = k + '_' + dirs[i];
      RL.VIEWS[id] = {
        room: k, title: nm + '·' + dnm[i],
        left: k + '_' + dirs[(i + 3) % 4], right: k + '_' + dirs[(i + 1) % 4]
      };
    }
  });

  RL.VIEW_HS = {
    gate_n: ['ped_sp', 'ped_su', 'ped_au', 'door_grav', 'gate_code_plate'],
    gate_e: ['slot_sp', 'slot_su', 'finale_door', 'slot_au', 'slot_blue'],
    gate_s: ['res_sp', 'mural_sp', 'res_su', 'door_forge', 'mural_au', 'res_au', 'door_observ', 'mural_su'],
    gate_w: ['door_cube', 'page_1', 'keeper', 'pz_rul', 'door_prism'],
    grav_n: ['grav_rune_col', 'grav_maze_clue', 'pz_rot', 'grav_valve', 'grav_door_gate'],
    grav_e: ['grav_lantern', 'lens_wall', 'rune_box', 'grav_aurora_panel', 'grav_door_forge'],
    grav_s: ['grav_frost_pipe', 'page_2', 'ice_hole', 'grav_ice_barrel', 'grav_door_cube'],
    grav_w: ['grav_wall_map', 'grate', 'grav_crate', 'grav_door_observ'],
    forge_n: ['forge_furnace', 'forge_duct', 'pz_mar', 'forge_note', 'forge_door_gate'],
    forge_e: ['forge_ice_crack', 'ice_box', 'forge_hammer', 'forge_door_prism'],
    forge_s: ['forge_barrels', 'forge_vent', 'forge_anvil', 'forge_bellows', 'forge_door_observ'],
    forge_w: ['forge_cabinet', 'forge_pipes', 'forge_window', 'forge_lamp'],
    observ_n: ['observ_globe', 'observ_star_dome', 'pz_sud', 'observ_door_gate', 'observ_ring'],
    observ_e: ['observ_sun_chart', 'sun_dial', 'page_4', 'observ_door_prism'],
    observ_s: ['observ_telescope', 'observ_orrery', 'observ_lectern', 'observ_jars', 'observ_door_cube'],
    observ_w: ['observ_stool', 'observ_260_plate', 'star_cab', 'observ_lens_stand'],
    prism_n: ['prism_curtain_a', 'prism_beams', 'pz_pha', 'prism_door_gate', 'prism_crystal_hang'],
    prism_e: ['prism_light_clue', 'mirror_socket', 'page_3', 'prism_door_cube'],
    prism_s: ['prism_sconce', 'brazier', 'prism_stairs', 'prism_door_forge'],
    prism_w: ['prism_rune_clue', 'prism_box', 'prism_optics', 'prism_hang_prism'],
    cube_n: ['cube_monolith_l', 'cube_net_clue', 'pz_net', 'cube_door_gate', 'cube_halo'],
    cube_e: ['cube_blue_pillar', 'cube_260_altar', 'cube_cube_statue', 'cube_door_observ'],
    cube_s: ['cube_shrine_clue', 'ice_shrine', 'page_5', 'cube_door_prism'],
    cube_w: ['cube_ring_mural', 'cube_mirror_pool', 'cube_altar_off', 'cube_lantern']
  };

  RL.LOOT_PLACE = {
    ped_sp: '白祭座暗龛', ped_su: '黑祭座暗龛', ped_au: '金祭座暗龛',
    pz_rul: '霜纹台暗格', pz_rot: '旋冰台暗格', rune_box: '极光符匣内',
    ice_hole: '冰窟钓筐里', grate: '铁栅坑洞里', pz_mar: '道岔台暗格',
    ice_box: '解冻铁盒内', pz_sud: '四象台暗格', star_cab: '蓝铜星柜内',
    pz_pha: '叠片台暗格', brazier: '火盆铜架上', pz_net: '折面台暗格'
  };

  RL.DLOCKS = {
    w_code_sp: {
      title: '白相锁', len: 3, answer: [4, 1, 7], flag: 'dl_w_code_sp_open',
      revealHs: 'ped_sp', revealItems: ['mem_white'], initDigits: [2, 2, 2],
      hints: ['白鸦巢壁画的铜牌写着三位数。', '数巢下三组圆点，依次是四、一、七。', '拨到 4、1、7 后点钥匙钮。']
    },
    w_code_su: {
      title: '黑相锁', len: 3, answer: [6, 8, 2], flag: 'dl_w_code_su_open',
      revealHs: 'ped_su', revealItems: ['mem_black'], initDigits: [3, 3, 3],
      hints: ['红帷幕皮影壁画下有一组铜牌。', '幕布上的数字是六、八、二。', '拨到 6、8、2 后点钥匙钮。']
    },
    w_code_au: {
      title: '金相锁', len: 3, answer: [9, 3, 5], flag: 'dl_w_code_au_open',
      revealHs: 'ped_au', revealItems: ['mem_gold'], initDigits: [5, 5, 5],
      hints: ['石拱铜钟壁画下刻着秋相密符。', '铜钟下的数字是九、三、五。', '拨到 9、3、5 后点钥匙钮。']
    },
    w_code_bl: {
      title: '蓝相锁', len: 3, answer: [2, 6, 0], flag: 'dl_w_code_bl_open',
      revealHs: 'star_cab', revealItems: ['star_silver'], initDigits: [8, 8, 8],
      hints: ['蓝相密符刻在方圣所与门厅铜牌上。', '三组点阵对应二、六与空环零。', '拨到 2、6、0 后点钥匙钮。']
    }
  };

  RL.SLOCKS = {
    slock_aur: {
      title: '极光符锁', symbols: ['sun', 'moon', 'wave', 'star', 'diamond'],
      answer: ['star', 'wave', 'moon'], initVals: ['sun', 'sun', 'sun'],
      flag: 'sl_aur_open', revealHs: 'rune_box', revealItems: ['magnet'],
      hints: ['符匣上方的冰壁要借灵视才看得清。', '开极星冰镜灵视，看冰壁三枚符文。', '依次拨星芒、波浪、弯月。']
    },
    slock_prism: {
      title: '折面符锁', symbols: ['diamond', 'sun', 'tri', 'moon', 'cross'],
      answer: ['diamond', 'sun', 'tri'], initVals: ['sun', 'sun', 'sun'],
      flag: 'sl_prism_open', revealHs: 'prism_box', revealItems: ['ice_key'],
      hints: ['符匣上方画着一束白光被棱镜分色。', '从左到右看三束光末端的图形。', '依次拨菱形、日轮、三角。']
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
      '<polygon points="' + cx + ',' + (cy + h * 0.1) + ' ' + (cx + s) + ',' + (cy - h * 0.45) + ' ' + (cx + s) + ',' + (cy + h * 1.05) + ' ' + cx + ',' + (cy + h * 1.6) + '" fill="' + col + '" opacity=".88" stroke="#101820" stroke-width="2"/>';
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

  RL.ENDING_META = {
    gameKey: 'winter', code: '260', cubeColor: '#3b8fe8', cubeName: '蓝方块',
    confirmTitle: '四相之门', normalLabel: '启门', trueLabel: '归一', backLabel: '再看',
    normalEndTitle: '白夜独行', trueEndTitle: '四相归湖',
    normalEndDesc: '蓝方归座，白塔在极光里让出一条路。',
    trueEndDesc: '四相忆晶齐鸣，倒悬的门终于正了过来。',
    codeLabel: '冬相密符', codeTip: '四相已齐，请回湖之四相星图。',
    otherHint: '安放三相忆晶并集齐五页星图可启真结局。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/',
    portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 冬相 白夜塔', returnView: 'gate_e'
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
        '<p>蓝方块底下的密符：2、6、0。星象室的蓝铜星柜也用这把锁。</p></div>'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
