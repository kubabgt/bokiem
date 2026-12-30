// Gładka zamknięta krzywa przez punkty, podzielona na równe odcinki. Metry, oś y w dół.
/** Punkty krzywej Catmulla-Roma (dośrodkowej, więc bez pętelek) z równym krokiem. */
export function build(p, w, step = 4) {
  const n = p.length, dense = [];
  for (let i = 0; i < n; i++) {
    const q = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]), t = [0]; for (let k = 0; k < 3; k++) t.push(t[k] + Math.max(.01, Math.sqrt(Math.hypot(q[k + 1][0] - q[k][0], q[k + 1][1] - q[k][1]))));
    for (let j = 0; j < 40; j++) { const u = t[1] + (t[2] - t[1]) * j / 40, mix = (a, b, ta, tb) => [0, 1].map(d => (a[d] * (tb - u) + b[d] * (u - ta)) / (tb - ta)), a = mix(q[0], q[1], t[0], t[1]), b = mix(q[1], q[2], t[1], t[2]), c = mix(q[2], q[3], t[2], t[3]); dense.push(mix(mix(a, b, t[0], t[2]), mix(b, c, t[1], t[3]), t[1], t[2])); }
  }
  const M = dense.length, s = [0]; for (let i = 0; i < M; i++) { const a = dense[i], b = dense[(i + 1) % M]; s.push(s[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = s[M], N = Math.max(60, Math.min(1500, Math.round(L / step))), T = { N, L, ds: L / N, w, half: w / 2, x: new Float64Array(N), y: new Float64Array(N), nx: new Float64Array(N), ny: new Float64Array(N), k: new Float64Array(N) };
  for (let i = 0, j = 0; i < N; i++) { const g = i * L / N; while (s[j + 1] < g) j++; const f = (g - s[j]) / (s[j + 1] - s[j]), a = dense[j], b = dense[(j + 1) % M]; T.x[i] = a[0] + (b[0] - a[0]) * f; T.y[i] = a[1] + (b[1] - a[1]) * f; }
  for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = T.x[b] - T.x[a], dy = T.y[b] - T.y[a], l = Math.hypot(dx, dy) || 1; T.nx[i] = -dy / l; T.ny[i] = dx / l; T.k[i] = bend(T.x[a], T.y[a], T.x[i], T.y[i], T.x[b], T.y[b]); }
  T.tight = T.k.reduce((m, k) => Math.max(m, Math.abs(k)), 0) * (T.half + .5) >= 1; return T;
}
/** Krzywizna okręgu przez trzy punkty. Dodatnia oznacza skręt w prawo. */
export function bend(ax, ay, bx, by, cx, cy) { const u = bx - ax, v = by - ay, p = cx - bx, q = cy - by, r = cx - ax, s = cy - ay; return 2 * (u * q - v * p) / Math.max(1e-9, Math.sqrt((u * u + v * v) * (p * p + q * q) * (r * r + s * s))); }
export const at = (T, i, off = 0) => { i = ((i % T.N) + T.N) % T.N; const a = Math.floor(i), b = (a + 1) % T.N, f = i - a, m = k => k[a] + (k[b] - k[a]) * f; return [m(T.x) + m(T.nx) * off, m(T.y) + m(T.ny) * off]; };
/** Miejsce na torze najbliższe punktowi: ułamkowy indeks i odległość od środka (w prawo dodatnia). Z `from` szuka tylko w pobliżu. */
export function locate(T, x, y, from = null, span = 14) {
  let best = 1e18, k = 0; const try1 = i => { i = ((i % T.N) + T.N) % T.N; const d = (x - T.x[i]) ** 2 + (y - T.y[i]) ** 2; if (d < best) { best = d; k = i; } };
  if (from === null) for (let i = 0; i < T.N; i++) try1(i); else for (let i = -span; i <= span; i++) try1(Math.round(from) + i);
  const tx = T.ny[k], ty = -T.nx[k], f = Math.max(-.5, Math.min(.5, ((x - T.x[k]) * tx + (y - T.y[k]) * ty) / T.ds)); const i = (k + f + T.N) % T.N, [cx, cy] = at(T, i); return { i, off: (x - cx) * T.nx[k] + (y - cy) * T.ny[k] };
}
