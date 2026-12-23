// Govor: sklanjanje imen, ujemanje po spolu in sestavljanje pogovorov iz stanja mesta.
// Oznake v predlogah: {a|b} spol govorca, {L:a|b} spol poslušalca, {T:a|b} spol tretjega,
// {L} {T} imeni, {Tg} rodilnik, {Td} dajalnik, {Ta} tožilnik, {Tz} "s Petrom", {V} vzklik,
// {B} {Bg} {Ba} {Bv} {Bk} {Bo} stavba v sklonih, {C...} druga stavba, {N} novica, {n} število

const nak = m => m[Math.floor(Math.random() * m.length)];
const verj = p => Math.random() < p;
const G2 = (p, m, f) => p.spol === 'f' ? f : m;

function sklon(p, s) {
  const i = p.ime, k = p.skl || (p.spol === 'f' ? 'a' : '');
  if (k === 'a') { const o = i.slice(0, -1); return o + ({ g:'e', d:'i', a:'o', z:'o' })[s]; }
  if (k === 't') return i + ({ g:'ta', d:'tu', a:'ta', z:'tom' })[s];
  const o = k[0] === '=' ? k.slice(1) : i.replace(/o$/, '').replace(/^(Gregor|Viktor)$/, '$1j');
  return o + ({ g:'a', d:'u', a:'a', z:/[cčšžj]$/.test(o) ? 'em' : 'om' })[s];
}
const zNekom = p => (/^[cčfhkpsšt]/i.test(p.ime) ? 's ' : 'z ') + sklon(p, 'z');
const kNekomu = p => (/^[kg]/i.test(p.ime) ? 'h ' : 'k ') + sklon(p, 'd');
const dvoj = (a, b, m, f) => a.spol === 'f' && b.spol === 'f' ? f : m;
const dni = n => n + ' ' + (n % 100 === 1 ? 'dan' : n % 100 === 2 ? 'dneva' : n % 100 === 3 || n % 100 === 4 ? 'dnevi' : 'dni');
const poklicIme = p => !p.otrok && E() > 1 && POKLICI_M[p.delo] ? POKLICI_M[p.delo][p.spol === 'f' ? 1 : 0] : p.otrok ? (starost(p) < 2 ? 'dojenček' : G2(p, 'deček', 'deklica')) : POKLICI[p.delo][p.spol === 'f' ? 1 : 0];

function izpolni(t, s, l, x = {}) {
  const T = x.T, B = x.B && STAVBE[x.B], C = x.C && STAVBE[x.C];
  const izb = (p, r) => { const i = r.indexOf('|'); return p.spol === 'f' ? r.slice(i + 1) : r.slice(0, i); };
  const st = (S, k) => ({ '':S.ime, g:S.gen, a:S.acc, v:S.v, k:S.kam, o:'o ' + S.v.replace(/^\S+ /, '') })[k];
  let r = t;
  for (let i = 0; i < 2; i++) r = r.replace(/\{([^{}]*)\}/g, (_, q) => {
    if (q.startsWith('L:')) return izb(l, q.slice(2));
    if (q.startsWith('T:')) return izb(T, q.slice(2));
    if (q.startsWith('D:')) { const [m, f] = q.slice(2).split('|'); return dvoj(s, l, m, f); }
    if (q.includes('|')) return izb(s, q);
    if (q === 'L') return l.ime;
    if (q === 'V') return s.vzklik;
    if (q === 'T') return T.ime;
    if (q === 'Tz') return zNekom(T);
    if (/^T[gda]$/.test(q)) return sklon(T, q[1]);
    if (/^B[gavko]?$/.test(q)) return st(B, q[1] || '');
    if (/^C[gavko]?$/.test(q)) return st(C, q[1] || '');
    return x[q] ?? '';
  });
  // velika začetnica na začetku in za končnim ločilom
  return r.replace(/(^|[.!?…] )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
}

const BESEDE = {
  zdravo_prijatelj: ['O, {L}! Ravno prav si {L:prišel|prišla}.', '{L}! Te je danes že kdo nasmejal?', 'Glej no, {L}! Kako kaj?', '{L}, tebe pa vedno z veseljem vidim.', 'Hej, {L}! Pridi malo sem v senco.', '{L}, ti pa danes kar žariš.', 'Komu mahaš, {L}? Meni, upam!', 'Sem že {mislil|mislila}, da te je veter odnesel, {L}.'],
  zdravo_prijatelj_o: ['Lepo te je videti, {L}.', 'Zate imam vedno čas, {L}.', 'O, {L}! Ravno nate {sem mislil|sem mislila}.', 'Hej, {L}! Kar povej.', 'Zdaj, ko si tu, je dan takoj boljši.', '{L}! Imaš minuto? Zate imam dve.', 'O, moj najljubši obraz v tej prašini.', 'Kdo bi si mislil, {L}! Kako si?'],
  zdravo_jutro: ['Dobro jutro, {L}.', 'Jutro, {L}! Si {L:spal|spala} kaj?', 'Dobro jutro. Kava je močna, dan bo dolg.'],
  zdravo_dan: ['Dober dan, {L}.', '{L:Pozdravljen|Pozdravljena}, {L}.', 'Zdravo, {L}. Vroče je, kaj?', 'Dan, {L}. Kako gre?'],
  zdravo_vecer: ['Dober večer, {L}.', 'Lep večer, {L}, kajne?', 'Večer, {L}. Še pokonci?'],
  zdravo_o: ['Zdravo, {L}.', 'Dan, {L}. Kaj bo dobrega?', 'O, {L}. Pa povej.', '{L:Pozdravljen|Pozdravljena}.', 'O, {L}! Saj gre. Kako pa ti?', 'Zdravo. Ravno na pol poti sem, a zate se ustavim.', 'Dan. Kaj te je prineslo sem?'],
  zdravo_nov: ['{L}, kajne? Jaz sem {S}.', '{D:Midva pa še nisva govorila|Midve pa še nisva govorili}. {S}, me veseli.', 'Zdravo! Jaz sem {S}. Ti si {L}, če se ne motim?'],
  zdravo_nov_o: ['Me veseli, {L}.', 'Tako je. Slišim o tebi same zanimive reči.', 'Me veseli. Upam, da ostaneš.'],
  zdravo_sovraznik: ['A, ti si, {L}.', '{L}. {Upal|Upala} sem, da greš samo mimo.', 'Samo na kratko, {L}.'],
  zdravo_sovraznik_o: ['Kaj bi {L:rad|rada}?', 'Tudi meni ni v veselje.', 'Povej in pojdi.'],
  zdravo_spet: ['Spet {D:midva|midve}, {L}.', '{L}, nekaj sem {pozabil|pozabila} povedati.', 'O, spet ti!'],

  slovo: ['Moram naprej. Srečno, {L}.', 'No, delo ne bo počakalo. Adijo!', 'Se vidiva, {L}.', 'Pazi nase, {L}.', 'Pa srečno pot.', 'Zdaj pa vsak po svoje. Adijo!', 'Dovolj klepeta, sonce ne čaka.', 'Čuvaj klobuk, {L}!'],
  slovo_vecer: ['Lahko noč, {L}.', 'Pozno je. Lahko noč.', 'Do jutri, {L}.'],
  slovo_prijatelj: ['Oglasi se še kaj, {L}.', 'S tabo je vedno prijetno. Se vidiva!', 'Pozdravi vse pri ognju, {L}.', 'Hvala za besedo, {L}. Lažje mi je.', 'Drži se, {L}. Jutri spet!'],
  slovo_sovraznik: ['Dovolj bo.', 'Pojdi svojo pot, jaz grem svojo.', 'No, to je bilo odveč.'],
  slovo_o: ['Srečno!', 'Adijo, {L}.', 'Se vidiva.', 'Tudi ti.', 'Pa lepo se imej.'],

  ideja: ['Veš, kaj nam manjka, {L}? {B}. {R}', 'Poslušaj, {L}: zgradimo {Ba}. {R}', 'Že nekaj časa razmišljam. Potrebujemo {Ba}. {R}', '{V} Ko bi le imeli {Ba}! {R}', 'Kaj bi {L:rekel|rekla}, če bi postavili {Ba}? {R}'],
  ideja_nad: ['Povečajmo {Ba}, {L}. Ljudi je vse več, prostora pa ne.', 'Kaj, ko bi prenovili {Ba}? Deske so že sive.', 'Čas je, da povečamo {Ba}. Mesto raste.'],
  ideja_da: ['Prav imaš. Moj glas imaš.', '{V} To je pametno. Računaj name.', 'Pa dajmo! Kladivo že imam.', 'O tem {sem razmišljal|sem razmišljala} tudi sam{|a}. Za!', 'Če boš {L:vodil|vodila} ti, sem zraven.', 'Podpiram. Mesto bo boljše.'],
  ideja_ne_rel: ['Od tebe? Hvala, ne.', 'Tvoje zamisli nas vedno drago stanejo.', 'Brez mene, {L}.'],
  ideja_ne_hrana: ['Najprej poln želodec, potem nove strehe.', 'Shramba je skoraj prazna, ti pa o gradnji!'],
  ideja_ne_les: ['Iz česa pa? Lesa je komaj za ogenj.', 'Skladišče lesa je prazno, {L}.'],
  ideja_ne: ['Ne vem, {L}. Zdi se mi prezgodaj.', 'Moram še premisliti. Zdaj ne.', 'Kdo bo pa to gradil? Spet isti?', 'Zame to ni nujno.'],
  ideja_ne_druga: ['Jaz bi najprej {Ca}. {Q}', 'Meni se bolj mudi z nečim drugim: {C}.'],
  ideja_hvala: ['Hvala, {L}. To je glas številka {n}.', 'Vedel{|a} sem, da boš {L:razumel|razumela}. Zdaj nas je že {n}.', 'Lepo. {n} glasov že imamo.'],
  ideja_skoda: ['Škoda. Še boš {L:videl|videla}.', 'Prav. Bom pa {prepričal|prepričala} druge.', 'Spoštujem, a ne odneham.', 'Vprašam te spet, ko bo več časa.'],

  novica: ['{V} Si {L:slišal|slišala}? {N}', 'Imam novico. {N}', 'Vsi že govorijo o tem. {N}', 'Veš, kaj sem {izvedel|izvedela}? {N}'],
  novica_plus: ['Res? To je treba proslaviti!', 'O, to me pa veseli.', 'Končno ena lepa novica.', 'Kaj ne poveš! Krasno.'],
  novica_minus: ['O, to pa ni dobro.', 'Hudo. Upam, da se ne ponovi.', 'Presneto. Kaj pa zdaj?', 'Joj. Moramo paziti drug na drugega.'],
  novica_nic: ['Zanimivo. Tega nisem {vedel|vedela}.', 'V tem mestu se res vedno kaj dogaja.', 'Hm. Povem naprej.'],

  les: ['Lesa zmanjkuje, {L}. Grem sekat. Prideš zraven?', 'Skladišče lesa je skoraj prazno. Pojdiva skupaj v gozd?'],
  hrana: ['Shramba se prazni. Pojdeva skupaj na polje?', 'Če ne bomo pazili, bomo jedli podplate. Mi pomagaš s hrano?'],
  kamen: ['Kamna ni več. Brez njega ne bo temeljev. Greš z mano kopat?', 'Potrebujemo kamen, {L}. Imaš močne roke?'],
  skupaj_da: ['Grem. Dva para rok sta boljša od enega.', 'Seveda. Samo klobuk vzamem.', 'Prav, pa pojdiva.', 'Računaj name, {L}.'],
  skupaj_ne: ['Danes ne morem, {L}. Imam svoje delo.', 'Hrbet me boli. Vprašaj koga mlajšega.', 'Ne danes. Mogoče jutri.'],

  tretji_plus: ['Kaj praviš o {Tm}? Meni {T:se zdi pošten|se zdi poštena}.', '{T} mi je zadnjič {T:priskočil|priskočila} na pomoč. Dobro srce ima.', 'Na {Ta} se lahko zaneseš, veš.', 'Če bi vsi delali kot {T}, bi že živeli v palačah.', '{T} me vedno spravi v smeh.', 'Včeraj sem {videl|videla} {Ta}, kako pomaga pri vodnjaku. Lepo.'],
  tretji_minus: ['{Td} ne zaupam. Nekaj skriva.', 'Povem ti po pravici: {T} mi gre na živce.', 'Si {L:opazil|opazila}, kako se {T} izogiba delu?', '{T} veliko obljublja, malo naredi.', 'Pri {Td} raje dvakrat preštej drobiž.'],
  tretji_ljub: ['Med nama: {T} mi je zelo všeč. A ne povej naprej.', 'Ko gre mimo {T}, pozabim, kaj {sem hotel|sem hotela} reči.'],
  tretji_da: ['Se strinjam s tabo.', 'Točno tako. Tudi jaz {sem opazil|sem opazila}.', 'Prav imaš, {L}.'],
  tretji_ne: ['Jaz imam pa drugačne izkušnje.', 'Tu se motiš, {L}. Verjemi.', 'Ne bi {rekel|rekla}. Daj {Td} še eno priložnost.'],
  tretji_molk: ['Hm. Komaj {Ta} poznam.', 'Ne bi {sodil|sodila}, dokler ne spregovoriva.', 'Bom {pozoren|pozorna}.', 'O {Td} še nimam mnenja. Bom pa {pogledal|pogledala}.', 'Vsak ima svoj dan, tudi {T}.'],
  tretji_ljub_o: ['Potem pa povej {Td}, ne meni!', 'Vedel{|a} sem! Oči te izdajo.', 'Molčim kot grob. No, skoraj.'],

  gradnja: ['Pri gradnji {Bg} manjka rok. Prideš pomagat?', '{L}, imaš uro časa? Gradimo {Ba} in vsaka roka šteje.', 'Skupaj bi hitreje postavili {Ba}. Greš z mano?'],
  gradnja_kon: ['Si že {L:videl|videla} {Ba}? Lepo je uspelo.', 'Kar ne morem verjeti, da imamo {Ba}.', 'Včeraj prah, danes {B}. Takšno mesto smo.', 'Pogledam {Ba} in mi je toplo pri srcu.'],
  gradnja_kon_o: ['Ja, ponosno stoji. Mi smo to naredili.', 'Iz prahu v mesto. Kdo bi si mislil.', 'Zdaj pa naslednja stavba!', 'Vsak žebelj poznam po imenu.', 'Še malo, pa bomo na zemljevidu.', 'Malo postrani je, a naše je.'],

  sanje_st: ['Vsako noč sanjam {Bo}. Nekoč bo to res.', 'Nekega dne bom {delal|delala} {Bv}. Zapomni si to.'],
  sanje_im: ['{Bv} se počutim doma. O tem {sem sanjal|sem sanjala}.', 'Sanje so se mi uresničile, veš? {B} stoji.'],
  sanje_zlato: ['Zlato je blizu, {L}. Čutim ga v kolenih.', 'Ko najdem žilo, častim celo mesto.'],
  sanje_ljubezen: ['Zvečer je v šotoru tiho. Rad{|a} bi imel{|a} koga ob sebi.', 'Misliš, da je tudi zame kje kdo?'],
  sanje_hisa: ['Lastna vrata, lastna peč. Samo to si želim.', 'Ko bom {imel|imela} hišo, te prvo povabim na večerjo.'],
  sanje_bogastvo: ['Čez pet let bom {nosil|nosila} zlato uro. Boš {L:videl|videla}.', 'Vsak cent šteje. V nogavici jih imam že {d}.'],
  sanje_sloves: ['Nekoč bodo o meni peli pesmi.', 'Moje ime bodo poznali vse do obale.'],
  sanje_da: ['Verjamem ti. Trma je pol uspeha.', 'Če komu, bo uspelo tebi.', 'Lepo je imeti sanje, {L}.', 'Pa začni že jutri!'],
  sanje_ne: ['Sanje ne napolnijo želodca.', 'Hm. Najprej delo, potem sanje.', 'Že marsikdo je tako govoril.'],

  ljub: ['Danes imaš lep klobuk, {L}.', 'Ko se nasmehneš, pozabim, kam {sem šel|sem šla}.', 'Zvezde so nocoj lepe. A ti si lepš{L:i|a}.', 'Za tabo bi {šel|šla} tudi čez puščavo, {L}.', '{L}, bi se kdaj {L:sprehodil|sprehodila} z mano do gozda?'],
  ljub_da: ['Samo klobuk? No, hvala.', 'Zdaj sem čisto {rdeč|rdeča}. Hvala.', 'Počasi, {L}. A kar nadaljuj.', 'S tabo pa kadarkoli.'],
  ljub_ne: ['Hvala, {L}. A ostaniva prijatelja.', 'Prijaz{en|na} si. Več pa ne bo.', 'Zdaj mislim na delo, {L}.'],
  snubitev: ['{L}, dovolj dolgo hodiva isto pot. Bi se {L:poročil|poročila} z mano?', '{V} Povem naravnost, {L}: vzemi me. Za vedno.'],
  snubitev_da: ['Da! {Mislil|Mislila} sem, da ne boš nikoli {L:vprašal|vprašala}.', 'Da. Stokrat da, {L}.'],
  par: ['Si že kaj {L:jedel|jedla}, {L}? Shranil{|a} sem ti kos kruha.', 'Zvečer bova sedela pred vrati in gledala zvezde.', '{L}, dan je lepši, ko te vidim.', 'Naslednje leto bova imela vrt. Obljubim.'],
  par_o: ['S tabo mi je lepo kjerkoli.', 'Kaj bi jaz brez tebe.', 'Ti moje sonce puščavsko.', 'Komaj čakam večer.'],

  prepir: ['Zadnjič si me {L:pustil|pustila} na cedilu, {L}.', 'Tvoj konj je pohodil moj fižol. Spet.', 'Slišim, da govoriš o meni za hrbtom.', 'Ti govoriš, drugi pa delamo.', 'Moje orodje imaš že teden dni. Kdaj ga vrneš?'],
  prepir_opr: ['Prav imaš. Oprosti, {L}. Popravil{|a} bom.', 'Nisem {hotel|hotela} hudega. Oprosti.', 'Žal mi je. Začniva znova?'],
  prepir_opr_o: ['No, prav. Pozabljeno.', 'Dobro. Roko na to.', 'Cenim to, {L}.'],
  prepir_jeza: ['Kaj praviš?! Glej raje svoj prag!', 'To si izmišljuješ, {L}!', 'Še eno tako in bova govorila drugače.'],
  prepir_jeza_o: ['Vedno isto s tabo!', 'S tabo se ne da govoriti.', 'Zapomnil{|a} si bom to.'],

  saloon: ['Zvečer v saloon? Prvo rundo plačam jaz.', 'Nocoj ob osmih pri točilnici, {L}?', 'Po delu na kozarec? Povem ti dobro zgodbo.'],
  saloon_da: ['Ob osmih sem tam.', 'Tega mi ni treba dvakrat reči.', 'Pridem. A samo na enega.'],
  saloon_ne: ['Danes ne, {L}. Zgodaj vstajam.', 'Raje grem spat. Drugič.'],

  vreme_jasno: ['Sonce žge kot kovaška peč.', 'Lepo nebo danes. Prah se vsaj ne dviga.', 'Še kapljice ni bilo ta teden.'],
  vreme_dez: ['Dež! Polje bo pilo do jutra.', 'Končno voda. Le škornji mi puščajo.'],
  vreme_vihar: ['Pesek imam celo med zobmi!', 'Tak vihar odnese klobuk do sosednje doline.'],
  vreme_noc: ['Nocoj so zvezde kot raztresena sol.', 'Slišiš kojote? Danes so blizu.'],
  vreme_o: ['Res je. Še dobro, da imamo vodnjak.', 'V senci se da preživeti.', 'Moja babica bi rekla: bo še huje.', 'Ti kar glej v nebo, jaz bom v lonec.', 'Meni je prav tako, kot je.'],

  sala: ['Zakaj kaktus nima prijateljev? Ker vsakega zbode.', 'Veš, zakaj kavboji jezdijo konje? Ker so pretežki za nošenje.', 'Moj konj je bolj pameten od mene. On ne plačuje v saloonu.', 'Kaj reče krava v viharju? Mleko bo stepeno.', 'Včeraj sem {srečal|srečala} klopotačo. Bila je bolj prijazna od {Tg}.', 'Klobuk sem {izgubil|izgubila}, glavo pa še imam. Obratno bi bilo huje.'],
  sala_da: ['Ha! Ta je dobra. Povem jo naprej.', 'Haha! Trebuh me boli.', 'Kje jih samo dobiš, {L}!'],
  sala_ne: ['To je bila šala? Aha.', 'To si {L:povedal|povedala} že včeraj.', 'Slabše še nisem {slišal|slišala}. Povej še eno.'],

  sotor: ['Še vedno spim v šotoru. Kojoti mi ponoči pojejo na uho.', 'Šotor mi je zamakalo. Škornji so bili jezero.', 'Kdaj bomo imeli hiše za vse?'],
  sotor_o_h: ['Zdrži, {L}. Naslednja hiša bo tvoja.', 'Vem, kako je. Še pred kratkim sem {bil|bila} na istem.', 'Bom {glasoval|glasovala} za novo hišo.'],
  sotor_o_s: ['Pa meni! Jutri se zbudim z mravljo v čevlju.', 'Skupaj bi morali pritisniti, da se gradijo hiše.', 'Vsaj zvezde imava zastonj.'],
  hisa: ['Prvo noč pod pravo streho {sem spal|sem spala} kot medved.', 'Zdaj imam vrata. Lahko jih zaprem! In odprem!'],
  hisa_o: ['Privoščim ti, {L}.', 'Pridem na kavo, ko boš {L:imel|imela} drugi stol.'],

  lakota: ['Od jutra nisem še nič {jedel|jedla}.', 'Želodec mi igra na orglice.', 'Tako sem {lačen|lačna}, da bi {pojedel|pojedla} podkev.', 'Kje si danes {L:jedel|jedla}? Meni že kruli.'],
  lakota_da: ['Na, vzemi pol mojega kruha.', 'Pridi, fižola je še za dva.'],
  lakota_ne: ['Tudi meni kruli v želodcu. Pojdiva kasneje jest.', 'Potem pa hitro k ognju, preden zmanjka.'],

  uk: ['{L}, tebi gre delo tako hitro od rok. Mi pokažeš?', 'Kako to narediš, da se nikoli ne utrudiš?', 'Naučiš me kakšen svoj trik?'],
  uk_da: ['Potrpljenje in dobra kava. Pridi, ti pokažem.', 'Glej moje roke, ne mojih ust. Takole.', 'Vsak začne z žuljem. Pokaži dlan.'],
  uk_ne: ['Skrivnosti ne dajem zastonj.', 'Drugič. Danes se mi mudi.'],

  spomin: ['Razmišljal{|a} sem o najinem zadnjem pogovoru, tistem {tema}.', 'Zadnjič sva {D:govorila|govorili} {tema}. Si še istega mnenja?', 'Veš, tisto {tema} mi ne gre iz glave.'],
  spomin_o: ['Meni tudi ne. Nekaj bo treba narediti.', 'Še vedno mislim enako.', 'Bolj ko razmišljam, bolj ti dajem prav.', 'Malo sem si {premislil|premislila}, po pravici povedano.'],

  zbor_govor: ['Prijatelji! Moja zamisel: {B}. {R}', 'Kratko bom. Potrebujemo {Ba}. {R}', 'Glasujte s srcem in z glavo: {B}! {R}'],
};
const DELO_GOVOR = {
  drvar: ['Danes so padla tri debela drevesa. Roke me še bolijo.', 'Sekira je ostra, bor pa trmast.'],
  rudar: ['Hrib ne da nič zastonj. A danes je popustil.', 'Pod kamnom {sem našel|sem našla} škorpijona. Zdaj sva prijatelja.'],
  kmet: ['Koruza mi sega do kolena. Še malo in bo do pasu.', 'Zemlja je suha kot stara šala.'],
  kravar: ['Ena krava mi je ušla do potoka. Seveda ravno Lisa.', 'Čreda je mirna. To me skrbi.'],
  lovec: ['Zajci so danes hitrejši od mene.', '{Našel|Našla} sem sledi pume. Previdno pri gozdu.'],
  gradbenik: ['Deske se krivijo, žeblji pa tudi.', 'Danes {sem zadel|sem zadela} palec samo enkrat. Napredek.'],
  tocaj: ['Včeraj je zmanjkalo viskija. Skoraj je bila vstaja.', 'Za pultom slišim vse. Povem pa polovico.'],
  trgovec: ['Žeblji gredo za med. Dobro znamenje.', 'Nekdo mi še dolguje za tri vreče soli.'],
  kovac: ['Danes štirinajst podkev. Kladivo mi še zvoni v ušesih.', 'Železo je kot človek: ukloni se, ko je vroče.'],
  konjar: ['Belka se je ožrebila. Mali že stoji na nogah.', 'Konji so nemirni. Vreme se bo obrnilo.'],
  serif: ['Mirno je. Preveč mirno.', 'Kdor bo streljal po ulici, bo pometal ječo.'],
  duhovnik: ['V nedeljo bom {govoril|govorila} o potrpljenju. Kratko, obljubim.', 'Vrata so odprta tudi tistim, ki dremljejo.'],
  zdravnik: ['Pij vodo, {L}. Ne samo tiste iz ječmena.', 'Danes trije žulji in ena razbita trma.'],
  bankir: ['Blagajna drži. Jaz pa spim z ključem pod blazino.', 'Vsak cent je zapisan. Dvakrat.'],
  ucitelj: ['Včeraj so trije odrasli prvič napisali svoje ime.', 'Kdor zna brati, ga težje pretentajo.'],
  pek: ['Vstajam ob štirih. Kruh ne čaka nikogar.', 'Danes diši po rženem. Pridi po hlebec.'],
  hotelir: ['Gost iz mesta je vprašal po kopalni kadi. Pokazal{|a} sem mu korito.', 'Rjuhe so sveže, zavese pa iz Pariza. Skoraj.'],
  telegrafist: ['Pika, črta, pika. Svet nam pošilja pozdrave.', 'Prišlo je sporočilo z obale. Tam dežuje!'],
  casnikar: ['Kaj bi {L:rekel|rekla} za naslovnico? Samo resnico, prosim.', 'Nova številka Glasnika je še topla.'],
  brivec: ['Danes {sem rešil|sem rešila} obraz izpod treh let brade.', 'Sedi kdaj na moj stol, {L}. Te uredim.'],
  igralec: ['Vadim prizor s smrtjo. Umrl{|a} sem že sedemkrat.', 'Premiera bo v soboto. Prva vrsta je tvoja.'],
  zupan: ['Mesto se ne vodi samo, {L}. A meni gre od rok.', 'Vsak predlog preberem. Skoraj vsakega.'],
  knjiznicar: ['Nekdo je vrnil knjigo s sledjo podkve.', 'Imam novo zgodbo o morju. Si predstavljaš toliko vode?'],
  nacelnik: ['Vlak je zamujal samo štiri ure. Napredek!', 'Poslušaj tirnice, {L}. Pojejo.'],
  mlinar: ['Veter je dober. Moka bo fina.', 'Kamen melje, jaz pa kiham.'],
  rancer: ['Tri nova teleta. Eno je trmasto kot osel.', 'Ograja drži, biki pa jo preizkušajo.'],
};
const DELO_O = ['Dobro delo, {L}.', 'Pazi na hrbet.', 'Brez tebe bi šlo težje.', 'Tudi pri meni je bilo pestro.', 'Vsak nosi svoj kamen, kajne?', 'Še malo, pa bo večerja.'];

// Izbira stavka, ki ni bil pred kratkim uporabljen
const nedavno = [];
function stavek(kljuc, s, l, x) {
  const m = Array.isArray(kljuc) ? kljuc : E() > 1 && BESEDE_M[kljuc] || BESEDE[kljuc];
  const prost = m.filter(t => !nedavno.includes(t));
  const t = nak(prost.length ? prost : m);
  nedavno.push(t); if (nedavno.length > 70) nedavno.shift();
  return izpolni(t, s, l, { S:s.ime, ...x });
}

// Sestavi pogovor. Vrne [{kdo:0|1, t, ucinek?}] in temo.
function sestavi(a, b) {
  if (a.otrok || b.otrok) return sestaviOtroka(a, b);
  const v = [], P = [a, b], ura = uraDneva(), noc = ura >= 20 || ura < 5;
  const r = () => (a.odn[b.id] + b.odn[a.id]) / 2;
  const reci = (kdo, k, x, ucinek) => v.push({ kdo, t: stavek(k, P[kdo], P[1 - kdo], x), ucinek });
  const oba = d => { spremeniOdn(a, b, d); };
  const prvic = !a.sr[b.id], nazadnje = a.sr[b.id] ? G.t - a.sr[b.id] : 1e9;
  const prij = r() > 35, sovr = r() < -22, par = a.par === b.id;

  if (nazadnje < 240 && !par) { if (verj(.5)) reci(0, 'zdravo_spet'); }
  else if (prvic) { reci(0, 'zdravo_nov'); reci(1, 'zdravo_nov_o'); }
  else if (sovr) { reci(0, 'zdravo_sovraznik'); reci(1, 'zdravo_sovraznik_o'); }
  else if (prij || par) { reci(0, 'zdravo_prijatelj'); if (verj(.7)) reci(1, 'zdravo_prijatelj_o'); }
  else { reci(0, noc ? 'zdravo_vecer' : ura < 9 ? 'zdravo_jutro' : 'zdravo_dan'); reci(1, 'zdravo_o'); }

  let glavna = 'vremenu', krat = sovr ? 1 : 1 + (verj(.3 + a.T.s * .06) ? 1 : 0) + (prij && verj(.45) ? 1 : 0);
  const T = {
    ideja() {
      const id = ideja(a.ideja) || moznaIdeja(a); if (!id) return false;
      if (id.stanje !== 'ideja' || !id.za.includes(a.id) || id.za.includes(b.id)) return false;
      const B = id.b; glavna = oStavbi(B).slice(2); a.zad[b.id] = b.zad[a.id] = oStavbi(B);
      reci(0, id.nad != null ? 'ideja_nad' : 'ideja', { B, R: nak(STAVBE[B].razlog) });
      const [da, zakaj, C] = mnenjeOIdeji(b, a, id);
      if (da) {
        reci(1, 'ideja_da', { B }, () => { podpri(id, b); oba(3); zapomni(a, `${b.ime} ${G2(b,'je podprl','je podprla')} mojo zamisel: ${STAVBE[B].ime}.`); zapomni(b, `${G2(b,'Podprl','Podprla')} sem ${sklon(a,'a')}: ${STAVBE[B].ime}.`); });
        const n = id.za.length + 1;
        if (n > 4 && verj(.7)) reci(0, 'ideja_hvala', { n });
      } else {
        reci(1, 'ideja_ne' + zakaj, { B, C, Q: C && nak(STAVBE[C].razlog) }, () => { if (!id.proti.includes(b.id)) id.proti.push(b.id); oba(-1); zapomni(a, `${b.ime} noče podpreti zamisli: ${STAVBE[B].ime}.`); });
        reci(0, 'ideja_skoda');
      }
    },
    novica() {
      const f = G.dejstva.find(f => a.ve.includes(f.id) && !b.ve.includes(f.id) && !f.kdo.includes(b.id) && !f.kdo.includes(a.id)); if (!f) return false;
      reci(0, 'novica', { N: f.t }); glavna = 'novicah';
      reci(1, f.v > 0 ? 'novica_plus' : f.v < 0 ? 'novica_minus' : 'novica_nic', {}, () => { b.ve.push(f.id); b.vo = Math.max(0, Math.min(100, b.vo + f.v * 4)); });
    },
    zaloga() {
      const k = G.hrana < 70 ? 'hrana' : G.les < 25 ? 'les' : G.kamen < 15 ? 'kamen' : null; if (!k || ura > 16 || ura < 6) return false;
      const d = { hrana:'kmet', les:'drvar', kamen:'rudar' }[k]; if (!PROSTI.includes(a.delo)) return false;
      reci(0, k); glavna = k === 'les' ? 'lesu' : k === 'hrana' ? 'hrani' : 'kamnu';
      if (PROSTI.includes(b.delo) && b.T.d + b.T.b + r() / 15 > 9 + Math.random() * 6) reci(1, 'skupaj_da', {}, () => { for (const p of P) { p.danes = d; p.obljuba = { k:'dela', do:G.t + 420 }; } oba(3); });
      else reci(1, 'skupaj_ne');
    },
    tretji() {
      const zn = G.ljudje.filter(p => p !== a && p !== b && Math.abs(a.odn[p.id]) > 18); if (!zn.length) return false;
      const T = nak(zn), x = { T, Tm: sklon(T, 'd') };
      const od = a.odn[T.id], bo = b.odn[T.id]; glavna = 'ljudeh';
      if (a.zalj === T.id && a.par == null && r() > 20) { reci(0, 'tretji_ljub', x); reci(1, 'tretji_ljub_o', x, () => oba(3)); return; }
      reci(0, od > 0 ? 'tretji_plus' : 'tretji_minus', x);
      if (Math.abs(bo) < 8) reci(1, 'tretji_molk', x, () => { b.odn[T.id] += od > 0 ? 5 : -5; });
      else if (bo * od > 0) reci(1, 'tretji_da', x, () => { oba(3); b.odn[T.id] += Math.sign(od) * 2; });
      else reci(1, 'tretji_ne', x, () => { oba(-2); a.odn[T.id] += Math.sign(bo) * 3; });
    },
    gradnja() {
      const s = G.stavbe.find(s => s.p < 1); if (!s) return false;
      glavna = 'gradnji';
      if (ura < 6 || ura > 16) return false;
      reci(0, 'gradnja', { B: s.b });
      if (b.T.d + b.T.b + r() / 12 > 8 + Math.random() * 7) reci(1, 'skupaj_da', {}, () => { for (const p of P) p.obljuba = { k:'gradi', do:G.t + 300 }; oba(3); zapomni(b, `${a.ime} me je ${G2(a,'povabil','povabila')} h gradnji.`); });
      else reci(1, 'skupaj_ne');
    },
    dosezek() {
      const s = [...G.stavbe].reverse().find(s => s.p >= 1 && s.dan && G.t - s.dan < 2880); if (!s) return false;
      glavna = oStavbi(s.b).slice(2); reci(0, 'gradnja_kon', { B: s.b }); reci(1, 'gradnja_kon_o', {}, () => { a.vo += 3; b.vo += 3; oba(2); });
    },
    sanje() {
      const c = a.sanje; glavna = 'sanjah';
      if (STAVBE[c]) reci(0, imaStavbo(c) ? 'sanje_im' : 'sanje_st', { B: c });
      else if (c === 'ljubezen' && a.par != null || c === 'hisa' && a.dom != null) return false;
      else reci(0, 'sanje_' + c, { d: Math.round(a.den) });
      const da = b.T.b + r() / 12 > 4; reci(1, da ? 'sanje_da' : 'sanje_ne', {}, () => { oba(da ? 4 : -3); a.vo += da ? 4 : -4; });
    },
    ljubezen() {
      if (par) { reci(0, 'par'); reci(1, 'par_o', {}, () => { oba(2); a.vo += 5; b.vo += 5; }); glavna = 'naju'; return; }
      if (a.par != null || b.par != null || !smeLjubiti(a, b) || r() < 13) return false;
      glavna = 'ljubezni';
      if (a.zalj === b.id && b.zalj === a.id && r() > 60) {
        reci(0, 'snubitev'); reci(1, 'snubitev_da', {}, () => poroka(a, b)); return;
      }
      reci(0, 'ljub');
      const da = b.zalj === a.id || (b.zalj == null && verj(.35 + r() / 120));
      if (da) reci(1, 'ljub_da', {}, () => { a.zalj = b.id; b.zalj = a.id; oba(9); a.vo += 8; b.vo += 8; zapomni(a, `${b.ime} se mi je ${G2(b,'nasmehnil','nasmehnila')}. Še zdaj mi srce bije.`); zapomni(b, `${a.ime} mi je ${G2(a,'rekel','rekla')} nekaj lepega.`); });
      else reci(1, 'ljub_ne', {}, () => { if (a.zalj === b.id) a.zalj = null; a.vo -= 6; });
    },
    prepir() {
      if (r() > 12 && !verj(.04)) return false;
      glavna = 'starih zamerah'; krat = 0; reci(0, 'prepir');
      if (b.T.b + Math.random() * 6 > 9) { reci(1, 'prepir_opr'); reci(0, 'prepir_opr_o', {}, () => { oba(16); zapomni(a, `${b.ime} se mi je ${G2(b,'opravičil','opravičila')}.`); }); }
      else { reci(1, 'prepir_jeza'); reci(0, 'prepir_jeza_o', {}, () => { oba(-12); a.vo -= 8; b.vo -= 8; zapomni(a, `Sprl${G2(a,'','a')} sem se ${zNekom(b)}.`); zapomni(b, `Sprl${G2(b,'','a')} sem se ${zNekom(a)}.`);
        if (r() < -55 && verj(.4)) novica(`${a.ime} in ${b.ime} sta se hudo ${dvoj(a,b,'sprla','sprli')}.`, -1, [a.id, b.id]); }); }
    },
    vabilo() {
      if (ura < 12 || ura > 19 || sovr) return false;
      const kam = nak(['saloon', 'saloon', ...IZLETI.map(i => i[0]).filter(imaStavbo)]); if (kam !== 'saloon') {
        reci(0, 'vabilo2', { B: kam }); glavna = 'večeru';
        if (b.T.s + r() / 12 > 3 + Math.random() * 4) reci(1, 'saloon_da', {}, () => { const d = zacetekDneva() + 1200; for (const p of P) p.vecer = { od: d, do: d + 130, b: kam }; oba(4); }); else reci(1, 'saloon_ne'); return; }
      reci(0, 'saloon'); glavna = 'večeru v saloonu';
      if (b.T.s + r() / 12 > 4 + Math.random() * 4) reci(1, 'saloon_da', {}, () => { const d = zacetekDneva() + 1200; for (const p of P) p.vecer = { od:d, do:d + 130 }; oba(3); zapomni(b, `${zNekom(a)[0].toUpperCase() + zNekom(a).slice(1)} se dobiva v saloonu.`); });
      else reci(1, 'saloon_ne');
    },
    vreme() { reci(0, G.vreme === 'dez' ? 'vreme_dez' : G.vreme === 'vihar' ? 'vreme_vihar' : noc ? 'vreme_noc' : 'vreme_jasno'); reci(1, 'vreme_o', {}, () => oba(1)); },
    sala() {
      const T = nak(G.ljudje.filter(p => p !== a && p !== b)); reci(0, 'sala', { T }); glavna = 'šalah';
      const da = b.T.h + Math.random() * 5 > 6; reci(1, da ? 'sala_da' : 'sala_ne', {}, () => { oba(da ? 5 : -1); if (da) { a.vo += 6; b.vo += 8; } });
    },
    dom() {
      glavna = 'strehi nad glavo';
      if (a.dom == null) { reci(0, 'sotor'); reci(1, b.dom != null ? 'sotor_o_h' : 'sotor_o_s', {}, () => oba(2)); }
      else if (G.t - (a.domT || -9e9) < 2880) { reci(0, 'hisa'); reci(1, 'hisa_o', {}, () => oba(2)); }
      else return false;
    },
    delo() { reci(0, E() > 1 && DELO_M[a.delo] || DELO_GOVOR[a.delo]); reci(1, DELO_O, {}, () => oba(2)); glavna = 'delu'; },
    lakota() {
      if (a.si > 38) return false; reci(0, 'lakota'); glavna = 'hrani';
      if (b.T.b > 5 && b.si > 45) reci(1, 'lakota_da', {}, () => { a.si += 28; b.si -= 10; oba(7); zapomni(a, `${b.ime} je ${G2(b,'delil','delila')} kruh z mano.`); }); else reci(1, 'lakota_ne');
    },
    uk() {
      reci(0, 'uk'); glavna = 'učenju';
      if (b.T.b + r() / 15 > 4) reci(1, 'uk_da', {}, () => { a.ves = Math.min(100, a.ves + 3); oba(4); zapomni(a, `${b.ime} me je ${G2(b,'naučil','naučila')} nekaj novega.`); }); else reci(1, 'uk_ne');
    },
    otroci() {
      const T = otrociOd(a).find(o => !o.odsel && o.otrok); if (!T || b.id === a.par) return false; glavna = 'otrocih';
      reci(0, starost(T) < 2 ? 'zibka' : 'otroci', { T }); reci(1, 'otroci_da', { T }, () => { oba(4); a.vo += 4; b.vo += 3; });
    },
    pricakuje() { if (!a.pric || b.id === a.par) return false; glavna = 'veseli novici'; reci(0, 'pricakuje'); reci(1, 'pricakuje_o', {}, () => { oba(6); a.vo += 5; b.vo += 5; }); },
    mika() {
      if (!a.mika) return false; glavna = 'odhodu iz mesta'; reci(0, 'mika');
      if (r() > 8 || b.T.b + Math.random() * 4 > 8) { reci(1, 'mika_ostani'); if (verj(.35 + r() / 160)) reci(0, 'mika_ostanem', {}, () => { a.mika = null; a.vo = Math.min(100, a.vo + 20); oba(8); zapomni(a, `${b.ime} me je ${G2(b,'prepričal','prepričala')}, da ostanem.`); }); }
      else reci(1, 'mika_pojdi');
    },
    doba() { const m = NOVOSTI[E()] || []; if (!m.length || !E() && razvoj() < 15) return false; const q = nak(m); reci(0, [q[0]]); reci(1, [q[1]], {}, () => { oba(3); a.vo += 2; b.vo += 2; }); glavna = E() ? 'novih časih' : 'prihodnosti'; },
    cetrt() { if (cetrt() < 2) return false; glavna = 'novi četrti'; reci(0, cetrt() > 2 && verj(.6) ? 'cetrt3' : 'cetrt'); reci(1, 'cetrt_o', {}, () => oba(2)); },
    avto() { if (!E()) return false; glavna = 'avtomobilih'; if (a.avto) { reci(0, 'avto'); reci(1, 'avto_o', {}, () => oba(3)); } else if (E() > 1) { reci(0, 'brezavta'); reci(1, 'brezavta_o', {}, () => oba(2)); } else return false; },
    fasada() { const s = G.stavbe.find(s => s.p < 1 && s.obn != null && s.b !== 'hisa'); if (!s) return false; glavna = 'novih pročeljih'; reci(0, 'fasada', { B: s.b }); reci(1, 'fasada_o', {}, () => oba(2)); },
    spomin() { const s = a.zad[b.id]; if (!s) return false; reci(0, 'spomin', { tema: s }); reci(1, 'spomin_o', {}, () => oba(2)); delete a.zad[b.id]; glavna = s.replace(/^o /, ''); },
  };
  const ute = {
    ideja: (4 + a.T.a * .55) * (G.stavbe.some(s => s.p < 1 && s.obn == null) ? 1.1 : 2), novica: 3 + a.T.s * .35, zaloga: 5, tretji: 1.6 + a.T.s * .2, gradnja: 2.5 + a.T.d * .2, dosezek: 1.6, sanje: 1 + a.T.a * .2,
    ljubezen: par ? 5 : a.zalj === b.id ? 9 : a.sanje === 'ljubezen' ? 5 : 2.8, prepir: sovr ? 9 : .35, vabilo: 1 + a.T.s * .25, vreme: 1.3, sala: a.T.h * .32,
    dom: a.dom == null ? 1.8 : 3, delo: 2, lakota: 6, otroci: 3.2, doba: E() && G.t - (G.eraOd || 0) < 9000 ? 5 : 2.6, avto: 1.5, cetrt: 1.6, fasada: 1.2, pricakuje: a.pric ? 9 : 0, mika: a.mika ? 13 : 0, uk: .8 + (9 - a.T.a) * .05, spomin: 3,
  };
  const uporabljene = [], vr = [];
  for (let i = 0; i < 24 && krat > 0; i++) {
    const kan = Object.keys(ute).filter(k => !uporabljene.includes(k)); if (!kan.length) break;
    let vs = kan.reduce((q, k) => q + ute[k], 0) * Math.random(), k = kan[0];
    for (k of kan) if ((vs -= ute[k]) <= 0) break;
    uporabljene.push(k);
    if (T[k]() !== false) { krat--; vr.push(k); }
  }
  if (v.length < 2) { T.vreme(); }
  if (sovr) reci(0, 'slovo_sovraznik');
  else { reci(0, noc ? 'slovo_vecer' : prij ? 'slovo_prijatelj' : 'slovo'); if (verj(.5)) reci(1, 'slovo_o'); }
  return { vrstice: v, tema: glavna, vr };
}
