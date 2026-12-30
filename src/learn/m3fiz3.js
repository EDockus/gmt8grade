LEARN["m3fiz3"]={
cards:[
{k:"hook",e:"🐦",t:"Kaip žaislinis paukštis laikosi ant snapo galiuko?",x:"Balansuojantis paukštis remiasi į pirštą tik snapu ir nenukrenta, net pastumtas. Jokių klijų ar magnetų."},
{k:"guess",q:"Kur yra riestainio (spurgos su skyle) masės centras?",opts:["Tešloje, ties kraštu","Skylės viduryje","Riestainis jo neturi"],a:1,x:"Masės centras nebūtinai yra medžiagoje. Riestainio, žiedo, tuščiavidurio kamuolio – tuščiame viduryje."},
{k:"idea",e:"📏",t:"Masės centras – kūno balanso taškas",x:"Taškas, kuriame <b>tarsi sutelkta visa kūno masė</b>. Per jį eina sunkio jėgos veikimo linija. Liniuotė ant piršto laikosi tik paremta po šiuo tašku."},
{k:"parts",t:"Kur ieškoti masės centro?",items:[
 {e:"⬜",h:"Kvadratas, stačiakampis",x:"Įstrižainių susikirtimo taške."},
 {e:"🔺",h:"Trikampis",x:"Pusiaukraštinių (viršūnė → priešingos kraštinės vidurys) susikirtimo taške."},
 {e:"🍩",h:"Riestainis, žiedas",x:"Tuščiame viduryje."},
 {e:"🧩",h:"Netaisyklinga plokštelė",x:"Pakabink už dviejų taškų, nubrėžk svambalo linijas – jos susikerta masės centre."}]},
{k:"pick",q:"Kur yra vienalytės trikampės plokštelės masės centras?",opts:["Pusiaukraštinių susikirtimo taške","Įstrižainių susikirtimo taške","Aukščiausioje viršūnėje"],why:"Trikampis įstrižainių neturi – jo centras ten, kur susikerta pusiaukraštinės."},
{k:"parts",t:"Pusiausvyra (kūnas nejuda ir nesisuka): trys rūšys",items:[
 {e:"🎐",h:"Pastovioji",x:"Pastumtas kūnas grįžta atgal. Masės centras – žemiau pakabinimo taško."},
 {e:"✏️",h:"Nepastovioji",x:"Pastumtas kūnas tolsta ir virsta. Masės centras – virš atramos taško."},
 {e:"⚽",h:"Beskirtė",x:"Kūnas lieka naujoje padėtyje. Masės centro aukštis nekinta."}]},
{k:"vs",t:"Pastumk rutuliuką – kas nutiks?",cols:[
 {e:"🥣",h:"Dubenyje",items:["Rieda atgal","Pastovioji"]},
 {e:"⛰️",h:"Ant kalniuko viršūnės",items:["Nurieda tolyn","Nepastovioji"]},
 {e:"🎱",h:"Ant lygaus stalo",items:["Lieka naujoje vietoje","Beskirtė"]}]},
{k:"bins",q:"Kokios rūšies pusiausvyroje yra šis kūnas?",bins:["Pastovioji","Nepastovioji","Beskirtė"],items:[["Už galo pakabinta liniuotė",0],["Ant smaigalio pastatytas pieštukas",1],["Rutulys ant lygaus stalo",2],["Rutuliukas dubens dugne",0],["Rutuliukas ant kalniuko viršūnės",1]]},
{k:"guess",q:"Kuris automobilis staigiame posūkyje apvirs lengviau?",opts:["Žemas ir platus sportinis","Aukštas ir siauras furgonas","Abu vienodai"],a:1,x:"Kūnas stovi tvirčiau, kai <b>masės centras žemai</b>, o <b>atramos plotas didelis</b>."},
{k:"idea",e:"🗼",t:"Kada stovintis kūnas nuvirsta?",x:"Iš masės centro žemyn nubrėžk sunkio jėgos veikimo liniją. Kol ji pataiko į atramos plotą – kūnas stovi. Išėjo už jo ribų – virsta."},
{k:"tf",q:"Sulenkęs kelius ir plačiau pastatęs kojas, krepšininkas stovi tvirčiau nei išsitiesęs suglaustomis kojomis.",a:true,why:"Masės centras nusileidžia, atramos plotas padidėja."},
{k:"memo",t:"Dvi taisyklės vienoje eilutėje",x:"<b>Žemai ir plačiai</b> – stovi tvirtai. <b>Toli nuo ašies</b> – suka lengvai."},
{k:"guess",q:"Kurioje vietoje stumiamos durys atsidaro lengviausiai?",opts:["Prie pat vyrių","Ties viduriu","Prie rankenos – toliausiai nuo vyrių"],a:2,x:"Kuo toliau nuo sukimosi ašies (vyrių) veikia jėga, tuo mažesnės jos reikia."},
{k:"parts",t:"Keturi sukimo žodžiai",items:[
 {e:"📍",h:"Sukimosi ašis",x:"Tiesė, apie kurią sukasi kūnas. Durų ašis – vyriai."},
 {e:"➡️",h:"Jėgos veikimo linija",x:"Tiesė, einanti per jėgos vektorių."},
 {e:"📐",h:"Jėgos petys l",x:"Statmuo – trumpiausias atstumas – nuo sukimosi ašies iki jėgos veikimo linijos."},
 {e:"🔄",h:"Jėgos momentas M",x:"Jėgos sukamasis poveikis: M = F·l. Vienetas – niutonmetras (N·m)."}]},
{k:"idea",e:"🎯",t:"Kodėl petys – būtent statmuo?",big:"M = F · l",x:"Suka tik ta jėgos dalis, kuri statmena linijai į ašį. Stumiant įstrižai, dalis jėgos tik spaudžia ar tempia ašį."},
{k:"tf",q:"Jei durų kraštą stumi išilgai durų, tiesiai vyrių link, durys nesisuka, kad ir kaip stipriai stumtum.",a:true,why:"Jėgos veikimo linija eina per sukimosi ašį: petys l = 0, todėl M = F · 0 = 0."},
{k:"steps",t:"Durų plotis 0,8 m, prie rankenos reikia 15 N. Koks momentas? Kokios jėgos reikia ties viduriu?",steps:[
 "Prie rankenos: M = F·l = 15 · 0,8 = <b>12 N·m</b>.",
 "Ties viduriu petys 0,4 m, o momento reikia to paties.",
 "F = M/l = 12 / 0,4 = <b>30 N</b> – dvigubai daugiau."],a:"Ats.: M = 12 N·m; ties viduriu reikia 30 N."},
{k:"num",q:"Dviračio pedalą spaudi 200 N jėga statmenai 0,17 m ilgio švaistikliui. Koks jėgos momentas?",num:34,tol:0.01,unit:"N·m",why:"M = F·l = 200 · 0,17 = 34 N·m."},
{k:"num",q:"Veržlei atsukti reikia 60 N·m jėgos momento. Kokia jėga reikia statmenai spausti 0,3 m ilgio rakto galą?",num:200,tol:0.1,unit:"N",why:"F = M/l = 60 / 0,3 = 200 N."},
{k:"bars",t:"Tas pats 12 N·m momentas: kiek jėgos reikia?",u:"N",rows:[{l:"Petys 0,8 m",v:15},{l:"Petys 0,4 m",v:30},{l:"Petys 0,1 m",v:120}],x:"Prie pat vyrių tektų stumti 8 kartus stipriau nei prie rankenos."},
{k:"fill",q:"Kuo ilgesnis jėgos petys, tuo ___ jėgos reikia tam pačiam momentui sukurti.",opts:["mažesnės","didesnės","tokios pačios"],why:"M = F·l: didėjant l, tam pačiam M užtenka mažesnės F."},
{k:"idea",e:"🚴",t:"Kodėl su didele galine žvaigždute lengviau į kalną?",x:"Jos spindulys – petys – didesnis, todėl ta pati grandinės jėga suka ratą didesniu momentu. Minti lengviau, bet vienu pedalų apsisukimu nuvažiuoji mažiau."},
{k:"pick",q:"Veržlę suki raktu, ant kurio užmautas ilgas vamzdis. Kodėl taip lengviau?",opts:["Didesnis petys – užtenka mažesnės jėgos","Sumažėja veržlės trintis","Sumažėja reikalingas jėgos momentas"],why:"Momento reikia to paties: jei petys 3 kartus ilgesnis – jėga 3 kartus mažesnė."},
{k:"pick",q:"Kada ant atramos stovintis kūnas nuvirsta?",opts:["Kai sunkio jėgos veikimo linija išeina už atramos ploto","Kai jo masė per didelė","Kai masės centras per žemai"],why:"Tada sunkio jėgos momentas kūną nebe grąžina atgal, o verčia."},
{k:"pick",q:"Kodėl žaislinis balansuojantis paukštis, paremtas tik snapu, nenukrenta?",opts:["Jo masės centras yra žemiau snapo","Jis labai lengvas","Jo masės centras yra aukščiau snapo"],why:"Pasunkinti sparnų galai nuleisti žemiau snapo. Masės centras po atramos tašku – pastovioji pusiausvyra."}
],
videos:[
{id:"4wlEIXGeMFM",t:"Centre of Gravity | Middle School Science | Khan Academy",lang:"en",min:7,why:"kas yra masės (sunkio) centras ir kaip jis lemia kūno stabilumą"},
{id:"4rG9u478X1Q",t:"Stable, Unstable, and Neutral Equilibrium",lang:"en",min:1,why:"trys pusiausvyros rūšys per vieną minutę"},
{id:"22VGQM1jCn8",t:"Moments | Forces & Motion | Physics | FuseSchool",lang:"en",min:3,why:"jėgos momentas: jėga, petys ir sukamasis poveikis"}
],
sources:[
{t:"OpenStax College Physics – Stability",u:"https://openstax.org/books/college-physics-2e/pages/9-3-stability"},
{t:"OpenStax College Physics – The Second Condition for Equilibrium",u:"https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium"},
{t:"Wikipedia – Center of mass",u:"https://en.wikipedia.org/wiki/Center_of_mass"},
{t:"Wikipedia – Centroid",u:"https://en.wikipedia.org/wiki/Centroid"},
{t:"Wikipedia – Mechanical equilibrium",u:"https://en.wikipedia.org/wiki/Mechanical_equilibrium"},
{t:"Wikipedia – Torque",u:"https://en.wikipedia.org/wiki/Torque"},
{t:"Vikipedija – Jėgos momentas",u:"https://lt.wikipedia.org/wiki/Jėgos_momentas"},
{t:"Vikipedija – Masės centras",u:"https://lt.wikipedia.org/wiki/Masės_centras"},
{t:"UNLV Physics – Balancing bird and center of mass",u:"https://www.physics.unlv.edu/~jeffery/astro/mechanics/center_of_mass_balancing_bird.html"},
{t:"Arizona State University – Balancing Bird demo",u:"https://pirt.asu.edu/demos/1J20.35"},
{t:"Wikipedia – Bicycle gearing",u:"https://en.wikipedia.org/wiki/Bicycle_gearing"}
]
};
