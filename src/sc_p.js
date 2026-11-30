import * as K from './kit.js';
import { kit } from './sc_a.js';
import { fireTruck, ambulance, policeCar } from './sc_x.js';
const { THREE, PI, box, cyl, car, truck, bus, moto, bike, police: officer, cone, mark, tree, building, follow, M, ground } = K;
export const S = {};
const g3 = () => new THREE.Group();
let CAMP = [25, 24, 25];
const faceCam = (x, z) => Math.atan2(CAMP[0] - x, CAMP[2] - z);
const VF = { car: () => car(0x3b4fb8), car2: () => car(0xc0392b), car3: () => car(0x2e8b57), truck: () => truck('box', 0x1f8a8a), bus: () => bus(0x9a9a2a), moto: () => moto({ rider: 0xd04a2a }), police: () => policeCar(), fire: () => fireTruck(), amb: () => ambulance(), mil: () => truck('box', 0x5b6a3c), cont: () => truck('box', 0x5a3d2b), bike: () => bike(0x3a7bd5), side: () => { const m = moto({ rider: 0x7a7a7a }); box(m, 0.8, 0.5, 1.2, 0xbfc3c8, 0.9, 0.5, 0); return m; }, car4: () => car(0xd9b21f), ped: () => K.person(0x2a7bd0), ped2: () => K.person(0xc0392b), ped3: () => K.person(0x333333), cyc: () => bike(0x2a9d4a), train: () => { const g = new THREE.Group(); box(g, 3.2, 3.4, 24, 0x2a5aa8, 0, 2.2, 0); box(g, 3.25, 1.0, 24.1, 0xe8e8e8, 0, 2.2, 0); box(g, 3.1, 0.5, 23, 0x222222, 0, 0.5, 0); return g; }, vanB: () => truck('box', 0x2f4f9a), vanR: () => truck('box', 0xb03030), vanW: () => truck('box', 0xe8e8e8), blueT: () => truck('box', 0x2f5fb0), grey: () => car(0x3a3d42), sed: () => car(0x1f4f8f), car5: () => car(0xe6862a), blue: () => car(0x2a3fa8) };
const NAME = { car: 'Xe con', car2: 'Xe con (A)', car3: 'Xe con (B)', truck: 'Xe tải', bus: 'Xe khách', moto: 'Xe mô tô', mil: 'Xe quân sự', cont: 'Xe đầu kéo', bike: 'Xe đạp', side: 'Xe mô tô ba bánh', car4: 'Xe con', car5: 'Xe con', blue: 'Xe con', ped: 'Người đi bộ', ped2: 'Người đi bộ', ped3: 'Người đi bộ', cyc: 'Xe đạp', train: 'Tàu hỏa', vanB: 'Xe tải', vanR: 'Xe tải', vanW: 'Xe tải', blueT: 'Xe tải', grey: 'Xe con', sed: 'Xe con', police: 'Xe công an', fire: 'Xe chữa cháy', amb: 'Xe cứu thương' };
/* Cách gọi hướng theo ẢNH (camera nhìn chéo từ góc dưới-phải):
   SW = cánh gần bên trái, SE = cánh gần bên phải, NW = cánh xa bên trái, NE = cánh xa bên phải.
   Trong thế giới 3D: SW = xe đi theo -z (xuất phát z>0), NW = đi theo +x, NE = đi theo +z, SE = đi theo -x. */
const ARM = { SW: 'S', NW: 'W', NE: 'N', SE: 'E' };
const HD = { W: [1, 0], E: [-1, 0], S: [0, -1], N: [0, 1] };
const wp = (arm, t, r) => { const h = HD[arm], rt = [-h[1], h[0]]; return [t * h[0] + r * rt[0], t * h[1] + r * rt[1]]; };
const DEST = { SW: { SE: 'R', NW: 'L', NE: 'S' }, NW: { SW: 'R', NE: 'L', SE: 'S' }, NE: { NW: 'R', SE: 'L', SW: 'S' }, SE: { NE: 'R', SW: 'L', NW: 'S' } };
const bez = (p0, c, p2, n = 12) => { const o = []; for (let i = 1; i <= n; i++) { const u = i / n, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, d = u * u; o.push([a * p0[0] + b * c[0] + d * p2[0], a * p0[1] + b * c[1] + d * p2[1]]); } return o; };
/* đường đi trong hệ (t dọc hướng xe, r bên phải) */
/* ----- biển / đèn ----- */
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return new THREE.CanvasTexture(c); };
const shape = (q, sh, fill, stroke, sw) => { q.beginPath(); if (sh === 'c') q.arc(128, 128, 118, 0, 7); else if (sh === 't') { q.moveTo(128, 16); q.lineTo(240, 224); q.lineTo(16, 224); q.closePath(); } else if (sh === 'd') { q.moveTo(14, 38); q.lineTo(242, 38); q.lineTo(128, 238); q.closePath(); } else if (sh === 'o') { for (let i = 0; i < 8; i++) { const a = PI / 8 + i * PI / 4; q.lineTo(128 + Math.cos(a) * 118, 128 + Math.sin(a) * 118); } q.closePath(); } else if (sh === 'r') { q.rect(34, 16, 188, 224); } else if (sh === 'k') { q.moveTo(128, 8); q.lineTo(248, 128); q.lineTo(128, 248); q.lineTo(8, 128); q.closePath(); } q.fillStyle = fill; q.fill(); if (stroke) { q.strokeStyle = stroke; q.lineWidth = sw; q.stroke(); } };
const ring = (q, col = '#d32020') => { q.beginPath(); q.arc(128, 128, 104, 0, 7); q.strokeStyle = col; q.lineWidth = 22; q.stroke(); };
const slash = q => { q.strokeStyle = '#d32020'; q.lineWidth = 18; q.beginPath(); q.moveTo(58, 58); q.lineTo(198, 198); q.stroke(); };
const arrow = (q, x0, y0, x1, y1, col = '#111', w = 16) => { q.strokeStyle = col; q.fillStyle = col; q.lineWidth = w; q.lineCap = 'butt'; const a = Math.atan2(y1 - y0, x1 - x0); q.beginPath(); q.moveTo(x0, y0); q.lineTo(x1 - Math.cos(a) * 20, y1 - Math.sin(a) * 20); q.stroke(); q.beginPath(); q.moveTo(x1, y1); q.lineTo(x1 - Math.cos(a - 0.5) * 38, y1 - Math.sin(a - 0.5) * 38); q.lineTo(x1 - Math.cos(a + 0.5) * 38, y1 - Math.sin(a + 0.5) * 38); q.closePath(); q.fill(); };
const icoCar = (q, col = '#111') => { q.fillStyle = col; q.fillRect(64, 120, 128, 40); q.fillRect(88, 92, 80, 34); [88, 168].forEach(x => { q.beginPath(); q.arc(x, 164, 14, 0, 7); q.fill(); }); };
const icoTruck = (q, col = '#111') => { q.fillStyle = col; q.fillRect(50, 96, 86, 60); q.fillRect(140, 112, 56, 44); [76, 110, 168].forEach(x => { q.beginPath(); q.arc(x, 164, 13, 0, 7); q.fill(); }); };
const icoMoto = (q, col = '#111') => { q.strokeStyle = col; q.fillStyle = col; q.lineWidth = 9; [78, 178].forEach(x => { q.beginPath(); q.arc(x, 160, 20, 0, 7); q.stroke(); }); q.beginPath(); q.moveTo(78, 160); q.lineTo(120, 120); q.lineTo(160, 120); q.lineTo(178, 160); q.stroke(); q.fillRect(112, 98, 36, 18); };
const SG = {
  give: { s: 'd', f: q => { shape(q, 'd', '#d32020'); q.beginPath(); q.moveTo(58, 62); q.lineTo(198, 62); q.lineTo(128, 190); q.closePath(); q.fillStyle = '#fff'; q.fill(); } },
  prio: { s: 'k', f: q => { shape(q, 'k', '#fff', '#111', 10); q.save(); q.translate(128, 128); q.rotate(PI / 4); q.fillStyle = '#ffc800'; q.fillRect(-66, -66, 132, 132); q.strokeStyle = '#111'; q.lineWidth = 8; q.strokeRect(-66, -66, 132, 132); q.restore(); } },
  stop: { s: 'o', f: q => { shape(q, 'o', '#d32020', '#fff', 8); q.fillStyle = '#fff'; q.font = 'bold 64px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('STOP', 128, 132); } },
  warnX: { s: 't', f: q => { shape(q, 't', '#ffd400', '#d32020', 16); q.fillStyle = '#111'; q.fillRect(118, 78, 20, 124); q.fillRect(72, 136, 112, 12); } },
  warnT: { s: 't', f: q => { shape(q, 't', '#ffd400', '#d32020', 16); q.fillStyle = '#111'; q.fillRect(118, 78, 20, 124); q.fillRect(72, 128, 112, 14); } },
  slope: { s: 't', f: q => { shape(q, 't', '#ffd400', '#d32020', 16); q.fillStyle = '#111'; q.beginPath(); q.moveTo(70, 190); q.lineTo(190, 190); q.lineTo(190, 120); q.closePath(); q.fill(); } },
  round: { s: 'c', f: q => { shape(q, 'c', '#1560b8'); q.strokeStyle = '#fff'; q.lineWidth = 14; for (let i = 0; i < 3; i++) { q.beginPath(); q.arc(128, 128, 58, i * 2.09 + 0.2, i * 2.09 + 1.7); q.stroke(); } } },
  nopark: { s: 'c', f: q => { shape(q, 'c', '#1560b8'); ring(q); q.strokeStyle = '#d32020'; q.lineWidth = 22; q.beginPath(); q.moveTo(62, 62); q.lineTo(194, 194); q.moveTo(194, 62); q.lineTo(62, 194); q.stroke(); } },
  noPark1: { s: 'c', f: q => { shape(q, 'c', '#1560b8'); ring(q); q.strokeStyle = '#d32020'; q.lineWidth = 22; q.beginPath(); q.moveTo(50, 206); q.lineTo(206, 50); q.stroke(); } },
  yieldOpp: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); arrow(q, 92, 200, 92, 60, '#111', 22); arrow(q, 168, 56, 168, 196, '#d32020', 22); } },
  pedX: { s: 'r', f: q => { shape(q, 'r', '#1560b8', '#fff', 10); q.fillStyle = '#fff'; q.beginPath(); q.moveTo(128, 40); q.lineTo(204, 200); q.lineTo(52, 200); q.closePath(); q.fill(); q.fillStyle = '#1560b8'; q.beginPath(); q.arc(128, 100, 14, 0, 7); q.fill(); q.fillRect(118, 114, 20, 50); } },
  railW: { s: 't', f: q => { shape(q, 't', '#ffd400', '#d32020', 16); q.fillStyle = '#111'; q.fillRect(80, 120, 96, 56); q.fillRect(92, 100, 72, 24); [100, 128, 156].forEach(x => { q.beginPath(); q.arc(x, 184, 9, 0, 7); q.fill(); }); } },
  noentry: { s: 'c', f: q => { shape(q, 'c', '#d32020', '#fff', 10); q.fillStyle = '#fff'; q.fillRect(50, 108, 156, 40); } },
  banCar: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoCar(q); } },
  banTruck: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoTruck(q); } },
  banMoto: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoMoto(q); slash(q); } },
  banBike: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoMoto(q); } },
  banTow: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoTruck(q); q.fillStyle = '#d32020'; q.fillRect(150, 70, 60, 36); } },
  banOvt: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); q.fillStyle = '#d32020'; q.fillRect(60, 100, 60, 50); icoCar(q); } },
  banOvtT: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); q.fillStyle = '#d32020'; q.fillRect(60, 96, 64, 50); icoCar(q); } },
  banU: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); q.strokeStyle = '#111'; q.lineWidth = 16; q.beginPath(); q.arc(128, 112, 34, PI, 0); q.lineTo(162, 180); q.moveTo(94, 112); q.lineTo(94, 180); q.stroke(); slash(q); } },
  banR: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); arrow(q, 118, 190, 118, 100); arrow(q, 118, 128, 184, 128); slash(q); } },
  banL: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); arrow(q, 138, 190, 138, 100); arrow(q, 138, 128, 72, 128); slash(q); } },
  banSR: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); arrow(q, 118, 190, 118, 90); arrow(q, 118, 140, 184, 140); slash(q); } },
  blueR: { s: 'c', f: q => { shape(q, 'c', '#1560b8'); arrow(q, 98, 196, 98, 110, '#fff'); arrow(q, 98, 150, 186, 150, '#fff'); } },
  blueSL: { s: 'c', f: q => { shape(q, 'c', '#1560b8'); arrow(q, 138, 196, 138, 70, '#fff'); arrow(q, 138, 150, 66, 150, '#fff'); } },
  oneway: { s: 'r', f: q => { shape(q, 'r', '#1560b8', '#fff', 8); arrow(q, 128, 214, 128, 50, '#fff', 22); } },
  prioBlue: { s: 'r', f: q => { shape(q, 'r', '#1560b8', '#fff', 8); arrow(q, 98, 210, 98, 50, '#fff', 20); arrow(q, 160, 50, 160, 210, '#d32020', 20); } },
  noOvtX: { s: 'c', f: q => { shape(q, 'c', '#fff'); ring(q); icoCar(q); } },
};
const mkSignTex = (type, bk) => { const d = SG[type]; return cv(256, 256, q => { if (bk) { shape(q, d.s, '#e8e8e8', '#aaa', 6); } else d.f(q); }); };
const mkSign = (g, type, arm, hw, big, plate) => { const [x, z] = wp(arm, -(hw + 1.8), hw + 1.4); const h = HD[arm]; const rot = faceCam(x, z); const p = g3(); p.position.set(x, 0, z); p.rotation.y = rot; g.add(p); const s = 1.35; cyl(p, 0.07, 0.07, 3.6, 0xb9b9b9, 0, 1.8, 0);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s, 1.5 * s), new THREE.MeshBasicMaterial({ map: mkSignTex(type, false), transparent: true })); f.position.set(0, 3.9, 0.06); p.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s, 1.5 * s), new THREE.MeshBasicMaterial({ map: mkSignTex(type, true), transparent: true })); b.position.set(0, 3.9, -0.06); b.rotation.y = PI; p.add(b);
  if (plate) { const t = cv(128, 128, q => { q.fillStyle = '#fff'; q.fillRect(0, 0, 128, 128); q.strokeStyle = '#333'; q.lineWidth = 6; q.strokeRect(3, 3, 122, 122); const sc = 0.5; q.save(); q.scale(sc, sc); q.translate(0, 20); if (plate === 'truck') icoTruck(q); else if (plate === 'car') icoCar(q); else if (plate === 'moto') icoMoto(q); else arrow(q, 40, 120, 210, 120, '#111', 22); q.restore(); }); const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({ map: t })); pl.position.set(0, 2.7, 0.06); p.add(pl); } return p; };
const lampTex = (cols, glyphs, vertical) => cv(vertical ? 64 : 64 * cols.length, vertical ? 64 * cols.length : 64, (q, W, H) => { q.fillStyle = '#0d1115'; q.fillRect(0, 0, W, H); cols.forEach((col, i) => { const cx = vertical ? 32 : 32 + i * 64, cy = vertical ? 32 + i * 64 : 32; q.beginPath(); q.arc(cx, cy, 25, 0, 7); q.fillStyle = col; q.fill(); if (glyphs && glyphs[i]) { q.fillStyle = '#fff'; q.font = 'bold 40px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(glyphs[i], cx, cy + 2); } }); });
const gantry = (g, arm, hw, cols, glyphs, tOff) => { const t = tOff, pr = hw + 0.9; const [px, pz] = wp(arm, t, pr); const [cx, cz] = wp(arm, t, (pr + 0.4) / 2); const alongX = arm === 'W' || arm === 'E';
  cyl(g, 0.16, 0.16, 5.6, 0x303030, px, 2.8, pz); box(g, alongX ? 0.3 : pr - 0.4, 0.3, alongX ? pr - 0.4 : 0.3, 0x303030, cx, 5.5, cz);
  const L = new THREE.Group(); L.position.set(cx, 4.2, cz); L.rotation.y = faceCam(cx, cz); g.add(L); const w = 5.2;
  box(L, w, 1.9, 0.2, 0x111111, 0, 0, -0.12); const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.3, 1.6), new THREE.MeshBasicMaterial({ map: lampTex(cols, glyphs, false) })); L.add(m); };
const lightPost = (g, arm, hw, col) => { const [x, z] = wp(arm, -(hw + 1.2), hw + 1.2); cyl(g, 0.1, 0.1, 3.6, 0x2a2a2a, x, 1.8, z); const L = new THREE.Group(); L.position.set(x, 4.0, z); L.rotation.y = faceCam(x, z); g.add(L); box(L, 0.9, 2.3, 0.3, 0x111111, 0, 0, -0.2); const cs = ['#3a1010', '#3a3210', '#103a18']; if (col === 'g') cs[2] = '#2ecc71'; else if (col === 'r' || col === 'rg') cs[0] = '#ff3b30';
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 2.2), new THREE.MeshBasicMaterial({ map: lampTex(cs, null, true) })); m.position.z = -0.03; L.add(m);
  if (col === 'rg') { box(L, 0.9, 0.9, 0.3, 0x111111, 0, -1.6, -0.2); const a = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: lampTex(['#2ecc71'], ['→'], false) })); a.position.set(0, -1.6, -0.03); L.add(a); } };
const makeTag = (text, bg, w = 4.0, fs = 50) => { const t = cv(256, 96, (q, W, H) => { q.fillStyle = bg; q.beginPath(); q.roundRect(4, 4, W - 8, H - 8, 24); q.fill(); q.fillStyle = '#fff'; q.font = 'bold ' + fs + 'px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, W / 2, H / 2 + 3); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 256), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false })); m.renderOrder = 10; return m; };
const badge = (g, text, bg) => { const m = makeTag(text, bg); g.add(m); return m; };
const mark2 = sym => { const t = cv(128, 128, q => { q.fillStyle = sym === 'x' ? '#d32f2f' : '#1b8f3a'; q.beginPath(); q.arc(64, 64, 60, 0, 7); q.fill(); q.strokeStyle = '#fff'; q.lineWidth = 8; q.stroke(); q.lineWidth = 16; q.lineCap = 'round'; q.beginPath(); if (sym === 'x') { q.moveTo(38, 38); q.lineTo(90, 90); q.moveTo(90, 38); q.lineTo(38, 90); } else { q.moveTo(34, 66); q.lineTo(56, 88); q.lineTo(96, 40); } q.stroke(); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false })); m.renderOrder = 11; m.visible = false; return m; };
const numTag = (n, sym) => { const t = cv(128, 128, q => { q.fillStyle = sym === 'x' ? '#d32f2f' : sym === 'v' ? '#1b8f3a' : '#222'; q.beginPath(); q.arc(64, 64, 58, 0, 7); q.fill(); q.strokeStyle = '#fff'; q.lineWidth = 6; q.stroke(); q.fillStyle = '#fff'; q.font = 'bold 70px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(n), 64, 70); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false })); m.renderOrder = 12; return m; };
/* ----- nút giao ----- */
const rectArm = (g, arm, t0, r0, lt, lr, col, y = 0.05) => { const [x, z] = wp(arm, t0, r0); const ax = arm === 'W' || arm === 'E'; return mark(g, x, z, ax ? lt : lr, ax ? lr : lt, col, y); };
const boxArm = (g, arm, t0, r0, lt, lr, h, col) => { const [x, z] = wp(arm, t0, r0); const ax = arm === 'W' || arm === 'E'; return box(g, ax ? lt : lr, h, ax ? lr : lt, col, x, h / 2, z); };
const ALL = ['SW', 'NW', 'NE', 'SE'];
function junction(g, hw, arms = ALL, cl = 'dash') {
  ground(g, 0x6fae4a); const SWK = 0xb9b7b0, AS = 0x4a4d52;
  box(g, 2 * hw, 0.04, 2 * hw, AS, 0, 0.02, 0);
  ALL.forEach(k => { const a = ARM[k]; const on = arms.includes(k);
    if (on) { boxArm(g, a, -(hw + 30), 0, 60, 2 * hw, 0.04, AS); boxArm(g, a, -(hw + 30), hw + 1.3, 60, 2.6, 0.14, SWK); boxArm(g, a, -(hw + 30), -(hw + 1.3), 60, 2.6, 0.14, SWK);
      if (cl === 'dbl') { rectArm(g, a, -(hw + 30), 0.28, 60, 0.14, 0xe3c75a); rectArm(g, a, -(hw + 30), -0.28, 60, 0.14, 0xe3c75a); } else for (let t = -60; t < -hw - 4; t += 4.6) rectArm(g, a, t + 1.2, 0, 2.2, 0.16, 0xe3c75a);
      for (let r = 3; r < hw - 0.5; r += 3) for (let t = -60; t < -hw - 4; t += 5) { rectArm(g, a, t + 1, r, 2.4, 0.12, 0xffffff); rectArm(g, a, t + 1, -r, 2.4, 0.12, 0xffffff); }
      rectArm(g, a, -hw - 3.4, hw / 2, 0.5, hw, 0xffffff); rectArm(g, a, -hw - 3.4, -hw / 2, 0.5, hw, 0xffffff);
      for (let r = -hw + 0.6; r < hw - 0.3; r += 1.05) rectArm(g, a, -hw - 1.5, r, 2.3, 0.58, 0xffffff, 0.06);
      rectArm(g, a, -hw - 8.5, hw - 0.2, 7, 0.18, 0xe3c75a); }
    else { boxArm(g, a, -(hw + 1.3), 0, 2.6, 2 * hw + 5.2, 0.14, SWK); } });
  ['SW', 'NW', 'NE', 'SE'].forEach(k => { /* góc vỉa hè */ });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => { box(g, 2.6, 0.14, 2.6, SWK, sx * (hw + 1.3), 0.07, sz * (hw + 1.3)); if (sx < 0 || sz < 0) tree(g, sx * (hw + 9), sz * (hw + 9), 1.3); });
  building(g, -(hw + 20), -(hw + 18), 12, 12, 8, 0xd9cdb6); building(g, (hw + 22), -(hw + 20), 12, 14, 8, 0xc7d3de);
}
/* vòng xuyến nhiều nhánh: angles theo độ (0 = +x phải, 90 = +z gần camera) */
const RR = 8, RO = 11, RI = 5;
function ringJ(g, angs) { ground(g, 0x6fae4a); const AS = 0x4a4d52, hw = 3.8;
  angs.forEach(a => { const d = [Math.cos(a * PI / 180), Math.sin(a * PI / 180)]; const m = box(g, 60, 0.04, 2 * hw, AS, d[0] * (RO + 28), 0.02, d[1] * (RO + 28)); m.rotation.y = -a * PI / 180;
    [1, -1].forEach(s => { const sd = box(g, 60, 0.14, 2.6, 0xb9b7b0, d[0] * (RO + 28) - d[1] * s * (hw + 1.3), 0.07, d[1] * (RO + 28) + d[0] * s * (hw + 1.3)); sd.rotation.y = -a * PI / 180; });
    for (let i = 0; i < 6; i++) { const r = RO + 8 + i * 4.8; const dm = box(g, 2.2, 0.05, 0.16, 0xe3c75a, d[0] * r, 0.05, d[1] * r); dm.rotation.y = -a * PI / 180; }
    for (let r = -hw + 0.6; r < hw - 0.3; r += 1.05) { const zb = box(g, 2.3, 0.05, 0.58, 0xffffff, d[0] * (RO + 3) - d[1] * r, 0.06, d[1] * (RO + 3) + d[0] * r); zb.rotation.y = -a * PI / 180; } });
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(RO, RO, 0.04, 56), new THREE.MeshStandardMaterial({ color: AS, roughness: 1 })); disk.position.y = 0.04; g.add(disk);
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(RI, RI, 0.25, 40), M(0x5fae44)); isl.position.y = 0.16; g.add(isl);
  const cur = new THREE.Mesh(new THREE.RingGeometry(RI, RI + 0.35, 40), new THREE.MeshStandardMaterial({ color: 0xb9b7b0, side: THREE.DoubleSide })); cur.rotation.x = -PI / 2; cur.position.y = 0.3; g.add(cur);
  const rim = new THREE.Mesh(new THREE.RingGeometry(RO, RO + 3, 56), new THREE.MeshStandardMaterial({ color: 0xb9b7b0, side: THREE.DoubleSide })); rim.rotation.x = -PI / 2; rim.position.y = 0.05; g.add(rim); }
/* đường đi vòng xuyến: vào nhánh a0, ra nhánh a1 (độ). Ngược chiều kim đồng hồ khi nhìn từ trên (góc giảm). */
const ringPath = (a0, a1, lane = 1.9) => { const P = []; const dv = a => [Math.cos(a * PI / 180), Math.sin(a * PI / 180)]; const rtOf = h => [-h[1], h[0]];
  const d0 = dv(a0), h0 = [-d0[0], -d0[1]], r0 = rtOf(h0); const pt = (d, r, t) => [d[0] * t + r[0] * lane, d[1] * t + r[1] * lane];
  P.push(pt(d0, r0, RO + 8)); P.push(pt(d0, r0, RO + 3)); let e = a1; while (e >= a0 - 6) e -= 360; const sa = a0 - 12; for (let a = sa; a >= e + 12; a -= 12) { const d = dv(a); P.push([d[0] * RR, d[1] * RR]); }
  const d1 = dv(a1), r1 = rtOf(d1); P.push(pt(d1, r1, RO + 3)); P.push(pt(d1, r1, 28)); return P; };
/* mũi tên đỏ */
let RPN = 0; const RPC = [0xe02020, 0xff6a3d, 0xb81818, 0xff3b6b];
const redPath = (g, pts0) => { const col = RPC[RPN % RPC.length]; const off = ((RPN % 3) - 1) * 0.42; const yy = 0.1 + 0.02 * (RPN % 4); RPN++; let P0 = []; for (const p of pts0) { P0.push(p); if (Math.hypot(p[0], p[1]) > 17 && P0.length > 4) break; }
  const P = P0.map((p, i) => { const a = P0[Math.max(0, i - 1)], b = P0[Math.min(P0.length - 1, i + 1)]; let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; const fade = Math.min(1, i / 3); return [p[0] - dz * off * fade, p[1] + dx * off * fade]; });
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.02) continue; const m = box(g, L + 0.05, 0.04, 0.22, col, (a[0] + b[0]) / 2, yy, (a[1] + b[1]) / 2, new THREE.MeshBasicMaterial({ color: col })); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); }
  const a = P[P.length - 2], b = P[P.length - 1]; const c = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 12), new THREE.MeshBasicMaterial({ color: col })); c.position.set(b[0], yy + 0.1, b[1]); c.rotation.x = PI / 2; c.rotation.order = 'YXZ'; c.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); g.add(c); return b; };
const pathTR = (mv, r0, xr, hw, st) => { const e = hw + 1.0; const a = [[st, r0], [-e, r0]];
  if (mv === 'S') return [...a, [e, r0], [30, r0]];
  if (mv === 'R') return [...a, ...bez([-e, r0], [-xr, r0], [-xr, e]), [-xr, 30]];
  if (mv === 'U') return [...a, ...bez([-e, r0], [hw + 4, r0], [-e, -r0 - 0.4], 16), [-30, -r0 - 0.4]];
  return [...a, ...bez([-e, r0], [xr * 0.6, r0 * 0.8], [xr, -e], 14), [xr, -30]]; };

const laneGantry = (g, hw, kinds) => { const t = -(hw + 12); const [px, pz] = wp('S', t, hw + 1.0); cyl(g, 0.2, 0.2, 7, 0x333333, px, 3.5, pz); const [cx, cz] = wp('S', t, hw / 2 + 0.5); box(g, hw + 0.4, 0.3, 0.3, 0x333333, cx, 6.8, cz);
  kinds.forEach((kd, i) => { const r = 1.5 + i * 3; const [x, z] = wp('S', t, r); const L = new THREE.Group(); L.position.set(x, 5.6, z); L.rotation.y = PI / 4; g.add(L); const tx = cv(128, 128, q => { q.fillStyle = '#1560b8'; q.fillRect(0, 0, 128, 128); q.strokeStyle = '#fff'; q.lineWidth = 6; q.strokeRect(4, 4, 120, 120); q.save(); q.scale(0.5, 0.5); q.translate(0, 20); (kd === 'car' ? icoCar : icoMoto)(q, '#fff'); q.restore(); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: tx })); L.add(m); }); };
const mkSignAt = (g, type, x, z, rot, big, plate) => { const p = g3(); p.position.set(x, 0, z); p.rotation.y = rot; g.add(p); const s = 1.35; cyl(p, 0.07, 0.07, 3.6, 0xb9b9b9, 0, 1.8, 0);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s, 1.5 * s), new THREE.MeshBasicMaterial({ map: mkSignTex(type, false), transparent: true })); f.position.set(0, 3.9, 0.06); p.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s, 1.5 * s), new THREE.MeshBasicMaterial({ map: mkSignTex(type, true), transparent: true })); b.position.set(0, 3.9, -0.06); b.rotation.y = PI; p.add(b); return p; };


/* mũi tên chỉ hướng trên mặt đường (trắng): S thẳng, L trái, R phải; hướng xe chạy = -z */
const ra = (g, x, z, kind) => { const W = 0xffffff, y = 0.05; mark(g, x, z + 0.6, 0.32, 2.2, W, y); const tri = (cx, cz, rot) => { const sh = new THREE.Shape(); sh.moveTo(0, 0.9); sh.lineTo(-0.7, -0.3); sh.lineTo(0.7, -0.3); sh.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: W, side: THREE.DoubleSide })); m.rotation.x = -PI / 2; m.rotation.z = rot; m.position.set(cx, y + 0.005, cz); g.add(m); };
  if (kind.includes('S')) tri(x, z - 0.9, 0);
  if (kind.includes('L')) { mark(g, x - 0.55, z - 0.5, 1.1, 0.3, W, y); tri(x - 1.2, z - 0.5, PI / 2); }
  if (kind.includes('R')) { mark(g, x + 0.55, z - 0.5, 1.1, 0.3, W, y); tri(x + 1.2, z - 0.5, -PI / 2); } };
const railway = (g, z0, width = 4.5, len = 60) => { box(g, len, 0.12, width, 0x6b625a, 0, 0.06, z0); for (let x = -len / 2; x < len / 2; x += 1.1) box(g, 0.35, 0.14, width - 0.4, 0x3a2f27, x, 0.1, z0); [-1, 1].forEach(s => box(g, len, 0.16, 0.12, 0x9aa0a6, 0, 0.2, z0 + s * 0.9)); };
const crossbuck = (g, x, z, rot = 0) => { const p = g3(); p.position.set(x, 0, z); p.rotation.y = rot; g.add(p); cyl(p, 0.07, 0.07, 3.4, 0xb9b9b9, 0, 1.7, 0); [PI / 4, -PI / 4].forEach(a => { const b = box(p, 1.7, 0.24, 0.06, 0xf4f4f4, 0, 3.5, 0); b.rotation.z = a; }); [[-0.35, 3.0], [0.35, 3.0]].forEach(([dx, y]) => { const l = new THREE.Mesh(new THREE.CircleGeometry(0.16, 14), new THREE.MeshBasicMaterial({ color: 0xff2a1a })); l.position.set(dx, y, 0.06); p.add(l); }); return p; };
const barrierArm = (g, x0, x1, z) => { const L = Math.abs(x1 - x0); for (let i = 0; i < 8; i++) box(g, L / 8, 0.22, 0.1, i % 2 ? 0xf4f4f4 : 0xd32020, Math.min(x0, x1) + L / 16 + i * L / 8, 1.0, z); box(g, 0.3, 1.1, 0.3, 0x333333, x0, 0.55, z); };
/* khoang lái: bảng táp-lô, vô-lăng, gương, trụ A, trần xe — đặt cố định trước camera */
const cockpit = (g, cam) => { const [cx, cy, cz] = cam; const P = (dx, dy, d) => [cx + dx, cy + dy, cz - d];
  const bm = c => new THREE.MeshBasicMaterial({ color: c });
  const add = (geo, c, [x, y, z], rot) => { const m = new THREE.Mesh(geo, bm(c)); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.renderOrder = 20; g.add(m); return m; };
  add(new THREE.BoxGeometry(4.6, 0.55, 0.9), 0x1d1f23, P(0.3, -1.2, 1.2));
  add(new THREE.BoxGeometry(4.6, 0.05, 0.9), 0x3a3d42, P(0.3, -0.92, 1.2));
  add(new THREE.TorusGeometry(0.42, 0.05, 10, 28), 0x0f1012, P(-0.85, -0.95, 1.0), [-0.55, 0, 0]);
  add(new THREE.BoxGeometry(0.5, 0.18, 0.1), 0x2a2c30, P(-0.85, -0.98, 1.05));
  add(new THREE.BoxGeometry(0.7, 0.1, 0.1), 0x3a3d42, P(0.5, -0.82, 1.15));
  add(new THREE.BoxGeometry(4.6, 0.3, 0.9), 0x2a2c30, P(0.3, 1.27, 1.2));
  add(new THREE.BoxGeometry(0.13, 2.4, 0.3), 0x24262a, P(-2.2, 0.2, 1.2), [0, 0, 0.1]);
  add(new THREE.BoxGeometry(0.13, 2.4, 0.3), 0x24262a, P(2.7, 0.2, 1.2), [0, 0, -0.1]);
  add(new THREE.BoxGeometry(0.5, 0.15, 0.06), 0x1a1b1e, P(0.2, 0.88, 1.1)); add(new THREE.BoxGeometry(0.44, 0.1, 0.05), 0x8fa4b8, P(0.2, 0.88, 1.08));
  const t = cv(256, 64, q => { q.fillStyle = '#1b5fb8'; q.beginPath(); q.roundRect(2, 2, 252, 60, 16); q.fill(); q.fillStyle = '#fff'; q.font = 'bold 34px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('Xe của bạn', 128, 34); });
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.15), new THREE.MeshBasicMaterial({ map: t, transparent: true })); const q = P(1.0, -0.9, 1.0); tg.position.set(...q); tg.rotation.x = -0.4; tg.renderOrder = 22; g.add(tg); };
/* dựng cảnh */
const scen = spec => g => {
  const k = kit(g); const hw = spec.hw || 3.8; const arms = spec.arms || ALL; CAMP = (spec.cam || [25, 24, 25]).slice(0, 3); RPN = 0; const LK = spec.cp ? CAMP : [80, 90, 80]; const SC = (m, o) => { if (!spec.cp) return; const d = Math.hypot(o.position.x - CAMP[0], o.position.z - CAMP[2]); m.scale.setScalar(Math.min(1, Math.max(0.3, d / 24))); };
  if (spec.ringA) ringJ(g, spec.ringA); else junction(g, hw, arms, spec.cl);
  const sg = spec.signs || {}; Object.keys(sg).forEach(a => { const v = sg[a]; const ty = Array.isArray(v) ? v[0] : v, pl = Array.isArray(v) ? v[1] : null; mkSign(g, ty, ARM[a], hw, spec.ringA, pl); });
  (spec.rsigns || []).forEach(s => { const d = [Math.cos(s.a * PI / 180), Math.sin(s.a * PI / 180)], h = [-d[0], -d[1]], rt = [-h[1], h[0]]; mkSignAt(g, s.type, d[0] * (RO + 6) + rt[0] * 5.2, d[1] * (RO + 6) + rt[1] * 5.2, Math.atan2(d[0], d[1]), true); });
  (spec.lights || []).forEach(l => { if (l.gantry) gantry(g, ARM[l.arm], hw, l.cols, l.glyphs, l.t); else lightPost(g, ARM[l.arm], hw, l.c); });
  if (spec.officer) { const o = officer(); o.scale.setScalar(1.5); o.rotation.y = spec.officer.rot || 0; o.position.set(0, 0, 0); g.add(o); box(g, 1.6, 0.25, 1.6, 0xd8d8d8, 0, 0.12, 0); o.position.y = 0.25; }
  if (spec.extra) spec.extra(g);
  if (spec.lanesG) laneGantry(g, hw, spec.lanesG);
  const mkVeh = v => { const o = VF[v.type](); g.add(o); const arm = ARM[v.arm]; let pts;
    const big = v.type === 'truck' || v.type === 'bus' || v.type === 'fire' || v.type === 'mil' || v.type === 'cont';
    const st = v.st ?? -(hw + 4.8 + (big ? 1.5 : 0)); const r0 = v.r0 ?? hw / 2;
    if (v.pts) pts = v.pts(); else if (v.ring != null) pts = ringPath(v.ring[0], v.ring[1], v.lane ?? 1.9); else if (v.tr) pts = v.tr.map(([t, r]) => wp(arm, t, r)); else if (v.park) { const [t, r, fl] = v.park; const p = wp(arm, t, r), h = HD[arm], s = fl ? -1 : 1; pts = [p, [p[0] + h[0] * 0.02 * s, p[1] + h[1] * 0.02 * s]]; }
    else { const mv = v.mv || (v.to === v.arm ? 'U' : DEST[v.arm][v.to]); pts = pathTR(mv, r0, v.xr ?? r0, hw, st).map(([t, r]) => wp(arm, t, r)); }
    return { o, v, pts }; };
  const objs = (spec.veh || []).map(v => { const ob = mkVeh(v); const ord = spec.order ? (v.rank + 1) + '. ' : ''; ob.bd = badge(g, ord + (v.name || NAME[v.type]), v.m === 'x' ? '#c62828' : '#1b5fb8'); ob.mk = v.m ? mark2(v.m) : null; if (ob.mk) g.add(ob.mk); if (!spec.noArrow && !v.park && !v.noArrow) redPath(g, ob.pts); if (v.tow) { ob.tw = VF[v.tow](); g.add(ob.tw); ob.rope = box(g, 1, 0.08, 0.08, 0x333333, 0, 0.7, 0); } return ob; });
  /* các hướng đi đánh số (câu hỏi "những hướng nào được phép") */
  const tags = []; let egoOb = null;
  if (spec.ego) { const e = spec.ego, r0 = e.r0 ?? hw / 2, big = e.type === 'truck' || e.type === 'bus' || e.type === 'mil'; const st = e.st ?? -(hw + 4.8 + (big ? 1.5 : 0)); const arm = ARM[e.arm];
    const eo = e.hide ? null : VF[e.type](); if (eo) g.add(eo);
    const optPts = spec.opts.map(o => { if (o.tr) return o.tr.map(([t, r]) => wp(arm, t, r)); if (o.ring != null) return ringPath(e.ring, o.ring, 1.9); if (o.far) { const ee = hw + 1, T = ee + 9; const tr = [[st, r0], [-ee, r0], [ee + 4, r0], ...bez([ee + 4, r0], [T, r0], [T, o.far === 'R' ? r0 + 7 : -7], 12), [T, o.far === 'R' ? r0 + 26 : -26]]; return tr.map(([t, r]) => wp(arm, t, r)); } const mv = o.mv || (o.to === e.arm ? 'U' : DEST[e.arm][o.to]); return pathTR(mv, r0, o.xr ?? r0, hw, st).map(([t, r]) => wp(arm, t, r)); });
    spec.opts.forEach((o, i) => { const b = redPath(g, optPts[i]); if (o.n == null) return; const isOk = spec.ok.includes(o.n); const tg = numTag(o.n, ''); tg.position.set(b[0], 1.6, b[1]); tg.lookAt(...LK); g.add(tg); tags.push({ tg, ok: isOk, n: o.n, p: [b[0], b[1]], pre: numTag(o.n, ''), good: numTag(o.n, 'v'), bad: numTag(o.n, 'x') }); });
    tags.forEach(t => { [t.good, t.bad].forEach(m => { m.position.copy(t.tg.position); m.lookAt(...LK); m.visible = false; g.add(m); }); });
    const first = spec.ok.length ? optPts[spec.opts.findIndex(o => o.n === spec.ok[0])] : null; egoOb = { o: eo, pts: first || optPts[0], v: { rank: 0 }, still: !first, noBadge: true };
    if (eo) { egoOb.bd = badge(g, e.name || NAME[e.type], '#1b5fb8'); objs.push(egoOb); } else egoOb = null; }
  if (spec.cp) cockpit(g, spec.cam);
  const T0 = 3.2, GAP = spec.gap || 2.6; let dur = 6;
  objs.forEach(ob => { const v = ob.v, pts = ob.pts; ob.go = (v.still || ob.still) ? 9999 : (v.park ? 9999 : T0 + (v.rank || 0) * GAP + (v.delay || 0)); if (v.tow) ob.go = 0.4; const key = [[0, pts[0][0], pts[0][1]]]; const d0 = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]], dl = Math.hypot(d0[0], d0[1]) || 1; ob.d0 = [d0[0] / dl, d0[1] / dl];
    if (ob.go < 9000) { const gw = Math.max(ob.go, 0.3); key.push([gw, pts[0][0] + ob.d0[0] * 0.02, pts[0][1] + ob.d0[1] * 0.02]); let t = gw; const sp = v.sp || 6.0; for (let j = 1; j < pts.length; j++) { t += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]) / sp; key.push([t, pts[j][0], pts[j][1]]); } dur = Math.max(dur, t + 1.2); }
    if (key.length < 2) key.push([99, pts[0][0] + ob.d0[0] * 0.02, pts[0][1] + ob.d0[1] * 0.02]); ob.k = key;
    if (ob.tw) { const L = 5.2; const bk = [pts[0][0] - ob.d0[0] * L, pts[0][1] - ob.d0[1] * L]; ob.k2 = [[0, bk[0], bk[1]], [0.8, bk[0] + ob.d0[0] * 0.02, bk[1] + ob.d0[1] * 0.02], ...key.slice(1).map(q => [q[0] + 0.8, q[1], q[2]])]; } });
  dur = Math.min(dur, 24);
  k.T(spec.title, 0, 14, 0, 'info', 12, 0.2, 99); k.T(spec.fin, 0, 12, 1, 'ok', 12, Math.max(4, dur - 5), 99);
  const cam = spec.cam || [25, 24, 25, 0, 0, 0];
  return { cam, zf: spec.zf || 0.8, dur, update(t) { objs.forEach(ob => { const o = ob.o; o.visible = true; o.userData.hd = undefined; follow(o, ob.k, t, 0, false); if (ob.v.type && ob.v.type.startsWith('ped') && o.userData.legL) K.walk(o, t, 7); if (ob.bd) { ob.bd.position.set(o.position.x, spec.cp ? 3.4 : 5.0, o.position.z); SC(ob.bd, o); ob.bd.lookAt(...LK); }
        if (ob.tw) { const w = ob.tw; w.visible = true; w.userData.hd = undefined; follow(w, ob.k2, t, 0, false); const a = o.position, b = w.position, L = Math.hypot(a.x - b.x, a.z - b.z); ob.rope.scale.x = Math.max(L, 0.1); ob.rope.position.set((a.x + b.x) / 2, 0.7, (a.z + b.z) / 2); ob.rope.rotation.y = -Math.atan2(a.z - b.z, a.x - b.x); }
        if (ob.mk) { ob.mk.visible = t > 3.2 && !!window.__REV; ob.mk.position.set(o.position.x, spec.cp ? 4.6 : 6.6, o.position.z); SC(ob.mk, o); ob.mk.lookAt(...LK); } });
      tags.forEach(tg => { const R = !!window.__REV; tg.tg.visible = t <= 2.4 || !R; tg.good.visible = t > 2.4 && tg.ok && R; tg.bad.visible = t > 2.4 && !tg.ok && R; });
      k.upd(t); } };
};
const RED = '#e53935', CY = '#1fb5c9', GR = '#2ecc71', YL = '#f2c230';
const gl = ['←', '↑', '→'];
const TQ = 'Theo hướng mũi tên, thứ tự các xe đi như thế nào là đúng quy tắc giao thông?';
const RA = [270, 205, 150, 60, 345];
const WQ = 'Theo hướng mũi tên, những hướng nào xe được phép đi?';
const park = (type, arm, t, r, m, fl) => ({ type, arm, park: [t, r, fl], m });
const CK = { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, ego: { type: 'car', arm: 'SW', hide: 1 }, ok: [], opts: [{ to: 'NE' }] };
const C = o => ({ ...CK, ...o });
const D = {
  486: { hw: 9, title: 'Theo hướng mũi tên, xe nào chấp hành đúng quy tắc giao thông?', fin: 'Đáp án: Chỉ xe con (rẽ phải, đèn mũi tên → xanh) ✔', cam: [30, 30, 30, 0, 0, 0], zf: 0.9,
    lights: [{ arm: 'SW', gantry: 1, cols: [CY, RED, CY], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [CY, RED, CY], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'x', still: 1 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', still: 1 }, { type: 'car', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 4.5, still: 1 }] },
  487: { order: 1, title: TQ, fin: 'Đáp án: Xe tải → xe mô tô → xe khách → xe con ✔', signs: { SW: 'give', NE: 'give', NW: 'warnX', SE: 'warnX' },
    veh: [{ type: 'truck', arm: 'SE', to: 'NW', rank: 0 }, { type: 'moto', arm: 'NW', to: 'NE', rank: 1 }, { type: 'bus', arm: 'NE', to: 'SW', rank: 2 }, { type: 'car', arm: 'SW', to: 'NW', rank: 3 }] },
  488: { order: 1, title: TQ, fin: 'Đáp án: Xe công an → xe con → xe tải → xe khách ✔', signs: { SW: 'give', NE: 'give', NW: 'warnX', SE: 'warnX' },
    veh: [{ type: 'police', arm: 'NW', to: 'SE', rank: 0 }, { type: 'car', arm: 'SE', to: 'NW', rank: 1 }, { type: 'truck', arm: 'NE', to: 'SW', rank: 2 }, { type: 'bus', arm: 'SW', to: 'NW', rank: 3 }] },
  489: { order: 1, title: TQ, fin: 'Đáp án: Xe công an → xe tải → xe khách → xe con ✔', signs: { SW: 'give', NE: 'give', NW: 'prio', SE: 'prio' },
    veh: [{ type: 'police', arm: 'SE', to: 'NW', rank: 0 }, { type: 'truck', arm: 'NE', to: 'SW', rank: 1 }, { type: 'bus', arm: 'SW', to: 'NW', rank: 2 }, { type: 'car', arm: 'NW', to: 'SE', rank: 3 }] },
  490: { order: 1, title: TQ, fin: 'Đáp án: Xe mô tô → xe con → xe tải ✔',
    veh: [{ type: 'moto', arm: 'NW', to: 'SW', rank: 0 }, { type: 'car2', arm: 'NE', to: 'SW', rank: 1 }, { type: 'truck', arm: 'SE', to: 'NE', rank: 2 }] },
  491: { ringA: RA, cam: [0, 40, 30, 0, 0, -1], zf: 0.95, title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe con phải nhường (xe tải đã ở trong vòng xuyến) ✔', rsigns: RA.map(a => ({ a, type: 'round' })),
    veh: [{ type: 'truck', rank: 0, pts: () => ringPath(60, 270).slice(3) }, { type: 'car3', name: 'Xe con', rank: 1, m: 'x', ring: [60, 270] }] },
  492: { title: 'Trường hợp này xe nào được quyền đi trước?', fin: 'Đáp án: Xe con (xe mô tô gặp biển STOP phải dừng lại nhường) ✔', signs: { SE: 'stop' },
    veh: [{ type: 'car', arm: 'NW', to: 'NE', rank: 0, m: 'v' }, { type: 'moto', arm: 'SE', to: 'NW', rank: 1, m: 'x' }] },
  493: { order: 1, title: TQ, fin: 'Đáp án: Xe con (A) → xe cứu thương → xe con (B) ✔',
    veh: [{ type: 'car2', arm: 'SW', to: 'NE', rank: 0 }, { type: 'amb', arm: 'NE', to: 'SE', rank: 1 }, { type: 'car3', arm: 'SE', to: 'NW', rank: 2 }] },
  494: { order: 1, title: TQ, fin: 'Đáp án: Xe chữa cháy → xe cứu thương → xe con ✔',
    veh: [{ type: 'fire', arm: 'SE', to: 'NW', rank: 0 }, { type: 'amb', arm: 'NE', to: 'SW', rank: 1 }, { type: 'car', arm: 'SW', to: 'NW', rank: 2 }] },
  495: { title: 'Xe nào được quyền đi trước trong trường hợp này?', fin: 'Đáp án: Xe cứu thương đi làm nhiệm vụ cấp cứu ✔', signs: { SW: 'prio', NW: 'prio', NE: 'give', SE: 'give' },
    veh: [{ type: 'amb', arm: 'SE', to: 'NW', rank: 0, m: 'v' }, { type: 'moto', arm: 'SW', to: 'NW', rank: 1 }] },
  496: { title: 'Theo hướng mũi tên, xe nào phải nhường đường đi cuối cùng qua nơi giao nhau này?', fin: 'Đáp án: Xe khách (gặp biển nhường đường) đi cuối cùng ✔', signs: { SW: 'give', NE: 'give', NW: 'warnX', SE: 'warnX' },
    veh: [{ type: 'car', arm: 'NW', to: 'NE', rank: 0 }, { type: 'truck', arm: 'NE', to: 'NW', rank: 1 }, { type: 'bus', arm: 'SW', to: 'NW', rank: 2, m: 'x' }] },
  497: { title: 'Theo hướng mũi tên, xe nào phải nhường đường là đúng quy tắc giao thông?', fin: 'Đáp án: Xe con phải nhường đường ✔', signs: { SW: 'give', SE: 'give', NW: 'prio', NE: 'prio' },
    veh: [{ type: 'truck', arm: 'SE', to: 'NW', rank: 0 }, { type: 'car', arm: 'SW', to: 'NE', rank: 1, m: 'x' }] },
  498: { title: 'Xe nào được quyền đi trước trong trường hợp này?', fin: 'Đáp án: Xe chữa cháy đi làm nhiệm vụ chữa cháy ✔', signs: { SW: 'warnX', NE: 'give' },
    veh: [{ type: 'fire', arm: 'SE', to: 'NE', rank: 0, m: 'v' }, { type: 'police', arm: 'SW', to: 'NE', rank: 1 }] },
  499: { title: 'Theo tín hiệu đèn, xe nào được phép đi?', fin: 'Đáp án: Xe con và xe khách (đèn xanh); xe mô tô gặp đèn đỏ ✔', lights: [{ arm: 'SW', c: 'g' }, { arm: 'SE', c: 'r' }, { arm: 'NW', c: 'o' }, { arm: 'NE', c: 'o' }],
    veh: [{ type: 'car', arm: 'SW', to: 'NW', rank: 0, m: 'v' }, { type: 'bus', arm: 'SW', to: 'NE', rank: 0, m: 'v', st: -19 }, { type: 'moto', arm: 'SE', to: 'NW', still: 1, m: 'x' }] },
  500: { hw: 9, title: 'Theo tín hiệu đèn, xe nào đi là đúng quy tắc giao thông?', fin: 'Đáp án: Xe con, xe tải (đèn mũi tên thẳng và phải xanh) ✔', cam: [30, 30, 30, 0, 0, 0], zf: 0.9,
    lights: [{ arm: 'SW', gantry: 1, cols: [RED, CY, CY], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [CY, CY, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NW', r0: 1.5, m: 'x', still: 1 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'v', rank: 0 }, { type: 'car', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }, { type: 'car', arm: 'NE', to: 'SW', r0: 4.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }] },
  501: { title: 'Trong trường hợp này xe nào được quyền đi trước?', fin: 'Đáp án: Xe quân sự đi làm nhiệm vụ khẩn cấp ✔', signs: { SW: 'prio', SE: 'prio', NW: 'give', NE: 'give' },
    veh: [{ type: 'mil', arm: 'SE', to: 'NW', rank: 0, m: 'v', name: 'Xe quân sự' }, { type: 'police', arm: 'SW', to: 'NW', rank: 1 }] },
  502: { title: 'Theo tín hiệu đèn, xe tải đi theo hướng nào là đúng quy tắc giao thông?', fin: 'Đáp án: Chỉ hướng 1 (đèn đỏ, chỉ có mũi tên rẽ phải xanh) ✔', lights: [{ arm: 'SW', c: 'rg' }],
    ego: { type: 'truck', arm: 'SW' }, opts: [{ n: 1, to: 'SE' }, { n: 2, far: 'R' }, { n: 3, to: 'NE' }, { n: 4, far: 'L' }], ok: [1] },
  503: { hw: 9, title: 'Các xe đi theo hướng mũi tên, những xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe khách, xe tải, xe mô tô vi phạm ✔', cam: [30, 30, 30, 0, 0, 0], zf: 0.9,
    lights: [{ arm: 'SW', gantry: 1, cols: [CY, RED, CY], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [CY, RED, CY], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'x', still: 1 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', still: 1 }, { type: 'car', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 4.5, m: 'x', still: 1 }] },
  504: { ringA: RA, order: 1, cam: [0, 40, 30, 0, 0, -1], zf: 0.95, title: TQ, fin: 'Đáp án: Xe mô tô → xe tải → xe khách → xe con ✔',
    veh: [{ type: 'moto', ring: [60, 270], rank: 0 }, { type: 'truck', ring: [150, 345], rank: 1 }, { type: 'bus', ring: [205, 150], rank: 2 }, { type: 'car', ring: [270, 205], rank: 3 }] },
  505: { arms: ['SW', 'NE'], title: 'Trong trường hợp này xe nào đỗ vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe tải (biển cấm đỗ có phụ đề xe tải) ✔', signs: { SW: ['nopark', 'truck'] },
    veh: [park('car', 'SW', -1, 2.6, 'v'), park('moto', 'SW', 3.2, 2.9, 'v'), park('truck', 'SW', 9.5, 2.5, 'x')] },
  506: { title: 'Theo hướng mũi tên, xe nào được quyền đi trước?', fin: 'Đáp án: Xe con (B) ✔', signs: { SW: 'prio', NW: 'give', NE: 'give', SE: 'warnX' },
    veh: [{ type: 'car2', arm: 'SW', to: 'NW', rank: 1 }, { type: 'blue', name: 'Xe con (B)', arm: 'SE', to: 'NW', rank: 0, m: 'v' }, { type: 'truck', arm: 'NE', to: 'SW', rank: 2 }] },
  507: { title: 'Theo hướng mũi tên, những hướng nào xe gắn máy được phép đi?', fin: 'Đáp án: Cả ba hướng ✔', signs: { NW: 'banCar', NE: 'banBike' },
    ego: { type: 'moto', arm: 'SW' }, opts: [{ n: 1, to: 'SE' }, { n: 2, to: 'NE' }, { n: 3, to: 'NW' }], ok: [1, 2, 3] },
  508: { arms: ['SW', 'NE'], title: 'Xe nào đỗ vi phạm quy tắc giao thông?', fin: 'Đáp án: Cả hai xe (sau biển cấm đỗ) ✔', signs: { SW: 'nopark' },
    veh: [park('moto', 'SW', 0, 2.9, 'x'), park('truck', 'SW', 7, 2.5, 'x')] },
  509: { arms: ['SW', 'NE'], title: 'Xe nào đỗ vi phạm quy tắc giao thông?', fin: 'Đáp án: Cả ba xe (đỗ trên vạch dành cho người đi bộ) ✔',
    veh: [park('blue', 'SW', -7.2, 2.7, 'x'), park('moto', 'SW', -4.9, 1.0, 'x'), park('truck', 'SW', -1.2, 2.5, 'x')] },
  510: { arms: ['SW', 'NE'], title: 'Xe tải kéo xe mô tô ba bánh như hình này có đúng quy tắc giao thông không?', fin: 'Đáp án: Không đúng ✔', signs: { SW: 'banTow' },
    veh: [{ type: 'truck', arm: 'SW', tr: [[-16, 1.9], [30, 1.9]], tow: 'side', m: 'x', rank: 0, name: 'Xe tải kéo mô tô ba bánh', sp: 3.5 }] },
  511: { ringA: RA, cam: [0, 40, 30, 0, 0, -1], zf: 0.95, title: 'Theo hướng mũi tên, hướng nào xe không được phép đi?', fin: 'Đáp án: Chỉ hướng 1 (nhánh có biển cấm đi vào) ✔', rsigns: [{ a: 270, type: 'noentry' }],
    ego: { type: 'blue', ring: 150, name: 'Xe con' }, opts: [{ n: 1, ring: 270 }, { n: 2, ring: 345 }, { n: 3, ring: 60 }, { n: 4, ring: 150 }, { n: 5, ring: 205 }], ok: [2, 3, 4, 5] },
  512: { title: 'Theo hướng mũi tên, những hướng nào xe ô tô không được phép đi?', fin: 'Đáp án: Hướng 3 ✔ (biển cấm đi thẳng và rẽ phải)', signs: { SE: 'banSR' },
    ego: { type: 'blue', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }, { n: 4, to: 'SE' }], ok: [3] },
  513: { arms: ['SW', 'NE'], title: 'Xe nào vượt đúng quy tắc giao thông?', fin: 'Đáp án: Cả hai xe đều đúng (biển cấm xe tải vượt) ✔', signs: { SW: 'banOvtT' },
    veh: [{ type: 'truck', arm: 'SW', tr: [[-8, 1.9], [34, 1.9]], rank: 0, delay: -2.8, sp: 2.6 }, { type: 'car', arm: 'SW', tr: [[-20, 1.9], [-10, 1.9], [-5, -1.9], [12, -1.9], [17, 1.9], [34, 1.9]], rank: 0, m: 'v' }, { type: 'bus', arm: 'SW', tr: [[-28, 1.9], [-18, 1.9], [-12, -1.9], [20, -1.9], [25, 1.9], [34, 1.9]], rank: 1, m: 'v', noArrow: 1 }] },
  514: { title: 'Theo hướng mũi tên, gặp biển hướng đi phải theo đặt trước ngã tư, những hướng nào xe được phép đi?', fin: 'Đáp án: Hướng 2 và 3 ✔', signs: { SE: 'blueSL' },
    ego: { type: 'blue', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }], ok: [2, 3] },
  515: { arms: ['SW', 'NE'], title: 'Xe kéo nhau như hình này có vi phạm quy tắc giao thông không?', fin: 'Đáp án: Vi phạm ✔',
    veh: [{ type: 'truck', arm: 'SW', tr: [[-18, 1.9], [34, 1.9]], tow: 'cont', m: 'x', rank: 0, name: 'Xe tải kéo xe đầu kéo', sp: 3.5 }] },
  516: { arms: ['SE', 'NW'], title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe khách phải nhường ✔', signs: { NW: 'prioBlue' },
    veh: [{ type: 'truck', arm: 'NW', tr: [[-22, 1.9], [30, 1.9]], rank: 0 }, { type: 'bus', arm: 'SE', tr: [[-22, 1.9], [-8, 1.9], [30, 1.9]], rank: 1, m: 'x' }] },
  517: { title: 'Xe nào được quyền đi trước trong trường hợp này?', fin: 'Đáp án: Xe mô tô ✔', lights: [{ arm: 'NW', c: 'g' }, { arm: 'SE', c: 'g' }, { arm: 'NE', c: 'r' }, { arm: 'SW', c: 'r' }],
    veh: [{ type: 'moto', arm: 'NW', to: 'SW', rank: 0, m: 'v' }, { type: 'car2', name: 'Xe con', arm: 'SE', to: 'SW', rank: 1 }] },
  518: { arms: ['SW', 'NE'], title: 'Xe kéo nhau trong trường hợp này đúng quy định không?', fin: 'Đáp án: Không đúng ✔',
    veh: [{ type: 'truck', arm: 'SW', tr: [[-18, 1.9], [34, 1.9]], tow: 'cont', m: 'x', rank: 0, name: 'Xe tải kéo xe đầu kéo', sp: 3.5 }] },
  519: { title: 'Theo hướng mũi tên, những hướng nào xe ô tô con được phép đi?', fin: 'Đáp án: Hướng 1, 3 và 4 ✔', signs: { NW: 'banCar', SE: ['blueR', 'truck'] },
    ego: { type: 'blue', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }, { n: 4, to: 'SE' }], ok: [1, 3, 4] },
  520: { order: 1, title: TQ, fin: 'Đáp án: Xe mô tô + xe đạp → xe con (A) → xe con (B) ✔',
    veh: [{ type: 'moto', arm: 'NE', to: 'SW', rank: 0 }, { type: 'bike', arm: 'NE', to: 'SW', rank: 0, st: -13 }, { type: 'car2', arm: 'SE', to: 'NW', rank: 1 }, { type: 'blue', name: 'Xe con (B)', arm: 'SW', to: 'NE', rank: 2 }] },
  521: { title: 'Theo hướng mũi tên, những hướng nào xe tải được phép đi?', fin: 'Đáp án: Chỉ hướng 1 ✔', signs: { NW: 'banTruck', SE: ['blueR', 'truck'] },
    ego: { type: 'truck', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }, { n: 4, to: 'SE' }], ok: [1] },
  522: { title: 'Những hướng nào xe tải được phép đi?', fin: 'Đáp án: Hướng 2 và 3 ✔', signs: { SE: ['banTruck', 'arrow'] },
    ego: { type: 'truck', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }], ok: [2, 3] },
  523: { title: 'Những hướng nào xe ô tô tải được phép đi?', fin: 'Đáp án: Hướng 1 và 5 ✔', signs: { NE: 'banCar' },
    ego: { type: 'truck', arm: 'SW' }, opts: [{ n: 1, to: 'SE' }, { n: 2, to: 'NE' }, { n: 3, far: 'R' }, { n: 4, to: 'NW' }, { n: 5, to: 'SW' }], ok: [1, 5] },
  524: { title: 'Những hướng nào xe ô tô tải được phép đi?', fin: 'Đáp án: Trừ hướng 2 ✔ (biển cấm ô tô tải)', signs: { NW: 'banTruck' },
    ego: { type: 'truck', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SW' }, { n: 4, to: 'SE' }], ok: [1, 3, 4] },
  525: { title: 'Xe nào được quyền đi trước trong trường hợp này?', fin: 'Đáp án: Xe mô tô ✔', signs: { SW: 'prio', SE: 'prio', NW: 'give', NE: 'give' },
    veh: [{ type: 'blue', name: 'Xe con', arm: 'NE', to: 'SW', rank: 1 }, { type: 'moto', arm: 'SE', to: 'SW', rank: 0, m: 'v' }] },
  526: { title: 'Xe ô tô con đi theo chiều mũi tên có vi phạm quy tắc giao thông không?', fin: 'Đáp án: Vi phạm ✔', signs: { SE: 'oneway' },
    veh: [{ type: 'blue', name: 'Xe con', arm: 'SE', tr: [[-9, 1.9], [-4, 1.9], [12, 1.9], [17, 0.2], [13, -1.9], [-8, -1.9], [-30, -1.9]], rank: 0, m: 'x' }] },
  527: { arms: ['SW', 'NE'], cl: 'dbl', title: 'Xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe con ✔ (đè vạch vàng liền sang làn ngược chiều)',
    extra: g => { const [cx, cz] = wp('S', -1, 2.2); for (let i = 0; i < 10; i++) { const a = i * PI / 5; cone(g, cx + Math.cos(a) * 1.5, cz + Math.sin(a) * 1.5); } },
    veh: [park('moto', 'SW', -1, 2.2), { type: 'bus', arm: 'SW', tr: [[-22, 1.9], [-8, 1.9], [30, 1.9]], rank: 0, m: 'v', delay: 0.5 }, { type: 'blue', name: 'Xe con', arm: 'NE', tr: [[-24, 1.9], [-12, 1.9], [-6, -1.6], [12, -1.6], [30, -1.6]], rank: 0, m: 'x' }] },
  528: { officer: { rot: PI / 4 }, title: 'Các xe đi như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Tất cả các xe phải dừng lại trước ngã tư, trừ những xe đã ở trong ngã tư ✔',
    veh: [{ type: 'truck', arm: 'SE', to: 'NW', m: 'x', still: 1 }, { type: 'moto', arm: 'NW', to: 'SW', m: 'x', still: 1 }, { type: 'car', arm: 'SW', to: 'SE', m: 'x', still: 1 }] },
  529: { officer: { rot: -PI / 4 }, title: 'Theo hướng mũi tên, xe nào được phép đi?', fin: 'Đáp án: Xe mô tô, xe tải ✔',
    veh: [{ type: 'moto', arm: 'NW', to: 'SW', rank: 0, m: 'v' }, { type: 'truck', arm: 'SE', to: 'NW', rank: 0, m: 'v' }, { type: 'car', arm: 'SW', to: 'SE', m: 'x', still: 1 }] },
  530: { arms: ['SW', 'NE'], title: 'Xe con vượt xe tải như trường hợp này có đúng không?', fin: 'Đáp án: Đúng ✔',
    veh: [{ type: 'truck', arm: 'SW', tr: [[-8, 1.9], [34, 1.9]], rank: 0, delay: -2.8, sp: 2.6 }, { type: 'car', arm: 'SW', tr: [[-20, 1.9], [-10, 1.9], [-5, -1.9], [12, -1.9], [17, 1.9], [34, 1.9]], rank: 0, m: 'v' }] },
  531: { arms: ['SW', 'NE'], title: 'Xe nào vượt đúng quy tắc giao thông?', fin: 'Đáp án: Xe con ✔',
    veh: [{ type: 'truck', arm: 'SW', tr: [[-8, 1.9], [34, 1.9]], rank: 0, delay: -2.8, sp: 2.6 }, { type: 'car', arm: 'SW', tr: [[-20, 1.9], [-10, 1.9], [-5, -1.9], [12, -1.9], [17, 1.9], [34, 1.9]], rank: 0, m: 'v' }, park('bus', 'SW', 12, -1.9, 'x', 1), park('truck', 'SW', 18, 1.9)] },
  532: { signs: { NW: 'stop', SW: 'banU' }, title: 'Đi theo hướng mũi tên, xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe tải ✔ (quay đầu ở nơi cấm)',
    veh: [{ type: 'truck', arm: 'SW', to: 'SW', rank: 1, m: 'x' }, { type: 'fire', arm: 'SE', to: 'NW', rank: 0, m: 'v' }] },
  533: { order: 1, signs: { SW: 'warnT', SE: 'warnT' }, title: 'Thứ tự các xe đi như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Xe tải → xe khách → xe con ✔',
    veh: [{ type: 'truck', arm: 'SE', to: 'NW', rank: 0 }, { type: 'bus', arm: 'SW', to: 'NE', rank: 1 }, { type: 'blue', name: 'Xe con', arm: 'NE', to: 'SE', rank: 2 }] },
  534: { order: 1, signs: { SW: 'warnT', SE: 'warnT' }, title: TQ, fin: 'Đáp án: Xe khách và xe tải, rồi xe con ✔',
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', rank: 0 }, { type: 'truck', arm: 'SE', to: 'NE', rank: 0 }, { type: 'blue', name: 'Xe con', arm: 'NE', to: 'SW', rank: 1 }] },
  535: { signs: { NW: 'noentry' }, title: 'Những hướng nào xe ô tô tải được phép đi?', fin: 'Đáp án: Trừ hướng 4 ✔',
    ego: { type: 'truck', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'SW' }, { n: 3, to: 'SE' }, { n: 4, to: 'NW' }], ok: [1, 2, 3] },
  536: { order: 1, signs: { SW: 'warnT', SE: 'warnT', NW: 'give', NE: 'give' }, title: 'Theo hướng mũi tên, thứ tự các xe đi như thế nào là đúng?', fin: 'Đáp án: Xe công an → xe con → xe tải → xe khách ✔',
    veh: [{ type: 'police', arm: 'NE', to: 'SW', rank: 0 }, { type: 'blue', name: 'Xe con', arm: 'SE', to: 'NW', rank: 1 }, { type: 'truck', arm: 'NW', to: 'SW', rank: 2 }, { type: 'bus', arm: 'SW', to: 'NE', rank: 3 }] },
  537: { signs: { SE: 'banL', NW: 'banMoto' }, title: 'Những hướng nào ô tô tải được phép đi?', fin: 'Đáp án: Hướng 1, 3 và 4 ✔ (biển cấm rẽ trái)',
    ego: { type: 'truck', arm: 'SE' }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'SW' }, { n: 3, to: 'SE' }, { n: 4, to: 'NW' }], ok: [1, 3, 4] },
  538: { hw: 9, title: 'Trong hình dưới đây, xe nào chấp hành đúng quy tắc giao thông?', fin: 'Đáp án: Tất cả các loại xe trên ✔', cam: [30, 30, 30, 0, 0, 0], zf: 0.9,
    lights: [{ arm: 'SW', gantry: 1, cols: [RED, GR, GR], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [GR, GR, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'v', rank: 0, delay: 0.7 }, { type: 'car', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 7.5, m: 'v', still: 1 }, { type: 'blue', name: 'Xe con', arm: 'NE', to: 'SW', r0: 4.5, m: 'v', still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 1.5, m: 'v', still: 1 }] },
  539: { signs: { NW: 'banCar', NE: 'banMoto' }, title: 'Theo hướng mũi tên, những hướng nào xe mô tô được phép đi?', fin: 'Đáp án: Hướng 1 và 3 ✔',
    ego: { type: 'moto', arm: 'SW' }, opts: [{ n: 1, to: 'SE' }, { n: 2, to: 'NE' }, { n: 3, to: 'NW' }], ok: [1, 3] },
  540: { order: 1, signs: { SW: 'prio', SE: 'prio', NW: 'give', NE: 'give' }, title: 'Trong trường hợp này, thứ tự xe đi như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Xe quân sự → xe công an → xe mô tô + xe con ✔',
    veh: [{ type: 'mil', arm: 'SE', to: 'NW', rank: 0 }, { type: 'police', arm: 'SW', to: 'NE', rank: 1 }, { type: 'moto', arm: 'NE', to: 'SE', rank: 2 }, { type: 'blue', name: 'Xe con', arm: 'NE', to: 'SE', rank: 2, st: -12.5 }] },
  541: { arms: ['SW', 'NE'], signs: { SW: 'slope' }, title: 'Xe nào phải nhường đường là đúng quy tắc giao thông?', fin: 'Đáp án: Xe A phải nhường ✔',
    veh: [{ type: 'car4', name: 'Xe A', arm: 'NE', tr: [[-14, 1.9], [-4, 1.9], [30, 1.9]], rank: 1, m: 'x' }, { type: 'blue', name: 'Xe B', arm: 'SW', tr: [[-16, 1.9], [30, 1.9]], rank: 0, m: 'v' }] },
  542: { lights: [{ arm: 'SW', c: 'g' }, { arm: 'SE', c: 'r' }], title: 'Xe con quay đầu đi ngược lại như hình vẽ dưới có vi phạm quy tắc giao thông không?', fin: 'Đáp án: Vi phạm ✔',
    veh: [{ type: 'blue', name: 'Xe con', arm: 'SW', tr: [[-9, 1.9], [-4, 1.9], [12, 1.9], [16, 0.2], [13, -1.9], [-6, -1.9], [-30, -1.9]], rank: 0, m: 'x' }, { type: 'truck', arm: 'SE', to: 'NW', still: 1 }] },
  543: { arms: ['SW', 'NE'], hw: 12, lanesG: ['car', 'car', 'moto', 'moto'], title: 'Trong hình dưới, những xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe con (E), xe mô tô (C) ✔', cam: [34, 30, 34, 0, 0, 2], zf: 0.95,
    veh: [{ type: 'bus', name: 'Xe khách (A)', arm: 'SW', tr: [[-20, 1.5], [34, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'truck', name: 'Xe tải (B)', arm: 'SW', tr: [[-12, 4.5], [34, 4.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'moto', name: 'Xe mô tô (C)', arm: 'SW', tr: [[-22, 4.5], [34, 4.5]], rank: 0, m: 'x', noArrow: 1 }, { type: 'moto', name: 'Xe mô tô (D)', arm: 'SW', tr: [[-14, 10.5], [34, 10.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'blue', name: 'Xe con (E)', arm: 'SW', tr: [[-18, 7.5], [34, 7.5]], rank: 0, m: 'x', noArrow: 1 }] },
  544: { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, signs: { SW: 'warnT' }, title: 'Để điều khiển cho xe đi thẳng, người lái xe phải làm gì là đúng quy tắc giao thông?', fin: 'Đáp án: Nhường xe con rẽ trái trước ✔',
    ego: { type: 'car', arm: 'SW', hide: 1 }, opts: [{ to: 'NE' }], ok: [],
    veh: [{ type: 'blue', name: 'Xe con', arm: 'NW', to: 'NE', rank: 0, st: -14 }] },
  545: { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, signs: { SW: 'banR' }, cl: 'dbl', title: 'Người lái xe điều khiển xe đi theo hướng nào là đúng quy tắc giao thông?', fin: 'Đáp án: Hướng 1 và 2 ✔',
    ego: { type: 'car', arm: 'SW', hide: 1 }, opts: [{ n: 1, to: 'NW' }, { n: 2, to: 'NE' }, { n: 3, to: 'SW' }, { n: 4, to: 'SE' }], ok: [1, 2], veh: [] },
  546: { arms: ['SW', 'NE', 'NW'], title: 'Xe nào phải nhường đường là đúng quy tắc giao thông?', fin: 'Đáp án: Xe con (B) phải nhường ✔',
    veh: [{ type: 'car5', name: 'Xe con (A)', arm: 'NE', to: 'NW', rank: 0, m: 'v' }, { type: 'blue', name: 'Xe con (B)', arm: 'SW', to: 'NW', rank: 1, m: 'x' }] },
  547: { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, lights: [{ arm: 'SW', c: 'g' }], title: 'Người lái xe điều khiển xe rẽ trái như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Nhường đường cho xe buýt và xe tải ✔',
    ego: { type: 'car', arm: 'SW', hide: 1 }, opts: [{ to: 'NW' }], ok: [],
    veh: [{ type: 'bus', arm: 'NE', to: 'SW', rank: 0, st: -14 }, { type: 'truck', arm: 'NE', to: 'SW', rank: 0, st: -24 }] },
  548: { arms: ['SW', 'NE'], hw: 12, lanesG: ['car', 'car', 'moto', 'car'], title: 'Trong hình dưới, những xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe con (E), xe mô tô (D) ✔', cam: [34, 30, 34, 0, 0, 2], zf: 0.95,
    veh: [{ type: 'car3', name: 'Xe con (A)', arm: 'SW', tr: [[-12, 1.5], [34, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'car4', name: 'Xe con (B)', arm: 'SW', tr: [[-10, 4.5], [34, 4.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'moto', name: 'Xe mô tô (C)', arm: 'SW', tr: [[-16, 7.5], [34, 7.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'moto', name: 'Xe mô tô (D)', arm: 'SW', tr: [[-14, 10.5], [34, 10.5]], rank: 0, m: 'x', noArrow: 1 }, { type: 'blue', name: 'Xe con (E)', arm: 'SW', tr: [[-24, 7.5], [34, 7.5]], rank: 0, m: 'x', noArrow: 1 }] },
  549: { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, signs: { SW: 'give' }, title: 'Xe nào đi trước là đúng quy tắc giao thông?', fin: 'Đáp án: Xe tải ✔ (xe của bạn gặp biển nhường đường)',
    ego: { type: 'car', arm: 'SW', hide: 1 }, opts: [{ to: 'SE' }], ok: [],
    veh: [{ type: 'truck', arm: 'NW', to: 'SE', rank: 0, st: -12 }] },
  550: { cp: 1, cam: [1.9, 1.4, 12, 1.9, 1.2, -8], zf: 1.15, signs: { SW: 'banL' }, title: 'Người lái xe có thể quay đầu xe như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Quay đầu theo hướng A ✔',
    ego: { type: 'car', arm: 'SW', hide: 1 }, opts: [{ n: 'A', to: 'SW' }, { n: 'B', to: 'NW' }], ok: ['A'], veh: [] },
  /* ===== 551–600: góc nhìn thứ nhất có xe của bạn (khoang lái) + cảnh nhìn từ trên ===== */
  551: C({ signs: { SW: 'warnX' }, title: 'Thứ tự các xe đi như thế nào là đúng quy tắc giao thông?', fin: 'Đáp án: Xe của bạn và xe con đi trước, xe tải sau ✔', opts: [{ to: 'NE' }, { to: 'NW' }], veh: [{ type: 'blue', name: 'Xe con', arm: 'NW', to: 'NE', rank: 0 }, { type: 'truck', arm: 'SE', to: 'NW', rank: 1 }] }),
  552: C({ arms: ['SW', 'NE'], title: 'Khi muốn vượt xe tải, người lái xe phải làm gì?', fin: 'Đáp án: Bật tín hiệu đèn/còi, đủ điều kiện an toàn mới tăng tốc vượt ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9], [0, -1.9], [12, -1.9], [18, 1.9], [34, 1.9]] }], veh: [{ type: 'vanW', arm: 'SW', tr: [[-2.5, 1.9], [60, 1.9]], sp: 2.6, rank: 0, noArrow: 1 }] }),
  553: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Theo tín hiệu đèn, xe nào phải dừng lại là đúng quy tắc giao thông?', fin: 'Đáp án: Xe con, xe tải phải dừng (đèn đỏ) ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [GR, RED, RED], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, RED, GR], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NW', r0: 1.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', still: 1 }, { type: 'car', arm: 'SW', to: 'SE', r0: 7.5, m: 'x', still: 1 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, m: 'x', still: 1 }, { type: 'blue', arm: 'NE', to: 'SW', r0: 4.5, m: 'x', still: 1 }, { type: 'moto', arm: 'NE', to: 'NW', r0: 7.5, m: 'v', rank: 1 }] },
  554: { arms: ['SW', 'NE'], hw: 12, cam: [34, 30, 34, 0, 0, 2], zf: 0.95, title: 'Trong hình dưới, những xe nào chấp hành quy tắc giao thông?', fin: 'Đáp án: Xe con (A), (C), (E) và xe buýt (G) ✔ — xe con (B), xe tải (D) vi phạm',
    veh: [{ type: 'car4', name: 'Xe con (C)', arm: 'SW', tr: [[-26, 1.5], [40, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'sed', name: 'Xe con (B)', arm: 'SW', tr: [[-18, 3.0], [40, 3.0]], rank: 0, m: 'x', noArrow: 1 }, { type: 'car3', name: 'Xe con (A)', arm: 'SW', tr: [[-10, 1.5], [40, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'truck', name: 'Xe tải (D)', arm: 'SW', tr: [[-26, 3.2], [40, 3.2]], rank: 0, m: 'x', noArrow: 1 }, { type: 'blue', name: 'Xe con (E)', arm: 'SW', tr: [[-12, 6.0], [40, 6.0]], rank: 0, m: 'v', noArrow: 1 }, { type: 'bus', name: 'Xe buýt (G)', arm: 'SW', tr: [[-6, 10.5], [40, 10.5]], rank: 0, m: 'v', noArrow: 1 }] },
  555: C({ title: 'Người lái xe có được phép vượt xe tải để đi thẳng trong trường hợp này không?', fin: 'Đáp án: Cấm vượt (xe tải phía trước, gần nơi giao nhau) ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9], [0, -1.9], [12, -1.9], [18, 1.9], [34, 1.9]] }], veh: [{ type: 'vanW', arm: 'SW', tr: [[-3, 1.9], [60, 1.9]], sp: 2.6, rank: 0, noArrow: 1 }] }),
  556: C({ signs: { SW: 'give' }, title: 'Bạn có được phép vượt xe mô tô phía trước không?', fin: 'Đáp án: Không được vượt (gần vạch người đi bộ, biển nhường đường) ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9], [0, -1.9], [12, -1.9], [18, 1.9], [34, 1.9]] }], veh: [{ type: 'moto', arm: 'SW', tr: [[-5, 3.2], [60, 3.2]], sp: 2.8, rank: 0, noArrow: 1 }] }),
  557: C({ arms: ['SW', 'NE'], signs: { SW: 'noPark1' }, title: 'Người lái xe dừng tại vị trí nào là đúng quy tắc giao thông?', fin: 'Đáp án: Vị trí B và C (biển cấm đỗ: được dừng, không được đỗ lâu; A đang ở bên trái đường) ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9]] }], veh: [{ type: 'sed', name: 'A', arm: 'SW', park: [-0.5, -2.3], m: 'x' }, { type: 'blue', name: 'B', arm: 'SW', park: [-6.5, 3.2], m: 'v' }, { type: 'car4', name: 'C', arm: 'SW', park: [-2.5, 3.2], m: 'v' }] }),
  558: C({ arms: ['SW', 'NE'], signs: { SW: 'nopark' }, title: 'Bạn được dừng xe ở vị trí nào trong tình huống này?', fin: 'Đáp án: Không được dừng (biển cấm dừng và đỗ xe) ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9]] }], veh: [{ type: 'sed', name: 'A', arm: 'SW', park: [-0.5, -2.3], m: 'x' }, { type: 'blue', name: 'B', arm: 'SW', park: [-6.5, 3.2], m: 'x' }, { type: 'car4', name: 'C', arm: 'SW', park: [-2.5, 3.2], m: 'x' }] }),
  559: { cam: [1.9, 3.2, 14, 1.9, 1.0, -6], zf: 1.0, arms: ['SW', 'NE'], signs: { SW: 'oneway' }, lights: [{ arm: 'SW', c: 'r' }], title: 'Theo tín hiệu đèn của xe cơ giới, xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Cả hai xe (xe con và xe mô tô) đều vi phạm — vượt đèn đỏ ✔',
    veh: [{ type: 'blue', name: 'Xe con', arm: 'SW', tr: [[-6, 1.9], [40, 1.9]], rank: 0, m: 'x' }, { type: 'moto', name: 'Xe mô tô', arm: 'SW', tr: [[-4, 3.2], [40, 3.2]], rank: 0.4, m: 'x' }] },
  560: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Các xe đi theo hướng mũi tên, xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe tải (đi thẳng khi đèn thẳng đỏ) ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [GR, RED, GR], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, RED, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NW', r0: 1.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', rank: 1 }, { type: 'blue', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 2 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }] },
  561: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Các xe đi theo hướng mũi tên, những xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe khách, xe tải (đi thẳng khi đèn thẳng đỏ) ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [GR, RED, GR], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, RED, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'x', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', rank: 1 }, { type: 'blue', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 2 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }] },
  562: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Các xe đi theo hướng mũi tên, xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe tải, xe khách, xe mô tô ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [GR, RED, GR], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, RED, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'x', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', rank: 1 }, { type: 'blue', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 2 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 7.5, m: 'x', rank: 3 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }] },
  563: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Các xe đi theo hướng mũi tên, xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe khách, xe tải ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [GR, RED, GR], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, RED, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'x', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NE', r0: 4.5, m: 'x', rank: 1 }, { type: 'blue', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'v', rank: 2 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 7.5, still: 1 }] },
  564: C({ title: 'Để tránh xe phía trước bị hỏng đột xuất trên đường, người lái xe phải làm gì?', fin: 'Đáp án: Quan sát trước-sau, đủ điều kiện an toàn, bật tín hiệu rồi vượt ✔', arms: ['SW', 'NE'], opts: [{ tr: [[-8.6, 1.9], [-5, 1.9], [-1, -1.6], [8, -1.6], [13, 1.9], [34, 1.9]] }], veh: [{ type: 'sed', name: 'Xe hỏng', arm: 'SW', park: [-3.5, 2.4], m: 'x' }, { type: 'ped', arm: 'SW', park: [-3.5, 5.2] }, { type: 'ped2', arm: 'SW', park: [-5.0, 5.6] }] }),
  565: { hw: 9, cam: [30, 30, 30, 0, 0, 0], zf: 0.9, title: 'Các xe đi theo hướng mũi tên, xe nào chấp hành đúng quy tắc giao thông?', fin: 'Đáp án: Xe khách, xe mô tô (đèn thẳng xanh) ✔',
    lights: [{ arm: 'SW', gantry: 1, cols: [RED, GR, RED], glyphs: gl, t: -9 }, { arm: 'NE', gantry: 1, cols: [RED, GR, RED], glyphs: gl, t: -13 }],
    veh: [{ type: 'bus', arm: 'SW', to: 'NE', r0: 1.5, m: 'v', rank: 0 }, { type: 'truck', arm: 'SW', to: 'NW', r0: 4.5, m: 'x', rank: 1 }, { type: 'blue', arm: 'SW', to: 'SE', r0: 7.5, xr: 7.5, m: 'x', rank: 2 }, { type: 'moto', arm: 'NE', to: 'SW', r0: 7.5, m: 'v', rank: 0.5 }, { type: 'truck', arm: 'NE', to: 'SW', r0: 1.5, still: 1 }] },
  566: { arms: ['SW', 'NE'], hw: 12, cam: [34, 30, 34, 0, 0, 2], zf: 0.95, title: 'Trong hình dưới, những xe nào vi phạm quy tắc giao thông?', fin: 'Đáp án: Xe tải (D), xe con (B) vi phạm ✔',
    veh: [{ type: 'car4', name: 'Xe con (C)', arm: 'SW', tr: [[-26, 1.5], [40, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'sed', name: 'Xe con (B)', arm: 'SW', tr: [[-18, 3.0], [40, 3.0]], rank: 0, m: 'x', noArrow: 1 }, { type: 'car3', name: 'Xe con (A)', arm: 'SW', tr: [[-10, 1.5], [40, 1.5]], rank: 0, m: 'v', noArrow: 1 }, { type: 'truck', name: 'Xe tải (D)', arm: 'SW', tr: [[-26, 3.2], [40, 3.2]], rank: 0, m: 'x', noArrow: 1 }, { type: 'blue', name: 'Xe con (E)', arm: 'SW', tr: [[-12, 6.0], [40, 6.0]], rank: 0, m: 'v', noArrow: 1 }, { type: 'bus', name: 'Xe buýt (G)', arm: 'SW', tr: [[-6, 10.5], [40, 10.5]], rank: 0, m: 'v', noArrow: 1 }] },
  567: C({ signs: { SW: 'give' }, order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe mô tô → xe con → xe của bạn (gặp biển nhường đường) ✔', opts: [{ to: 'NE' }], veh: [{ type: 'moto', arm: 'NW', to: 'SE', rank: 0 }, { type: 'blue', arm: 'SE', to: 'NW', rank: 1 }] }),
  568: C({ order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe con → xe của bạn → xe mô tô ✔', opts: [{ to: 'NE' }], veh: [{ type: 'sed', arm: 'SE', to: 'NW', rank: 0 }, { type: 'moto', arm: 'NW', to: 'SE', rank: 2 }] }),
  569: C({ lights: [{ arm: 'SW', c: 'rg' }], title: 'Xe nào phải dừng lại trong trường hợp này?', fin: 'Đáp án: Xe con (đi ngược chiều) phải dừng, xe của bạn rẽ phải theo đèn mũi tên xanh ✔', opts: [{ to: 'SE' }], veh: [{ type: 'car3', name: 'Xe con', arm: 'NE', to: 'SW', still: 1, m: 'x' }] }),
  570: C({ lights: [{ arm: 'SW', c: 'g' }], title: 'Xe của bạn được đi theo hướng nào trong trường hợp này? (1 đi thẳng, 2 rẽ trái, 3 rẽ phải)', fin: 'Đáp án: Đi thẳng, rẽ trái (hướng 1 và 2) ✔', extra: g => { ra(g, 0.8, 1.8, 'SL'); ra(g, 3.0, 1.8, 'R'); }, opts: [{ n: 1, to: 'NE' }, { n: 2, to: 'NW' }, { n: 3, to: 'SE' }], ok: [1, 2], veh: [] }),
  571: C({ lights: [{ arm: 'SW', c: 'r' }], title: 'Xe của bạn được đi theo hướng nào trong trường hợp này?', fin: 'Đáp án: Dừng lại trước vạch dừng, đi thẳng hoặc rẽ trái khi đèn xanh ✔', extra: g => { ra(g, 0.8, 1.8, 'SL'); ra(g, 3.0, 1.8, 'R'); }, opts: [{ tr: [[-8.6, 1.9], [-4.4, 1.9]] }], veh: [] }),
  572: C({ signs: { SW: 'warnX' }, title: 'Bạn xử lý như thế nào trong trường hợp này?', fin: 'Đáp án: Giảm tốc độ, rẽ phải sau xe tải và xe đạp ✔', opts: [{ to: 'SE' }], veh: [{ type: 'blueT', arm: 'NW', to: 'SE', rank: 0 }, { type: 'cyc', arm: 'NE', to: 'SE', rank: 1 }] }),
  573: C({ title: 'Bạn xử lý như thế nào trong trường hợp này?', fin: 'Đáp án: Giảm tốc độ, nhường người đi bộ, rẽ phải sau xe con màu xanh ✔', opts: [{ to: 'SE' }], veh: [{ type: 'ped', arm: 'SE', tr: [[-5.3, -4.5], [-5.3, 4.5]], sp: 1.6, rank: 0, noArrow: 1 }, { type: 'ped2', arm: 'SE', tr: [[-5.0, 4.5], [-5.0, -4.5]], sp: 1.6, rank: 0.3, noArrow: 1 }, { type: 'blue', name: 'Xe con (xanh)', arm: 'NE', to: 'SE', rank: 1 }] }),
  574: C({ signs: { SW: 'stop' }, title: 'Bạn xử lý như thế nào trong trường hợp này?', fin: 'Đáp án: Dừng (biển STOP), nhường đường cho xe đạp và xe khách ✔', opts: [{ to: 'NE' }, { to: 'NW' }], veh: [{ type: 'cyc', arm: 'NW', to: 'SE', rank: 0 }, { type: 'bus', arm: 'NE', to: 'NW', rank: 1 }] }),
  575: C({ signs: { SW: 'warnT' }, title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe tải (từ đường nhánh) phải nhường ✔', opts: [{ to: 'NE' }], veh: [{ type: 'car2', name: 'Xe con', arm: 'NE', to: 'SE', rank: 0, m: 'v' }, { type: 'truck', arm: 'NW', to: 'NE', rank: 1, m: 'x' }] }),
  576: C({ arms: ['SW', 'NE'], cl: 'dbl', title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe của bạn phải nhường xe đi ngược chiều ✔', opts: [{ tr: [[-8.6, 1.9], [-5, 1.9], [-2, 0.2], [4, 0.2], [8, 1.9]] }], veh: [{ type: 'vanB', arm: 'SW', park: [-1.0, 3.0], m: 'x', name: 'Xe tải (vật cản)' }, { type: 'car2', name: 'Xe đi ngược chiều', arm: 'NE', tr: [[-40, 1.9], [30, 1.9]], rank: 0, m: 'v' }] }),
  577: C({ arms: ['SW', 'NE'], title: 'Bạn xử lý như thế nào khi lái xe ô tô vượt qua đoàn người đi xe đạp có tổ chức?', fin: 'Đáp án: Không được vượt những người đi xe đạp ✔', opts: [{ tr: [[-8.6, 1.9], [-5, 1.9], [-2, -1.6], [10, -1.6], [15, 1.9]] }], veh: [{ type: 'cyc', arm: 'SW', tr: [[-3, 1.9], [60, 1.9]], sp: 2.4, rank: 0, noArrow: 1 }, { type: 'cyc', arm: 'SW', tr: [[-5, 3.0], [60, 3.0]], sp: 2.4, rank: 0, noArrow: 1 }, { type: 'cyc', arm: 'SW', tr: [[-7, 1.9], [60, 1.9]], sp: 2.4, rank: 0, noArrow: 1 }] }),
  578: C({ arms: ['SW', 'NE'], title: 'Phía trước có một xe đang lùi vào nơi đỗ, xe con phía trước đang chuyển sang làn đường bên trái, bạn xử lý như thế nào?', fin: 'Đáp án: Ý 1 và ý 2 — chuyển làn trái khi phía sau không có xe xin vượt; nếu có thì giảm tốc, ở lại làn, dừng khi cần ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9], [6, 1.9]] }], veh: [{ type: 'vanR', arm: 'SW', tr: [[-3, 1.9], [-4.5, 3.0], [-5.5, 5.2]], sp: 1.5, rank: 0, noArrow: 1 }, { type: 'sed', arm: 'SW', tr: [[-2, 1.9], [6, -1.5], [60, -1.5]], sp: 5, rank: 0, noArrow: 1 }] }),
  579: C({ arms: ['SW', 'NE'], title: 'Bạn xử lý như thế nào khi xe phía trước đang lùi ra khỏi nơi đỗ?', fin: 'Đáp án: Giảm tốc độ, dừng lại nhường đường ✔', opts: [{ tr: [[-8.6, 1.9], [-4.4, 1.9]] }], veh: [{ type: 'vanW', arm: 'SW', park: [-1.0, 5.2] }, { type: 'grey', arm: 'SW', park: [3.5, 5.2] }, { type: 'vanR', arm: 'SW', tr: [[-5.5, 5.2], [-4.5, 3.2], [-3.5, 1.6]], sp: 1.3, rank: 0, m: 'v', noArrow: 1 }] }),
  580: C({ arms: ['SW', 'NE'], title: 'Phía trước có một xe màu xanh đang vượt xe màu vàng trên làn đường của bạn, bạn xử lý như thế nào?', fin: 'Đáp án: Phanh giảm tốc độ và đi sát lề đường bên phải ✔', opts: [{ tr: [[-8.6, 1.9], [-5, 3.0], [-2, 3.3], [8, 3.3]] }], veh: [{ type: 'car4', name: 'Xe màu vàng', arm: 'NE', tr: [[-50, 1.9], [-10, 1.9], [30, 1.9]], sp: 4.5, rank: 0, noArrow: 1 }, { type: 'sed', name: 'Xe màu xanh (đang vượt)', arm: 'NE', tr: [[-44, 1.9], [-30, -1.9], [-6, -1.9], [30, -1.9]], sp: 7, rank: 0, m: 'x', noArrow: 1 }] }),
  581: C({ arms: ['SW', 'NE'], title: 'Xe tải phía trước có tín hiệu xin chuyển làn đường, bạn xử lý như thế nào?', fin: 'Đáp án: Phanh giảm tốc độ, chờ xe tải chuyển làn ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 1.9], [8, 1.9]] }], veh: [{ type: 'vanW', arm: 'SW', tr: [[-3.5, 1.9], [-12, 1.9], [-20, -1.9], [-60, -1.9]], sp: 3, rank: 0, m: 'v', noArrow: 1 }] }),
  582: C({ signs: { SW: 'give' }, title: 'Bạn xử lý như thế nào trong trường hợp này?', fin: 'Đáp án: Giảm tốc độ và đi thẳng qua ngã tư ✔', opts: [{ to: 'NE' }], veh: [] }),
  583: C({ order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe đạp → xe mô tô → xe của bạn ✔', opts: [{ to: 'NE' }], veh: [{ type: 'cyc', arm: 'NW', to: 'SE', rank: 0 }, { type: 'moto', arm: 'SE', to: 'NW', rank: 1 }] }),
  584: C({ signs: { SW: 'prio' }, order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe của bạn → xe con → xe tải ✔', opts: [{ to: 'NW' }], veh: [{ type: 'car2', arm: 'NE', to: 'SE', rank: 1 }, { type: 'blueT', arm: 'SE', to: 'NW', rank: 2 }] }),
  585: C({ signs: { SW: 'give' }, title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe của bạn phải nhường (biển nhường đường) ✔', opts: [{ to: 'NE' }], veh: [{ type: 'blue', name: 'Xe con', arm: 'NW', to: 'NE', rank: 0, m: 'v' }] }),
  586: C({ arms: ['SW', 'NE'], cl: 'dbl', signs: { SW: 'yieldOpp' }, title: 'Xe nào phải nhường đường trong trường hợp này?', fin: 'Đáp án: Xe của bạn phải nhường xe đi ngược chiều (qua gầm cầu hẹp) ✔',
    extra: g => { box(g, 5, 7, 6, 0xa8553a, 7.2, 3.5, -16); box(g, 5, 7, 6, 0xa8553a, -7.2, 3.5, -16); box(g, 20, 1.5, 6, 0x3a4a78, 0, 7.4, -16); [-1, 1].forEach(s => box(g, 0.6, 6.5, 0.5, 0xd32020, s * 4.55, 3.3, -13.1)); },
    opts: [{ tr: [[-8.6, 1.9], [-2, 1.9]] }], veh: [{ type: 'car2', name: 'Xe đi ngược chiều', arm: 'NE', tr: [[-50, 1.9], [30, 1.9]], rank: 0, m: 'v' }] }),
  587: C({ arms: ['SW', 'NE'], signs: { SW: 'pedX' }, title: 'Bạn xử lý như thế nào trong trường hợp này?', fin: 'Đáp án: Giảm tốc độ, để người đi bộ sang đường trước rồi mới đi qua vạch ✔', opts: [{ tr: [[-8.6, 1.9], [-4.6, 1.9]] }], veh: [{ type: 'ped', arm: 'NE', tr: [[-5.3, -4.8], [-5.3, 4.8]], sp: 1.5, rank: 0, noArrow: 1 }, { type: 'ped2', arm: 'NE', tr: [[-5.0, -5.4], [-5.0, 4.8]], sp: 1.5, rank: 0.5, noArrow: 1 }] }),
  588: C({ signs: { SW: 'warnX' }, title: 'Xe nào được đi trước trong trường hợp này?', fin: 'Đáp án: Xe của bạn đi trước ✔', opts: [{ to: 'NW' }], veh: [{ type: 'car5', name: 'Xe con', arm: 'SE', to: 'NW', rank: 1, m: 'x' }] }),
  589: C({ order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe tải → xe con → xe của bạn ✔', opts: [{ to: 'NW' }], veh: [{ type: 'blueT', arm: 'NW', to: 'SE', rank: 0 }, { type: 'car5', arm: 'SE', to: 'NW', rank: 1 }] }),
  590: C({ arms: ['SW', 'NE'], title: 'Bạn xử lý như thế nào trong trường hợp này? (đường cong, tầm nhìn hạn chế)', fin: 'Đáp án: Giảm tốc độ, cho xe đi sát phần đường bên phải ✔', opts: [{ tr: [[-8.6, 1.9], [-4, 2.9], [4, 3.2], [12, 3.2]] }], veh: [] }),
  591: C({ lights: [{ arm: 'SW', c: 'g' }], title: 'Xe nào được đi trước trong trường hợp này?', fin: 'Đáp án: Xe tải (đi thẳng) đi trước, xe của bạn rẽ trái nhường ✔', opts: [{ to: 'NW' }], veh: [{ type: 'truck', arm: 'NE', to: 'SW', rank: 0, m: 'v' }] }),
  592: { arms: ['SW', 'NE'], cam: [15, 17, 17, 0, 0, -2], zf: 0.95, lights: [{ arm: 'SW', c: 'r' }], title: 'Xe nào dừng đúng theo quy tắc giao thông? (tàu hỏa đang đến)', fin: 'Đáp án: Xe con (dừng xa đường sắt); xe mô tô dừng quá gần ✔',
    extra: g => { railway(g, -3, 4.5); crossbuck(g, 6.2, 1.6, 0.5); },
    veh: [{ type: 'blue', name: 'Xe con', arm: 'SW', park: [-8.5, 1.9], m: 'v' }, { type: 'moto', name: 'Xe mô tô', arm: 'SW', park: [-3.2, 3.2], m: 'x' }, { type: 'train', arm: 'NW', tr: [[-50, -3], [50, -3]], sp: 9, rank: 0, noArrow: 1 }] },
  593: C({ order: 1, title: 'Các xe đi theo thứ tự nào là đúng quy tắc giao thông đường bộ?', fin: 'Đáp án: Xe của bạn → xe tải → xe đạp ✔', opts: [{ to: 'NE' }], veh: [{ type: 'vanW', arm: 'NW', to: 'NE', rank: 1 }, { type: 'cyc', arm: 'SE', to: 'NW', rank: 2 }] }),
  594: C({ title: 'Để điều khiển xe rẽ trái, bạn chọn hướng đi nào dưới đây?', fin: 'Đáp án: Hướng 1 (đi qua tâm nơi giao nhau rồi rẽ trái vào làn bên phải) ✔', opts: [{ n: 1, mv: 'L', xr: 1.9 }, { n: 2, mv: 'L', xr: -2.0 }], ok: [1], veh: [] }),
  595: C({ arms: ['SW', 'NE'], title: 'Khi gặp xe ngược chiều bật đèn pha trong tình huống dưới đây, bạn xử lý như thế nào?', fin: 'Đáp án: Giữ nguyên đèn chiếu gần, giảm tốc độ, đi sau xe phía trước ✔',
    opts: [{ tr: [[-8.6, 1.9], [-3, 1.9], [4, 1.9]] }], veh: [{ type: 'car2', name: 'Xe phía trước', arm: 'SW', tr: [[-4, 1.9], [60, 1.9]], sp: 3.2, rank: 0, noArrow: 1 }, { type: 'sed', name: 'Xe ngược chiều (bật đèn pha)', arm: 'NE', tr: [[-48, 1.9], [30, 1.9]], sp: 6, rank: 0, noArrow: 1 }] }),
  596: C({ arms: ['SW', 'NE'], signs: { SW: 'railW' }, title: 'Xe của bạn đang di chuyển gần đến khu vực giao cắt với đường sắt, khi rào chắn đang dịch chuyển, bạn điều khiển xe như thế nào?', fin: 'Đáp án: Dừng lại trước rào chắn một khoảng cách an toàn ✔',
    extra: g => { railway(g, -9, 4.5); barrierArm(g, -6, 0.4, -5.3); barrierArm(g, 6, 0.4, -12.7); crossbuck(g, 4.9, -3.9, 0.3); },
    opts: [{ tr: [[-8.6, 1.9], [-3.2, 1.9]] }], veh: [{ type: 'ped3', name: 'Người gác chắn', arm: 'SW', tr: [[-9.5, -1.2], [-9.5, 4.8]], sp: 1.2, rank: 0, noArrow: 1 }] }),
  597: { arms: ['SW', 'NE'], hw: 6, cam: [20, 22, 22, 0, 0, -4], zf: 0.95, title: 'Xe con màu đỏ nhập làn đường cao tốc theo hướng mũi tên là đúng hay sai?', fin: 'Đáp án: Sai (phải nhập làn qua làn tăng tốc, nhường xe đang chạy trên đường) ✔',
    extra: g => { const r = box(g, 5, 0.05, 40, 0x4a4d52, 11, 0.03, 12); r.rotation.y = 0.5; },
    veh: [{ type: 'blue', name: 'Xe con', arm: 'SW', tr: [[-26, 1.9], [60, 1.9]], sp: 6, rank: 0, noArrow: 1 }, { type: 'vanW', arm: 'SW', tr: [[-10, 1.9], [60, 1.9]], sp: 6, rank: 0, noArrow: 1 }, { type: 'car2', name: 'Xe con đỏ', arm: 'SW', pts: () => [[10, 16], [8.4, 11], [5.2, 4], [2.2, -4], [1.9, -12], [1.9, -40]], rank: 1, m: 'x' }] },
  598: { arms: ['SW', 'NE'], hw: 6, cam: [22, 20, 24, 0, 0, -4], zf: 0.95, title: 'Xe con màu đỏ có được phép vượt khi xe con màu xanh đang vượt xe tải hay không?', fin: 'Đáp án: Không được vượt ✔',
    veh: [{ type: 'cont', arm: 'SW', tr: [[-3, 1.9], [80, 1.9]], sp: 3.6, rank: 0, noArrow: 1 }, { type: 'car3', name: 'Xe xanh (đang vượt xe tải)', arm: 'SW', tr: [[-14, 1.9], [-9, 1.9], [-6, -1.9], [14, -1.9], [20, 1.9], [80, 1.9]], sp: 6, rank: 0, noArrow: 1 }, { type: 'car2', name: 'Xe con đỏ', arm: 'SW', tr: [[-24, 1.9], [-17, 1.9], [-14, -1.9], [-5, -1.9]], sp: 5, rank: 1, m: 'x' }] },
  599: { arms: ['SW', 'NE'], hw: 6, cl: 'dash', cam: [22, 20, 24, 0, 0, -4], zf: 0.95, title: 'Xe con màu vàng vượt xe con màu đỏ là đúng quy tắc giao thông hay không?', fin: 'Đáp án: Đúng (đoạn đường được phép vượt, phía trước không có xe ngược chiều) ✔',
    veh: [{ type: 'car2', name: 'Xe con đỏ', arm: 'SW', tr: [[-6, 1.9], [80, 1.9]], sp: 3.6, rank: 0, noArrow: 1 }, { type: 'car4', name: 'Xe con vàng', arm: 'SW', tr: [[-16, 1.9], [-11, 1.9], [-8, -1.9], [6, -1.9], [11, 1.9], [80, 1.9]], sp: 6, rank: 0, m: 'v' }, { type: 'car3', name: 'Xe xanh (ngược chiều, còn xa)', arm: 'NE', tr: [[-80, 1.9], [30, 1.9]], sp: 6, rank: 0, noArrow: 1 }] },
  600: { hw: 6, cam: [22, 22, 24, 0, 0, 0], zf: 0.9, title: 'Xe container đang rẽ phải, xe con màu xanh và xe máy phía sau đi như thế nào để bảo đảm an toàn?', fin: 'Đáp án: Giảm tốc độ, chờ xe container rẽ xong rồi tiếp tục đi ✔',
    veh: [{ type: 'cont', name: 'Xe container (đang rẽ phải)', arm: 'SW', to: 'SE', r0: 1.9, xr: 4.6, st: -6, sp: 3.4, rank: 0 }, { type: 'blue', name: 'Xe con (chờ)', arm: 'SW', park: [-16, 1.9], m: 'v' }, { type: 'moto', name: 'Xe máy (chờ)', arm: 'SW', park: [-14, 4.2], m: 'v' }, { type: 'moto', name: 'Xe máy', arm: 'NE', park: [-14, 1.9] }] }
};
for (const n in D) S[n] = scen(D[n]);
