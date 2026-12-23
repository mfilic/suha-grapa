// Družina in selitve: staranje, otroci, odraščanje, prihodi, odhodi in selitve med hišami.
// G.vsi = vsi, ki so kdaj živeli v mestu (indeks je id), G.ljudje = odrasli, ki so zdaj tu, G.otroci = otroci, ki so zdaj tu.

const LETO = 3 * 1440; // tri dni v mestu so eno leto
const starost = p => Math.max(0, p.roj != null ? Math.floor((G.t - p.roj) / LETO) : p.leta + Math.floor((G.t - (p.prihod || 0)) / LETO));
const letS = n => n === 0 ? 'manj kot leto' : n + ' ' + (n % 100 === 1 ? 'leto' : n % 100 === 2 ? 'leti' : n % 100 === 3 || n % 100 === 4 ? 'leta' : 'let');
const tukaj = () => [...G.ljudje, ...G.otroci];
const otrociOd = p => G.vsi.filter(o => o.starsi && o.starsi.includes(p.id));
const partner = p => p.par != null ? G.vsi[p.par] : null;
const kapaciteta = s => { const n = Math.max(1, s.niv); return s.b === 'blok' ? 7 + 2 * n : s.b === 'neboticnik' ? 6 + 4 * n : s.b === 'ekostolp' ? 14 + 4 * n : s.b === 'vrstne' ? 7 + 2 * n : s.b === 'kapsule' ? 16 + 4 * n : s.b === 'lebdeca' ? 20 + 5 * n : 2 + n + ((s.mod || 0) > 1 ? 1 : 0); };
const stanovalci = s => G.ljudje.filter(p => p.dom === s.id);
const prosto = s => kapaciteta(s) - stanovalci(s).length;
const hise = () => G.stavbe.filter(s => STAN[s.b] && s.niv > 0);

const IMENA_M = [['Tilen','=Tiln'],['Jan'],['Žiga','a'],['Nejc'],['Matic'],['Aljaž'],['Jure','t'],['Maks'],['Oskar','=Oskarj'],['Tim'],['Erik'],['Lan'],['Val'],['Bor'],['Gal'],['Tadej'],['Kristjan'],['Domen','=Domn'],['Samo','=Sam'],['Filip']];
const IMENA_F = ['Zarja','Lara','Ema','Julija','Hana','Eva','Sara','Maja','Živa','Tinkara','Pika','Vita','Kaja','Taja','Iza','Lina','Brina','Ajda','Mila','Ela'].map(i => [i]);
const LASTNOSTI = [['vedre volje in polnih žepov frnikol'],['tiho opazuje, potem pa vse ve'],['pleza na vse, kar stoji'],['sprašuje, dokler ne zmanjka odgovorov'],['z glasnim smehom in razpraskanimi koleni'],['najraje je pri konjih'],['nabira kamenčke in jim daje imena'],['poje še v spanju']].map(x => x[0]);

// Prišleki: enaka oblika kot LJUDJE
const NOVI = [
  ['Viktor','Hudoklin','m',34,'rudar','zlato','756565','iskalec sreče z luknjastim klobukom in celim srcem'],
  ['Klara','Zajec','f',29,'kmet','ljubezen','775864','popotnica, ki je v kovčku prinesla samo semena in knjige'],
  ['Edvard','Zupan','m',44,'kmet','mlin','845753','potrpežljiv mož, ki je peš prehodil pol celine'],
  ['Olga','Hribernik','f',36,'gradbenik','hisa','856664','tesarka, ki o vsaki hiši pove, kje bo puščala'],
  ['Oton','Rus','m',30,'kravar','ranc','767664','hiter jezdec z juga, ki ne mara ograj'],
  ['Silva','Mlakar','f',41,'kmet','pekarna','785756','kuharica, ki začini vse, tudi pogovore'],
  ['Leopold','Grad','m',48,'gradbenik','sloves','486587','nekdanji cirkuški mož, ki še vedno hodi po vrvi'],
  ['Vera','Jerman','f',27,'drvar','sloves','767575','neugnana pustolovka z zemljevidom brez robov'],
  ['Rudolf','Pirnat','m',37,'drvar','hisa','854652','redkobeseden drvar, ki kiha glasneje, kot govori'],
  ['Irena','Bizjak','f',33,'lovec','ljubezen','767764','sledilka z ostrim očesom in mehkim srcem'],
  ['Stane','Mrak','m',46,'lovec','bogastvo','665565','lovec na nagrade, ki je naveličan lova','t'],
  ['Stela','Furlan','f',24,'kravar','sloves','578576','krotilka divjih konj, ki se ne boji ničesar razen kokoši'],
  ['Slavko','Hren','m',39,'kmet','bogastvo','576576','prodajalec čudežnih mazil, ki se je poboljšal. Skoraj','=Slavk'],
  ['Emilija','Košir','f',45,'gradbenik','knjiznica','765774','nekdanja guvernanta, ki popravlja sklone tudi kravam'],
  ['Igor','Lah','m',28,'rudar','ljubezen','767665','mladenič, ki se je ustavil samo za eno noč','=Igorj'],
  ['Gabrijela','Bevk','f',38,'kmet','drevored','854863','čebelarka, ki nikoli ne dvigne glasu'],
  ['Danilo','Kobal','m',52,'rudar','paviljon','594757','harmonikar z več zgodbami kot zobmi','=Danil'],
  ['Justina','Peterka','f',31,'drvar','hisa','865653','trdna kot hrast in dvakrat bolj iskrena'],
  ['Robert','Javornik','m',35,'gradbenik','bogastvo','766575','mostograditelj, ki išče dovolj široko reko'],
  ['Amalija','Dolinar','f',50,'kmet','cerkev','765954','mirna žena, h kateri hodijo vsi po nasvet'],
  ['Vinko','Zore','m',42,'kravar','ranc','847754','kravar, ki pozna vsako kravo po mukanju','=Vink'],
  ['Regina','Turk','f',29,'rudar','zlato','658575','kopačica, ki je že trikrat obogatela in štirikrat obubožala'],
  ['Albert','Pirc','m',33,'lovec','ljubezen','665765','risar ptic, ki mu lov nikoli ne gre od rok'],
  ['Dora','Vidmar','f',26,'kravar','ljubezen','676766','jezdka, ki je pobegnila pred dolgočasjem'],
];
const KRAJI = [['v Denver','iz Denverja'],['v San Francisco','iz San Francisca'],['v Teksas','iz Teksasa'],['na obalo','z obale'],['v Montano','iz Montane'],['v Santa Fe','iz Santa Feja'],['v Kansas','iz Kansasa']];

// ---------- otroci govorijo ----------
const OTROK_ODRASEL = [
  ['Zakaj je nebo zvečer rdeče?', 'Ker sonce gre spat in za sabo pusti prižgano peč.'],
  ['Si že kdaj {L:videl|videla} morje?', 'Enkrat. Bilo je kot puščava, samo mokro.'],
  ['Zvezde sem {štel|štela} do sto. Potem jih je bilo še vedno preveč.', 'Jutri začni pri sto ena.'],
  ['Mi poveš zgodbo o razbojnikih?', 'Samo eno. In potem domov, prav?'],
  ['Poglej, {našel|našla} sem podkev!', 'To prinaša srečo. Dobro jo spravi.'],
  ['Kje spijo kojoti?', 'V travi za hribom. In sanjajo o naših kokoših.'],
  ['Zakaj imaš klobuk tudi v senci?', 'Da sonce ne ve, kje me najde.'],
  ['Ko bom velik{|a}, bom {P}!', 'Potem pa kar vadi. Mesto te bo potrebovalo.'],
  ['Smem pobožati tvojega konja?', 'Smeš. A počasi in od strani.'],
  ['Koliko je star ta kaktus?', 'Starejši od vseh nas skupaj. Spoštuj ga.'],
  ['Ali krave poznajo svoje ime?', 'Lisa ga. Druge se samo delajo, da ne.'],
];
const OTROK_STARS = [
  ['{M}! Koleno me boli!', 'Pokaži. Pihnem, pa bo.'], ['{M}, lahko psa pripeljem domov?', 'Kje si pa {L:našel|našla} psa? No, prav. Samo nocoj.'],
  ['{M}, kdaj bo večerja?', 'Ko bo sonce za hribom. Umij si roke.'], ['{M}, danes sem {tekel|tekla} hitreje od vetra!', 'Videl{|a} sem. Še prah te ni dohajal.'], ['{M}, zakaj moram spat, če nisem {zaspan|zaspana}?', 'Ker je noč zaspana namesto tebe.'],
];
const STARS_OTROK = [
  ['Si si {L:umil|umila} ušesa?', 'Eno že. Drugo jutri.'], ['Kaj imaš v žepu, {L}?', 'Nič. No, kuščarja.'], ['Ne hodi predaleč, {L}.', 'Samo do vodnjaka! Obljubim!'], ['{Ponosen|Ponosna} sem nate, veš?', 'Vem. A smem zdaj ven?'], ['Kje imaš drugi čevelj?', 'Posodil{|a} sem ga žabi.'],
];
const OTROK_OTROK = [
  ['Dirka do vodnjaka?', 'Zadnji je gnil kaktus!'], ['Skrijva se za hišo!', 'Ja! A tiho, da naju pes ne izda.'], ['Znam zažvižgati na prste. Poslušaj!', 'To ni žvižg, to je čajnik!'], ['Menjam žabo za tri frnikole.', 'Dve frnikoli in pol piškota.'],
  ['Bodi ti razbojnik, jaz bom šerif.', 'Spet? Danes sem jaz šerif!'], ['Če prisloniš uho na tla, slišiš čredo.', 'Jaz slišim samo mravlje.'], ['Kdo dlje pljune češnjevo koščico?', 'Jaz! Lani {sem zadel|sem zadela} vedro.'], ['Zgradiva svoje mesto iz blata!', 'Najprej saloon. Za limonado!'],
];
Object.assign(BESEDE, {
  otroci: ['{T} že spet pleza po ograji. Po meni, seveda.', '{T} me sprašuje tisoč reči na dan. Znam odgovoriti na tri.', 'Ko {Ta} gledam pri igri, pozabim na vse skrbi.', 'Včeraj je {T} {T:narisal|narisala} celo mesto. Mene {največjega|največjo}.'],
  otroci_da: ['Otroci so naša prihodnost, {L}. Pa še zabavni so.', 'Prinesem {Td} leseno igračo.', 'Lepo je spet slišati smeh na ulici.', 'Pri tem mestu bodo zrasli močni.'],
  zibka: ['{T} ponoči joka, podnevi pa spi. Jaz pa nikoli.', 'Naš{T:|a} {T} ima že prvi zob!'],
  pricakuje: ['Imam novico, {L}. Kmalu bomo pri hiši eden več!', 'Tešem zibelko. Otroka pričakujemo!'],
  pricakuje_o: ['Čestitam! To je najlepša novica tega leta.', 'O, {L}! Prinesem odejo, sam{|a} sem jo {stkal|stkala}.', 'Potem pa res potrebujemo šolo!'],
  mika: ['Po pravici povem, {L}: mika me, da bi {šel|šla} drugam.', 'Včasih gledam na zahod in mislim, da bi spakiral{|a} kovček.', 'Ne vem, ali je to mesto še zame, {L}.'],
  mika_ostani: ['Ostani, {L}. Brez tebe bi bilo tu pusto.', 'Ne hodi. Skupaj smo ta kraj postavili iz prahu.', 'Daj nam še eno pomlad. Potem se odloči.'],
  mika_ostanem: ['Hvala. Mogoče pa res še malo ostanem.', 'No, prav. Zaradi tebe.', 'To sem {moral|morala} slišati. Ostanem.'],
  mika_pojdi: ['Vsak mora najti svoj kraj. Srečno, če greš.', 'Če te noge vlečejo, jih poslušaj.'],
});
function sestaviOtroka(a, b) {
  const o = a.otrok ? a : b, x = a.otrok ? b : a, v = [], P = [a, b], oba = d => spremeniOdn(a, b, d);
  const M = x.spol === 'f' ? 'Mama' : 'Ata', posl = nak(['serif','rudar','kravar','kovac','zdravnik','ucitelj','igralec','lovec']), svoj = o.starsi && o.starsi.includes(x.id);
  const par = x.otrok ? OTROK_OTROK : svoj ? (a === o ? OTROK_STARS : STARS_OTROK) : OTROK_ODRASEL;
  const prvi = !x.otrok && !svoj ? o : a, pi = P.indexOf(prvi), prosti = par.filter(q => !nedavno.includes(q[0])), q = nak(prosti.length ? prosti : par);
  nedavno.push(q[0]); if (nedavno.length > 70) nedavno.shift();
  const iz = (t, s, l) => izpolni(t, s, l, { M, P: POKLICI[posl][o.spol === 'f' ? 1 : 0] });
  if (!svoj && !x.otrok && verj(.5)) v.push({ kdo: 1 - pi, t: izpolni(nak(['Hej, {L}! Kam pa kam?', 'O, {L}! Si spet {L:zrasel|zrasla}?', '{L}! Kaj počneš danes?']), x, o) });
  v.push({ kdo: pi, t: iz(q[0], prvi, P[1 - pi]) }, { kdo: 1 - pi, t: iz(q[1], P[1 - pi], prvi), ucinek: () => { oba(4); a.vo = Math.min(100, a.vo + 5); b.vo = Math.min(100, b.vo + 5); } });
  if (x.otrok && verj(.5)) { const w = nak(par.filter(z => z !== q)); v.push({ kdo: 1 - pi, t: iz(w[0], P[1 - pi], prvi) }, { kdo: pi, t: iz(w[1], prvi, P[1 - pi]) }); }
  return { vrstice: v, tema: x.otrok ? 'igri' : svoj ? 'domačih rečeh' : 'velikem svetu', vr: ['otroci'] };
}

// Ljubezen je samo za odrasle, nikoli med sorodniki. Kdor je odrasel tukaj, gleda le vrstnike.
function smeLjubiti(a, b) {
  const x = starost(a), y = starost(b), d = Math.abs(x - y); if (a.otrok || b.otrok || x < 20 || y < 20 || a.spol === b.spol) return false;
  if (a.starsi && a.starsi.includes(b.id) || b.starsi && b.starsi.includes(a.id) || a.starsi && b.starsi && a.starsi.some(i => b.starsi.includes(i))) return false;
  for (const [p, q] of [[a, b], [b, a]]) if (p.roj != null) { if (q.roj != null ? d > 4 : d > 6 || !(q.prihod > p.odrT)) return false; }
  return d <= 16;
}

// ---------- nov človek v seznamu ----------
function dodajOsebo(z, dod) {
  const id = G.vsi.length; for (const q of G.vsi) q.odn.push(0);
  const p = novClovek(z, id); p.z = z; p.odn = Array(id + 1).fill(0); Object.assign(p, dod); G.vsi.push(p); return p;
}
const zasedenoIme = i => tukaj().some(p => p.ime === i);

function rojstvo(a, b) { // a, b: starša
  const spol = verj(.5) ? 'f' : 'm', im = (spol === 'f' ? IMENA_F : IMENA_M).filter(i => !zasedenoIme(i[0])); for (const p of [a, b]) p.pric = null; if (!im.length) return;
  const [ime, skl] = nak(im), oce = a.spol === 'm' ? a : b, mama = a === oce ? b : a, T = ['d','s','p','b','a','h'].map(k => Math.round(mej((a.T[k] + b.T[k]) / 2 + med(-2, 2), 2, 9))).join('');
  const o = dodajOsebo([ime, oce.priimek, spol, 0, 'kmet', 'hisa', T, `${spol === 'f' ? 'hči' : 'sin'} ${sklon(mama, 'g')} in ${sklon(oce, 'g')}, ${nak(LASTNOSTI)}`, skl], { otrok: true, roj: G.t, starsi: [mama.id, oce.id], x: a.x, y: a.y, den: 0, ves: 5 });
  G.otroci.push(o); for (const p of [mama, oce]) { p.odn[o.id] = 90; o.odn[p.id] = 90; o.sr[p.id] = p.sr[o.id] = 1; p.vo = 100; zapomni(p, `${G2(o,'Rodil','Rodila')} se nama je ${G2(o,'sin','hči')} ${ime}!`); }
  for (const br of G.otroci) if (br !== o && br.starsi.includes(mama.id)) { br.odn[o.id] = o.odn[br.id] = 60; zapomni(br, `${G2(br,'Dobil','Dobila')} sem ${G2(o,'bratca','sestrico')}: ${ime}.`); }
  kronika(`${vel(sklon(mama, 'd'))} in ${sklon(oce, 'd')} se je ${G2(o,'rodil sin','rodila hči')} ${ime}. Dobrodoš${G2(o,'el','la')} v Suhi Grapi!`, 'rojstvo'); novica(`${mama.ime} in ${oce.ime} imata ${G2(o,'sina','hčer')}!`, 2, [mama.id, oce.id]);
}
function odrasti(o) {
  G.otroci = G.otroci.filter(x => x !== o); o.otrok = false; o.odrT = G.t; o.delo = nak(PROSTI); o.sanje = nak(['ljubezen','hisa','sloves','bogastvo','zlato','ranc','gledalisce','sola','tiskarna','posta']); o.z[4] = o.delo; o.z[5] = o.sanje; o.danes = null; o.akt = null; o.notri = 0; o.ves = 22; o.den = 5;
  const h = G.vsi[o.starsi[0]], d = !h.odsel && h.dom != null && hise().find(s => s.id === h.dom); o.dom = d && prosto(d) > 0 ? d.id : null; G.ljudje.push(o);
  kronika(`${o.ime} ${o.priimek} je ${G2(o,'odrasel','odrasla')} in zdaj dela kot ${poklicIme(o)}.`, 'rojstvo'); zapomni(o, `Zdaj sem ${G2(o,'odrasel','odrasla')}. Prvi dan pravega dela!`);
}

// ---------- prihodi in odhodi ----------
const CESTA = [22, 1096];
function pride() {
  const imTu = new Set(tukaj().map(p => p.ime)), nazaj = G.vsi.filter(p => p.odsel && !imTu.has(p.ime) && !p.otrok && starost(p) < 66 && p.par == null && G.t - p.odsel > 5 * 1440), im = new Set(G.vsi.map(p => p.ime)), novi = NOVI.filter(z => !im.has(z[0])); let p;
  if (nazaj.length && verj(.25)) { p = nak(nazaj); p.odsel = null; p.odhaja = p.mika = null; p.dom = null; p.vo = 80; if (!PROSTI.includes(p.delo)) p.delo = nak(PROSTI); kronika(`${p.ime} ${p.priimek} se je ${G2(p,'vrnil','vrnila')} v Suho Grapo. Nikjer ni bilo tako kot doma.`, 'prihod'); }
  else { const z = novi.length ? nak(novi) : sestaviPrisleka(); if (!z) return; p = dodajOsebo(z, { prihod: G.t }); kronika(`V mesto se je ${G2(p,'priselil','priselila')} ${p.ime} ${p.priimek}, ${letS(p.leta)}: ${p.opis}.`, 'prihod'); novica(`V mestu je nov obraz: ${p.ime} ${p.priimek}.`, 1, [p.id]); }
  if (!p) return; G.ljudje.push(p); [p.x, p.y] = CESTA; p.pot = []; p.notri = 0; p.en = 70; p.si = 60; p.govor = 0;
  nastavi(p, 'prihod', TRG.x + med(-90, 90), TRG.y + med(20, 70), 15, E() > 1 ? 'Torej to je Suha Grapa. Na razglednici je bila manjša.' : 'Torej to je Suha Grapa. Lep prah imajo.'); zapomni(p, `${G2(p,'Prispel','Prispela')} sem v Suho Grapo.`);
}
function napoveOdhod(p, zakaj, kraj) {
  const q = partner(p), k = kraj || nak(KRAJI), sk = q && !q.odsel ? [p, q] : [p], ot = otrociOd(p).filter(o => o.otrok && !o.odsel); for (const x of sk) { x.odhaja = { kam: k[0], iz: k[1] }; x.mika = null; }
  const im = sk.map(x => x.ime).join(' in ') + (sk.length < 2 ? ' ' + p.priimek : '');
  kronika(sk.length > 1 ? `${im} se danes selita ${k[0]}${ot.length ? ' in s seboj peljeta otroke: ' + ot.map(o => o.ime).join(', ') : ''}. ${zakaj}` : `${im} se danes seli ${k[0]}. ${zakaj}`, 'odhod');
  for (const x of G.ljudje) if (!sk.includes(x) && sk.some(s => x.odn[s.id] > 35)) { x.vo = Math.max(0, x.vo - 8); zapomni(x, `${im} ${sk.length > 1 ? 'odhajata' : 'odhaja'}. Pogrešal${G2(x,'','a')} ${sk.length > 1 ? 'ju' : G2(p, 'ga', 'jo')} bom.`); }
}
function odide(p) {
  p.odsel = G.t; p.kam = p.odhaja ? p.odhaja.kam : 'drugam'; p.iz = p.odhaja ? p.odhaja.iz : ''; p.odhaja = null; p.dom = null; p.akt = null; p.pot = []; p.govor = 0; p.obljuba = p.vecer = null; G.ljudje = G.ljudje.filter(x => x !== p); G.cak = G.cak.filter(c => c.a !== p.id && c.b !== p.id);
  if (p.ideja != null) p.ideja = null; for (const x of G.ljudje) if (x.zalj === p.id && x.par !== p.id) x.zalj = null; if (p.par == null) p.zalj = null;
  for (const o of [...G.otroci]) if (o.starsi.every(i => G.vsi[i].odsel)) { o.odsel = G.t; o.kam = p.kam; o.akt = null; o.pot = []; const g = o.govor && G.pogovori.find(g => g.id === o.govor); if (g) { koncajPogovor(g); G.pogovori.splice(G.pogovori.indexOf(g), 1); } o.govor = 0; G.otroci = G.otroci.filter(x => x !== o); }
}

// ---------- selitve med hišami ----------
function preseli(p, s, zakaj) {
  const bil = p.dom, so = stanovalci(s).filter(q => q !== p); p.dom = s.id; p.domT = G.t; p.vo = Math.min(100, p.vo + 10);
  const k = s.b !== 'hisa' ? STAVBE[s.b].kam : so.length ? kNekomu(so[0]) + (so[1] ? ' in ' + sklon(so[1], 'd') : '') : 'v svojo hišo';
  kronika(`${p.ime} se je ${G2(p,'preselil','preselila')} ${bil == null ? (E() > 1 ? 'iz prikolice ' : 'iz šotora ') : ''}${k}${zakaj ? ', ' + zakaj : ''}.`, 'selitev'); zapomni(p, `${G2(p,'Preselil','Preselila')} sem se ${k}.`);
}
function selitve() {
  let n = 0; const H = hise(), naj = 3 + Math.floor(G.ljudje.length / 35);
  for (const p of G.ljudje) { const q = partner(p); if (!q || q.odsel || p.id > q.id || p.dom === q.dom && p.dom != null) continue; // zakonca skupaj
    const pri = H.find(s => s.id === p.dom && prosto(s) > 0), prq = H.find(s => s.id === q.dom && prosto(s) > 0), nova = H.find(s => prosto(s) > 1 + otrociOd(p).filter(o => o.otrok && !o.odsel).length) || H.find(s => prosto(s) > 1); if (n > naj) break;
    if (p.dom != null && pri) { preseli(q, pri); n++; } else if (q.dom != null && prq) { preseli(p, prq); n++; } else if (nova) { preseli(p, nova); preseli(q, nova); n += 2; } }
  for (const p of G.ljudje) { if (p.dom != null || n > naj || p.odhaja) continue; const s = H.filter(s => prosto(s) > 0 && !stanovalci(s).some(q => p.odn[q.id] < -25)).sort((a, b) => prosto(b) - prosto(a))[0]; if (s) { preseli(p, s); n++; } }
  for (const s of H) { if (n > naj) break; const so = stanovalci(s);
    const druz = so.find(p => otrociOd(p).some(o => o.otrok && !o.odsel)), sam = s.b === 'hisa' && so.find(p => p.par == null && !(druz && (p.starsi || []).includes(druz.id)) && (druz && p !== druz && !otrociOd(p).length || so.some(q => p.odn[q.id] < -35)));
    if (!sam) continue; const zameril = so.find(q => sam.odn[q.id] < -35), nov = H.filter(x => x !== s && prosto(x) > 0 && !stanovalci(x).some(q => sam.odn[q.id] < -20 || otrociOd(q).some(o => o.otrok && !o.odsel)))[0]; if (nov) { preseli(sam, nov, zameril ? `ker se ${zNekom(zameril)} ne razume` : 'da ima družina več prostora'); n++; } }
}
function zapolniMesta() {
  for (const s of G.stavbe) { const S = STAVBE[s.b]; if (!s.niv || !S.poklic) continue; if (G.ljudje.filter(p => PROSTI.includes(p.delo)).length < G.ljudje.length * .36) return; const n = G.ljudje.filter(p => p.delo === S.poklic).length; if (n >= S.mesta) continue;
    const p = G.ljudje.filter(p => PROSTI.includes(p.delo) && !p.odhaja).sort((a, b) => (b.sanje === s.b) * 40 - (a.sanje === s.b) * 40 + b.T.a + b.ves / 20 - a.T.a - a.ves / 20)[0]; if (!p) return;
    p.delo = S.poklic; p.danes = null; p.vo = Math.min(100, p.vo + 15); zapomni(p, `Zdaj sem ${poklicIme(p)}.`); kronika(`${p.ime} ${p.priimek} je ${G2(p,'postal','postala')} ${poklicIme(p)}.`, 'clovek'); }
}
// Enkrat na dan, takoj po polnoči
function zivljenje() {
  for (const o of [...G.otroci]) if (starost(o) >= 18) odrasti(o);
  for (const p of G.ljudje) { const q = partner(p); if (!q || q.odsel || p.odhaja || q.odhaja || p.spol !== 'f') continue;
    if (p.pric && G.t >= p.pric) { rojstvo(p, q); continue; } if (p.pric) continue;
    const dom = p.dom != null && p.dom === q.dom, ot = otrociOd(p).length; if (starost(p) > 44 || ot > 2 || G.otroci.length > 17 + E() * 3 + Math.max(0, cetrt() - 1) * 10 || G.t - (p.parT || 0) < 2 * 1440) continue;
    if (verj((dom ? .32 : .1) * (ot ? .45 : 1))) { p.pric = q.pric = G.t + 2 * 1440 + 60; kronika(`${p.ime} in ${q.ime} pričakujeta otroka!`, 'ljubezen'); novica(`${p.ime} in ${q.ime} pričakujeta otroka!`, 2, [p.id, q.id]); } }
  selitve();
  const odr = G.ljudje.length; let odh = 0;
  const najOdh = 1 + Math.floor(odr / 70); for (const p of [...G.ljudje]) { if (odh >= najOdh || p.odhaja || otrociOd(p).some(o => o.otrok)) continue; if (starost(p) >= (odr > najvecOdraslih() - 8 && E() > 1 ? 63 + p.id % 9 : 80 + p.id % 5)) { napoveOdhod(p, 'Zdaj je čas za počitek ob morju.', nak([KRAJI[1], KRAJI[3]])); odh++; } }
  for (const p of G.ljudje) if (p.mika && G.t - p.mika > 1.4 * 1440) { if (!odh && odr > 45 && verj(.7) && !p.pric) { napoveOdhod(p, nak(['Vrata ostajajo odprta.', 'Slovo bo dolgo, objemi pa krepki.', partner(p) ? 'Obljubljata, da bosta pisala.' : 'Obljublja, da bo ' + G2(p, 'pisal.', 'pisala.')])); odh++; } p.mika = null; }
  if (dan() > 5 && odr > 46 && verj(.24)) { const k = G.ljudje.filter(p => !p.mika && !p.odhaja && !p.pric && PROSTI.includes(p.delo)).map(p => [(p.dom == null ? 12 : 0) + (100 - p.vo) * .3 + (['sloves','zlato','bogastvo'].includes(p.sanje) ? 9 : 0) + p.T.p + med(0, 22), p]).sort((a, b) => b[0] - a[0])[0]; if (k) { k[1].mika = G.t; zapomni(k[1], 'Mika me, da bi odš' + G2(k[1], 'el', 'la') + ' drugam.'); } }
  for (let i = prihodiDanes(); i > 0; i--) G.dogodki.push({ t: zacetekDneva() + med(8.5, 15) * 60, k: 'prihod' });
  if (imaStavbo('posta') && verj(.12)) { const p = nak(G.vsi.filter(p => p.odsel && !p.otrok && p.iz)); if (p) novica(`Prišlo je pismo ${p.iz}: ${p.ime} vse lepo pozdravlja.`, 1); }
  zapolniMesta(); zivljenjeDobe();
}

// ---------- otrokov dan ----------
function odlociOtrok(p, u) {
  const l = starost(p), d = domTocka(p), st = p.starsi.map(i => G.vsi[i]).filter(q => !q.odsel), spi = u >= 20.4 || u < 6.8;
  const od = st.find(q => q.odhaja && q.akt && q.akt.k === 'odhod'); if (od) return nastavi(p, 'odhod', od.x + 16, od.y + 6, 2, 'Selimo se! Ali tam tudi imajo konje?');
  if (l < 1) { nastavi(p, 'zibka', d.x, d.y, 60, 'Aaaa! … Zzz.', { notri: 1 }); p.x = d.x; p.y = d.y; p.pot = []; p.notri = 1; return; }
  if (spi) return nastavi(p, 'spi', d.x, d.y, 30, 'Nisem zaspan' + G2(p,'','a') + '. Samo oči malo počivam.', { notri: 1 });
  if (G.vreme === 'vihar' || G.pozar) return nastavi(p, 'skrij', d.x, d.y, 20, 'Hitro domov!', { notri: 1 });
  if (l < 4) { const q = nak(st); if (q && !q.notri && verj(.4)) return nastavi(p, 'igra', q.x + med(-22, 22), q.y + med(4, 14), 12, 'Kam gre ' + (q.spol === 'f' ? 'mama' : 'ata') + '? Jaz tudi!'); return nastavi(p, 'igra', d.x + med(-34, 34), d.y + med(8, 24), 14, nak(['Kamen. Lep kamen.', 'Mravlja! Še ena mravlja!', 'Blato je najboljša igrača.'])); }
  if (l > 5 && u > 8 && u < 13 && imaStavbo('sola') && dan() % 7 < 6) { const s = stavbaOd('sola'); return nastavi(p, 'sola', s.x + med(-50, 50), s.y + med(16, 38), 50, nak(['Še dve uri do konca pouka.', 'Danes se učimo pisati ime mesta.', 'Poštevanka je hujša od klopotače.'])); }
  if (l > 11 && u > 7 && u < 16 && verj(.5)) { const [a, b, c, e] = DELOVISCA[p.id % 2 ? 'kmet' : 'kravar']; return nastavi(p, 'pomaga', med(a, b), med(c, e), 60, 'Danes pomagam pri delu. Skoraj sem že velik' + G2(p,'','a') + '.'); }
  const dr = G.otroci.filter(o => o !== p && !o.notri && starost(o) > 2); if (dr.length && verj(.55)) { const o = nak(dr); return nastavi(p, 'igra', o.x + med(-34, 34), o.y + med(-8, 16), 16, `${o.ime} ve za dobro skrivališče.`); }
  const kr = nak([[TRG.x, TRG.y + 60, 'Pri vodnjaku se vedno kaj dogaja.'], E() > 2 ? [TRG.x + 60, TRG.y + 70, 'Na trgu je največ prostora za igro.'] : [lotX(3), VRSTE[1] + 26, 'Grem pogledat konje!'], [d.x, d.y + 20, 'Pred hišo gradim svoje mesto.'], [med(600, 2000), robUlice(nak(ULICE.slice(0, 4))), E() > 2 ? 'Kdo gre z mano na tekmo s skiroji?' : 'Kdo gre z mano na lov za kuščarji?']]); return nastavi(p, 'igra', kr[0] + med(-60, 60), kr[1] + med(-10, 26), med(14, 30), kr[2]);
}
function korakOtroka(p, dt, u) {
  const h = dt / 60; p.en = mej(p.en + (p.notri ? 11 : -5) * h, 5, 100); p.si = mej(p.si - 5 * h, 0, 100); p.dr = mej(p.dr - 3 * h, 10, 100); p.vo = mej(p.vo + (p.akt && p.akt.k === 'igra' ? 4 : -1.2) * h, 15, 100); p.hodi = 0;
  if (p.si < 40 && G.hrana > 1) { G.hrana -= .35; p.si += 50; }
  if (p.govor) return zadrzi(p, dt); if (!p.akt) return odlociOtrok(p, u);
  if (p.pot.length) return hodiPot(p, dt * (p.akt.k === 'igra' ? 21 : 16));
  const a = p.akt; a.tr -= dt; if (a.notri) p.notri = 1; if (a.k === 'sola') p.ves = Math.min(60, p.ves + h); if (a.k === 'pomaga') G.hrana += h * .35;
  if (a.k === 'spi' && u > 6.8 && u < 20) a.tr = 0; if (a.tr <= 0) { p.akt = null; p.notri = 0; }
}
function srecanjaOtrok() {
  const m = G.otroci.filter(o => starost(o) > 2 && naVoljo(o) && G.t > o.mir); if (!m.length) return; const vsi = tukaj();
  for (const o of m) for (const q of vsi) { if (o.govor || q === o || q.govor || !naVoljo(q) || G.t < q.mir || q.otrok && starost(q) < 3 || Math.abs(o.y - q.y) > 34 || Math.abs(o.x - q.x) > 48 || o.sr[q.id] > 1 && G.t - o.sr[q.id] < 260) continue; if (verj(.07)) verj(.5) ? zacniPogovor(o, q) : zacniPogovor(q, o); }
}
