LEARN["m2fiz7"]={
cards:[
{k:"hook",e:"🏗️",t:"Kaip viena ranka pakelti tai, kas sveria daugiau už tave?",x:"Rampa, svertas ir skridiniai leidžia sunkius daiktus kelti maža jėga. Bet už tai visada kažkuo <b>sumoki</b>. Kuo?"},
{k:"guess",q:"Dėžę užtempi šiurkščia rampa. Kiek darbo atlieki, palyginti su kėlimu tiesiai aukštyn?",opts:["Mažiau","Lygiai tiek pat","Daugiau"],a:2,x:"Jėgos reikia mažiau, bet kelias ilgesnis, o trintis dar prideda. Visas darbas išeina <b>didesnis</b> už naudingąjį."},
{k:"flow",t:"Laboratorinio darbo aprašas",steps:[{e:"🎯",x:"Tikslas: ką tiriame"},{e:"🤔",x:"Hipotezė: ko tikimės"},{e:"🧰",x:"Priemonės"},{e:"👣",x:"Darbo eiga"},{e:"📊",x:"Rezultatų lentelė ir skaičiavimai"},{e:"✅",x:"Išvados"}],x:"Išvadose – ar hipotezė pasitvirtino ir iš kur paklaidos."},
{k:"pick",q:"Kas rašoma laboratorinio darbo išvadose?",opts:["Ar hipotezė pasitvirtino ir kodėl","Kokių priemonių prireiks bandymui","Spėjimas, koks bus rezultatas"],why:"Išvados susieja rezultatus su tikslu ir hipoteze."},
{k:"vs",t:"1 bandymas: nuožulnioji plokštuma",cols:[
 {e:"⬆️",h:"Naudingasis darbas Aₙ",items:["Aₙ = P·h","svoris × aukštis","lyg keltum tiesiai aukštyn"]},
 {e:"↗️",h:"Visas darbas Aᵥ",items:["Aᵥ = F·l","dinamometro jėga × plokštumos ilgis","traukiant plokštuma"]}]},
{k:"steps",t:"0,5 kg detalė 0,5 m ilgio plokštuma užtraukiama į 0,2 m aukštį. Dinamometras rodo 2,5 N. Koks naudingumo koeficientas? (g ≈ 10 m/s²)",steps:[
 "Svoris: P = m·g = 0,5 · 10 = <b>5 N</b>.",
 "Naudingasis darbas: Aₙ = P·h = 5 · 0,2 = <b>1 J</b>.",
 "Visas darbas: Aᵥ = F·l = 2,5 · 0,5 = <b>1,25 J</b>.",
 "η = Aₙ / Aᵥ = 1 / 1,25 = 0,8."],a:"η = 0,8 = 80 %."},
{k:"num",q:"4 N sverianti detalė užtraukiama 1 m ilgio plokštuma į 0,3 m aukštį, veikiant 2 N jėga. Koks naudingumo koeficientas (procentais)?",num:60,tol:0.5,unit:"%",why:"Aₙ = 4 · 0,3 = 1,2 J. Aᵥ = 2 · 1 = 2 J. η = 1,2 / 2 = 0,6 = 60 %."},
{k:"pick",q:"Detalę trauki nuožulniąja plokštuma aukštyn. Kodėl visas darbas didesnis už naudingąjį?",opts:["Dėl trinties tarp detalės ir plokštumos","Dėl per trumpos plokštumos","Dėl per lengvos detalės"],why:"Detalė trinasi į plokštumą. Dar prisideda matavimo paklaidos."},
{k:"analogy",e:"🚵",t:"Rampa – kaip kelias į kalną",x:"Stačiu takeliu užlipsi greitai, bet kojos „dega“. Vingiuotu keliu lengviau, tik ilgiau. Bandyme taip pat: <b>statesnė plokštuma – didesnė jėga</b>."},
{k:"fill",q:"Kuo nuožulnioji plokštuma statesnė, tuo ___ jėgos reikia detalei užtraukti.",opts:["didesnės","mažesnės","tokios pat"],why:"Statesnė plokštuma – mažiau laimima jėgos."},
{k:"idea",e:"🚪",t:"2 bandymas: svertas ir jėgos momentas",big:"M = F·l",x:"Jėga × petys (atstumas iki ašies), vienetas <b>N·m</b>. Rodo, kaip stipriai jėga suka. Duris stumti prie vyrių sunku – petys mažas."},
{k:"num",q:"2 N svarelis kabo 0,3 m atstumu nuo sverto ašies. Koks jo jėgos momentas?",num:0.6,tol:0.01,unit:"N·m",why:"M = F·l = 2 · 0,3 = 0,6 N·m."},
{k:"memo",t:"Momentų taisyklė bandyme",x:"Pusiausvyra, kai momentas prieš laikrodžio rodyklę = momentui pagal ją. Bandyme: <b>svareliai × padalos</b> kairėje = dešinėje. Keli kabliukai vienoje pusėje? Sandaugas <b>sudėk</b>."},
{k:"steps",t:"Kairėje ant 4-os padalos kabo 3 svareliai. Ant kurios padalos dešinėje pakabinti 2 svarelius?",steps:[
 "Kairė pusė: 3 · 4 = <b>12</b>.",
 "Dešinė turi duoti tiek pat: 2 · x = 12.",
 "x = 12 / 2 = <b>6</b>."],a:"Ant šeštos padalos."},
{k:"num",q:"Sverto kairėje: 2 vienodi svareliai ant 3-ios padalos ir 1 ant 6-os. Ant kelintos padalos dešinėje pakabinti 4 tokius svarelius, kad būtų pusiausvyra?",num:3,tol:0.01,unit:"padala",why:"Kairė: 2·3 + 1·6 = 12. Dešinė: 4 · x = 12, x = 3."},
{k:"parts",t:"3 bandymas: skridiniai",items:[
 {e:"📌",h:"Nekilnojamasis",x:"Ašis pritvirtinta. Jėgos nelaimi – tik pakeičia jos kryptį."},
 {e:"⬆️",h:"Kilnojamasis",x:"Kyla su kroviniu. Svoris dalijasi dviem virvės šakoms – jėga perpus mažesnė."},
 {e:"🧵",h:"Kaina",x:"Virvės ištrauki dvigubai daugiau, nei pakyla krovinys. Čia ir „pralaimi kelio“."}]},
{k:"bars",t:"4 N krovinys: ką rodo dinamometras?",u:"N",rows:[{l:"Be skridinių",v:4},{l:"Nekilnojamasis",v:4},{l:"1 kilnojamasis",v:2},{l:"2 kilnojamieji",v:1}],x:"Idealiu atveju, be trinties. Mažesnė jėga – daugiau virvės."},
{k:"num",q:"6 N krovinį keli vienu kilnojamuoju skridiniu (be trinties). Kokią jėgą rodys dinamometras?",num:3,tol:0.05,unit:"N",why:"Kilnojamasis skridinys jėgą sumažina perpus: 6 / 2 = 3 N."},
{k:"pick",q:"Vienu kilnojamuoju skridiniu krovinį pakėlei 1 m. Kiek virvės ištraukei?",opts:["2 m","1 m","0,5 m"],why:"Jėgos laimi 2 kartus – kelio pralaimi 2 kartus."},
{k:"bins",q:"Ar taip keliant krovinį laimima jėgos?",bins:["Jėgos laimima","Jėgos nelaimima"],items:[["Kilnojamuoju skridiniu",0],["Nekilnojamuoju skridiniu",1],["Nuolaidžia rampa",0],["Rankomis tiesiai aukštyn",1],["Svertu, spaudžiant ilgąjį petį",0]],why:"Nekilnojamasis skridinys tik keičia jėgos kryptį."},
{k:"idea",e:"🔥",t:"Kodėl η visada mažesnis už 1?",big:"η < 100 %",x:"Dalis darbo eina <b>trinčiai</b> įveikti ir pačiam mechanizmui (skridiniui, virvei, svertui) kelti."},
{k:"pick",q:"Bandyme gavai Aₙ = 2 J, o Aᵥ = 1,8 J. Ką tai reiškia?",opts:["Suklydai matuodamas arba skaičiuodamas","Mechanizmas labai geras","Bandyme nebuvo trinties"],why:"Naudingasis darbas negali viršyti viso – η būtų didesnis už 1."},
{k:"sort",q:"Sudėk laboratorinio darbo aprašo dalis nuo pirmos iki paskutinės",items:["Tikslas","Hipotezė","Priemonės","Darbo eiga","Rezultatai ir skaičiavimai","Išvados"]},
{k:"memo",t:"Visa pamoka viena eilute",x:"Kiek kartų <b>laimi jėgos</b> – tiek kartų <b>pralaimi kelio</b>. Darbo nelaimi niekada, o dėl trinties dar prarandi."},
{k:"pick",q:"Kuo „sumoki“, kai krovinį keli skridiniais mažesne jėga?",opts:["Ilgesniu keliu – trauki daug virvės","Niekuo, tai grynas laimėjimas","Didesniu krovinio svoriu"],why:"Maža jėga, ilgas kelias – darbas nesumažėja."}
],
videos:[
{id:"p7QS4cz-Avs",t:"GCSE Physics - How Moments Work - Spanners and Seesaws",lang:"en",min:6,why:"Jėgos momentas ir momentų pusiausvyra ant sūpynių"},
{id:"pxD3SHMp9Es",t:"Simple Machines – Pulleys",lang:"en",min:2,why:"Nekilnojamasis, kilnojamasis ir sudėtinis skridinys animacijoje"}
],
sources:[
{t:"OpenStax Physics – 9.3 Simple Machines",u:"https://openstax.org/books/physics/pages/9-3-simple-machines"},
{t:"OpenStax College Physics – 9.2 The Second Condition for Equilibrium",u:"https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium"},
{t:"Vikipedija – Skridinys",u:"https://lt.wikipedia.org/wiki/Skridinys"},
{t:"Vikipedija – Naudingumo koeficientas",u:"https://lt.wikipedia.org/wiki/Naudingumo_koeficientas"},
{t:"Wikipedia – Inclined plane",u:"https://en.wikipedia.org/wiki/Inclined_plane"},
{t:"Wikipedia – Pulley",u:"https://en.wikipedia.org/wiki/Pulley"}
]
};
