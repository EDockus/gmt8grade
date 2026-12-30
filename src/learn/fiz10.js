LEARN["fiz10"]={
cards:[
{k:"hook",e:"🥔",t:"Kodėl maža bulvė jau subyrėjo, o didelė dar kieta?",x:"Tas pats puodas, tas pats vanduo. Virtuvė – laboratorija, tik čia rezultatą galima suvalgyti."},
{k:"guess",q:"Vienas kiaušinis dvigubai storesnis už kitą. Kiek kartų ilgiau jis virs?",opts:["2 kartus","Apie 4 kartus","Tiek pat"],a:1,x:"Šiluma turi nukeliauti iki centro, o tam reikalingas laikas auga kaip skersmens <b>kvadratas</b>: 2² = 4."},
{k:"flow",t:"Kodėl karštoje arbatoje cukrus tirpsta greičiau?",steps:[{e:"🔥",x:"Vanduo karštesnis"},{e:"🏃",x:"Molekulės juda greičiau"},{e:"💥",x:"Dažniau ir stipriau daužo kristalą"},{e:"🍬",x:"Greičiau atplėšia ir išnešioja daleles"}]},
{k:"fill",q:"Karštame vandenyje cukrus tirpsta greičiau, nes vandens molekulės ___.",opts:["juda greičiau","tampa lengvesnės","išgaruoja"],why:"Greitesnės molekulės dažniau ir stipriau daužo kristalus."},
{k:"bars",t:"Tas pats 2 cm kubelis, pjaustomas vis smulkiau",u:"cm²",rows:[{l:"1 kubelis",v:24},{l:"8 kubeliai",v:48},{l:"64 kubeliai",v:96}],x:"Masė nepasikeitė, o <b>paviršiaus plotas</b>, kurį liečia vanduo, padidėjo 4 kartus. Todėl tirpsta greičiau."},
{k:"pick",q:"Kodėl smulkiai malta kava užplikoma greičiau nei stambūs grūdeliai?",opts:["Didesnis bendras paviršiaus plotas","Smulki kava lengvesnė","Smulki kava karštesnė","Didesnis kavos tankis"],why:"Vanduo vienu metu liečia daugiau kavos paviršiaus."},
{k:"analogy",e:"👃",t:"Difuzija – kaip dezodorantas rūbinėje",x:"Papurškei viename kampe – netrukus užuodžia visi. Dalelės <b>pačios</b> sklinda iš ten, kur jų daug, ten, kur mažai. Taip druska pasūdo visą puodą; karštis ir maišymas pagreitina."},
{k:"vs",t:"Marinatas skverbiasi difuzijos būdu – lėtai",cols:[{e:"🥩",h:"Storas mėsos gabalas",items:["Iki centro toli","Paviršiaus mažai","Marinuojasi ilgai"]},{e:"🧅",h:"Ploni svogūnų griežinėliai",items:["Kelias trumpas","Paviršiaus daug","Marinuojasi greitai"]}]},
{k:"bins",q:"Kas tirpimą ir difuziją greitina, o kas lėtina?",bins:["Greitina","Lėtina"],items:[["Karštesnis vanduo",0],["Stambesni grūdeliai",1],["Maišymas",0],["Storesnis gabalas",1],["Smulkiau sumalta",0],["Šaltesnis vanduo",1]]},
{k:"idea",e:"🥞",t:"Lygini du blynų receptus?",x:"Skirtis gali <b>tik receptas</b>. Šaukšto dydis, keptuvė, kaitra – vienodi: tai kontroliuojami kintamieji. Kitaip nežinosi, kas lėmė skirtumą."},
{k:"steps",t:"Suplanuok bandymą: ar smulkiau supjaustytos bulvės išverda greičiau?",steps:[
 "<b>Hipotezė:</b> jeigu bulves supjaustysiu mažesniais gabalėliais, tai jos išvirs greičiau.",
 "<b>Tyčia darau skirtingą</b> (nepriklausomas kintamasis): gabalėlių dydį.",
 "<b>Rezultatas</b> (priklausomas kintamasis): virimo laikas.",
 "<b>Laikau vienodą:</b> vandens kiekį, viryklės kaitrą, bulvių veislę, puodą."],a:"Vienas pokytis, vienas matavimas, visa kita – vienoda."},
{k:"pick",q:"Tiri, ar daugiau kepimo miltelių – aukštesni keksiukai. Ką laikysi vienodą?",opts:["Orkaitės temperatūrą, kepimo laiką, miltų kiekį","Kepimo miltelių kiekį","Keksiukų aukštį","Nieko – viską keisiu kartu"],why:"Miltelių kiekį keiti, aukštį matuoji, visa kita – vienoda."},
{k:"vs",t:"Kurį receptą pakartos kitas žmogus?",cols:[{e:"👵",h:"„Iš akies“",items:["Žiupsnelis druskos","Sauja miltų","Kepti iki auksinės spalvos"]},{e:"📋",h:"Protokolas",items:["2 g druskos","200 g miltų","12 min, 180 °C"]}]},
{k:"idea",e:"📋",t:"Protokolas ir atkartojamumas",x:"<b>Protokolas</b> – tikslus bandymo aprašymas: priemonės, kiekiai, darbo eiga, duomenų lentelė. <b>Atkartojamumas</b> – kitas žmogus pagal jį pakartoja bandymą ir gauna tą patį."},
{k:"tf",q:"Receptą „žiupsnelis druskos, kepti iki auksinės spalvos“ lengva tiksliai atkartoti.",a:false,why:"Tai ne išmatuoti dydžiai – kiekvienas juos supranta savaip. Reikia skaičių ir vienetų."},
{k:"parts",t:"Kaip „skanu“ paversti duomenimis?",items:[
 {e:"🔢",h:"Balų skalė",x:"Vertink balais nuo 1 iki 10."},
 {e:"👥",h:"Keli vertintojai",x:"Skaičiuok kelių vertintojų balų vidurkį."},
 {e:"🙈",h:"Aklas ragavimas",x:"Ragautojas nežino, kuris mėginys kuris."},
 {e:"📏",h:"Matuojami dydžiai",x:"Aukštis, masė, laikas, temperatūra – <b>objektyvu</b>, nuo nuomonės nepriklauso."}]},
{k:"pick",q:"Kaip „skanumo“ vertinimą padaryti objektyvesnį?",opts:["Aklas ragavimas, keli vertintojai, balų skalė","Paklausti geriausio draugo","Paragauti pačiam du kartus","Išrinkti gražesnį patiekalą"],why:"„Skanu“ subjektyvu – priklauso nuo vertintojo. Skaičiai ir daugiau vertintojų nuomonės įtaką mažina."},
{k:"idea",e:"🥚",t:"Kiaušinių laboratorinis darbas",big:"t ~ L²",x:"Šiluma į kiaušinio centrą sklinda <b>šilumos laidumu</b>. Laikas t, per kurį įšyla centras, proporcingas skersmens L kvadratui."},
{k:"steps",t:"Vištos kiaušinio skersmuo 1,8 karto didesnis nei putpelės. Kiek kartų ilgiau jis virs?",steps:[
 "t ~ L²: laikas auga kaip skersmens kvadratas.",
 "1,8² = 1,8 · 1,8 = <b>3,24</b>."],a:"Vištos kiaušinis virs apie 3,24 karto ilgiau."},
{k:"num",q:"Viena bulvė 3 kartus storesnė už kitą. Kiek kartų ilgiau ji virs, jei virimo laikas proporcingas storio kvadratui (t ~ L²)?",num:9,tol:0.01,unit:"kart.",why:"Laikas auga kaip storio kvadratas: 3² = 9 kartus."},
{k:"flow",t:"Skersmuo, kai turi tik siūlą ir liniuotę",steps:[{e:"🧵",x:"Siūlu apjuosk plačiausią kiaušinio vietą"},{e:"📏",x:"Išmatuok siūlo ilgį – apimtį C"},{e:"➗",x:"Skersmuo L = C : π"}],x:"π ≈ 3,14."},
{k:"num",q:"Siūlo aplink kiaušinį ilgis – 12,56 cm. Koks kiaušinio skersmuo? (π ≈ 3,14)",num:4,tol:0.05,unit:"cm",why:"L = C : π = 12,56 : 3,14 = 4 cm."},
{k:"bins",q:"Verdi mažus ir didelius kiaušinius ir žiūri, koks išėjo trynys. Kas šiame bandyme yra šis dydis?",bins:["Tyčia darau skirtingą","Rezultatas, kurį sužinau","Visur darau vienodą"],items:[["Kiaušinio skersmuo",0],["Trynio būklė",1],["Vandens temperatūra",2],["Pradinė kiaušinių temperatūra",2],["Atšaldymas šaltame vandenyje",2]],why:"Dydį renkamės patys, stebime trynį: skystas, kreminis ar kietas. Vanduo visada verdantis – 100 °C."},
{k:"idea",e:"🍞",t:"Papildomai: Majaro reakcija",x:"Kai karščiau nei maždaug 140 °C, maisto aminorūgštys reaguoja su cukrumis. Todėl kepsnys ir duonos pluta paruduoja ir skaniai kvepia."},
{k:"vs",t:"Tavo virtuvė ir Rezerfordo laboratorija",cols:[{e:"🤝",h:"Abu bandymai",items:["Klausimas ir hipotezė","Keičiamas vienas dalykas","Išvada gali hipotezę paneigti"]},{e:"🍳",h:"Virtuvėje",items:["Paprasti prietaisai","Skonis vertinamas subjektyviai"]},{e:"⚛️",h:"Rezerfordo bandyme",items:["Labai tikslūs prietaisai","Tirtas nematomas atomas"]}]},
{k:"pick",q:"Verdi skirtingo dydžio bulves. Ką daryti, kad visos išvirtų vienu metu?",opts:["Supjaustyti vienodo dydžio gabalėliais","Dideles dėti vėliau už mažas","Įberti daugiau druskos","Smarkiau maišyti"],why:"Dvigubai storesnė bulvė verda apie 4 kartus ilgiau (t ~ L²). Arba dideles dėk anksčiau."}
],
videos:[
{id:"n6wpNhyreDE",t:"How to make the perfect cookies (according to science) - Stephanie Warren",lang:"en",min:5,why:"kas vyksta sausainyje orkaitėje kylant temperatūrai, tarp jų – Majaro reakcija"},
{id:"0SQySg9ShGU",t:"Rate of Dissolving and Factors that Affect It",lang:"en",min:10,why:"kodėl tirpimą greitina temperatūra, maišymas ir didesnis paviršiaus plotas"}
],
sources:[
{t:"Chemistry LibreTexts (CK-12) – 16.2 Rate of Dissolving",u:"https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_(CK-12)/16%3A_Solutions/16.02%3A_Rate_of_Dissolving"},
{t:"Vikipedija – Difuzija",u:"https://lt.wikipedia.org/wiki/Difuzija"},
{t:"Wikipedia – Diffusion",u:"https://en.wikipedia.org/wiki/Diffusion"},
{t:"University of Exeter – The science of boiling an egg",u:"https://www.exeter.ac.uk/research-centres/theoretical-physics/boiling-an-egg/"},
{t:"Wikipedia – Maillard reaction",u:"https://en.wikipedia.org/wiki/Maillard_reaction"},
{t:"Wikipedia – Blind taste test",u:"https://en.wikipedia.org/wiki/Blind_taste_test"},
{t:"OpenStax Biology 2e – 1.1 The Science of Biology",u:"https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology"}
]
};
