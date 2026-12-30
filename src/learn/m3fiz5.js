LEARN["m3fiz5"]={
cards:[
{k:"hook",e:"🎢",t:"Kodėl pirmas kalnelis visada aukščiausias?",x:"Amerikietiškų kalnelių vagonėlis neturi variklio. Visą energiją jis gauna vieną kartą – kai užtempiamas į pirmą kalną. Toliau ji tik <b>keičia pavidalą</b>."},
{k:"guess",q:"Sunkus ir lengvas vaikas tuo pačiu metu leidžiasi rogutėmis nuo to paties kalno (be trinties). Kuris apačioje bus greitesnis?",opts:["Sunkesnis","Lengvesnis","Abu vienodai"],a:2,x:"Greitis apačioje nepriklauso nuo masės: iš m·g·h = m·v²/2 masė susiprastina. Svarbus tik kalno aukštis."},
{k:"parts",t:"Dvi mechaninės energijos rūšys",items:[
 {e:"🏔️",h:"Potencinė Eₚ",x:"Aukščio energija: Eₚ = m·g·h. Kuo aukščiau – tuo daugiau."},
 {e:"💨",h:"Kinetinė Eₖ",x:"Judėjimo energija: Eₖ = m·v²/2. Kuo greičiau – tuo daugiau."},
 {e:"➕",h:"Pilnutinė E",x:"Jų suma: E = Eₚ + Eₖ. Be trinties ji nesikeičia."}]},
{k:"fill",q:"Kūnui laisvai krintant jo potencinė energija ___, o kinetinė didėja.",opts:["mažėja","didėja","nekinta"],why:"Aukštis mažėja – Eₚ mažėja. Greitis didėja – Eₖ didėja."},
{k:"idea",e:"⚖️",t:"Energijos tvermės dėsnis",big:"Eₚ + Eₖ = const",x:"Kai nėra trinties ir oro pasipriešinimo, kiek sumažėja viena energija, tiek padidėja kita. Suma lieka <b>ta pati</b> visame kelyje."},
{k:"analogy",e:"👛",t:"Energija – kaip pinigai dviejose kišenėse",x:"Gali perkelti pinigus iš kairės kišenės į dešinę ir atgal, bet bendra suma nesikeičia. Trintis – tarsi skylė kišenėje: dalis „išbyra“ šilumos pavidalu."},
{k:"tf",q:"Vertikaliai aukštyn mesto kamuolio greitis aukščiausiame taške lygus nuliui.",a:true,why:"Ten visa kinetinė energija jau virtusi potencine – akimirką kamuolys sustoja."},
{k:"flow",t:"Rogutės nuo kalno",steps:[{e:"🏔️",x:"Viršuje: tik Eₚ"},{e:"🛷",x:"Pusiaukelėje: Eₚ ir Eₖ"},{e:"🏁",x:"Apačioje: tik Eₖ"}],x:"Viršuje greitis 0, apačioje aukštis 0."},
{k:"flow",t:"Uždavinio sprendimo algoritmas",steps:[{e:"📋",x:"Duota (SI vienetais)"},{e:"🎯",x:"Rasti"},{e:"🧮",x:"Formulės"},{e:"✍️",x:"Sprendimas"},{e:"✅",x:"Atsakymas"}]},
{k:"steps",t:"Rogutės su vaiku (40 kg) iš rimties leidžiasi nuo 5 m aukščio kalnelio be trinties. Koks greitis apačioje? (g ≈ 10 m/s²)",steps:[
 "<b>Duota:</b> m = 40 kg, h = 5 m, g = 10 m/s². <b>Rasti:</b> v.",
 "Viršuje visa energija potencinė: Eₚ = m·g·h = 40 · 10 · 5 = <b>2000 J</b>.",
 "Apačioje ji visa virsta kinetine: Eₖ = 2000 J.",
 "Iš Eₖ = m·v²/2: v² = 2·Eₖ / m = 4000 / 40 = 100.",
 "v = √100 = <b>10 m/s</b>."],a:"Greitis apačioje – 10 m/s (36 km/h)."},
{k:"num",q:"0,5 kg kamuolys metamas aukštyn 10 m/s greičiu. Kokia jo kinetinė energija metimo akimirką?",num:25,tol:0.1,unit:"J",why:"Eₖ = m·v²/2 = 0,5 · 10² / 2 = 0,5 · 100 / 2 = 25 J."},
{k:"num",q:"0,5 kg kamuolys metamas vertikaliai aukštyn, jo pradinė kinetinė energija 25 J. Į kokį didžiausią aukštį jis pakils? (g ≈ 10 m/s², oro pasipriešinimo nėra)",num:5,tol:0.05,unit:"m",why:"Viršuje visa energija potencinė: Eₚ = 25 J. h = Eₚ / (m·g) = 25 / (0,5 · 10) = 5 m."},
{k:"bars",t:"2 kg akmuo krenta nuo 20 m: energija 8 m aukštyje",u:"J",rows:[{l:"Pilnutinė E",v:400},{l:"Potencinė Eₚ",v:160},{l:"Kinetinė Eₖ",v:240}],x:"E = 2·10·20 = 400 J. Aukštyje 8 m: Eₚ = 2·10·8 = 160 J, vadinasi, Eₖ = 400 − 160 = 240 J."},
{k:"pick",q:"Akmuo krenta be oro pasipriešinimo, jo pilnutinė mechaninė energija 400 J. Kokia jo kinetinė energija tuo metu, kai potencinė lygi 100 J?",opts:["300 J","500 J","100 J","400 J"],why:"Eₖ = E − Eₚ = 400 − 100 = 300 J."},
{k:"idea",e:"🔥",t:"O jeigu yra trintis?",x:"Tada dalis mechaninės energijos virsta <b>vidine energija</b> – įšyla besitrinantys paviršiai ir oras. Mechaninės energijos sumažėja, bet bendra energija niekur nedingsta."},
{k:"steps",t:"0,2 kg automobiliukas iš rimties nurieda nuo 0,8 m aukščio rampos ir apačioje pasiekia 3 m/s. Kiek energijos virto vidine? (g ≈ 10 m/s²)",steps:[
 "Viršuje: Eₚ = m·g·h = 0,2 · 10 · 0,8 = <b>1,6 J</b>.",
 "Apačioje: Eₖ = m·v²/2 = 0,2 · 3² / 2 = <b>0,9 J</b>.",
 "Skirtumas virto šiluma: 1,6 − 0,9 = <b>0,7 J</b>.",
 "Dalis: 0,7 / 1,6 ≈ 0,44, t. y. apie 44 %."],a:"Vidine energija virto 0,7 J (apie 44 %)."},
{k:"bins",q:"Kuris energijos virsmas vyksta šioje situacijoje?",bins:["Potencinė → kinetinė","Kinetinė → vidinė"],items:[["Obuolys krenta nuo šakos",0],["Stabdomas dviratis sustoja",1],["Rogutės įsibėgėja nuo kalno",0],["Čiuožėjas sustoja ant smėlio",1],["Įtemptas lankas iššauna strėlę",0],["Trinami delnai įšyla",1]],why:"Lanko atveju tai tamprioji potencinė energija."},
{k:"sort",q:"Sudėk fizikos uždavinio sprendimo žingsnius nuo pirmo iki paskutinio",items:["Duota","Rasti","Formulės","Sprendimas","Atsakymas"],why:"Duomenis iškart paversk SI vienetais."},
{k:"tf",q:"Jei ant batuto neatsispiri kojomis, kiekvienas tavo šuolis būna aukštesnis už ankstesnį.",a:false,why:"Kiekvieno šuolio metu dalis energijos dėl trinties ir oro pasipriešinimo virsta šiluma – šuoliai žemėja."},
{k:"memo",t:"Trys klausimai kiekvienam uždaviniui",x:"① Kur kūnas <b>aukščiausiai</b>? (ten daugiausia Eₚ) ② Kur jis <b>greičiausias</b>? (ten daugiausia Eₖ) ③ Ar yra <b>trintis</b>? (jei taip – dalis virsta šiluma)"},
{k:"pick",q:"Amerikietiškų kalnelių vagonėlis neturi variklio. Kodėl antras kalnas negali būti aukštesnis už pirmą?",opts:["Vagonėliui nepakaktų energijos užvažiuoti","Vagonėlis per daug įsibėgėtų","Vagonėlis būtų per sunkus","Antrame kalne silpnesnė gravitacija"],why:"Energijos jis turi tiek, kiek gavo ant pirmo kalno, ir dar dalį praranda dėl trinties."}
],
videos:[
{id:"P7V6fVKUnnQ",t:"Mechaninės energijos tvermės dėsnis. Fizika 8 klasei.",lang:"lt",min:2,why:"Trumpas lietuviškas paaiškinimas: energijos tvermė mechaniniuose procesuose"},
{id:"OTK9JrKC6EY",t:"Conservation of Energy: Free Fall, Springs, and Pendulums",lang:"en",min:5,why:"Energijos virsmai krintant, spyruoklėje ir švytuoklėje"}
],
sources:[{t:"OpenStax Physics – Mechanical Energy and Conservation of Energy",u:"https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy"},{t:"OpenStax College Physics – Nonconservative Forces",u:"https://openstax.org/books/college-physics-2e/pages/7-5-nonconservative-forces"},{t:"Vikipedija – Energijos tvermės dėsnis",u:"https://lt.wikipedia.org/wiki/Energijos_tverm%C4%97s_d%C4%97snis"},{t:"OpenStax College Physics – Conservation of Energy",u:"https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy"}]
};
