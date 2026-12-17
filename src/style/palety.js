// Palety Komiksu. sh1/sh2 to mnożniki cienia, rim to kontur samej planety i Księżyca.
const P = (id, name, text, o) => ({ id, name, text, ...o });
// wcześniejsze propozycje, nieużywane na stronie, ale gotowe do przywrócenia
export const WCZESNIEJSZE = [
  P('brzoskwinia', 'Brzoskwinia', 'Pierwsza wersja: ciepłe niebo, turkusowe morze, zielone i pomarańczowe lądy.', {
    bg: ['#f39a86', '#f9c795', '#fbe6bd'], star: '#1d2145', ink: '#1d2145', rim: '#1d2145', cloud: '#fff8ea', cloudS: '#d9c3df',
    deep: '#2b86a6', sea: '#49aebb', shallow: '#8fd6c9', grass: '#86bd86', jungle: '#4fa37f', savanna: '#bcc77c', taiga: '#5f9f8c', steppe: '#e9c877', desert: '#f3a765', rock: '#d98570', ridge: '#b8657a', snow: '#fff6e6', sh1: '#cdbfe6', sh2: '#a596d2',
    accent: '#e8503f', accentS: '#a63452', moon: '#f6dca8', moonS: '#c98f93', gem: '#59c3b5', gemS: '#2b86a6', ui: ['#1d2145', '#3b3a63', '#e8503f', '#fff8ea', '#fff3d9'] }),
  P('noc', 'Noc', 'Granatowy kosmos i jasny kontur planety. Koralowe lądy świecą na ciemnym tle.', {
    bg: ['#141338', '#232056', '#3d2c6e'], star: '#ffe9c4', ink: '#12112f', rim: '#ffe9c4', cloud: '#fff1da', cloudS: '#b7a3d6',
    deep: '#23509a', sea: '#2f7fbe', shallow: '#62c6d0', grass: '#f58f6c', jungle: '#e0607a', savanna: '#f9b26b', taiga: '#b9578f', steppe: '#fbc56f', desert: '#ffd98a', rock: '#a9478a', ridge: '#7a3a8a', snow: '#fff1da', sh1: '#a99ad6', sh2: '#7265b4',
    accent: '#ff6b4a', accentS: '#a93a63', moon: '#cfc4ee', moonS: '#8577bd', gem: '#ffcf5c', gemS: '#e08a3e', ui: ['#fff1da', '#cbbfe8', '#ffcf5c', '#1a1742', '#1b1945'] }),
  P('mieta', 'Mięta', 'Chłodne, jasne niebo, granatowy ocean, kremowe i pomarańczowe lądy.', {
    bg: ['#8fd3bd', '#bfe6cf', '#eef4d9'], star: '#17344a', ink: '#17344a', rim: '#17344a', cloud: '#ffffff', cloudS: '#b9d6dc',
    deep: '#1f4e79', sea: '#2f72a0', shallow: '#6fb7cb', grass: '#f4e3b2', jungle: '#e9b872', savanna: '#f7d58b', taiga: '#d9d3a4', steppe: '#f3b562', desert: '#f0884f', rock: '#e2604a', ridge: '#b93f4c', snow: '#ffffff', sh1: '#bccbe2', sh2: '#8fa3cb',
    accent: '#e8503f', accentS: '#a8323f', moon: '#fbf3d6', moonS: '#b9c9ae', gem: '#ef7d4e', gemS: '#b93f4c', ui: ['#17344a', '#2f5164', '#e8503f', '#ffffff', '#f7f9e6'] }),
  P('druk', 'Druk', 'Jak stary komiks z drukarni: tylko papier, niebieski i czerwony.', {
    bg: ['#f6ead2', '#f6ead2', '#efe0c2'], star: '#1b2a6b', ink: '#1b2a6b', rim: '#1b2a6b', cloud: '#fffaf0', cloudS: '#b9c6ea',
    deep: '#3a5fd0', sea: '#5f84e2', shallow: '#a9c0f2', grass: '#f9efdc', jungle: '#f2a596', savanna: '#f7d3c4', taiga: '#e9dcc9', steppe: '#f5b9a9', desert: '#f0705c', rock: '#e2453c', ridge: '#c22f35', snow: '#fffaf0', sh1: '#c3cdf0', sh2: '#93a5e4',
    accent: '#e2453c', accentS: '#a3263a', moon: '#f7c9ba', moonS: '#e2766a', gem: '#3a5fd0', gemS: '#1b2a6b', ui: ['#1b2a6b', '#44508a', '#e2453c', '#fffaf0', '#fffaf0'] }),
  P('neon', 'Neon', 'Jak obca planeta: fioletowe morze, limonkowe i pomarańczowe lądy.', {
    bg: ['#5b1f8f', '#a03398', '#d4508f'], star: '#ffe27a', ink: '#240b45', rim: '#240b45', cloud: '#fff0fb', cloudS: '#e09be0',
    deep: '#4a2bb5', sea: '#6b4be0', shallow: '#56d3e6', grass: '#c8ee5a', jungle: '#4fd694', savanna: '#e9f36c', taiga: '#3bb8a4', steppe: '#ffe066', desert: '#ffb347', rock: '#ff6fa3', ridge: '#d93f95', snow: '#fff0fb', sh1: '#c5a3ee', sh2: '#9a70dc',
    accent: '#ff4f6d', accentS: '#b01f6a', moon: '#ffd56b', moonS: '#f0796f', gem: '#56d3e6', gemS: '#4a2bb5', ui: ['#fff3fb', '#ffeaf6', '#ffe27a', '#240b45', '#3a1463'] }),
  P('slonce', 'Słońce', 'Mocne żółte tło i ciemna, morska Ziemia. Najlepiej widać ją z daleka.', {
    bg: ['#ffb81f', '#ffc93a', '#ffdf74'], star: '#1a2433', ink: '#1a2433', rim: '#1a2433', cloud: '#fffdf2', cloudS: '#d4d9c4',
    deep: '#145a6e', sea: '#1f7f89', shallow: '#62c2ae', grass: '#a8cf72', jungle: '#4f9f63', savanna: '#d6dc7c', taiga: '#5b9d80', steppe: '#f2dc8c', desert: '#fff0b8', rock: '#e98b4a', ridge: '#cf5b3c', snow: '#fffdf2', sh1: '#b5c4cc', sh2: '#839cae',
    accent: '#e5482f', accentS: '#9e2b34', moon: '#fffdf2', moonS: '#d9b878', gem: '#1f9c98', gemS: '#145a6e', ui: ['#1a2433', '#463f2c', '#1a2433', '#ffd95c', '#fff3c9'] }),
];

// Noc w realistycznych kolorach: wspólny ciemny kosmos i jasny kontur, inna Ziemia
export const PALETY = [
  P('naturalna', 'Naturalna', 'Ziemia, jaką znasz: niebieski ocean, zielone lasy, piaskowe pustynie i brązowe góry.', {
    bg: ['#0c1230', '#141d45', '#22305f'], star: '#e6edff', ink: '#0b1029', rim: '#dfeaff', cloud: '#ffffff', cloudS: '#a9bbdc',
    deep: '#1b4f8c', sea: '#2a72b0', shallow: '#62b4cc', grass: '#7fa653', jungle: '#3b7f43', savanna: '#b5ac5c', taiga: '#4b7c5b', steppe: '#cfb473', desert: '#e6c188', rock: '#a37f60', ridge: '#7d6358', snow: '#f7fafc', sh1: '#a3aad0', sh2: '#69739f',
    accent: '#e8603c', accentS: '#963546', moon: '#c9ccd6', moonS: '#80859e', gem: '#ffc65a', gemS: '#d98a35', ui: ['#f2f6ff', '#bccaea', '#ffc65a', '#141d45', '#101838'] }),
  P('satelita', 'Satelita', 'Jak na zdjęciu z orbity: prawie czarny kosmos, ciemny ocean i stonowane lądy.', {
    bg: ['#04060e', '#080c18', '#101726'], star: '#dbe4f2', ink: '#05080f', rim: '#a9c8ea', cloud: '#f3f6f9', cloudS: '#8d9bb0',
    deep: '#0e2a4d', sea: '#15406a', shallow: '#2f7588', grass: '#5d7440', jungle: '#2c5532', savanna: '#8b8449', taiga: '#3a5642', steppe: '#a8905c', desert: '#c9a873', rock: '#836a53', ridge: '#665449', snow: '#e9eef2', sh1: '#9aa0b8', sh2: '#5d6380',
    accent: '#d9623a', accentS: '#7e3535', moon: '#a5a6aa', moonS: '#5f626c', gem: '#f2b04a', gemS: '#b3702b', ui: ['#eef3f9', '#a7b4c6', '#a9c8ea', '#0a1020', '#0c1220'] }),
  P('zachod', 'Zachód', 'Ciepłe, niskie słońce: oliwkowe lasy, złote pustynie i morze wpadające w turkus.', {
    bg: ['#15122c', '#251b3d', '#47294a'], star: '#ffe6c8', ink: '#140f26', rim: '#ffd7a3', cloud: '#fff0dc', cloudS: '#c79fa8',
    deep: '#1f4d74', sea: '#2d7590', shallow: '#74b5ac', grass: '#98a04a', jungle: '#577a3a', savanna: '#c9a94e', taiga: '#647a4e', steppe: '#dcae60', desert: '#f0bd72', rock: '#b57a50', ridge: '#8c5848', snow: '#fff3e2', sh1: '#b79cc0', sh2: '#775f92',
    accent: '#e8573a', accentS: '#94303f', moon: '#e6cfb4', moonS: '#9a7c86', gem: '#ffb84a', gemS: '#cf7430', ui: ['#fff2e0', '#dcc3c6', '#ffb84a', '#251b3d', '#20173a'] }),
  P('glebia', 'Głębia', 'Chłodna i soczysta: szmaragdowe lądy, turkusowe płycizny i jasny piasek.', {
    bg: ['#04161f', '#08242f', '#0f3a45'], star: '#d6f5ee', ink: '#04141c', rim: '#c5f2e6', cloud: '#f6fffc', cloudS: '#94bfc4',
    deep: '#0f4f70', sea: '#187a94', shallow: '#4fc3bd', grass: '#63a862', jungle: '#23784e', savanna: '#a2b467', taiga: '#357a66', steppe: '#cdbf86', desert: '#ecd6a0', rock: '#8f8468', ridge: '#66685f', snow: '#f6fffc', sh1: '#93b1c8', sh2: '#587b9c',
    accent: '#f0704a', accentS: '#96404a', moon: '#c3d2d0', moonS: '#728f96', gem: '#ffd166', gemS: '#d1963c', ui: ['#effcf8', '#b0d3cf', '#ffd166', '#08242f', '#072029'] }),
];
