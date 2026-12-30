// Wszystkie auta mają napęd na tył, mocne silniki i duży skręt kół. Tak buduje się auta do driftu.
export const CARS = [
  { id: 'e46', name: 'BMW E46', body: 'e46', hp: 340, m: 1420, grip: 1, about: 'Równe we wszystkim' },
  { id: 'golf', name: 'Golf IV', body: 'golf', hp: 270, m: 1210, grip: .96, about: 'Lekki, szybko się przerzuca' },
  { id: 'stilo', name: 'Fiat Stilo', body: 'stilo', hp: 250, m: 1230, grip: .92, about: 'Śliski, łatwo zrywa tył' },
  { id: 'a159', name: 'Alfa 159', body: 'a159', hp: 390, m: 1580, grip: 1.04, about: 'Ciężka i stabilna' },
  { id: 'e60', name: 'BMW E60', body: 'e60', hp: 440, m: 1640, grip: 1.03, about: 'Najmocniejsze, długi poślizg' },
];
export const PAINT = ['#d9dde0', '#101214', '#c2161e', '#1657b8', '#e8b400', '#1d7a46', '#6a2fa0', '#e8590c'];
export const SMOKE = [['Biały', '#f2f2f2'], ['Czerwony', '#ff4a4a'], ['Niebieski', '#58a8ff'], ['Zielony', '#6fe08a'], ['Fioletowy', '#c58bff']];
export const GARAGE0 = { car: 'e46', paint: 3, smoke: 0, wing: 1, help: true };
export const spec = g => { const c = CARS.find(q => q.id === g.car) || CARS[0]; return { ...c, p: c.hp * 735.5 * .86 / c.m, mu: 1.32 * c.grip, iz: 1.5 + (c.m - 1200) / 1100, col: PAINT[g.paint] || PAINT[0], help: g.help !== false }; };
