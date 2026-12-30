LEARN["m2fiz5"]={
cards:[
{k:"hook",e:"🧱",t:"Valandą stumi sieną. Kiek darbo atlikai?",x:"Suprakaitavai, rankos dreba – o fizikos požiūriu atlikai <b>0 džaulių</b> darbo. Kaip taip?"},
{k:"guess",q:"Laikai sunkų krepšį ištiestoje rankoje ir nejudi. Ar atlieki mechaninį darbą?",opts:["Taip, nes pavargstu","Ne, nes krepšys nejuda","Taip, nes veikia jėga"],a:1,x:"Darbas atliekamas tik tada, kai jėga kūną <b>pastumia</b>. Poslinkio nėra – darbo nėra."},
{k:"idea",e:"💪",t:"Mechaninis darbas",big:"A = F·s",x:"Jėga kart kelias. Vienetas – <b>džaulis</b>: 1 J = 1 N · 1 m. Maždaug tiek reikia 100 g obuoliui pakelti 1 m."},
{k:"parts",t:"Darbo ženklas: kur nukreipta jėga?",items:[
 {e:"➡️",h:"Teigiamas",x:"Jėga – judėjimo kryptimi: stumi vežimėlį pirmyn."},
 {e:"⬅️",h:"Neigiamas",x:"Jėga – prieš judėjimą: trintis stabdo dėžę."},
 {e:"0️⃣",h:"Lygus nuliui",x:"Kūnas nejuda arba jėga statmena judėjimui: neši krepšį horizontaliai."}]},
{k:"bins",q:"Koks čia paminėtos jėgos darbas?",bins:["Teigiamas","Neigiamas","Lygus nuliui"],items:[["Tavo jėga stumia roges pirmyn",0],["Trintis stabdo slystančias roges",1],["Laikai nejudančią iškeltą štangą",2],["Kranas kelia krovinį aukštyn",0],["Stumi nepajudinamą sieną",2],["Oro pasipriešinimas stabdo dviratį",1]]},
{k:"steps",t:"Darbininkas stumia dėžę 12 m, veikdamas 250 N jėga. Koks darbas?",steps:[
 "<b>Duota:</b> F = 250 N, s = 12 m.",
 "A = F·s = 250 · 12 = <b>3000 J</b>."],a:"A = 3000 J = 3 kJ."},
{k:"num",q:"Trauki roges 50 m 40 N jėga judėjimo kryptimi. Kokį darbą atlieki?",num:2000,tol:0.5,unit:"J",why:"A = F·s = 40 · 50 = 2000 J."},
{k:"analogy",e:"🏃",t:"Galia – tarsi darbo greitis",x:"Du draugai užneša vienodas kuprines į trečią aukštą – darbas vienodas. Tas, kuris užbėgo greičiau, buvo <b>galingesnis</b>."},
{k:"idea",e:"⚡",t:"Galia",big:"N = A / t",x:"Darbas per laiko vienetą. Vienetas – <b>vatas</b>: 1 W = 1 J/s."},
{k:"steps",t:"Kranas per 20 s pakelia 500 kg krovinį į 10 m (g ≈ 10 m/s²). Kokia galia?",steps:[
 "Kelia jėga, lygi sunkio jėgai: F = m·g = 5000 N.",
 "Darbas: A = F·h = 5000 · 10 = <b>50 000 J</b>.",
 "Galia: N = A / t = 50 000 / 20 = <b>2500 W</b>."],a:"N = 2500 W = 2,5 kW."},
{k:"bars",t:"Tas pats 3000 J darbas – skirtinga galia",u:"W",rows:[{l:"Per 60 s",v:50},{l:"Per 10 s",v:300},{l:"Per 2 s",v:1500}]},
{k:"num",q:"Variklis per 5 s atlieka 1000 J darbą. Kokia jo galia?",num:200,tol:0.5,unit:"W",why:"N = A / t = 1000 / 5 = 200 W."},
{k:"fill",q:"1 vatas – tai 1 ___ per 1 sekundę.",opts:["džaulis","niutonas","metras"],why:"1 W = 1 J/s."},
{k:"vs",t:"Dvi mechaninės energijos rūšys",cols:[
 {e:"💨",h:"Kinetinė Eₖ",items:["Judėjimo energija","Eₖ = m·v² / 2","Lemia masė ir greitis","Skriejantis kamuolys"]},
 {e:"🏔️",h:"Potencinė Eₚ",items:["Padėties (sąveikos) energija","Eₚ = m·g·h","Lemia masė ir aukštis","Krepšys ant spintos, suspausta spyruoklė"]}]},
{k:"bins",q:"Kurią mechaninę energiją turi šis kūnas?",bins:["Kinetinę","Potencinę"],items:[["Lygiu keliu važiuojantis automobilis",0],["Užtvenktas stovintis vanduo",1],["Ištempta nejudanti spyruoklė",1],["Lygia pieva bėgantis šuo",0],["Ant šakos kabantis obuolys",1],["Grindimis riedantis kamuolys",0]],why:"Potencinę energiją turi pakelti ir deformuoti kūnai – pvz., ištempta spyruoklė."},
{k:"guess",q:"Paspirtukas įsibėgėja nuo 10 iki 20 km/h. Kiek kartų padidėja jo kinetinė energija?",opts:["2 kartus","4 kartus","Nepakinta"],a:1,x:"Eₖ priklauso nuo greičio <b>kvadrato</b>: 2² = 4."},
{k:"idea",e:"⚖️",t:"Energijos tvermės dėsnis",big:"Eₖ + Eₚ = const",x:"Energija nedingsta ir neatsiranda – tik virsta iš vienos rūšies į kitą. Uždaroje sistemoje be trinties pilnutinė mechaninė energija nekinta."},
{k:"flow",t:"Krintantis akmuo",steps:[{e:"🏔️",x:"Viršuje: Eₚ didžiausia, Eₖ = 0"},{e:"⬇️",x:"Krinta: Eₚ mažėja, Eₖ didėja"},{e:"💥",x:"Prie žemės: visa virto Eₖ"}],x:"Dviratininkas įkalnėje – atvirkščiai: Eₖ virsta Eₚ."},
{k:"pick",q:"Kuriame taške besisupančios sūpynės turi didžiausią kinetinę energiją?",opts:["Žemiausiame","Aukščiausiame","Pusiaukelėje"],why:"Apačioje Eₚ mažiausia, o greitis ir Eₖ – didžiausi."},
{k:"steps",t:"0,2 kg obuolys krenta iš 5 m (g ≈ 10 m/s²). Kokia jo energija ir greitis prie žemės?",steps:[
 "Viršuje: Eₚ = m·g·h = 0,2 · 10 · 5 = <b>10 J</b>.",
 "Prie žemės visa ji virtusi kinetine: Eₖ = <b>10 J</b>.",
 "v² = 2·Eₖ / m = 20 / 0,2 = 100, v = <b>10 m/s</b>."],a:"Eₖ = 10 J, v = 10 m/s."},
{k:"num",q:"2 kg krepšys guli 2,5 m aukštyje virš grindų (g ≈ 10 m/s²). Kokia jo potencinė energija?",num:50,tol:0.1,unit:"J",why:"Eₚ = m·g·h = 2 · 10 · 2,5 = 50 J."},
{k:"num",q:"0,4 kg masės kamuolys skrieja 15 m/s greičiu. Kokia jo kinetinė energija?",num:45,tol:0.1,unit:"J",why:"Eₖ = m·v² / 2 = 0,4 · 225 / 2 = 45 J."},
{k:"idea",e:"🔥",t:"O kai yra trintis?",x:"Mechaninės energijos mažėja, bet ji nedingsta: virsta <b>vidine energija</b> – dalelių judėjimo ir sąveikos energija. Paviršiai ir oras įšyla."},
{k:"tf",q:"Kai yra trintis, dalis mechaninės energijos išnyksta be pėdsako.",a:false,why:"Ji virsta vidine (šilumine) energija."},
{k:"pick",q:"Kūno greitis padidėjo 3 kartus, masė nepakito. Kiek kartų padidėjo kinetinė energija?",opts:["9 kartus","3 kartus","6 kartus"],why:"Eₖ priklauso nuo greičio kvadrato: 3² = 9."},
{k:"pick",q:"Kodėl stumdamas nepajudinamą sieną neatlieki mechaninio darbo?",opts:["Siena nepasislenka: s = 0","Jėga nukreipta prieš judėjimą","Darbą atlieka tik varikliai"],why:"A = F·s. Kai s = 0, tai A = 0. Pavargsti, nes energiją eikvoja raumenys."}
],
videos:[
{id:"wROnNI6UfP8",t:"Galia | 8 klasė (Fizika)",lang:"lt",min:3,why:"Trumpai lietuviškai: kas yra galia ir kaip ją apskaičiuoti"},
{id:"Pf5EHVxc4XI",t:"GCSE Physics - Power & Work Done - Equations | Calculations (2027/28 exams)",lang:"en",min:5,why:"Darbo ir galios formulės su išspręstais pavyzdžiais"},
{id:"Um04eHOqGlM",t:"Conservation Of Energy | Energy | Physics | FuseSchool",lang:"en",min:4,why:"Animacija apie energijos tvermės dėsnį ir energijos virsmus"}
],
sources:[
{t:"OpenStax College Physics 2e – 7.1 Work: The Scientific Definition",u:"https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition"},
{t:"Vikipedija – Mechaninis darbas",u:"https://lt.wikipedia.org/wiki/Mechaninis_darbas"},
{t:"OpenStax College Physics 2e – 7.7 Power",u:"https://openstax.org/books/college-physics-2e/pages/7-7-power"},
{t:"Wikipedia – Power (physics)",u:"https://en.wikipedia.org/wiki/Power_(physics)"},
{t:"OpenStax Physics – 9.1 Work, Power, and the Work–Energy Theorem",u:"https://openstax.org/books/physics/pages/9-1-work-power-and-the-work-energy-theorem"},
{t:"OpenStax College Physics 2e – 7.3 Gravitational Potential Energy",u:"https://openstax.org/books/college-physics-2e/pages/7-3-gravitational-potential-energy"},
{t:"OpenStax College Physics 2e – 7.5 Nonconservative Forces",u:"https://openstax.org/books/college-physics-2e/pages/7-5-nonconservative-forces"},
{t:"OpenStax College Physics 2e – 7.6 Conservation of Energy",u:"https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy"}
]
};
