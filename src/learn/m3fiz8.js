LEARN["m3fiz8"]={
cards:[
{k:"hook",e:"🔋",t:"Lietuva turi „powerbanką“ iš vandens",x:"Nė gramo ličio, o galia – 900 MW. Tai dirbtinis ežeras ant kalvos prie Kauno marių. Kaip vanduo gali saugoti elektrą?"},
{k:"guess",q:"Kurioje elektrinėje nėra nė vienos besisukančios turbinos?",opts:["Vėjo","Saulės (fotovoltinėje)","Atominėje","Hidroelektrinėje"],a:1,x:"Saulės elementai šviesą paverčia elektra <b>tiesiogiai</b>. Kitur turbiną suka vėjas, vanduo ar garai."},
{k:"vs",t:"Dvi išteklių komandos",cols:[
 {e:"♻️",h:"Atsinaujinantys",items:["Vėjas, saulės spinduliuotė","Upės vanduo","Geoterminė šiluma, biokuras","Nuolat atsikuria"]},
 {e:"⛽",h:"Neatsinaujinantys",items:["Akmens anglis, nafta","Gamtinės dujos","Uranas","Atsargos ribotos"]}]},
{k:"bins",q:"Ar šis energijos išteklius atsinaujinantis?",bins:["Atsinaujinantis","Neatsinaujinantis"],items:[["Vėjas",0],["Nafta",1],["Upės vanduo",0],["Uranas",1],["Biokuras",0],["Gamtinės dujos",1],["Geoterminė šiluma",0],["Akmens anglis",1]]},
{k:"idea",e:"🦕",t:"Kodėl iškastinis kuras neatsinaujina?",x:"Anglis, nafta ir dujos susidarė iš senovės augalų ir gyvūnų liekanų per <b>milijonus metų</b>. Sudeginame per kelis šimtmečius – naujas atsirasti nespėja."},
{k:"analogy",e:"🐷",t:"Taupyklė ir kišenpinigiai",x:"Iškastinis kuras – taupyklė, kurią gamta pildė milijonus metų: išleidai – ir viskas. Vėjas ir saulė – kišenpinigiai: ateina vis iš naujo, bet ne visada laiku."},
{k:"pick",q:"Kuris kuras NĖRA iškastinis?",opts:["Biokuras","Nafta","Akmens anglis","Gamtinės dujos"],why:"Biokuras gaminamas iš dabar augančių augalų, todėl atsinaujina."},
{k:"idea",e:"🔌",t:"Pirminis ar antrinis šaltinis?",x:"<b>Pirminis</b> – randamas gamtoje: anglis, uranas, vėjas, saulė. <b>Antrinis</b> – pagamintas iš pirminio: <b>elektra</b>, benzinas."},
{k:"bins",q:"Ar šis energijos šaltinis pirminis, ar antrinis?",bins:["Pirminis","Antrinis"],items:[["Vėjas",0],["Elektros energija",1],["Akmens anglis",0],["Benzinas",1],["Uranas",0],["Saulės spinduliuotė",0]]},
{k:"flow",t:"Šiluminė elektrinė: 4 energijos",steps:[{e:"🔥",x:"Kuro <b>cheminė</b> energija"},{e:"♨️",x:"Garų <b>vidinė</b> energija"},{e:"⚙️",x:"Turbinos <b>mechaninė</b> energija"},{e:"⚡",x:"<b>Elektros</b> energija"}],x:"Kuras kaitina vandenį, garai suka turbiną, ši – generatorių."},
{k:"sort",q:"Sudėk energijos virsmus šiluminėje elektrinėje nuo pirmo iki paskutinio",items:["Kuro cheminė energija","Garų vidinė energija","Turbinos mechaninė energija","Elektros energija"]},
{k:"parts",t:"Kas suka turbiną kitose elektrinėse?",items:[
 {e:"💧",h:"Hidroelektrinė",x:"Užtvenkto vandens potencinė → krintančio kinetinė → mechaninė → elektros."},
 {e:"🌬️",h:"Vėjo",x:"Vėjo kinetinė → mechaninė → elektros."},
 {e:"🌋",h:"Geoterminė",x:"Žemės gelmių šiluma (vidinė) → mechaninė → elektros."},
 {e:"☀️",h:"Saulės (fotovoltinė)",x:"Šviesos → elektros. Tiesiogiai, be turbinos ir generatoriaus."}]},
{k:"pick",q:"Nuo kokios energijos prasideda virsmų grandinė hidroelektrinėje?",opts:["Užtvenkto vandens potencinės","Kuro cheminės","Vėjo kinetinės","Šviesos"],why:"Aukštai pakeltas vanduo turi potencinės energijos; krisdamas suka turbiną."},
{k:"vs",t:"Pliusai ir minusai",cols:[
 {e:"🏭",h:"Iškastinis kuras",items:["➕ Patikimas, galią reguliuoji pagal poreikį","➖ Senka","➖ Teršia orą, stiprina šiltnamio efektą"]},
 {e:"🌤️",h:"Vėjas ir saulė",items:["➕ Neišsenka, nereikia pirkti kuro","➕ Gaminant elektrą nėra CO₂","➖ Priklauso nuo oro ir paros meto","➖ Užima daug vietos"]}]},
{k:"tf",q:"Saulės ir vėjo elektrinės gali gaminti elektrą bet kada, kai tik jos prireikia.",a:false,why:"Naktį saulės nėra, per štilį vėjo jėgainės stovi."},
{k:"flow",t:"Kruonio HAE – vandens baterija",steps:[{e:"⚡",x:"Elektros perteklius (naktis, vėjas, saulė)"},{e:"⬆️",x:"Siurbliai kelia vandenį aukštyn"},{e:"🏞️",x:"Viršuje sukaupta Eₚ = m·g·h"},{e:"⬇️",x:"Trūksta elektros – vanduo leidžiamas žemyn"},{e:"💡",x:"Vanduo suka turbinas – vėl elektra"}]},
{k:"steps",t:"Kruonio HAE vandenį kelia apie 100 m. Kiek energijos sukaupia 1 m³ (1000 kg) pakelto vandens? (g ≈ 10 m/s²)",steps:[
 "<b>Duota:</b> m = 1000 kg, h = 100 m, g = 10 m/s².",
 "Formulė: Eₚ = m·g·h.",
 "Eₚ = 1000 · 10 · 100 = <b>1 000 000 J</b>.",
 "1 000 000 J = <b>1 MJ</b>."],a:"Kiekvienas kubinis metras sukaupia apie 1 MJ."},
{k:"num",q:"Į 100 m aukštį pakelta 5000 kg vandens. Kiek megadžaulių (MJ) energijos sukaupta? (g = 10 m/s²; 1 MJ = 1 000 000 J)",num:5,tol:0.05,unit:"MJ",why:"Eₚ = m·g·h = 5000 · 10 · 100 = 5 000 000 J = 5 MJ."},
{k:"fill",q:"Kruonio HAE elektros perteklių saugo kaip pakelto vandens ___ energiją.",opts:["potencinę","cheminę","vidinę","kinetinę"],why:"Daugiau vandens ir aukščiau – daugiau energijos: Eₚ = m·g·h."},
{k:"vs",t:"Dvi branduolinės energijos",cols:[
 {e:"💥",h:"Dalijimasis",items:["Sunkus urano branduolys <b>skyla</b>","Dabartinės atominės elektrinės","Daug energijos, nėra CO₂","Lieka radioaktyviųjų atliekų"]},
 {e:"🌞",h:"Sintezė (termobranduolinė)",items:["Lengvi vandenilio izotopų branduoliai <b>jungiasi</b>","Kaip Saulėje – labai aukšta temperatūra","Kuro daug, nėra CO₂ ir ilgalaikių atliekų","Elektrinės dar tik kuriamos"]}]},
{k:"bins",q:"Kuriai branduolinei reakcijai tai būdinga?",bins:["Branduolių dalijimasis","Branduolių sintezė"],items:[["Kuras – uranas",0],["Vyksta Saulėje",1],["Dabartinės atominės elektrinės",0],["Jungiasi vandenilio izotopai",1],["Ilgai radioaktyvios atliekos",0],["Technologija dar kuriama",1]],why:"Sintezė perspektyvi: kuro beveik neribotai, energijos labai daug, nėra CO₂ ir ilgalaikių atliekų."},
{k:"flow",t:"Elektros kelias iki tavo rozetės",steps:[{e:"🏭",x:"Elektrinė pagamina elektrą"},{e:"🔼",x:"Transformatorius <b>pakelia</b> įtampą"},{e:"🗼",x:"Aukštos įtampos linijos"},{e:"🔽",x:"Transformatorius <b>sumažina</b> įtampą"},{e:"🏠",x:"Namai: šviesa, šiluma, judesys"}],x:"Aukšta įtampa – mažesni nuostoliai perduodant toli."},
{k:"pick",q:"Kam elektros perdavimo tinkle reikalingi transformatoriai?",opts:["Įtampai pakelti ir sumažinti","Elektrai gaminti","Elektrai kaupti","Laidams aušinti"],why:"Toli elektra perduodama aukšta įtampa, prie namų ji sumažinama."},
{k:"pick",q:"Kodėl valstybė negali pasikliauti vien saulės ir vėjo elektrinėmis be kaupimo?",opts:["Jų gamyba nepastovi, o elektros reikia nuolat","Jos išskiria per daug CO₂","Joms reikia brangaus kuro","Jos palieka radioaktyviųjų atliekų"],why:"Todėl perteklių reikia kaupti (HAE, baterijos) arba turėti valdomų šaltinių."},
{k:"memo",t:"Grandinę susidėliok nuo galo",x:"Gale visada <b>elektros</b>, prieš ją – <b>mechaninė</b> (turbina). Kas suka turbiną – garai, vanduo ar vėjas? Išimtis – saulė: šviesa → elektra."},
{k:"pick",q:"Kuri Lietuvos elektrinė kaupia elektros perteklių keldama vandenį į aukštutinį baseiną?",opts:["Kruonio hidroakumuliacinė elektrinė","Kauno hidroelektrinė","Elektrėnų šiluminė elektrinė","Ignalinos atominė elektrinė"],why:"Įkraunama keliant vandenį aukštyn, iškraunama leidžiant žemyn per turbinas."}
],
videos:[
{id:"YdJv9hlwjPI",t:"Lietuvos energijos gamyba - Kruonio HAE",lang:"lt",min:4,why:"kaip veikia Kruonio hidroakumuliacinė elektrinė"},
{id:"jo_IRDLLSNU",t:"Energy Sources  | Energy | Physics  | FuseSchool",lang:"en",min:5,why:"energijos šaltinių apžvalga: iškastiniai ir atsinaujinantys"},
{id:"2W-GEE6YU4M",t:"Fission vs. Fusion: What’s the Difference?",lang:"en",min:1,why:"branduolių dalijimosi ir sintezės skirtumas per minutę"}
],
sources:[
{t:"U.S. EIA – Sources of energy",u:"https://www.eia.gov/energyexplained/what-is-energy/sources-of-energy.php"},
{t:"U.S. EIA – How electricity is generated",u:"https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php"},
{t:"U.S. EIA – Delivery to consumers",u:"https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php"},
{t:"U.S. EIA – Nuclear explained",u:"https://www.eia.gov/energyexplained/nuclear/"},
{t:"U.S. EIA – Renewable energy explained",u:"https://www.eia.gov/energyexplained/renewable-sources/"},
{t:"U.S. Department of Energy – DOE Explains: Fusion Energy Science",u:"https://www.energy.gov/science/doe-explainsfusion-energy-science"},
{t:"U.S. Department of Energy – Pumped Storage Hydropower",u:"https://www.energy.gov/eere/water/pumped-storage-hydropower"},
{t:"Vikipedija – Kruonio hidroakumuliacinė elektrinė",u:"https://lt.wikipedia.org/wiki/Kruonio_hidroakumuliacinė_elektrinė"},
{t:"Wikipedia – Kruonis Pumped Storage Plant",u:"https://en.wikipedia.org/wiki/Kruonis_Pumped_Storage_Plant"},
{t:"Wikipedia – Fossil fuel",u:"https://en.wikipedia.org/wiki/Fossil_fuel"},
{t:"Wikipedia – Fusion power",u:"https://en.wikipedia.org/wiki/Fusion_power"},
{t:"Wikipedia – Variable renewable energy",u:"https://en.wikipedia.org/wiki/Variable_renewable_energy"}
]
};
