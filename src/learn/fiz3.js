LEARN["fiz3"]={
cards:[
{k:"hook",e:"✏️",t:"Vienas protonas – ir pieštukas virsta oru?",x:"Anglis (pieštuko grafitas) turi 6 protonus, azotas (pagrindinės oro dujos) – 7. Skirtumas – viena dalelytė. O kas bus pridėjus neutroną ar elektroną?"},
{k:"guess",q:"Atomui pridedi vieną neutroną. Ką gausi?",opts:["Kitą elementą","To paties elemento izotopą","Joną"],a:1,x:"Neutronas krūvio neturi – keičiasi tik masė. Elementas lieka tas pats, gauni kitą jo <b>izotopą</b>."},
{k:"parts",t:"Trys atomo dalelės",items:[
 {e:"➕",h:"Protonas p⁺",x:"Branduolyje. Krūvis +1. Protonų skaičius nusako elementą."},
 {e:"⚪",h:"Neutronas n⁰",x:"Branduolyje. Krūvio neturi – prideda tik masės."},
 {e:"➖",h:"Elektronas e⁻",x:"Aplink branduolį. Krūvis −1. Labai lengvas."}]},
{k:"vs",t:"Planetinis modelis ir orbitalė",cols:[
 {e:"🪐",h:"Planetinis (Boro) modelis",items:["Centre – branduolys","Elektronai skrieja sluoksniais","Kaip planetos aplink Saulę"]},
 {e:"☁️",h:"Orbitalė",items:["Sritis aplink branduolį","Ten elektroną rasti tikėtiniausia","Tikslios orbitos nėra"]}]},
{k:"tf",q:"Orbitalė – tai tiksli elektrono orbita, kaip planetos kelias aplink Saulę.",a:false,why:"Orbitalė – sritis, kur elektroną rasti tikėtiniausia. Tikslios orbitos elektronas neturi."},
{k:"idea",e:"🔢",t:"Du skaičiai, kurie pasako viską",big:"N = A − Z",x:"<b>Z</b> – atominis skaičius = protonų skaičius. <b>A</b> – masės skaičius = protonai + neutronai. Neutronų skaičius N = A − Z."},
{k:"memo",t:"Kaip perskaityti ¹⁴C",x:"Skaičius viršuje – <b>A</b>. <b>Z</b> – elemento numeris periodinėje lentelėje (anglies – 6). Neutraliame atome elektronų tiek pat, kiek protonų."},
{k:"steps",t:"Kiek p, n ir e turi ¹⁴C (Z = 6)?",steps:[
 "Protonų = Z = <b>6</b>.",
 "Neutronų = A − Z = 14 − 6 = <b>8</b>.",
 "Atomas neutralus: elektronų = protonų = <b>6</b>."],a:"¹⁴C: p = 6, n = 8, e = 6."},
{k:"num",q:"Kiek neutronų turi geležies atomas ⁵⁶Fe (A = 56, Z = 26)?",num:30,tol:0,unit:"",why:"N = A − Z = 56 − 26 = 30."},
{k:"num",q:"Molekulė O₂ – du ¹⁶O atomai (Z = 8). Kiek joje protonų iš viso?",num:16,tol:0,unit:"",why:"2 · 8 = 16. Neutronų (16 − 8 = 8 kiekviename) ir elektronų – irgi po 16."},
{k:"vs",t:"Ką pakeitei – tą ir gavai",cols:[
 {e:"➕",h:"Protonų skaičių",items:["Kitas elementas","6 p → 7 p: anglis → azotas"]},
 {e:"⚪",h:"Neutronų skaičių",items:["To paties elemento izotopas","¹²C → ¹⁴C"]},
 {e:"➖",h:"Elektronų skaičių",items:["To paties elemento jonas","Li → Li⁺"]}]},
{k:"bins",q:"Atomui pridedi arba atimi vieną dalelę. Ką gausi?",bins:["Kitą elementą","Izotopą","Joną"],items:[["Pridėjai protoną",0],["Atėmei neutroną",1],["Pridėjai elektroną",2],["Atėmei protoną",0],["Atėmei elektroną",2],["Pridėjai neutroną",1]]},
{k:"parts",t:"Vandenilio izotopai",items:[
 {e:"1️⃣",h:"Protis ¹H",x:"1 protonas, 0 neutronų, 1 elektronas."},
 {e:"2️⃣",h:"Deuteris ²H",x:"1 protonas, 1 neutronas, 1 elektronas."},
 {e:"3️⃣",h:"Tritis ³H",x:"1 protonas, 2 neutronai, 1 elektronas."}]},
{k:"pick",q:"Kuris vandenilio izotopas turi 2 neutronus?",opts:["Tritis","Deuteris","Protis"],why:"³H: 3 − 1 = 2. „Tri“ – trys dalelės branduolyje, „deu“ – dvi."},
{k:"idea",e:"⚡",t:"Jonas – atomas su krūviu",big:"e⁻ = Z − krūvis",x:"Neteko elektronų → <b>teigiamas</b> jonas (katijonas). Prisijungė elektronų → <b>neigiamas</b> (anijonas). Neutralaus atomo krūvis 0."},
{k:"steps",t:"Kiek elektronų turi O²⁻ (Z = 8)?",steps:[
 "Protonų = Z = 8.",
 "Krūvis −2: yra 2 papildomi elektronai.",
 "Elektronų = Z − krūvis = 8 − (−2) = <b>10</b>."],a:"O²⁻ turi 10 elektronų."},
{k:"num",q:"Kiek elektronų turi ličio jonas Li⁺ (Z = 3)?",num:2,tol:0,unit:"",why:"Teigiamas jonas neteko vieno elektrono: 3 − 1 = 2."},
{k:"pick",q:"Neutralus natrio atomas (Z = 11) neteko vieno elektrono. Koks jono krūvis?",opts:["+1","−1","0","+11"],why:"Protonų liko 11, elektronų – 10. Vienas pliusas nebeatsvertas."},
{k:"vs",t:"Helio atomas ir alfa dalelė",cols:[
 {e:"🎈",h:"Helis ⁴He",items:["p = 2, n = 2","e = 2","Krūvis 0"]},
 {e:"☄️",h:"Alfa dalelė He²⁺",items:["p = 2, n = 2","e = 0 – plikas branduolys","Krūvis +2"]}]},
{k:"steps",t:"Koks alfa dalelės (He²⁺) krūvis kulonais?",steps:[
 "q = n · e. Elementarusis krūvis e = 1,602·10⁻¹⁹ C – mažiausia krūvio porcija.",
 "Jono krūvio skaičius n = +2.",
 "q = 2 · 1,602·10⁻¹⁹ C = <b>3,204·10⁻¹⁹ C</b>."],a:"q = +3,204·10⁻¹⁹ C. Kulonas (C) – krūvio vienetas."},
{k:"pick",q:"Koks jono O²⁻ krūvis kulonais (e = 1,602·10⁻¹⁹ C)?",opts:["−3,204·10⁻¹⁹ C","+3,204·10⁻¹⁹ C","−1,602·10⁻¹⁹ C","−2 C"],why:"q = n · e = −2 · 1,602·10⁻¹⁹ C."},
{k:"steps",t:"Kiek up ir down kvarkų turi ⁴He branduolys (2 p, 2 n)?",steps:[
 "Protonas = 2 up + 1 down. Neutronas = 1 up + 2 down.",
 "up = 2·p + n = 2·2 + 2 = <b>6</b>.",
 "down = p + 2·n = 2 + 2·2 = <b>6</b>."],a:"6 up ir 6 down kvarkai."},
{k:"num",q:"Protonas = up, up, down. Kiek up kvarkų turi pročio branduolys (1 protonas, 0 neutronų)?",num:2,tol:0,unit:"",why:"up = 2·p + n = 2·1 + 0 = 2."},
{k:"vs",t:"Mineralinis ar gazuotas vanduo?",cols:[
 {e:"💎",h:"Mineralinis",items:["Ištirpę mineralinių medžiagų jonai","Na⁺, Ca²⁺, Mg²⁺, Cl⁻"]},
 {e:"🫧",h:"Gazuotas",items:["Ištirpusios CO₂ dujos","Burbuliukai – ne jonai"]}]},
{k:"tf",q:"Mineralinis vanduo visada gazuotas.",a:false,why:"Jonai ir CO₂ – skirtingi dalykai. Galimi visi 4 deriniai: mineralinis ar ne, gazuotas ar ne."},
{k:"pick",q:"Anglies branduoliui (6 protonai) pridėjai vieną protoną. Ką gavai?",opts:["Azotą – kitą elementą","Anglies izotopą","Anglies joną"],why:"Protonų skaičius nusako elementą: 7 protonai – jau azotas."}
],
videos:[
{id:"vSrfMgBI2Ig",t:"Atomo sandara. Izotopai.",lang:"lt",min:2,why:"atomo sandara ir izotopai 8 klasei"},
{id:"JW_Tf2cc00M",t:"Atomų sandara | 8 klasė (Chemija)",lang:"lt",min:4,why:"protonai, neutronai ir elektronai atome"},
{id:"900dXBWgx3Y",t:"What Are Ions | Properties of Matter | Chemistry | FuseSchool",lang:"en",min:5,why:"kaip atomas tampa teigiamu ar neigiamu jonu"}
],
sources:[
{t:"OpenStax Chemistry – Atomic Structure and Symbolism",u:"https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"},
{t:"OpenStax Chemistry – Development of Quantum Theory",u:"https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory"},
{t:"OpenStax College Physics – Quarks: Is That All There Is?",u:"https://openstax.org/books/college-physics-2e/pages/33-5-quarks-is-that-all-there-is"},
{t:"Vikipedija – Atomas",u:"https://lt.wikipedia.org/wiki/Atomas"},
{t:"Vikipedija – Izotopas",u:"https://lt.wikipedia.org/wiki/Izotopas"},
{t:"Vikipedija – Kulonas",u:"https://lt.wikipedia.org/wiki/Kulonas"},
{t:"Vikipedija – Mineralinis vanduo",u:"https://lt.wikipedia.org/wiki/Mineralinis_vanduo"},
{t:"Wikipedia – Mineral water",u:"https://en.wikipedia.org/wiki/Mineral_water"}
]
};
