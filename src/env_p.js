import * as K from './kit.js';
import { E } from './env_o.js';
const { THREE, PI, box, cyl, sph, mark, tree, building, board, zebra, person, M, asphalt } = K;
const G = () => new THREE.Group();
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const flat = (g, x0, x1, z0, z1, c, y = 0.04, op) => { const m = mark(g, (x0 + x1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(z1 - z0), c, y); if (op != null) { m.material.transparent = true; m.material.opacity = op; } return m; };
const textFlat = (g, text, x, z, w, h, bg, fg, y = 0.07) => { const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const q = c.getContext('2d'); if (bg) { q.fillStyle = bg; q.fillRect(0, 0, c.width, c.height); } q.fillStyle = fg; q.font = `bold ${c.height * 0.7}px sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, c.width / 2, c.height / 2 + 4); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); m.rotation.x = -PI / 2; m.position.set(x, y, z); g.add(m); return m; };
const water = (g, x0, x1, z0, z1) => flat(g, x0, x1, z0, z1, 0x3b8fd8, 0.07);
const median = (g, x0, x1) => box(g, x1 - x0, 0.8, 0.55, 0xb9bec6, (x0 + x1) / 2, 0.4, 0);
/* vạch kẻ đường vẽ lên mặt đường */
const line = (g, style, col, z = 0, x0 = -14, x1 = 22) => { const c = col === 'y' ? 0xf2d03a : 0xffffff;
  if (style === 'dash') for (let x = x0; x < x1; x += 5) flat(g, x, x + 2.6, z - 0.08, z + 0.08, c, 0.045);
  else if (style === 'solid') flat(g, x0, x1, z - 0.08, z + 0.08, c, 0.045);
  else { flat(g, x0, x1, z - 0.22, z - 0.06, c, 0.045); flat(g, x0, x1, z + 0.06, z + 0.22, c, 0.045); } };
E.line = (g, c, p) => { line(g, p.style, p.col); return { nodash: true }; };
E.arrow = (g, c, p) => { const t = p.t, x = -4.2, z = 3.6; const W = 0xffffff; flat(g, x - 0.7, x + 1.5, z - 0.12, z + 0.12, W, 0.05);
  const head = (hx, hz, rot) => { const b = box(g, 0.7, 0.02, 0.7, W, hx, 0.05, hz); b.rotation.y = rot + PI / 4; };
  if (t.includes('S')) { flat(g, x + 1.5, x + 2.9, z - 0.12, z + 0.12, W, 0.05); head(x + 3.2, z, 0); }
  if (t.includes('R')) { flat(g, x + 1.0, x + 1.24, z, z + 1.5, W, 0.05); head(x + 1.12, z + 1.85, 0); }
  if (t.includes('L')) { flat(g, x + 1.0, x + 1.24, z - 1.5, z, W, 0.05); head(x + 1.12, z - 1.85, 0); }
  return { side: true, nodash: false }; };
E.chev50 = (g) => { line(g, 'solid', 'w', 7.0); line(g, 'dash', 'w', 0); [-6, 1, 8].forEach(x => { [[0, 0.5], [0, -0.5]].forEach(() => 0); [0, 0.7].forEach(dx => { flat(g, x + dx - 0.3, x + dx + 0.3, 3.1, 3.2, 0xffffff, 0.05).rotation.z = 0.8; flat(g, x + dx - 0.3, x + dx + 0.3, 4.1, 4.2, 0xffffff, 0.05).rotation.z = -0.8; }); box(g, 0.3, 0.9, 0.3, 0x222, x, 0.45, 8.6); });
  [-6, 1, 8].forEach(x => { for (const dz of [3.15, 4.15]) { const a = box(g, 0.8, 0.02, 0.14, 0xffffff, x + 0.3, 0.05, dz); a.rotation.y = dz < 4 ? 0.7 : -0.7; const b = box(g, 0.8, 0.02, 0.14, 0xffffff, x + 0.9, 0.05, dz); b.rotation.y = dz < 4 ? 0.7 : -0.7; } }); return { nodash: false }; };
E.diam = (g) => { zebra(g, -1.6, -7, 7, 3); [-9.6, -7.4].forEach(x => [-3.6, 3.6].forEach(z => { const d = box(g, 1.7, 0.02, 1.7, 0xffffff, x, 0.05, z); d.rotation.y = PI / 4; const e = box(g, 1.2, 0.025, 1.2, 0x3a3e45, x, 0.055, z); e.rotation.y = PI / 4; })); return { }; };
E.zig = (g, c) => { const y = 0xf2d03a; for (let i = 0; i < 6; i++) { const a = box(g, 1.3, 0.02, 0.2, y, -3 + i * 1.8 + 0.45, 0.2, 7.2); a.rotation.y = 0.9; const b = box(g, 1.3, 0.02, 0.2, y, -3 + i * 1.8 + 1.35, 0.2, 7.2); b.rotation.y = -0.9; }
  box(g, 3, 0.15, 1.6, 0xcdd6e0, 3, 2.6, 8.9); [-1.2, 1.2].forEach(dx => cyl(g, 0.05, 0.05, 2.6, 0x666, 3 + dx, 1.3, 8.9)); board(g, 'BUS', 3, 3.2, 8.9, 1.4, 0.6, '#1f6fd6', '#fff'); const w = person(0x2a7bd0); w.position.set(5.4, 0.18, 8.8); g.add(w); return { }; };
/* biển phụ: bối cảnh */
E.disPark = (g, c) => { [-5.5, 7.5, 11].forEach((x, i) => { const v = [c.V.car2(), c.V.taxi(), c.V.car3()][i]; v.position.set(x, 0, 6.3); v.rotation.y = PI / 2; g.add(v); }); flat(g, -0.6, 3.8, 5.0, 7.2, 0x1f6fd6, 0.05, 0.8); textFlat(g, '♿', 1.6, 6.1, 2, 1.6, null, '#fff'); return { }; };
E.halfCurb = (g, c) => { flat(g, -3, 8, 7.2, 11, 0xd8d2c4, 0.2); box(g, 11, 0.2, 3.8, 0xd8d2c4, 2.5, 0.1, 9.1); [[-1, 10.4], [6, 9.8]].forEach(([x, z], i) => { const p = person([0x2a7bd0, 0xd0432a][i]); p.position.set(x, 0.2, z); g.add(p); }); return { }; };
E.policePost = (g) => { building(g, 4, -15, 9, 5, 6, 0xf2f2f2); box(g, 3, 0.8, 0.2, 0x1f6fd6, 4, 5.2, -11.9); board(g, 'CSGT', 4, 3.4, -11.8, 4, 1.2, '#fff', '#111'); const p = person(0xc9b25a, { cap: 0xf1f1e6 }); p.position.set(7, 0, -8.6); g.add(p); const bar = box(g, 0.1, 0.1, 4, 0xd32020, 9, 1, -3); return { }; };
E.round = (g) => { const C = 7, R = 4.6; const ring = new THREE.Mesh(new THREE.RingGeometry(R - 3, R + 2.4, 48), new THREE.MeshStandardMaterial({ color: 0x3a3e45, side: THREE.DoubleSide })); ring.rotation.x = -PI / 2; ring.position.set(C, 0.035, 0); g.add(ring);
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(R - 3.2, R - 3.2, 0.3, 32), M(0x4f9e43)); isl.position.set(C, 0.15, 0); g.add(isl); tree(g, C, 0, 0.8); const rg = new THREE.Mesh(new THREE.RingGeometry(R - 3.2, R - 3, 48), new THREE.MeshBasicMaterial({ color: 0xcfcfcf, side: THREE.DoubleSide })); rg.rotation.x = -PI / 2; rg.position.set(C, 0.32, 0); g.add(rg);
  for (let a = 0; a < 6; a++) { const th = a * PI / 3; const ar = box(g, 0.9, 0.03, 0.22, 0xffffff, C + (R - 1.2) * Math.cos(th), 0.06, -(R - 1.2) * Math.sin(th)); ar.rotation.y = th + PI / 2 - 0.0; }
  return { nodash: false, side: true }; };
E.roundPath = (R, C) => { const k = []; let t = 0; k.push([0, -11, 3.6]); t = 1.6; k.push([t, 1.2, 3.5]); for (let a = -50; a <= 270; a += 24) { const r = a * PI / 180; t += 0.35; k.push([t, C + R * Math.cos(r), -R * Math.sin(r)]); } k.push([t + 0.5, 14, 3.4]); k.push([t + 1.2, 22, 3.4]); return { k, ev: 2.0, dur: t + 1.4 }; };
E.board3 = (g, c, p) => { [-8.2, 8.2].forEach(z => cyl(g, 0.16, 0.16, 6.2, 0x777d85, 3, 3.1, z)); box(g, 0.3, 0.3, 16.8, 0x777d85, 3, 6.2, 0); p.b.forEach(([t, z, bg, fg, w, h]) => board(g, t, 3, 5.0, z, w, h, bg, fg, 0)); if (p.water) { water(g, -20, 30, -30, -12); } return { }; };
E.flyover = (g, c, p = {}) => { const x = 8; box(g, 7, 0.7, 40, 0x9a9fa6, x, 5.0, 0); [-12, 12].forEach(z => box(g, 2, 5, 2, 0x8d9299, x, 2.5, z)); box(g, 7, 0.4, 0.3, 0xb9bec6, x, 5.5, 20).visible = false;
  [-1, 1].forEach(s => { const r = box(g, 7, 0.5, 18, 0x9a9fa6, x, 2.5, s * 29); r.rotation.x = s * 0.27; }); [-3.5, 3.5].forEach(dx => box(g, 0.2, 0.7, 40, 0xb9bec6, x + dx, 5.6, 0));
  if (p.ramp) { const rp = box(g, 4, 0.5, 18, 0x4a4e55, 3.5, 2.4, 14); rp.rotation.x = -0.28; }
  return { upd(t, lt, car, m) { } }; };
E.lanes4 = (g) => { for (const z of [-5.4, -1.8, 1.8, 5.4]) { } [-3.6, 0, 3.6].forEach(z => { for (let x = -14; x < 22; x += 5) flat(g, x, x + 2.6, z - 0.08, z + 0.08, 0xffffff, 0.045); }); [-5.4, -1.8, 1.8, 5.4].forEach((z, i) => textFlat(g, ['▲', '▲', '▲', '▲'][i], 6, z, 1.2, 1.2, null, '#fff')); return { nodash: true }; };
E.merge = (g, c) => { const hw = G(); hw.rotation.y = 0; g.add(hw); median(g, -30, 30); const rp = G(); rp.position.set(9, 0, 11); rp.rotation.y = -0.45; g.add(rp); flat(rp, -9, 9, -1.8, 1.8, 0x3a3e45, 0.05); flat(rp, -9, 9, -1.9, -1.8, 0xffffff, 0.06); const v = c.V.car2(); v.visible = false; g.add(v);
  return { upd(t, lt, car, m) { v.visible = true; const u = clamp(lt / 3.6); K.follow(v, [[0, 0, 12.5], [1.2, 4, 10.5], [2.2, 9, 6.0], [3.0, 12, 3.7], [5.5, 22, 3.7]], lt + 1.0, 0, false); } }; };
E.hwName = (g) => { [-8.2, 8.2].forEach(z => cyl(g, 0.16, 0.16, 6.6, 0x777d85, 3, 3.3, z)); box(g, 0.3, 0.3, 16.8, 0x777d85, 3, 6.5, 0); board(g, 'TP.HCM – TRUNG LƯƠNG', 3, 5.4, 0, 7, 1.7, '#1a8a4a', '#fff', 0); board(g, 'CT.01   100 | 60', 3, 3.4, 0, 5, 1.1, '#1a8a4a', '#fff', 0); median(g, -30, 30); return { }; };
E.restArea = (g) => { building(g, 11, 15, 5, 3.5, 5, 0xe8c07a); board(g, 'ĂN UỐNG', 11, 4.2, 12.3, 3, 0.7, '#1a8a4a', '#fff'); building(g, 17, 15, 5, 3.5, 5, 0xc7d3de); board(g, 'THÔNG TIN', 17, 4.2, 12.3, 3, 0.7, '#1f6fd6', '#fff'); [8.5, 10.2, 11.9].forEach(x => box(g, 0.5, 1.3, 0.5, 0xd32020, x, 0.65, 9.8)); box(g, 6, 0.2, 3, 0xdde0e4, 10.2, 3.2, 9.8); board(g, 'XĂNG DẦU', 10.2, 3.9, 8.3, 3, 0.6, '#ffd400', '#111'); return { side: true }; };
E.weigh = (g) => { flat(g, 7, 13, 1.6, 5.6, 0x2c2f35, 0.05); flat(g, 7, 13, 1.6, 1.75, 0xf2c200, 0.06); flat(g, 7, 13, 5.45, 5.6, 0xf2c200, 0.06); building(g, 10, -13, 7, 4.5, 5, 0xe3d2c3); board(g, 'TRẠM KIỂM TRA TẢI TRỌNG', 10, 4.6, -10.4, 6, 0.9, '#1a8a4a', '#fff'); return { }; };
E.obst = (g, c, p) => { const z = p.z; box(g, 2.6, 0.9, 1.4, 0xb9bec6, 5, 0.45, z); box(g, 0.1, 1.6, 1.3, 0xf2c200, 4.4, 1.7, z); box(g, 0.1, 1.6, 1.3, 0xf2c200, 5.6, 1.7, z); median(g, -30, 30).visible = false; box(g, 1.2, 1.8, 0.3, 0x222, 4.0, 1.0, z - 1.0); stripeBoard(g, 5, z, p.kind); return { }; };
const stripeBoard = (g, x, z, kind) => { const b = box(g, 1.1, 2.0, 0.12, 0xf2c200, x, 1.9, z); for (let i = 0; i < 4; i++) box(g, 1.12, 0.22, 0.13, 0x222, x, 1.2 + i * 0.5, z); };
E.fork = (g) => { return { }; };
E.curveL = (g) => { [5, 7.2, 9.4, 11.6].forEach(x => board(g, '❮', x, 1.6, 8.6, 1.3, 1.3, '#f2c200', '#111')); return { side: true, upd(t, lt, car) { if (lt > 1.7 && lt < 2.9) { car.rotation.order = 'YXZ'; car.rotation.z = -0.13; } } }; };
E.curveRY = (g) => { [5, 7.2, 9.4, 11.6].forEach(x => board(g, '❯', x, 1.6, -8.2, 1.3, 1.3, '#f2c200', '#111')); return { side: true, upd(t, lt, car) { if (lt > 1.7 && lt < 2.9) { car.rotation.order = 'YXZ'; car.rotation.z = 0.13; } } }; };
export { E as E2 };
