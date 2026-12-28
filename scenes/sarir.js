(() => {
// السرير (al-Irshad 2:209–210, al-Mufid). Isma'il, the eldest, died at al-'Urayd «وحُمل على رقاب الرجال إلى أبيه
// بالمدينة حتّى دُفن بالبقيع»; and «ورُوي», without a chain: his father went before the bier «بلا حذاء ولا رداء», had it
// set down on the ground «مراراً كثيرة» before the burial, uncovered the face and looked; then al-Mufid's reason (2:210).
// Owner decision: the bier and that reason only, nothing of what came after it. No body is drawn: a draped bier only.
// When he uncovers the face he bends at the head of the bier and the head of the drape is lifted up toward him; the
// viewer sees the bier side-on, so only the cloth's outer face and edge are seen, never what is under it. al-Sadiq only
// by Holy.draw (who 'sadiq', rida: false: the robe without the outer cloak; holy.js draws no feet: barefoot); everyone
// else a faceless silhouette (bearers and people from S.suruj.F's limbs, in a long robe).
// A pinhole camera in metres looks across a road that runs right to left (x falls as the bier goes on); y up, z away.
// The camera keeps pace with the bier; a low sun stands on the right beyond the road and goes down as p runs.
//   -.05–.04  the palms of al-'Urayd: the bier on the ground at a garden gate, lifted onto the shoulders
//   .04–.30   carried along the road, out of the palms, over the plain, into Medina
//   .262–.30  he steps out of a door into the road and waits; from .315 he goes before the bier through the lanes
//   .47–.57, .60–.68, .72–.845  the bier set down: he stops at its head, lifts the head of the drape, bends and looks,
//             lets it down, goes before it again (three times in the drawing for «مراراً كثيرة»; the third before
//             people standing at the edge of al-Baqi')
//   .845–.90  into al-Baqi' to the open grave     .90–.95 set down; the people close round it     .955–.98 the mound
//   .975–1.05 they step back: the new grave at dusk, he stands at its head; the first stars
// Invented (art): the hour and the sun, the palms, garden walls and gate of al-'Urayd (the editor's note to 2:209,
// from Yaqut, calls it a valley of palm gardens), the road, the plain and its acacias, the houses and lanes and his door,
// 4 bearers, 6 followers, 10 people standing, the number and places of the set-downs, the bier's shape, the pall (teal,
// striped, a gold border), the open grave, the mound and its stone, the graves and gharqad of al-Baqi'.
const R = rng(2209);
const D = 12, EYE = 1.15;                 // the camera: its distance from the road's near edge, its eye height (m)
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mulc = (a, l) => [a[0] * l[0] / 255, a[1] * l[1] / 255, a[2] * l[2] / 255];
const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * k); };

// ---------- the story in p ----------
const MOVES = [[.04, .3, 0, -84], [.315, .47, -84, -112], [.57, .6, -112, -119], [.68, .72, -119, -131], [.845, .9, -131, -142.2]];
const bierX = (p) => { let x = 0; for (const [a, b, x0, x1] of MOVES) { if (p >= b) x = x1; else if (p > a) return mix(x0, x1, smooth(seg(p, a, b))); else return x; } return x; };
const moving = (p) => MOVES.some(([a, b]) => p > a && p < b);
const SD = [[.47, .57], [.6, .68], [.72, .845]];
const sdK = (p) => { for (const [a, b] of SD) if (p > a && p < b) return seg(p, a, b); return -1; };
const DOOR = -86.4, GRAVE = -143.1;       // his door in the road; the grave at al-Baqi' (its centre; z 1.6–2.4)

// ---------- the place ----------
const PALMS = [];
const addP = (x, z, h) => PALMS.push({ x, z, h: h || 8 + R() * 7, lean: (R() - .5) * .12, seed: (R() * 9999) | 0 });
for (let i = 0; i < 80; i++) addP(-46 + R() * 92, 6.5 + R() ** 1.5 * 70, 7 + R() * 5.5);                 // the groves of al-'Urayd
for (let i = 0; i < 9; i++) addP(-74 + R() * 34, 30 + R() * 90, 7 + R() * 6);               // the plain
for (let i = 0; i < 26; i++) addP(-134 + R() * 64, 16 + R() * 60, 9 + R() * 7);             // among the houses of Medina
for (let i = 0; i < 18; i++) addP(-186 + R() * 56, 32 + R() * 60, 9 + R() * 6);             // beyond al-Baqi'
const ACACIA = Array.from({ length: 7 }, () => ({ x: -70 + R() * 32, z: 6 + R() * 40, h: 3 + R() * 2.2, w: 2.6 + R() * 2, seed: R() * 99 }));
const STONES = Array.from({ length: 110 }, () => ({ x: -76 + R() * 44, z: -2 + R() ** 1.3 * 46, r: .12 + R() * .3 })).filter((o) => o.z > 2 || o.z < -1.7);
const HOUSES = [];
const addH = (x0, x1, z0, z1, h, o = {}) => HOUSES.push({ x0, x1, z0, z1, h, col: o.col || mixc([190, 160, 124], [154, 128, 100], R()), door: o.door !== undefined ? o.door : (R() < .55 && x1 - x0 > 3 ? mix(x0 + 1, x1 - 1, R()) : null), win: R() < .6 && x1 - x0 > 3.5 ? mix(x0 + .8, x1 - 1.3, R()) : null, beams: R() < .85, open: !!o.open });
addH(-89.8, -83.1, 3.5, 11, 4.6, { door: DOOR, col: [182, 152, 118], open: true });           // his house
for (const [za, zb, ha, hb, gp, xe] of [[3.5, 9, 3.2, 5.4, .35, -127], [12, 20, 4.2, 7.2, .2, -123]]) {         // the row on the road, the row behind it
  for (let x = -70.5; x > xe;) {
    const w = 3.5 + R() * 5.5, x0 = x - w;
    if (!(za < 4 && x0 < -82.6 && x > -90.3)) addH(x0, x, za + R() * (za < 4 ? 0 : 3), zb + R() * 3, ha + R() * (hb - ha));
    x = x0 - (R() < gp ? 1.4 + R() * 1.8 : .08);
  }
}
for (let i = 0; i < 26; i++) { const x = -150 + R() * 60, z = 34 + R() * 70, w = 5 + R() * 9; addH(x, x + w, z, z + 6 + R() * 8, 3.5 + R() * 4, { door: null }); } // the town seen from al-Baqi'
const WALLS = [[-35, -1.4, 2.9, 3.3, 1.55], [1.4, 31, 2.9, 3.3, 1.55], [-52, -18, 17, 17.4, 1.6], [4, 44, 21, 21.4, 1.6], [-46, -40, 3, 17, 1.6]]; // the garden walls of al-'Urayd
const GRAVES = [];
for (let i = 0; i < 160 && GRAVES.length < 80; i++) {
  const x = -182 + R() * 56, z = 1.9 + R() ** 1.25 * 36;
  if (Math.abs(x - GRAVE) < 6.5 && z < 6) continue;          // round the open grave
  if (x > -140 && x < -122 && z < 8) continue;             // where the people stand
  GRAVES.push({ x, z, l: .9 + R() * .4, h: .2 + R() * .16, st: R() < .55, age: R() });
}
const GHARQAD = [];
for (let i = 0; i < 60 && GHARQAD.length < 20; i++) { const x = -184 + R() * 60, z = 3 + R() * 40; if ((Math.abs(x - GRAVE) < 5 && z < 7) || (x > -141 && x < -121 && z < 8.5)) continue; GHARQAD.push({ x, z, r: .7 + R() * .8, h: 1.1 + R() * 1.3, seed: (R() * 999) | 0 }); }
const COLS = [[64, 52, 44], [150, 140, 122], [86, 70, 54], [44, 42, 52], [124, 114, 100], [70, 60, 70], [52, 46, 40], [168, 160, 146]];
const BEAR = [[-1.2, 0], [-1.2, .85], [1.2, 0], [1.2, .85]].map(([f, z], i) => ({ f, z, col: COLS[i], ph: i * .9 }));
const FOLLOW = [[2.55, .15], [3.25, 1.25], [3.95, -.35], [4.65, .8], [5.45, .25], [6.25, 1.4]].map(([f, z], i) => ({ f, z, col: COLS[(i + 2) % 8], ph: i * 1.3, bow: .1 + R() * .12, hs: .95 + R() * .08 }));
const GATHER = [[-.7, -.55], [.15, -.3], [.95, -.62], [1.75, -.35], [.55, -.95], [-1.05, -.9], [-.3, -1.15], [1.35, -1.05], [2.3, -.75], [-.05, -.15]];   // round the bier at the grave (dx from it, z)
const ASIDE = [[-3.3, 3.7], [-2.2, 4.5], [-.9, 3.5], [.3, 4.3], [1.4, 3.4], [2.5, 4.1], [3.5, 3.3], [4.4, 4.4], [-4.3, 4.7], [5.3, 3.7]];        // after: stepped back (dx from the grave)
const STAND = [[-95.6, 3.25, 1], [-104.3, 3.2, -1], [-117.4, 3.3, 1], [-137.6, 5.2], [-135.7, 6.5], [-134.1, 4.7], [-128.1, 5.1], [-126.5, 6.3], [-124.9, 4.5], [-130.6, 7.1]].map(([x, z, d], i) => ({ x, z, d, col: COLS[(i + 5) % 8], hs: .94 + R() * .1, bow: R() * .12 })); // people standing (3 at their doors, 7 at al-Baqi')
const CLOUDS = Array.from({ length: 8 }, () => ({ x: R(), y: .1 + R() * .42, w: .2 + R() * .35, h: .012 + R() * .02, a: .35 + R() * .45 }));
const STARS = Array.from({ length: 110 }, () => ({ x: R(), y: R() ** 1.4 * .6, r: .4 + R() * .9, a: .3 + R() * .6, f: R() * TAU }));
const MOTES = Array.from({ length: 46 }, () => ({ x: R(), y: R(), sp: .01 + R() * .03, ph: R() * TAU, r: .5 + R() }));

// a faceless man in a long robe, side view facing +x (dir -1 faces left); h his height in px. o.walk with o.ph steps;
// o.bend bends the back at the hip (rad); o.drop bends the knees (units of h); o.hand: a point in px for the near hand
// (a rail), else the arm hangs; o.bow bows the head. rim: a light edge, laid under the fill toward the sun (rx units)
function man(Fk, g, x, y, h, dir, o, col, rim, rx) {
  const parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const b = o.bend || 0, cb = Math.cos(b), sb = Math.sin(b), hip = -.46 + (o.drop || 0), s = o.walk ? Math.sin(o.ph) : 0, bw = o.bow || 0;
  const U = ([u, v]) => {
    if (v > -.1) return [u, v];
    if (v >= -.46) return [u, -.1 + (v + .1) * (hip + .1) / -.36];
    const dv = v + .46; return [u * cb - dv * sb, hip + u * sb + dv * cb];
  };
  const kx = (o.drop || 0) * 1.2;
  Fk.limb(P(), [[-.02, hip + .05], [-.03 + s * .1 + kx, hip * .5], [-.05 + s * .16, 0]], [.05, .04, .034]);
  Fk.limb(P(), [[.02, hip + .05], [.03 - s * .1 + kx, hip * .5], [.05 - s * .16, 0]], [.05, .04, .034]);
  Fk.blob(P(), [[-.14 - s * .03, -.1], [-.15, -.36], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.33], [.14 + s * .03, -.1]].map(U));
  const hx = .02 + bw * .07, hy = -.92 + bw * .04, hc = U([hx, hy]);
  P().arc(hc[0], hc[1], .068, 0, TAU);
  Fk.blob(P(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .125, hy + .15], [hx - .06, hy + .1], [hx - .02, hy + .03]].map(U)); // the head-cloth
  const sh = U([.05, -.8]);
  if (o.hand) {
    let tx = (o.hand[0] - x) / (h * dir) - sh[0], ty = (o.hand[1] - y) / h - sh[1]; const l = Math.hypot(tx, ty), m = Math.min(1, .44 / (l || 1));
    tx *= m; ty *= m; const el = [sh[0] + tx * .5 + Math.abs(ty) * .1 + .03, sh[1] + ty * .5 + Math.abs(tx) * .14 + .03];
    Fk.limb(P(), [sh, el, [sh[0] + tx, sh[1] + ty]], [.042, .036, .03]);
  } else Fk.limb(P(), [sh, U([.07, -.62]), U([.09, -.48])], [.042, .036, .03]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(rx, -.007); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  g.restore();
}

// a date palm, backlit: the trunk, a crown of fronds (near ones a rachis with drooping leaflets, far ones a tapered
// leaf), the skirt of dry fronds; a light edge on the sun's side
function palm(g, bx, by, hp, o, col, rim, T) {
  const r = rng(o.seed), lean = hp * o.lean, cx = bx + lean, cy = by - hp, tw0 = Math.max(.8, hp * .024), tw1 = Math.max(.6, hp * .017);
  const tr = new Path2D(), lf = new Path2D(), st = new Path2D();
  tr.moveTo(bx - tw0, by); tr.quadraticCurveTo(bx + lean * .25 - tw0, by - hp * .5, cx - tw1, cy + hp * .04); tr.lineTo(cx + tw1, cy + hp * .04); tr.quadraticCurveTo(bx + lean * .25 + tw0, by - hp * .5, bx + tw0, by); tr.closePath();
  const n = hp > 90 ? 16 : hp > 30 ? 12 : 8, fine = hp > 70, m = fine ? Math.min(26, Math.round(hp / 14)) : hp > 24 ? 7 : 4;
  for (let i = 0; i < n + 5; i++) {
    const dead = i >= n, u = dead ? (i - n + .5) / 5 : i / (n - 1);
    const a = dead ? Math.PI * (.3 + u * .4) : -Math.PI * (1.08 - u * 1.16) + (r() - .5) * .16;
    const Lf = hp * (dead ? .15 : .3 + r() * .08), droop = dead ? 1.3 : .25 + Math.abs(u - .5) * 1.35, sw = Math.sin(T * .7 + o.seed * .01 + i) * Lf * .025;
    const ex = cx + Math.cos(a) * Lf * .5, ey = cy + Math.sin(a) * Lf * .5 - Lf * .14, tx = cx + Math.cos(a) * Lf + sw, ty = cy + Math.sin(a) * Lf * .5 + droop * Lf * .6;
    const at = (s) => [(1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty];
    if (fine && !dead) { // a rachis with leaflets on both sides, hanging a little
      st.moveTo(cx, cy); st.quadraticCurveTo(ex, ey, tx, ty);
      for (let j = 2; j <= m; j++) {
        const s = j / m, [px, py] = at(s), [qx, qy] = at(Math.min(1, s + .02)), l0 = Math.hypot(qx - px, qy - py) || 1, ux = (qx - px) / l0, uy = (qy - py) / l0;
        const l = Lf * .2 * Math.sin(Math.PI * Math.min(1, s * 1.05)) ** .6 * (1 - .4 * s);
        for (const sd of [-1, 1]) { const ca = Math.cos(.95), sa = Math.sin(.95) * sd; st.moveTo(px, py); st.lineTo(px + (ux * ca - uy * sa) * l, py + (uy * ca + ux * sa) * l + l * .45); }
      }
    } else { // a tapered leaf
      const A = [], B = [];
      for (let j = 0; j <= m; j++) {
        const s = j / m, [px, py] = at(s), [qx, qy] = at(Math.min(1, s + .02)), l0 = Math.hypot(qx - px, qy - py) || 1;
        const w = Lf * (dead ? .045 : .085) * Math.sin(Math.PI * Math.min(1, s * 1.1)) ** .6;
        A.push([px - (qy - py) / l0 * w, py + (qx - px) / l0 * w + w * .5]); B.push([px + (qy - py) / l0 * w, py - (qx - px) / l0 * w + w * .5]);
      }
      lf.moveTo(cx, cy); A.forEach(([x, y]) => lf.lineTo(x, y)); for (let j = B.length - 1; j >= 0; j--) lf.lineTo(B[j][0], B[j][1]); lf.closePath();
    }
  }
  const lw = Math.max(.6, hp * .0045);
  if (rim) { const k = Math.max(.7, hp * .004); g.save(); g.translate(k, -k * .6); g.fillStyle = rim; g.strokeStyle = rim; g.fill(tr); g.fill(lf); g.lineWidth = lw; g.stroke(st); g.restore(); }
  g.fillStyle = col; g.strokeStyle = col; g.fill(tr); g.fill(lf); g.lineWidth = lw; g.stroke(st);
}

S.sarir = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.suruj && S.suruj.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 2 || H < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, T = reduced && t === 0 ? 1.3 : t, { glow } = Fk;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';

    // ---------- where everyone is ----------
    const B = bierX(p), mv = moving(p), k = sdK(p), bur = seg(p, .9, .92);
    // the bier's height: lifted at the start, set down and lifted at each stop, set down at the grave
    let carry = p < .9 ? ease.io(seg(p, 0, .04)) : 1 - ease.io(bur), rel = 0, aside = 0;
    if (k >= 0) { carry = 1 - ease.io(seg(k, .02, .16)) + ease.io(seg(k, .88, .98)); rel = seg(k, .16, .22) * (1 - seg(k, .82, .88)); aside = ease.io(seg(k, .14, .24)) * (1 - ease.io(seg(k, .8, .88))); }
    const gather = ease.io(seg(p, .925, .95)), apart = ease.io(seg(p, .975, 1)), done = seg(p, .92, .935);
    if (p > .9) rel = done;
    const rh = mix(.4, 1.5, carry), bierA = 1 - seg(p, .95, .965);
    // he: at his door (.262), into the road, before the bier; at each stop back to its head, the drape, bowed; at the grave
    let hx = DOOR, hz = .44, pose = 'stand', ha = 1, flap = 0, armTo = null;
    if (p < .315) { const out = ease.io(seg(p, .27, .295)); hz = mix(3.45, .44, out); ha = seg(p, .262, .28); pose = out > 0 && out < 1 ? 'walk' : 'stand'; }
    else {
      hx = B - 2.4; pose = mv ? 'walk' : 'stand';
      if (k >= 0) {
        const to = ease.io(seg(k, .16, .26)) * (1 - ease.io(seg(k, .8, .88)));
        hx = B - mix(2.4, 1.97, to); pose = (k > .16 && k < .26) || (k > .8 && k < .88) ? 'walk' : k > .36 && k < .72 ? 'ruku' : 'stand';
        flap = k < .36 ? ease.io(seg(k, .26, .36)) : k < .72 ? 1 : 1 - ease.io(seg(k, .72, .8));
        if ((k > .26 && k < .36) || (k > .72 && k < .8)) armTo = true;
      }
      if (p > .9) { const go = ease.io(seg(p, .905, .935)); hx = mix(B - 2.4, GRAVE - 1.95, go); hz = mix(.44, 2.05, go); pose = go > 0 && go < 1 ? 'walk' : 'stand'; }
    }

    // ---------- the camera ----------
    const s0 = wide ? Math.min(H * .1, W * .07) : Math.min(W * .11, H * .056), F = s0 * D; // phones: a closer road, the procession trailing off to the right
    const GY = wide ? H * .82 : H * .83, HY = GY - EYE * s0, AX = wide ? W * .34 : W * .4;
    const CAM = mix(B - .6, GRAVE + .4, ease.io(seg(p, .9, .97)));
    const PX = (x, z) => AX + (x - CAM) * F / (D + z), PY = (y, z) => HY + (EYE - y) * F / (D + z), SC = (z) => F / (D + z);

    // ---------- the light: a low sun on the right, going down ----------
    const [el0] = keyAt([[-.05, .34], [.3, .25], [.6, .16], [.85, .075], [.93, .01], [1, -.035], [1.05, -.06]], p);
    const u = c01(1 - el0 / .34), night = seg(el0, .005, -.06), sunI = c01((el0 + .02) / .06);
    const top = mixc(mixc([70, 102, 138], [40, 58, 104], u), [12, 17, 38], night), mid = mixc(mixc([182, 188, 188], [204, 150, 138], u), [62, 54, 86], night);
    const hor = mixc(mixc([246, 224, 184], [252, 168, 104], u), [168, 92, 82], night), sunC = mixc([255, 238, 204], [255, 160, 92], u);
    const haze = mixc(mixc(hor, mid, .35), [120, 98, 120], night * .5), amb = mixc(mixc([156, 156, 166], [134, 112, 126], u), [64, 62, 88], night);
    const rimA = .75 * sunI * (1 - night), sunX = W * (wide ? .86 : .82), sunY = HY - Math.tan(el0) * F * .85;
    const az = Math.atan2(F, sunX - AX), shX = -Math.cos(az), shZ = -Math.sin(az), shL = Math.min(9, 1 / Math.tan(Math.max(.05, el0)));
    const fogOf = (z) => Math.min(.92, 1 - Math.exp(-Math.max(0, z) / 150));
    const shade = (col, z, dk = .35) => rgb(mixc(mixc(mulc(col, amb), [18, 16, 26], dk), haze, fogOf(z) * .9));
    const rimOf = (z, a = 1) => (rimA > .02 ? rgb(mixc(sunC, haze, fogOf(z) * .7), (rimA * a * (1 - fogOf(z) * .8)).toFixed(3)) : null);

    // ---------- the sky ----------
    let q = g.createLinearGradient(0, 0, 0, HY);
    q.addColorStop(0, rgb(top)); q.addColorStop(.55, rgb(mid)); q.addColorStop(.88, rgb(mixc(mid, hor, .7))); q.addColorStop(1, rgb(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, HY + 2);
    if (night > 0) for (const o of STARS) { g.fillStyle = `rgba(236,236,246,${(o.a * night * (.75 + .25 * Math.sin(T * 1.3 + o.f))).toFixed(3)})`; g.beginPath(); g.arc(o.x * W, o.y * HY, o.r, 0, TAU); g.fill(); }
    g.globalCompositeOperation = 'lighter';
    q = g.createRadialGradient(sunX, Math.min(sunY, HY), 0, sunX, Math.min(sunY, HY), Math.max(W, H) * .75);
    const ga = .55 + .45 * u;
    q.addColorStop(0, rgb(sunC, .6 * ga * (1 - night * .6))); q.addColorStop(.06, rgb(sunC, .36 * ga)); q.addColorStop(.2, rgb(sunC, .14 * ga)); q.addColorStop(.5, rgb(sunC, .04 * ga)); q.addColorStop(1, rgb(sunC, 0));
    g.fillStyle = q; g.fillRect(0, 0, W, HY + 2);
    g.globalCompositeOperation = 'source-over';
    for (const c of CLOUDS) { // long thin clouds, their undersides lit from the low sun
      const cx = ((c.x * 1.4 - p * .18) % 1.4 + 1.4) % 1.4 * W - W * .2, cy = c.y * HY, rx = c.w * W, ry = c.h * H, near = Math.exp(-Math.abs(cx - sunX) / (W * .45));
      const cc = mixc(mixc([250, 244, 236], mixc([255, 196, 150], [250, 140, 120], u), u * .8 + near * .3), [74, 60, 90], night);
      g.save(); g.translate(cx, cy); g.scale(rx, ry);
      q = g.createRadialGradient(0, .35, 0, 0, 0, 1); q.addColorStop(0, rgb(cc, c.a * (.6 + .4 * u))); q.addColorStop(.7, rgb(mixc(cc, mid, .5), c.a * .3)); q.addColorStop(1, rgb(mid, 0));
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    if (sunY < HY + 12) { // the sun's disc, sinking into the haze
      const sr = Math.max(7, F * .0085), a = c01((HY + 12 - sunY) / 24);
      q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, sr); q.addColorStop(0, '#fff8e8'); q.addColorStop(.75, rgb(mixc([255, 236, 200], [255, 190, 130], u))); q.addColorStop(1, rgb(sunC, 0));
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = q; g.beginPath(); g.arc(sunX, sunY, sr, 0, TAU); g.fill(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    // far: the hills and the black stone of the harrah, then the haze of the horizon
    for (const [z, base, amp, f1, ph, col, hz] of [[5200, 40, 420, .0007, 1.2, [116, 112, 138], .72], [1500, 6, 70, .004, 3.1, [72, 62, 70], .5]]) {
      g.beginPath(); g.moveTo(0, HY + 2);
      for (let sx = 0; sx <= W + 8; sx += 8) { const x = CAM + (sx - AX) * (D + z) / F, hgt = base + amp * (.55 + .3 * Math.sin(x * f1 + ph) + .15 * Math.sin(x * f1 * 3.7 + ph * 2)); g.lineTo(sx, PY(hgt, z)); }
      g.lineTo(W, HY + 2); g.closePath();
      g.fillStyle = rgb(mixc(mulc(col, mixc(amb, sunC, .3)), haze, hz)); g.fill();
    }
    q = g.createLinearGradient(0, HY - H * .12, 0, HY + 2); q.addColorStop(0, rgb(haze, 0)); q.addColorStop(1, rgb(haze, .55));
    g.fillStyle = q; g.fillRect(0, HY - H * .12, W, H * .12 + 2);

    // ---------- the ground and the road ----------
    const zone = (x) => (x > -36 ? 0 : x > -71 ? 1 : x > -127 ? 2 : 3);
    const EARTH = [[112, 94, 70], [176, 150, 112], [158, 132, 102], [168, 146, 116]];
    const ez = zone(CAM + 2), en = zone(CAM - 4), earth = mixc(EARTH[ez], EARTH[en], .5), lit = mixc(amb, sunC, .45);
    q = g.createLinearGradient(0, HY, 0, H);
    q.addColorStop(0, rgb(mixc(haze, hor, .3))); q.addColorStop(.12, rgb(mixc(mulc(earth, lit), haze, .5))); q.addColorStop(.5, rgb(mulc(earth, lit))); q.addColorStop(1, rgb(mixc(mulc(earth, amb), [20, 16, 18], .5)));
    g.fillStyle = q; g.fillRect(0, HY, W, H - HY);
    const ry0 = PY(0, 2.1), ry1 = PY(0, -1.7); // the trodden road
    q = g.createLinearGradient(0, ry0, 0, ry1); q.addColorStop(0, rgb(mixc(mulc(earth, lit), [236, 214, 180], .2), .0)); q.addColorStop(.25, rgb(mixc(mulc(earth, lit), [236, 214, 180], .22), .7)); q.addColorStop(1, rgb(mixc(mulc(earth, lit), [236, 214, 180], .12), .5));
    g.fillStyle = q; g.fillRect(0, ry0, W, ry1 - ry0);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, HY, W, H - HY); g.restore();
    g.globalCompositeOperation = 'lighter'; // the sheen of the low sun on the ground before it
    g.save(); g.translate(sunX, HY); g.scale(1, .16); glow(g, 0, 0, W * .5, '255,190,120', .35 * sunI * (.4 + .6 * u)); g.restore();
    g.globalCompositeOperation = 'source-over';

    // ---------- long shadows toward the camera ----------
    const shCol = rgb(mixc(mulc(earth, amb), [24, 18, 30], .55), (.42 * sunI).toFixed(3));
    const shadow = (x, z, ht, w = .26) => {
      if (sunI <= 0) return; const L = Math.min(shL * ht, z + 5.5); if (L <= 0) return;
      const tx = x + shX * L, tz = z + shZ * L;
      g.beginPath(); g.moveTo(PX(x - w, z), PY(0, z)); g.lineTo(PX(x + w, z), PY(0, z)); g.lineTo(PX(tx + w * .4, tz), PY(0, tz)); g.lineTo(PX(tx - w * .4, tz), PY(0, tz)); g.closePath(); g.fill();
    };
    g.fillStyle = shCol;
    for (const o of PALMS) if (o.z < 30) { const x = PX(o.x, o.z); if (x > -W && x < W * 2) shadow(o.x, o.z, o.h * .9, .14); }
    for (const o of HOUSES) if (o.z0 < 6) { const x0 = PX(o.x1, o.z0); if (x0 > -W * .5 && PX(o.x0, o.z0) < W * 1.5) { g.beginPath(); g.moveTo(PX(o.x0, o.z0), PY(0, o.z0)); g.lineTo(PX(o.x1, o.z0), PY(0, o.z0)); const L = Math.min(shL * o.h, o.z0 + 2), tz = o.z0 + shZ * L; g.lineTo(PX(o.x1 + shX * L, tz), PY(0, tz)); g.lineTo(PX(o.x0 + shX * L, tz), PY(0, tz)); g.closePath(); g.fill(); } }

    // ---------- everything standing, far to near ----------
    const items = [];
    const ON = (x, z, r) => { const sx = PX(x, z), m = r * SC(z); return sx + m > -40 && sx - m < W + 40; };
    for (const o of PALMS) if (ON(o.x, o.z, o.h * .45)) items.push([o.z, () => palm(g, PX(o.x, o.z), PY(0, o.z), o.h * SC(o.z), o, shade([44, 46, 32], o.z, .45), rimOf(o.z, .8), T)]);
    for (const o of HOUSES) if (o.x1 > CAM - 60 && o.x0 < CAM + 60 && (ON(o.x0, o.z0, 2) || ON(o.x1, o.z0, 2) || (PX(o.x0, o.z0) < 0 && PX(o.x1, o.z0) > W))) items.push([o.z0, () => {
      const z0 = o.z0, z1 = o.z1, fog = fogOf(z0), x0 = PX(o.x0, z0), x1 = PX(o.x1, z0), yb = PY(0, z0), yt = PY(o.h, z0), s = SC(z0);
      const dark = rgb(mixc([30, 22, 20], haze, fog * .8)), sideLit = rgb(mixc(mulc(o.col, mixc(amb, sunC, .75 * sunI)), haze, fog * .9)), front = mixc(mulc(o.col, amb), [40, 30, 34], .3);
      if (CAM > o.x1) { g.beginPath(); g.moveTo(x1, yb); g.lineTo(x1, yt); g.lineTo(PX(o.x1, z1), PY(o.h, z1)); g.lineTo(PX(o.x1, z1), PY(0, z1)); g.closePath(); g.fillStyle = sideLit; g.fill(); }
      if (CAM < o.x0) { g.beginPath(); g.moveTo(x0, yb); g.lineTo(x0, yt); g.lineTo(PX(o.x0, z1), PY(o.h, z1)); g.lineTo(PX(o.x0, z1), PY(0, z1)); g.closePath(); g.fillStyle = rgb(mixc(mixc(mulc(o.col, amb), [24, 20, 30], .3), haze, fog * .9)); g.fill(); }
      q = g.createLinearGradient(0, yt, 0, yb); q.addColorStop(0, rgb(mixc(front, haze, fog * .9))); q.addColorStop(1, rgb(mixc(mixc(front, mulc(o.col, [150, 110, 80]), .3), haze, fog * .9)));
      g.fillStyle = q; g.fillRect(x0, yt, x1 - x0, yb - yt);
      if (s > 9) { // mud plaster: grain, a damp darker foot, a few runs down from the roof spouts
        g.fillStyle = `rgba(40,26,20,${(.2 * (1 - fog)).toFixed(3)})`; g.fillRect(x0, PY(.55, z0), x1 - x0, yb - PY(.55, z0));
        const rr = rng((o.x0 * 13) | 0); for (let i = 0; i < 3; i++) { const sx = PX(mix(o.x0 + .5, o.x1 - .5, rr()), z0), sl = (1 + rr() * 1.6) * s; q = g.createLinearGradient(0, yt, 0, yt + sl); q.addColorStop(0, `rgba(36,24,20,${(.22 * (1 - fog)).toFixed(3)})`); q.addColorStop(1, 'rgba(36,24,20,0)'); g.fillStyle = q; g.fillRect(sx, yt, Math.max(1, .12 * s), sl); }
      }
      g.fillStyle = rgb(mixc(sunC, haze, fog * .8), (.55 * sunI * (1 - fog)).toFixed(3)); g.fillRect(x0, yt - Math.max(.6, s * .05), x1 - x0, Math.max(.8, s * .07)); // the parapet takes the sun
      if (s > 7) {
        g.fillStyle = dark;
        if (o.door != null) { const dx0 = PX(o.door - .55, z0), dx1 = PX(o.door + .55, z0), dy = PY(2.05, z0); g.fillRect(dx0, dy, dx1 - dx0, yb - dy); if (o.open) { g.fillStyle = rgb(mixc([70, 50, 34], haze, fog)); g.fillRect(dx0 - (dx1 - dx0) * .42, dy, (dx1 - dx0) * .4, yb - dy); g.fillStyle = dark; } }
        if (o.win != null) { const wx = PX(o.win, z0); g.fillRect(wx, PY(o.h - .9, z0), .5 * s, .45 * s); }
        if (o.beams) for (let x = o.x0 + .35; x < o.x1 - .2; x += .6) { g.beginPath(); g.arc(PX(x, z0), PY(o.h - .38, z0), Math.max(.5, .06 * s), 0, TAU); g.fill(); }
      }
    }]);
    for (const [a0, a1, z0, z1, h] of WALLS) if (a1 > CAM - 60 && a0 < CAM + 60) items.push([z0, () => {
      const fog = fogOf(z0), x0 = PX(a0, z0), x1 = PX(a1, z0), yt = PY(h, z0), yb = PY(0, z0), col = [150, 124, 94];
      if (CAM > a1) { g.beginPath(); g.moveTo(x1, yb); g.lineTo(x1, yt); g.lineTo(PX(a1, z1), PY(h, z1)); g.lineTo(PX(a1, z1), PY(0, z1)); g.closePath(); g.fillStyle = rgb(mixc(mulc(col, mixc(amb, sunC, .7)), haze, fog)); g.fill(); }
      g.fillStyle = rgb(mixc(mixc(mulc(col, amb), [40, 30, 30], .25), haze, fog * .9)); g.fillRect(x0, yt, x1 - x0, yb - yt);
      g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .15 * (1 - fog); g.fillStyle = st.pat; g.fillRect(x0, yt, x1 - x0, yb - yt); g.restore();
      g.fillStyle = `rgba(40,26,20,${(.18 * (1 - fog)).toFixed(3)})`; g.fillRect(x0, PY(.4, z0), x1 - x0, yb - PY(.4, z0));
      g.beginPath(); g.moveTo(x0, yt); g.lineTo(PX(a0, z1), PY(h, z1)); g.lineTo(PX(a1, z1), PY(h, z1)); g.lineTo(x1, yt); g.closePath(); g.fillStyle = rgb(mixc(mulc(col, mixc(amb, sunC, .6 * sunI)), haze, fog)); g.fill(); // its top, in the sun
    }]);
    for (const o of ACACIA) if (ON(o.x, o.z, o.w)) items.push([o.z, () => { // flat-topped acacias of the plain
      const s = SC(o.z), x = PX(o.x, o.z), y = PY(0, o.z), r = rng(o.seed * 100 | 0), col = shade([52, 52, 36], o.z, .45);
      g.strokeStyle = col; g.lineWidth = Math.max(.8, .14 * s); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + .2 * s, y - o.h * .5 * s, x - .3 * s, y - o.h * .8 * s); g.moveTo(x + .05 * s, y - o.h * .4 * s); g.quadraticCurveTo(x + .6 * s, y - o.h * .6 * s, x + .9 * s, y - o.h * .82 * s); g.stroke();
      const pa = new Path2D(); for (let i = 0; i < 9; i++) { const cx = x + (r() - .5) * o.w * s, cy = y - o.h * s * (.85 + r() * .12), rr = o.w * s * (.18 + r() * .14); pa.moveTo(cx + rr, cy); pa.ellipse(cx, cy, rr, rr * .38, 0, 0, TAU); }
      const rm = rimOf(o.z, .7); if (rm) { g.save(); g.translate(Math.max(.6, s * .03), -Math.max(.5, s * .02)); g.fillStyle = rm; g.fill(pa); g.restore(); }
      g.fillStyle = col; g.fill(pa);
    }]);
    for (const o of STONES) if (ON(o.x, o.z, 1)) items.push([o.z, () => { const s = SC(o.z), x = PX(o.x, o.z), y = PY(0, o.z), r = o.r * s; g.fillStyle = shade([40, 36, 38], o.z, .3); g.beginPath(); g.ellipse(x, y - r * .3, r, r * .55, 0, Math.PI, TAU); g.fill(); const rm = rimOf(o.z, .5); if (rm && r > 2) { g.strokeStyle = rm; g.lineWidth = Math.max(.5, r * .12); g.beginPath(); g.ellipse(x, y - r * .3, r, r * .55, 0, Math.PI * 1.45, TAU); g.stroke(); } }]);
    for (const o of GRAVES) if (ON(o.x, o.z, 1.5)) items.push([o.z, () => { // al-Baqi': low mounds of earth, a stone at the head
      const s = SC(o.z), x = PX(o.x, o.z), y = PY(0, o.z), fog = fogOf(o.z), col = mixc([172, 146, 112], [128, 110, 90], o.age);
      g.fillStyle = rgb(mixc(mulc(col, amb), haze, fog * .9)); g.beginPath(); g.ellipse(x, y, o.l * s, o.h * s, 0, Math.PI, TAU); g.fill();
      g.strokeStyle = rgb(mixc(sunC, haze, fog), (.5 * sunI * (1 - fog)).toFixed(3)); g.lineWidth = Math.max(.5, s * .03); g.beginPath(); g.ellipse(x, y, o.l * s, o.h * s, 0, Math.PI * 1.15, TAU * .97); g.stroke();
      if (o.st) { g.fillStyle = shade([96, 90, 86], o.z, .3); g.fillRect(x - o.l * s * .92, y - (o.h + .32) * s, .13 * s, (o.h + .32) * s); }
    }]);
    for (const o of GHARQAD) if (ON(o.x, o.z, o.r * 2)) items.push([o.z, () => { // the gharqad: thorny, rounded shrubs
      const s = SC(o.z), x = PX(o.x, o.z), y = PY(0, o.z), r = rng(o.seed), col = shade([58, 64, 46], o.z, .4), pa = new Path2D();
      for (let i = 0; i < 9; i++) { const bx = x + (r() - .5) * o.r * 1.7 * s, by = y - o.h * s * (.3 + r() * .55), br = o.r * s * (.3 + r() * .28); pa.moveTo(bx + br, by); pa.ellipse(bx, by, br, br * .8, 0, 0, TAU); }
      const rm = rimOf(o.z, .7); if (rm) { g.save(); g.translate(Math.max(.6, s * .03), -Math.max(.5, s * .02)); g.fillStyle = rm; g.fill(pa); g.restore(); }
      g.fillStyle = col; g.fill(pa); g.strokeStyle = col; g.lineWidth = Math.max(.5, s * .03); g.beginPath(); for (let i = 0; i < 4; i++) { g.moveTo(x, y); g.lineTo(x + (r() - .5) * o.r * s, y - o.h * .5 * s); } g.stroke();
    }]);
    // the open grave, its heap of earth, then the mound
    const mound = ease.io(seg(p, .955, .98));
    if (ON(GRAVE, 2, 4)) {
      items.push([3.1, () => { const s = SC(3.1), x = PX(GRAVE + .2, 3.1), y = PY(0, 3.1), hh = (1 - mound * .85) * .62 * s; if (hh < .5) return; g.fillStyle = shade([150, 118, 86], 3.1, .2); g.beginPath(); g.ellipse(x, y, 1.5 * s, hh, 0, Math.PI, TAU); g.fill(); g.strokeStyle = rgb(sunC, (.5 * sunI).toFixed(3)); g.lineWidth = Math.max(.5, s * .03); g.beginPath(); g.ellipse(x, y, 1.5 * s, hh, 0, Math.PI * 1.2, TAU * .96); g.stroke(); }]);
      items.push([2.0, () => {
        const s = SC(2), x = PX(GRAVE, 2), y = PY(0, 2);
        if (mound < 1) { g.fillStyle = `rgba(18,12,10,${(.9 * (1 - mound)).toFixed(3)})`; g.fillRect(x - 1.05 * s, PY(0, 2.4), 2.1 * s, PY(0, 1.6) - PY(0, 2.4) + 1); }
        if (mound > 0) { // fresh earth heaped long and round, the last of the sky on its back, a rough stone at its head
          const L = 1.2 * s, Hm = .5 * mound * s, pa = new Path2D();
          pa.moveTo(x - L, y); pa.bezierCurveTo(x - L * .9, y - Hm * .7, x - L * .55, y - Hm, x, y - Hm); pa.bezierCurveTo(x + L * .55, y - Hm, x + L * .9, y - Hm * .7, x + L, y); pa.closePath();
          q = g.createLinearGradient(0, y - Hm, 0, y); q.addColorStop(0, rgb(mixc(mulc([150, 112, 80], mixc(amb, hor, .45)), haze, .05))); q.addColorStop(1, rgb(mixc(mulc([112, 82, 60], amb), [20, 14, 16], .35)));
          g.fillStyle = q; g.fill(pa);
          g.save(); g.clip(pa); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .45; g.fillStyle = st.pat; g.fillRect(x - L, y - Hm, L * 2, Hm); g.restore();
          g.strokeStyle = rgb(mixc(hor, sunC, .5), (.55 * mound * (1 - night * .5)).toFixed(3)); g.lineWidth = Math.max(.8, s * .025); g.beginPath(); g.moveTo(x - L * .3, y - Hm * .98); g.bezierCurveTo(x + L * .4, y - Hm, x + L * .85, y - Hm * .72, x + L * .98, y - Hm * .1); g.stroke();
          const sa = seg(p, .97, .985); if (sa > 0) { g.globalAlpha = sa; g.fillStyle = rgb(mixc(mulc([150, 142, 130], mixc(amb, hor, .3)), [20, 18, 24], .25)); g.beginPath(); g.moveTo(x - L * .98, y - Hm * .1); g.lineTo(x - L * 1.0, y - .6 * s); g.lineTo(x - L * .9, y - .66 * s); g.lineTo(x - L * .84, y - .58 * s); g.lineTo(x - L * .85, y - Hm * .3); g.closePath(); g.fill(); g.globalAlpha = 1; }
        }
      }]);
    }

    // ---------- the people ----------
    const pRim = (z) => rimOf(z, 1);
    const person = (x, z, dir, o, col) => { const hs = (o.hs || 1) * 1.75; items.push([z, () => man(Fk, g, PX(x, z), PY(0, z), hs * SC(z), dir, o, shade(col, z, .4), pRim(z), .013 * dir)]); shadow(x, z, hs * .95); };
    for (const o of STAND) { if (!ON(o.x, o.z, 1)) continue; const dir = o.d || (B < o.x ? -1 : 1); person(o.x, o.z, dir, { bow: o.bow, hs: o.hs }, o.col); }
    const walkPh = -B / .72 * Math.PI;
    FOLLOW.forEach((o, i) => {
      let x = B + o.f, z = o.z, dir = -1, walk = mv && p < .9;
      if (gather > 0) { const [gx, gz] = GATHER[i], [ax2, az2] = ASIDE[i]; x = mix(mix(x, B + gx, gather), GRAVE + ax2, apart); z = mix(mix(z, gz, gather), az2, apart); walk = (gather > 0 && gather < 1) || (apart > 0 && apart < 1); dir = mix(B + gx, GRAVE + ax2, apart) > x + .05 ? 1 : x > GRAVE ? -1 : 1; }
      person(x, z, dir, { walk, ph: walkPh + o.ph + (gather + apart) * 9, bow: o.bow, hs: o.hs }, o.col);
    });
    BEAR.forEach((o, i) => {
      let x = B + o.f, z = o.z;
      if (k >= 0 && o.f < 0) { x = mix(x, B + (o.z > 0 ? .05 : 1.95), aside); z = mix(z, o.z > 0 ? 1.35 : -.5, aside); } // the two at the head step back out of his way
      if (p > .92) { const [gx, gz] = GATHER[6 + i], [ax2, az2] = ASIDE[6 + i]; x = mix(mix(x, B + gx, gather), GRAVE + ax2, apart); z = mix(mix(z, gz, gather), az2, apart); }
      const hold = 1 - rel, hs = 1.75, low = 1 - (rh - .4) / 1.1, bend = mix(.06, low * .82, hold), drop = hold * low * .24;
      const hand = hold > .5 ? [PX(x - .3, .42), PY(rh + .02, .42)] : null, walk = (mv && p < .9) || (aside > 0 && aside < 1) || (gather > 0 && gather < 1) || (apart > 0 && apart < 1);
      const dir = (p > .975 && GRAVE + ASIDE[6 + i][0] > B + GATHER[6 + i][0]) || (k > .14 && k < .24 && o.f < 0) ? 1 : -1;
      items.push([z, () => man(Fk, g, PX(x, z), PY(0, z), hs * SC(z), dir, { walk, ph: walkPh + o.ph, bend, drop, hand }, shade(o.col, z, .4), pRim(z), .013 * dir)]);
      shadow(x, z, hs * .95);
    });
    // the bier: legs, rails and handles, the pall over it (teal, striped, a gold border); the head of the drape lifts
    const bs = SC(.42), bcx = PX(B, .42), bby = PY(0, .42), bob = mv && carry > .9 ? Math.abs(Math.sin(walkPh)) * .012 : 0;
    const fx = (m) => bcx + m * bs, fy = (m) => bby - m * bs, topY = rh + .36 + bob;
    const flapTip = (f) => { const th = f * .9; return [fx(-.36 - Math.cos(th) * .76), fy(topY - .02 + Math.sin(th) * .76)]; }; // the head of the top cloth, turned up about a fold
    if (bierA > 0) {
      shadow(B, .42, rh + .4, 1.05);
      items.push([.42, () => {
        g.globalAlpha = bierA;
        const wood = shade([96, 70, 46], .42, .3), woodL = rgb(mulc([150, 112, 74], mixc(amb, sunC, .6)), .8);
        g.fillStyle = shade([70, 52, 36], .9, .45); for (const lx of [-.8, .94]) g.fillRect(fx(lx) - .03 * bs, fy(rh + bob - .02), .06 * bs, .42 * bs); // the far legs
        const R0 = fy(rh + bob);
        const pall = new Path2D(), hem = rh + bob - .2;
        pall.moveTo(fx(-1.04), fy(hem)); pall.lineTo(fx(-1.04), fy(topY - .1)); pall.quadraticCurveTo(fx(-1.04), fy(topY), fx(-.9), fy(topY));
        pall.quadraticCurveTo(fx(0), fy(topY + .04), fx(.9), fy(topY)); pall.quadraticCurveTo(fx(1.04), fy(topY), fx(1.04), fy(topY - .1)); pall.lineTo(fx(1.04), fy(hem));
        for (let i = 12; i >= 0; i--) { const uu = mix(-1.04, 1.04, i / 12); pall.lineTo(fx(uu), fy(hem - .022 * (1 + Math.sin(i * 1.9 + T * (mv ? 2.2 : .6))))); }
        pall.closePath();
        const base = [28, 86, 86], qq = g.createLinearGradient(fx(-1.04), 0, fx(1.04), 0);
        qq.addColorStop(0, rgb(mixc(mulc(base, amb), [8, 14, 22], .35))); qq.addColorStop(.7, rgb(mulc(base, amb))); qq.addColorStop(1, rgb(mulc(base, mixc(amb, sunC, .6 * sunI))));
        g.fillStyle = qq; g.fill(pall);
        g.save(); g.clip(pall);
        g.fillStyle = rgb(mulc([190, 150, 80], amb), .22); for (let i = 0; i < 13; i++) g.fillRect(fx(-.98 + i * .163), fy(topY + .1), Math.max(.6, .018 * bs), (topY - hem + .2) * bs); // the stripes of the weave
        g.fillStyle = rgb(mulc([214, 176, 92], mixc(amb, sunC, .4)), .85); g.fillRect(fx(-1.1), fy(hem + .11), 2.2 * bs, Math.max(1, .045 * bs)); // the gold border
        q = g.createLinearGradient(0, fy(topY), 0, fy(hem)); q.addColorStop(0, 'rgba(255,240,210,.10)'); q.addColorStop(.25, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(6,10,16,.35)'); g.fillStyle = q; g.fillRect(fx(-1.1), fy(topY + .1), 2.2 * bs, (topY - hem + .2) * bs);
        g.strokeStyle = 'rgba(6,12,16,.35)'; g.lineWidth = Math.max(.6, .02 * bs); g.beginPath(); for (const fu of [-.92, -.5, .1, .62, .95]) { g.moveTo(fx(fu), fy(topY - .02)); g.quadraticCurveTo(fx(fu + .04), fy(rh + bob), fx(fu - .02), fy(hem)); } g.stroke(); // folds
        g.restore();
        if (rimA > .02) { g.strokeStyle = rgb(sunC, (rimA * .9).toFixed(3)); g.lineWidth = Math.max(.8, .022 * bs); g.beginPath(); g.moveTo(fx(-.6), fy(topY + .02)); g.quadraticCurveTo(fx(.3), fy(topY + .045), fx(.9), fy(topY)); g.quadraticCurveTo(fx(1.04), fy(topY), fx(1.04), fy(topY - .1)); g.lineTo(fx(1.04), fy(hem + .05)); g.stroke(); }
        g.strokeStyle = rgb(mulc([226, 190, 104], mixc(amb, sunC, .5)), .8); g.lineWidth = Math.max(.6, .014 * bs); g.beginPath(); g.moveTo(fx(-.9), fy(topY - .005)); g.quadraticCurveTo(fx(0), fy(topY + .03), fx(.9), fy(topY - .005)); g.stroke(); // a gold seam along the top
        // the near rail and its handles, then the near legs
        g.fillStyle = wood; g.fillRect(fx(-1.4), R0 - .035 * bs, 2.8 * bs, .07 * bs); g.fillStyle = woodL; g.fillRect(fx(-1.4), R0 - .035 * bs, 2.8 * bs, Math.max(.5, .015 * bs));
        g.fillStyle = wood; for (const lx of [-.86, .86]) g.fillRect(fx(lx) - .032 * bs, R0, .064 * bs, .4 * bs);
        g.globalAlpha = 1;
      }]);
    }
    // the head of the drape, lifted toward him: the top cloth turned up from a fold across the bier, its edge (a gold
    // border on a short hanging lip) toward his bowed head. The bier is seen side-on, so the near side of the pall still
    // hangs below its top edge and nothing under the lifted cloth is drawn or seen
    if (flap > .01 && bierA > 0) items.push([.41, () => {
      const [ex, ey] = flapTip(flap), hx0 = fx(-.36), hy0 = fy(topY - .02), w = .1 * bs * Math.min(1, flap * 2), base = [28, 86, 86];
      const dx = ex - hx0, dy = ey - hy0, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = uy, ny = -ux; // n: the cloth's upper side
      const lipX = ex + ux * w * .3 - nx * .02 * bs, lipY = ey + .2 * bs;
      g.beginPath(); g.moveTo(hx0, hy0);
      g.quadraticCurveTo(hx0 + dx * .5 + nx * w * 1.6, hy0 + dy * .5 + ny * w * 1.6, ex + nx * w * .6, ey + ny * w * .6); // its upper side, bowed a little
      g.quadraticCurveTo(ex + ux * w * .9, ey + w * .2, lipX, lipY);                                                            // over the edge, the hanging lip
      g.lineTo(lipX + ux * w * .9, lipY - w * .3); g.quadraticCurveTo(ex + ux * w * .2 - nx * w * .4, ey - ny * w * .4 + w * .3, hx0 + dx * .5, hy0 + dy * .5 + w * .3);
      g.lineTo(hx0 + ux * .06 * bs, hy0 + .02 * bs); g.closePath();
      q = g.createLinearGradient(hx0, hy0, ex, ey); q.addColorStop(0, rgb(mulc(base, amb))); q.addColorStop(1, rgb(mixc(mulc(base, amb), mulc([70, 150, 146], mixc(amb, sunC, .6)), .55)));
      g.fillStyle = q; g.fill();
      g.strokeStyle = 'rgba(6,12,16,.4)'; g.lineWidth = Math.max(.6, .014 * bs); g.beginPath(); g.moveTo(hx0 + ux * .08 * bs, hy0 + .015 * bs); g.quadraticCurveTo(hx0 + dx * .55, hy0 + dy * .55 + w * .5, ex + ux * w * .5, ey + w * .7); g.stroke(); // its underside, in shade
      g.strokeStyle = rgb(mulc([226, 186, 96], mixc(amb, sunC, .5)), .95); g.lineWidth = Math.max(1, .03 * bs); g.beginPath(); g.moveTo(lipX - ux * w * .1, lipY - w * .1); g.lineTo(lipX + ux * w * .9, lipY - w * .35); g.stroke(); // the gold border
      if (rimA > .02) { g.strokeStyle = rgb(sunC, (rimA * .8).toFixed(3)); g.lineWidth = Math.max(.7, .014 * bs); g.beginPath(); g.moveTo(hx0 + dx * .3 + nx * w, hy0 + dy * .3 + ny * w); g.quadraticCurveTo(hx0 + dx * .6 + nx * w * 1.5, hy0 + dy * .6 + ny * w * 1.5, ex + nx * w * .6, ey + ny * w * .6); g.stroke(); }
    }]);
    // al-Sadiq: the robe without the outer cloak, barefoot (holy.js draws no feet)
    if (window.Holy && ha > 0) {
      const hs = 1.8 * SC(hz), x = PX(hx, hz), y = PY(0, hz), o = { who: 'sadiq', pose, x, y, h: hs, t: T, phase: -hx / 1.5 + hz * .7, amb: mix(.82, .5, u) * (1 - night * .35), rida: false, alpha: ha };
      if (armTo) { const [ex, ey] = flapTip(flap); o.arms = [[(ex - x) / hs, (ey - y) / hs]]; }
      items.push([hz + .01, () => Holy.draw(g, o)]);
      if (pose !== 'ruku') shadow(hx, hz, 1.7 * ha); else shadow(hx + .3, hz, 1.0);
    }
    items.sort((a, b) => b[0] - a[0]);
    for (const [, f] of items) f();

    // ---------- the air: shafts of the low sun (most among the palms), the dust the bearers raise, motes ----------
    g.globalCompositeOperation = 'lighter';
    const rayA = .022 * sunI * (1 - night) * (.35 + .65 * c01((CAM + 42) / 12)), Lr = Math.hypot(W, H) * 1.3;
    if (rayA > .003) for (let i = 0; i < 8; i++) {
      const a0 = Math.PI * (.6 + i * .045 + Math.sin(i * 7.3) * .012), a1 = a0 + .035 + (i % 3) * .02;
      q = g.createRadialGradient(sunX, sunY, 0, sunX, sunY, Lr); q.addColorStop(0, rgb(sunC, rayA * 2.2)); q.addColorStop(.6, rgb(sunC, rayA * .6)); q.addColorStop(1, rgb(sunC, 0));
      g.fillStyle = q; g.beginPath(); g.moveTo(sunX, sunY); g.lineTo(sunX + Math.cos(a0) * Lr, sunY + Math.sin(a0) * Lr); g.lineTo(sunX + Math.cos(a1) * Lr, sunY + Math.sin(a1) * Lr); g.closePath(); g.fill();
    }
    const dustA = (mv ? .5 : .15) * sunI * (1 - night);
    if (dustA > 0) for (let i = 0; i < 7; i++) { const x = B + 1.4 + i * .9, z = .4 + (i % 3) * .3; glow(g, PX(x, z), PY(.25, z), (.9 + i * .18) * SC(z), '226,190,140', dustA * (1 - i / 9) * .35); }
    for (const m of MOTES) {
      const x = ((m.x + T * m.sp * .2 + p * .4) % 1) * W, y = HY * (.35 + m.y * .65) + Math.sin(T * .5 + m.ph) * 8, near = Math.exp(-Math.abs(x - sunX) / (W * .35));
      g.fillStyle = rgb(sunC, (.5 * near * sunI * (.5 + .5 * Math.sin(T * 1.7 + m.ph))).toFixed(3)); g.fillRect(x, y, m.r, m.r);
    }
    g.globalCompositeOperation = 'source-over';
    // a vignette, and the dusk coming down at the end
    q = g.createRadialGradient(W * .45, HY, Math.min(W, H) * .3, W * .45, HY, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(8,8,16,0)'); q.addColorStop(1, `rgba(8,8,16,${(.5 + .2 * night).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
