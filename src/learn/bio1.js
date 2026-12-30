LEARN["bio1"]={
cards:[
{k:"hook",e:"🦠",t:"Kaip bakterija „atsisiunčia“ atsparumą vaistams?",x:"Ji gali gauti paruoštą geną iš kaimynės – lyg failą per „AirDrop“. Kur tas „failas“ laikomas? Pabaigoje žinosi."},
{k:"guess",q:"Ar bakterija turi branduolį?",opts:["Taip, tik labai mažą","Ne, jos DNR guli tiesiog citoplazmoje","Ne, ji išvis neturi DNR"],a:1,x:"Bakterija – <b>prokariotas</b>: ląstelė be branduolio ir be membrana dengtų organelių. DNR ji turi, tik „be kambario“."},
{k:"vs",t:"Prokariotas prieš eukariotą",cols:[
 {e:"🦠",h:"Prokariotas (bakterija)",items:["Branduolio nėra","DNR – nukleoide","Membraninių organelių nėra","Maža: 0,1–5 µm"]},
 {e:"🔬",h:"Eukariotas (augalas, gyvūnas)",items:["Branduolys yra","DNR – branduolyje","Yra mitochondrijos ir kitos organelės","Didelė: 10–100 µm"]}]},
{k:"pick",q:"Ko bakterijos ląstelėje NĖRA?",opts:["Mitochondrijų","Ribosomų","DNR","Plazminės membranos"],why:"Mitochondrija – membrana dengta organelė, o tokių prokariotai neturi."},
{k:"parts",t:"Kas bakterijos viduje? Bakstelėk",items:[
 {e:"🧬",h:"Nukleoidas",x:"Citoplazmos sritis su žiedine DNR, be membranos. Saugo genetinę informaciją, valdančią visą ląstelę."},
 {e:"💍",h:"Plazmidė",x:"Mažas atskiras DNR žiedas su papildomais genais, pvz., atsparumo antibiotikams."},
 {e:"🏭",h:"Ribosoma",x:"Labai maža, be membranos. Gamina baltymus pagal DNR informaciją. Laisvai plaukioja citozolyje."},
 {e:"💧",h:"Citozolis",x:"Pusiau skysta terpė: vanduo, ištirpusios medžiagos, fermentai. Čia vyksta reakcijos, kaupiamos atsargos."}]},
{k:"fill",q:"Bakterijos pagrindinė DNR yra citoplazmos srityje, vadinamoje ___.",opts:["nukleoidu","branduoliu","plazmide","kapsule"],why:"Branduolio bakterija neturi. Plazmidė – tik mažas papildomas DNR žiedas."},
{k:"analogy",e:"🎮",t:"Plazmidė – kaip žaidimo DLC",x:"Pagrindinis žaidimas (nukleoido DNR) veikia ir be priedo. DLC (plazmidė) duoda papildomų galių – pvz., atsparumą antibiotikams. Ir bakterijos plazmidėmis <b>dalijasi</b> tarpusavyje."},
{k:"tf",q:"Be plazmidžių bakterija įprastomis sąlygomis žūtų.",a:false,why:"Viskas, ko reikia gyventi, užrašyta pagrindinėje DNR. Plazmidės praverčia ypatingomis sąlygomis, pvz., kai aplink yra antibiotikų."},
{k:"idea",e:"🍲",t:"Citoplazma ≠ citozolis",big:"sriuba = sultinys + tirščiai",x:"<b>Citozolis</b> – tik skystis (sultinys). <b>Citoplazma</b> – visas turinys po plazmine membrana: citozolis + nukleoidas + plazmidės + ribosomos (visa sriuba)."},
{k:"pick",q:"Kuris terminas reiškia TIK skystąją ląstelės turinio dalį?",opts:["Citozolis","Citoplazma","Nukleoidas"],why:"Citozolis – skystis. Citoplazma – skystis kartu su viskuo, kas jame plaukioja."},
{k:"flow",t:"Dangalai: iš vidaus į išorę",steps:[{e:"🫧",x:"Plazminė membrana"},{e:"🧱",x:"Ląstelės sienelė"},{e:"🛡️",x:"Kapsulė (ne visų)"}]},
{k:"parts",t:"Ką veikia kiekvienas dangalas?",items:[
 {e:"🫧",h:"Plazminė membrana",x:"Dvigubas fosfolipidų sluoksnis su baltymais. Reguliuoja, kas į ląstelę patenka ir kas išeina."},
 {e:"🧱",h:"Ląstelės sienelė",x:"Suteikia formą ir tvirtumą, saugo nuo pažeidimų. Neleidžia sprogti, kai osmoso būdu priplūsta vandens."},
 {e:"🛡️",h:"Kapsulė",x:"Gleivėtas sluoksnis. Saugo nuo išdžiūvimo ir imuninės sistemos, padeda prilipti. Dažniausiai – ligų sukėlėjų."}]},
{k:"sort",q:"Sudėk bakterijos ląstelės dalis nuo vidaus į išorę",items:["Citozolis","Plazminė membrana","Ląstelės sienelė","Kapsulė"]},
{k:"pick",q:"Į bakteriją osmoso būdu veržiasi vanduo. Kas neleidžia jai sprogti?",opts:["Ląstelės sienelė","Kapsulė","Žiuželis","Nukleoidas"],why:"Tvirta sienelė atlaiko slėgį iš vidaus – kaip padanga, laikanti kamerą."},
{k:"memo",t:"Trys formos – trys daiktai",x:"⚽ <b>Kokai</b> – rutuliški (kokas kaip kokosas). 🥖 <b>Bacilos</b> – lazdelės (bacila kaip batonas). 🌀 <b>Spiralinės</b> – susisukusios kaip kamščiatraukis."},
{k:"vs",t:"Išaugos: žiuželis ir pilos",cols:[
 {e:"🚤",h:"Žiuželis",items:["Ilgas siūlas","Sukasi kaip propeleris","Skirtas judėti"]},
 {e:"🪝",h:"Pilos",items:["Trumpi „plaukeliai“","Skirtos prisitvirtinti","Prie paviršių ar kitų ląstelių"]}]},
{k:"fill",q:"Lazdelės formos bakterijos vadinamos ___.",opts:["bacilomis","kokais","spiralinėmis","pilomis"],why:"Kokai – rutuliški, spiralinės – susisukusios. Pilos – ne forma, o išaugos."},
{k:"bins",q:"Ar šią struktūrą turi visos bakterijos, ar tik kai kurios?",bins:["Visos","Tik kai kurios"],items:[["Ribosomos",0],["Kapsulė",1],["Nukleoidas",0],["Plazmidės",1],["Plazminė membrana",0],["Žiuželis",1],["Citozolis",0]],why:"Be kapsulės, plazmidžių ir žiuželio gyventi galima – tai „priedai“."},
{k:"pick",q:"Bakterijai reikia pasigaminti naują baltymą. Kas tai padarys?",opts:["Ribosoma","Plazmidė","Žiuželis","Kapsulė"],why:"Ribosomos – baltymų gamyklos. Bakterijoje jos laisvai plaukioja citozolyje."},
{k:"tf",q:"Kapsulė yra arčiau citoplazmos nei ląstelės sienelė.",a:false,why:"Tvarka iš vidaus: plazminė membrana → sienelė → kapsulė. Kapsulė – pats išorinis sluoksnis."},
{k:"pick",q:"Kuo pilos skiriasi nuo žiuželio?",opts:["Pilomis prisitvirtinama, žiuželiu judama","Pilos ilgesnės už žiuželį","Pilos gamina baltymus"],why:"Žiuželis – ilgas „propeleris“ plaukti, pilos – trumpi „kabliukai“ laikytis."},
{k:"pick",q:"Bakterija gavo iš kitos bakterijos atsparumo antibiotikui geną. Kas dažniausiai perneša tokius genus?",opts:["Plazmidė","Ribosoma","Nukleoidas","Citozolis"],why:"Plazmidė – mažas DNR žiedas, kuriuo bakterijos keičiasi. Jame dažnai būna atsparumo antibiotikams genai."}
],
videos:[
{id:"AVx5KHoQcGo",t:"Kas sudaro prokariotų ląstelę? | 11 klasė | MOKYKIS ir tobulėk",lang:"lt",min:10,why:"lietuviškai apie prokariotų ląstelės dalis"},
{id:"lzHdQ0n6o7E",t:"Structure of Bacteria | Cells | Biology | FuseSchool",lang:"en",min:3,why:"trumpa animacija: bakterijos sandara"},
{id:"Pxujitlv8wc",t:"Prokaryotic vs. Eukaryotic Cells (Updated)",lang:"en",min:5,why:"prokariotų ir eukariotų palyginimas piešiniais"}
],
sources:[
{t:"OpenStax Biology 2e – 4.2 Prokaryotic Cells",u:"https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells"},
{t:"OpenStax Microbiology – 3.3 Unique Characteristics of Prokaryotic Cells",u:"https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells"},
{t:"Vikipedija – Bakterijos",u:"https://lt.wikipedia.org/wiki/Bakterijos"},
{t:"Wikipedia – Plasmid",u:"https://en.wikipedia.org/wiki/Plasmid"},
{t:"Wikipedia – Cell (biology)",u:"https://en.wikipedia.org/wiki/Cell_(biology)"}
]
};
