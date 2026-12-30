LEARN["che1"]={
cards:[
{k:"hook",e:"🦴",t:"Kaip sužinoti, kad kaului 10 000 metų?",x:"Ant jo nėra datos. Bet kaulo atomuose tiksi <b>laikrodis</b>. Kad jį perskaitytum, turi žinoti, kas yra izotopai."},
{k:"guess",q:"Du anglies atomai. Ar vienas gali būti sunkesnis už kitą?",opts:["Taip","Ne, to paties elemento atomai vienodi"],a:0,x:"Gali! Abu turi po 6 protonus, bet neutronų gamtoje būna 6, 7 arba 8. Tokie „broliai“ vadinami <b>izotopais</b>."},
{k:"parts",t:"Iš ko sudarytas atomas?",items:[
 {e:"➕",h:"Protonas p⁺",x:"Branduolyje. Teigiamas krūvis. Masė ≈ 1 u."},
 {e:"⚪",h:"Neutronas n⁰",x:"Branduolyje. Krūvio neturi. Masė ≈ 1 u."},
 {e:"➖",h:"Elektronas e⁻",x:"Skrieja aplink branduolį. Neigiamas. Apie 1800 kartų lengvesnis už protoną."}]},
{k:"pick",q:"Kur sutelkta beveik visa atomo masė?",opts:["Branduolyje","Elektronuose","Tuštumoje tarp jų","Visur po lygiai"],why:"Protonai ir neutronai sunkūs, o elektronai beveik nieko nesveria – branduoliui tenka daugiau kaip 99,9 % masės."},
{k:"idea",e:"🪪",t:"Protonų skaičius – elemento pasas",big:"6 p⁺ = anglis",x:"6 protonai – visada anglis, 7 – azotas, 8 – deguonis. Protonų skaičius vadinamas <b>atominiu skaičiumi</b>."},
{k:"analogy",e:"🎒",t:"Asmens kodas ir kuprinė",x:"Protonai – tavo asmens kodas, neutronai – knygos kuprinėje. Įsidėjai daugiau knygų – sveri daugiau, bet vis tiek esi tu. Pakeitei asmens kodą – jau kitas žmogus."},
{k:"bins",q:"Atomo branduolys pakeičiamas. Kas gaunama – kitas elementas ar to paties elemento izotopas?",bins:["Kitas elementas","To paties elemento izotopas"],items:[["Pridedamas 1 protonas",0],["Pridedamas 1 neutronas",1],["Atimami 2 neutronai",1],["Atimamas 1 protonas",0],["Buvo 6 p⁺, liko 5 p⁺",0],["Buvo 8 n⁰, liko 6 n⁰",1]],why:"Protonai keičia elementą, neutronai – tik masę."},
{k:"idea",e:"🧮",t:"Masės skaičius",big:"A = p⁺ + n⁰",x:"Tai skaičius prie pavadinimo: anglis-<b>14</b> arba <sup>14</sup>C. Jis rodo, kiek branduolyje iš viso protonų ir neutronų."},
{k:"steps",t:"Anglies atomas turi 6 protonus. Kiek neutronų turi anglis-14?",steps:["Masės skaičius: A = 14.","Protonų: 6 (anglis – visada 6).","Neutronų: 14 − 6 = <b>8</b>."],a:"Anglis-14 turi 8 neutronus."},
{k:"num",q:"Deguonis turi 8 protonus. Kiek neutronų turi izotopas deguonis-18?",num:10,tol:0,unit:"",why:"18 − 8 = 10 neutronų."},
{k:"vs",t:"Trys anglies izotopai",cols:[{e:"🟢",h:"Anglis-12",items:["6 p⁺ ir 6 n⁰","stabili","apie 99 % anglies"]},{e:"🟢",h:"Anglis-13",items:["6 p⁺ ir 7 n⁰","stabili","apie 1 %"]},{e:"☢️",h:"Anglis-14",items:["6 p⁺ ir 8 n⁰","radioaktyvi","tik pėdsakai"]}]},
{k:"fill",q:"Izotopai – to paties elemento atomai, turintys skirtingą ___ skaičių.",opts:["neutronų","protonų","elektronų"],why:"Protonų vienodai (tas pats elementas), neutronų – skirtingai, todėl skiriasi masė."},
{k:"tf",q:"Deguonis-16 ir deguonis-18 yra du skirtingi cheminiai elementai.",a:false,why:"Abu turi po 8 protonus – tai tas pats deguonis. Skiriasi tik neutronų: 8 ir 10."},
{k:"idea",e:"⚖️",t:"Kuo sverti atomą?",big:"1 u = 1/12 anglies-12 masės",x:"Gramai atomui per dideli. Naudojamas <b>atominis masės vienetas u</b>. Tiek maždaug sveria vienas protonas arba neutronas."},
{k:"pick",q:"Kokia yra anglies-12 atomo masė?",opts:["12 u","12 g","6 u","1 u"],why:"12 dalelių branduolyje (6 p⁺ + 6 n⁰), kiekviena ≈ 1 u. Atomų masė matuojama u, ne gramais."},
{k:"guess",q:"Chloro atominė masė lentelėje – 35,45. Kodėl ne sveikas skaičius?",opts:["Atome yra pusė neutrono","Tai izotopų masių vidurkis","Matavimo paklaida"],a:1,x:"Gamtoje chloras – dviejų izotopų mišinys. Lentelėje įrašytas jų masių <b>svertinis vidurkis</b>."},
{k:"memo",t:"Svertinis vidurkis – kaip pažymiai",x:"Gavai tris dešimtukus ir vieną šešetą. Vidurkis – 9, o ne 8: dešimtukų daugiau, tad jie „sveria“ daugiau. Su izotopais lygiai taip pat."},
{k:"bars",t:"Chloras gamtoje",u:"%",rows:[{l:"Chloras-35",v:76},{l:"Chloras-37",v:24}],x:"Lengvesnio izotopo daugiau, todėl vidurkis arčiau 35."},
{k:"steps",t:"Apskaičiuok chloro atominę masę: 76 % chloro-35 ir 24 % chloro-37.",steps:["Procentus versk dalimis: 0,76 ir 0,24.","0,76 · 35 = 26,6","0,24 · 37 = 8,88","Sudėk: 26,6 + 8,88 = <b>35,48</b>"],a:"≈ 35,5 u (lentelėje 35,45 – ten skaičiuota tiksliau)."},
{k:"num",q:"Gamtoje 20 % boro atomų yra boras-10, o 80 % – boras-11. Apskaičiuok boro atominę masę (svertinį vidurkį).",num:10.8,tol:0.05,unit:"u",why:"0,2 · 10 + 0,8 · 11 = 2 + 8,8 = 10,8 u."},
{k:"pick",q:"Geležies izotopų masės skaičiai: 54, 56, 57, 58. Net 92 % atomų – geležis-56. Kokia geležies atominė masė lentelėje?",opts:["55,85 u","54,00 u","57,50 u"],why:"Vidurkį labiausiai traukia gausiausias izotopas, todėl jis arti 56."},
{k:"idea",e:"☢️",t:"Radioizotopas",x:"Izotopas, kurio branduolys <b>nestabilus</b>: jis savaime skyla, virsta kitu branduoliu ir skleidžia jonizuojančiąją spinduliuotę. Pavyzdys – anglis-14."},
{k:"flow",t:"Anglies-14 laikrodis",steps:[{e:"🌱",x:"Gyvas organizmas nuolat gauna anglies-14"},{e:"💀",x:"Miršta – nebegauna"},{e:"⏳",x:"Anglis-14 pamažu skyla"},{e:"🔬",x:"Matuojama, kiek jos liko"}],x:"Maždaug per 5700 metų suskyla pusė anglies-14."},
{k:"pick",q:"Kas yra radioizotopas?",opts:["Nestabilus, savaime skylantis izotopas","Izotopas, turintis daugiau protonų","Bet kuris sunkesnis izotopas","Izotopas be neutronų"],why:"Svarbu ne masė, o branduolio nestabilumas: jis skyla ir spinduliuoja."},
{k:"pick",q:"Dėl ko gali skirtis dviejų atomų branduolių masė?",opts:["Skiriasi protonų arba neutronų skaičius","Skiriasi tik elektronų skaičius","Branduolių masė visada vienoda"],why:"Branduolį sudaro tik protonai ir neutronai – nuo jų skaičiaus ir priklauso masė."},
{k:"pick",q:"Kaip mokslininkai nustato labai seno kaulo amžių?",opts:["Išmatuoja, kiek jame liko anglies-14","Suskaičiuoja kaulo atomų protonus","Tiksliai pasveria kaulą","Įvertina kaulo spalvą"],why:"Kuo mažiau radioaktyvios anglies-14 likę, tuo seniau organizmas mirė."}
],
videos:[
{id:"vSrfMgBI2Ig",t:"Atomo sandara. Izotopai.",lang:"lt",min:2,why:"trumpai lietuviškai: atomo sandara ir izotopai"},
{id:"xjY5p-1CDr8",t:"What are Isotopes? | Properties of Matter | Chemistry | FuseSchool",lang:"en",min:3,why:"animacija: kas yra izotopai"},
{id:"-FBk8cNvJds",t:"GCSE Chemistry - Elements, Isotopes & Relative Atomic Mass (2027/28 exams)",lang:"en",min:7,why:"izotopai ir vidutinės atominės masės skaičiavimas"}
],
sources:[
{t:"OpenStax Chemistry 2e – 2.3 Atomic Structure and Symbolism",u:"https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"},
{t:"Vikipedija – Izotopas",u:"https://lt.wikipedia.org/wiki/Izotopas"},
{t:"Vikipedija – Atominės masės vienetas",u:"https://lt.wikipedia.org/wiki/Atominės_masės_vienetas"},
{t:"Wikipedia – Carbon-14",u:"https://en.wikipedia.org/wiki/Carbon-14"},
{t:"Wikipedia – Isotopes of iron",u:"https://en.wikipedia.org/wiki/Isotopes_of_iron"}
]
};
