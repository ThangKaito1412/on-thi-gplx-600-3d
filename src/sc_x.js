import * as K from './kit.js';
import { kit, env } from './sc_a.js';
import { policeCar } from './sc_c.js';
const { THREE, PI, lerp, seg, ss, clamp, M, box, rbox, cyl, sph, car, truck, bus, moto, bike, person, police, walk, follow, tree, building, lamp, sign, asphalt, mark, dashX, dashZ, solidX, curb, glow, ring, median, barrierRail, xichlo, wheelchair, cow, zebra, cone, board, trafficLight, bas, tex, blink } = K;
export { policeCar };
export const road = g => { env(g, {}); dashX(g, 0, -60, 60, 0xffffff, 5, 2.6); };
export const road2 = g => { env(g, {}); dashX(g, 0, -60, 60, 0xffffff, 5, 2.6, 0.12); solidX(g, 0.35, -60, 60, 0xf2d03a, 0.1); };
export const cross = g => { env(g, {}); asphalt(g, 0, 0, 14, 120); dashX(g, 0, -60, -8, 0xffffff, 5, 2.6); dashX(g, 0, 8, 60, 0xffffff, 5, 2.6); dashZ(g, 0, -60, -8, 0xffffff, 5, 2.6); dashZ(g, 0, 8, 60, 0xffffff, 5, 2.6); mark(g, -8.5, 3.6, 0.5, 7, 0xffffff, 0.04); mark(g, 8.5, -3.6, 0.5, 7, 0xffffff, 0.04); mark(g, -3.6, 8.5, 7, 0.5, 0xffffff, 0.04); mark(g, 3.6, -8.5, 7, 0.5, 0xffffff, 0.04); };
export const night = g => { const d = new THREE.Mesh(new THREE.SphereGeometry(140, 20, 14), bas(0x07102a, { transparent: true, opacity: 0.62, side: THREE.BackSide, depthTest: false })); d.renderOrder = -1; g.add(d); return d; };
export function ambulance() { const c = car(0xffffff); box(c, 1.84, 0.2, 2.2, 0xffffff, 0, 1.0, -0.4); box(c, 0.5, 0.5, 0.05, 0xd32020, 0.93, 1.1, -0.4); box(c, 0.2, 0.5, 0.05, 0xd32020, 0.93, 1.1, -0.4); const r = box(c, 0.5, 0.2, 0.4, 0xff2020, -0.3, 1.86, 0.2, bas(0xff2020)), b = box(c, 0.5, 0.2, 0.4, 0x2060ff, 0.3, 1.86, 0.2, bas(0x2060ff)); c.userData.lights = [r, b]; return c; }
export function fireTruck() { const t = truck('box', 0xd32020); box(t, 0.3, 0.3, 3.8, 0xdddddd, 0.6, 3.7, -0.5); const r = box(t, 0.5, 0.2, 0.4, 0xff2020, -0.4, 3.0, 3.0, bas(0xff2020)), b = box(t, 0.5, 0.2, 0.4, 0x2060ff, 0.4, 3.0, 3.0, bas(0x2060ff)); t.userData.lights = [r, b]; return t; }
export const flash = (v, t) => v.userData.lights && v.userData.lights.forEach((l, i) => { l.visible = Math.floor(t * 6 + i) % 2 === 0; });
export function beam(c, len, rad, col = 0xfff3b0, op = 0.3, y = 0.85) { const m = new THREE.Mesh(new THREE.ConeGeometry(rad, len, 20, 1, true), bas(col, { transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -PI / 2; m.position.set(0, y, 2.1 + len / 2); c.add(m); return m; }
export function railCross(g, x0) { const bed = box(g, 3.6, 0.08, 120, 0x8b8782, x0, 0.04, 0); [-0.72, 0.72].forEach(dx => box(g, 0.12, 0.18, 120, 0x666a70, x0 + dx, 0.14, 0)); for (let z = -58; z < 58; z += 0.9) box(g, 2.3, 0.08, 0.3, 0x5a4330, x0, 0.1, z);
  mark(g, x0 - 3.1, 3.6, 0.5, 7, 0xffffff, 0.045); mark(g, x0 + 3.1, -3.6, 0.5, 7, 0xffffff, 0.045);
  const arms = [], lamps = []; [[x0 - 2.8, 8.4, -1], [x0 + 2.8, -8.4, 1]].forEach(([x, z, s]) => { cyl(g, 0.12, 0.12, 2.4, 0x777, x, 1.2, z); const pv = new THREE.Group(); pv.position.set(x, 1.5, z); g.add(pv); const arm = box(pv, 0.14, 0.14, 7.6, 0xf5f5f5, 0, 0, -s * 3.8); for (let i = 0; i < 5; i++) box(pv, 0.16, 0.16, 0.7, 0xd32020, 0, 0, -s * (0.9 + i * 1.5)); pv.userData.s = s; arms.push(pv);
    [0, 1].forEach(k => { const l = sph(g, 0.22, 0xff2020, x + (k ? 0.5 : -0.5), 2.7, z, M(0xff2020, 0.4, 0, { emissive: 0xff2020, emissiveIntensity: 0.1 })); lamps.push(l); }); });
  return { arms, lamps, set(open, t, warn) { arms.forEach(a => { a.rotation.x = a.userData.s * (-1.3 * open) * 1; }); lamps.forEach((l, i) => { l.material.emissiveIntensity = warn && Math.floor(t * 3 + (i % 2)) % 2 === 0 ? 2.5 : 0.1; }); } }; }
export function train(g) { const t = new THREE.Group(); rbox(t, 3, 3.6, 14, 0x2a5aa0, 0, 2.2, 0, 0.3); rbox(t, 3, 3.2, 12, 0xd9dde2, 0, 2.2, -13, 0.2); box(t, 2.4, 0.9, 0.1, 0x9ec9e8, 0, 3.0, 7.05); g.add(t); return t; }
export function xmark(g, x, z, y = 5) { const b = board(g, '✘', x, y, z, 1.8, 1.8, '#c62828', '#fff'); b.visible = false; return b; }
/* stations: car passes N stations and "attempts" a forbidden action at each */
export function stations(g, spec) { const k = kit(g); const N = spec.xs.length; const dur = 3.4 * N + 1.6; const c = spec.moto ? moto({}) : car(0x3b82f6); g.add(c); const lead = spec.lead ? truck('box', 0x2f6fb0) : null; if (lead) g.add(lead);
  spec.props.forEach((f, i) => f && f(g, spec.xs[i])); const xs = spec.xs.map((x, i) => xmark(g, x, 3.6, 5.6));
  spec.texts.forEach((tx, i) => k.T(tx, spec.xs[i], 7.4, 3.6, i === spec.good ? 'ok' : 'no', 9, 0.5 + 3.4 * i, 3.4 * (i + 1) + 0.4)); if (spec.final) k.T(spec.final, 0, 10, 0, 'ok', 12, dur - 3, dur);
  return { cam: spec.cam || [0, 16, 36, 0, 0, 2], zf: spec.zf ?? 0.95, dur, update(t) { const i = Math.min(N - 1, Math.floor(t / 3.4)); const u = (t - 3.4 * i) / 3.4; const xi = spec.xs[i]; let x = lerp(i ? spec.xs[i - 1] + 4 : -60, xi - 4, ss(clamp(u / 0.5))); if (u > 0.5 && u < 0.78) x = xi - 4; if (u >= 0.78) x = lerp(xi - 4, xi + 14, ss((u - 0.78) / 0.22)); let z = 3.6, yaw = PI / 2; const a = clamp((u - 0.5) / 0.28);
      if (a > 0 && a < 1) { const s = Math.sin(a * PI); if (spec.act === 'uturn') { z = 3.6 - 3.2 * s; yaw = PI / 2 + 1.5 * s; x = xi - 4 + 2 * s; } else if (spec.act === 'reverse') { x = xi - 4 - 3.0 * s; } else if (spec.act === 'park') { z = 3.6 + 2.6 * s; yaw = PI / 2 + 0.3 * s; } else if (spec.act === 'over') { z = 3.6 - 5.2 * s; yaw = PI / 2 - 0.3 * s; x = xi - 4 + 3 * s; } }
      c.position.set(x, 0, z); c.rotation.y = yaw; if (lead) { lead.position.set(x + 9.5 + (spec.act === 'over' ? 0 : 0), 0, 3.6); lead.rotation.y = PI / 2; } xs.forEach((m, j) => { m.visible = j === i && u > 0.55 && u < 0.95; }); if (c.userData.brake) c.userData.brake.forEach(b => { b.visible = u > 0.5 && u < 0.8; }); k.upd(t); } }; }
export function driver(c, col = 0x4466aa, side = 0.45) { const p = person(col); c.add(p); p.position.set(side, 0.45, 0.25); p.scale.setScalar(0.75); p.userData.legL.rotation.x = p.userData.legR.rotation.x = -1.3; c.userData.drv = p; return p; }
export const P = {
  zebra: (g, x) => { zebra(g, x, -7, 7, 3.2); const p = person(0xd0432a); p.position.set(x, 0, 8.6); g.add(p); },
  bridge: (g, x) => { box(g, 18, 0.2, 14.4, 0x9a9fa6, x, -0.02, 0); barrierRail(g, x - 9, x + 9, 7.4); barrierRail(g, x - 9, x + 9, -7.4); },
  rail: (g, x) => { box(g, 3.6, 0.08, 120, 0x8b8782, x, 0.04, 0); [-0.72, 0.72].forEach(dx => box(g, 0.12, 0.18, 120, 0x666a70, x + dx, 0.14, 0)); for (let z = -30; z < 30; z += 0.9) box(g, 2.3, 0.08, 0.3, 0x5a4330, x, 0.1, z); },
  drain: (g, x) => { box(g, 1.4, 0.04, 0.9, 0x222428, x + 1, 0.04, 6.6); for (let i = 0; i < 5; i++) box(g, 0.05, 0.05, 0.8, 0x777b82, x + 0.5 + i * 0.25, 0.07, 6.6); },
  hydrant: (g, x) => { cyl(g, 0.22, 0.26, 0.9, 0xd32020, x + 1, 0.45, 7.9); sph(g, 0.24, 0xd32020, x + 1, 0.95, 7.9); box(g, 0.9, 0.04, 3.2, 0xffd23c, x + 1, 0.04, 5.6).material = M(0xffd23c, 1, 0, { transparent: true, opacity: 0.6 }); },
  parked: (g, x) => { const c = car(0xf2b01e); c.position.set(x + 6, 0, 6.3); c.rotation.y = PI / 2; g.add(c); },
  hill: (g, x) => { const h = sph(g, 7, 0x4f9e43, x + 7, 0, -8); h.scale.set(1, 0.9, 1); tree(g, x + 4, -10); },
  sgn: (g, x) => { sign(g, x + 1, 8.8, 'ban', '', 0, 3.4); },
};
