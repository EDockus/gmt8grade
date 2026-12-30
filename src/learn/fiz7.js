LEARN["fiz7"]={
cards:[
{k:"hook",e:"🛰️",t:"Kaip prarasti kosminį zondą be jokio gedimo?",x:"1999 m. NASA zondas „Mars Climate Orbiter“ nuskrido iki Marso – ir dingo, nors niekas nesulūžo. Klaida slypėjo skaičiuose. Kokia?"},
{k:"guess",q:"Dviratis lekia 10 m/s, paspirtukas – 25 km/h. Kuris greitesnis?",opts:["Dviratis","Paspirtukas","Vienodai"],a:0,x:"10 m/s = 36 km/h. Lyginti galima tik skaičius su <b>vienodais vienetais</b>."},
{k:"idea",e:"🌍",t:"SI – vieni vienetai visam pasauliui",big:"m, kg, s, A, K, mol, cd",x:"Septyni <b>pagrindiniai</b> vienetai. Iš jų sudaromi visi kiti."},
{k:"parts",t:"Ką matuoja pagrindiniai vienetai?",items:[
 {e:"📏",h:"metras (m)",x:"Ilgis. Liniuotė, ruletė."},
 {e:"⚖️",h:"kilogramas (kg)",x:"Masė. Svarstyklės."},
 {e:"⏱️",h:"sekundė (s)",x:"Laikas. Laikrodis."},
 {e:"🔌",h:"amperas (A)",x:"Elektros srovės stipris. Ampermetras."},
 {e:"🌡️",h:"kelvinas (K)",x:"Temperatūra. Termometras. T = t(°C) + 273,15."},
 {e:"💡",h:"mol ir cd",x:"Molis – medžiagos kiekis, kandela – šviesos stipris."}]},
{k:"memo",t:"Septynetas vienu sakiniu",x:"<b>M</b>ano <b>K</b>atė <b>S</b>lapta <b>A</b>tneša <b>K</b>ambarin <b>M</b>ažą <b>K</b>ąsnelį: m, kg, s, A, K, mol, cd."},
{k:"analogy",e:"🧱",t:"Pagrindiniai vienetai – kaip LEGO kaladėlės",x:"Daugindamas ir dalydamas iš jų sustatai <b>išvestinius</b> vienetus. Plotas = ilgis · ilgis → <b>m²</b>. Greitis = kelias / laikas → <b>m/s</b>."},
{k:"parts",t:"Perskaityk vienetą kaip formulę",items:[
 {e:"🏃",h:"m/s",x:"Metras per sekundę: kiek metrų nueini per 1 s."},
 {e:"⬜",h:"m²",x:"Kvadratinis metras: kvadrato 1 m × 1 m plotas."},
 {e:"📦",h:"m³",x:"Kubinis metras: 1 m kraštinės kubo tūris."},
 {e:"🚀",h:"m/s²",x:"Metras per sekundę kvadratu: kiek pakinta greitis per 1 s."}]},
{k:"bins",q:"Tai pagrindinis ar išvestinis SI vienetas?",bins:["Pagrindinis","Išvestinis"],items:[["kg",0],["m/s",1],["s",0],["m²",1],["K",0],["m³",1]],why:"Išvestinis sudarytas iš pagrindinių dauginant ar dalijant."},
{k:"steps",t:"Kambarys 5 m × 4 m. Dėžė 2 m × 3 m × 1 m. Rask plotą ir tūrį.",steps:[
 "Plotas: <b>S = a·b</b> = 5·4 = <b>20 m²</b>.",
 "Tūris: <b>V = a·b·c</b> = 2·3·1 = <b>6 m³</b>."],a:"Vienetai dauginasi kartu su skaičiais: m·m = m², m·m·m = m³."},
{k:"num",q:"Akvariumo matmenys 2 m × 0,5 m × 1 m. Koks jo tūris?",num:1,tol:0.01,unit:"m³",why:"V = 2·0,5·1 = 1 m³."},
{k:"idea",e:"🥤",t:"Litras – patogus, bet ne SI",big:"1 L = 1 dm³",x:"SI tūrio vienetas – m³. Litras – <b>nesisteminis</b> (kaip minutė, valanda, tona). 1 m³ = 1000 L, 1 mL = 1 cm³."},
{k:"flow",t:"Akmens tūris be formulės",steps:[{e:"🧪",x:"Menzūroje 50 mL vandens"},{e:"🪨",x:"Panardini akmenį"},{e:"📈",x:"Lygis pakyla iki 70 mL"},{e:"✅",x:"Tūris: 20 mL = 20 cm³"}],x:"Formulė – taisyklingiems kūnams, matavimo cilindras (menzūra) – skysčiams ir netaisyklingiems."},
{k:"pick",q:"Kaip išmatuoti netaisyklingos formos rakto tūrį?",opts:["Panardinsiu į menzūrą su vandeniu","Pagal formulę V = a·b·c","Pasversiu svarstyklėmis"],why:"Raktas netaisyklingos formos: jo tūris – kiek pakyla vandens lygis."},
{k:"idea",e:"🏃",t:"Greitis – kelias per laiko vienetą",big:"v = s / t",x:"100 m per 20 s: v = 100 / 20 = <b>5 m/s</b>. Tai <b>vidutinis</b> greitis: visas kelias / visas laikas. Spidometras rodo <b>momentinį</b> – šios akimirkos."},
{k:"num",q:"Paspirtuku 240 m nuvažiavai per 30 s. Koks vidutinis greitis?",num:8,tol:0.01,unit:"m/s",why:"v = 240 / 30 = 8 m/s."},
{k:"pick",q:"Ką rodo automobilio spidometras?",opts:["Momentinį greitį","Vidutinį kelionės greitį","Pagreitį"],why:"Greitį būtent šią akimirką."},
{k:"steps",t:"Automobilis važiuoja 72 km/h. Kiek tai m/s?",steps:[
 "1 km = 1000 m, 1 h = 3600 s.",
 "Todėl 1 km/h = 1000 m / 3600 s – 3,6 karto mažiau nei 1 m/s.",
 "72 : 3,6 = <b>20 m/s</b>."],a:"Į m/s – dalyk iš 3,6. Į km/h – daugink iš 3,6."},
{k:"num",q:"Dviratininkas važiuoja 10 m/s. Kiek tai km/h?",num:36,tol:0.01,unit:"km/h",why:"10 · 3,6 = 36 km/h."},
{k:"num",q:"Autobusas važiuoja 54 km/h. Kiek tai m/s?",num:15,tol:0.01,unit:"m/s",why:"54 : 3,6 = 15 m/s."},
{k:"idea",e:"🚀",t:"Pagreitis – kaip sparčiai kinta greitis",big:"a = (v − v₀) / t",x:"Nuo 0 iki 20 m/s per 5 s: a = 20 / 5 = <b>4 m/s²</b> – kas sekundę greitis padidėja 4 m/s. Matuojamas akselerometru. Greitis ir pagreitis – vektoriai."},
{k:"num",q:"Motoroleris per 4 s įsibėgėja nuo 2 m/s iki 10 m/s. Koks jo pagreitis?",num:2,tol:0.01,unit:"m/s²",why:"a = (10 − 2) / 4 = 2 m/s²."},
{k:"parts",t:"Priešdėliai: kartotiniai (didesni) ir daliniai (mažesni) vienetai",items:[
 {e:"🏔️",h:"mega- (M)",x:"Milijonas kartų daugiau."},
 {e:"🛣️",h:"kilo- (k)",x:"×1000: 1 km = 1000 m."},
 {e:"🥛",h:"deci- (d)",x:"×0,1 – dešimtoji dalis."},
 {e:"📏",h:"centi- (c)",x:"×0,01 – šimtoji dalis."},
 {e:"🐜",h:"mili- (m)",x:"×0,001 – tūkstantoji dalis."},
 {e:"🦠",h:"mikro- (μ)",x:"Milijonoji dalis."}]},
{k:"fill",q:"Priešdėlis „mili-“ reiškia ___ dalį.",opts:["tūkstantąją","šimtąją","dešimtąją","milijonąją"],why:"1 mm = 0,001 m."},
{k:"parts",t:"Išvestiniai vienetai su pavardėmis",items:[
 {e:"💪",h:"niutonas (N)",x:"Jėga. N = kg·m/s²."},
 {e:"🔋",h:"džaulis (J)",x:"Darbas ir energija. J = N·m."},
 {e:"⚡",h:"vatas (W)",x:"Galia: darbas per sekundę. W = J/s."},
 {e:"🎸",h:"hercas (Hz)",x:"Dažnis: svyravimai per sekundę. Hz = 1/s."}]},
{k:"num",q:"Lauke 27 °C. Kiek tai kelvinų? Suapvalink iki sveikojo.",num:300,tol:0.2,unit:"K",why:"T = 27 + 273,15 ≈ 300 K."},
{k:"guess",q:"Kodėl 1999 m. dingo NASA Marso zondas?",opts:["Baigėsi kuras","Komandos naudojo skirtingus vienetus","Pataikė meteoritas"],a:1,x:"Viena programa skaičiavo angliškais svarais, kita laukė niutonų. Zondas priartėjo per arti Marso ir sudegė. Todėl <b>visada rašyk vienetą</b>."}
],
videos:[
{id:"vmCOX9S7ISE",t:"Judėjimas ir greitis  | 8 klasė (Fizika)",lang:"lt",min:3,why:"kas yra greitis ir kaip jis apskaičiuojamas"},
{id:"YEKeXpI1UEg",t:"Pagreitis (8 klasė, teorija ir pavyzdys)",lang:"lt",min:9,why:"pagreičio formulė ir išspręstas uždavinys"},
{id:"4DXFurrTM_g",t:"The Mars Metric Mistake",lang:"en",min:2,why:"kaip dėl supainiotų vienetų buvo prarastas Marso zondas"}
],
sources:[
{t:"NIST – SI Units",u:"https://www.nist.gov/pml/owm/metric-si/si-units"},
{t:"Vikipedija – SI (sistema)",u:"https://lt.wikipedia.org/wiki/Tarptautinė_matavimo_vienetų_sistema"},
{t:"NIST – Metric (SI) Prefixes",u:"https://www.nist.gov/pml/owm/metric-si-prefixes"},
{t:"NIST – SI Units: Volume",u:"https://www.nist.gov/pml/owm/si-units-volume"},
{t:"NIST – SI Units: Temperature",u:"https://www.nist.gov/pml/owm/si-units-temperature"},
{t:"Wikipedia – Litre",u:"https://en.wikipedia.org/wiki/Litre"},
{t:"NASA Science – Mars Climate Orbiter",u:"https://science.nasa.gov/mission/mars-climate-orbiter/"},
{t:"Wikipedia – Mars Climate Orbiter",u:"https://en.wikipedia.org/wiki/Mars_Climate_Orbiter"},
{t:"Wikipedia – SI derived unit",u:"https://en.wikipedia.org/wiki/SI_derived_unit"},
{t:"Vikipedija – Pagreitis",u:"https://lt.wikipedia.org/wiki/Pagreitis"},
{t:"OpenStax Physics – Speed and Velocity",u:"https://openstax.org/books/physics/pages/2-2-speed-and-velocity"}
]
};
