LEARN["m2che1"]={
cards:[
{k:"hook",e:"🍟",t:"Sprogus metalas + nuodingos dujos = druska ant bulvyčių?",x:"Natris vandenyje audringai reaguoja, chloras – nuodingos dujos. Susijungę jie tampa valgomąja druska. Viską pakeičia <b>vienas elektronas</b>."},
{k:"guess",q:"Kurie atomo elektronai „dirba“, kai atomas jungiasi su kitu atomu?",opts:["Esantys arčiausiai branduolio","Išorinio sluoksnio","Visi vienodai"],a:1,x:"Išoriniai elektronai yra atomo „paviršiuje“, todėl pirmi susitinka su kitu atomu. Jie vadinami <b>valentiniais</b>."},
{k:"parts",t:"Elektronų sluoksniai",items:[
 {e:"🧅",h:"Sluoksnis",x:"Sritis aplink branduolį, kurioje juda panašios energijos elektronai."},
 {e:"1️⃣",h:"Pirmasis",x:"Arčiausiai branduolio. Telpa daugiausia 2 elektronai."},
 {e:"2️⃣",h:"Antrasis",x:"Telpa daugiausia 8 elektronai."},
 {e:"3️⃣",h:"Trečiasis",x:"Telpa iki 18 elektronų."},
 {e:"🎯",h:"Valentinis",x:"Išorinis sluoksnis. Jo elektronai – valentiniai, jie sudaro cheminius ryšius."}]},
{k:"num",q:"Natrio atomas turi 11 elektronų: pirmajame sluoksnyje 2, antrajame 8, likę – išoriniame. Kiek jis turi valentinių elektronų?",num:1,tol:0,unit:"",why:"11 − 2 − 8 = 1. Natris yra IA grupėje: grupės numeris = valentinių elektronų skaičius."},
{k:"idea",e:"🧲",t:"Elektroneigiamumas",big:"F = 4,0 – čempionas",x:"Tai atomo gebėjimas <b>pritraukti bendrus elektronus</b>. Periodinėje lentelėje didėja į dešinę ir į viršų. Didžiausias – fluoro."},
{k:"analogy",e:"🪢",t:"Ryšys – virvės traukimas dėl elektronų",x:"Jėgos lygios – virvė lieka per vidurį (<b>nepolinis</b>). Vienas stipresnis – virvė pasislenka (<b>polinis</b>). Vienas daug stipresnis – atima visą virvę (<b>joninis</b>)."},
{k:"pick",q:"Kuris iš šių elementų stipriausiai traukia bendrus elektronus?",opts:["Fluoras","Natris","Vandenilis","Anglis"],why:"Fluoras yra lentelės viršuje dešinėje – jo elektroneigiamumas didžiausias (4,0)."},
{k:"flow",t:"Joninis ryšys: kaip gimsta druska NaCl",steps:[{e:"⚪",x:"Na turi 1 valentinį elektroną"},{e:"🎁",x:"Atiduoda jį chlorui"},{e:"➕",x:"Na tampa katijonu Na⁺"},{e:"➖",x:"Cl tampa anijonu Cl⁻"},{e:"🧲",x:"Priešingi krūviai traukia"}],x:"Metalas elektronus atiduoda, nemetalas – pasiima."},
{k:"idea",e:"🧊",t:"Joninis ryšys molekulių nesudaro",x:"Jonai sukimba į <b>kristalinę gardelę</b>: kiekvieną Na⁺ supa šeši Cl⁻, kiekvieną Cl⁻ – šeši Na⁺. Atskiros „NaCl molekulės“ nėra."},
{k:"pick",q:"Ką rodo valgomosios druskos formulė NaCl?",opts:["Na⁺ ir Cl⁻ jonų santykį 1 : 1","Vieną atskirą druskos molekulę","Kad kristale yra tik du jonai"],why:"Druska – milžiniška jonų gardelė. Formulė rodo tik tai, kad Na⁺ ir Cl⁻ jonų yra po lygiai."},
{k:"vs",t:"Kovalentinis ryšys: nemetalai dalijasi elektronų poromis",cols:[
 {e:"🤝",h:"Nepolinis",items:["Vienodi atomai","Pora – per vidurį","H₂, O₂, N₂, Cl₂"]},
 {e:"↔️",h:"Polinis",items:["Skirtingi nemetalai","Pora arčiau elektroneigiamesnio atomo","HCl, H₂O, NH₃"]}]},
{k:"bins",q:"Koks cheminis ryšys jungia šios medžiagos daleles?",bins:["Joninis","Kovalentinis nepolinis","Kovalentinis polinis"],items:[["NaCl",0],["O₂",1],["HCl",2],["MgO",0],["N₂",1],["H₂O",2],["Cl₂",1],["NH₃",2]],why:"Metalas + nemetalas – joninis. Vienodi nemetalai – nepolinis, skirtingi – polinis kovalentinis."},
{k:"bars",t:"Ryšį išduoda elektroneigiamumų skirtumas",rows:[{l:"Cl–Cl",v:0,s:"0 → nepolinis"},{l:"C–O",v:1.0,s:"1,0 → polinis"},{l:"Na–Cl",v:2.1,s:"2,1 → joninis"}],x:"Iki 0,4 – kovalentinis nepolinis. 0,4–1,8 – kovalentinis polinis. Daugiau kaip 1,8 – joninis."},
{k:"steps",t:"Koks ryšys HCl molekulėje? Elektroneigiamumas: H – 2,1, Cl – 3,0.",steps:[
 "Iš didesnio atimk mažesnį: 3,0 − 2,1 = <b>0,9</b>.",
 "0,9 yra tarp 0,4 ir 1,8.",
 "Vadinasi, ryšys polinis: elektronų pora pasislinkusi prie chloro."],a:"Kovalentinis polinis ryšys."},
{k:"pick",q:"Elektroneigiamumas: O – 3,5, H – 2,1. Skirtumas 0,4–1,8 reiškia polinį ryšį, didesnis – joninį. Koks ryšys O–H?",opts:["Kovalentinis polinis","Joninis","Kovalentinis nepolinis"],why:"3,5 − 2,1 = 1,4. Tai tarp 0,4 ir 1,8 – kovalentinis polinis ryšys."},
{k:"memo",t:"Greitas būdas be skaičių",x:"Metalas + nemetalas → <b>joninis</b>.<br>Nemetalas + nemetalas → <b>kovalentinis</b>.<br>Metalas + metalas → <b>metališkasis</b>."},
{k:"idea",e:"🌊",t:"Metališkasis ryšys – elektronų jūra",x:"Metalo atomai valentinius elektronus atiduoda į bendrą „jūrą“. Teigiamus jonus laiko trauka prie tų laisvų elektronų. Todėl metalai laidūs elektrai, šilumai ir yra kalūs."},
{k:"fill",q:"Varinis laidas praleidžia srovę, nes metale yra laisvai judančių ___.",opts:["elektronų","molekulių","protonų"],why:"Valentiniai elektronai metale bendri visam kristalui ir gali judėti – tai ir yra srovė."},
{k:"idea",e:"💧",t:"Vanduo – molekulė su dviem poliais",big:"O: δ−   H: δ+",x:"Deguonis elektroneigiamesnis už vandenilį, todėl bendras poras traukia stipriau. Prie deguonies – dalinis neigiamas krūvis, prie vandenilių – dalinis teigiamas."},
{k:"pick",q:"Kodėl vandens molekulė yra polinė?",opts:["Deguonis stipriau už vandenilį traukia bendrus elektronus","Vandenilis visiškai atiduoda elektronus deguoniui","Vanduo sudarytas iš jonų"],why:"Elektronai neatiduodami, tik pasislenka prie deguonies: jis tampa δ−, vandeniliai – δ+."},
{k:"idea",e:"🫧",t:"Vandenilinis ryšys – tarp molekulių",x:"Vienos molekulės H (δ+) traukia <b>kitos molekulės</b> O, N arba F atomą. Tai <b>tarpmolekulinis</b> ryšys."},
{k:"vs",t:"Stiprūs ir silpni ryšiai",cols:[
 {e:"💪",h:"Stiprūs",items:["Kovalentinis","Joninis","Metališkasis"]},
 {e:"🪶",h:"Silpniausias",items:["Vandenilinis","Tik trauka tarp molekulių","10–20 kartų silpnesnis už kovalentinį"]}]},
{k:"pick",q:"Kuris ryšys jungia vandens molekules vieną su kita?",opts:["Vandenilinis","Kovalentinis","Joninis","Metališkasis"],why:"Molekulės viduje O ir H jungia kovalentinis ryšys, o tarp molekulių – silpnas vandenilinis."},
{k:"bins",q:"Kuriam ryšiui būdingas šis požymis ar pavyzdys?",bins:["Joninis","Kovalentinis","Metališkasis"],items:[["Elektronas atiduodamas kitam atomui",0],["Bendros elektronų poros",1],["Laisvų elektronų jūra",2],["Druskos NaCl kristalas",0],["Deguonies molekulė O₂",1],["Varinis laidas",2]]},
{k:"sort",q:"Sudėliok iš eilės, kaip iš natrio ir chloro susidaro druska NaCl",items:["Natris atiduoda elektroną chlorui","Susidaro Na⁺ ir Cl⁻ jonai","Priešingi jonai traukia vienas kitą","Susidaro kristalinė gardelė"]},
{k:"pick",q:"Natris audringai reaguoja su vandeniu, chloras nuodingas. Kodėl jų junginys, valgomoji druska, saugus?",opts:["Jonų Na⁺ ir Cl⁻ savybės kitokios nei atomų","Natrio ir chloro druskoje beveik nėra","Druskoje natris ir chloras nesusijungę"],why:"Natris atidavė elektroną, chloras jį gavo. Jonų savybės visai kitokios nei atomų."}
],
videos:[
{id:"NgD9yHSJ29I",t:"How atoms bond - George Zaidan and Charles Morton",lang:"en",min:4,why:"Animacija: kaip atomai jungiasi joniniu ir kovalentiniu ryšiu"},
{id:"S08qdOTd0w0",t:"What Are Metallic Bonds | Properties of Matter | Chemistry | FuseSchool",lang:"en",min:4,why:"Metališkasis ryšys ir „elektronų jūra“"}
],
sources:[
{t:"OpenStax Chemistry 2e – 7.1 Ionic Bonding",u:"https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"},
{t:"OpenStax Chemistry 2e – 7.2 Covalent Bonding",u:"https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"},
{t:"OpenStax Chemistry 2e – 10.1 Intermolecular Forces",u:"https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"},
{t:"OpenStax Chemistry 2e – 10.5 The Solid State of Matter",u:"https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"},
{t:"Vikipedija – Cheminis ryšys",u:"https://lt.wikipedia.org/wiki/Cheminis_ryšys"},
{t:"Vikipedija – Elektroneigiamumas",u:"https://lt.wikipedia.org/wiki/Elektroneigiamumas"},
{t:"Vikipedija – Joninis ryšys",u:"https://lt.wikipedia.org/wiki/Joninis_ryšys"},
{t:"Wikipedia – Electron shell",u:"https://en.wikipedia.org/wiki/Electron_shell"},
{t:"Wikipedia – Valence electron",u:"https://en.wikipedia.org/wiki/Valence_electron"},
{t:"Wikipedia – Sodium chloride",u:"https://en.wikipedia.org/wiki/Sodium_chloride"},
{t:"Wikipedia – Properties of water",u:"https://en.wikipedia.org/wiki/Properties_of_water"},
{t:"HyperPhysics (Georgia State University) – Chemical Bonding",u:"https://hyperphysics.gsu.edu/hbase/Chemical/bond.html"}
]
};
