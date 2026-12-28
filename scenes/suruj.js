(() => {
// ---------- the figure kit: faceless silhouettes for suruj, bayda and nar (S.suruj.F; this file loads first) ----------
// Ported from baqir-life/scenes/siraj.js (units: a man = 1 = his standing height; y up is negative; facing +x).
// No face is ever drawn; al-Sadiq is drawn only by Holy.draw (scenes/holy.js, who 'sadiq'), never by this kit.
const L = (a, b, k) => a + (b - a) * k;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (a torch or a lamp; returns its point
// in px); rim: a light edge laid under the fill, offset (o.rx, o.ry) units toward the light
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  P().arc(hx, hy, .068, 0, TAU);
  blob(P(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const up = o.up || 0; limb(P(), [[.06, -.8], [.2, -.7 - up * .14], [.29, -.62 - up * .3]], [.04, .035, .03]); lp = [.3, -.64 - up * .3]; }
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  g.restore();
  return lp && [x + lp[0] * h * dir, y + lp[1] * h];
}
// a small boy (the egg's «غلامٌ له صغير», unnamed): a child's proportions, a short tunic, bare head, no face.
// o.reach 0..1 lifts the near arm from his side to held out; returns the hand point in px
function child(g, x, y, h, dir, o, col, rim) {
  const parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; }, rc = o.reach || 0;
  limb(P(), [[-.045, -.34], [-.055, -.17], [-.06, 0]], [.05, .042, .036]);
  limb(P(), [[.045, -.34], [.055, -.17], [.07, 0]], [.05, .042, .036]);
  blob(P(), [[-.15, -.27], [-.165, -.42], [-.14, -.58], [-.115, -.69], [-.05, -.745], [.06, -.745], [.115, -.69], [.135, -.56], [.155, -.42], [.15, -.27], [0, -.24]]);
  P().arc(.015, -.84, .098, 0, TAU);
  blob(P(), [[-.08, -.88], [-.06, -.93], [.02, -.95], [.09, -.92], [.11, -.86], [.02, -.9]]); // the hair, pulled forward a little
  limb(P(), [[-.09, -.68], [-.135, -.54], [-.125, -.4]], [.036, .031, .028]);
  const hand = [L(.11, .37, rc), L(-.42, -.6, rc)], elb = [L(.13, .23, rc), L(-.55, -.645, rc)];
  limb(P(), [[.075, -.69], elb, hand], [.037, .032, .03]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(o.rx ?? -.03, o.ry ?? -.01); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  g.restore();
  return [x + hand[0] * h * dir, y + hand[1] * h];
}
// a seated man, cross-legged (front or back alike), one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU); // a turban's width on the head
// a soft round light, made once per colour, drawn with 'lighter'
const glows = {};
function glowSprite(rgb) {
  if (glows[rgb]) return glows[rgb];
  const c = mk(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${rgb},1)`); q.addColorStop(.25, `rgba(${rgb},.42)`); q.addColorStop(.6, `rgba(${rgb},.1)`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[rgb] = c);
}
const glow = (g, x, y, r, rgb, a) => { if (r <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowSprite(rgb), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
const F = { L, mk, blob, limb, man, child, SIT, glow, glowSprite };

// ---------- السُّرُج: the court of the Kufa mosque at night, a generation after him (the cover) ----------
// Rijal al-Najashi 39–40: Ahmad b. Muhammad b. 'Isa went to Kufa and met al-Hasan b. 'Ali al-Washsha (a companion of
// al-Rida), who said «فإنّي أدركت في هذا المسجد تسعمائة شيخ كلٌّ يقول: حدّثني جعفر بن محمّد». The mosque is taken to be
// Kufa's from «خرجت إلى الكوفة»; the 900 lamps are art for the number. al-Sadiq is NOT drawn here: the scene is after
// his time. 900 seated sheikhs (20 rows × 45), each with a lamp at his side; the lamps light row by row from the far
// arcade toward the viewer, and the live count in the sky climbs to ٩٠٠ with the second caption. From lit places a few
// at a time say «حدّثني جعفر بن محمّد» (cut from the caption). The camera comes in a little.
//   -.05–.36 the title; the far rows light (about a tenth, already a few at the top)     .36–.64 al-Mufid's «أربعة آلاف رجل»; more rows
//   .62–.9 the rest light, to ٩٠٠; the count shows from .62     .66– al-Najashi's caption and the art note
// Invented: the arcade (its arches, hanging lamps, parapet and merlons), the stars, the seating in rows, a clay lamp
// beside each sheikh, the order of lighting, the whispers' places and timing, the turbans.
const R = rng(83);
const ROWS = 20, COLS = 45; // 20 × 45 = 900
const SHEIKHS = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) SHEIKHS.push({ r, c, jx: (R() - .5) * .6, jy: (R() - .5) * .35, th: (r / (ROWS - 1)) * .64 + R() * .36, ph: R() * TAU, sp: 3 + R() * 4, side: R() > .5 ? 1 : -1, tone: R() });
const TWINK = Array.from({ length: 140 }, () => [R(), R() ** 1.5, .5 + R() * 1.1, .2 + R() * .55, .4 + R() * 1.3, R() * TAU]);
const RM_WHISPER = [ROWS * COLS - COLS * 6 + 9, ROWS * COLS - COLS * 9 + 15, ROWS * COLS - COLS * 4 + 4];
const PER = .85, LIFE = 3.4, SAY = 'حدّثني جعفر بن محمّد';
const litAt = (p) => (p < .62 ? mix(.14, .3, seg(p, -.05, .62)) : mix(.3, 1.06, smooth(seg(p, .62, .9))));

S.suruj = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const hz = wide ? Hh * .45 : Hh * .6, vx = wide ? W * .33 : W * .5;
    const K = mix(1, 1.1, ease.io(seg(p, 0, 1)));
    // ----- per size: the sky, the sheikhs' places, the places whispers may come from -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key;
      const c = mk(cv.width, Math.ceil(hz * d) + 2), q = c.getContext('2d'); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#04060a'); gr.addColorStop(.62, '#0a1117'); gr.addColorStop(1, '#13211f');
      q.fillStyle = gr; q.fillRect(0, 0, W, hz + 2);
      const r2 = rng(148);
      q.save(); q.translate(W * .42, hz * .3); q.rotate(-.36); // a faint band of stars
      gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(140,170,180,.08)'); gr.addColorStop(1, 'rgba(140,170,180,0)');
      q.save(); q.scale(W * .7, hz * .12); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
      for (let i = 0; i < 900; i++) { const u = (r2() - .5) * W * 1.3, v = (r2() + r2() + r2() - 1.5) * hz * .1; q.fillStyle = `rgba(220,232,236,${(.04 + r2() * .2).toFixed(3)})`; q.fillRect(u, v, .8, .8); }
      q.restore();
      for (let i = 0; i < 220; i++) { q.fillStyle = `rgba(226,234,238,${(.08 + r2() * .3).toFixed(3)})`; q.fillRect(r2() * W, r2() ** 1.4 * hz * .9, .9, .9); }
      st.sky = c;
      const sc = wide ? 1 : .82, half = wide ? W * .95 : W * .92, base = Hh * .042;
      st.pos = SHEIKHS.map((s) => {
        const z = mix(9, 1.08, s.r / (ROWS - 1)), k = 1 / z;
        return [vx + ((s.c / (COLS - 1)) * 2 - 1) * half * k + s.jx * half * 2 / COLS * k, hz + (Hh - hz) * 1.02 * k + s.jy * 14 * k, base * k * sc];
      });
      const xa = 70, xb = wide ? W * .58 : W - 70;
      st.elig = SHEIKHS.map((s, i) => i).filter((i) => SHEIKHS[i].r > 5 && st.pos[i][0] > xa && st.pos[i][0] < xb && st.pos[i][1] < Hh - 20);
      st.pat = null;
    }
    g.drawImage(st.sky, 0, 0, W, st.sky.height / d);
    for (const [sx, sy, sr, sa, sw, sp] of TWINK) { g.fillStyle = `rgba(232,236,240,${(sa * (.65 + .35 * Math.sin(t * sw + sp))).toFixed(3)})`; g.fillRect(sx * W, sy * hz * .85, sr, sr); }
    const fl = (i) => .84 + .16 * Math.sin(t * 2.3 + i * 1.7) * Math.sin(t * 3.7 + i * .9);
    // ----- the arcade along the far side of the court, the floor (both come in with the camera) -----
    g.save(); g.translate(vx, hz); g.scale(K, K); g.translate(-vx, -hz);
    const ah = (Hh - hz) * .32, wy = hz - ah, aw = Math.max(26, ah * .62), x0 = -W * .2, x1 = W * 1.2;
    g.fillStyle = '#0a0e11'; g.fillRect(x0, wy - ah * .2, x1 - x0, ah * 1.2 + 1);
    const lamps = [];
    for (let i = -3, n = Math.ceil(W / aw) + 3; i <= n; i++) {
      const x = i * aw - (vx % aw), ow = aw * .62, oh = ah * .78, ox = x + (aw - ow) / 2, oy = hz - oh, f = fl(i);
      const q = g.createLinearGradient(0, oy, 0, hz); q.addColorStop(0, `rgba(231,166,90,${(.05 + .03 * f).toFixed(3)})`); q.addColorStop(1, `rgba(231,166,90,${(.16 + .06 * f).toFixed(3)})`);
      g.fillStyle = q; g.beginPath(); g.moveTo(ox, hz); g.lineTo(ox, oy + ow / 2); g.arc(ox + ow / 2, oy + ow / 2, ow / 2, Math.PI, 0); g.lineTo(ox + ow, hz); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(231,166,90,.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox + ow * .5, oy); g.lineTo(ox + ow * .5, oy + ow * .5); g.stroke(); // the lamp's chain
      lamps.push([ox + ow * .5, oy + ow * .58, ow, f]);
    }
    g.fillStyle = '#080b0e'; g.fillRect(x0, wy - ah * .32, x1 - x0, ah * .14);
    for (let x = x0 - ((x0 - vx) % (aw / 3)); x < x1; x += aw / 3) g.fillRect(x, wy - ah * .44, aw * .16, ah * .13); // merlons
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, ow, f] of lamps) { glow(g, x, y, ow * .7, '255,180,100', .38 * f); glow(g, x, hz + ow * .1, ow * 1.1, '231,150,80', .07 * f); }
    g.globalCompositeOperation = 'source-over';
    for (const [x, y, ow, f] of lamps) { g.fillStyle = `rgba(255,226,170,${(.85 * f).toFixed(3)})`; g.beginPath(); g.ellipse(x, y, ow * .035, ow * .05, 0, 0, TAU); g.fill(); }
    let q = g.createLinearGradient(0, hz, 0, Hh); q.addColorStop(0, '#111a1b'); q.addColorStop(.3, '#0c1214'); q.addColorStop(1, '#06080a');
    g.fillStyle = q; g.fillRect(x0, hz, x1 - x0, Hh * 1.2 - hz);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(x0, hz, x1 - x0, Hh * 1.2 - hz); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.restore();
    // ----- the sheikhs, back rows first; each lamp lights in its turn and holds -----
    const Lt = litAt(p), lit = st.lit || (st.lit = new Float32Array(SHEIKHS.length));
    let count = 0;
    for (let i = 0; i < SHEIKHS.length; i++) {
      const s = SHEIKHS[i], [bx, by, bh] = st.pos[i], X = vx + (bx - vx) * K, Y = hz + (by - hz) * K, HH = bh * K, on = c01((Lt - s.th) / .05);
      lit[i] = on; if (on > 0) count++;
      if (X < -HH || X > W + HH || Y > Hh + HH) continue;
      const lx = X + s.side * HH * .32, ly = Y - HH * .03, f = .82 + .18 * Math.sin(t * s.sp + s.ph);
      if (on > 0) { g.globalCompositeOperation = 'lighter'; glow(g, lx, ly - HH * .04, HH * 1.5 * f, '255,184,104', on * .5); g.globalCompositeOperation = 'source-over'; }
      if (on > 0) { g.setTransform(d * HH, 0, 0, d * HH, d * (X + s.side * HH * .035), d * (Y - HH * .012)); g.fillStyle = `rgba(255,170,96,${(.6 * on).toFixed(3)})`; g.fill(SIT); }
      g.setTransform(d * HH, 0, 0, d * HH, d * X, d * Y);
      g.fillStyle = on > 0 ? `rgb(${7 + s.tone * 5 | 0},${9 + s.tone * 5 | 0},${11 + s.tone * 5 | 0})` : '#0f1619'; g.fill(SIT);
      g.setTransform(d, 0, 0, d, 0, 0);
      if (on > 0) {
        g.fillStyle = '#2a1c12'; g.beginPath(); g.ellipse(lx, ly, Math.max(.8, HH * .05), Math.max(.4, HH * .018), 0, 0, TAU); g.fill(); // the clay lamp
        g.fillStyle = `rgba(255,222,160,${on.toFixed(3)})`; g.beginPath(); g.ellipse(lx + HH * .02 * s.side, ly - HH * .05, Math.max(.5, HH * .022), Math.max(.8, HH * .045 * f), 0, 0, TAU); g.fill();
      }
    }
    // a vignette
    q = g.createRadialGradient(W * (wide ? .34 : .5), Hh * .62, Math.min(W, Hh) * .3, W * (wide ? .34 : .5), Hh * .62, Math.hypot(W, Hh) * .66);
    q.addColorStop(0, 'rgba(2,3,6,0)'); q.addColorStop(1, 'rgba(2,3,6,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    // ----- «حدّثني جعفر بن محمّد»: said from lit places, a few at a time (a fixed three when the page is still) -----
    const say = [];
    if (reduced && t === 0) RM_WHISPER.forEach((i) => say.push([i, 0, .9]));
    else if (st.elig.length) {
      const k0 = Math.floor(t / PER);
      for (let j = 0; j < 5; j++) {
        const k = k0 - j, age = t - k * PER; if (k < 0 || age > LIFE) continue;
        const i = st.elig[Math.floor(rng(k * 7919 + 13)() * st.elig.length)];
        if (lit[i] >= 1) say.push([i, age, c01(age / .6) * c01((LIFE - age) / .8)]);
      }
    }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
    for (const [i, age, a] of say) {
      const [bx, by, bh] = st.pos[i], X = vx + (bx - vx) * K, Y = hz + (by - hz) * K, HH = bh * K, fs = Math.min(15, Math.max(10, HH * .42));
      g.font = `${fs.toFixed(1)}px ${FONT.naskh}`; const txt = enTr(SAY), tx = enFit(g, txt, X); // English: kept inside the frame
      g.fillStyle = `rgba(0,0,0,${(.5 * a).toFixed(3)})`; g.fillText(txt, tx + 1, Y - HH * 1.05 - age * 4 + 1);
      g.fillStyle = `rgba(243,217,143,${a.toFixed(3)})`; g.fillText(txt, tx, Y - HH * 1.05 - age * 4);
    }
    // ----- the count of lit lamps, in the sky above the court (the number only; the caption names it) -----
    const ca = seg(p, .62, .7);
    if (ca > 0) {
      g.direction = 'ltr'; g.textAlign = 'left';
      g.font = `600 ${wide ? 46 : 32}px ${FONT.kufi}`; g.fillStyle = `rgba(243,217,143,${(.92 * ca).toFixed(3)})`;
      g.fillText(enNum(count), wide ? W * .06 : 16, wide ? Hh * .2 : Hh - (window.EN?.on ? 84 : 30)); // English on a phone: above the dock (its row is wider, and Latin digits too)
    }
  },
};
})();
