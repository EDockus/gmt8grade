LEARN["m3bio3"]={
cards:[
{k:"hook",e:"⛵",t:"Jūreivius žudė ne audros, o meniu",x:"Ilgose kelionėse burlaivių įguloms imdavo kraujuoti dantenos, daugybė jūreivių mirdavo. Juos išgelbėjo… citrinos. Ko trūko jų maiste?"},
{k:"guess",q:"Kurios medžiagos 1 grame daugiausia energijos?",opts:["Cukraus","Riebalų","Baltymų"],a:1,x:"Riebalai – 38 kJ/g, o angliavandeniai ir baltymai – po 17 kJ/g. Riebalai duoda daugiau nei dvigubai."},
{k:"vs",t:"Dvi maisto medžiagų komandos",cols:[
 {e:"🌱",h:"Organinės",items:["Angliavandeniai","Baltymai","Riebalai","Vitaminai"]},
 {e:"🧂",h:"Neorganinės",items:["Vanduo","Mineralinės druskos","Energijos neteikia"]}]},
{k:"bins",q:"Ši maisto medžiaga organinė ar neorganinė?",bins:["Organinė","Neorganinė"],items:[["Baltymai",0],["Vanduo",1],["Vitaminai",0],["Mineralinės druskos",1],["Riebalai",0],["Angliavandeniai",0]],why:"Organinės teikia energiją, stato ląsteles, reguliuoja procesus. Neorganinės energijos neteikia, bet be jų gyvybinės reakcijos nevyktų."},
{k:"bars",t:"Kiek energijos 1 grame?",u:"kJ",rows:[{l:"Angliavandeniai",v:17,s:"17 kJ (4 kcal)"},{l:"Baltymai",v:17,s:"17 kJ (4 kcal)"},{l:"Riebalai",v:38,s:"38 kJ (9 kcal)"}],x:"Vanduo ir mineralinės medžiagos – 0 kJ."},
{k:"steps",t:"Jogurto indelyje 5 g baltymų, 10 g angliavandenių ir 3 g riebalų. Kiek energijos gausi?",steps:[
 "Baltymai: 5 · 17 = <b>85 kJ</b>.",
 "Angliavandeniai: 10 · 17 = <b>170 kJ</b>.",
 "Riebalai: 3 · 38 = <b>114 kJ</b>.",
 "Sudedam: 85 + 170 + 114 = <b>369 kJ</b>."],a:"Jogurtas suteikia 369 kJ energijos."},
{k:"num",q:"Kiek kJ energijos suteikia 10 g riebalų, jei 1 g riebalų teikia 38 kJ?",num:380,tol:1,unit:"kJ",why:"10 · 38 = 380 kJ."},
{k:"parts",t:"Angliavandeniai – greitasis kuras",items:[
 {e:"🍬",h:"Paprastieji cukrūs",x:"Gliukozė, fruktozė, sacharozė – energija iš karto."},
 {e:"🥔",h:"Krakmolas",x:"Sudėtinis angliavandenis: skaidomas lėčiau."},
 {e:"🥦",h:"Skaidulos",x:"Nevirškinamos, bet gerina žarnyno veiklą."},
 {e:"🍞",h:"Kur rasti?",x:"Duona, kruopos, makaronai, bulvės, vaisiai, medus."}]},
{k:"pick",q:"Kurie angliavandeniai nevirškinami, bet gerina žarnyno veiklą?",opts:["Skaidulos","Krakmolas","Gliukozė"],why:"Skaidulų (ląstelienos) žmogus nesuvirškina, tačiau jos padeda žarnynui dirbti."},
{k:"parts",t:"Baltymai – kūno statybininkai",items:[
 {e:"🔗",h:"Sandara",x:"Ilgos aminorūgščių grandinės – lyg lego kaladėlės."},
 {e:"🧱",h:"Statyba",x:"Iš jų sudarytos ląstelės, raumenys, plaukai."},
 {e:"⚙️",h:"Fermentai",x:"Baltymai, greitinantys reakcijas."},
 {e:"🛡️",h:"Antikūnai",x:"Kovoja su ligų sukėlėjais."},
 {e:"⏳",h:"Atsargos",x:"Jų nėra – baltymai nesikaupia, reikia kasdien."},
 {e:"🐟",h:"Šaltiniai",x:"Žuvis, mėsa, kiaušiniai, pieno produktai, pupelės, žirniai."}]},
{k:"tf",q:"Organizmas kaupia baltymų atsargas taip pat, kaip kaupia riebalus.",a:false,why:"Baltymai nesikaupia, todėl jų būtina gauti su maistu kasdien."},
{k:"parts",t:"Riebalai – ne tik energija",items:[
 {e:"🔋",h:"Atsargos",x:"Energijos sandėlis: 38 kJ kiekviename grame."},
 {e:"🧥",h:"Izoliacija",x:"Poodinis sluoksnis sulaiko šilumą – kaip striukė."},
 {e:"🛡️",h:"Apsauga",x:"Apgaubia vidaus organus, saugo nuo sutrenkimų."},
 {e:"🥑",h:"Sveiki šaltiniai",x:"Aliejai, riešutai, sėklos, avokadai, riebi žuvis."}]},
{k:"bins",q:"Kokių maisto medžiagų šiame produkte ypač gausu?",bins:["Angliavandenių","Baltymų","Riebalų"],items:[["Duona",0],["Liesa vištiena",1],["Alyvuogių aliejus",2],["Bulvės",0],["Kiaušinio baltymas",1],["Sviestas",2],["Makaronai",0]]},
{k:"idea",e:"💧",t:"Daugiau nei pusė tavęs – vanduo",big:"60–70 %",x:"Tiek kūno masės sudaro vanduo. Jis <b>tirpiklis</b> (jame vyksta reakcijos), <b>pernaša</b> (kraujas išnešioja medžiagas) ir <b>termoreguliacija</b> (prakaituodamas vėsti)."},
{k:"parts",t:"Mineralinės medžiagos: kas už ką atsako",items:[
 {e:"🦴",h:"Kalcis (Ca)",x:"Kaulų ir dantų tvirtumas. Pieno produktai."},
 {e:"🩸",h:"Geležis (Fe)",x:"Deguonies pernaša kraujyje – hemoglobinas. Raudona mėsa, špinatai."},
 {e:"⚡",h:"Natris ir kalis",x:"Nervinių impulsų perdavimas. Druska, daržovės."},
 {e:"🐟",h:"Jodas (I)",x:"Skydliaukės veikla. Jūros gėrybės."}]},
{k:"pick",q:"Žmogaus organizmui trūksta geležies. Kas dėl to sutrinka?",opts:["Deguonies pernaša kraujyje","Kaulų tvirtumas","Skydliaukės veikla"],why:"Geležis įeina į hemoglobiną, nešantį deguonį. Kaulams reikia kalcio, skydliaukei – jodo."},
{k:"vs",t:"Vitaminai: dvi komandos",cols:[
 {e:"🧈",h:"Tirpūs riebaluose",items:["A, D, E, K","Gali kauptis organizme"]},
 {e:"🚰",h:"Tirpūs vandenyje",items:["C ir B grupės","Nesikaupia – perteklius pasišalina su šlapimu","Reikia kasdien"]}]},
{k:"memo",t:"Įsimink žodį ADEK",x:"<b>A, D, E, K</b> mėgsta riebalus. Visi kiti – C ir B grupės – tirpsta vandenyje. Todėl morkas (vitaminas A) valgyk su aliejumi: riebalai padeda jį įsisavinti."},
{k:"parts",t:"Ką veikia kiekvienas vitaminas?",items:[
 {e:"🥕",h:"A",x:"Regėjimas prietemoje. Morkos."},
 {e:"☀️",h:"D",x:"Stiprina kaulus. Oda pasigamina saulėje; žuvų taukai."},
 {e:"🥜",h:"E",x:"Saugo ląstelių membranas. Riešutai, aliejai."},
 {e:"🥬",h:"K",x:"Kraujo krešėjimas. Špinatai."},
 {e:"🍊",h:"C",x:"Imunitetas, žaizdų gijimas. Citrusiniai, uogos, paprikos."},
 {e:"🌾",h:"B grupės",x:"Nervų sistema, energijos apykaita; B₁₂ – kraujodara. Grūdai, mėsa, kiaušiniai."}]},
{k:"idea",e:"🚑",t:"Avitaminozė – liga dėl vitamino trūkumo",x:"<b>A</b> – vištakumas (blogai matai prietemoje). <b>D</b> – rachitas (silpni, iškrypę kaulai). <b>C</b> – skorbutas (kraujuoja dantenos). <b>B₁</b> – beriberis (sutrinka nervų sistema)."},
{k:"bins",q:"Kurio vitamino trūkumą rodo ši liga ar požymis?",bins:["Vitamino A","Vitamino C","Vitamino D"],items:[["Vištakumas",0],["Skorbutas",1],["Rachitas",2],["Kraujuoja dantenos",1],["Iškrypę kaulai",2],["Blogai matai prietemoje",0]]},
{k:"fill",q:"Kraujo krešėjimui būtinas vitaminas ___ .",opts:["K","E","B₁"],why:"K – krešėjimas. E saugo ląstelių membranas, o trūkstant B₁ suserga beriberiu."},
{k:"guess",q:"Kaip iš paprikos gauti daugiausia vitamino C?",opts:["Valgyti šviežią","Ilgai virti","Kepti, kol suminkštės"],a:0,x:"Karštis ardo vitaminą C. Keturi patarimai: valgyk <b>šviežius</b> produktus, virk <b>trumpai</b>, A, D, E, K derink su <b>riebalais</b>, būk <b>saulėje</b> – oda gamins vitaminą D."},
{k:"num",q:"Sūrio gabalėlyje 5 g riebalų ir 5 g baltymų. Kiek kJ energijos jis suteikia? (1 g riebalų – 38 kJ, 1 g baltymų – 17 kJ.)",num:275,tol:1,unit:"kJ",why:"5 · 38 + 5 · 17 = 190 + 85 = 275 kJ."},
{k:"pick",q:"Ilgose kelionėse jūreiviams imdavo kraujuoti dantenos. Ko trūko jų maiste?",opts:["Vitamino C – tai skorbutas","Vitamino D – tai rachitas","Vitamino A – tai vištakumas"],why:"Laivuose mėnesiais nebuvo šviežių vaisių ir daržovių – pagrindinio vitamino C šaltinio. Citrinos jo trūkumą panaikino."}
],
videos:[
{id:"ISZLTJH5lYg",t:"How do vitamins work? - Ginnie Trinh Nguyen",lang:"en",min:5,why:"animacija: riebaluose ir vandenyje tirpūs vitaminai, ką jie veikia"},
{id:"TBNCqRCsSvY",t:"Introduction to vitamins and minerals | Biology foundations | High school biology | Khan Academy",lang:"en",min:6,why:"vitaminų ir mineralinių medžiagų apžvalga"},
{id:"VEQaH4LruUo",t:"What is a calorie? - Emma Bryce",lang:"en",min:4,why:"kas yra maisto energinė vertė ir kam kūnas ją naudoja"}],
sources:[
{t:"OpenStax Biology 2e – Nutrition and Energy Production",u:"https://openstax.org/books/biology-2e/pages/34-2-nutrition-and-energy-production"},
{t:"OpenStax Anatomy and Physiology 2e – Nutrition and Diet",u:"https://openstax.org/books/anatomy-and-physiology-2e/pages/24-7-nutrition-and-diet"},
{t:"Vikipedija – Vitaminai",u:"https://lt.wikipedia.org/wiki/Vitaminai"},
{t:"Wikipedia – Food energy",u:"https://en.wikipedia.org/wiki/Food_energy"},
{t:"Wikipedia – Vitamin deficiency",u:"https://en.wikipedia.org/wiki/Vitamin_deficiency"},
{t:"OpenStax Biology 2e – Carbohydrates",u:"https://openstax.org/books/biology-2e/pages/3-2-carbohydrates"},
{t:"Wikipedia – Scurvy",u:"https://en.wikipedia.org/wiki/Scurvy"},
{t:"Wikipedia – Vitamin C",u:"https://en.wikipedia.org/wiki/Vitamin_C"},
{t:"Wikipedia – Body water",u:"https://en.wikipedia.org/wiki/Body_water"}]
};
