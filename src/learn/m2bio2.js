LEARN["m2bio2"]={
cards:[
{k:"hook",e:"🦀",t:"Kodėl krabas kartais išlipa iš savo paties kūno?",x:"Jis palieka tuščią šarvą su visomis kojomis ir kurį laiką būna minkštas kaip guminukas. Kam toks pavojingas triukas?"},
{k:"guess",q:"Kokią dalį visų gyvūnų rūšių sudaro bestuburiai?",opts:["Apie 5 %","Apie 50 %","Apie 95 %"],a:2,x:"<b>Bestuburiai</b> – gyvūnai be stuburo ir vidinių kaulinių griaučių. Stuburiniai – tik keli procentai rūšių."},
{k:"parts",t:"Bestuburių grupės",items:[
 {e:"🧽",h:"Pintys",x:"Asimetriški vandens gyvūnai."},
 {e:"☂️",h:"Duobagyviai",x:"Hidra, medūza."},
 {e:"🪱",h:"Kirmėlės",x:"Plokščiosios, apvaliosios ir žieduotosios (sliekas)."},
 {e:"🐌",h:"Moliuskai",x:"Minkštakūniai, dažnai su kriaukle: sraigės, midijos, aštuonkojai."},
 {e:"⭐",h:"Dygiaodžiai",x:"Jūrų žvaigždė."},
 {e:"🦗",h:"Nariuotakojai",x:"Vabzdžiai, vorai, vėžiai – gausiausia grupė."}]},
{k:"idea",e:"🗺️",t:"Kas yra kūno planas?",x:"Bendra gyvūno sandaros schema – kaip žaidimo veikėjo brėžinys: kokia <b>simetrija</b>, ar kūnas sudarytas iš <b>narelių</b>, kokie <b>griaučiai</b>, kur organai ir galūnės."},
{k:"vs",t:"Kūno simetrija",cols:[
 {e:"🧽",h:"Asimetriški",items:["Jokios simetrijos","Pintys"]},
 {e:"☀️",h:"Spindulinė",items:["Dalys aplink ašį – kaip rato stipinai","Medūza, hidra, jūrų žvaigždė","Tinka sėsliems ir lėtiems"]},
 {e:"↔️",h:"Dvišalė",items:["Dvi veidrodinės pusės","Yra priekis ir galas","Kirmėlės, vabzdžiai, vėžiai"]}]},
{k:"bins",q:"Kokia šio gyvūno simetrija?",bins:["Spindulinė","Dvišalė"],items:[["Medūza",0],["Skruzdėlė",1],["Jūrų žvaigždė",0],["Sliekas",1],["Hidra",0],["Vėžys",1]],why:"Jei gyvūnas turi priekį ir galą, kairę ir dešinę – simetrija dvišalė."},
{k:"pick",q:"Kodėl kryptingai judantiems gyvūnams tinka dvišalė simetrija?",opts:["Yra priekis, kuriuo judama pirmyn","Kūnas tampa lengvesnis","Tada nebereikia griaučių"],why:"Gyvūnas su priekiu ir galu juda viena kryptimi. Sėsliam patogiau spindulinė – aplinką jaučia iš visų pusių."},
{k:"parts",t:"Trys bestuburių „griaučiai“",items:[
 {e:"💧",h:"Hidrostatiniai griaučiai",x:"Atrama – kūno ertmių skystis, į kurį remiasi raumenys. Sliekas, medūza."},
 {e:"🐚",h:"Kriauklė",x:"Kalkinė išorinė danga. Sraigės, dvigeldžiai."},
 {e:"🛡️",h:"Išoriniai griaučiai",x:"Chitino šarvas, prie kurio iš vidaus tvirtinasi raumenys. Vabzdžiai, vėžiai, vorai."}]},
{k:"analogy",e:"🎈",t:"Hidrostatiniai griaučiai – kaip vandens balionas",x:"Vandens pilnas balionas laiko formą be jokio kaulo. Suspaudi vienoje vietoje – išsipučia kitoje. Taip sliekas raumenimis stumdo savo kūno skystį."},
{k:"flow",t:"Kaip šliaužia sliekas",steps:[{e:"⭕",x:"Susitraukia žiediniai raumenys"},{e:"➡️",x:"Priekis plonėja ir tįsta pirmyn"},{e:"📌",x:"Šereliai įsikabina – neslysta atgal"},{e:"🪱",x:"Išilginiai raumenys trumpina, storina kūną"}],x:"Žiediniai ilgina, išilginiai trumpina – ir taip banga po bangos."},
{k:"fill",q:"Susitraukus slieko ___ raumenims, kūno dalis plonėja ir tįsta į priekį.",opts:["žiediniams","išilginiams"],why:"Žiedas suspaudžia kūną kaip ranka dantų pastos tūbelę – jis ilgėja. Išilginiai raumenys kūną trumpina."},
{k:"parts",t:"Kas kaip juda?",items:[
 {e:"🐌",h:"Sraigė",x:"Slenka raumeninga koja, kuria banguoja susitraukimai, ir išskiria gleives."},
 {e:"☂️",h:"Medūza",x:"Sutraukia skėtį ir išstumia vandenį – juda reaktyviai."},
 {e:"🐙",h:"Aštuonkojis",x:"Skubėdamas išstumia vandenį pro piltuvą (reaktyviai), šiaip ropoja čiuptuvais."},
 {e:"⭐",h:"Jūrų žvaigždė",x:"Ambulakrinės kojelės – daugybė vamzdelių, į kuriuos pumpuojamas vanduo."}]},
{k:"pick",q:"Kuo ropoja jūrų žvaigždė?",opts:["Ambulakrinėmis kojelėmis","Raumeninga koja","Nariuotomis kojomis","Šereliais"],why:"Kojeles ištiesia vandens slėgis – tai dygiaodžių vandens indų sistema."},
{k:"tf",q:"Reaktyviai judantis gyvūnas išstumia vandenį į vieną pusę, o pats juda į priešingą.",a:true,why:"Kaip raketa ar atrištas balionas. Taip juda medūza ir skubantis aštuonkojis."},
{k:"vs",t:"Moliuskų grupės",cols:[
 {e:"🐌",h:"Pilvakojai",items:["Sraigės, šliužai","Viena kriauklė arba jos nėra"]},
 {e:"🦪",h:"Dvigeldžiai",items:["Midijos, bedantės","Dvi kriauklės geldelės"]},
 {e:"🐙",h:"Galvakojai",items:["Aštuonkojai, kalmarai","Čiuptuvai, kriauklė sunykusi"]}]},
{k:"pick",q:"Kuris moliuskas turi dvi kriauklės geldeles?",opts:["Midija","Sraigė","Aštuonkojis","Šliužas"],why:"Midija – dvigeldis. Sraigė ir šliužas – pilvakojai, aštuonkojis – galvakojis."},
{k:"idea",e:"🦗",t:"Nariuotakojai – gausiausia gyvūnų grupė",big:"Nariuotos kojos + chitino šarvas",x:"Kūnas iš <b>narelių</b>, sujungtų į skyrius. Galūnės lankstosi per sąnarius. Išorėje – kietas <b>chitininis skeletas</b>. Daugelio – sudėtinės akys. Augdami <b>neriasi</b>."},
{k:"flow",t:"Nėrimasis: kaip užaugti šarvuotam",steps:[{e:"📦",x:"Šarvas neauga – darosi ankšta"},{e:"💥",x:"Senas šarvas numetamas"},{e:"🫧",x:"Naujas minkštas šarvas išsitempia"},{e:"🛡️",x:"Naujas šarvas sukietėja"}],x:"Kol šarvas minkštas, gyvūnas labai pažeidžiamas."},
{k:"pick",q:"Kodėl nariuotakojai neriasi?",opts:["Chitino šarvas neauga ir netįsta","Kad pakeistų spalvą","Kad atsikratytų parazitų","Kad sušiltų"],why:"Šarvas – kaip per maži batai: nauji nupirkti, seni numetami. Kitaip gyvūnas negalėtų padidėti."},
{k:"vs",t:"Trys nariuotakojų grupės",cols:[
 {e:"🐜",h:"Vabzdžiai",items:["3 dalys: galva, krūtinė, pilvelis","6 kojos","1 pora antenų","Trachėjos; dažniausiai sparnai"]},
 {e:"🕷️",h:"Voragyviai",items:["2 dalys: galvakrūtinė ir pilvelis","8 kojos","Antenų nėra","Vorai, erkės, skorpionai"]},
 {e:"🦞",h:"Vėžiagyviai",items:["Dažniausiai galvakrūtinė ir pilvelis","10 ar daugiau kojų","2 poros antenų","Žiaunos; vėžiai, krabai, krevetės"]}]},
{k:"memo",t:"Kodai: 6–8–10 ir 1–0–2",x:"Kojos: vabzdys <b>6</b>, voras <b>8</b>, vėžys <b>10</b> ar daugiau. Antenų poros: <b>1</b>, <b>0</b>, <b>2</b>."},
{k:"bins",q:"Kuriai nariuotakojų grupei priklauso šis gyvūnas?",bins:["Vabzdžiai","Voragyviai","Vėžiagyviai"],items:[["Skruzdėlė",0],["Erkė",1],["Krabas",2],["Žiogas",0],["Skorpionas",1],["Krevetė",2]],why:"Erkė turi 8 kojas ir neturi antenų – ji ne vabzdys, o voragyvis."},
{k:"num",q:"Nariuotakojis turi 8 kojas ir neturi antenų. Iš kiek pagrindinių dalių (skyrių) sudarytas jo kūnas?",num:2,tol:0,unit:"dalys",why:"8 kojos ir jokių antenų – voragyvis. Jo kūnas: galvakrūtinė ir pilvelis."},
{k:"parts",t:"Kaip juda nariuotakojai?",items:[
 {e:"🐜",h:"Vaikšto ir bėga",x:"Nariuotomis kojomis."},
 {e:"🦗",h:"Šokinėja",x:"Žiogai, blusos – ilgos užpakalinės kojos."},
 {e:"🦋",h:"Skraido",x:"Sparnais – tik vabzdžiai, vieninteliai skraidantys bestuburiai."},
 {e:"🦐",h:"Plaukia",x:"Vėžiai, vandens blakės."}]},
{k:"sort",q:"Sudėk nariuotakojo nėrimosi etapus nuo pirmo iki paskutinio",items:["Šarvas tampa per ankštas","Senas šarvas numetamas","Naujas minkštas šarvas išsitempia","Šarvas sukietėja"]},
{k:"tf",q:"Ką tik išsinėręs krabas apsaugotas geriau nei prieš nėrimąsi.",a:false,why:"Naujas šarvas dar minkštas, todėl krabas labai pažeidžiamas. Bet tik nerdamasis jis gali užaugti."}
],
videos:[
{id:"C7NEj5te4L4",t:"Molting Is Horrifying",lang:"en",min:3,why:"kodėl ir kaip nariuotakojai neriasi"},
{id:"YuamvQVXOiY",t:"Organization and Symmetry in Kingdom Animalia",lang:"en",min:6,why:"gyvūnų kūno planai ir simetrija"},
{id:"3y1dTsyfNQ4",t:"Animals: Tour of 9 Phyla",lang:"en",min:12,why:"visų bestuburių grupių apžvalga su piešiniais"}
],
sources:[
{t:"OpenStax Biology 2e – 28.6 Superphylum Ecdysozoa: Arthropods",u:"https://openstax.org/books/biology-2e/pages/28-6-superphylum-ecdysozoa-arthropods"},
{t:"OpenStax Biology 2e – 38.1 Types of Skeletal Systems",u:"https://openstax.org/books/biology-2e/pages/38-1-types-of-skeletal-systems"},
{t:"Wikipedia – Invertebrate",u:"https://en.wikipedia.org/wiki/Invertebrate"},
{t:"Wikipedia – Hydrostatic skeleton",u:"https://en.wikipedia.org/wiki/Hydrostatic_skeleton"},
{t:"Wikipedia – Earthworm",u:"https://en.wikipedia.org/wiki/Earthworm"},
{t:"Wikipedia – Mollusca",u:"https://en.wikipedia.org/wiki/Mollusca"},
{t:"Wikipedia – Cephalopod",u:"https://en.wikipedia.org/wiki/Cephalopod"},
{t:"Wikipedia – Jellyfish",u:"https://en.wikipedia.org/wiki/Jellyfish"},
{t:"Wikipedia – Starfish",u:"https://en.wikipedia.org/wiki/Starfish"},
{t:"Wikipedia – Arachnid",u:"https://en.wikipedia.org/wiki/Arachnid"}
]
};
