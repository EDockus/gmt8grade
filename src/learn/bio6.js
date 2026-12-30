LEARN["bio6"]={
cards:[
{k:"hook",e:"🍕",t:"Kas atnešė picos kvapą iki tavo nosies?",x:"Virtuvėje kažkas atidarė picos dėžę. Po minutės kvapą užuodi ir tu – kitame kambario gale. Niekas jo nenešė. Kvapo molekulės atkeliavo <b>pačios</b>."},
{k:"guess",q:"Pro mikroskopą matai: žiedadulkių dalelytės vandenyje be perstojo trūkčioja zigzagais. Kodėl?",opts:["Jos gyvos ir plaukia","Jas daužo vandens molekulės","Jas neša vandens srovė"],a:1,x:"Negyvos dulkės trūkčioja lygiai taip pat – vadinasi, tai ne gyvybė. Dalelytes stumdo nematomos vandens molekulės."},
{k:"idea",e:"🔬",t:"Brauno judėjimas",big:"R. Braunas · 1827 m.",x:"Škotų botanikas pro mikroskopą pastebėjo šį zigzaginį šokį. Vandens molekulės nuolat chaotiškai laksto ir daužo dalelytę iš visų pusių <b>nevienodai</b> – ji šokinėja tai šen, tai ten."},
{k:"analogy",e:"🏐",t:"Kamuolys virš koncerto minios",x:"Iš toli rankų nematai – matai tik kamuolį, šokinėjantį į visas puses. Kamuolys – žiedadulkės dalelytė, rankos – vandens molekulės."},
{k:"pick",q:"Kodėl žiedadulkių dalelytės ramiai stovinčiame vandenyje juda zigzagais?",opts:["Jas netolygiai daužo vandens molekulės","Jos gyvos ir plaukia","Jas traukia Žemė","Jas šildo mikroskopo šviesa"],why:"Tai Brauno judėjimas – įrodymas, kad molekulės niekada nestovi vietoje."},
{k:"guess",q:"Į šaltą ir į karštą vandenį įmerki po arbatos pakelį. Kur spalva pasklis greičiau?",opts:["Šaltame","Karštame","Vienodai"],a:1,x:"Kuo aukštesnė temperatūra, tuo greičiau juda molekulės – ir tuo greičiau jos pasklinda. Šis sklidimas turi vardą: <b>difuzija</b>."},
{k:"idea",e:"🧪",t:"Difuzija",big:"daug → mažai",x:"Dalelės savaime sklinda iš ten, kur jų <b>daug</b> (didelė koncentracija), ten, kur jų <b>mažai</b>, kol pasiskirsto tolygiai."},
{k:"flow",t:"Dažų lašas stiklinėje",steps:[{e:"💧",x:"Lašas: dažų daug vienoje vietoje"},{e:"🌀",x:"Dalelės atsitiktinai sklinda"},{e:"🥤",x:"Visas vanduo vienodos spalvos"}],x:"Koncentracijų skirtumas – <b>koncentracijos gradientas</b>. Kai jo nebelieka, dalelės vis tiek juda, bet spalva nebesikeičia."},
{k:"fill",q:"Difuzijos metu dalelės savaime sklinda iš ten, kur jų koncentracija ___.",opts:["didesnė","mažesnė","tokia pati"],why:"Iš ten, kur jų daug, ten, kur mažai – pagal koncentracijos gradientą."},
{k:"tf",q:"Kad vyktų difuzija, ląstelė turi eikvoti energiją.",a:false,why:"Nereikia: viską atlieka atsitiktinis pačių molekulių judėjimas."},
{k:"pick",q:"Kada difuzija vyksta greičiau?",opts:["Kai temperatūra aukštesnė","Kai temperatūra žemesnė","Kai koncentracija visur vienoda"],why:"Šiltesnės dalelės juda greičiau. O kai koncentracijos vienodos, bendro sklidimo nebelieka."},
{k:"guess",q:"Agurko griežinėlį pabarstai druska. Kas bus po 10 minučių?",opts:["Niekas nepasikeis","Jis išsipūs","Jis aptaps vandeniu"],a:2,x:"Vanduo iš agurko ląstelių išeina į išorę – ten, kur druskos daugiau. Tai <b>osmosas</b>."},
{k:"idea",e:"💧",t:"Osmosas",big:"vanduo → kur „sūriau“",x:"Tai <b>vandens</b> difuzija pro <b>pusiau laidžią membraną</b> ten, kur ištirpusių medžiagų daugiau (o vandens – mažiau)."},
{k:"analogy",e:"🍝",t:"Membrana – kaip makaronų kiaurasamtis",x:"Vanduo prabėga, makaronai lieka. Pusiau laidi membrana praleidžia mažas vandens molekules, o ištirpusių medžiagų (druskos, cukraus) – ne."},
{k:"fill",q:"Osmoso metu pro pusiau laidžią membraną juda ___.",opts:["vanduo","druska","cukrus"],why:"Druska ir cukrus pro membraną nepraeina – juda tik tirpiklis, t. y. vanduo."},
{k:"vs",t:"Difuzija ar osmosas?",cols:[{e:"🧪",h:"Difuzija",items:["Juda bet kokios dalelės","Membranos nereikia","Iš daug į mažai"]},{e:"💧",h:"Osmosas",items:["Juda tik vanduo","Būtina pusiau laidi membrana","Ten, kur ištirpusių medžiagų daugiau"]}]},
{k:"parts",t:"Ląstelė ir osmosas: kas nutinka?",items:[
 {e:"🩸",h:"Eritrocitas gryname vandenyje",x:"Vanduo plūsta į vidų – ląstelė pučiasi ir gali sprogti."},
 {e:"🧂",h:"Eritrocitas sūriame tirpale",x:"Vanduo išeina – ląstelė susitraukia ir susiraukšlėja."},
 {e:"🌱",h:"Augalo ląstelė vandenyje",x:"Išbrinksta, bet sienelė neleidžia sprogti. Todėl palaistytas augalas standus."},
 {e:"🥀",h:"Augalo ląstelė sūriame tirpale",x:"Netenka vandens ir suglemba – augalas vysta."}]},
{k:"bins",q:"Koks tai reiškinys – difuzija ar osmosas?",bins:["Difuzija","Osmosas"],items:[["Kvapas pasklinda kambaryje",0],["Druska pabarstytas agurkas „verkia“",1],["Dažų lašas nudažo vandenį",0],["Eritrocitas pučiasi gryname vandenyje",1],["Deguonis pereina į kraują",0],["Bulvė traukiasi sūriame vandenyje",1]],why:"Jei pro ląstelės membraną juda vanduo – osmosas. Jei sklinda pačios dalelės – difuzija."},
{k:"pick",q:"Kuo osmosas skiriasi nuo difuzijos?",opts:["Juda tik vanduo ir būtina membrana","Osmosui reikia ląstelės energijos","Osmoso metu juda druska","Niekuo – tai tas pats"],why:"Osmosas – atskiras difuzijos atvejis: vanduo, pusiau laidi membrana, kryptis – kur ištirpusių medžiagų daugiau."},
{k:"sort",q:"Agurką pabarstei druska. Sudėk įvykius nuo pirmo iki paskutinio",items:["Druska ištirpsta ant agurko paviršiaus","Išorėje ištirpusių medžiagų daugiau nei ląstelėse","Vanduo pro membranas išeina iš ląstelių","Agurkas suglemba, lėkštėje – bala"],why:"Vanduo visada juda ten, kur ištirpusių medžiagų daugiau."},
{k:"analogy",e:"🎲",t:"Ląstelėje nėra vairuotojo",x:"Vienas kauliuko metimas – loterija, milijonas metimų – tiksli statistika. Molekulės irgi juda atsitiktinai, bet jų tiek daug, kad medžiagos patikimai pasiekia savo vietą, o fermentai „suranda“ savo medžiagas."},
{k:"tf",q:"Vienos molekulės kelio nenuspėsi, bet bendras sklidimas iš daug į mažai – nuspėjamas.",a:true,why:"Iš daugybės atsitiktinių judesių susidaro tvarkingas rezultatas – difuzija ir osmosas."},
{k:"tf",q:"Brauno judėjimas įrodo, kad žiedadulkių dalelytės yra gyvos.",a:false,why:"Jis įrodo, kad nuolat chaotiškai juda nematomos skysčio molekulės – jos ir stumdo dalelytę."},
{k:"memo",t:"Trys žodžiai – trys paveikslėliai",x:"<b>Braunas</b> – dalelytę daužo molekulės 🏐<br><b>Difuzija</b> – iš daug į mažai 🧪<br><b>Osmosas</b> – vanduo pro membraną ten, kur „sūriau“ 🥒"},
{k:"pick",q:"Kaip picos kvapas iš virtuvės pasiekia nosį kitame kambario gale?",opts:["Difuzija: molekulės pačios pasklido ore","Osmosas pro kambario sienas","Kvapo molekules atnešė energiją eikvojančios ląstelės"],why:"Kvapo molekulės atsitiktinai juda iš ten, kur jų daug, ten, kur mažai. Oro srovės kvapą išnešioja dar greičiau."}
],
videos:[
{id:"4m5JnJBq2AU",t:"What Is Brownian Motion? | Properties of Matter | Chemistry | FuseSchool",lang:"en",min:3,why:"animacija: kaip molekulės daužo dalelytę ir kodėl ji juda zigzagais"},
{id:"PRi6uHDKeW4",t:"Transport in Cells: Diffusion and Osmosis | Cells | Biology | FuseSchool",lang:"en",min:4,why:"difuzija ir osmosas ląstelėje vienoje trumpoje animacijoje"},
{id:"jhszFBtBPoI",t:"Diffusion",lang:"en",min:8,why:"Amoeba Sisters: koncentracijos gradientas ir kas greitina difuziją"}
],
sources:[
{t:"OpenStax Biology 2e – 5.2 Passive Transport",u:"https://openstax.org/books/biology-2e/pages/5-2-passive-transport"},
{t:"Vikipedija – Osmosas",u:"https://lt.wikipedia.org/wiki/Osmosas"},
{t:"Vikipedija – Brauno judėjimas",u:"https://lt.wikipedia.org/wiki/Brauno_judėjimas"},
{t:"Wikipedia – Brownian motion",u:"https://en.wikipedia.org/wiki/Brownian_motion"},
{t:"Wikipedia – Osmosis",u:"https://en.wikipedia.org/wiki/Osmosis"},
{t:"Vikipedija – Difuzija",u:"https://lt.wikipedia.org/wiki/Difuzija"}
]
};
