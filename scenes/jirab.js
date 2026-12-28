(() => {
// الجراب: two nights in Medina, from al-Kafi 4:8–9 (باب صدقة الليل).
// h1 (Ibn Abi 'Umayr from Hisham b. Salim, clean): «إذا أعتم وذهب من الليل شطره» he takes a sack of bread, meat and
//   dirhams on his neck to the people in need in Medina and divides it among them, «ولا يعرفونه». No doors, no knocking
//   (that is al-Sajjad's report, al-Kafi 1:468): he finds them in the lane, gives, and goes on; nobody turns to him.
// h3 (Sa'dan b. Muslim from al-Mu'alla b. Khunays, weak; the chip says so on screen): a night «قد رُشّت» (footnote:
//   «أي أمطرت»), a drizzle, no storm. He is going to the shelter of Banu Sa'ida, al-Mu'alla following; something falls,
//   «بسم الله، اللهمّ ردّ علينا»; al-Mu'alla comes up and greets him and is known; «التمس بيدك»: the bread lies scattered
//   in the dark, gathered by hand and handed to him until it is a sack al-Mu'alla cannot carry; «أحمله على رأسي؟»,
//   «لا، أنا أولى به منك، ولكن امض معي»; at the shelter, sleepers; a loaf or two slipped to each, to the last of them.
//   The sleepers never wake.
// al-Sadiq only by Holy.draw (who 'sadiq'); everyone else a faceless silhouette (al-Mu'alla's figure is built here from
// the suruj kit's limb and blob, so he can bend to the ground). Everything follows from p; t only twinkles the stars,
// sways the palms, flickers the lamp and moves the rain.
//   -.05–.33 the first night: four places in the lane, each given in turn (walk f 0–.4, give f .42–.94)
//   .33–.39 he goes on out of the lane      .345–.405 a dip to dark; the second night comes up in rain
//   .375–.47 he walks in, al-Mu'alla behind      .47–.5 the sack falls from his neck, the loaves scatter
//   .49–.575 «بسم الله…» over him; al-Mu'alla comes up      .585–.695 the gathering, loaf by loaf, into the sack he holds
//   .725–.78 the offer and the refusal: he lifts the full sack onto his own neck      .78–.845 on to the shelter
//   .845–.965 eight sleepers, a loaf or two each      .965–1.05 the camera draws back along the row
// Invented: the moon past midheaven (for «ذهب من الليل شطره»), the far hills, palms, roofs and the lane; the people met
// in the lane (an old man with a staff, a woman with a child, two men under a frond lean-to, a man by the wall) and
// what each is given; the second night's clouds, houses and lit windows, the puddles; the sack falling (the report
// says only «سقط منه شيء»), the number of loaves, the order of the gathering; the shelter's posts, frond roof, back
// wall and mats; the two lamps under it; eight sleepers and the count each is given; the sack set down at his heel
// while he bends to each sleeper.
const F = S.suruj && S.suruj.F;
const bell = (k) => Math.sin(c01(k) * Math.PI);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (v, n) => ((v % n) + n) % n;
const R = rng(4809);
// ---- the first night ----
const STAR1 = Array.from({ length: 150 }, () => [R(), R() ** 1.5, .5 + R() * .9, .12 + R() * .5, .4 + R() * 1.2, R() * TAU]);
const HILL = Array.from({ length: 24 }, () => R());
const GROVE = Array.from({ length: 30 }, () => ({ u: R(), s: .6 + R() * .5, b: (R() - .5) * .6, ph: R() * TAU }));
const ROOF = Array.from({ length: 22 }, () => ({ u: R(), w: .7 + R() * .9, h: R(), par: R() > .45, palm: R() > .7, ph: R() * TAU }));
const WALL = Array.from({ length: 34 }, () => ({ w: .9 + R() * .9, h: R(), beams: 4 + (R() * 4 | 0), niche: R(), spout: R() > .6, tone: R(), patch: Array.from({ length: 4 }, () => [R(), R(), .08 + R() * .2, .05 + R() * .1, R() > .5]) }));
const STONE = Array.from({ length: 70 }, () => ({ u: R(), v: R(), s: .4 + R() * .8 }));
// what each place is given, and where it comes to rest (units of fh from the place's foot on the wall line)
const GIFTS = [
  [['bread', .07, -.15], ['coins', .13, -.11]],
  [['bread', 'child'], ['meat', .04, -.13]],
  [['bread', .3, -.15], ['meat', -.12, -.15], ['coins', .35, -.11]],
  [['bread', 'hand'], ['coins', 'hand']],
];
// ---- the second night ----
const R2 = rng(4893);
const CLOUD = Array.from({ length: 16 }, () => ({ x: R2(), y: R2(), w: .2 + R2() * .35, h: .03 + R2() * .05, l: R2() }));
const PALM2 = Array.from({ length: 22 }, () => ({ u: R2(), s: .6 + R2() * .5, b: (R2() - .5) * .5, ph: R2() * TAU }));
const FAR2 = Array.from({ length: 24 }, () => ({ u: R2(), w: .6 + R2() * .9, h: R2() }));
const HOUSE2 = Array.from({ length: 18 }, () => ({ u: R2(), w: .9 + R2() * 1.1, h: R2(), lit: R2() > .78, par: R2() > .5, door: R2() > .45, ph: R2() * TAU, up: R2() > .55 ? .3 + R2() * .4 : 0, grille: R2() > .5, wash: Array.from({ length: 5 }, () => [R2(), .3 + R2() * .7]) }));
const DROP = Array.from({ length: 260 }, () => ({ u: R2(), v: R2(), s: .75 + R2() * .5, l: .6 + R2() * .8 }));
const SPLASH = Array.from({ length: 46 }, () => ({ u: R2(), v: R2(), ph: R2(), sp: .8 + R2() * .9 }));
const PUD = Array.from({ length: 14 }, (_, i) => ({ u: i * 1.5 - 7 + R2() * .7, v: R2(), w: .35 + R2() * .5, lobes: [[R2() - .5, R2() * .4, .5 + R2() * .5], [R2() - .5, R2() * .4, .4 + R2() * .4]] }));
const NL = 14, LOAF = Array.from({ length: NL }, () => ({ du: -.05 - R2() * 1.05, dv: R2() * .16 - .03, h: .25 + R2() * .3, s: .85 + R2() * .3 }));
const PICK = LOAF.map((l, i) => i).sort((a, b) => LOAF[a].du - LOAF[b].du); // the gathering runs from al-Mu'alla's side toward him
const NS = 8, GIVE = [2, 1, 2, 2, 1, 2, 1, 2], SLEEP = Array.from({ length: NS }, (_, j) => ({ L: .82 + R2() * .2, dir: j % 3 === 1 ? -1 : 1, curl: R2(), tone: R2() }));
const GSUM = GIVE.reduce((a, b) => a + b, 0);
const FROND = Array.from({ length: 160 }, () => [R2(), .5 + R2() * .8, (R2() - .5) * .5]);
// ---- shapes (unit = h, the standing height; y up is negative; facing +x) ----
let VEIL = null, LIE = null;
function shapes() {
  if (VEIL || !F) return;
  VEIL = new Path2D(); // a woman seated, wrapped from the crown to the ground: no face, no disc
  F.blob(VEIL, [[-.27, 0], [-.28, -.1], [-.21, -.22], [-.15, -.36], [-.12, -.49], [-.07, -.58], [.01, -.61], [.09, -.57], [.12, -.48], [.15, -.36], [.21, -.22], [.28, -.1], [.27, 0]]);
  LIE = new Path2D(); // a sleeper wrapped in his cloak on his side, the head to the left (unit = his length)
  F.blob(LIE, [[-.5, 0], [-.53, -.08], [-.5, -.16], [-.42, -.18], [-.36, -.14], [-.25, -.19], [-.05, -.21], [.12, -.18], [.3, -.14], [.44, -.11], [.52, -.06], [.5, 0]]);
}
function fillPath(g, path, x, y, sx, sy, col, rim, rx = -.02, ry = -.02) {
  g.save(); g.translate(x, y); g.scale(sx, sy);
  if (rim) { g.save(); g.translate(rx, ry); g.fillStyle = rim; g.fill(path); g.restore(); }
  g.fillStyle = col; g.fill(path); g.restore();
}
// a palm: a leaning trunk and drooping fronds
function palm(g, x, y, s, sway, col) {
  const tx = x + sway * s * .22, ty = y - s;
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - s * .026, y); g.quadraticCurveTo(x + sway * s * .06 - s * .02, y - s * .5, tx - s * .012, ty);
  g.lineTo(tx + s * .012, ty); g.quadraticCurveTo(x + sway * s * .06 + s * .02, y - s * .5, x + s * .026, y); g.fill();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * .38 + sway * .25, L = s * (.36 + .07 * Math.cos(i * 1.9)), c = Math.cos(a);
    const ex = tx + c * L, ey = ty + Math.sin(a) * L * .5 + L * .5 * c * c, cx = tx + c * L * .55, cy = ty + Math.sin(a) * L * .5 - L * .1;
    g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - s * .035, ex, ey); g.quadraticCurveTo(cx, cy + s * .02, tx, ty); g.fill();
  }
}
// the gifts: a round flat loaf, meat in a cloth, a few dirhams
function loaf(g, x, y, r, lit = .3) {
  g.fillStyle = '#3a2716'; g.beginPath(); g.ellipse(x, y, r, r * .46, 0, 0, TAU); g.fill();
  g.fillStyle = '#86603a'; g.beginPath(); g.ellipse(x, y - r * .08, r * .86, r * .34, 0, 0, TAU); g.fill();
  g.fillStyle = `rgba(255,214,150,${(.1 + .35 * lit).toFixed(3)})`; g.beginPath(); g.ellipse(x - r * .22, y - r * .16, r * .42, r * .12, 0, 0, TAU); g.fill();
}
function meat(g, x, y, r) {
  g.fillStyle = '#5a3328'; g.beginPath(); g.ellipse(x, y, r * .9, r * .55, -.2, 0, TAU); g.fill();
  g.fillStyle = '#7a6a52'; g.beginPath(); g.moveTo(x - r * .9, y); g.quadraticCurveTo(x - r * .2, y - r * .9, x + r * .7, y - r * .35); g.quadraticCurveTo(x, y + r * .1, x - r * .9, y); g.fill(); // the cloth's fold
  g.strokeStyle = 'rgba(30,20,14,.8)'; g.lineWidth = Math.max(.8, r * .14); g.beginPath(); g.moveTo(x + r * .1, y - r * .5); g.lineTo(x + r * .2, y + r * .5); g.stroke();
}
function coins(g, x, y, r, T) {
  for (let i = 0; i < 3; i++) {
    const cx = x + (i - 1) * r * .7, cy = y - (i === 1 ? r * .25 : 0);
    g.fillStyle = '#9ea3ab'; g.beginPath(); g.ellipse(cx, cy, r * .4, r * .17, 0, 0, TAU); g.fill();
    g.fillStyle = '#e1e5ea'; g.beginPath(); g.ellipse(cx, cy - r * .04, r * .3, r * .1, 0, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = 'lighter'; F.glow(g, x, y - r * .1, r * 1.4, '210,220,235', .28 + .1 * Math.sin(T * 3)); g.globalCompositeOperation = 'source-over';
}
function gift(g, kind, x, y, r, T) { if (kind === 'bread') loaf(g, x, y, r); else if (kind === 'meat') meat(g, x, y, r * .85); else coins(g, x, y, r * .7, T); }
// the sack (جراب, a sheepskin bag): a soft bag, gathered and tied at the neck, or open with the bread showing at the
// mouth (open 0..1, full 0..1); lie turns it onto its side. lit: the colour of the light on its upper side.
function bag(g, x, y, s, open = 0, lie = 0, full = 0, lit = '214,170,112') {
  g.save(); g.translate(x, y); g.rotate(lie);
  const q = g.createLinearGradient(-s * .5, -s * .7, s * .45, s * .2); q.addColorStop(0, '#5e462e'); q.addColorStop(.5, '#3f2e1d'); q.addColorStop(1, '#1f160d');
  const nw = mix(.1, .3, open), ny = mix(-.8, -.76, open);
  g.fillStyle = q; g.beginPath();
  g.moveTo(-s * .17, -s * .6); g.quadraticCurveTo(-s * .36, -s * .5, -s * .56, -s * .22);
  g.bezierCurveTo(-s * .76, s * .06, -s * .55, s * .2, -s * .18, s * .2); g.quadraticCurveTo(s * .12, s * .24, s * .44, s * .15);
  g.bezierCurveTo(s * .7, s * .04, s * .64, -s * .34, s * .36, -s * .48); g.quadraticCurveTo(s * .26, -s * .56, s * .17, -s * .6);
  g.lineTo(s * nw, s * ny); g.quadraticCurveTo(0, s * (ny - .05 * open), -s * nw, s * ny); g.closePath(); g.fill();
  g.fillStyle = `rgba(${lit},.13)`; g.beginPath(); g.moveTo(-s * .17, -s * .6); g.quadraticCurveTo(-s * .36, -s * .5, -s * .56, -s * .22); g.quadraticCurveTo(-s * .4, -s * .3, -s * .1, -s * .52); g.fill(); // light along the shoulder
  g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = Math.max(.8, s * .025); g.beginPath();
  for (const k of [-.6, 0, .6]) { g.moveTo(s * nw * k * .8, s * (ny + .06)); g.quadraticCurveTo(s * k * .25, -s * .35, s * k * .4, -s * .1); } g.stroke(); // folds from the gathered neck
  if (open < .5) { g.strokeStyle = '#1a120b'; g.lineWidth = Math.max(1, s * .05); g.beginPath(); g.moveTo(-s * .16, -s * .64); g.lineTo(s * .16, -s * .64); g.stroke(); } // the tie
  else if (full > 0) for (let i = 0; i < Math.ceil(full * 3); i++) loaf(g, s * (-.12 + i * .12), s * (ny - .02 - (i % 2) * .03), s * .13, .45); // the bread at the mouth
  g.restore();
}
// the sack on his neck: slung behind him, hanging behind the trailing shoulder (he walks left, so behind his right),
// its neck up toward his own and a cord over the shoulder. Drawn before him; k scales it as it empties.
function neckSack(g, hd, k, lit) {
  const r = hd.r, s = r * 5.2 * k;
  bag(g, hd.x + r * 1.9 + s * .22, hd.y + r * 3.2 + s * .35, s, 0, .55, 0, lit);
  g.strokeStyle = '#2a1e13'; g.lineWidth = Math.max(1.5, r * .4); g.beginPath(); g.moveTo(hd.x + r * 1.9, hd.y + r * 2.2); g.quadraticCurveTo(hd.x + r * .5, hd.y + r * 1.4, hd.x - r * .6, hd.y + r * 2); g.stroke();
}
// al-Mu'alla: a faceless man in a cloak drawn over his head, side view facing +x (dir -1: left). o.walk/o.ph the walk;
// o.bend 0..1 folds him at the hips toward the ground; o.hand [ux, uy] a hand target in units of h from his feet
// (null: the arm hangs). One cloak outline: the points above the hips turn about them. Returns the hand point in px.
function man(g, x, y, h, dir, o, col, rim) {
  const parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const s = o.walk ? Math.sin(o.ph || 0) : 0, b = o.bend || 0, hy = -.46 + b * .07;
  const rot = ([px, py], full) => { const w = full ? 1 : c01((hy - py) / .14), a = b * 1.2 * w, ca = Math.cos(a), sa = Math.sin(a); return [px * ca - (py - hy) * sa, px * sa + (py - hy) * ca + hy]; };
  const hem = o.walk ? -.26 : -.05 + b * .02;
  if (o.walk || b > 0) {
    F.limb(P(), [[-.03, hy], [-.06 - s * .1 + b * .05, -.22 + b * .03], [-.05 - s * .16, 0]], [.048, .04, .034]);
    F.limb(P(), [[.03, hy], [.05 + s * .1 + b * .1, -.22], [.06 + s * .16, 0]], [.048, .04, .034]);
  }
  F.blob(P(), [[-.13 - s * .02, hem], [-.15, -.3], [-.14, -.48], [-.13, -.64], [-.11, -.79], [-.05, -.86], [.07, -.86], [.11, -.79], [.12, -.64], [.13, -.48], [.14, -.3], [.13 + s * .02, hem]].map((q) => rot(q)));
  const hc = rot([.02, -.92], 1); P().arc(hc[0], hc[1], .068, 0, TAU);
  F.blob(P(), [[-.02, -.99], [.06, -.98], [.07, -.94], [-.01, -.96], [-.08, -.88], [-.13, -.74], [-.09, -.72], [-.1, -.85]].map((q) => rot(q, 1))); // the cloak drawn over the head
  const sh = rot([.04, -.78], 1), hand = o.hand ? [...o.hand] : rot([.09, -.48], 1);
  const dx = hand[0] - sh[0], dy = hand[1] - sh[1], L = Math.hypot(dx, dy), k = Math.min(1, .44 / L);
  if (k < 1) { hand[0] = sh[0] + dx * k; hand[1] = sh[1] + dy * k; }
  const el = [(sh[0] + hand[0]) / 2 + .04, (sh[1] + hand[1]) / 2 + .05];
  F.limb(P(), [sh, el, hand], [.04, .034, .026]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(-.018, -.014); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q)); g.restore();
  return [x + hand[0] * h * dir, y + hand[1] * h];
}
// a sleeve reaching from a seated figure's shoulder to a point
function arm(g, sx, sy, tx, ty, w, col) {
  g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + tx) / 2, Math.max(sy, ty) + w, tx, ty); g.stroke();
}
// the rain: slanted streaks over the frame (t moves them; the still frame keeps a fixed fall). lights: [[x, y, r, rgb]]
// warm the streaks that pass near a light.
function rain(g, W, Hh, T, a, n, lights) {
  const pos = (r) => { const L = Hh * .05 * r.l, y = wrap(r.v * Hh * 1.2 + T * Hh * 1.3 * r.s, Hh * 1.2) - Hh * .1, x = wrap(r.u * W * 1.3 - y * .16, W * 1.3) - W * .15; return [x, y, L]; };
  g.strokeStyle = `rgba(170,182,200,${a.toFixed(3)})`; g.lineWidth = 1; g.beginPath();
  for (let i = 0; i < n; i++) { const [x, y, L] = pos(DROP[i]); g.moveTo(x, y); g.lineTo(x + L * .16, y - L); }
  g.stroke();
  for (const [lx, ly, lr, rgb, la] of lights) {
    if (la <= 0) continue;
    g.lineWidth = 1.2;
    for (let i = 0; i < n; i++) {
      const [x, y, L] = pos(DROP[i]), dd = Math.hypot(x - lx, y - L * .5 - ly) / lr; if (dd >= 1) continue;
      g.strokeStyle = `rgba(${rgb},${((1 - dd) * la).toFixed(3)})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L * .16, y - L); g.stroke();
    }
  }
}
// a moon a little past full: the disc, a soft terminator on its trailing side, its halo
function moon(g, mx, my, mr) {
  g.globalCompositeOperation = 'lighter';
  F.glow(g, mx, my, mr * 30, '90,120,170', .2); F.glow(g, mx, my, mr * 7, '190,206,235', .32);
  g.globalCompositeOperation = 'source-over';
  let q = g.createRadialGradient(mx - mr * .2, my - mr * .2, 0, mx, my, mr); q.addColorStop(0, '#f2f4f7'); q.addColorStop(.8, '#dfe4ea'); q.addColorStop(1, '#b9c1cc');
  g.fillStyle = q; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.clip();
  g.fillStyle = 'rgba(150,160,178,.18)'; g.beginPath(); g.ellipse(mx - mr * .1, my + mr * .05, mr * .62, mr * .4, .5, 0, TAU); g.fill();
  q = g.createLinearGradient(mx + mr * .2, 0, mx + mr, 0); q.addColorStop(0, 'rgba(12,18,30,0)'); q.addColorStop(1, 'rgba(12,18,30,.7)');
  g.fillStyle = q; g.fillRect(mx - mr, my - mr, mr * 2, mr * 2); g.restore();
}

// ================= the first night =================
function night1(g, st, p, T, W, Hh, d, wide) {
  const gy = wide ? Hh * .8 : Hh * .86, fh = wide ? cl(Hh * .25, 90, 235) : cl(Hh * .165, 60, 150), ax = wide ? W * .36 : W * .56;
  const wb = gy - fh * .1, hz = gy - fh * (wide ? 1.55 : 1.7); // the wall's foot; the far horizon
  const SP = Math.max(fh * 2.15, wide ? W * .26 : W * .72), recU = (k) => (k + .5) * SP, stopU = (k) => recU(k) - fh * .52;
  const a4 = seg(p, 0, .33) * 4, i = Math.min(3, Math.floor(a4)), f = a4 >= 4 ? 1 : a4 - i, out = seg(p, .33, .395);
  let hu, walking;
  if (out > 0) { hu = stopU(3) + out * (ax + fh * 1.2 + SP * .3); walking = true; }
  else { const wk = seg(f, 0, .4); hu = mix(i === 0 ? -SP * .45 + Math.min(0, p) * SP * 4 : stopU(i - 1), stopU(i), ease.io(wk)); walking = wk < 1; }
  const cam = Math.min(hu, stopU(3) + SP * .3), X = (u) => ax - (u - cam);
  // ----- the sky: a cool moonlit night (cached per size) -----
  const key = `${W}x${Hh}x${d}`;
  if (st.k1 !== key) {
    st.k1 = key;
    const c = F.mk(Math.ceil(W * d), Math.ceil(gy * d)), q = c.getContext('2d'), r = rng(148); q.scale(d, d);
    let gr = q.createLinearGradient(0, 0, 0, gy); gr.addColorStop(0, '#03060c'); gr.addColorStop(.45, '#08101c'); gr.addColorStop(.8, '#142033'); gr.addColorStop(1, '#1d2a3d');
    q.fillStyle = gr; q.fillRect(0, 0, W, gy);
    for (let n = 0; n < 7; n++) { // thin cloud lit by the moon
      const cx = r() * W, cy = hz * (.25 + r() * .55), rx = W * (.12 + r() * .25), ry = Hh * (.006 + r() * .012);
      q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(120,140,170,.1)'); gr.addColorStop(1, 'rgba(120,140,170,0)');
      q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
    }
    for (let n = 0; n < 260; n++) { q.fillStyle = `rgba(220,228,240,${(.04 + r() * .2).toFixed(3)})`; q.fillRect(r() * W, r() ** 1.3 * hz * .95, .8, .8); }
    st.sky1 = c;
  }
  g.drawImage(st.sky1, 0, 0, W, gy);
  // the moon, past midheaven and going down (art for «ذهب من الليل شطره»)
  const mq = seg(p, -.05, .4), mx = W * (wide ? mix(.2, .11, mq) : mix(.3, .16, mq)), my = wide ? Hh * mix(.12, .2, mq) : Hh * mix(.47, .52, mq), mr = fh * (wide ? .08 : .095);
  for (const [sx, sy, sr, sa, sw, sp] of STAR1) { const dm = Math.hypot(sx * W - mx, sy * hz - my) / (fh * 2.5), a = sa * Math.min(1, dm) * (.6 + .4 * Math.sin(T * sw + sp)); if (a > .03) { g.fillStyle = `rgba(230,236,245,${a.toFixed(3)})`; g.fillRect(sx * W, sy * hz, sr, sr); } }
  moon(g, mx, my, mr);
  // ----- the far hills, the palm groves, the roofs of the town, each in its haze -----
  const span = (k) => W * 2 + 4 * SP * k;
  g.fillStyle = '#101826'; g.beginPath(); g.moveTo(-10, hz + fh * .2);
  for (let n = 0; n <= 60; n++) { const u = n / 60, xx = u * (W + 20) - 10, w0 = wrap(u * 22 + cam * .02 / fh, 23), i0 = Math.floor(w0), fr = smooth(w0 - i0); g.lineTo(xx, hz - fh * (.18 + .55 * mix(HILL[i0], HILL[i0 + 1], fr) * (1 - .6 * Math.abs(u - .3)))); }
  g.lineTo(W + 10, hz + fh * .2); g.fill();
  let q = g.createLinearGradient(0, hz - fh * .8, 0, hz + fh * .2); q.addColorStop(0, 'rgba(60,80,110,0)'); q.addColorStop(1, 'rgba(60,80,110,.32)'); g.fillStyle = q; g.fillRect(0, hz - fh * .8, W, fh);
  for (const gv of GROVE) { const sp = span(.2), xx = wrap(gv.u * sp - cam * .2, sp) - W * .5; palm(g, xx, hz + fh * .12, fh * .62 * gv.s, gv.b + Math.sin(T * .5 + gv.ph) * .04, '#0d141f'); }
  for (const rf of ROOF) {
    const sp = span(.45), xx = wrap(rf.u * sp - cam * .45, sp) - W * .5, rw = fh * rf.w, top = wb - fh * (1.1 + .55 * rf.h);
    if (rf.palm) palm(g, xx + rw * .5, top + fh * .1, fh * .8, Math.sin(T * .45 + rf.ph) * .05, '#0c121c');
    g.fillStyle = '#141b26'; g.fillRect(xx, top, rw, wb - top);
    g.fillStyle = 'rgba(170,190,220,.16)'; g.fillRect(xx, top, rw, 1.2);
    if (rf.par) for (let c = 0; c < 5; c++) { g.fillStyle = '#141b26'; g.fillRect(xx + rw * (c + .3) / 5, top - fh * .04, rw * .08, fh * .04); }
  }
  q = g.createLinearGradient(0, wb - fh * 1.2, 0, wb); q.addColorStop(0, 'rgba(40,52,72,0)'); q.addColorStop(1, 'rgba(40,52,72,.4)'); g.fillStyle = q; g.fillRect(0, wb - fh * 1.2, W, fh * 1.2);
  // ----- the lane's wall: mud plaster under the moon (brighter toward it), beam ends, spouts, niches; no doors -----
  let u = -fh * 14;
  for (const wl of WALL) {
    const ww = fh * wl.w, x1 = X(u), x0 = X(u + ww), top = wb - fh * (.92 + .38 * wl.h); u += ww;
    if (x1 < -10 || x0 > W + 10) continue;
    q = g.createLinearGradient(0, top, 0, wb); q.addColorStop(0, wl.tone > .5 ? '#323641' : '#2c2f39'); q.addColorStop(.55, '#22252d'); q.addColorStop(1, '#13141a');
    g.fillStyle = q; g.fillRect(x0, top, ww + 1, wb - top);
    for (const [pu, pv, pw, ph, light] of wl.patch) { g.fillStyle = light ? 'rgba(190,205,230,.035)' : 'rgba(0,0,0,.1)'; g.fillRect(x0 + pu * ww * .8, top + pv * (wb - top) * .8, pw * ww, ph * (wb - top)); }
    g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 1;
    for (let y = top + fh * .1; y < wb - 3; y += Math.max(8, fh * .07)) { g.beginPath(); g.moveTo(x0 + 2, y); g.lineTo(x0 + ww - 2, y); g.stroke(); }
    g.fillStyle = '#17181e'; g.fillRect(x0, top - fh * .035, ww + 1, fh * .04);
    g.fillStyle = 'rgba(200,214,236,.34)'; g.fillRect(x0, top - fh * .035, ww + 1, 1.2); // moonlight along the parapet
    for (let c = 0; c < wl.beams; c++) { g.fillStyle = '#120e0b'; g.fillRect(x0 + ww * (c + .5) / wl.beams - 2, top + fh * .03, 4, 4); }
    if (wl.spout) { g.fillStyle = '#120d09'; g.fillRect(x0 + ww * .7, top + fh * .02, fh * .16, fh * .025); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x0 + ww * .7 + fh * .1, top + fh * .05, fh * .04, (wb - top) * .7); } // the spout and its old stain
    if (wl.niche > .62) { const nx = x0 + ww * .3, ny = top + (wb - top) * .3, nw = ww * .12, nh = (wb - top) * .16; g.fillStyle = '#0b0c10'; g.beginPath(); g.moveTo(nx, ny + nh); g.lineTo(nx, ny + nw / 2); g.arc(nx + nw / 2, ny + nw / 2, nw / 2, Math.PI, 0); g.lineTo(nx + nw, ny + nh); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(x0, top, 2, wb - top);
  }
  q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, 'rgba(150,170,205,.07)'); q.addColorStop(.5, 'rgba(150,170,205,0)'); g.fillStyle = q; g.fillRect(0, wb - fh * 1.4, W, fh * 1.4); // the moon's side
  // ----- the lane: moonlit dust, the wall's shadow along its foot -----
  q = g.createLinearGradient(0, wb, 0, Hh); q.addColorStop(0, '#111217'); q.addColorStop(.1, '#24262e'); q.addColorStop(.45, '#191a20'); q.addColorStop(1, '#07080b');
  g.fillStyle = q; g.fillRect(0, wb, W, Hh - wb);
  q = g.createLinearGradient(0, wb, 0, wb + fh * .16); q.addColorStop(0, 'rgba(4,5,8,.75)'); q.addColorStop(1, 'rgba(4,5,8,0)'); g.fillStyle = q; g.fillRect(0, wb, W, fh * .16);
  for (const s of STONE) { const sp = W * 1.6, xx = wrap(s.u * sp - cam * 1.08, sp) - W * .3, yy = wb + fh * .12 + s.v * (Hh - wb); g.fillStyle = 'rgba(160,170,190,.07)'; g.beginPath(); g.ellipse(xx, yy, (2 + s.v * 6) * s.s, (.8 + s.v * 2) * s.s, 0, 0, TAU); g.fill(); }
  // ----- the four places: who is there, and what comes to rest with them -----
  const col = '#090b10', rim = 'rgba(176,196,228,.4)';
  const held = (k) => (k < i || out > 0 ? 1 : k > i ? 0 : 2); // 1 all given, 0 none, 2 now
  let sackGiven = 0, fly = null;
  for (let k = 0; k < 4; k++) {
    const x = X(recU(k)), y = wb + fh * .04, gl = GIFTS[k], n = gl.length, st2 = held(k);
    const win = (j) => [.42 + j * .52 / n, .42 + (j + 1) * .52 / n];
    const prog = (j) => { const [w0, w1] = win(j); return st2 === 1 ? 1 : st2 === 0 ? 0 : smooth(seg(f, w0 + .3 * (w1 - w0), w0 + .75 * (w1 - w0))); };
    if (x < -fh * 1.5 || x > W + fh * 1.5) { gl.forEach((_, j) => { sackGiven += prog(j); }); continue; }
    const hs = fh * .92;
    let childHand = null, standHand = null;
    if (k === 2) { // a lean-to of palm fronds against the wall
      g.strokeStyle = '#19130e'; g.lineWidth = Math.max(1.5, fh * .025);
      for (const px of [-.62, .55]) { g.beginPath(); g.moveTo(x + px * fh, y); g.lineTo(x + px * fh, y - fh * (px < 0 ? .98 : .8)); g.stroke(); }
      g.fillStyle = '#130f0b'; g.beginPath(); g.moveTo(x - fh * .8, y - fh * 1.02); g.lineTo(x + fh * .72, y - fh * .8); g.lineTo(x + fh * .72, y - fh * .74); g.lineTo(x - fh * .8, y - fh * .94); g.fill();
      g.strokeStyle = '#130f0b'; g.lineWidth = Math.max(1, fh * .012);
      for (const [fu, fl, fs] of FROND.slice(0, 44)) { const fx = x - fh * .8 + fu * fh * 1.52, fy = y - fh * (.94 - fu * .2); g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx + fs * fh * .05, fy + fh * .09 * fl); g.stroke(); } // the fronds hang ragged
      g.fillStyle = 'rgba(190,206,230,.2)'; g.save(); g.translate(x - fh * .8, y - fh * 1.02); g.rotate(Math.atan2(fh * .22, fh * 1.52)); g.fillRect(0, -1, fh * 1.54, 1.2); g.restore();
    }
    if (k === 0) { fillPath(g, F.SIT, x, y, hs, hs, col, rim); g.strokeStyle = '#1c1611'; g.lineWidth = Math.max(1.2, fh * .02); g.beginPath(); g.moveTo(x - hs * .22, y); g.lineTo(x - hs * .05, y - hs * .8); g.stroke(); }
    if (k === 1) {
      fillPath(g, VEIL, x, y, hs, hs, '#0b0c12', rim);
      const [w0, w1] = win(0), ck = st2 === 1 ? .35 : st2 === 0 ? 0 : Math.max(.35 * prog(0), bell(seg(f, w0 + .1 * (w1 - w0), w1)) * .9);
      childHand = F.child(g, x + hs * .33, y + fh * .01, fh * .5, 1, { reach: ck }, col, rim);
    }
    if (k === 2) { fillPath(g, F.SIT, x - fh * .14, y, hs * .95, hs * .95, col, rim); fillPath(g, F.SIT, x + fh * .3, y, hs, hs, '#0a0c11', rim); }
    if (k === 3) standHand = F.man(g, x + fh * .08, y + fh * .02, fh * .95, 1, { pose: 0, lamp: 1, up: -.35 }, col, rim);
    gl.forEach(([kind, tx, ty], j) => {
      const kk = prog(j), [w0, w1] = win(j); sackGiven += kk;
      let ex, ey;
      if (tx === 'child') { ex = childHand[0]; ey = childHand[1]; } else if (tx === 'hand') { ex = standHand[0] - j * fh * .03; ey = standHand[1] - j * fh * .045; } else { ex = x + tx * fh; ey = y + ty * fh; }
      if (kk >= 1) gift(g, kind, ex, ey, fh * .06, T);
      else if (st2 === 2 && f > w0 + .18 * (w1 - w0) && f < w1) fly = { kind, ex, ey, kk, take: tx !== 'child' && tx !== 'hand' };
    });
  }
  // ----- him: the sack on his neck; at each place he stops and hands out what it holds -----
  const hx = X(hu), sackK = Math.max(.42, 1 - sackGiven * .065);
  let reach = 0;
  if (!walking && out <= 0 && f >= .42 && f < .94) { const n = GIFTS[i].length, j = Math.min(n - 1, Math.floor((f - .42) / (.52 / n))), w0 = .42 + j * .52 / n; reach = bell(seg(f, w0, w0 + .52 / n)); }
  const o = { who: 'sadiq', pose: walking ? 'walk' : 'stand', x: hx, y: gy, h: fh, t: T, phase: hu / (fh * .8), amb: .36, glow: .55 };
  if (reach > 0) o.arms = [[mix(-.14, -.44, reach), mix(-.38, -.5, reach)]];
  g.fillStyle = 'rgba(2,3,6,.45)'; g.beginPath(); g.ellipse(hx + fh * .28, gy + 1, fh * .34, fh * .035, 0, 0, TAU); g.fill(); // his shadow, away from the moon
  if (window.Holy) {
    neckSack(g, Holy.head(o), sackK, '190,205,230');
    Holy.draw(g, o);
    // the gift in his hand, then on its way to the one who takes it; their hand comes out for it
    if (fly) {
      const hp = [hx + o.arms[0][0] * fh, gy + o.arms[0][1] * fh], kk = fly.kk;
      const px = mix(hp[0], fly.ex, kk), py = mix(hp[1], fly.ey, kk) - Math.sin(kk * Math.PI) * fh * .06;
      if (fly.take && kk > .15) arm(g, fly.ex + fh * .02, fly.ey - fh * .2, px, py, fh * .045, '#0a0c11');
      gift(g, fly.kind, px, py, fh * .06, T);
    }
  }
  q = g.createRadialGradient(W * .4, gy - fh * .6, fh, W * .4, gy - fh * .6, Math.hypot(W, Hh) * .75); q.addColorStop(0, 'rgba(2,3,6,0)'); q.addColorStop(1, 'rgba(2,3,6,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

// ================= the second night =================
function night2(g, st, p, T, W, Hh, d, wide) {
  const gy = wide ? Hh * .8 : Hh * .86, fh = wide ? cl(Hh * .25, 90, 235) : cl(Hh * .16, 60, 150), ax = wide ? W * .36 : W * .56;
  const SPS = fh * 1.05, Z0 = fh * 1.7, sleepU = (j) => Z0 + fh * 1.15 + j * SPS, stopU = (j) => sleepU(j) - fh * .3, Z1 = sleepU(NS - 1) + fh * 1.05;
  const ys = gy - fh * .2, spread = wide ? 1 : .72; // the shelter's floor line, behind the path; the bread's scatter
  // ----- where he is, where al-Mu'alla is -----
  let hu, mode = 'stand', bow = 0, rowJ = -1, ff = 0;
  if (p < .47) { hu = mix(-fh * 3.6, 0, ease.out(seg(p, .375, .47))); mode = 'walk'; }
  else if (p < .78) hu = 0;
  else if (p < .845) { hu = mix(0, stopU(0), ease.io(seg(p, .78, .845))); mode = 'walk'; }
  else {
    const rr = seg(p, .845, .965) * NS; rowJ = Math.min(NS - 1, Math.floor(rr)); ff = rr >= NS ? 1 : rr - rowJ;
    const wk = seg(ff, 0, .3); hu = mix(stopU(Math.max(0, rowJ - 1)), stopU(rowJ), ease.io(wk)); if (wk > 0 && wk < 1) mode = 'walk';
    bow = rr >= NS ? 0 : smooth(seg(ff, .34, .42)) * (1 - smooth(seg(ff, .88, .96)));
  }
  const loafU = (j) => -fh * .2 + LOAF[j].du * fh * spread, gk = seg(p, .59, .695) * NL, gi = Math.min(NL - 1, Math.floor(gk)), gf = gk >= NL ? 1 : gk - gi;
  const stoopU = (j) => loafU(PICK[j]) - fh * .4; // he stands on the loaf's right and reaches down to it
  let mu, mWalk = false, bend = 0, mHand = null;
  if (p < .47) { mu = hu - fh * 2.8; mWalk = true; }
  else if (p < .505) mu = -fh * 2.8;
  else if (p < .59) { const k = seg(p, .505, .565); mu = mix(-fh * 2.8, stoopU(0), ease.io(k)); mWalk = k > 0 && k < 1; }
  else if (p < .7) { mu = mix(gi ? stoopU(gi - 1) : stoopU(0), stoopU(gi), ease.io(seg(gf, 0, .3))); bend = (.6 + .4 * bell(seg(gf, .15, .65))) * seg(p, .59, .6) * (1 - seg(p, .69, .7)); }
  else if (p < .78) { const k = seg(p, .7, .722); mu = mix(stoopU(NL - 1), -fh * .78, ease.io(k)); mWalk = k > 0 && k < 1; }
  else { mu = hu - fh * (p < .845 ? mix(.78, 1.05, seg(p, .78, .845)) : 1.05); mWalk = mode === 'walk'; }
  // the camera follows him; on phones it takes in al-Mu'alla too while the bread is on the ground
  const focus = seg(p, .48, .56) * (1 - seg(p, .76, .82)), cam = mix(hu, hu + (mu - hu) * (wide ? .12 : .5), focus);
  const zA = mix(1, wide ? .86 : .9, ease.io(seg(p, .78, .86))), z = zA * mix(1, wide ? .74 : .8, ease.io(seg(p, .965, 1.04)));
  const X = (u, k = 1) => ax - (u - cam) * k;
  // ----- the sky: low cloud, no moon; a faint warmth from the town under it (cached per size) -----
  const key = `${W}x${Hh}x${d}`;
  if (st.k2 !== key) {
    st.k2 = key;
    const c = F.mk(Math.ceil(W * d), Math.ceil(gy * d)), q = c.getContext('2d'); q.scale(d, d);
    let gr = q.createLinearGradient(0, 0, 0, gy); gr.addColorStop(0, '#06070a'); gr.addColorStop(.5, '#0d1016'); gr.addColorStop(.85, '#181a21'); gr.addColorStop(1, '#221f22');
    q.fillStyle = gr; q.fillRect(0, 0, W, gy);
    for (const cd of CLOUD) {
      const cx = cd.x * W, cy = gy * (.08 + cd.y * .7), rx = W * cd.w, ry = gy * cd.h;
      q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1);
      const lit = cd.y > .55 ? '72,58,50' : '34,38,48'; gr.addColorStop(0, `rgba(${lit},${(.35 + .3 * cd.l).toFixed(3)})`); gr.addColorStop(1, `rgba(${lit},0)`);
      q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
    }
    st.sky2 = c;
  }
  g.drawImage(st.sky2, 0, 0, W, gy);
  const tall = wide ? 1 : 1.5, hz = gy - fh * (wide ? 1.35 : 1.7), span = W * 2.4 + fh * 16;
  // ----- far houses and palms in the rain's haze; the houses of the quarter nearer -----
  for (const fr of FAR2) { const xx = wrap(fr.u * span - cam * .14, span) - W * .7, fw = fh * fr.w, top = hz - fh * tall * (.15 + .35 * fr.h); g.fillStyle = '#121419'; g.fillRect(xx, top, fw, gy - top); }
  for (const pm of PALM2) { const xx = wrap(pm.u * span - cam * .24, span) - W * .7; palm(g, xx, hz + fh * .25, fh * .78 * tall * pm.s, pm.b + Math.sin(T * .7 + pm.ph) * .05, '#101217'); }
  let q = g.createLinearGradient(0, hz - fh * .7, 0, hz + fh * .5); q.addColorStop(0, 'rgba(58,62,74,0)'); q.addColorStop(1, 'rgba(58,62,74,.42)'); g.fillStyle = q; g.fillRect(0, hz - fh * .7, W, fh * 1.2);
  const hb = gy - fh * .3, lights = [];
  for (const hs of HOUSE2) {
    const xx = wrap(hs.u * span - cam * .55, span) - W * .7, hw = fh * hs.w, top = hb - fh * tall * (.7 + .45 * hs.h);
    if (xx > W || xx + hw < 0) continue;
    if (hs.up) { const uw = hw * hs.up, ux = xx + hw * .15, ut = top - fh * .32; g.fillStyle = '#17181d'; g.fillRect(ux, ut, uw, top - ut + 1); g.fillStyle = 'rgba(160,170,190,.08)'; g.fillRect(ux, ut, uw, 1); } // an upper room set back
    q = g.createLinearGradient(0, top, 0, hb); q.addColorStop(0, '#1b1c21'); q.addColorStop(1, '#111215'); g.fillStyle = q; g.fillRect(xx, top, hw, hb - top + 1);
    for (const [wu, wl] of hs.wash) { g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(xx + wu * hw, top, Math.max(1, fh * .012), (hb - top) * wl); } // the rain's streaks down the plaster
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1; for (let y = top + fh * .08; y < hb; y += Math.max(7, fh * .06)) { g.beginPath(); g.moveTo(xx, y); g.lineTo(xx + hw, y); g.stroke(); }
    g.fillStyle = 'rgba(160,170,190,.11)'; g.fillRect(xx, top, hw, 1); // wet light along the roof edge
    g.fillStyle = '#101014'; if (hs.par) for (let c = 0; c < 4; c++) g.fillRect(xx + hw * (c + .3) / 4, top - fh * .035, hw * .09, fh * .035);
    for (let c = 0; c < 5; c++) { g.fillStyle = '#0d0b09'; g.fillRect(xx + hw * (c + .5) / 5 - 1.5, top + fh * .025, 3, 3); }
    if (hs.door) { const dx = xx + hw * .62, dw = fh * .16, dh = fh * .34; g.fillStyle = '#0a0a0c'; g.fillRect(dx, hb - dh, dw, dh); g.fillStyle = '#16120e'; g.fillRect(dx - dw * .12, hb - dh - fh * .03, dw * 1.24, fh * .03); }
    if (hs.grille && !hs.lit) { const gx = xx + hw * .22, gw = fh * .12, gh = fh * .1, gyy = top + fh * .16; g.fillStyle = '#0c0b0b'; g.fillRect(gx, gyy, gw, gh); g.strokeStyle = 'rgba(70,56,40,.5)'; g.beginPath(); for (let c = 1; c < 4; c++) { g.moveTo(gx + gw * c / 4, gyy); g.lineTo(gx + gw * c / 4, gyy + gh); } g.stroke(); }
    q = g.createLinearGradient(xx, 0, xx + hw, 0); q.addColorStop(0, 'rgba(0,0,0,.22)'); q.addColorStop(.4, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(xx, top, hw, hb - top);
    if (hs.lit) {
      const wx = xx + hw * .25, wy = top + fh * .16, a = .6 + .12 * Math.sin(T * 2.3 + hs.ph);
      g.fillStyle = `rgba(226,160,84,${a.toFixed(3)})`; g.fillRect(wx, wy, fh * .08, fh * .11);
      g.strokeStyle = '#0d0b09'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(wx + fh * .04, wy); g.lineTo(wx + fh * .04, wy + fh * .11); g.moveTo(wx, wy + fh * .055); g.lineTo(wx + fh * .08, wy + fh * .055); g.stroke();
      g.globalCompositeOperation = 'lighter'; F.glow(g, wx + fh * .04, wy + fh * .05, fh * .8, '226,160,84', .14); g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(226,160,84,.08)'; g.fillRect(wx - fh * .03, wy + fh * .11, fh * .14, hb - wy - fh * .11); // its light down the wet wall
      lights.push([wx + fh * .04, wy + fh * .05, fh * .8, '230,170,100', .32]);
    }
  }
  q = g.createLinearGradient(0, hb - fh * 1.1, 0, hb); q.addColorStop(0, 'rgba(46,50,60,0)'); q.addColorStop(1, 'rgba(46,50,60,.5)'); g.fillStyle = q; g.fillRect(0, hb - fh * 1.1, W, fh * 1.1); // the rain's mist
  // ----- the near world, scaled about his feet as the camera draws back -----
  g.save(); g.translate(ax, gy); g.scale(z, z); g.translate(-ax, -gy);
  const xl = ax - ax / z - 10, xr = ax + (W - ax) / z + 10; // what the scaled frame shows
  // the shelter (ظلّة): its back wall, floor and mats, the sleepers, the posts, the frond roof
  const zx0 = X(Z1), zx1 = X(Z0), eave = gy - fh * 1.55, LX = [X(Z0 + fh * .45), X(sleepU(5) + SPS * .5)], lx = LX[0], ly = eave + fh * .42;
  const fl = .85 + .1 * Math.sin(T * 7.3) + .05 * Math.sin(T * 13.1), lamp = (sx) => Math.max(0, ...LX.map((l) => 1 - Math.abs(sx - l) / (fh * 3.2)));
  if (zx1 > xl && zx0 < xr) {
    q = g.createLinearGradient(0, eave, 0, ys); q.addColorStop(0, '#0b0b0e'); q.addColorStop(1, '#18161a'); g.fillStyle = q; g.fillRect(zx0, eave, zx1 - zx0, ys - eave + 2);
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; for (let y = eave + fh * .2; y < ys; y += Math.max(8, fh * .07)) { g.beginPath(); g.moveTo(zx0, y); g.lineTo(zx1, y); g.stroke(); }
    q = g.createLinearGradient(0, ys, 0, gy); q.addColorStop(0, '#1d1a18'); q.addColorStop(1, '#141312'); g.fillStyle = q; g.fillRect(zx0, ys, zx1 - zx0, gy - ys); // the dry floor under the roof
    g.globalCompositeOperation = 'lighter'; // the lamp's light on the back wall and the floor
    for (const l of LX) { F.glow(g, l, ly + fh * .3, fh * 2.4, '200,130,60', .3 * fl); g.save(); g.translate(l, ys + fh * .05); g.scale(1, .22); F.glow(g, 0, 0, fh * 3, '220,150,70', .32 * fl); g.restore(); }
    g.globalCompositeOperation = 'source-over';
    for (let j = 0; j < NS; j++) {
      const sx = X(sleepU(j)), sl = SLEEP[j], L = fh * sl.L;
      if (sx < xl - L || sx > xr + L) continue;
      g.fillStyle = '#2b2219'; g.beginPath(); g.moveTo(sx - L * .62, ys + fh * .06); g.lineTo(sx + L * .58, ys + fh * .06); g.lineTo(sx + L * .5, ys - fh * .02); g.lineTo(sx - L * .54, ys - fh * .02); g.fill(); // the mat
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; for (let c = -5; c <= 5; c++) { g.beginPath(); g.moveTo(sx + c * L * .1, ys - fh * .02); g.lineTo(sx + c * L * .11, ys + fh * .06); g.stroke(); }
      const near = Math.max(lamp(sx), j === rowJ ? .6 : j < rowJ ? .2 : 0), body = ['#161117', '#19130e', '#121419'][Math.floor(sl.tone * 3)];
      // the loaves he slips to this one (drawn first: the cloak's edge covers their top)
      const given = rowJ < 0 ? 0 : j < rowJ || p >= .965 ? GIVE[j] : j > rowJ ? 0 : Array.from({ length: GIVE[j] }, (_, m) => ff >= .44 + (m + .8) * .42 / GIVE[j]).filter(Boolean).length;
      for (let m = 0; m < given; m++) loaf(g, sx + sl.dir * L * (.1 - m * .22), ys + fh * .015 - m * fh * .008, fh * .072, .3 + .6 * near);
      fillPath(g, LIE, sx, ys + fh * .01, L * sl.dir, L * (1 + sl.curl * .25), body, `rgba(230,160,90,${(.4 * near * fl).toFixed(3)})`, 0, -.012);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.8, fh * .008); g.beginPath(); g.moveTo(sx - L * .25 * sl.dir, ys - fh * .1); g.quadraticCurveTo(sx, ys - fh * .06, sx + L * .3 * sl.dir, ys - fh * .08); g.stroke(); // a fold
    }
    // the posts: palm trunks; the beam; the roof of fronds with its ragged eave
    for (let u = Z0; u <= Z1 + 1; u += SPS * 2) {
      const px = X(u > Z1 - SPS ? Z1 : u), pw = fh * .07;
      q = g.createLinearGradient(px - pw, 0, px + pw, 0); q.addColorStop(0, '#1d1712'); q.addColorStop(.5, '#2b221a'); q.addColorStop(1, '#120e0b'); g.fillStyle = q; g.fillRect(px - pw / 2, eave, pw, gy - fh * .04 - eave);
      g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; for (let y = eave + 6; y < gy - fh * .05; y += fh * .06) { g.beginPath(); g.moveTo(px - pw / 2, y); g.lineTo(px + pw / 2, y + 2); g.stroke(); }
      const pl = lamp(px), nl = LX.reduce((a, b) => (Math.abs(b - px) < Math.abs(a - px) ? b : a)); if (pl > 0) { g.fillStyle = `rgba(240,160,80,${(.25 * pl * fl).toFixed(3)})`; g.fillRect(px + (px < nl ? pw * .2 : -pw * .5), eave, pw * .3, gy - fh * .04 - eave); }
      if (u > Z1 - SPS) break;
    }
    g.fillStyle = '#1a140f'; g.fillRect(zx0 - fh * .1, eave - fh * .06, zx1 - zx0 + fh * .2, fh * .07);
    g.fillStyle = '#0f0c0a'; g.beginPath(); g.moveTo(zx0 - fh * .25, eave - fh * .02); g.lineTo(zx0 - fh * .1, eave - fh * .32); g.lineTo(zx1 + fh * .1, eave - fh * .32); g.lineTo(zx1 + fh * .25, eave - fh * .02); g.closePath(); g.fill();
    g.strokeStyle = '#0f0c0a'; g.lineWidth = Math.max(1, fh * .01); // the fronds hang ragged from the eave
    for (let x = zx0 - fh * .22, n = 0; x < zx1 + fh * .22; x += fh * .03, n++) { const [, fl2, fs] = FROND[n % FROND.length]; g.beginPath(); g.moveTo(x, eave - fh * .03); g.lineTo(x + fs * fh * .04, eave + fh * .06 * fl2); g.stroke(); }
    g.strokeStyle = 'rgba(80,66,46,.3)'; g.lineWidth = 1; for (let x = zx0; x < zx1; x += fh * .045) { g.beginPath(); g.moveTo(x, eave - fh * .3); g.lineTo(x - fh * .03, eave - fh * .04); g.stroke(); } // the fronds' ribs
    g.fillStyle = 'rgba(150,160,180,.14)'; g.fillRect(zx0 - fh * .1, eave - fh * .32, zx1 - zx0 + fh * .2, 1);
    // the lamp hanging from the beam
    for (const l of LX) if (l > xl && l < xr) {
      g.strokeStyle = '#0e0b08'; g.lineWidth = 1; g.beginPath(); g.moveTo(l, eave); g.lineTo(l, ly - fh * .05); g.stroke();
      g.fillStyle = '#3a2a1c'; g.beginPath(); g.ellipse(l, ly, fh * .04, fh * .022, 0, 0, TAU); g.fill();
      g.globalCompositeOperation = 'lighter'; F.glow(g, l, ly - fh * .02, fh * .5, '255,190,110', .55 * fl); F.glow(g, l, ly - fh * .02, fh * .1, '255,230,180', .8 * fl); g.globalCompositeOperation = 'source-over';
    }
  }
  // ----- the path: wet earth, the puddles holding the light -----
  q = g.createLinearGradient(0, gy - fh * .04, 0, gy + Hh); q.addColorStop(0, '#16171b'); q.addColorStop(.05, '#1e1f24'); q.addColorStop(.3, '#0f1013'); q.addColorStop(1, '#050506');
  g.fillStyle = q; g.fillRect(xl, gy - fh * .04, xr - xl, Hh * 1.5);
  for (const pd of PUD) {
    const px = X(pd.u * fh), py = gy + fh * (.06 + pd.v * .38), pw = fh * pd.w * (.7 + pd.v * .7), ph = pw * .1;
    if (px < xl - pw * 2 || px > xr + pw * 2) continue;
    const pp = new Path2D(); pp.ellipse(px, py, pw, ph, 0, 0, TAU);
    for (const [ou, ov, os] of pd.lobes) { pp.moveTo(px + ou * pw * 1.4 + pw * os, py + ov * ph); pp.ellipse(px + ou * pw * 1.4, py + ov * ph, pw * os, ph * os, 0, 0, TAU); }
    g.fillStyle = 'rgba(40,44,54,.55)'; g.fill(pp);
    g.save(); g.clip(pp); g.fillStyle = 'rgba(120,130,150,.12)'; g.fillRect(px - pw * .6, py - ph * .3, pw * .9, 1); // the sky's sheen
    const ln = lamp(px); if (ln > 0) { g.globalCompositeOperation = 'lighter'; g.translate(px, py); g.scale(1, .12); F.glow(g, 0, 0, pw * 1.2, '230,150,70', .35 * ln * fl); g.scale(.12, 4); for (const l of LX) if (Math.abs(l - px) < pw) F.glow(g, (l - px) / .12, 0, ph * 2.4, '255,180,100', .7 * ln * fl); g.globalCompositeOperation = 'source-over'; } // the lamp held in the water
    g.restore();
    g.strokeStyle = 'rgba(190,200,215,.18)'; g.lineWidth = 1;
    for (let c = 0; c < 2; c++) { const lf = wrap(T * .9 + pd.u * .37 + c * .5, 1), rx = pw * (.05 + .22 * lf), cx = px + (c - .5) * pw * .6; g.globalAlpha = 1 - lf; g.beginPath(); g.ellipse(cx, py, rx, rx * .16, 0, 0, TAU); g.stroke(); }
    g.globalAlpha = 1;
  }
  // ----- the sack and the bread on the ground -----
  const fall = seg(p, .47, .482), burst = (j) => seg(p, .478 + j * .0011, .49 + j * .0011);
  const sackGroundX = X(-fh * .2), sackGroundY = gy + fh * .03;
  const lift = smooth(seg(p, .556, .58)), up = smooth(seg(p, .752, .78));
  const fill = .45 + .8 * Math.min(NL, gk) / NL;
  const given = rowJ < 0 ? 0 : GIVE.slice(0, rowJ).reduce((a, b) => a + b, 0) + (p >= .965 ? GIVE[rowJ] : Array.from({ length: GIVE[rowJ] }, (_, m) => smooth(seg(ff, .44 + (m + .15) * .42 / GIVE[rowJ], .44 + (m + .8) * .42 / GIVE[rowJ]))).reduce((a, b) => a + b, 0));
  const sackK = p < .47 ? 1 : p < .78 ? fill : 1.25 - .8 * given / GSUM;
  const hx = X(hu), holdX = hx, holdY = gy - fh * .3;
  for (let j = 0; j < NL; j++) { // the loaves lie where they fell until they are gathered
    const lo = LOAF[j], b = burst(j); if (b <= 0) continue;
    const gw = gk - PICK.indexOf(j); if (gw >= 1) continue;
    const tx = X(loafU(j)), ty = gy + fh * (.03 + lo.dv), sx = sackGroundX, sy = sackGroundY - fh * .06;
    let px = mix(sx, tx, b), py = mix(sy, ty, b) - Math.sin(b * Math.PI) * fh * lo.h;
    if (gw > 0) { const tk = smooth(seg(gw, .4, .9)), lf = smooth(seg(gw, .2, .4)); px = mix(tx, holdX, tk); py = mix(ty - fh * .1 * lf, holdY - fh * .22, tk) - Math.sin(tk * Math.PI) * fh * .2; }
    loaf(g, px, py, fh * .054 * lo.s, .2);
  }
  // ----- al-Mu'alla -----
  const mx = X(mu), mh = fh * .97;
  if (mx > xl - fh && mx < xr + fh) {
    if (p >= .59 && p < .7) { const lt = smooth(seg(gf, .1, .3)) * (1 - smooth(seg(gf, .45, .7))); if (lt > 0) mHand = [mix(.25, (X(loafU(PICK[gi])) - mx) / -mh, lt), mix(-.3, .02, lt)]; }
    if (p >= .725 && p < .78) { const ok = bell(seg(p, .728, .765)); if (ok > 0) mHand = [mix(.1, (holdX - mx) / -mh, ok), mix(-.5, (holdY - fh * .3 - gy) / mh, ok)]; }
    g.fillStyle = 'rgba(2,2,4,.4)'; g.beginPath(); g.ellipse(mx, gy + 2, fh * .18, fh * .025, 0, 0, TAU); g.fill();
    man(g, mx, gy + fh * .01, mh, -1, { walk: mWalk, ph: mu / (mh * .16), bend, hand: mHand }, '#0a0a0d', 'rgba(150,160,182,.3)');
  }
  // ----- him -----
  let glowAt = null;
  if (window.Holy) {
    const o = { who: 'sadiq', pose: mode, x: hx, y: gy, h: fh, t: T, phase: hu / (fh * .8), amb: .3, glow: .4 };
    const holding = p >= .556 && p < .78 && up < .5;
    if (holding) o.arms = [[-.13, mix(-.36, -.42, lift)], [.13, mix(-.36, -.42, lift)]];
    if (p >= .752 && p < .78) o.arms = [[-.13, mix(-.42, -.82, up)], [.13, mix(-.42, -.82, up)]];
    g.fillStyle = 'rgba(2,2,4,.4)'; g.beginPath(); g.ellipse(hx, gy + 2, fh * .22, fh * .03, 0, 0, TAU); g.fill();
    const onNeck = p < .47 || p >= .78 || (p >= .752 && up >= .5);
    const hd = Holy.head(o); glowAt = hd;
    if (onNeck && bow < 1) { g.globalAlpha = 1 - bow; neckSack(g, hd, sackK * (p < .47 ? 1 - fall : 1), '230,180,120'); g.globalAlpha = 1; }
    if (bow < 1) { o.alpha = 1 - bow; Holy.draw(g, o); }
    if (bow > 0) { // bowing over a sleeper, the sack across his back
      const ob = { ...o, pose: 'ruku', flip: true, alpha: bow }; delete ob.arms;
      Holy.draw(g, ob); g.globalAlpha = bow; bag(g, hx + fh * .24, gy - fh * .02, fh * .3 * Math.max(.5, sackK * .8), 0, 0, 0, '230,180,120'); g.globalAlpha = 1; // set down at his heel while he bends
    }
    // the sack: falling from his neck; lying; picked up; held open in front of him as it fills; lifted onto his neck
    if (p >= .47 && p < .58) {
      const fx = mix(hx + hd.r * 3, sackGroundX, fall), fy = mix(hd.y + hd.r * 4, sackGroundY, ease.in(fall));
      bag(g, mix(fx, holdX, lift), mix(fy, holdY + fh * .1, lift), fh * mix(.34, .26 + .2 * fill, lift), lift, (1 - lift) * Math.min(1, fall * 1.5) * 1.45, fill * lift);
    } else if (holding) bag(g, holdX, holdY + fh * .1, fh * (.26 + .2 * fill), 1, 0, c01(gk / NL));
    else if (p >= .752 && p < .78) bag(g, holdX, mix(holdY + fh * .1, hd.y + hd.r * 1.5, up * 2), fh * (.26 + .2 * fill), 1 - up * 2, 0, 1);
    // a loaf in his hand, on its way under a sleeper's cloak
    if (rowJ >= 0 && bow > .5 && p < .965) {
      const hnx = hx - fh * .11, hny = gy - fh * .28, sx = X(sleepU(rowJ)), sl = SLEEP[rowJ];
      for (let m = 0; m < GIVE[rowJ]; m++) {
        const w0 = .44 + m * .42 / GIVE[rowJ], w1 = w0 + .42 / GIVE[rowJ], k = smooth(seg(ff, w0 + .15 * (w1 - w0), w0 + .8 * (w1 - w0)));
        if (ff < w0 + .05 * (w1 - w0) || ff >= w0 + .8 * (w1 - w0)) continue;
        loaf(g, mix(hnx, sx + sl.dir * fh * sl.L * (.1 - m * .22), k), mix(hny, ys + fh * .015 - m * fh * .008, k), fh * .072, .6);
      }
    }
    // «بسم الله، اللهمّ ردّ علينا»: his words over him, cut from the caption
    const wa = bell(seg(p, .488, .575));
    if (wa > 0) {
      const txt = enTr('بسم الله، اللهمّ ردّ علينا'), fs = Math.max(13, fh * (wide ? .1 : .12));
      g.font = `${fs}px ${FONT.naskh}`; g.textAlign = 'center'; g.direction = /[\u0600-\u06ff]/.test(txt) ? 'rtl' : enDir(); g.fillStyle = `rgba(243,217,143,${(.85 * wa).toFixed(3)})`;
      g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 8; g.fillText(txt, enFit(g, txt, hx), hd.y - fh * .3); g.shadowBlur = 0;
    }
  }
  // the eaves drip in front of the shelter
  if (zx1 > xl && zx0 < xr) {
    g.strokeStyle = 'rgba(176,188,206,.3)'; g.lineWidth = 1; g.beginPath();
    for (let x = Math.max(zx0, xl), n = 0; x < Math.min(zx1, xr); x += fh * .09, n++) { const lf = wrap(T * 1.6 + n * .618, 1), y = eave + fh * .05 + lf * (gy - eave); g.moveTo(x, y); g.lineTo(x, y + fh * .06); }
    g.stroke();
  }
  g.restore();
  // ----- the drizzle over everything, warmed where it passes the lamp and his light; splashes on the path -----
  const sc = (x, y) => [ax + (x - ax) * z, gy + (y - gy) * z];
  if (zx1 > xl && zx0 < xr) for (const l of LX) { const [a, b] = sc(l, ly); lights.push([a, b, fh * 1.6 * z, '255,190,120', .55 * fl]); }
  if (glowAt) { const [a, b] = sc(glowAt.x, glowAt.y); lights.push([a, b, fh * .7 * z, '255,214,150', .35]); }
  rain(g, W, Hh, T, .2, wide ? 260 : 160, lights);
  g.strokeStyle = 'rgba(190,200,215,.22)'; g.lineWidth = 1;
  for (const sp of SPLASH) { const lf = wrap(T * sp.sp + sp.ph, 1), x = sp.u * W, y = gy + (sp.v * .9 + .02) * (Hh - gy), r = 2 + lf * 6; g.globalAlpha = 1 - lf; g.beginPath(); g.ellipse(x, y, r, r * .25, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
  q = g.createRadialGradient(W * .4, gy - fh * .6, fh, W * .4, gy - fh * .6, Math.hypot(W, Hh) * .75); q.addColorStop(0, 'rgba(2,2,4,0)'); q.addColorStop(1, 'rgba(2,2,4,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

S.jirab = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    if (!F) return; shapes();
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, T = reduced && t === 0 ? 2.3 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (p < .375) night1(g, st, p, T, W, Hh, d, wide); else night2(g, st, p, T, W, Hh, d, wide);
    const dip = bell(seg(p, .345, .405));
    if (dip > 0) { g.fillStyle = `rgba(3,4,6,${Math.min(1, dip * 1.25).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
  },
};
})();
