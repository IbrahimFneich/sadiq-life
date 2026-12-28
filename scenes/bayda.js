(() => {
// البيضة (al-Kafi 1:79–80, Muhammad b. Ishaq). al-Daysani asks Hisham whether his Lord can put the whole world into an
// egg, the egg no larger and the world no smaller. Hisham rides to Abu 'Abd Allah: the eye's pupil, «مثل العدسة», takes
// in sky, earth, houses, palaces, wildernesses, mountains and rivers. Then al-Daysani himself comes; a small boy plays
// with an egg; the egg is handed over and described: a thick skin, a thin skin, liquid gold and molten silver that never
// mix, «تنفلق عن مثل ألوان الطواويس». Ported from the approved draft (proto/preview/sadiq-life-draft.html). The words on
// the canvas are cut from the captions. No face is drawn; the boy is a plain unnamed child (S.suruj.F.child); al-Sadiq
// is not drawn here (as in the draft: the egg comes to the viewer's place).
//   -.05–.25 the world under the night, the egg glowing in it (the question)
//   .27–.52 the names come up over the world one by one, the world shrinks into the lens «النّاظر: مثل العدسة», then
//            the same world is drawn into the egg «لا تصغر الدنيا ولا تكبر البيضة»; held to .57, a dip to dark at .61
//   .63–.98 the room: the boy holds out the egg (.63–.67), it comes to the centre and grows (.66–.71); the layers open
//            under their names (.71–.8); a crack runs down it (.88–.9), the halves part, and the peacock's fan rises (.92–.98)
// Invented: the world's drawing (its mountains, river, palms, houses, palace, the crescent), the lens's glint, the room,
// the lamp in its wall niche, the boy's look and pose, the egg's travel and size, the gold and silver drawn side by side,
// the crack and the halves, the fan of feathers.
const R = rng(148);
const STARS = Array.from({ length: 70 }, () => [R(), R() ** 1.3, .25 + R() * .55]);
const MTN = Array.from({ length: 9 }, (_, i) => ({ x: i * 125 - 30 + R() * 40, h: 120 + R() * 130, w: 170 + R() * 90 }));
const HOUSES = Array.from({ length: 22 }, (_, i) => ({ x: 520 + i * 21 + R() * 6, w: 16 + R() * 12, h: 18 + R() * 26, dome: R() > .8 }));
const PALACE = { x: 590, w: 120, h: 70 };
const WORDS = [['سماء', 330, 112], ['أرض', 430, 515], ['دُور', 545, 400], ['قصور', 650, 318], ['براري', 300, 505], ['جبال', 300, 232], ['أنهار', 470, 452]];
// the world in a 1000 × 600 box (sky above and ground below run on past it, so it can sit in a tall phone screen)
function world(g, t, labels, fs) {
  g.fillStyle = '#0a1422'; g.fillRect(-3000, -3000, 7000, 3001);
  g.fillStyle = '#2a2219'; g.fillRect(-3000, 599, 7000, 3000);
  let q = g.createLinearGradient(0, 0, 0, 380); q.addColorStop(0, '#0a1422'); q.addColorStop(.6, '#253f4e'); q.addColorStop(.93, '#8f6a4c'); q.addColorStop(1, '#c08452');
  g.fillStyle = q; g.fillRect(-3000, 0, 7000, 380);
  for (const [x, y, a] of STARS) { g.fillStyle = `rgba(240,240,235,${(a * .7).toFixed(3)})`; g.fillRect(x * 1000, y * 230, 2, 2); }
  g.fillStyle = 'rgba(243,217,143,.85)'; g.beginPath(); g.arc(150, 120, 22, 0, TAU); g.fill();
  g.fillStyle = '#16283a'; g.beginPath(); g.arc(160, 114, 20, 0, TAU); g.fill(); // a crescent
  const ridge = (base, amp, f, ph, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(-3000, 380); g.lineTo(0, 380); for (let x = 0; x <= 1000; x += 10) g.lineTo(x, base - amp * Math.abs(Math.sin(x * f + ph)) - amp * .35 * Math.sin(x * f * 2.7 + ph)); g.lineTo(4000, 380); g.fill(); };
  ridge(330, 90, .009, .6, '#3b5363');
  ridge(372, 120, .0065, 2.1, '#22313b');
  for (const m of MTN) { if (m.h < 190) continue; g.fillStyle = 'rgba(225,230,232,.18)'; g.beginPath(); g.moveTo(m.x + m.w / 2, 372 - m.h * .9); g.lineTo(m.x + m.w * .44, 372 - m.h * .72); g.lineTo(m.x + m.w * .56, 372 - m.h * .74); g.fill(); }
  q = g.createLinearGradient(0, 372, 0, 600); q.addColorStop(0, '#5a4630'); q.addColorStop(1, '#2a2219');
  g.fillStyle = q; g.fillRect(-3000, 372, 7000, 228);
  const dune = (base, amp, f, ph, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(-3000, 600); g.lineTo(0, 600); for (let x = 0; x <= 1000; x += 10) g.lineTo(x, base - amp * Math.sin(x * f + ph)); g.lineTo(4000, 600); g.fill(); };
  dune(488, 16, .011, 1, '#6c5537');
  dune(540, 20, .008, 3, '#4e3d28');
  q = g.createLinearGradient(380, 380, 520, 600); q.addColorStop(0, '#9fd0d8'); q.addColorStop(1, '#4f8fa2');
  g.strokeStyle = q; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(380, 376); g.bezierCurveTo(470, 430, 360, 500, 520, 604); g.stroke();
  g.strokeStyle = 'rgba(230,246,248,.45)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(384, 380); g.bezierCurveTo(470, 432, 364, 502, 522, 600); g.stroke();
  for (const [px, py, sz] of [[330, 420, 1], [452, 470, .8], [300, 470, 1.2], [560, 520, .9]]) {
    g.strokeStyle = '#1d1a12'; g.lineWidth = 3 * sz; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 4 * sz, py - 22 * sz, px + 2 * sz, py - 42 * sz); g.stroke();
    g.fillStyle = '#25301e'; for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * .5; g.beginPath(); g.ellipse(px + 2 * sz + Math.cos(an) * 12 * sz, py - 42 * sz + Math.sin(an) * 6 * sz + 4 * sz, 14 * sz, 3 * sz, an, 0, TAU); g.fill(); }
  }
  for (const hs of HOUSES) { g.fillStyle = '#9c7a52'; g.fillRect(hs.x, 410 - hs.h, hs.w, hs.h); g.fillStyle = 'rgba(30,20,10,.55)'; g.fillRect(hs.x + hs.w * .4, 410 - hs.h * .45, hs.w * .2, hs.h * .45); g.fillStyle = 'rgba(243,200,120,.55)'; if (hs.w > 22) g.fillRect(hs.x + 3, 410 - hs.h * .8, 3, 3); if (hs.dome) { g.fillStyle = '#b8964a'; g.beginPath(); g.arc(hs.x + hs.w / 2, 410 - hs.h, hs.w * .45, Math.PI, 0); g.fill(); } }
  g.fillStyle = '#cdb994'; g.fillRect(PALACE.x, 410 - PALACE.h, PALACE.w, PALACE.h);
  for (let i = 0; i < 5; i++) { g.fillStyle = '#3b2e20'; g.beginPath(); const ax = PALACE.x + 12 + i * 22; g.moveTo(ax, 410); g.lineTo(ax, 380); g.arc(ax + 7, 380, 7, Math.PI, 0); g.lineTo(ax + 14, 410); g.fill(); }
  g.fillStyle = '#d9c8a3'; g.fillRect(PALACE.x - 10, 410 - PALACE.h - 40, 14, PALACE.h + 40); g.fillRect(PALACE.x + PALACE.w - 4, 410 - PALACE.h - 40, 14, PALACE.h + 40);
  g.fillStyle = 'rgba(8,10,14,.18)'; g.fillRect(-3000, -3000, 7000, 7000);
  if (labels > 0) {
    g.textAlign = 'center'; g.direction = enDir(); g.font = `600 ${fs.toFixed(1)}px ${FONT.naskh}`;
    WORDS.forEach(([wd, x, y], i) => { const a = c01(labels * WORDS.length - i); if (a <= 0) return; const s = enTr(wd); if (window.EN?.on) { const T = g.getTransform(), hw = g.measureText(s).width * T.a / 2, sx = Math.max(hw + 8, Math.min(g.canvas.width - hw - 8, T.a * x + T.e)); x = (sx - T.e) / T.a; } g.fillStyle = `rgba(0,0,0,${(.5 * a).toFixed(3)})`; g.fillText(s, x + 2, y + 2); g.fillStyle = `rgba(243,217,143,${a.toFixed(3)})`; g.fillText(s, x, y); }); // English: the wider words kept inside the frame (screen space, through the world transform)
  }
}
function eggPath(g, x, y, r) { // an egg, pointed end up
  g.beginPath(); g.moveTo(x, y - r * 1.32);
  g.bezierCurveTo(x + r * .78, y - r * 1.32, x + r, y - r * .2, x + r, y + r * .18);
  g.bezierCurveTo(x + r, y + r * .78, x + r * .56, y + r, x, y + r);
  g.bezierCurveTo(x - r * .56, y + r, x - r, y + r * .78, x - r, y + r * .18);
  g.bezierCurveTo(x - r, y - r * .2, x - r * .78, y - r * 1.32, x, y - r * 1.32); g.closePath();
}
function shell(g, x, y, r) {
  const q = g.createRadialGradient(x - r * .35, y - r * .5, r * .1, x, y, r * 1.4);
  q.addColorStop(0, '#fffcf4'); q.addColorStop(.6, '#e8e0ce'); q.addColorStop(1, '#aaa08c');
  eggPath(g, x, y, r); g.fillStyle = q; g.fill();
}
// the crack: one seeded zigzag, top to foot (egg units), shared by the drawn line and the two halves' clips
const CRACK = Array.from({ length: 9 }, (_, i) => [i === 0 || i === 8 ? 0 : (i % 2 ? 1 : -1) * (.05 + R() * .06), -1.32 + i * (2.32 / 8)]);
function halfClip(g, x, y, r, side) {
  g.beginPath(); g.moveTo(x + CRACK[0][0] * r, y - 1.6 * r);
  for (const [u, v] of CRACK) g.lineTo(x + u * r, y + v * r);
  g.lineTo(x, y + 1.3 * r); g.lineTo(x + side * 1.5 * r, y + 1.3 * r); g.lineTo(x + side * 1.5 * r, y - 1.6 * r); g.closePath();
}
function crackLine(g, x, y, r, upto) {
  const n = (CRACK.length - 1) * upto; g.beginPath(); g.moveTo(x + CRACK[0][0] * r, y + CRACK[0][1] * r);
  for (let i = 1; i <= Math.ceil(n); i++) { const a = CRACK[i - 1], b = CRACK[i], f = Math.min(1, n - (i - 1)); g.lineTo(x + (a[0] + (b[0] - a[0]) * f) * r, y + (a[1] + (b[1] - a[1]) * f) * r); }
}
// the fan of «ألوان الطواويس»: curved shafts, soft barbs, an eye at each tip
function peacock(g, x, y, Rr, k, t, glow) {
  const n = 33;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 1.02 + (i / (n - 1)) * Math.PI * .96, aa = a + Math.sin(t * .8 + i * .7) * .025;
    const Ln = Rr * (.35 + .65 * k) * (i % 2 ? .78 : 1) * (.9 + .1 * Math.sin(i * 2.3));
    const ex = x + Math.cos(aa) * Ln, ey = y + Math.sin(aa) * Ln, mx = x + Math.cos(aa + .06) * Ln * .55, my = y + Math.sin(aa + .06) * Ln * .55;
    const nx = -Math.sin(aa), ny = Math.cos(aa), bw = Ln * .08;
    g.fillStyle = `rgba(52,128,104,${(.3 * k).toFixed(3)})`; g.beginPath(); g.moveTo(x, y);
    g.quadraticCurveTo(mx + nx * bw, my + ny * bw, ex, ey); g.quadraticCurveTo(mx - nx * bw, my - ny * bw, x, y); g.fill();
    g.strokeStyle = `rgba(150,200,170,${(.3 * k).toFixed(3)})`; g.lineWidth = Math.max(.6, Rr * .003); // barbs
    for (let j = 3; j < 10; j++) { const s = j / 10, px = x + (ex - x) * s, py = y + (ey - y) * s, bl = bw * 1.1 * (1 - s * .4); g.beginPath(); g.moveTo(px - nx * bl, py - ny * bl); g.lineTo(px + nx * bl, py + ny * bl); g.stroke(); }
    g.strokeStyle = `rgba(160,210,180,${(.6 * k).toFixed(3)})`; g.lineWidth = Math.max(.8, Rr * .006); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    const er = Rr * .062 * k;
    if (er < .5) continue;
    g.fillStyle = `rgba(38,120,118,${(.95 * k).toFixed(3)})`; g.beginPath(); g.ellipse(ex, ey, er * 1.3, er, aa, 0, TAU); g.fill();
    g.fillStyle = `rgba(201,165,78,${k.toFixed(3)})`; g.beginPath(); g.ellipse(ex, ey, er * .9, er * .68, aa, 0, TAU); g.fill();
    g.fillStyle = `rgba(36,70,150,${k.toFixed(3)})`; g.beginPath(); g.ellipse(ex, ey, er * .58, er * .44, aa, 0, TAU); g.fill();
    g.fillStyle = `rgba(10,24,40,${k.toFixed(3)})`; g.beginPath(); g.arc(ex, ey, er * .22, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = 'lighter'; glow(g, x, y, Rr * .35, '147,212,204', .3 * k); g.globalCompositeOperation = 'source-over';
}

S.bayda = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.suruj && S.suruj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, { glow } = Fk;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const cx = wide ? W * .36 : W * .5, cy = wide ? Hh * .56 : Hh * .7, M = Math.min(W, Hh, innerHeight); // a still page stacks the captions in a tall stage: keep the egg screen-sized
    const ui = (px) => `${px.toFixed(1)}px ${FONT.ui}`;
    g.fillStyle = '#06080b'; g.fillRect(0, 0, W, Hh);
    if (p < .61) {
      // ----- a/b: the world; its names; the world into the lens; the same world into the egg (no larger than at first) -----
      const ox0 = wide ? W * .34 : W / 2, oy0 = wide ? Hh * .5 : Hh * .64;
      const s0 = wide ? Math.max(W / 1000, Hh / 600, (W - ox0) / 500, ox0 / 500) : W / 620, fs = Math.max(30, 19 / s0);
      const eggR = M * (wide ? .05 : .064), lensR = M * (wide ? .034 : .044), lx = cx - (wide ? M * .2 : M * .17), ly = cy;
      const b = seg(p, .27, .52), shrink = ease.io(seg(b, .45, .82)), into = ease.io(seg(b, .82, 1));
      const s = mix(s0, (lensR * 2.1) / 600, shrink), ox = mix(ox0, lx, shrink), oy = mix(oy0, ly, shrink);
      g.save();
      if (shrink > 0) { g.beginPath(); g.arc(ox, oy, mix(Math.hypot(W, Hh), lensR, shrink), 0, TAU); g.clip(); }
      g.translate(ox - 500 * s, oy - 300 * s); g.scale(s, s); world(g, t, seg(b, .04, .42) * (1 - shrink), fs); g.restore();
      if (shrink > 0) {
        g.fillStyle = `rgba(6,8,11,${(shrink * .75).toFixed(3)})`; g.fillRect(0, 0, W, Hh);
        g.save(); g.beginPath(); g.arc(lx, ly, lensR, 0, TAU); g.clip(); g.translate(lx - 500 * s, ly - 300 * s); g.scale(s, s); world(g, t, 0, fs); g.restore();
        g.strokeStyle = `rgba(147,212,204,${shrink.toFixed(3)})`; g.lineWidth = 1.5; g.beginPath(); g.arc(lx, ly, lensR, 0, TAU); g.stroke();
        g.fillStyle = `rgba(255,255,255,${(.25 * shrink).toFixed(3)})`; g.beginPath(); g.ellipse(lx - lensR * .35, ly - lensR * .4, lensR * .35, lensR * .18, -.6, 0, TAU); g.fill();
        g.textAlign = 'center'; g.direction = enDir(); g.font = ui(Math.max(11, M * .018)); g.fillStyle = `rgba(147,212,204,${shrink.toFixed(3)})`;
        g.fillText(enTr('النّاظر: مثل العدسة'), enFit(g, enTr('النّاظر: مثل العدسة'), lx), ly + lensR + Math.max(16, M * .03));
      } else { g.fillStyle = `rgba(6,8,11,${(.35 + .1 * seg(p, -.05, .25)).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
      g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, eggR * 3.2, '243,236,220', .26 + .08 * Math.sin(t * 1.3)); g.globalCompositeOperation = 'source-over';
      shell(g, cx, cy, eggR);
      if (into > 0) {
        const s2 = (eggR * 1.9) / 600;
        g.save(); eggPath(g, cx, cy, eggR * .9); g.clip(); g.globalAlpha = into; g.translate(cx - 500 * s2, cy - 300 * s2); g.scale(s2, s2); world(g, t, 0, 30); g.restore(); g.globalAlpha = 1;
        g.textAlign = 'center'; g.direction = enDir(); g.font = ui(Math.max(11, M * .018)); g.fillStyle = `rgba(243,217,143,${into.toFixed(3)})`;
        g.fillText(enTr('لا تصغر الدنيا ولا تكبر البيضة'), enFit(g, enTr('لا تصغر الدنيا ولا تكبر البيضة'), cx), cy + eggR * 1.5 + Math.max(16, M * .03));
      }
    } else {
      // ----- c: the room; the boy's egg, handed over, opened layer by layer, then «تنفلق عن مثل ألوان الطواويس» -----
      const c = seg(p, .63, .98), reach = c < .12 ? mix(.25, 1, smooth(seg(c, 0, .1))) : mix(1, .15, smooth(seg(c, .2, .34)));
      const fly = ease.io(seg(c, .08, .24)), cut = ease.io(seg(c, .24, .5)), crack = seg(c, .72, .86), open = smooth(seg(crack, .35, 1)), fan = ease.io(seg(c, .82, 1));
      let q = g.createRadialGradient(cx, cy, 0, cx, cy, M * .85); q.addColorStop(0, '#13201f'); q.addColorStop(1, '#06080b');
      g.fillStyle = q; g.fillRect(0, 0, W, Hh);
      const gy = Hh * .94, nx = wide ? W * .07 : W * .1, ny = Hh * (wide ? .3 : .6), nw = M * .05;
      q = g.createLinearGradient(0, gy - M * .12, 0, Hh); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.5, 'rgba(30,26,22,.5)'); q.addColorStop(1, 'rgba(14,12,10,.8)'); // the floor
      g.fillStyle = q; g.fillRect(0, gy - M * .12, W, Hh - gy + M * .12);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.moveTo(nx - nw, ny + nw * 1.1); g.lineTo(nx - nw, ny - nw * .6); g.arc(nx, ny - nw * .6, nw, Math.PI, 0); g.lineTo(nx + nw, ny + nw * 1.1); g.fill(); // the lamp's niche
      const lf = .86 + .14 * Math.sin(t * 6.1) * Math.sin(t * 3.7);
      g.fillStyle = '#4a3420'; g.beginPath(); g.ellipse(nx, ny + nw * .9, nw * .55, nw * .16, 0, 0, TAU); g.fill();
      g.globalCompositeOperation = 'lighter'; glow(g, nx, ny + nw * .4, M * .28, '231,166,90', .3 * lf); glow(g, nx, ny + nw * .5, nw * 1.4, '255,200,120', .6 * lf); g.globalCompositeOperation = 'source-over';
      g.fillStyle = `rgba(255,232,180,${lf.toFixed(3)})`; g.beginPath(); g.ellipse(nx + nw * .2, ny + nw * .62, nw * .07, nw * .18 * lf, 0, 0, TAU); g.fill();
      // «غلامٌ له صغير»: a plain child, unnamed, rim-lit by the lamp behind him
      const bx = wide ? W * .1 : W * .14, bh = M * .26;
      g.globalCompositeOperation = 'lighter'; glow(g, bx, gy - bh * .5, bh * .8, '231,166,90', .08); g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(bx, gy, bh * .2, bh * .035, 0, 0, TAU); g.fill();
      const hp = Fk.child(g, bx, gy, bh, 1, { reach, rx: -.025, ry: -.012 }, '#141a1d', `rgba(231,166,90,${(.42 * lf).toFixed(3)})`);
      // the egg: from his palm to the centre, growing; opened, cracked, and the fan
      const Rr = M * .2, ex = mix(hp[0], cx, fly), ey = mix(hp[1] - M * .012, cy, fly), er = mix(M * .012, Rr, fly);
      g.globalCompositeOperation = 'lighter'; glow(g, ex, ey, er * 2.4, '243,236,220', .12 * fly * (1 - fan)); g.globalCompositeOperation = 'source-over';
      g.save();
      const pvy = ey + er * .95, apart = open * er * .3;
      for (const side of (open > 0 ? [-1, 1] : [0])) { // the halves fall open about the egg's foot
        g.save();
        if (side) { g.translate(ex + side * apart, pvy + fan * er * .2); g.rotate(side * open * .46); g.translate(-ex, -pvy); halfClip(g, ex, ey, er, side); g.clip(); }
        shell(g, ex, ey, er);
        if (cut > 0 && fan < .5) {
          const ca = cut * (1 - fan * 2);
          eggPath(g, ex, ey, er * .89); g.fillStyle = `rgba(244,238,226,${ca.toFixed(3)})`; g.fill(); // the thin skin under the thick one
          g.save(); eggPath(g, ex, ey, er * .86); g.clip();
          const wob = (yy) => ex + Math.sin(yy * .045 + t * 1.6) * er * .07 + Math.sin(yy * .02 - t) * er * .05;
          g.fillStyle = `rgba(214,214,220,${ca.toFixed(3)})`; g.fillRect(ex - er, ey - er * 1.4, er * 2, er * 2.6); // the molten silver
          g.beginPath(); g.moveTo(ex - er * 1.2, ey - er * 1.5);
          for (let yy = ey - er * 1.5; yy <= ey + er * 1.2; yy += 4) g.lineTo(wob(yy), yy);
          g.lineTo(ex - er * 1.2, ey + er * 1.2); g.closePath();
          const qg = g.createLinearGradient(ex - er, 0, ex, 0); qg.addColorStop(0, `rgba(214,160,40,${ca.toFixed(3)})`); qg.addColorStop(1, `rgba(243,200,90,${ca.toFixed(3)})`);
          g.fillStyle = qg; g.fill(); // the liquid gold: beside the silver, never mixed
          g.fillStyle = `rgba(255,255,255,${(.18 * ca).toFixed(3)})`; g.beginPath(); g.ellipse(ex - er * .3, ey - er * .55, er * .16, er * .36, -.3, 0, TAU); g.fill();
          g.restore();
          g.strokeStyle = `rgba(120,110,90,${ca.toFixed(3)})`; g.lineWidth = Math.max(1, er * .025); eggPath(g, ex, ey, er * .89); g.stroke();
        }
        if (side) { // the broken edge: the shell's thickness, pale, with a shadow inside it
          crackLine(g, ex, ey, er, 1);
          g.strokeStyle = `rgba(90,78,62,${(.5 * open).toFixed(3)})`; g.lineWidth = Math.max(2, er * .07); g.stroke();
          g.strokeStyle = `rgba(255,251,240,${(.95 * open).toFixed(3)})`; g.lineWidth = Math.max(1.2, er * .03); g.stroke();
        }
        g.restore();
      }
      if (crack > 0 && open < 1) { crackLine(g, ex, ey, er, Math.min(1, crack / .35)); g.strokeStyle = `rgba(60,50,40,${(1 - open).toFixed(3)})`; g.lineWidth = Math.max(1.5, er * .018); g.stroke(); }
      g.restore();
      if (fan > 0) peacock(g, ex, ey + er * .3, Rr * 1.85, fan, t, glow); // the fan rises out from between the halves
      // the four layers' names, as he names them
      const la = cut * (1 - crack);
      if (la > .02) {
        const fsz = Math.max(12, M * .02), LB = [['جلدٌ غليظ', er * 1.02, -er * .75], ['جلدٌ رقيق', er * .9, -er * .2], ['ذهبةٌ مائعة', -er * .45, er * .25], ['فضّةٌ ذائبة', er * .4, er * .55]];
        g.font = ui(fsz); g.direction = enDir();
        LB.forEach(([txt, dx, dy], i) => {
          const a = la * c01(cut * 4 - i * .7), tx = ex + (dx > 0 ? er * 1.25 : -er * 1.25), ty = ey + dy;
          g.strokeStyle = `rgba(243,217,143,${(a * .6).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(ex + dx * .8, ey + dy); g.lineTo(tx + (dx > 0 ? -6 : 6), ty); g.stroke();
          g.textAlign = dx > 0 ? 'left' : 'right'; g.fillStyle = `rgba(243,217,143,${a.toFixed(3)})`; const s = enTr(txt), w = g.measureText(s).width; g.fillText(s, !window.EN?.on ? tx : dx > 0 ? Math.min(tx, W - 8 - w) : Math.max(tx, 8 + w), ty + fsz * .35); // English: kept inside the frame
        });
      }
    }
    // the dip to dark between the world and the room
    const dk = p < .61 ? smooth(seg(p, .56, .61)) : 1 - smooth(seg(p, .61, .655));
    if (dk > 0) { g.fillStyle = `rgba(6,8,11,${dk.toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
  },
};
})();
