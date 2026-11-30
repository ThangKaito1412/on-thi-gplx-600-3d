import * as K from './kit.js';
import { kit, env } from './sc_a.js';
const { THREE, PI, lerp, seg, ss, clamp, M, box, rbox, cyl, sph, car, truck, bus, moto, bike, person, police, walk, follow, tree, building, lamp, sign, asphalt, mark, dashX, dashZ, solidX, solidZ, curb, glow, ring, median, barrierRail, xichlo, wheelchair, cow, zebra, cone, board, trafficLight } = K;
export const S = {};
const road = g => { env(g, {}); dashX(g, 0, -60, 60, 0xffffff, 5, 2.6); };
const hold = (a, t0, t1) => { };

/* 11 */ S[11] = g => { road(g); const k = kit(g); const c = car(0x3b82f6), p1 = person(0xd0432a), p2 = person(0x7a4bd0, {}), cw = cow(), pl = person(0x2a9d4a, { cap: 0xe8d36a }); g.add(c, p1, p2, cw, pl);
  const m = moto({ pillion: true }); g.add(m);
  k.T('① Người điều khiển + người được chở trên phương tiện', -26, 4.6, 3.6, 'ok', 9, 0.3, 10); k.T('② Người dẫn dắt vật nuôi + người đi bộ', 6, 4.6, -8.5, 'ok', 9, 3.5, 10); k.T('Cả hai ý ✔ → đáp án 3', 20, 6.5, 0, 'warn', 7, 7, 10);
  return { cam: [-6, 13, 27, 2, 0, -1], dur: 10, update(t) { follow(c, [[0, -60, 3.6], [10, 34, 3.6]], t, 0, false); follow(m, [[0, -72, 3.6], [10, 22, 3.6]], t, 0, false); follow(p1, [[0, -24, -9.2], [10, 22, -9.2]], t, 0, false); walk(p1, t); follow(pl, [[0, -26, -9.2], [10, 20, -9.2]], t, 0, false); walk(pl, t); follow(cw, [[0, -22, -9.2], [10, 24, -9.2]], t, 0, false); follow(p2, [[0, -4, 12], [10, 30, 12]], t, 0, false); walk(p2, t); k.upd(t); } }; };

/* 12 */ S[12] = g => { road(g); const k = kit(g); const c = car(0xd23b2f), b = bike(), ex = (() => { const e = truck('flat', 0xf0b429); box(e, 0.5, 2.4, 0.5, 0x333, 0, 2.2, 1.5); box(e, 0.4, 0.4, 2.6, 0x333, 0, 3.4, 2.4); return e; })(); g.add(c, b, ex);
  k.T('Người điều khiển XE CƠ GIỚI ✔', -22, 4, 3.6, 'ok', 6, 0.3, 10); k.T('Người điều khiển XE THÔ SƠ ✔', -20, 3.6, -3.6, 'ok', 6, 2, 10); k.T('Người điều khiển XE MÁY CHUYÊN DÙNG ✔', 0, 5.4, 0, 'ok', 8, 4, 10); k.T('Cả hai ý ✔ → đáp án 3', 20, 7, 0, 'warn', 7, 7, 10);
  return { cam: [-6, 13, 27, 0, 0, 0], dur: 10, update(t) { follow(c, [[0, -60, 3.6], [10, 34, 3.6]], t, 0, false); follow(b, [[0, -44, -3.6], [10, 24, -3.6]], t, 0, false); follow(ex, [[0, -26, -3.6], [10, 26, -3.6]], t, 0, false); k.upd(t); } }; };

/* 13 */ S[13] = g => { env(g, {}); const k = kit(g); asphalt(g, 0, 0, 14, 120); dashX(g, 0, -60, -8, 0xffffff, 5, 2.6); dashX(g, 0, 8, 60, 0xffffff, 5, 2.6); dashZ(g, 0, -60, -8, 0xffffff, 5, 2.6); dashZ(g, 0, 8, 60, 0xffffff, 5, 2.6); zebra(g, 9.5, -3.6, 3.6, 2.2);
  box(g, 1.6, 0.35, 1.6, 0xdddddd, 0, 0.18, 0); const po = police(); po.position.set(0, 0.35, 0); g.add(po); const c = car(0x3b82f6); g.add(c);
  k.T('NGƯỜI ĐIỀU KHIỂN GIAO THÔNG = Cảnh sát giao thông / người được giao hướng dẫn giao thông', 0, 10, -4, 'ok', 12, 0.3, 10); k.T('Không phải người lái xe ✘', -16, 3.6, 3.6, 'no', 6, 5, 10);
  return { cam: [-18, 17, 26, 0, 1, 0], dur: 10, update(t) { const a = t < 4 ? PI / 2 : 0; po.rotation.y = 0; po.userData.armL.rotation.z = a; po.userData.armR.rotation.z = -a; follow(c, [[0, -60, 3.6], [4, -12, 3.6], [8, -12, 3.6], [10, -6, 3.6]], t, 0, true); k.upd(t); } }; };

/* 14 */ S[14] = g => { road(g); const k = kit(g); const c = car(0x3b82f6); g.add(c); const p = person(0xd0432a); g.add(p); const smoke = []; for (let i = 0; i < 6; i++) { const s = K.sph(g, 0.2, 0xdddddd); s.material.transparent = true; smoke.push(s); }
  const clk = ring(g, 0, 7.2, 1.2, 0x2ee59d, 3.0); clk.rotation.x = 0;
  k.T('DỪNG XE = đứng yên TẠM THỜI (đủ để lên/xuống xe, xếp dỡ hàng…)', 0, 7.5, 0, 'info', 11, 0.3, 4); k.T('Không tắt máy – không rời vị trí lái', 0, 5.2, 8, 'warn', 9, 3.5, 10); k.T('Hết việc → đi tiếp ngay', 10, 4.2, 3.6, 'ok', 7, 8, 10);
  return { cam: [-4, 12, 22, 0, 0, 4], dur: 10, update(t) { follow(c, [[0, -40, 3.6], [2.5, 0, 6.2], [8, 0, 6.2], [10, 20, 3.6]], t, 0, true); const out = seg(t, 3, 5); p.visible = t > 3 && t < 8.2; p.position.set(0 + 2.2, 0, lerp(6.2, 9.0, out)); if (t > 6) p.position.set(2.2, 0, lerp(9.0, 6.2, seg(t, 6, 8))); walk(p, t, 5);
    smoke.forEach((s, i) => { const u = ((t * 0.8 + i / 6) % 1); s.position.set(-1.1 + (c.position.x > 0 ? 0 : c.position.x + 2.2), 0.5 + u * 1.6, c.position.z - 2.4 + (i % 2) * 0.1); s.scale.setScalar(0.5 + u); s.material.opacity = 0.5 * (1 - u); }); clk.rotation.z = -t * 1.0; clk.visible = t > 2.5 && t < 8.5; clk.position.set(0, 0.06, 6.2); clk.rotation.x = -PI / 2; k.upd(t); } }; };

/* 15 */ S[15] = g => { const k = kit(g); K.ground(g); const sl = new THREE.Group(); sl.rotation.z = 0.16; sl.position.y = 3.4; g.add(sl); asphalt(sl, 0, 0, 40, 12); curb(sl, 0, 6.3, 40, 1.2); curb(sl, 0, -6.3, 40, 1.2);
  const sh = new THREE.Shape(); sh.moveTo(-20, 0); sh.lineTo(20, 0); sh.lineTo(20, 6.4 + 3.4 * 0 + 0.0); sh.lineTo(-20, -6.4); sh.closePath(); const wedge = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-20.5, 0), new THREE.Vector2(20.5, 0), new THREE.Vector2(20.5, 6.3), new THREE.Vector2(-20.5, 0.15)]), { depth: 16, bevelEnabled: false }), K.M(0x8a7a5a, 1)); wedge.position.z = -8; wedge.receiveShadow = true; g.add(wedge); wedge.position.y = 0.0;
  const c = car(0xe9a823); sl.add(c); c.rotation.y = PI / 2; c.position.set(-2, 0, 4.2); c.userData.fw.forEach(w => w.rotation.y = -0.5); const p = person(0xd0432a); sl.add(p); p.position.set(-2, 0, 2);
  const w1 = box(sl, 0.5, 0.35, 0.3, 0x333333, -4.6, 0.18, 4.8), w2 = box(sl, 0.5, 0.35, 0.3, 0x333333, 0.6, 0.18, 4.8);
  [-26, 24].forEach(x => tree(g, x, -12)); building(g, 6, -24, 18, 14, 9);
  k.T('ĐỖ XE = đứng yên KHÔNG giới hạn thời gian', 0, 9, 6, 'info', 9, 0.3, 5); k.T('Dùng phanh đỗ ✔', 0, 6, 8, 'ok', 5.5, 2, 10); k.T('Đường dốc: đánh lái về phía LỀ + chèn bánh ✔', 0, 6.4, 8, 'ok', 9, 4, 10);
  return { cam: [-3, 8, 22, -2, 3.8, 3], zf: 0.8, dur: 10, update(t) { p.position.set(-2 + lerp(0, 4.5, seg(t, 6, 10)), 0, lerp(2.8, 6.4, seg(t, 6, 8.5))); walk(p, t, t > 6 ? 5 : 0); const sc = seg(t, 3, 4); w1.scale.y = w2.scale.y = sc; k.upd(t); } }; };

/* 16 */ S[16] = g => { env(g, { z0: -14, z1: 14 }); const k = kit(g); median(g, -60, 60, 0, 1.8); [-1, 1].forEach(s => { solidX(g, s * 13.6, -60, 60, 0xffffff); solidX(g, s * 1.6, -60, 60, 0xf2d03a, 0.12); dashX(g, s * 5.4, -60, 60, 0xffffff, 6, 3); dashX(g, s * 9.1, -60, 60, 0xffffff, 6, 3); barrierRail(g, -60, 60, s * 14.2); });
  // overpass (no at-grade crossing)
  box(g, 6, 0.8, 40, 0x9a9a9a, 18, 7.2, 0); [-8, 8].forEach(z => box(g, 1, 7, 1, 0x888, 18, 3.5, z * 1.0 + (z > 0 ? 6 : -6))); box(g, 1, 7, 1, 0x888, 18, 3.5, 0).visible = false;
  const cs = [car(0x3b82f6), car(0xf2b01e), truck('box', 0x2f6fb0), car(0xd23b2f)]; cs.forEach(c => g.add(c)); const b = bike(); b.position.set(-14, 0, 17); g.add(b); sign(g, -15, 15.5, 'ban', '', 0, 3.4);
  k.T('ĐƯỜNG CAO TỐC: dải phân cách hai chiều riêng biệt', 0, 7, 0, 'info', 10, 0.3, 4.5); k.T('Không giao nhau cùng mức – có hàng rào bảo vệ', 18, 11, 0, 'ok', 10, 4, 10); k.T('Chỉ một số loại xe cơ giới; xe thô sơ ✘', -14, 4.6, 17, 'no', 8, 6, 10);
  return { cam: [-14, 22, 34, 4, 2, 0], dur: 10, update(t) { follow(cs[0], [[0, -60, 11.3], [10, 50, 11.3]], t, 0, false); follow(cs[1], [[0, -40, 7.2], [10, 60, 7.2]], t, 0, false); follow(cs[2], [[0, 60, -11.3], [10, -50, -11.3]], t, 0, false); follow(cs[3], [[0, 40, -7.2], [10, -60, -7.2]], t, 0, false); k.upd(t); } }; };

/* 17 */ S[17] = g => { road(g); const k = kit(g); const c = car(0x2f9d6f); g.add(c); const ad = person(0x4466aa), kid = person(0xff8a3d, { kid: true }); c.add(ad, kid); ad.position.set(0.45, 0.45, 0.25); ad.scale.setScalar(0.75); kid.position.set(-0.45, 0.5, -0.9); kid.userData.legL.rotation.x = kid.userData.legR.rotation.x = -1.3; ad.userData.legL.rotation.x = ad.userData.legR.rotation.x = -1.3;
  const seat = rbox(c, 0.7, 0.45, 0.7, 0xe8e8ef, -0.45, 0.95, -1.0, 0.12); rbox(c, 0.7, 0.6, 0.12, 0xe8e8ef, -0.45, 1.25, -1.32, 0.06); const belt = box(c, 0.06, 0.7, 0.04, 0xf2c500, -0.45, 1.45, -0.82); belt.rotation.z = 0.5; const wall = box(g, 1, 4, 4, 0xbbbbbb, 0, 2, 7.6); wall.position.x = 20; wall.visible = false;
  k.T('THIẾT BỊ AN TOÀN CHO TRẺ EM giữ trẻ ở tư thế NGỒI hoặc NẰM, hạn chế cơ thể bị văng khi xe phanh gấp / va chạm', 0, 9, 3.6, 'info', 13, 0.3, 4.5); k.T('Phanh gấp! Người thường lao về phía trước ✘', 6, 6, 3.6, 'no', 8, 5, 10); k.T('Trẻ ngồi ghế an toàn + đai → giữ nguyên ✔', -8, 5, 3.6, 'ok', 9, 5.5, 10);
  return { cam: [-9, 8, 15, 0, 1.4, 3.6], dur: 10, update(t) { follow(c, [[0, -34, 3.6], [4.5, 0, 3.6], [5.0, 3.5, 3.6], [10, 3.5, 3.6]], t, 0, false); if (t > 4.5 && t < 5) c.position.x = lerp(0, 3.5, ss(seg(t, 4.5, 5))); const jerk = seg(t, 4.6, 5.2) * (1 - seg(t, 6.2, 8)); ad.rotation.x = 0.9 * jerk; ad.position.z = 0.25 + 0.5 * jerk; kid.rotation.x = 0.06 * jerk; k.upd(t); } }; };

/* 18 */ S[18] = g => { K.ground(g); const k = kit(g); // top-down road map
  const R = (cx, cz, lx, lz, c = 0x3a3e45) => { const m = K.mark(g, cx, cz, lx, lz, c, 0.03); return m; };
  R(0, 0, 80, 12); K.dashX && dashX(g, 0, -40, 40, 0xffffff, 5, 2.6); R(0, -14, 80, 4, 0x4a4f57); R(0, 12, 80, 5, 0x4a4f57); R(-20, -26, 5, 30, 0x4a4f57); R(18, 22, 5, 26, 0x4a4f57); R(-10, 7, 40, 3, 0xd14b4b); R(30, 30, 20, 3, 0x2f9e5c); R(-30, 28, 24, 18, 0x5b6068);
  box(g, 80, 0.4, 0.5, 0x9a9a9a, 0, 0.2, -11.5); box(g, 80, 0.4, 0.5, 0x9a9a9a, 0, 0.2, 9.5);
  building(g, -30, 28, 14, 8, 10); [-30, -20, 0, 20, 36].forEach(x => tree(g, x, 18, 0.8));
  const bs = bus(0xd14b4b); bs.scale.setScalar(0.8); g.add(bs); const c = car(0x3b82f6); g.add(c); const pp = person(0x2a9d4a), bk = bike(); g.add(pp, bk);
  k.T('ĐƯỜNG CHÍNH', 0, 5, 0, 'info', 4.5, 0.3, 2.2); k.T('ĐƯỜNG GOM', 0, 5, 12, 'info', 4.5, 2.2, 4); k.T('ĐƯỜNG BÊN', 0, 5, -14, 'info', 4.5, 4, 5.8); k.T('ĐƯỜNG NHÁNH', -20, 5, -26, 'info', 4.5, 5.8, 7.6); k.T('DÀNH CHO GIAO THÔNG CÔNG CỘNG', -10, 5, 7, 'warn', 7, 7.6, 9.2); k.T('ĐƯỜNG NỘI BỘ', -30, 6, 28, 'info', 5, 9.2, 10.8); k.T('NGƯỜI ĐI BỘ / XE ĐẠP', 30, 5, 30, 'ok', 6, 10.8, 13); k.T('Đủ 8 loại → đáp án 1', 0, 9, 0, 'ok', 6, 13, 14);
  return { cam: [0, 62, 34, 0, 0, 4], zf: 0.85, dur: 14, update(t) { follow(c, [[0, -40, 3.2], [14, 40, 3.2]], t, 0, false); follow(bs, [[0, -40, -3.6], [14, 40, -3.6]], t, 0, false); follow(pp, [[0, 22, 30], [14, 40, 30]], t, 0, false); follow(bk, [[0, 20, 31], [14, 44, 31]], t, 0, false); walk(pp, t); k.upd(t); } }; };

/* 19 */ S[19] = g => { road(g); const k = kit(g); const tr = truck('flat', 0x8a5a2c); g.add(tr); const c = car(0x3b82f6); g.add(c); const bk = bike(); g.add(bk);
  const nails = []; for (let i = 0; i < 30; i++) { const n = cyl(g, 0.0, 0.06, 0.3, 0xbbbbbb, 0, 0.15, 0); n.visible = false; nails.push(n); }
  const oil = new THREE.Mesh(new THREE.CircleGeometry(2.6, 24), K.bas(0x151515, { transparent: true, opacity: 0.7 })); oil.rotation.x = -PI / 2; oil.position.set(16, 0.04, 3.6); oil.visible = false; g.add(oil);
  k.T('Rải vật sắc nhọn ✘ BỊ CẤM', 0, 5.5, 3.6, 'no', 7, 1, 5); k.T('Đổ chất gây trơn trượt ✘ BỊ CẤM', 16, 5.5, 3.6, 'no', 8, 5.2, 9); k.T('Xe đạp đi trên quốc lộ: không nằm trong hành vi bị cấm của câu này (ý 1 sai)', -10, 4.5, -3.6, 'info', 9, 7.5, 12); k.T('→ đáp án 2', 20, 7, 0, 'ok', 5, 9, 12);
  return { cam: [-4, 14, 28, 6, 0, 2], dur: 12, update(t) { follow(tr, [[0, -50, 3.6], [5, 0, 3.6], [12, 8, 3.6]], t, 0, false); nails.forEach((n, i) => { const on = t > 1 + i * 0.08; n.visible = on && t < 5.5; n.position.set(-16 + i * 0.9 + Math.sin(i) * 0.3, 0.15, 3 + (i % 3) * 0.8); }); oil.visible = t > 5.2; oil.scale.setScalar(seg(t, 5.2, 6)); follow(c, [[0, -60, 3.6], [8, 24, 3.6]], t, 0, false); if (t > 5 && c.position.x > 12) c.rotation.y += 0.04 * Math.sin(t * 10); follow(bk, [[0, -50, -3.6], [12, 30, -3.6]], t, 0, false); k.upd(t); } }; };

/* 20 */ S[20] = g => { road(g); const k = kit(g); const c1 = car(0xbf4b2a), c2 = car(0x8a8f7a), po = police(); g.add(c1, c2, po); const sm = []; for (let i = 0; i < 5; i++) { const s = K.sph(g, 0.3, 0x555555); s.material.transparent = true; sm.push(s); }
  const b1 = board(g, 'ĐĂNG KIỂM\nKHÔNG CÓ ✘', -2, 4.8, 4.2, 3.4, 1.4, '#fff3cd', '#b00020'), b2 = board(g, 'HẾT NIÊN HẠN\nSỬ DỤNG ✘', 14, 4.8, 4.2, 3.4, 1.4, '#ffe0e0', '#b00020');
  k.T('KHÔNG có chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường ✘', -2, 7.6, 4, 'no', 10, 0.5, 5); k.T('HẾT niên hạn sử dụng ✘', 14, 7.6, 4, 'no', 8, 5, 9); k.T('Cả hai ý bị cấm → đáp án 3', 6, 10, 0, 'ok', 8, 9, 12);
  b1.visible = b2.visible = false; po.rotation.y = -PI / 2;
  return { cam: [-4, 12, 26, 6, 1, 3], dur: 12, update(t) { follow(c1, [[0, -50, 3.6], [3.5, -2, 3.6], [12, -2, 3.6]], t, 0, true); follow(c2, [[0, -60, 3.6], [6, 14, 3.6], [12, 14, 3.6]], t, 0, true); b1.visible = t > 3.8 && t < 9; b2.visible = t > 6.5; po.position.set(6, 0, 7.6); po.rotation.y = -PI / 2; po.userData.armL.rotation.z = PI / 2.2 * Math.min(1, seg(t, 3, 4)); sm.forEach((s, i) => { const u = (t * 0.6 + i / 5) % 1; s.position.set(c2.position.x - 2.4, 0.6 + u * 1.8, 3.6); s.scale.setScalar(0.5 + u * 1.2); s.material.opacity = t > 5 ? 0.6 * (1 - u) : 0; }); k.upd(t); } }; };
