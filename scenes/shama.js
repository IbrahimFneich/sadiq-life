(() => {
// الكتاب والشمعة (al-Kafi 1:310 h13, Abu Ayyub al-Nahwi; the chain has «عن سهلٍ أو غيره», and the chips say so). al-Mansur
// sends for him in the depth of the night; he sits on a chair, a candle before him, a letter in his hand; he throws the
// letter to him weeping: Muhammad b. Sulayman writes that Ja'far b. Muhammad has died; «اكتب»: if he named one man as his
// heir, bring him forward and strike his neck; the answer: he named five, al-Mansur first. The last line «ليس إلى قتل
// هؤلاء سبيل» is not in al-Kafi's Abu Ayyub report: it ends al-Nadr b. Suwayd's version (h14, 1:311) and al-Tusi's
// chainless telling of Abu Ayyub's own report (al-Ghayba 198, with the same five), and the last caption says so. No death
// is drawn and no holy figure: al-Mansur and Abu Ayyub are faceless silhouettes, al-Mansur in profile against his candle.
//   -.05–.2  the room at night: al-Mansur on his chair, the candle before him, a letter held to its light; Abu Ayyub comes in
//   .2–.43   he greets; the letter is thrown to him; al-Mansur weeps (head bowed three times, a sleeve over the face)
//   .44–.6   «اكتب»: Abu Ayyub sits by the candle and writes; al-Mansur leans to the light and his shadow climbs the wall
//   .6–.71   Abu Ayyub takes the letter out; the candle burns down and goes out; another night, a new candle
//   .71–.86  the answer held to the candle; the five names come onto the wall one by one, right to left
//   .86–1.05 he lowers it to his lap; his shadow settles; the names stay (the still frame, data-rest .95)
// The room is painted once per size as plain colour (plaster, dado, frieze, carpet), then lit every frame by one multiply
// pass of a radial light from the flame, so the light follows the candle as it burns down and flickers. The shadows on the
// wall are the same figure paths scaled about the flame into a quarter-size buffer (soft edges for free).
// Invented: the room (plaster wall, painted dado and frieze, ceiling beams, the arch onto the night with its roofs and
// palms, the curtained door), the carpet, the brass candlestick, the chair's form, al-Mansur's black robe and tall cap,
// Abu Ayyub's dress, his reading by the candle and writing seated on the floor, the letter's flight, the three bows of
// the weeping, the shadows, the candle burning down and going out, a second night for the answer (the report gives no
// interval), the answer as a sheet in al-Mansur's hand, the names written on the wall, the dust in the light.
const F = S.suruj && S.suruj.F;
if (!F) return;
const R = rng(1310);
const STARS = Array.from({ length: 70 }, () => [R(), R() ** 1.3, .5 + R() * .9, .25 + R() * .6, .5 + R() * 1.5, R() * TAU]);
const MOTES = Array.from({ length: 44 }, () => ({ u: R() * 2 - 1, v: R(), sp: .015 + R() * .03, ph: R() * TAU, r: .6 + R() * 1.1 }));
const LEN = Array.from({ length: 12 }, () => .55 + R() * .4);
const NAMES = ['أبو جعفر المنصور', 'محمّد بن سليمان', 'عبد الله', 'موسى', 'حميدة'];
const P2 = (parts) => () => { const q = new Path2D(); parts.push(q); return q; };

// two-bone arm: the elbow sits below the shoulder→hand line; the hand is pulled in to the arm's reach
function arm(s, h, l1, l2) {
  let dx = h[0] - s[0], dy = h[1] - s[1], L = Math.hypot(dx, dy) || 1e-6;
  if (L > l1 + l2 - 1e-3) { const k = (l1 + l2 - 1e-3) / L; dx *= k; dy *= k; h = [s[0] + dx, s[1] + dy]; L = l1 + l2 - 1e-3; }
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), e = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / L, uy = dy / L;
  let px = -uy, py = ux; if (py < 0) { px = -px; py = -py; }
  return [s, [s[0] + ux * a + px * e, s[1] + uy * a + py * e], h];
}
const rot = (o, c, s) => (q) => [o[0] + q[0] * c - q[1] * s, o[1] + q[0] * s + q[1] * c];

// ---------- the figures (units: a standing man = 1; y up is negative; facing +x) ----------
// the chair, seen from the side: a high back post with a finial, the seat, a front leg, a stretcher, an arm (made once)
const CHAIR = [];
{
  const P = P2(CHAIR);
  F.limb(P(), [[-.185, 0], [-.18, -.3], [-.168, -.62], [-.155, -.86]], [.016, .018, .017, .014]);
  P().arc(-.155, -.89, .024, 0, TAU);
  F.blob(P(), [[-.2, -.3], [-.184, -.82], [-.145, -.84], [-.14, -.3]]);
  P().rect(-.21, -.315, .32, .038);
  F.limb(P(), [[.09, -.29], [.094, -.15], [.1, 0]], [.015, .012, .015]);
  F.limb(P(), [[-.18, -.09], [.095, -.09]], [.009, .009]);
  F.limb(P(), [[-.17, -.5], [0, -.49], [.1, -.485]], [.013, .012, .012]);
  F.limb(P(), [[.095, -.29], [.1, -.49]], [.012, .012]);
  P().arc(.1, -.505, .02, 0, TAU);
}
const TORSO = [[-.1, .03], [-.13, -.08], [-.125, -.22], [-.1, -.31], [-.05, -.355], [.04, -.355], [.085, -.32], [.105, -.2], [.115, -.06], [.12, .03]];
const LAP = [[-.15, -.25], [-.14, -.33], [0, -.37], [.16, -.37], [.225, -.34], [.24, -.25], [.25, -.1], [.275, 0], [.1, 0], [.115, -.13], [.1, -.25], [-.05, -.26]];
const CAP = [[-.06, -.02], [-.052, -.1], [-.04, -.17], [-.018, -.195], [.022, -.19], [.044, -.162], [.056, -.09], [.064, -.02]];
// al-Mansur seated: o.lean (to the candle), o.bow (head), o.hx/o.hy the near hand, o.weep (the sleeve to the face), o.tr
function mansur(o) {
  const parts = [], P = P2(parts), A = o.lean * .34 + (o.tr || 0), hip = [-.03, -.3], T = rot(hip, Math.cos(A), Math.sin(A));
  F.limb(P(), [T([.02, -.29]), [.1, -.39], [.2, -.375]], [.042, .04, .05]); // the far sleeve on the lap
  F.blob(P(), LAP);
  F.blob(P(), TORSO.map(T));
  const N = T([.01, -.35]), B = A + o.bow * .55, H = rot(N, Math.cos(B), Math.sin(B)), hc = H([.012, -.07]), C = rot(hc, Math.cos(B), Math.sin(B));
  P().arc(hc[0], hc[1], .062, 0, TAU);
  F.blob(P(), CAP.map(C));
  const tb = C([0, -.035]); P().ellipse(tb[0], tb[1], .075, .03, B, 0, TAU);
  const sh = T([.015, -.31]), w = o.weep || 0;
  const pts = arm(sh, [mix(o.hx, hc[0] + .06, w), mix(o.hy, hc[1] + .06, w)], .17, .17);
  F.limb(P(), pts, [.046, .042, mix(.052, .04, w)]); P().arc(pts[2][0], pts[2][1], mix(.05, .04, w), 0, TAU); // the sleeve's end, rounded
  return { parts, hand: pts[2], head: hc };
}
const AB0 = [[-.13, -.08], [-.145, -.3], [-.14, -.5], [-.13, -.66], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.62], [.13, -.45], [.14, -.28], [.13, -.08]];
const AB1 = [[-.15, 0], [-.15, -.1], [-.12, -.26], [-.105, -.4], [-.095, -.48], [-.045, -.535], [.065, -.535], [.1, -.48], [.1, -.36], [.16, -.25], [.31, -.21], [.33, 0]];
// Abu Ayyub: o.sit 0..1 (standing → sitting on the floor, the near knee up), o.walk with o.ph, o.hx/o.hy, o.bow
function scribe(o) {
  const parts = [], P = P2(parts), s = o.sit || 0, sw = o.walk ? Math.sin(o.ph) : 0;
  if (s < .5) { const k = 1 - s * 2; F.limb(P(), [[-.03, -.25], [-.03 + sw * .06 * k, -.12], [-.04 + sw * .1 * k, 0]], [.04, .034, .03]); F.limb(P(), [[.03, -.25], [.03 - sw * .06 * k, -.12], [.04 - sw * .1 * k, 0]], [.04, .034, .03]); }
  F.blob(P(), AB0.map((q, i) => [mix(q[0], AB1[i][0], s), mix(q[1], AB1[i][1], s)]));
  const hc = [mix(.02, .035, s) + (o.bow || 0) * .03, mix(-.92, -.615, s) + (o.bow || 0) * .02];
  P().arc(hc[0], hc[1], .066, 0, TAU);
  F.blob(P(), [[hc[0] - .075, hc[1] - .02], [hc[0] - .06, hc[1] - .085], [hc[0] + .02, hc[1] - .1], [hc[0] + .08, hc[1] - .06], [hc[0] + .075, hc[1] - .015]]); // a small turban
  const pts = arm([mix(.05, .06, s), mix(-.8, -.49, s)], [o.hx, o.hy], .15, .15);
  F.limb(P(), pts, [.036, .032, .04]); P().arc(pts[2][0], pts[2][1], .036, 0, TAU);
  return { parts, hand: pts[2], head: hc };
}
// fill a figure's paths at (x, y), height h, facing dir; rim: a warm edge laid under the fill, rx units toward the light
function paint(g, parts, x, y, h, dir, col, rim, rx) {
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(rx, -.005); g.fillStyle = rim; for (const q of parts) g.fill(q); g.restore(); }
  g.fillStyle = col; for (const q of parts) g.fill(q);
  g.restore();
}
// a sheet of paper: lit 0..1, n lines of abstract writing (no readable text), right to left, wr 0..1 how much is written
function sheet(g, x, y, w, h, r, lit, n, wr, back = 0) {
  g.save(); g.translate(x, y); g.rotate(r);
  g.fillStyle = `rgb(${Math.round(mix(34, 238, lit))},${Math.round(mix(30, 222, lit))},${Math.round(mix(26, 188, lit))})`;
  g.fillRect(-w / 2, -h / 2, w, h);
  if (back > 0) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,190,110,${(.45 * back).toFixed(3)})`; g.fillRect(-w / 2, -h / 2, w, h); g.globalCompositeOperation = 'source-over'; }
  g.strokeStyle = `rgba(36,24,14,${(.8 * Math.max(lit, back)).toFixed(3)})`; g.lineWidth = Math.max(.5, h * .045);
  const all = n * wr;
  for (let i = 0; i < n && i < all; i++) {
    const yy = -h / 2 + h * (.2 + i * (.62 / Math.max(1, n - 1))), x0 = w * .38, len = w * .76 * LEN[i % LEN.length] * Math.min(1, all - i);
    g.beginPath(); g.moveTo(x0, yy); for (let k = 1; k <= 6; k++) g.lineTo(x0 - len * k / 6, yy + Math.sin(i * 3 + k * 2.1) * h * .02); g.stroke();
  }
  g.restore();
}
// key poses for al-Mansur: p, lean, bow, hand x, hand y (units, from his feet), weep
const MK = [
  [-.05, .06, .3, .22, -.53, 0], [.2, .06, .3, .22, -.53, 0], [.235, .02, .1, .2, -.52, 0], [.262, 0, .06, .09, -.63, 0],
  [.285, .1, .1, .36, -.5, 0], [.31, .1, .3, .22, -.58, .4], [.335, .16, .62, .2, -.6, 1], [.42, .16, .62, .2, -.6, 1],
  [.465, .1, .1, .24, -.46, 0], [.5, .34, .1, .3, -.47, 0], [.6, .44, .12, .31, -.45, 0], [.645, .12, .15, .16, -.37, 0],
  [.7, .1, .18, .24, -.57, 0], [.84, .16, .3, .25, -.56, 0], [.9, .05, .36, .16, -.37, 0], [1.05, .05, .36, .16, -.37, 0],
];
function keyAt(K, p) {
  if (p <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (p <= K[i][0]) { const a = K[i - 1], b = K[i], k = smooth((p - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
  return K[K.length - 1].slice(1);
}
const archPath = (q, x0, x1, yb, yt) => { const xm = (x0 + x1) / 2, sp = (yt + (x1 - x0) * .55); q.moveTo(x0, yb); q.lineTo(x0, sp); q.quadraticCurveTo(x0, yt + (sp - yt) * .25, xm, yt); q.quadraticCurveTo(x1, yt + (sp - yt) * .25, x1, sp); q.lineTo(x1, yb); q.closePath(); };

// ---------- the layout per size ----------
function layout(W, Hh) {
  const wide = W > 640;
  if (wide) {
    const hM = Math.min(Hh * .44, W * .3), gy = Hh * .86, wb = gy - hM * .27, mx = W * .2, cx = mx + hM * .44;
    return { wide, hM, gy, wb, mx, cx, ax: cx + hM * .45, asx: cx + hM * .5, d0: W * .49, d1: W * .49 + hM * .34, a0: W * .035, a1: W * .095, at: Hh * .08, ab: Hh * .27, nx: cx - hM * .02, nfs: hM * .085, ndy: hM * .135 };
  }
  const hM = Math.min(W * .6, Hh * .27), gy = Hh * .9, wb = gy - hM * .37, mx = W * .25, cx = mx + hM * .44;
  return { wide, hM, gy, wb, mx, cx, ax: cx + hM * .4, asx: cx + hM * .48, d0: W * .86, d1: W * .82 + hM * .34, a0: 0, a1: 0, at: 0, ab: 0, nx: cx - hM * .02, nfs: Math.max(15, hM * .085), ndy: Math.max(22, hM * .125) };
}
// the room's own colours, before any light (plaster, the painted dado and frieze, beams, the arch's reveal, the door, floor, carpet)
function paintRoom(W, Hh, d, L) {
  const c = F.mk(Math.ceil(W * d), Math.ceil(Hh * d)), q = c.getContext('2d'), r = rng(310), { hM, wb, gy } = L;
  q.scale(d, d);
  let gr = q.createLinearGradient(0, 0, 0, wb); gr.addColorStop(0, '#8a7860'); gr.addColorStop(1, '#a8916f');
  q.fillStyle = gr; q.fillRect(0, 0, W, wb);
  for (let i = 0; i < 80; i++) { // soft mottling of the plaster
    const x = r() * W, y = r() * wb, rr = hM * (.15 + r() * .6), a = .05 + r() * .07, lt = r() > .5;
    gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, lt ? `rgba(255,240,215,${a})` : `rgba(60,44,28,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  for (let i = 0, n = W * wb / 80; i < n; i++) { q.fillStyle = r() > .5 ? `rgba(255,246,228,${(.04 + r() * .06).toFixed(3)})` : `rgba(40,30,20,${(.04 + r() * .06).toFixed(3)})`; q.fillRect(r() * W, r() * wb, 1.3, 1.3); }
  // the painted dado and its border; a stucco frieze above (interlaced rings)
  const dy0 = wb - hM * .3;
  gr = q.createLinearGradient(0, dy0, 0, wb); gr.addColorStop(0, '#6c3a2a'); gr.addColorStop(1, '#4e281e'); q.fillStyle = gr; q.fillRect(0, dy0, W, wb - dy0);
  q.fillStyle = '#2c3350'; q.fillRect(0, dy0, W, hM * .03); q.fillStyle = '#c9b48a'; q.fillRect(0, dy0 + hM * .03, W, hM * .006);
  q.strokeStyle = 'rgba(214,190,140,.35)'; q.lineWidth = Math.max(.8, hM * .004);
  for (let x = hM * .06; x < W; x += hM * .16) { q.beginPath(); q.moveTo(x, dy0 + hM * .17); q.lineTo(x + hM * .04, dy0 + hM * .1); q.lineTo(x + hM * .08, dy0 + hM * .17); q.lineTo(x + hM * .04, dy0 + hM * .24); q.closePath(); q.stroke(); }
  const fy = L.wide ? Hh * .025 : wb - hM * 1.9, fh = hM * .06;
  q.fillStyle = '#b7a17c'; q.fillRect(0, fy, W, fh); q.fillStyle = 'rgba(70,52,32,.5)'; q.fillRect(0, fy, W, 1.2); q.fillRect(0, fy + fh - 1.2, W, 1.2);
  q.strokeStyle = 'rgba(70,52,32,.42)'; q.lineWidth = Math.max(.7, hM * .004);
  for (let x = 0; x < W + fh; x += fh) { q.beginPath(); q.arc(x, fy + fh / 2, fh * .36, 0, TAU); q.stroke(); q.beginPath(); q.arc(x + fh / 2, fy + fh / 2, fh * .36, 0, TAU); q.stroke(); }
  q.fillStyle = '#2b2018'; q.fillRect(0, 0, W, fy); // the ceiling's edge
  // a high window onto the night: its reveal and sill
  if (L.a1 > L.a0) {
    q.fillStyle = '#c2ab84'; q.beginPath(); archPath(q, L.a0 - hM * .02, L.a1 + hM * .03, L.ab + hM * .01, L.at - hM * .03); q.fill();
    q.fillStyle = '#7d6a50'; q.beginPath(); archPath(q, L.a0, L.a1 + hM * .015, L.ab, L.at - hM * .01); q.fill();
    q.fillStyle = '#b39c76'; q.fillRect(L.a0 - hM * .035, L.ab, L.a1 - L.a0 + hM * .07, hM * .018);
  }
  // the door: lintel and dark opening
  const dt = wb - hM * .64; q.fillStyle = '#3b2a1c'; q.fillRect(L.d0 - hM * .03, dt - hM * .05, L.d1 - L.d0 + hM * .06, hM * .05);
  q.fillStyle = '#c3ac85'; q.fillRect(L.d0 - hM * .025, dt, hM * .025, wb - dt); q.fillStyle = '#0e0c0b'; q.fillRect(L.d0, dt, L.d1 - L.d0, wb - dt);
  // the floor and the carpet (a red field, an indigo border with pale dots, rows of small lozenges)
  gr = q.createLinearGradient(0, wb, 0, Hh); gr.addColorStop(0, '#5b4b3b'); gr.addColorStop(1, '#3a3027'); q.fillStyle = gr; q.fillRect(0, wb, W, Hh - wb);
  const ct = wb + (gy - wb) * .2, cl = L.wide ? W * .08 : -W * .05, cr = L.wide ? W * .6 : W * 1.05, sk = (Hh - ct) * .35;
  const quad = (o) => { q.beginPath(); q.moveTo(cl + o, ct + o * .3); q.lineTo(cr - o, ct + o * .3); q.lineTo(cr - o + sk, Hh + 20); q.lineTo(cl + o - sk, Hh + 20); q.closePath(); };
  quad(0); q.fillStyle = '#23284a'; q.fill();
  quad(hM * .05); q.fillStyle = '#6a1f1c'; q.fill();
  q.save(); quad(hM * .05); q.clip();
  q.fillStyle = 'rgba(214,180,120,.24)';
  for (let y = ct + hM * .05, i = 0; y < Hh; y += hM * .06, i++) for (let x = cl - sk + (i % 2) * hM * .07; x < cr + sk; x += hM * .14) { const s = hM * .018 * (1 + (y - ct) / (Hh - ct)); q.beginPath(); q.moveTo(x, y - s); q.lineTo(x + s * 1.6, y); q.lineTo(x, y + s); q.lineTo(x - s * 1.6, y); q.fill(); }
  q.restore();
  q.fillStyle = 'rgba(220,200,160,.4)';
  for (let x = cl; x < cr; x += hM * .04) q.fillRect(x, ct + hM * .018, hM * .008, hM * .008);
  return c;
}

S.shama = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, T = reduced && t === 0 ? 1.7 : t;
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; st.L = layout(W, Hh); st.room = paintRoom(W, Hh, d, st.L);
      st.sb = F.mk(Math.max(1, cv.width >> 2), Math.max(1, cv.height >> 2)); st.sq = st.sb.getContext('2d');
    }
    const L = st.L, { hM, gy, wb, mx, cx } = L, hA = hM * .95;
    // ----- time: the first night (to the cut), the dark, the second night -----
    const night2 = p > .67, gut = 1 - smooth(seg(p, .628, .662)), relit = smooth(seg(p, .676, .712));
    const lightK = night2 ? relit : gut;
    const wax = night2 ? mix(1, .82, seg(p, .676, 1.05)) : mix(1, .42, seg(p, -.05, .66));
    const fl = .9 + .06 * Math.sin(T * 9.1) + .04 * Math.sin(T * 23.7 + 1.3), sway = Math.sin(T * 3.3) * .4 + Math.sin(T * 7.7) * .2;
    const fx = cx, fy = gy - hM * (.42 + .13 * wax) - hM * .035;
    // ----- the people at this p -----
    const [lean, bow, hx, hy, weep] = keyAt(MK, p);
    const sob = weep * (.6 * Math.sin(T * 11) + .4 * Math.sin(T * 17.3)) * .012, three = weep * .18 * Math.sin(seg(p, .33, .42) * Math.PI * 3) ** 2;
    const M = mansur({ lean, bow: bow + three, hx, hy, weep, tr: sob });
    // Abu Ayyub: in through the door, stands, catches the letter, reads it by the candle, sits and writes, takes it out
    const ent = ease.io(seg(p, .02, .17)), sit = smooth(seg(p, .43, .48)) * (1 - smooth(seg(p, .6, .625))), ex = ease.io(seg(p, .625, .668));
    const leaving = p > .6, dir = leaving && ex > 0 ? 1 : -1, abIn = p > .015 && ex < 1;
    let ax = mix(L.d0 + (L.d1 - L.d0) * .5, L.ax, ent), ay = mix(wb + (gy - wb) * .25, gy, ent);
    ax = mix(ax, L.asx, sit); if (ex > 0) { ax = mix(L.asx, L.d0 + (L.d1 - L.d0) * .5, ex); ay = mix(gy, wb + (gy - wb) * .25, ex); }
    const depth = mix(.84, 1, (ay - wb) / (gy - wb)), ah = hA * depth, walking = (ent > 0 && ent < 1) || (ex > 0 && ex < 1);
    const abA = c01(ent * 6) * (1 - c01((ex - .85) * 7));
    const greet = Math.sin(seg(p, .19, .235) * Math.PI), catchK = smooth(seg(p, .272, .3)), read = smooth(seg(p, .29, .31)) * (1 - smooth(seg(p, .425, .45)));
    const writeK = seg(p, .485, .6), place = Math.sin(seg(p, .44, .475) * Math.PI);
    let abH = [.12, -.5];
    abH = [mix(abH[0], .27, catchK), mix(abH[1], -.72, catchK)];
    abH = [mix(abH[0], .36, place), mix(abH[1], -.06, place)];
    if (p > .465 && p < .605) { const ln = (writeK * 6) % 1; abH = [mix(.3, .2, ln) + Math.sin(T * 14) * .006, -.3 + Math.sin(T * 9) * .006]; }
    if (leaving) abH = [.13, -.47];
    if (p < .27) abH = [.1, -.47];
    const A = scribe({ sit, walk: walking, ph: (ax - L.d0) / (ah * .3), hx: abH[0], hy: abH[1], bow: greet * .9 + read * .3 + (p > .48 && p < .6 ? .5 : 0) });
    // ----- camera: a slow push to the candle through the first night, a slow pull back through the second -----
    const Z = night2 ? mix(1.04, 1, ease.io(seg(p, .68, 1.05))) : 1 + .05 * ease.io(seg(p, -.05, .6)), zx = cx, zy = gy - hM * .7;
    const wt = () => g.setTransform(d * Z, 0, 0, d * Z, d * zx * (1 - Z), d * zy * (1 - Z));
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    wt();
    // ----- 1. the room's colours, the curtain -----
    g.drawImage(st.room, 0, 0, W, Hh);
    const open = Math.max(Math.sin(seg(p, .005, .16) * Math.PI), Math.sin(seg(p, .61, .675) * Math.PI)), dt = wb - hM * .64, dwid = L.d1 - L.d0;
    {
      const edge = L.d0 + dwid * (.04 + .82 * open);
      let q = g.createLinearGradient(L.d0, 0, L.d1, 0); for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, i % 2 ? '#5a2620' : '#7a3428');
      g.fillStyle = q; g.beginPath(); g.moveTo(edge, dt); g.lineTo(L.d1, dt); g.lineTo(L.d1, wb); g.quadraticCurveTo(mix(edge, L.d1, .4), wb - (wb - dt) * .25 * open, edge + Math.sin(T * 1.3) * hM * .004, wb - (wb - dt) * open * .3); g.closePath(); g.fill();
      q = g.createLinearGradient(L.d0, 0, edge, 0); for (let i = 0; i <= 4; i++) q.addColorStop(i / 4, i % 2 ? '#5a2620' : '#7a3428');
      if (open < .98) { g.fillStyle = q; g.beginPath(); g.moveTo(L.d0, dt); g.lineTo(edge, dt); g.lineTo(edge + Math.sin(T * 1.3) * hM * .004, wb); g.lineTo(L.d0, wb); g.closePath(); g.globalAlpha = 1 - open; g.fill(); g.globalAlpha = 1; }
    }
    // ----- 2. the shadows on the wall: the figure paths scaled about the flame into a quarter-size buffer -----
    const kM = mix(1.75, 2.35, c01(lean / .44)) * (1 + .012 * Math.sin(T * 13.1)), sq = st.sq, ss = st.sb.width / W;
    sq.setTransform(1, 0, 0, 1, 0, 0); sq.clearRect(0, 0, st.sb.width, st.sb.height);
    const proj = (k) => { const s = ss * Z * k, ox = zx * (1 - Z) + fx * Z * (1 - k), oy = zy * (1 - Z) + fy * Z * (1 - k); sq.setTransform(s, 0, 0, s, ss * ox, ss * oy); };
    proj(kM); paint(sq, CHAIR, mx, gy, hM, 1, '#000'); paint(sq, M.parts, mx, gy, hM, 1, '#000');
    if (abIn) { proj(1.55 + .1 * Math.sin(T * 13.1)); sq.globalAlpha = abA; paint(sq, A.parts, ax, ay, ah, dir, '#000'); sq.globalAlpha = 1; }
    g.save(); g.beginPath(); g.rect(-W, -Hh, W * 3, Hh + wb);
    if (L.a1 > L.a0) archPath(g, L.a0, L.a1 + hM * .015, L.ab, L.at - hM * .01);
    g.rect(L.d0, dt, dwid, wb - dt); g.clip('evenodd');
    g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingQuality = 'high'; g.globalAlpha = .7 * lightK; g.drawImage(st.sb, 0, 0, W, Hh); g.globalAlpha = 1;
    g.restore(); wt();
    // ----- 3. the light: one multiply pass from the flame (the night's own cool light where it does not reach) -----
    let q; const Rl = hM * 2.1 * (.97 + .03 * fl) * (.25 + .75 * lightK), amb = [14, 16, 28], lc = (r, gg, b) => `rgb(${Math.round(mix(amb[0], r, lightK))},${Math.round(mix(amb[1], gg, lightK))},${Math.round(mix(amb[2], b, lightK))})`;
    q = g.createRadialGradient(fx, fy, 0, fx, fy, Rl);
    q.addColorStop(0, lc(255, 230, 190)); q.addColorStop(.13, lc(240, 190, 132)); q.addColorStop(.34, lc(165, 112, 78)); q.addColorStop(.6, lc(66, 50, 50)); q.addColorStop(.85, lc(24, 24, 36)); q.addColorStop(1, lc(14, 16, 28));
    g.save(); g.translate(fx, fy); g.scale(1.4, 1); g.translate(-fx, -fy); // the wall spreads the light wider than it falls
    g.globalCompositeOperation = 'multiply'; g.fillStyle = q; g.fillRect(-W * 2, -Hh, W * 4, Hh * 3); g.globalCompositeOperation = 'source-over'; g.restore();
    // the night in the window, its stars (they have turned a little on the second night); the corridor's far lamp
    if (L.a1 > L.a0) {
      g.save(); g.beginPath(); archPath(g, L.a0, L.a1 + hM * .015, L.ab, L.at - hM * .01); g.clip();
      q = g.createLinearGradient(0, L.at, 0, L.ab); q.addColorStop(0, '#040814'); q.addColorStop(1, '#13202e'); g.fillStyle = q; g.fillRect(L.a0, L.at - hM * .05, L.a1 - L.a0 + hM * .02, L.ab - L.at + hM * .05);
      const sh = night2 ? .23 : 0, ww = L.a1 - L.a0 + hM * .015;
      for (const [sx, sy, sr, sa, sw, sp] of STARS) { const u = (sx + sh) % 1; g.fillStyle = `rgba(226,232,240,${(sa * (.6 + .4 * Math.sin(T * sw + sp))).toFixed(3)})`; g.fillRect(L.a0 + u * ww, L.at + sy * (L.ab - L.at), sr * .8, sr * .8); }
      g.restore();
    }
    g.globalCompositeOperation = 'lighter';
    F.glow(g, (L.d0 + L.d1) / 2, dt + (wb - dt) * .45, dwid * .5, '231,166,90', .1 * open + .03);
    // the candle's bloom on the wall and its pool on the floor
    F.glow(g, fx, fy, hM * 1.3 * fl, '255,170,90', .2 * lightK);
    g.save(); g.translate(fx, gy); g.scale(1, .2); F.glow(g, 0, 0, hM * 1.4, '255,170,100', .3 * lightK); g.restore();
    g.globalCompositeOperation = 'source-over';
    // ----- 4. the five names on the wall, written right to left as the answer is read -----
    if (night2) {
      g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = enDir(); g.font = `700 ${L.nfs.toFixed(1)}px ${FONT.naskh}`;
      const ny = gy - hM * 1.47, dim = 1 - .12 * seg(p, .9, 1.05);
      NAMES.forEach((nm, i) => {
        const k = seg(p, .735 + i * .022, .758 + i * .022); if (k <= 0) return;
        const s = enTr(nm), x = enFit(g, s, L.nx), y = ny + i * L.ndy, tw = g.measureText(s).width + 6;
        g.globalCompositeOperation = 'lighter'; F.glow(g, x, y, tw * .62, '255,186,120', .16 * k * lightK); g.globalCompositeOperation = 'source-over';
        g.save(); g.beginPath(); g.rect(x + tw / 2 - tw * k, y - L.nfs, tw * k, L.nfs * 2); g.clip();
        g.fillStyle = `rgba(255,214,160,${(.18 * lightK).toFixed(3)})`; g.fillText(s, x + 1, y + 1.5);
        g.fillStyle = `rgba(24,14,8,${(.94 * dim * Math.max(.3, lightK)).toFixed(3)})`; g.fillText(s, x, y);
        g.restore();
      });
      g.restore();
    }
    // ----- 5. contact shadows, the chair and al-Mansur, Abu Ayyub -----
    g.fillStyle = 'rgba(0,0,0,.4)';
    g.beginPath(); g.ellipse(mx, gy, hM * .26, hM * .03, 0, 0, TAU); g.fill();
    if (abIn) { g.globalAlpha = abA; g.beginPath(); g.ellipse(ax, ay, ah * (.15 + sit * .14), ah * .022, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
    const rimA = (x) => (.55 * lightK * (1 - Math.min(1, Math.abs(x - fx) / (hM * 1.6)))).toFixed(3);
    paint(g, CHAIR, mx, gy, hM, 1, '#0e0a08', `rgba(240,150,80,${rimA(mx)})`, .012);
    paint(g, M.parts, mx, gy, hM, 1, '#060507', `rgba(255,168,92,${rimA(mx)})`, .013);
    const toPx = (o, x, y, h, dr) => [x + o[0] * h * dr, y + o[1] * h];
    const mh = toPx(M.hand, mx, gy, hM, 1), litAt = (x, y) => lightK * c01(1 - Math.hypot(x - fx, y - fy) / (hM * 1.5));
    if (abIn) { g.globalAlpha = abA; paint(g, A.parts, ax, ay, ah, dir, '#08070a', `rgba(255,168,92,${rimA(ax)})`, Math.sign(fx - ax) * dir * .012); g.globalAlpha = 1; }
    const ahp = toPx(A.hand, ax, ay, ah, dir), sw = hM * .1, shh = hM * .13;
    // ----- 6. the letters: in his hand → thrown → in Abu Ayyub's → set down; the order on the knee; the answer -----
    if (p < .272) sheet(g, mh[0] + hM * .025, mh[1] - hM * .03, sw, shh, -.18, litAt(mh[0], mh[1]), 7, 1, .7 * litAt(mh[0], mh[1]));
    else if (p < .3) {
      const k = seg(p, .272, .3), x = mix(mh[0], ahp[0], k), y = mix(mh[1], ahp[1], k) - Math.sin(k * Math.PI) * hM * .22;
      sheet(g, x, y, sw * .9, shh * .9, k * TAU * 1.3, litAt(x, y) * .9 + .1, 7, 1);
    } else if (p < .47 && abIn) sheet(g, ahp[0] - dir * hM * .01, ahp[1] - hM * .02, sw * .95, shh * .95, .12 * dir, litAt(ahp[0], ahp[1]), 7, 1, .6 * read * litAt(ahp[0], ahp[1]));
    if (p >= .47 && p < .64) { // the read letter on the carpet beside him (flat, foreshortened)
      const lp = toPx([.36, -.02], L.asx, gy, hA, -1); g.save(); g.translate(lp[0], lp[1]); g.scale(1, .22); sheet(g, 0, 0, sw, shh, .3, litAt(L.asx, gy) * .8, 7, 1); g.restore();
    }
    if (p > .455 && p < .668 && abIn) {
      const fold = smooth(seg(p, .6, .62)), kx = toPx([.27, -.27], ax, ay, ah, dir);
      const at = p > .62 ? ahp : [mix(kx[0], ahp[0], fold), mix(kx[1], ahp[1], fold)];
      g.globalAlpha = abA * c01((p - .455) * 40); sheet(g, at[0], at[1], sw * mix(1.1, .55, fold), shh * mix(.8, .35, fold), -.5 * dir * (1 - fold), litAt(at[0], at[1]), 6, writeK); g.globalAlpha = 1;
    }
    if (night2) { const lt = litAt(mh[0], mh[1]), up = 1 - smooth(seg(p, .86, .9)); sheet(g, mh[0] + hM * .02, mh[1] - hM * .03 * up, sw * 1.1, shh * mix(.35, 1.05, up), mix(-.9, -.15, up), lt, 5, 1, .75 * lt * up); }
    if (lightK < 1) {
      g.save(); g.beginPath(); g.rect(-W, -Hh, W * 3, Hh * 3); if (L.a1 > L.a0) archPath(g, L.a0, L.a1 + hM * .015, L.ab, L.at - hM * .01); g.clip('evenodd');
      g.fillStyle = `rgba(4,4,7,${(.85 * (1 - lightK)).toFixed(3)})`; g.fillRect(-W, -Hh, W * 3, Hh * 3); g.restore();
    }
    // ----- 7. the candlestick, the candle, the flame; the haze and the dust in its light -----
    {
      const u = hM, base = gy;
      g.fillStyle = g.strokeStyle = `rgb(${Math.round(mix(12, 45, lightK))},${Math.round(mix(9, 32, lightK))},${Math.round(mix(6, 15, lightK))})`; g.lineWidth = Math.max(1, u * .008);
      for (const s of [-1, 0, 1]) { g.beginPath(); g.moveTo(fx, base - u * .05); g.quadraticCurveTo(fx + s * u * .05, base - u * .03, fx + s * u * .075, base); g.stroke(); }
      g.beginPath(); g.ellipse(fx, base - u * .05, u * .035, u * .012, 0, 0, TAU); g.fill();
      q = g.createLinearGradient(fx - u * .012, 0, fx + u * .012, 0); q.addColorStop(0, `rgb(${Math.round(mix(10, 58, lightK))},${Math.round(mix(8, 40, lightK))},${Math.round(mix(5, 16, lightK))})`); q.addColorStop(.45, `rgb(${Math.round(mix(16, 214, lightK))},${Math.round(mix(12, 160, lightK))},${Math.round(mix(8, 80, lightK))})`); q.addColorStop(1, `rgb(${Math.round(mix(8, 42, lightK))},${Math.round(mix(6, 28, lightK))},${Math.round(mix(4, 11, lightK))})`);
      g.fillStyle = q; g.fillRect(fx - u * .009, base - u * .41, u * .018, u * .36);
      for (const ky of [.14, .26, .37]) { g.beginPath(); g.ellipse(fx, base - u * ky, u * .02, u * .01, 0, 0, TAU); g.fill(); }
      g.fillStyle = `rgb(${Math.round(mix(16, 226, lightK))},${Math.round(mix(12, 168, lightK))},${Math.round(mix(8, 84, lightK))})`;
      g.beginPath(); g.ellipse(fx, base - u * .415, u * .052, u * .012, 0, 0, TAU); g.fill();
      const wt0 = base - u * .42, wtop = wt0 - u * .13 * wax;
      if (lightK > .01 || p < .66) {
        q = g.createLinearGradient(0, wtop, 0, wt0); q.addColorStop(0, `rgb(${Math.round(mix(22, 252, lightK))},${Math.round(mix(20, 236, lightK))},${Math.round(mix(18, 206, lightK))})`); q.addColorStop(1, `rgb(${Math.round(mix(16, 190, lightK))},${Math.round(mix(14, 160, lightK))},${Math.round(mix(12, 120, lightK))})`);
        g.fillStyle = q; g.fillRect(fx - u * .014, wtop, u * .028, wt0 - wtop);
        g.fillStyle = `rgba(245,232,200,${(.7 * lightK).toFixed(3)})`; g.beginPath(); g.ellipse(fx + u * .01, wtop + u * .03, u * .006, u * .022, 0, 0, TAU); g.fill(); // a drip
      }
      // the flame (only while lit): a blue root, an orange body, a pale core; bloom and haze
      if (lightK > .01) {
        const fh = u * .075 * fl * lightK, fw = u * .016 * (.6 + .4 * lightK), tipx = fx + sway * u * .008, by = wtop - u * .004;
        g.globalCompositeOperation = 'lighter';
        F.glow(g, fx, by - fh * .5, u * .5 * fl, '255,180,100', .55 * lightK);
        F.glow(g, fx, by - fh * .5, u * .14, '255,220,160', .7 * lightK);
        const tear = (w, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(fx - w, by - h * .25); g.bezierCurveTo(fx - w, by + h * .12, fx + w, by + h * .12, fx + w, by - h * .25); g.bezierCurveTo(fx + w * .9, by - h * .6, tipx + w * .2, by - h * .8, tipx, by - h); g.bezierCurveTo(tipx - w * .2, by - h * .8, fx - w * .9, by - h * .6, fx - w, by - h * .25); g.fill(); };
        tear(fw * .9, fh * .35, 'rgba(90,120,255,.35)'); tear(fw, fh, 'rgba(255,150,50,.8)'); tear(fw * .6, fh * .7, 'rgba(255,226,170,.9)'); tear(fw * .32, fh * .4, 'rgba(255,255,240,.9)');
        for (const m of MOTES) { // dust turning in the light
          const v = (m.v + T * m.sp) % 1, x = fx + (m.u + Math.sin(T * .3 + m.ph) * .15) * hM * .8, y = fy + hM * .35 - v * hM * 1.1, a = (1 - Math.hypot(x - fx, y - fy) / (hM * .85)) * Math.sin(v * Math.PI);
          if (a > 0) { g.fillStyle = `rgba(255,214,160,${(.5 * a * lightK).toFixed(3)})`; g.fillRect(x, y, m.r, m.r); }
        }
        g.globalCompositeOperation = 'source-over';
      } else if (p > .655 && p < .7) { // a thread of smoke from the wick in the dark
        const k = seg(p, .655, .7), by = wtop;
        g.strokeStyle = `rgba(150,150,160,${(.28 * Math.sin(k * Math.PI)).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(fx, by);
        for (let i = 1; i <= 12; i++) g.lineTo(fx + Math.sin(T * 1.7 + i * .7) * i * u * .004, by - i * u * .035 * (.4 + k)); g.stroke();
      }
    }
    // ----- 8. a vignette and a fine grain -----
    g.setTransform(d, 0, 0, d, 0, 0);
    q = g.createRadialGradient(fx, fy - hM * .2, hM * .5, fx, fy - hM * .2, Math.hypot(W, Hh) * .8);
    q.addColorStop(0, 'rgba(3,3,6,0)'); q.addColorStop(1, `rgba(3,3,6,${(.6 + .2 * seg(p, .88, 1.05)).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
})();
