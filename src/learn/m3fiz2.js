LEARN["m3fiz2"]={
cards:[
{k:"hook",e:"🌴",t:"Kam uždavinyje palmės ir bananai?",x:"Turistas eina 2 km iki viešbučio 6 km/h greičiu. Šalia – palmė, kuprinėje – bananai, lauke karšta. Kiek laiko jis eis?"},
{k:"guess",q:"Kurių duomenų reikia ėjimo laikui rasti?",opts:["Visų – kuo daugiau, tuo geriau","Tik kelio ir greičio","Tik greičio"],a:1,x:"t = s/v. Palmė, bananai ir temperatūra laiko nekeičia – tai <b>nereikalingi duomenys</b>."},
{k:"analogy",e:"🎮",t:"Algoritmas – kaip žaidimo „walkthrough“",x:"Tiksli veiksmų seka: darai žingsnius iš eilės ir pasieki rezultatą, nieko nepraleisdamas."},
{k:"vs",t:"Dvi uždavinių rūšys",cols:[
 {e:"🔢",h:"Kiekybinis",items:["Klausimas „kiek?“","Ieškoma skaitinės vertės","Formulės ir skaičiavimai"]},
 {e:"💭",h:"Kokybinis",items:["„Koks? Kaip? Kodėl?“","Aiškinamas reiškinys","Logika, grafikas arba bandymas"]}]},
{k:"bins",q:"Šis uždavinys kiekybinis ar kokybinis?",bins:["Kiekybinis","Kokybinis"],items:[["Kodėl ant ledo slidu?",1],["Kiek metrų nušliauš sraigė?",0],["Kaip kinta kylančio kamuolio greitis?",1],["Per kiek laiko nubėgs gepardas?",0],["Kodėl laivas neskęsta?",1],["Kiek kilogramų sveria kamuoliukas?",0]]},
{k:"flow",t:"Keturi kiekybinio uždavinio blokai",steps:[{e:"📋",x:"Duota"},{e:"🎯",x:"Rasti"},{e:"🧮",x:"Sprendimas"},{e:"✅",x:"Atsakymas"}]},
{k:"parts",t:"Kas rašoma kiekviename bloke?",items:[
 {e:"📋",h:"Duota",x:"Simboliai, vertės, vienetai – iškart SI. Ko trūksta, rask lentelėse."},
 {e:"🎯",h:"Rasti",x:"Ieškomo dydžio simbolis ir norimas vienetas."},
 {e:"🧮",h:"Sprendimas",x:"Formulė → išsireikšk → patikrink vienetus → skaičiuok → įvertink."},
 {e:"✅",h:"Atsakymas",x:"Patogiais vienetais arba standartine išraiška – be krūvos nulių."}]},
{k:"sort",q:"Sudėk „Sprendimo“ bloko žingsnius nuo pirmo iki paskutinio",items:["Užrašyk formulę","Išsireikšk ieškomą dydį","Patikrink vienetus","Įrašyk skaičius ir apskaičiuok","Įvertink rezultatą"]},
{k:"idea",e:"🔌",t:"Kodėl viską versti į SI?",x:"Formulės veikia tik su suderintais vienetais. Kelias kilometrais, o laikas sekundėmis? Rezultatas bus beprasmis."},
{k:"steps",t:"Turistas eina 2 km greičiu 6 km/h. Kiek laiko užtruks?",steps:[
 "<b>Duota:</b> s = 2 km = 2000 m; v = 6 km/h ≈ 1,7 m/s. <b>Rasti:</b> t.",
 "Iš v = s/t išsireiškiame: <b>t = s/v</b>.",
 "Vienetai: m : (m/s) = s – tinka.",
 "t = 2000 / 1,7 ≈ 1176 s ≈ <b>20 min</b>.",
 "Sveikas protas: 2 km per 20 min – tikėtina."],a:"Ats.: apie 20 min."},
{k:"num",q:"Riedlentininkas važiuoja pastoviu 4 m/s greičiu. Kiek metrų nuvažiuos per 30 s?",num:120,tol:0.1,unit:"m",why:"s = v·t = 4 · 30 = 120 m."},
{k:"idea",e:"🔍",t:"Vienetų patikrinimas – klaidų detektorius",x:"Vietoj skaičių įrašyk vienetus ir suprastink. Ieškai kelio, o gavai sekundes? Formulė išvesta klaidingai."},
{k:"pick",q:"Kelias s matuojamas metrais, greitis v – m/s. Kuri formulė duoda laiką sekundėmis?",opts:["t = s / v","t = v / s","t = s·v"],why:"Vienetai: m : (m/s) = s."},
{k:"bins",q:"Gavai tokį uždavinio atsakymą. Ar jis tikėtinas?",bins:["Tikėtinas","Ieškok klaidos"],items:[["Žmogaus masė – 5 g",1],["Kelias į mokyklą – 15 min",0],["Katės masė – 5 t",1],["Autobuso greitis – 60 km/h",0],["Kelias į mokyklą – 1 s",1],["Dviratininko greitis – 20 km/h",0]]},
{k:"steps",t:"150 g medinis žaisliukas užima 300 cm³. Koks medienos tankis?",steps:[
 "<b>Duota:</b> m = 150 g; V = 300 cm³. <b>Rasti:</b> ρ.",
 "ρ = m/V = 150 / 300 = <b>0,5 g/cm³</b> = 500 kg/m³.",
 "Sveikas protas: mažiau nei vandens – medis plūduriuoja."],a:"Ats.: 0,5 g/cm³."},
{k:"num",q:"Plieninio rutulio tankis 7800 kg/m³, tūris 0,05 m³. Kokia jo masė?",num:390,tol:0.5,unit:"kg",why:"m = ρ·V = 7800 · 0,05 = 390 kg."},
{k:"num",q:"Auksinės apyrankės masė 48,25 g, aukso tankis 19,3 g/cm³. Koks apyrankės tūris?",num:2.5,tol:0.01,unit:"cm³",why:"V = m/ρ = 48,25 / 19,3 = 2,5 cm³."},
{k:"vs",t:"Masė ir svoris – ne tas pats",cols:[
 {e:"⚖️",h:"Masė m",items:["Medžiagos kiekis","Matuojama kilogramais","Mėnulyje nepakinta"]},
 {e:"🏋️",h:"Svoris P",items:["Jėga: P = m·g","Matuojamas niutonais","Mėnulyje apie 6 kartus mažesnis"]}]},
{k:"steps",t:"Šuniuko svoris 50 N (g ≈ 10 m/s²). Kokia jo masė?",steps:[
 "<b>Duota:</b> P = 50 N; g = 10 m/s². <b>Rasti:</b> m.",
 "Iš P = m·g: m = P/g = 50 / 10 = <b>5 kg</b>.",
 "Mėnulyje (g = 1,6 m/s²) masė ta pati, o svoris – tik 5 · 1,6 = 8 N."],a:"Ats.: 5 kg – ir Žemėje, ir Mėnulyje."},
{k:"num",q:"50 kg masės žmogus Marse sveria 184,5 N. Koks laisvojo kritimo pagreitis Marse?",num:3.69,tol:0.015,unit:"m/s²",why:"g = P/m = 184,5 / 50 = 3,69 m/s²."},
{k:"steps",t:"Aliuminio (2,7 g/cm³) detalės svoris 6 N, tūris 300 cm³. Ar ji tuščiavidurė?",steps:[
 "m = P/g = 6 / 10 = 0,6 kg = 600 g.",
 "ρ = m/V = 600 / 300 = <b>2 g/cm³</b>.",
 "2 < 2,7 – pilnavidurei per mažai."],a:"Ats.: taip, viduje yra tuštuma."},
{k:"pick",q:"Autobusas per 2 h nuvažiavo 220 km. Leistinas greitis 90 km/h, vairuotojui 45 metai. Ar vairuotojas viršijo greitį?",opts:["Taip – važiavo 110 km/h","Ne – važiavo 45 km/h","Ne – važiavo 90 km/h"],why:"v = 220 / 2 = 110 km/h. Vairuotojo amžius – nereikalingas duomuo."},
{k:"tf",q:"Nugabenus kūną į Mėnulį, jo masė sumažėja 6 kartus.",a:false,why:"Masė nekinta. Mažėja tik svoris – Mėnulyje mažesnis g."},
{k:"fill",q:"Uždavinys „Kodėl ant ledo slidu?“ yra ___ .",opts:["kokybinis","kiekybinis","algoritminis"],why:"Reikia aiškinti, o ne skaičiuoti."},
{k:"memo",t:"D–R–S–A",x:"Duota → Rasti → Sprendimas → Atsakymas: „Dėdė Rytą Skuta Agurkus“."},
{k:"pick",q:"Skaičiuoji, per kiek laiko turistas nueis 2 km. Sąlygoje minimas ir palmės aukštis. Kas jis?",opts:["Nereikalingas duomuo","Duomuo keliui rasti","Duomuo greičiui rasti"],why:"Laikui užtenka kelio ir greičio."}
],
videos:[
{id:"vmCOX9S7ISE",t:"Judėjimas ir greitis  | 8 klasė (Fizika)",lang:"lt",min:3,why:"greitis, kelias ir laikas – formulė, su kuria sprendžiami šie uždaviniai"},
{id:"r_nJ91vVAvU",t:"KAS YRA TANKIS? | 8 klasė (Fizika)",lang:"lt",min:3,why:"kas yra tankis ir kaip jis siejasi su mase ir tūriu"},
{id:"bbbHDdm71wU",t:"How To Do Any GCSE Physics Calculation - Exam Pro Tip",lang:"en",min:6,why:"kaip žingsnis po žingsnio užrašyti fizikos uždavinio sprendimą"}
],
sources:[
{t:"OpenStax College Physics – Problem-Solving Basics",u:"https://openstax.org/books/college-physics-2e/pages/2-6-problem-solving-basics-for-one-dimensional-kinematics"},
{t:"OpenStax College Physics – Physical Quantities and Units",u:"https://openstax.org/books/college-physics-2e/pages/1-2-physical-quantities-and-units"},
{t:"Vikipedija – Algoritmas",u:"https://lt.wikipedia.org/wiki/Algoritmas"},
{t:"Wikipedia – Mass versus weight",u:"https://en.wikipedia.org/wiki/Mass_versus_weight"},
{t:"NASA – Moon Fact Sheet",u:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"},
{t:"NASA – Mars Fact Sheet",u:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html"},
{t:"Wikipedia – Density",u:"https://en.wikipedia.org/wiki/Density"}
]
};
