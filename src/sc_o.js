import * as K from './kit.js';
import { kit, env } from './sc_a.js';
import { road, xmark, ambulance } from './sc_x.js';
import { SD, IM } from './signdata.js';
import { E } from './env_o.js';
import { KD2, EK2 } from './kd_p.js';
const { roadX, dashX, tree, building, THREE, PI, box, cyl, car, truck, bus, moto, xichlo, cow, bike, person, walk, follow, asphalt, board, lerp, clamp } = K;
export const S = {};
const L = 3.6;
/* ---------- phương tiện ---------- */
const g3 = () => new THREE.Group();
function tractor() { const g = g3(); box(g, 1.7, 0.9, 2.6, 0x3a9d3a, 0, 1.0, 0.1); box(g, 1.5, 1.1, 1.1, 0x2e7d32, 0, 1.9, -0.3); box(g, 1.4, 0.7, 0.04, 0xbfe6ff, 0, 2.0, 0.26);
  [[-1.0, -0.9, 0.7], [1.0, -0.9, 0.7], [-0.85, 1.2, 0.42], [0.85, 1.2, 0.42]].forEach(([x, z, r]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.45, 18), new THREE.MeshStandardMaterial({ color: 0x1c1c1c })); w.rotation.z = PI / 2; w.position.set(x, r, z); g.add(w); }); return g; }
function withTrailer(base) { const g = g3(); g.add(base); box(g, 2.0, 1.4, 4.2, 0x9aa7b5, 0, 1.2, -4.6); [-1.0, 1.0].forEach(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0x1c1c1c })); w.rotation.z = PI / 2; w.position.set(x, 0.45, -5.6); g.add(w); }); box(g, 0.12, 0.12, 1.6, 0x555, 0, 0.8, -2.2); return g; }
const V = {
  car: () => car(0x3b82f6), taxi: () => { const c = car(0xf5c518); box(c, 0.8, 0.28, 0.4, 0xffffff, 0, 1.45, 0); return c; },
  truck: () => truck('box', 0xd9622b), hazmat: () => { const c = truck('box', 0xd9622b); box(c, 0.05, 0.9, 0.9, 0xf28c28, 1.05, 1.9, -1.2); box(c, 0.05, 0.9, 0.9, 0xf28c28, -1.05, 1.9, -1.2); return c; },
  trailer: () => withTrailer(truck('box', 0x2f6fb0)), tractor, ttr: () => withTrailer(tractor()),
  moto: () => moto({ rider: 0xd04a2a }), moto3: () => { const m = moto({ rider: 0x2a9d4a }); box(m, 1.0, 0.8, 1.0, 0xcaa062, 0, 1.0, -1.2); return m; },
  cyclo: () => xichlo(), lam: () => { const c = truck('box', 0x6b9a6b); c.scale.setScalar(0.75); return c; },
  xlm: () => { const m = moto({ rider: 0x7a4bd0 }); box(m, 1.0, 0.7, 1.4, 0xd2872a, 0, 0.9, -1.4); return m; },
  cart: () => { const g = g3(); const c = cow(); c.scale.setScalar(0.8); c.position.z = 1.5; g.add(c); box(g, 1.3, 0.5, 1.8, 0xa06a3a, 0, 0.8, -0.6); [-0.7, 0.7].forEach(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.1, 14), new THREE.MeshStandardMaterial({ color: 0x333 })); w.rotation.z = PI / 2; w.position.set(x, 0.45, -0.6); g.add(w); }); return g; },
  amb: () => ambulance(), bus: () => bus(0xe9a823), bike: () => bike(0x3a7bd5), person: () => person(0x2a7bd0, {}), car2: () => car(0xc0392b), car3: () => car(0x2e8b57),
};
const VN = { car: 'Ô tô con', taxi: 'Xe taxi', truck: 'Ô tô tải', hazmat: 'Xe chở hàng nguy hiểm', trailer: 'Ô tô kéo rơ moóc', tractor: 'Máy kéo', ttr: 'Máy kéo kéo rơ moóc', moto: 'Mô tô 2 bánh', moto3: 'Mô tô 3 bánh chở hàng', cyclo: 'Xe xích lô', lam: 'Xe lam', xlm: 'Xe xích lô máy', cart: 'Xe súc vật kéo', amb: 'Xe ưu tiên', bus: 'Ô tô khách', bike: 'Xe đạp', person: 'Người đi bộ' };
const MV = { straight: 'đi vào', ot: 'vượt xe', left: 'rẽ trái', right: 'rẽ phải', uturn: 'quay đầu', park: 'đỗ xe', horn: 'bóp còi', night: 'đi vào (đêm, ≤ 70 km/h)', lim: 'đi qua' };
/* ---------- đường đi từng tình huống ---------- */
const D = 3.8;
function path(mv, r, o = {}) {
  if (o.round) return E.roundPath(4.6, 7);
  if (o.lc != null) return { k: [[0, -11, o.z != null ? o.z : L], [1.4, -4, o.z != null ? o.z : L], [2.6, 1, o.lc], [4.6, 11, o.lc]], ev: 2.2, dur: 4.8 };
  if (o.try) return { k: [[0, -11, L], [1.2, -4, L], [2.0, 0, 1.6], [2.8, 4, L], [4.4, 11, L]], ev: 2.0, dur: 4.8 };
  if (o.z != null) return { k: [[0, -11, o.z], [D + 0.6, 11, o.z]], ev: 2.0, dur: D + 0.8 };
  if (o.curb && mv === 'park') return { k: [[0, -11, L], [1.4, -3, L], [1.9, 0, 6.4], [D, 1.6, 7.7]], ev: 2.2, dur: D + 0.8 };
  if (o.q) return { k: [[0, -11, L], [2.0, -6.8, L], [D + 1.5, -5.8, L]], ev: 1.8, dur: D + 1.5 };
  if (o.shift != null) return { k: [[0, -11, L], [1.3, -6.5, L], [2.1, -2.5, o.shift], [3.5, 6, o.shift], [4.3, 10, L], [4.6, 12, L]], ev: 2.0, dur: 4.8 };
  if (o.slip) return { k: [[0, -11, L], [1.2, -3, L], [1.7, 0, L + 1.3], [2.2, 3, L - 1.2], [2.7, 6, L + 1.0], [3.2, 9, L - 0.4], [3.9, 12, L]], ev: 1.4, dur: 4.3 };
  if (r === 'W' && mv !== 'straight') r = 'P';
  const stop = [[0, -11, L], [1.8, -3.6, L], [D + 1.5, -3.6, L]], go = [[0, -11, L], [1.6, -3.6, L], [2.6, -3.6, L], [D + 1.4, 11, L]];
  if (r === 'W') return { k: [[0, -11, L], [1.6, -4, L], [3.0, 1.8, L], [D + 1.2, 11, L]], ev: 1.2, dur: D + 1.4 };
  if (r === 'S' && o.long) return { k: [[0, -11, L], [1.6, -3.6, L], [5.0, -3.6, L], [D + 3.4, 11, L]], ev: 1.6, dur: D + 3.6 };
  if (r === 'S') return { k: go, ev: 1.6, dur: D + 1.8 };
  if (r === 'B') { if (mv === 'park') return { k: go, ev: 1.6, dur: D + 1.8 }; if (mv === 'horn' || mv === 'night') return { k: [[0, -11, L], [D, 11, L]], ev: 1.6, dur: D + 0.6 }; return { k: stop, ev: 1.8, dur: D + 1.0 }; }
  switch (mv) {
    case 'left': return { k: [[0, -11, L], [1.6, 5.5, L], [2.1, 9.2, 2.2], [2.5, 10.5, 0], [3.0, 10.8, -4], [D + 0.6, 10.8, -12]], ev: 2.2, dur: D + 1.0 };
    case 'right': return { k: [[0, -11, L], [1.6, 5.5, L], [2.1, 9.2, 4.8], [2.5, 10.5, 7], [3.0, 10.8, 10], [D + 0.6, 10.8, 16]], ev: 2.2, dur: D + 1.0 };
    case 'uturn': return { k: [[0, -11, L], [1.5, 1, L], [1.9, 3.2, 2.6], [2.2, 4.0, 0], [2.5, 3.2, -2.6], [2.9, 1, -L], [D + 0.6, -11, -L]], ev: 2.2, dur: D + 1.0 };
    case 'park': return { k: [[0, -11, L], [1.4, -3, L], [1.9, 0, 6.0], [D, 1.6, 6.2]], ev: 2.2, dur: D + 0.8 };
    case 'ot': return { k: [[0, -11, -L], [1.2, -5.5, -L], [1.7, -3.5, L], [2.8, 5, L], [3.3, 8.5, -L], [D + 0.8, 12, -L]], ev: 2.4, dur: D + 1.2, lead: [[0, -5, -L], [D + 0.8, 7, -L]] };
    default: return { k: [[0, -11, L], [D, 11, L]], ev: D * 0.55, dur: D + 0.6 };
  }
}
function pathBlockedOT() { return { k: [[0, -11, -L], [1.5, -9, -L], [D, -1.5, -L]], ev: 1.8, dur: D + 1.0, lead: [[0, -5, -L], [D, 7, -L]] }; }
/* ---------- biển 3D treo trên cổng ---------- */
const texC = {}; const tex = i => { if (!texC[i]) { const t = new THREE.TextureLoader().load(IM[i]); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texC[i] = t; } return texC[i]; };
function plant(g, d, i, wid) { const [w, h] = d.dims[i], ht = wid * h / w, t = tex(d.imgs[i]), root = g3(), grp = g3(), py = 2.6 + ht / 2;
  for (let l = 1; l <= 5; l++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wid, ht), new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, color: 0x6b6f76, metalness: 0.6, roughness: 0.5, side: THREE.DoubleSide })); m.position.z = -l * 0.05; grp.add(m); }
  const f = new THREE.Mesh(new THREE.PlaneGeometry(wid, ht), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5 })); f.position.z = 0.01; grp.add(f);
  grp.position.y = py; root.add(grp);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, py, 12), new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.5, roughness: 0.5 })); post.position.set(0, py / 2, -0.32); root.add(post);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.22, 14), new THREE.MeshStandardMaterial({ color: 0x9a9a94 })); base.position.set(0, 0.11, -0.32); root.add(base);
  box(root, 0.5, 0.16, 0.08, 0x6d7279, 0, py - ht / 2 + 0.5, -0.2); root.userData = { grp, py, ht }; g.add(root); return root; }
/* ---------- cấu hình từng câu: xe | tình huống | kết quả từng biển (P: đi được, B: bị cấm, S: dừng rồi đi) ---------- */
const CFG = {
  301: 'car|straight|B,P,P', 302: 'truck,trailer|straight|PP,BB,BB', 303: 'tractor|straight|P,P,B', 304: 'moto3|straight|B,P,P', 305: 'moto|straight|B,P',
  306: 'moto|straight|B,P,P', 307: 'moto|straight|B,P,P', 308: 'car|ot|P,B,P', 309: 'car|ot|P,B,P', 310: 'truck|ot|P,B,B', 311: 'truck|ot|B,B', 312: 'car|ot|B,P',
  313: 'car|uturn|P,B', 314: 'car|left|B,P', 315: 'car|left|B,P', 316: 'car|left|B,B', 317: 'car,moto|right|BB,BB,BP', 318: 'car,moto|left|BB,BB,BP',
  319: 'car|uturn+left+right|BPP,BBP,BPB', 320: 'car|left+uturn|PB,BB,PB', 321: 'taxi,car|straight|BB,BP', 322: 'car|left|B,P', 323: 'car|uturn|P,P', 324: 'car|uturn|P,B',
  325: 'car|straight|B,B,P', 326: 'car|straight|B,B,P', 327: 'car|park|B,P,B', 328: 'car|park|B,B,P', 329: 'amb|straight|P,S,P', 330: 'car,amb|straight|BP,SS',
  331: 'truck,hazmat|straight|BB,BB,PB', 332: 'cyclo|straight|P,P,B', 333: 'lam,xlm|straight|BP,PB,PP', 334: 'cart|straight|B', 335: 'car|night|P',
  336: 'amb|lim|B,B,B', 337: 'truck|lim|PB,PB,PB', 338: 'truck|lim|PB,PB,PB', 339: 'truck|lim|PB,PB,PB', 340: 'ttr|straight|B,B', 341: 'truck|straight|P,P,B', 342: 'truck|straight|P,P,B', 343: 'tractor|straight|P,B,P',
  344: 'moto3|straight|B', 345: 'moto|straight|B', 346: 'car,moto|straight|BB', 347: 'car|horn|B', 348: 'car|horn|B', 349: 'moto|straight|P,B,P', 350: 'moto|straight|P,B,P',
};
const LIMN = [['Xe cao 3 m', 'Xe cao 4 m'], ['Xe nặng 6 t/trục', 'Xe nặng 8 t/trục'], ['Xe nặng 9 t', 'Xe nặng 12 t']];
const DAY = { 327: 'ngày CHẴN (vd 14)', 328: 'ngày LẺ (vd 15)' };
const wrapN = (s, m) => { const o = []; let c = ''; s.split(' ').forEach(w => { if ((c + ' ' + w).trim().length > m && c) { o.push(c); c = w; } else c = (c + ' ' + w).trim(); }); o.push(c); return o.join('\n'); };

const T_ = (v, ch, mv, txt, o) => [v, ch, mv, txt, o || {}];
const WARN_ = t => [T_('car', 'W', 'straight', t)];
const KD = {
  pC: [T_('car', 'B', 'straight', 'Ô tô: KHÔNG được đi vào (biển phụ ghi ô tô)'), T_('moto', 'P', 'straight', 'Mô tô: ĐƯỢC đi vào (không bị cấm)')],
  pM: [T_('moto', 'B', 'straight', 'Mô tô: KHÔNG được đi vào (biển phụ ghi mô tô)'), T_('car', 'P', 'straight', 'Ô tô: ĐƯỢC đi vào (không bị cấm)')],
  pT: [T_('truck', 'B', 'straight', 'Ô tô tải: KHÔNG được đi vào (biển phụ ghi ô tô tải)'), T_('car', 'P', 'straight', 'Ô tô con: ĐƯỢC đi vào (không bị cấm)')],
  gap800: [T_('car', 'P', 'straight', 'Trong suốt đoạn đường dài 800 m phải giữ khoảng cách tối thiểu 8 m với xe phía trước', { lead: 1 })],
  gap200: [T_('car', 'P', 'straight', 'Biển phụ 200 m: từ biển đi thêm 200 m mới đến đoạn phải giữ khoảng cách tối thiểu 8 m', { lead: 1 })],
  noStopR: [T_('car', 'B', 'park', 'Ô tô: KHÔNG được dừng, đỗ xe bên phải (theo hướng mũi tên)')],
  len14: [T_('trailer', 'B', 'straight', 'Ô tô sơ mi rơ moóc dài hơn 14 m (kể cả hàng): KHÔNG được đi vào')],
  w32: [T_('truck', 'B', 'straight', 'Xe rộng hơn 3,2 m (kể cả hàng): KHÔNG được đi vào')],
  noBus: [T_('bus', 'B', 'straight', 'Ô tô khách: KHÔNG được đi vào'), T_('car', 'P', 'straight', 'Ô tô con: ĐƯỢC đi vào')],
  night70: [T_('car', 'P', 'night', 'Ban đêm (22h–5h): tốc độ tối đa 70 km/h')],
  max50: [T_('car', 'P', 'straight', 'Tốc độ tối đa 50 km/h: không được chạy nhanh hơn')],
  min60: [T_('car', 'B', 'straight', 'Chạy chậm hơn 60 km/h: KHÔNG được'), T_('car', 'P', 'straight', 'Chạy từ 60 km/h trở lên: ĐƯỢC')],
  urbanStart: [T_('car', 'W', 'straight', 'Bắt đầu khu đông dân cư: giảm tốc, tuân theo quy định đi đường trong khu vực')],
  urbanEnd: [T_('car', 'P', 'straight', 'Hết khu đông dân cư: ra khỏi khu vực, hết áp dụng quy định riêng')],
  priorityRoad: [T_('car', 'P', 'straight', 'Đường ưu tiên: xe đi thẳng, xe từ đường nhánh phải nhường', { cross: 'wait' })],
  highwayEnd: [T_('car', 'P', 'straight', 'Hết đường cao tốc: ra khỏi đường cao tốc')],
  endMotor: [T_('car', 'P', 'straight', 'Hết đường dành cho xe cơ giới')],
  warnGen: WARN_('Biển cảnh báo nguy hiểm: giảm tốc độ, chú ý quan sát'),
  highwayLanes: [T_('car', 'P', 'straight', 'Bắt đầu đường cao tốc, phân làn theo tốc độ 120 và 60 km/h')],
  pedWarn: [T_('car', 'S', 'straight', 'Có người đi bộ cắt ngang: giảm tốc, nhường đường cho người đi bộ', { ped: 1, long: 1 })],
  noPed: [T_('person', 'B', 'straight', 'Người đi bộ: KHÔNG được đi vào đường này')],
  pedOnly: [T_('car', 'B', 'straight', 'Đường dành cho người đi bộ: các loại xe KHÔNG được đi vào')],
  bikePath: [T_('bike', 'P', 'straight', 'Xe thô sơ (xe đạp…): ĐƯỢC đi'), T_('car', 'B', 'straight', 'Ô tô: KHÔNG được vào đường dành cho xe thô sơ')],
  noBike: [T_('bike', 'B', 'straight', 'Xe đạp: KHÔNG được đi vào')],
  bikeWarn: WARN_('Có xe đạp cắt ngang phía trước: giảm tốc độ, chú ý quan sát'),
  railBarrier: [T_('car', 'S', 'straight', 'Đường sắt có rào chắn: dừng lại chờ tàu qua, rào mở mới đi', { train: 1, bar: 1, long: 1 })],
  railLoco: [T_('car', 'S', 'straight', 'Đường sắt không có rào chắn: dừng, quan sát, nhường tàu rồi mới qua', { train: 1, long: 1 })],
  xCross: [T_('car', 'S', 'straight', 'Cọc chữ X: nơi đường sắt giao vuông góc với đường bộ, không có rào chắn', { train: 1, long: 1 })],
  xMulti: [T_('car', 'S', 'straight', 'Cọc chữ X: nơi đường bộ giao với nhiều đường sắt, không có rào chắn', { train: 1, long: 1 })],
  tram: [T_('car', 'S', 'straight', 'Giao nhau với đường tàu điện: giảm tốc, nhường tàu', { train: 1, long: 1 })],
  bar1: WARN_('Sắp đến chỗ giao nhau với đường sắt: giảm tốc, chuẩn bị dừng'), bar2: WARN_('Sắp đến chỗ giao nhau với đường sắt: giảm tốc, chuẩn bị dừng'), bar3: WARN_('Sắp đến chỗ giao nhau với đường sắt: giảm tốc, chuẩn bị dừng'),
  give: [T_('car', 'S', 'straight', 'Nhường đường: dừng/giảm tốc, nhường xe trên đường ưu tiên đi trước', { cross: 'pass', long: 1 })],
  trafficLight: WARN_('Giao nhau có tín hiệu đèn: giảm tốc, chấp hành tín hiệu đèn'),
  crossNoPri: [T_('car', 'P', 'straight', 'Đang đi trên đường ưu tiên: đi thẳng, xe từ đường nhánh phải nhường', { cross: 'wait' })],
  crossEqual: WARN_('Giao nhau với đường cùng cấp: giảm tốc, nhường xe bên phải'),
  endPriority: WARN_('Hết đoạn đường ưu tiên: từ đây giao nhau theo quy tắc chung'),
  narrowBoth: WARN_('Đường bị thu hẹp: giảm tốc, chú ý xe ngược chiều'), narrowOne: WARN_('Đường bị thu hẹp: giảm tốc, chú ý xe ngược chiều'),
  curveR: [T_('car', 'W', 'right', 'Chỗ ngoặt nguy hiểm: giảm tốc độ khi vào cua')],
  twoWayW: WARN_('Đường hai chiều phía trước: đi đúng làn, chú ý xe ngược chiều'), crossTwoWay: WARN_('Giao nhau với đường hai chiều: giảm tốc, quan sát'),
  narrowYield: [T_('car', 'S', 'straight', 'Đường hẹp: nhường đường cho xe cơ giới đi ngược chiều', { opp: 'P', long: 1 })],
  narrowPri: [T_('car', 'P', 'straight', 'Được ưu tiên qua đường hẹp trước, xe ngược chiều phải nhường', { opp: 'S' })],
  dualStart: WARN_('Bắt đầu đường đôi: hai chiều tách riêng bởi dải phân cách'), dualEnd: WARN_('Kết thúc đường đôi: từ đây đi chung đường hai chiều, chú ý xe ngược chiều'),
  obstFork: WARN_('Chú ý chướng ngại vật phía trước: giảm tốc, tránh đúng phía'), obstCurve: WARN_('Chú ý chướng ngại vật phía trước: giảm tốc, tránh đúng phía'),
  escapeAhead: [T_('truck', 'P', 'straight', 'Phía trước có làn thoát xe khẩn cấp (cách 3,5 km)')],
  escape: [T_('truck', 'P', 'left', 'Xe mất phanh được rẽ vào làn thoát xe khẩn cấp (còn 2 km)')],
  arch: WARN_('Cửa chui: giảm tốc, chú ý chiều cao xe'), tunnel: WARN_('Đường hầm: giảm tốc, bật đèn'), hump: WARN_('Biển cảnh báo: giảm tốc độ, chú ý quan sát'),
  bVong: WARN_('Cảnh báo phía trước có cầu: giảm tốc độ, chú ý quan sát'), bHep: WARN_('Cầu hẹp: giảm tốc, nhường nhau khi qua cầu'), bQuay: WARN_('Cầu quay – cầu cất: giảm tốc, chú ý tín hiệu, có thể phải dừng chờ'),
  bKeA: WARN_('Kè, vực sâu phía trước: giảm tốc, đi vào phía trong đường'), bKeX: WARN_('Biển cảnh báo kè, vực sâu: giảm tốc, không đi sát mép đường'), bKeL: WARN_('Kè, vực sâu bên trái: giảm tốc, không đi sát mép đường bên trái'), bKeR: WARN_('Kè, vực sâu bên phải: giảm tốc, không đi sát mép đường bên phải'),
  bLat: [T_('car', 'W', 'right', 'Chỗ ngoặt nguy hiểm, nguy cơ lật xe: giảm tốc, không phanh gấp khi vào cua')], bTron: [T_('car', 'W', 'straight', 'Đường trơn: giảm tốc, không phanh gấp, không đánh lái đột ngột', { slip: 1 })], bPha: WARN_('Sắp đến bến phà: giảm tốc, chuẩn bị dừng'), bLe: WARN_('Lề đường nguy hiểm: không đi sát lề, giảm tốc'),
  bTC: [T_('car', 'W', 'straight', 'Đoạn đường đang thi công sửa chữa: giảm tốc, chú ý công nhân và máy móc', { shift: 1.0 })], bDaLo: WARN_('Đá lở từ ta luy xuống đường: giảm tốc, quan sát, không dừng đỗ ở đoạn này'), bDaVang: WARN_('Mặt đường rời rạc, đá sỏi dễ văng: giảm tốc, giữ khoảng cách với xe trước'),
  bUnt: [T_('car', 'S', 'straight', 'Đoạn đường hay ùn tắc: giảm tốc, giữ khoảng cách, dừng sau xe phía trước', { q: 1 })], bTN: [T_('car', 'W', 'straight', 'Đoạn đường thường xảy ra tai nạn: giảm tốc, tập trung quan sát, tránh xe tai nạn', { shift: -3.6 })], bHam: WARN_('Đường hầm phía trước: giảm tốc, bật đèn chiếu sáng'),
  bPed: [T_('car', 'S', 'straight', 'Người đi bộ cắt ngang: giảm tốc, dừng nhường người đi bộ', { ped: 1, long: 1 })], bKid: [T_('car', 'S', 'straight', 'Hay có trẻ em qua đường: đi chậm, sẵn sàng dừng', { ped: 1, long: 1 })],
  bPedRoad: [T_('car', 'B', 'straight', 'Đường dành cho người đi bộ: xe KHÔNG được đi vào'), T_('person', 'P', 'straight', 'Người đi bộ: ĐƯỢC đi')], bBike: [T_('car', 'S', 'straight', 'Có người đi xe đạp cắt ngang: giảm tốc, nhường xe đạp', { xbike: 1, long: 1 })],
  bGio: WARN_('Gió ngang mạnh: cầm chắc tay lái, giảm tốc độ phòng lật xe'), bDx: WARN_('Dốc xuống nguy hiểm: giảm tốc, về số thấp, không phanh liên tục'), bDl: WARN_('Dốc lên nguy hiểm: giảm tốc, về số thấp, giữ khoảng cách'),
  bOga: [T_('car', 'W', 'straight', 'Đường có ổ gà, lồi lõm: giảm tốc, giữ chắc tay lái', { slip: 1 })], bGom: WARN_('Gồ giảm tốc phía trước: giảm tốc độ'), bNen: WARN_('Nền đường yếu, đoạn đường đang theo dõi lún: không chạy tốc độ cao'),
  bCow: [T_('car', 'S', 'straight', 'Có súc vật qua đường: đi chậm, quan sát, dừng lại nếu gặp súc vật', { cow: 1, long: 1 })], bDien: WARN_('Có đường dây điện cắt ngang phía trên tuyến đường: chú ý chiều cao xe'),
  lane3: [T_('car', 'P', 'straight', 'Mỗi làn một tốc độ tối đa (80 – 60 – 50 km/h): đi đúng làn, không vượt tốc độ')], laneMix: [T_('car', 'P', 'straight', 'Mỗi làn ghi loại xe được đi và tốc độ tối đa: đi đúng làn, đúng tốc độ')],
  carRd: [T_('car', 'P', 'straight', 'Ô tô: ĐƯỢC đi vào đường dành cho ô tô'), T_('moto', 'B', 'straight', 'Mô tô: KHÔNG được vào')], carRdEnd: [T_('car', 'P', 'straight', 'Hết đường dành cho ô tô: ô tô đi tiếp bình thường'), T_('moto', 'P', 'straight', 'Mô tô: được đi vào')],
  carMoRd: [T_('car', 'P', 'straight', 'Ô tô: ĐƯỢC đi vào'), T_('moto', 'P', 'straight', 'Mô tô: ĐƯỢC đi vào'), T_('bike', 'B', 'straight', 'Xe đạp và các xe khác: KHÔNG được vào')], carMoEnd: [T_('bike', 'P', 'straight', 'Hết đoạn đường dành cho ô tô và mô tô: các xe khác được đi')],
  laneDir: [T_('car', 'P', 'straight', 'Biển cho biết số làn và hướng đi phải theo trên mỗi làn (trái – thẳng – phải)')],
  dirS: [T_('car', 'P', 'straight', 'Hướng đi thẳng phải theo: đi thẳng ĐƯỢC'), T_('car', 'B', 'left', 'Rẽ trái: KHÔNG được')], dirT: [T_('car', 'P', 'right', 'Phải rẽ trái hoặc rẽ phải: rẽ phải ĐƯỢC'), T_('car', 'B', 'straight', 'Đi thẳng: KHÔNG được')], dirOne: [T_('car', 'P', 'straight', 'Đường một chiều: chỉ đi theo hướng mũi tên')],
  endMax: [T_('car', 'P', 'straight', 'Hết tốc độ tối đa 50 km/h: chạy theo tốc độ cho phép chung')], endAll: [T_('car', 'P', 'ot', 'Hết mọi lệnh cấm: các lệnh cấm đã hết hiệu lực, được vượt xe')], endMin: [T_('car', 'P', 'straight', 'Hết tốc độ tối thiểu 60 km/h: được chạy chậm hơn')], endOvt: [T_('car', 'P', 'ot', 'Hết cấm vượt: được vượt xe')],
  dirL: [T_('car', 'P', 'left', 'Phải rẽ trái: rẽ trái ĐƯỢC'), T_('car', 'B', 'straight', 'Đi thẳng: KHÔNG được')], dirLR: [T_('car', 'P', 'left', 'Rẽ trái: ĐƯỢC'), T_('car', 'P', 'right', 'Rẽ phải: ĐƯỢC'), T_('car', 'B', 'straight', 'Đi thẳng: KHÔNG được')],
  dirSL: [T_('car', 'P', 'straight', 'Đi thẳng: ĐƯỢC'), T_('car', 'P', 'left', 'Rẽ trái: ĐƯỢC'), T_('car', 'B', 'right', 'Rẽ phải: KHÔNG được')], dirSR: [T_('car', 'P', 'straight', 'Đi thẳng: ĐƯỢC'), T_('car', 'P', 'right', 'Rẽ phải: ĐƯỢC'), T_('car', 'B', 'left', 'Rẽ trái: KHÔNG được')],
  uA: [T_('car', 'P', 'uturn', 'Chỗ quay xe: được quay đầu')], uB: [T_('car', 'P', 'uturn', 'Chỗ quay xe: được quay đầu')],
  zNoPark: [T_('car', 'B', 'park', 'Khu vực cấm đỗ xe: KHÔNG được đỗ')], zNoParkT: [T_('car', 'B', 'park', 'Trong khung giờ 6:00–18:00: KHÔNG được đỗ'), T_('car', 'P', 'park', 'Ngoài khung giờ: ĐƯỢC đỗ')], roadName: [T_('car', 'P', 'straight', 'Biển chỉ dẫn tên đường trên tuyến đường đối ngoại')],
  zEndNoParkT: [T_('car', 'P', 'park', 'Hết khu vực cấm đỗ xe theo giờ: ĐƯỢC đỗ')], zEndNoPark: [T_('car', 'P', 'park', 'Hết khu vực cấm đỗ xe: ĐƯỢC đỗ')], zEndPark: [T_('car', 'B', 'park', 'Hết khu vực được đỗ xe: KHÔNG còn được đỗ')], zSpeed: [T_('car', 'P', 'straight', 'Khu vực hạn chế tốc độ tối đa 50 km/h')],
  bLaneCar: [T_('car', 'P', 'straight', 'Làn đường dành cho ô tô con: đi thẳng')], bLaneAhead: [T_('bus', 'P', 'straight', 'Phía trước có làn đường dành riêng cho ô tô khách')], bLaneTurn: [T_('bus', 'P', 'right', 'Rẽ ra đường có làn dành riêng cho ô tô khách')],
  deadR: [T_('car', 'P', 'straight', 'Đường chính đi thẳng bình thường; bên phải là đường cụt')], deadL: [T_('car', 'P', 'straight', 'Đường chính đi thẳng bình thường; bên trái là đường cụt')], deadAhead: [T_('car', 'B', 'straight', 'Đường cụt: không có lối đi tiếp')],
  footUp: [T_('person', 'P', 'straight', 'Người đi bộ lên cầu vượt để qua đường', { foot: 1 })], footDown: [T_('person', 'P', 'straight', 'Người đi bộ xuống hầm chui để qua đường', { foot: 1 })],
};

const GL = (a) => ['gantryL', { labels: a }];
const EK = {
  gap800: ['highway'], gap200: ['highway'], noStopR: ['curbRed'], night70: ['night'], urbanStart: ['town'], urbanEnd: ['town', { end: 1 }], priorityRoad: ['cross'], highwayEnd: ['hwEnd'], endMotor: ['hwEnd'],
  highwayLanes: ['highway', { gantry: [['120', 4.5], ['60', -4.5]] }], pedWarn: ['zebra'], noPed: ['highway'], pedOnly: ['pedStreet'], bikePath: ['bikeRoad'], noBike: ['highway'], bikeWarn: ['bikeX'],
  bar1: ['railAhead'], bar2: ['railAhead'], bar3: ['railAhead'], give: ['cross', { stop: 1 }], trafficLight: ['cross', { light: 1 }], crossNoPri: ['cross'], crossEqual: ['cross'], endPriority: ['cross'],
  narrowBoth: ['narrow'], narrowOne: ['narrow', { one: 1 }], narrowYield: ['narrow'], narrowPri: ['narrow'], curveR: ['curve'], twoWayW: ['dual'], crossTwoWay: ['cross'], dualStart: ['dual', { start: 1 }], dualEnd: ['dual'],
  obstFork: ['island'], obstCurve: ['island'], escapeAhead: ['escape'], escape: ['escape'], arch: ['over'], tunnel: ['tunnel'], hump: ['bump'],
  bVong: ['bridge', { arch: 1 }], bHep: ['bridge', { narrow: 1 }], bQuay: ['bridge', { leaf: 1 }], bKeA: ['cliff', { side: 'A' }], bKeX: ['cliff', { side: 'R' }], bKeL: ['cliff', { side: 'L' }], bKeR: ['cliff', { side: 'R' }],
  bLat: ['curve'], bTron: ['wet'], bPha: ['ferry'], bLe: ['shoulder'], bTC: ['works'], bDaLo: ['rock'], bDaVang: ['gravel'], bUnt: ['jam'], bTN: ['crash'], bHam: ['tunnel'], bPed: ['zebra'], bKid: ['zebra', { kid: 1 }], bPedRoad: ['pedStreet'], bBike: ['bikeX'],
  bGio: ['wind'], bDx: ['slope', { dir: 'down' }], bDl: ['slope', { dir: 'up' }], bOga: ['pothole'], bGom: ['bump'], bNen: ['sag'], bCow: ['cattle'], bDien: ['wires'],
  lane3: GL([['80', 5.4, '#fff', '#d32020'], ['60', 0, '#fff', '#d32020'], ['50', -5.4, '#fff', '#d32020']]), laneMix: GL([['60', 5.4, '#fff', '#d32020'], ['50', 0, '#fff', '#d32020'], ['50', -5.4, '#fff', '#d32020']]),
  carRd: ['highway'], carRdEnd: ['hwEnd'], carMoRd: ['highway'], carMoEnd: ['hwEnd'], laneDir: GL([['↰', 5.4, '#1f6fd6', '#fff'], ['↑', 0, '#1f6fd6', '#fff'], ['↱', -5.4, '#1f6fd6', '#fff']]),
  dirS: ['cross'], dirT: ['cross'], dirOne: ['oneway'], dirL: ['cross'], dirLR: ['cross'], dirSL: ['cross'], dirSR: ['cross'], uA: ['uturn'], uB: ['uturn'],
  zNoPark: ['curbRed'], zNoParkT: ['curbRed', { board: '6:00–18:00' }], roadName: GL([['AH112', 0, '#1c3d8a', '#fff', 5]]), zEndNoParkT: ['parkOK'], zEndNoPark: ['parkOK'], zEndPark: ['curbRed'], zSpeed: ['houses'],
  bLaneCar: ['busLane', { txt: 'Ô TÔ', col: 0x2f6fb0 }], bLaneAhead: ['busLane'], bLaneTurn: ['busLane', { side: 1 }], deadR: ['deadSide', { s: 1 }], deadL: ['deadSide', { s: -1 }], deadAhead: ['deadEnd'], footUp: ['foot', { up: 1 }], footDown: ['foot'],
};
const EQ = {}; for (let n = 313; n <= 324; n++) EQ[n] = ['cross']; EQ[327] = EQ[328] = ['parkRow']; EQ[329] = EQ[330] = ['cross', { stop: 1 }]; EQ[335] = ['night']; EQ[336] = ['gate']; EQ[337] = EQ[338] = EQ[339] = ['bridge']; EQ[347] = EQ[348] = ['hospital'];
Object.assign(KD, KD2); Object.assign(EK, EK2);
const scn = key => g => {
  const d = SD[key], n = d.names.length; let spec;
  if (CFG[key]) { const [vs, mvs, rs] = CFG[key].split('|'), vl = vs.split(','), ml = mvs.split('+'), res = rs.split(','); spec = d.names.map((nm, i) => { const r = res[i]; let c = 0, out = []; vl.forEach(v => ml.forEach(m => { const ch = r[c++] || r[0]; const nmv = key >= 336 && key <= 339 ? LIMN[i][ch === 'B' ? 1 : 0] : VN[v]; const act = m === 'lim' ? 'qua biển' : MV[m]; const txt = (ch === 'P' ? `${nmv}: ĐƯỢC ${act}` : ch === 'S' ? `${nmv}: phải DỪNG lại rồi mới đi tiếp` : `${nmv}: KHÔNG được ${act}`) + (DAY[key] ? '\nHôm nay là ' + DAY[key] : ''); out.push([v, ch, m, txt, {}]); })); return out; }); }
  else spec = d.kinds.map(kk => KD[kk]);
  const vset = new Set(); spec.forEach(a => a.forEach(x => vset.add(x[0])));
  const base = g3(); g.add(base); roadX(base, {}); const dashG = g3(); g.add(dashG); dashX(dashG, 0, -60, 60, 0xffffff, 5, 2.6); const isMk = d.imgs.length === 0;
  const scen = g3(); g.add(scen); [-50, -30, -10, 12, 34, 52].forEach((x, i) => tree(scen, x, -13 - (i % 2) * 2, 1 + (i % 3) * 0.15)); [-40, -8, 26, 50].forEach((x, i) => building(scen, x, -26, 12 + i * 2, 12 + (i % 3) * 5, 9, [0xd9cdb6, 0xc7d3de, 0xe3d2c3, 0xcfd8c4][i]));
  const sideG = g3(); g.add(sideG); asphalt(sideG, 10.8, -18, 7, 22); asphalt(sideG, 10.8, 18, 7, 22);
  const ctx = { V };
  const envs = d.names.map((_, i) => { const sel = CFG[key] ? (EQ[key] || ['plain']) : (EK[d.kinds[i]] || ['plain']); const root = g3(); root.visible = false; g.add(root); return { root, e: E[sel[0]](root, ctx, sel[1] || {}) || {} }; });
    const k = kit(g);
  const signs = d.names.map((_, i) => isMk ? null : plant(g, d, i, 3.4)); const BN = isMk ? 'Vạch' : 'Biển'; const wid = 3.4;
  const objs = {}; vset.forEach(v => { objs[v] = V[v === 'lim' ? 'truck' : v](); objs[v].visible = false; g.add(objs[v]); });
  const x2 = V.car2(); x2.visible = false; g.add(x2); const pedO = person(0xd04a2a, {}); pedO.visible = false; g.add(pedO);
  const cowO = cow(); cowO.visible = false; g.add(cowO);
  const lead = truck('box', 0x8a8f98); lead.visible = false; g.add(lead);
  const mk = (sym, bg) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = bg; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 8; x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); if (sym === 'x') { x.moveTo(38, 38); x.lineTo(90, 90); x.moveTo(90, 38); x.lineTo(38, 90); } else { x.moveTo(34, 66); x.lineTo(56, 88); x.lineTo(94, 42); } x.stroke(); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false })); m.renderOrder = 5; m.visible = false; g.add(m); return m; };
  const xm = mk('x', '#d32f2f'), ok = mk('v', '#1b8f3a');
  /* lịch trình */
  const demos = []; let T = 3.4; const phases = [];
  d.names.forEach((nm, i) => { const t0 = T;
    spec[i].forEach(([v, ch, m, txt, o]) => { let p = path(m, ch === 'B' && m === 'ot' ? 'B' : ch, o); if (m === 'ot' && ch === 'B') p = pathBlockedOT();
      demos.push({ i, v, ch, o, p, txt, t0: T, t1: T + p.dur }); T += p.dur + 0.3; });
    phases.push({ i, t0, t1: T }); T += 0.3; });
  const need = { train: 0 }; demos.forEach(m => { if (m.o.train) need.train = 1; });
  if (need.train) { [0.35, 1.65].forEach(x => box(g, 0.14, 0.1, 40, 0x555555, x, 0.08, 0)); for (let z = -18; z <= 18; z += 1.2) box(g, 2.6, 0.06, 0.35, 0x6a5238, 1.0, 0.05, z); }
  const trainG = g3(); box(trainG, 2.2, 2.6, 6, 0x2f6fb0, 1.0, 1.7, 0); box(trainG, 2.0, 1.2, 1.5, 0xffd54a, 1.0, 1.4, 3.6); [1, 2].forEach(k2 => box(trainG, 2.2, 2.4, 6, 0x8fa8c8, 1.0, 1.6, -6.5 * k2)); trainG.visible = false; g.add(trainG);
  const barG = g3(); barG.position.set(-2.4, 1.0, 7.2); const boom = new THREE.Group(); box(boom, 0.18, 0.18, 7.2, 0xe8e8e8, 0, 0, -3.6); [-1.2, -3.4, -5.6].forEach(z => box(boom, 0.19, 0.19, 0.9, 0xd32020, 0, 0, z)); barG.add(boom); box(barG, 0.3, 1.6, 0.3, 0x888, 0, -0.5, 0); barG.visible = false; g.add(barG);
  const tEnd = T, dur = T + 4.5;
  /* nhãn */
  k.T(d.title, 0, 14.2, 0, 'info', 10, 0.2, 3.3);
  const hd = phases.map(ph => k.T(`${BN} ${ph.i + 1}: ${d.names[ph.i]}`, 0, 12.2, 0, 'info', 10, ph.t0, ph.t1));
  demos.forEach(m => k.T(m.txt, 0, -4, 9, m.ch === 'P' ? 'ok' : (m.ch === 'S' || m.ch === 'W') ? 'warn' : 'no', 10, m.t0 + m.p.ev * 0.5, m.t1));
  d.names.forEach((nm, i) => { const v = d.ok ? d.ok[i] : (d.hl != null ? d.hl === i : null); const kind = v === true ? 'ok' : v === false ? 'no' : 'info'; const head = (n > 1 ? `${BN} ${i + 1}` : BN) + (v === true ? ' ✔' : v === false ? ' ✘' : '');
    k.T(n > 1 ? head + '\n' + wrapN(nm, n === 3 ? 13 : 19) : nm, (i - (n - 1) / 2) * 5.6, 3.6, 0.8, kind, 4.2, tEnd + 0.2, 99); });
  k.T(d.fin + ' ✔' + (d.warn ? '\n⚠ Theo đáp án bộ 600 câu' : ''), 0, 13.6, 1, 'ok', 10, tEnd + 0.6, 99);
  const lim = key >= 336 && key <= 339;
  return { cam: [4.5, 9, 28, 4.5, 3.4, 0], zf: 0.72, dur, update(t) {
    /* biển */
    signs.forEach((s, i) => { if (!s) return; const ph = phases[i]; const act = t >= ph.t0 - 0.2 && t < ph.t1; const inEnd = t >= tEnd; const intro = t < 3.4;
      s.visible = intro || act || inEnd; const rowX = (i - (n - 1) / 2) * 5.6;
      if (act && !intro) { s.position.set(0, 0, -9.0); s.scale.setScalar(1.8); } else { s.position.set(rowX, 0, -9.2); s.scale.setScalar(1); }
      s.rotation.y = Math.sin(t * 1.1 + i) * 0.1; });
    const ci = phases.findIndex(ph => t >= ph.t0 - 0.2 && t < ph.t1 && t >= 3.4); envs.forEach((en, i) => { en.root.visible = i === ci; }); const E0 = ci >= 0 ? envs[ci].e : {}; scen.visible = !E0.bare; sideG.visible = !!E0.side; dashG.visible = !E0.nodash && !E0.bare;
    /* xe */
    Object.values(objs).forEach(o => o.visible = false); lead.visible = false; xm.visible = false; ok.visible = false; x2.visible = false; pedO.visible = false; cowO.visible = false; trainG.visible = false; barG.visible = false;
    const m = demos.find(x => t >= x.t0 && t < x.t1);
    if (m) { const lt = t - m.t0, o = objs[m.v === 'lim' ? 'truck' : m.v]; o.visible = true; o.userData.hd = undefined; follow(o, m.p.k, lt, 0, false); o.rotation.order = 'YXZ'; o.rotation.x = 0; o.rotation.z = 0; if (E0.yAt) { o.position.y = E0.yAt(o.position.x); if (E0.pitch) o.rotation.x = E0.pitch(o.position.x); } if (E0.upd) E0.upd(t, lt, o, m);
      if (m.v === 'person' || m.v === 'bike' && false) K.walk(o, t, 6);
      if (m.p.lead) { lead.visible = true; follow(lead, m.p.lead, lt, 0, false); }
      const op = m.o;
      if (op.lead) { x2.visible = true; x2.userData.hd = undefined; follow(x2, m.p.k.map(q => [Math.max(0, q[0] - 1.5), q[1], q[2]]), Math.min(lt, m.p.dur), 0, false); }
      if (op.cross) { x2.visible = true; x2.userData.hd = undefined; const kk = op.cross === 'wait' ? [[0, 0.4, -16], [1.4, 0.4, -9], [m.p.dur, 0.4, -9]] : [[0, 0.4, -16], [1.0, 0.4, -16], [3.6, 0.4, 16], [m.p.dur, 0.4, 16]]; follow(x2, kk, lt, 0, false); }
      if (op.opp) { x2.visible = true; x2.userData.hd = undefined; const kk = op.opp === 'P' ? [[0, 11, -L], [2.8, -11, -L], [m.p.dur, -11, -L]] : [[0, 11, -L], [1.8, 4.5, -L], [m.p.dur, 4.5, -L]]; follow(x2, kk, lt, 0, false); }
      if (op.ped) { pedO.visible = true; pedO.userData.hd = undefined; follow(pedO, [[0, -1.6, 7], [1.0, -1.6, 6], [4.4, -1.6, -6.5], [m.p.dur, -1.6, -6.5]], lt, 0, false); K.walk(pedO, t, 7); }
      if (op.cow) { cowO.visible = true; cowO.userData.hd = undefined; follow(cowO, [[0, -1.6, 7], [1.0, -1.6, 6], [4.4, -1.6, -6.5], [m.p.dur, -1.6, -6.5]], lt, 0, false); }
      if (op.train) { trainG.visible = true; trainG.position.set(0, 0, lerp(-24, 24, clamp((lt - 1.2) / 3.6))); }
      if (op.bar) { barG.visible = true; boom.rotation.x = (lt > 1.2 && lt < 5.2) ? 0 : 1.3; }
      const show = lt >= m.p.ev; const bx = o.position.x, bz = o.position.z;
      if (show) { const b = m.ch === 'P' ? ok : xm; if (m.ch === 'P' || m.ch === 'B') { b.visible = true; b.position.set(bx, 3.6, bz + 0.5); } } }
    k.upd(t); } };
};
for (const n in SD) S[n] = scn(n);
