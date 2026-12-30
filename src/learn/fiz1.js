LEARN["fiz1"]={
cards:[
{k:"hook",e:"📱",t:"Iš ko sudarytas tavo telefonas?",x:"Stiklas, metalas, plastikas… O jie iš ko? Skaldyk vis smulkiau – galiausiai prieisi daleles, kurių perskelti <b>nebeįmanoma</b>."},
{k:"guess",q:"Kuris iš šių objektų mažiausias?",opts:["Atomas","Atomo branduolys","Protonas","Kvarkas"],a:3,x:"Atomą sudaro branduolys ir elektronai, branduolį – protonai ir neutronai, o juos – kvarkai. Kvarko smulkiau nebepadalysi."},
{k:"idea",e:"🧩",t:"Sandara",x:"<b>Sandara</b> – iš kokių dalių kas nors sudaryta ir kaip tos dalys susijusios. Surikiuok dalis nuo didžiausios iki mažiausios – gausi <b>sandaros grandinę</b>."},
{k:"flow",t:"Nuo Visatos iki planetos",steps:[{e:"🌌",x:"Visata"},{e:"🕸️",x:"Superspiečius (Laniakėja)"},{e:"✨",x:"Galaktikų grupė (Vietinė grupė)"},{e:"🌀",x:"Galaktika (Paukščių Takas)"},{e:"☀️",x:"Žvaigždės sistema (Saulės sistema)"},{e:"🌍",x:"Planeta (Žemė)"}],x:"Galaktika – gravitacijos siejama žvaigždžių, dujų ir dulkių sistema. Žvaigždės sistema – žvaigždė ir aplink ją skriejantys kūnai."},
{k:"pick",q:"Kaip vadinasi galaktika, kurioje yra Saulės sistema?",opts:["Paukščių Takas","Laniakėja","Saulės sistema","Vietinė grupė"],why:"Laniakėja – superspiečius, Vietinė grupė – galaktikų grupė, Saulės sistema – žvaigždės sistema."},
{k:"analogy",e:"📬",t:"Tavo kosminis adresas",x:"Siuntos adresas: šalis → miestas → gatvė → namas. Tavo kosminis: Laniakėja → Vietinė grupė → Paukščių Takas → Saulės sistema → Žemė."},
{k:"parts",t:"Keturios planetos sferos",items:[
 {e:"🪨",h:"Litosfera",x:"Kietasis išorinis Žemės sluoksnis. Per ją grandinė eina į kalną."},
 {e:"🌱",h:"Biosfera",x:"Gyvybės sfera. Per ją grandinė eina į gyvūną ir augalą."},
 {e:"💧",h:"Hidrosfera",x:"Planetos vanduo."},
 {e:"🌬️",h:"Atmosfera",x:"Planetos oras."}]},
{k:"flow",t:"Per kalną: nuo planetos iki atomo",steps:[{e:"🌍",x:"Planeta"},{e:"🪨",x:"Litosfera"},{e:"⛰️",x:"Kalnas"},{e:"🧱",x:"Uoliena"},{e:"💎",x:"Mineralas"},{e:"⚛️",x:"Atomas"}],x:"Uoliena – mineralų sankaupa. Mineralas – gamtinė vienalytė kieta medžiaga, turinti kristalinę sandarą."},
{k:"sort",q:"Sudėk sandaros grandinės dalis nuo didžiausios iki mažiausios",items:["Litosfera","Kalnas","Uoliena","Mineralas","Atomas"]},
{k:"flow",t:"Atomo viduje",steps:[{e:"⚛️",x:"Atomas"},{e:"🎯",x:"Branduolys ir elektronai"},{e:"🔴",x:"Protonai ir neutronai"},{e:"🔺",x:"Kvarkai"}],x:"<b>Atomas</b> – mažiausia cheminio elemento dalelė, išlaikanti jo savybes. <b>Branduolys</b> – mažytis, tankus, teigiamas jo centras, kuriame beveik visa atomo masė."},
{k:"parts",t:"Kas yra kas atome",items:[
 {e:"➕",h:"Protonas",x:"Teigiama branduolio dalelė. Trys kvarkai: U, U, D."},
 {e:"⚪",h:"Neutronas",x:"Krūvio neturinti branduolio dalelė. Trys kvarkai: D, D, U."},
 {e:"➖",h:"Elektronas",x:"Neigiama, labai lengva dalelė aplink branduolį. Smulkiau nedaloma."},
 {e:"🔺",h:"Kvarkas",x:"Smulkiau nedaloma dalelė. Kvarkus „klijuoja“ gliuonai."}]},
{k:"memo",t:"Protonas ar neutronas?",x:"<b>P</b>rotonas – <b>p</b>liusas, jame daugiau „up“: U, U, D. <b>N</b>eutronas – <b>n</b>ulis: D, D, U."},
{k:"fill",q:"Protoną sudaro kvarkai ___ .",opts:["U, U, D","D, D, U","U, U, U"],why:"Du „up“ ir vienas „down“. Neutronas atvirkščiai – D, D, U."},
{k:"idea",e:"🧱",t:"Fundamentalioji dalelė",big:"Nebedaloma",x:"Dalelė – labai mažas medžiagos ar energijos vienetas. <b>Fundamentalioji</b> neturi vidinės sandaros: kvarkas, elektronas, fotonas, gliuonas."},
{k:"bins",q:"Ar ši dalelė fundamentalioji, ar sudėtinė (sudaryta iš mažesnių)?",bins:["Fundamentalioji","Sudėtinė"],items:[["Elektronas",0],["Protonas",1],["Kvarkas",0],["Neutronas",1],["Fotonas",0],["Atomas",1],["Gliuonas",0]],why:"Protonas ir neutronas sudaryti iš kvarkų, todėl nėra fundamentalūs."},
{k:"vs",t:"Molekulė ar junginys?",cols:[
 {e:"🫧",h:"Molekulė",items:["2 ar daugiau susijungusių atomų","Atomai gali būti vienodi","O₂, H₂O"]},
 {e:"🧪",h:"Junginys",items:["Skirtingų elementų atomai","H₂O, CO₂"]}]},
{k:"tf",q:"O₂ yra molekulė, bet ne junginys.",a:true,why:"Abu atomai – to paties elemento. Junginiui reikia skirtingų elementų atomų."},
{k:"flow",t:"Per gyvūną: pirma pusė",steps:[{e:"🌱",x:"Biosfera"},{e:"🐺",x:"Gyvūnas"},{e:"🦵",x:"Kūno dalis"},{e:"🫁",x:"Organų sistema"},{e:"❤️",x:"Organas"},{e:"🥩",x:"Audinys"}],x:"Augalo grandinė: augalas → augalo dalių sistema → augalo dalis → audinys."},
{k:"flow",t:"Per gyvūną: antra pusė",steps:[{e:"🥩",x:"Audinys"},{e:"🦠",x:"Ląstelė"},{e:"⚙️",x:"Organelė"},{e:"🧬",x:"Biomolekulė"},{e:"🫧",x:"Molekulė / junginys"},{e:"⚛️",x:"Atomas"}],x:"Toliau – kaip visur: branduolys ir elektronai → protonai ir neutronai → kvarkai."},
{k:"sort",q:"Sudėk gyvūno sandaros grandinės dalis nuo didžiausios iki mažiausios",items:["Organų sistema","Organas","Audinys","Ląstelė","Organelė","Biomolekulė"]},
{k:"parts",t:"Kuris mokslas ką tiria?",items:[
 {e:"🔭",h:"Astronomija",x:"Visatą, galaktikas, žvaigždes ir planetas."},
 {e:"⛏️",h:"Geologija",x:"Žemę, uolienas ir mineralus."},
 {e:"🔬",h:"Biologija",x:"Organizmus, audinius ir ląsteles."},
 {e:"🧪",h:"Chemija",x:"Molekules ir atomus."},
 {e:"⚛️",h:"Fizika",x:"Atomus, branduolius, elementariąsias daleles – ir bendrus dėsnius visuose lygmenyse."}]},
{k:"bins",q:"Kuris mokslas tiria šį objektą?",bins:["Astronomija","Geologija","Biologija"],items:[["Galaktika",0],["Uoliena",1],["Ląstelė",2],["Žvaigždė",0],["Mineralas",1],["Audinys",2]],why:"Kosmoso objektus tiria astronomija, Žemės uolienas ir mineralus – geologija, gyvus organizmus ir jų dalis – biologija."},
{k:"vs",t:"Kūnas, medžiaga, materija",cols:[
 {e:"🪨",h:"Fizikinis kūnas",items:["Bet kuris daiktas","Akmuo, lašas, planeta"]},
 {e:"🧪",h:"Medžiaga",items:["Iš jos sudaryti kūnai","Vanduo, geležis, oras"]},
 {e:"⚖️",h:"Materija",items:["Viskas, kas turi masę","ir užima erdvę"]}]},
{k:"bins",q:"Tai fizikinis kūnas ar medžiaga?",bins:["Fizikinis kūnas","Medžiaga"],items:[["Vinis",0],["Auksas",1],["Kamuolys",0],["Varis",1],["Telefonas",0],["Deguonis",1]],why:"Kūnas – daiktas, medžiaga – tai, iš ko jis padarytas: vinis iš geležies, kamuolys iš gumos."},
{k:"pick",q:"Kur sutelkta beveik visa atomo masė?",opts:["Branduolyje","Elektronuose","Tolygiai visame atome"],why:"Protonai ir neutronai apie 1800 kartų sunkesni už elektroną."},
{k:"pick",q:"Skaldai medžiagą vis smulkiau. Kurių dalelių perskelti nebeįmanoma?",opts:["Kvarkų ir elektronų","Atomų","Protonų ir neutronų","Molekulių"],why:"Kvarkai ir elektronai – fundamentaliosios dalelės: vidinės sandaros jie neturi."}
],
videos:[
{id:"ehHoOYqAT_U",t:"What’s the smallest thing in the universe? - Jonathan Butterworth",lang:"en",min:5,why:"nuo atomo iki kvarkų: kas yra fundamentaliosios dalelės"},
{id:"rENyyRwxpHo",t:"Laniakea: Our home supercluster",lang:"en",min:4,why:"kaip atrodo mūsų superspiečius Laniakėja ir kur jame Paukščių Takas"},
{id:"_lNF3_30lUE",t:"How Small Is An Atom? Spoiler: Very Small.",lang:"en",min:5,why:"koks mažas atomas ir kas yra jo viduje"}
],
sources:[
{t:"CERN – The Standard Model",u:"https://home.cern/science/physics/standard-model"},
{t:"OpenStax College Physics – Quarks: Is That All There Is?",u:"https://openstax.org/books/college-physics-2e/pages/33-5-quarks-is-that-all-there-is"},
{t:"OpenStax Chemistry – Atomic Structure and Symbolism",u:"https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"},
{t:"Vikipedija – Kvarkas",u:"https://lt.wikipedia.org/wiki/Kvarkas"},
{t:"Vikipedija – Laniakėja",u:"https://lt.wikipedia.org/wiki/Laniakėja"},
{t:"Wikipedia – Laniakea Supercluster",u:"https://en.wikipedia.org/wiki/Laniakea_Supercluster"},
{t:"Vikipedija – Molekulė",u:"https://lt.wikipedia.org/wiki/Molekulė"},
{t:"Vikipedija – Cheminis junginys",u:"https://lt.wikipedia.org/wiki/Cheminis_junginys"}
]
};
