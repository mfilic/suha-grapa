// Dobe: od Divjega zahoda do vesolja. Nove stavbe, prenove fasad, avtomobili, izumi in pogovori o napredku.
// V novo dobo mesto stopi, ko meščani sami izglasujejo in zgradijo ključno stavbo.

const DOBE_E = ['Divji zahod', 'Doba elektrike', 'Doba avtomobilov', 'Moderna doba', 'Zelena prihodnost', 'Vesoljska doba'];
const E = () => (G && G.era) || 0;
const KLJUCNE = { elektrarna:1, avtotovarna:2, univerza:3, institut:4, vesolje:5 };

// Južna četrt: tri nove vrste južno od proge, dostopne z vzhodno in zahodno avenijo
SV.h = 2900; VRSTE.push(2010, 2300, 2590); for (const y of VRSTE.slice(4)) ULICE.push(y + 54);
const visinaSveta = () => E() ? SV.h : 1800;
const ulice = () => E() ? ULICE : ULICE.slice(0, 4);

const NOVE = {
  elektrarna: { ime:'elektrarna', gen:'elektrarne', acc:'elektrarno', v:'v elektrarni', kam:'v elektrarno', g:'f', w:170, h:190, doba:0, cena:[70,110,90], delo:150, poklic:'elektrikar', mesta:2, tocka:[2420,1850], napis:'ELEKTRARNA',
    razlog:['Na vzhodu svetijo brez ognja. Zakaj ne bi še mi?','S strojem na paro bi mesto delalo tudi ponoči.'] },
  opekarna: { ime:'opekarna', gen:'opekarne', acc:'opekarno', v:'v opekarni', kam:'v opekarno', g:'f', w:150, h:150, doba:1, cena:[50,40,40], delo:80, poklic:'opekar', mesta:2, tocka:[205,1860], napis:'OPEKARNA',
    razlog:['Opečna hiša ne zgori v eni noči.','Gline imamo za tri mesta, samo peč nam manjka.'] },
  kino: { ime:'kino', gen:'kina', acc:'kino', v:'v kinu', kam:'v kino', g:'m', w:138, h:150, doba:1, cena:[50,60,60], delo:90, poklic:'kinooperater', mesta:1, lot:[4,3], napis:'KINO',
    razlog:['Slike, ki se premikajo! Kdo ne bi plačal za to?','Ob sobotah bi se vsi smejali v isti temi.'] },
  bolnisnica: { ime:'bolnišnica', gen:'bolnišnice', acc:'bolnišnico', v:'v bolnišnici', kam:'v bolnišnico', g:'f', w:140, h:150, doba:1, cena:[50,90,80], delo:120, poklic:'sestra', mesta:2, lot:[4,6], napis:'BOLNIŠNICA',
    razlog:['Ena ambulanta ni dovolj za vse nas.','Dojenčki naj se rodijo na toplem in čistem.'] },
  avtotovarna: { ime:'avtomobilska tovarna', gen:'avtomobilske tovarne', acc:'avtomobilsko tovarno', v:'v avtomobilski tovarni', kam:'v avtomobilsko tovarno', g:'f', w:296, h:110, sir:2, doba:1, cena:[90,140,150], delo:220, poklic:'avtodelavec', mesta:4, lot:[5,0], napis:'TOVARNA AVTOMOBILOV',
    razlog:['Zakaj bi avte kupovali, če jih lahko sestavimo sami?','Vsaka družina naj ima svoj avto!'] },
  bencinska: { ime:'bencinska črpalka', gen:'bencinske črpalke', acc:'bencinsko črpalko', v:'na bencinski črpalki', kam:'na bencinsko črpalko', g:'f', w:138, h:80, doba:2, cena:[20,60,60], delo:60, poklic:'crpalkar', mesta:1, lot:[4,9], napis:'BENCIN',
    razlog:['Avto brez goriva je samo drag stol.','Zdaj vozimo gorivo v vedrih. To se bo slabo končalo.'] },
  blok: { ime:'stanovanjski blok', gen:'stanovanjskega bloka', acc:'stanovanjski blok', v:'v stanovanjskem bloku', kam:'v stanovanjski blok', g:'m', w:140, h:190, doba:2, cena:[40,120,80], delo:130, loti:[[4,2],[4,8],[5,7],[6,2]],
    razlog:['Prostora za hiše zmanjkuje, v višino pa ga je dovolj.','V enem bloku bi imelo streho deset ljudi.'] },
  restavracija: { ime:'restavracija', gen:'restavracije', acc:'restavracijo', v:'v restavraciji', kam:'v restavracijo', g:'f', w:130, h:92, doba:2, cena:[40,40,60], delo:60, poklic:'kuhar', mesta:2, lot:[4,5], napis:'RESTAVRACIJA',
    razlog:['Fižol doma, kaj pa v nedeljo?','Belo pogrinjalo še nikomur ni pokvarilo teka.'] },
  park: { ime:'mestni park', gen:'mestnega parka', acc:'mestni park', v:'v mestnem parku', kam:'v mestni park', g:'m', w:290, h:90, sir:2, doba:2, cena:[20,30,60], delo:70, lot:[5,3],
    razlog:['Toliko asfalta, pa nikjer trave za bose noge.','Otroci potrebujejo ribnik in race.'] },
  stadion: { ime:'stadion', gen:'stadiona', acc:'stadion', v:'na stadionu', kam:'na stadion', g:'m', w:296, h:110, sir:2, doba:2, cena:[60,140,120], delo:170, poklic:'sportnik', mesta:2, lot:[6,8], napis:'STADION',
    razlog:['Naši fantje in dekleta tečejo hitreje kot vlak. Naj jih vidijo!','Kdor navija skupaj, se manj prepira.'] },
  univerza: { ime:'univerza', gen:'univerze', acc:'univerzo', v:'na univerzi', kam:'na univerzo', g:'f', w:280, h:140, sir:2, doba:2, cena:[80,170,170], delo:230, poklic:'profesor', mesta:2, lot:[5,5], napis:'UNIVERZA',
    razlog:['Naši otroci naj odkrivajo svet, ne samo gledajo vanj.','Brez znanja bomo večno popravljali iste motorje.'] },
  nakupovalni: { ime:'nakupovalni center', gen:'nakupovalnega centra', acc:'nakupovalni center', v:'v nakupovalnem centru', kam:'v nakupovalni center', g:'m', w:300, h:130, sir:2, doba:3, cena:[60,180,200], delo:220, poklic:'prodajalec', mesta:4, loti:[[4,0],[6,3]], napis:'CENTER GRAPA',
    razlog:['Vse na enem mestu, tudi ko dežuje!','Petdeset trgovin pod eno streho. Predstavljaj si!'] },
  neboticnik: { ime:'nebotičnik', gen:'nebotičnika', acc:'nebotičnik', v:'v nebotičniku', kam:'v nebotičnik', g:'m', w:130, h:360, doba:3, cena:[50,220,220], delo:240, poklic:'podjetnik', mesta:3, loti:[[4,4],[4,7],[5,2]],
    razlog:['Z vrha bi videli do morja. Skoraj.','Mesto, ki se vidi od daleč, privabi ljudi.'] },
  soncna: { ime:'sončna elektrarna', gen:'sončne elektrarne', acc:'sončno elektrarno', v:'v sončni elektrarni', kam:'v sončno elektrarno', g:'f', w:280, h:60, doba:3, cena:[20,90,150], delo:110, tocka:[205,2330],
    razlog:['Sonca imamo za izvoz, dimniki pa še kadijo.','Puščava nam vsak dan ponuja zastonj elektriko.'] },
  letalisce: { ime:'letališče', gen:'letališča', acc:'letališče', v:'na letališču', kam:'na letališče', g:'n', w:290, h:120, doba:3, cena:[60,200,220], delo:230, poklic:'pilot', mesta:2, tocka:[1300,2786], napis:'LETALIŠČE',
    razlog:['Do obale v dveh urah namesto v dveh tednih!','Svet je velik, naša cesta pa se konča pri kaktusu.'] },
  institut: { ime:'raziskovalni inštitut', gen:'raziskovalnega inštituta', acc:'raziskovalni inštitut', v:'na raziskovalnem inštitutu', kam:'na raziskovalni inštitut', g:'m', w:280, h:160, sir:2, doba:3, cena:[60,220,260], delo:270, poklic:'raziskovalec', mesta:3, lot:[5,8], napis:'INŠTITUT',
    razlog:['Prihodnost se ne zgodi sama. Nekdo jo mora izumiti.','Imamo pametne glave, potrebujejo pa laboratorij.'] },
  ekostolp: { ime:'zeleni stolp', gen:'zelenega stolpa', acc:'zeleni stolp', v:'v zelenem stolpu', kam:'v zeleni stolp', g:'m', w:130, h:300, doba:4, cena:[80,180,220], delo:240, loti:[[6,7]],
    razlog:['Gozd, v katerem se da stanovati!','Na vsakem balkonu drevo, na vsakem drevesu ptica.'] },
  robotika: { ime:'tovarna robotov', gen:'tovarne robotov', acc:'tovarno robotov', v:'v tovarni robotov', kam:'v tovarno robotov', g:'f', w:290, h:120, sir:2, doba:4, cena:[50,190,240], delo:230, poklic:'robotik', mesta:2, lot:[6,0], napis:'ROBOTIKA',
    razlog:['Naj robot nosi opeko, mi pa imejmo ideje.','Nekdo bi lahko namesto nas pomival posodo.'] },
  kupola: { ime:'botanična kupola', gen:'botanične kupole', acc:'botanično kupolo', v:'v botanični kupoli', kam:'v botanično kupolo', g:'f', w:280, h:150, sir:2, doba:4, cena:[40,170,220], delo:210, poklic:'vrtnar', mesta:1, lot:[6,5],
    razlog:['Palme sredi puščave! To hočem videti.','Pod stekleno streho bi raslo vse, kar smo kdaj sanjali.'] },
  vesolje: { ime:'vesoljsko izstrelišče', gen:'vesoljskega izstrelišča', acc:'vesoljsko izstrelišče', v:'na vesoljskem izstrelišču', kam:'na vesoljsko izstrelišče', g:'n', w:240, h:250, doba:4, cena:[80,300,400], delo:360, poklic:'astronavt', mesta:3, tocka:[2415,2430],
    razlog:['Nekoč smo gledali zvezde s sedla. Zdaj gremo tja.','Puščave smo vajeni. Mars je samo malo večja.'] },
};
for (const b in NOVE) { NOVE[b].slog = 'nova'; STAVBE[b] = NOVE[b]; B_ID.push(b); if (NOVE[b].poklic) poklicStavba[NOVE[b].poklic] = b; }
const STAN = { hisa:1, blok:1, neboticnik:1, ekostolp:1 };

Object.assign(POKLICI, { elektrikar:['elektrikar','elektrikarka'], opekar:['opekar','opekarka'], kinooperater:['kinooperater','kinooperaterka'], sestra:['medicinski brat','medicinska sestra'], avtodelavec:['avtomobilski delavec','avtomobilska delavka'], crpalkar:['črpalkar','črpalkarka'], kuhar:['kuhar','kuharica'], sportnik:['športnik','športnica'], profesor:['profesor','profesorica'], prodajalec:['prodajalec','prodajalka'], podjetnik:['podjetnik','podjetnica'], pilot:['pilot','pilotka'], raziskovalec:['raziskovalec','raziskovalka'], robotik:['robotik','robotičarka'], vrtnar:['vrtnar','vrtnarka'], astronavt:['astronavt','astronavtka'] });
// Stari poklici dobijo v dobi avtomobilov nova imena
const POKLICI_M = { kovac:['avtomehanik','avtomehaničarka'], konjar:['garažist','garažistka'], tocaj:['natakar','natakarica'], telegrafist:['poštar','poštarica'], drvar:['gozdar','gozdarka'], kravar:['živinorejec','živinorejka'], lovec:['čuvaj narave','čuvajka narave'], gradbenik:['zidar','zidarka'], casnikar:['novinar','novinarka'], brivec:['frizer','frizerka'] };
// Napisi na prenovljenih pročeljih
const NAPISI_M = { saloon:'SALOON', trgovina:'MARKET', kovacija:'AVTOSERVIS', hlev:'GARAŽA', serif:'ŠERIF', zdravnik:'KLINIKA', banka:'BANKA', sola:'ŠOLA', pekarna:'PEKARNA', hotel:'HOTEL', posta:'POŠTA', tiskarna:'GLASNIK', brivnica:'FRIZER', gledalisce:'TEATER', knjiznica:'KNJIŽNICA', postaja:'SUHA GRAPA' };
const PRENOVA = new Set([...Object.keys(NAPISI_M), 'hisa']); // cerkev, mestna hiša, mlin, spomenik, ranč ... ostanejo kot dediščina

// ---------- govor o novem času ----------
Object.assign(DELO_GOVOR, {
  elektrikar:['Žica je kot kača: vedno preveri, ali spi.','Danes sem {zamenjal|zamenjala} devet žarnic. Deseta me je {zamenjala|zamenjala}.'], opekar:['Danes tisoč opek. Vsaka ima moj prstni odtis.','Peč je vroča, šale pa še bolj.'],
  kinooperater:['Film se je strgal ravno pri poljubu. Skoraj je bila vstaja.','V zadnji vrsti nihče ne gleda platna.'], sestra:['Danes tri rojstva in en zvit gleženj.','Največ zdravi dobra beseda. Potem šele obveza.'], avtodelavec:['Vsako uro en avto. Sanjam vijake.','Danes sem {privil|privila} štiristo koles.'],
  crpalkar:['Napolnim, obrišem steklo, povem šalo. Vse v ceni.','Nekdo je hotel plačati z jajci.'], kuhar:['Juha je kot mesto: počasi zavre, potem pa kipi.','Skrivna sestavina? Potrpljenje. In maslo.'], sportnik:['Danes dvajset krogov. Senca mi je komaj sledila.','V soboto igramo doma. Pridi navijat!'],
  profesor:['Študenti sprašujejo stvari, ki jih ne vem. Čudovito!','Izpite popravljam ponoči. Kava jih ocenjuje milo.'], prodajalec:['Danes razprodaja. Živ{|a} sem, to je glavno.','Nekdo je vrnil čevlje, ker so bili preveč novi.'], podjetnik:['Trije sestanki o tem, kdaj bo sestanek.','Z dvanajstega nadstropja so vse težave majhne.'],
  pilot:['Od zgoraj je naše mesto kot raztresene igrače.','Danes mirno nebo. En oblak mi je pomahal.'], raziskovalec:['Poskus ni uspel. Je pa lepo dišal.','Skoraj sem {rešil|rešila} enačbo. Potem je zmanjkalo krede.'], robotik:['Novi robot zna plesati. Hoditi pa še ne.','Vprašal{|a} sem robota za mnenje. Rekel je, da potrebuje olje.'],
  vrtnar:['Banane sredi puščave! Moj ded ne bi verjel.','Kolibri mi je sedel na klobuk.'], astronavt:['Vadim hojo brez teže. V bazenu.','Kovček za Mars je pripravljen. Dva para nogavic.'],
});
const DELO_M = {
  kovac:['Danes trije motorji in ena zamašena izpušna cev.','Motor je kot konj: posluša te, če ga ne priganjaš.'], konjar:['V garaži je danes polno. Samo še konj manjka.','Nekdo je spet pozabil ključe v avtu.'], tocaj:['Kava, kava, kava. In en sok.','Za pultom slišim vse. Povem pa polovico.'], telegrafist:['Danes tristo pisem in en paket, ki tiktaka. Bila je ura.','Ljudje še vedno pišejo pisma. Lepo je to.'],
  drvar:['Za vsako podrto drevo posadimo dve novi.','Nova žaga je tako tiha, da slišim ptice.'], rudar:['Stroj koplje, jaz pa ga bodrim.','Pod hribom je prijetno hladno. Zunaj pa peče.'], kmet:['Traktor je priden. Samo božati se ne pusti.','Letos bo koruze za dve mesti.'], kravar:['Lisa ima zdaj svojo številko. Posluša pa še vedno samo na ime.','Krave so mirne, odkar jim vrtim glasbo.'],
  lovec:['Danes sem {preštel|preštela} jelene. Devet. Deseti se je skril.','Puma je pustila sled. Samo fotografiral{|a} sem jo.'], casnikar:['Naslovnica je gotova. Trikrat sem jo {spremenil|spremenila}.','Kdo mi da izjavo? Kratko in sočno!'], gradbenik:['Žerjav dvigne v minuti, kar smo nekoč nosili ves dan.','Beton se suši, jaz pa tudi.'], brivec:['Danes sem {naredil|naredila} pet enakih pričesk. Moda, pravijo.','Sedi kdaj na moj stol, {L}. Te uredim.'],
};
const BESEDE_M = {
  prepir:['Zadnjič si me {L:pustil|pustila} na cedilu, {L}.','Spet si {L:parkiral|parkirala} pred mojimi vrati.','Slišim, da govoriš o meni za hrbtom.','Tvoja glasba se sliši čez tri ulice.','Moje orodje imaš že mesec dni. Kdaj ga vrneš?'],
  sala:['Moj ded je imel enega konja, jaz jih imam osemdeset. Pod pokrovom.','Zakaj semafor zardi? Ker ga vsi gledajo.','{Kupil|Kupila} sem budilko. Zdaj zamujam točno.','Včeraj me je {T} {T:peljal|peljala} domov. Peš bi bilo hitreje. In varneje.','Zakaj kaktus nima avta? Ker bi predrl vse gume.','Dvigalo je najboljši prijatelj: v težkih časih te vedno dvigne.'],
  vreme_jasno:['Asfalt je danes vroč kot kovaška peč.','Lep dan za vožnjo z odprtim oknom.','Danes bi se prilegel sladoled.'],
  lakota:['Od jutra nisem še nič {jedel|jedla}.','Želodec mi hupa.','Tako sem {lačen|lačna}, da bi {pojedel|pojedla} volan.'],
  sotor:['Še vedno živim v prikolici. Ko zapiha, se zibljem kot na ladji.','V prikolici slišim vsako kapljo dežja.','Kdaj bomo imeli stanovanja za vse?'], sotor_o_s:['Pa jaz! Zjutraj zadenem z glavo v omaro, zvečer pa v luč.','Skupaj bi morali pritisniti, da se gradijo stanovanja.','Vsaj soseda imava zastonj.'],
  ljub:['Danes ti ta barva res lepo pristaja, {L}.','Ko se nasmehneš, zgrešim vsak ovinek.','Zvezde so nocoj lepe. A ti si lepš{L:i|a}.','{L}, bi se kdaj {L:peljal|peljala} z mano gledat sončni zahod?','Zate bi {prevozil|prevozila} vso državo, {L}.'], ljub_da:['Zdaj sem čisto {rdeč|rdeča}. Hvala.','Počasi, {L}. A kar nadaljuj.','S tabo pa kadarkoli.'],
  sanje_ljubezen:['Zvečer je doma preveč tiho. Rad{|a} bi imel{|a} koga ob sebi.','Misliš, da je tudi zame kje kdo?'],
};
const NOVOSTI = [
  [['Pravijo, da na vzhodu svetijo brez ognja.','Brez ognja? Potem pa s čim, s kresnicami?'],['{Slišal|Slišala} sem za voz, ki vozi brez konja.','In kdo ga potem vleče domov, ko se pokvari?']],
  [['Pritisneš na stikalo in je dan. Razumeš ti to?','Ne. Pa vseeno pritiskam cel večer.'],['Opečna hiša! Volk lahko piha, kolikor hoče.','Moja stara je škripala pri vsakem kihu.'],['Tisti avtomobil je prestrašil vse kokoši.','In pol ljudi. Kokoši so se prej pomirile.'],['V telefonu sem {slišal|slišala} glas iz drugega mesta!','Upam, da si {L:pozdravil|pozdravila}.'],['Nove fasade so čudovite. Ulice skoraj ne prepoznam.','Jaz sem včeraj {zavil|zavila} v napačna vrata.']],
  [['Asfalt! Škornji ostanejo čisti cel dan.','Še malo, pa bomo pozabili, kaj je prah.'],['Nikoli ne najdem prostora za parkiranje.','Nekoč si konja samo {L:privezal|privezala}.'],['Zvečer gledamo televizijo. Cela ulica pri nas!','Pridem. Kokice prinesem jaz.'],['V petih minutah sem na drugem koncu mesta.','In deset minut iščeš, kje si {L:parkiral|parkirala}.'],['Radio igra pesem o Suhi Grapi!','Končno nas sliši cel svet.']],
  [['Dvigalo pelje v dvanajsto nadstropje. Moj želodec je ostal v prvem.','Jaz grem po stopnicah. Kolena mi zamerijo, želodec pa ne.'],['Babica je kuhala na ognju. Jaz pa čakam minuto in se jezim.','Minuta je danes dolga kot nekoč cel dan.'],['Vsi gledajo v telefone. Nihče ne gleda več sončnega zahoda.','Jaz ga gledam. No, fotografiram.'],['Steklene fasade se svetijo kot jezero.','Ptice pa zmedeno gledajo same sebe.'],['Se spomniš, ko je bil tu samo vodnjak?','Vodnjak še stoji. Edini, ki se ni spremenil.']],
  [['Avto me pelje sam. Jaz pa spim.','Moj me še graja, ker premalo pijem.'],['Robot mi je pospravil stanovanje. Zdaj ne najdem ničesar.','Moj zna že potarnati nad vremenom.'],['Na strehi imamo gozd. Pravi gozd!','In veverico, ki ne plačuje najemnine.'],['Elektrika s sonca, voda iz zraka. Kaj še manjka?','Dober fižol. Tega stroji še ne znajo.']],
  [['Kmalu spet leti raketa. Mahal{|a} bom s strehe.','Jaz grem enkrat zraven. Samo klobuk mora imeti vrvico.'],['Na Luni ni prahu kot pri nas. Je pa siv.','Potem se bomo hitro navadili.'],['Kam gremo po zvezdah?','Domov na večerjo. Kot vedno.'],['Včasih pomislim na prve šotore. Vse to je zraslo iz njih.','Iz šotorov in iz trme.']],
];
Object.assign(BESEDE, {
  avto:['Nov avto imam, {L}. Te zapeljem en krog?','Avto mi danes noče vžgati. Mogoče je užaljen.','Včeraj sem {prevozil|prevozila} celo mesto brez ene same praske.'], avto_o:['Samo če obe roki držiš na volanu.','Moj ded bi mu dal korenček.','Pazi na kokoši. In name.'],
  brezavta:['Vsi se že vozijo, jaz pa še pešačim.','Varčujem za avto. Kolo že imam. Volan pa še ne.'], brezavta_o:['Hoja je zdrava, {L}.','Te zapeljem, če greš v mojo smer.'],
  fasada:['Si {L:videl|videla}, kako prenavljajo {Ba}? Čisto drug obraz.','Tudi {B} dobiva novo podobo. Mesto se preoblači.'], fasada_o:['Lepo bo. Zdaj je naša še bolj siva.','Le da ne pozabijo okna umiti.','Všeč mi je. Malo pogrešam stare deske.'],
  vabilo2:['Greva zvečer {Bk}?','{L}, nocoj ob osmih {Bk}. Prideš?'],
});
const OPIS_DOBE = ['mestece na Divjem zahodu okoli leta 1880: šotori, konji, saloon','mesto na začetku 20. stoletja: elektrika, telefon, opečne hiše, prvi avtomobili','mesto v času asfalta in avtomobilov, podobno petdesetim letom 20. stoletja: radio, televizija, tovarne','sodobno mesto: nakupovalni centri, nebotičniki, telefoni, avtomobili','mesto bližnje prihodnosti: roboti, sončna energija, zeleni stolpi, samovozeči avti','mesto vesoljske dobe: rakete na Luno in Mars, leteča vozila, a še vedno isti trmasti ljudje'];

// ---------- napredek ----------
const VAZNO_E = ['', 'Luči so zagorele! Začela se je doba elektrike. Hiše zdaj zidajo iz opeke.', 'S traku je zapeljal prvi domači avto. Začela se je doba avtomobilov, ulice dobivajo asfalt.', 'Univerza je odprla vrata in mesto raste v višino. Začela se je moderna doba.', 'Raziskovalci so odprli vrata v prihodnost. Začela se je doba zelenih stolpov in robotov.', 'Odštevanje se je začelo. Suha Grapa stopa v vesoljsko dobo!'];
const delezPrenove = () => { const m = G.stavbe.filter(s => s.niv > 0 && PRENOVA.has(s.b)); return m.length ? m.filter(s => (s.mod || 0) >= E()).length / m.length : 0; };
function pogojKljuca(b) { // kaj še manjka do ključne stavbe; prazno pomeni, da jo ljudje že lahko predlagajo
  const e = KLJUCNE[b]; if (e !== E() + 1) return 'pozneje';
  if (e === 1) return razvoj() < 24 ? `razvoj ${razvoj()} od 24` : !imaStavbo('postaja') ? 'železniška postaja' : '';
  const d = Math.floor((G.t - (G.eraOd || 0)) / 1440); if (d < 6) return `še ${dni(6 - d)}`; const pr = Math.round(delezPrenove() * 100); return pr < 50 ? `prenovljenih stavb ${pr} od 50 %` : '';
}
const najvec = b => b === 'hisa' ? HISE_LOTI.length : STAVBE[b].loti ? STAVBE[b].loti.length : 1;
function potrebaNova(b) {
  const D = STAVBE[b]; if (E() < D.doba || G.stavbe.filter(s => s.b === b).length >= najvec(b)) return 0;
  if (KLJUCNE[b]) return pogojKljuca(b) ? 0 : 9; const br = brezdomni().length, n = G.stavbe.filter(s => s.b === b).length;
  return { opekarna:5, kino:3.4, bolnisnica: 3 + G.otroci.length * .15, bencinska:5, blok: br ? 2 + br / 2 : 1.6, restavracija:2.8, park:3.2, stadion:2.6, nakupovalni: n ? 1.8 : 7, neboticnik: 3 - n * .6 + br / 4, soncna:3, letalisce:3.6, ekostolp: 3 + br / 4, robotika:4, kupola:3 }[b] || 0;
}
function novaDoba(e) {
  G.era = e; G.eraOd = G.t; kronika(VAZNO_E[e], 'doba'); novica(['','Elektrika je v mestu!','Izdelujemo svoje avtomobile!','Imamo univerzo!','Prihodnost se je začela pri nas!','Letimo v vesolje!'][e], 3);
  for (const p of G.ljudje) p.vo = Math.min(100, p.vo + 25); if (!G.praznik) { const z = zacetekDneva() + 1440 + 1080; G.praznik = { od: z, do: z + 290, ime: 'Praznik nove dobe' }; }
}
const FASADA_T = ['', 'novo opečno pročelje', 'gladko svetlo pročelje', 'stekleno pročelje', 'zeleno pročelje s sončnimi celicami', 'pročelje iz pametnega stekla'];
const HISA_T = ['', 'zdaj je zidana iz opeke', 'zdaj ima gladko fasado in garažo', 'zdaj ima ravno streho in velika okna', 'zdaj ima vrt na strehi in sončne celice', 'zdaj zna sama paziti nase'];
// Hlev in kovačija se s prenovo spremenita tudi po imenu
const NOVA_IMENA = { hlev: { ime:'garaža', gen:'garaže', acc:'garažo', v:'v garaži', kam:'v garažo', g:'f' }, kovacija: { ime:'avtoservis', gen:'avtoservisa', acc:'avtoservis', v:'v avtoservisu', kam:'v avtoservis', g:'m' } }, STARA_IMENA = {};
for (const b in NOVA_IMENA) { const { ime, gen, acc, v, kam, g } = STAVBE[b]; STARA_IMENA[b] = { ime, gen, acc, v, kam, g }; }
function uskladiImena() { for (const b in NOVA_IMENA) { const s = G.stavbe.find(s => s.b === b); Object.assign(STAVBE[b], s && s.mod > 1 ? NOVA_IMENA[b] : STARA_IMENA[b]); } }
const robUlice = y => E() > 1 ? y + (verj(.5) ? 1 : -1) * med(27, 34) : y + med(-20, 20);
function koncajObnovo(s) {
  s.p = 1; s.mod = s.obn; s.obn = null; uskladiImena(); const a = s.avtor != null ? G.vsi[s.avtor] : null, S = STAVBE[s.b];
  for (const i in s.ure) { const p = G.vsi[+i]; p.vo = Math.min(100, p.vo + 5); p.ves = Math.min(100, p.ves + 1); } s.ure = {};
  kronika(s.b === 'hisa' ? (a ? `${a.ime} je ${G2(a,'prenovil','prenovila')} hišo: ${HISA_T[s.mod]}.` : `Prenovili so hišo: ${HISA_T[s.mod]}.`) : `${vel(S.ime)} ima ${FASADA_T[s.mod]}.`, 'obnova');
}
function zacniObnove() {
  const g = G.stavbe.filter(s => s.p < 1 && s.obn != null).length; G.obnove = (G.obnove || []).filter(o => { const s = G.stavbe.find(s => s.id === o); return s && s.niv > 0 && (s.mod || 0) < E(); });
  for (let n = g; n < 2 + E() && G.obnove.length; n++) { const o = G.obnove.shift(), s = G.stavbe.find(s => s.id === o); if (!s || s.p < 1) continue; s.p = 0; s.obn = E(); s.ure = {}; s.ideja = null; const l = STAN[s.b] ? stanovalci(s) : G.ljudje.filter(p => STAVBE[s.b].poklic === p.delo); s.avtor = l.length ? nak(l).id : null; }
}

// ---------- avtomobili ----------
const DELEZ_AVTOV = [0, .07, .42, .6, .68, .72];
function kupiAvte() {
  const e = E(); if (!e) return; const im = G.ljudje.filter(p => p.avto).length, cilj = Math.ceil(G.ljudje.length * DELEZ_AVTOV[e]);
  const k = G.ljudje.filter(p => !p.avto && !p.odhaja && starost(p) < 78).sort((a, b) => b.den - a.den).slice(0, Math.max(0, Math.min(1 + e, cilj - im)));
  for (const p of k) { const d = domTocka(p), i = najUlica(d.y); p.avto = { m: e, b: Math.floor(Math.random() * 8), x: mej(d.x, 330, 2280), y: ULICE[i] + 25 }; p.den = Math.max(0, p.den - 25); p.vo = Math.min(100, p.vo + 15); zapomni(p, G2(p,'Kupil','Kupila') + ' sem avto!');
    if (!G.prviAvto) { G.prviAvto = p.id; kronika(`${p.ime} ${p.priimek} je ${G2(p,'pripeljal','pripeljala')} prvi avtomobil v Suho Grapo! Kokoši se še niso pomirile.`, 'vazno'); novica(`${p.ime} ima avtomobil! Brez konja!`, 1, [p.id]); } }
  for (const p of G.ljudje.filter(p => p.avto && p.avto.m < e).slice(0, 2 + e)) { p.avto.m = e; p.avto.b = Math.floor(Math.random() * 8); }
}
const najUlica = y => { const U = ulice(); return U.reduce((b, u, i) => Math.abs(u - y) < Math.abs(U[b] - y) ? i : b, 0); };
// Avenije med ulicama: srednja se konča pri postaji, na jug vodita samo stranski
const avenije = (a, b, avto) => Math.min(a, b) < 4 && Math.max(a, b) > 3 || avto && Math.min(a, b) < 2 && Math.max(a, b) > 1 ? [AVENIJE[0], AVENIJE[2]] : AVENIJE; // čez trg z vodnjakom se ne vozi
const najAvenija = (x1, x2, a, b, avto) => avenije(a, b, avto).reduce((m, v) => Math.abs(x1 - v) + Math.abs(x2 - v) < Math.abs(x1 - m) + Math.abs(x2 - m) ? v : m);
function potAvta(p, x, y) { // tretji element 1 pomeni, da se pelje; vozi se po desni, na koncu parkira ob pločniku
  const a = p.avto, U = ULICE, s1 = najUlica(a.y), s2 = najUlica(y - 20), tx = x < 345 ? 335 + (p.id * 37) % 150 : x > 2270 ? 2280 - (p.id * 37) % 150 : x + ((p.id * 29) % 40) - 20, out = Math.hypot(a.x - p.x, a.y - p.y) > 14 ? pot(p, a.x, a.y) : [], sg = v => v < 0 ? -1 : 1; let d;
  if (s1 === s2) { d = sg(tx - a.x); out.push([a.x + d * 14, U[s1] + d * 10, 1], [tx - d * 14, U[s1] + d * 10, 1]); }
  else { const av = najAvenija(a.x, tx, s1, s2, 1), v = sg(U[s2] - U[s1]), ax = av - v * 10, d1 = sg(ax - a.x); d = sg(tx - ax); out.push([a.x + d1 * 14, U[s1] + d1 * 10, 1], [ax, U[s1] + d1 * 10, 1], [ax, U[s2] + d * 10, 1], [tx - d * 14, U[s2] + d * 10, 1]); }
  out.push([tx, U[s2] + d * 25, 1]); if (Math.hypot(x - tx, y - U[s2]) > 8) out.push([x, y]); return out;
}
const PES = new Set(['gasi','skrij','odhod','zbor','prihod']);
function izberiPot(p, k, x, y) {
  if (p.vozi && p.avto) { p.avto.x = p.x; p.avto.y = ULICE[najUlica(p.y)] + 25; } p.vozi = 0;
  if (p.avto && E() && !PES.has(k) && Math.abs(x - p.x) + Math.abs(y - p.y) > 280 && Math.hypot(p.avto.x - p.x, p.avto.y - p.y) < Math.max(260, .7 * Math.hypot(x - p.x, y - p.y))) return potAvta(p, x, y);
  return pot(p, x, y);
}

// ---------- izumi, vesolje ----------
const IZUMI = [[], ['električni zvonec','pralni stroj','gramofon','stroj za sladoled','vrteča se vrata','električni klobučni sušilnik','prenosno svetilko'], ['avtomobilski radio','vrtljivi stol','napravo za kokice','zložljivi dežnik','barvni televizor','samodejna garažna vrata'], ['pametni klobuk','robotski sesalnik','aplikacijo za štetje krav','samovozečo kosilnico','brezžične škornje','digitalni saloon'], ['letečo skodelico','prevajalnik za konje','hišo, ki se sama pospravi','oblak po naročilu','kaktus, ki polni baterije','robota za objeme'], ['antigravitacijske škornje','teleport za pošto','vrt brez zemlje','zvezdni kompas','umetno mesečino','čutaro, ki se nikoli ne izprazni']];
const IZUM_P = ['kvantni','zvezdni','lebdeči','nevidni','zložljivi','pojoči','časovni','misleči','svetlobni','magnetni','šepetajoči','samoobnovljivi'], IZUM_S = ['klobuk','saloon','kaktus','laso','vlak','dežnik','vodnjak','fižol','most','telefon','stol','zvonec'];
function izum(ime) {
  G.izumi = G.izumi || []; const e = E(), m = (IZUMI[e] || []).filter(i => !G.izumi.includes(i)); let i = ime || (m.length ? nak(m) : null); for (let n = 0; !i && n < 30; n++) { const q = nak(IZUM_P) + ' ' + nak(IZUM_S); if (!G.izumi.includes(q)) i = q; } if (!i) return;
  const p = G.ljudje.filter(p => !p.odhaja).sort((a, b) => (b.delo === 'raziskovalec') * 6 + (b.sanje === 'svetilke') * 2 + b.T.a + b.ves / 12 + Math.random() * 9 - (a.delo === 'raziskovalec') * 6 - (a.sanje === 'svetilke') * 2 - a.T.a - a.ves / 12 - Math.random() * 9)[0]; if (!p) return;
  G.izumi.push(i); p.vo = 100; p.den += 20; G.denar += 30; kronika(`${p.ime} ${p.priimek} je ${G2(p,'izumil','izumila')} ${i}.`, 'izum'); novica(`${p.ime} je ${G2(p,'izumil','izumila')} ${i}!`, 1, [p.id]); zapomni(p, `${G2(p,'Izumil','Izumila')} sem ${i}!`);
}
const CILJI = [['na Luno','Na Luni stoji prvi šotor. Kraj so poimenovali Nova Suha Grapa.'],['na Mars','Na Marsu so odprli saloon. Prva runda je bila zastonj.'],['na Jupitrovo luno Evropo','Pod ledom Jupitrove lune Evrope so našli slano morje.'],['na Titan','S Titana so poslali razglednico. Oranžna je.'],['v pas asteroidov','V pasu asteroidov so našli zlato. Matija je vedno vedel, da obstaja.']];
function raketa() {
  if (!imaStavbo('vesolje')) return; G.raketa = { od: G.t }; const n = G.odprav = (G.odprav || 0) + 1, as = G.ljudje.filter(p => p.delo === 'astronavt'), p = as.length ? nak(as) : null, c = CILJI[n - 1], kam = c ? c[0] : `k zvezdi številka ${n - CILJI.length}`;
  kronika(`Raketa je poletela ${kam}.${p ? ` Na krovu je ${p.ime} ${p.priimek}.` : ''}`, 'vazno'); novica(`Naša raketa je poletela ${kam}!`, 2); if (c) G.dogodki.push({ t: G.t + 600, k: 'odprava' + (n - 1) }); else if (verj(.5)) G.dogodki.push({ t: G.t + 600, k: 'odkritje' });
}
const ODKRITJA = ['planet z dvema zahodoma sonca','planet, kjer dežuje čaj','oblak, ki poje v duru','gozd modrih kaktusov','zapuščen, a zelo čist saloon','jezero, ki odseva jutrišnji dan','bitja, ki se smejijo našim šalam'];

// Enkrat na dan
function zivljenjeDobe() {
  const e = E(); if (!e) return; kupiAvte();
  G.obnove = G.obnove || []; const k = G.stavbe.filter(s => PRENOVA.has(s.b) && s.niv > 0 && s.p >= 1 && (s.mod || 0) < e && !G.obnove.includes(s.id)); for (let i = 0; i < 2 + e && k.length; i++) G.obnove.push(k.splice(Math.floor(Math.random() * k.length), 1)[0].id);
  if (verj(.16 + (imaStavbo('institut') ? .12 : 0))) izum();
  if (e > 1 && dan() % 9 === 4) G.dogodki.push({ t: zacetekDneva() + 15 * 60, k: 'dirka' });
  if (imaStavbo('vesolje') && dan() % 3 === 0) G.dogodki.push({ t: zacetekDneva() + 12.5 * 60, k: 'raketa' });
}
function dogodekDobe(k) {
  if (k === 'raketa') return raketa(); if (k.startsWith('odprava')) { const c = CILJI[+k.slice(7)]; if (c) { kronika(c[1], 'vazno'); novica(c[1], 2); } return; }
  if (k === 'odkritje') { const o = nak(ODKRITJA); kronika(`Raketa je odkrila nekaj novega: ${o}.`, 'vazno'); return novica(`V vesolju so odkrili ${o}!`, 1); }
  if (k === 'dirka') { const v = G.ljudje.filter(p => p.avto); if (v.length < 4) return; const p = v.sort((a, b) => b.T.p + Math.random() * 8 - a.T.p - Math.random() * 8)[0]; G.dirka = { od: G.t }; kronika(`Avtomobilska dirka po Glavni ulici! ${G2(p,'Zmagal','Zmagala')} je ${p.ime} ${p.priimek}.`, 'vazno'); novica(`${p.ime} je ${G2(p,'dobil','dobila')} dirko!`, 1, [p.id]); p.vo = 100; p.den += 30; }
}
// Kam zvečer: nove možnosti poleg saloona
const IZLETI = [['kino','V kinu igra nov film. Danes grem.'],['restavracija','Danes si privoščim večerjo na belem prtu.'],['park','V park, k racam. Tam se lepo misli.'],['stadion','Danes igrajo naši! Grem navijat.'],['nakupovalni','Samo eno stvar potrebujem. Mogoče dve.'],['kupola','Med palmami pod kupolo pozabim na puščavo.'],['letalisce','Grem gledat letala. Vsako nekam pelje.'],['univerza','Zvečer je na univerzi odprto predavanje.']];

// Ko zmanjka vnaprej napisanih prišlekov, igra sestavi nove, da mesto nikoli ne izumre
const PRIIMKI = ['Arh','Bregar','Cvetko','Debeljak','Erjavec','Ferjan','Gorenc','Humar','Ilovar','Jug','Kavčič','Lesjak','Mihelič','Nagode','Oman','Petek','Ravnikar','Sever','Tavčar','Udovič','Verbič','Zalar','Železnikar','Šuštar','Čuk','Kranjec','Lampret','Rupnik','Sitar','Vovk'];
const OPISI = [['nemiren duh, ki ima vedno zavihane rokave','nemirna duša, ki ima vedno zavihane rokave'],['veseljak, ki si zapomni vsak rojstni dan','veseljakinja, ki si zapomni vsak rojstni dan'],['tih opazovalec z ostrim svinčnikom','tiha opazovalka z ostrim svinčnikom'],['zbiralec starih zemljevidov in novih prijateljev','zbirateljica starih zemljevidov in novih prijateljev'],['praktik, ki popravi vse razen lastne ure','praktična glava, ki popravi vse razen lastne ure'],['sanjač s preveč idejami za en dan','sanjačica s preveč idejami za en dan'],['zgodnja ptica, ki si pri delu žvižga','zgodnja ptica, ki si pri delu prepeva'],['trmast poštenjak, ki ne mara bližnjic','trmasta poštenjakinja, ki ne mara bližnjic']];
function sestaviPrisleka() {
  const tu = new Set(tukaj().map(p => p.ime)), spol = verj(.5) ? 'f' : 'm', im = [...(spol === 'f' ? IMENA_F : IMENA_M), ...[...LJUDJE, ...NOVI].filter(z => z[2] === spol).map(z => [z[0], z[8]])].filter(i => !tu.has(i[0])); if (!im.length) return null;
  const i = nak(im), r = () => Math.round(med(3, 8.4)); return [i[0], nak(PRIIMKI), spol, Math.round(med(22, 44)), nak(PROSTI), nak(['ljubezen','hisa','bogastvo','sloves','ranc','gledalisce','sola']), '' + r() + r() + r() + r() + r() + r(), nak(OPISI)[spol === 'f' ? 1 : 0], i[1] || ''];
}
