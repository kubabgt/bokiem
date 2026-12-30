// Fizyka auta: cztery koła z własnym dociskiem, opony z poślizgiem łączonym, szpera, silnik ze sprzęgłem i skrzynią.
// Pomoc kierowcy rusza tylko kierownicą i gazem. Nie dokłada autu żadnych sił.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), G = 9.81, PEAK = .125, SLIDE = .84;
/** Siła opony względem maksimum: rośnie do poślizgu 1, potem spada do tarcia ślizgowego. */
export const tyre = r => { const q = 2 * r / (1 + r * r); return r < 1 ? q : SLIDE + (1 - SLIDE) * q; };
const inverse = f => { f = Math.min(.995, Math.abs(f)); return f < 1e-4 ? 0 : (1 - Math.sqrt(1 - f * f)) / f; };
export const DT = 1 / 240;
export const car0 = (x, y, h) => ({ x, y, h, vx: 0, vy: 0, w: 0, ws: 0, steer: 0, delta: 0, gas: 0, ax: 0, ay: 0, axv: 0, ayv: 0, wheel: 0, spin: 0, slip: 0, front: 0, beta: 0, v: 0, we: 95, rpm: 900, gear: 1, shift: 0, wait: 0, boost: 0, cut: 0, clutch: 1, lat: 0, fr: 0 });
/** Moment silnika przy danych obrotach, z turbo i odcięciem, w Nm. */
export function torque(C, rpm, gas, boost = 1) {
  const x = rpm / C.red, full = C.turbo ? (x < .35 ? .55 + 1.2 * x : x < .8 ? .97 + .03 * Math.sin((x - .35) / .45 * Math.PI) : .97 - 1.1 * (x - .8)) : (x < .7 ? .66 + .34 * Math.sin(x / .7 * Math.PI / 2) : 1 - .55 * (x - .7)), on = C.tq * Math.max(0, full) * (C.turbo ? 1 - C.turbo * (1 - boost) : 1);
  return gas * on - (1 - gas) * C.tq * (.05 + .13 * x) * (rpm > 950 ? 1 : 0);
}
const ratio = (C, g) => (g < 0 ? -C.gears[0] : C.gears[g - 1]) * C.final;
/** Jeden krok. inp: { gas, brake, hand, steer, clutch, up, down }. */
export function drive(c, C, inp, dt = DT) {
  const v = Math.hypot(c.vx, c.vy), a = C.wb * (1 - C.wf), b = C.wb * C.wf, slow = clamp((v - 2) / 4, 0, 1), beta = v > 2 && !(c.gear < 0 && c.vx < 0) ? Math.atan2(c.vy, c.vx) : 0, m = C.m;
  const back = c.vx < .6 && inp.brake > .1 && !inp.gas, was = c.gear; if (back) c.gear = -1; else if (c.gear < 0 && (inp.gas > 0 || !inp.brake)) c.gear = 1; if (was !== c.gear) c.shift = .1;
  // ---------- docisk kół: przechył i nurkowanie nadwozia przychodzą z opóźnieniem ----------
  const tx = m * c.ax * C.cg / C.wb, ty = m * c.ay * C.cg / C.tr, N = [[1, -1], [1, 1], [0, -1], [0, 1]].map(([f, s]) => Math.max(0, (f ? m * G * C.wf - tx : m * G * (1 - C.wf) + tx) / 2 - s * ty * (f ? C.rf : 1 - C.rf))), mu = (base, n, n0) => base * (1 - .11 * clamp(n / n0 - 1, -1, 1.5));
  // ---------- kierownica ----------
  const rate = (inp.steer * c.steer < 0 || Math.abs(inp.steer) < Math.abs(c.steer) ? 6.5 : 4.2) * dt; c.steer += clamp(inp.steer - c.steer, -rate, rate);
  const gf = v > .5 ? Math.atan2(c.vy + a * c.w, Math.max(Math.abs(c.vx), 1.5)) : 0, nf = N[0] + N[1], nr = N[2] + N[3], muF = mu(C.muf, nf / 2, m * G * C.wf / 2); let gas = inp.gas;
  // Koła na wyprzedzeniu sworznia same ustawiają się w stronę jazdy, więc puszczona kierownica kontruje. Kierowca dokłada resztę.
  const reach = .13 + .22 * clamp((Math.abs(beta) - .12) / .2, 0, 1) * (C.help ? 0 : 1); let aim = slow * (gf + c.steer * reach) + (1 - slow) * c.steer * .62, fast = 5.5;
  const loose = clamp((Math.abs(beta) - .10) / .10, 0, 1) * clamp((v - 4) / 3, 0, 1) * (c.vx > 0 ? 1 : 0);
  if (C.help && loose > 0) { // doświadczony kierowca: dobiera skręt kół tak, żeby kąt auta był taki, jakiego chce gracz
    const d = beta < 0 ? 1 : -1, s = c.steer * d, hold = inp.gas > .25 || inp.hand, want = hold ? -d * (s >= 0 ? C.hold + (C.max - C.hold) * s : C.hold + (C.hold + .35) * s) : -c.steer * .12, wd = c.lat / Math.max(v, 5) + 3.4 * (beta - want), need = (C.iz * m * clamp((wd - c.w) * 9, -14, 14) + b * c.fr) / a, al = Math.sign(need) * inverse(need / Math.max(1, muF * nf)) * PEAK;
    aim += (gf + Math.atan(al) - aim) * loose; fast = 9; const over = Math.abs(beta) - Math.max(.3, Math.abs(want)); if (hold && over > .06) gas *= clamp(1 - 2.4 * (over - .06), .25, 1);
  }
  const soft = C.help && loose < .3 && !inp.hand && Math.abs(c.steer) < .5 ? clamp(1 - (c.ws - c.vx - .5 - .13 * v) * .55, .1, 1) : 1; // na wprost nie ma sensu palić gumy
  c.delta += clamp(clamp(aim, -C.lock, C.lock) - c.delta, -fast * dt, fast * dt); c.gas += clamp(gas - c.gas, -9 * dt, 6 * dt); if (gas === 0 && c.gas < .02) c.gas = 0;
  // ---------- silnik, sprzęgło i skrzynia ----------
  const R = ratio(C, c.gear), wg = c.ws / C.r * R, idle = 95, red = C.red * Math.PI / 30, thr = back ? (c.vx > -8 ? Math.min(.5, inp.brake) : 0) : c.gas * soft; c.rpm = c.we * 30 / Math.PI; c.cut = c.we > red ? .05 : Math.max(0, c.cut - dt);
  const spool = C.turbo ? clamp((c.rpm / C.red - .28) / .28, 0, 1) * thr : 1; c.boost += (spool - c.boost) * Math.min(1, dt * (spool > c.boost ? 2.6 : 5)); let te = c.cut > 0 ? torque(C, c.rpm, 0) : torque(C, c.rpm, thr, c.boost); if (c.we < idle) te += (idle - c.we) * 6;
  c.shift = Math.max(0, c.shift - dt); c.wait = Math.max(0, c.wait - dt); const open = c.shift > 0 || inp.hand || inp.clutch; c.clutch = open ? 0 : Math.min(1, c.clutch + dt * 14);
  let cap = c.clutch * C.tq * 2.3; const Je = C.je; if (Math.abs(wg) < 260 && !open) { const goal = idle + thr * red * .5; cap = Math.min(cap, Math.max(0, te + Je * 14 * (c.we - goal) + (thr > 0 ? 0 : -9))); if (thr < .02 && Math.abs(wg) < 110) cap = 0; }
  const Jw = 2.6, tc = clamp((c.we - wg) / (dt * (1 / Je + R * R / Jw)) + te * .5, -cap, cap); c.we = Math.max(20, c.we + (te - tc) / Je * dt);
  if (!C.manual) { const vr = Math.abs(c.vx) / C.r * R / red, x = c.we / red, up = ratio(C, Math.min(C.gears.length, c.gear + 1)) / R, sl = loose > .3; if (c.gear > 0 && !c.wait && !open) { if (c.gear < C.gears.length && x > .965 && (!sl ? vr * up > .16 : vr * up > .30)) { c.gear++; c.shift = .13; c.wait = .7; } else if (c.gear > 1 && x < (sl ? .50 : .42) && Math.max(vr, x) * ratio(C, c.gear - 1) / R < .86) { c.gear--; c.shift = .13; c.wait = .5; } } }
  else if (c.gear > 0 && !c.wait) { if (inp.up && c.gear < C.gears.length) { c.gear++; c.shift = .13; c.wait = .2; } else if (inp.down && c.gear > 1 && wg * ratio(C, c.gear - 1) / R < red * 1.12) { c.gear--; c.shift = .13; c.wait = .2; } }
  // ---------- opony ----------
  let fx = 0, fy = 0, mz = 0, roll = 0, grip = 0, rs = 0, fr = 0; const brk = back ? 0 : inp.brake, half = C.tr / 2, cd = Math.cos(c.delta), sd = Math.sin(c.delta);
  for (let i = 0; i < 2; i++) { const y = i ? half : -half, n = N[i], q = mu(C.muf, n, m * G * C.wf / 2) * n, px = c.vx - c.w * y, py = c.vy + c.w * a, lx = px * cd + py * sd, ly = -px * sd + py * cd, r = Math.abs(ly) / Math.max(Math.abs(lx), 2.5) / PEAK, bx = -Math.sign(lx) * Math.min(Math.abs(lx) * 4, 1) * Math.min(q * .86, brk * C.brake * m * G * .62 / 2), f = -Math.sign(ly) * tyre(r) * Math.sqrt(Math.max(.05, 1 - (bx / Math.max(q, 1)) ** 2)) * q, X = bx * cd - f * sd, Y = bx * sd + f * cd; fx += X; fy += Y; mz += a * Y - y * X; c.front = r; }
  for (let i = 0; i < 2; i++) { const y = i ? half : -half, n = N[2 + i], q = mu(C.mur, n, m * G * (1 - C.wf) / 2) * n, px = c.vx - c.w * y, py = c.vy - c.w * b, den = Math.max(Math.abs(px), 2.5), sx = (c.ws - px) / den, sy = -py / den, s = Math.hypot(sx, sy) || 1e-6, r = s / PEAK, f = tyre(r) * q / s, X = f * sx, Y = f * sy; fx += X; fy += Y; fr += Y; mz += -b * Y - y * X; roll += X; grip += f / den; rs += r / 2; }
  // oba tylne koła kręcą się razem, bo auta do driftu mają zespawany dyfer albo mocną szperę
  const M = Jw / (C.r * C.r), park = inp.hand ? 1.35 * m * G * (1 - C.wf) : brk * C.brake * m * G * .38, drv = tc * R / C.r * (tc * R * c.ws > 0 ? .88 : 1); let ws = c.ws + (drv - roll) * dt / (M + grip * dt); const hold = park * dt / (M + grip * dt); ws = Math.abs(ws) <= hold ? 0 : ws - Math.sign(ws) * hold; c.ws = ws;
  // ---------- ruch nadwozia ----------
  const air = .5 * 1.2 * C.cda; fx -= air * c.vx * v + m * .13 * clamp(c.vx * 2, -1, 1); fy -= air * 1.6 * c.vy * v; const ax = fx / m, ay = fy / m; c.fr = fr; c.lat = ay * Math.cos(beta) - ax * Math.sin(beta);
  c.axv += ((ax - c.ax) * 130 - 14 * c.axv) * dt; c.ax += c.axv * dt; c.ayv += ((ay - c.ay) * 130 - 14 * c.ayv) * dt; c.ay += c.ayv * dt;
  const ow = c.w; c.vx += (ax + c.vy * ow) * dt; c.vy += (ay - c.vx * ow) * dt; c.w += mz / (C.iz * m) * dt; if (v < 1.2 && !c.gas && !back) { const k = 1 - dt * 6; c.vx *= k; c.vy *= k; c.w *= k; }
  const cs = Math.cos(c.h), sn = Math.sin(c.h); c.x += (cs * c.vx - sn * c.vy) * dt; c.y += (sn * c.vx + cs * c.vy) * dt; c.h += c.w * dt; c.wheel += c.vx * dt; c.spin += c.ws * dt; c.beta = beta; c.v = v; c.slip = v > 1 || Math.abs(c.ws) > 3 ? rs : 0; return c;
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
