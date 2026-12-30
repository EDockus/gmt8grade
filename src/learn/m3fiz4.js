LEARN["m3fiz4"]={
cards:[
{k:"hook",e:"🏗️",t:"Kodėl statybinis kranas nenuvirsta?",x:"Ant ilgos strėlės galo – kelios tonos. Kraną gelbsti ta pati taisyklė, kuri sūpynėse leidžia atsverti tėtį."},
{k:"guess",q:"Tėtis (80 kg) ir tu (30 kg) sėdate ant sūpynių. Kur turi sėsti tėtis, kad jos būtų pusiausviros?",opts:["Arčiau atramos","Toliau nuo atramos","Tokiu pat atstumu"],a:0,x:"Sunkesnis sėda arčiau atramos. Svarbu ne pati jėga, o <b>jėga × atstumas iki ašies</b>."},
{k:"idea",e:"🔧",t:"Jėgos momentas – sukamasis poveikis",big:"M = F·l",x:"F – jėga (N), l – <b>petys</b>: atstumas nuo ašies iki jėgos veikimo linijos (m). Vienetas – N·m."},
{k:"num",q:"20 N jėgos petys – 0,5 m. Koks jos momentas?",num:10,tol:0.05,unit:"N·m",why:"M = F·l = 20·0,5 = 10 N·m."},
{k:"vs",t:"Į kurią pusę suka jėga?",cols:[
 {e:"🔄",h:"Prieš laikrodžio rodyklę",items:["Priešingai nei eina laikrodis","Dažnai žymima „+“"]},
 {e:"🔃",h:"Pagal laikrodžio rodyklę",items:["Taip, kaip eina laikrodis","Dažnai žymima „−“"]}]},
{k:"memo",t:"Kaip nustatyti kryptį?",x:"Įsivaizduok, kad veikia <b>tik ta viena</b> jėga. Kur ji pasuktų kūną apie ašį? Tokia ir kryptis."},
{k:"bins",q:"Horizontalus svertas, ašis – viduryje. Į kurią pusę svertą suka ši jėga?",bins:["Prieš laikrodžio rodyklę","Pagal laikrodžio rodyklę"],items:[["Kairįjį galą spaudžia žemyn",0],["Dešinįjį galą spaudžia žemyn",1],["Dešinįjį galą kelia aukštyn",0],["Kairįjį galą kelia aukštyn",1]]},
{k:"idea",e:"⚖️",t:"Momentų taisyklė",big:"∑M(prieš) = ∑M(pagal)",x:"Kūnas su įtvirtinta ašimi pusiausviras, kai prieš ir pagal laikrodžio rodyklę sukančių jėgų momentų sumos lygios."},
{k:"analogy",e:"🪢",t:"Virvės traukimas, tik sukant",x:"Dvi komandos suka svertą į priešingas puses. Laimi didesnis <b>momentas</b>. Lygiosios – pusiausvyra."},
{k:"fill",q:"Sverto pusiausvyros sąlyga dviem jėgoms: F₁·l₁ = ___",opts:["F₂·l₂","F₂/l₂","F₂+l₂"],why:"Abiejų jėgų momentai (jėga × petys) turi būti lygūs."},
{k:"steps",t:"Dukra (300 N) sėdi 2 m nuo sūpynių atramos. Kur turi sėsti tėvas (800 N)?",steps:[
 "Dukros momentas: 300·2 = <b>600 N·m</b>.",
 "Tėvo – toks pat: 800·l₂ = 600.",
 "l₂ = 600/800 = <b>0,75 m</b>."],a:"0,75 m nuo atramos."},
{k:"num",q:"Tu (400 N) sėdi 1,5 m nuo sūpynių atramos. Kokiu atstumu nuo atramos turi sėsti draugas (600 N), kad sūpynės būtų pusiausviros?",num:1,tol:0.01,unit:"m",why:"400·1,5 = 600 N·m. l = 600/600 = 1 m."},
{k:"pick",q:"Svertas pusiausviras, vienas petys 4 kartus ilgesnis už kitą. Kokia jėga veikia ilgesnįjį petį, palyginti su trumpesniojo jėga?",opts:["4 kartus mažesnė","4 kartus didesnė","Tokia pati"],why:"F₁/F₂ = l₂/l₁: jėgos atvirkščiai proporcingos pečiams."},
{k:"steps",t:"Svertas pusiausviras. Kairėje: 10 N (petys 4 m) ir 20 N (petys 1 m). Dešinėje: 15 N (petys 2 m) ir F (petys 5 m). Rask F.",steps:[
 "Kairė: 10·4 + 20·1 = <b>60</b>.",
 "Dešinė: 15·2 + F·5 = 30 + F·5.",
 "30 + F·5 = 60, taigi F·5 = 30.",
 "F = 30/5 = <b>6 N</b>."],a:"F = 6 N."},
{k:"num",q:"Sverto kairėje veikia 5 N (petys 2 m) ir 10 N (petys 1 m). Kokios jėgos reikia dešinėje ties 4 m pečiu, kad svertas būtų pusiausviras?",num:5,tol:0.05,unit:"N",why:"Kairėje 5·2 + 10·1 = 20 N·m. F = 20/4 = 5 N."},
{k:"flow",t:"Kranas – tos pačios sūpynės",steps:[{e:"🧱",x:"Atsvara: 20 000 N × 10 m"},{e:"🗼",x:"Bokštas – sukimosi ašis"},{e:"📦",x:"Krovinys: F × 25 m"}],x:"Atsvaros momentas – 200 000 N·m. Jei krovinio momentas didesnis – kranas virsta."},
{k:"num",q:"Krano atsvaros momentas 200 000 N·m. Kokio didžiausio svorio krovinį kranas gali kelti 25 m nuo bokšto ir nenuvirsti?",num:8000,tol:1,unit:"N",why:"F = 200 000/25 = 8000 N (apie 800 kg)."},
{k:"pick",q:"Kodėl toli nuo bokšto statybinis kranas gali kelti tik lengvesnius krovinius?",opts:["Ilgesnis petys – didesnis krovinio momentas","Ten silpnesnė gravitacija","Ten lynas trumpesnis"],why:"Toliau nuo bokšto tas pats krovinys suka stipriau."},
{k:"parts",t:"Ta pati taisyklė aplink tave",items:[
 {e:"🛞",h:"Karutis",x:"Krovinys arti rato ašies, rankenos toli."},
 {e:"✂️",h:"Žirklės ir replės",x:"Du svertai su bendra ašimi."},
 {e:"🍾",h:"Butelių atidarytuvas",x:"Ilga rankena, trumpas petys ties kamšteliu."},
 {e:"⚖️",h:"Svertinės svarstyklės",x:"Lygūs pečiai – lygūs svoriai."},
 {e:"🪨",h:"Laužtuvas",x:"Ilgu pečiu pajudini sunkų akmenį."}]},
{k:"steps",t:"Karučiu vežamas 90 kg krovinys. Jo sunkio jėga veikia 0,4 m nuo rato ašies, rankenos – 1,2 m. Kokia jėga jas keli?",steps:[
 "Sunkio jėga: 90·10 = <b>900 N</b>.",
 "F·1,2 = 900·0,4 = 360.",
 "F = 360/1,2 = <b>300 N</b>."],a:"300 N."},
{k:"num",q:"Veržlei atsukti reikia 120 N·m momento. Kokia jėga reikia spausti raktą, kai jėgos petys 0,2 m?",num:600,tol:0.1,unit:"N",why:"F = M/l = 120/0,2 = 600 N."},
{k:"pick",q:"Veržlei atsukti reikia 120 N·m momento. Ant rakto užmovus vamzdį, petys pailgėjo nuo 0,2 m iki 0,6 m. Kokios jėgos reikia dabar?",opts:["200 N","1800 N","600 N"],why:"F = 120/0,6 = 200 N – 3 kartus mažesnė."},
{k:"tf",q:"Svertas pusiausviras tik tada, kai abi jį veikiančios jėgos yra vienodo dydžio.",a:false,why:"Lygūs turi būti momentai, ne jėgos."},
{k:"sort",q:"Sudėk sverto uždavinio sprendimo žingsnius nuo pirmo iki paskutinio",items:["Rask sukimosi ašį","Nustatyk kiekvienos jėgos sukimo kryptį","Sudėk kiekvienos krypties momentus F·l","Sulygink abiejų krypčių sumas","Iš lygybės išreikšk nežinomąjį"]},
{k:"pick",q:"Kodėl krovinį keliantis statybinis kranas nenuvirsta?",opts:["Atsvaros momentas atsveria krovinio momentą","Krano bokštas aukštesnis už strėlę","Krano strėlė labai ilga"],why:"Sunki atsvara × trumpas petys = lengvesnis krovinys × ilgas petys."}
],
videos:[
{id:"LnFR1KU34tw",t:"KKNUC Fizikos pamoka, Svertas (Lever)",lang:"lt",min:1,why:"Bandymas: kaip vienu svareliu atsverti du tokius pat svarelius"},
{id:"p7QS4cz-Avs",t:"GCSE Physics - How Moments Work - Spanners and Seesaws",lang:"en",min:6,why:"Momentas, veržliaraktis ir sūpynių pusiausvyra su skaičiavimais"},
{id:"22VGQM1jCn8",t:"Moments | Forces & Motion | Physics | FuseSchool",lang:"en",min:3,why:"Trumpa animacija: kas yra jėgos momentas ir kada sūpynės pusiausviros"}
],
sources:[
{t:"OpenStax College Physics – The Second Condition for Equilibrium",u:"https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium"},
{t:"OpenStax College Physics – Simple Machines",u:"https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines"},
{t:"Vikipedija – Svertas",u:"https://lt.wikipedia.org/wiki/Svertas"},
{t:"Vikipedija – Jėgos momentas",u:"https://lt.wikipedia.org/wiki/J%C4%97gos_momentas"},
{t:"Wikipedia – Lever",u:"https://en.wikipedia.org/wiki/Lever"},
{t:"Wikipedia – Counterweight",u:"https://en.wikipedia.org/wiki/Counterweight"}
]
};
