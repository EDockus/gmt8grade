LEARN["bio3"]={
cards:[
{k:"hook",e:"🍳",t:"Kodėl kepto kiaušinio nebeatkepsi atgal?",x:"Skaidrus baltymas keptuvėje pabąla ir sukietėja visam laikui. Atsakymas slypi molekulių <b>formoje</b> – ta pati taisyklė valdo ir tavo kūną."},
{k:"guess",q:"Kas bendra tarp baltymo, DNR ir krakmolo?",opts:["Visi – grandinės iš pasikartojančių grandžių","Visi netirpsta vandenyje","Visi saugo energiją"],a:0,x:"Tai <b>polimerai</b>: didelės molekulės iš daug mažų vienetų – <b>monomerų</b>, sujungtų į grandinę. Kaip karoliai iš karoliukų."},
{k:"vs",t:"Biologinis polimeras ← jo monomeras",cols:[
 {e:"🥩",h:"Baltymai",items:["← aminorūgštys","Jungia peptidinis ryšys"]},
 {e:"🧬",h:"Nukleorūgštys",items:["← nukleotidai","DNR ir RNR"]},
 {e:"🍞",h:"Polisacharidai",items:["← monosacharidai","Krakmolas ← gliukozė"]}]},
{k:"pick",q:"Kuri pora „polimeras – jo monomeras“ teisinga?",opts:["Krakmolas – gliukozė","Baltymas – nukleotidas","DNR – aminorūgštis","Riebalai – monosacharidas"],why:"Baltymai – iš aminorūgščių, DNR – iš nukleotidų. Riebalai apskritai nėra polimeras."},
{k:"parts",t:"Aminorūgštis: 4 dalys prie centrinės anglies",items:[
 {e:"🔵",h:"Amino grupė –NH₂",x:"Ja jungiamasi prie kitos aminorūgšties."},
 {e:"🔴",h:"Karboksigrupė –COOH",x:"Antrasis „kabliukas“ jungtis."},
 {e:"⚪",h:"Vandenilio atomas",x:"Tiesiog H."},
 {e:"🎨",h:"Šoninė grupė R",x:"Kiekvienos iš 20 aminorūgščių vis kitokia."}]},
{k:"flow",t:"Kaip susidaro peptidinis ryšys",steps:[{e:"🔴",x:"Vienos aminorūgšties –COOH"},{e:"🔵",x:"Kitos aminorūgšties –NH₂"},{e:"💧",x:"Atskyla vandens molekulė"},{e:"🔗",x:"Kovalentinis ryšys C–N"}],x:"Daug taip sujungtų aminorūgščių – <b>polipeptidas</b>."},
{k:"fill",q:"Susidarant peptidiniam ryšiui atskyla ___ molekulė.",opts:["vandens","deguonies","gliukozės"],why:"–COOH netenka OH, –NH₂ netenka H – kartu tai H₂O."},
{k:"flow",t:"Baltymo sandaros lygiai",steps:[{e:"📿",x:"Pirminė: aminorūgščių seka"},{e:"🌀",x:"Antrinė: spiralė, klostė"},{e:"🧶",x:"Tretinė: erdvinė forma"},{e:"🧩",x:"Ketvirtinė: kelios grandinės kartu"}]},
{k:"analogy",e:"🔑",t:"Fermentas – raktas, forma nusprendžia funkciją",x:"<b>Fermentai</b> – baltymai, biologiniai katalizatoriai: pagreitina reakcijas, o patys nesunaudojami. Tinka medžiagai kaip raktas spynai. Deformuotas raktas (denatūruotas baltymas) nebeatrakina."},
{k:"tf",q:"Fermentas per reakciją sunaudojamas, todėl kaskart reikia naujo.",a:false,why:"Katalizatorius reakciją tik pagreitina ir lieka nepakitęs – tas pats fermentas dirba vėl ir vėl."},
{k:"idea",e:"🧈",t:"Lipidai – vandens nemėgstanti kompanija",big:"lipidai ≠ riebalai",x:"Netirpsta vandenyje, tirpsta organiniuose tirpikliuose. <b>Nėra polimerai.</b> 4 rūšys: riebalai, fosfolipidai, vaškai, steroidai. Riebalai = glicerolis + 3 riebalų rūgštys."},
{k:"vs",t:"Riebalų rūgštis: C–H grandinė su –COOH gale",cols:[
 {e:"📏",h:"Sočioji",items:["Tik viengubos C–C jungtys","Grandinė tiesi"]},
 {e:"↩️",h:"Nesočioji",items:["Bent viena dviguba C=C jungtis","Grandinė sulinkusi"]}]},
{k:"tf",q:"Visi lipidai yra riebalai.",a:false,why:"Atvirkščiai: visi riebalai – lipidai, bet lipidai dar yra fosfolipidai, vaškai ir steroidai."},
{k:"parts",t:"Fosfolipidas – membranos plyta",items:[
 {e:"🔵",h:"Galvutė",x:"Su fosfato grupe. <b>Hidrofilinė</b> – „mėgsta“ vandenį."},
 {e:"〰️",h:"Dvi uodegėlės",x:"Riebalų rūgštys. <b>Hidrofobinės</b> – vandens „bijo“."},
 {e:"🥪",h:"Dvigubas sluoksnis",x:"Galvutės atsisuka į vandenį, uodegėlės slepiasi viduje. Tai ir yra ląstelės membrana."}]},
{k:"pick",q:"Kuri fosfolipido dalis membranoje slepiasi nuo vandens?",opts:["Hidrofobinės uodegėlės","Hidrofilinė galvutė","Fosfato grupė"],why:"Hidrofobinis – vandens vengiantis. Uodegėlės sulenda į sluoksnio vidų, o hidrofilinės galvutės lieka prie vandens."},
{k:"vs",t:"Kas praeis pro membraną?",cols:[
 {e:"🟢",h:"Laisvai",items:["Mažos nepolinės: O₂, CO₂","Riebaluose tirpios medžiagos"]},
 {e:"🟡",h:"Vanduo",items:["Lėtai","Arba pro specialius kanalus"]},
 {e:"🔴",h:"Tik per baltymus",items:["Jonai (Na⁺)","Gliukozė, aminorūgštys"]}]},
{k:"bins",q:"Ar ši dalelė pati praeina pro ląstelės membraną, ar jai reikia baltymo nešiklio?",bins:["Praeina pati","Reikia baltymo"],items:[["O₂",0],["Na⁺ jonas",1],["CO₂",0],["Gliukozė",1],["Aminorūgštis",1]],why:"Membranos vidus hidrofobinis: jonų ir didelių polinių molekulių jis nepraleidžia."},
{k:"vs",t:"Angliavandeniai: 1, 2, daug",cols:[
 {e:"🍬",h:"Monosacharidai",items:["1 grandis","Gliukozė, fruktozė, galaktozė","Greita energija"]},
 {e:"🍭",h:"Disacharidai",items:["2 grandys","Sacharozė, laktozė, maltozė"]},
 {e:"🍞",h:"Polisacharidai",items:["Daug grandžių","Atsargos: krakmolas (augalų), glikogenas (gyvūnų)","Statyba: celiuliozė, chitinas"]}]},
{k:"bins",q:"Kuriai angliavandenių grupei priklauso ši medžiaga?",bins:["Monosacharidas","Disacharidas","Polisacharidas"],items:[["Gliukozė",0],["Sacharozė",1],["Krakmolas",2],["Laktozė",1],["Celiuliozė",2],["Fruktozė",0],["Glikogenas",2]]},
{k:"parts",t:"Nukleorūgštys: kas ką veikia",items:[
 {e:"🧱",h:"Nukleotidas",x:"Monomeras: fosfato grupė + cukrus (pentozė) + azotinė bazė."},
 {e:"🧬",h:"DNR",x:"Deoksiribonukleorūgštis. Saugo genetinę informaciją."},
 {e:"✉️",h:"iRNR",x:"RNR – ribonukleorūgštis. Informacinė: perneša baltymo „receptą“ iš DNR."},
 {e:"🚚",h:"tRNR",x:"Transportinė: atveža aminorūgštis į ribosomą."},
 {e:"🏭",h:"rRNR",x:"Ribosominė: kartu su baltymais sudaro pačią ribosomą."}]},
{k:"pick",q:"DNR genetinę informaciją saugo. O ką daro RNR?",opts:["Ją realizuoja – padeda gaminti baltymus","Ją saugo antrą kartą","Teikia ląstelei energiją"],why:"RNR perneša DNR „receptą“ ir pagal jį ribosomoje surenkamas baltymas."},
{k:"fill",q:"Aminorūgštis į ribosomą atveža ___.",opts:["tRNR","iRNR","rRNR","DNR"],why:"t – transportinė. iRNR neša informaciją, rRNR sudaro ribosomą."},
{k:"memo",t:"7 gyvybės požymiai: hipopotamas padės",x:"<b>L</b>abai <b>M</b>andagus <b>H</b>ipopotamas <b>A</b>tnešė <b>D</b>ovanų <b>P</b>ilną <b>R</b>ankinę: <b>L</b>ąstelinė sandara, <b>M</b>edžiagų ir energijos apykaita, <b>H</b>omeostazė (pastovi vidinė terpė), <b>A</b>ugimas ir vystymasis, <b>D</b>auginimasis, <b>P</b>aveldimumas, <b>R</b>eakcija į aplinką."},
{k:"bins",q:"Ar tai gyvybės požymis, būdingas tik gyviems organizmams?",bins:["Gyvybės požymis","Ne gyvybės požymis"],items:[["Homeostazė",0],["Degimas",1],["Paveldimumas",0],["Tirpimas",1],["Dauginimasis",0],["Kristalizacija",1]],why:"Degti, tirpti ir kristalizuotis gali ir negyvi daiktai."},
{k:"sort",q:"Sudėk baltymo sandaros lygių aprašymus: nuo pirminės sandaros iki ketvirtinės",items:["Aminorūgščių seka","Spiralė arba klostė","Erdvinė forma","Kelios grandinės kartu"]},
{k:"pick",q:"Kodėl iškepto kiaušinio nebegalima vėl paversti žaliu?",opts:["Karštis negrįžtamai pakeitė baltymų formą","Išgaravo visos aminorūgštys","Baltymai virto angliavandeniais"],why:"Baltymai denatūravo: aminorūgščių seka liko, bet erdvinė forma suiro. O forma nusprendžia funkciją."}
],
videos:[
{id:"1Dx7LDwINLU",t:"Biomolecules (Updated 2023)",lang:"en",min:8,why:"visos keturios biomolekulių grupės piešiniais"},
{id:"qgVFkRn8f10",t:"Enzymes (Updated)",lang:"en",min:6,why:"kaip veikia fermentai ir kas yra denatūracija"}
],
sources:[
{t:"OpenStax Biology 2e – 3.2 Carbohydrates",u:"https://openstax.org/books/biology-2e/pages/3-2-carbohydrates"},
{t:"OpenStax Biology 2e – 3.3 Lipids",u:"https://openstax.org/books/biology-2e/pages/3-3-lipids"},
{t:"OpenStax Biology 2e – 3.4 Proteins",u:"https://openstax.org/books/biology-2e/pages/3-4-proteins"},
{t:"OpenStax Biology 2e – 3.5 Nucleic Acids",u:"https://openstax.org/books/biology-2e/pages/3-5-nucleic-acids"},
{t:"OpenStax Biology 2e – 5.2 Passive Transport",u:"https://openstax.org/books/biology-2e/pages/5-2-passive-transport"},
{t:"Biology LibreTexts – Types of Biological Macromolecules",u:"https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/General_Biology_(Boundless)/02:_The_Chemical_Foundation_of_Life/2.23:_Synthesis_of_Biological_Macromolecules_-_Types_of_Biological_Macromolecules"},
{t:"Wikipedia – Ribosome",u:"https://en.wikipedia.org/wiki/Ribosome"},
{t:"Wikipedia – Peptide bond",u:"https://en.wikipedia.org/wiki/Peptide_bond"},
{t:"Wikipedia – Lipid",u:"https://en.wikipedia.org/wiki/Lipid"},
{t:"Wikipedia – Denaturation (biochemistry)",u:"https://en.wikipedia.org/wiki/Denaturation_(biochemistry)"},
{t:"Vikipedija – Baltymai",u:"https://lt.wikipedia.org/wiki/Baltymai"}
]
};
