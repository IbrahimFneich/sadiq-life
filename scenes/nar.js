(() => {
// النار على الباب (al-Kafi 1:473 h2, «بعض أصحابنا عن ابن جمهور … عن المفضّل بن عمر»: mursal, and Ibn Jumhur is weak;
// the chip says so on screen). al-Mansur writes to al-Hasan b. Zayd, his governor over the two sanctuaries, to burn
// Ja'far b. Muhammad's house; the fire takes the door and the vestibule (الدِّهليز); he comes out, stepping over the
// fire and walking in it, saying «أنا ابن أعراق الثرى، أنا ابن إبراهيم خليل الله». Only those are the report; the night,
// the torchbearers, the lane and his going on along it are the drawing's, and the gloss on screen says so. Ported from the
// approved draft (proto/preview/sadiq-life-draft.html). al-Sadiq only by Holy.draw (who 'sadiq'); everyone else faceless.
//   -.05–.18 the bearers come up the lane with torches     .15–.46 the fire takes the door leaves and the vestibule
//   .5–.66 he comes out of the vestibule through the fire     .64–.96 he walks on along the lane; the fire burns on
// The flames are drawn at half resolution in three passes of flat-coloured tongues (ember red, orange, a pale core),
// added together and scaled up, so they read as one soft fire without gradient bands.
// Invented: the night and stars, the roofs behind, the house (its wall, beam ends, parapet and high window), the door's
// two open leaves, the lamp at the vestibule's end, 4 torchbearers and their torches, the lane, the smoke and sparks,
// the shape of the flames, his path and pace.
const R = rng(1473);
const STARS = Array.from({ length: 160 }, () => [R(), R() ** 1.4, .4 + R(), .25 + R() * .55, .5 + R(), R() * TAU]);
const ROOFS = Array.from({ length: 18 }, (_, i) => ({ u: i / 17, h: .4 + R() * .8, w: .6 + R() * .7 }));
const TONGUE = Array.from({ length: 97 }, () => ({ u: R(), ph: R() * TAU, sp: 4 + R() * 6, s: .7 + R() * .6 }));
const SPARKS = Array.from({ length: 60 }, () => ({ u: R(), ph: R(), sp: .25 + R() * .5, dx: (R() - .5) * 2 }));
const SMOKE = Array.from({ length: 16 }, () => ({ u: R(), ph: R(), sp: .05 + R() * .05, r: .6 + R() * .7, dx: (R() - .5) * 2 }));
const BEARERS = [0, 1, 2, 3].map((i) => ({ d: i * .12 + R() * .05, y: R(), ph: R() * TAU }));
const PASS = [[1, 1, '200,62,26', .3], [.6, .74, '255,138,48', .36], [.3, .44, '255,232,170', .5]];
// a band of flame tongues standing on yb, from x0 to x1, H tall at most; k grows it (from p), t only flickers it
function tongues(q, x0, x1, yb, H, k, t, seed, a = 1) {
  if (k <= 0 || x1 <= x0 || H <= 0) return;
  const n = Math.max(3, Math.round((x1 - x0) / Math.max(5, H * .1))), step = (x1 - x0) / n;
  for (const [wm, hm, rgb, al] of PASS) {
    q.fillStyle = `rgba(${rgb},${(al * a).toFixed(3)})`;
    for (let i = 0; i < n; i++) {
      const f = TONGUE[(i * 7 + seed * 13) % TONGUE.length], x = x0 + (i + .5 + (f.u - .5) * .8) * step;
      const nz = .5 + .25 * Math.sin(x * .031 + t * 1.7 + seed) + .25 * Math.sin(x * .073 - t * 2.3 + seed * 2.1);
      const fl = .8 + .2 * Math.sin(t * f.sp + f.ph), u = (x - x0) / (x1 - x0), edge = Math.min(1, u * 3.5, (1 - u) * 3.5);
      const fh = H * k * (.4 + .6 * nz) * fl * (.5 + .5 * edge) * hm, fw = step * 1.3 * f.s * wm;
      const sw = Math.sin(t * 2.6 + f.ph) * fw * .7 + Math.sin(t * 1.1 + x * .02) * fw * .4;
      q.beginPath(); q.moveTo(x - fw, yb);
      q.bezierCurveTo(x - fw * 1.05, yb - fh * .35, x - fw * .45 + sw * .4, yb - fh * .72, x + sw, yb - fh);
      q.bezierCurveTo(x + fw * .45 + sw * .4, yb - fh * .72, x + fw * 1.05, yb - fh * .35, x + fw, yb);
      q.closePath(); q.fill();
    }
  }
}

S.nar = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.suruj && S.suruj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, { glow, man } = Fk;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // the fire layer: half resolution, cleared per pass, added onto the scene
    const fw2 = Math.max(1, cv.width >> 1), fh2 = Math.max(1, cv.height >> 1);
    if (!st.fc || st.fc.width !== fw2 || st.fc.height !== fh2) { st.fc = Fk.mk(fw2, fh2); st.fq = st.fc.getContext('2d'); }
    const fq = st.fq, fs = fw2 / W;
    const fireLayer = (draw) => { fq.setTransform(1, 0, 0, 1, 0, 0); fq.clearRect(0, 0, fw2, fh2); fq.setTransform(fs, 0, 0, fs, 0, 0); fq.globalCompositeOperation = 'lighter'; draw(fq); g.globalCompositeOperation = 'lighter'; g.drawImage(st.fc, 0, 0, W, Hh); g.globalCompositeOperation = 'source-over'; };
    const gy = wide ? Hh * .82 : Hh * .86, dx = wide ? W * .36 : W * .45, M = wide ? Math.min(W, Hh, innerHeight) : W * 1.15; // phones: a larger house
    const a = seg(p, 0, .46), b = seg(p, .5, .96), fire = ease.io(seg(a, .32, 1)), T = reduced && t === 0 ? 1.3 : t;
    // ----- the night, the roofs behind, the lane -----
    let q = g.createLinearGradient(0, 0, 0, gy); q.addColorStop(0, '#04060a'); q.addColorStop(1, '#141519');
    g.fillStyle = q; g.fillRect(0, 0, W, gy);
    for (const [sx, sy, sr, sa, sw, sp] of STARS) { g.fillStyle = `rgba(232,236,240,${(sa * (1 - fire * .5) * (.65 + .35 * Math.sin(T * sw + sp))).toFixed(3)})`; g.fillRect(sx * W, sy * gy * .55, sr, sr); }
    g.globalCompositeOperation = 'lighter'; g.save(); g.translate(dx, gy - M * .5); g.scale(1, .6); glow(g, 0, 0, M * 1.1, '224,100,50', .22 * fire); g.restore(); g.globalCompositeOperation = 'source-over'; // the sky over the house takes the fire
    for (const r of ROOFS) { const x = r.u * W * 1.1 - W * .05, rh = M * .1 * r.h; g.fillStyle = '#0b0c0f'; g.fillRect(x, gy - M * .32 - rh, M * .12 * r.w, rh + M * .32); g.fillStyle = `rgba(224,112,58,${(.1 * fire * (1 - Math.min(1, Math.abs(x - dx) / (M * .9)))).toFixed(3)})`; g.fillRect(x, gy - M * .32 - rh, M * .12 * r.w, 2); }
    q = g.createLinearGradient(0, gy, 0, Hh); q.addColorStop(0, '#16120f'); q.addColorStop(1, '#0a0909');
    g.fillStyle = q; g.fillRect(0, gy, W, Hh - gy);
    // ----- the house: its wall, parapet, beam ends, a high window that lights from inside -----
    const Hs = M * .5, Ws = M * .78, x0 = dx - Ws * .5, top = gy - Hs;
    q = g.createLinearGradient(0, top, 0, gy); q.addColorStop(0, '#2a2420'); q.addColorStop(1, '#1d1916');
    g.fillStyle = q; g.fillRect(x0, top, Ws, Hs);
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1;
    for (let y = top + 12, i = 0; y < gy; y += 12, i++) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + Ws, y); g.stroke(); for (let x = x0 + (i % 2) * 14; x < x0 + Ws; x += 28) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 12); g.stroke(); } }
    g.fillStyle = '#16120f'; g.fillRect(x0 - 4, top - 6, Ws + 8, 8); // the parapet
    for (let bx2 = x0 + 10; bx2 < x0 + Ws - 8; bx2 += Ws / 11) g.fillRect(bx2, top + 6, 7, 6); // palm-trunk beam ends under the roof
    const wx = x0 + Ws * .76, wy = top + Hs * .22, ww = Hs * .05, wh = Hs * .08;
    g.fillStyle = `rgb(${Math.round(mix(40, 240, fire))},${Math.round(mix(30, 140, fire))},${Math.round(mix(20, 60, fire))})`; g.fillRect(wx, wy, ww, wh);
    g.strokeStyle = '#120e0b'; g.lineWidth = 3; g.strokeRect(wx, wy, ww, wh);
    g.globalCompositeOperation = 'lighter'; glow(g, wx + ww / 2, wy + wh / 2, Hs * .14, '240,140,60', .3 * fire); g.globalCompositeOperation = 'source-over';
    // the wall takes the firelight, most near the door
    const dw = Hs * .3, dh = Hs * .62, dl = dx - dw / 2, dt = gy - dh;
    q = g.createRadialGradient(dx, gy - dh * .4, 0, dx, gy - dh * .4, Ws * .6); q.addColorStop(0, `rgba(240,120,60,${(.34 * fire).toFixed(3)})`); q.addColorStop(1, `rgba(224,112,58,${(.06 * fire).toFixed(3)})`);
    g.fillStyle = q; g.fillRect(x0, top, Ws, Hs);
    // the vestibule (الدِّهليز) through the doorway: a passage, a courtyard lamp at its end
    q = g.createLinearGradient(0, dt, 0, gy); q.addColorStop(0, '#0b0907'); q.addColorStop(1, '#15110d');
    g.fillStyle = q; g.fillRect(dl, dt, dw, dh);
    g.fillStyle = '#1c1712'; g.beginPath(); g.moveTo(dl, gy); g.lineTo(dl + dw * .3, gy - dh * .3); g.lineTo(dl + dw * .7, gy - dh * .3); g.lineTo(dl + dw, gy); g.fill();
    g.globalCompositeOperation = 'lighter'; glow(g, dx, gy - dh * .42, dw * .5, '231,166,90', .35 * (1 - fire * .6)); g.globalCompositeOperation = 'source-over';
    // the door's two leaves, open, of planks; they char as the fire takes them
    for (const s of [-1, 1]) {
      const lx = s < 0 ? dl - dw * .32 : dl + dw, wood = [mix(58, 22, fire), mix(42, 15, fire), mix(28, 10, fire)].map(Math.round);
      g.fillStyle = `rgb(${wood})`; g.fillRect(lx, dt, dw * .32, dh);
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(lx + i * dw * .08, dt); g.lineTo(lx + i * dw * .08, gy); g.stroke(); }
      if (fire > .3) { g.strokeStyle = `rgba(255,120,40,${(.5 * (fire - .3)).toFixed(3)})`; for (let i = 0; i < 5; i++) { const yy = dt + dh * (.2 + i * .15); g.beginPath(); g.moveTo(lx + dw * .04, yy); g.lineTo(lx + dw * .14, yy + dh * .03); g.lineTo(lx + dw * .27, yy - dh * .01); g.stroke(); } } // embers in the grain
    }
    // the smoke over the door (ambient drift, thick as the fire grows)
    if (fire > 0) for (const sm of SMOKE) {
      const life = (T * sm.sp + sm.ph) % 1, sx = dl + dw * sm.u + sm.dx * life * dw * 1.5 + life * dw * .6, sy = dt - life * Hs * 1.3, r = dw * (.5 + life * 1.4) * sm.r;
      glow(g, sx, sy, r, '14,12,12', .5 * fire * Math.sin(life * Math.PI));
    }
    // ----- the bearers come up the lane with torches, then stand off in the dark -----
    const come = ease.io(seg(a, 0, .4)), torches = [];
    BEARERS.forEach((br, i) => {
      const bh = M * .2 * (1 - br.y * .1), xe = dl - dw * (1.25 + i * .55), xs = -M * .1 - br.d * W, bx = mix(xs, xe, come), moving = come > 0 && come < 1;
      const hp = man(g, bx, gy, bh, 1, { pose: moving ? 1 : 0, ph: (bx - xs) / (bh * .32) + br.ph, lamp: 1, up: .7, rx: .025, ry: -.02 }, '#08080a', 'rgba(240,150,70,.4)');
      const tx = hp[0] + bh * .06, ty = hp[1] - bh * .2;
      g.strokeStyle = '#2a1e14'; g.lineWidth = Math.max(1.5, bh * .022); g.beginPath(); g.moveTo(hp[0] - bh * .02, hp[1] + bh * .06); g.lineTo(tx, ty); g.stroke();
      torches.push([tx, ty, bh, i]);
    });
    g.globalCompositeOperation = 'lighter';
    for (const [tx, ty, bh, i] of torches) { glow(g, tx, ty - bh * .05, bh * .5, '240,150,70', .5); g.save(); g.translate(tx, gy); g.scale(1, .25); glow(g, 0, 0, bh * .7, '240,140,60', .25); g.restore(); }
    // the fire's light on the lane
    g.save(); g.translate(dx, gy + 2); g.scale(1, .18); glow(g, 0, 0, Ws * .9, '240,120,50', .5 * fire); g.restore();
    glow(g, dx, gy - dh * .5, Hs * 1.1, '224,112,58', .3 * fire);
    g.globalCompositeOperation = 'source-over';
    // ----- the fire behind him: the torches, the door leaves, the vestibule -----
    fireLayer((fc) => {
      for (const [tx, ty, bh, i] of torches) tongues(fc, tx - bh * .035, tx + bh * .035, ty, bh * .2, 1, T + i * 1.7, i + 5, .9);
      tongues(fc, dl - dw * .36, dl + dw * .02, gy, dh * 1.05, fire, T, 1);
      tongues(fc, dl + dw * .98, dl + dw * 1.36, gy, dh * 1.05, fire, T + 1.3, 2);
      tongues(fc, dl + dw * .05, dl + dw * .95, gy - dh * .3, dh * .55, fire * .9, T + 2.1, 3, .85);
    });
    // ----- he comes out of the vestibule, steps over the fire, walks in it, and on along the lane -----
    if (b > 0 && window.Holy) {
      const out = ease.io(seg(b, 0, .35)), walk = ease.io(seg(b, .3, 1));
      const fx = mix(dx, dx + (wide ? W * .2 : W * .3), walk), fh = mix(M * .15, M * .21, out), path = out * dh * .7 + (fx - dx);
      Holy.draw(g, { who: 'sadiq', pose: 'walk', x: fx, y: mix(gy - dh * .18, gy, out), h: fh, t: T, phase: path / (fh * .5), amb: .4, alpha: c01(b * 4), glow: .8 });
    }
    // ----- the fire at the threshold stands in front of whoever passes through it; sparks -----
    fireLayer((fc) => tongues(fc, dl - dw * .12, dl + dw * 1.12, gy + 2, dh * .42, fire, T + .7, 4));
    g.globalCompositeOperation = 'lighter';
    g.save(); g.translate(dx, gy); g.scale(1, .3); glow(g, 0, 0, dw * 1.1, '255,170,90', .45 * fire); g.restore();
    if (fire > .2) for (const s of SPARKS) {
      const life = (T * s.sp + s.ph) % 1, sx = mix(dl, dl + dw, s.u) + s.dx * life * 30, sy = gy - dh * .3 - life * Hs * .9;
      g.fillStyle = `rgba(255,190,110,${((1 - life) * .8 * fire).toFixed(3)})`; g.fillRect(sx, sy, 2, 2);
    }
    g.globalCompositeOperation = 'source-over';
    // a vignette
    q = g.createRadialGradient(dx, gy - Hs * .4, M * .3, dx, gy - Hs * .4, Math.hypot(W, Hh) * .75);
    q.addColorStop(0, 'rgba(2,2,4,0)'); q.addColorStop(1, 'rgba(2,2,4,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
