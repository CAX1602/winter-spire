/* 冬相《白夜塔》特写版声明式通关：普通结局「启门」→ 回门前 → 封后仪式 → 真结局「归一」 */
(function (root) {
  'use strict';
  var RL = root.RL;
  var S = [];
  function face(v) { S.push({ op: 'face', view: v }); }
  function hs(id, item) { S.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  function cuE(id) { S.push({ op: 'cuEnter', id: id }); }
  function pull(key, expectLocked) { S.push(expectLocked ? { op: 'cuPull', key: key, expectLocked: true } : { op: 'cuPull', key: key }); }
  function take(key, id) { S.push(id !== undefined ? { op: 'cuTake', key: key, id: id } : { op: 'cuTake', key: key }); }
  function unlock(item) { S.push({ op: 'cuUnlock', item: item }); }
  function exit() { S.push({ op: 'cuExit' }); }
  function shot(name) { S.push({ op: 'shot', name: name }); }
  function dm(which) { S.push({ op: 'dlock', which: which }); }
  function sm(which) { S.push({ op: 'slock', which: which }); }
  function cm() { S.push({ op: 'closeModal' }); }
  function solve(id) { S.push({ op: 'solve', id: id }); }
  function comb(a, b) { S.push({ op: 'comb', a: a, b: b }); }
  function lens(on) { S.push({ op: 'lens', on: on }); }
  function fold() { S.push({ op: 'invFold' }); }
  function sv() { S.push({ op: 'saveLoad' }); }
  function chk(o) {
    var c = { op: 'check' };
    Object.keys(o).forEach(function (k) { c[k] = o[k]; });
    S.push(c);
  }

  // 1. 起点 gate_n：三颗共鸣水晶无 meta 回退提示 + 三座前相碑座手拨收忆晶
  hs('res_sp'); hs('res_su'); hs('res_au');
  hs('ped_sp'); dm('w_code_sp'); hs('ped_sp');
  hs('ped_su'); dm('w_code_su'); hs('ped_su');
  hs('ped_au'); dm('w_code_au'); hs('ped_au');

  // 2. gate_s：三忆晶归槽 + 霜晶立柜拿残页 2
  face('gate_s');
  hs('slot_sp', 'mem_white'); hs('slot_su', 'mem_black'); hs('slot_au', 'mem_gold');
  cuE('cab_grav'); pull('d0'); take('d0'); exit();

  // 3. gate_e：门牌、霜纹台火油、四象台铜线、塔门高立柜残页 1
  face('gate_e');
  hs('hs_forge_plaque');
  hs('pz_rul'); solve('wi_rule'); hs('pz_rul');
  hs('pz_sud'); solve('wi_sudoku'); hs('pz_sud');
  cuE('cab_gate'); pull('d0'); take('d0'); exit();

  // 4. gate_w：260 铜牌文档、蓝铜星柜星银砂、旋冰台冰晶、全空霜冻铁柜
  face('gate_w');
  hs('observ_260_plate'); cm();
  hs('star_cab'); dm('w_code_bl'); hs('star_cab');
  hs('pz_rot'); solve('wi_rotmaze'); hs('pz_rot');
  cuE('cab_frost_locker'); pull('d0'); shot('cu-empty-frost-locker'); exit();

  // 5. 穿门去炉窟解另 3 机关，凑满 7 件道具测折叠与读档 1
  face('gate_e'); hs('door_to_forge'); // 落 forge_w
  face('forge_n');
  hs('pz_mar'); solve('wi_marble'); hs('pz_mar');
  cuE('cab_archive'); pull('d0'); exit();
  face('forge_s');
  hs('pz_pha'); solve('wi_phase'); hs('pz_pha');
  hs('pz_net'); solve('wi_net'); hs('pz_net');
  fold(); shot('inv-folded-6plus1'); fold(); sv();

  // 6. 火种融冻铁盒拿冰楔，回冰厅撬栅制极星冰镜、放蓝核
  comb('flint', 'tinder');
  face('forge_n');
  hs('ice_box', 'ember'); chk({ flag: 'iceMelted' }); hs('ice_box');
  face('forge_w'); hs('door_to_gate'); // 落 gate_e
  face('gate_w');
  hs('grate', 'wedge'); hs('grate');
  comb('ice_ore', 'brass_frame');
  comb('lens_blank', 'star_silver');
  chk({ item: 'frost_lens', flag: 'lensUnlocked' });
  face('gate_s'); hs('slot_blue', 'blue_core');

  // 7. 回炉窟：灵视看冰壁符文开极光符锁、分光图开折面符锁、磁钓日轮、火盆铜镜、空工具箱、冰龛残页 5 与 p3/p4
  face('gate_e'); hs('door_to_forge'); // 落 forge_w
  face('forge_e');
  lens(true); hs('lens_wall'); shot('lens-wall-on'); lens(false); hs('lens_wall');
  hs('rune_box'); sm('slock_aur'); hs('rune_box');
  hs('prism_rune_clue');
  cuE('cab_tools'); pull('d0'); shot('cu-empty-tools'); exit(); // 第 6 只特写柜也进一次（全空木箱）
  hs('prism_box'); sm('slock_prism'); hs('prism_box');
  comb('magnet', 'copper_wire');
  hs('ice_hole', 'mag_fish'); hs('ice_hole');
  face('forge_s');
  hs('brazier', 'oil_flask'); hs('brazier');
  cuE('cab_shrine'); pull('d0', true); shot('cu-locked-shrine'); unlock('ice_key'); pull('d0'); take('d0'); exit();
  face('forge_w');
  hs('mirror_socket', 'star_mirror'); hs('page_3');
  hs('sun_dial', 'sun_sigil'); hs('page_4');
  hs('prism_light_clue');
  chk({ pages: 5, flag: 'bluePlaced' }); chk({ flag: 'mirrorSet' }); chk({ flag: 'sunSealOpen' });
  // 此时包内只剩 frost_lens 1 件（≤6），再测一次折叠收起整条背包并展开、读档 2
  fold(); fold(); sv();

  // 8. 回四相之门开普通结局：启门亮、归一灰被拦，再走启门
  hs('door_to_gate'); // 本面 forge_w A，落 gate_e
  face('gate_s');
  hs('finale_door');
  shot('confirm-normal-lit-true-dim');
  S.push({ op: 'tryEndBlocked', which: 'true' });
  shot('confirm-true-blocked-list');
  S.push({ op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' });
  RL.STEPS = S;

  // 回门前（returnView = gate_s，主测试器/浏览器自动先执行 cinemaBack 触发 ON_RETURN_ENDING_GAME）
  var T = [];
  function ths(id, item) { T.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  function tface(v) { T.push({ op: 'face', view: v }); }
  function tchk(o) { var c = { op: 'check' }; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); T.push(c); }
  function tshot(name) { T.push({ op: 'shot', name: name }); }

  ths('finale_door'); // 收门上 ▼ 极夜星髓
  tchk({ item: 'ember_star' });
  ths('finale_door'); // 空手再点门开面板：光回来不做封后仪式仍开不了归一
  T.push({ op: 'tryEndBlocked', which: 'true' }, { op: 'closeModal' });
  tface('gate_e'); ths('door_to_forge'); // 落 forge_w
  tface('forge_n');
  ths('forge_furnace', 'ember_star'); // 星髓投进熔冰炉炼星火
  tchk({ flag: 'starForged' });
  ths('forge_furnace'); // 收 ▼ 白夜星火
  tchk({ item: 'star_flame' });
  tshot('star-flame-forged');
  tface('forge_w'); ths('door_to_gate'); // 落 gate_e
  tface('gate_s');
  ths('finale_door', 'star_flame'); // 星火注进门芯
  tchk({ flag: 'doorIgnited' });
  tshot('starfire-door-lit');
  ths('finale_door'); // 门已转正：归一亮、启门也亮
  tshot('confirm-true-lit-both');
  T.push({ op: 'confirmEnd', which: 'true' }, { op: 'cinemaSkip' });
  RL.STEPS_TRUE = T;
})(typeof window !== 'undefined' ? window : globalThis);
