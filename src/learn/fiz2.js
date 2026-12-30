LEARN["fiz2"]={
cards:[
{k:"hook",e:"🪑",t:"Kodėl neprasmengi pro kėdę?",x:"Atomai beveik tušti, bet kėdė tave laiko. O Žemė tuo pat metu traukia žemyn. Čia dirba dvi iš <b>keturių</b> jėgų, valdančių visą Visatą."},
{k:"guess",q:"Kuri iš keturių sąveikų silpniausia?",opts:["Gravitacinė","Elektromagnetinė","Stiprioji","Silpnoji"],a:0,x:"Gravitacinė! Mažas magnetukas pakelia sąvaržėlę, nors ją žemyn traukia visa Žemė. Gravitaciją jaučiame tik todėl, kad planetų masės milžiniškos."},
{k:"idea",e:"🤝",t:"Sąveika ir jėga",big:"4 fundamentaliosios sąveikos",x:"<b>Sąveika</b> – kūnų ar dalelių poveikis vienas kitam. <b>Jėga</b> – jos matas: kaip stipriai ir kuria kryptimi. Visos jėgos kyla iš keturių pagrindinių sąveikų."},
{k:"parts",t:"Keturios fundamentaliosios sąveikos",items:[
 {e:"🌍",h:"Gravitacinė",x:"Veikia viską, kas turi masę. Tik traukia. Nuotolis begalinis."},
 {e:"⚡",h:"Elektromagnetinė",x:"Veikia krūvį turinčias daleles. Traukia arba stumia. Nuotolis begalinis."},
 {e:"💪",h:"Stiprioji",x:"Klijuoja kvarkus, laiko protonus ir neutronus branduolyje. Nuotolis – apie 10⁻¹⁵ m."},
 {e:"☢️",h:"Silpnoji",x:"Neutroną verčia protonu – elementas virsta kitu. Nuotolis – apie 10⁻¹⁸ m."}]},
{k:"pick",q:"Kuri sąveika laiko Mėnulį orbitoje aplink Žemę?",opts:["Gravitacinė","Elektromagnetinė","Stiprioji","Silpnoji"],why:"Mėnulis ir Žemė turi masę, o gravitacija siekia be galo toli."},
{k:"vs",t:"Elektromagnetinė: traukia ar stumia?",cols:[
 {e:"🧲",h:"Traukia",items:["Skirtingi krūviai: + ir −","Branduolys ir elektronai"]},
 {e:"↔️",h:"Stumia",items:["Vienodi krūviai: + + arba − −","Du protonai"]}]},
{k:"pick",q:"Du protonai branduolyje stumia vienas kitą. Kodėl branduolys nesubyra?",opts:["Juos laiko stiprioji sąveika","Juos laiko gravitacinė sąveika","Juos laiko aplink skriejantys elektronai","Branduolyje protonai netenka krūvio"],why:"Branduolio dydžio atstumais stiprioji sąveika stipresnė už elektromagnetinę stūmą."},
{k:"flow",t:"Nuo stipriausios iki silpniausios",steps:[{e:"💪",x:"Stiprioji"},{e:"⚡",x:"Elektromagnetinė"},{e:"☢️",x:"Silpnoji"},{e:"🌍",x:"Gravitacinė"}],x:"Stiprioji už gravitacinę stipresnė apie 10³⁸ kartų, bet veikia tik branduolio viduje."},
{k:"sort",q:"Sudėk fundamentaliąsias sąveikas nuo stipriausios iki silpniausios",items:["Stiprioji","Elektromagnetinė","Silpnoji","Gravitacinė"]},
{k:"analogy",e:"🏀",t:"Bozonas – kaip perduodamas kamuolys",x:"Du krepšininkai, mėtydami kamuolį, veikia vienas kitą nesiliesdami. Dalelės sąveikauja panašiai – keisdamosi <b>bozonais</b>, sąveikos nešėjais."},
{k:"parts",t:"Kuris bozonas ką neša?",items:[
 {e:"💡",h:"Fotonas",x:"Neša elektromagnetinę. Šviesos kvantas – mažiausia nedaloma jos porcija. Be masės ir krūvio."},
 {e:"🧴",h:"Gliuonas",x:"Neša stipriąją. „Klijuoja“ kvarkus (angl. <i>glue</i> – klijai)."},
 {e:"🔀",h:"W ir Z bozonai",x:"Neša silpnąją sąveiką."},
 {e:"❓",h:"Gravitonas",x:"Turėtų nešti gravitacinę, bet dar neatrastas."}]},
{k:"fill",q:"Elektromagnetinę sąveiką perneša ___ .",opts:["fotonas","gliuonas","W bozonas","gravitonas"],why:"Fotonas – šviesos kvantas. Gliuonas neša stipriąją, W ir Z – silpnąją sąveiką."},
{k:"idea",e:"🚲",t:"Elektromagnetinė – kasdienybės sąveika",x:"Ji laiko elektronus prie branduolio ir jungia atomus į molekules. Todėl <b>trintis, tamprumas, šviesa ir elektra</b> – irgi elektromagnetinė sąveika."},
{k:"bins",q:"Kuri fundamentalioji sąveika tai lemia?",bins:["Gravitacinė","Elektromagnetinė","Stiprioji"],items:[["Žemė skrieja aplink Saulę",0],["Elektronai laikosi prie branduolio",1],["Kvarkai laikosi protone",2],["Atomai jungiasi į molekulę",1],["Krinta obuolys",0],["Protonai ir neutronai laikosi branduolyje",2],["Trintis stabdant dviratį",1]],why:"Trintis kyla tarp besiliečiančių paviršių atomų, o juos valdo elektromagnetinė sąveika."},
{k:"idea",e:"🔋",t:"Elektros krūvis",big:"e = 1,6·10⁻¹⁹ C",x:"Krūvis matuojamas <b>kulonais (C)</b>. Mažiausia jo porcija – <b>elementarusis krūvis e</b>. Protono krūvis +e, elektrono −e."},
{k:"steps",t:"Kiek elektronų krūvių sudaro 1 C?",steps:[
 "Vieno elektrono krūvio dydis: e = 1,6·10⁻¹⁹ C.",
 "Dalijame: 1 C : 1,6·10⁻¹⁹ C.",
 "1 : 1,6 = 0,625, o 1 : 10⁻¹⁹ = 10¹⁹.",
 "0,625·10¹⁹ = <b>6,25·10¹⁸</b> (su tikslesniu e – 6,24·10¹⁸)."],a:"1 C = 6,24·10¹⁸ elektronų krūvių."},
{k:"pick",q:"Koks vieno protono krūvis kulonais?",opts:["+1,6·10⁻¹⁹ C","−1,6·10⁻¹⁹ C","+1 C","0 C"],why:"Tokio pat dydžio kaip elektrono, tik teigiamas: +e."},
{k:"vs",t:"Kvarkų krūviai",cols:[
 {e:"⬆️",h:"Up (u)",items:["Krūvis +⅔","Protone – du","Neutrone – vienas"]},
 {e:"⬇️",h:"Down (d)",items:["Krūvis −⅓","Protone – vienas","Neutrone – du"]}]},
{k:"steps",t:"Kodėl protono (up, up, down) krūvis +1?",steps:[
 "Sudedame kvarkų krūvius: +⅔ + ⅔ − ⅓.",
 "+⅔ + ⅔ = +4⁄3.",
 "4⁄3 − ⅓ = 3⁄3 = <b>+1</b>."],a:"Protono krūvis +1, t. y. +e."},
{k:"num",q:"Neutronas = up + down + down. Up krūvis +⅔, down −⅓. Koks neutrono krūvis?",num:0,tol:0,unit:"e",why:"+⅔ − ⅓ − ⅓ = 0. Todėl neutronas neutralus."},
{k:"flow",t:"Silpnoji sąveika: beta skilimas",steps:[{e:"⚪",x:"Neutronas branduolyje"},{e:"🔀",x:"Vienas down virsta up"},{e:"➕",x:"Neutronas tapo protonu"},{e:"💨",x:"Išlekia elektronas ir antineutrinas"}],x:"Protonų padaugėjo – elementas kitas: anglis-14 → azotas-14. Neutrinas – labai lengva, bekrūvė, su medžiaga beveik nesąveikaujanti dalelė."},
{k:"pick",q:"Dėl kurios sąveikos anglis-14 virsta azotu-14 (neutronas virsta protonu)?",opts:["Silpnosios","Stipriosios","Gravitacinės","Elektromagnetinės"],why:"Tik silpnoji sąveika neutroną paverčia protonu. Jos nešėjai – W ir Z bozonai."},
{k:"tf",q:"Gravitacija gali ir traukti, ir stumti.",a:false,why:"Gravitacija tik traukia. Ir traukti, ir stumti gali elektromagnetinė – priklauso nuo krūvių ženklų."},
{k:"fill",q:"Kvarkus protone „klijuoja“ ___ .",opts:["gliuonai","fotonai","gravitonai"],why:"Gliuonas – stipriosios sąveikos nešėjas."},
{k:"pick",q:"Kuri sąveika neleidžia tau prasmegti pro kėdę?",opts:["Elektromagnetinė","Gravitacinė","Stiprioji","Silpnoji"],why:"Atomų elektronai (− ir −) stumia vieni kitus. O prie kėdės tave spaudžia gravitacija."}
],
videos:[
{id:"5OFu2pmTB2s",t:"Fundamentalios fizikinės jėgos",lang:"lt",min:4,why:"keturios fundamentaliosios sąveikos lietuviškai"},
{id:"a-6skWBuHaE",t:"The Four Fundamental Forces Of Physics Explained",lang:"en",min:4,why:"visos keturios sąveikos ir jų nešėjai per 4 minutes"},
{id:"Yv3EMq2Dgq8",t:"Strong Interaction: The Four Fundamental Forces of Physics #1a",lang:"en",min:4,why:"kaip stiprioji sąveika laiko kvarkus ir branduolį"}
],
sources:[
{t:"CERN – The Standard Model",u:"https://home.cern/science/physics/standard-model"},
{t:"OpenStax College Physics – The Four Basic Forces: An Introduction",u:"https://openstax.org/books/college-physics-2e/pages/4-8-extended-topic-the-four-basic-forces-an-introduction"},
{t:"OpenStax College Physics – Quarks: Is That All There Is?",u:"https://openstax.org/books/college-physics-2e/pages/33-5-quarks-is-that-all-there-is"},
{t:"Vikipedija – Fundamentalioji sąveika",u:"https://lt.wikipedia.org/wiki/Fundamentalioji_sąveika"},
{t:"Wikipedia – Fundamental interaction",u:"https://en.wikipedia.org/wiki/Fundamental_interaction"},
{t:"Wikipedia – Weak interaction",u:"https://en.wikipedia.org/wiki/Weak_interaction"},
{t:"Vikipedija – Kulonas",u:"https://lt.wikipedia.org/wiki/Kulonas"},
{t:"Vikipedija – Fotonas",u:"https://lt.wikipedia.org/wiki/Fotonas"}
]
};
