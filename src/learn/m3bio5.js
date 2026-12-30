LEARN["m3bio5"]={
cards:[
{k:"hook",e:"💧",t:"Vanduo tavo stiklinėje jau buvo debesimi",x:"Ir ne kartą. Vanduo, anglis, net uolienos Žemėje sukasi ratu ir nesibaigia. O žmogaus šiukšlės iš rato iškrenta. Kodėl?"},
{k:"guess",q:"Kas gamtoje suyra lėčiausiai?",opts:["Plastikinis maišelis","Stiklinis butelis","Popieriaus lapas"],a:1,x:"Stiklo skaidytojai visai neįveikia – jis išlieka tūkstančius metų ar ilgiau. Užtat jį galima perlydyti – todėl ir rūšiuojame."},
{k:"parts",t:"Trys uolienų tipai",items:[
 {e:"🌋",h:"Magminės",x:"Atvėsusi ir sukietėjusi magma (gelmėse) ar lava (paviršiuje). Granitas, bazaltas."},
 {e:"🏖️",h:"Nuosėdinės",x:"Susikaupusios ir susispaudusios nuosėdos. Smiltainis, klintis, molis."},
 {e:"🗜️",h:"Metamorfinės",x:"Kitos uolienos, pakeistos karščio ir slėgio, bet neišsilydžiusios. Marmuras, gneisas."}]},
{k:"bins",q:"Kokio tipo ši uoliena pagal susidarymą?",bins:["Magminė","Nuosėdinė","Metamorfinė"],items:[["Granitas",0],["Smiltainis",1],["Marmuras",2],["Bazaltas",0],["Klintis",1],["Gneisas",2]],why:"Magma → granitas, bazaltas. Nuosėdos → smiltainis, klintis. Karštis ir slėgis → marmuras, gneisas."},
{k:"flow",t:"Uolienų ciklas",steps:[{e:"🌋",x:"Magma atvėsta: magminė uoliena"},{e:"🌬️",x:"Dūlėjimas ir erozija: nuosėdos"},{e:"🧱",x:"Suslėgimas ir cementacija: nuosėdinė"},{e:"🗜️",x:"Karštis ir slėgis: metamorfinė"},{e:"🔥",x:"Lydymasis: vėl magma"}],x:"Dūlėjimas – uolienos irimas. Erozija – nuotrupų pernešimas. Cementacija – dalelių sukibimas."},
{k:"fill",q:"Nuosėdos virsta nuosėdine uoliena vykstant ___.",opts:["suslėgimui ir cementacijai","lydymuisi","dūlėjimui ir erozijai"],why:"Sluoksniai slegia vienas kitą, dalelės sukimba. Dūlėjimas atvirkščiai – uolieną ardo."},
{k:"pick",q:"Kokie procesai magminę uolieną paverčia nuosėdomis?",opts:["Dūlėjimas ir erozija","Kristalizacija","Lydymasis"],why:"Vanduo, vėjas ir šaltis uolieną suardo ir nuotrupas nuneša."},
{k:"flow",t:"Vandens ciklas",steps:[{e:"☀️",x:"Garavimas: vanduo virsta garais"},{e:"🌿",x:"Transpiracija: augalai garina pro žioteles"},{e:"☁️",x:"Kondensacija: garai virsta lašeliais"},{e:"🌧️",x:"Krituliai: lietus, sniegas, kruša"},{e:"🏞️",x:"Nuotėkis upėmis į jūrą"}],x:"Aukštyn vandenį kelia <b>Saulės energija</b>, žemyn traukia <b>sunkio jėga</b>."},
{k:"analogy",e:"🚿",t:"Kondensacija – kaip veidrodis po dušo",x:"Šilti garai paliečia vėsų veidrodį ir virsta lašeliais. Taip pat aukštai vėsdami vandens garai virsta debesimis."},
{k:"bins",q:"Kas varo šį vandens ciklo procesą?",bins:["Saulės energija","Sunkio jėga"],items:[["Jūros vandens garavimas",0],["Lietaus kritimas",1],["Upės tekėjimas į jūrą",1],["Balos išdžiūvimas",0]],why:"Saulė vandenį išgarina, sunkio jėga jį grąžina žemyn."},
{k:"pick",q:"Kaip vadinamas vandens garinimas pro augalų lapų žioteles?",opts:["Transpiracija","Kondensacija","Krituliai"],why:"Kondensacija – atvirkščias procesas: garai virsta lašeliais."},
{k:"vs",t:"Anglies ciklas: CO₂ atmosferoje",cols:[
 {e:"⬇️",h:"Paima CO₂",items:["Augalų fotosintezė","Dumblių fotosintezė"]},
 {e:"⬆️",h:"Išskiria CO₂",items:["Ląstelinis kvėpavimas","Puvimas (skaidytojai)","Iškastinio kuro deginimas","Ugnikalnių išsiveržimai"]}]},
{k:"bins",q:"Šis procesas CO₂ iš atmosferos paima ar į ją išskiria?",bins:["Paima CO₂","Išskiria CO₂"],items:[["Medžių fotosintezė",0],["Benzino degimas variklyje",1],["Žmogaus kvėpavimas",1],["Lapų puvimas",1],["Ugnikalnio išsiveržimas",1],["Dumblių fotosintezė",0]],why:"Čia CO₂ paima tik fotosintezė. Kvėpavimas, puvimas, degimas ir ugnikalniai jį išskiria."},
{k:"flow",t:"Kaip žmogus išderina anglies ciklą",steps:[{e:"🏭",x:"Deginamas iškastinis kuras"},{e:"🪓",x:"Kertami miškai"},{e:"📈",x:"CO₂ atmosferoje daugėja"},{e:"🌡️",x:"Stiprėja šiltnamio efektas"},{e:"🧊",x:"Klimatas šyla, tirpsta ledynai"}],x:"CO₂ sulaiko Žemės šilumą. Kure anglis kaupėsi milijonus metų, o išleidžiama labai greitai."},
{k:"tf",q:"Iškirtus miškus, CO₂ kiekis atmosferoje sumažėja.",a:false,why:"Lieka mažiau augalų, kurie CO₂ sugeria fotosintezės metu, todėl jo daugėja."},
{k:"vs",t:"Trys ciklai – trys greičiai",cols:[
 {e:"💧",h:"Vandens",items:["Dažniausiai valandos–metai","Organizmai: iš dalies (transpiracija)","Žmogus: užtvankos, tarša"]},
 {e:"🌳",h:"Anglies",items:["Dienos–šimtmečiai","Organizmai: pagrindiniai veikėjai","Žmogus: kuras, miškų kirtimas"]},
 {e:"🪨",h:"Uolienų",items:["Milijonai metų","Organizmai: iš dalies (kriauklių klintys)","Žmogus: kasyba, karjerai"]}]},
{k:"pick",q:"Kuris gamtos medžiagų ciklas vyksta lėčiausiai?",opts:["Uolienų ciklas","Vandens ciklas","Anglies ciklas"],why:"Uolienoms susidaryti ir pakisti reikia milijonų metų, o vanduo išgaruoja ir vėl iškrinta per kelias dienas."},
{k:"idea",e:"🍂",t:"Gamtoje atliekų beveik nėra",x:"Vieno liekanos – kito maistas: skaidytojai viską grąžina į ciklą. Žmogus sukūrė plastiką, stiklą, lydinius, kurių skaidytojai neįveikia, ir gyvena „pagaminau – panaudojau – išmečiau“."},
{k:"sort",q:"Surikiuok atliekas: nuo greičiausiai iki lėčiausiai suyrančios gamtoje",items:["Banano žievė","Plastikinis maišelis","Stiklinis butelis"],why:"Žievė (kaip ir popierius) suyra per savaites ar mėnesius, plastikas – per dešimtmečius ar šimtmečius, stiklo skaidytojai neįveikia."},
{k:"flow",t:"Atliekų hierarchija: nuo geriausio iki blogiausio",steps:[{e:"🚫",x:"Prevencija: atliekų nesusidaro"},{e:"🔁",x:"Pakartotinis naudojimas"},{e:"♻️",x:"Perdirbimas į naujas žaliavas"},{e:"🔥",x:"Energijos atgavimas deginant"},{e:"🕳️",x:"Šalinimas sąvartyne"}],x:"Geriausia atlieka – ta, kurios nėra."},
{k:"sort",q:"Sudėk atliekų hierarchiją: nuo palankiausio gamtai iki mažiausiai palankaus",items:["Prevencija","Pakartotinis naudojimas","Perdirbimas","Energijos atgavimas","Šalinimas sąvartyne"],why:"Kuo aukščiau, tuo mažiau prarandama medžiagų ir energijos."},
{k:"pick",q:"Per savaitę išmeti 5 vienkartinius buteliukus. Kuris veiksmas būtų atliekų prevencija?",opts:["Naudoti daugkartinę gertuvę","Mesti buteliukus į geltoną konteinerį","Deginti buteliukus šilumai gauti"],why:"Prevencija – kai atliekų apskritai nesusidaro. Rūšiavimas – jau tik perdirbimas, trečias laiptelis."},
{k:"parts",t:"Kur ką mesti?",items:[
 {e:"🟦",h:"Mėlynas",x:"Švarus popierius ir kartonas – taupoma mediena."},
 {e:"🟨",h:"Geltonas",x:"Plastiko ir metalo pakuotės. Metalą galima perlydyti daug kartų."},
 {e:"🟩",h:"Žalias",x:"Stiklo pakuotės: buteliai, stiklainiai."},
 {e:"🍎",h:"Bioskaidžios atliekos",x:"Maisto likučiai, kavos tirščiai – virsta kompostu ir biodujomis."},
 {e:"🔋",h:"Surinkimo punktai",x:"Baterijos ir elektronika: turi pavojingų ir vertingų medžiagų."},
 {e:"⚫",h:"Mišrios atliekos",x:"Kas netinka kitur: keramika, dantų šepetėlis."}]},
{k:"bins",q:"Į kurį konteinerį mesti šią atlieką?",bins:["Geltonas (plastikas, metalas)","Žalias (stiklas)","Mišrios atliekos"],items:[["Metalinė konservų dėžutė",0],["Stiklainis",1],["Sudužusi keraminė lėkštė",2],["Plastikinis dantų šepetėlis",2],["Plastikinis jogurto indelis",0],["Stiklinis padažo buteliukas",1]],why:"Keramika lydosi kitoje temperatūroje ir gadina stiklo žaliavą. Šepetėlis – ne pakuotė, iš kelių medžiagų."},
{k:"pick",q:"Kur dėti išsikrovusias AA baterijas ir seną telefoną?",opts:["Į specialius surinkimo punktus","Į geltoną konteinerį","Į mišrias atliekas"],why:"Baterijose yra sunkiųjų metalų, elektronikoje – pavojingų ir vertingų medžiagų."},
{k:"pick",q:"Kodėl gamtoje atliekų beveik nesusidaro?",opts:["Skaidytojai viską grąžina į medžiagų ciklą","Gamtoje niekas nemiršta","Vėjas ir vanduo viską išnešioja"],why:"Gamtos ratą labiausiai primena kompostavimas ir perdirbimas – žiedinė ekonomika."}
],
videos:[
{id:"kXV7D89S9sc",t:"What Is The Rock Cycle? | Environmental Chemistry | Chemistry | FuseSchool",lang:"en",min:5,why:"Kaip trys uolienų tipai virsta vienas kitu"},
{id:"zrD3tMNPjXU",t:"What Is The Carbon Cycle - Part 1| Environmental Chemistry | Chemistry | FuseSchool",lang:"en",min:4,why:"Kas paima ir kas išskiria CO₂ anglies cikle"},
{id:"vP9YdHXP3Cw",t:"Kaip rūšiuoti?",lang:"lt",min:3,why:"Trumpas vaizdinis priminimas, ką į kurį konteinerį mesti"}
],
sources:[
{t:"Wikipedia – Rock cycle",u:"https://en.wikipedia.org/wiki/Rock_cycle"},
{t:"National Geographic Education – The Rock Cycle",u:"https://education.nationalgeographic.org/resource/rock-cycle"},
{t:"NOAA – Water cycle",u:"https://www.noaa.gov/education/resource-collections/freshwater/water-cycle"},
{t:"Wikipedia – Water cycle",u:"https://en.wikipedia.org/wiki/Water_cycle"},
{t:"NASA Earth Observatory – The Carbon Cycle",u:"https://science.nasa.gov/earth/earth-observatory/the-carbon-cycle/"},
{t:"Wikipedia – Waste hierarchy",u:"https://en.wikipedia.org/wiki/Waste_hierarchy"},
{t:"Our World in Data – Decomposition rates of marine debris (NOAA duomenys)",u:"https://ourworldindata.org/grapher/decomposition-rates-marine-debris"},
{t:"Vikipedija – Atliekų rūšiavimas",u:"https://lt.wikipedia.org/wiki/Atliekų_rūšiavimas"},
{t:"Sūduvos gidas – Teisingo atliekų rūšiavimo atmintinė („Žaliojo taško“ paaiškinimai)",u:"https://suduvosgidas.lt/teisingo-atlieku-rusiavimo-atmintine-svarbu-zinoti-ir-ko-nedaryti"},
{t:"European Commission – Waste Framework Directive",u:"https://environment.ec.europa.eu/topics/waste-and-recycling/waste-framework-directive_en"}
]
};
