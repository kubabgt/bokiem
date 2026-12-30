// Punktacja: kąt razy prędkość, mnożnik rośnie z łańcuchem, uderzenie w ścianę kasuje to, co niezapisane.
import { tailGap } from './fizyka.js';
export const MEDAL = ['brąz', 'srebro', 'złoto'];
export const medal = (total, m) => { let k = -1; m.medals.forEach((v, i) => { if (total >= v) k = i; }); return k; };
export function judge(M, find) {
  const s = { total: 0, chain: 0, mult: 1, angle: 0, best: 0, bestAngle: 0, crashes: 0, clips: 0, time: 0, news: [] }; let idle = 0, side = 0, sideT = 0, run = 0, wall = 0, flips = 0, scrape = -9; const last = M.clips.map(() => -1e9); const say = (text, pts = 0) => { s.news.push({ text, pts }); if (pts) { s.chain += pts; } };
  s.bank = () => { const p = Math.round(s.chain * s.mult); if (p > 0) { s.total += p; s.best = Math.max(s.best, p); if (p >= 300) s.news.push({ text: 'Zapisane', pts: p, bank: true }); } s.chain = 0; s.mult = 1; run = 0; flips = 0; };
  s.tick = (c, dt, hit) => {
    s.time += dt; const a = Math.abs(c.beta) * 57.3, on = c.v > 6 && a > 11 && a < 100; s.angle = on ? a : 0;
    if (hit > 1.4 && hit <= 4.5) { if (s.chain > 0 && s.time - scrape > .6) { scrape = s.time; s.chain /= 2; s.mult = Math.min(8, 1 + Math.floor(s.chain / 700)); s.news.push({ text: 'Otarcie, połowa łańcucha', bad: true }); } }
    if (hit > 4.5) { s.crashes++; if (s.chain > 0) s.news.push({ text: 'Uderzenie, punkty przepadły', bad: true }); s.chain = 0; s.mult = 1; run = 0; flips = 0; idle = 9; return s; }
    if (a >= 100 && c.v > 6 && s.chain > 0) { s.news.push({ text: 'Obrót, punkty przepadły', bad: true }); s.chain = 0; s.mult = 1; run = 0; idle = 9; return s; }
    if (on) { idle = 0; run += dt; s.bestAngle = Math.max(s.bestAngle, a); s.chain += c.v * Math.min(a, 60) / 30 * 7 * dt; const q = Math.sign(c.beta); if (q !== side) { if (side && s.time - sideT < 1.6 && run > .8) { flips++; say(flips > 1 ? `Przerzut ×${flips}` : 'Przerzut', 150 * Math.min(4, flips)); } side = q; } sideT = s.time;
      const g = tailGap(c, find); if (g < 1.1) { wall += dt; if (wall > .28) { wall = -.9; say(g < .45 ? 'Na centymetry' : 'Przy ścianie', g < .45 ? 350 : 180); } } else wall = Math.max(0, wall - dt); const cs = Math.cos(c.h), sn = Math.sin(c.h);
      M.clips.forEach((k, i) => { if (s.time - last[i] < k.again) return; for (const o of [1.7, -1.7]) if (Math.hypot(c.x + cs * o - k.x, c.y + sn * o - k.y) < k.r) { last[i] = s.time; s.clips++; say('Punkt zaliczony', 300); break; } });
      s.mult = Math.min(8, 1 + Math.floor(s.chain / 700)); } else if (s.chain > 0) { idle += dt; if (idle > 1.3) s.bank(); }
    return s; };
  s.lit = i => s.time - last[i] >= M.clips[i].again; return s;
}
