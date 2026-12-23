// Svet: čas, zemljevid, potrebe, odločanje, delo, zamisli, gradnja in dogodki.

const SV = { w: 2600, h: 1800, obzorje: 300 };
const VRSTE = [620, 905, 1190, 1475];
const ULICE = VRSTE.map(y => y + 54);
const AVENIJE = [400, 1300, 2200];
const lotX = c => c < 5 ? 521 + 162 * c : 1431 + 162 * (c - 5);
const TRG = { x: 1300, y: 1120 };
const HISE_LOTI = [[0,1],[0,8],[1,9],[3,4],[3,5],[2,8],[1,1],[3,3],[3,6],[2,1],[0,9],[3,2],[3,7],[1,0],[0,0],[2,9],[3,1],[3,8],[2,0],[3,0],[3,9]];
const DELOVISCA = { drvar:[60,360,430,1000], rudar:[2250,2530,500,585], kmet:[80,360,1215,1540], kravar:[2250,2540,1130,1540], lovec:[60,2540,360,400] };
const TIRI = 1712;

let G = null, naslPog = 1;
const mej = (v, a, b) => v < a ? a : v > b ? b : v;
const med = (a, b) => a + Math.random() * (b - a);
const uraDneva = () => (G.t % 1440) / 60;
const dan = () => Math.floor(G.t / 1440) + 1;
const zacetekDneva = () => Math.floor(G.t / 1440) * 1440;
const cas = (t = G.t) => { const m = Math.floor(t % 1440); return String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const imaStavbo = b => G.stavbe.some(s => s.b === b && s.niv > 0);
const stavbaOd = b => G.stavbe.find(s => s.b === b && s.niv > 0);
const razvoj = () => G.stavbe.reduce((v, s) => v + s.niv + (s.mod || 0), 0) - 7;
const doba = () => { let d = DOBE[0][1]; for (const [n, i] of DOBE) if (razvoj() >= n) d = i; return d; };
const ideja = id => id == null ? null : G.ideje.find(i => i.id === id && i.stanje === 'ideja');
const prag = () => Math.min(11, 7 + Math.floor(Math.max(0, razvoj()) / 9)) - (G.stavbe.some(s => s.p < 1 && s.obn == null) ? 0 : 3);
const brezdomni = () => G.ljudje.filter(p => p.dom == null);

function zapomni(p, t) { p.spomin.unshift({ t: G.t, b: t }); if (p.spomin.length > 14) p.spomin.pop(); }
function spremeniOdn(a, b, d) { a.odn[b.id] = mej(a.odn[b.id] + d, -100, 100); b.odn[a.id] = mej(b.odn[a.id] + d, -100, 100); }
function kronika(b, v = '') { G.kronika.unshift({ t: G.t, b, v }); if (G.kronika.length > 320) G.kronika.pop(); G.novo = (G.novo || 0) + 1; }
function novica(t, v, kdo = [], kje) {
  const f = { id: G.naslF++, t, v, kdo, dan: dan() }; G.dejstva.unshift(f); if (G.dejstva.length > 24) G.dejstva.pop();
  for (const p of G.ljudje) if (kdo.includes(p.id) || (kje ? Math.hypot(p.x - kje.x, p.y - kje.y) < 260 : verj(.12))) p.ve.push(f.id);
  return f;
}

function novSvet() {
  G = { v: 2, t: 412, vsi: [], otroci: [], les: 95, kamen: 45, hrana: 170, denar: 90, ljudje: [], stavbe: [], ideje: [], dejstva: [], kronika: [], pogovori: [], cak: [], naslF: 1, naslI: 1, naslS: 1, vreme: 'jasno', vremeDo: 0, dogodki: [], praznik: null, zbor: null, pozar: null, rop: null, vlak: null, stPog: 0 };
  const zac = ['saloon','trgovina','kovacija','hlev','hisa','hisa','hisa'];
  for (const b of zac) dodajStavbo(b, 1);
  G.vsi = LJUDJE.map((z, i) => novClovek(z, i)); G.ljudje = [...G.vsi];
  for (const p of G.ljudje) for (const q of G.ljudje) if (q.id > p.id && verj(.3)) {
    const d = Math.round(med(-14, 34)); p.odn[q.id] = d; q.odn[p.id] = d; p.sr[q.id] = q.sr[p.id] = 1;
  }
  const h = G.stavbe.filter(s => s.b === 'hisa'); [26, 0, 38, 13, 6, 29, 46, 11].forEach((id, i) => { G.vsi[id].dom = h[i % 3].id; });
  for (const p of G.ljudje) { const d = domTocka(p); p.x = d.x + med(-20, 20); p.y = d.y + med(4, 22); }
  for (const [i, j] of [[9, 40], [22, 29], [16, 33], [35, 17], [47, 19]]) { G.vsi[i].odn[j] = -38; G.vsi[j].odn[i] = -34; G.vsi[i].sr[j] = G.vsi[j].sr[i] = 1; }
  for (const [i, j] of [[21, 28], [11, 44], [12, 35]]) { const x = G.vsi[i], y = G.vsi[j]; x.par = x.zalj = j; y.par = y.zalj = i; x.parT = y.parT = -20000; x.odn[j] = y.odn[i] = 82; x.sr[j] = y.sr[i] = 1; }
  const zi = [['cerkev', 6, .34], ['hisa', 28, .08]];
  for (const [b, av, p] of zi) { const i = { id: G.naslI++, b, nad: null, avtor: av, za: G.ljudje.filter(q => q.id === av || verj(.2)).map(q => q.id), proti: [], t: 0, stanje: 'gradnja' }; G.ideje.push(i); const s = dodajStavbo(b, 0, av); s.p = p; s.ideja = i.id; }
  novaIdeja(G.vsi[24], 'paviljon'); novaIdeja(G.vsi[37], 'zdravnik');
  kronika('Petdeset ljudi je postavilo šotore ob starem vodnjaku. Kraj so poimenovali Suha Grapa.', 'vazno');
  novica('Pravijo, da je pod hribom zlato.', 1, []);
  uskladiImena(); G.doba = doba(); nacrtDneva();
}
function novClovek([ime, priimek, spol, leta, delo, sanje, T, opis, skl], id) {
  const t = [...T].map(Number);
  return { id, ime, priimek, spol, leta, delo, sanje, opis, skl: skl || '', T: { d: t[0], s: t[1], p: t[2], b: t[3], a: t[4], h: t[5] }, vzklik: VZKLIKI[(id * 5 + 3) % VZKLIKI.length],
    en: med(75, 95), si: med(45, 80), dr: med(40, 70), vo: med(55, 80), den: Math.round(med(4, 30)), ves: med(20, 45), dom: null, domT: 0, par: null, zalj: null, ideja: null, idT: 0,
    odn: Array(50).fill(0), sr: {}, zad: {}, spomin: [], ve: [], klepet: [], x: 0, y: 0, sm: 1, pot: [], akt: null, misel: '', danes: null, obljuba: null, vecer: null, mir: 0, govor: 0, faza: Math.random() * 6 };
}
// Po nalaganju igre: znova pripne stalne podatke (opis, sklanjatev, značaj)
function ozivi(s) {
  G = s; G.pogovori = []; G.cak = G.cak || []; G.zbor = null; G.rop = null;
  if (!G.vsi) { G.vsi = G.ljudje; G.ljudje = G.vsi.map(p => p.id); G.otroci = []; } // zapis iz prve različice
  const tu = [...G.ljudje, ...G.otroci], N = G.vsi.length;
  G.vsi = G.vsi.map((p, i) => { const n = novClovek(p.z || LJUDJE[i], i), q = Object.assign({}, n, p); for (const k of ['ime','priimek','spol','leta','sanje','opis','skl','T','vzklik']) q[k] = n[k];
    q.odn = Array(N).fill(0); if (p.o) tu.forEach((id, k) => { q.odn[id] = p.o[k] || 0; }); else (p.odn || []).forEach((v, k) => { q.odn[k] = v; }); delete q.o;
    if (p.s1) for (const id of p.s1.split(',')) if (id && !q.sr[id]) q.sr[id] = 1; if (p.s0 != null) { const s0 = new Set(p.s0.split(',').map(Number)); for (const id of tu) if (q.odn[id] && !q.sr[id] && !s0.has(id)) q.sr[id] = 1; } delete q.s1; delete q.s0; q.govor = 0; q.akt = null; q.pot = []; q.vozi = 0; if (q.par != null && q.parT == null) q.parT = 0; return q; });
  G.ljudje = G.ljudje.map(i => G.vsi[i]); G.otroci = G.otroci.map(i => G.vsi[i]); uskladiImena();
}

// ---------- zemljevid ----------
function prostiLot(b = 'hisa') { return (b === 'hisa' ? HISE_LOTI : STAVBE[b].loti || []).find(([r, c]) => vrstaOdprta(r) && !G.stavbe.some(s => s.lot && s.lot[0] === r && s.lot[1] === c)); }
function dodajStavbo(b, niv, avtor) {
  const D = STAVBE[b]; let lot = null, x, y;
  if (D.tocka) [x, y] = D.tocka; else if (D.tocke) { const t = D.tocke.find(t => t[1] < visinaSveta() && !G.stavbe.some(s => s.b === b && s.x === t[0] && s.y === t[1])); if (!t) return null; [x, y] = t; } else { lot = D.lot || prostiLot(b); if (!lot) return null; x = D.sir === 2 ? (lotX(lot[1]) + lotX(lot[1] + 1)) / 2 : lotX(lot[1]); y = VRSTE[lot[0]]; }
  const s = { id: G.naslS++, b, niv, p: niv ? 1 : 0, x, y, lot, avtor, dan: niv ? 0 : null, ure: {}, mod: PRENOVA.has(b) ? E() : 0 };
  G.stavbe.push(s); return s;
}
const SOTORI = [];
for (const [r, cs] of [[0,[4,5,3,6]],[1,[7,2]]]) for (const c of cs) for (const d of [-38, 38]) SOTORI.push({ x: lotX(c) + d, y: VRSTE[r] - (d > 0 ? 18 : 0), lot: [r, c] });
for (let i = 0; i < 14; i++) SOTORI.push({ x: 2270 + (i % 4) * 78, y: 690 + (i / 4 | 0) * 84 + (i % 2) * 14 });
function sotori() {
  const n = Math.ceil(brezdomni().length / 4);
  return SOTORI.filter(m => !m.lot || !G.stavbe.some(s => s.lot && s.lot[0] === m.lot[0] && s.lot[1] === m.lot[1])).slice(0, n);
}
function domTocka(p) {
  if (p.otrok) return domTocka(G.vsi[p.starsi.find(i => !G.vsi[i].odsel) ?? p.starsi[0]]);
  if (p.dom != null) { const s = G.stavbe.find(s => s.id === p.dom); if (s) return { x: s.x, y: s.y + 12, s }; }
  const br = brezdomni(), i = br.indexOf(p), m = sotori(); const t = m[Math.floor(Math.max(0, i) / 4) % m.length] || { x: 2300, y: 700 };
  return { x: t.x, y: t.y + 12 };
}
function pot(p, x, y) {
  const j = ((p.id * 37) % 50) - 25, blizu = najUlica, h = E() > 1 ? (j < 0 ? -1 : 1) * (26 + Math.abs(j) * .3) : 0; // po dobi avtomobilov hodijo po pločniku
  const s1 = blizu(p.y - 20), s2 = blizu(y - 20), out = [];
  const zunaj = v => v < 390 || v > 2215;
  if ((zunaj(p.x) && zunaj(x) && (p.x < 390) === (x < 390)) || Math.hypot(p.x - x, p.y - y) < 60) return [[x, y]];
  const y1 = ULICE[s1] + (h || j * .8), y2 = ULICE[s2] + (h || j * .8);
  if (Math.abs(p.y - y1) > 30) out.push([p.x, y1]);
  if (s1 !== s2) {
    const av = najAvenija(p.x, x, s1, s2) + (h || j);
    out.push([av, y1], [av, y2]);
  }
  out.push([x, y2], [x, y]); return out;
}

// ---------- zamisli ----------
const OD = { sola:2, brivnica:3, paviljon:3, banka:4, drevored:5, posta:5, hotel:6, tiskarna:6, svetilke:7, knjiznica:9, gledalisce:9, mestna:11, postaja:13, spomenik:16 };
function potreba(b) {
  if (NOVE[b]) return potrebaNova(b);
  if (b !== 'hisa' && G.stavbe.some(s => s.b === b)) return 0;
  if ((OD[b] || 0) > razvoj()) return 0;
  if (b === 'hisa') return prostiLot() && brezdomni().length ? 1 + brezdomni().length / 2.6 : 0;
  const N = { zaga:4, mlin: G.hrana < 110 ? 6 : 3, rudnik:3, ranc:2.5, stolp: G.bilPozar ? 7 : 2, serif: G.bilRop ? 8 : 2, zdravnik:4, cerkev:3.5, pekarna:3, sola: 3 + G.otroci.length * 1.2, banka:2.5, posta:2, tiskarna:1.6, brivnica:1.8, hotel:1.8, gledalisce:1.4, mestna:4, knjiznica:1.4, postaja: razvoj() > 20 ? 10 : 5, svetilke:1.8, drevored:1.5, paviljon:2.2, spomenik:2 };
  return N[b] || 0;
}
function novaIdeja(p, b, nad = null) {
  const o = G.ideje.find(i => i.b === b && i.nad === nad && (i.stanje === 'ideja' || i.stanje === 'sprejeto'));
  if (o) { if (o.stanje === 'ideja') podpri(o, p); return o; }
  const i = { id: G.naslI++, b, nad, avtor: p.id, za: [p.id], proti: [], t: G.t, stanje: 'ideja' };
  G.ideje.unshift(i); p.ideja = i.id; p.idT = G.t;
  zapomni(p, nad != null ? `${G2(p,'Sklenil','Sklenila')} sem, da moramo povečati ${STAVBE[b].acc}.` : `${G2(p,'Sklenil','Sklenila')} sem, da potrebujemo ${STAVBE[b].acc}.`);
  if (G.ideje.length > 90) G.ideje = G.ideje.filter((x, n) => n < 60 || x.stanje === 'ideja' || x.stanje === 'sprejeto');
  return i;
}
function moznaIdeja(p) {
  const svoja = ideja(p.ideja); if (svoja) return svoja;
  const tuje = G.ideje.filter(i => i.stanje === 'ideja' && i.za.includes(p.id));
  if (tuje.length && verj(.8)) return nak(tuje);
  const odprte = G.ideje.filter(i => i.stanje === 'ideja' || i.stanje === 'sprejeto');
  if (odprte.length >= 6 + E() || G.t - p.idT < 600 && p.idT || !verj(p.T.a / 11)) return null;
  const kan = [];
  for (const b of B_ID) { if (odprte.some(i => i.b === b && i.nad == null)) continue; const n = potreba(b); if (n > 0) kan.push([b, null, n + (p.sanje === b ? 9 : 0)]); }
  if (razvoj() >= 9) for (const s of G.stavbe) if (s.niv > 0 && s.niv < 3 && s.p >= 1 && G.t - (s.dan || 0) > 2880 && STAVBE[s.b].slog !== 'nic' && !odprte.some(i => i.nad === s.id))
    kan.push([s.b, s.id, (s.b === 'hisa' ? (brezdomni().length && !prostiLot() ? 5 : .25) : .9) + (poklicStavba[p.delo] === s.b ? 5 : 0)]);
  if (!kan.length) return null;
  let v = kan.reduce((a, k) => a + k[2], 0) * Math.random();
  for (const k of kan) if ((v -= k[2]) <= 0) return novaIdeja(p, k[0], k[1]);
  return null;
}
function mnenjeOIdeji(p, od, i) {
  const r = p.odn[od.id];
  if (r < -25) return [false, '_rel'];
  if (G.hrana < 45 && i.b !== 'mlin' && i.b !== 'ranc' && verj(.6)) return [false, '_hrana'];
  if (G.les < 12 && i.b !== 'zaga' && verj(.45)) return [false, '_les'];
  const m = ideja(p.ideja), n = i.nad != null ? 2.2 : potreba(i.b);
  const oc = n * 1.3 + r / 11 + p.T.b * .35 + (p.sanje === i.b ? 8 : 0) + (i.b === 'hisa' && p.dom == null ? 4 : 0) + med(-3.5, 3.5);
  if (oc > 3.4) return [true];
  if (m && m.b !== i.b && m.nad == null && i.nad == null) return [false, '_druga', m.b];
  return [false, ''];
}
function podpri(i, p) {
  if (i.stanje !== 'ideja' || i.za.includes(p.id)) return;
  i.za.push(p.id); i.proti = i.proti.filter(x => x !== p.id);
  if (i.za.length >= prag()) sprejmi(i);
}
function sprejmi(i, zbor) {
  i.stanje = 'sprejeto'; i.tS = G.t; const a = G.vsi[i.avtor], S = STAVBE[i.b]; a.ideja = null; a.vo = Math.min(100, a.vo + 15);
  for (const p of G.ljudje) if (p.ideja === i.id) p.ideja = null;
  kronika(`${zbor ? 'Zbor je izglasoval' : 'Meščani so podprli'} zamisel, ki jo je ${G2(a,'dal','dala')} ${a.ime} ${a.priimek}: ${i.nad != null ? 'povečali bodo ' + S.acc : S.ime}. Glasov za: ${i.za.length}.`, 'ideja');
  zapomni(a, `Mesto je sprejelo mojo zamisel: ${S.ime}!`);
}
function zacniGradnje() {
  const cak = G.ideje.filter(i => i.stanje === 'sprejeto').sort((a, b) => a.tS - b.tS);
  while (cak.length && G.stavbe.filter(s => s.p < 1).filter(s => s.obn == null).length < (razvoj() > 18 ? 3 : 2) + Math.min(3, E())) {
    const i = cak.shift(); let s;
    if (i.nad != null) { s = G.stavbe.find(s => s.id === i.nad); if (!s || s.p < 1) { i.stanje = 'koncano'; continue; } s.p = 0; s.ure = {}; s.avtor = i.avtor; }
    else s = G.stavbe.filter(s => s.b === i.b).length >= najvec(i.b) ? null : dodajStavbo(i.b, 0, i.avtor);
    if (!s) { i.stanje = 'koncano'; continue; }
    i.stanje = 'gradnja'; s.ideja = i.id;
    if (i.b === 'hisa' && i.nad == null && brezdomni().length > 7) { const s2 = dodajStavbo('hisa', 0, i.avtor); if (s2) s2.ideja = i.id; }
  }
}
const cenaDela = s => STAVBE[s.b].delo * (s.obn != null ? .38 : s.niv ? .85 : 1);
const mankaZa = s => { const [l, k] = STAVBE[s.b].cena; return l && G.les < 1 ? 'les' : k && G.kamen < 1 ? 'kamen' : null; };
function gradi(s, p, h) {
  const [l, k, d] = STAVBE[s.b].cena, W = cenaDela(s); if (mankaZa(s)) return false;
  const m = h * (.7 + p.ves / 110) * (p.delo === 'gradbenik' ? 1.5 : 1) * (G.denar < 1 && d ? .55 : 1) * (1 + E() * .6), f = Math.min(m / W, 1 - s.p);
  s.p += f; const q = s.obn != null ? .3 : s.niv ? .8 : 1, qd = s.obn != null ? .5 : s.niv ? 2.2 * s.niv : 1;
  G.les = Math.max(0, G.les - l * f * q); G.kamen = Math.max(0, G.kamen - k * f * q); G.denar = Math.max(0, G.denar - (d + 10) * f * qd);
  s.ure[p.id] = (s.ure[p.id] || 0) + h; if (s.p > .9995) koncaj(s); return true;
}
function koncaj(s) {
  if (s.obn != null) return koncajObnovo(s);
  s.p = 1; s.niv++; s.dan = G.t; const S = STAVBE[s.b], i = G.ideje.find(i => i.id === s.ideja); if (i) i.stanje = 'koncano';
  const gr = Object.entries(s.ure).sort((a, b) => b[1] - a[1]).map(e => G.vsi[+e[0]]);
  for (const p of gr) { p.vo = Math.min(100, p.vo + 12); p.ves = Math.min(100, p.ves + 2); zapomni(p, `${G2(p,'Pomagal','Pomagala')} sem zgraditi ${S.acc}.`); }
  for (let a = 0; a < Math.min(6, gr.length); a++) for (let b = a + 1; b < Math.min(6, gr.length); b++) spremeniOdn(gr[a], gr[b], 3);
  const naj = gr[0] ? ` Največ ur je ${G2(gr[0],'delal','delala')} ${gr[0].ime} ${gr[0].priimek}.` : '';
  if (s.niv === 1) { kronika(`${vel(S.ime)} ${jeKoncan(s.b)}.${naj}`, 'gradnja'); novica(`${vel(S.ime)} ${jeKoncan(s.b)}!`, 2, [], s); }
  else { kronika(`Povečali so ${S.acc}.${naj}`, 'gradnja'); novica(`Povečali smo ${S.acc}!`, 1, [], s); }
  s.ure = {};
  if (STAN[s.b]) vseli(s, i); if (s.b !== 'hisa') zaposli(s);
  if (s.niv === 1 && KLJUCNE[s.b] === E() + 1) novaDoba(KLJUCNE[s.b]);
  if (s.niv === 1 && s.b === 'most') odpriCetrt(2); if (s.niv === 1 && s.b === 'metro') odpriCetrt(3);
  const d = doba(); if (d !== G.doba) { if (G.doba) kronika(`Suha Grapa ni več samo ${G.doba.toLowerCase()}. Zdaj je ${d.toLowerCase()}!`, 'vazno'); G.doba = d; }
}
function vseli(s, i) {
  const mest = prosto(s); if (mest < 1) return;
  const nov = [], br = brezdomni().sort((a, b) => (b.par != null) - (a.par != null) || starost(b) - starost(a));
  const av = i && G.vsi[i.avtor]; if (av && av.dom == null) nov.push(av);
  for (const p of br) { if (nov.length >= mest) break; if (nov.includes(p)) continue; nov.push(p); const q = p.par != null && G.vsi[p.par]; if (q && q.dom == null && !nov.includes(q) && nov.length < mest) nov.push(q); }
  for (const p of nov) { p.dom = s.id; p.domT = G.t; p.vo = Math.min(100, p.vo + 25); zapomni(p, 'Dobil' + G2(p,'','a') + ' sem streho nad glavo.' + (E() > 1 ? ' Adijo, prikolica!' : ' Nič več šotora!')); }
  const im = nov.map(p => p.ime), hi = s.niv > 1 ? 'povečano hišo' : 'novo hišo', V = s.b === 'hisa' ? 'V ' + hi : vel(STAVBE[s.b].kam);
  if (im.length) kronika(im.length === 1 ? `${V} se je ${G2(nov[0],'vselil','vselila')} ${im[0]}.` : im.length === 2 ? `${V} sta se ${dvoj(nov[0], nov[1], 'vselila', 'vselili')} ${im.join(' in ')}.` : `${V} so se vselili: ${im.join(', ')}.`, 'selitev');
}
function zaposli(s) {
  const S = STAVBE[s.b]; if (!S.poklic || s.niv > 1) return; if (G.ljudje.filter(p => PROSTI.includes(p.delo)).length < G.ljudje.length * .36) return;
  const kan = G.ljudje.filter(p => PROSTI.includes(p.delo)).sort((a, b) => (b.sanje === s.b) * 50 - (a.sanje === s.b) * 50 + (b.T.a + b.T.p) - (a.T.a + a.T.p));
  for (const p of kan.slice(0, S.mesta)) { p.delo = S.poklic; p.danes = null; p.vo = Math.min(100, p.vo + 20); zapomni(p, `Zdaj sem ${poklicIme(p)}.`); kronika(`${p.ime} ${p.priimek} je ${G2(p,'postal','postala')} ${poklicIme(p)}.`, 'clovek'); }
}
function poroka(a, b) {
  if (a.par != null || b.par != null) return;
  a.par = b.id; b.par = a.id; a.zalj = b.id; b.zalj = a.id; spremeniOdn(a, b, 30); a.vo = b.vo = 100;
  a.parT = b.parT = G.t; a.mika = b.mika = null;
  kronika(`${a.ime} ${a.priimek} in ${b.ime} ${b.priimek} se bosta poročila!`, 'ljubezen'); novica(`${a.ime} in ${b.ime} se bosta poročila!`, 3, [a.id, b.id]);
  zapomni(a, `${b.ime} in jaz se bova poročila!`); zapomni(b, `${a.ime} in jaz se bova poročila!`);
  if (!G.praznik) { const z = zacetekDneva() + 1440 + 1080; G.praznik = { od: z, do: z + 270, ime: `Poroka: ${a.ime} in ${b.ime}`, par: [a.id, b.id] }; }
}

// ---------- odločanje ----------
const RAZLOG_DELA = {
  drvar: 'Les potrebujemo za gradnjo, zato grem sekat.', rudar: 'Temelji potrebujejo kamen. Grem kopat.', kmet: 'Toliko ust je treba nahraniti. Grem na polje.',
  kravar: 'Čreda ne bo pazila sama nase.', lovec: 'Grem pogledat pasti za hribom.', gradbenik: 'Ravnam deske in pripravljam orodje.',
};
function danesDelam(p) {
  if (!PROSTI.includes(p.delo)) return p.delo;
  if (p.danes) return p.danes;
  const w = { drvar: mej((95 - G.les) / 14, 0, 6), rudar: mej((60 - G.kamen) / 11, 0, 6), kmet: mej((150 - G.hrana) / 18, 0, 7), kravar: mej((150 - G.hrana) / 24, 0, 5), lovec: mej((110 - G.hrana) / 26, 0, 4), gradbenik: G.stavbe.some(s => s.p < 1) ? 2.4 : 0 };
  w[p.delo] += 4.2; let n = p.delo;
  for (const k in w) { w[k] += Math.random() * 2; if (w[k] > w[n]) n = k; }
  if (n !== p.delo && w[n] - w[p.delo] < .8) n = p.delo;
  if (n !== p.delo) zapomni(p, `Danes pomagam drugje: ${POKLICI[n][p.spol === 'f' ? 1 : 0]}. Mesto to potrebuje.`);
  return p.danes = n;
}
const gradbisce = p => { const m = G.stavbe.filter(s => s.p < 1); if (!m.length) return null; return m.find(s => s.avtor === p.id) || m[(p.id + dan()) % m.length]; };
const okoli = (s, r = 60) => ({ x: s.x + med(-r, r), y: s.y + med(16, 40) });

function odloci(p) {
  const u = uraDneva(), izb = [], T = p.T, a = (w, k, f) => { if (w > 0) izb.push([w + med(-6, 6), k, f]); };
  const g = (m, f) => G2(p, m, f), obl = p.obljuba && p.obljuba.do > G.t ? p.obljuba : (p.obljuba = null), noc = u >= 21.6 || u < 5;
  const dez = G.vreme === 'dez' ? 1 : 0;
  if (p.odhaja && u > 7.4 && u < 20 && G.vreme !== 'vihar') return nastavi(p, 'odhod', ...(p.odhaja.t || CESTA), 3, `Zbogom, Suha Grapa. Odhajam ${p.odhaja.kam}.`);
  if (G.vreme === 'vihar') { const d = domTocka(p); return nastavi(p, 'skrij', d.x, d.y, 40, 'Pesek mi leti v oči. Pod streho!', { notri: 1 }); }
  if (G.pozar && !(p.akt && p.akt.k === 'spi' && verj(.25))) { const s = G.stavbe.find(s => s.id === G.pozar.s); const q = okoli(s, 80); return nastavi(p, 'gasi', q.x, q.y, 25, 'Gori! Vsi po vodo!'); }
  if (G.zbor && u > 6 && u < 22) { const i = p.id, kr = Math.floor(i / 50), kot = (i / 50 + kr * .37) * Math.PI * 2, r = 88 + (i % 3) * 26 + kr % 5 * 19; return nastavi(p, 'zbor', TRG.x + Math.cos(kot) * r * 1.25, TRG.y + 42 + Math.sin(kot) * r * .52, 60, 'Zbor je. Grem poslušat, potem glasujem po svoje.'); }
  a(noc ? 62 + (100 - p.en) * .4 : p.en < 16 ? 75 : 0, 'spi');
  a(p.si < 30 ? 58 + (30 - p.si) : p.si < 60 && [7, 12, 18].includes(u | 0) ? 44 : 0, 'je');
  const delovni = u >= 6.2 && u < 17.6;
  a(delovni ? 27 + T.d * 1.7 - (100 - p.en) * .12 - dez * 9 : 0, 'dela');
  const s = gradbisce(p);
  if (s && u >= 6.2 && u < 18.6 && !mankaZa(s)) a(12 + T.d * .7 + T.b * .7 + (danesDelam(p) === 'gradbenik' ? 24 : 0) + (s.avtor === p.id ? 12 : 0) + (obl && obl.k === 'gradi' ? 50 : 0) - dez * 8, 'gradi');
  if (!noc) {
    a((100 - p.dr) * .34 + T.s * 1.5 + (u >= 17 ? 14 : 0) + (ideja(p.ideja) ? T.a * 1.1 : 0) + (obl && obl.k === 'druzi' ? 90 : 0) + (G.cak.some(c => c.a === p.id) ? 90 : 0), 'druzi');
    a(u >= 17.4 && u < 23 ? 20 + T.s * 1.4 : 0, 'saloon');
    a(imaStavbo('cerkev') && u > 16.5 && u < 20 ? 6 + T.b * 1.6 : 0, 'cerkev');
    a(imaStavbo('sola') && u > 16.5 && u < 20 ? 4 + T.a * 1.8 + (60 - p.ves) * .15 : 0, 'sola');
    a(imaStavbo('knjiznica') && u > 15 && u < 21 ? 4 + (9 - T.s) * 2.2 : 0, 'knjiznica');
    a(imaStavbo('gledalisce') && u > 18 && u < 22 && dan() % 3 === 0 ? 24 + T.h * 2 : 0, 'gledalisce');
    if (u > 15.6 && u < 22 && IZLETI.some(i => imaStavbo(i[0]))) a(17 + T.s * 1.3 + E() * 1.5, 'obisk');
    a((p.avto ? 15 : 10) + (100 - p.vo) * .12 - dez * (p.avto ? 4 : 20), 'sprehod'); a(u >= 18.5 ? 16 + (9 - T.s) * 1.6 + dez * 15 : 4 + dez * 10, 'doma');
  }
  if (p.vecer && G.t >= p.vecer.od - 20 && G.t < p.vecer.do) a(95, p.vecer.b ? 'obisk' : 'saloon'); else if (p.vecer && G.t >= p.vecer.do) p.vecer = null;
  if (G.praznik && G.t >= G.praznik.od && G.t < G.praznik.do) a(58 + T.s * 3, 'ples');
  if (obl && obl.k === 'dela' && delovni) a(80, 'dela');
  izb.sort((x, y) => y[0] - x[0]);
  const k = izb.length ? izb[0][1] : 'doma', d = domTocka(p);
  switch (k) {
    case 'spi': return nastavi(p, 'spi', d.x, d.y, 60, 'Oči se mi zapirajo. Grem spat.', { notri: 1 });
    case 'je': { const m = ['saloon', imaStavbo('pekarna') ? 'pekarna' : 'saloon', 'dom'], c = nak(m), q = c === 'dom' ? d : okoli(stavbaOd(c)); return nastavi(p, 'je', q.x, q.y + (c === 'dom' ? med(6, 20) : 0), 22, 'V trebuhu mi kruli. Grem jest.'); }
    case 'dela': {
      const w = danesDelam(p);
      if (w === 'gradbenik' && s && !mankaZa(s)) return k_gradi(p, s);
      if (DELOVISCA[w]) { const [x1, x2, y1, y2] = DELOVISCA[w]; return nastavi(p, 'dela', med(x1, x2), med(y1, y2), med(90, 170), p.danes !== p.delo ? RAZLOG_DELA[w] + ' Danes je to bolj nujno.' : RAZLOG_DELA[w], { w }); }
      const st = poklicStavba[w] && stavbaOd(poklicStavba[w]);
      if (st) { const q = okoli(st, 46); return nastavi(p, 'dela', q.x, q.y, med(80, 160), `${vel(STAVBE[st.b].v)} me čaka delo.`, { w }); }
      return nastavi(p, 'dela', TRG.x + med(-150, 150), TRG.y + med(0, 60), 60, w === 'gradbenik' && mankaMat() ? `Gradnja stoji, ker ni ${mankaMat() === 'les' ? 'lesa' : 'kamna'}. Ostrim orodje.` : RAZLOG_DELA.gradbenik, { w });
    }
    case 'gradi': return k_gradi(p, s);
    case 'druzi': return poisci(p);
    case 'saloon': { const q = okoli(stavbaOd('saloon'), 85); return nastavi(p, 'saloon', q.x, q.y + med(0, 26), med(50, 110), 'Dovolj dela za danes. Čas je za saloon.'); }
    case 'obisk': { const i = p.vecer && p.vecer.b && G.t >= p.vecer.od - 20 ? IZLETI.find(i => i[0] === p.vecer.b) : nak(IZLETI.filter(i => imaStavbo(i[0]))), q = okoli(stavbaOd(i[0]), STAVBE[i[0]].w * .4); return nastavi(p, 'obisk', q.x, q.y, med(50, 100), i[1], { b: i[0] }); }
    case 'cerkev': { const q = okoli(stavbaOd('cerkev'), 40); return nastavi(p, 'cerkev', q.x, q.y, 40, 'Potrebujem malo tišine.'); }
    case 'sola': { const q = okoli(stavbaOd('sola'), 50); return nastavi(p, 'sola', q.x, q.y, 60, 'Na večerni pouk. Kdor zna, več zgradi.'); }
    case 'knjiznica': { const q = okoli(stavbaOd('knjiznica'), 45); return nastavi(p, 'knjiznica', q.x, q.y, 60, 'Dobra knjiga me ne prekinja.'); }
    case 'gledalisce': { const q = okoli(stavbaOd('gledalisce'), 80); return nastavi(p, 'gledalisce', q.x, q.y, 80, 'Nocoj je predstava!'); }
    case 'ples': { const q = { x: TRG.x + med(-130, 130), y: TRG.y + med(10, 110) }; return nastavi(p, 'ples', q.x, q.y, med(40, 90), 'Glasba igra! Kdo bi ostal doma?'); }
    case 'sprehod': { const r = nak(p.avto ? ulice() : ULICE.slice(0, 4)); return nastavi(p, 'sprehod', med(440, 2160), robUlice(r), 8, p.avto ? nak(['Zapeljem se en krog po mestu.', 'Avto hoče na zrak. Jaz tudi.', 'Peljem se pogledat, kaj je novega.']) : nak(['Malo se sprehodim in premislim.', 'Noge hočejo na pot, glava pa mir.', 'Pogledam, kaj je novega v mestu.'])); }
    default: return nastavi(p, 'doma', d.x + med(-24, 24), d.y + med(4, 16), med(30, 60), g('Rad','Rada') + ' bi malo miru pred domačimi vrati.', dez ? { notri: 1 } : {});
  }
}
const mankaMat = () => { const s = G.stavbe.find(s => s.p < 1); return s && mankaZa(s); };
function k_gradi(p, s) { const q = okoli(s, STAVBE[s.b].w / 2 + 6); return nastavi(p, 'gradi', q.x, q.y - 8, med(70, 130), s.avtor === p.id ? `To je moja zamisel. ${vel(STAVBE[s.b].ime)} mora uspeti!` : `Pri gradnji ${STAVBE[s.b].gen} potrebujejo roke.`, { s: s.id }); }
function nastavi(p, k, x, y, tr, misel, o = {}) { p.akt = { k, x, y, tr, ...o }; p.notri = 0; p.pot = izberiPot(p, k, x, y); p.misel = misel; }
function poisci(p) {
  const c = G.cak.find(c => c.a === p.id); let q = c ? G.vsi[c.b] : null;
  if (!q && p.obljuba && p.obljuba.k === 'druzi' && p.obljuba.c != null) q = G.vsi[p.obljuba.c];
  if (q && !naVoljo(q)) q = null;
  if (!q) {
    const id = ideja(p.ideja); let naj = -1e9;
    for (const o of G.ljudje) { if (o === p || !naVoljo(o)) continue;
      const v = p.odn[o.id] * .3 + (p.zalj === o.id ? 45 : 0) + (p.par === o.id ? 22 : 0) + (id && !id.za.includes(o.id) ? 16 : 0) + (p.sr[o.id] ? mej((G.t - p.sr[o.id]) / 90, 0, 14) - 6 : 9) - Math.hypot(o.x - p.x, o.y - p.y) / 45 + med(0, 22);
      if (v > naj) { naj = v; q = o; } }
  }
  if (!q) return nastavi(p, 'sprehod', med(700, 1900), ULICE[1], 10, 'Nikogar ni. Se pa sprehodim.');
  const id = ideja(p.ideja);
  const zakaj = p.par === q.id || p.zalj === q.id ? `Pogrešam ${sklon(q,'a')}. Grem ${kNekomu(q)}.` : id && !id.za.includes(q.id) ? `${vel(kNekomu(q))} grem. Prepričati hočem še ${sklon(q,'a')}: ${STAVBE[id.b].ime}!` : p.odn[q.id] < -20 ? `Z nekom moram razčistiti. ${q.ime}, prihajam.` : `Z nekom bi ${G2(p,'govoril','govorila')}. Poiskal${G2(p,'','a')} bom ${sklon(q,'a')}.`;
  nastavi(p, 'druzi', q.x + (p.x < q.x ? -26 : 26), q.y, 4, zakaj, { c: q.id, n: 0 });
}
const naVoljo = q => !q.govor && !q.vozi && !q.notri && q.akt && !['spi','zbor','gasi','skrij'].includes(q.akt.k);

// ---------- pogovori ----------
function zacniPogovor(a, b, cak) {
  let v, vr = [], tema = 'življenju', ai = false;
  if (cak) { ai = true; tema = cak.tema || tema; v = cak.v.map(([k, t]) => ({ kdo: k, t })); if (v.length) v[v.length - 1].ucinek = () => { spremeniOdn(a, b, mej(cak.odn || 0, -25, 25)); for (const s of cak.sklepi || []) izvediSklep(s); zapomni(a, `Dolg pogovor ${zNekom(b)} o ${tema}.`); zapomni(b, `Dolg pogovor ${zNekom(a)} o ${tema}.`); }; G.cak = G.cak.filter(c => c !== cak); }
  else ({ vrstice: v, tema, vr } = sestavi(a, b));
  const p = { id: naslPog++, a: a.id, b: b.id, v, i: 0, tr: 0, t: G.t, tema, ai, vr, kje: krajIme(a) };
  a.govor = b.govor = p.id; a.sr[b.id] = b.sr[a.id] = Math.max(1, G.t); a.sm = b.x >= a.x ? 1 : -1; b.sm = -a.sm;
  if (Math.abs(a.x - b.x) < 24) a.cx = b.x - a.sm * 27; else a.cx = null;
  G.pogovori.push(p); G.stPog++; if (window.obPogovoru) obPogovoru(p); izrece(p);
}
function izrece(p) {
  const l = p.v[p.i]; p.tr = 5 + l.t.length * .125; if (l.ucinek) try { l.ucinek(); } catch (e) { console.error(e); }
  if (window.obVrstici) obVrstici(p, l);
}
function koncajPogovor(p) {
  const a = G.vsi[p.a], b = G.vsi[p.b];
  for (const q of [a, b]) { q.govor = 0; q.cx = null; q.dr = Math.min(100, q.dr + 26); q.vo = Math.min(100, q.vo + 3); q.mir = G.t + med(12, 45); if (q.akt && q.akt.k === 'druzi') { q.akt = null; if (q.obljuba && q.obljuba.k === 'druzi') q.obljuba = null; } }
  p.konec = true; if (window.obKoncu) obKoncu(p);
}
function krajIme(p) {
  let n = null, d = 130; for (const s of G.stavbe) { const q = Math.hypot(s.x - p.x, s.y + 20 - p.y); if (q < d && STAVBE[s.b].slog !== 'nic') { d = q; n = s; } }
  if (Math.hypot(p.x - TRG.x, p.y - TRG.y - 30) < 110) return 'pri vodnjaku';
  if (n) return n.niv ? ({ saloon:'pred saloonom', hisa:'pred hišo', trgovina:'pred trgovino', hlev: n.mod > 1 ? 'pred garažo' : 'pred hlevom', kovacija: n.mod > 1 ? 'pred avtoservisom' : 'pred kovačijo' })[n.b] || STAVBE[n.b].v : 'na gradbišču';
  if (p.y > 4030) return 'v Zvezdni četrti'; if (p.y > 3110) return 'v Zarečju'; if (p.y > 2870) return 'ob reki'; if (p.y > 1780) return 'v Južni četrti';
  if (p.x < 390) return p.y < 1100 ? 'v gozdu' : 'na polju'; if (p.x > 2215) return p.y < 620 ? 'pod hribom' : p.y < 1050 ? (E() > 1 ? 'med prikolicami' : 'med šotori') : 'na pašniku';
  return 'na ulici';
}
function izvediSklep(s) {
  const p = najdi(s && s.kdo); if (!p) return;
  if (s.kaj === 'gradnja' && STAVBE[s.cilj]) {
    const st = G.stavbe.find(x => x.b === s.cilj);
    if (!st || STAVBE[s.cilj].loti && potreba(s.cilj) > 0 || s.cilj === 'hisa') novaIdeja(p, s.cilj); else if (st.niv > 0 && st.niv < 3 && st.p >= 1 && STAVBE[s.cilj].slog !== 'nic') novaIdeja(p, s.cilj, st.id); else if (st.p < 1) p.obljuba = { k:'gradi', do: G.t + 500 };
  } else if (s.kaj === 'delo' && PROSTI.includes(s.cilj) && PROSTI.includes(p.delo)) { p.delo = s.cilj; p.danes = s.cilj; p.obljuba = { k:'dela', do: G.t + 600 }; zapomni(p, `Odločitev: odslej sem ${poklicIme(p)}.`); }
  else if (s.kaj === 'pogovor') { const q = najdi(s.cilj); if (q && q !== p) p.obljuba = { k:'druzi', c: q.id, do: G.t + 900 }; }
  else if (s.kaj === 'odhod') { if (G.ljudje.length > 40 && !p.pric && !p.odhaja) napoveOdhod(p, 'Odločitev je padla v pogovoru.'); }
  else if (s.kaj === 'ostani') { for (const x of [p, partner(p)]) if (x) x.mika = x.odhaja = null; }
  else if (s.kaj === 'pomoc') p.obljuba = { k:'gradi', do: G.t + 600 };
  if (p.akt && !p.govor && p.akt.k !== 'spi') p.akt = null;
}
const najdi = i => { const n = String(i || '').trim().toLowerCase(); return G.ljudje.find(p => p.ime.toLowerCase() === n || (p.ime + ' ' + p.priimek).toLowerCase() === n) || G.ljudje.find(p => n.startsWith(p.ime.toLowerCase() + ' ')); };

// ---------- dogodki ----------
function nacrtDneva() {
  const z = zacetekDneva(), d = dan(); G.dogodki = [];
  G.stat = G.stat || []; G.stat.push([d - 1, Math.max(0, razvoj()), G.ljudje.length + G.otroci.length, G.stPog]); if (G.stat.length > 400) G.stat.shift();
  const dod = (u, k) => G.dogodki.push({ t: z + u * 60, k });
  if (verj(.16)) dod(med(8, 16), 'dez'); else if (verj(.09) && d > 2 && !imaStavbo('vremenski')) dod(med(9, 16), 'vihar');
  if (d > 3 && verj(E() > 1 ? .04 : .09)) dod(med(10, 21), 'pozar');
  if (d > 4 && G.denar > 60 && verj(E() > 1 ? .04 : .11)) dod(med(18, 21), 'rop');
  if (d % 7 === 6 && !G.praznik) G.praznik = { od: z + 1080, do: z + 1350, ime: 'Sobotna veselica' };
  if (imaStavbo('postaja')) { dod(11, 'vlak'); dod(16.5, 'vlak'); }
  for (const p of G.ljudje) { p.danes = null; const i = p.ve.length - 20; if (i > 0) p.ve.splice(0, i); }
  G.dejstva = G.dejstva.filter(f => d - f.dan < 5);
  for (const i of G.ideje) if (i.stanje === 'ideja' && G.t - i.t > 5 * 1440) { i.stanje = 'zavrnjeno'; const a = G.vsi[i.avtor]; if (a.ideja === i.id) a.ideja = null; zapomni(a, `Za mojo zamisel ni bilo dovolj glasov: ${STAVBE[i.b].ime}.`); }
  const e = E(), voz = e > 1 ? 'tovornjak' : 'voz', nk = Math.min(1 + e * 3, Math.floor((G.denar - 140) / 80));
  if (G.les < 30 + e * 25 && G.denar > 160) { const n = Math.min(nk, 1 + e); G.les += 60 * n; G.denar -= 80 * n; kronika(`Mesto je kupilo ${voz} lesa za ${80 * n} $.`); }
  if (G.kamen < 15 + e * 45 && G.denar > 220) { const n = Math.max(1, Math.min(nk, Math.floor((G.denar - 140) / 80))); G.kamen += 45 * n; G.denar -= 80 * n; kronika(`Mesto je kupilo ${voz} ${e > 1 ? 'betona' : 'kamna'} za ${80 * n} $.`); }
  if (G.hrana < 40 && G.denar > 160) { G.hrana += 80; G.denar -= 70; kronika('Mesto je kupilo zaloge moke in fižola za 70 $.'); }
  zivljenje();
  if (G.hrana > 320) { G.denar += (G.hrana - 260) * .4; G.hrana = 260; }
}
function dogodek(k) {
  if (k === 'prihod') return E() > 1 && G.ljudje.length < najvecOdraslih() - 1 && verj(.32) ? prideDruzina() : pride(); if (/^(raketa|odprava|odkritje|dirka)/.test(k)) return dogodekDobe(k);
  if (k === 'dez') { G.vreme = 'dez'; G.vremeDo = G.t + med(120, 260); kronika('Dež! Polja so ozelenela.', ''); G.hrana += 15; }
  if (k === 'vihar') { G.vreme = 'vihar'; G.vremeDo = G.t + med(50, 100); kronika('Peščeni vihar je zajel mesto. Vsi so zbežali pod streho.', 'slabo'); novica('Vihar je odnesel tri klobuke in eno kokoš.', 0); for (const p of G.ljudje) if (!p.govor && p.akt && p.akt.k !== 'spi') p.akt = null; }
  if (k === 'pozar') { const s = nak(G.stavbe.filter(s => s.niv > 0 && s.p >= 1 && !['nic','spomenik','stolp'].includes(STAVBE[s.b].slog))); if (!s) return; G.pozar = { s: s.id, moc: 45, od: G.t }; G.bilPozar = G.t; for (const p of G.ljudje) if (!p.govor) p.akt = null; kronika(`Gori ${STAVBE[s.b].ime}! Ljudje tečejo z vedri.`, 'slabo'); }
  if (k === 'rop') {
    const sh = G.ljudje.find(p => p.delo === 'serif'); G.rop = { od: G.t };
    if (sh && verj(.7)) { kronika(`${vel(poklicIme(sh))} ${sh.ime} ${sh.priimek} je ${G2(sh,'pregnal','pregnala')} razbojnike iz mesta!`, 'vazno'); novica(`${sh.ime} je ${G2(sh,'pregnal','pregnala')} razbojnike!`, 2, [sh.id]); sh.vo = 100; for (const p of G.ljudje) if (p !== sh) p.odn[sh.id] = Math.min(100, p.odn[sh.id] + 6); }
    else { const n = Math.round(Math.min(G.denar * .45, 120)); G.denar -= n; G.bilRop = G.t; kronika(`Razbojniki so odnesli ${n} $ iz mestne blagajne.${sh ? '' : ' Šerifa ni.'}`, 'slabo'); novica('Razbojniki so nas oropali!', -2); for (const p of G.ljudje) p.vo -= 6; }
  }
  if (k === 'vlak') { G.vlak = { od: G.t }; const n = Math.max(0, G.hrana - 140) * .5; G.hrana -= n; G.denar += 14 + n * .5; if (dan() % 3 === 0) novica('Vlak je pripeljal pošto in dva kovčka klobukov.', 1); }
}
function skliciZbor() {
  if (G.zbor || uraDneva() < 6.5 || uraDneva() > 20) return false;
  let m = G.ideje.filter(i => i.stanje === 'ideja').sort((a, b) => b.za.length - a.za.length).slice(0, 3);
  for (let n = 0; m.length < 2 && n < 60; n++) { const i = moznaIdeja(nak(G.ljudje)); if (i && !m.includes(i)) m.push(i); }
  if (!m.length) return false;
  G.zbor = { od: G.t, faza: 0, ideje: m.map(i => i.id), i: 0, tr: 0 };
  for (const p of G.ljudje) if (!p.govor && p.akt && p.akt.k !== 'spi') p.akt = null;
  return true;
}
function korakZbora(dt) {
  const z = G.zbor, tu = G.ljudje.filter(p => p.akt && p.akt.k === 'zbor' && !p.pot.length);
  if (z.faza === 0) { if (tu.length > 40 || G.t - z.od > 95) { z.faza = 1; z.tr = 0; if (window.obZboru) obZboru(null); } return; }
  z.tr -= dt; if (z.tr > 0) return;
  if (z.faza === 1) {
    const i = G.ideje.find(x => x.id === z.ideje[z.i]); if (!i) { z.faza = 2; return; }
    const p = G.vsi[i.avtor], t = stavek('zbor_govor', p, p, { B: i.b, R: i.nad != null ? 'Prostora je premalo!' : nak(STAVBE[i.b].razlog) });
    z.govorec = p.id; z.rece = t; z.tr = 7 + t.length * .14; z.i++; if (window.obZboru) obZboru(p, t); return;
  }
  const id = z.ideje.map(i => G.ideje.find(x => x.id === i)).filter(i => i && i.stanje === 'ideja'), gl = id.map(() => []);
  for (const p of G.ljudje) { let n = -1, naj = -99; id.forEach((i, k) => { const v = (i.nad != null ? 2 : potreba(i.b)) + p.odn[i.avtor] / 18 + (p.sanje === i.b ? 8 : 0) + (i.za.includes(p.id) ? 4 : 0) + (i.b === 'hisa' && p.dom == null ? 3 : 0) + med(0, 4); if (v > naj) { naj = v; n = k; } }); if (n >= 0) gl[n].push(p.id); }
  if (id.length) { let n = 0; gl.forEach((g, k) => { if (g.length > gl[n].length) n = k; }); id[n].za = gl[n]; const izid = id.map((i, k) => `${STAVBE[i.b].ime} ${gl[k].length}`).join(', '); if (window.obZboru) obZboru(null, `Izid glasovanja: ${izid}.`); sprejmi(id[n], true); }
  G.zbor = null; for (const p of G.ljudje) if (p.akt && p.akt.k === 'zbor') { p.akt = null; p.dr = Math.min(100, p.dr + 20); }
}

// ---------- korak ----------
let naslPar = 0, nasl10 = 0;
function korak(dt) {
  const pd = dan(); G.t += dt; if (dan() !== pd) nacrtDneva();
  const u = uraDneva();
  while (G.dogodki.length && G.dogodki.some(d => d.t <= G.t)) { const i = G.dogodki.findIndex(d => d.t <= G.t); dogodek(G.dogodki.splice(i, 1)[0].k); }
  if (G.vreme !== 'jasno' && G.t > G.vremeDo) G.vreme = 'jasno';
  if (G.praznik && G.t > G.praznik.do) { kronika(`${G.praznik.ime}. Plesali so pozno v noč.`, 'ljubezen'); G.praznik = null; }
  if (G.rop && G.t - G.rop.od > 40) G.rop = null; if (G.dirka && G.t - G.dirka.od > 34) G.dirka = null; if (G.raketa && G.t - G.raketa.od > 60) G.raketa = null; if (G.vlak && G.t - G.vlak.od > 90) G.vlak = null;
  if (G.zbor) korakZbora(dt);
  if (G.pozar) {
    const s = G.stavbe.find(s => s.id === G.pozar.s), n = G.ljudje.filter(p => p.akt && p.akt.k === 'gasi' && !p.pot.length).length;
    G.pozar.moc += dt * (.55 - n * .075 * (imaStavbo('stolp') ? 1.7 : 1) * (imaStavbo('gasilci') ? 1.8 : 1));
    if (G.pozar.moc <= 0) { kronika(`Ogenj je pogašen! ${vel(STAVBE[s.b].ime)} še stoji.`, 'vazno'); novica('Skupaj smo pogasili ogenj!', 2, [], s); for (const p of G.ljudje) if (p.akt && p.akt.k === 'gasi') { p.akt = null; p.vo += 8; } G.pozar = null; }
    else if (G.pozar.moc > 100) { s.p = .45; s.niv--; s.ure = {}; if (s.niv < 1 && s.b === 'hisa') s.niv = 0; kronika(`Ogenj je požrl streho: ${STAVBE[s.b].ime}. Treba bo popraviti.`, 'slabo'); novica(`Pogorelo je. ${vel(STAVBE[s.b].ime)} potrebuje novo streho.`, -2, [], s); if (s.niv < 0) s.niv = 0; G.pozar = null; }
  }
  for (const p of [...G.pogovori]) { p.tr -= dt; if (p.tr <= 0) { p.i++; if (p.i < p.v.length) izrece(p); else { koncajPogovor(p); G.pogovori.splice(G.pogovori.indexOf(p), 1); } } }
  for (const p of G.ljudje) korakCloveka(p, dt, u);
  for (const o of G.otroci) korakOtroka(o, dt, u);
  if (G.t > nasl10 || nasl10 - G.t > 60) { nasl10 = G.t + 10; zacniGradnje(); zacniObnove(); G.cak = G.cak.filter(c => G.t - c.t < 2000);
    if (G.les > 420) G.les = 420; if (G.kamen > 320 + E() * 90) G.kamen = 320 + E() * 90; if (G.hrana > 460) G.hrana = 460; }
  if (G.t > naslPar || naslPar - G.t > 60) { naslPar = G.t + 2; srecanja(); srecanjaOtrok(); }
}
function srecanja() {
  const m = G.ljudje.filter(p => naVoljo(p) && G.t > p.mir && p.akt.k !== 'druzi' && p.akt.k !== 'dela');
  for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) {
    const a = m[i], b = m[j]; if (a.govor || b.govor || Math.abs(a.y - b.y) > 34 || Math.abs(a.x - b.x) > 46) continue;
    if (a.sr[b.id] && G.t - a.sr[b.id] < 200) continue;
    if (verj(.012 * (a.T.s + b.T.s) / 2 * (1 + Math.max(0, a.odn[b.id]) / 60))) zacniPogovor(a, b);
  }
}
function hodiPot(p, g, dt = g / 17) {
  p.hodi = 1; p.faza += dt;
  if (p.pot[0] && p.pot[0][2]) { g *= 2.3; p.vozi = 1; } else if (p.vozi) p.vozi = 0;
  while (g > 0 && p.pot.length) { const [x, y, v] = p.pot[0]; if (!v && p.vozi) { p.vozi = 0; g /= 2.3; } const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 1) p.sm = dx > 0 ? 1 : -1; p.dx = dx; p.dy = dy; if (d <= g) { p.x = x; p.y = y; p.pot.shift(); g -= d; } else { p.x += dx / d * g; p.y += dy / d * g; g = 0; } }
  if (p.vozi && p.avto) { p.avto.x = p.x; p.avto.y = p.y; if (!p.pot.length) p.vozi = 0; }
}
function zadrzi(p, dt) { if (p.cx == null) return; const d = p.cx - p.x; if (Math.abs(d) > 1) { p.x += Math.sign(d) * Math.min(Math.abs(d), dt * 14); p.hodi = 1; p.faza += dt; } else p.cx = null; }
function korakCloveka(p, dt, u) {
  const h = dt / 60, spi = p.akt && p.akt.k === 'spi' && !p.pot.length;
  p.en = mej(p.en + (spi ? 13 : -4.9) * h, 0, 100); p.si = mej(p.si - (spi ? 2.5 : 6.4) * h, 0, 100);
  p.dr = mej(p.dr - (spi ? .5 : 3 + p.T.s * .45) * h, 0, 100); p.vo = mej(p.vo - (spi ? 0 : p.si < 12 ? 2.4 : p.dom == null ? 2.5 : 1.8) * h, 0, 100);
  p.hodi = 0;
  if (p.govor) return zadrzi(p, dt);
  if (!p.akt) return odloci(p);
  if (p.pot.length) {
    if (p.akt.k === 'gasi') p.faza += dt; hodiPot(p, dt * (15 + p.T.d * .35) * (p.akt.k === 'gasi' || p.akt.k === 'skrij' ? 2 : 1), dt);
    if ((G.pozar && p.akt.k !== 'gasi' && p.akt.k !== 'spi') || (G.zbor && p.akt.k !== 'zbor' && p.akt.k !== 'spi')) p.akt = null;
    return;
  }
  const a = p.akt; a.tr -= dt; if (a.notri) p.notri = 1;
  switch (a.k) {
    case 'spi': if ((p.en > 94 && u > 5 && u < 20) || (u > 6.6 && u < 12 && p.en > 50)) { p.akt = null; p.notri = 0; } else a.tr = 10; return;
    case 'je': if (a.tr <= 0) { if (G.hrana > 1) { G.hrana -= .8; p.si = Math.min(100, p.si + 58); if (p.den > 1) { p.den -= .5; G.denar += .3; } } else { p.si += 22; p.vo -= 10; p.misel = 'Shramba je prazna. Tako ne gre več.'; } } break;
    case 'dela': delaj(p, a.w, h); if (u > 18 || (p.si < 18)) a.tr = 0; break;
    case 'gradi': { const s = G.stavbe.find(s => s.id === a.s); if (!s || s.p >= 1 || !gradi(s, p, h)) a.tr = 0; else { p.ves = Math.min(100, p.ves + h * .25); p.den += h * .3; } break; }
    case 'druzi': { const q = G.vsi[a.c], d = Math.hypot(q.x - p.x, q.y - p.y); if (naVoljo(q) && d < 62) { zacniPogovor(p, q, G.cak.find(c => c.a === p.id && c.b === q.id)); return; } if (++a.n > 3 || !naVoljo(q)) a.tr = 0; else { p.pot = pot(p, q.x + (p.x < q.x ? -26 : 26), q.y); return; } break; }
    case 'saloon': p.vo = Math.min(100, p.vo + h * 9); p.dr = Math.min(100, p.dr + h * 6); if (p.den > 1) { p.den -= h * .8; G.denar += h * .4; } break;
    case 'obisk': p.vo = Math.min(100, p.vo + h * 12); p.dr = Math.min(100, p.dr + h * 6); if (p.den > 1) { p.den -= h; G.denar += h * .7; } break;
    case 'sola': p.ves = Math.min(100, p.ves + h * 2.2); break;
    case 'cerkev': case 'knjiznica': case 'doma': case 'sprehod': p.vo = Math.min(100, p.vo + h * 6); break;
    case 'gledalisce': case 'ples': p.vo = Math.min(100, p.vo + h * 14); p.dr = Math.min(100, p.dr + h * 8); p.sm = Math.sin(G.t / 3 + p.id) > 0 ? 1 : -1; break;
    case 'gasi': if (!G.pozar) a.tr = 0; else a.tr = 5; break;
    case 'zbor': if (G.zbor) { a.tr = 5; p.sm = p.x < TRG.x ? 1 : -1; } break;
    case 'odhod': if (a.tr <= 0) return odide(p); break;
    case 'skrij': if (G.vreme === 'vihar') a.tr = 5; break;
  }
  if (a.tr <= 0) { p.akt = null; p.notri = 0; }
}
function delaj(p, w, h) {
  const f = (.75 + p.ves / 130) * (1 + E() * .45), nivo = b => { const s = stavbaOd(b); return s ? 1 + .25 * s.niv : 1; };
  p.ves = Math.min(100, p.ves + h * .22); p.den += h * .35; G.denar += h * .05;
  if (w === 'drvar') G.les += h * 1.35 * f * nivo('zaga');
  else if (w === 'rudar') { G.kamen += h * .85 * f * nivo('rudnik'); if (verj(h * (p.sanje === 'zlato' ? .012 : .0035) * nivo('rudnik'))) { const n = Math.round(med(40, 110)); G.denar += n; p.den += n / 3; p.vo = 100; kronika(`${p.ime} ${p.priimek} je ${G2(p,'našel','našla')} zlato! Mestna blagajna je bogatejša za ${n} $.`, 'vazno'); novica(`${p.ime} je ${G2(p,'našel','našla')} zlato!`, 2, [p.id]); zapomni(p, 'Zlato! Pravo zlato!'); } }
  else if (w === 'kmet') G.hrana += h * 1.05 * f * nivo('mlin') * (G.vreme === 'dez' ? 1.2 : 1);
  else if (w === 'kravar') { G.hrana += h * .85 * f * nivo('ranc'); G.denar += h * .15; }
  else if (w === 'lovec') G.hrana += h * .85 * f;
  else if (w !== 'gradbenik') { const s = stavbaOd(poklicStavba[w]); G.denar += h * .5 * f * (s ? .8 + .2 * s.niv : 1); if (w === 'opekar') G.kamen += h * 2.2; if (w === 'pek' || w === 'mlinar' || w === 'rancer' || w === 'vrtnar') G.hrana += h * 1.2 * f; }
}
// Posnetek mesta pred odsotnostjo in razlika po njej: iz tega nastane poročilo
const posnetek = () => ({ t: G.t, doba: doba(), raz: Math.max(0, razvoj()), pog: G.stPog, streha: G.ljudje.length - brezdomni().length, ljudi: G.ljudje.length + G.otroci.length, niv: Object.fromEntries(G.stavbe.map(s => [s.id, s.niv])), par: G.vsi.map(p => p.par), delo: G.vsi.map(p => p.delo) });
const steviloHis = n => n + ' ' + (n % 100 === 1 ? 'hiša' : n % 100 === 2 ? 'hiši' : n % 100 === 3 || n % 100 === 4 ? 'hiše' : 'hiš');
function porocilo(o, sekund) {
  const nove = G.stavbe.filter(s => s.niv > 0 && !o.niv[s.id]), his = nove.filter(s => s.b === 'hisa').length, pov = [...new Set(G.stavbe.filter(s => o.niv[s.id] && s.niv > o.niv[s.id]).map(s => STAVBE[s.b].ime))];
  const por = G.vsi.filter((p, i) => p.par != null && o.par[i] == null && p.id < p.par).map(p => `${p.ime} in ${G.vsi[p.par].ime}`);
  const sl = G.kronika.filter(k => k.t > o.t && (k.v === 'slabo' || /pogašen|pregnal| zlato!/.test(k.b)));
  return { od: o.t, do: G.t, sekund, doba: [o.doba, doba()], raz: [o.raz, Math.max(0, razvoj())], streha: [o.streha, G.ljudje.length - brezdomni().length], ljudi: [o.ljudi, G.ljudje.length + G.otroci.length],
    ...Object.fromEntries(['rojstvo','prihod','odhod','selitev','doba','obnova','izum'].map(v => [v === 'doba' ? 'doba2' : v, G.kronika.filter(k => k.t > o.t && k.v === v).slice(0, 8).map(k => k.b)])), pog: G.stPog - o.pog,
    nove: [...nove.filter(s => s.b !== 'hisa').map(s => STAVBE[s.b].ime), ...(his ? [steviloHis(his)] : [])], pov, por, delo: G.vsi.filter((p, i) => !p.odsel && !p.otrok && p.delo !== o.delo[i] && !PROSTI.includes(p.delo)).map(p => `${p.ime} je ${poklicIme(p)}`),
    dogodki: sl.slice(0, 5).map(k => `${Math.floor(k.t / 1440) + 1}. dan: ${k.b}`), gradijo: G.stavbe.filter(s => s.p < 1).map(s => STAVBE[s.b].ime) };
}
// Hitro dohitevanje, ko igre nekaj časa ni bilo odprte
function dohiti(min, k = 1) { const o = [window.obPogovoru, window.obVrstici, window.obKoncu, window.obZboru]; window.obPogovoru = window.obVrstici = window.obKoncu = window.obZboru = null; for (let i = 0; i < min; i += k) korak(k); [window.obPogovoru, window.obVrstici, window.obKoncu, window.obZboru] = o; }

// Strnjen zapis: odnosi samo med tistimi, ki so zdaj tu; za odseljene ostane le osnova
function strniOsebo(p, tu) {
  if (p.odsel) { const o = {}; for (const k of ['id','z','par','parT','starsi','otrok','roj','odrT','prihod','odsel','kam','iz','delo']) if (p[k] != null && p[k] !== false) o[k] = p[k]; o.spomin = p.spomin.slice(0, 2); return o; }
  const { opis, T, pot, akt, caka, napaka, govori, odn, sr, vozi, dx, dy, hodi, cx, govor, ime, priimek, vzklik, skl, leta, spol, ...q } = p; q.o = tu.map(id => Math.round(odn[id] || 0)); q.sr = {}; const s1 = []; // s1: znanci brez vtisa, s0: vtis brez srečanja, vsi drugi z vtisom so znanci
  for (const i in sr) if (tu.includes(+i)) { if (G.t - sr[i] < 2880 && sr[i] > 1) q.sr[i] = Math.round(sr[i]); else if (!Math.round(odn[i])) s1.push(i); } q.s1 = s1.join(','); q.s0 = tu.filter(i => Math.round(odn[i]) && !sr[i]).join(',');
  q.zad = {}; for (const i in p.zad) if (tu.includes(+i) && (tu.length < 90 || G.t - (sr[i] || 0) < 5760)) q.zad[i] = p.zad[i]; if (tu.length > 110) q.spomin = p.spomin.slice(0, 9); for (const k of ['x','y','en','si','dr','vo','den','ves','faza','mir']) q[k] = Math.round(q[k] * 10) / 10; return q;
}
