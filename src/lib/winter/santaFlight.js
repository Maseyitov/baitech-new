// Полёт Санты на санях с оленями. Простые 3D-фигуры (эллипсоиды, «капсулы», многоугольники)
// с настоящей перспективой рисуются на прозрачном canvas поверх сайта.
// Сцена задана в кадре 1920×1080; на экран она вписывается по ширине (см. fit).

const W = 1920, H = 1080, DUR = 12;
const TAU = Math.PI * 2, F = 1000;

const rnd = (k, j) => { const v = Math.sin(k * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------- vector helpers ----------
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const norm = (a) => mul(a, 1 / (len(a) || 1));

// ---------- colours ----------
const rgbCache = {};
const rgb = (h) => rgbCache[h] || (rgbCache[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const shade = (h, k) => { const c = rgb(h); return `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(',')})`; };
const tint = (h, k) => { const c = rgb(h); return `rgb(${c.map((v) => Math.round(v + (255 - v) * k)).join(',')})`; };

// ---------- flight path (leader = front reindeer pair): time, screen x, screen y, apparent scale ----------
const KEYS = [
  [-6, 300, 250, .10], [-4, 1000, 290, .115], [-2, 1420, 330, .13], [0, 1760, 350, .15],
  [1.5, 1840, 372, .17], [2.5, 1845, 440, .20], [3.5, 1760, 455, .24], [4.5, 1600, 360, .29],
  [5.5, 1380, 455, .36], [6.0, 1160, 340, .43], [6.6, 1010, 300, .56], [7.2, 900, 400, .78],
  [7.8, 740, 455, 1.2], [8.4, 400, 340, 1.7], [9.0, -60, 150, 2.2], [9.8, -2200, -150, 2.6],
  [11, -7000, -900, 2.9], [12.5, -12000, -1600, 3.0]];
function keyAt(u) {
  let i = 0; while (i < KEYS.length - 2 && u > KEYS[i + 1][0]) i++;
  const k0 = KEYS[Math.max(0, i - 1)], k1 = KEYS[i], k2 = KEYS[i + 1], k3 = KEYS[Math.min(KEYS.length - 1, i + 2)];
  const h = k2[0] - k1[0], x = Math.min(1, Math.max(0, (u - k1[0]) / h)), out = [];
  for (let c = 1; c <= 3; c++) {
    const v = (k) => c === 3 ? Math.log(k[c]) : k[c];
    const m1 = (v(k2) - v(k0)) / (k2[0] - k0[0]) * h, m2 = (v(k3) - v(k1)) / (k3[0] - k1[0]) * h;
    const x2 = x * x, x3 = x2 * x;
    out.push((2 * x3 - 3 * x2 + 1) * v(k1) + (x3 - 2 * x2 + x) * m1 + (-2 * x3 + 3 * x2) * v(k2) + (x3 - x2) * m2);
  }
  return { sx: out[0], sy: out[1], s: Math.exp(out[2]) };
}
function worldAt(u) { const k = keyAt(u); return [(k.sx - W / 2) / k.s, (k.sy - H / 2) / k.s, F / k.s]; }
const U0 = -6, U1 = 12.5, DU = 0.004, NS = Math.round((U1 - U0) / DU);
const PTS = [], CUM = [0];
for (let i = 0; i <= NS; i++) { PTS.push(worldAt(U0 + i * DU)); if (i) CUM.push(CUM[i - 1] + len(sub(PTS[i], PTS[i - 1]))); }
function lenAt(t) { const f = Math.min(NS - 1e-6, Math.max(0, (t - U0) / DU)), i = Math.floor(f); return CUM[i] + (CUM[i + 1] - CUM[i]) * (f - i); }
function ptAtLen(a) {
  a = Math.min(CUM[NS] - 1e-3, Math.max(0, a));
  let lo = 0, hi = NS; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (CUM[m] <= a) lo = m; else hi = m; }
  const f = (a - CUM[lo]) / Math.max(1e-9, CUM[hi] - CUM[lo]);
  return add(PTS[lo], mul(sub(PTS[hi], PTS[lo]), f));
}
// local frame of a train element d units behind the leader. model axes: x forward, y up, z right
function frameAt(t, d) {
  const a = lenAt(t) - d, P = ptAtLen(a);
  const f = norm(sub(ptAtLen(a + 90), ptAtLen(a - 90)));
  const r = norm(cross(f, [0, -1, 0])), u = cross(r, f);
  return { P, f, u, r };
}
const toW = (fr, p) => add(fr.P, add(mul(fr.f, p[0]), add(mul(fr.u, p[1]), mul(fr.r, p[2]))));
const proj = (p) => ({ x: W / 2 + F * p[0] / p[2], y: H / 2 + F * p[1] / p[2], s: F / p[2] });

// ---------- primitive builders (model space) ----------
const E = (L, c, r, col) => L.push({ k: 'e', c, r, col });
const C = (L, a, b, ra, col, rb) => L.push({ k: 'c', a, b, ra, rb: rb === undefined ? ra : rb, col });
const P = (L, pts, col, stroke, sw) => L.push({ k: 'p', pts, col, stroke, sw });
function box(L, c, sx, sy, sz, col) {
  const v = (i, j, k) => [c[0] + i * sx / 2, c[1] + j * sy / 2, c[2] + k * sz / 2];
  for (const s of [-1, 1]) {
    P(L, [v(s, -1, -1), v(s, 1, -1), v(s, 1, 1), v(s, -1, 1)], col);
    P(L, [v(-1, s, -1), v(1, s, -1), v(1, s, 1), v(-1, s, 1)], col);
    P(L, [v(-1, -1, s), v(1, -1, s), v(1, 1, s), v(-1, 1, s)], col);
  }
}

const DEER = { body: '#b06a2c', leg: '#93561f', antler: '#f0d9a0', cream: '#f3e6cf', dark: '#2a1608' };
function reindeer(t, phase) {
  const L = [], a = TAU * (t * 2.1) + phase, A = 0.95;
  const s = Math.sin(a);
  // torso
  E(L, [0, 0, 0], [58, 27, 25], DEER.body);
  E(L, [-34, 2, 0], [27, 25, 24], DEER.body);
  E(L, [34, 3, 0], [26, 27, 24], DEER.body);
  E(L, [6, -13, 0], [44, 15, 19], '#d59a58');
  E(L, [-60, 14, 0], [11, 8, 8], DEER.cream);
  E(L, [53, -3, 0], [7, 14, 11], DEER.cream);
  // neck + head
  C(L, [38, 8, 0], [56, 30, 0], 17, DEER.body); C(L, [56, 30, 0], [70, 50, 0], 13, DEER.body);
  const hy = 58 + 1.5 * s;
  E(L, [78, hy, 0], [16, 13, 12.5], DEER.body);
  E(L, [94, hy - 5, 0], [13, 8.5, 8.5], DEER.body);
  E(L, [99, hy - 8, 0], [8, 4.5, 6], '#d59a58');
  E(L, [106, hy - 3, 0], [4.6, 4, 4.8], DEER.dark);
  for (const z of [-1, 1]) {
    E(L, [83, hy + 4, z * 11.6], [2.6, 2.6, 1.6], DEER.dark);
    E(L, [69, hy + 7, z * 14], [4.5, 5, 8], DEER.body);
    // antlers
    const an = (p, q, r) => C(L, [p[0], p[1] + hy - 58, z * p[2]], [q[0], q[1] + hy - 58, z * q[2]], r, DEER.antler);
    an([73, 68, 6], [68, 90, 14], 2.6); an([68, 90, 14], [58, 114, 23], 2.3);
    an([70, 80, 10], [85, 97, 15], 2); an([64, 100, 18], [75, 114, 25], 1.9); an([60, 108, 21], [45, 123, 27], 1.9);
    // harness bells
    E(L, [20, 0, z * 25.5], [4.5, 4.5, 3], '#ffd34d');
  }
  // harness ring round the torso + collar
  const ring = (cx, ry, rz, w, col, tiltx) => { const n = 14; for (let i = 0; i < n; i++) { const p = (j) => { const an = j * TAU / n; return [cx + tiltx * Math.cos(an), ry * Math.cos(an), rz * Math.sin(an)]; }; C(L, p(i), p(i + 1), w, col); } };
  ring(20, 28.5, 26, 3.6, '#c8102e', 0);
  { const n = 12; for (let i = 0; i < n; i++) { const p = (j) => { const an = j * TAU / n; return [50 - 9 * Math.cos(an), 26 + 15 * Math.cos(an), 15 * Math.sin(an)]; }; C(L, p(i), p(i + 1), 3.2, '#c8102e'); } }
  E(L, [59, 10, 0], [5.5, 5.5, 5.5], '#ffd34d');
  // legs
  const leg = (hip, up, low, L1, L2) => {
    const k = [hip[0] + L1 * Math.sin(up), hip[1] - L1 * Math.cos(up), hip[2]];
    const f = [k[0] + L2 * Math.sin(low), k[1] - L2 * Math.cos(low), k[2]];
    C(L, hip, k, 7, DEER.leg, 5); C(L, k, f, 5, DEER.leg, 3.8);
    E(L, [f[0] + 2 * Math.sin(low), f[1] - 2 * Math.cos(low), f[2]], [6, 5.5, 5], DEER.dark);
  };
  for (const z of [-1, 1]) {
    const o = z > 0 ? 0 : 0.55;
    const fu = A * Math.sin(a + o), fold = 0.5 - 0.5 * Math.sin(a + o);
    leg([36, -10, z * 13], fu, fu - 1.35 * fold, 33, 31);
    const hu = -A * Math.sin(a + o) - 0.15, hf = 0.5 + 0.5 * Math.sin(a + o);
    leg([-40, -8, z * 13], hu, hu - 1.1 * (1 - hf) + 0.35, 35, 33);
  }
  return L;
}

// sleigh side profile (x forward, y up)
const PROFILE = [[-128, 28], [-127, 58], [-114, 82], [-98, 80], [-91, 52], [-80, 16], [-54, 2], [44, 2], [76, 7], [96, 20], [101, 40],
  [116, 55], [131, 46], [135, 12], [126, -28], [102, -50], [74, -56], [-44, -56], [-96, -50], [-122, -22]];
const RIM_FROM = 3, RIM_TO = 11; // profile edges that form the open top
function sleighModel(t) {
  const L = [], HW = 56, wave = Math.sin(TAU * t * 1.05);
  const RED = '#d0202e', GOLD = '#f2c14e';
  for (const z of [-HW, HW]) { P(L, PROFILE.map((p) => [p[0], p[1], z]), RED, GOLD, 5); L[L.length - 1].tag = 'side'; L[L.length - 1].sz = z; }
  for (let i = 0; i < PROFILE.length; i++) {
    if (i >= RIM_FROM && i < RIM_TO) continue;
    const a = PROFILE[i], b = PROFILE[(i + 1) % PROFILE.length];
    P(L, [[a[0], a[1], -HW], [b[0], b[1], -HW], [b[0], b[1], HW], [a[0], a[1], HW]], '#b81826'); L[L.length - 1].tag = 'hull'; L[L.length - 1].mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]; L[L.length - 1].out = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 25, 0];
  }
  // seat
  P(L, [[-80, 6, -HW], [40, 6, -HW], [40, 6, HW], [-80, 6, HW]], '#7a0f18');
  // runners
  const r0 = L.length;
  const run = [[-136, -78], [-130, -94], [-112, -97], [96, -97], [138, -91], [157, -70], [151, -48], [136, -45]];
  for (const z of [-48, 48]) {
    for (let i = 0; i < run.length - 1; i++) C(L, [run[i][0], run[i][1], z], [run[i + 1][0], run[i + 1][1], z], 3.6, GOLD);
    C(L, [-76, -56, z], [-76, -97, z], 3, GOLD); C(L, [56, -56, z], [56, -97, z], 3, GOLD);
  }
  for (let i = r0; i < L.length; i++) L[i].tag = 'free';
  // sack + gifts
  E(L, [-84, 52, 0], [34, 56, 42], '#a8202c');
  E(L, [-84, 108, 0], [16, 9, 18], '#7f141d');
  box(L, [-44, 62, -26], 28, 28, 28, '#2f8f4e');
  box(L, [-98, 106, 22], 26, 24, 26, '#2a6fc9');
  box(L, [-74, 124, -10], 24, 20, 24, '#f2b632');
  // Santa
  const SR = '#d41f2d';
  E(L, [6, 40, 0], [40, 50, 37], SR);
  E(L, [43, 36, 0], [6, 40, 9], '#ffffff');
  { const n = 16; for (let i = 0; i < n; i++) { const p = (j) => { const an = j * TAU / n; return [6 + 40.5 * Math.cos(an), 28, 37.5 * Math.sin(an)]; }; C(L, p(i), p(i + 1), 6.5, '#1d1d1d'); } }
  E(L, [48, 28, 0], [4, 9, 9], '#ffd34d');
  const hy = 106;
  E(L, [10, hy, 0], [20, 20, 19], '#f6c9a4');
  E(L, [19, hy - 17, 0], [18, 23, 18], '#ffffff');       // beard
  E(L, [-4, hy - 4, 0], [16, 16, 20.5], '#ffffff');      // hair
  E(L, [29, hy - 8, 0], [5, 4.5, 12], '#ffffff');        // moustache
  E(L, [31, hy - 1, 0], [5.5, 5.5, 5.5], '#eaa07c');     // nose
  for (const z of [-1, 1]) { E(L, [27, hy + 5, z * 8.5], [2.4, 2.6, 2.4], '#1d1d1d'); E(L, [24, hy - 3, z * 14], [5, 5, 4], '#f09a8a'); }
  { const n = 14; for (let i = 0; i < n; i++) { const p = (j) => { const an = j * TAU / n; return [9 + 21 * Math.cos(an), hy + 13 + 2 * Math.cos(an), 20 * Math.sin(an)]; }; C(L, p(i), p(i + 1), 6, '#ffffff'); } }
  E(L, [7, hy + 24, 0], [18, 16, 17.5], SR);
  C(L, [4, hy + 34, 0], [-28 - 4 * wave, hy + 26 + 5 * wave, 0], 10, SR, 5);
  E(L, [-35 - 4 * wave, hy + 22 + 5 * wave, 0], [9, 9, 9], '#ffffff');
  // arms holding the reins
  const hands = [];
  for (const z of [-1, 1]) {
    const sh = [10, 68, z * 34], el = [44, 46, z * 36], hd = [84, 52 + 6 * wave * z, z * 24];
    C(L, sh, el, 11, '#b81624'); C(L, el, hd, 10, '#b81624', 9);
    E(L, [hd[0] - 6, hd[1], hd[2]], [6, 11, 11], '#ffffff');
    E(L, [hd[0] + 4, hd[1], hd[2]], [10, 9, 9], '#1f6b3f');
    hands.push([hd[0] + 8, hd[1], hd[2]]);
  }
  for (const q of L) if (!q.tag) q.tag = 'in';
  return { L, hands };
}

// ---------- renderer ----------
const LIGHT = norm([-0.45, -0.75, -0.5]);
function collect(out, fr, L) {
  for (const q of L) {
    if (q.k === 'e') {
      const c = toW(fr, q.c); if (c[2] < 90) continue;
      const cols = [mul(fr.f, q.r[0]), mul(fr.u, q.r[1]), mul(fr.r, q.r[2])];
      let a = 0, b = 0, d = 0; const k = F / c[2];
      for (const v of cols) { const x = k * (v[0] - c[0] / c[2] * v[2]), y = k * (v[1] - c[1] / c[2] * v[2]); a += x * x; b += x * y; d += y * y; }
      const m = (a + d) / 2, h = Math.hypot((a - d) / 2, b);
      out.push({ k: 'e', z: len(c), x: W / 2 + k * c[0], y: H / 2 + k * c[1], ra: Math.sqrt(m + h), rb: Math.sqrt(Math.max(1e-6, m - h)), ang: 0.5 * Math.atan2(2 * b, a - d), col: q.col, src: q });
    } else if (q.k === 'c') {
      const A = toW(fr, q.a), B = toW(fr, q.b); if (A[2] < 90 || B[2] < 90) continue;
      const pa = proj(A), pb = proj(B);
      out.push({ k: 'c', z: (len(A) + len(B)) / 2, pa, pb, wa: 2 * q.ra * pa.s, wb: 2 * q.rb * pb.s, col: q.col, src: q });
    } else {
      const wp = q.pts.map((p) => toW(fr, p)); if (wp.some((p) => p[2] < 90)) continue;
      const n = norm(cross(sub(wp[1], wp[0]), sub(wp[wp.length - 1], wp[0])));
      let cen = [0, 0, 0]; for (const p of wp) cen = add(cen, p); cen = mul(cen, 1 / wp.length);
      out.push({ k: 'p', z: len(cen), pts: wp.map(proj), lam: Math.abs(dot(n, LIGHT)), col: q.col, stroke: q.stroke, sw: (q.sw || 0) * F / cen[2], src: q });
    }
  }
}
function line3(out, A, B, r, col, sag, n = 8) {
  let prev = A;
  for (let i = 1; i <= n; i++) {
    const f = i / n, p = add(A, mul(sub(B, A), f)); p[1] += sag * 4 * f * (1 - f);
    if (prev[2] > 90 && p[2] > 90) { const pa = proj(prev), pb = proj(p); out.push({ k: 'c', z: (len(prev) + len(p)) / 2, pa, pb, wa: 2 * r * pa.s, wb: 2 * r * pb.s, col, flat: true }); }
    prev = p;
  }
}
function paint(ctx, prims) {
  prims.sort((a, b) => b.z - a.z);
  for (const q of prims) {
    if (q.k === 'e') {
      const m = Math.min(q.ra, q.rb), g = ctx.createRadialGradient(q.x - 0.3 * m, q.y - 0.4 * m, 0, q.x, q.y, Math.max(q.ra, q.rb) * 1.15);
      g.addColorStop(0, tint(q.col, 0.28)); g.addColorStop(0.5, q.col); g.addColorStop(1, shade(q.col, 0.6));
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(q.x, q.y, q.ra, q.rb, q.ang, 0, TAU); ctx.fill();
    } else if (q.k === 'c') {
      ctx.lineCap = 'round';
      ctx.strokeStyle = q.flat ? q.col : shade(q.col, 0.8); ctx.lineWidth = Math.max(0.6, (q.wa + q.wb) / 2);
      ctx.beginPath(); ctx.moveTo(q.pa.x, q.pa.y); ctx.lineTo(q.pb.x, q.pb.y); ctx.stroke();
      if (!q.flat && ctx.lineWidth > 3) {           // soft highlight along the upper-left side
        const w = ctx.lineWidth; ctx.strokeStyle = tint(q.col, 0.12); ctx.lineWidth = w * 0.55;
        ctx.beginPath(); ctx.moveTo(q.pa.x - w * 0.14, q.pa.y - w * 0.16); ctx.lineTo(q.pb.x - w * 0.14, q.pb.y - w * 0.16); ctx.stroke();
      }
    } else {
      ctx.fillStyle = shade(q.col, 0.62 + 0.46 * q.lam);
      ctx.beginPath(); q.pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fill();
      if (q.stroke) { ctx.strokeStyle = q.stroke; ctx.lineWidth = Math.max(0.6, q.sw); ctx.lineJoin = 'round'; ctx.stroke(); }
      else { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.8; ctx.stroke(); }
    }
  }
}

// ---------- trail ----------
const SLEIGH_D = 1020, PAIR_D = [690, 460, 230, 0], PAIR_Z = 50, TRAIL = 3.2;
const sleighBob = (t) => 5 * Math.sin(TAU * t * 1.05);
// Звёздочка рисуется готовой картинкой: так в сотни раз быстрее, чем градиент на каждую
const SPRITE_R = 18;
let SPRITES = null;
function makeSprite(hue) {
  const R = SPRITE_R, G = R * 3.2, c = document.createElement("canvas");
  c.width = c.height = Math.ceil(G * 2);
  const g = c.getContext("2d"), x = G, y = G;
  g.globalAlpha = 0.55;
  const gr = g.createRadialGradient(x, y, 0, x, y, G);
  gr.addColorStop(0, hue); gr.addColorStop(1, "rgba(255,220,120,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, G, 0, TAU); g.fill();
  g.globalAlpha = 1; g.fillStyle = "#fffdf2"; g.beginPath();
  for (let i = 0; i < 8; i++) { const rr = i % 2 ? R * 0.28 : R, an = i * TAU / 8; g.lineTo(x + rr * Math.cos(an), y + rr * Math.sin(an)); }
  g.closePath(); g.fill();
  return c;
}
function star(ctx, x, y, r, alpha, gold) {
  if (!SPRITES) SPRITES = [makeSprite("rgba(255,214,90,1)"), makeSprite("rgba(255,244,200,1)")];
  const G = r * 3.2;
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(SPRITES[gold ? 0 : 1], x - G, y - G, G * 2, G * 2);
  ctx.globalAlpha = 1;
}
function trailPoint(t, x, y, z) { const w = toW(frameAt(t, SLEIGH_D), [x, y, z]); return w[2] > 90 ? proj(w) : null; }
function ribbon(ctx, t) {
  const pts = [];
  for (let age = 0; age <= TRAIL; age += 0.02) { const p = trailPoint(t - age, -150, -90, 0); if (!p) { pts.length = 0; continue; } pts.push({ x: p.x, y: p.y, s: p.s, k: 1 - age / TRAIL }); }
  ctx.lineCap = 'butt';
  for (const [wd, al, col] of [[60, 0.09, '#ffe9a8'], [28, 0.2, '#fff3cf'], [9, 0.34, '#ffffff']]) {
    ctx.strokeStyle = col;
    for (let i = 0; i < pts.length - 1; i++) {
      const A = pts[i], B = pts[i + 1];
      ctx.globalAlpha = al * Math.pow(A.k, 2) * Math.min(1, i / 4);
      ctx.lineWidth = Math.max(0.6, wd * A.s * (0.35 + 0.65 * A.k));
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x + (B.x - A.x) * 0.3, B.y + (B.y - A.y) * 0.3); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}
function sparkles(ctx, t) {
  const RATE = 420, k0 = Math.floor((t - TRAIL) * RATE), k1 = Math.floor(t * RATE);
  for (let k = k0; k <= k1; k++) {
    const tb = k / RATE, age = t - tb, life = TRAIL * (0.35 + 0.65 * rnd(k, 1));
    if (age < 0 || age > life) continue;
    const p = trailPoint(tb, -170 + 300 * rnd(k, 3), -60 - 60 * rnd(k, 4), (rnd(k, 5) - 0.5) * 120); if (!p) continue;
    const x = p.x + p.s * 14 * Math.sin(age * 3 + k), y = p.y + p.s * (12 + 45 * rnd(k, 6)) * age;
    const fade = Math.min(1, age * 8) * Math.pow(1 - age / life, 1.3), tw = 0.6 + 0.4 * Math.sin(age * 14 + k * 1.7);
    star(ctx, x, y, Math.max(1.1, (2.4 + 10 * Math.pow(rnd(k, 7), 2.5)) * p.s * 1.25), fade * tw, rnd(k, 8) < 0.5);
  }
}

// ---------- frame ----------
function frame(ctx, t) {
  ribbon(ctx, t); sparkles(ctx, t);
  const prims = [];
  const sf = frameAt(t, SLEIGH_D); sf.P = add(sf.P, mul(sf.u, sleighBob(t)));
  const sm = sleighModel(t); const sp = []; collect(sp, sf, sm.L);
  {
    const cm = [dot(mul(sf.P, -1), sf.f), dot(mul(sf.P, -1), sf.u), dot(mul(sf.P, -1), sf.r)];
    let zmin = 1e9, zmax = 0; for (const q of sp) if (q.src.tag === 'in') { zmin = Math.min(zmin, q.z); zmax = Math.max(zmax, q.z); }
    for (const q of sp) {
      let near = null;
      if (q.src.tag === 'side') near = cm[2] * q.src.sz > 0;
      else if (q.src.tag === 'hull') near = dot(q.src.out, sub(cm, q.src.mid)) > 0;
      if (near === true) q.z = Math.min(q.z, zmin - 1 - 1 / (1 + q.z));
      else if (near === false) q.z = Math.max(q.z, zmax + 2 - 1 / (1 + q.z));
      prims.push(q);
    }
  }
  const deerFr = [];
  PAIR_D.forEach((d, i) => {
    const row = [];
    for (const z of [-1, 1]) {
      const fr = frameAt(t, d); const ph = i * 1.3 + (z > 0 ? 0 : 0.65);
      fr.P = add(fr.P, add(mul(fr.r, z * PAIR_Z), mul(fr.u, 9 * Math.sin(TAU * (t * 2.1) + ph))));
      collect(prims, fr, reindeer(t, ph)); row.push(fr);
    }
    deerFr.push(row);
  });
  // traces (brown) and reins (red), per side
  for (const zi of [0, 1]) {
    const z = zi ? 1 : -1;
    let prevT = toW(sf, [134, -6, z * 44]), prevR = toW(sf, sm.hands[zi]);
    deerFr.forEach((row, i) => {
      const fr = row[zi];
      line3(prims, prevT, toW(fr, [-30, 2, z * -26]), 1.5, '#6b3f1d', 16);
      line3(prims, prevR, toW(fr, [44, 40, 0]), 1.2, '#c8102e', i ? 8 : 22);
      prevT = toW(fr, [20, 0, z * -27]); prevR = toW(fr, [52, 42, 0]);
    });
  }
  paint(ctx, prims);
}

// Кадр сцены 1920×1080 вписывается в экран по ширине. На узком (телефон) — ближе к верху,
// чтобы сани пролетали по первому экрану, а не в середине пустого места
function fit(vw, vh) {
  const s = Math.min(vw / W, vh / H);
  const ox = (vw - W * s) / 2;
  const free = vh - H * s;
  const oy = vw < vh ? Math.min(free / 2, vh * 0.18) : free / 2;
  return { s, ox, oy };
}

// Запускает полёт на canvas. Возвращает функцию «остановить».
export function flySanta(canvas, onDone) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let raf = 0, t0 = 0, stopped = false;

  const resize = () => {
    const vw = window.innerWidth, vh = window.innerHeight;
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    const { s, ox, oy } = fit(vw, vh);
    return [dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy];
  };
  let m = resize();
  const onResize = () => { m = resize(); };
  window.addEventListener("resize", onResize);

  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const tick = (now) => {
    if (stopped) return;
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    if (t >= DUR) { stop(); onDone?.(); return; }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(...m);
    frame(ctx, t);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return stop;
}
