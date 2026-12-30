LEARN["m2fiz2"]={
cards:[
{k:"hook",e:"⚛️",t:"Kilogramas urano prieš tūkstančius tonų anglių",x:"Skylant urano branduoliams išsiskiria <b>milijonus kartų</b> daugiau energijos nei deginant kurą. O Saulė moka dar galingesnį triuką."},
{k:"guess",q:"Kodėl šviečia Saulė?",opts:["Joje dega vandenilis kaip lauže","Joje skyla uranas","Vandenilio branduoliai jungiasi į helį"],a:2,x:"Saulėje vyksta <b>branduolių sintezė</b>: lengvi branduoliai jungiasi į sunkesnius. Tai ne degimas."},
{k:"vs",t:"Dvi branduolinės reakcijos",cols:[
 {e:"✂️",h:"Skilimas",items:["Sunkus branduolys skyla į du","Kuras: uranas-235, plutonis-239","Paleidžia neutronas"]},
 {e:"🤝",h:"Sintezė",items:["Lengvi branduoliai jungiasi į sunkesnį","Kuras: deuteris ²H ir tritis ³H","Susidaro helis"]}]},
{k:"bins",q:"Kuriai branduolinei reakcijai – branduolių skilimui ar sintezei – tai būdinga?",bins:["Branduolių skilimas","Branduolių sintezė"],items:[["Sunkus branduolys dalijasi į du",0],["Lengvi branduoliai susijungia",1],["Kuras – plutonis",0],["Kuras – vandenilio izotopai",1],["Saulės energijos šaltinis",1],["Kuras – uranas-235",0]]},
{k:"flow",t:"Grandininė reakcija",steps:[{e:"🔹",x:"Neutronas pataiko į uraną-235"},{e:"💥",x:"Branduolys skyla į du"},{e:"⚡",x:"Išlekia 2–3 neutronai ir energija"},{e:"🔁",x:"Jie skaldo kitus branduolius"}],x:"Reakcija pati save palaiko."},
{k:"analogy",e:"📱",t:"Kaip memas, kuris tampa virusiniu",x:"Persiunti trims draugams, kiekvienas – dar trims. Netrukus mato visa mokykla. Neutronai tą patį daro su branduoliais."},
{k:"pick",q:"Kodėl urano branduolių skilimo reakcija gali tapti grandinine?",opts:["Skylant išlekia nauji neutronai","Skylant išsiskiria helis","Branduoliai traukia vienas kitą","Uranas įkaista ir užsidega"],why:"Kiekvienas skilimas duoda 2–3 neutronus, kurie skaldo kitus branduolius."},
{k:"idea",e:"⚖️",t:"Kritinė masė",x:"Mažiausia kuro masė, kuriai esant grandininė reakcija <b>nenutrūksta</b>. Jei gabalas per mažas, neutronai išlekia lauk nieko nesuskaldę."},
{k:"tf",q:"Mažesniame už kritinę masę urano gabale grandininė reakcija užgęsta.",a:true,why:"Per daug neutronų pabėga pro paviršių nepataikę į kitą branduolį."},
{k:"bars",t:"Sodrinimas: kiek urane yra skilaus urano-235",u:"%",rows:[{l:"Gamtinis uranas",v:0.7,s:"0,7"},{l:"Elektrinių kuras",v:4,s:"3–5"},{l:"Ginklams",v:90,s:"apie 90"}],x:"Beveik visas gamtinis uranas – neskilus uranas-238."},
{k:"fill",q:"Sodrinimas – tai urano-___ dalies didinimas kure.",opts:["235","238","234"],why:"Skilus yra uranas-235, gamtoje jo tik 0,7 %."},
{k:"vs",t:"Nesupainiok: du skirtingi „skilimai“",cols:[
 {e:"☢️",h:"Radioaktyvusis skilimas",items:["Vyksta savaime","Išlekia α, β arba γ","Branduolys pakinta nedaug","Nesustabdysi ir nepaleisi"]},
 {e:"💥",h:"Branduolių skilimas",items:["Sukelia neutronas","Du vidutinio dydžio branduoliai","Išlekia neutronai, daug energijos","Galima valdyti"]}]},
{k:"pick",q:"Kuri lygtis rodo radioaktyvųjį skilimą, o ne branduolių skilimą?",opts:["²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He","²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n","²₁H + ³₁H → ⁴₂He + ¹₀n"],why:"Radis skyla pats, be neutrono."},
{k:"steps",t:"Neutronas pataiko į uraną-235. Susidaro kriptonas-90, baris-143 ir 3 neutronai. Užrašyk reakciją.",steps:[
 "Kairėje: ²³⁵₉₂U + ¹₀n.",
 "Dešinėje: ⁹⁰₃₆Kr + ¹⁴³₅₆Ba + 3 ¹₀n + energija.",
 "Tikriname viršų: 235 + 1 = 90 + 143 + 3 = <b>236</b>.",
 "Tikriname apačią: 92 + 0 = 36 + 56 + 0 = <b>92</b>."],a:"²³⁵₉₂U + ¹₀n → ⁹⁰₃₆Kr + ¹⁴³₅₆Ba + 3 ¹₀n + energija"},
{k:"num",q:"²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + ? ¹₀n. Kiek neutronų išlekia (koks skaičius vietoj klaustuko)?",num:3,tol:0,unit:"neutronai",why:"Viršus: 235 + 1 = 236. 236 − 141 − 92 = 3 neutronai."},
{k:"idea",e:"🔥",t:"Kodėl sintezė – termobranduolinė?",big:"²₁H + ³₁H → ⁴₂He + ¹₀n",x:"Branduoliai teigiami ir <b>stumia</b> vienas kitą. Kad susidurtų, turi lėkti labai greitai – reikia milijonų laipsnių. „Termo“ – šiluma."},
{k:"pick",q:"Kodėl branduolių sintezei reikia milijonų laipsnių temperatūros?",opts:["Teigiami branduoliai stumia vienas kitą","Reikia išlydyti uraną","Šaltyje neutronai sustoja","Kad helis užsidegtų"],why:"Tik labai greiti (karšti) branduoliai įveikia stūmą."},
{k:"parts",t:"ITER – „dirbtinė Saulė Žemėje“",items:[
 {e:"🇫🇷",h:"ITER",x:"Prancūzijoje statomas tarptautinis bandomasis sintezės reaktorius."},
 {e:"🍩",h:"Tokamakas",x:"Spurgos formos kamera įkaitintai plazmai."},
 {e:"🧲",h:"Magnetinis laukas",x:"Laiko plazmą, kad neliestų sienelių."},
 {e:"🎈",h:"Atlieka – helis",x:"Skilimas palieka ilgai radioaktyvų panaudotą kurą, sintezė – helį."}]},
{k:"vs",t:"Kur tai naudojama",cols:[
 {e:"🏭",h:"Atominė elektrinė",items:["Valdomas skilimas","Strypai sugeria dalį neutronų"]},
 {e:"💣",h:"Atominė bomba",items:["Nevaldomas skilimas","Uranas arba plutonis"]},
 {e:"☀️",h:"Vandenilinė bomba",items:["Vandenilio izotopų sintezė","Ją „uždega“ atominė bomba","Daug galingesnė"]}]},
{k:"pick",q:"Kam vandenilinėje bomboje reikalinga atominė bomba?",opts:["Sukurti sintezei reikalingą temperatūrą","Pagaminti vandenilio","Sulėtinti neutronus","Sustabdyti reakciją"],why:"Sintezei reikia milijonų laipsnių – juos sukuria skilimo užtaiso sprogimas."},
{k:"pick",q:"Kuri lygtis vaizduoja branduolių sintezę?",opts:["²₁H + ²₁H → ³₁H + ¹₁p","²³⁵₉₂U + ¹₀n → ⁹⁰₃₆Kr + ¹⁴³₅₆Ba + 3 ¹₀n","¹⁴₆C → ¹⁴₇N + ⁰₋₁e"],why:"Sintezėje kairėje – lengvi branduoliai. Skilime kairėje sunkus branduolys ir neutronas, dešinėje – du vidutiniai."},
{k:"parts",t:"Foninė spinduliuotė: iš kur ji?",items:[
 {e:"🌌",h:"Kosmosas",x:"Kosminė spinduliuotė pasiekia mus nuolat."},
 {e:"🪨",h:"Uolienos ir dirva",x:"Jose yra radioaktyvių elementų, pavyzdžiui, urano."},
 {e:"💨",h:"Radonas",x:"Radioaktyvios dujos, kylančios iš žemės."},
 {e:"🍌",h:"Maistas ir kūnas",x:"Truputis radioaktyvių medžiagų yra ir mumyse."}]},
{k:"flow",t:"Kaip veikia kalio jodido tabletė",steps:[{e:"🚨",x:"Avarija: ore – radioaktyvus jodas-131"},{e:"🦋",x:"Skydliaukė kaupia jodą"},{e:"💊",x:"Tabletė pripildo ją stabilaus jodo"},{e:"🚫",x:"Radioaktyviam jodui vietos nebėra"}]},
{k:"tf",q:"Kalio jodido tabletė apsaugo visą kūną nuo bet kokios spinduliuotės.",a:false,why:"Ji saugo tik skydliaukę ir tik nuo radioaktyvaus jodo."},
{k:"bars",t:"Energija iš tokio pat kuro kiekio",rows:[{l:"Kuro deginimas",v:1,s:"1"},{l:"Skilimas",v:3000000,s:"milijonai"},{l:"Sintezė",v:10500000,s:"dar 3–4 kartus daugiau"}],x:"Todėl sintezės elektrinės tokios viliojančios – bet jos dar tik kuriamos."},
{k:"pick",q:"Kodėl kilogramas urano elektrinėje duoda milijonus kartų daugiau energijos nei kilogramas anglių?",opts:["Skyla urano branduoliai – tai ne cheminis degimas","Uranas dega daug aukštesnėje temperatūroje","Uranas degdamas sunaudoja daugiau deguonies","Urano gabalas užima mažiau vietos"],why:"Degant branduoliai nekinta. Skylant branduoliams išsiskiria nepalyginti daugiau energijos."}
],
videos:[
{id:"mZsaaturR6E",t:"Fusion Power Explained – Future or Failure",lang:"en",min:6,why:"Kaip veikia sintezė ir tokamakas, kodėl tai sunku"},
{id:"dGr8VaITKbA",t:"How close are we to powering the world with nuclear fusion? - George Zaidan",lang:"en",min:5,why:"Ar pavyks Žemėje sukurti „mažą Saulę“"}],
sources:[
{t:"OpenStax Chemistry 2e – 21.4 Transmutation and Nuclear Energy",u:"https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy"},
{t:"US Department of Energy – Fission and Fusion: What is the Difference?",u:"https://www.energy.gov/ne/articles/fission-and-fusion-what-difference"},
{t:"World Nuclear Association – Uranium Enrichment",u:"https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/uranium-enrichment"},
{t:"CDC – Potassium Iodide (KI)",u:"https://www.cdc.gov/radiation-emergencies/treatment/potassium-iodide.html"},
{t:"US EPA – Radiation Sources and Doses",u:"https://www.epa.gov/radiation/radiation-sources-and-doses"},
{t:"Stanford Understand Energy – Fusion",u:"https://understand-energy.stanford.edu/energy-resources/nuclear-energy/fusion"},
{t:"US FDA – Frequently Asked Questions on Potassium Iodide (KI)",u:"https://www.fda.gov/drugs/bioterrorism-and-drug-preparedness/frequently-asked-questions-potassium-iodide-ki"},
{t:"Wikipedia – ITER",u:"https://en.wikipedia.org/wiki/ITER"},
{t:"Wikipedia – Critical mass",u:"https://en.wikipedia.org/wiki/Critical_mass"},
{t:"Wikipedia – Thermonuclear weapon",u:"https://en.wikipedia.org/wiki/Thermonuclear_weapon"}]
};
