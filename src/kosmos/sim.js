// Zasady. Na mapie: skały, duże planety, obłoki i bazy, przez które latają rakiety. Na stacji: moduły na pierścieniach i wózki między nimi. Bez rysowania.
import { mapa } from './mapa.js?v=20';
export { mapa };
export const SUR = {
  zelazo: { n: 'żelazo', k: '#c8623c' }, krzem: { n: 'krzem', k: '#dfe8f2' }, miedz: { n: 'miedź', k: '#f0884a' }, pyl: { n: 'pył gwiazdowy', k: '#c78bff' }, zloto: { n: 'złoto', k: '#ffc93a' }, tytan: { n: 'tytan', k: '#ff6a5a' }, uran: { n: 'uran', k: '#7df05a' },
  stal: { n: 'stal', k: '#9dbbe0', z: 1 }, uklad: { n: 'układy', k: '#45cdb6', z: 1 }, ogniwo: { n: 'ogniwa', k: '#8f9bff', z: 1 },
};
export const MOD = {
  port: { n: 'Port', t: 'miejsce na 2 połączenia', koszt: i => i < 2 ? { zelazo: 60 + 60 * (i - 1) } : { zelazo: 100, stal: 15 * (i - 1) } },
  huta: { n: 'Huta', t: '3 żelaza → 1 stal', koszt: i => i ? { zelazo: 150, stal: 30 * i } : { zelazo: 90 }, we: { zelazo: 3 }, wy: 'stal', czas: 1 },
  magazyn: { n: 'Magazyn', t: '+300 miejsca', koszt: i => ({ zelazo: 150, stal: 25 + 25 * i }) },
  elektronika: { n: 'Elektronika', t: '2 krzemy + miedź → układ', koszt: i => ({ stal: 50 + 50 * i, krzem: 60 }), we: { krzem: 2, miedz: 1 }, wy: 'uklad', czas: 1.8 },
  reaktor: { n: 'Reaktor', t: '2 pyły + złoto → ogniwo', koszt: i => ({ stal: 100 + 60 * i, uklad: 60, zloto: 40 }), we: { pyl: 2, zloto: 1 }, wy: 'ogniwo', czas: 2.4 },
};
export const PIETRA = [{ miejsca: 5, r: 3.6 }, { miejsca: 6, r: 5.9, koszt: { zelazo: 150, stal: 50 } }, { miejsca: 7, r: 8.2, koszt: { stal: 120, uklad: 50 } }, { miejsca: 8, r: 10.4, koszt: { stal: 200, uklad: 120, ogniwo: 50 } }, { miejsca: 9, r: 12.5, koszt: { uklad: 200, ogniwo: 120, tytan: 150, uran: 60 } }];
export let ZASIEG = 33, SWIAT = 150, POKAZ = false; export const ZBAZ = 28, V = 6, LADUNEK = 3, SKOK = .7; let LADB = 3, WEMAX = 15, WYMAX = 15, PORTMAX = 45, TEMPO = 1;
// pokaz „po 100 godzinach”: większy świat, cztery dodatkowe piętra, pojemniejsze rakiety i szybsze wózki; skały się nie kończą
export function wlaczPokaz() { POKAZ = true; SWIAT = 262; ZASIEG = SIEGA.stacja.baza = 44; LADB = 72; WEMAX = WYMAX = 120; PORTMAX = 400; TEMPO = 5; Object.assign(WOZEK, { n: 40, v: 2.8, co: .55, naraz: 5, port: 9 }); for (const r of [14.6, 16.7, 18.8, 20.9]) PIETRA.push({ r, koszt: {} }); PIETRA.forEach((p, f) => { p.miejsca = 5 + 3 * f; }); }
export const RAKIET = [2, 4, 7, 11], BAZA = { rakiet: [5, 10, 18, 30], miejsc: [3, 5, 7, 9] };
// skąd dokąd doleci rakieta: ze stacji tylko do pobliskich skał i obłoków, do dużych planet wyłącznie z bazy
export const SIEGA = { stacja: { baza: 33, mala: 28, oblok: 28, duza: 0 }, baza: { baza: 28, mala: 14, oblok: 16, duza: 18 } };
const LACZ = { zelazo: n => ({ zelazo: 20 + 5 * Math.min(n, 12) }), krzem: () => ({ zelazo: 50 }), miedz: () => ({ zelazo: 60 }), pyl: () => ({ zelazo: 60, stal: 30 }), zloto: () => ({ stal: 60, uklad: 20 }), tytan: () => ({ stal: 80, uklad: 50 }), uran: () => ({ uklad: 70, ogniwo: 35 }) };
// wózki: ile wiozą, jak szybko jadą i co ile sekund następny może wjechać na ten sam odcinek
export const WOZEK = { n: 5, v: 1.5, co: 1.5, naraz: 4, port: 9 }, ZAPAS = { zelazo: 100 }, ZAPAS0 = 40;
const TAU = Math.PI * 2, KOLEJ = [0, 2, 1, 3];
export const KAT = [0, 1, 2, 3].map(i => Math.PI / 4 + i * Math.PI / 2);
// miejsca na moduły leżą między czterema ramionami stacji
export const pozSlotu = (f, i) => { const n = PIETRA[f].miejsca, q = KOLEJ[i % 4], ile = Math.floor(n / 4) + (KOLEJ.indexOf(q) < n % 4 ? 1 : 0), j = i / 4 | 0, r = PIETRA[f].r, zak = Math.PI / 2 - 1.9 / r; return { a: q * Math.PI / 2 + ((j + .5) / ile - .5) * zak, r, y: -f * SKOK }; };
export const slotNr = k => { let f = 0; while (k >= PIETRA[f].miejsca) k -= PIETRA[f++].miejsca; return [f, k]; };

const ile = (S, t) => S.lacza.filter(l => l.c.sur === t).length, baz = S => S.bazy().length;
export const CELE = [
  { t: 'Połącz się ze skałą z żelazem', rada: 'Kliknij brązową skałę i wybierz „Połącz”.', f: S => [S.lacza.filter(l => l.c.sur).length, 1] },
  { t: 'Połącz drugą skałę', rada: 'Jeden port obsługuje dwa połączenia.', f: S => [S.lacza.filter(l => l.c.sur).length, 2] },
  { t: 'Postaw Hutę blisko portu', rada: 'Wybierz kartę Huta i kliknij wolne miejsce na stacji. Im bliżej portu, tym krócej jadą wózki.', f: S => [S.ile('huta'), 1] },
  { t: 'Postaw drugi Port', rada: 'Ustaw go po innej stronie stacji, żeby wózki nie stały w jednej kolejce.', f: S => [S.ile('port'), 2] },
  { t: 'Postaw pierwszą bazę', rada: 'Wybierz kartę Baza i postaw ją przy polu skał. Rakiety będą latać przez nią.', f: S => [baz(S), 1] },
  { t: 'Podłącz trzy skały do baz', rada: 'Kliknij skałę obok bazy.', f: S => [S.lacza.filter(l => l.od && l.c.sur).length, 3] },
  { t: 'Ulepsz bazę', rada: 'Kliknij bazę. Większa ma więcej miejsc i więcej rakiet.', f: S => [Math.max(1, ...S.bazy().map(l => l.lv)), 2] },
  { t: 'Dobuduj drugie piętro', rada: 'Nowy pierścień to miejsce na kolejne moduły.', f: S => [S.pietra, 2] },
  { t: 'Zbieraj pył gwiazdowy', rada: 'Przy fioletowym obłoku stanie punkt zbierania.', f: S => [ile(S, 'pyl'), 1] },
  { t: 'Zdobywaj krzem i miedź', rada: 'Szukaj kolejnych pól skał. Każda baza odkrywa kawałek mapy.', f: S => [(ile(S, 'krzem') > 0) + (ile(S, 'miedz') > 0), 2] },
  { t: 'Rób 50 stali na minutę', rada: 'Dwie huty przy portach z żelazem dadzą radę, jeśli nic się nie korkuje.', f: S => [Math.min(50, Math.round(S.robi('stal'))), 50] },
  { t: 'Zrób 30 układów', rada: 'Elektronika potrzebuje krzemu i miedzi. Postaw ją między nimi.', f: S => [S.zrobione.uklad || 0, 30] },
  { t: 'Dobuduj trzecie piętro', rada: '', f: S => [S.pietra, 3] },
  { t: 'Połącz dużą planetę', rada: 'Duże planety nie mają dna, ale dolecisz tam tylko z bazy postawionej obok.', f: S => [S.lacza.filter(l => l.c.rodzaj === 'duza').length, 1] },
  { t: 'Zdobywaj złoto', rada: 'Złoto jest tylko na dużych planetach.', f: S => [ile(S, 'zloto'), 1] },
  { t: 'Zrób 30 ogniw', rada: 'Reaktor potrzebuje pyłu i złota.', f: S => [S.zrobione.ogniwo || 0, 30] },
  { t: 'Rób 120 stali na minutę', rada: 'Huty muszą stać tuż przy portach z żelazem. Moduły możesz przestawiać za darmo.', f: S => [Math.min(120, Math.round(S.robi('stal'))), 120] },
  { t: 'Dobuduj czwarte piętro', rada: '', f: S => [S.pietra, 4] },
  { t: 'Zdobywaj tytan', rada: 'Szukaj ciemnych planet z lawą.', f: S => [ile(S, 'tytan'), 1] },
  { t: 'Zdobywaj uran', rada: 'Uran jest tylko na skraju mapy.', f: S => [ile(S, 'uran'), 1] },
  { t: 'Dobuduj piąte piętro', rada: '', f: S => [S.pietra, 5] },
];

// pokaz ma mapę zapisaną w pliku, żeby w każdej przeglądarce wyszła co do joty ta sama
const ciala = L => L.map(([rodzaj, sur, x, y, R, n, seed, pierscien], id) => ({ id, rodzaj, sur, x, y, R, n, seed, pierscien: !!pierscien, d: Math.hypot(x, y), zas: rodzaj === 'mala' ? 5000 : Infinity }));
export function nowaGra(zapis) {
  const S = { t: 0, sur: { zelazo: 90 }, znane: { zelazo: 1 }, ciala: (POKAZ && zapis ? ciala(JSON.parse(zapis).ciala) : mapa(7)).map(c => ({ ...c, max: c.zas })), odkryte: new Set(), lacza: [], pietra: 1, mod: [], cel: 0, zrobione: {}, zdarzenia: [], hist: [], prod: [], wersja: 0, wozki: [], idzie: {}, nrBazy: 0 }; let id = 1;
  const say = (typ, d) => S.zdarzenia.push({ typ, d }), zlozMod = (typ, slot, wl = true) => ({ id: id++, typ, slot, wl, we: {}, wy: {}, idzie: {}, lot: 0, pr: 0, cz: 0 });
  S.ile = t => S.mod.filter(m => m.typ === t).length; S.miejsca = () => PIETRA.slice(0, S.pietra).reduce((a, p) => a + p.miejsca, 0); S.poj = () => POKAZ ? 999999 : 400 + 300 * S.ile('magazyn');
  S.stac = k => Object.entries(k).every(([r, n]) => (S.sur[r] || 0) >= n); const plac = k => { for (const r in k) S.sur[r] -= k[r]; }, poznaj = r => { if (!S.znane[r]) { S.znane[r] = 1; say('surowiec', r); } }, daj = (r, n) => { S.sur[r] = Math.max(S.sur[r] || 0, Math.min(S.poj(), (S.sur[r] || 0) + n)); poznaj(r); };
  // spis połączeń: kto na kim wisi; liczy się od nowa tylko po zmianie sieci
  let sp = null; const spis = () => { if (sp && sp.w === S.wersja && sp.n === S.lacza.length && sp.L === S.lacza) return sp; sp = { w: S.wersja, n: S.lacza.length, L: S.lacza, b: [], c: new Map(), d: new Map() }; for (const l of S.lacza) { sp.c.set(l.c, l); if (l.c.rodzaj === 'baza') sp.b.push(l); if (l.od) (sp.d.get(l.od) || sp.d.set(l.od, []).get(l.od)).push(l); } return sp; }, PUSTE = [];
  S.bazy = () => spis().b;
  // zasięg to suma kół: stacja i bazy. Wewnątrz widać mapę i można stawiać następną bazę
  S.kola = () => [{ x: 0, y: 0, r: ZASIEG }, ...S.bazy().map(l => ({ x: l.c.x, y: l.c.y, r: ZBAZ }))]; S.wZasiegu = (x, y) => Math.min(...S.kola().map(k => Math.hypot(k.x - x, k.y - y) - k.r));
  const odkryj = cicho => { for (const c of S.ciala) if (!S.odkryte.has(c.id) && S.wZasiegu(c.x, c.y) <= 0) { S.odkryte.add(c.id); cicho || say('odkrycie', c); } S.wersja++; };

  // ---- sieć na mapie: każde połączenie wisi na porcie stacji albo na bazie; dalej prowadzą tylko bazy ----
  const lad = l => l.c.rodzaj === 'baza' ? LADB : LADUNEK; S.lacze = c => spis().c.get(c); S.dzieci = l => spis().d.get(l) || PUSTE; S.galaz = l => [l, ...S.dzieci(l).flatMap(S.galaz)];
  S.dl = (od, c) => Math.hypot((od ? od.c.x : 0) - c.x, (od ? od.c.y : 0) - c.y); S.czas = l => 2 * Math.max(4, l.dl - (l.od ? 1.5 : 5)) / V + 1.2; S.rakiet = (l, lv = l.lv) => (l.c.rodzaj === 'baza' ? BAZA.rakiet : RAKIET)[lv - 1]; S.maks = (l, lv) => S.rakiet(l, lv) * lad(l) / S.czas(l) * 60; S.naplyw = l => S.dzieci(l).reduce((a, q) => a + q.sr, 0);
  S.porty = () => S.mod.filter(m => m.typ === 'port'); S.wPorcie = m => S.lacza.filter(l => !l.od && l.port === m).length; S.wolneWPortach = () => S.porty().reduce((a, m) => a + 2 - S.wPorcie(m), 0);
  S.wolne = od => od ? BAZA.miejsc[od.lv - 1] - S.dzieci(od).length : S.wolneWPortach(); S.siega = (od, c) => S.dl(od, c) <= SIEGA[od ? 'baza' : 'stacja'][c.rodzaj];
  const trasa = l => l ? l.dl + trasa(l.od) : 0, katM = m => pozSlotu(...slotNr(m.slot)).a, odchyl = (m, c) => Math.abs(Math.atan2(Math.sin(katM(m) - Math.atan2(c.y, c.x)), Math.cos(katM(m) - Math.atan2(c.y, c.x))));
  // wszystkie drogi, którymi można podłączyć ciało (albo bazę), od najlepszej
  S.drogi = (c, bez) => { const zak = bez ? new Set(S.galaz(bez)) : null, W = [], moje = o => bez && bez.od === o; if (S.siega(null, c)) for (const m of S.porty()) if (S.wPorcie(m) < 2 || bez && !bez.od && bez.port === m) W.push({ od: null, port: m, w: S.dl(null, c) + odchyl(m, c) * .5 + S.wPorcie(m) }); for (const o of S.bazy()) if (!zak?.has(o) && S.siega(o, c) && (S.wolne(o) > 0 || moje(o))) W.push({ od: o, port: null, w: c.rodzaj === 'baza' ? S.dl(o, c) + trasa(o) : S.dl(o, c) }); return W.sort((a, b) => a.w - b.w); };
  S.brakDrogi = c => [null, ...S.bazy()].some(o => S.siega(o, c)) ? S.bazy().some(o => S.siega(o, c)) ? 'baza' : 'port' : 'daleko';
  S.kosztLacza = c => LACZ[c.sur](ile(S, 'zelazo')); S.kosztWzm = l => (l.c.rodzaj === 'baza' ? [{ zelazo: 100, stal: 20 }, { zelazo: 100, stal: 80 }, { stal: 160, uklad: 60 }] : [{ zelazo: 60 }, { zelazo: 80, stal: 30 }, { stal: 80, uklad: 30 }])[l.lv - 1] || null;
  const rakiety = l => { const n = S.rakiet(l); while (l.r.length < n) l.r.push({ p: -l.r.length / n, n: 0 }); };
  const lacz = (c, d, koszt) => { const l = { id: id++, c, od: d.od, port: d.port, lv: 1, koszt, buf: {}, ile: 0, r: [], sr: 0, dl: S.dl(d.od, c) }; rakiety(l); S.lacza.push(l); S.wersja++; return l; };
  S.polacz = (c, d) => { d ||= S.drogi(c)[0]; const k = S.kosztLacza(c); if (!d || S.lacze(c) || !S.odkryte.has(c.id) || !S.stac(k)) return false; plac(k); return lacz(c, d, k); };
  S.przelacz = (l, d) => { l.od = d.od; l.port = d.port; l.dl = S.dl(d.od, l.c); S.wersja++; };
  S.wzmocnij = l => { const k = S.kosztWzm(l); if (!k || !S.stac(k)) return false; plac(k); l.koszt = { ...l.koszt }; for (const r in k) l.koszt[r] = (l.koszt[r] || 0) + k[r]; l.lv++; rakiety(l); S.wersja++; return true; };
  S.zakoncz = l => { for (const q of S.galaz(l)) { S.lacza.splice(S.lacza.indexOf(q), 1); for (const r in q.koszt) daj(r, q.koszt[r]); } S.wersja++; };
  S.kosztBazy = () => { const n = S.bazy().length; return n < 3 ? { zelazo: 100 + 30 * n } : { zelazo: 120, stal: Math.min(120, 15 * (n - 1)) }; };
  const punkt = (x, y, n = '') => ({ id: 'b' + n, n: 'Baza ' + n, rodzaj: 'baza', sur: null, x, y, R: 1.5, zas: 0, max: 0, seed: +n || 1 });
  S.drogaBazy = (x, y) => S.drogi(punkt(x, y))[0];
  S.moznaBaze = (x, y) => S.wZasiegu(x, y) > .01 ? 'Poza zasięgiem' : Math.hypot(x, y) < 17 ? 'Za blisko stacji' : S.bazy().some(l => Math.hypot(l.c.x - x, l.c.y - y) < 7) ? 'Za blisko innej bazy' : S.ciala.some(c => S.odkryte.has(c.id) && Math.hypot(c.x - x, c.y - y) < c.R + 2.2) ? 'Tu już coś jest' : S.drogaBazy(x, y) ? '' : S.brakDrogi(punkt(x, y)) === 'port' ? 'Brak wolnego portu' : 'Sąsiednia baza jest pełna';
  S.postawBaze = (x, y) => { const k = S.kosztBazy(); if (S.moznaBaze(x, y) || !S.stac(k)) return false; plac(k); const c = punkt(x, y, ++S.nrBazy), l = lacz(c, S.drogi(c)[0], k); odkryj(); return l; };
  const wSkl = l => (60 + 30 * l.lv) * LADB / 3, miejsce = (l, r) => l.od ? (l.od.buf[r] || 0) < wSkl(l.od) : POKAZ || (l.port.wy[r] || 0) < PORTMAX; S.zator = l => Object.keys(l.buf).some(r => l.buf[r] >= wSkl(l) - 12 && miejsce(l, r)); S.pusta = l => l.c.max > 0 && l.c.zas <= 0 && l.r.every(q => !q.n);

  // ---- stacja: graf z miejsc, ramion i rdzenia; wózki jeżdżą po odcinkach w obie strony ----
  const E = new Map(), G = S.odcinki = [], krawedz = (a, b, dl, o) => { for (const [x, y, s] of [[a, b, 1], [b, a, -1]]) { const e = { i: G.length, a: x, b: y, dl, s, ...o, t0: 0, q: [], jam: 0 }; G.push(e); (E.get(x) || E.set(x, []).get(x)).push(e); } };
  let pierwszy = 0; const pierscien = f => { const R = PIETRA[f].r, L = KAT.map((a, q) => ({ a, id: `r${f}.${q}` })); for (let i = 0; i < PIETRA[f].miejsca; i++) L.push({ a: (pozSlotu(f, i).a + TAU) % TAU, id: 's' + (pierwszy + i) }); pierwszy += PIETRA[f].miejsca; L.sort((a, b) => a.a - b.a); L.forEach((p, i) => { const n = L[(i + 1) % L.length], d = (n.a - p.a + TAU) % TAU; krawedz(p.id, n.id, d * R, { f, a0: p.a, da: d }); }); KAT.forEach((a, q) => krawedz(f ? `r${f - 1}.${q}` : 'c', `r${f}.${q}`, f ? R - PIETRA[f - 1].r : R - .8, { f, ram: q })); };
  pierscien(0);
  // najszybsza droga; liczy się też kolejka, która już stoi
  const droga = (z, cele) => { const D = new Map([[z, 0]]), P = new Map(), Z = new Set(), do_ = new Set(cele); for (;;) { let u = null, d = 1e9; for (const [n, v] of D) if (!Z.has(n) && v < d) { d = v; u = n; } if (u === null) return null; if (do_.has(u)) { const p = []; let x = u; while (x !== z) { const e = P.get(x); p.unshift(e); x = e.a; } return { p, cel: u, d }; } Z.add(u); for (const e of E.get(u) || []) { const v = d + e.dl / WOZEK.v + e.q.length * WOZEK.co + .05; if (v < (D.get(e.b) ?? 1e9)) { D.set(e.b, v); P.set(e.b, e); } } } };
  const wezM = m => 's' + m.slot, chce = (m, r) => { const M = MOD[m.typ]; return M.we?.[r] && m.wl !== false ? WEMAX - (m.we[r] || 0) - (m.idzie[r] || 0) : 0; }, wRdzeniu = r => POKAZ ? 1e9 : S.poj() - (S.sur[r] || 0) - (S.idzie[r] || 0), zapas = r => ZAPAS[r] ?? ZAPAS0;
  const ruszaj = (z, r, n, tr, cel, od) => { const w = { id: id++, r, n, p: tr.p, i: 0, x: 0, jedzie: false, cel, od }; S.wozki.push(w); (cel ? cel.idzie : S.idzie)[r] = ((cel ? cel.idzie : S.idzie)[r] || 0) + n; if (od) od.lot++; w.p[0].q.push(w); };
  const wyslij = (m, r, n) => { const F = S.mod.filter(q => q !== m && chce(q, r) >= n), rdzen = wRdzeniu(r) >= n, pilne = rdzen && (S.sur[r] || 0) + (S.idzie[r] || 0) < zapas(r); const tr = droga(wezM(m), F.length && !pilne ? F.map(wezM) : rdzen ? ['c'] : []); if (!tr || tr.p[0].q.length > 2) return false; ruszaj(wezM(m), r, n, tr, tr.cel === 'c' ? null : F.find(q => wezM(q) === tr.cel), m); m.wy[r] -= n; return true; };
  const zawroc = w => { const I = w.cel ? w.cel.idzie : S.idzie; I[w.r] -= w.n; w.cel = null; S.idzie[w.r] = (S.idzie[w.r] || 0) + w.n; const e = w.p[w.i]; w.p = [e, ...(e.b === 'c' ? [] : droga(e.b, ['c']).p)]; w.i = 0; };
  const wozki = dt => { for (const e of G) { if (e.q.length && S.t >= e.t0) { const w = e.q.shift(); w.jedzie = true; w.x = 0; e.t0 = S.t + WOZEK.co; } e.jam += ((e.q.length > 2 ? 1 : 0) - e.jam) * dt / 2.5; }
    for (let i = S.wozki.length - 1; i >= 0; i--) { const w = S.wozki[i]; if (!w.jedzie) continue; const e = w.p[w.i]; w.x += WOZEK.v * dt / e.dl; if (w.x < 1) continue; w.jedzie = false; w.x = 1; if (++w.i < w.p.length) { w.x = 0; w.p[w.i].q.push(w); continue; } S.wozki.splice(i, 1); if (w.od) w.od.lot--; if (w.cel) { w.cel.idzie[w.r] -= w.n; w.cel.we[w.r] = (w.cel.we[w.r] || 0) + w.n; w.cel.puls = 1; } else { S.idzie[w.r] -= w.n; daj(w.r, w.n); S.hist.push([S.t, w.r, w.n]); } } };
  let odp = 0; const rozdziel = () => { for (const m of S.mod) { m.korek = false; if (m.lot >= (m.typ === 'port' ? WOZEK.port : WOZEK.naraz)) { m.korek = Object.values(m.wy).some(n => n >= WOZEK.n); continue; } const L = Object.keys(m.wy).filter(r => m.wy[r] >= WOZEK.n || m.wy[r] > 0 && S.t - (m.ost || 0) > 4); if (!L.length) continue; m.rr = ((m.rr || 0) + 1) % L.length; for (let i = 0; i < L.length; i++) { const r = L[(m.rr + i) % L.length]; if (wyslij(m, r, Math.min(WOZEK.n, m.wy[r]))) { m.ost = S.t; break; } } }
    // rdzeń dowozi to, czego fabryce nie podaje nikt inny
    for (const m of S.mod) { const M = MOD[m.typ]; if (!M.we || m.wl === false || (S.sur[M.wy] || 0) >= S.poj()) continue; for (const r in M.we) if ((m.we[r] || 0) + (m.idzie[r] || 0) <= M.we[r] && !m.idzie[r] && (S.sur[r] || 0) >= zapas(r) + WOZEK.n) { const tr = droga('c', [wezM(m)]); if (tr && tr.p[0].q.length < 2) { S.sur[r] -= WOZEK.n; S.hist.push([S.t, r, -WOZEK.n]); ruszaj('c', r, WOZEK.n, tr, m, null); } } } };
  S.naSlocie = k => S.mod.find(m => m.slot === k); S.kosztMod = t => MOD[t].koszt(S.ile(t)); S.kosztPietra = () => PIETRA[S.pietra]?.koszt || null;
  S.zbuduj = (t, slot) => { const k = S.kosztMod(t); if (slot == null) { slot = 0; while (S.naSlocie(slot)) slot++; } if (slot >= S.miejsca() || S.naSlocie(slot) || !S.stac(k)) return false; plac(k); const m = zlozMod(t, slot); S.mod.push(m); S.wersja++; return m; };
  // skąd fabryka na tym miejscu dostanie surowce i ile potrwa dojazd
  const zrodla = (r, bez) => S.mod.filter(q => q !== bez && (MOD[q.typ].wy === r || q.typ === 'port' && ((q.wy[r] || 0) > 0 || S.lacza.some(l => !l.od && l.port === q && S.galaz(l).some(x => x.c.sur === r))))).map(wezM), odbiorcy = (r, bez) => S.mod.filter(q => q !== bez && MOD[q.typ].we?.[r]).map(wezM);
  S.podglad = (typ, slot, m) => { const M = MOD[typ], cel = 's' + slot, L = [], naj = T => T.filter(Boolean).sort((a, b) => a.d - b.d)[0]; if (typ === 'port') { const t = droga(cel, ['c']); if (t) L.push({ r: null, wy: 1, rdzen: true, t: t.d, p: t.p }); } else if (M.we) { for (const r in M.we) { const Z = zrodla(r, m).filter(q => q !== cel), t = naj((Z.length ? Z : ['c']).map(q => droga(q, [cel]))); if (t) L.push({ r, rdzen: !Z.length, t: t.d, p: t.p }); } const O = odbiorcy(M.wy, m).filter(q => q !== cel), t = droga(cel, O.length ? O : ['c']); if (t) L.push({ r: M.wy, wy: 1, rdzen: !O.length, t: t.d, p: t.p }); } return L; };
  const odwolaj = m => { for (const w of S.wozki) if (w.cel === m) zawroc(w); };
  S.przestaw = (m, slot) => { const q = S.naSlocie(slot), a = m.slot; if (slot >= S.miejsca() || q === m) return false; odwolaj(m); if (q) { odwolaj(q); q.slot = a; } m.slot = slot; S.wersja++; return true; };
  S.pietro = () => { const k = S.kosztPietra(); if (!k || !S.stac(k)) return false; plac(k); pierscien(S.pietra); S.pietra++; S.wersja++; return true; };
  S.rozbierz = m => { if (m.typ === 'port' && S.wPorcie(m)) return false; odwolaj(m); S.mod.splice(S.mod.indexOf(m), 1); for (const w of S.wozki) if (w.od === m) w.od = null; const k = S.kosztMod(m.typ); for (const X of [m.we, m.wy]) for (const r in X) if (X[r] > 0) daj(r, X[r]); for (const r in k) daj(r, k[r]); S.wersja++; return true; };
  const naMin = (H, r) => { const t0 = S.t - 30; let n = 0; for (let i = H.length - 1; i >= 0 && H[i][0] > t0; i--) if (H[i][1] === r || r === '*' && !SUR[H[i][1]].z) n += H[i][2]; return n / Math.min(30, Math.max(8, S.t)) * 60; };
  S.tempo = r => naMin(S.hist, r); S.robi = r => naMin(S.prod, r);

  const krok = dt => { S.t += dt; if ((S.zb = (S.zb || 0) + dt) >= 2.5) { S.zb = 0; if ((S.sur.zelazo || 0) < 150) daj('zelazo', 1); }
    for (const l of S.lacza) { const dp = dt / S.czas(l); l.puls = Math.max(0, (l.puls || 0) - dt * 2); l.sr *= 1 - dt / 20; const wybor = () => [...Object.keys(l.buf).filter(r => l.buf[r] > 0), ...(l.c.zas > 0 ? ['*'] : [])].filter(r => miejsce(l, r === '*' ? l.c.sur : r)); l.stoi = !wybor().length; l.pelno = l.stoi && (l.c.zas > 0 || l.ile > 0);
      for (const q of l.r) { if (q.p <= 0 && l.stoi && !q.n) { if (q.p < 0) q.p = Math.min(0, q.p + dp); continue; } const a = q.p; q.p += dp;
        if (a < .5 && q.p >= .5) { const w = wybor(), naj = w.length ? w[l.rr = ((l.rr || 0) + 1) % w.length] : null; if (naj && naj !== '*') { q.s = naj; q.n = Math.min(lad(l), l.buf[naj]); l.buf[naj] -= q.n; l.ile -= q.n; } else if (naj) { q.s = l.c.sur; q.n = Math.min(LADUNEK, l.c.zas); if (!POKAZ) l.c.zas -= q.n; if (l.c.zas <= 0) say('pusta', l); } }
        if (q.p >= 1) { q.p -= 1; if (q.n) { if (l.od) { l.od.buf[q.s] = (l.od.buf[q.s] || 0) + q.n; l.od.ile += q.n; } else { l.port.wy[q.s] = POKAZ ? Math.min(PORTMAX, (l.port.wy[q.s] || 0) + q.n) : (l.port.wy[q.s] || 0) + q.n; S.prod.push([S.t, q.s, q.n]); poznaj(q.s); } l.puls = 1; l.sr += q.n * 3; q.n = 0; } } } }
    wozki(dt); if ((odp += dt) >= .1) { odp = 0; rozdziel(); }
    for (const m of S.mod) { const M = MOD[m.typ]; m.puls = Math.max(0, (m.puls || 0) - dt * 2); if (!M.we) continue; m.pracuje = false; if (m.pr > 0) { m.pracuje = true; m.pr -= dt; if (m.pr <= 0) { m.wy[M.wy] = (m.wy[M.wy] || 0) + 1; poznaj(M.wy); S.prod.push([S.t, M.wy, 1]); S.zrobione[M.wy] = (S.zrobione[M.wy] || 0) + 1; } } if (m.pr <= 0 && m.wl !== false && (m.wy[M.wy] || 0) < WYMAX && Object.entries(M.we).every(([r, n]) => (m.we[r] || 0) >= n)) { for (const r in M.we) m.we[r] -= M.we[r]; m.pr += M.czas / TEMPO; m.pracuje = true; } if (m.pr < 0) m.pr = 0; m.um = (m.um ?? 0) + ((m.pracuje ? 1 : 0) - (m.um ?? 0)) * dt / 15; }
    for (const H of [S.hist, S.prod]) if (H.length > 24000) H.splice(0, 12000); const c = CELE[S.cel]; if (c) { const [a, b] = c.f(S); if (a >= b) { S.cel++; say('cel', c); } } };
  S.maksy = { we: () => WEMAX, wy: () => WYMAX, port: () => PORTMAX };
  let acc = 0; S.tick = dt => { acc = Math.min(acc + dt, .5); while (acc >= 1 / 30) { krok(1 / 30); acc -= 1 / 30; } };

  S.zapisz = () => { const sur = { ...S.sur }; for (const w of S.wozki) sur[w.r] = Math.min(S.poj(), (sur[w.r] || 0) + w.n); return JSON.stringify({ v: 3, t: Math.round(S.t), sur, znane: S.znane, lacza: S.lacza.map(l => [l.c.rodzaj === 'baza' ? [+l.c.x.toFixed(2), +l.c.y.toFixed(2), +l.c.id.slice(1)] : l.c.id, l.od ? S.lacza.indexOf(l.od) : -1, l.port ? S.mod.indexOf(l.port) : -1, l.lv, l.koszt, l.buf]), zas: S.ciala.filter(c => c.zas !== c.max).map(c => [c.id, Math.round(c.zas)]), pietra: S.pietra, mod: S.mod.map(m => [m.typ, m.slot, m.wl !== false, m.we, m.wy]), cel: S.cel, zrobione: S.zrobione, nrBazy: S.nrBazy }); };
  let z = null; try { z = zapis && JSON.parse(zapis); } catch { z = null; }
  if (z?.v === 3) { Object.assign(S, { t: z.t, sur: z.sur, znane: z.znane, cel: z.cel, zrobione: z.zrobione, nrBazy: z.nrBazy }); while (S.pietra < z.pietra) pierscien(S.pietra++); S.mod = z.mod.map(([typ, slot, wl, we, wy]) => Object.assign(zlozMod(typ, slot, wl), { we, wy })); for (const [i, n] of z.zas) S.ciala[i].zas = n;
    const L = z.lacza.map(([c, , port, lv, koszt, buf]) => ({ id: id++, c: Array.isArray(c) ? punkt(...c) : S.ciala[c], port: port < 0 ? null : S.mod[port], lv, koszt, buf, ile: Object.values(buf).reduce((a, b) => a + b, 0), r: [], sr: 0 })); z.lacza.forEach(([, o], i) => { L[i].od = o < 0 ? null : L[o]; L[i].dl = S.dl(L[i].od, L[i].c); rakiety(L[i]); }); S.lacza = L; } else S.mod.push(zlozMod('port', 0));
  odkryj(true); return S;
}
