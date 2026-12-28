(() => {
// الجامعة (al-Irshad 2:186, chainless: «وإنّ عندنا الجفر الأحمر والجفر الأبيض ومصحف فاطمة … وإنّ عندنا الجامعة», then his
// answer when asked: the red jafr «وعاءٌ فيه سلاح رسول الله … ولن يظهر حتّى يقوم قائمنا», the white jafr «وعاءٌ فيه توراة
// موسى وإنجيل عيسى وزبور داود وكتب الله الأولى», Mushaf Fatima, and al-Jami'a «كتابٌ طوله سبعون ذراعاً»; 2:187, Abu Hamza
// al-Thumali: «ألواح موسى عندنا، وعصا موسى عندنا»). A lamplit iwan in his house at night, open at the far end on the
// moonlit plain. al-Sadiq sits, drawn only by Holy.draw (who 'sadiq'); the Prophet and 'Ali are NOT drawn: the dictation
// and the hand are words in the caption. The vessels are closed forms only (the red jafr stays shut: «ولن يظهر»); the
// Mushaf is a wrapped codex in cloth, not gilded (gold is the Qur'an's colour on this site); the tablets and the staff are
// bare forms. The scroll's writing is abstract strokes, never letters; the cubit numbers on the rule are art for «سبعون».
// One camera in cubits (eye 3.4 cubits up, facing the arch), so the room, the plain and the scroll share one perspective.
//   -.05–.16 the room, all of it in lamplight; each name shows once as the first caption lists them; a slow push in
//   .17–.3 the red jafr lit     .3–.42 the white jafr     .42–.54 the Mushaf
//   .55–.585 the scroll: its cord comes off     .585–.8 it unrolls away over the threshold into the night, the rule
//            counting ١…٧٠ beside it; the camera follows the roll out under the sky; the count up to ٧٠ in the corner
//   .8–.815 held at «سبعون ذراعاً»     .815–.865 the camera comes back into the room: the whole length out through the arch
//   .87–1.05 the tablets and the staff lit; the scroll lies out to its far end
// Invented: the iwan (its arch, niches, beams, plaster, reed mat, threshold), the night, moon, stars, Uhud and the far
// houses on the horizon, the palms, ripples, shrubs and stones of the plain, the brass lampstand and its clay lamp, the dust
// in its light, his seat; the vessels' shapes, colours and places (a tall red leather case with a lid, a white leather case
// with a flap, a cloth-wrapped codex), the cord on the scroll, the scroll lying along the floor and out over the threshold,
// its width, rods and abstract lines, the rule and the count in the corner; the tablets (two square-cut slabs leaning on a
// low chest) and the staff (leaning by the wall), their shapes and places. The on-screen note says so.
const R = rng(186);
const E = 3.4, NEAR = .35, ZB = 8, XL = -3.4, XR = 3.4, YC = 7.4, Z0 = 4.6, SX0 = -.3, SX1 = .4, RULE = SX1 + .07;
const LAMP = [-1.25, 1.78, 5.7], SEAT = [1.75, 5.7], TAB = [-2.55, 5.25], STAFF = [-3.05, 6.05];
const VES = [
  { x: -2.0, z: 4.0, name: 'الجفر الأحمر', a: .175, b: .285, n: .035 },
  { x: -1.22, z: 4.1, name: 'الجفر الأبيض', a: .305, b: .395, n: .065 },
  { x: -.6, z: 3.85, name: 'مصحف فاطمة', a: .425, b: .515, n: .095 },
];
// the scroll's lines: per cubit three rows of word-strokes, right to left (abstract: no letters)
const WRIT = Array.from({ length: 70 }, () => Array.from({ length: 3 }, () => {
  const w = []; let x = SX1 - .06;
  while (x > SX0 + .1) { const l = .04 + R() * .12; w.push([x, Math.max(SX0 + .06, x - l), R() * TAU, R()]); x -= l + .022 + R() * .03; }
  return w;
}));
const STONES = Array.from({ length: 260 }, () => ({ x: (R() - .5) * 64, z: 8.8 + R() ** 1.35 * 160, r: .04 + R() * .13, k: R() }));
const GROVE = [[-9, 22], [11, 34], [-16, 58], [7, 80], [-6, 104], [18, 120]]; // palms stand in groves, not in rows
const PALMS = GROVE.flatMap(([gx, gz]) => Array.from({ length: 4 }, () => ({ x: gx + (R() - .5) * 7, z: gz + (R() - .5) * 9, h: 9 + R() * 8, lean: (R() - .5) * .35, ph: R() * TAU, n: 11 + (R() * 4 | 0) }))).sort((a, b) => b.z - a.z);
const RIPPLES = Array.from({ length: 520 }, () => ({ x: (R() - .5) * 50, z: 8.8 + R() ** 1.2 * 110, w: .3 + R() * 1.1, c: (R() - .5) * .25 }));
const TUFTS = Array.from({ length: 70 }, () => ({ x: (R() - .5) * 40 + (R() > .5 ? 3 : -3), z: 9 + R() ** 1.3 * 90, r: .25 + R() * .35, ph: R() * TAU }));
const BEAMS = Array.from({ length: 13 }, (_, i) => -3 + i * .88);
const STARS = Array.from({ length: 190 }, () => [R(), R() ** 1.25, .5 + R() * .9, .15 + R() * .6, .5 + R() * 1.5, R() * TAU]);
const MOTES = Array.from({ length: 34 }, () => [R() * 2 - 1, R(), .4 + R(), R() * TAU]);
const RIDGE = Array.from({ length: 48 }, (_, i) => .5 + .5 * Math.sin(i * .41 + 1.3) * Math.sin(i * .17 + .4) + R() * .12);
// a value along p from keyframes [[p, v], …], smooth between them
const key = (K, p) => {
  if (p <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (p <= K[i][0]) return mix(K[i - 1][1], K[i][1], smooth((p - K[i - 1][0]) / (K[i][0] - K[i - 1][0])));
  return K[K.length - 1][1];
};
const CX = [[-.05, 0], [.17, 0], [.215, -.45], [.29, -.45], [.33, -.3], [.4, -.3], [.45, -.12], [.52, -.12], [.58, .05], [.8, .05], [.86, 0], [.9, -.42], [1.05, -.42]];
const bump = (p, a, b, w = .03) => seg(p, a, a + w) * (1 - seg(p, b, b + w));
const rgb = (c) => `rgb(${c.map(Math.round)})`;
const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const HAZE = [52, 63, 76];

// the camera: C.x, C.z move; the eye stays E cubits up and level, so the horizon and the sky never move
const C = { vx: 0, hz: 0, f: 1, x: 0, z: 0 };
const sc = (z) => C.f / (z - C.z);
const PX = (x, z) => C.vx + C.f * (x - C.x) / (z - C.z);
const PY = (y, z) => C.hz + C.f * (E - y) / (z - C.z);
function poly(g, pts) { g.beginPath(); pts.forEach(([x, y, z], i) => (i ? g.lineTo(PX(x, z), PY(y, z)) : g.moveTo(PX(x, z), PY(y, z)))); g.closePath(); }
function face(g, pts, col) { poly(g, pts); g.fillStyle = col; g.fill(); }
// the arch of the iwan at depth z (a pointed arch, x ±2, springing at 3.3, apex 5.4)
function arch(g, z) {
  const P = (x, y) => [PX(x, z), PY(y, z)];
  g.moveTo(...P(-2, 0)); g.lineTo(...P(-2, 3.3)); g.quadraticCurveTo(...P(-1.95, 4.75), ...P(0, 5.4));
  g.quadraticCurveTo(...P(1.95, 4.75), ...P(2, 3.3)); g.lineTo(...P(2, 0)); g.closePath();
}
// an upright leather case (the red jafr): a cylinder with a domed lid, a strap, a seam; lit 0..1
function caseCyl(g, x, z, r, h, lit, T) {
  const s = sc(z), cx = PX(x, z), rx = r * s, yb = PY(0, z), yt = PY(h, z);
  const ryb = (PY(0, z - r) - PY(0, z + r)) / 2, ryt = (PY(h, z - r) - PY(h, z + r)) / 2;
  const k = .3 + .7 * lit, dk = mixc([18, 7, 6], [58, 18, 14], k), md = mixc([52, 18, 14], [124, 38, 28], k), hi = mixc([84, 38, 30], [190, 92, 70], k);
  g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(cx + rx * .2, yb, rx * 1.5, ryb * 1.6, 0, 0, TAU); g.fill();
  let q = g.createLinearGradient(cx - rx, 0, cx + rx, 0); q.addColorStop(0, rgb(dk)); q.addColorStop(.55, rgb(md)); q.addColorStop(.86, rgb(hi)); q.addColorStop(1, rgb(md));
  g.beginPath(); g.moveTo(cx - rx, yt); g.lineTo(cx - rx, yb); g.ellipse(cx, yb, rx, ryb, 0, Math.PI, 0, true); g.lineTo(cx + rx, yt); g.ellipse(cx, yt, rx, ryt, 0, 0, Math.PI); g.closePath();
  g.fillStyle = q; g.fill();
  // the lid: a dome over the top, its rim a darker band
  const lh = r * .9 * s;
  g.beginPath(); g.ellipse(cx, yt, rx * 1.04, ryt * 1.1, 0, 0, TAU); g.fillStyle = rgb(mixc(dk, [0, 0, 0], .3)); g.fill();
  g.beginPath(); g.moveTo(cx - rx * 1.02, yt); g.bezierCurveTo(cx - rx * 1.02, yt - lh * .8, cx - rx * .5, yt - lh * 1.05, cx, yt - lh * 1.05); g.bezierCurveTo(cx + rx * .5, yt - lh * 1.05, cx + rx * 1.02, yt - lh * .8, cx + rx * 1.02, yt);
  g.ellipse(cx, yt, rx * 1.02, ryt, 0, 0, Math.PI); g.closePath();
  q = g.createRadialGradient(cx + rx * .35, yt - lh * .7, 0, cx, yt - lh * .3, rx * 1.3); q.addColorStop(0, rgb(hi)); q.addColorStop(1, rgb(dk));
  g.fillStyle = q; g.fill();
  g.strokeStyle = rgb(mixc(dk, [0, 0, 0], .2)); g.lineWidth = Math.max(1, s * .03); // a carrying loop
  g.beginPath(); g.moveTo(cx - rx * .55, yt - lh * .75); g.bezierCurveTo(cx - rx * .55, yt - lh * 1.9, cx + rx * .55, yt - lh * 1.9, cx + rx * .55, yt - lh * .75); g.stroke();
  // the straps and the seam
  g.strokeStyle = rgb(mixc(dk, [0, 0, 0], .45)); g.lineWidth = Math.max(1, s * .035);
  for (const f of [.3, .7]) { const y = mix(yb, yt, f), ry = mix(ryb, ryt, f); g.beginPath(); g.ellipse(cx, y, rx, ry, 0, 0, Math.PI); g.stroke(); }
  if (s > 50) { g.setLineDash([s * .02, s * .025]); g.lineWidth = Math.max(.6, s * .008); g.strokeStyle = rgb(mixc(hi, [255, 220, 190], .2)); g.beginPath(); g.moveTo(cx + rx * .35, yb + ryb * .9); g.lineTo(cx + rx * .35, yt + ryt * .9); g.stroke(); g.setLineDash([]); }
  return [cx, yt - lh];
}
// a soft-edged leather box (the white jafr; the Mushaf's wrapped codex): faces from the camera, a flap or a knot on top
function lbox(g, x, z, w, h, d, cols, lit, kind, T) {
  const [dk, md, hi] = cols.map((c) => mixc(c[0], c[1], .3 + .7 * lit)), x0 = x - w / 2, x1 = x + w / 2, z1 = z + d;
  const s = sc(z);
  g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(PX(x, z + d / 2), PY(0, z + d / 2), w * s * .75, d * s * .55, 0, 0, TAU); g.fill();
  g.lineJoin = 'round'; g.lineWidth = Math.max(1, s * .03);
  if (C.x > x1) { face(g, [[x1, 0, z], [x1, h, z], [x1, h, z1], [x1, 0, z1]], rgb(hi)); g.strokeStyle = rgb(hi); g.stroke(); }
  else if (C.x < x0) { face(g, [[x0, 0, z], [x0, h, z], [x0, h, z1], [x0, 0, z1]], rgb(dk)); g.strokeStyle = rgb(dk); g.stroke(); }
  face(g, [[x0, h, z], [x1, h, z], [x1, h, z1], [x0, h, z1]], rgb(hi)); g.strokeStyle = rgb(hi); g.stroke();
  poly(g, [[x0, 0, z], [x1, 0, z], [x1, h, z], [x0, h, z]]);
  const q = g.createLinearGradient(PX(x0, z), 0, PX(x1, z), 0); q.addColorStop(0, rgb(dk)); q.addColorStop(.6, rgb(md)); q.addColorStop(1, rgb(mixc(md, hi, .5)));
  g.fillStyle = q; g.fill(); g.strokeStyle = rgb(md); g.stroke();
  const ink = rgb(mixc(dk, [0, 0, 0], .35));
  if (kind === 'flap') { // a flap over the front, and a strap around
    g.beginPath(); g.moveTo(PX(x0, z), PY(h, z)); g.lineTo(PX(x1, z), PY(h, z)); g.lineTo(PX(x1 - w * .06, z), PY(h * .55, z)); g.quadraticCurveTo(PX(x, z), PY(h * .32, z), PX(x0 + w * .06, z), PY(h * .55, z)); g.closePath();
    g.fillStyle = rgb(mixc(md, hi, .35)); g.fill(); g.strokeStyle = ink; g.lineWidth = Math.max(.8, s * .012); g.stroke();
    g.fillStyle = ink; g.beginPath(); g.arc(PX(x, z), PY(h * .4, z), Math.max(1.2, s * .022), 0, TAU); g.fill();
    g.lineWidth = Math.max(1, s * .03); g.beginPath(); g.moveTo(PX(x + w * .3, z), PY(0, z)); g.lineTo(PX(x + w * .3, z), PY(h, z)); g.lineTo(PX(x + w * .3, z1), PY(h, z1)); g.stroke();
  } else if (kind === 'cloth') { // cloth: folds across the top and a knot
    g.strokeStyle = ink; g.lineWidth = Math.max(.7, s * .012);
    for (const f of [.25, .5, .75]) { g.beginPath(); g.moveTo(PX(x0 + w * .1, z + d * f), PY(h, z + d * f)); g.quadraticCurveTo(PX(x, z + d * (f - .12)), PY(h, z + d * f), PX(x, z + d * .5), PY(h, z + d * .5)); g.stroke(); }
    const kx = PX(x, z + d * .5), ky = PY(h, z + d * .5), kr = s * .07;
    g.fillStyle = rgb(md); for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(kx + sd * kr * 1.1, ky - kr * .45, kr * 1.15, kr * .55, sd * -.5, 0, TAU); g.fill(); g.strokeStyle = ink; g.stroke(); }
    g.beginPath(); g.arc(kx, ky - kr * .3, kr * .55, 0, TAU); g.fillStyle = rgb(hi); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(PX(x0 + w * .02, z), PY(h * .5, z)); g.quadraticCurveTo(PX(x, z), PY(h * .62, z), PX(x1 - w * .02, z), PY(h * .45, z)); g.stroke(); // the cloth's fold over the front
  }
  return [PX(x, z + d / 2), PY(h, z + d / 2) - s * .1];
}
// the two tablets of stone: square-cut slabs, bare, leaning back against a low wooden chest
function tablets(g, x, z, lit, T) {
  const k = .22 + .78 * lit, w = .48, h = .9, th = .15, lean = .24, hy = Math.sqrt(h * h - lean * lean);
  lbox(g, x - .1, z + .38, 1.4, .58, .55, [[[16, 11, 8], [50, 34, 22]], [[28, 19, 12], [86, 58, 36]], [[42, 29, 18], [122, 84, 52]]], .3 + .45 * lit, 'none', T);
  const stone = mixc([22, 25, 24], [104, 114, 106], k), lite = mixc([34, 38, 36], [160, 168, 154], k), dark = mixc([8, 9, 9], [48, 54, 50], k);
  let top = null;
  [[.08, .2], [-.22, -.02]].forEach(([dx, dz]) => { // one behind the other, offset
    const x0 = x + dx - w / 2, x1 = x + dx + w / 2, zb = z + dz, zt = zb + lean;
    if (C.x > x1) face(g, [[x1, 0, zb], [x1, hy, zt], [x1, hy - .03, zt + th], [x1, 0, zb + th]], rgb(dark));
    face(g, [[x0, hy, zt], [x1, hy, zt], [x1, hy - .03, zt + th], [x0, hy - .03, zt + th]], rgb(lite)); // the top edge
    poly(g, [[x0, 0, zb], [x1, 0, zb], [x1, hy, zt], [x0, hy, zt]]);
    const q = g.createLinearGradient(PX(x0, zb), 0, PX(x1, zb), 0); q.addColorStop(0, rgb(mixc(stone, lite, .4))); q.addColorStop(.7, rgb(stone)); q.addColorStop(1, rgb(mixc(stone, dark, .5)));
    g.fillStyle = q; g.fill(); g.strokeStyle = rgb(dark); g.lineWidth = Math.max(.8, sc(zb) * .01); g.stroke();
    const sR = rng(Math.round(dx * 100) + 50), ss = sc(zb); // the stone's grain; nothing written on it
    g.fillStyle = `rgba(0,0,0,${(.18).toFixed(3)})`;
    for (let i = 0; i < 26; i++) { const u = sR(), v = sR(), r = ss * (.006 + sR() * .012); g.beginPath(); g.arc(mix(PX(x0 + .04, zb + lean * v), PX(x1 - .04, zb + lean * v), u), PY(hy * v, zb + lean * v), r, 0, TAU); g.fill(); }
    top = [PX(x + dx, zt), PY(hy, zt)];
  });
  return top;
}
// the staff, leaning against the wall
function staff(g, x, z, lit) {
  const s = sc(z + .2), k = .25 + .75 * lit;
  const x0 = PX(x + .25, z), y0 = PY(0, z), x1 = PX(x - .3, z + .3), y1 = PY(3.7, z + .3);
  g.strokeStyle = rgb(mixc([20, 14, 9], [104, 72, 44], k)); g.lineWidth = Math.max(1.2, s * .07);
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mix(x0, x1, .5) + s * .03, mix(y0, y1, .5), x1, y1); g.quadraticCurveTo(x1 - s * .02, y1 - s * .22, x1 + s * .1, y1 - s * .2); g.stroke();
  g.strokeStyle = rgb(mixc([40, 30, 20], [170, 130, 84], k)); g.lineWidth = Math.max(.6, s * .022);
  g.beginPath(); g.moveTo(x0 + s * .02, y0); g.quadraticCurveTo(mix(x0, x1, .5) + s * .045, mix(y0, y1, .5), x1 + s * .015, y1); g.stroke();
  return [x1, y1];
}
// a date palm on the plain: a ringed trunk and a crown of drooping fronds, darkening into the haze with distance;
// the moon is ahead and to the right, so a faint rim runs down the trunk's right side
function palm(g, pm, T) {
  const zr = pm.z - C.z; if (zr < NEAR + 1.5) return;
  const s = sc(pm.z), H = pm.h * s; if (H < 3) return;
  const fog = 1 - Math.exp(-zr / 75), col = rgb(mixc([9, 11, 14], HAZE, fog * .85)), a = c01((zr - NEAR - 1.5) / 3);
  const bx = PX(pm.x, pm.z), by = PY(0, pm.z), tx = bx + pm.lean * H, ty = by - H, mx = bx + pm.lean * H * .15, my = by - H * .55;
  if (tx < -H * .6 || tx > C.vx * 3 + H) return;
  g.globalAlpha = a;
  const w0 = s * .2, w1 = s * .13;
  g.beginPath(); g.moveTo(bx - w0, by); g.quadraticCurveTo(mx - w0 * .8, my, tx - w1, ty); g.lineTo(tx + w1, ty); g.quadraticCurveTo(mx + w0 * .8, my, bx + w0, by); g.closePath();
  g.fillStyle = col; g.fill();
  if (s * .2 > 1.2) {
    g.strokeStyle = `rgba(140,160,190,${(.22 * (1 - fog)).toFixed(3)})`; g.lineWidth = Math.max(.6, s * .03);
    g.beginPath(); g.moveTo(bx + w0 * .8, by); g.quadraticCurveTo(mx + w0 * .7, my, tx + w1 * .8, ty); g.stroke();
    if (s > 8) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.5, s * .02); g.beginPath(); for (let i = 1; i < 18; i++) { const u = i / 18, xx = mix(bx, tx, u) + pm.lean * H * .15 * Math.sin(u * Math.PI), yy = mix(by, ty, u), ww = mix(w0, w1, u); g.moveTo(xx - ww, yy); g.lineTo(xx + ww, yy + s * .03); } g.stroke(); }
  }
  g.fillStyle = col;
  for (let i = 0; i < pm.n; i++) { // the fronds: tapered leaves arching out and down
    const side = i % 2 ? 1 : -1, j = (i >> 1) / (pm.n >> 1), a0 = side * (.25 + j * 1.35) + Math.sin(T * .6 + pm.ph + i) * .04;
    const L = s * (2.6 + (i % 3) * .5), dx = Math.sin(a0) * L, up = Math.cos(a0) * L * .55;
    const ex = tx + dx, ey = ty - up + L * .45 * j * j + L * .12, cx = tx + dx * .55, cy = ty - up * 1.25 - L * .1, wd = s * .22;
    g.beginPath(); g.moveTo(tx, ty - wd * .3); g.quadraticCurveTo(cx, cy - wd, ex, ey); g.quadraticCurveTo(cx, cy + wd * .6, tx, ty + wd * .3); g.fill();
  }
  g.beginPath(); g.ellipse(tx, ty, s * .3, s * .22, 0, 0, TAU); g.fill();
  g.globalAlpha = 1;
}
function label(g, txt, x, y, px, a, rgbc = '236,226,204') {
  if (a <= .01) return;
  const s = enTr(txt);
  g.font = `600 ${px.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.direction = enDir();
  const xx = enFit(g, s, x);
  g.fillStyle = `rgba(0,0,0,${(.6 * a).toFixed(3)})`; g.fillText(s, xx + 1, y + 1.5);
  g.fillStyle = `rgba(${rgbc},${a.toFixed(3)})`; g.fillText(s, xx, y);
}

S.dhira = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.suruj && S.suruj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 2 || H < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, { glow } = Fk, T = reduced && t === 0 ? 1.3 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const M = Math.min(W, H, innerHeight);
    const Hv = Math.min(H, innerHeight || H), oy = (H - Hv) / 2; // a still page stacks the captions in a tall stage: keep the room screen-sized, centred
    C.vx = wide ? W * .34 : W * .5; C.hz = oy + Hv * (wide ? .4 : .58); C.f = wide ? Hv * .56 : Hv * .4 * 3 / E;
    const moon = [C.vx + (wide ? W * .05 : W * .12), C.hz - (wide ? Hv * .1 : Hv * .07), wide ? Hv * .016 : W * .028];
    // ----- per size: the night sky, Uhud on the horizon, the plain -----
    const k2 = `${cv.width}x${cv.height}`;
    if (st.key !== k2) {
      st.key = k2;
      const c = Fk.mk(cv.width, cv.height), q = c.getContext('2d'); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, C.hz); gr.addColorStop(0, '#03050a'); gr.addColorStop(.55, '#0a1222'); gr.addColorStop(.88, '#1c2a3b'); gr.addColorStop(1, '#34404d');
      q.fillStyle = gr; q.fillRect(0, 0, W, C.hz + 1);
      const r2 = rng(70);
      q.save(); q.translate(C.vx - W * .2, C.hz * .35); q.rotate(-.5); // a faint band of stars
      gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(150,170,190,.07)'); gr.addColorStop(1, 'rgba(150,170,190,0)');
      q.save(); q.scale(W * .8, C.hz * .14); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
      for (let i = 0; i < 700; i++) { q.fillStyle = `rgba(220,230,240,${(.04 + r2() * .18).toFixed(3)})`; q.fillRect((r2() - .5) * W * 1.4, (r2() + r2() + r2() - 1.5) * C.hz * .1, .8, .8); }
      q.restore();
      // the moon and its halo
      const [mx, my, mr] = moon;
      q.globalCompositeOperation = 'lighter'; glow(q, mx, my, mr * 9, '150,175,205', .22); glow(q, mx, my, mr * 3, '210,220,235', .25); q.globalCompositeOperation = 'source-over';
      q.fillStyle = '#ece9db'; q.beginPath(); q.arc(mx, my, mr, 0, TAU); q.fill();
      q.fillStyle = 'rgba(160,160,150,.25)'; q.beginPath(); q.arc(mx - mr * .3, my - mr * .2, mr * .28, 0, TAU); q.arc(mx + mr * .25, my + mr * .3, mr * .2, 0, TAU); q.fill();
      // the horizon's haze, Uhud and a far line of palms and houses
      q.globalCompositeOperation = 'lighter'; q.save(); q.translate(C.vx, C.hz); q.scale(1, .12); glow(q, 0, 0, W * .9, '90,110,130', .35); q.restore(); q.globalCompositeOperation = 'source-over';
      const rh = wide ? Hv * .05 : Hv * .035, rx0 = C.vx - W * 1.1, rw = W * 1.6;
      q.fillStyle = '#1a222d'; q.beginPath(); q.moveTo(rx0, C.hz + 1);
      RIDGE.forEach((v, i) => q.lineTo(rx0 + rw * i / (RIDGE.length - 1), C.hz - rh * v * (.4 + .6 * Math.sin(Math.PI * i / (RIDGE.length - 1)))));
      q.lineTo(rx0 + rw, C.hz + 1); q.fill();
      for (const [amp, fr, ph, col, rim] of [[.022, 7, 1.3, '#202a35', 'rgba(150,170,195,.22)'], [.012, 13, 4.1, '#252f3a', 'rgba(150,170,195,.16)']]) {
        const dy = (x) => C.hz - Hv * amp * (.55 + .45 * Math.sin(x / W * fr + ph) * Math.sin(x / W * fr * .37 + ph * 2));
        q.beginPath(); q.moveTo(0, C.hz + 1); for (let x = 0; x <= W; x += 6) q.lineTo(x, dy(x)); q.lineTo(W, C.hz + 1); q.fillStyle = col; q.fill();
        q.beginPath(); for (let x = 0; x <= W; x += 6) (x ? q.lineTo(x, dy(x)) : q.moveTo(x, dy(x))); q.strokeStyle = rim; q.lineWidth = 1; q.stroke();
      }
      q.fillStyle = '#141a22';
      for (let i = 0; i < 70; i++) {
        const x = (r2() - .2) * W * 1.2, ph = Hv * (wide ? .012 : .009) * (.6 + r2() * .6);
        if (r2() < .55) { q.fillRect(x, C.hz - ph * .5, ph * (1 + r2()), ph * .5 + 1); continue; } // a low house
        q.fillRect(x, C.hz - ph * 1.6, 1, ph * 1.6); q.beginPath(); q.ellipse(x, C.hz - ph * 1.6, ph * .55, ph * .22, 0, 0, TAU); q.fill(); // a palm
      }
      gr = q.createLinearGradient(0, C.hz, 0, H); gr.addColorStop(0, '#2c3540'); gr.addColorStop(.18, '#1a2028'); gr.addColorStop(1, '#090b0e');
      q.fillStyle = gr; q.fillRect(0, C.hz, W, H - C.hz);
      q.globalCompositeOperation = 'lighter'; q.save(); q.translate(mx, C.hz + Hv * .02); q.scale(1, .1); glow(q, 0, 0, W * .35, '120,140,165', .3); q.restore(); q.globalCompositeOperation = 'source-over'; // the moon on the plain
      st.sky = c;
    }
    // ----- the camera along p -----
    const n = 70 * ease.io(seg(p, .585, .8)), rollZ = Z0 + n, back = ease.io(seg(p, .815, .865));
    C.x = key(CX, p);
    C.z = p < .585 ? mix(-.7, 0, ease.io(seg(p, -.05, .56))) : p < .815 ? Math.max(0, rollZ - 6.2) : back < 1 ? mix(Z0 + 70 - 6.2, 0, back) : mix(0, .45, seg(p, .865, 1.05));
    const zn = C.z + NEAR, inRoom = ZB > zn + .05;
    const lf = .88 + .12 * Math.sin(T * 6.3) * Math.sin(T * 3.1 + 1);
    const tabLit = seg(p, .875, .92), rollLit = bump(p, .55, .82) * .8 + bump(p, .125, .155, .015) * .5;
    const vLit = VES.map((v) => Math.max(bump(p, v.a, v.b), .55 * bump(p, v.n + .004, v.n + .022, .008)));
    // ----- the sky and the plain -----
    g.drawImage(st.sky, 0, 0, W, H);
    for (const [sx, sy, sr, sa, sw, sp] of STARS) {
      const y = sy * C.hz * .78; if (Math.hypot(sx * W - moon[0], y - moon[1]) < moon[2] * 4) continue;
      g.fillStyle = `rgba(232,236,244,${(sa * (.6 + .4 * Math.sin(T * sw + sp))).toFixed(3)})`; g.fillRect(sx * W, y, sr, sr);
    }
    g.lineCap = 'round';
    for (const rp of RIPPLES) { // wind ripples in the sand, their crests catching the moon
      const zr = rp.z - C.z; if (zr < NEAR + .3) continue;
      const s = sc(rp.z); if (s * rp.w < 5 || s * rp.w > 150) continue;
      const fog = 1 - Math.exp(-zr / 55), x0 = PX(rp.x - rp.w / 2, rp.z), x1 = PX(rp.x + rp.w / 2, rp.z), y = PY(0, rp.z); if (x1 < 0 || x0 > W || y > H + 4) continue;
      const yc = PY(0, rp.z + rp.c);
      g.strokeStyle = `rgba(150,168,190,${(.1 * (1 - fog)).toFixed(3)})`; g.lineWidth = Math.max(.6, s * .02);
      g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, yc, x1, y); g.stroke();
      g.strokeStyle = `rgba(0,0,0,${(.16 * (1 - fog)).toFixed(3)})`; g.beginPath(); g.moveTo(x0, y + s * .03); g.quadraticCurveTo((x0 + x1) / 2, yc + s * .03, x1, y + s * .03); g.stroke();
    }
    for (const tf of TUFTS) { // low desert shrubs
      const zr = tf.z - C.z; if (zr < NEAR + .5) continue;
      const s = sc(tf.z), r = tf.r * s; if (r < 1) continue;
      const X = PX(tf.x, tf.z), Y = PY(0, tf.z); if (X < -r || X > W + r || Y > H + r) continue;
      const fog = 1 - Math.exp(-zr / 55);
      g.strokeStyle = rgb(mixc([12, 14, 12], HAZE, fog * .8)); g.lineWidth = Math.max(.6, s * .03); g.beginPath();
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .3 + Math.sin(T * .9 + tf.ph + i) * .04; g.moveTo(X + (i - 4) * r * .08, Y); g.quadraticCurveTo(X + Math.cos(a) * r * .5, Y + Math.sin(a) * r * .7, X + Math.cos(a) * r, Y + Math.sin(a) * r * (.9 - Math.abs(i - 4) * .1)); }
      g.stroke();
    }
    for (const sn of STONES) {
      const zr = sn.z - C.z; if (zr < NEAR + .3) continue;
      const s = sc(sn.z), rx = sn.r * s; if (rx < .5) continue;
      const X = PX(sn.x, sn.z), Y = PY(0, sn.z); if (X < -rx || X > W + rx || Y > H + rx) continue;
      const fog = 1 - Math.exp(-zr / 55);
      g.fillStyle = rgb(mixc([8, 9, 11], HAZE, fog * .8)); g.beginPath(); g.ellipse(X, Y, rx, rx * .42, 0, Math.PI, TAU); g.ellipse(X, Y, rx, rx * .2, 0, 0, Math.PI); g.fill();
      if (rx > 1.5) { g.fillStyle = `rgba(150,170,195,${(.25 * (1 - fog)).toFixed(3)})`; g.beginPath(); g.ellipse(X - rx * .15, Y - rx * .3, rx * .55, rx * .12, 0, 0, TAU); g.fill(); }
    }
    for (const pm of PALMS) palm(g, pm, T);
    // ----- the iwan: its back wall with the arch, the reveal, the side walls, ceiling and beams, the floor, the mat -----
    if (inRoom) {
      const za = Math.max(-3, zn);
      g.beginPath(); arch(g, ZB); arch(g, ZB + .7); g.fillStyle = '#2c241d'; g.fill('evenodd'); // the arch's thickness
      g.beginPath(); g.moveTo(PX(XL, ZB), PY(0, ZB)); g.lineTo(PX(XL, ZB), PY(YC, ZB)); g.lineTo(PX(XR, ZB), PY(YC, ZB)); g.lineTo(PX(XR, ZB), PY(0, ZB)); g.closePath(); arch(g, ZB);
      g.fillStyle = '#231c16'; g.fill('evenodd');
      g.strokeStyle = 'rgba(205,170,120,.12)'; g.lineWidth = 1.2; g.beginPath(); arch(g, ZB); g.stroke();
      for (const nx of [-2.75, 2.75]) { // two small niches in the back wall
        const P = (x, y) => [PX(nx + x, ZB), PY(y, ZB)];
        g.beginPath(); g.moveTo(...P(-.32, 2.2)); g.lineTo(...P(-.32, 3.3)); g.quadraticCurveTo(...P(-.32, 3.85), ...P(0, 3.95)); g.quadraticCurveTo(...P(.32, 3.85), ...P(.32, 3.3)); g.lineTo(...P(.32, 2.2)); g.closePath();
        g.fillStyle = '#120e0b'; g.fill(); g.strokeStyle = 'rgba(205,170,120,.1)'; g.stroke();
        g.fillStyle = '#2a221b'; g.fillRect(P(-.36, 0)[0], P(0, 2.2)[1], P(.36, 0)[0] - P(-.36, 0)[0], Math.max(1.5, sc(ZB) * .06));
      }
      let q = g.createLinearGradient(PX(XL, za), 0, PX(XL, ZB), 0); q.addColorStop(0, '#2e261e'); q.addColorStop(1, '#1f1914');
      face(g, [[XL, 0, za], [XL, YC, za], [XL, YC, ZB], [XL, 0, ZB]], q);
      face(g, [[XL, 0, za], [XL, 1.25, za], [XL, 1.25, ZB], [XL, 0, ZB]], 'rgba(0,0,0,.18)'); // the dado
      q = g.createLinearGradient(PX(XR, za), 0, PX(XR, ZB), 0); q.addColorStop(0, '#2a231b'); q.addColorStop(1, '#1d1813');
      face(g, [[XR, 0, za], [XR, YC, za], [XR, YC, ZB], [XR, 0, ZB]], q);
      face(g, [[XR, 0, za], [XR, 1.25, za], [XR, 1.25, ZB], [XR, 0, ZB]], 'rgba(0,0,0,.18)');
      face(g, [[XL, YC, za], [XR, YC, za], [XR, YC, ZB], [XL, YC, ZB]], '#16120e');
      for (const bz of BEAMS) {
        if (bz < za || bz > ZB - .3) continue;
        face(g, [[XL, YC - .3, bz], [XR, YC - .3, bz], [XR, YC - .3, bz + .32], [XL, YC - .3, bz + .32]], '#2b2118');
        face(g, [[XL, YC - .3, bz], [XR, YC - .3, bz], [XR, YC, bz], [XL, YC, bz]], '#0e0b08');
      }
      q = g.createLinearGradient(0, PY(0, ZB), 0, H); q.addColorStop(0, '#1d1813'); q.addColorStop(1, '#120f0c');
      face(g, [[XL, 0, za], [XR, 0, za], [XR, 0, ZB], [XL, 0, ZB]], q);
      face(g, [[-2.05, 0, ZB - .14], [2.05, 0, ZB - .14], [2.05, 0, ZB + .7], [-2.05, 0, ZB + .7]], '#2a221b'); // the threshold
      // the reed mat
      const m0 = Math.max(3.1, za), m1 = 7.2;
      if (m1 > m0) {
        face(g, [[-2.7, 0, m0], [2.95, 0, m0], [2.95, 0, m1], [-2.7, 0, m1]], '#3a2f1f');
        g.strokeStyle = 'rgba(16,11,6,.4)'; g.lineWidth = .8; g.beginPath();
        for (let x = -2.62; x < 2.92; x += .11) { g.moveTo(PX(x, m0), PY(0, m0)); g.lineTo(PX(x, m1), PY(0, m1)); }
        g.stroke();
        g.strokeStyle = 'rgba(16,11,6,.55)'; g.lineWidth = 1.4; g.beginPath();
        for (let z = Math.ceil(m0 / .6) * .6; z < m1; z += .6) { g.moveTo(PX(-2.7, z), PY(0, z)); g.lineTo(PX(2.95, z), PY(0, z)); }
        g.stroke();
        g.strokeStyle = '#21190f'; g.lineWidth = Math.max(1.5, sc(m1) * .06); poly(g, [[-2.7, 0, m0], [2.95, 0, m0], [2.95, 0, m1], [-2.7, 0, m1]]); g.stroke();
      }
      g.save(); g.beginPath(); g.rect(0, 0, W, H); arch(g, ZB); g.clip('evenodd'); // the plaster's grain
      st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
      g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      // the moonlight through the arch onto the floor
      g.globalCompositeOperation = 'lighter';
      poly(g, [[-2, 0, ZB], [2, 0, ZB], [2.5, 0, Math.max(za, 5.6)], [-1.4, 0, Math.max(za, 5.6)]]);
      q = g.createLinearGradient(0, PY(0, ZB), 0, PY(0, Math.max(za, 5.6))); q.addColorStop(0, 'rgba(120,140,170,.16)'); q.addColorStop(1, 'rgba(120,140,170,0)');
      g.fillStyle = q; g.fill();
      // the lamp's light on the walls, ceiling and floor (not through the arch)
      g.save(); g.beginPath(); g.rect(0, 0, W, H); arch(g, ZB); g.clip('evenodd');
      if (LAMP[2] - C.z > NEAR) {
        const ls = sc(LAMP[2]), lx = PX(LAMP[0], LAMP[2]), ly = PY(LAMP[1], LAMP[2]);
        glow(g, lx, ly, ls * 11, '200,120,60', .3 * lf);
        glow(g, lx, ly, ls * 6, '240,160,90', .45 * lf);
        g.save(); g.translate(lx, PY(0, LAMP[2])); g.scale(1, .32); glow(g, 0, 0, ls * 6, '240,170,100', .55 * lf); g.restore();
      }
      g.restore();
      g.globalCompositeOperation = 'source-over';
    }
    // ----- the tablets and the staff (dim until the last caption) -----
    const objA = (z) => c01((z - C.z - .9) / 1.1);
    let tp = null, sp = null;
    if (objA(TAB[1]) > 0) {
      g.globalAlpha = objA(TAB[1]);
      sp = staff(g, STAFF[0], STAFF[1], tabLit);
      tp = tablets(g, TAB[0], TAB[1], tabLit, T);
      g.globalAlpha = 1;
      if (tabLit > 0) { g.globalCompositeOperation = 'lighter'; glow(g, tp[0], tp[1] + sc(TAB[1]) * .5, sc(TAB[1]) * 1.6, '231,170,100', .3 * tabLit * lf); g.globalCompositeOperation = 'source-over'; }
    }
    // ----- the scroll: the sheet lies from its first rod to the roll, the rule beside it counting the cubits -----
    {
      const za = Math.max(Z0, zn);
      if (rollZ > za) {
        for (let k = Math.floor(za - Z0); k < Math.ceil(n); k++) {
          const z0 = Math.max(za, Z0 + k), z1 = Math.min(rollZ, Z0 + k + 1.03); if (z1 <= z0) continue;
          const zm = (z0 + z1) / 2, zr = zm - C.z, fog = 1 - Math.exp(-zr / 60);
          const lamp = c01(1 - Math.abs(zm - 5.4) / 4.5), base = zm < ZB ? mixc([150, 132, 100], [214, 192, 148], lamp * lf) : [150, 152, 146];
          face(g, [[SX0, 0, z0], [SX1, 0, z0], [SX1, 0, z1], [SX0, 0, z1]], rgb(mixc(base, HAZE, fog * .9)));
        }
        g.strokeStyle = 'rgba(20,14,8,.35)'; g.lineWidth = 1; poly(g, [[SX0, 0, za], [SX1, 0, za], [SX1, 0, rollZ], [SX0, 0, rollZ]]); g.stroke();
        // the lines on it: abstract strokes, never letters
        g.lineCap = 'round';
        for (let k = Math.floor(za - Z0); k < Math.ceil(n); k++) {
          for (let j = 0; j < 3; j++) {
            const z = Z0 + k + .18 + j * .3; if (z < za + .02 || z > rollZ - .06) continue;
            const s = sc(z); if (s < 9) continue;
            const a = Math.min(.6, (s - 9) / 30) * (1 - Math.exp(-(z - C.z) / 60) * .6);
            g.strokeStyle = `rgba(48,32,20,${a.toFixed(3)})`; g.lineWidth = Math.max(.5, s * .011);
            g.beginPath();
            for (const [x0, x1, ph, u] of WRIT[k][j]) {
              const xm = (x0 + x1) / 2, amp = .022 + u * .02;
              g.moveTo(PX(x0, z), PY(0, z)); g.bezierCurveTo(PX(mix(x0, xm, .6), z - amp), PY(0, z - amp), PX(mix(xm, x1, .4), z + amp * Math.sin(ph)), PY(0, z + amp * Math.sin(ph)), PX(x1, z), PY(0, z));
              if (u > .62 && s > 26) { const dx = mix(x0, x1, u - .3); g.moveTo(PX(dx, z - .06), PY(0, z - .06)); g.lineTo(PX(dx - .012, z - .075), PY(0, z - .075)); }
            }
            g.stroke();
          }
        }
        // the first rod
        if (Z0 - C.z > NEAR && n > .02) { g.strokeStyle = '#4a3020'; g.lineWidth = Math.max(1.5, sc(Z0) * .06); g.beginPath(); g.moveTo(PX(SX0 - .06, Z0), PY(.03, Z0)); g.lineTo(PX(SX1 + .06, Z0), PY(.03, Z0)); g.stroke(); }
        // the rule
        if (n > .02) {
          face(g, [[RULE, 0, za], [RULE + .025, 0, za], [RULE + .025, 0, rollZ], [RULE, 0, rollZ]], 'rgba(147,212,204,.7)');
          g.textAlign = 'center'; g.direction = 'ltr';
          let lastY = Infinity;
          for (let k = 1; k <= Math.floor(n + 1e-6); k++) {
            const z = Z0 + k; if (z < za + .05) continue;
            const s = sc(z), maj = k % 10 === 0, a = c01((n - k + .4) * 2.5);
            g.strokeStyle = `rgba(147,212,204,${(.85 * a).toFixed(3)})`; g.lineWidth = Math.max(.8, s * (maj ? .016 : .01));
            g.beginPath(); g.moveTo(PX(RULE, z), PY(0, z)); g.lineTo(PX(RULE + (maj ? .3 : .16), z), PY(0, z)); g.stroke();
            const fs = Math.min(wide ? 30 : 22, s * .3);
            const ly = PY(0, z) + fs * .35, gap = lastY - ly;
            if ((fs >= 11 || (maj && fs >= 6.5)) && gap > Math.max(fs, 9) * 1.2) {
              lastY = ly;
              g.font = `600 ${Math.max(fs, maj ? 8 : 0).toFixed(1)}px ${FONT.kufi}`;
              g.fillStyle = `rgba(0,0,0,${(.5 * a).toFixed(3)})`; g.fillText(enNum(k), PX(RULE + .48, z) + 1, PY(0, z) + fs * .35 + 1);
              g.fillStyle = `rgba(165,222,214,${a.toFixed(3)})`; g.fillText(enNum(k), PX(RULE + .48, z), PY(0, z) + fs * .35);
            }
          }
        }
      }
      // the roll: thick at first, thinner as it unrolls, at the end only its rod
      if (rollZ - C.z > NEAR) {
        const rr = .065 + .15 * Math.sqrt(Math.max(0, 1 - n / 70)), s = sc(rollZ), yc = PY(rr, rollZ), hh = rr * s * 1.05;
        const xa = PX(SX0 - .03, rollZ), xb = PX(SX1 + .03, rollZ), lit = .45 + .55 * Math.max(rollLit, rollZ < ZB ? .4 : 0);
        g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse((xa + xb) / 2, PY(0, rollZ) + hh * .1, (xb - xa) * .56, hh * .45, 0, 0, TAU); g.fill();
        const q = g.createLinearGradient(0, yc - hh, 0, yc + hh);
        const pc = rollZ < ZB ? [222, 200, 156] : [168, 170, 160];
        q.addColorStop(0, rgb(mixc([40, 34, 26], pc, lit))); q.addColorStop(.35, rgb(mixc([30, 25, 18], mixc(pc, [255, 245, 220], .3), lit))); q.addColorStop(1, rgb(mixc([14, 11, 8], mixc(pc, [60, 50, 36], .6), lit)));
        g.fillStyle = q; g.beginPath(); g.moveTo(xa, yc - hh); g.lineTo(xb, yc - hh); g.ellipse(xb, yc, hh * .35, hh, 0, -Math.PI / 2, Math.PI / 2); g.lineTo(xa, yc + hh); g.ellipse(xa, yc, hh * .35, hh, 0, Math.PI / 2, Math.PI * 1.5); g.fill();
        g.strokeStyle = 'rgba(60,40,24,.5)'; g.lineWidth = Math.max(.6, s * .008); g.beginPath(); g.ellipse(xa, yc, hh * .3, hh * .85, 0, 0, TAU); g.ellipse(xa, yc, hh * .15, hh * .45, 0, 0, TAU); g.stroke();
        g.fillStyle = '#3c2618'; for (const [xx, sd] of [[PX(SX0 - .08, rollZ), -1], [PX(SX1 + .08, rollZ), 1]]) { g.beginPath(); g.ellipse(xx, yc, Math.max(1.5, s * .045), Math.max(2, s * .075), 0, 0, TAU); g.fill(); }
        const tie = 1 - seg(p, .555, .585);
        if (tie > 0) { // the cord around it, untied as the caption on al-Jami'a comes
          g.strokeStyle = `rgba(110,62,34,${tie.toFixed(3)})`; g.lineWidth = Math.max(1.2, s * .03);
          const xm = PX(.05, rollZ); g.beginPath(); g.moveTo(xm, yc - hh); g.lineTo(xm, yc + hh); g.moveTo(xm, yc + hh * .2); g.quadraticCurveTo(xm + s * .12 * tie, yc + hh * 1.6, xm + s * .2 * tie, yc + hh * 2.2); g.stroke();
        }
        if (rollLit > 0 && rollZ < ZB) { g.globalCompositeOperation = 'lighter'; glow(g, (xa + xb) / 2, yc, s * .9, '240,200,140', .3 * rollLit * lf); g.globalCompositeOperation = 'source-over'; }
      }
    }
    // ----- the lamp on its stand -----
    if (LAMP[2] - C.z > NEAR + .6) {
      g.globalAlpha = objA(LAMP[2]);
      const ls = sc(LAMP[2]), lx = PX(LAMP[0], LAMP[2]), ly0 = PY(0, LAMP[2]), ly = PY(LAMP[1] - .12, LAMP[2]);
      // a turned brass stand: a round foot, a shaft with two knops, a dish; on it a clay lamp with its spout to the right
      const br = (k) => rgb(mixc([40, 26, 12], [176, 128, 64], k));
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(lx, ly0, ls * .32, ls * .08, 0, 0, TAU); g.fill();
      g.fillStyle = br(.35); g.beginPath(); g.ellipse(lx, ly0 - ls * .02, ls * .2, ls * .055, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(lx - ls * .2, ly0 - ls * .02); g.quadraticCurveTo(lx - ls * .05, ly0 - ls * .06, lx - ls * .03, ly0 - ls * .2); g.lineTo(lx + ls * .03, ly0 - ls * .2); g.quadraticCurveTo(lx + ls * .05, ly0 - ls * .06, lx + ls * .2, ly0 - ls * .02); g.fill();
      let q = g.createLinearGradient(lx - ls * .03, 0, lx + ls * .03, 0); q.addColorStop(0, br(.25)); q.addColorStop(.35, br(.95)); q.addColorStop(1, br(.15));
      g.fillStyle = q; g.fillRect(lx - ls * .022, ly, ls * .044, ly0 - ls * .2 - ly);
      for (const f2 of [.3, .62]) { g.fillStyle = br(.55); g.beginPath(); g.ellipse(lx, mix(ly0, ly, f2), ls * .05, ls * .028, 0, 0, TAU); g.fill(); }
      g.fillStyle = br(.6); g.beginPath(); g.ellipse(lx, ly, ls * .19, ls * .05, 0, 0, TAU); g.fill();
      g.fillStyle = br(.3); g.beginPath(); g.ellipse(lx, ly, ls * .19, ls * .05, 0, 0, Math.PI); g.fill();
      g.fillStyle = '#6b4127'; g.beginPath(); g.moveTo(lx - ls * .11, ly - ls * .02); g.quadraticCurveTo(lx - ls * .1, ly - ls * .1, lx, ly - ls * .1); g.quadraticCurveTo(lx + ls * .08, ly - ls * .1, lx + ls * .17, ly - ls * .07); g.lineTo(lx + ls * .16, ly - ls * .04); g.quadraticCurveTo(lx + ls * .05, ly - ls * .01, lx - ls * .11, ly - ls * .02); g.fill();
      g.fillStyle = '#2e1c10'; g.beginPath(); g.ellipse(lx - ls * .01, ly - ls * .095, ls * .035, ls * .012, 0, 0, TAU); g.fill();
      g.globalAlpha = 1;
      const fx = lx + ls * .16, fy = ly - ls * .07;
      g.globalCompositeOperation = 'lighter';
      glow(g, fx, fy - ls * .1, ls * 1.2, '255,190,110', .55 * lf * objA(LAMP[2]));
      g.fillStyle = `rgba(255,226,170,${(.9 * objA(LAMP[2])).toFixed(3)})`; g.beginPath(); g.moveTo(fx - ls * .035, fy); g.quadraticCurveTo(fx - ls * .04, fy - ls * .12 * lf, fx + Math.sin(T * 5) * ls * .01, fy - ls * .2 * lf); g.quadraticCurveTo(fx + ls * .04, fy - ls * .12 * lf, fx + ls * .035, fy); g.fill();
      for (const [u, v, sp, ph] of MOTES) { // dust in the lamp's light
        const life = (v + T * .025 * sp) % 1, mx = fx + u * ls * 1.8 + Math.sin(T * .4 + ph) * ls * .1, my = fy + ls * .9 - life * ls * 2.6;
        g.fillStyle = `rgba(255,214,160,${(.35 * Math.sin(life * Math.PI) * objA(LAMP[2])).toFixed(3)})`; g.fillRect(mx, my, 1.4, 1.4);
      }
      g.globalCompositeOperation = 'source-over';
    }
    // ----- he sits on the mat, the lamp to his right -----
    const hA = c01((SEAT[1] - C.z - 2.4) / 1.2); // he fades before the camera comes near, so the veil and disc never fill the frame
    if (window.Holy && hA > 0) {
      const s = sc(SEAT[1]), x = PX(SEAT[0], SEAT[1]), y = PY(0, SEAT[1]);
      g.fillStyle = `rgba(0,0,0,${(.35 * hA).toFixed(3)})`; g.beginPath(); g.ellipse(x, y, s * 1.3, s * .28, 0, 0, TAU); g.fill();
      Holy.draw(g, { who: 'sadiq', pose: 'sit', x, y, h: s * 3.6, t: T, amb: .42, glow: .55, alpha: hA });
    }
    // ----- the vessels -----
    VES.forEach((v, i) => {
      const a = objA(v.z); if (a <= 0) return;
      g.globalAlpha = a;
      const L = .3 + .7 * vLit[i];
      let top;
      if (i === 0) top = caseCyl(g, v.x, v.z, .25, .82, L, T);
      else if (i === 1) top = lbox(g, v.x, v.z, .62, .46, .42, [[[24, 22, 18], [118, 110, 94]], [[50, 46, 40], [206, 198, 178]], [[70, 66, 58], [244, 238, 222]]], L, 'flap', T);
      else top = lbox(g, v.x, v.z, .5, .17, .38, [[[6, 18, 18], [16, 58, 54]], [[10, 30, 30], [34, 98, 90]], [[16, 44, 42], [64, 140, 126]]], L, 'cloth', T);
      g.globalAlpha = 1;
      if (vLit[i] > 0) {
        const s = sc(v.z);
        g.globalCompositeOperation = 'lighter'; glow(g, top[0], top[1] + s * .3, s * 1.1, '240,190,120', .28 * vLit[i] * lf); g.globalCompositeOperation = 'source-over';
        label(g, v.name, PX(v.x, v.z), PY(0, v.z) + Math.max(15, s * .26), Math.max(11, Math.min(17, s * .13)), vLit[i] * a);
      }
    });
    // the names of the scroll, the tablets and the staff
    if (Z0 - C.z > 1) { const s = sc(Z0), a = Math.max(.8 * bump(p, .129, .147, .008), bump(p, .55, .6, .02)); label(g, 'الجامعة', PX(.05, Z0), PY(0, Z0) + Math.max(17, s * .32), Math.max(11, Math.min(17, s * .13)), a); }
    if (tabLit > 0 && objA(TAB[1]) > 0) {
      const s = sc(TAB[1]), fs = Math.max(11, Math.min(16, s * .14));
      if (tp) label(g, 'ألواح موسى', tp[0], tp[1] - fs * .8, fs, tabLit);
      if (sp) label(g, 'عصا موسى', sp[0], sp[1] - fs * 1.1, fs, tabLit);
    }
    // ----- the far end, once the camera is back in the room -----
    if (n >= 69.99 && back > .6) {
      const ez = Z0 + 70, x = PX(RULE, ez), y = PY(0, ez), a = seg(back, .6, 1);
      g.strokeStyle = `rgba(147,212,204,${(.6 * a).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 2); g.lineTo(x, C.hz - (wide ? 18 : 14)); g.stroke();
      g.fillStyle = `rgba(165,222,214,${a.toFixed(3)})`; g.beginPath(); g.arc(x, y, 1.8, 0, TAU); g.fill();
      label(g, 'سبعون ذراعاً', x, C.hz - (wide ? 24 : 19), wide ? 15 : 12, a, '165,222,214');
    }
    // ----- the count -----
    const ca = seg(p, .585, .6) * (1 - seg(p, .84, .865));
    if (ca > 0 && n >= 1) {
      const cxp = wide ? W * .1 : W * .2, cyp = oy + Hv * (wide ? .2 : .9), fs = wide ? Math.min(78, M * .09) : W * .12;
      g.textAlign = 'center'; g.direction = 'ltr'; g.font = `600 ${fs.toFixed(1)}px ${FONT.kufi}`;
      const v = enNum(Math.floor(n + 1e-6));
      g.fillStyle = `rgba(0,0,0,${(.5 * ca).toFixed(3)})`; g.fillText(v, cxp + 2, cyp + 2);
      g.fillStyle = `rgba(165,222,214,${ca.toFixed(3)})`; g.fillText(v, cxp, cyp);
      if (n >= 69.99) label(g, 'سبعون ذراعاً', cxp, cyp + fs * .5, fs * .3, ca, '165,222,214');
    }
    // a vignette
    const q = g.createRadialGradient(C.vx, C.hz + Hv * .1, M * .3, C.vx, C.hz, Math.hypot(W, Hv) * .75);
    q.addColorStop(0, 'rgba(3,3,5,0)'); q.addColorStop(1, 'rgba(3,3,5,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
