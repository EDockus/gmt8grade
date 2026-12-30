LEARN["m2fiz1"]={
cards:[
{k:"hook",e:"🦴",t:"Kaip sužinoti, kad kaului 22 800 metų?",x:"Kaule tiksi <b>atominis laikrodis</b> – radioaktyvioji anglis."},
{k:"guess",q:"Per 1 dieną suskyla pusė radioaktyvios medžiagos. Kiek jos liks po 2 dienų?",opts:["Nieko","Ketvirtis","Pusė"],a:1,x:"Kasdien suskyla pusė to, <b>kas liko</b>: 1 → 1/2 → 1/4. Tai – pusamžis."},
{k:"idea",e:"☢️",t:"Radioaktyvusis skilimas",x:"Nestabilus branduolys <b>savaime</b> virsta kitu ir išspjauna dalelę arba bangą. Nei įjungsi, nei sustabdysi."},
{k:"parts",t:"Kaip perskaityti užrašą ²³⁸₉₂U",items:[
 {e:"🔴",h:"Nukleonai",x:"Branduolio dalelės: protonai ir neutronai kartu."},
 {e:"⬆️",h:"Viršuje: A = 238",x:"Masės skaičius – kiek branduolyje nukleonų."},
 {e:"⬇️",h:"Apačioje: Z = 92",x:"Krūvis – protonų skaičius, elemento eilės numeris."}]},
{k:"pick",q:"Kiek neutronų turi anglies ¹⁴₆C branduolys?",opts:["8","6","14","20"],why:"14 nukleonų − 6 protonai = 8 neutronai."},
{k:"parts",t:"Trys skilimo rūšys",items:[
 {e:"🎱",h:"Alfa (α)",x:"Išlekia helio branduolys ⁴₂He. A sumažėja 4, Z sumažėja 2."},
 {e:"⚡",h:"Beta (β)",x:"Neutronas virsta protonu, išlekia elektronas ⁰₋₁e. A nekinta, Z padidėja 1."},
 {e:"🌊",h:"Gama (γ)",x:"Išlekia elektromagnetinė banga. A ir Z nekinta."}]},
{k:"bins",q:"Kuriam skilimui – alfa, beta ar gama – būdingas šis požymis?",bins:["Alfa skilimas","Beta skilimas","Gama skilimas"],items:[["Masės skaičius sumažėja 4",0],["Išlekia elektronas",1],["Išlekia tik elektromagnetinė banga",2],["Eilės numeris sumažėja 2",0],["Neutronas virsta protonu",1],["Branduolio sudėtis nekinta",2]]},
{k:"memo",t:"Poslinkio taisyklės – kaip stalo žaidimas",x:"Periodinėje lentelėje: <b>alfa</b> – 2 langeliai atgal (Z − 2), <b>beta</b> – 1 langelis pirmyn (Z + 1), <b>gama</b> – stovi vietoje."},
{k:"steps",t:"Kuo virsta uranas ²³⁸₉₂U, išspinduliavęs alfa dalelę ir dvi beta daleles?",steps:[
 "Viršutinių skaičių suma kairėje = dešinėje, apatinių – taip pat.",
 "Alfa: 238 − 4 = 234, 92 − 2 = 90. ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.",
 "Pirma beta: A = 234, Z = 90 + 1 = 91 (protaktinis).",
 "Antra beta: A = 234, Z = 91 + 1 = <b>92</b> – vėl uranas!"],a:"²³⁴₉₂U – uranas-234, kitas urano izotopas."},
{k:"pick",q:"Kuri dalelė turi būti vietoj klaustuko? ²²⁶₈₈Ra → ²²²₈₆Rn + ?",opts:["⁴₂He","⁰₋₁e","¹₀n","γ"],why:"226 = 222 + 4, 88 = 86 + 2 – alfa dalelė."},
{k:"flow",t:"Skilimų grandinėlė",steps:[{e:"☢️",x:"Uranas-238"},{e:"🎱",x:"α → toris-234"},{e:"⚡",x:"β → protaktinis-234"},{e:"⚡",x:"β → uranas-234"},{e:"⏬",x:"…radis, radonas…"},{e:"🪨",x:"Stabilus švinas"}],x:"Produktas dažnai irgi radioaktyvus ir skyla toliau – iki stabilaus branduolio."},
{k:"tf",q:"Radioaktyviųjų skilimų grandinėlė baigiasi tada, kai susidaro stabilus branduolys.",a:true,why:"Stabilus branduolys nebeskyla."},
{k:"idea",e:"⏳",t:"Pusėjimo trukmė (pusamžis)",big:"po n pusamžių lieka 1/2ⁿ",x:"Laikas, per kurį suskyla <b>pusė</b> branduolių. Kiekvieno izotopo savas: radono-222 – 3,8 dienos, anglies-14 – 5730 metų, urano-238 – 4,5 mlrd. metų."},
{k:"bars",t:"Kiek lieka po kiekvieno pusamžio",u:"%",rows:[{l:"Pradžia",v:100},{l:"Po 1",v:50},{l:"Po 2",v:25},{l:"Po 3",v:12.5,s:"12,5"},{l:"Po 4",v:6.25,s:"6,25"}],x:"Perpus mažėja ir branduolių skaičius, ir masė, ir aktyvumas."},
{k:"pick",q:"Kokia dalis radioaktyviųjų branduolių lieka nesuskilusi po trijų pusamžių?",opts:["1/8","1/3","1/6","Nieko"],why:"1/2 · 1/2 · 1/2 = 1/8."},
{k:"analogy",e:"🍕",t:"Pusamžis – kaip gudrus picos valgymas",x:"Kas valandą suvalgai pusę to, kas liko. Gabalas vis mažesnis, bet truputis visada lieka."},
{k:"idea",e:"📟",t:"Aktyvumas A",big:"1 Bq = 1 skilimas per sekundę",x:"Kiek branduolių suskyla per 1 s. Vienetas – <b>bekerelis (Bq)</b>."},
{k:"fill",q:"240 Bq aktyvumas reiškia, kad kas ___ suskyla 240 branduolių.",opts:["sekundę","minutę","pusamžį"],why:"Bq – skilimai per sekundę."},
{k:"steps",t:"Aktyvumas 240 Bq, pusamžis 3 metai. Koks aktyvumas bus po 12 metų?",steps:[
 "Kiek pusamžių praėjo? 12 : 3 = <b>4</b>.",
 "Keturis kartus daliname iš 2: 240 → 120 → 60 → 30 → 15."],a:"15 Bq."},
{k:"num",q:"Buvo 100 g stroncio-90, jo pusamžis 28 metai. Kiek gramų liks po 56 metų?",num:25,tol:0.01,unit:"g",why:"56 : 28 = 2 pusamžiai. 100 → 50 → 25 g."},
{k:"flow",t:"Anglies-14 kelionė",steps:[{e:"🌌",x:"Kosminis neutronas pataiko į azotą"},{e:"⚛️",x:"Susidaro anglis ¹⁴C"},{e:"🌿",x:"Augalas ją gauna su CO₂"},{e:"🐄",x:"Gyvūnas – su maistu"},{e:"💀",x:"Žuvus ¹⁴C tik skyla"}],x:"¹⁴₇N + ¹₀n → ¹⁴₆C + ¹₁p. Gyvame organizme ¹⁴C kiekis pastovus. Žuvus: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e."},
{k:"sort",q:"Išdėstyk anglies-14 kelią nuo susidarymo iki skilimo",items:["Neutronas pataiko į azotą","Susidaro anglis-14","Augalas sugeria anglies dioksidą","Gyvūnas suėda augalą","Organizmas žūva","Anglies-14 kas 5730 m. lieka perpus mažiau"],why:"Laikrodis ima tiksėti tik organizmui žuvus."},
{k:"vs",t:"Radioaktyviosios anglies metodo ribos",cols:[
 {e:"✅",h:"Tinka",items:["Mediena, kaulai, audiniai","Iki maždaug 50 000 metų"]},
 {e:"❌",h:"Netinka",items:["Akmenys, metalai – nebuvo gyvi","Senesni radiniai: ¹⁴C per mažai"]},
 {e:"⚠️",h:"Paklaidos",items:["Mėginį užteršia jaunesnė anglis","¹⁴C ore kito – rezultatas tikslinamas"]}]},
{k:"pick",q:"Kodėl milijono metų senumo kaulo amžiaus nenustatysi radioaktyviosios anglies metodu?",opts:["Anglies-14 jame likę per mažai","Kauluose niekada nebūna anglies-14","Anglis-14 per tiek laiko nespėja skilti"],why:"Per tiek pusamžių ¹⁴C beveik neliko. Riba – apie 50 000 metų."},
{k:"steps",t:"Gyvo žmogaus kauluose yra 80 vienetų anglies-14, rastuose – 5. Pusamžis 5700 metų. Prieš kiek metų žmogus žuvo?",steps:[
 "Daliname iš 2, kol gausime 5: 80 → 40 → 20 → 10 → 5.",
 "Pusamžių – <b>4</b>.",
 "4 · 5700 = 22 800."],a:"Prieš 22 800 metų."},
{k:"num",q:"Gyvoje medienoje – 400 vienetų anglies-14, tokiame pat senos valties medienos gabale – 100. Pusamžis 5700 metų. Kiek metų valčiai?",num:11400,tol:1,unit:"metų",why:"400 → 200 → 100: 2 pusamžiai. 2 · 5700 = 11 400 metų."}
],
videos:[
{id:"IDkNlU7zKYU",t:"Half life | Radioactivity | Physics | FuseSchool",lang:"en",min:5,why:"Kas yra pusamžis ir kaip jį nustatyti iš grafiko"},
{id:"UtZw9jfIxXM",t:"Stable and Unstable Nuclei | Radioactivity | Physics | FuseSchool",lang:"en",min:5,why:"Kodėl vieni branduoliai stabilūs, o kiti skyla"}],
sources:[
{t:"OpenStax Chemistry 2e – 21.3 Radioactive Decay",u:"https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay"},
{t:"OpenStax College Physics 2e – 31.5 Half-Life and Activity",u:"https://openstax.org/books/college-physics-2e/pages/31-5-half-life-and-activity"},
{t:"US EPA – Radioactive Decay",u:"https://www.epa.gov/radiation/radioactive-decay"},
{t:"Vikipedija – Radioaktyvumas",u:"https://lt.wikipedia.org/wiki/Radioaktyvumas"},
{t:"Wikipedia – Radiocarbon dating",u:"https://en.wikipedia.org/wiki/Radiocarbon_dating"},
{t:"Wikipedia – Decay chain",u:"https://en.wikipedia.org/wiki/Decay_chain"},
{t:"Wikipedia – Radioactive displacement law of Fajans and Soddy",u:"https://en.wikipedia.org/wiki/Radioactive_displacement_law_of_Fajans_and_Soddy"}]
};
