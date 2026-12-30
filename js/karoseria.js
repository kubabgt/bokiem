// Nadwozia: bryła powstaje z przekrojów wzdłuż auta, a szyby, lampy i szczeliny są rysowane na niej. Wymiary w metrach.
// x liczone od przodu, y od ziemi, z od środka w bok. hood, tail i cab to linia auta oglądana z boku.
const LAMP = (poly, discs = [], base = '#59636b') => ({ poly, discs, base });
export const BODY = {
  e36: { L: 4.433, W: 1.74, wb: 2.70, fo: .75, r: .315, belt: .865, nose: .10, back: .06, slim: .10, flare: .035, lean: .44,
    hood: [[0, .46], [.02, .59], [.06, .665], [.3, .735], [.8, .82], [1.38, .875]], tail: [[3.78, .925], [4.25, .94], [4.37, .915], [4.41, .78], [4.433, .58]], cab: [[1.34, .86], [1.70, 1.08], [2.08, 1.27], [2.4, 1.325], [2.75, 1.33], [3.1, 1.285], [3.45, 1.15], [3.92, .92]], glass: [1.44, 3.62], pil: 2.66, door: [1.62, 2.80], rim: ['cross', '#b9bec2'],
    front: { lamp: LAMP([[.27, .66], [.76, .665], [.77, .55], [.28, .54]], [[.38, .602, .05], [.59, .605, .05]]), amber: [[.775, .665], [.86, .65], [.86, .555], [.78, .55]], kidney: [.02, .20, .665, .555], mouth: [[-.56, .43], [.56, .43], [.50, .27], [-.50, .27]], fog: [.70, .35, .05] }, rear: { lamp: [[.44, .80], [.86, .80], [.86, .62], [.44, .62]], strip: [.71, .62], plate: .70 } },
  e46: { L: 4.488, W: 1.79, wb: 2.73, fo: .76, r: .322, belt: .885, nose: .14, back: .09, slim: .13, flare: .06, lean: .46,
    hood: [[0, .44], [.02, .58], [.07, .67], [.3, .755], [.8, .845], [1.36, .895]], tail: [[3.8, .945], [4.28, .965], [4.41, .94], [4.46, .79], [4.488, .57]], cab: [[1.32, .88], [1.70, 1.10], [2.08, 1.285], [2.4, 1.34], [2.75, 1.345], [3.12, 1.295], [3.48, 1.16], [3.96, .94]], glass: [1.42, 3.66], pil: 2.70, door: [1.62, 2.84], rim: ['split5', '#6f757a'],
    front: { lamp: LAMP([[.25, .67], [.55, .695], [.84, .70], [.86, .60], [.68, .555], [.57, .575], [.42, .54], [.27, .56]], [[.39, .615, .052], [.59, .625, .052]]), kidney: [.02, .205, .69, .56], mouth: [[-.62, .43], [.62, .43], [.54, .23], [-.54, .23]], ducts: [[.68, .42], [.86, .40], [.84, .27], [.70, .26]], power: 1 }, vents: 'gill', rear: { lamp: [[.46, .84], [.86, .845], [.86, .68], [.60, .66], [.46, .70]], strip: [.755, .70], plate: .74, quad: 1 } },
  s15: { L: 4.445, W: 1.76, wb: 2.525, fo: .93, r: .318, belt: .825, nose: .20, back: .10, slim: .13, flare: .05, lean: .46,
    hood: [[0, .40], [.03, .52], [.10, .61], [.4, .705], [.9, .785], [1.45, .835]], tail: [[3.7, .885], [4.2, .91], [4.35, .895], [4.41, .75], [4.445, .54]], cab: [[1.42, .82], [1.78, 1.01], [2.16, 1.185], [2.5, 1.245], [2.8, 1.25], [3.15, 1.205], [3.5, 1.075], [3.92, .885]], glass: [1.50, 3.62], pil: 2.76, door: [1.68, 2.90], rim: ['six', '#8a6a3a'],
    front: { lamp: LAMP([[.36, .565], [.44, .63], [.62, .69], [.86, .735], [.87, .66], [.76, .58], [.50, .535]], [[.53, .595, .042], [.69, .64, .047]]), slit: [-.30, .30, .595, .565], mouth: [[-.52, .46], [.52, .46], [.58, .26], [-.58, .26]], ducts: [[.68, .43], [.85, .45], [.86, .30], [.72, .26]], cooler: 1 }, vents: 'hood', rear: { lamp: [[.42, .81], [.86, .84], [.87, .68], [.52, .66]], discs: [[.57, .745, .055], [.73, .76, .062]], plate: .62 } },
  ae86: { L: 4.205, W: 1.66, wb: 2.40, fo: .78, r: .295, belt: .815, nose: .05, back: .04, slim: .07, flare: .055, lean: .42, bolts: 1,
    hood: [[0, .45], [.02, .56], [.05, .615], [.3, .68], [.7, .75], [1.22, .81]], tail: [[3.55, .85], [3.95, .865], [4.08, .85], [4.15, .73], [4.205, .53]], cab: [[1.18, .80], [1.52, 1.02], [1.85, 1.215], [2.15, 1.28], [2.5, 1.29], [2.85, 1.255], [3.3, 1.12], [3.88, .865]], glass: [1.28, 3.52], pil: 2.50, door: [1.45, 2.62], rim: ['eight', '#26282a'], panda: 1, pop: [.44, .72, .20],
    front: { amber: [[.46, .53], [.80, .53], [.80, .455], [.46, .455]], slit: [-.40, .40, .535, .455], mouth: [[-.48, .37], [.48, .37], [.44, .24], [-.44, .24]], fog: [.64, .33, .055] }, rear: { lamp: [[.38, .74], [.80, .74], [.80, .60], [.38, .60]], strip: [.70, .625], panel: 1, plate: .49 } },
  rx7: { L: 4.285, W: 1.80, wb: 2.425, fo: .93, r: .318, belt: .79, nose: .30, back: .20, slim: .15, flare: .075, lean: .50,
    hood: [[0, .37], [.04, .48], [.14, .56], [.45, .655], [.9, .735], [1.35, .78]], tail: [[3.5, .85], [4.0, .865], [4.17, .835], [4.24, .69], [4.285, .49]], cab: [[1.30, .765], [1.68, .96], [2.06, 1.13], [2.38, 1.185], [2.65, 1.19], [3.0, 1.14], [3.35, 1.025], [3.8, .855]], glass: [1.40, 3.36], pil: 2.58, door: [1.60, 2.74], rim: ['five', '#d3d6d8'], pop: [.42, .74, .42],
    front: { oval: [.40, .475, .30], ducts: [[.56, .43], [.84, .42], [.82, .28], [.60, .27]], amber: [[.58, .515], [.82, .505], [.82, .47], [.58, .475]], cooler: 1 }, vents: 'hood', rear: { bar: [.80, .735, .60], discs: [[.50, .668, .055], [.66, .668, .055]], plate: .47 } },
  z33: { L: 4.31, W: 1.85, wb: 2.65, fo: .80, r: .328, belt: .91, nose: .20, back: .14, slim: .12, flare: .05, lean: .50,
    hood: [[0, .44], [.03, .57], [.10, .665], [.35, .765], [.8, .85], [1.15, .895]], tail: [[3.7, .96], [4.05, .975], [4.19, .94], [4.26, .77], [4.31, .54]], cab: [[1.08, .88], [1.5, 1.085], [1.92, 1.24], [2.25, 1.278], [2.55, 1.275], [2.95, 1.21], [3.4, 1.09], [3.95, .965]], glass: [1.24, 3.20], pil: 2.72, door: [1.55, 2.86], rim: ['five', '#4c5156'],
    front: { lamp: LAMP([[.56, .60], [.60, .70], [.74, .78], [.89, .80], [.90, .68], [.80, .59], [.66, .56]], [[.69, .655, .05], [.80, .70, .045]]), mouth: [[-.46, .56], [.46, .56], [.56, .25], [-.56, .25]], ducts: [[.70, .39], [.86, .40], [.85, .29], [.72, .27]] }, rear: { lamp: [[.62, .87], [.88, .90], [.90, .70], [.72, .64]], plate: .58, twin: 1 } },
  r34: { L: 4.60, W: 1.84, wb: 2.665, fo: .93, r: .33, belt: .885, nose: .09, back: .06, slim: .08, flare: .07, lean: .44,
    hood: [[0, .47], [.02, .60], [.07, .68], [.35, .755], [.85, .83], [1.42, .875]], tail: [[3.85, .945], [4.35, .96], [4.50, .935], [4.56, .80], [4.60, .56]], cab: [[1.38, .87], [1.72, 1.075], [2.08, 1.25], [2.4, 1.315], [2.8, 1.325], [3.2, 1.28], [3.55, 1.16], [4.0, .945]], glass: [1.48, 3.70], pil: 2.76, door: [1.66, 2.90], rim: ['six', '#8a6a3a'],
    front: { lamp: LAMP([[.40, .59], [.42, .665], [.62, .695], [.88, .71], [.88, .60], [.78, .565], [.56, .565]], [[.53, .625, .044], [.70, .64, .05]]), slit: [-.34, .34, .66, .60], mouth: [[-.58, .47], [.58, .47], [.58, .24], [-.58, .24]], ducts: [[.68, .45], [.86, .45], [.86, .29], [.68, .27]], cooler: 1 }, vents: 'hood', rear: { discs: [[.51, .745, .083], [.735, .745, .083]], panel: 1, plate: .56 } },
  supra: { L: 4.515, W: 1.86, wb: 2.55, fo: .93, r: .33, belt: .84, nose: .28, back: .18, slim: .14, flare: .05, lean: .50,
    hood: [[0, .40], [.04, .52], [.13, .615], [.45, .705], [.95, .78], [1.5, .825]], tail: [[3.75, .915], [4.2, .94], [4.37, .915], [4.45, .75], [4.515, .51]], cab: [[1.44, .815], [1.82, 1.0], [2.2, 1.17], [2.52, 1.235], [2.8, 1.24], [3.2, 1.18], [3.6, 1.05], [4.05, .918]], glass: [1.54, 3.60], pil: 2.72, door: [1.72, 2.88], rim: ['five', '#c4c8cb'],
    front: { lamp: LAMP([[.42, .56], [.47, .64], [.62, .70], [.82, .725], [.90, .67], [.86, .585], [.64, .535]], [[.54, .60, .043], [.665, .628, .043], [.785, .655, .043]]), oval: [.30, .47, .27], ducts: [[.44, .45], [.84, .45], [.86, .29], [.42, .25]], cooler: 1 }, rear: { discs: [[.44, .745, .055], [.575, .755, .062], [.72, .765, .068]], pod: [[.36, .82], [.84, .85], [.86, .69], [.38, .67]], plate: .57 } },
};
for (const b of Object.values(BODY)) b.H = Math.max(...b.cab.map(p => p[1]));

/** Gładka krzywa przez punkty, bez przeskoków (Fritsch-Carlson). */
export function curve(p) {
  const n = p.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return x => { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; let i = 0; while (x > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * p[i][1] + (b - 2 * a + t) * h * m[i] + (3 * a - 2 * b) * p[i + 1][1] + (b - a) * h * m[i + 1]; };
}
/** Krzywa przekroju przez punkty [y, z] z dobranym napięciem: 0 daje ostre krawędzie, .5 miękkie. */
const spline = (P, t, k) => { const n = P.length - 1, u = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(u), f = u - i, g = j => P[Math.max(0, Math.min(n, j))], a = f * f, b = a * f; return [0, 1].map(q => { const m0 = (g(i + 1)[q] - g(i - 1)[q]) * k, m1 = (g(i + 2)[q] - g(i)[q]) * k; return (2 * b - 3 * a + 1) * g(i)[q] + (b - 2 * a + f) * m0 + (3 * a - 2 * b) * g(i + 1)[q] + (b - a) * m1; }); };
export const FLOOR = .165;
export function shape(b) {
  const top = curve([...b.hood, ...b.tail]), roof = curve(b.cab), half = b.W / 2, wheels = [b.fo, b.fo + b.wb], pow = (x, n) => Math.max(0, x) ** n;
  const plan = x => half * (1 - b.slim * pow(1 - x / 1.05, 2) - b.slim * .62 * pow(1 - (b.L - x) / 1.0, 2)), arch = x => b.flare * Math.max(...wheels.map((w, i) => Math.exp(-(((x - w) / .40) ** 4)) * (i ? 1.15 : 1)));
  const bow = (x, z) => { const q = (z / half) ** 2; return x + b.nose * q * Math.exp(-x / .55) - b.back * q * Math.exp(-(b.L - x) / .45); };
  const body = (x, t) => { const y1 = top(x), w = plan(x) - .012, f = arch(x), ys = Math.max(.34, y1 - .055 - .035 * Math.min(1, x / .8)), low = FLOOR + .10, mid = low + (ys - low) * .52; const [y, z] = spline([[FLOOR, w * .93 + f * .3], [low, w * .975 + f * .8], [mid, w + f], [ys - .035, w * .985 + f * .55], [ys + (y1 - ys) * .55, w * .90 + f * .2], [y1 - .012, w * .62], [y1, w * .30], [y1, 0]], t, .42); return [bow(x, z), y, Math.max(0, z)]; };
  const c0 = b.cab[0][0], c1 = b.cab.at(-1)[0], peak = b.cab.find(p => p[1] >= b.H - .008)[0];
  const cabin = (x, t) => { const h = Math.max(.002, roof(x) - b.belt + .02), y0 = b.belt - .05, zb = plan(x) * .925, e = Math.min(h * .30, .09), z1 = zb - b.lean * Math.max(0, h - e); const [y, z] = spline([[y0, zb + .006], [b.belt - .02 + Math.min(.02, h * .2), zb], [b.belt - .02 + h - e, z1], [b.belt - .02 + h - e * .30, z1 - e * .75], [b.belt - .02 + h - e * .05, z1 * .55], [b.belt - .02 + h, 0]], t, .40), q = (z / zb) ** 2, fr = pow(1 - (x - c0) / (peak - c0), 1.2), bk = pow(1 - (c1 - x) / (c1 - peak), 2); return [x + .20 * q * fr - .13 * q * bk, y, Math.max(0, z)]; };
  /** Szerokość nadwozia na danej wysokości, dla nadkoli i progów. */
  const sideAt = (x, y) => { let lo = 0, hi = .55; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (body(x, m)[1] < y) lo = m; else hi = m; } return body(x, lo)[2]; };
  return { top, roof, plan, bow, body, cabin, sideAt, c0, c1, peak, wheels };
}
/** Siatka: pozycja, normalna. Przód auta patrzy na +x, środek leży w zerze. */
export function mesh(b) {
  const s = shape(b), pos = [], nor = [], idx = [], mid = b.L / 2;
  const loft = (f, xs, M) => {
    const N = xs.length, g = xs.map(x => Array.from({ length: M + 1 }, (_, j) => { const [u, y, z] = f(x, j / M); return [mid - u, y, z]; }));
    const n = (i, j) => { const a = g[Math.min(N - 1, i + 1)][j], c = g[Math.max(0, i - 1)][j], d = g[i][Math.min(M, j + 1)], e = g[i][Math.max(0, j - 1)], u = a.map((v, k) => v - c[k]), v = d.map((q, k) => q - e[k]), k = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; if (j === M) k[2] = 0; const l = Math.hypot(...k) || 1; return k.map(q => q / l); };
    for (const m of [1, -1]) { const base = pos.length / 3; for (let i = 0; i < N; i++) for (let j = 0; j <= M; j++) { const p = g[i][j]; let q = n(i, j); if (q[1] * (p[1] - .45) + q[2] * p[2] + q[0] * p[0] * .05 < 0) q = q.map(v => -v); pos.push(p[0], p[1], p[2] * m); nor.push(q[0], q[1], q[2] * m); }
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < M; j++) { const a = base + i * (M + 1) + j, c = a + M + 1; idx.push(a, c, a + 1, a + 1, c, c + 1); } }
    return g;
  };
  const xs = []; for (let i = 0; i <= 170; i++) { const u = i / 170; xs.push(b.L * (u - Math.sin(2 * Math.PI * u) / (2 * Math.PI) * .72)); }
  const g = loft(s.body, xs, 42); loft(s.cabin, Array.from({ length: 101 }, (_, i) => s.c0 + (s.c1 - s.c0) * i / 100), 35);
  // zaokrąglone czoło i tył: każdy rząd dzielony w poprzek
  for (const [row, nx, x0, k] of [[g[0], 1, 0, b.nose], [g.at(-1), -1, b.L, b.back]]) { const base = pos.length / 3, S = 24; for (const p of row) for (let i = 0; i <= S; i++) { const z = p[2] * (i / S * 2 - 1), sl = k * 2 * z / (b.W / 2) ** 2, l = Math.hypot(1, sl); pos.push(mid - s.bow(x0, z), p[1], z); nor.push(nx / l, 0, sl / l); } for (let j = 0; j < row.length - 1; j++) for (let i = 0; i < S; i++) { const a = base + j * (S + 1) + i, c = a + S + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); } }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx), shape: s };
}

// ---------- szyby, lampy i szczeliny ----------
export const PX = 480, SIDE_H = 1.6; // piksele na metr
const DARK = '#0b0f13', LINE = '#05070a', LENS = '#dfe8ee', RED = '#a80f12', AMB = '#e07b12', CHR = '#cfd6da', BLACK = '#0c0f12';
export function paint(b, make) {
  const s = shape(b), out = {}, F = b.front, R = b.rear, sheet = (w, h, f) => { const c = make(Math.round(w * PX), Math.round(h * PX)), g = c.getContext('2d'); g.scale(PX, PX); g.lineJoin = 'round'; f(g); return c; }, Y = y => SIDE_H - y;
  const poly = (g, p, fill, r = 0) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.closePath(); g.fillStyle = fill; g.fill(); if (r) { g.strokeStyle = fill; g.lineWidth = r; g.stroke(); } }, box = (g, x, y, w, h, r, f) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }, disc = (g, x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); }, stroke = (g, p, w, c, shut) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); if (shut) g.closePath(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  const range = (a, c, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (c - a) * i / n)), fw = b.fo, rw = b.fo + b.wb;
  out.side = sheet(b.L, SIDE_H, g => {
    const line = (p, w = .007, c = LINE) => stroke(g, p.map(q => [q[0], Y(q[1])]), w, c);
    if (b.panda) { g.beginPath(); g.rect(0, Y(.44), b.L, .4); g.fillStyle = '#15181b'; g.fill(); }
    const win = (a, c) => poly(g, [...range(a, c, 30, x => s.cabin(x, .385)), ...range(c, a, 30, x => s.cabin(x, .215))].map(p => [p[0], Y(p[1])]), DARK, .012), [x0, x1] = b.glass;
    win(x0, b.pil - .03); win(b.pil + .035, x1); line(range(x0 - .04, x1 + .06, 20, x => [s.cabin(x, .2)[0], s.cabin(x, .2)[1] - .006]), .016, BLACK);
    const [d0, d1] = b.door, by = x => s.top(x) - .03; line([[d0 + .03, Math.min(by(d0), b.belt)], [d0, .62], [d0 + .02, .27]]); line([[d1, b.belt - .02], [d1 + .015, .60], [d1 - .06, .27]]); line([[d0 + .02, .27], [d1 - .06, .27]]); box(g, d1 - .21, Y(b.belt - .11), .15, .030, .013, '#15181b'); box(g, d1 - .205, Y(b.belt - .114), .14, .008, .004, 'rgb(207 214 218/.65)');
    line([[.0, .43], [fw - .37, .43]], .008); line([[rw + .37, .43], [b.L, .43]], .008); line([[fw - .30, s.top(fw) - .10], [.10, s.top(.10) - .03]], .006); if (!b.panda) line([[fw + .40, .235], [rw - .40, .235]], .012, 'rgb(5 7 10/.6)'); box(g, rw + .12, Y(b.belt - .06), .15, .13, .02, 'rgb(5 7 10/.28)');
    if (F.lamp) poly(g, [[b.nose * .7, Y(F.lamp.poly[3][1])], [b.nose + .27, Y(F.lamp.poly[3][1] - .005)], [b.nose + .20, Y(F.lamp.poly[3][1] - .075)], [b.nose * .7, Y(F.lamp.poly[4 % F.lamp.poly.length][1] - .02)]], '#6d7880', .01); else box(g, .10, Y(.53), .17, .045, .01, AMB);
    const ry = R.lamp ? R.lamp[1][1] : R.discs ? R.discs[0][1] + .07 : .72; if (R.lamp || R.pod) box(g, b.L - b.back - .10, Y(ry), .2, .10, .015, RED);
    if (b.vents === 'gill') { box(g, fw + .40, Y(.68), .19, .055, .012, BLACK); box(g, fw + .42, Y(.655), .15, .008, 0, CHR); }
  });
  const both = f => { for (const m of [1, -1]) f(m); }, flip = (p, m) => p.map(q => [q[0] * m, Y(q[1])]), W = 2.1, face = f => sheet(W, SIDE_H, g => { g.translate(W / 2, 0); f(g); });
  const plate = (g, y) => { box(g, -.26, Y(y), .52, .11, .008, '#f2f3f0'); box(g, -.26, Y(y), .045, .11, .008, '#1a3fb0'); g.save(); g.translate(.02, Y(y) + .087); g.scale(.001, .001); g.fillStyle = '#101010'; g.font = '700 92px Arial,sans-serif'; g.textAlign = 'center'; g.fillText('BOK 13M', 0, 0, 430); g.restore(); };
  const net = (g, x0, x1, y0, y1) => { g.strokeStyle = '#2c343a'; g.lineWidth = .004; for (let i = x0; i < x1; i += .028) { g.beginPath(); g.moveTo(i, Y(y0)); g.lineTo(i, Y(y1)); g.stroke(); } for (let i = y1; i < y0; i += .028) { g.beginPath(); g.moveTo(x0, Y(i)); g.lineTo(x1, Y(i)); g.stroke(); } };
  const glow = (g, x, y, r) => { disc(g, x, Y(y), r + .008, '#20262a'); disc(g, x, Y(y), r, CHR); disc(g, x, Y(y), r * .80, LENS); };
  out.front = face(g => {
    if (b.panda) { g.fillStyle = '#15181b'; g.fillRect(-1.05, Y(.44), 2.1, .5); }
    if (F.mouth) { poly(g, flip(F.mouth, 1), BLACK, .03); g.save(); g.beginPath(); flip(F.mouth, 1).forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.clip(); const ys = F.mouth.map(p => p[1]), a = Math.max(...ys), c = Math.min(...ys); if (F.cooler) { box(g, -.44, Y(a - .03), .88, a - c - .06, .01, '#8d979e'); for (let i = 0; i < 5; i++) box(g, -.44, Y(a - .045 - i * (a - c - .07) / 5), .88, .010, 0, '#39424a'); } else net(g, -.65, .65, a, c); g.restore(); }
    if (F.oval) { const [hw, y0, y1] = F.oval; box(g, -hw, Y(y0), hw * 2, y0 - y1, .075, BLACK); if (F.cooler) { box(g, -hw + .05, Y(y0 - .035), hw * 2 - .1, y0 - y1 - .07, .02, '#8d979e'); for (let i = 0; i < 3; i++) box(g, -hw + .05, Y(y0 - .05 - i * .035), hw * 2 - .1, .010, 0, '#39424a'); } }
    if (F.slit) { const [x0, x1, y0, y1] = F.slit; box(g, x0, Y(y0), x1 - x0, y0 - y1, .012, BLACK); net(g, x0, x1, y0, y1); }
    both(m => { if (F.ducts) { poly(g, flip(F.ducts, m), BLACK, .02); }
      if (F.lamp) { const p = flip(F.lamp.poly, m); poly(g, p, '#11161a', .022); poly(g, p, F.lamp.base, .004); stroke(g, p, .006, '#98a3aa', true); for (const [x, y, r] of F.lamp.discs) glow(g, m * x, y, r); }
      if (F.amber) poly(g, flip(F.amber, m), AMB, .008); if (F.fog) glow(g, m * F.fog[0], F.fog[1], F.fog[2]);
      if (F.kidney) { const [x0, x1, y0, y1] = F.kidney, l = m > 0 ? x0 : -x1; box(g, l, Y(y0), x1 - x0, y0 - y1, .035, CHR); box(g, l + .012, Y(y0 - .011), x1 - x0 - .024, y0 - y1 - .022, .027, '#0a0d10'); for (let i = 1; i < 6; i++) box(g, l + .012 + i * (x1 - x0 - .024) / 6, Y(y0 - .011), .005, y0 - y1 - .022, 0, '#4d565c'); } });
    stroke(g, [[-1, Y(b.hood[1][1] - .01)], [1, Y(b.hood[1][1] - .01)]], .006, 'rgb(5 7 10/.55)'); if (!F.kidney) disc(g, 0, Y(b.hood[1][1] - .045), .026, CHR); plate(g, F.kidney ? .535 : F.oval ? .36 : F.cooler ? .47 : .44);
  });
  out.rear = face(g => {
    if (b.panda) { g.fillStyle = '#15181b'; g.fillRect(-1.05, Y(.44), 2.1, .5); }
    const lampY = R.lamp ? R.lamp.map(p => p[1]) : R.discs.map(d => d[1]), hi = Math.max(...lampY); if (R.panel) box(g, -.62, Y(R.lamp ? .74 : .82), 1.24, R.lamp ? .14 : .15, .02, '#16191c'); if (R.bar) box(g, -R.bar[0], Y(R.bar[1]), R.bar[0] * 2, R.bar[1] - R.bar[2], .06, '#14171a');
    both(m => { if (R.pod) poly(g, flip(R.pod, m), '#14171a', .02); if (R.lamp) { poly(g, flip(R.lamp, m), '#16080a', .024); poly(g, flip(R.lamp, m), RED, .006); if (R.strip) { const x0 = Math.min(...R.lamp.map(p => p[0])) + .03, x1 = Math.max(...R.lamp.map(p => p[0])) - .03; poly(g, flip([[x0, R.strip[0]], [x1, R.strip[0]], [x1, R.strip[1] + .015], [x0, R.strip[1] + .015]], m), '#d8c2b8'); } }
      for (const [x, y, r] of R.discs || []) { disc(g, m * x, Y(y), r + .012, '#1a0c0d'); disc(g, m * x, Y(y), r, RED); disc(g, m * x, Y(y), r * .45, R.lamp ? '#d8c2b8' : '#6d090c'); } });
    stroke(g, [[-.60, Y(b.belt + .02)], [-.58, Y(hi - .20)], [.58, Y(hi - .20)], [.60, Y(b.belt + .02)]], .007, LINE); plate(g, R.plate); disc(g, 0, Y(Math.min(b.belt - .06, hi + .02)), .028, CHR); box(g, -.60, Y(.27), 1.2, .14, .03, '#0d1013');
  });
  out.top = sheet(b.L, W, g => {
    g.translate(0, W / 2); const area = (a, c, k) => { const p = range(a, c, 24, x => { const q = s.cabin(x, k); return [q[0], q[2]]; }), ends = x => Array.from({ length: 13 }, (_, i) => { const q = s.cabin(x, k + (1 - k) * i / 12); return [q[0], q[2]]; }); const half = [...ends(a).reverse(), ...p, ...ends(c)]; poly(g, [...half, ...half.slice().reverse().map(q => [q[0], -q[1]])], DARK, .008); };
    area(s.c0 + .03, s.peak - .20, .56); const back = b.cab.findLast(p => p[1] > b.H - .06)[0]; area(back + .16, s.c1 - .06, .56);
    const hood = x => s.plan(x) * .80; both(m => { stroke(g, range(.12 + b.nose * .5, s.c0 + .1, 16, x => [x, m * hood(x)]), .008, LINE); stroke(g, range(.30, s.c0 + .02, 10, x => [x, m * (.26 + x * .10)]), .010, 'rgb(5 7 10/.20)'); stroke(g, [[s.c0 - .01, m * .05], [s.c0 + .17, m * .52]], .016, BLACK); }); stroke(g, Array.from({ length: 17 }, (_, i) => { const z = (i / 8 - 1) * hood(s.c0); return [s.c0 - .02 + .19 * (z / hood(s.c0)) ** 2, z]; }), .030, BLACK);
    if (b.vents === 'hood') both(m => { for (let i = 0; i < 4; i++) box(g, .72 + i * .065, m > 0 ? .20 : -.50, .034, .30, .012, BLACK); }); if (F.power) stroke(g, [[.35, 0], [s.c0 - .1, 0]], .20, 'rgb(255 255 255/.05)');
    const tx = s.c1 + .05; both(m => stroke(g, [[tx - .02, m * .60], [b.L - .10, m * .60]], .008, LINE)); stroke(g, [[tx, -.60], [tx, .60]], .008, LINE);
  });
  return out;
}
