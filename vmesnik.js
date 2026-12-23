// Vmesnik: kamera, zavihki, kartica prebivalca, klepet s Claudom, shranjevanje.
{
const $ = i => document.getElementById(i), cv = $('svet'), cx = cv.getContext('2d'), vs = $('vsebina'), panel = $('panel');
const el = (t, r, ...o) => { const e = document.createElement(t); if (r) e.className = r; for (const x of o) if (x != null) e.append(x); return e; };
const gumb = (r, t, f) => { const b = el('button', r, t); b.type = 'button'; b.onclick = f; return b; };
const mirno = matchMedia('(prefers-reduced-motion:reduce)').matches;
let hitrost = 1, zavihek = 'pogovori', filter = 'vsi', visina = null, sample = null, db = null, dbDoc = null, isce = '', razvrsti = 'ime', delaClaude = null;

// ---------- velikost in kamera ----------
const siroko = () => innerWidth >= 820;
function postavi() {
  if (!siroko()) panel.style.height = visina == null ? '' : visina + 'px';
  dpr = Math.min(2, devicePixelRatio || 1); vw = siroko() ? innerWidth - 390 : innerWidth; vh = innerHeight; spodaj = siroko() ? 0 : panel.offsetHeight; zgoraj = document.querySelector('header').offsetHeight;
  cv.style.width = vw + 'px'; if (cv.width !== Math.round(vw * dpr) || cv.height !== Math.round(vh * dpr)) { cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); }
  const b = spodaj + 10; $('levo').style.cssText = `left:10px;bottom:${b}px`; $('hitrost').style.cssText = `right:${(siroko() ? 390 : 0) + 10}px;bottom:${b}px`;
}
addEventListener('resize', postavi);
const prsti = new Map(); let zac = null, tek = null;
cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch {} prsti.set(e.pointerId, [e.clientX, e.clientY]); tek = null; if (prsti.size === 1) zac = { x: e.clientX, y: e.clientY, t: performance.now(), m: 0 }; else zac = null; });
cv.addEventListener('pointermove', e => {
  const p = prsti.get(e.pointerId); if (!p) return; const n = [e.clientX, e.clientY];
  if (prsti.size === 1) { const dx = n[0] - p[0], dy = n[1] - p[1]; if (zac) zac.m = Math.max(zac.m, Math.hypot(n[0] - zac.x, n[1] - zac.y)); if (!zac || zac.m > 7) { kam.x -= dx / kam.z; kam.y -= dy / kam.z; kam.sledi = null; } }
  else { const [a, b] = [...prsti.entries()].slice(0, 2), q = a[0] === e.pointerId ? b[1] : a[1], d0 = Math.hypot(p[0] - q[0], p[1] - q[1]), d1 = Math.hypot(n[0] - q[0], n[1] - q[1]), mx = (n[0] + q[0]) / 2, my = (n[1] + q[1]) / 2; povecaj(d1 / Math.max(20, d0), mx, my); kam.x -= (n[0] - p[0]) / 2 / kam.z; kam.y -= (n[1] - p[1]) / 2 / kam.z; }
  prsti.set(e.pointerId, n);
});
const spusti = e => { prsti.delete(e.pointerId); if (e.type === 'pointerup' && zac && zac.m <= 7 && performance.now() - zac.t < 600) tap(e.clientX, e.clientY); zac = null; };
cv.addEventListener('pointerup', spusti); cv.addEventListener('pointercancel', spusti);
cv.addEventListener('wheel', e => { e.preventDefault(); tek = null; povecaj(Math.exp(-e.deltaY * .0014), e.clientX, e.clientY); }, { passive: false });
function povecaj(k, x, y) { const wx = izX(x), wy = izY(y); kam.z *= k; omeji(); kam.x = wx - (x - vw / 2) / kam.z; kam.y = wy - (y - vidna() / 2) / kam.z; omeji(); }
function tap(x, y) {
  let naj = null, d = 26; for (const p of tukaj()) { if (p.notri) continue; const q = Math.hypot(vX(p.x) - x, vY(p.y - 18) - y); if (q < d) { d = q; naj = p; } }
  if (naj) return izberi(naj.id);
  const wx = izX(x), wy = izY(y), s = G.stavbe.filter(s => STAVBE[s.b].slog !== 'nic' && Math.abs(wx - s.x) < STAVBE[s.b].w / 2 + 6 && wy < s.y + 12 && wy > s.y - STAVBE[s.b].h * 1.2).sort((a, b) => b.y - a.y)[0];
  if (s) return odpriStavbo(s); if (izbran != null || izbS != null) { izbran = izbS = null; kam.sledi = null; narisiZavihek(); }
}
function polet(x, y, z, t = 700) { if (mirno) { kam.x = x; kam.y = y; if (z) kam.z = z; return; } tek = { x0: kam.x, y0: kam.y, z0: kam.z, x, y, z: z || kam.z, t: 0, T: t }; }

// ---------- izbor ----------
function izberi(id) { izbran = id; izbS = null; const p = G.vsi[id]; kam.sledi = p.odsel ? null : id; if (!p.odsel) polet(p.x, p.y - 20, Math.max(kam.z, .95)); if (!siroko() && panel.offsetHeight < 200) { visina = null; postavi(); } narisiZavihek(); vs.scrollTop = 0; }
function odpriStavbo(s) { izbS = s.id; izbran = null; kam.sledi = null; if (!siroko() && panel.offsetHeight < 200) { visina = null; postavi(); } narisiZavihek(); vs.scrollTop = 0; }

// ---------- pogovori ----------
const kartice = []; let cakajo = 0;
const VRSTE_F = { vsi: 'Vsi', ideja: 'Zamisli', novica: 'Novice', ljubezen: 'Ljubezen', otroci: 'Otroci', prepir: 'Prepiri', ai: 'Claude' };
const vFiltru = k => filter === 'vsi' || (filter === 'ai' ? k.ai : (k.vr || []).includes(filter));
window.obPogovoru = p => { const k = { id: p.id, a: p.a, b: p.b, kje: p.kje, tema: p.tema, t: p.t, ai: p.ai, vr: p.vr, l: [] }; kartice.unshift(k); if (kartice.length > 70) kartice.pop(); };
window.obVrstici = (p, l) => {
  const k = kartice.find(k => k.id === p.id); if (!k) return; k.l.push([l.kdo ? p.b : p.a, l.t]);
  if (prehitro || zavihek !== 'pogovori' || izbran != null || izbS != null || !vFiltru(k)) return;
  const d = k.dom && k.dom.isConnected ? k.dom : null; if (d) { d.append(vrst(k.l[k.l.length - 1])); return; }
  if (vs.scrollTop > 140) { cakajo++; const n = $('novi'); if (n) { n.hidden = false; n.textContent = 'Novi pogovori: ' + cakajo; } return; }
  const s = $('seznam'); if (s) { const o = s.querySelector('.opomba'); if (o) o.remove(); s.prepend(kartica(k)); while (s.children.length > 40) s.lastChild.remove(); }
};
window.obKoncu = null;
window.obZboru = (p, t) => { let k = kartice.find(k => k.zbor === G.zbor.od); if (!k) { k = { id: 'z' + G.zbor.od, zbor: G.zbor.od, t: G.t, kje: 'na trgu', l: [], vr: ['ideja'] }; kartice.unshift(k); } if (t) { k.l.push([p ? p.id : null, t]); if (!p) povej(t); } if (zavihek === 'pogovori' && izbran == null && izbS == null) { const s = $('seznam'); if (s) { if (k.dom && k.dom.isConnected) k.dom.remove(); s.prepend(kartica(k)); } } };
const vrst = ([id, t]) => el('p', '', id == null ? null : el('b', '', G.vsi[id].ime + ': '), t);
function kartica(k) {
  const d = el('div', 'pog' + (k.ai ? ' ai' : '')), g = gumb('g', '', () => { if (k.zbor) return polet(TRG.x, TRG.y + 20, .9); const p = G.vsi[k.a]; kam.sledi = null; polet(p.x, p.y - 20, Math.max(kam.z, 1)); });
  g.append(el('b', '', k.zbor ? 'Zbor meščanov' : G.vsi[k.a].ime + ' in ' + G.vsi[k.b].ime), el('small', '', `${k.kje}, ${cas(k.t)}${k.ai ? ', piše Claude' : ''}`)); d.append(g); for (const l of k.l) d.append(vrst(l)); return k.dom = d;
}
function pogovoriTab() {
  vs.append(claudeGumb()); const c = el('div', 'cipi');
  for (const f in VRSTE_F) { if (f === 'ai' && !sample) continue; const b = gumb('', VRSTE_F[f], () => { filter = f; narisiZavihek(); }); b.setAttribute('aria-pressed', filter === f); c.append(b); } vs.append(c);
  const n = gumb('', '', () => { vs.scrollTop = 0; narisiZavihek(); }); n.id = 'novi'; n.hidden = true; cakajo = 0; const s = el('div'); s.id = 'seznam'; const m = kartice.filter(vFiltru).filter(k => k.l.length).slice(0, 40);
  if (!m.length) s.append(el('p', 'opomba', filter === 'vsi' ? 'Mesto se prebuja. Prvi pogovori se bodo pojavili vsak čas.' : 'Takih pogovorov še ni bilo. Počakaj malo ali pospeši čas.')); for (const k of m) s.append(kartica(k)); vs.append(n, s);
}
function claudeGumb() {
  const d = el('div'); if (!sample) return d;
  const b = gumb('glavni', delaClaude ? 'Ustavi razmišljanje' : 'Naj razmislijo s Claudom', () => delaClaude ? delaClaude.abort() : razmislijo()); b.id = 'b-claude'; const o = el('p', 'opomba', stanjeClaude); o.id = 'o-claude'; d.append(b, o); return d;
}
let stanjeClaude = 'Claude jim napiše nove pogovore in odločitve, ki jih potem res izpeljejo. Porabi nekaj tvoje kvote.';
function claudeStanje(t) { stanjeClaude = t; if ($('o-claude')) $('o-claude').textContent = t; if ($('b-claude')) $('b-claude').textContent = delaClaude ? 'Ustavi razmišljanje' : 'Naj razmislijo s Claudom'; }

// ---------- ljudje ----------
const KAJ = { spi: 'spi', je: 'jé', dela: 'dela', gradi: 'gradi', druzi: 'išče družbo', saloon: 'je v saloonu', cerkev: 'je v cerkvi', sola: 'je pri pouku', knjiznica: 'bere', gledalisce: 'gleda predstavo', ples: 'pleše', sprehod: 'je na sprehodu', doma: 'počiva doma', zbor: 'je na zboru', gasi: 'gasi požar', skrij: 'se skriva pred viharjem', igra: 'se igra', zibka: 'spi v zibelki', pomaga: 'pomaga pri delu', odhod: 'odhaja iz mesta', prihod: 'prihaja v mesto' };
function pocne(p) {
  if (p.vozi && !p.odsel) return p.akt && p.akt.k === 'dela' ? 'se pelje na delo' : 'vozi avto';
  if (p.odsel) return `${G2(p, 'odšel', 'odšla')} ${p.kam || 'drugam'}`;
  if (p.govor) { const g = G.pogovori.find(g => g.id === p.govor); if (g) return 'se pogovarja ' + zNekom(G.vsi[g.a === p.id ? g.b : g.a]); }
  if (!p.akt) return 'razmišlja'; if (p.akt.k === 'dela') { const w = p.akt.w; return p.pot.length ? 'gre na delo' : ({ drvar: 'seka les', rudar: 'koplje kamen', kmet: 'dela na polju', kravar: 'pazi čredo', lovec: 'lovi', gradbenik: 'pripravlja les' })[w] || 'dela ' + STAVBE[poklicStavba[w]].v; }
  if (p.akt.k === 'obisk') return (p.pot.length ? 'gre ' + STAVBE[p.akt.b].kam : 'je ' + STAVBE[p.akt.b].v); if (p.akt.k === 'gradi') { const s = G.stavbe.find(s => s.id === p.akt.s); return 'gradi: ' + (s ? STAVBE[s.b].ime : ''); } return KAJ[p.akt.k] || '';
}
const slike = {}; const slika = (p, s) => { const k = p.id + '_' + s + p.delo + !!p.otrok; const o = slike[k] || (slike[k] = portret(p, s)); const n = o.cloneNode(); n.getContext('2d').drawImage(o, 0, 0); return n; };
function ljudjeTab() {
  const v = el('div', 'vrsta'), i = el('input'), s = el('select'); i.type = 'search'; i.id = 'isci'; i.placeholder = 'Ime ali poklic'; i.setAttribute('aria-label', 'Išči prebivalca'); i.value = isce; i.oninput = () => { isce = i.value; ljudjeSeznam(); };
  s.id = 'razvrsti'; s.setAttribute('aria-label', 'Razvrsti'); for (const [k, t] of [['ime', 'Po imenu'], ['poklic', 'Po poklicu'], ['vo', 'Najbolj veseli'], ['den', 'Najbogatejši'], ['pr', 'Najbolj priljubljeni'], ['mladi', 'Najmlajši'], ['stari', 'Najstarejši']]) { const o = el('option', '', t); o.value = k; s.append(o); } s.value = razvrsti; s.onchange = () => { razvrsti = s.value; ljudjeSeznam(); };
  v.append(i, s); const l = el('div'); l.id = 'ljudje'; vs.append(v, l); ljudjeSeznam();
}
const priljub = p => G.ljudje.reduce((a, q) => a + q.odn[p.id], 0);
function ljudjeSeznam() {
  const l = $('ljudje'); if (!l) return; const q = isce.trim().toLowerCase(), m = tukaj().filter(p => !q || (p.ime + ' ' + p.priimek + ' ' + poklicIme(p)).toLowerCase().includes(q));
  m.sort({ ime: (a, b) => a.ime.localeCompare(b.ime, 'sl'), poklic: (a, b) => poklicIme(a).localeCompare(poklicIme(b), 'sl'), vo: (a, b) => b.vo - a.vo, den: (a, b) => b.den - a.den, pr: (a, b) => priljub(b) - priljub(a), mladi: (a, b) => starost(a) - starost(b), stari: (a, b) => starost(b) - starost(a) }[razvrsti]);
  l.replaceChildren(...m.map(p => { const t = el('small'); t.dataset.p = p.id; t.textContent = poklicIme(p) + ', ' + pocne(p); const b = gumb('clo', slika(p, 44), () => izberi(p.id)); b.append(el('span', '', el('b', '', p.ime + ' ' + p.priimek), t)); if (razvrsti === 'den') b.append(Math.round(p.den) + ' $'); if (razvrsti === 'vo') b.append(Math.round(p.vo) + ' %'); if (/mladi|stari/.test(razvrsti)) b.append(letS(starost(p))); return b; }));
  if (!m.length) l.append(el('p', 'opomba', 'Nihče s tem imenom ne živi v Suhi Grapi.'));
}

// ---------- kartica prebivalca ----------
const sanjeBesedilo = p => p.otrok ? '' : STAVBE[p.sanje] ? (imaStavbo(p.sanje) ? `Sanje ${oStavbi(p.sanje)} so se uresničile.` : `Sanja ${oStavbi(p.sanje)}.`) : vel(SANJE[p.sanje]((m, f) => G2(p, m, f))) + '.';
function osebaTab(p) {
  vs.append(gumb('nazaj', '‹ Nazaj', () => { izbran = null; kam.sledi = null; narisiZavihek(); }));
  const h = el('div', 'kdo', slika(p, 72)), t = el('div', '', el('h2', '', p.ime + ' ' + p.priimek), el('div', '', `${vel(poklicIme(p))}, ${letS(starost(p))}`)); const pc = el('div', 'opomba'); pc.id = 'pocne'; pc.style.marginTop = '2px'; t.append(pc); h.append(t); vs.append(h);
  const m = el('p', 'misel'); m.id = 'misel'; vs.append(m, el('p', '', `${vel(p.opis)}. ${sanjeBesedilo(p)}`));
  if (!p.otrok && !p.odsel) {
  vs.append(el('h3', '', 'Pogovori se ' + zNekom(p))); const k = el('div', 'klepet'); k.id = 'klepet'; k.setAttribute('aria-live', 'polite'); vs.append(k); klepetRisi(p);
  if (sample) { const f = el('form', 'vrsta'), i = el('input'); i.type = 'text'; i.id = 'sporoci'; i.placeholder = `Reci kaj ${sklon(p, 'd')}`; i.autocomplete = 'off'; i.maxLength = 400; i.setAttribute('aria-label', 'Tvoje sporočilo'); const b = el('button', 'drugi', 'Reci'); f.append(i, b); f.onsubmit = e => { e.preventDefault(); const t = i.value.trim(); if (t && !p.caka) { i.value = ''; vprasaj(p, t); } }; vs.append(f); }
  const v = el('div', 'vrsta'), s = el('select'); s.id = 'zamisel'; s.setAttribute('aria-label', 'Stavba, ki jo predlagaš'); for (const b of B_ID) if (potreba(b) > 0 || (b === 'hisa' && prostiLot()) || (OD[b] && !G.stavbe.some(x => x.b === b))) { const o = el('option', '', vel(STAVBE[b].ime)); o.value = b; s.append(o); } if (s.options.length) { v.append(s, gumb('drugi', 'Predlagaj', () => predlagaj(p, s.value))); vs.append(v); }
  }
  const dr = el('div'); dr.id = 'druzina'; vs.append(dr);
  const me = el('div', 'mere'); me.id = 'mere'; vs.append(el('h3', '', 'Kako mu gre'.replace('mu', G2(p, 'mu', 'ji'))), me);
  const od = el('div'); od.id = 'odnosi'; vs.append(od); const sp = el('div'); sp.id = 'spomini'; vs.append(sp); osebaOsvezi(p, true);
}
function osebaOsvezi(p, vse) {
  if (!$('misel')) return; if (p.odsel && kam.sledi === p.id) kam.sledi = null; $('pocne').textContent = vel(pocne(p)); const g = p.govor && G.pogovori.find(g => g.id === p.govor); const l = g && g.v[g.i]; $('misel').textContent = l && (l.kdo ? g.b : g.a) === p.id ? '»' + l.t + '«' : p.odsel ? 'Mislim na vas. Prah Suhe Grape imam še vedno na škornjih.' : p.misel || 'Kaj naj zdaj naredim?';
  $('mere').replaceChildren(...[['Energija', p.en], ['Sitost', p.si], ['Družba', p.dr], ['Veselje', p.vo], ['Spretnost', p.ves]].map(([n, v]) => { const i = el('i', v < 25 ? 'slabo' : ''); i.style.width = Math.round(v) + '%'; return el('div', 'mera', n, el('div', 'pas', i)); }), el('div', 'mera', ...(p.otrok ? [] : [`Prihranki: ${Math.round(p.den)} $`, el('br')]), p.odsel ? 'Ne živi več tukaj' : domTocka(p).s ? 'Živi ' + STAVBE[domTocka(p).s.b].v : E() > 1 ? 'Živi v prikolici' : 'Živi v šotoru', ...(p.avto ? [el('br'), 'Ima avto'] : []), ...(p.mika ? [el('br'), 'Razmišlja o odhodu'] : [])));
  if (!vse && osebaOsvezi.t && performance.now() - osebaOsvezi.t < 4000) return; osebaOsvezi.t = performance.now();
  const sorod = q => p.par === q.id ? G2(q, 'mož', 'žena') : (p.starsi || []).includes(q.id) ? G2(q, 'ata', 'mama') : (q.starsi || []).includes(p.id) ? G2(q, 'sin', 'hči') : p.starsi && q.starsi && p.starsi.some(i => q.starsi.includes(i)) ? G2(q, 'brat', 'sestra') : null;
  const druz = G.vsi.filter(q => q !== p && sorod(q)); $('druzina').replaceChildren(...(druz.length || p.pric ? [el('h3', '', 'Družina'), el('div', 'vezi', ...druz.map(q => { const b = gumb('', '', () => izberi(q.id)); b.append(q.ime + ' ', el('small', '', `${sorod(q)}, ${letS(starost(q))}${q.odsel ? ', ' + pocne(q) : ''}`)); return b; })), ...(p.pric ? [el('p', 'opomba', 'Pričakujeta otroka.')] : [])] : []));
  const m = tukaj().filter(q => q !== p && p.sr[q.id] && !sorod(q)).sort((a, b) => p.odn[b.id] - p.odn[a.id]), pr = m.filter(q => p.odn[q.id] > 14).slice(0, 5), so = m.filter(q => p.odn[q.id] < -14).slice(-3);
  const vez = q => { const b = gumb('', '', () => izberi(q.id)), o = p.odn[q.id]; b.append(q.ime + ' ', el('small', '', p.zalj === q.id ? 'ljubezen' : o > 60 ? G2(q, 'najboljši prijatelj', 'najboljša prijateljica') : o > 0 ? G2(q, 'prijatelj', 'prijateljica') : 'zamera')); return b; };
  $('odnosi').replaceChildren(...(pr.length || so.length ? [el('h3', '', 'Vezi'), el('div', 'vezi', ...pr.map(vez), ...so.map(vez))] : []));
  $('spomini').replaceChildren(...(p.spomin.length ? [el('h3', '', 'Spomini'), el('ul', 'sp', ...p.spomin.map(s => el('li', '', el('small', '', `${Math.floor(s.t / 1440) + 1}. dan`), s.b)))] : []));
}
function klepetRisi(p) { const k = $('klepet'); if (!k || izbran !== p.id) return; k.replaceChildren(...p.klepet.slice(-10).map(x => el('p', x.j ? 'jaz' : 'on', x.t))); if (p.caka) k.append(el('p', 'on', p.ime + ' razmišlja …')); if (p.napaka) k.append(el('p', 'opomba', p.napaka)); if (k.lastChild && p.klepet.length && klepetRisi.p === p.id) k.lastChild.scrollIntoView({ block: 'nearest' }); klepetRisi.p = p.id; }
function predlagaj(p, b) {
  const S = STAVBE[b]; p.klepet.push({ j: 1, t: `Kaj, ko bi mesto dobilo ${S.acc}?` }); const jaz = { id: p.id, ime: 'prijatelj', spol: 'm', skl: '' };
  const o = potreba(b) > 0 && p.sanje === b || potreba(b) * 1.4 + p.T.a * .45 + med(-2, 3) > 4;
  if (!potreba(b)) p.klepet.push({ t: (OD[b] || 0) > razvoj() ? 'Mesto je še premajhno za kaj takega. Vprašaj me spet, ko nas bo več pod streho.' : 'To že imamo ali pa ravno gradimo!' });
  else if (ideja(p.ideja) && ideja(p.ideja).b !== b) p.klepet.push({ t: stavek('ideja_ne_druga', p, jaz, { C: ideja(p.ideja).b, Q: '' }) });
  else if (o) { novaIdeja(p, b); p.klepet.push({ t: nak([`${p.vzklik} Dobra zamisel. Takoj grem prepričevat druge.`, `${nak(S.razlog)} Prav imaš, lotim se tega.`]) }); p.obljuba = { k: 'druzi', do: G.t + 300 }; if (!p.govor && p.akt && p.akt.k !== 'spi') p.akt = null; }
  else p.klepet.push({ t: stavek('ideja_ne', p, jaz, {}) }); if (p.klepet.length > 24) p.klepet.splice(0, p.klepet.length - 24); klepetRisi(p);
}

// ---------- razvoj ----------
function razvojTab() {
  vs.dataset.d = [dan(), E()].join();
  const r = razvoj(), i = DOBE.findIndex(d => d[0] > r), n = DOBE[i], pr = DOBE[(i < 0 ? DOBE.length : i) - 1];
  vs.append(el('b', '', n ? `${doba()}. Do stopnje »${n[1]}« manjka še ${n[0] - r} gradenj.`.replace(/še (\d+) gradenj/, (_, k) => `še ${k} ${k % 100 == 1 ? 'gradnja' : k % 100 == 2 ? 'gradnji' : k % 100 == 3 || k % 100 == 4 ? 'gradnje' : 'gradenj'}`) : `${doba()}. Suha Grapa je na zemljevidu!`)); if (n) { const q = el('i'); q.style.width = (r - pr[0]) / (n[0] - pr[0]) * 100 + '%'; vs.append(el('div', 'pas', q)); }
  const st = (G.stat || []).slice(-30); if (st.length > 2) { const m = Math.max(1, ...st.map(x => x[1])), g = el('div', 'graf'); g.setAttribute('role', 'img'); g.setAttribute('aria-label', `Razvoj od ${st[0][0]}. do ${st[st.length - 1][0]}. dne: od ${st[0][1]} do ${st[st.length - 1][1]} gradenj`); for (const x of st) { const i = el('i'); i.style.height = Math.max(3, x[1] / m * 100) + '%'; i.title = `${x[0]}. dan: ${x[1]}`; g.append(i); } vs.append(el('h3', '', 'Napredek po dnevih'), g, el('div', 'os', el('span', '', `${st[0][0]}. dan: ${st[0][1]}`), el('span', '', `${st[st.length - 1][0]}. dan: ${st[st.length - 1][1]} gradenj`))); }
  { const e = E(), k = Object.keys(KLJUCNE).find(b => KLJUCNE[b] === e + 1), l = el('ol', 'dobe'); DOBE_E.forEach((t, i) => l.append(el('li', i < e ? 'bila' : i === e ? 'zdaj' : '', t))); vs.append(el('h3', '', 'Dobe mesta'), l); const st = k && G.stavbe.find(s => s.b === k), pg = k && pogojKljuca(k);
    vs.append(el('p', 'opomba', !k ? `Naprej ni več načrta: mesto izumlja in leti, kamor hoče. Odprav v vesolje: ${G.odprav || 0}.` : st ? `Gradijo ključno stavbo za naslednjo dobo: ${STAVBE[k].ime}.` : pg ? `Naslednja: ${DOBE_E[e + 1].toLowerCase()}. Odpre jo ${STAVBE[k].ime}. Prej potrebujejo: ${pg}.` : `Naslednja: ${DOBE_E[e + 1].toLowerCase()}. Meščani zdaj lahko predlagajo: ${STAVBE[k].ime}.`)); }
  { const l = el('ul', 'nap'); l.id = 'napoved'; for (const [n, t] of napoved()) l.append(el('li', '', el('b', '', n), t)); vs.append(el('h3', '', 'Napoved'), l); }
  if ((G.kolonije || []).length) { const l = el('ul', 'sp'); for (const k of [...G.kolonije].sort((a, b) => b.preb - a.preb).slice(0, 12)) l.append(el('li', '', `${k.i} ${k.kje}: ${ljudiS(k.preb)}`)); const s = G.kolonije.reduce((v, k) => v + k.preb, 0); vs.append(el('h3', '', 'Kolonije Suhe Grape'), el('p', '', `Prebivalcev v kolonijah: ${s}. Skupaj z mestom: ${s + G.ljudje.length + G.otroci.length}.`), l); }
  if ((G.izumi || []).length) vs.append(el('h3', '', 'Izumi'), el('p', '', 'Meščani so izumili ' + G.izumi.slice(-7).reverse().join(', ') + '.'));
  const d = el('div'); d.id = 'razvoj'; vs.append(d); razvojOsvezi();
}
function razvojOsvezi() {
  const d = $('razvoj'); if (!d) return; const o = [], gr = G.stavbe.filter(s => s.p < 1), pas = v => { const i = el('i'); i.style.width = Math.round(Math.min(1, v) * 100) + '%'; return el('div', 'pas', i); };
  o.push(el('h3', '', 'Zdaj gradijo')); for (const s of gr) { const m = mankaZa(s), n = G.ljudje.filter(p => p.akt && p.akt.k === 'gradi' && p.akt.s === s.id && !p.pot.length).length, b = gumb('gradnja', '', () => { polet(s.x, s.y - 40, 1); }); b.append(el('b', '', (s.obn != null ? 'Nova podoba: ' : s.niv ? 'Povečava: ' : '') + vel(STAVBE[s.b].ime)), pas(s.p), el('small', '', `${Math.round(s.p * 100)} %${m ? `, čaka na ${m}` : `, na gradbišču: ${n}`}`)); o.push(b); } if (!gr.length) o.push(el('p', 'opomba', 'Trenutno nič. Ljudje se morajo najprej dogovoriti.'));
  const cak = G.ideje.filter(i => i.stanje === 'sprejeto'); if (cak.length) o.push(el('p', 'opomba', 'Sprejeto, čaka na vrsto: ' + cak.map(i => STAVBE[i.b].ime).join(', ') + '.'));
  const id = G.ideje.filter(i => i.stanje === 'ideja').sort((a, b) => b.za.length - a.za.length); o.push(el('h3', '', 'Zamisli, za katere nabirajo glasove')); for (const i of id) { const a = G.vsi[i.avtor], b = gumb('gradnja', '', () => izberi(a.id)); b.append(el('b', '', (i.nad != null ? 'Povečava: ' : '') + vel(STAVBE[i.b].ime)), pas(i.za.length / prag()), el('small', '', `${a.ime} ${a.priimek}: ${i.za.length} od ${prag()} glasov`)); o.push(b); } if (!id.length) o.push(el('p', 'opomba', 'Nihče nima odprte zamisli. Prišepni jo komu.'));
  const st = {}; for (const s of G.stavbe) if (s.niv) (st[s.b] = st[s.b] || []).push(s); o.push(el('h3', '', 'Stoji v mestu'), el('div', 'stav', ...Object.keys(st).map(b => { const x = gumb('', '', () => { const s = st[b][0]; odpriStavbo(s); polet(s.x, s.y - 40, 1); }); x.append(vel(STAVBE[b].ime) + (st[b].length > 1 ? ' ' + st[b].length + '×' : ''), st[b].length === 1 && st[b][0].niv > 1 ? el('small', '', ' stopnja ' + st[b][0].niv) : ''); return x; })));
  o.push(el('p', 'opomba', `Odraslih: ${G.ljudje.length}, otrok: ${G.otroci.length}. ${E() > 1 ? 'V prikolicah' : 'V šotorih'} še živi: ${brezdomni().length}. Avtomobilov: ${G.ljudje.filter(p => p.avto).length}. Vseh pogovorov doslej: ${G.stPog}.`)); d.replaceChildren(...o);
}
function stavbaTab(s) {
  const S = STAVBE[s.b]; vs.append(gumb('nazaj', '‹ Nazaj', () => { izbS = null; narisiZavihek(); }), el('div', 'kdo', el('h2', '', vel(S.ime))));
  const lj = STAN[s.b] ? [...stanovalci(s), ...G.otroci.filter(o => { const d = domTocka(o).s; return d && d.id === s.id; })] : G.ljudje.filter(p => S.poklic && p.delo === S.poklic), a = s.avtor != null && G.vsi[s.avtor];
  vs.append(el('p', '', s.p < 1 ? `${s.obn != null ? 'Prenova' : s.niv ? 'Povečava' : 'Gradnja'}: ${Math.round(s.p * 100)} %.${mankaZa(s) ? ` Delo stoji, ker ni ${mankaZa(s) === 'les' ? 'lesa' : 'kamna'}.` : ''}` : `Stopnja ${s.niv} od 3.${s.mod ? ' Podoba: ' + ['', 'opeka', 'petdeseta leta', 'steklo in beton', 'zelena prihodnost', 'pametno steklo', 'biser', 'zvezdno steklo'][s.mod] + '.' : E() && !PRENOVA.has(s.b) && !NOVE[s.b] ? ' Ostaja takšna kot nekoč, ker je del dediščine.' : ''}`)); if (a) vs.append(el('p', '', `Zamisel je ${G2(a, 'dal', 'dala')} ${a.ime} ${a.priimek}: »${nak(S.razlog)}«`));
  if (lj.length) { vs.append(el('h3', '', STAN[s.b] ? 'Tu živijo' : 'Tu dela')); for (const p of lj) { const b = gumb('clo', slika(p, 44), () => izberi(p.id)); b.append(el('span', '', el('b', '', p.ime + ' ' + p.priimek), el('small', '', pocne(p)))); vs.append(b); } }
}
// ---------- poročilo o odsotnosti ----------
const casPravi = s => { const h = Math.round(s / 3600); return s < 5400 ? `${Math.round(s / 60)} min` : h < 48 ? `${h} h` : `${Math.round(h / 24)} dni`; };
const casMesta = m => { const d = Math.floor(m / 1440), h = Math.round(m % 1440 / 60); return d ? dni(d) + (h && d < 5 ? ` in ${h} h` : '') : `${h} h`; };
function porociloHtml(p) {
  const d = el('div', 'por'), v = (n, t) => t && t.length ? d.append(el('h3', '', n), Array.isArray(t) ? el('ul', 'sp', ...t.map(x => el('li', '', x))) : el('p', '', t)) : 0;
  d.append(el('p', '', `Tvoja odsotnost: ${casPravi(p.sekund)}. V mestu medtem: ${casMesta(p.do - p.od)}.`));
  const s = el('div', 'stev'); for (const [n, a, b] of [['Razvoj', p.raz[0], p.raz[1]], ['Prebivalci', p.ljudi ? p.ljudi[0] : 50, p.ljudi ? p.ljudi[1] : 50]]) s.append(el('div', '', el('b', '', a === b ? String(b) : `${a} → ${b}`), n)); s.append(el('div', '', el('b', '', '+' + p.pog), 'Pogovori')); d.append(s);
  if (p.doba[0] !== p.doba[1]) d.append(el('p', 'vaz', `${p.doba[0]} je zdaj ${p.doba[1].toLowerCase()}!`));
  v('Nova doba', p.doba && Array.isArray(p.doba2) ? p.doba2 : []); v('Izumi', p.izum); v('Rojstva in odraščanje', p.rojstvo); v('Prišli so', p.prihod); v('Odšli so', p.odhod);
  v('Zgradili so', p.nove.length ? vel(p.nove.join(', ')) + '.' : ''); v('Povečali so', p.pov.length ? vel(p.pov.join(', ')) + '.' : ''); v('Poroke', p.por.length ? p.por.join('; ') + '.' : ''); v('Novi poklici', p.delo.length ? p.delo.join(', ') + '.' : ''); v('Selitve', p.selitev); v('Dogodki', p.dogodki); v('Zdaj gradijo', p.gradijo.length ? vel(p.gradijo.join(', ')) + '.' : '');
  if (!p.nove.length && !p.pov.length && !p.por.length) d.append(el('p', 'opomba', 'Mirno obdobje: delali so, govorili in nabirali glasove za nove zamisli.')); return d;
}
function pokaziPorocilo() { if (!G.porocilo) return; const o = $('okno'); $('okno-v').replaceChildren(porociloHtml(G.porocilo)); if (!o.open) o.showModal(); $('okno-v').scrollTop = 0; }
$('okno-ok').onclick = () => $('okno').close();
function kronikaTab() { let d = null; const u = el('ul', 'sp'); if (G.porocilo) { const b = gumb('drugi', 'Poročilo o zadnji odsotnosti', pokaziPorocilo); b.style.cssText = 'width:100%;margin-bottom:4px'; vs.append(b); }
  for (const k of G.kronika) { const n = Math.floor(k.t / 1440) + 1; if (n !== d) { d = n; u.append(el('h3', '', n + '. dan')); } u.append(el('li', ['vazno', 'ljubezen', 'rojstvo', 'doba'].includes(k.v) ? 'vazno' : k.v === 'slabo' ? 'slabo' : '', el('small', '', cas(k.t)), k.b)); } vs.append(u); G.novo = 0; }

function narisiZavihek() {
  for (const b of document.querySelectorAll('nav button')) b.setAttribute('aria-selected', b.dataset.t === zavihek && izbran == null && izbS == null); vs.replaceChildren();
  if (izbran != null) return osebaTab(G.vsi[izbran]); if (izbS != null) { const s = G.stavbe.find(s => s.id === izbS); if (s) return stavbaTab(s); izbS = null; }
  ({ pogovori: pogovoriTab, ljudje: ljudjeTab, razvoj: razvojTab, kronika: kronikaTab })[zavihek]();
}
for (const b of document.querySelectorAll('nav button')) b.onclick = () => { zavihek = b.dataset.t; izbran = izbS = null; if (!siroko() && panel.offsetHeight < 200) { visina = null; postavi(); } narisiZavihek(); vs.scrollTop = 0; };

// okno: vlečenje in dotik ročaja
{ let y0 = null, h0 = 0, m = 0; const r = $('rocaj'); r.onpointerdown = e => { r.setPointerCapture(e.pointerId); y0 = e.clientY; h0 = panel.offsetHeight; m = 0; }; r.onpointermove = e => { if (y0 == null) return; m = Math.max(m, Math.abs(e.clientY - y0)); if (m > 5) { visina = mej(h0 + y0 - e.clientY, 68, innerHeight * .84); postavi(); } }; r.onpointerup = r.onpointercancel = () => { y0 = null; }; r.onclick = () => { if (m > 5) return; visina = panel.offsetHeight > 200 ? 68 : null; postavi(); }; }

// ---------- gumbi ----------
let zadnjaHitrost = 1;
function nastaviHitrost(h) { if (h) zadnjaHitrost = h; const prej32 = prehitro; hitrost = h; prehitro = h >= 32; if (prej32 && !prehitro && zavihek === 'pogovori' && izbran == null && izbS == null) narisiZavihek(); for (const b of document.querySelectorAll('#hitrost button')) b.setAttribute('aria-pressed', +b.dataset.h === h); }
for (const b of document.querySelectorAll('#hitrost button')) b.onclick = () => nastaviHitrost(+b.dataset.h);
let spT = 0; function povej(t, ms = 5200) { const s = $('sporocilo'); s.style.top = zgoraj + 10 + 'px'; s.style.left = vw / 2 + 'px'; s.textContent = t; s.hidden = false; clearTimeout(spT); spT = setTimeout(() => { s.hidden = true; }, ms); }
$('b-zbor').onclick = () => { if (G.zbor) return povej('Zbor že poteka.'); if (skliciZbor()) { kam.sledi = null; polet(TRG.x, TRG.y + 10, siroko() ? 1 : .8); povej('Zvon kliče na zbor. Ljudje se zbirajo ob vodnjaku, potem bodo glasovali.'); } else povej('Zdaj spijo. Zbor skliči med 7. in 20. uro.'); };
$('b-karta').onclick = () => { kam.sledi = null; const z = Math.max(vw / SV.w, Math.min(.42, vidna() / (visinaSveta() + 60)), E() ? .16 : .26); if (kam.z > z * 1.6) polet(1300, visinaSveta() / 2, z); else polet(1300, 940, .85); };
addEventListener('keydown', e => { if (e.code === 'Space' && !/INPUT|BUTTON|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); nastaviHitrost(hitrost ? 0 : zadnjaHitrost); } });

// ---------- Claude ----------
const ZNACAJ = p => { const T = p.T, n = []; if (T.s > 7) n.push(G2(p, 'družaben', 'družabna')); if (T.s < 4) n.push(G2(p, 'redkobeseden', 'redkobesedna')); if (T.p > 7) n.push(G2(p, 'pogumen', 'pogumna')); if (T.b > 7) n.push(G2(p, 'dober', 'dobra')); if (T.b < 4) n.push(G2(p, 'trd', 'trda')); if (T.a > 7) n.push(G2(p, 'ambiciozen', 'ambiciozna')); if (T.h > 7) n.push(G2(p, 'šaljiv', 'šaljiva')); return n.join(', '); };
function opisMesta() {
  const gr = G.stavbe.filter(s => s.p < 1).map(s => STAVBE[s.b].ime + ' ' + Math.round(s.p * 100) + ' %'), st = [...new Set(G.stavbe.filter(s => s.niv).map(s => STAVBE[s.b].ime))];
  return `Suha Grapa, ${doba().toLowerCase()}: ${OPIS_DOBE[E()]}. ${dan()}. dan, ura ${cas()}, vreme: ${{ jasno: 'jasno in vroče', dez: 'dežuje', vihar: 'peščeni vihar' }[G.vreme]}.
Zaloge: les ${G.les | 0}, kamen ${G.kamen | 0}, hrana ${G.hrana | 0} (mesto poje okoli ${Math.round(G.ljudje.length * 1.8)} na dan), blagajna ${G.denar | 0} $. ${E() > 1 ? 'V prikolicah' : 'V šotorih'} še živi ${brezdomni().length} ljudi.
Stoji: ${st.join(', ')}. Gradijo: ${gr.join(', ') || 'nič'}.
Zamisli: ${G.ideje.filter(i => i.stanje === 'ideja').map(i => `${STAVBE[i.b].ime} (${G.vsi[i.avtor].ime}, ${i.za.length} od ${prag()} glasov)`).join('; ') || 'ni odprtih'}.
Odraslih: ${G.ljudje.length}, otrok: ${G.otroci.length}. ${G.ljudje.filter(p => p.mika).map(p => p.ime + ' razmišlja o odhodu.').join(' ')}
Zadnji dogodki: ${G.kronika.slice(0, 7).map(k => k.b).join(' ')}`;
}
const naVoljoStavbe = () => B_ID.filter(b => potreba(b) > 0).map(b => `${b} (${STAVBE[b].ime})`).join(', ') || 'nobena nova, možne so povečave: ' + [...new Set(G.stavbe.filter(s => s.niv < 3).map(s => s.b))].slice(0, 12).join(', ');
const PRAVILA_SKLEP = () => `Sklep je {"kdo":"Ime","kaj":"gradnja|delo|pogovor|pomoc|odhod|ostani","cilj":"..."}. Pri "gradnja" je cilj ena od oznak: ${naVoljoStavbe()}. Pri "delo" je cilj drvar, rudar, kmet, kravar, lovec ali gradbenik. Pri "pogovor" je cilj ime osebe, h kateri gre. "pomoc" pomeni, da gre pomagat na gradbišče. "odhod" pomeni, da se odseli iz mesta (redko in samo s tehtnim razlogom), "ostani", da si odhod premisli; cilj je takrat prazen.`;
const NAPAKE = { rate_limited: 'Claude je trenutno preobremenjen ali pa je kvota porabljena. Poskusi pozneje.', session_expired: 'Znova se prijavi v Claude in poskusi še enkrat.', refused: 'Na to Claude ne bo odgovoril. Poskusi drugače.', cancelled: 'Ustavljeno.' };
const TRAJNO = ['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'];
function napaka(e) { if (e && TRAJNO.includes(e.code)) { sample = null; narisiZavihek(); povej('Brez Clauda se prebivalci še vedno pogovarjajo in odločajo po svoje.'); return ''; } return NAPAKE[e && e.code] || 'Povezava s Claudom je zastala. Poskusi še enkrat.'; }
function sprejmiPogovor(o) {
  const a = najdi(o && o.a), b = najdi(o && o.b); if (!a || !b || a === b || !Array.isArray(o.v)) return false;
  const v = o.v.filter(l => Array.isArray(l) && l[1]).slice(0, 9).map(l => [l[0] === 1 || l[0] === '1' ? 1 : 0, String(l[1]).slice(0, 240)]); if (v.length < 2) return false;
  G.cak.push({ a: a.id, b: b.id, v, odn: Number(o.odn) || 0, tema: String(o.tema || 'življenju').replace(/^o /, '').slice(0, 60), sklepi: Array.isArray(o.sklepi) ? o.sklepi.slice(0, 3) : [], t: G.t });
  if (!a.govor && a.akt && a.akt.k !== 'spi') a.akt = null; return true;
}
async function razmislijo() {
  if (!sample || delaClaude) return; delaClaude = new AbortController(); claudeStanje('Claude razmišlja o vseh prebivalcih. To lahko traja do minute …');
  const oseba = p => { const m = G.ljudje.filter(q => q !== p && p.sr[q.id]).sort((x, y) => p.odn[y.id] - p.odn[x.id]); return `${p.ime} (${p.spol === 'f' ? 'ž' : 'm'}, ${starost(p)}, ${poklicIme(p)}): ${p.opis}; ${sanjeBesedilo(p)}${p.par != null ? ' Poroka: ' + G.vsi[p.par].ime + '.' : p.zalj != null ? ' Zaljubljenost: ' + G.vsi[p.zalj].ime + '.' : ''}${otrociOd(p).some(o => !o.odsel) ? ' Otroci: ' + otrociOd(p).filter(o => !o.odsel).map(o => `${o.ime} (${starost(o)})`).join(', ') + '.' : ''}${m[0] && p.odn[m[0].id] > 15 ? ' Rad/a ima: ' + m[0].ime + '.' : ''}${m.length && p.odn[m[m.length - 1].id] < -12 ? ' Zamera: ' + m[m.length - 1].ime + '.' : ''}${p.spomin[0] ? ' Spomin: ' + p.spomin[0].b : ''}`; };
  const t = `Si pamet odraslih prebivalcev mesta Suha Grapa, ki je zraslo iz kavbojskega tabora. Vsak misli s svojo glavo: ima svoj značaj, voljo, spomine in interese. Napiši 8 pogovorov med različnimi pari, ki se bodo danes res zgodili v mestu.

MESTO
${opisMesta()}

PREBIVALCI
${G.ljudje.map(oseba).join('\n')}

NAVODILA
- Piši v naravni, živi slovenščini. Pazi na spol, dvojino, sklone in imena. Prebivalci se tikajo.
- Pogovori naj izhajajo iz njihovih značajev, odnosov, spominov in stanja mesta. Naj bodo raznoliki: načrti, spori, šale, ljubezen med odraslimi (nežno, brez opolzkosti), skrbi, modrovanje, kupčije. Lahko se ne strinjajo in si premislijo.
- Govorijo samo našteti odrasli. O otrocih se lahko pogovarjajo kot starši in sosedje. Romantika je samo med zakoncema ali med naštetimi zaljubljenimi.
- Vsak pogovor ima 4 do 7 replik, vsaka replika največ 110 znakov.
- Če pogovor koga pripelje do odločitve, dodaj sklep, sicer pusti prazen seznam. ${PRAVILA_SKLEP()}
- odn je sprememba njunega odnosa od -20 do 20.
- tema je v mestniku, kot za besedo "o", npr. "novi pekarni".

OBLIKA: vsak pogovor v svoji vrstici kot en JSON predmet, brez drugega besedila in brez ograj:
{"a":"Ime","b":"Ime","v":[[0,"replika osebe a"],[1,"replika osebe b"]],"odn":5,"tema":"novi pekarni","sklepi":[]}`;
  let ostanek = '', n = 0; const jej = s => { s = s.trim().replace(/,$/, ''); if (s[0] !== '{') return; try { if (sprejmiPogovor(JSON.parse(s))) { n++; claudeStanje(`Prispelo pogovorov: ${n}. Ljudje se že iščejo po mestu.`); } } catch {} };
  try { await sample(t, { cache: false, signal: delaClaude.signal, onText: ({ delta }) => { const v = (ostanek + delta).split('\n'); ostanek = v.pop(); v.forEach(jej); } }); jej(ostanek); delaClaude = null; claudeStanje(n ? `Prispelo pogovorov: ${n}. Pojavijo se, ko se ljudje najdejo; označeni so s Claude.` : 'Tokrat ni nič nastalo. Poskusi še enkrat.'); if (n && !hitrost) nastaviHitrost(1); }
  catch (e) { delaClaude = null; const m = napaka(e); if (m) claudeStanje(n ? `Prispelo pogovorov: ${n}. ${m}` : m); }
}
async function vprasaj(p, t) {
  p.klepet.push({ j: 1, t }); p.caka = true; p.napaka = ''; klepetRisi(p);
  const m = G.ljudje.filter(q => q !== p && p.sr[q.id]).sort((x, y) => p.odn[y.id] - p.odn[x.id]);
  const nav = `Igraj osebo iz mesteca Suha Grapa. Si ${p.ime} ${p.priimek}, ${p.spol === 'f' ? 'ženska' : 'moški'}, ${starost(p)} let, ${poklicIme(p)}. ${vel(p.opis)}. ${ZNACAJ(p) ? 'Značaj: ' + ZNACAJ(p) + '.' : ''} ${sanjeBesedilo(p)} Tvoj vzklik: "${p.vzklik}" (uporabi ga redko).
Zdaj: ${pocne(p)}. Misliš si: ${p.misel} Energija ${p.en | 0}/100, sitost ${p.si | 0}/100, veselje ${p.vo | 0}/100, prihranki ${p.den | 0} $, ${p.dom != null ? 'živiš ' + STAVBE[domTocka(p).s ? domTocka(p).s.b : 'hisa'].v : E() > 1 ? 'živiš v prikolici' : 'živiš v šotoru'}. ${p.par != null ? 'Poroka: ' + G.vsi[p.par].ime + '.' : p.zalj != null ? 'Všeč ti je ' + G.vsi[p.zalj].ime + '.' : ''}
${otrociOd(p).length ? 'Tvoji otroci: ' + otrociOd(p).map(o => `${o.ime} (${starost(o)} let)`).join(', ') + '. ' : ''}${p.pric ? 'Pričakujeta otroka. ' : ''}${p.mika ? 'Mika te, da bi se odselil/a. ' : ''}
Prijatelji: ${m.filter(q => p.odn[q.id] > 14).slice(0, 5).map(q => q.ime).join(', ') || 'še nihče'}. Zamere: ${m.filter(q => p.odn[q.id] < -14).slice(-3).map(q => q.ime).join(', ') || 'nobene'}.
Spomini: ${p.spomin.slice(0, 8).map(s => s.b).join(' ') || 'nič posebnega'}
MESTO: ${opisMesta()}

S tabo govori popotnik, ki obišče mesto. Odgovarjaj v naravni slovenščini, v prvi osebi, z enim do tremi stavki, tikaj ga. Imaš svojo voljo: lahko se ne strinjaš, odkloniš ali postaviš vprašanje. Živiš v času, ki ga opisuje MESTO, in ne veš ničesar o poznejših časih. Ne omenjaj, da si program. Ostani primeren za vse bralce.
Če te popotnik prepriča v dejanje, ga res sprejmi kot sklep. ${PRAVILA_SKLEP()} Kdo je ${p.ime}.
Vedno vrni samo JSON: {"rec":"kar rečeš","razpolozenje":število od -10 do 10,"sklep":null ali sklep}`;
  const z = p.klepet.slice(-9).map(x => ({ role: x.j ? 'user' : 'assistant', content: x.j ? x.t : JSON.stringify({ rec: x.t, razpolozenje: 0, sklep: null }) }));
  try { const o = await sample.json([{ role: 'user', content: nav }, ...z], { cache: false }); const r = String(o && o.rec || '').slice(0, 700) || '…'; p.klepet.push({ t: r }); p.vo = mej(p.vo + (Number(o.razpolozenje) || 0), 0, 100); zapomni(p, `Popotnik mi je rekel: "${t.slice(0, 70)}"`); if (o.sklep && o.sklep.kaj) { izvediSklep({ ...o.sklep, kdo: p.ime }); povej(`${p.ime} ${({ gradnja: 'ima novo zamisel in gre po glasove.', delo: 'menja delo.', pogovor: 'se gre pogovorit.', pomoc: 'gre pomagat na gradbišče.', odhod: 'se odseli iz mesta.', ostani: 'ostane v mestu.' })[o.sklep.kaj] || 'se je odločil' + G2(p, '', 'a') + '.'}`); } }
  catch (e) { p.napaka = napaka(e); } if (p.klepet.length > 24) p.klepet.splice(0, p.klepet.length - 24);
  p.caka = false; klepetRisi(p); shrani();
}

// ---------- shranjevanje ----------
const KLJUC = 'suha-grapa-1';
const zapis = () => JSON.stringify({ kdaj: Date.now(), kart: kartice.slice(0, 14).map(({ dom, ...k }) => k), G: { ...G, pogovori: [], zbor: null, rop: null, ljudje: G.ljudje.map(p => p.id), otroci: G.otroci.map(p => p.id), vsi: (tu => G.vsi.map(p => strniOsebo(p, tu)))(tukaj().map(p => p.id)) } });
// V oblak gre stisnjen zapis, da velika mesta ne presežejo omejitve velikosti
async function stisni(s) { try { if (!self.CompressionStream) return null; const u = new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t); } catch { return null; } }
async function razsiri(z) { const u = Uint8Array.from(atob(z), c => c.charCodeAt(0)); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }
// En dokument sprejme do 256 KiB, zato se zapis velikega mesta razdeli. Deli gredo izmenično v dva sklopa, glavni dokument pa je zadnji: če prenos vmes odpove, ostane prejšnji zapis cel.
const KOS = 200000; let sklop = 'a';
async function vOblak(z, s, kdaj) {
  if (!z || z.length <= KOS) return dbDoc.set(z ? { z, kdaj } : { s, kdaj }); const nov = sklop === 'a' ? 'b' : 'a', n = Math.ceil(z.length / KOS);
  for (let i = 1; i < n; i++) await dbDel(nov + i).set({ z: z.slice(i * KOS, (i + 1) * KOS), kdaj }); await dbDoc.set({ z: z.slice(0, KOS), kdaj, n, sklop: nov }); sklop = nov;
}
async function izOblaka(x) {
  if (!x.z) return x.s; let z = x.z; if (x.n) { sklop = x.sklop; for (let i = 1; i < x.n; i++) { const d = await dbDel(x.sklop + i).get(), y = d.exists && d.data(); if (!y || y.kdaj !== x.kdaj) return null; z += y.z; } } return razsiri(z);
}
let dbDel = null, pise = false, zadnjiDb = 0, dbPrebran = false;
async function shrani(tudiDb) {
  if (lovi || !G) return; let s; try { s = zapis(); } catch (e) { return; } try { localStorage.setItem(KLJUC, s); } catch {}
  if (dbDoc && dbPrebran && !pise && (tudiDb || Date.now() - zadnjiDb > 90000)) { pise = true; zadnjiDb = Date.now(); try { const kdaj = Date.now(), z = await stisni(s); await vOblak(z, s, kdaj); } catch {} pise = false; }
}
function nalozi(o, dohit) {
  ozivi(o.G); kartice.length = 0; for (const k of o.kart || []) { k.id = 'x' + k.id; kartice.push(k); } naslPog = (G.stPog || 0) + 1000; G.doba = G.doba || doba(); slicice.clear();
  lovi = null; if (dohit) zacniLov((Date.now() - o.kdaj) / 1000);
}
// Ko je igra zaprta, teče čas počasneje: ena prava ura je pol dneva v mestu, največ 30 dni.
let lovi = null;
function zacniLov(s) { if (!(s > 240) || lovi) return; const m = Math.min(30 * 1440, Math.floor(s / 5)); lovi = { ost: m, vse: m, sekund: s, prej: posnetek() }; $('sporocilo').hidden = true; }
function korakLova() {
  if (lovi.ost > 120) { const n = Math.min(360, lovi.ost - 120); dohiti(n, G.ljudje.length > 110 ? 2 : 1); lovi.ost -= n; } else { const n = Math.min(40, lovi.ost); for (let i = 0; i < n; i++) korak(1); lovi.ost -= n; }
  povej(`Mesto je živelo naprej. Dohitevam: ${Math.round((1 - lovi.ost / lovi.vse) * 100)} %`, 1500);
  if (lovi.ost > 0) return; const l = lovi; lovi = null; $('sporocilo').hidden = true; zanka.k = G.kronika[0] || null; const p = porocilo(l.prej, l.sekund);
  if (l.vse >= 60) { G.porocilo = p; if (l.vse >= 120) pokaziPorocilo(); } narisiZavihek(); shrani(true);
}
addEventListener('visibilitychange', () => { if (document.hidden) { skrito = Date.now(); shrani(true); } else if (skrito) { const s = (Date.now() - skrito) / 1000; skrito = 0; zacniLov(s); } }); let skrito = 0;
addEventListener('pagehide', () => shrani(true));

// ---------- zanka ----------
let prej = 0, osv = 0, kron = 0, zadShr = performance.now();
function zanka(t) {
  requestAnimationFrame(zanka); const ms = Math.min(90, t - prej); prej = t; const dt = ms / 1000 * 4 * hitrost;
  if (lovi) korakLova(); else if (dt) { try { const n = Math.ceil(dt); for (let i = 0; i < n; i++) korak(dt / n); } catch (e) { console.error(e); } korakZivali(dt); }
  if (tek) { tek.t += ms; const q = Math.min(1, tek.t / tek.T), k = q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2; if (kam.sledi != null) { tek.x = G.vsi[kam.sledi].x; tek.y = G.vsi[kam.sledi].y - 20; } kam.x = tek.x0 + (tek.x - tek.x0) * k; kam.y = tek.y0 + (tek.y - tek.y0) * k; kam.z = tek.z0 * (tek.z / tek.z0) ** k; if (q >= 1) tek = null; }
  else if (kam.sledi != null && G.vsi[kam.sledi].odsel) kam.sledi = null;
  else if (kam.sledi != null) { const p = G.vsi[kam.sledi]; kam.x += (p.x - kam.x) * .12; kam.y += (p.y - 20 - kam.y) * .12; }
  risi(cx, t, hitrost ? ms : 0);
  if (t - osv > 500) { osv = t; $('ura').textContent = `${dan()}. dan, ${cas()}`; $('doba').textContent = innerWidth > 560 && E() ? doba() + ', ' + DOBE_E[E()].toLowerCase() : doba(); $('z-ljudje').textContent = G.ljudje.length + G.otroci.length; for (const [k, m] of [['les', 12], ['kamen', 8], ['hrana', 50], ['denar', 0]]) { const e = $('z-' + k); e.textContent = Math.round(G[k]); e.parentNode.className = G[k] < m ? 'malo' : ''; }
    if (izbran != null) osebaOsvezi(G.vsi[izbran]); else if (izbS == null) { if (prehitro && zavihek === 'pogovori' && ++kron % 3 === 0 && vs.scrollTop < 140 && $('seznam')) $('seznam').replaceChildren(...kartice.filter(k => vFiltru(k) && k.l.length > 1).slice(0, 10).map(kartica)); if (zavihek === 'ljudje') for (const e of document.querySelectorAll('[data-p]')) { const p = G.vsi[+e.dataset.p]; e.textContent = poklicIme(p) + ', ' + pocne(p); } if (zavihek === 'razvoj' && ++kron % 4 === 0) { if (vs.dataset.d !== [dan(), E()].join()) { const y = vs.scrollTop; narisiZavihek(); vs.scrollTop = y; } razvojOsvezi(); const l = $('napoved'); if (l) l.replaceChildren(...napoved().map(([n, t]) => el('li', '', el('b', '', n), t))); } if (zavihek === 'kronika' && G.novo && vs.scrollTop < 30) { vs.replaceChildren(); kronikaTab(); } }
    const k = G.kronika[0]; if (k && zanka.k !== k && zanka.k !== undefined && (k.v === 'vazno' || k.v === 'slabo' || ['gradnja', 'ljubezen', 'rojstvo', 'prihod', 'odhod', 'izum', 'doba'].includes(k.v))) povej(k.b, k.v === 'doba' ? 9000 : 5200); zanka.k = k || null; }
  if (t - zadShr > 30000) { zadShr = t; shrani(); }
}
function zacni(stanje) {
  if (G) return; let o = stanje && stanje.s; if (!o) try { o = localStorage.getItem(KLJUC); } catch {}
  let nova = true; try { if (o) { nalozi(JSON.parse(o), true); nova = false; } } catch (e) { console.error(e); G = null; } if (!G) novSvet();
  postavi(); narediTla(); nastaviHitrost(1); narisiZavihek(); const z = siroko() ? 1 : .8; kam.z = z;
  if (nova && !mirno) { kam.y = 400; kam.x = 1290; tek = { x0: 1290, y0: 400, z0: z * .9, x: 1300, y: siroko() ? 900 : 860, z, t: -900, T: 3200 }; } else { kam.x = 1300; kam.y = siroko() ? 900 : 860; }
  if (nova) povej('Tapni človeka: slišal boš, kaj misli, in se lahko pogovoriš z njim.', 8000);
  requestAnimationFrame(t => { prej = t; zanka(t); }); if (document.fonts) Promise.all([document.fonts.load('20px Sancreek', 'SALOONŠŽČ'), document.fonts.load("500 14px 'Zilla Slab'", 'aščž'), document.fonts.load("700 14px 'Barlow Condensed'", 'AŠČŽ'), document.fonts.load("700 14px 'Zilla Slab'", 'aščž')]).then(() => slicice.clear()).catch(() => {});
  povezi();
}
async function povezi() {
  const c = window.claude; if (!c || !c.use) return;
  c.use('sample').then(s => { sample = s; if (s && izbran == null && izbS == null && zavihek === 'pogovori' || s && izbran != null) narisiZavihek(); }).catch(() => {});
  try { const [d, u] = await Promise.all([c.use('db'), c.use('user')]); if (!d || !u) return; const id = await u.id(); if (!id) return; dbDoc = d.doc(`data/users/${id}/igra`); dbDel = k => d.doc(`data/users/${id}/igra-${k}`); const s = await dbDoc.get(); let lok = 0; try { lok = JSON.parse(localStorage.getItem(KLJUC) || '{}').kdaj || 0; } catch {}
    if (s.exists) { const x = s.data(); if (x && (x.s || x.z) && !zacni.hot && x.kdaj > zacetek0 + 60000) { const t = await izOblaka(x); if (t) { izbran = izbS = null; nalozi(JSON.parse(t), true); narisiZavihek(); } } dbPrebran = true; } else if (!(s.metadata && s.metadata.fromCache)) dbPrebran = true; } catch (e) { dbDoc = null; }
}
let zacetek0 = 0; try { zacetek0 = JSON.parse(localStorage.getItem(KLJUC) || '{}').kdaj || 0; } catch {}
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ s: zapis() }));
const start = d => { zacni.hot = !!(d && d.s); zacni(d); }; if (hot && hot.ready) { hot.ready(start); setTimeout(() => { if (!G) start(null); }, 4000); } else start(hot && hot.data);
window.__igra = { zacniLov, lovi: () => !!lovi, izberi, polet, nastaviHitrost, nastaviSample: s => { sample = s; narisiZavihek(); }, razmislijo, vprasaj, zapis };
}
