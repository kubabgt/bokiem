// Auta, które naprawdę jeżdżą w drifcie. Wszystkie mają napęd na tył. Masa, rozstaw osi, biegi i obroty są bliskie seryjnym, a moc jest jak po typowym tuningu do driftu.
// wf: ile masy stoi na przodzie, power: obroty mocy maksymalnej, turbo: jaka część momentu czeka na doładowanie.
export const CARS = [
  { id: 'e36', name: 'BMW E36', hp: 330, m: 1390, wf: .51, wb: 2.70, tr: 1.48, cg: .48, red: 7400, power: 6900, gears: [4.23, 2.51, 1.67, 1.23, 1], final: 3.23, cyl: 6, about: 'Klasyk na start, wybacza błędy' },
  { id: 'e46', name: 'BMW E46', hp: 380, m: 1480, wf: .51, wb: 2.73, tr: 1.52, cg: .48, red: 8000, power: 7700, gears: [4.23, 2.53, 1.67, 1.23, 1], final: 3.62, cyl: 6, about: 'Wysokie obroty i dużo skrętu' },
  { id: 's15', name: 'Nissan Silvia S15', hp: 400, m: 1250, wf: .55, wb: 2.525, tr: 1.49, cg: .46, red: 7600, power: 6900, turbo: .45, gears: [3.63, 2.20, 1.54, 1.21, 1], final: 3.69, cyl: 4, about: 'Lekka i szybka w przerzutach' },
  { id: 'ae86', name: 'Toyota AE86', hp: 175, m: 930, wf: .53, wb: 2.40, tr: 1.37, cg: .47, red: 8200, power: 7700, gears: [3.59, 2.02, 1.38, 1, .86], final: 4.78, cyl: 4, mu: .9, about: 'Mało mocy, trzeba pilnować rozpędu' },
  { id: 'rx7', name: 'Mazda RX-7 FD', hp: 420, m: 1260, wf: .50, wb: 2.425, tr: 1.49, cg: .43, red: 8300, power: 7200, turbo: .5, gears: [3.48, 2.02, 1.39, 1, .72], final: 4.10, cyl: 4, about: 'Niska, zwinna, silnik Wankla' },
  { id: 'z33', name: 'Nissan 350Z', hp: 340, m: 1460, wf: .53, wb: 2.65, tr: 1.55, cg: .46, red: 7200, power: 6600, gears: [3.79, 2.32, 1.62, 1.27, 1], final: 3.54, cyl: 6, about: 'Stabilna, mocny dół' },
  { id: 'r34', name: 'Nissan Skyline R34', hp: 480, m: 1430, wf: .55, wb: 2.665, tr: 1.52, cg: .48, red: 7800, power: 7000, turbo: .45, gears: [3.32, 1.90, 1.31, 1, .76], final: 4.11, cyl: 6, about: 'GT-T, długi i spokojny poślizg' },
  { id: 'supra', name: 'Toyota Supra A80', hp: 620, m: 1510, wf: .53, wb: 2.55, tr: 1.55, cg: .46, red: 7600, power: 6900, turbo: .55, gears: [3.83, 2.36, 1.69, 1.31, 1], final: 3.13, cyl: 6, about: 'Najmocniejsza, gaz dawkuj ostrożnie' },
];
export const PAINT = ['#cdd1d3', '#101214', '#b80f18', '#1550b4', '#f0b400', '#0f6b3c', '#5b2a9a', '#e8560c'];
export const SMOKE = [['Biały', '#f2f2f2'], ['Czerwony', '#ff4a4a'], ['Niebieski', '#58a8ff'], ['Zielony', '#6fe08a'], ['Fioletowy', '#c58bff']];
export const GARAGE0 = { car: 's15', paint: 3, smoke: 0, wing: 1, help: true, manual: false };
export const spec = g => { const c = CARS.find(q => q.id === g.car) || CARS[0], x = c.power / c.red, k = c.turbo ? .97 - 1.1 * Math.max(0, x - .8) : 1 - .55 * (x - .7), mu = c.mu || 1; return { ...c, body: c.id, turbo: c.turbo || 0, tq: c.hp * 735.5 / (c.power * Math.PI / 30) / k, je: c.cyl === 6 ? .17 : .12, r: c.id === 'ae86' ? .295 : .318, muf: 1.08 * mu, mur: 1.05 * mu, rf: .56, iz: .245 * c.wb * c.wb, brake: 1.05, lock: .96, hold: .50, max: .86, cda: .68, col: PAINT[g.paint] || PAINT[0], help: g.help !== false, manual: !!g.manual }; };
