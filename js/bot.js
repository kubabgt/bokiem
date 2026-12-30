// Kierowca do testów: jedzie środkiem trasy, zarzuca tył ręcznym i prowadzi poślizg tymi samymi klawiszami co gracz.
import { at } from './tor.js';
export function bot(c, T, i, top = 22) {
  const turn = a => Math.atan2(Math.sin(a), Math.cos(a)), look = 5 + c.v * .6, [x, y] = at(T, i + look / T.ds), e = turn(Math.atan2(y - c.y, x - c.x) - c.h - (c.v > 3 ? c.beta : 0)), need = 2 * Math.sin(e) / Math.max(5, Math.hypot(x - c.x, y - c.y)) * c.v * c.v, near = Math.round(i), clamp = v => Math.max(-1, Math.min(1, v));
  let goal = top; for (let j = 0; j < 26; j++) { let k = 0; for (let q = 0; q < 6; q++) k += T.k[(near + j + q) % T.N] / 6; goal = Math.min(goal, Math.sqrt(7.6 / Math.max(.004, Math.abs(k)) + 2 * 5 * Math.max(0, j - 1) * T.ds)); }
  const slide = Math.abs(c.beta) > .2, late = c.v > goal + 1;
  if (slide) { const d = c.beta < 0 ? 1 : -1, want = need * d; return { steer: want < 2 ? -d * .8 : d * clamp((want - 7) * .35), gas: want < 2 ? 0 : c.v > goal + 2 ? .4 : 1, brake: 0, hand: false }; }
  return { steer: clamp(need / 9), gas: late ? 0 : c.v < goal ? 1 : .3, brake: late ? 1 : 0, hand: Math.abs(need) > 4 && c.v > 10 && Math.abs(c.beta) < .16 };
}
