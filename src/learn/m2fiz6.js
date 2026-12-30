LEARN["m2fiz6"]={
cards:[
{k:"hook",e:"🌍",t:"Ar gali vienas žmogus pakelti Žemę?",x:"Archimedas gyrėsi: „Duokite man atramos tašką, ir aš pajudinsiu Žemę!“ Tik vieną smulkmeną jis nutylėjo…"},
{k:"guess",q:"600 N krovinį keli skridiniu, kurio ašis pritvirtinta prie lubų (be trinties). Kokia jėga trauki virvę?",opts:["300 N","600 N","1200 N"],a:1,x:"Nekilnojamasis skridinys jėgos nelaimi – tik keičia jos <b>kryptį</b>. Patogiau, ne lengviau."},
{k:"parts",t:"Ką moka paprastieji mechanizmai?",items:[
 {e:"💪",h:"Keičia jėgos dydį",x:"Maža jėga pakeli sunkų krovinį."},
 {e:"↩️",h:"Keičia jėgos kryptį",x:"Trauki žemyn – krovinys kyla."},
 {e:"📏",h:"Perduoda jėgą per atstumą",x:"Spaudi vieną sverto galą – veikia kitas."},
 {e:"🚫",h:"Darbo nesumažina",x:"Džaulių nesutaupai nė vieno."}]},
{k:"vs",t:"Dvi mechanizmų šeimos",cols:[
 {e:"⚖️",h:"Sverto šeima",items:["Svertas","Skridinys","Ratas su ašimi"]},
 {e:"📐",h:"Nuožulniosios plokštumos šeima",items:["Nuožulnioji plokštuma","Sraigtas – apvyniota aplink ašį","Pleištas – dviguba plokštuma"]}]},
{k:"bins",q:"Kurio paprastojo mechanizmo šeimai priklauso šis daiktas?",bins:["Sverto","Nuožulniosios plokštumos"],items:[["Replės",0],["Rampa",1],["Kirvio ašmenys",1],["Skridinys",0],["Varžtas",1],["Sūpuoklės",0],["Laužtuvas",0]],why:"Ašmenys – pleištas, varžtas – sraigtas, o skridinys – sverto atmaina."},
{k:"parts",t:"Iš ko sudarytas svertas?",items:[
 {e:"🔺",h:"Atrama",x:"Taškas, apie kurį svertas sukasi."},
 {e:"📏",h:"Petys",x:"Atstumas nuo atramos iki jėgos veikimo linijos."},
 {e:"🪨",h:"Apkrova",x:"Kūnas, kurį keliame."},
 {e:"✋",h:"Veikianti jėga",x:"Jėga kitame sverto gale (atsvara)."}]},
{k:"idea",e:"⚖️",t:"Sverto pusiausvyra",big:"F₁ / F₂ = l₂ / l₁",x:"Kitaip: F₁·l₁ = F₂·l₂. Kuo ilgesnis petys, tuo mažesnės jėgos reikia. Kaip sūpuoklėse: lengvesnis sėdasi toliau nuo atramos."},
{k:"steps",t:"Akmuo sveria 400 N. Sverto pečiai: 0,2 m ir 0,8 m. Kokios jėgos reikia ilgajame gale?",steps:[
 "F₁·l₁ = F₂·l₂, todėl F₂ = F₁·l₁ / l₂.",
 "F₂ = 400 · 0,2 / 0,8 = <b>100 N</b>.",
 "Petys 4 kartus ilgesnis – jėga 4 kartus mažesnė."],a:"F₂ = 100 N."},
{k:"num",q:"Laužtuvu keli 600 N akmenį. Akmuo – ant 0,3 m peties, tu spaudi 0,9 m petį. Kokios jėgos reikia?",num:200,tol:0.1,unit:"N",why:"F₂ = 600 · 0,3 / 0,9 = 200 N."},
{k:"idea",e:"🥇",t:"Auksinė mechanikos taisyklė",big:"F₁·s₁ = F₂·s₂",x:"Kiek kartų laimi jėgos, tiek kartų pralaimi kelio. Akmuo (400 N) pakyla 0,1 m – tavo galas (100 N) nusileidžia 0,4 m. Darbas tas pats: 40 J."},
{k:"fill",q:"Kiek kartų laimime jėgos, tiek kartų pralaimime ___.",opts:["kelio","darbo","masės","galios"],why:"Jėga mažesnė, kelias ilgesnis, o darbas tas pats."},
{k:"vs",t:"Du skridiniai",cols:[
 {e:"📌",h:"Nekilnojamasis",items:["Ašis pritvirtinta","Jėgos nelaimi","Keičia jėgos kryptį","Virvės – tiek pat"]},
 {e:"🏗️",h:"Kilnojamasis",items:["Kyla kartu su kroviniu","Jėgos laimi 2 kartus","Virvės – 2 kartus daugiau"]}]},
{k:"steps",t:"60 kg krovinį keliame į 8 m (g ≈ 10 m/s²). Kokios jėgos ir kiek virvės reikia?",steps:[
 "Sunkio jėga: 60 · 10 = <b>600 N</b>.",
 "Nekilnojamasis: 600 N, virvės 8 m.",
 "Kilnojamasis: <b>300 N</b>, virvės <b>16 m</b>.",
 "Darbas abiem atvejais – 4800 J."],a:"Nekilnojamasis: 600 N, 8 m. Kilnojamasis: 300 N, 16 m."},
{k:"num",q:"Krovinį vienu kilnojamuoju skridiniu reikia pakelti 5 m. Kiek metrų virvės teks ištraukti?",num:10,tol:0.01,unit:"m",why:"Kelio pralaimi 2 kartus: 2 · 5 = 10 m."},
{k:"idea",e:"📐",t:"Nuožulnioji plokštuma",big:"F·l = Fₛ·h",x:"Užuot kėlęs stačiai aukštyn didele jėga, stumi ilgesniu nuožulniu keliu mažesne. Kuo plokštuma ilgesnė (nuolaidesnė), tuo mažesnės jėgos reikia."},
{k:"steps",t:"100 kg statinė ridenama 6 m plokštuma į 1,5 m aukštį (be trinties, g ≈ 10 m/s²). Kokios jėgos reikia?",steps:[
 "Sunkio jėga: Fₛ = 100 · 10 = 1000 N.",
 "A = Fₛ·h = 1000 · 1,5 = <b>1500 J</b>.",
 "F = A / l = 1500 / 6 = <b>250 N</b>."],a:"F = 250 N – 4 kartus mažiau, bet kelias 4 kartus ilgesnis."},
{k:"num",q:"500 N dėžę stumi 4 m ilgio rampa į 1 m aukštį (be trinties). Kokios jėgos reikia?",num:125,tol:0.1,unit:"N",why:"F = Fₛ·h / l = 500 · 1 / 4 = 125 N."},
{k:"memo",t:"Nemokamų džaulių nebūna",x:"Mechanizmas – tarsi keitykla: jėgą išmaino į kelią, bet darbo nepadaugina. <b>Energijos tvermė</b>: krovinio potencinė energija padidėja tiek pat, kad ir kaip jį keltum."},
{k:"pick",q:"Kodėl joks mechanizmas neleidžia sutaupyti darbo?",opts:["Dėl energijos tvermės dėsnio","Dėl per trumpų sverto pečių","Dėl per mažos žmogaus jėgos"],why:"Krovinio Eₚ padidėja m·g·h – nesvarbu, kokiu būdu jį keli."},
{k:"idea",e:"🎯",t:"Naudingumo koeficientas",big:"η = Aₙ / Aᵥ · 100 %",x:"<b>Naudingasis</b> Aₙ – darbas be nuostolių (pakelti: m·g·h). <b>Visas</b> Aᵥ – kiek atlieki iš tikrųjų. Jis didesnis dėl trinties ir mechanizmo svorio, todėl η visada mažesnis už 100 %."},
{k:"num",q:"Naudingasis darbas 800 J, visas atliktas darbas 1000 J. Koks naudingumo koeficientas?",num:80,tol:0.1,unit:"%",why:"η = 800 / 1000 · 100 % = 80 %."},
{k:"tf",q:"Gerai sutepto realaus mechanizmo naudingumo koeficientas gali būti lygus 100 %.",a:false,why:"Trinties visiškai nepanaikinsi, be to, tenka judinti paties mechanizmo dalis."},
{k:"sort",q:"600 N krovinys, trinties nėra. Surikiuok nuo mažiausios reikalingos jėgos iki didžiausios.",items:["Svertas: tavo petys 6 kartus ilgesnis","12 m plokštuma į 3 m aukštį","Kilnojamasis skridinys","Nekilnojamasis skridinys"],why:"100 N, 150 N, 300 N ir 600 N."},
{k:"pick",q:"Archimedas žadėjo svertu pajudinti Žemę. Ką jis nutylėjo?",opts:["Sverto galą tektų stumti neįsivaizduojamai toli","Svertas tik keičia jėgos kryptį","Sunkiems kūnams sverto taisyklė negalioja"],why:"Milžiniškas jėgos laimėjimas – toks pat milžiniškas kelio pralaimėjimas."}
],
videos:[
{id:"xZnAU8QBeS0",t:"PAPRASTIEJI MECHANIZMAI | 9 klasė (Fizika)",lang:"lt",min:4,why:"Trumpa lietuviška paprastųjų mechanizmų apžvalga"},
{id:"xkR_BscCiX4",t:"The golden rule of mechanics",lang:"en",min:4,why:"Bandymai su svertu: laimi jėgos – pralaimi kelio; Archimedo svertas Žemei"},
{id:"YlYEi0PgG1g",t:"The mighty mathematics of the lever - Andy Peterson and Zack Patterson",lang:"en",min:5,why:"Animacija apie sverto pečius ir pusiausvyrą sūpuoklėse"}
],
sources:[
{t:"OpenStax Physics – 9.3 Simple Machines",u:"https://openstax.org/books/physics/pages/9-3-simple-machines"},
{t:"OpenStax College Physics 2e – 9.5 Simple Machines",u:"https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines"},
{t:"Wikipedia – Simple machine",u:"https://en.wikipedia.org/wiki/Simple_machine"},
{t:"Vikipedija – Svertas",u:"https://lt.wikipedia.org/wiki/Svertas"},
{t:"Vikipedija – Skridinys",u:"https://lt.wikipedia.org/wiki/Skridinys"},
{t:"Vikipedija – Nuožulnioji plokštuma",u:"https://lt.wikipedia.org/wiki/Nuožulnioji_plokštuma"},
{t:"Wikipedia – Pulley",u:"https://en.wikipedia.org/wiki/Pulley"},
{t:"Wikipedia – Lever",u:"https://en.wikipedia.org/wiki/Lever"}
]
};
