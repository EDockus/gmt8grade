LEARN["m3bio2"]={
cards:[
{k:"hook",e:"🏃",t:"Kodėl po sprinto dūsti, nors jau stovi?",x:"Nubėgai 100 m, sustojai – o plaučiai dar minutę dirba kaip pašėlę. Kam kūnui tiek deguonies, kai jau ilsiesi? Atsakymas – tavo ląstelėse."},
{k:"guess",q:"Kur iš tikrųjų „sudega“ tavo suvalgytas maistas?",opts:["Skrandyje","Plaučiuose","Kiekvienoje ląstelėje"],a:2,x:"Plaučiai tik atgabena deguonį. Gliukozė skaidoma ir energija išlaisvinama <b>ląstelėse</b> – tai ląstelinis kvėpavimas. Jis vyksta nuolat, visose gyvose ląstelėse."},
{k:"idea",e:"⚡",t:"Ląstelinis kvėpavimas",big:"C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O",x:"Gliukozė su deguonimi suskaidoma iki CO₂ ir vandens. Išlaisvinta <b>energija</b> sukaupiama <b>ATP</b> molekulėse, dalis išsisklaido kaip šiluma."},
{k:"bins",q:"Ląstelinis kvėpavimas: tai pradinė medžiaga ar produktas?",bins:["Pradinė medžiaga","Produktas"],items:[["Gliukozė",0],["Anglies dioksidas",1],["Deguonis",0],["Vanduo",1],["ATP (energija)",1]],why:"Gliukozė + deguonis → anglies dioksidas + vanduo + energija (ATP)."},
{k:"analogy",e:"🔋",t:"ATP – įkraunama ląstelės baterija",x:"ATP turi tris fosfato grupes. Atskyla viena – išsiskiria energija: <b>ATP → ADP + P</b>. Kvėpavimas ADP vėl „įkrauna“. Tinka visoms ląstelėms ir visiems darbams – todėl <b>universalus</b> energijos nešiklis."},
{k:"pick",q:"Kaip iš ATP molekulės išlaisvinama energija?",opts:["Nuo jos atskyla fosfato grupė","Prie jos prisijungia deguonis","Prie jos prisijungia gliukozė"],why:"ATP → ADP + P + energija. Vėliau ADP vėl paverčiamas ATP."},
{k:"parts",t:"Kam ląstelė leidžia ATP?",items:[
 {e:"💪",h:"Raumenys",x:"Raumenų susitraukimas – kiekvienas tavo judesys."},
 {e:"🚚",h:"Pernaša",x:"Aktyvioji medžiagų pernaša per membranas."},
 {e:"🧱",h:"Gamyba",x:"Baltymų ir kitų medžiagų gamyba, ląstelių dalijimasis."},
 {e:"🧠",h:"Nervai",x:"Nervinių impulsų perdavimas."},
 {e:"🌡️",h:"Šiluma",x:"Kūno temperatūros palaikymas."}]},
{k:"parts",t:"Mitochondrija – ląstelės jėgainė",items:[
 {e:"🫧",h:"Išorinė membrana",x:"Lygi – jėgainės siena."},
 {e:"〰️",h:"Kristos",x:"Raukšlėtos vidinės membranos klostės. Daugiau ploto – daugiau vietos ATP gaminti."},
 {e:"💦",h:"Matriksas",x:"Mitochondrijos vidų užpildantis turinys."},
 {e:"⚡",h:"Kodėl „jėgainė“?",x:"Čia pagaminama didžioji dalis ląstelės ATP."}]},
{k:"fill",q:"Vidinės mitochondrijos membranos raukšlės vadinamos ___ .",opts:["kristomis","granomis","tilakoidais"],why:"Kristos padidina membranos plotą. Granos ir tilakoidai – chloroplasto dalys."},
{k:"flow",t:"Trys aerobinio kvėpavimo etapai",steps:[{e:"🍬",x:"Glikolizė – citoplazmoje"},{e:"🔄",x:"Krebso ciklas – matrikse"},{e:"⚡",x:"Oksidacinis fosforilinimas – vidinėje membranoje"}],x:"<b>Citoplazma</b> – ląstelės turinys tarp membranos ir branduolio. Ten glikolizė gliukozę perskelia į 2 piruvatus; deguonies dar nereikia."},
{k:"bars",t:"Kiek ATP duoda kiekvienas etapas?",u:"ATP",rows:[{l:"Glikolizė",v:2},{l:"Krebso ciklas",v:2},{l:"Oksidacinis fosforilinimas",v:30,s:"≈30"}],x:"Krebso cikle dar išsiskiria CO₂. Daugiausia ATP – paskutiniame etape, kristose."},
{k:"bins",q:"Kurioje ląstelės vietoje tai vyksta kvėpuojant?",bins:["Citoplazma","Mitochondrijos matriksas","Vidinė mitochondrijos membrana"],items:[["Glikolizė",0],["Krebso ciklas",1],["Oksidacinis fosforilinimas",2],["Išsiskiria CO₂",1],["Pagaminama apie 30 ATP",2],["Gliukozė → 2 piruvatai",0]]},
{k:"guess",q:"Ką deguonis veikia mitochondrijoje?",opts:["Degina gliukozę","Priima elektronus","Virsta anglies dioksidu"],a:1,x:"Paskutiniame etape elektronai keliauja grandine ir jų energija gamina ATP. Gale juos priima <b>deguonis</b> ir su vandenilio jonais sudaro <b>vandenį</b>. Be deguonies grandinė sustotų."},
{k:"tf",q:"Įkvėptas deguonis ląstelėse virsta anglies dioksidu.",a:false,why:"Deguonis priima elektronus ir virsta vandeniu. CO₂ anglis – iš gliukozės, jis išsiskiria Krebso cikle."},
{k:"vs",t:"Su deguonimi ir be jo",cols:[
 {e:"🌬️",h:"Aerobinis",items:["Reikia O₂","Citoplazma + mitochondrijos","Apie 30–38 ATP","Lieka CO₂ ir H₂O"]},
 {e:"🚫",h:"Anaerobinis (rūgimas)",items:["Be O₂","Tik citoplazmoje","Tik 2 ATP","Gliukozė suskaidoma nevisiškai"]}]},
{k:"idea",e:"🍞",t:"Rūgimas: du variantai",x:"<b>Raumenys</b> ir pieno rūgšties bakterijos (jogurtas) gamina <b>pieno rūgštį</b>. <b>Mielės</b> – <b>etanolį ir CO₂</b>: nuo CO₂ burbuliukų kyla tešla."},
{k:"bins",q:"Kas čia susidaro rūgstant (be deguonies)?",bins:["Pieno rūgštis","Etanolis ir CO₂"],items:[["Raumenys per sprintą",0],["Mielės tešloje",1],["Jogurto bakterijos",0],["Mielės vyno statinėje",1]]},
{k:"num",q:"Kiek ATP molekulių gaunama iš vienos gliukozės molekulės be deguonies (rūgimo metu)?",num:2,tol:0.01,unit:"ATP",why:"Be deguonies vyksta tik glikolizė – 2 ATP. Su deguonimi – bent 15 kartų daugiau."},
{k:"vs",t:"Fotosintezė ir kvėpavimas – veidrodis",cols:[
 {e:"🌿",h:"Fotosintezė",items:["CO₂ + H₂O → gliukozė + O₂","Chloroplastuose","Energiją kaupia","Tik šviesoje"]},
 {e:"⚡",h:"Kvėpavimas",items:["Gliukozė + O₂ → CO₂ + H₂O","Citoplazmoje ir mitochondrijose","Energiją išlaisvina","Visą parą"]}]},
{k:"tf",q:"Augalų ląstelės kvėpuoja ir dieną, ir naktį.",a:true,why:"Augalų ląstelės turi ir chloroplastų, ir mitochondrijų. Kvėpuoja visą parą, fotosintetina tik šviesoje."},
{k:"sort",q:"Sudėliok aerobinio kvėpavimo eigą nuo pradžios iki pabaigos",items:["Glikolizė citoplazmoje","Krebso ciklas matrikse","Elektronų pernaša vidinėje membranoje","Deguonis priima elektronus – susidaro vanduo"]},
{k:"memo",t:"G → K → O ir 2 + 2 + 30",x:"<b>G</b>likolizė, <b>K</b>rebso ciklas, <b>O</b>ksidacinis fosforilinimas – „<b>G</b>ausiu <b>K</b>alną <b>O</b>mletų“. ATP: 2, 2 ir apie 30. Be deguonies lieka tik pirmas dvejetas."},
{k:"pick",q:"Kuriame aerobinio kvėpavimo etape pagaminama daugiausia ATP?",opts:["Oksidacinio fosforilinimo","Glikolizės","Krebso ciklo"],why:"Ten panaudojama ankstesniuose etapuose sukaupta energija – apie 30 ATP."},
{k:"pick",q:"Kodėl sprinto pabaigoje pavargsta ir „dega“ kojos?",opts:["Trūksta O₂ – raumenyse kaupiasi pieno rūgštis","Trūksta O₂ – raumenyse kaupiasi etanolis","Trūksta CO₂ – raumenyse kaupiasi deguonis"],why:"Dalis energijos gaunama rūgimo būdu. Todėl po finišo dar dūsti: kūnas grąžina „deguonies skolą“ – atkuria ATP atsargas ir perdirba pieno rūgštį."}
],
videos:[
{id:"ZkqEno1r2jk",t:"What Is Aerobic Respiration? | Physiology | Biology | FuseSchool",lang:"en",min:3,why:"aerobinis kvėpavimas ir jo lygtis per 3 minutes"},
{id:"40Wp3-ntNis",t:"Anaerobic Respiration in the Muscles | Physiology | Biology | FuseSchool",lang:"en",min:3,why:"kas vyksta raumenyse, kai pritrūksta deguonies"},
{id:"eJ9Zjc-jdys",t:"Cellular Respiration (UPDATED)",lang:"en",min:9,why:"visi trys etapai, mitochondrija ir ATP piešiniais"}],
sources:[
{t:"OpenStax Concepts of Biology – Glycolysis (ATP in Living Systems)",u:"https://openstax.org/books/concepts-biology/pages/4-2-glycolysis"},
{t:"OpenStax Concepts of Biology – Citric Acid Cycle and Oxidative Phosphorylation",u:"https://openstax.org/books/concepts-biology/pages/4-3-citric-acid-cycle-and-oxidative-phosphorylation"},
{t:"OpenStax Concepts of Biology – Fermentation",u:"https://openstax.org/books/concepts-biology/pages/4-4-fermentation"},
{t:"OpenStax Biology 2e – Oxidative Phosphorylation",u:"https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation"},
{t:"Wikipedia – Cellular respiration",u:"https://en.wikipedia.org/wiki/Cellular_respiration"},
{t:"Wikipedia – Mitochondrion",u:"https://en.wikipedia.org/wiki/Mitochondrion"},
{t:"Wikipedia – Adenosine triphosphate",u:"https://en.wikipedia.org/wiki/Adenosine_triphosphate"},
{t:"OpenStax Anatomy and Physiology 2e – Muscle Fiber Contraction and Relaxation",u:"https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation"}]
};
