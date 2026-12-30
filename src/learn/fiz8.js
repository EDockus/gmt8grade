LEARN["fiz8"]={
cards:[
{k:"hook",e:"🧑‍🚀",t:"Kur tavo svarstyklės rodytų nulį?",x:"Yra vieta, kur svarstyklės rodytų 0, ir kita, kur rodytų 6 kartus mažiau. O tavo <b>masė</b> abiem atvejais ta pati."},
{k:"guess",q:"Kas sunkiau: 1 kg geležies ar 1 kg pūkų?",opts:["Geležis","Pūkai","Vienodai"],a:2,x:"Masė ta pati. Skiriasi <b>tūris</b>: geležis telpa delne, pūkai – maiše. Tai nusako <b>tankis</b>."},
{k:"idea",e:"🧊",t:"Tankis – kiek masės telpa tūrio vienete",big:"ρ = m / V",x:"ρ („ro“) – tankis, kg/m³; m – masė, kg; V – tūris, m³. Skaliaras. Vandens tankis 1000 kg/m³: kubinis metras vandens – tona."},
{k:"steps",t:"Kūno masė 200 kg, tūris 0,5 m³. Koks jo tankis?",steps:[
 "<b>Duota:</b> m = 200 kg, V = 0,5 m³. <b>Rasti:</b> ρ.",
 "ρ = m / V = 200 / 0,5 = <b>400 kg/m³</b>.",
 "Reikia masės? Apversk: <b>m = ρ·V</b>."],a:"Tankis – 400 kg/m³."},
{k:"num",q:"Akmens masė 520 kg, tūris 0,2 m³. Koks jo tankis?",num:2600,tol:0.01,unit:"kg/m³",why:"ρ = 520 / 0,2 = 2600 kg/m³."},
{k:"num",q:"Vandens tankis 1000 kg/m³. Kokia 2 m³ vandens masė?",num:2000,tol:0.01,unit:"kg",why:"m = ρ·V = 1000 · 2 = 2000 kg."},
{k:"bars",t:"Kiek kilogramų telpa į 1 m³?",u:"kg/m³",rows:[{l:"Oras",v:1.2,s:"1,2"},{l:"Ledas",v:900,s:"≈ 900"},{l:"Vanduo",v:1000},{l:"Aliuminis",v:2700},{l:"Geležis",v:7800},{l:"Švinas",v:11300}]},
{k:"analogy",e:"🧳",t:"Tankis – kaip prikrautas lagaminas",x:"Tas pats lagaminas su knygomis sunkus, su pūkine striuke – lengvas. Švino atomai sunkūs ir susigrūdę glaudžiai. Medienos dalelės lengvesnės, tarp jų – oro tarpai."},
{k:"guess",q:"Geležinį strypą perpjovei pusiau. Koks vienos pusės tankis?",opts:["Perpus mažesnis","Toks pat","Dvigubai didesnis"],a:1,x:"Masė sumažėjo perpus, tūris – irgi, santykis nepakito. Tankis – <b>medžiagos savybė</b>: nesvarbu, vinis tai ar tiltas."},
{k:"flow",t:"Kodėl ledas plūduriuoja?",steps:[{e:"💧",x:"Vandenyje molekulės arti viena kitos"},{e:"❄️",x:"Šaldamos rikiuojasi į gardelę"},{e:"🕳️",x:"Gardelėje tarpai didesni"},{e:"🧊",x:"Ledo tankis ≈ 900 kg/m³"},{e:"🏊",x:"Mažiau nei 1000 – plūduriuoja"}]},
{k:"pick",q:"Kodėl ledas plūduriuoja vandenyje?",opts:["Ledo tankis mažesnis nei vandens","Ledas šaltesnis už vandenį","Ledo tankis didesnis nei vandens","Ledas kietas, o vanduo skystas"],why:"Lede molekulės išsidėsčiusios rečiau – tame pačiame tūryje masės mažiau."},
{k:"idea",e:"🚌",t:"Koncentracija – kiek dalelių tūrio vienete",big:"n = N / V",x:"N – dalelių skaičius; vienetas 1/m³. Tankis skaičiuoja <b>kilogramus</b>, koncentracija – <b>daleles</b>. Kaip autobuse: 60 keleivių – didelė koncentracija, 5 – maža."},
{k:"guess",q:"Į arbatą vietoj vieno įdėjai tris šaukštelius cukraus. Kas padidėjo?",opts:["Tik koncentracija","Tik tankis","Ir koncentracija, ir tankis"],a:2,x:"Cukraus dalelių tame pačiame tūryje – triskart daugiau. Masė padidėjo labiau nei tūris – tad truputį padidėjo ir tankis."},
{k:"parts",t:"Masė, sunkis ir svoris – ne tas pats",items:[
 {e:"⚖️",h:"Masė m",x:"Medžiagos kiekis kūne. Kilogramai, svarstyklės. Visur ta pati. Skaliaras."},
 {e:"🌍",h:"Sunkis Fₛ",x:"Jėga, kuria Žemė traukia <b>patį kūną</b>. Niutonai. Vektorius. Gravitacinė sąveika."},
 {e:"🪑",h:"Svoris P",x:"Jėga, kuria kūnas veikia <b>atramą ar pakabą</b>. Niutonai. Vektorius. Elektromagnetinė sąveika."}]},
{k:"idea",e:"🍎",t:"Sunkis priklauso nuo planetos",big:"Fₛ = m · g",x:"Žemėje g ≈ 9,8 N/kg (uždaviniuose – 10), Mėnulyje ≈ 1,6. Kai atrama nejuda, svoris P = m·g. Jėgas matuoja <b>dinamometras</b> – spyruoklė, kurią jėga ištempia."},
{k:"steps",t:"Tavo masė 50 kg. Kokia tavo masė ir sunkis Žemėje ir Mėnulyje? (g ≈ 10 ir 1,6 N/kg)",steps:[
 "Masė visur ta pati: <b>50 kg</b>.",
 "Žemėje: Fₛ = m·g = 50 · 10 = <b>500 N</b>.",
 "Mėnulyje: Fₛ = 50 · 1,6 = <b>80 N</b> – apie 6 kartus mažiau, nes Mėnulio masė daug mažesnė."],a:"Masė 50 kg; sunkis 500 N ir 80 N. Stovint svoris toks pat."},
{k:"num",q:"Kūno masė 60 kg. Koks jo sunkis Mėnulyje, jei g = 1,6 N/kg?",num:96,tol:0.01,unit:"N",why:"Fₛ = 60 · 1,6 = 96 N."},
{k:"pick",q:"Kuo matuojamas sunkis ir svoris?",opts:["Dinamometru, niutonais","Svarstyklėmis, kilogramais","Menzūra, litrais"],why:"Abu – jėgos, o jėgas matuoja dinamometras niutonais."},
{k:"bars",t:"50 kg žmogaus sunkis",u:"N",rows:[{l:"Žemėje",v:500},{l:"Lėktuve, 11 km",v:498,s:"≈ 498"},{l:"Kosminėje stotyje",v:450,s:"≈ 450"},{l:"Mėnulyje",v:80}],x:"Orbitoje Žemė traukia vos 10 % silpniau. Kodėl tada astronautai plūduriuoja?"},
{k:"idea",e:"🎢",t:"Nesvarumas: svoris 0, o sunkis – ne",x:"Stotis ir astronautas kartu <b>laisvai krinta</b> aplink Žemę. Krintantis kūnas atramos nespaudžia – svoris lygus nuliui. Sunkis nedingo: jis ir laiko stotį orbitoje."},
{k:"pick",q:"Astronautas kosminėje stotyje plūduriuoja. Kuris teiginys teisingas?",opts:["Svoris lygus 0, sunkis – ne","Sunkis lygus 0, svoris – ne","Abu lygūs 0","Masė lygi 0"],why:"Krinta kartu su stotimi – atramos nespaudžia. Žemė vis tiek traukia."},
{k:"bins",q:"Kurį dydį apibūdina teiginys: masę, sunkį ar svorį?",bins:["Masė","Sunkis","Svoris"],items:[["Matuojama kilogramais",0],["Jėga, kuria Žemė traukia kūną",1],["Jėga, kuria kūnas spaudžia grindis",2],["Mėnulyje ir Žemėje vienoda",0],["Orbitoje lygus nuliui",2],["Jėga, kuria krepšys tempia ranką",2]],why:"Sunkis veikia patį kūną, svoris – atramą ar pakabą."},
{k:"tf",q:"Kai panyri į baseiną, tavo sunkis sumažėja.",a:false,why:"Sunkis m·g nepakinta. Sumažėja svoris: vanduo stumia aukštyn (Archimedo jėga), ir tu silpniau spaudi dugną."},
{k:"pick",q:"Kuris dydis vienodas ir geležinei viniai, ir geležiniam tiltui?",opts:["Tankis","Svoris","Masė","Tūris"],why:"Tankis – medžiagos savybė. Svoris priklauso nuo masės ir vietos."},
{k:"pick",q:"Kur atsistojus ant svarstyklių jos rodytų nulį?",opts:["Kosminėje stotyje orbitoje","Mėnulyje","Aukštai kalnuose","Ant Žemės pusiaujo"],why:"Orbitoje krinti kartu su svarstyklėmis ir jų nespaudi. Mėnulyje rodytų 6 kartus mažiau."}
],
videos:[
{id:"r_nJ91vVAvU",t:"KAS YRA TANKIS? | 8 klasė (Fizika)",lang:"lt",min:3,why:"kas yra tankis ir kaip jį apskaičiuoti"},
{id:"tAUXIEr-VzM",t:"Free falling in outer space - Matt J. Carlson",lang:"en",min:3,why:"kodėl astronautai orbitoje plūduriuoja, nors Žemė juos traukia"},
{id:"UukRgqzk-KE",t:"Why does ice float in water? - George Zaidan and Charles Morton",lang:"en",min:4,why:"kodėl ledas retesnis už vandenį ir plūduriuoja"}
],
sources:[
{t:"Vikipedija – Tankis",u:"https://lt.wikipedia.org/wiki/Tankis"},
{t:"OpenStax College Physics – Density",u:"https://openstax.org/books/college-physics-2e/pages/11-2-density"},
{t:"Wikipedia – Density",u:"https://en.wikipedia.org/wiki/Density"},
{t:"Wikipedia – Properties of water",u:"https://en.wikipedia.org/wiki/Properties_of_water"},
{t:"Wikipedia – Number density",u:"https://en.wikipedia.org/wiki/Number_density"},
{t:"Vikipedija – Sunkio jėga",u:"https://lt.wikipedia.org/wiki/Sunkio_jėga"},
{t:"OpenStax University Physics – Mass and Weight",u:"https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight"},
{t:"NASA – Moon Fact Sheet",u:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"},
{t:"NASA Glenn – What Is Microgravity?",u:"https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/"},
{t:"Wikipedia – Weightlessness",u:"https://en.wikipedia.org/wiki/Weightlessness"},
{t:"Wikipedia – Gravity of Earth",u:"https://en.wikipedia.org/wiki/Gravity_of_Earth"},
{t:"Vikipedija – Svoris",u:"https://lt.wikipedia.org/wiki/Svoris"}
]
};
