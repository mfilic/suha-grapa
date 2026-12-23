// Podatki: stavbe, prebivalci, poklici. Besedila so ločena od logike, da jih je lahko dopolnjevati.

// g: spol samostalnika (m, f, n, p = množina ženskega spola)
// v: kje, kam: kam; cena: les, kamen, denar; delo: ure dela
const STAVBE = {
  saloon: { ime:'saloon', gen:'saloona', acc:'saloon', v:'v saloonu', kam:'v saloon', g:'m', w:138, h:158, slog:'fronta', barva:'#b8452f', rob:'#f0d9a0', napis:'SALOON', dve:1, cena:[60,20,30], delo:60, poklic:'tocaj', mesta:2, lot:[1,5],
    razlog:['Kje naj se sicer pomirimo po napornem dnevu?'] },
  trgovina: { ime:'trgovina', gen:'trgovine', acc:'trgovino', v:'v trgovini', kam:'v trgovino', g:'f', w:134, h:132, slog:'fronta', barva:'#3f8f8a', rob:'#f4e6bd', napis:'TRGOVINA', cena:[50,15,20], delo:50, poklic:'trgovec', mesta:2, lot:[1,4],
    razlog:['Brez soli in žebljev ne bo nič.'] },
  kovacija: { ime:'kovačija', gen:'kovačije', acc:'kovačijo', v:'v kovačiji', kam:'v kovačijo', g:'f', w:126, h:112, slog:'fronta', barva:'#6d5648', rob:'#c9a877', napis:'KOVAČIJA', cena:[45,30,10], delo:50, poklic:'kovac', mesta:2, lot:[1,6],
    razlog:['Konji hodijo bosi.'] },
  hlev: { ime:'hlev', gen:'hleva', acc:'hlev', v:'v hlevu', kam:'v hlev', g:'m', w:138, h:120, slog:'hlev', barva:'#a63a26', rob:'#f3e3c0', napis:'HLEV', cena:[60,10,10], delo:50, poklic:'konjar', mesta:1, lot:[1,3],
    razlog:['Konji ne smejo spati zunaj.'] },
  zaga: { ime:'žaga', gen:'žage', acc:'žago', v:'na žagi', kam:'na žago', g:'f', w:126, h:84, slog:'lopa', barva:'#9a6a3c', rob:'#d9b179', napis:'ŽAGA', cena:[30,20,20], delo:45, tocka:[312,812],
    razlog:['Z žago bi iz istega debla dobili več desk.','Deske zdaj tešemo na roke. To traja celo večnost.'] },
  hisa: { ime:'hiša', gen:'hiše', acc:'hišo', v:'v hiši', kam:'v hišo', g:'f', w:112, h:78, slog:'hisa', barva:'#d9a35f', rob:'#fff3d2', cena:[32,10,0], delo:36,
    razlog:['Preveč nas še spi v šotorih.','Zima ne bo čakala, da se odločimo.','Šotor pušča, kojoti pa vohajo okoli njega.'] },
  serif: { ime:'šerifova pisarna', gen:'šerifove pisarne', acc:'šerifovo pisarno', v:'v šerifovi pisarni', kam:'v šerifovo pisarno', g:'f', w:120, h:112, slog:'fronta', barva:'#7d8f9a', rob:'#e9e2cc', napis:'ŠERIF', cena:[45,40,20], delo:55, poklic:'serif', mesta:1, lot:[0,6],
    razlog:['Nekdo mora paziti na red.','Razbojniki točno vedo, da nimamo ječe.'] },
  cerkev: { ime:'cerkev', gen:'cerkve', acc:'cerkev', v:'v cerkvi', kam:'v cerkev', g:'f', w:112, h:104, slog:'cerkev', barva:'#f3efe2', rob:'#b9c9c6', cena:[65,35,25], delo:75, poklic:'duhovnik', mesta:1, lot:[0,5],
    razlog:['Zvon bi nas zbral, ko bi bilo treba.','Ljudje potrebujejo tudi kraj za tišino.'] },
  zdravnik: { ime:'ambulanta', gen:'ambulante', acc:'ambulanto', v:'v ambulanti', kam:'v ambulanto', g:'f', w:118, h:116, slog:'fronta', barva:'#e8e4d4', rob:'#c33a2a', napis:'ZDRAVNIK', cena:[45,25,30], delo:55, poklic:'zdravnik', mesta:1, lot:[1,7],
    razlog:['Do najbližjega zdravnika so trije dnevi ježe.','Rane zdaj izpiramo z viskijem. To ni medicina.'] },
  banka: { ime:'banka', gen:'banke', acc:'banko', v:'v banki', kam:'v banko', g:'f', w:128, h:130, slog:'kamen', barva:'#cdbb98', rob:'#f5ecd4', napis:'BANKA', cena:[35,70,60], delo:75, poklic:'bankir', mesta:1, lot:[2,3],
    razlog:['Denar v nogavici ni naložba.','Z banko bi lahko plačali večje gradnje.'] },
  sola: { ime:'šola', gen:'šole', acc:'šolo', v:'v šoli', kam:'v šolo', g:'f', w:120, h:92, slog:'sola', barva:'#c4402c', rob:'#fff0cf', napis:'ŠOLA', cena:[50,25,20], delo:55, poklic:'ucitelj', mesta:1, lot:[0,3],
    razlog:['Pol mesta se podpisuje s križcem.','Kdor zna brati, ga trgovci težje ogoljufajo.'] },
  pekarna: { ime:'pekarna', gen:'pekarne', acc:'pekarno', v:'v pekarni', kam:'v pekarno', g:'f', w:116, h:112, slog:'fronta', barva:'#e0a23b', rob:'#fff3d2', napis:'PEKARNA', cena:[40,30,20], delo:50, poklic:'pek', mesta:1, lot:[1,2],
    razlog:['Fižol za zajtrk mi že preseda.','Predstavljaj si vonj svežega kruha čez vso ulico.'] },
  hotel: { ime:'hotel', gen:'hotela', acc:'hotel', v:'v hotelu', kam:'v hotel', g:'m', w:138, h:176, slog:'fronta', barva:'#5a7fa0', rob:'#f4e6bd', napis:'HOTEL', dve:1, cena:[80,40,60], delo:95, poklic:'hotelir', mesta:1, lot:[2,6],
    razlog:['Popotniki gredo mimo, ker nimajo kje prespati.','Gost, ki prespi, pusti tudi denar.'] },
  posta: { ime:'pošta', gen:'pošte', acc:'pošto', v:'na pošti', kam:'na pošto', g:'f', w:118, h:114, slog:'fronta', barva:'#d9c24a', rob:'#3b2a1c', napis:'TELEGRAF', cena:[45,20,45], delo:60, poklic:'telegrafist', mesta:1, lot:[1,8],
    razlog:['S telegrafom bi novice prišle v minuti, ne v mesecu.','Svet se vrti, mi pa o tem nič ne vemo.'] },
  tiskarna: { ime:'tiskarna', gen:'tiskarne', acc:'tiskarno', v:'v tiskarni', kam:'v tiskarno', g:'f', w:120, h:116, slog:'fronta', barva:'#8d9f6a', rob:'#f3e9c8', napis:'GLASNIK', cena:[45,20,40], delo:55, poklic:'casnikar', mesta:1, lot:[2,2],
    razlog:['Mesto brez časopisa verjame vsaki govorici.','Naše zgodbe morajo ostati zapisane.'] },
  brivnica: { ime:'brivnica', gen:'brivnice', acc:'brivnico', v:'v brivnici', kam:'v brivnico', g:'f', w:104, h:108, slog:'fronta', barva:'#e6ddcb', rob:'#2e6f8e', napis:'BRIVEC', cena:[35,12,18], delo:40, poklic:'brivec', mesta:1, lot:[2,7],
    razlog:['Z nekaterimi bradami bi lahko pometali ulico.','Urejen človek je napol pošten človek.'] },
  gledalisce: { ime:'gledališče', gen:'gledališča', acc:'gledališče', v:'v gledališču', kam:'v gledališče', g:'n', w:138, h:168, slog:'fronta', barva:'#8f2f4a', rob:'#f3cf6b', napis:'TEATER', dve:1, cena:[80,40,70], delo:95, poklic:'igralec', mesta:1, lot:[0,7],
    razlog:['Človek ne živi samo od fižola.','Z odrom bi o nas govorili do obale.'] },
  mestna: { ime:'mestna hiša', gen:'mestne hiše', acc:'mestno hišo', v:'v mestni hiši', kam:'v mestno hišo', g:'f', w:138, h:138, slog:'mestna', barva:'#e9dcbd', rob:'#a8402c', napis:'MESTNA HIŠA', cena:[80,80,80], delo:110, poklic:'zupan', mesta:1, lot:[0,4],
    razlog:['Mesto brez mestne hiše je samo gruča streh.','Odločitve potrebujejo streho in mizo.'] },
  knjiznica: { ime:'knjižnica', gen:'knjižnice', acc:'knjižnico', v:'v knjižnici', kam:'v knjižnico', g:'f', w:118, h:116, slog:'kamen', barva:'#b98a5e', rob:'#f6e8c6', napis:'KNJIŽNICA', cena:[50,40,40], delo:65, poklic:'knjiznicar', mesta:1, lot:[0,2],
    razlog:['Imamo tri knjige in vse tri so računske.','Zgodbe so edino, kar puščava ne more posušiti.'] },
  postaja: { ime:'železniška postaja', gen:'železniške postaje', acc:'železniško postajo', v:'na železniški postaji', kam:'na železniško postajo', g:'f', w:190, h:82, slog:'postaja', barva:'#d8b25a', rob:'#8c2f22', napis:'SUHA GRAPA', cena:[90,60,90], delo:120, poklic:'nacelnik', mesta:1, tocka:[1300,1672],
    razlog:['Kjer se ustavi vlak, tam zraste mesto.','Živino bi lahko prodajali do Kansasa.'] },
  rudnik: { ime:'rudnik', gen:'rudnika', acc:'rudnik', v:'v rudniku', kam:'v rudnik', g:'m', w:130, h:88, slog:'rudnik', barva:'#7a5236', rob:'#b98a5a', cena:[55,15,20], delo:60, tocka:[2390,470],
    razlog:['Pod tem hribom je več kot samo prah.','S pravimi oporniki bi lahko šli globlje.'] },
  mlin: { ime:'mlin', gen:'mlina', acc:'mlin', v:'v mlinu', kam:'v mlin', g:'m', w:86, h:128, slog:'mlin', barva:'#e4d3a8', rob:'#8c4a2e', cena:[50,35,20], delo:60, poklic:'mlinar', mesta:1, tocka:[232,1172],
    razlog:['Veter piha zastonj, mi pa žito tolčemo s kamni.','Iz iste njive bi dobili pol več moke.'] },
  stolp: { ime:'vodni stolp', gen:'vodnega stolpa', acc:'vodni stolp', v:'pri vodnem stolpu', kam:'k vodnemu stolpu', g:'m', w:70, h:150, slog:'stolp', barva:'#9c6f45', rob:'#5e3d25', cena:[45,15,15], delo:45, tocka:[1566,1672],
    razlog:['Ob požaru en vodnjak ne bo dovolj.','Poleti bomo za vsako kapljo hvaležni.'] },
  ranc: { ime:'ranč', gen:'ranča', acc:'ranč', v:'na ranču', kam:'na ranč', g:'m', w:138, h:112, slog:'hlev', barva:'#8a5a34', rob:'#f0dbb0', napis:'RANČ', cena:[70,20,30], delo:70, poklic:'rancer', mesta:1, tocka:[2360,1090],
    razlog:['Čreda raste, ograje pa ne.','Dober ranč nahrani celo mesto.'] },
  svetilke: { ime:'ulične svetilke', gen:'uličnih svetilk', acc:'ulične svetilke', v:'pri uličnih svetilkah', kam:'k uličnim svetilkam', g:'p', w:40, h:80, slog:'nic', cena:[20,20,50], delo:45, tocka:[1300,1010],
    razlog:['Ponoči si še lastnih škornjev ne vidim.','Z lučjo bi se ulica zvečer zbudila.'] },
  drevored: { ime:'drevored', gen:'drevoreda', acc:'drevored', v:'v drevoredu', kam:'v drevored', g:'m', w:40, h:80, slog:'nic', cena:[10,5,30], delo:40, tocka:[1300,1290],
    razlog:['Malo sence še nikomur ni škodilo.','Za vsako podrto drevo bi morali posaditi novo.'] },
  paviljon: { ime:'paviljon', gen:'paviljona', acc:'paviljon', v:'pri paviljonu', kam:'k paviljonu', g:'m', w:110, h:96, slog:'paviljon', barva:'#f2ead2', rob:'#2f8580', cena:[40,20,30], delo:45, tocka:[1220,1150],
    razlog:['Trg brez glasbe je samo prašna luknja.','Za ples potrebujemo raven pod.'] },
  spomenik: { ime:'spomenik', gen:'spomenika', acc:'spomenik', v:'pri spomeniku', kam:'k spomeniku', g:'m', w:60, h:110, slog:'spomenik', barva:'#8a9a94', rob:'#c9bda2', cena:[5,60,60], delo:55, tocka:[1392,1172],
    razlog:['Nekoč bodo spraševali, kdo je vse to začel.','Prvih petdeset si zasluži svoj kamen.'] },
};
const B_ID = Object.keys(STAVBE);
// "o pekarni" ipd.: mestnik brez predloga
const oStavbi = b => 'o ' + STAVBE[b].v.replace(/^\S+ /, '');
const jeKoncan = b => ({ m:'je končan', f:'je končana', n:'je končano', p:'so končane', np:'so končana' })[STAVBE[b].g];
const vel = s => s ? s[0].toUpperCase() + s.slice(1) : '';

// Poklici: [moški, ženska]. zaloga = surovina, ki jo delo prinaša, na uro
const POKLICI = {
  drvar:['drvar','drvarka'], rudar:['rudar','rudarka'], kmet:['kmet','kmetica'], kravar:['kravar','kravarka'],
  lovec:['lovec','lovka'], gradbenik:['tesar','tesarka'],
  tocaj:['točaj','točajka'], trgovec:['trgovec','trgovka'], kovac:['kovač','kovačica'], konjar:['konjar','konjarka'],
  serif:['šerif','šerifinja'], duhovnik:['župnik','pridigarka'], zdravnik:['zdravnik','zdravnica'], bankir:['bankir','bankirka'],
  ucitelj:['učitelj','učiteljica'], pek:['pek','pekarka'], hotelir:['hotelir','hotelirka'], telegrafist:['telegrafist','telegrafistka'],
  casnikar:['časnikar','časnikarka'], brivec:['brivec','brivka'], igralec:['igralec','igralka'], zupan:['župan','županja'],
  knjiznicar:['knjižničar','knjižničarka'], nacelnik:['načelnik postaje','načelnica postaje'], mlinar:['mlinar','mlinarka'], rancer:['rančer','rančerka'],
};
const PROSTI = ['drvar','rudar','kmet','kravar','lovec','gradbenik'];
const poklicStavba = {}; for (const b of B_ID) if (STAVBE[b].poklic) poklicStavba[STAVBE[b].poklic] = b;

const VZKLIKI = ['Pri moji podkvi!','Naj me kaktus!','Strela jasna!','Tristo kosmatih!','Presneto!','Sto kojotov!','Pri moji veri!','Kaj ne poveš!','Naj me koklja brcne!','Ti šment!','O, ljubi bog!','Vrag naj vzame prah!'];

// ime, priimek, spol, leta, poklic, sanje, značaj [delavnost, družabnost, pogum, dobrota, ambicija, humor], opis, [sklanjatev]
// sklanjatev: 'a' = Luka, Luke; 't' = Jože, Jožeta; '=Petr' = nadomestna osnova
const LJUDJE = [
  ['Jakob','Kovač','m',46,'kovac','bogastvo','936543','mogočen mož tihih besed, ki verjame predvsem v železo in pošteno delo'],
  ['Matija','Zlatar','m',38,'rudar','zlato','667685','večni optimist, prepričan, da je zlata žila tik pod njegovimi škornji','a'],
  ['Luka','Hribar','m',27,'kravar','ranc','656764','sanjav jezdec, ki konjem poje uspavanke','a'],
  ['Jože','Medved','m',58,'tocaj','bogastvo','795658','zgovoren točaj, ki pozna skrivnosti vseh in jih skoraj nikoli ne izda','t'],
  ['Franc','Strel','m',41,'lovec','serif','749663','miren ostrostrelec z ostrim občutkom za pravico'],
  ['Gregor','Kamnik','m',35,'gradbenik','stolp','945662','trmast tesar, ki vse izmeri trikrat'],
  ['Anton','Božič','m',62,'kmet','cerkev','685955','blag župnik brez cerkve, ki pridiga kar s soda'],
  ['Andrej','Prelog','m',33,'gradbenik','posta','675676','radovednež, ki bi rad z žico povezal ves svet'],
  ['Peter','Žagar','m',40,'drvar','zaga','946752','tih drvar, ki za vsako podrto drevo posadi novo','=Petr'],
  ['Blaž','Dolenc','m',29,'kravar','bogastvo','487387','bahav kvartopirec, ki vedno prisega, da igra pošteno'],
  ['Miha','Repnik','m',24,'kravar','ljubezen','579566','zaletav mladenič, hiter s konjem in še hitrejši z jezikom','a'],
  ['Janez','Mlinar','m',52,'kmet','mlin','854764','preudaren kmet, ki zna brati veter'],
  ['Rok','Skala','m',31,'rudar','rudnik','848574','neustrašen kopač, ki se smeji temi'],
  ['Tine','Brinovec','m',67,'kmet','knjiznica','396748','star pripovednik, ki trdi, da je nekoč jezdil bizona','t'],
  ['Lovro','Tiskar','m',36,'drvar','tiskarna','686485','radovedna duša, ki vsako govorico zapiše, še preden se ohladi','=Lovr'],
  ['Simon','Britvič','m',43,'rudar','brivnica','586676','gizdalin z najbolj negovanimi brki zahodno od reke'],
  ['Gašper','Vrana','m',30,'drvar','hisa','734442','črnogled, ki za vsakim oblakom vidi nevihto','=Gašperj'],
  ['Urban','Cesar','m',49,'gradbenik','mestna','496594','častihlepen govornik, ki ljubi zbore in lastni glas'],
  ['Vid','Jezernik','m',26,'gradbenik','ljubezen','856754','priden in malo neroden fant, ki rad gleda zvezde'],
  ['Martin','Cekin','m',55,'rudar','banka','743582','varčen do zadnjega centa, a pošten do kosti'],
  ['Jernej','Kolar','m',39,'gradbenik','postaja','765675','zaljubljenec v vlake, ki v spanju šteje pragove'],
  ['Primož','Kadunc','m',34,'kmet','hisa','854855','potrpežljiv kmet, ki se pogovarja s koruzo'],
  ['Marko','Lisjak','m',32,'drvar','bogastvo','587298','prebrisanec, ki v vsaki stvari vidi posel'],
  ['Boštjan','Golob','m',28,'lovec','ljubezen','725842','sramežljiv lovec, ki raje govori s pticami kot z ljudmi'],
  ['Ciril','Godec','m',45,'rudar','paviljon','495757','goslač, ki zaigra ob vsaki priložnosti'],
  ['Ana','Pekovec','f',34,'kmet','pekarna','875775','topla in odločna ženska, ki diši po kvasu'],
  ['Marija','Novak','f',60,'kmet','hisa','775945','babica za vse, ki vsakogar najprej vpraša, ali je že jedel'],
  ['Neža','Strmole','f',29,'kravar','sloves','769485','najboljša jezdka daleč naokoli in to dobro ve'],
  ['Špela','Vrtnik','f',31,'kmet','drevored','854755','vedra vrtnarka, ki bi ozelenila celo puščavo'],
  ['Urša','Kralj','f',37,'trgovec','bogastvo','876584','bistra trgovka, ki si zapomni vsak dolg'],
  ['Katarina','Lipnik','f',33,'kmet','sola','865784','učiteljica z neskončnim potrpljenjem in ostro kredo'],
  ['Barbara','Gorjan','f',42,'rudar','rudnik','949563','rudarka, močna kot vol in dvakrat bolj trmasta'],
  ['Meta','Zidar','f',39,'gradbenik','spomenik','946663','natančna zidarka, ki sovraži krive stene'],
  ['Polona','Črnič','f',28,'gradbenik','gledalisce','496587','pevka, ki iz vsakega kosila naredi dramo'],
  ['Jerca','Rozman','f',26,'kmet','ljubezen','775864','nežna duša, ki piše pesmi na vreče od moke'],
  ['Manca','Plevel','f',30,'kravar','ranc','768464','neposredna kravarka brez dlake na jeziku'],
  ['Zala','Vodnik','f',35,'lovec','sloves','738573','molčeča sledilka, ki prebere vsako stopinjo'],
  ['Lucija','Lekar','f',41,'rudar','zdravnik','866874','mirna zdravnica, ki je že šivala rane ob svetlobi ognja'],
  ['Rozalija','Hmelj','f',64,'kmet','hisa','664846','zeliščarka, ki ima čaj za vsako težavo'],
  ['Helena','Dvoršak','f',47,'gradbenik','hotel','785685','imenitna gospa z velikimi načrti in še večjimi kovčki'],
  ['Terezija','Bukovec','f',56,'drvar','serif','855563','stroga gospa, za katero mora biti red povsod'],
  ['Cilka','Potočnik','f',23,'tocaj','sloves','697676','vesela točajka, ki poje za pultom'],
  ['Mojca','Konjar','f',36,'konjar','ranc','947752','konjarka, ki se s konji razume bolje kot z ljudmi'],
  ['Alenka','Smrekar','f',32,'drvar','drevored','857664','žilava drvarka, ki s sekiro zadene muho'],
  ['Breda','Kos','f',50,'kmet','mlin','954753','skrbna kmetica, ki ne prenese lenobe'],
  ['Ivana','Železnik','f',27,'kovac','svetilke','857686','izumiteljica, ki bi na vse pritrdila parni kotel'],
  ['Magda','Oblak','f',44,'gradbenik','hisa','845543','realistka, ki najprej prešteje deske, potem sanja'],
  ['Nika','Bister','f',25,'rudar','bogastvo','578387','bistra kvartopirka z nasmehom, ki stane'],
  ['Lenka','Šivic','f',38,'trgovec','gledalisce','765765','šivilja, ki ljudi presoja po gumbih'],
  ['Veronika','Zorman','f',53,'lovec','stolp','746756','napovedovalka vremena, ki ji koleno pove za dež'],
];

const SANJE = {
  zlato: g => g('bi rad našel','bi rada našla') + ' zlato žilo',
  ljubezen: g => 'bi ' + g('rad','rada') + ' ' + g('našel','našla') + ' ljubezen',
  hisa: () => 'si želi lastno streho nad glavo',
  bogastvo: g => 'hoče ' + g('postati bogat','postati bogata'),
  sloves: g => 'hoče, da bi o ' + g('njem','njej') + ' peli pesmi',
};

const DOBE = [[0,'Tabor'],[5,'Naselje'],[12,'Vas'],[22,'Trg'],[34,'Mesto'],[50,'Ponosno mesto'],[90,'Velemesto'],[150,'Metropola'],[230,'Megalopolis']];
