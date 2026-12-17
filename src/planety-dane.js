// Planety gry. orb = [promień orbity, czas obiegu w sekundach, kąt na starcie], r = promień planety. c = cztery tony skały od najciemniejszego, glow = złoże.
export const PLANETY = [
  { id: 'ziemia', name: 'Ziemia', orb: [4.9, 130, 2.75], r: 1.0, text: 'Twoja baza: port kosmiczny, laboratorium, magazyn i rynek.', surowce: 'ropa', tilt: .34, spin: -1.85 },
  { id: 'mars', name: 'Mars', orb: [7.2, 200, 3.75], r: 0.72, text: 'Pierwszy cel. Skała jest tania i ciężka, ale lot trwa krótko.', surowce: 'marsjańska skała, żelazo', tilt: .28, spin: 0,
    c: ['#6f3b2a', '#9a5436', '#b97048', '#d19a6c'], snow: '#efe9e2', freq: [1.9, 2.6, 1.9], seed: 4.2, cap: .93, crater: [3.4, .34, 0], canyon: 1 },
  { id: 'tryptyn', name: 'Tryptyn', orb: [11.3, 345, 1.15], r: 0.62, text: 'Mała, jasna planeta porośnięta kryształami.', surowce: 'diament, kwarc', tilt: .2, spin: 1,
    c: ['#6d6a62', '#8b867a', '#a29c8d', '#b9b2a0'], snow: '#e9eef2', freq: [2.2, 2.2, 2.2], seed: 11.7, crater: [3.2, .22, 0], gems: { n: 26, a: '#f2f5f8', b: '#9fb2cf', glow: .0, s: [.055, .17] } },
  { id: 'krypton', name: 'Krypton', orb: [9.3, 270, 5.75], r: 0.86, text: 'Górzysta planeta ze złożami złota.', surowce: 'złoto, piaskowiec', tilt: .24, spin: 2,
    c: ['#3f3a35', '#57504a', '#6d645a', '#857a6a'], snow: '#e9eef2', freq: [2.4, 2.4, 2.4], seed: 23.1, crater: [3.6, .2, 0], glow: '#ffc32e', vein: 1, gems: { n: 24, a: '#ffd24a', b: '#c47a1c', glow: .5, s: [.06, .12] } },
  { id: 'plektrum', name: 'Plektrum', orb: [13.1, 420, 4.55], r: 0.68, text: 'Pomarańczowa pustynia, z której wyrastają skalne iglice.', surowce: 'miedź, granit', tilt: .2, spin: .4,
    c: ['#a8412a', '#c9552f', '#dd6d3e', '#eb8b56'], snow: '#e9eef2', freq: [1.5, 4.6, 1.5], seed: 31.4, crater: [3.2, .12, 0], spires: { n: 9, a: '#d7a08d', b: '#8d5a5c' } },
  { id: 'miranium', name: 'Miranium', orb: [2.95, 74, 0.6], r: 0.5, text: 'Ciemna skorupa, a w kraterach lawa. Bogata, ale niebezpieczna.', surowce: 'tytan, wolfram', tilt: .26, spin: 1.2,
    c: ['#2b201c', '#3b2b23', '#4a362a', '#5b4433'], snow: '#e9eef2', freq: [2.1, 2.1, 2.1], seed: 47.9, crater: [2.7, .5, 1], glow: '#ff4a2e', drops: { n: 26, a: '#ff6a42', b: '#b3261f' } },
  { id: 'cepaliation', name: 'Cepaliation', orb: [15.2, 510, 0.2], r: 0.84, text: 'Zielone jeziora promieniują, więc bez ochrony ani rusz.', surowce: 'uran, rad', tilt: .24, spin: 2.6,
    c: ['#37332b', '#4a4438', '#5c5545', '#716852'], snow: '#e9eef2', freq: [2, 2, 2], seed: 58.3, crater: [3.4, .16, 0], glow: '#63ee3f', pools: 1, drops: { n: 34, a: '#8dff5e', b: '#2f9a2c' } },
];
