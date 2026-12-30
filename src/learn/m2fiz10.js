LEARN["m2fiz10"]={
cards:[
{k:"hook",e:"🍩",t:"Ar daikto „centras“ gali būti skylėje?",x:"Spurgos masės centras yra ten, kur nėra nė trupinio. O batutas ir rašiklio spyruoklė paklūsta vienam trumpam dėsniui."},
{k:"guess",q:"Pakabinai prie spyruoklės 1 svarelį – ji pailgėjo 2 cm. Kiek ji pailgės su 3 tokiais svareliais?",opts:["6 cm","4 cm","8 cm"],a:0,x:"Jėga 3 kartus didesnė – pailgėjimas irgi. Tai <b>tiesioginis proporcingumas</b> – apie jį ir yra Huko dėsnis."},
{k:"idea",e:"🪀",t:"Huko dėsnis",big:"F = k·Δl",x:"Tamprumo jėga tiesiogiai proporcinga pailgėjimui. <b>k</b> – tamprumo (standumo) koeficientas, matuojamas <b>N/m</b>."},
{k:"parts",t:"Kas slepiasi po raidėmis?",items:[
 {e:"📏",h:"Δl = l − l₀",x:"Pailgėjimas: ilgis su kroviniu minus pradinis ilgis."},
 {e:"💪",h:"k = F / Δl",x:"Kuo didesnis, tuo spyruoklė standesnė. Priklauso nuo medžiagos, vielos storio, vijų skaičiaus, ilgio."},
 {e:"⚖️",h:"F = m·g",x:"Ramiai kabančio svarelio sunkio jėgą atsveria spyruoklės tamprumo jėga – jos lygios."}]},
{k:"pick",q:"Spyruoklės ilgis be krovinio – 10 cm, su svareliu – 14 cm. Koks jos pailgėjimas Δl?",opts:["4 cm","14 cm","24 cm"],why:"Δl = l − l₀ = 14 − 10 = 4 cm."},
{k:"flow",t:"Bandymas: kaip rasti k",steps:[{e:"📏",x:"Išmatuok pradinį ilgį l₀"},{e:"🏋️",x:"Pakabink žinomos masės svarelį"},{e:"📐",x:"Išmatuok naują ilgį l"},{e:"➖",x:"Δl = l − l₀"},{e:"🧮",x:"k = m·g / Δl"},{e:"🔁",x:"Kartok, imk vidurkį"}]},
{k:"steps",t:"Spyruoklė be krovinio yra 10 cm ilgio, pakabinus 2 N svarelį – 14 cm. Koks jos k?",steps:[
 "Δl = 14 − 10 = 4 cm.",
 "Paverčiam metrais: 4 cm = <b>0,04 m</b>.",
 "k = F / Δl = 2 / 0,04 = <b>50 N/m</b>."],a:"k = 50 N/m."},
{k:"memo",t:"Spąstai: centimetrai",x:"Δl į formulę – <b>tik metrais</b>: 4 cm = 0,04 m. Pamirši – k išeis 100 kartų per mažas."},
{k:"num",q:"Pakabinus 100 g svarelį (g ≈ 10 m/s²), spyruoklė pailgėjo nuo 8 cm iki 13 cm. Koks jos tamprumo koeficientas k?",num:20,tol:0.2,unit:"N/m",why:"F = 0,1 · 10 = 1 N. Δl = 5 cm = 0,05 m. k = 1 / 0,05 = 20 N/m."},
{k:"num",q:"Spyruoklės k = 100 N/m. Kiek metrų ji pailgės, pakabinus 5 N svarelį?",num:0.05,tol:0.001,unit:"m",why:"Δl = F / k = 5 / 100 = 0,05 m (5 cm)."},
{k:"bars",t:"Ta pati 3 N jėga – skirtingos spyruoklės",u:"cm",rows:[{l:"k = 30 N/m",v:10},{l:"k = 100 N/m",v:3},{l:"k = 300 N/m",v:1}],x:"Stulpeliai – pailgėjimas. Didesnis k – mažiau išsitempia."},
{k:"idea",e:"📈",t:"Grafikas F(Δl)",big:"tiesė per koordinačių pradžią",x:"Nėra jėgos – nėra pailgėjimo, todėl prasideda nuo nulio. Kuo tiesė <b>statesnė</b>, tuo <b>didesnis k</b>."},
{k:"pick",q:"Grafike F(Δl) jėga atidėta vertikalioje ašyje. Kurios spyruoklės tiesė statesnė?",opts:["Standesnės (didesnis k)","Minkštesnės (mažesnis k)","Visų vienoda"],why:"Standesnę spyruoklę tiek pat ištempti reikia didesnės jėgos."},
{k:"analogy",e:"🧦",t:"Elastingumo riba – kaip ištampyta kojinės guma",x:"Truputį patempi – grįžta: <b>tamprioji deformacija</b>. Pertempi – lieka ištįsusi. Peržengus elastingumo ribą grafikas nebėra tiesė, Huko dėsnis <b>nebegalioja</b>."},
{k:"tf",q:"Huko dėsnis galioja bet kokiai, net labai didelei deformacijai.",a:false,why:"Tik tampriosioms deformacijoms – kol neperžengta elastingumo riba."},
{k:"pick",q:"Nuo ko priklauso spyruoklės tamprumo koeficientas?",opts:["Nuo medžiagos, formos ir matmenų","Nuo pakabinto svarelio masės","Nuo to, kiek ji ištempta"],why:"k – pačios spyruoklės savybė: keičiant svarelį F ir Δl santykis nesikeičia."},
{k:"idea",e:"🎯",t:"Masės centras",x:"Taškas, kuriame <b>tarsi sutelkta visa kūno masė</b>. Sunkio jėga veikia taip, lyg būtų pridėta ten. Liniuotė ant piršto nenukrenta, kai pirštas – po jos masės centru."},
{k:"parts",t:"Kur yra vienalyčių figūrų masės centras?",items:[
 {e:"⚪",h:"Skritulys",x:"Centre."},
 {e:"▭",h:"Stačiakampis",x:"Įstrižainių susikirtimo taške."},
 {e:"🔺",h:"Trikampis",x:"Pusiaukraštinių susikirtimo taške."},
 {e:"🍩",h:"Žiedas",x:"Tuščiame viduryje – masės centras gali būti ne pačiame kūne!"}]},
{k:"bins",q:"Kur yra šio vienalyčio kūno masės centras?",bins:["Pačioje medžiagoje","Tuščioje vietoje"],items:[["Plyta",0],["Žiedas",1],["Pilnaviduris rutulys",0],["Tuščiaviduris kamuolys",1],["Medinis kubas",0],["Gimnastikos lankas",1]],why:"Vienalyčių taisyklingų kūnų masės centras – geometriniame centre, net jei ten tuščia."},
{k:"flow",t:"Netaisyklingos figūros masės centras",steps:[{e:"📌",x:"Pakabink už vieno taško"},{e:"🧵",x:"Ten pat pakabink svambalą"},{e:"✏️",x:"Nubrėžk vertikalią liniją"},{e:"🔄",x:"Pakabink už kito taško"},{e:"✏️",x:"Nubrėžk antrą liniją"},{e:"❌",x:"Susikirtimas – masės centras"}],x:"Svambalas – siūlas su svareliu. Patikrinimas: paremta tame taške figūra išlieka pusiausvira."},
{k:"sort",q:"Sudėk masės centro radimo žingsnius nuo pirmo iki paskutinio",items:["Pakabinti figūrą su svambalu","Nubrėžti pirmą vertikalę","Pakabinti už kito taško","Nubrėžti antrą vertikalę","Pažymėti linijų susikirtimą"]},
{k:"pick",q:"Kiek kartų mažiausiai reikia pakabinti plokščią figūrą (už skirtingų taškų), kad rastum jos masės centrą?",opts:["Du","Vieną","Penkis"],why:"Viena linija rodo tik tiesę, dviejų susikirtimas – tašką. Trečias kartas – pasitikrinti."},
{k:"idea",e:"🖼️",t:"Kodėl pakabinta figūra nurimsta būtent taip?",x:"Kol masės centras ne po pakabinimo tašku, sunkio jėga turi <b>petį</b> ir figūrą suka. Kai jis atsiduria tiksliai po tašku – petys 0, <b>momentas 0</b>, niekas nebesuka."},
{k:"fill",q:"Pakabinta figūra nurimsta, kai jos masės centras yra tiksliai ___ pakabinimo tašku.",opts:["po","virš","šalia"],why:"Tada sunkio jėgos momentas lygus nuliui."},
{k:"num",q:"Spyruoklės tamprumo koeficientas k = 200 N/m, pailgėjimas 0,1 m. Kokia tamprumo jėga?",num:20,tol:0.1,unit:"N",why:"F = k·Δl = 200 · 0,1 = 20 N."},
{k:"pick",q:"Kur yra spurgos su skyle masės centras?",opts:["Skylės viduryje","Storiausioje tešlos vietoje","Spurga jo neturi"],why:"Geometriniame centre, nors medžiagos ten nėra."}
],
videos:[
{id:"abWi5y6bJ9k",t:"GCSE Physics - Elasticity, Spring Constant & Hooke's Law | Force Extension Graphs (2027/28 exams)",lang:"en",min:6,why:"Huko dėsnis, spyruoklės koeficientas ir jėgos–pailgėjimo grafikas"},
{id:"Pd2sccqXSk4",t:"Center of Mass | Finding The Balance Point",lang:"en",min:4,why:"Animacija: kas yra masės centras ir kaip rasti pusiausvyros tašką"}
],
sources:[
{t:"OpenStax College Physics – 5.3 Elasticity: Stress and Strain",u:"https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain"},
{t:"Vikipedija – Huko dėsnis",u:"https://lt.wikipedia.org/wiki/Huko_dėsnis"},
{t:"Wikipedia – Center of mass",u:"https://en.wikipedia.org/wiki/Center_of_mass"},
{t:"Wikipedia – Centroid",u:"https://en.wikipedia.org/wiki/Centroid"},
{t:"OpenStax College Physics – 9.3 Stability",u:"https://openstax.org/books/college-physics-2e/pages/9-3-stability"},
{t:"Vikipedija – Masės centras",u:"https://lt.wikipedia.org/wiki/Masės_centras"}
]
};
