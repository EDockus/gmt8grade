LEARN["m3fiz6"]={
cards:[
{k:"hook",e:"🚗",t:"Automobilis – labiau krosnis nei transporto priemonė?",x:"Iš 10 litrų benzino automobilį stumia tik maždaug 3. Kiti 7 šildo orą. Kiek iššvaistoma, parodo vienas skaičius – <b>η</b>."},
{k:"guess",q:"Kaitrinė lemputė sunaudojo 100 J elektros energijos. Kiek iš jų virto šviesa?",opts:["Apie 5 J","Apie 50 J","Apie 90 J"],a:0,x:"Tik apie 5 J. Visa kita – šiluma, todėl įjungta lemputė nudegina pirštus."},
{k:"vs",t:"Naudingasis, visas ir nuostoliai",cols:[
 {e:"🎯",h:"Naudingasis Aₙ",items:["Tai, dėl ko įrenginys veikia","Krovinys pakeltas, vanduo sušilęs"]},
 {e:"🔌",h:"Visas Aᵥ",items:["Visa sunaudota energija","Naudingasis + nuostoliai"]},
 {e:"🔥",h:"Nuostoliai",items:["Trintis, šiluma, triukšmas","Aᵥ − Aₙ"]}]},
{k:"fill",q:"Realaus įrenginio naudingasis darbas visada ___ už visą darbą.",opts:["mažesnis","didesnis","toks pat"],why:"Dalis energijos visada išeina trinčiai ir šilumai."},
{k:"idea",e:"📊",t:"Naudingumo koeficientas η (eta)",big:"η = Aₙ/Aᵥ · 100 %",x:"Kuri sunaudotos energijos dalis panaudota naudingai. Tinka ir energijai: Eₙ/Eᵥ. Vienetų neturi – rašomas procentais arba dalimi (0,8)."},
{k:"analogy",e:"🍕",t:"Pica, kurią apkandžiojo kurjeris",x:"Užsakei 10 gabalėlių (visas darbas), 2 pakeliui „dingo“ (nuostoliai), tau liko 8 (naudingasis). Pristatymo η = 8/10 = 80 %."},
{k:"steps",t:"Virdulys sunaudojo 300 kJ, vandeniui perduota 240 kJ. Koks η?",steps:[
 "η = Eₙ/Eᵥ · 100 % = 240/300 · 100 %.",
 "240/300 = 0,8, taigi η = <b>80 %</b>."],a:"η = 80 %. Likę 60 kJ sušildė korpusą ir orą."},
{k:"num",q:"Įkroviklis iš tinklo paėmė 50 kJ, telefono baterijai atiteko 45 kJ. Koks įkroviklio η?",num:90,tol:0.1,unit:"%",why:"η = 45/50 · 100 % = 90 %."},
{k:"parts",t:"Kur dingsta energija?",items:[
 {e:"🫖",h:"Virdulys",x:"Naudinga: šyla vanduo. Nuostoliai: šyla korpusas ir oras, išeina garai."},
 {e:"🏗️",h:"Keltuvas",x:"Naudinga: krovinio pakėlimas (m·g·h). Nuostoliai: trintis, variklio įšilimas, lyno kėlimas."},
 {e:"🧹",h:"Dulkių siurblys",x:"Naudinga: oro srautas. Nuostoliai: variklio įšilimas ir triukšmas."}]},
{k:"bins",q:"Naudinga energija ar nuostoliai?",bins:["Naudinga","Nuostoliai"],items:[["Virdulio vanduo šyla",0],["Virdulio korpusas šyla",1],["Keltuvas kelia krovinį",0],["Keltuvo variklis kaista",1],["Siurblys traukia orą",0],["Siurblys ūžia",1]]},
{k:"tf",q:"Labai gero virdulio η gali būti lygiai 100 %.",a:false,why:"Dalis energijos visada sušildo korpusą, orą, išeina su garais."},
{k:"steps",t:"Keltuvas pakėlė 120 kg krovinį į 10 m aukštį. Variklis atliko 15 000 J darbą. Koks η?",steps:[
 "Naudingasis – pakelti krovinį: Aₙ = m·g·h = 120·10·10 = <b>12 000 J</b>.",
 "Visas duotas: Aᵥ = 15 000 J.",
 "η = 12 000/15 000 · 100 % = <b>80 %</b>."],a:"η = 80 %. Likę 3000 J – nuostoliai."},
{k:"num",q:"Gervė pakėlė 50 kg krovinį į 3 m aukštį ir atliko 2500 J darbą. Koks η? (g ≈ 10 m/s²)",num:60,tol:0.1,unit:"%",why:"Aₙ = 50·10·3 = 1500 J. η = 1500/2500 = 60 %."},
{k:"steps",t:"50 kg karutis stumiamas 4 m ilgio rampa į 1 m aukštį 200 N jėga. Koks η?",steps:[
 "Naudingasis – pakelti: Aₙ = m·g·h = 50·10·1 = <b>500 J</b>.",
 "Visas – stumti: Aᵥ = F·l = 200·4 = <b>800 J</b>.",
 "η = 500/800 · 100 % = <b>62,5 %</b>."],a:"η = 62,5 %. Trintis „suvalgė“ 300 J."},
{k:"num",q:"30 kg dėžė traukiama 4 m ilgio rampa į 1 m aukštį 100 N jėga. Koks η?",num:75,tol:0.1,unit:"%",why:"Aₙ = 30·10·1 = 300 J, Aᵥ = 100·4 = 400 J, η = 75 %."},
{k:"memo",t:"Kai η jau žinomas",x:"Procentus versk dalimi: 80 % → 0,8. Ieškai naudingojo – <b>daugink</b>: Aₙ = 0,8·Aᵥ. Ieškai viso – <b>dalink</b>: Aᵥ = Aₙ/0,8."},
{k:"num",q:"Siurblio η = 80 %, variklis sunaudojo 50 kJ. Koks naudingasis darbas?",num:40,tol:0.1,unit:"kJ",why:"Aₙ = 0,8·50 = 40 kJ."},
{k:"num",q:"Įrenginio η = 25 %. Kiek energijos reikia sunaudoti 100 J naudingojo darbo atlikti?",num:400,tol:1,unit:"J",why:"Aᵥ = Aₙ/0,25 = 100/0,25 = 400 J."},
{k:"bars",t:"Kas švaisto mažiausiai?",u:"%",rows:[{l:"Kaitrinė lempa",v:5,s:"≈5"},{l:"Benzininis variklis",v:30,s:"≈30"},{l:"Elektros variklis",v:90,s:"≈90"}],x:"Benzininiame variklyje didžioji energijos dalis išeina kaip šiluma – su išmetamosiomis dujomis ir per aušinimą."},
{k:"idea",e:"💡",t:"LED prieš kaitrinę lempą",x:"Kaitrinėje įkaista siūlelis – beveik visa energija virsta šiluma. LED puslaidininkis šviečia įkaisdamas daug mažiau, todėl šviesa virsta kelis kartus didesnė energijos dalis."},
{k:"pick",q:"Kodėl elektromobilio variklio η daug didesnis nei benzininio?",opts:["Jame daug mažiau šilumos nuostolių","Jis sunkesnis","Elektra pigesnė už benziną"],why:"Elektros variklis judesiu paverčia apie 90 % energijos, benzininis – tik apie 30 %."},
{k:"parts",t:"Kaip padidinti η?",items:[
 {e:"🛢️",h:"Mažink trintį",x:"Tepk alyva, naudok guolius, poliruok paviršius."},
 {e:"🪶",h:"Lengvink judančias detales",x:"Lengvesnis kablys ar skridinys."},
 {e:"💡",h:"Tobulink technologijas",x:"LED vietoj kaitrinių lempų, elektros varikliai."}]},
{k:"pick",q:"Dviračio grandinė girgžda. Kaip padidinti dviračio η?",opts:["Sutepti grandinę","Uždėti sunkesnius ratus","Važiuoti ilgiau"],why:"Tepalas mažina trintį – mažiau tavo energijos virsta šiluma."},
{k:"pick",q:"Klasiokas apskaičiavo, kad keltuvo η = 120 %. Ką tai reiškia?",opts:["Jis suklydo – tiek būti negali","Keltuvas labai geras","Keltuvas pats gamina energiją"],why:"Naudingasis darbas negali viršyti viso – energija iš niekur neatsiranda."},
{k:"num",q:"Benzino energija – 100 MJ, variklio η = 30 %. Kiek energijos teko judėjimui?",num:30,tol:0.1,unit:"MJ",why:"Aₙ = 0,3·100 = 30 MJ. Kiti 70 MJ virto šiluma – štai ir „krosnis“."}
],
videos:[
{id:"WThmBYBwBD4",t:"3.2 Energijos tvermės dėsnis. Naudingumo koeficientas",lang:"lt",min:11,why:"Lietuviška pamoka: energijos tvermė ir naudingumo koeficientas"},
{id:"KbrqbW0um0Y",t:"GCSE Physics - Efficiency | Energy & Power (2027/28 exams)",lang:"en",min:6,why:"Naudinga ir iššvaistyta energija, η formulė ir skaičiavimo pavyzdžiai"},
{id:"qTaaErZJJHI",t:"Energy Efficiency  | Energy | Physics | FuseSchool",lang:"en",min:3,why:"Trumpa animacija: kur dingsta energija ir kas yra efektyvumas"}
],
sources:[
{t:"OpenStax College Physics – Conservation of Energy (efficiency)",u:"https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy"},
{t:"BBC Bitesize – Efficiency",u:"https://www.bbc.co.uk/bitesize/guides/zp8jtv4/revision/3"},
{t:"Vikipedija – Naudingumo koeficientas",u:"https://lt.wikipedia.org/wiki/Naudingumo_koeficientas"},
{t:"Wikipedia – Incandescent light bulb",u:"https://en.wikipedia.org/wiki/Incandescent_light_bulb"},
{t:"Penn State EGEE 102 – Types of Lighting: Incandescent Bulbs",u:"https://courses.ems.psu.edu/egee102/node/2364"},
{t:"ENERGY STAR – Learn About LED Lighting",u:"https://www.energystar.gov/products/light_bulbs/learn-about-led-lighting"},
{t:"University of Cambridge IEEF – Friction Reduction",u:"https://ieef.cam.ac.uk/research/energy-efficiency/friction-reduction/"},
{t:"Wikipedia – Engine efficiency",u:"https://en.wikipedia.org/wiki/Engine_efficiency"},
{t:"U.S. Department of Energy – A Typical EV is 87%–91% Efficient Compared to 30% for a Conventional Gasoline Vehicle",u:"https://www.energy.gov/cmei/vehicles/articles/fotw-1360-sept-16-2024-typical-ev-87-91-efficient-compared-30-conventional"}
]
};
