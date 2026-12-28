(() => {
// البعير يخبّ (al-Irshad 2:195–198, Yunus b. Ya'qub; al-Kafi 1:171–173 has it «عمّن ذكره», so the chips say «مرسل»).
// Days before the Hajj, his tent stands on the end of a mountain spur at the edge of the Haram. Yunus brings in the four
// who knew kalam; he puts his head out of the tent: a camel trotting up the wadi, «هشامٌ وربّ الكعبة»; Hisham b. al-Hakam,
// the youngest of them, climbs to the tent and is given room. Inside, the rounds with the Syrian, each told as the text
// tells it: Humran prevails, al-Ahwal prevails, Hisham b. Salim «فتعارفا» (even), Qays wears him down, then Hisham, who
// trembles with anger. At dusk he tells the Syrian his own road, «كذا … كذا», and the Syrian says «صدقت والله» to each.
// Exterior: a pinhole camera in metres over a heightfield (x east, y up, z north) painted by terrainRaster (core.js);
// the camera looks at a point (fixed, or the camel, or Hisham) and keeps it at its place on the screen. Interior: a
// fixed camera at the tent's open east end looking west along it, the west gable lit through by the low sun; the rug is
// painted once and laid on the floor row by row in perspective. al-Sadiq only by Holy.draw (who 'sadiq'), standing in
// the door and seated at the head of the tent; everyone else is a faceless silhouette (S.suruj.F.man, the seated men
// and the camel below). The words drawn on the canvas are cut from the captions. Soft cuts (a dip to dark) between shots.
//   -.05–.15 the wadi and the spur, the tent on its end; Yunus and the four climb the path and go in, one after another
//   .155–.235 the door: the flap lifts, he stands in it, «هشامٌ وربّ الكعبة»      .238–.345 down the wadi into the low
//   sun: the camel trots up out of the haze, its dust lit      .348–.445 it kneels at the foot of the path; Hisham climbs
//   and goes in      .455–.5 inside: the man at his right moves down, Hisham crosses and sits there      .5–.83 the five
//   rounds, each speaker lit, named over his head, a hand raised, soft motes of speech running between him and the
//   Syrian (fading as they pass before al-Sadiq); the Syrian bows lower after each round he loses (none for «فتعارفا»);
//   Hisham trembles at «فغضب … حتّى ارتعد»; the sun goes down behind the west gable, the lamp is lit (.7)
//   .845–1.05 dusk over the wadi from the ridge above: the tent glows; the road lights from the horizon to the spur in
//   four stations, «صدقت والله» rising from the tent at each; a young crescent; the end
// Invented: the hour (late afternoon into dusk), the wadi and its mountains, the spur's shape and the path up its nose,
// two boundary pillars of the Haram on the road, 26 far pilgrim tents, the tent's make (cream canvas, woven bands, a
// door in its south wall) and its rug, the camel's look and dust, the seating and who sits where, the place made at his
// right, the lamp, the speech drawn as motes, the Syrian's road and its four stations (art for the four «كذا»), the moon.
const R = rng(2195);
const lerpA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const polyAt = (P, u) => { // a point at fraction u of the length of a polyline, and its heading
  const L = []; let T = 0; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(l); T += l; }
  let s = c01(u) * T, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
  const k = L[i] ? s / L[i] : 0; return [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k), T * c01(u), P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]];
};

// ---------- the land ----------
const WADI = [[900, -60], [420, -30], [150, -4], [30, 8], [-120, -30], [-330, -170], [-640, -430], [-1100, -820], [-1800, -1400], [-2800, -2200]];
const KX = 0, KZ = 56, KY = 22; // the tent's centre on its terrace
let lastD = 0;
function wdist(x, z) {
  let b = 1e12;
  for (let i = 1; i < WADI.length; i++) {
    const ax = WADI[i - 1][0], az = WADI[i - 1][1], dx = WADI[i][0] - ax, dz = WADI[i][1] - az, k = c01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)), ex = ax + dx * k - x, ez = az + dz * k - z, d = ex * ex + ez * ez;
    if (d < b) b = d;
  }
  return Math.sqrt(b);
}
const cr = (v) => 1 - Math.abs(Math.sin(v)); // a crest
const rc = (v) => 1.06 - Math.sqrt(Math.sin(v) ** 2 + .012); // a crest with a rounded top, for the big mountains
const SPU = [.55, .835]; // the spur runs up to the north-east from the tent's terrace
function height(x, z) {
  const d = (lastD = wdist(x, z));
  let h = .35 * Math.sin(x * .07 + z * .05) * Math.sin(z * .09 - x * .03) + d * .012;
  const r1 = smooth(c01((d - 26) / 40)), r2 = smooth(c01((d - 110) / 160));
  if (r1 > 0) h += r1 * (7 + 14 * cr(x * .031 + z * .023 + Math.sin(z * .017) * 1.3) ** 2 + 6 * cr(x * .07 - z * .055) ** 1.6 + 2 * cr(x * .19 + z * .15)); // low rocky crests
  if (r2 > 0) h += r2 * (40 + 30 * Math.sin(x * .0093 + 1.3) * Math.sin(z * .0107 + .4) + 46 * rc(x * .017 + z * .013 + Math.sin(z * .011) * 1.4) ** 1.6 + 18 * rc(x * .047 - z * .036) ** 1.4 + 2 * cr(x * .13 + z * .1)) * (1 + smooth(c01((d - 300) / 600)) * 1.5); // the mountains
  // the spur, its end a terrace above the wadi: the tent stands on its edge
  const ex = x - KX, ez = z - KZ, al = ex * SPU[0] + ez * SPU[1], pe = ex * SPU[1] - ez * SPU[0], w = 16 + Math.max(0, al) * .12;
  const sp = Math.exp(-((pe / w) ** 2)) * smooth(c01((al + 15) / 13));
  if (sp > .001) h = Math.max(h, sp * (KY + Math.max(0, al) * .2 + .9 * Math.sin(pe * .5 + al * .3)) + sp * (1 - sp) * 4 * (1.4 * cr(x * .35 + z * .27) + .7 * cr(x * .8 - z * .6))); // its flanks broken into boulders
  const r = Math.hypot(ex, ez * 1.2); if (r < 9) h = mix(h, KY, smooth(c01((9 - r) / 3.5)));
  return h;
}
const PATH = [[-18, 33], [-10.5, 37], [-14, 41], [-8, 45], [-10.5, 48.2], [-4.2, 50.6], [-.4, 53.2]]; // up the spur's south-west nose
const ROAD = [[-1100, -820], [-640, -430], [-330, -170], [-120, -30], [-60, -8], [-28, 14], [-18, 33]];
const STN = [[-1600, -1240], [-900, -650], [-480, -290], [-160, -52]]; // the Syrian's road: four stations, far to near
const TRACK = [...STN, [-60, -8], [-28, 14], [-18, 33]];
const PILLARS = [[-74, -27], [-58, 13]]; // the Haram's boundary marks either side of the wadi
const FAR = [];
for (let i = 0; i < 26; i++) { const u = .04 + R() * .6, [x, z] = polyAt(ROAD, u), o = (R() < .5 ? -1 : 1) * (9 + R() * 20); FAR.push([x + o * .6, z - o * .8, .8 + R() * .6, R()]); }
const STARS = Array.from({ length: 220 }, () => [R(), R() ** 1.5, .3 + R(), R() * TAU]);
const DUST = Array.from({ length: 18 }, () => [R(), R(), R()]);
const MOTES = Array.from({ length: 40 }, () => [R(), R(), R(), R()]);
const pathD = (x, z) => { let b = 1e9; for (let i = 1; i < PATH.length; i++) { const [ax, az] = PATH[i - 1], dx = PATH[i][0] - ax, dz = PATH[i][1] - az, k = c01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); b = Math.min(b, Math.hypot(ax + dx * k - x, az + dz * k - z)); } return b; };
// where the camel is, and Hisham after it (both follow p)
const camelU = (p) => (p < .35 ? mix(.8, .982, seg(p, .238, .35)) : mix(.982, 1, smooth(seg(p, .35, .36))));
const hishamU = (p) => smooth(seg(p, .376, .44));

// ---------- the camel: side view, faces +x, ground y = 0, units of its shoulder height ----------
// gait 0..1 the trot («الخبب ضربٌ من العَدْو»: the legs swing in pairs); kneel 0..1 folds it down; rider: the young man
// on it, cloaked, a headcloth, no face
function camel(g, x, y, h, dir, ph, gait, kneel, col, rider, rim) {
  const { blob, limb } = S.suruj.F, far = new Path2D(), body = new Path2D(), man = new Path2D(), cloth = new Path2D(), kd = kneel * .55, bob = Math.abs(Math.sin(ph)) * gait * .04, Y = kd - bob;
  const leg = (x0, phase, fore) => { // hip or shoulder, knee (the callused joint), fetlock, the broad foot
    const s = Math.sin(ph + phase) * gait, lift = Math.max(0, Math.cos(ph + phase)) * gait;
    const P0 = [[x0, -.88 + Y], [x0 + (fore ? .02 : -.07) + s * .09, -.5 + lift * .1], [x0 + s * .17, -.1 + lift * .1], [x0 + s * .2 + .04, -.01 + lift * .08]];
    const K0 = [[x0, -.88 + Y], [x0 + (fore ? .24 : -.2), -.13], [x0 + (fore ? .06 : .02), -.07], [x0 + (fore ? -.06 : .14), -.03]];
    return P0.map((v, i) => [mix(v[0], K0[i][0], kneel), mix(v[1], K0[i][1], kneel)]);
  };
  const LW = [.085, .045, .032, .05];
  limb(far, leg(.3, Math.PI, 1), LW); limb(far, leg(-.36, Math.PI, 0), [.1, .05, .032, .05]); // the far pair together (a pace)
  blob(body, [[-.5, -.82 + Y], [-.6, -.98 + Y], [-.52, -1.12 + Y], [-.34, -1.2 + Y], [-.16, -1.36 + Y], [-.02, -1.44 + Y], [.14, -1.34 + Y], [.3, -1.18 + Y], [.46, -1.06 + Y], [.46, -.9 + Y], [.36, -.8 + Y], [0, -.76 + Y], [-.3, -.78 + Y]]);
  const nk = gait * Math.sin(ph * 2) * .025;
  limb(body, [[.38, -1.02 + Y], [.58, -.96 + Y + nk], [.74, -1.04 + Y + nk], [.84, -1.26 + Y + nk], [.86, -1.38 + Y + nk]], [.12, .085, .065, .055, .05]); // the neck, low then up
  blob(body, [[.8, -1.36 + Y + nk], [.84, -1.46 + Y + nk], [.95, -1.47 + Y + nk], [1.06, -1.41 + Y + nk], [1.07, -1.35 + Y + nk], [.94, -1.32 + Y + nk]]); // the head: no face
  limb(body, [[-.56, -1.0 + Y], [-.63, -.9 + Y - gait * .05], [-.64, -.76 + Y - gait * .1]], [.026, .02, .016]); // the tail, out in the trot
  limb(body, leg(.34, 0, 1), LW); limb(body, leg(-.32, 0, 0), [.1, .05, .032, .05]);
  blob(cloth, [[-.32, -1.24 + Y], [-.2, -1.4 + Y], [.06, -1.44 + Y], [.22, -1.26 + Y], [.18, -1.0 + Y], [-.28, -1.02 + Y]]); // the saddle cloth over the hump
  if (rider) {
    blob(man, [[-.17, -1.42 + Y], [-.16, -1.62 + Y], [-.1, -1.79 + Y], [-.02, -1.85 + Y], [.06, -1.8 + Y], [.1, -1.62 + Y], [.13, -1.44 + Y], [.02, -1.38 + Y]]); // a cloak
    man.moveTo(.06, -1.92 + Y); man.arc(.005, -1.92 + Y, .055, 0, TAU);
    blob(man, [[-.06, -1.94 + Y], [-.02, -1.99 + Y], [.06, -1.98 + Y], [.08, -1.92 + Y], [.05, -1.84 + Y], [-.08, -1.8 + Y], [-.1, -1.86 + Y]]); // the headcloth, falling to the nape
    limb(man, [[.0, -1.44 + Y], [.09, -1.22 + Y], [.05, -1.04 + Y]], [.04, .035, .03]); // the leg down the flank
    limb(man, [[.05, -1.74 + Y], [.18, -1.6 + Y], [.3, -1.5 + Y]], [.032, .028, .024]); // the arm, to the halter
  }
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(-.03, -.02); g.fillStyle = rim; g.fill(far); g.fill(body); if (rider) g.fill(man); g.restore(); }
  g.fillStyle = rgb(lerpA(col, [20, 14, 10], .45)); g.fill(far);
  const q = g.createLinearGradient(0, -1.45, 0, -.7); q.addColorStop(0, rgb(lerpA(col, [255, 226, 180], .12))); q.addColorStop(1, rgb(lerpA(col, [30, 20, 14], .25)));
  g.fillStyle = q; g.fill(body);
  g.fillStyle = rgb(lerpA([128, 40, 30], col, .35)); g.fill(cloth);
  g.strokeStyle = rgb(lerpA([210, 170, 90], col, .4), .8); g.lineWidth = .012; g.beginPath(); g.moveTo(-.29, -1.08 + Y); g.lineTo(.19, -1.06 + Y); g.stroke();
  if (rider) { g.fillStyle = rgb(lerpA(col, [16, 14, 14], .78)); g.fill(man); }
  g.restore();
}
// ---------- the men inside: seated, faceless; units of standing height, ground under the hips ----------
// side view facing +x (dir -1 faces -x); speak 0..1 lifts the near hand; shake: Hisham's trembling (from p, shaken by t)
const SIDE = [[-.16, 0], [-.19, -.1], [-.18, -.24], [-.15, -.36], [-.11, -.46], [-.05, -.515], [.03, -.52], [.08, -.49], [.1, -.43], [.09, -.33], [.12, -.2], [.22, -.16], [.31, -.13], [.35, -.07], [.33, 0]];
const BACK = [[-.3, 0], [-.32, -.07], [-.25, -.14], [-.21, -.28], [-.18, -.4], [-.14, -.47], [-.06, -.51], [.06, -.51], [.14, -.47], [.18, -.4], [.21, -.28], [.25, -.14], [.32, -.07], [.3, 0]];
function seated(g, x, y, h, dir, o, col, rim) {
  const { blob, limb } = S.suruj.F, P = new Path2D(), sk = o.sink || 0, sp = o.speak || 0, young = o.young ? .93 : 1;
  if (o.back) { // the Syrian, from behind: broad shoulders, the head lower as he gives way
    const hy = -.575 + sk * .045, hx = sk * .01;
    blob(P, BACK.map(([a, b]) => [a * (1 + sk * .04), b < -.3 ? b + sk * .03 * (b + .3) / -.2 : b]));
    P.moveTo(hx + .066, hy); P.arc(hx, hy, .066, 0, TAU);
    blob(P, [[hx - .085, hy - .03], [hx - .06, hy - .085], [hx + .06, hy - .085], [hx + .085, hy - .03], [hx, hy - .02]]); // the turban
    blob(P, [[hx - .07, hy - .03], [hx + .07, hy - .03], [hx + .1, hy + .09], [hx + .07, hy + .14], [hx - .07, hy + .14], [hx - .1, hy + .09]]); // the headcloth over the nape
  } else {
    const s = young;
    blob(P, SIDE.map(([a, b]) => [a * s, b * (b < -.3 ? 1 + sk * -.05 : 1) * s]));
    const hx = .035 * s + sk * .03, hy = (-.585 + sk * .04) * s;
    P.moveTo(hx + .064 * s, hy); P.arc(hx, hy, .064 * s, 0, TAU);
    blob(P, [[hx - .075 * s, hy - .02 * s], [hx - .05 * s, hy - .08 * s], [hx + .06 * s, hy - .075 * s], [hx + .08 * s, hy - .025 * s], [hx, hy - .03 * s]]); // the turban
    blob(P, [[hx - .03 * s, hy - .02 * s], [hx - .075 * s, hy + .02 * s], [hx - .07 * s, hy + .075 * s], [hx - .02 * s, hy + .05 * s]]); // the headcloth at the nape
    const lift = sp * (.85 + .15 * Math.sin((o.t || 0) * 3.1 + (o.seed || 0)));
    limb(P, [[.04 * s, -.47 * s], [mix(.11, .16, lift) * s, mix(-.33, -.39, lift) * s], [mix(.22, .29, lift) * s, mix(-.2, -.45, lift) * s]], [.045 * s, .04 * s, .034 * s]);
  }
  g.save(); g.translate(x + (o.shake || 0) * h, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(o.rx ?? -.012, o.ry ?? -.014); g.fillStyle = rim; g.fill(P); g.restore(); }
  g.fillStyle = col; g.fill(P);
  if (h > 120 && !o.back) { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.2 / h; g.beginPath(); g.moveTo(-.08, -.42); g.quadraticCurveTo(-.12, -.2, -.1, 0); g.moveTo(.05, -.18); g.quadraticCurveTo(.16, -.14, .3, -.05); g.stroke(); }
  if (h > 120 && o.back) { g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = 1.4 / h; g.beginPath(); for (const u of [-.13, -.04, .06, .14]) { g.moveTo(u * .8, -.46); g.quadraticCurveTo(u * 1.1, -.25, u * 1.6, -.02); } g.stroke(); }
  g.restore();
  const hy = o.back ? -.575 + sk * .045 : -.585 + sk * .04;
  return [x + (o.back ? 0 : .035 * dir) * h, y + hy * h];
}
// ---------- the back (west) gable from inside: woven bands of the tent cloth, painted once in wall metres ----------
const BW = 2.3, WH = 1.9, RH = 3.2, TL = 7; // half width, wall, ridge, length
function gablePainter(F) {
  const S2 = 200, c = F.mk(Math.round(BW * 2 * S2), Math.round(RH * S2)), g = c.getContext('2d'), X = (u) => (u + BW) * S2, Yv = (v) => (RH - v) * S2;
  g.beginPath(); g.moveTo(X(-BW), Yv(0)); g.lineTo(X(-BW), Yv(WH)); g.lineTo(X(0), Yv(RH)); g.lineTo(X(BW), Yv(WH)); g.lineTo(X(BW), Yv(0)); g.closePath(); g.clip();
  let q = g.createLinearGradient(0, Yv(RH), 0, Yv(0)); q.addColorStop(0, '#fff1d0'); q.addColorStop(.55, '#f6dcae'); q.addColorStop(1, '#d9b37e');
  g.fillStyle = q; g.fillRect(0, 0, c.width, c.height);
  const r2 = rng(195);
  for (let v = 0; v < RH; v += .012) { g.fillStyle = `rgba(120,80,40,${(.03 + r2() * .05).toFixed(3)})`; g.fillRect(0, Yv(v), c.width, 1); } // the weave
  for (let u = -BW + .58; u < BW; u += .58) { g.fillStyle = 'rgba(90,60,30,.22)'; g.fillRect(X(u) - 2, 0, 4, c.height); } // the seams between the widths of cloth
  const band = (v0, v1, a, b, motif) => { // a woven band: two dark edges and a run of motifs between
    g.fillStyle = a; g.fillRect(0, Yv(v1), c.width, (v1 - v0) * S2);
    g.fillStyle = b; const m = (v1 - v0) * S2, y0 = Yv(v1);
    g.fillRect(0, y0 + m * .1, c.width, m * .08); g.fillRect(0, y0 + m * .82, c.width, m * .08);
    for (let x = 0; x < c.width; x += m * .9) {
      g.beginPath();
      if (motif === 0) { g.moveTo(x, y0 + m * .5); g.lineTo(x + m * .45, y0 + m * .24); g.lineTo(x + m * .9, y0 + m * .5); g.lineTo(x + m * .45, y0 + m * .76); }
      else { g.moveTo(x, y0 + m * .76); g.lineTo(x + m * .45, y0 + m * .26); g.lineTo(x + m * .9, y0 + m * .76); }
      g.closePath(); g.fill();
    }
  };
  band(.22, .58, 'rgba(70,24,18,.86)', 'rgba(236,206,150,.8)', 0);
  band(1.2, 1.38, 'rgba(36,22,18,.8)', 'rgba(200,90,50,.75)', 1);
  band(2.05, 2.16, 'rgba(70,24,18,.7)', 'rgba(236,206,150,.6)', 0);
  g.fillStyle = 'rgba(40,24,14,.9)'; g.fillRect(X(-.05), Yv(RH), .1 * S2, RH * S2); // the back pole
  return { c, S2 };
}

// ---------- the rug: a red field, an indigo border with a run of lozenges, a lattice of small stars, a medallion ----------
function rugPainter(F) {
  const c = F.mk(390, 555), g = c.getContext('2d'), W2 = 390, H2 = 555;
  g.fillStyle = '#6e2620'; g.fillRect(0, 0, W2, H2);
  const band = (i, col) => { g.fillStyle = col; g.fillRect(i, i, W2 - i * 2, H2 - i * 2); };
  band(0, '#2a2232'); band(6, '#c39a52'); band(9, '#2a2232'); band(34, '#c39a52'); band(37, '#6e2620');
  g.fillStyle = '#b84a34'; for (let y = 16; y < H2 - 16; y += 22) for (const x of [21, W2 - 21]) { g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + 8, y); g.lineTo(x, y + 8); g.lineTo(x - 8, y); g.fill(); }
  for (let x = 38; x < W2 - 30; x += 22) for (const y of [21, H2 - 21]) { g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + 8, y); g.lineTo(x, y + 8); g.lineTo(x - 8, y); g.fill(); }
  for (let y = 60; y < H2 - 50; y += 36) for (let x = 60 + ((y / 36) % 2) * 18; x < W2 - 50; x += 36) { // small stars of eight points
    g.fillStyle = 'rgba(42,34,50,.75)'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, r = k % 2 ? 4 : 9; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill();
    g.fillStyle = 'rgba(214,170,90,.7)'; g.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
  const cx = W2 / 2, cy = H2 / 2, med = (r, col) => { g.fillStyle = col; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + Math.PI / 8; g.lineTo(cx + Math.cos(a) * r * .8, cy + Math.sin(a) * r * 1.25); } g.fill(); };
  med(104, '#2a2232'); med(96, '#c39a52'); med(90, '#7d2c22'); med(62, '#2a2232'); med(56, '#d9b067'); med(30, '#7d2c22');
  return { c };
}

S.bair = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.suruj && S.suruj.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, T = reduced && t === 0 ? 1.7 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (p < .45) outside(g, W, Hh, p, T, st, wide, F, false);
    else if (p < .838) inside(g, W, Hh, p, T, st, wide, F);
    else outside(g, W, Hh, p, T, st, wide, F, true);
    // the cuts: a short dip to dark between shots and places
    const dip = Math.max(0, ...CUTS.map(([c, w]) => 1 - Math.abs(p - c) / w));
    if (dip > 0) { g.fillStyle = `rgba(8,6,6,${Math.min(1, dip * 1.3).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
  },
};

// ---------- the wadi, the spur and the tent (day), or at dusk ----------
const CUTS = [[.1535, .007], [.2365, .007], [.3465, .007], [.45, .012], [.838, .012]];
const CAMS = [ // [p, eye, target (or 'camel' / 'hisham'), zoom, the target's height on the screen]; smooth between keys
  [-.05, [-54, 6, 4], [-6, 14, 43], 1.2, .56], [.03, [-51, 6.5, 7], [-6, 14.5, 44], 1.22, .56], [.152, [-34, 9, 22], [-2, 20, 50], 1.25, .52],
  [.155, [-3.2, 23.7, 46.4], [0, 23.2, 53.7], 1, .62], [.235, [-2.7, 23.7, 47.3], [0, 23.2, 53.7], 1.02, .62],
  [.238, [-2, 3.4, 10], 'camel', 1.55, .62], [.345, [-6, 3.4, 13], 'camel', 1.3, .62],
  [.348, [-46, 5.5, 12], 'camel', 1.1, .6], [.374, [-44, 6.5, 14], 'climb', 1.1, .62], [.425, [-26, 15, 33], 'climb', 1.15, .62], [.445, [-1.2, 23.5, 49.3], [0, 23.2, 53.7], 1.1, .55],
  [.838, [19, 0, 84], 'dusk', 1, .36], [1.05, [18, 0, 82], 'dusk', 1.04, .36],
];
function camAt(p, dyn) {
  let i = 1; while (i < CAMS.length - 1 && CAMS[i][0] < p) i++;
  const [p0, e0, t0, f0, y0] = CAMS[i - 1], [p1, e1, t1, f1, y1] = CAMS[i], k = smooth(seg(p, p0, p1)), T = (v) => (typeof v === 'string' ? dyn[v] : v);
  return [lerpA(e0, e1, k), lerpA(T(t0), T(t1), k), mix(f0, f1, k), mix(y0, y1, k)];
}
const hsh = (a, b2) => { let v = Math.imul(a, 374761393) + Math.imul(b2, 668265263) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
function outside(g, W, Hh, p, t, st, wide, F, dusk) {
  const { glow, man } = F;
  if (!st.TXa) { st.NS = 112; st.NK = 96; st.TXa = new Float32Array(st.NS * (st.NK + 1)); st.TYa = new Float32Array(st.NS * (st.NK + 1)); st.TCa = new Float32Array(st.NS * (st.NK / 2 + 1) * 3); st.fogC = new Float32Array((st.NK / 2 + 1) * 3); }
  // ----- the light: the sun low in the south-west; at dusk under the horizon -----
  const el = dusk ? -.08 : mix(.4, .22, seg(p, -.05, .45)), az = -2.3;
  const SUN = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
  const sunK = dusk ? 0 : 1, sunC = dusk ? [0, 0, 0] : lerpA([255, 228, 186], [255, 190, 124], seg(p, -.05, .45));
  const amb = dusk ? [46, 46, 76] : [128, 134, 164], skT = dusk ? [10, 13, 30] : [58, 96, 144], skH = dusk ? [74, 60, 82] : [232, 206, 166];
  const night = dusk ? mix(.55, 1, seg(p, .84, 1)) : 0;
  // ----- where the camel and Hisham are; the camera looks at a point and keeps it at its place on the screen -----
  const ride = seg(p, .238, .35), cu = camelU(p), [cx, cz, cs, chx, chz] = polyAt(ROAD, cu), cy = height(cx, cz);
  const hu = hishamU(p), [hx, hz, hs] = polyAt(PATH, hu), hy = height(hx, hz);
  const dyn = { camel: lerpA([-560, 26, -390], [cx, cy + 2.2, cz], smooth(c01(ride * 1.25))), hisham: [hx, hy + 1.1, hz], climb: lerpA([hx, hy + 1.1, hz], [0, 23, 53.7], .25), dusk: wide ? [-150, 0, -90] : [-150, 0, -160] };
  const [eye, tgt, fM, tyF0] = camAt(p, dyn);
  const EX = eye[0], EZ = eye[2], EY = dusk ? height(EX, EZ) + 11 : Math.max(eye[1], height(EX, EZ) + 1.5), yaw = Math.atan2(tgt[0] - EX, tgt[2] - EZ);
  const fx = Math.sin(yaw), fz = Math.cos(yaw), rxv = Math.cos(yaw), rzv = -Math.sin(yaw);
  const Fo = (wide ? Math.min(Hh * 1.15, W * .74) : W * 1.85 * (p > .236 && p < .348 ? 1.35 : dusk ? .78 : 1)) * fM, CX = wide ? W * .38 : W * .5, tyF = wide ? tyF0 : Math.min(.8, tyF0 + .05);
  const zt = Math.max(1, (tgt[0] - EX) * fx + (tgt[2] - EZ) * fz), CY = tyF * Hh - (EY - tgt[1]) * Fo / zt;
  let PX = 0, PY = 0, PS = 0, PZ = 0;
  const pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zc = dx * fx + dz * fz; if (zc < .25) return false; PZ = zc; PS = Fo / zc; PX = CX + (dx * rxv + dz * rzv) * PS; PY = CY + (EY - y) * PS; return true; };
  const P = (x, y, z) => (pj(x, y, z) ? [PX, PY] : null);
  const dirP = (v) => { const zc = v[0] * fx + v[2] * fz; if (zc < .05) return null; return [CX + (v[0] * rxv + v[2] * rzv) / zc * Fo, CY - v[1] / zc * Fo]; };
  const dist = (x, z) => (x - EX) * fx + (z - EZ) * fz;
  // ----- the sky: the low sun (or its afterglow), stars at dusk, the young crescent -----
  let q = g.createLinearGradient(0, Math.min(0, CY - Hh), 0, CY); q.addColorStop(0, rgb(skT)); q.addColorStop(.65, rgb(lerpA(skT, skH, .5))); q.addColorStop(1, rgb(skH));
  g.fillStyle = q; g.fillRect(0, 0, W, Math.max(0, CY + 2)); g.fillStyle = rgb(skH); g.fillRect(0, Math.max(0, CY), W, Hh);
  const sp = dirP([Math.sin(az), Math.max(el, -.02), Math.cos(az)]);
  g.globalCompositeOperation = 'lighter';
  if (sp) {
    if (!dusk) { glow(g, sp[0], sp[1], Hh * .95, '255,196,120', .5); glow(g, sp[0], sp[1], Hh * .16, '255,236,200', .7); }
    else { g.save(); g.translate(sp[0], CY); g.scale(2.8, 1); glow(g, 0, 0, Hh * .55, '226,120,70', .6 * (1 - night * .4)); g.restore(); glow(g, sp[0], CY, Hh * .2, '255,170,110', .45 * (1 - night * .5)); }
  }
  if (dusk) for (const [sx, sy, sr, ph] of STARS) { const y = sy * Math.max(0, CY) * .95, a = night * (.25 + .5 * sr) * (.7 + .3 * Math.sin(t * 1.3 + ph)) * (1 - sy * .7); g.fillStyle = `rgba(230,234,250,${a.toFixed(3)})`; g.fillRect(sx * W, y, sr * 1.1, sr * 1.1); }
  g.globalCompositeOperation = 'source-over';
  if (!dusk && sp) { g.fillStyle = 'rgba(255,248,226,.95)'; g.beginPath(); g.arc(sp[0], sp[1], Math.max(4, Fo * .0045), 0, TAU); g.fill(); }
  if (dusk) { // a thin crescent a few nights old, low over the afterglow, lit from below
    const mp = dirP([Math.sin(-2.12), .11, Math.cos(-2.12)]);
    if (mp) { const mr = Math.max(5, Hh * .011); g.globalCompositeOperation = 'lighter'; glow(g, mp[0], mp[1], mr * 7, '220,210,190', .2); g.globalCompositeOperation = 'source-over'; g.save(); g.translate(mp[0], mp[1]); g.rotate(-.35); g.fillStyle = 'rgba(246,238,214,.95)'; g.beginPath(); g.arc(0, 0, mr, .15, Math.PI - .15); g.ellipse(0, mr * .18, mr * .92, mr * .62, 0, Math.PI - .2, .2, true); g.fill(); g.restore(); }
  }
  // ----- the land: depth bands, far to near -----
  const NS = st.NS, NK = st.NK, NC = NK / 2 + 1, TXa = st.TXa, TYa = st.TYa, TCa = st.TCa, fc = st.fogC;
  const hCam = height(EX, EZ), tanB = (Hh - CY) / Fo, dMin = tanB > .03 ? Math.max(1.2, (EY - hCam) / tanB * .7) : 1.2, dMax = (p > .236 && p < .348) || dusk ? 7000 : 2600;
  const fogL = dusk ? 2200 : 1900, sand = [214, 186, 144], rock = [100, 86, 78], track = [228, 208, 172];
  for (let k = 0; k <= NK; k += 2) { const sx = -W * .06 + k * (W * 1.12 / NK), ry = yaw + Math.atan((sx - CX) / Fo), cg = Math.max(0, Math.cos(ry - az)); fc.set(dusk ? lerpA([62, 54, 78], [186, 104, 82], cg ** 3 * .85) : lerpA(skH, [255, 226, 180], cg ** 5 * .75), k / 2 * 3); }
  for (let i = 0; i < NS; i++) {
    const dd = dMin * (dMax / dMin) ** (1 - i / (NS - 1)), fogK = 1 - Math.exp(-dd / fogL);
    for (let k = 0; k <= NK; k++) {
      const sx = -W * .06 + k * (W * 1.12 / NK), u = (sx - CX) / Fo * dd, x = EX + fx * dd + rxv * u, z = EZ + fz * dd + rzv * u, h = height(x, z), o = i * (NK + 1) + k;
      TXa[o] = sx; TYa[o] = Math.max(-Hh, Math.min(Hh * 3, CY + (EY - h) * Fo / dd));
      if (k % 2 === 0) {
        const wd = lastD, e = Math.max(.4, dd * .004), gx = (height(x + e, z) - h) / e, gz = (height(x, z + e) - h) / e, nl = Math.hypot(gx, 1, gz);
        let lam = Math.max(0, (-gx * SUN[0] + SUN[1] - gz * SUN[2]) / nl) * sunK;
        if (lam > 0 && dd < 3000) { for (let m = 0, L2 = 5; m < 4; m++, L2 *= 2.8) { const qh = height(x + SUN[0] * L2, z + SUN[2] * L2) - (h + .3 + SUN[1] * L2); if (qh > 0) { lam *= 1 - c01(qh / 3); if (lam <= 0) break; } } }
        const rk = c01((1 - 1 / nl) * 3.4 + c01((h - 3) / 6) * .35), tr = c01(1 - wd / 2.6) * .5 + (Math.abs(x + 8) < 22 && z > 26 && z < 56 ? c01(1 - pathD(x, z) / .9) * .6 : 0);
        const mot = .5 + .3 * Math.sin(x * .83 + Math.sin(z * .61) * 2) * Math.sin(z * .77 - x * .29) + .2 * Math.sin(x * 2.1 + z * 1.3) * Math.sin(z * 1.9 - x * .7), jt = c01((Math.sin(h * 1.7 + x * .11 - z * .07) - .55) * 4);
        const al = lerpA(lerpA(sand, rock, rk), track, tr).map((v) => v * (1 - rk * (.14 * (1 + Math.sin(h * .7 + x * .05) * Math.sin(z * .09)) + .2 * mot + .12 * jt)));
        const sky = .5 + .5 / nl, lit = [0, 1, 2].map((j) => al[j] / 255 * (amb[j] * sky * .78 + sunC[j] * lam * 1.3));
        if (dusk) { const w2 = Math.max(0, (-gx * SUN[0] - gz * SUN[2]) / nl * 1.6 + .25 * (1 / nl)); lit[0] += al[0] / 255 * 120 * w2; lit[1] += al[1] / 255 * 58 * w2; lit[2] += al[2] / 255 * 52 * w2; }
        const n = (i * NC + k / 2) * 3, fa = Math.min(.97, fogK), j3 = k / 2 * 3;
        TCa[n] = mix(lit[0], fc[j3], fa); TCa[n + 1] = mix(lit[1], fc[j3 + 1], fa); TCa[n + 2] = mix(lit[2], fc[j3 + 2], fa);
      }
    }
  }
  terrainRaster(st, g, W, Hh, NS, NK, 2, TXa, TYa, TCa, .12);
  if (!dusk) { // the path up the spur's nose, a pale trodden line
    g.strokeStyle = 'rgba(236,214,178,.26)'; g.beginPath(); let on = false;
    for (let k = 0; k <= 60; k++) { const [x, z] = polyAt(PATH, k / 60); if (!pj(x, height(x, z) + .05, z)) { on = false; continue; } g.lineWidth = Math.max(1, PS * .5); if (on) g.lineTo(PX, PY); else g.moveTo(PX, PY); on = true; }
    g.stroke();
  }
  // ----- what stands on the land, far to near -----
  const L3 = [], lamps = [], fogAt = (z) => Math.min(.9, 1 - Math.exp(-z / fogL));
  const shade = (base, n, k = 1) => { const l = Math.max(0, n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]) * sunK; return [0, 1, 2].map((j) => base[j] / 255 * (amb[j] * .9 + sunC[j] * l * 1.1 * k)); };
  const poly = (pts, col) => { const v = pts.map((a) => P(...a)); if (v.some((a) => !a)) return null; g.fillStyle = col; g.beginPath(); g.moveTo(...v[0]); for (let i = 1; i < v.length; i++) g.lineTo(...v[i]); g.closePath(); g.fill(); return v; };
  const tentGlow = dusk ? .85 + .15 * Math.sin(t * 2.3) * Math.sin(t * 3.1) : 0;
  st.door = null;
  // far pilgrim tents along the wadi (at dusk each has its lamp)
  FAR.forEach(([x, z, s, v]) => L3.push([dist(x, z), () => {
    if (!pj(x, height(x, z), z)) return; const s2 = PS * s * 2.2; if (s2 < .8 || PX < -20 || PX > W + 20) return; const fa = fogAt(PZ);
    g.fillStyle = rgb(lerpA(dusk ? [34, 28, 34] : (v < .5 ? [96, 78, 64] : [222, 206, 172]), dusk ? [62, 54, 78] : skH, fa * .8)); g.beginPath(); g.moveTo(PX - s2 * 1.4, PY); g.lineTo(PX - s2 * .2, PY - s2); g.lineTo(PX + s2 * .3, PY - s2 * .95); g.lineTo(PX + s2 * 1.4, PY); g.fill();
    if (dusk && v > .2) lamps.push([PX, PY - s2 * .3, Math.max(3, s2 * 2.2), .7 * (1 - fa * .5), v]);
  }]));
  // the boundary marks of the Haram: two whitened stone pillars
  if (!dusk) PILLARS.forEach(([x, z]) => L3.push([dist(x, z), () => {
    const y0 = height(x, z), a = P(x - .5, y0, z), b = P(x + .5, y0, z), c = P(x, y0 + 2.6, z); if (!a || !b || !c) return;
    const wdt = b[0] - a[0], hgt = a[1] - c[1], fa = fogAt(PZ) * .8, sideL = SUN[0] * rxv + SUN[2] * rzv < 0;
    g.fillStyle = rgb(lerpA(shade([226, 218, 202], [0, 0, -1]), skH, fa)); g.fillRect(a[0], c[1], wdt, hgt);
    g.fillStyle = `rgba(30,20,20,${dusk ? .3 : .28})`; g.fillRect(sideL ? a[0] + wdt * .5 : a[0], c[1], wdt * .5, hgt);
    g.fillStyle = rgb(lerpA(shade([200, 190, 170], [0, 1, 0]), skH, fa)); g.fillRect(a[0] - wdt * .12, c[1] - hgt * .06, wdt * 1.24, hgt * .07);
  }]));
  // ----- the tent: cream canvas, woven bands at the hem and under the eaves, a ridge that sags a little -----
  const x0 = KX - 3.5, x1 = KX + 3.5, zs = KZ - 2.3, zn = KZ + 2.3, y0 = KY, yw = KY + WH, yr = KY + RH, ym = KY + RH - .17, ywm = KY + WH - .07;
  const doorO = dusk ? 1 : smooth(seg(p, .17, .2)) * (1 - smooth(seg(p, .315, .335))) + smooth(seg(p, .425, .44)), atDoor = dusk ? 0 : smooth(seg(p, .185, .215)) * (1 - smooth(seg(p, .31, .33)));
  L3.push([dist(KX, KZ), () => {
    const FAB = [238, 226, 200], faces = [
      [[[x0, y0, zs], [x1, y0, zs], [x1, yw, zs], [KX, ywm, zs], [x0, yw, zs]], [0, 0, -1], 'S'],
      [[[x1, y0, zn], [x0, y0, zn], [x0, yw, zn], [KX, ywm, zn], [x1, yw, zn]], [0, 0, 1], 'N'],
      [[[x1, y0, zs], [x1, y0, zn], [x1, yw, zn], [x1, yr, KZ], [x1, yw, zs]], [1, 0, 0], 'E'],
      [[[x0, y0, zn], [x0, y0, zs], [x0, yw, zs], [x0, yr, KZ], [x0, yw, zn]], [-1, 0, 0], 'W'],
      [[[x0, yw, zs], [KX, ywm, zs], [KX, ym, KZ], [x0, yr, KZ]], [0, .87, -.49], 'r'], [[[KX, ywm, zs], [x1, yw, zs], [x1, yr, KZ], [KX, ym, KZ]], [0, .87, -.49], 'r'],
      [[[KX, ywm, zn], [x0, yw, zn], [x0, yr, KZ], [KX, ym, KZ]], [0, .87, .49], 'r'], [[[x1, yw, zn], [KX, ywm, zn], [KX, ym, KZ], [x1, yr, KZ]], [0, .87, .49], 'r'],
    ];
    g.strokeStyle = rgb(lerpA([110, 92, 74], skH, .2), .75); g.lineWidth = Math.max(.6, PS * .012); // the guy ropes
    for (const [ax, az2, bx, bz] of [[x0, zs, x0 - 1.1, zs - 1.6], [-1.2, zs, -1.4, zs - 1.8], [1.2, zs, 1.4, zs - 1.8], [x1, zs, x1 + 1.1, zs - 1.6], [x0, zn, x0 - 1.1, zn + 1.6], [x1, zn, x1 + 1.1, zn + 1.6]]) { const a = P(ax, yw - .05, az2), b = P(bx, y0, bz); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
    for (const [pts, n, kind] of faces) {
      const v0 = pts[0]; if (n[0] * (EX - v0[0]) + n[1] * (EY - v0[1]) + n[2] * (EZ - v0[2]) <= 0) continue;
      let col = shade(FAB, n, kind === 'r' ? 1.05 : 1);
      if (dusk) col = col.map((c, j) => c + [255, 160, 84][j] * .55 * tentGlow);
      const v = poly(pts, rgb(lerpA(col, skH, fogAt(PZ) * .5))); if (!v) continue;
      const dk = rgb(lerpA(col.map((c) => c * .42), [90, 30, 20], .3), .92);
      if (kind !== 'r') { // the woven bands at the hem and under the eaves; on the gables the seams of the cloth
        const [A, B] = pts; for (const [a0, a1] of [[.06, .32], [WH - .34, WH - .2]]) poly([[A[0], y0 + a0, A[2]], [B[0], y0 + a0, B[2]], [B[0], y0 + a1, B[2]], [A[0], y0 + a1, A[2]]], dk);
        if (PS > 5) { g.strokeStyle = 'rgba(90,70,50,.22)'; g.lineWidth = Math.max(.6, PS * .012); g.beginPath(); for (let k = 1; k < 6; k++) { const u = k / 6, a = P(mix(A[0], B[0], u), y0 + .32, mix(A[2], B[2], u)), b = P(mix(A[0], B[0], u), y0 + WH - .36 - (kind === 'S' || kind === 'N' ? 0 : -1.1 * (1 - Math.abs(u - .5) * 2)), mix(A[2], B[2], u)); if (a && b) { g.moveTo(...a); g.lineTo(...b); } } g.stroke(); }
      }
      if (kind === 'r' && PS > 5) { g.strokeStyle = 'rgba(90,70,50,.25)'; g.lineWidth = Math.max(.6, PS * .014); g.beginPath(); for (let k = 1; k < 4; k++) { const u = k / 4, a = P(mix(pts[0][0], pts[1][0], u), mix(pts[0][1], pts[1][1], u), mix(pts[0][2], pts[1][2], u)), b = P(mix(pts[3][0], pts[2][0], u), mix(pts[3][1], pts[2][1], u), mix(pts[3][2], pts[2][2], u)); if (a && b) { g.moveTo(...a); g.lineTo(...b); } } g.stroke(); }
      if (kind === 'S') { // the door: its flap lifts and is pulled aside; dark within by day, the lamp at dusk
        const dl = KX - .55, dr = KX + .55, dh = 1.78, a = P(dl, y0, zs - .01), b = P(dr, y0, zs - .01), c = P(dr, y0 + dh, zs - .01), e = P(dl, y0 + dh, zs - .01); if (!a || !b || !c || !e) continue;
        g.fillStyle = dusk ? `rgba(255,${(184 + 30 * tentGlow) | 0},110,${(.95 * tentGlow).toFixed(3)})` : '#140e0a';
        g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...e); g.closePath(); g.fill();
        if (dusk) lamps.push([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[1] - e[1]) * 2.4, .8 * tentGlow, 0]);
        const fl = rgb(lerpA(col, [70, 50, 36], .14)), k2 = doorO; // the flap: down over the door, or gathered to its right side
        g.fillStyle = fl; g.beginPath(); g.moveTo(mix(e[0], c[0], k2 * .82), mix(e[1], c[1], k2 * .82)); g.lineTo(...c); g.lineTo(...b); g.lineTo(mix(a[0], b[0], k2 * .82), mix(a[1], b[1], k2 * .82)); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(70,44,28,.4)'; g.lineWidth = Math.max(.6, PS * .015); g.stroke();
      }
    }
    for (const xx of [x0 - .1, x1 + .1]) { const a = P(xx, yr - .05, KZ), b = P(xx, yr + .35, KZ); if (a && b) { g.strokeStyle = 'rgba(60,40,26,.9)'; g.lineWidth = Math.max(1, PS * .07); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } // the poles' heads above the ridge
    if (dusk) { const c = P(KX, y0 + 1.4, KZ); if (c) { g.globalCompositeOperation = 'lighter'; glow(g, c[0], c[1], PS * 8, '255,160,80', .5 * tentGlow); g.globalCompositeOperation = 'source-over'; } }
  }]);
  // al-Sadiq in the doorway, the flap gathered beside him, looking out over the wadi
  if (atDoor > 0 && window.Holy) L3.push([dist(KX, zs) - 2.4, () => {
    if (!pj(KX - .05, KY, zs - .28)) return; const h = PS * 1.75;
    Holy.draw(g, { who: 'sadiq', pose: 'stand', x: PX, y: PY, h, t, amb: .95, glow: .55, alpha: atDoor });
    st.door = [PX, PY - h * .97, h];
  }]);
  // the five come up the path and go in, one after another (Yunus brings the four)
  const fig = (k) => rgb(lerpA([42, 34, 30], skH, k));
  if (!dusk && p < .16) for (let i = 0; i < 5; i++) {
    const u = c01((p + .1 - i * .022) / .17), [x, z, s] = polyAt(PATH, u), al = 1 - smooth(seg(u, .93, 1)); if (al <= 0) continue;
    L3.push([dist(x, z), () => {
      if (!pj(x, height(x, z), z)) return; const X = PX, Y = PY, h = PS * 1.72, [nx, nz] = polyAt(PATH, Math.min(1, u + .02)); const dir = pj(nx, height(nx, nz), nz) && PX < X ? -1 : 1;
      g.globalAlpha = al; man(g, X, Y, h, dir, { pose: u > 0 && u < 1 ? 1 : 0, ph: s * 2.4 + i * 1.3, rx: .02, ry: -.02 }, fig(.08), 'rgba(255,214,160,.6)'); g.globalAlpha = 1;
    }]);
  }
  // the camel: up the wadi out of the low sun, trotting; it kneels at the foot of the path; Hisham climbs
  const kneel = smooth(seg(p, .358, .372)), off = seg(p, .37, .376);
  if (!dusk && p > .236) {
    const moving = p < .36;
    L3.push([dist(cx, cz), () => {
      if (!pj(cx, cy, cz)) return; const X = PX, Y = PY, h = PS * 1.9; if (h < 1.2) return;
      const dir = pj(cx + chx, cy, cz + chz) && PX < X ? -1 : 1; pj(cx, cy, cz);
      if (moving) DUST.forEach(([a, b2, c2]) => { const life = (t * .7 + a) % 1, r = Math.max(h, 9) * (.35 + life * 1.3); g.globalCompositeOperation = 'lighter'; glow(g, X - dir * h * (.3 + life * 1.6 + b2 * .4), Y - h * (.12 + life * .45) - c2 * h * .2, r, '255,214,160', .14 * (1 - life)); g.globalCompositeOperation = 'source-over'; });
      g.fillStyle = 'rgba(40,26,16,.22)'; g.beginPath(); g.ellipse(X + dir * h * .5, Y, h * .9, h * .07, 0, 0, TAU); g.fill();
      camel(g, X, Y, h, dir, cs / 1.5, moving ? 1 : 0, kneel, lerpA([164, 124, 84], skH, fogAt(PZ) * .7), off < 1, 'rgba(255,220,160,.6)');
    }]);
    if (off > 0) { // Hisham on foot, up the path to the door
      const al = 1 - smooth(seg(p, .433, .445));
      L3.push([dist(hx, hz) - .1, () => {
        if (!pj(hx, hy, hz) || al <= 0) return; const X = PX, Y = PY, h = PS * 1.66, [nx, nz] = polyAt(PATH, Math.min(1, hu + .02)); const dir = pj(nx, height(nx, nz), nz) && PX < X ? -1 : 1;
        g.globalAlpha = al * off; man(g, X, Y, h, dir, { pose: hu > 0 && hu < 1 ? 1 : 0, ph: hs * 2.6, rx: .02, ry: -.02 }, fig(0), 'rgba(255,214,160,.6)'); g.globalAlpha = 1;
      }]);
    }
  }
  // granite boulders and a little scrub near the camera, hashed by cell so they keep their places
  const rockC = dusk ? [34, 32, 44] : [88, 76, 68];
  for (let ci = Math.floor((EX - 60) / 4); ci <= Math.ceil((EX + 60) / 4); ci++) for (let cj = Math.floor((EZ - 60) / 4); cj <= Math.ceil((EZ + 60) / 4); cj++) {
    const hv = hsh(ci, cj); if (hv > .07) continue;
    const x = ci * 4 + hsh(cj, ci) * 4, z = cj * 4 + hsh(ci + 7, cj - 3) * 4, dd = dist(x, z);
    if (dd < 2.5 || dd > 55 || pathD(x, z) < 1.6 || Math.hypot(x - KX, (z - KZ) * 1.2) < 7.5 || wdist(x, z) < 3) continue;
    const sz = .3 + hsh(ci * 3, cj * 5) * .8, shrub = hv < .025, sd = hsh(ci, cj + 11);
    L3.push([dd, () => {
      if (!pj(x, height(x, z), z)) return; const s2 = sz * PS; if (s2 < 2 || PX < -s2 * 2 || PX > W + s2 * 2) return; const fa = Math.min(.85, fogAt(PZ) * 1.5);
      if (shrub) { g.strokeStyle = rgb(lerpA(dusk ? [26, 26, 34] : [86, 78, 50], skH, fa)); g.lineWidth = Math.max(.6, s2 * .04); for (let k = 0; k < 9; k++) { const a = (k / 8 - .5) * 2.3 + Math.sin(hv * 90 + k) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s2 * .25, PY - s2 * .35, PX + Math.sin(a) * s2 * .7, PY - Math.cos(a) * s2 * .55); g.stroke(); } return; }
      const w2 = s2 * (1.1 + sd * .6), h2 = s2 * (.5 + sd * .35), gy = PY + s2 * .05;
      g.fillStyle = `rgba(20,14,12,${(.22 * (1 - fa)).toFixed(3)})`; g.beginPath(); g.ellipse(PX + w2 * .15, gy, w2 * 1.15, s2 * .12, 0, 0, TAU); g.fill();
      const q2 = g.createLinearGradient(0, gy - h2, 0, gy); q2.addColorStop(0, rgb(lerpA(lerpA(rockC, [190, 150, 116], sunK * .3), skH, fa))); q2.addColorStop(1, rgb(lerpA(lerpA(rockC, [20, 16, 14], .3), skH, fa)));
      g.fillStyle = q2; g.beginPath(); g.moveTo(PX - w2, gy);
      g.bezierCurveTo(PX - w2 * 1.02, gy - h2 * .7, PX - w2 * (.5 + hv * 3), gy - h2 * 1.05, PX - w2 * .05, gy - h2);
      g.bezierCurveTo(PX + w2 * (.4 + sd * .3), gy - h2 * .98, PX + w2, gy - h2 * .6, PX + w2 * .96, gy); g.closePath(); g.fill();
    }]);
  }
  L3.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, a, v] of lamps) glow(g, x, y, r, '255,176,96', a * (.85 + .15 * Math.sin(t * 2.1 + v * 30)));
  g.globalCompositeOperation = 'source-over';
  // ----- dusk: his telling of the Syrian's road, from the horizon to the spur, a station for each «كذا» -----
  if (dusk) {
    const tell = seg(p, .85, .9), keep = 1 - .55 * smooth(seg(p, .91, .98));
    g.globalCompositeOperation = 'lighter';
    for (let k = 0; k <= 70; k++) { const u = k / 70, on = c01((tell * 1.06 - u) * 14); if (on <= 0) continue; const [x, z] = polyAt(TRACK, u); if (!pj(x, height(x, z) + .6, z)) continue; const fa = fogAt(PZ); glow(g, PX, PY, Math.max(2, PS * 2.4), '255,200,130', on * keep * .32 * (1 - fa * .6)); }
    STN.forEach(([x, z], i) => { const on = smooth(seg(tell, i * .25, i * .25 + .08)); if (on <= 0 || !pj(x, height(x, z) + 2, z)) return; const r = Math.max(6, PS * 12); glow(g, PX, PY, r * 2.4, '255,190,110', .4 * on * keep); glow(g, PX, PY, r * .45, '255,236,200', .95 * on * keep); });
    g.globalCompositeOperation = 'source-over';
    if (pj(KX, KY + 3.8, KZ)) { // «صدقت والله», once for each, rising from the tent
      const fs = Math.max(14, Math.min(22, W * .016)); g.save(); g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'bottom'; g.font = `700 ${fs}px ${FONT.naskh}`; g.lineJoin = 'round';
      for (let i = 0; i < 4; i++) { const age = (tell - i * .25 - .04) / .2; if (age <= 0 || age >= 1) continue; const a = c01(age * 5) * c01((1 - age) * 3), y = PY - age * fs * 2.2, s = enTr('صدقت والله'), x = enFit(g, s, PX); g.globalAlpha = a; g.lineWidth = fs * .3; g.strokeStyle = 'rgba(10,8,14,.75)'; g.strokeText(s, x, y); g.fillStyle = '#f3d98f'; g.fillText(s, x, y); }
      g.restore();
    }
  }
  // his words at the door, cut from the caption
  const wa = dusk || !st.door ? 0 : smooth(seg(p, .205, .222)) * (1 - smooth(seg(p, .226, .234)));
  if (wa > 0) {
    const fs = Math.max(17, Math.min(28, W * .02)), s = enTr('هشامٌ وربّ الكعبة');
    g.save(); g.globalAlpha = wa; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'bottom'; g.font = `700 ${fs}px ${FONT.naskh}`; g.lineJoin = 'round'; g.lineWidth = fs * .3; g.strokeStyle = 'rgba(10,8,14,.7)';
    const [x, y] = [st.door[0], st.door[1] - st.door[2] * .95], sx = enFit(g, s, x);
    g.strokeText(s, sx, y); g.fillStyle = '#f3d98f'; g.fillText(s, sx, y); g.restore();
  }
  // a vignette
  q = g.createRadialGradient(CX, Hh * .55, Math.min(W, Hh) * .35, CX, Hh * .55, Math.hypot(W, Hh) * .72);
  q.addColorStop(0, 'rgba(8,6,10,0)'); q.addColorStop(1, `rgba(8,6,10,${(.28 + .3 * night).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}

// ---------- inside the tent: a fixed camera at the open east end, looking west along it ----------
const SEATS = { // [x across (+ north, the viewer's right), z along (away)], side view facing the middle; the Syrian from behind
  humran: [-1.02, 5.62], ahwal: [-1.72, 4.45], salim: [1.05, 5.6], qays: [1.85, 4.55], yunus: [2.02, 2.55], syrian: [.7, 2.95], hisham: [-.98, 5.66],
};
const NAMES = { humran: 'حمران بن أعين', ahwal: 'الأحول', salim: 'هشام بن سالم', qays: 'قيس الماصر', hisham: 'هشام بن الحكم' };
const ROUNDS = [['humran', .5, .555, .3], ['ahwal', .56, .615, .3], ['salim', .62, .675, 0], ['qays', .68, .74, .25], ['hisham', .75, .83, .2]]; // [who, from, to, how far the Syrian gives way]
const CLOAK = { humran: [58, 46, 38], ahwal: [44, 44, 52], salim: [60, 52, 40], qays: [50, 38, 42], yunus: [46, 42, 36], syrian: [40, 36, 34], hisham: [52, 46, 40] };
function inside(g, W, Hh, p, t, st, wide, F) {
  const { glow, man } = F;
  if (!st.gable) st.gable = gablePainter(F);
  const s = seg(p, .455, .83), sunset = smooth(s), lampOn = smooth(seg(p, .7, .73));
  const E = [wide ? -.45 : 0, wide ? 2 : 2.6, mix(-1.15, -.8, ease.io(s))];
  const Fo = wide ? Math.min(Hh * 1.02, W * .66) : W * 1.18, CX = wide ? W * .37 : W * .52, CY = wide ? Hh * .38 : Hh * .38;
  let PS = 0;
  const P = (x, y, z) => { const dz = z - E[2]; PS = Fo / dz; return [CX + (x - E[0]) * PS, CY + (E[1] - y) * PS]; };
  const quad = (pts, fill) => { const v = pts.map((a) => P(...a)); g.beginPath(); g.moveTo(...v[0]); for (let i = 1; i < v.length; i++) g.lineTo(...v[i]); g.closePath(); g.fillStyle = fill; g.fill(); return v; };
  const glowC = lerpA([255, 196, 120], [214, 96, 56], sunset), gK = mix(1, .38, sunset) + lampOn * .1; // the west gable's light
  g.fillStyle = '#0d0907'; g.fillRect(0, 0, W, Hh);
  // ----- the roof from inside: two slopes of cloth; light along the ridge -----
  for (const sd of [-1, 1]) {
    const v = quad([[sd * BW, WH, 0], [0, RH, 0], [0, RH, TL], [sd * BW, WH, TL]], 'rgb(0,0,0)');
    const q = g.createLinearGradient(...P(sd * BW, WH, TL), ...P(0, RH, TL)); q.addColorStop(0, rgb(lerpA([46, 30, 22], glowC, .12 * gK + lampOn * .06))); q.addColorStop(1, rgb(lerpA([70, 46, 30], glowC, .3 * gK)));
    g.fillStyle = q; g.beginPath(); g.moveTo(...v[0]); for (let i = 1; i < 4; i++) g.lineTo(...v[i]); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(20,12,8,.35)'; g.lineWidth = 1; g.beginPath(); for (let z = .7; z < TL; z += .7) { g.moveTo(...P(sd * BW, WH, z)); g.lineTo(...P(0, RH, z)); } g.stroke();
  }
  g.globalCompositeOperation = 'lighter'; g.strokeStyle = rgb(glowC, .22 * gK); g.lineWidth = 2; g.beginPath(); g.moveTo(...P(0, RH, .2)); g.lineTo(...P(0, RH, TL)); g.stroke(); g.globalCompositeOperation = 'source-over';
  // ----- the side walls: the door in the south (left) wall, open to the low sun -----
  for (const sd of [-1, 1]) {
    const v = quad([[sd * BW, 0, 0], [sd * BW, WH, 0], [sd * BW, WH, TL], [sd * BW, 0, TL]], '#000');
    const q = g.createLinearGradient(v[0][0], 0, v[2][0], 0); q.addColorStop(0, rgb(lerpA([30, 20, 15], glowC, .05))); q.addColorStop(1, rgb(lerpA([92, 64, 42], glowC, .3 * gK)));
    g.fillStyle = q; g.beginPath(); g.moveTo(...v[0]); for (let i = 1; i < 4; i++) g.lineTo(...v[i]); g.closePath(); g.fill();
    quad([[sd * BW, .06, 0], [sd * BW, .32, 0], [sd * BW, .32, TL], [sd * BW, .06, TL]], 'rgba(40,14,10,.7)');
    quad([[sd * BW, WH - .3, 0], [sd * BW, WH - .2, 0], [sd * BW, WH - .2, TL], [sd * BW, WH - .3, TL]], 'rgba(40,14,10,.6)');
    g.strokeStyle = 'rgba(16,10,6,.35)'; g.lineWidth = 1; g.beginPath(); for (let z = .58; z < TL; z += .58) { g.moveTo(...P(sd * BW, 0, z)); g.lineTo(...P(sd * BW, WH, z)); } g.stroke();
  }
  const dz0 = 2.95, dz1 = 4.05, dh = 1.78, dayK = 1 - sunset * .85;
  { // the door: the sky and the far mountains in it
    const v = quad([[-BW, 0, dz0], [-BW, dh, dz0], [-BW, dh, dz1], [-BW, 0, dz1]], '#000');
    const q = g.createLinearGradient(0, v[1][1], 0, v[0][1]); q.addColorStop(0, rgb(lerpA([150, 176, 200], [70, 60, 90], sunset))); q.addColorStop(.55, rgb(lerpA([246, 220, 180], [200, 110, 80], sunset))); q.addColorStop(.62, rgb(lerpA([150, 120, 100], [60, 40, 46], sunset))); q.addColorStop(1, rgb(lerpA([196, 170, 130], [70, 50, 44], sunset)));
    g.fillStyle = q; g.beginPath(); g.moveTo(...v[0]); for (let i = 1; i < 4; i++) g.lineTo(...v[i]); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(30,18,12,.9)'; g.lineWidth = 2; g.stroke();
  }
  // ----- the floor and the rug -----
  quad([[-BW, 0, 0], [BW, 0, 0], [BW, 0, TL], [-BW, 0, TL]], '#2a1d15');
  if (!st.rug) st.rug = rugPainter(F);
  { const R2 = st.rug, n = R2.c.height, x0r = -1.95, x1r = 1.95, z0r = 1.2, z1r = 6.75; for (let j = n - 1; j >= 0; j -= 2) { const za = mix(z1r, z0r, j / n), zb = mix(z1r, z0r, (j + 2) / n), [ax, ay] = P(x0r, 0, za), [bx] = P(x1r, 0, za), [, by] = P(x0r, 0, zb); g.drawImage(R2.c, 0, j, R2.c.width, 2, ax, ay, bx - ax, by - ay + 1); } }
  quad([[-1.95, 0, 1.2], [1.95, 0, 1.2], [1.95, 0, 6.75], [-1.95, 0, 6.75]], `rgba(30,14,10,${(.25 + .35 * sunset - lampOn * .1).toFixed(3)})`); // the rug in the tent's light
  // ----- the west gable, lit through from behind by the low sun -----
  {
    const [ax, ay] = P(-BW, RH, TL), sc = PS / st.gable.S2;
    g.drawImage(st.gable.c, ax, ay, st.gable.c.width * sc, st.gable.c.height * sc);
    g.save(); g.beginPath(); const v = [[-BW, 0], [-BW, WH], [0, RH], [BW, WH], [BW, 0]].map(([u, y]) => P(u, y, TL)); g.moveTo(...v[0]); v.slice(1).forEach((a) => g.lineTo(...a)); g.closePath(); g.clip();
    g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(lerpA([255, 214, 160], glowC, .8)); g.fillRect(0, 0, W, Hh);
    g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(12,8,6,${(1 - gK * .9).toFixed(3)})`; g.fillRect(0, 0, W, Hh);
    g.restore();
    const [cx, cy] = P(0, 1.6, TL); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, PS * 2.2, `${glowC.map((c) => c | 0)}`, .18 * gK); g.globalCompositeOperation = 'source-over';
  }
  // ----- the sun through the door: a shaft and its patch on the rug, motes in it -----
  const shaftA = .4 * dayK;
  if (shaftA > .02) {
    const ray = [.42, -.62, -.55], tt = (y) => y / -ray[1], fp = (z, y) => [-BW + ray[0] * tt(y), 0, z + ray[2] * tt(y)];
    g.globalCompositeOperation = 'lighter';
    const patch = [[-BW, 0, dz0], [-BW, 0, dz1], fp(dz1, dh), fp(dz0, dh)].map((a) => P(...a));
    g.fillStyle = `rgba(255,${(200 - sunset * 70) | 0},120,${(.42 * shaftA).toFixed(3)})`; g.beginPath(); g.moveTo(...patch[0]); patch.slice(1).forEach((a) => g.lineTo(...a)); g.closePath(); g.fill();
    const top = [[-BW, dh, dz0], [-BW, dh, dz1]].map((a) => P(...a)), q = g.createLinearGradient(top[0][0], top[0][1], patch[3][0], patch[3][1]); q.addColorStop(0, `rgba(255,214,160,${(.2 * shaftA).toFixed(3)})`); q.addColorStop(1, 'rgba(255,214,160,0)');
    g.fillStyle = q; g.beginPath(); g.moveTo(...top[0]); g.lineTo(...top[1]); g.lineTo(...patch[2]); g.lineTo(...patch[3]); g.closePath(); g.fill();
    for (const [a, b, c, e] of MOTES) { const life = (t * .05 * (.5 + e) + a) % 1, y = mix(dh * .95, .1, life), z = mix(dz0, dz1, b) + ray[2] * tt(y) * c01(1 - life * .2), x = -BW + ray[0] * tt(dh - y) * .9 + (c - .5) * .3, [sx, sy] = P(x, y, z); g.fillStyle = `rgba(255,230,190,${(.5 * shaftA * Math.sin(life * Math.PI)).toFixed(3)})`; g.fillRect(sx, sy, 1.5, 1.5); }
    g.globalCompositeOperation = 'source-over';
  }
  // ----- the lamp in the middle, lit as the light goes -----
  const LP = [.55, 0, 4.35], [lx, ly] = P(...LP), lps = PS, fl = .86 + .14 * Math.sin(t * 6.3) * Math.sin(t * 3.9);
  g.fillStyle = '#2a1a10'; g.beginPath(); g.ellipse(lx, ly, lps * .1, lps * .035, 0, 0, TAU); g.fill();
  if (lampOn > 0) { g.globalCompositeOperation = 'lighter'; glow(g, lx, ly - lps * .08, lps * 1.6, '255,170,90', .4 * lampOn * fl); glow(g, lx, ly - lps * .06, lps * .25, '255,226,170', .8 * lampOn); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(255,230,170,${lampOn.toFixed(3)})`; g.beginPath(); g.ellipse(lx + lps * .03, ly - lps * .07, lps * .016, lps * .04 * fl, 0, 0, TAU); g.fill(); }
  // ----- the people, far to near -----
  const made = smooth(seg(p, .462, .482)), come = smooth(seg(p, .458, .49)), sat = smooth(seg(p, .488, .5));
  let sink = 0; for (const [, , b, k] of ROUNDS) sink += k * smooth(seg(p, b - .015, b));
  const round = ROUNDS.find(([, a, b]) => p >= a && p < b), heads = {};
  const rimC = rgb(lerpA([255, 200, 130], glowC, .5), .3 * gK + .18 * lampOn);
  const who = [];
  who.push([6.05, () => { if (!window.Holy) return; const [x, y] = P(0, 0, 6.05); Holy.draw(g, { who: 'sadiq', pose: 'sit', x, y, h: PS * 1.75, t, amb: mix(.62, .4, sunset) + lampOn * .1, glow: .55 }); heads.sadiq = [x, y - PS * 1.0, PS * 1.75]; }]);
  for (const k of ['humran', 'ahwal', 'salim', 'qays', 'yunus']) {
    let [x, z] = SEATS[k]; if (k === 'humran') { x = mix(x, -1.62, made); z = mix(z, 5.15, made); } if (k === 'ahwal') { x = mix(x, -1.85, made); z = mix(z, 4.1, made); }
    who.push([z, () => {
      const [sx, sy] = P(x, 0, z), on = round && round[0] === k ? smooth(seg(p, round[1], round[1] + .01)) * (1 - smooth(seg(p, round[2] - .01, round[2]))) : 0;
      const col = rgb(lerpA(CLOAK[k], [150, 110, 76], on * .25 + lampOn * .08));
      heads[k] = seated(g, sx, sy, PS * 1.75, x < 0 ? 1 : -1, { speak: on, t, seed: z }, col, on > 0 ? `rgba(255,214,150,${(.6 + .3 * on).toFixed(3)})` : rimC);
      heads[k].on = on; heads[k].base = [sx, sy];
    }]);
  }
  { // the Syrian, from behind, facing him; he gives way round by round
    const [x, z] = SEATS.syrian;
    who.push([z, () => { const [sx, sy] = P(x, 0, z); heads.syrian = seated(g, sx, sy, PS * 1.75, 1, { back: true, sink: Math.min(1, sink) }, rgb(lerpA(CLOAK.syrian, [120, 90, 70], lampOn * .15)), rimC); heads.syrian.base = [sx, sy]; }]);
  }
  if (come > 0) { // Hisham: in at the door, across to the place made at his right, and down
    const [hx, hz] = SEATS.hisham, x = mix(-BW + .3, hx - .25, come), z = mix(3.5, hz, come);
    who.push([z, () => {
      const [sx, sy] = P(x, 0, z), h = PS * 1.66, on = round && round[0] === 'hisham' ? smooth(seg(p, round[1], round[1] + .01)) : 0;
      if (sat < 1) { g.globalAlpha = 1 - sat; man(g, sx, sy, h, 1, { pose: come < 1 ? 1 : 0, ph: come * 9 }, '#2a211c', rimC); g.globalAlpha = 1; }
      if (sat > 0) {
        const shake = Math.sin(t * 38) * .006 * smooth(seg(p, .765, .772)) * (1 - smooth(seg(p, .79, .8))), [px2, py2] = P(hx, 0, hz);
        g.globalAlpha = sat; heads.hisham = seated(g, px2, py2, PS * 1.75, 1, { young: true, speak: on, t, shake, seed: 3 }, rgb(lerpA(CLOAK.hisham, [150, 110, 76], on * .25 + lampOn * .08)), on > 0 ? `rgba(255,214,150,${(.6 + .3 * on).toFixed(3)})` : rimC); g.globalAlpha = 1;
        heads.hisham.on = on; heads.hisham.base = [px2, py2];
      }
    }]);
  }
  who.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
  // ----- the rounds: soft motes of speech run between the speaker and the Syrian, mostly his way when he prevails, even when «فتعارفا»; the speaker named over his head -----
  if (round && heads[round[0]] && heads.syrian) {
    const [k, a, b, gv] = round, A = heads[k], B = heads.syrian, on = A.on || 0, r0 = seg(p, a, b);
    const share = k === 'salim' ? .5 : .5 + .35 * (gv > 0 ? smooth(seg(r0, .2, .8)) : 0); // even, or the speaker more and more
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 10; i++) {
      const life = (t * .32 + i / 10) % 1, fromA = ((i * 37) % 10) / 10 < share, S0 = fromA ? A : B, S1 = fromA ? B : A;
      const x = mix(S0[0], S1[0], life), y = mix(S0[1], S1[1], life) + Math.sin(life * Math.PI) * Math.abs(S1[0] - S0[0]) * .14; // the arc dips toward the rug, below his head
      const clear = heads.sadiq ? c01((Math.abs(x - heads.sadiq[0]) - heads.sadiq[2] * .3) / (heads.sadiq[2] * .15)) : 1; // never a light over him: the motes fade as they pass before him
      glow(g, x, y, Math.max(5, Hh * .014), fromA ? '255,214,150' : '200,206,214', on * (fromA ? .5 : .3) * Math.sin(life * Math.PI) * clear);
    }
    g.globalCompositeOperation = 'source-over';
    { const fs = Math.max(13, Math.min(20, W * .014)), s2 = enTr(NAMES[k]); g.save(); g.globalAlpha = on; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'bottom'; g.font = `700 ${fs}px ${FONT.naskh}`; const x = Math.max(fs * 3.5, Math.min(W - fs * 3.5, enFit(g, s2, A[0]))); g.lineJoin = 'round'; g.lineWidth = fs * .3; g.strokeStyle = 'rgba(10,6,4,.8)'; g.strokeText(s2, x, A[1] - fs * 1.6); g.fillStyle = '#f3d98f'; g.fillText(s2, x, A[1] - fs * 1.6); g.restore(); }
  }
  // the near edge of the roof and the open end, dark, framing the view; a vignette
  const q = g.createRadialGradient(CX, Hh * .5, Math.min(W, Hh) * .3, CX, Hh * .5, Math.hypot(W, Hh) * .7);
  q.addColorStop(0, 'rgba(6,4,3,0)'); q.addColorStop(1, 'rgba(6,4,3,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
}
})();
