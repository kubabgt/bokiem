// Trasy: ściany, słupy, kontenery i punkty kontrolne. Czysta geometria, bez rysowania.
import { build, at, locate } from './tor.js';
const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0) >>> 0) / 4294967296;
export const MAPS = [
  { id: 'plac', name: 'Plac', about: 'Otwarta przestrzeń, 90 sekund', kind: 'plac', time: 90, medals: [8000, 30000, 80000] },
  { id: 'port', name: 'Port', about: 'Jedno okrążenie między kontenerami', kind: 'loop', w: 18, gap: 1, medals: [8000, 30000, 100000], p: [[60, 250], [50, 130], [90, 50], [170, 35], [225, 80], [230, 160], [280, 205], [345, 180], [360, 100], [420, 45], [500, 60], [530, 140], [500, 220], [430, 262], [395, 325], [330, 372], [240, 350], [180, 300], [120, 310]] },
  { id: 'przelecz', name: 'Przełęcz', about: 'Długa górska droga przy barierach', kind: 'loop', w: 15.5, gap: 1, medals: [10000, 45000, 120000], p: [[80, 480], [50, 370], [90, 280], [180, 250], [230, 180], [200, 95], [260, 35], [350, 50], [390, 130], [460, 180], [550, 150], [600, 70], [690, 50], [760, 110], [745, 205], [670, 265], [660, 345], [730, 410], [720, 500], [630, 545], [540, 510], [480, 440], [390, 430], [340, 500], [250, 550], [150, 540]] },
];
const box = (x, y, a, l, w) => { const c = Math.cos(a), s = Math.sin(a), q = [[-l, -w], [l, -w], [l, w], [-l, w]].map(([u, v]) => [x + u * c / 2 - v * s / 2, y + u * s / 2 + v * c / 2]); return q.map((p, i) => [...p, ...q[(i + 1) % 4]]); };
/** Zwraca wszystko, czego potrzebuje fizyka, punktacja i rysowanie. */
export function load(id) {
  const m = MAPS.find(q => q.id === id) || MAPS[0], r = rng(m.id.length * 97 + 5), M = { ...m, walls: [], posts: [], boxes: [], lamps: [], cones: [], clips: [], trees: [], rails: [] };
  if (m.kind === 'plac') {
    const W = 92, H = 62, ring = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); ring.push([Math.sign(c) * Math.abs(c) ** .35 * W, Math.sign(s) * Math.abs(s) ** .35 * H]); } M.rails = [ring]; ring.forEach((p, i) => M.walls.push([...p, ...ring[(i + 1) % 40]])); M.area = [W, H];
    for (const [x, y, a, n] of [[-44, -6, .5, 2], [38, 16, -.35, 2], [6, -30, 0, 1]]) { M.walls.push(...box(x, y, a, 12.2, 2.5)); M.boxes.push({ x, y, a, z: 0, c: r() }); if (n > 1) M.boxes.push({ x, y, a: a + .06, z: 1, c: r() }); }
    for (const [x, y] of [[-12, 14], [12, 14], [-68, 34], [68, -34], [62, 40], [-66, -38]]) { M.posts.push([x, y, .35]); M.lamps.push({ x, y, a: r() * 6 }); }
    for (const [x, y] of [[-44, -12], [-44, 1], [38, 9.5], [38, 22.5], [6, -24.5], [-12, 18.5], [12, 18.5], [0, 14]]) M.clips.push({ x, y, r: 5.5, again: 7 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; M.cones.push([-20 + 5 * Math.cos(a) + 60, -34 + 5 * Math.sin(a)]); } for (let i = 0; i < 6; i++) M.cones.push([-34 + i * 11, 40]); M.start = { x: -70, y: -8, h: .1 };
    for (let i = 0; i < 26; i++) { const s = r() < .5 ? -1 : 1, t = r() < .5; M.boxes.push({ x: t ? s * (W + 9 + r() * 12) : (r() - .5) * 190, y: t ? (r() - .5) * 120 : s * (H + 8 + r() * 12), a: (r() < .5 ? 0 : 1.5708) + (r() - .5) * .1, z: 0, c: r() }); } return M;
  }
  const T = M.T = build(m.p, m.w, 3), off = T.half + m.gap; for (const s of [-1, 1]) { const line = []; for (let i = 0; i < T.N; i++) { const p = at(T, i, s * off); let ok = true; for (let j = 0; j < T.N && ok; j++) if ((p[0] - T.x[j]) ** 2 + (p[1] - T.y[j]) ** 2 < (off - .35) ** 2) ok = false; if (ok) line.push(p); } M.rails.push(line); line.forEach((p, i) => M.walls.push([...p, ...line[(i + 1) % line.length]])); }
  // punkty kontrolne przy wierzchołkach zakrętów
  const S = i => { let q = 0; for (let j = -5; j <= 5; j++) q += T.k[(i + j + T.N) % T.N]; return q / 11; }; for (let i = 0; i < T.N; i++) { const k = S(i); if (Math.abs(k) < .013) continue; let top = true; for (let j = -9; j <= 9; j++) if (Math.abs(S((i + j + T.N) % T.N)) > Math.abs(k)) top = false; if (!top) continue; const s = Math.sign(k), p = at(T, i, s * (T.half - 3)); M.clips.push({ x: p[0], y: p[1], r: 4.6, i, again: 99 }); M.cones.push(at(T, i - 1.2, s * (T.half + .3)), at(T, i + 1.2, s * (T.half + .3))); }
  const free = (x, y, d) => { for (let j = 0; j < T.N; j++) if ((x - T.x[j]) ** 2 + (y - T.y[j]) ** 2 < d * d) return false; return true; };
  for (let i = 0, s = 1; i < T.N; i += Math.round(33 / T.ds)) { s = -s; const [x, y] = at(T, i, s * (off + .8)); if (free(x, y, off + .4)) M.lamps.push({ x, y, a: Math.atan2(-s * T.ny[i], -s * T.nx[i]), arm: true }); }
  if (m.id === 'port') { for (let i = 0; i < T.N; i += 5) for (const s of [-1, 1]) { if (r() < .25) continue; const d = off + 3.4 + (r() < .35 ? 3.4 : 0), [x, y] = at(T, i, s * d); if (!free(x, y, off + 2.6)) continue; const a = Math.atan2(-T.nx[i], T.ny[i]), n = 1 + Math.floor(r() * 3); if (M.boxes.some(b => Math.hypot(b.x - x, b.y - y) < (Math.abs(Math.sin(b.a - a)) > .3 ? 9 : 12.4))) continue; for (let z = 0; z < n; z++) M.boxes.push({ x, y, a: a + (z ? (r() - .5) * .04 : 0), z, c: r() }); } M.cranes = [[-40, 300, .3], [600, 330, 1.2], [290, 480, 0]]; }
  else { const x0 = Math.min(...T.x) - 90, x1 = Math.max(...T.x) + 90, y0 = Math.min(...T.y) - 90, y1 = Math.max(...T.y) + 90; for (let k = 0; k < 1500 && M.trees.length < 800; k++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); if (free(x, y, off + 3.5)) M.trees.push([x, y, .7 + r() * .9, r()]); } }
  M.start = { x: T.x[0], y: T.y[0], h: Math.atan2(-T.nx[0], T.ny[0]) }; return M;
}
export const progress = (T, c, from) => locate(T, c.x, c.y, from, 8);
