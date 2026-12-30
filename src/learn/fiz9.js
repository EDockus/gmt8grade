LEARN["fiz9"]={
cards:[
{k:"hook",e:"📱",t:"Ar lėktuvo režimu telefonas kraunasi greičiau?",x:"Vieni sako „aišku“, kiti – „nesąmonė“. Ginčytis galima iki ryto. Mokslas turi būdą, kaip tai <b>patikrinti</b>, – mokslinį metodą."},
{k:"guess",q:"Garsus profesorius teigia viena, o tavo bandymas kaskart rodo kita. Kuo pasitiki mokslas?",opts:["Profesoriumi","Pakartojamu bandymu","Daugumos nuomone"],a:1,x:"Klysti gali bet kas. Garsaus Tomsono atomo modelį paneigė Rezerfordo bandymas. Bandymą gali pakartoti kiekvienas – todėl juo ir pasitikima."},
{k:"flow",t:"Mokslinio metodo žingsniai",steps:[{e:"👀",x:"Stebėjimas"},{e:"❓",x:"Klausimas"},{e:"💡",x:"Hipotezė"},{e:"🧪",x:"Eksperimentas"},{e:"📊",x:"Duomenų analizė"},{e:"✅",x:"Išvada"}],x:"Septintas žingsnis – <b>paskelbti</b> rezultatus, kad kiti galėtų bandymą <b>pakartoti</b>."},
{k:"sort",q:"Sudėk mokslinio metodo žingsnius nuo pirmo iki paskutinio.",items:["Stebėjimas","Klausimas","Hipotezė","Eksperimentas","Duomenų analizė","Išvada"]},
{k:"idea",e:"🔬",t:"Koks klausimas yra mokslinis?",x:"Toks, į kurį atsakai <b>matuodamas ar stebėdamas</b>. Apie grožį, skonį ar vertybes joks bandymas nieko nepasakys."},
{k:"bins",q:"Ar į šį klausimą galima atsakyti bandymu?",bins:["Taip – mokslinis","Ne – nemokslinis"],items:[["Ar cukrus karštyje tirpsta greičiau?",0],["Kuri spalva gražiausia?",1],["Ar druska keičia vandens virimo temperatūrą?",0],["Kuris ledų skonis geriausias?",1],["Ar trąšos didina augalo aukštį?",0],["Ar teisinga valgyti mėsą?",1]]},
{k:"idea",e:"💡",t:"Hipotezė – patikrinamas spėjimas",big:"Jeigu…, tai…",x:"Pvz.: <b>jeigu</b> įjungsiu lėktuvo režimą, <b>tai</b> telefonas įsikraus greičiau. Nuo nuomonės ji skiriasi tuo, kad ją galima patikrinti bandymu."},
{k:"pick",q:"Kuri hipotezė suformuluota moksliškai?",opts:["Jeigu augalą laistysime dažniau, tai jis augs greičiau","Augalai yra gražūs","Manau, kad augalams patinka muzika","Augalai auga, nes taip turi būti"],why:"Tik ją galima patikrinti bandymu – ir bandymas gali parodyti, kad ji klaidinga."},
{k:"analogy",e:"🐉",t:"Nematomas drakonas garaže",x:"Draugas tvirtina: garaže gyvena drakonas – nematomas, negirdimas, neapčiuopiamas. Joks bandymas neparodys, kad jis klysta. Ko <b>neįmanoma paneigti</b>, to neįmanoma ir patikrinti – tai ne mokslas."},
{k:"tf",q:"„Mano talismanas neša sėkmę – tik ne visada“ yra gera mokslinė hipotezė.",a:false,why:"Bet kokį rezultatą galima pateisinti, todėl jos neįmanoma paneigti. Gera hipotezė rizikuoja būti klaidinga."},
{k:"parts",t:"Trys kintamieji (telefono bandymas)",items:[
 {e:"🎚️",h:"Nepriklausomas",x:"Ką <b>keičiu</b> pats: lėktuvo režimas įjungtas arba ne."},
 {e:"⏱️",h:"Priklausomas",x:"Ką <b>matuoju</b>: per kiek minučių telefonas įsikrauna."},
 {e:"🔒",h:"Kontroliuojami",x:"Ką <b>laikau vienodą</b>: kroviklį, laidą, pradinį baterijos procentą."}]},
{k:"memo",t:"Kaip nesupainioti",x:"<b>Nepriklausomas</b> – nuo bandymo nepriklauso, jį renkuosi aš (keičiu). <b>Priklausomas</b> – priklauso nuo to, ką pakeičiau (matuoju)."},
{k:"bins",q:"Į šaltą, šiltą ir karštą vandenį beri cukrų ir matuoji, per kiek laiko jis ištirpsta. Kas šiame bandyme yra šis dydis?",bins:["Tyčia darau skirtingą","Rezultatas, kurį sužinau","Visur darau vienodą"],items:[["Vandens temperatūra",0],["Cukraus tirpimo laikas",1],["Cukraus kiekis stiklinėje",2],["Vandens kiekis stiklinėje",2],["Maišymo greitis",2],["Stiklinės dydis",2]],why:"Skirtis gali tik temperatūra. Jei skirtųsi ir cukraus kiekis, nežinotum, kas lėmė rezultatą."},
{k:"idea",e:"🎯",t:"Keisk tik vieną dalyką",x:"Jei kartu pakeisi ir režimą, ir kroviklį – nežinosi, kuris iš jų padėjo. Vienas pokytis – aiški priežastis."},
{k:"vs",t:"Kontrolinis bandymas – atskaitos taškas",cols:[{e:"🧪",h:"Bandomasis",items:["Augalas su trąšomis","Ta pati šviesa, vanduo"]},{e:"🪴",h:"Kontrolinis",items:["Augalas be trąšų","Visa kita taip pat","Rodo, kas vyktų savaime"]}]},
{k:"fill",q:"Be kontrolinio bandymo nežinome, ar pokytis nebūtų įvykęs ir ___.",opts:["savaime","tyčia","atvirkščiai"],why:"Gal augalas būtų paaugęs ir be trąšų? Tik palyginęs su kontroliniu matai tiriamo poveikio įtaką."},
{k:"bars",t:"Tas pats bandymas penkis kartus: krovimo laikas",u:"min",rows:[{l:"1 bandymas",v:60},{l:"2 bandymas",v:61},{l:"3 bandymas",v:75},{l:"4 bandymas",v:59},{l:"5 bandymas",v:60}],x:"Trečias matavimas „išsišoko“. Matuodamas kartą galėjai pataikyti kaip tik į jį. Kai matavimų daugiau (didesnė <b>imtis</b>), atsitiktinės paklaidos išsilygina – skaičiuojamas vidurkis."},
{k:"num",q:"Cukrus ištirpo per 40, 44 ir 42 s. Koks vidurkis?",num:42,tol:0.1,unit:"s",why:"(40 + 44 + 42) : 3 = 126 : 3 = 42 s."},
{k:"vs",t:"Duomenys ir išvada – ne tas pats",cols:[{e:"📋",h:"Duomenys",items:["Ką išmatavai ir užrašei","Skaičiai, stebėjimai"]},{e:"🧠",h:"Išvada",items:["Ką duomenys reiškia","Hipotezė patvirtinta ar paneigta"]}]},
{k:"tf",q:"Jei duomenys hipotezę paneigė, bandymas nepavyko ir juos reikia ištrinti.",a:false,why:"Paneigta hipotezė – irgi vertingas rezultatas: sužinojai, kaip nėra, ir gali kelti naują hipotezę."},
{k:"idea",e:"📈",t:"Grafikas ir jo ašys",big:"x – keičiu, y – matuoju",x:"Horizontalioje ašyje – nepriklausomas kintamasis, vertikalioje – priklausomas. Prie kiekvienos ašies užrašyk dydį ir vienetus."},
{k:"pick",q:"Keitei vandens temperatūrą ir matavai cukraus tirpimo laiką. Kas grafike atidedama x ašyje?",opts:["Vandens temperatūra, °C","Tirpimo laikas, s","Cukraus kiekis, g"],why:"Temperatūrą keitei pats – ji nepriklausomas kintamasis, todėl atidedama x ašyje. Laikas – y ašyje."},
{k:"steps",t:"Liniuotėje tarp 1 cm ir 2 cm yra 10 padalų. Kokia padalos vertė ir matavimo paklaida?",steps:[
 "<b>Padalos vertė</b> – vertė tarp dviejų gretimų skalės brūkšnelių.",
 "(2 cm − 1 cm) : 10 = 0,1 cm = <b>1 mm</b>.",
 "<b>Paklaida</b> – galimas išmatuotos ir tikrosios vertės skirtumas. Dažniausiai laikoma puse padalos vertės.",
 "1 mm : 2 = <b>0,5 mm</b>."],a:"Padalos vertė 1 mm, paklaida 0,5 mm."},
{k:"num",q:"Termometro padalos vertė 2 °C. Kokia įprastai laikoma matavimo paklaida?",num:1,tol:0.01,unit:"°C",why:"Paklaida – pusė padalos vertės: 2 °C : 2 = 1 °C."},
{k:"vs",t:"Dėsnis ir teorija",cols:[{e:"📐",h:"Dėsnis",items:["Aprašo, kas vyksta","Dažnai užrašomas formule"]},{e:"📚",h:"Teorija",items:["Paaiškina, kodėl vyksta","Patvirtinta daugybe bandymų","Tai ne spėjimas"]}]},
{k:"pick",q:"Kaip sąžiningai patikrinti, ar lėktuvo režimu telefonas kraunasi greičiau?",opts:["Keisti tik režimą, laiką matuoti kelis kartus","Paklausti telefonų pardavėjo","Kartu pakeisti ir režimą, ir kroviklį","Įkrauti vieną kartą ir spręsti iš įspūdžio"],why:"Vienas pokytis, visa kita vienoda, bandymas be režimo palyginimui ir keli matavimai – tada atsako duomenys, o ne nuomonė."}
],
videos:[
{id:"zFe8eK1aiIU",t:"Independent,Dependent, and Control Variables",lang:"en",min:2,why:"per dvi minutes – kuo skiriasi nepriklausomas, priklausomas ir kontroliuojami kintamieji"},
{id:"P30QlwSsUic",t:"Casual and Scientific Use of \"Theory\" and \"Law\"",lang:"en",min:5,why:"kuo moksle skiriasi teorija ir dėsnis ir kodėl teorija – ne spėjimas"},
{id:"3nAETHZTObk",t:"Nature of Science",lang:"en",min:10,why:"visas mokslinis metodas su pavyzdžiu: hipotezė, kintamieji, kontrolinė grupė"}
],
sources:[
{t:"OpenStax Biology 2e – 1.1 The Science of Biology",u:"https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology"},
{t:"Vikipedija – Mokslinis metodas",u:"https://lt.wikipedia.org/wiki/Mokslinis_metodas"},
{t:"Wikipedia – Dependent and independent variables",u:"https://en.wikipedia.org/wiki/Dependent_and_independent_variables"},
{t:"Wikipedia – Scientific control",u:"https://en.wikipedia.org/wiki/Scientific_control"},
{t:"Wikipedia – Scientific theory",u:"https://en.wikipedia.org/wiki/Scientific_theory"},
{t:"UC Berkeley, Understanding Science – Science at multiple levels",u:"https://undsci.berkeley.edu/understanding-science-101/how-science-works/science-at-multiple-levels/"},
{t:"Fizikos mokytojo medžiaga – Pavyzdys, kaip nustatyti padalos vertę ir paklaidą (PDF)",u:"https://spokauskas.weebly.com/uploads/2/4/8/6/24864482/pavyzdys_kaip_nustatyti_padalos_vert%C4%99.pdf"},
{t:"Wikipedia – Geiger–Marsden experiments",u:"https://en.wikipedia.org/wiki/Geiger%E2%80%93Marsden_experiments"}
]
};
