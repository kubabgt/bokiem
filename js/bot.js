// Kierowca do testów i do pokazu w menu: jedzie środkiem trasy i wchodzi w poślizg przed zakrętem.
import { at } from './tor.js';
export function bot(c, T, i, top = 24, style = 1) {
  const turn = a => Math.atan2(Math.sin(a), Math.cos(a)), look = 6 + c.v * .55, [x, y] = at(T, i + look / T.ds), e = turn(Math.atan2(y - c.y, x - c.x) - c.h - (c.v > 3 ? c.beta : 0)), path = 2 * Math.sin(e) / Math.max(5, Math.hypot(x - c.x, y - c.y)), near = Math.round(i);
  let goal = top; for (let j = 0; j < 22; j++) { let k = 0; for (let q = 0; q < 6; q++) k += T.k[(near + j + q) % T.N] / 6; goal = Math.min(goal, Math.sqrt(8.8 / Math.max(.004, Math.abs(k)) + 2 * 5.5 * Math.max(0, j - 1) * T.ds)); }
  const steer = Math.max(-1, Math.min(1, path * c.v * c.v / 9 * style)), late = c.v > goal + 1.5, need = Math.abs(path) * c.v * c.v; return { steer, gas: Math.abs(c.beta) > .2 ? (need > 1.6 ? (late ? .4 : 1) : 0) : late ? .1 : c.v < goal ? 1 : .6, brake: late && Math.abs(c.beta) < .35 ? 1 : 0, hand: need > 3.4 && Math.abs(c.beta) < .2 && c.v > 9 };
}
