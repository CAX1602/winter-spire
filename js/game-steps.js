/* 冬相《白夜塔》声明式通关步骤：干净无 meta 环境 100% 可解 */
(function (root) {
  'use strict';
  var RL = root.RL;
  var S = [];
  function face(v) { S.push({ op: 'face', view: v }); }
  function hs(id, item) { var o = { op: 'hs', id: id }; if (item) o.item = item; S.push(o); }
  function comb(a, b) { S.push({ op: 'comb', a: a, b: b }); }
  function solve(id) { S.push({ op: 'solve', id: id }); }
  function dlock(w) { S.push({ op: 'dlock', which: w }); }
  function slock(w) { S.push({ op: 'slock', which: w }); }
  function lens(on) { S.push({ op: 'lens', on: on }); }
  function check(o) { var c = { op: 'check' }; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); S.push(c); }
  function saveLoad() { S.push({ op: 'saveLoad' }); }

  // 1. 门厅：蓝相铜牌文档、残页一、守塔人、wi_rule 机关与火油瓶
  check({ view: 'gate_n' });
  hs('gate_code_plate');
  S.push({ op: 'closeModal' });
  face('gate_w');
  hs('page_1');
  hs('keeper');
  hs('pz_rul'); solve('wi_rule'); hs('pz_rul');
  check({ item: 'oil_flask', flag: 'pzDone_wi_rule' });

  // 2. 熔冰坊 wi_marble 拿黑燧石 → 棱镜窟 wi_phase 拿干苔火绒 → 合成火种融冰铁盒取冰楔
  face('gate_s');
  hs('mural_sp');
  hs('door_forge');
  hs('pz_mar'); solve('wi_marble'); hs('pz_mar');
  face('forge_e');
  hs('forge_door_prism');
  hs('pz_pha'); solve('wi_phase'); hs('pz_pha');
  comb('flint', 'tinder');
  check({ item: 'ember', flag: 'combEmber' });
  face('prism_s');
  hs('prism_door_forge');
  face('forge_e');
  hs('ice_box', 'ember');
  check({ flag: 'iceMelted' });
  hs('ice_box');
  check({ item: 'wedge' });

  // 3. 旋冰廊 wi_rotmaze 拿六棱冰晶 → 冰楔撬铁栅取黄铜镜框 → 合成冰镜毛坯
  face('forge_n');
  hs('forge_door_gate');
  hs('door_grav');
  hs('pz_rot'); solve('wi_rotmaze'); hs('pz_rot');
  face('grav_w');
  hs('grate', 'wedge');
  check({ flag: 'grateOpen' });
  hs('grate');
  comb('ice_ore', 'brass_frame');
  check({ item: 'lens_blank', flag: 'combLensBlank' });

  // 4. 星象室 wi_sudoku 拿铜线 → 蓝铜星柜 dlock 260 拿星银砂 → 合成极星冰镜 → 读档 1
  hs('grav_door_observ');
  hs('pz_sud'); solve('wi_sudoku'); hs('pz_sud');
  face('observ_w');
  hs('star_cab'); dlock('w_code_bl'); hs('star_cab');
  comb('lens_blank', 'star_silver');
  check({ item: 'frost_lens', flag: 'lensUnlocked' });
  saveLoad();
  check({ item: 'frost_lens' });

  // 5. 旋冰廊东墙灵视看符文再关灵视 → 极光符锁 slock_aur 拿磁石 → 磁钓器钓冰窟取铜印 + 残页二
  face('observ_n');
  hs('observ_door_gate');
  hs('door_grav');
  face('grav_e');
  lens(true);
  hs('lens_wall');
  lens(false);
  hs('rune_box'); slock('slock_aur'); hs('rune_box');
  comb('magnet', 'copper_wire');
  check({ item: 'mag_fish' });
  face('grav_s');
  hs('ice_hole', 'mag_fish');
  check({ flag: 'fishedUp' });
  hs('ice_hole');
  hs('page_2');
  check({ pages: 2, item: 'sun_sigil' });

  // 6. 方圣所 wi_net 拿蓝方块核心（六机关齐）→ 棱镜窟火盆点铜镜、归主镜座拿残页三 → 折面符锁取铜钥
  hs('grav_door_cube');
  hs('pz_net'); solve('wi_net'); hs('pz_net');
  check({ flag: 'pzDone_wi_net', item: 'blue_core' });
  face('cube_s');
  hs('cube_door_prism');
  face('prism_s');
  hs('brazier', 'oil_flask');
  check({ flag: 'brazierLit' });
  hs('brazier');
  face('prism_e');
  hs('mirror_socket', 'star_mirror');
  check({ flag: 'mirrorSet' });
  hs('page_3');
  face('prism_w');
  hs('prism_box'); slock('slock_prism'); hs('prism_box');
  check({ item: 'ice_key' });

  // 7. 冰钥开方圣所冰龛拿残页五 → 铜印开星象室日轮拿残页四（5 页齐）→ 读档 2
  face('prism_e');
  hs('prism_door_cube');
  face('cube_s');
  hs('ice_shrine', 'ice_key');
  check({ flag: 'iceShrineOpen' });
  hs('page_5');
  face('cube_e');
  hs('cube_door_observ');
  face('observ_e');
  hs('sun_dial', 'sun_sigil');
  check({ flag: 'sunSealOpen' });
  hs('page_4');
  check({ pages: 5, flag: 'allPages' });
  saveLoad();

  // 8. 门厅北墙手拨 3 个前相 dlock（417 / 682 / 935）并逐一亲手点收忆晶
  face('observ_n');
  hs('observ_door_gate');
  hs('ped_sp'); dlock('w_code_sp'); hs('ped_sp');
  hs('ped_su'); dlock('w_code_su'); hs('ped_su');
  hs('ped_au'); dlock('w_code_au'); hs('ped_au');
  check({ flag: 'dl_w_code_sp_open', item: 'mem_white' });
  check({ flag: 'dl_w_code_su_open' });
  check({ flag: 'dl_w_code_au_open' });

  // 9. 门厅东墙安放蓝方块核心与三相忆晶 → 读档 3 → 普通结局
  face('gate_e');
  hs('slot_blue', 'blue_core');
  hs('slot_sp', 'mem_white');
  hs('slot_su', 'mem_black');
  hs('slot_au', 'mem_gold');
  check({ flag: 'bluePlaced' });
  check({ flag: 'memPlaced_sp' });
  check({ flag: 'memPlaced_su' });
  saveLoad();
  check({ flag: 'memPlaced_au', pages: 5 });
  hs('finale_door');
  S.push({ op: 'confirmEnd', which: 'normal' });
  S.push({ op: 'cinemaSkip' });

  RL.STEPS = S;
  // 回门前：所有持久 flag 与残页保留，回到 returnView（gate_e）直接开真结局
  RL.STEPS_TRUE = [
    { op: 'check', view: 'gate_e', flag: 'bluePlaced', pages: 5 },
    { op: 'check', flag: 'memPlaced_sp' },
    { op: 'hs', id: 'finale_door' },
    { op: 'confirmEnd', which: 'true' },
    { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
