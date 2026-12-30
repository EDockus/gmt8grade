LEARN["m3fiz1"]={
cards:[
{k:"hook",e:"🚀",t:"Kaip NASA prarado zondą dėl vienetų?",x:"1999 m. zondas „Mars Climate Orbiter“ dingo prie Marso: viena programa skaičiavo angliškais vienetais, kita – metriniais."},
{k:"guess",q:"Kas greitesnis: dronas (20 m/s) ar mopedas (60 km/h)?",opts:["Dronas","Mopedas","Vienodai"],a:0,x:"20 m/s = 72 km/h. Lyginti skaičius galima tik tada, kai <b>vienetai vienodi</b>."},
{k:"idea",e:"🧮",t:"Formulė – sutrumpintai užrašytas gamtos dėsnis",big:"v = s / t",x:"Simboliams galioja matematikos taisyklės, todėl gali <b>išsireikšti</b> bet kurį dydį – palikti jį vieną kairėje lygybės pusėje."},
{k:"memo",t:"Trikampio triukas",x:"Viršuje <b>s</b>, apačioje <b>v</b> ir <b>t</b>. Uždenk, ko ieškai: uždengei s – lieka v·t, uždengei t – lieka s/v."},
{k:"pick",q:"Iš formulės ρ = m / V išreikšk tūrį V.",opts:["V = m / ρ","V = ρ / m","V = m·ρ"],why:"Trikampis tinka ir čia: viršuje m, apačioje ρ ir V."},
{k:"parts",t:"Mechanikos formulės: pirmas šešetas",items:[
 {e:"🏃",h:"Greitis",x:"v = s/t"},
 {e:"🧱",h:"Tankis ir tūris",x:"ρ = m/V; gretasienio V = a·b·c"},
 {e:"💪",h:"Jėga",x:"F = m·a"},
 {e:"🍎",h:"Sunkis ir svoris",x:"Fₛ = P = m·g"},
 {e:"🛠️",h:"Darbas",x:"A = F·s"},
 {e:"⚡",h:"Galia",x:"N = A/t"}]},
{k:"parts",t:"Mechanikos formulės: antras šešetas",items:[
 {e:"🚪",h:"Jėgos momentas",x:"M = F·l"},
 {e:"🎢",h:"Kinetinė ir potencinė energija",x:"Eₖ = m·v²/2; Eₚ = m·g·h"},
 {e:"🛷",h:"Trinties jėga",x:"F = μ·N"},
 {e:"🪀",h:"Tamprumo jėga",x:"F = k·x"},
 {e:"📊",h:"Naudingumo koeficientas",x:"η = Aₙ/Aᵥ"},
 {e:"✨",h:"Einšteino formulė",x:"E = m·c²"}]},
{k:"parts",t:"Maži ženklai prie simbolių",items:[
 {e:"⬇️",h:"Indeksas",x:"Mažas ženklas apačioje, patikslina: v₁, CO₂."},
 {e:"✖️",h:"Koeficientas",x:"Daugiklis priekyje: 3a, 2H₂O."},
 {e:"⬆️",h:"Laipsnio rodiklis",x:"Mažas skaičius viršuje: m², 10³."},
 {e:"➡️",h:"Rodyklė viršuje",x:"Vektorius – dydis su kryptimi: greitis, jėga."}]},
{k:"bins",q:"Kas šiame užraše yra skaičius 2?",bins:["Indeksas","Koeficientas","Laipsnio rodiklis"],items:[["v₂",0],["2a",1],["m²",2],["t₂",0],["2F",1],["10²",2]]},
{k:"vs",t:"Du vienetų pasauliai",cols:[
 {e:"🌍",h:"Sisteminiai (SI)",items:["m, kg, s, K, A, mol, cd","Iš jų išvesti: N, J, W"]},
 {e:"🕰️",h:"Nesisteminiai",items:["h, min","L, ha, t"]}]},
{k:"vs",t:"Priešdėlis = dešimties laipsnis",cols:[
 {e:"🔼",h:"Kartotiniai (didesni)",items:["giga G = 10⁹","mega M = 10⁶","kilo k = 10³","hekto h = 10²"]},
 {e:"🔽",h:"Daliniai (mažesni)",items:["deci d = 10⁻¹","centi c = 10⁻²","mili m = 10⁻³","mikro μ = 10⁻⁶, nano n = 10⁻⁹"]}]},
{k:"bins",q:"Ar šis vienetas sisteminis (SI), ar nesisteminis?",bins:["Sisteminis (SI)","Nesisteminis"],items:[["Kilogramas",0],["Litras",1],["Sekundė",0],["Valanda",1],["Kelvinas",0],["Hektaras",1]]},
{k:"fill",q:"Megavatas yra ___ vienetas, nes jis didesnis už vatą.",opts:["kartotinis","dalinis","nesisteminis"],why:"mega = 10⁶. Daliniai – mažesni, pvz., milimetras."},
{k:"idea",e:"🔬",t:"Standartinė skaičiaus išraiška",big:"a · 10ⁿ, 1 ≤ a < 10",x:"100 000 m = 10⁵ m; 0,055 m = 5,5 · 10⁻² m."},
{k:"pick",q:"Kuris užrašas yra standartinė skaičiaus išraiška?",opts:["5,5 · 10⁻² m","55 · 10⁻³ m","0,55 · 10⁻¹ m"],why:"Standartinėje išraiškoje a · 10ⁿ daugiklis a: 1 ≤ a < 10. Tinka tik 5,5."},
{k:"flow",t:"Konvertavimo algoritmas",steps:[{e:"✍️",x:"Perrašyk skaičių"},{e:"🔁",x:"Priešdėlį keisk dešimties laipsniu"},{e:"✖️",x:"Sudaugink"},{e:"📐",x:"Užrašyk standartine išraiška"}],x:"100 km = 100 · 10³ m = 10⁵ m."},
{k:"steps",t:"Paversk: 55 mm = ? m; 100 m = ? km.",steps:[
 "mili = 10⁻³: 55 mm = 55 · 10⁻³ m.",
 "55 · 10⁻³ m = 0,055 m = <b>5,5 · 10⁻² m</b>.",
 "Į didesnį vienetą – atvirkščiai: 100 m = 100 · 10⁻³ km = <b>0,1 km</b>."],a:"55 mm = 0,055 m; 100 m = 0,1 km."},
{k:"num",q:"Paversk metrais: 350 mm = ? m",num:0.35,tol:0.001,unit:"m",why:"350 · 10⁻³ m = 0,35 m."},
{k:"guess",q:"Kiek kvadratinių metrų yra 1 km²?",opts:["1000","10 000","1 000 000"],a:2,x:"Priešdėlis keliamas laipsniu kartu su vienetu: 1 km² = (10³ m)² = 10⁶ m², 1 m³ = (10 dm)³ = 1000 dm³."},
{k:"num",q:"Paversk: 3 m² = ? dm²",num:300,tol:0.1,unit:"dm²",why:"1 m² = (10 dm)² = 100 dm². 3 · 100 = 300."},
{k:"parts",t:"Keturi tilteliai tarp vienetų",items:[
 {e:"🥛",h:"Litrai",x:"1 L = 1 dm³ = 1000 cm³ = 0,001 m³. 1 mL = 1 cm³."},
 {e:"🌾",h:"Arai ir hektarai",x:"1 a = 100 m². 1 ha = 100 a = 10 000 m²."},
 {e:"🧱",h:"Tankis",x:"1 g/cm³ = 1 g/mL = 1000 kg/m³."},
 {e:"🌡️",h:"Temperatūra",x:"T(K) = t(°C) + 273. 0 K = −273 °C – absoliutusis nulis."}]},
{k:"steps",t:"Paversk 72 km/h į m/s.",steps:[
 "72 km/h = 72 · 1000 m / 3600 s = <b>20 m/s</b>.",
 "Trumpiau: <b>dalyk iš 3,6</b>. Atgal – <b>daugink</b>: 10 m/s = 36 km/h."],a:"72 km/h = 20 m/s."},
{k:"num",q:"Dviratininkas lekia 54 km/h greičiu. Kiek tai metrų per sekundę?",num:15,tol:0.01,unit:"m/s",why:"54 : 3,6 = 15 m/s."},
{k:"num",q:"Medžiagos tankis 1500 kg/m³. Kiek tai g/cm³?",num:1.5,tol:0.001,unit:"g/cm³",why:"1 g/cm³ = 1000 kg/m³, todėl 1500 : 1000 = 1,5."},
{k:"bins",q:"Ar ši lygybė teisinga, ar klaidinga?",bins:["Teisinga","Klaidinga"],items:[["20 °C = 293 K",0],["1 ha = 100 m²",1],["1 mL = 1 cm³",0],["1 km² = 1000 m²",1],["100 L = 0,1 m³",0],["mili = 10⁻²",1]],why:"1 ha = 10 000 m²; 1 km² = 10⁶ m²; mili = 10⁻³."},
{k:"tf",q:"20 m/s yra daugiau nei 60 km/h.",a:true,why:"20 m/s = 20 · 3,6 = 72 km/h, o tai daugiau nei 60 km/h."}
],
videos:[
{id:"NxwH2EfU6uk",t:"Skaičiaus standartinė išraiška",lang:"lt",min:6,why:"kaip labai didelius ir mažus skaičius užrašyti standartine išraiška"},
{id:"q5PptXscgh0",t:"Units of Speed | Worked Example on Speed | Middle School Science | Khan Academy",lang:"en",min:7,why:"greičio vienetai ir jų vertimas su pavyzdžiu"}
],
sources:[
{t:"Vikipedija – SI priešdėliai",u:"https://lt.wikipedia.org/wiki/SI_priešdėliai"},
{t:"NIST – Metric (SI) Prefixes",u:"https://www.nist.gov/pml/owm/metric-si-prefixes"},
{t:"BIPM – SI base units",u:"https://www.bipm.org/en/measurement-units/si-base-units"},
{t:"OpenStax College Physics – Physical Quantities and Units",u:"https://openstax.org/books/college-physics-2e/pages/1-2-physical-quantities-and-units"},
{t:"Vikipedija – Standartinė skaičiaus išraiška",u:"https://lt.wikipedia.org/wiki/Standartinė_skaičiaus_išraiška"},
{t:"Wikipedia – Metric prefix",u:"https://en.wikipedia.org/wiki/Metric_prefix"},
{t:"Vikipedija – Litras",u:"https://lt.wikipedia.org/wiki/Litras"},
{t:"Wikipedia – Litre",u:"https://en.wikipedia.org/wiki/Litre"},
{t:"Vikipedija – Hektaras",u:"https://lt.wikipedia.org/wiki/Hektaras"},
{t:"Wikipedia – Hectare",u:"https://en.wikipedia.org/wiki/Hectare"},
{t:"Wikipedia – Kelvin",u:"https://en.wikipedia.org/wiki/Kelvin"},
{t:"Wikipedia – Degree Celsius",u:"https://en.wikipedia.org/wiki/Degree_Celsius"},
{t:"Wikipedia – Density",u:"https://en.wikipedia.org/wiki/Density"},
{t:"NASA Science – Mars Climate Orbiter",u:"https://science.nasa.gov/mission/mars-climate-orbiter/"},
{t:"Wikipedia – Mars Climate Orbiter",u:"https://en.wikipedia.org/wiki/Mars_Climate_Orbiter"}
]
};
