LEARN["m3bio4"]={
cards:[
{k:"hook",e:"🦗",t:"Kodėl žiogų pievoje tūkstančiai, o gandrų – vos keli?",x:"Ir kodėl nėra žvėries, kuris mistų vien gandrais ar ereliais? Atsakymas telpa į vieną skaičių: <b>10 %</b>."},
{k:"guess",q:"Žolė sukaupė 100 % energijos. Žolę ėda žiogas, žiogą – varlė. Kiek atiteks varlei?",opts:["Apie 50 %","Apie 10 %","Apie 1 %"],a:2,x:"Žiogui atitenka apie 10 %, varlei – 10 % nuo to, t. y. apie 1 %."},
{k:"parts",t:"Kas yra kas ekosistemoje",items:[
 {e:"🌿",h:"Gamintojai (I lygis)",x:"Autotrofai: fotosintezės metu patys kuria organines medžiagas. Augalai, dumbliai."},
 {e:"🐇",h:"Pirminiai vartotojai (II)",x:"Augalėdžiai – minta gamintojais."},
 {e:"🐸",h:"Antriniai vartotojai (III)",x:"Minta augalėdžiais."},
 {e:"🦅",h:"Tretiniai vartotojai (IV)",x:"Minta kitais plėšriais vartotojais."},
 {e:"🍄",h:"Skaidytojai",x:"Bakterijos ir grybai: skaido negyvus organizmus, grąžina medžiagas į dirvožemį."}]},
{k:"bins",q:"Koks šio organizmo vaidmuo mitybos grandinėje?",bins:["Gamintojas","Pirminis vartotojas","Antrinis vartotojas"],items:[["Dobilas",0],["Pievinis žiogas",1],["Varlė, ėdanti žiogus",2],["Pilkasis kiškis",1],["Lapė, medžiojanti kiškius",2],["Dumbliai",0]],why:"Kas minta augalais – II lygis, kas augalėdžiais – III."},
{k:"flow",t:"Mitybos grandinė pievoje",steps:[{e:"🌱",x:"Žolė (I)"},{e:"🦗",x:"Žiogas (II)"},{e:"🐸",x:"Varlė (III)"},{e:"🐦",x:"Baltasis gandras (IV)"}],x:"Rodyklė rodo, kur keliauja <b>energija</b>: nuo suėdamo prie ėdančiojo."},
{k:"pick",q:"Ką rodo rodyklė mitybos grandinėje, pavyzdžiui, žolė → žiogas?",opts:["Energijos tekėjimo kryptį","Kryptį nuo plėšrūno prie grobio","Organizmų judėjimo kryptį"],why:"Energija iš žolės pereina žiogui, todėl rodyklė nukreipta į ėdantįjį."},
{k:"sort",q:"Sudėk mitybos grandinę: nuo gamintojo iki paskutinio vartotojo",items:["Žolė","Žiogas","Varlė","Baltasis gandras"],why:"Grandinė visada prasideda gamintoju."},
{k:"idea",e:"⚖️",t:"Energijos tvermės dėsnis",big:"Nedingsta – tik virsta",x:"Energija iš niekur neatsiranda ir niekur nedingsta, tik vienos rūšies energija virsta kitos rūšies energija."},
{k:"flow",t:"Energijos virsmai ekosistemoje",steps:[{e:"☀️",x:"Šviesos energija"},{e:"🌿",x:"Fotosintezė: cheminė energija"},{e:"🐇",x:"Kiškis bėga: mechaninė"},{e:"🔥",x:"Šiluma išsisklaido"}],x:"Skaidytojai liekanų cheminę energiją taip pat paverčia šiluma."},
{k:"fill",q:"Fotosintezės metu šviesos energija virsta ___ energija.",opts:["chemine","šilumine","mechanine"],why:"Ji sukaupiama organinėse medžiagose – maiste."},
{k:"bars",t:"10 % taisyklė: kiek energijos lieka",u:"kJ",rows:[{l:"Žolė (I)",v:50000,s:"50 000"},{l:"Žiogas (II)",v:5000,s:"5000"},{l:"Varlė (III)",v:500},{l:"Gandras (IV)",v:50}],x:"Į aukštesnį trofinį lygį pereina tik apie <b>10 %</b> energijos."},
{k:"analogy",e:"🔋",t:"Krovimas, kai persiduoda tik dešimtadalis",x:"Krauni draugo telefoną iš savojo, bet jam atitenka tik 10 %. Po trijų tokių perdavimų lieka 0,1 % – nė neįsijungs."},
{k:"parts",t:"Kur dingsta apie 90 %?",items:[
 {e:"🫁",h:"Kvėpavimas",x:"Didžioji energijos dalis tampa šiluma."},
 {e:"🏃",h:"Judėjimas",x:"Bėgti ir skristi – brangu."},
 {e:"🌡️",h:"Kūno šiluma",x:"Išsisklaido aplinkoje ir atgal nebegrįžta."},
 {e:"🦴",h:"Nesuėsta, nesuvirškinta",x:"Kaulai, išmatos – atitenka skaidytojams."}]},
{k:"tf",q:"Apie 90 % energijos tarp trofinių lygių tiesiog išnyksta.",a:false,why:"Ji virsta šiluma ir išsisklaido. Energija nedingo – tvermės dėsniui tai neprieštarauja."},
{k:"steps",t:"Žolė sukaupė 50 000 kJ. Kiek energijos atiteks gandrui (IV lygis)?",steps:[
 "Kiekvienas lygis gauna 10 %, t. y. daliname iš 10.",
 "Žiogas (II): 50 000 : 10 = <b>5000 kJ</b>.",
 "Varlė (III): 5000 : 10 = <b>500 kJ</b>.",
 "Gandras (IV): 500 : 10 = <b>50 kJ</b>."],a:"Gandrui lieka 50 kJ – 0,1 % žolės energijos."},
{k:"num",q:"Ežere: dumbliai → dafnijos → aukšlės. Dumbliai sukaupė 20 000 kJ. Kiek kJ pagal 10 % taisyklę atiteks aukšlėms (III lygis)?",num:200,tol:1,unit:"kJ",why:"Dafnijos: 20 000 : 10 = 2000 kJ. Aukšlės: 2000 : 10 = 200 kJ."},
{k:"pick",q:"Kodėl mitybos grandinėse būna tik 4–5 trofiniai lygiai?",opts:["Aukštesniam lygiui nebeužtektų energijos","Plėšrūnai per dideli","Gamtoje trūksta vietos"],why:"Penktame lygyje lieka šimtoji procento dalis – išgyventi ir daugintis per mažai."},
{k:"vs",t:"Energija teka, medžiagos sukasi",cols:[
 {e:"⚡",h:"Energija",items:["Teka viena kryptimi","Virsta šiluma – nebegrįžta","Reikia nuolatinio šaltinio – Saulės"]},
 {e:"♻️",h:"Medžiagos",items:["Juda uždaru ratu","Skaidytojai grąžina į dirvožemį","Naudojamos pakartotinai"]}]},
{k:"pick",q:"Energija nedingsta. Kodėl tada ekosistemai nuolat reikia Saulės šviesos?",opts:["Energija virsta šiluma, kurios organizmai nebepanaudoja","Saulė gamina naujas medžiagas","Skaidytojai suvartoja visą energiją"],why:"Šiluma išsisklaido ir ratu neapsisuka – energiją reikia nuolat papildyti."},
{k:"idea",e:"🕸️",t:"Mitybos tinklas – susipynusios grandinės",x:"Lydeka ėda aukšles (III lygis) ir ešerius (IV), todėl vienoje grandinėje ji IV, kitoje – V lygyje. Išnykus vienai rūšiai lieka kito maisto – tinklas <b>stabilesnis</b> už grandinę."},
{k:"tf",q:"Tas pats organizmas skirtingose grandinėse gali užimti skirtingus trofinius lygius.",a:true,why:"Lygis priklauso nuo to, ką jis ėda."},
{k:"pick",q:"Miške sumažėjo lapių ir vilkų. Kas nutiks pirmiausia?",opts:["Kiškių ir stirnų padaugės","Kiškiai ir stirnos iškart išnyks","Kiškių ir stirnų skaičius nepakis"],why:"Jų niekas nemedžioja. Vėliau pritrūks maisto, plis ligos – jų gali staigiai sumažėti."},
{k:"pick",q:"Varlės ėda žiogus, gandrai – varles. Insekticidais išnaikinti žiogai. Kas nutiks?",opts:["Sumažės varlių, paskui ir gandrų","Varlių padaugės, gandrų sumažės","Varlių sumažės, gandrų padaugės"],why:"Dingo maistas. Be to, nuodai kaupiasi: kuo aukštesnis lygis, tuo didesnė jų koncentracija kūne."},
{k:"num",q:"Galvijams sušerta 1000 kg grūdų. Kiek kg jautienos gaunama, jei į aukštesnį trofinį lygį pereina 10 %?",num:100,tol:1,unit:"kg",why:"1000 : 10 = 100 kg. Valgydami pačius grūdus žmonės gautų 10 kartų daugiau maisto."},
{k:"idea",e:"🌳",t:"Vienas ąžuolas – tūkstančiai vikšrų",x:"<b>Skaičių</b> piramidė gali būti apversta: gamintojas vienas, vartotojų daugybė. Bet ąžuolo energija didesnė nei visų vikšrų – <b>energijos</b> piramidė visada siaurėja į viršų."},
{k:"pick",q:"Kodėl nėra plėšrūno, mintančio vien gandrais (V trofinio lygio)?",opts:["Jam nebeliktų pakankamai energijos","Gandrai per greitai skrenda","Gandrai peri per aukštai"],why:"Gandrui tenka vos 0,1 % žolės energijos, kitam lygiui liktų 0,01 %."}
],
videos:[
{id:"-oVavgmveyY",t:"Food Webs and Energy Pyramids: Bedrocks of Biodiversity",lang:"en",min:6,why:"Mitybos grandinės, tinklai ir energijos piramidė su 10 % taisykle"},
{id:"2lqhJNgn_Wg",t:"Food Chains & Food Webs | Ecology & Environment | Biology | FuseSchool",lang:"en",min:3,why:"Trumpai: gamintojai, vartotojai, grandinė ir tinklas"},
{id:"mCHdhXMFhcU",t:"What Are Trophic Levels? | Ecology & Environment | Biology | FuseSchool",lang:"en",min:3,why:"Kas yra trofiniai lygiai ir kodėl jų nedaug"}
],
sources:[
{t:"OpenStax Concepts of Biology – 20.1 Energy Flow through Ecosystems",u:"https://openstax.org/books/concepts-biology/pages/20-1-energy-flow-through-ecosystems"},
{t:"National Geographic Education – Energy Flow and the 10 Percent Rule",u:"https://education.nationalgeographic.org/resource/energy-flow-and-10-percent-rule/"},
{t:"National Geographic Education – Food Chain",u:"https://education.nationalgeographic.org/resource/food-chain"},
{t:"Wikipedia – Ecological pyramid",u:"https://en.wikipedia.org/wiki/Ecological_pyramid"},
{t:"Vikipedija – Mitybos grandinė",u:"https://lt.wikipedia.org/wiki/Mitybos_grandinė"}
]
};
