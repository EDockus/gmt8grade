LEARN["m3che3"]={
cards:[
{k:"hook",e:"🥤",t:"Kodėl šiltas limonadas greitai išsikvepia?",x:"Šaltas – pilnas burbuliukų. Pastovėjęs saulėje – saldus vanduo be gazo. O cukrus elgiasi atvirkščiai: šiltame gėrime jo telpa daugiau."},
{k:"guess",q:"Kuriame vandenyje – šaltame ar karštame – ištirps daugiau cukraus?",opts:["Šaltame","Karštame","Abiejuose vienodai"],a:1,x:"Daugumos kietųjų medžiagų tirpumas kylant temperatūrai <b>didėja</b>."},
{k:"parts",t:"Kas yra kas saldžioje arbatoje",items:[
 {e:"🍵",h:"Tirpalas",x:"Vienalytis mišinys: sudedamųjų dalių atskirai nematyti."},
 {e:"💧",h:"Tirpiklis",x:"Medžiaga, kurioje tirpstama. Dažniausiai vanduo; jo paprastai daugiau."},
 {e:"🍬",h:"Tirpinys",x:"Medžiaga, kuri ištirpsta: cukrus, druska ar net dujos."}]},
{k:"bins",q:"Kas ši medžiaga tirpale – tirpiklis ar tirpinys?",bins:["Tirpiklis","Tirpinys"],items:[["Vanduo jūros vandenyje",0],["Druskos jūros vandenyje",1],["CO₂ gazuotame vandenyje",1],["Spiritas jodo tinktūroje",0],["Jodas jodo tinktūroje",1],["Acto rūgštis acte",1],["Cukrus arbatoje",1]],why:"Jodo tinktūroje tirpiklis ne vanduo, o spiritas. Stalo acte tik 9 % acto rūgšties."},
{k:"analogy",e:"🚌",t:"Sotusis tirpalas – pilnas autobusas",x:"Kol yra laisvų vietų, keleiviai lipa – tirpalas <b>nesotusis</b>. Kai visos užimtos – <b>sotusis</b>: daugiau nebeištirpsta, perteklius lieka „stotelėje“, ant dugno."},
{k:"idea",e:"📏",t:"Tirpumas – kiek vietų autobuse",big:"NaCl: 36 g / 100 g vandens",x:"Tai didžiausia medžiagos masė, ištirpstanti 100 g vandens tam tikroje temperatūroje. Valgomosios druskos 20 °C temperatūroje – 36 g."},
{k:"steps",t:"Į 100 g vandens (20 °C) įberta 25 g NaCl. Tirpumas – 36 g. Koks tirpalas gautas?",steps:[
 "Tirpalo masė = vanduo + druska: 100 + 25 = <b>125 g</b>.",
 "25 g < 36 g – dar yra laisvų vietų: tirpalas <b>nesotusis</b>.",
 "Iki sočiojo trūksta 36 − 25 = <b>11 g</b> druskos."],a:"125 g nesočiojo tirpalo; dar galima ištirpinti 11 g."},
{k:"num",q:"NaCl tirpumas – 36 g / 100 g vandens. Į 100 g vandens įberta 45 g NaCl. Kiek gramų druskos liks neištirpusios?",num:9,tol:0.1,unit:"g",why:"Ištirps tik 36 g. Dugne liks 45 − 36 = 9 g, tirpalas bus sotusis."},
{k:"num",q:"NaCl tirpumas – 36 g / 100 g vandens. 100 g vandens ištirpinta 30 g NaCl. Kiek gramų NaCl dar reikia, kad tirpalas taptų sotusis?",num:6,tol:0.1,unit:"g",why:"Iki sočiojo trūksta 36 − 30 = 6 g."},
{k:"vs",t:"Kai temperatūra kyla",cols:[
 {e:"🍬",h:"Kietosios medžiagos",items:["Tirpumas dažniausiai DIDĖJA","Karštoje arbatoje cukraus telpa daugiau"]},
 {e:"🫧",h:"Dujos",items:["Tirpumas MAŽĖJA","Greitos CO₂ molekulės išlekia iš skysčio"]}]},
{k:"fill",q:"Kylant temperatūrai dujų tirpumas vandenyje ___ .",opts:["mažėja","didėja","nekinta"],why:"Šiltame skystyje dujų molekulės juda greičiau ir lengviau iš jo ištrūksta."},
{k:"parts",t:"Tirpumo lentelės ženklai",items:[
 {e:"✅",h:"T – tirpi",x:"NaCl, KNO₃, NaOH."},
 {e:"🟡",h:"M – mažai tirpi",x:"CaSO₄, Ca(OH)₂."},
 {e:"⛔",h:"N – netirpi",x:"AgCl, BaSO₄, CaCO₃, Cu(OH)₂."},
 {e:"➖",h:"Brūkšnys",x:"Medžiaga skyla vandenyje arba neegzistuoja, pvz., Al₂S₃."}]},
{k:"flow",t:"Lentelė – kaip laivų mūšis",steps:[{e:"➕",x:"Rask katijoną (teigiamąjį joną)"},{e:"➖",x:"Rask anijoną (neigiamąjį joną)"},{e:"🎯",x:"Sankirtoje perskaityk raidę"}],x:"Ag⁺ ir Cl⁻ sankirtoje – N: sidabro chloridas AgCl netirpus."},
{k:"memo",t:"Dėsningumai, kuriuos verta mokėti mintinai",x:"Visi <b>nitratai</b> (NO₃⁻) tirpūs. Visos <b>Na⁺, K⁺, NH₄⁺</b> druskos tirpios. Dauguma <b>karbonatų</b> netirpūs. Netirpus chloridas – <b>AgCl</b>. Tirpios bazės (šarmai) – <b>NaOH, KOH</b>."},
{k:"bins",q:"Ar ši medžiaga vandenyje tirpi, ar netirpi?",bins:["Tirpi","Netirpi"],items:[["KNO₃",0],["AgCl",1],["Na₂CO₃",0],["CaCO₃",1],["NaOH",0],["Cu(OH)₂",1],["AgNO₃",0],["BaSO₄",1]],why:"Nitratai ir natrio bei kalio junginiai tirpūs. Karbonatai (išskyrus Na, K, amonio) ir dauguma bazių – netirpūs."},
{k:"steps",t:"Sudaryk junginio iš Fe³⁺ ir OH⁻ formulę ir nustatyk tirpumą",steps:[
 "Krūviai turi išsilyginti: vienam Fe³⁺ (+3) reikia trijų OH⁻ (po −1).",
 "Formulė: <b>Fe(OH)₃</b> – grupė OH skliaustuose.",
 "Lentelėje Fe³⁺ ir OH⁻ sankirtoje – <b>N</b>."],a:"Fe(OH)₃ – netirpi bazė."},
{k:"pick",q:"Jonai Mg²⁺ ir Cl⁻ sudaro junginį. Kokia jo formulė ir tirpumas vandenyje?",opts:["MgCl₂ – tirpus","MgCl – tirpus","Mg₂Cl – netirpus","MgCl₂ – netirpus"],why:"Vienam Mg²⁺ reikia dviejų Cl⁻. Iš chloridų netirpus AgCl, o MgCl₂ lentelėje – T."},
{k:"idea",e:"⬇️",t:"Iš kur atsiranda nuosėdos?",big:"AgNO₃ + NaCl → AgCl↓ + NaNO₃",x:"Sumaišius du tirpalus jonai apsikeičia poromis. Jei kuri nors nauja pora <b>netirpi</b> – ji iškrenta nuosėdomis. Jei abi tirpios – nieko nematyti."},
{k:"steps",t:"Ar susidarys nuosėdos sumaišius CuSO₄ ir NaOH tirpalus?",steps:[
 "Sukeisk poras: Cu²⁺ su OH⁻, Na⁺ su SO₄²⁻.",
 "Na₂SO₄ – natrio druska, vadinasi, tirpi.",
 "Cu(OH)₂ lentelėje – <b>N</b>, netirpus."],a:"Taip – iškrenta mėlynos Cu(OH)₂ nuosėdos."},
{k:"pick",q:"Ar susidarys nuosėdos sumaišius NaCl ir KNO₃ tirpalus?",opts:["Ne – NaNO₃ ir KCl abu tirpūs","Taip – iškris NaNO₃","Taip – iškris KCl"],why:"Visi nitratai ir visos natrio bei kalio druskos tirpios – nėra kam iškristi."},
{k:"flow",t:"Kaip atskirti druską nuo kreidos miltelių",steps:[{e:"🥛",x:"Suberk į vandenį, išmaišyk"},{e:"☕",x:"Filtruok: netirpi kreida lieka filtre"},{e:"🔥",x:"Filtratą išgarink"},{e:"🧂",x:"Lėkštelėje lieka druskos kristalai"}],x:"Ištirpusi medžiaga pro filtrą praeina kartu su vandeniu, netirpi – ne."},
{k:"sort",q:"KNO₃ ir CaCO₃ miltelių mišinys. Sudėliok atskyrimo žingsnius iš eilės.",items:["Suberti į vandenį ir išmaišyti","Filtruoti: CaCO₃ lieka filtre","Filtratą išgarinti","Lieka KNO₃ kristalai"],why:"KNO₃ – nitratas, tirpus. CaCO₃ – karbonatas, netirpus."},
{k:"tf",q:"Sočiajame tirpale toje pačioje temperatūroje dar galima ištirpinti tos pačios medžiagos.",a:false,why:"Toje temperatūroje daugiau nebeištirpsta – perteklius lieka dugne."},
{k:"pick",q:"Kodėl šiltas limonadas netenka burbuliukų greičiau už šaltą?",opts:["Šiltame skystyje dujų tirpumas mažesnis","Šiltame skystyje dujų tirpumas didesnis","Šiluma sunaikina CO₂ molekules"],why:"CO₂ niekur neišnyksta – jo molekulės tiesiog greičiau išlekia iš šilto skysčio į orą."}
],
videos:[
{id:"w3XR5gqDSIo",t:"Mokykla+ | Fizika | 5-6 klasė | Tirpalai || Laisvės TV X",lang:"lt",min:15,why:"Lietuviškai: kas yra tirpalas, tirpiklis ir tirpinys – su bandymais"},
{id:"avxjN2Ixc1M",t:"Jonų mainų reakcijos",lang:"lt",min:11,why:"Lietuviškai (9 kl. lygis): produktų formulės, tirpumo lentelė ir nuosėdos; joninių lygčių dalį gali praleisti"}
],
sources:[
{t:"OpenStax Chemistry 2e – 11.3 Solubility",u:"https://openstax.org/books/chemistry-2e/pages/11-3-solubility"},
{t:"OpenStax Chemistry 2e – 4.2 Classifying Chemical Reactions (solubility rules)",u:"https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"},
{t:"Wikipedia – Solubility chart",u:"https://en.wikipedia.org/wiki/Solubility_chart"},
{t:"Vikipedija – Tirpalas",u:"https://lt.wikipedia.org/wiki/Tirpalas"},
{t:"Vikipedija – Tirpumas",u:"https://lt.wikipedia.org/wiki/Tirpumas"},
{t:"Wikipedia – Sodium chloride",u:"https://en.wikipedia.org/wiki/Sodium_chloride"},
{t:"RSC Education – Separating sand and salt by filtering and evaporation",u:"https://edu.rsc.org/experiments/separating-sand-and-salt-by-filtering-and-evaporation/386.article"}
]
};
