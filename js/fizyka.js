// Fizyka poślizgu: dwie osie, tylne koło ma własną prędkość obrotową, więc może buksować i blokować się.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), G = 9.81, A = 1.3, B = 1.35, LOCK = .85, grip = x => x < 1 ? 2 * x / (1 + x * x) : Math.max(.9, 2 * x / (1 + x * x));
export const DT = 1 / 240;
export const car0 = (x, y, h) => ({ x, y, h, vx: 0, vy: 0, w: 0, ws: 0, steer: 0, delta: 0, ax: 0, ay: 0, wheel: 0, spin: 0, slip: 0, front: 0, beta: 0, v: 0, hit: 0 });
/** Jeden krok. inp: { gas, brake, hand, steer }. */
export function drive(c, C, inp, dt = DT) {
  const d = inp.steer - c.steer, back = inp.steer * c.steer < 0 || Math.abs(inp.steer) < Math.abs(c.steer); c.steer += clamp(d, -(back ? 7 : 4) * dt, (back ? 7 : 4) * dt);
  const v = Math.hypot(c.vx, c.vy), fwd = Math.max(Math.abs(c.vx), 3), slow = clamp((v - 2.5) / 3.5, 0, 1), beta = v > 2 ? Math.atan2(c.vy, Math.max(.5, c.vx)) : 0, tr = clamp(c.ax * .5 / 2.65, -2.4, 2.4), nf = G * B / (A + B) - tr, nr = G * A / (A + B) + tr;
  // przód: koła same celują w kierunek jazdy (kontra), a gracz dokłada skręt
  const gf = Math.atan2(c.vy + A * c.w, fwd), sliding = clamp((Math.abs(beta) - .1) / .12, 0, 1), reach = .15 + .16 * sliding; c.delta = clamp(slow * (gf + c.steer * reach) + (1 - slow) * c.steer * .6, -LOCK, LOCK);
  const af = gf - c.delta, yf = -C.mu * 1.04 * nf * Math.sign(af) * grip(Math.abs(af) / .13); c.front = Math.abs(af) / .13;
  // tył: poślizg wzdłuż i w poprzek dzieli się jedną przyczepnością
  const rev = inp.brake > .1 && c.vx < .8 && !inp.gas, engine = inp.gas * (C.help && !inp.hand && v < 6 ? 1 - .55 * Math.abs(c.steer) : 1) * Math.min(13, C.p / Math.max(7, c.ws)) * (c.ws > 62 ? 0 : 1), vyr = c.vy - B * c.w, ref = Math.max(v, 4), sx = (c.ws - c.vx) / ref, sy = -vyr / ref, s = Math.hypot(sx, sy), f = C.mu * nr * (s > 1e-6 ? grip(s / .14) / s : 0), xr = f * sx, yr = f * sy;
  const hold = inp.hand ? 26 * Math.sign(c.ws) : 0, stop = (rev ? 0 : inp.brake) * 5 * Math.sign(c.ws), J = .11; let nw = c.ws + (engine - xr - stop - (inp.gas ? 0 : .7) * Math.sign(c.ws)) / J * dt - hold / .2 * dt; if (inp.hand && nw * c.ws <= 0) nw = 0; const lim = c.vx + 15; c.ws = clamp(nw, Math.min(-5, c.vx), Math.max(lim, 6));
  if (!inp.hand && !inp.gas && !inp.brake && Math.abs(c.ws - c.vx) < .4) c.ws = c.vx; const xf = rev ? 0 : -inp.brake * C.mu * nf * .85 * Math.sign(c.vx || 1) * clamp(Math.abs(c.vx) * 2, 0, 1);
  let ax = xr + xf * Math.cos(c.delta) - yf * Math.sin(c.delta) * .55 - .00055 * c.vx * Math.abs(c.vx) - .12 * Math.sign(c.vx) * clamp(Math.abs(c.vx), 0, 1), ay = yr + yf * Math.cos(c.delta); if (rev) { ax = c.vx > -7 ? -4 : 0; c.ws = c.vx; } else if (c.vx < 0 && inp.gas) ax = Math.max(ax, 6);
  let az = (A * yf * Math.cos(c.delta) - B * yr) / C.iz;
  // pomoc: utrzymuje kąt wynikający ze skrętu zamiast pozwolić na bączka
  const loose = clamp((s / .14 - 1) * 1.5, 0, 1) * clamp((v - 5) / 4, 0, 1); if (C.help && loose > 0) { const keep = Math.abs(beta) > .12 && inp.gas > .3 ? Math.sign(beta) * .42 : 0, want = -c.steer * .84 + keep * (1 - Math.abs(c.steer)), side = ay * Math.cos(beta) - ax * Math.sin(beta), fix = Math.abs(beta) > .12 && inp.gas > .3 ? (c.steer * 11 * C.mu / 1.32 - side) * .65 * loose : 0; ax -= fix * Math.sin(beta); ay += fix * Math.cos(beta); const wd = clamp((side + fix) / Math.max(v, 6), -1.4, 1.4) - 2.6 * (want - beta); az += clamp((wd - c.w) * 7, -9, 9) * loose; if (inp.gas > .3 && v < 34) { const k = 2.1 * loose * inp.gas * Math.min(1, Math.abs(beta) * 3); ax += k * Math.cos(beta); ay += k * Math.sin(beta); } }
  else if (Math.abs(beta) > 1.05 && v > 5) az += -c.w * 1.2;
  c.ax += (ax - c.ax) * Math.min(1, dt * 9); c.ay += (ay - c.ay) * Math.min(1, dt * 12); c.vx += (ax + c.vy * c.w) * dt; c.vy += (ay - c.vx * c.w) * dt; c.w += az * dt;
  if (slow < 1) { const w = c.vx * Math.tan(c.delta) / (A + B), k = (1 - slow) * Math.min(1, dt * 18); if (inp.gas < .5 || Math.abs(c.steer) < .3) { c.w += (w - c.w) * k; c.vy += (c.w * B - c.vy) * k; } }
  if (inp.brake && !rev && Math.abs(c.vx) < .15) c.vx = 0; const cs = Math.cos(c.h), sn = Math.sin(c.h); c.x += (cs * c.vx - sn * c.vy) * dt; c.y += (sn * c.vx + cs * c.vy) * dt; c.h += c.w * dt; c.wheel += c.vx * dt; c.spin += c.ws * dt; c.beta = beta; c.v = v; c.slip = v > 1 || Math.abs(c.ws) > 3 ? s / .14 : 0; return c;
}
/** Siatka ścian i słupów, żeby szukać tylko w pobliżu. */
export function grid(walls, posts, cell = 12) {
  const m = new Map(), put = (k, o) => { if (!m.has(k)) m.set(k, { w: [], p: [] }); o.length === 4 ? m.get(k).w.push(o) : m.get(k).p.push(o); };
  for (const w of walls) { const n = Math.ceil(Math.hypot(w[2] - w[0], w[3] - w[1]) / 4), seen = new Set(); for (let i = 0; i <= n; i++) { const x = Math.floor((w[0] + (w[2] - w[0]) * i / n) / cell), y = Math.floor((w[1] + (w[3] - w[1]) * i / n) / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = (x + a) + ',' + (y + b); if (!seen.has(k)) { seen.add(k); put(k, w); } } } }
  for (const p of posts) { const x = Math.floor(p[0] / cell), y = Math.floor(p[1] / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) put((x + a) + ',' + (y + b), p); }
  return (x, y) => m.get(Math.floor(x / cell) + ',' + Math.floor(y / cell));
}
const near = (w, x, y) => { const dx = w[2] - w[0], dy = w[3] - w[1], t = clamp(((x - w[0]) * dx + (y - w[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return [w[0] + dx * t, w[1] + dy * t]; };
/** Odpycha auto od przeszkód. Zwraca siłę uderzenia (m/s), 0 gdy nic. */
export function collide(c, find) {
  let hard = 0; for (const o of [1.45, 0, -1.45]) { const cs = Math.cos(c.h), sn = Math.sin(c.h), x = c.x + cs * o, y = c.y + sn * o, q = find(x, y); if (!q) continue;
    const push = (px, py, r) => { const dx = c.x + cs * o - px, dy = c.y + sn * o - py, d = Math.hypot(dx, dy) || 1e-6; if (d >= r) return; const nx = dx / d, ny = dy / d; c.x += nx * (r - d); c.y += ny * (r - d); const wx = cs * c.vx - sn * c.vy, wy = sn * c.vx + cs * c.vy, arm = o * (cs * ny - sn * nx), vn = wx * nx + wy * ny + c.w * arm; if (vn >= 0) return; hard = Math.max(hard, -vn); const j = -vn * 1.25 / (1 + arm * arm / 1.8), k = Math.max(.86, 1 + vn * .012), ux = (wx + nx * j) * k, uy = (wy + ny * j) * k; c.vx = cs * ux + sn * uy; c.vy = -sn * ux + cs * uy; c.w = clamp(c.w + arm * j / 1.8, -3, 3) * .9; };
    for (const w of q.w) push(...near(w, x, y), .88); for (const p of q.p) push(p[0], p[1], .88 + p[2]); }
  return hard;
}
/** Odległość rogu tylnego zderzaka od najbliższej ściany. */
export function tailGap(c, find) { let m = 9; const cs = Math.cos(c.h), sn = Math.sin(c.h); for (const s of [1, -1]) { const x = c.x - cs * 2.15 - sn * s * .85, y = c.y - sn * 2.15 + cs * s * .85, q = find(x, y); if (q) for (const w of q.w) { const p = near(w, x, y); m = Math.min(m, Math.hypot(p[0] - x, p[1] - y)); } } return m; }
