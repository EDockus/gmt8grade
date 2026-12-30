LEARN["m3bio1"]={
cards:[
{k:"hook",e:"🌳",t:"Iš ko „pagamintas“ medis?",x:"Ąžuolas sveria tonas, o išaugo iš gilės. Žemės po juo beveik nesumažėjo. Tai iš kur atsirado visa ta mediena?"},
{k:"guess",q:"Iš kur medis gauna daugiausia medžiagos savo kūnui?",opts:["Iš dirvožemio","Iš oro ir vandens","Iš saulės šviesos"],a:1,x:"Iš oro CO₂ ir vandens augalas pasigamina gliukozę, o iš jos – celiuliozę ir krakmolą. Šviesa duoda tik energiją, ne medžiagą."},
{k:"idea",e:"🌿",t:"Fotosintezė – augalo virtuvė",big:"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",x:"Naudodamas <b>šviesos</b> energiją ir <b>chlorofilą</b>, augalas iš anglies dioksido ir vandens gamina <b>gliukozę</b>. Deguonis – šalutinis produktas (mums labai pravartus)."},
{k:"bins",q:"Fotosintezė: to jai reikia ar tai jos metu susidaro?",bins:["Reikia fotosintezei","Susidaro fotosintezės metu"],items:[["Anglies dioksidas",0],["Gliukozė",1],["Vanduo",0],["Deguonis",1],["Šviesa",0],["Chlorofilas",0]],why:"CO₂ + vanduo (su šviesa ir chlorofilu) → gliukozė + deguonis."},
{k:"analogy",e:"🔋",t:"Lapas – saulės baterija su sandėliu",x:"Saulės baterija šviesą verčia elektra. Lapas šviesos energiją verčia <b>chemine</b> ir „supakuoja“ į gliukozę – augalo kurą ir statybinę medžiagą."},
{k:"pick",q:"Koks energijos virsmas vyksta fotosintezės metu?",opts:["Šviesos energija virsta chemine","Cheminė energija virsta šviesos","Šiluminė energija virsta chemine"],why:"Šviesos energija sukaupiama gliukozės molekulėse kaip cheminė energija."},
{k:"parts",t:"Lapas iš arti: bakstelėk",items:[
 {e:"🚪",h:"Žiotelės",x:"Mažos angos, dažniausiai apatinėje lapo pusėje. Pro jas juda dujos ir garuoja vanduo."},
 {e:"👐",h:"Varstomosios ląstelės",x:"Dvi ląstelės – žiotelės „durys“: jas atidaro ir uždaro."},
 {e:"🟩",h:"Asimiliacinis audinys",x:"Ląstelės, prikimštos chloroplastų. Darbas – fotosintezė. Du sluoksniai: tankus statinis viršuje, purus (su oro tarpais) apačioje."},
 {e:"💧",h:"Transpiracija",x:"Vandens garinimas pro žioteles."}]},
{k:"idea",e:"🥤",t:"Kam augalui garinti vandenį?",x:"Garuodamas vanduo <b>vėsina</b> lapą – kaip prakaitas tave. Ir <b>traukia</b> vandenį su mineralinėmis medžiagomis iš šaknų aukštyn, lyg per šiaudelį."},
{k:"pick",q:"Kuo transpiracija (vandens garinimas) naudinga augalui?",opts:["Vėsina augalą ir kelia vandenį iš šaknų","Gamina gliukozę ir kaupia ją lapuose","Sugeria šviesą ir perduoda ją chloroplastams"],why:"Garuojantis vanduo atima šilumą ir sukuria siurbimą, keliantį vandenį su mineralinėmis medžiagomis."},
{k:"guess",q:"Ar augalas eikvoja energiją, kad CO₂ patektų į lapą?",opts:["Taip, jis dujas pumpuoja","Ne, dujos juda pačios"],a:1,x:"Dujos juda <b>difuzijos</b> būdu – iš ten, kur jų daugiau, ten, kur mažiau (pagal koncentracijos gradientą). Kaip kvepalų kvapas pasklinda kambaryje: energijos nereikia."},
{k:"vs",t:"Dujos pro žioteles: diena ir naktis",cols:[
 {e:"☀️",h:"Diena",items:["Fotosintezė + kvėpavimas","CO₂ → į lapą","O₂ perteklius → iš lapo"]},
 {e:"🌙",h:"Naktis",items:["Tik kvėpavimas","O₂ → į lapą","CO₂ → iš lapo"]}]},
{k:"tf",q:"Naktį pro lapo žioteles deguonis juda iš lapo į orą.",a:false,why:"Naktį fotosintezė nevyksta, lieka tik kvėpavimas: deguonis sunaudojamas, todėl juda į lapą, o CO₂ – iš lapo."},
{k:"parts",t:"Chloroplastas – fotosintezės fabrikas",items:[
 {e:"🧱",h:"Dvi membranos",x:"Išorinė ir vidinė – fabriko sienos."},
 {e:"💦",h:"Stroma",x:"Skystis, užpildantis chloroplasto vidų."},
 {e:"🥞",h:"Tilakoidai",x:"Plokšti membraniniai maišeliai – lyg blynai."},
 {e:"📚",h:"Grana",x:"Tilakoidų krūvelė – blynų stirta."},
 {e:"🟢",h:"Chlorofilas",x:"Žalias pigmentas tilakoidų membranose. Sugeria raudoną ir mėlyną šviesą, žalią atspindi – todėl lapai žali."}]},
{k:"fill",q:"Šviesą sugeriantis pigmentas chlorofilas chloroplaste yra ___ .",opts:["tilakoidų membranose","stromoje","išorinėje chloroplasto membranoje"],why:"Todėl šviesos fazė vyksta būtent tilakoiduose."},
{k:"flow",t:"Dvi fazės – viena estafetė",steps:[{e:"☀️",x:"Šviesa pasiekia tilakoidus"},{e:"🫧",x:"Vanduo skyla – išsiskiria O₂"},{e:"🔋",x:"Pagaminama ATP ir NADPH"},{e:"🔄",x:"Stromoje: Kalvino ciklas + CO₂"},{e:"🍬",x:"Gliukozė"}],x:"<b>Šviesos fazė</b> įkrauna „baterijas“ (ATP, NADPH). <b>Tamsos fazė</b> (Kalvino ciklas) jas išnaudoja gliukozei gaminti."},
{k:"bins",q:"Kuriai fotosintezės fazei tai būdinga?",bins:["Šviesos fazė","Kalvino ciklas"],items:[["Vyksta tilakoiduose",0],["Vyksta stromoje",1],["Skyla vanduo",0],["Sunaudojamas CO₂",1],["Išsiskiria O₂",0],["Pagaminama gliukozė",1],["Pagaminama ATP ir NADPH",0]]},
{k:"tf",q:"Augalo išskiriamas deguonis atsiranda iš anglies dioksido.",a:false,why:"Jis išsiskiria šviesos fazėje skylant <b>vandeniui</b>. CO₂ sunaudojamas Kalvino cikle gliukozei."},
{k:"memo",t:"Kad nesupainiotum, kur kas vyksta",x:"<b>T</b>ilakoidai – <b>t</b>en šviesa. <b>S</b>troma – <b>s</b>aldu: ten gimsta cukrus. Tamsos fazei pačios šviesos nereikia, bet be šviesos fazės ATP ir NADPH ji sustoja."},
{k:"parts",t:"Kas lemia fotosintezės greitį?",items:[
 {e:"☀️",h:"Šviesos intensyvumas",x:"Daugiau šviesos – greičiau, bet tik iki ribos."},
 {e:"🌫️",h:"CO₂ koncentracija",x:"CO₂ – žaliava. Mažai jo – lėta gamyba."},
 {e:"🌡️",h:"Temperatūra",x:"Šaltyje reakcijos sulėtėja."},
 {e:"💧",h:"Vandens kiekis",x:"Trūkstant vandens žiotelės užsiveria – CO₂ nebepatenka."}]},
{k:"pick",q:"Šiltnamyje šviesu, šilta, laistoma. Ko pridėjus fotosintezė dar paspartėtų?",opts:["Anglies dioksido","Deguonies","Azoto dujų"],why:"CO₂ – fotosintezės žaliava. Trūkstant bent vieno veiksnio, procesas lėtėja."},
{k:"sort",q:"Sudėliok fotosintezės eigą nuo pradžios iki pabaigos",items:["Chlorofilas sugeria šviesą","Skylant vandeniui pagaminama ATP, NADPH","Kalvino ciklas sunaudoja CO₂","Susidaro gliukozė"],why:"Pirma šviesos fazė tilakoiduose, tada Kalvino ciklas stromoje."},
{k:"pick",q:"Kaip anglies dioksidas iš oro patenka į augalo lapą?",opts:["Difuzijos būdu pro žioteles","Jį siurbia šaknys","Jį pumpuoja chloroplastai"],why:"Dieną lape CO₂ mažiau nei ore (jis sunaudojamas), todėl dujos pačios juda į lapą."},
{k:"pick",q:"Iš kur medis gauna didžiąją dalį savo kūno medžiagos?",opts:["Iš oro CO₂ ir vandens","Iš dirvožemio medžiagų","Iš Saulės šviesos"],why:"Iš CO₂ ir vandens gaminama gliukozė, o iš jos – celiuliozė. Medis tiesiogine prasme išaugęs iš oro."}
],
videos:[
{id:"gMDt0EYtcko",t:"Fotosintezė",lang:"lt",min:3,why:"trumpa mokytojos apžvalga lietuviškai"},
{id:"eo5XndJaz-Y",t:"The simple story of photosynthesis and food - Amanda Ooten",lang:"en",min:4,why:"animacija: kaip šviesa, CO₂ ir vanduo virsta gliukoze"},
{id:"CMiPYHNNg28",t:"Photosynthesis (UPDATED)",lang:"en",min:8,why:"chloroplastas, šviesos fazė ir Kalvino ciklas piešiniais"}],
sources:[
{t:"OpenStax Biology 2e – Overview of Photosynthesis",u:"https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"},
{t:"OpenStax Concepts of Biology – Overview of Photosynthesis",u:"https://openstax.org/books/concepts-biology/pages/5-1-overview-of-photosynthesis"},
{t:"Vikipedija – Fotosintezė",u:"https://lt.wikipedia.org/wiki/Fotosintezė"},
{t:"Wikipedia – Photosynthesis",u:"https://en.wikipedia.org/wiki/Photosynthesis"},
{t:"Wikipedia – Transpiration",u:"https://en.wikipedia.org/wiki/Transpiration"},
{t:"Wikipedia – Stoma",u:"https://en.wikipedia.org/wiki/Stoma"},
{t:"Wikipedia – Leaf",u:"https://en.wikipedia.org/wiki/Leaf"},
{t:"Wikipedia – Chlorophyll",u:"https://en.wikipedia.org/wiki/Chlorophyll"}]
};
