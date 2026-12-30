LEARN["m2fiz4"]={
cards:[
{k:"hook",e:"🧊",t:"Kur ant ledo dingsta stabdžiai?",x:"Tas pats automobilis, tos pačios padangos. Bet ant ledo stabdymo kelias daug ilgesnis. Kalta viena graikiška raidė – <b>μ</b>."},
{k:"guess",q:"Šokinėji ant batuto. Koks tavo svoris, kol esi ore?",opts:["Toks pat kaip visada","Perpus mažesnis","Lygus nuliui"],a:2,x:"Ore laisvai krenti ir nespaudi jokios atramos – svoris nulinis. Tai <b>nesvarumas</b>. Masė nepakito, o Žemė traukia toliau."},
{k:"parts",t:"Masė ≠ sunkis ≠ svoris",items:[
 {e:"🧱",h:"Masė m [kg]",x:"Medžiagos kiekis. Skaliaras, visur vienoda. Matuojama svarstyklėmis."},
 {e:"🌍",h:"Sunkis [N]",x:"Jėga, kuria <b>Žemė traukia kūną</b>. Nukreiptas į Žemės centrą."},
 {e:"🪑",h:"Svoris P [N]",x:"Jėga, kuria <b>kūnas spaudžia atramą</b> ar tempia pakabą. Matuojamas dinamometru. Ramybėje P = m·g."}]},
{k:"idea",e:"⚛️",t:"Kodėl „elektromagnetinė“ sąveika?",x:"Sunkis – <b>gravitacinė</b> sąveika. Svoris, trintis, tamprumas, atramos reakcija kyla iš atomų elektringųjų dalelių traukos ir stūmos."},
{k:"bins",q:"Kuriam dydžiui – masei, sunkiui ar svoriui – tinka šis apibūdinimas?",bins:["Masė","Sunkis","Svoris"],items:[["Vienetas – kilogramas",0],["Jėga, kuria Žemė traukia kūną",1],["Jėga, kuria kūnas spaudžia atramą",2],["Nesvarumo būsenoje lygus nuliui",2],["Priklauso gravitacinei sąveikai",1],["Nepriklauso nuo vietos",0],["Priklauso elektromagnetinei sąveikai",2]]},
{k:"idea",e:"👟",t:"Trinties jėga",big:"F = μ·N",x:"Trukdo besiliečiantiems paviršiams judėti. <b>μ</b> – trinties koeficientas (kokie paviršiai). <b>N</b> – atramos reakcija: atrama stumia kūną statmenai paviršiui. Ant horizontalių grindų N = m·g."},
{k:"bars",t:"Trinties koeficientas μ",rows:[{l:"Guma ant asfalto",v:1,s:"≈ 1"},{l:"Padanga ant ledo",v:0.05,s:"≈ 0,05"}]},
{k:"steps",t:"Automobilis: N = 10 000 N. Kokia trintis ant asfalto (μ ≈ 1) ir ant ledo (μ ≈ 0,05)?",steps:[
 "<b>F = μ·N</b>",
 "Asfaltas: 1 · 10 000 = <b>10 000 N</b>",
 "Ledas: 0,05 · 10 000 = <b>500 N</b>",
 "10 000 / 500 = 20"],a:"Ant ledo trintis apie 20 kartų mažesnė."},
{k:"num",q:"Spinta slysta grindimis. Atramos reakcijos jėga N = 400 N, trinties koeficientas μ = 0,5. Kokia slydimo trinties jėga?",num:200,tol:0.01,unit:"N",why:"F = μ·N = 0,5 · 400 = 200 N."},
{k:"guess",q:"Ant lentos guli knyga. Vieną lentos galą keli. Didžiausia trintis, galinti knygą išlaikyti, …",opts:["padidėja","sumažėja","nesikeičia"],a:1,x:"Pakreiptą paviršių knyga spaudžia silpniau – <b>N sumažėja</b>, taigi mažėja ir μ·N."},
{k:"vs",t:"Trys trinties rūšys",cols:[
 {e:"🛋️",h:"Rimties",items:["Kūnas dar nejuda","Didžiausia"]},
 {e:"🛷",h:"Slydimo",items:["Kūnas slysta","Mažesnė"]},
 {e:"🛞",h:"Riedėjimo",items:["Kūnas rieda","Mažiausia","Ratai, guoliai"]}]},
{k:"sort",q:"Išdėstyk trinties rūšis nuo mažiausios iki didžiausios",items:["Riedėjimo trintis","Slydimo trintis","Rimties trintis"]},
{k:"bins",q:"Ši priemonė trintį didina ar mažina?",bins:["Didina trintį","Mažina trintį"],items:[["Padangų protektorius",0],["Tepalas",1],["Smėlis ant ledo",0],["Rutuliniai guoliai",1],["Grandinės ant ratų",0],["Ratukai po lagaminu",1]],why:"Guoliai slydimą pakeičia riedėjimu – mažiau energijos virsta šiluma."},
{k:"parts",t:"Deformacija – formos ar matmenų pokytis",items:[
 {e:"🗜️",h:"Gniuždymas",x:"Atsisėdi ant kamuolio."},
 {e:"🪢",h:"Tempimas",x:"Tempi gumą – ji ilgėja."},
 {e:"🏹",h:"Lenkimas",x:"Lenki liniuotę ar lanką."},
 {e:"↩️",h:"Tamprumo jėga",x:"Stengiasi grąžinti pradinę formą. Nukreipta priešingai deformacijai."}]},
{k:"idea",e:"🧷",t:"Huko dėsnis",big:"F = k·Δl",x:"Tamprumo jėga tiesiogiai proporcinga pailgėjimui Δl. <b>k</b> – standumo koeficientas (N/m): kokios jėgos reikia pailginti 1 m. Priklauso nuo medžiagos, formos, matmenų."},
{k:"steps",t:"10 N jėga spyruoklę pailgina 0,05 m. Koks standumo koeficientas?",steps:[
 "<b>k = F / Δl</b>",
 "k = 10 / 0,05 = <b>200 N/m</b>"],a:"200 N/m"},
{k:"num",q:"6 N jėga spyruoklę pailgina 0,02 m. Koks spyruoklės standumo koeficientas k?",num:300,tol:0.01,unit:"N/m",why:"k = F / Δl = 6 / 0,02 = 300 N/m."},
{k:"analogy",e:"➰",t:"Elastingumo riba – kaip plaukų gumelė",x:"Patempi – grįžta. Pertempi – lieka ištįsusi arba trūksta. Viršijus <b>elastingumo ribą</b>, atomai nutolsta per daug ir į vietas nebegrįžta."},
{k:"tf",q:"Viršijus elastingumo ribą, spyruoklė vis tiek grįžta į pradinę formą.",a:false,why:"Ji lieka deformuota arba lūžta."},
{k:"vs",t:"Atstojamoji – viena jėga vietoj kelių",cols:[
 {e:"⏩",h:"Ta pati kryptis",items:["Sudėk:","F₁ + F₂"]},
 {e:"↔️",h:"Priešingos",items:["Atimk: F₁ − F₂","Kryptis – didesnės jėgos"]},
 {e:"📐",h:"Statmenos",items:["Pitagoras:","√(F₁² + F₂²)"]}]},
{k:"steps",t:"Rask atstojamąją.",steps:[
 "30 N ir 20 N į dešinę: 30 + 20 = <b>50 N į dešinę</b>",
 "150 N į kairę, 120 N į dešinę: 150 − 120 = <b>30 N į kairę</b>",
 "Statmenos 3 N ir 4 N: √(3² + 4²) = √25 = <b>5 N</b>",
 "Kitoks kampas? <b>Lygiagretainio taisyklė</b>: abi jėgos iš vieno taško, papildai iki lygiagretainio – atstojamoji yra įstrižainė."],a:"50 N; 30 N į kairę; 5 N."},
{k:"num",q:"Valtį veikia statmenos 6 N ir 8 N jėgos. Kokio dydžio atstojamoji?",num:10,tol:0.01,unit:"N",why:"√(6² + 8²) = √100 = 10 N."},
{k:"pick",q:"Tu stumi dėžę 70 N jėga į dešinę, draugas – 50 N į kairę. Kokia atstojamoji?",opts:["20 N į dešinę","20 N į kairę","120 N į dešinę"],why:"Priešingos kryptys: 70 − 50 = 20 N, į didesnės jėgos pusę."},
{k:"fill",q:"Kampu veikiančių jėgų atstojamoji – iš jų nubraižyto lygiagretainio ___ .",opts:["įstrižainė","kraštinė","aukštinė"],why:"Ji brėžiama iš to paties taško kaip ir jėgos."},
{k:"tf",q:"Stotyje sklandančio kosmonauto masė ir sunkis lygūs nuliui.",a:false,why:"Nulinis tik svoris – jis nespaudžia atramos. Masė ir sunkis išlieka."},
{k:"pick",q:"Kodėl ant ledo automobiliui sustoti daug sunkiau nei ant asfalto?",opts:["Trinties koeficientas apie 20 kartų mažesnis","Ant ledo padidėja masė","Ant ledo nebeveikia sunkis"],why:"F = μ·N: N ta pati, bet μ ≈ 0,05 vietoj ≈ 1 – stabdanti trintis menka."}
],
videos:[
{id:"8aGpEWt8Kn8",t:"Trintis || Dabar žinai # 01",lang:"lt",min:5,why:"lietuviškai apie trintį ir kam ji reikalinga"},
{id:"yg3bTMcAnsM",t:"Resultant Forces | Force & Motion | Physics | FuseSchool",lang:"en",min:5,why:"kaip kelias jėgas pakeisti viena atstojamąja"},
{id:"a8Unbe4K8U4",t:"What is Hooke's law? – BBC Bitesize GCSE Physics",lang:"en",min:4,why:"Huko dėsnis ir spyruoklės bandymas"}],
sources:[
{t:"OpenStax College Physics 2e – Friction",u:"https://openstax.org/books/college-physics-2e/pages/5-1-friction"},
{t:"OpenStax College Physics 2e – Elasticity: Stress and Strain",u:"https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain"},
{t:"OpenStax College Physics 2e – Normal, Tension, and Other Examples of Forces",u:"https://openstax.org/books/college-physics-2e/pages/4-5-normal-tension-and-other-examples-of-forces"},
{t:"OpenStax College Physics 2e – The Four Basic Forces: An Introduction",u:"https://openstax.org/books/college-physics-2e/pages/4-8-extended-topic-the-four-basic-forces-an-introduction"},
{t:"Vikipedija – Trintis",u:"https://lt.wikipedia.org/wiki/Trintis"},
{t:"Vikipedija – Huko dėsnis",u:"https://lt.wikipedia.org/wiki/Huko_dėsnis"},
{t:"Vikipedija – Svoris",u:"https://lt.wikipedia.org/wiki/Svoris"},
{t:"Wikipedia – Friction",u:"https://en.wikipedia.org/wiki/Friction"},
{t:"Wikipedia – Contact force",u:"https://en.wikipedia.org/wiki/Contact_force"},
{t:"Wikipedia – Weightlessness",u:"https://en.wikipedia.org/wiki/Weightlessness"}]
};
