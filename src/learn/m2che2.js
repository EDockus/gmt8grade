LEARN["m2che2"]={
cards:[
{k:"hook",e:"🍬",t:"C₆H₁₂O₆ – slaptažodis ar receptas?",x:"Tai gliukozė – cukrus, kuris dabar keliauja tavo krauju. Formulė – tikslus receptas: kokie atomai ir po kiek. Išmoksi ją perskaityti ir pats tokias sudaryti."},
{k:"guess",q:"Kiek atomų yra vienoje vandens molekulėje H₂O?",opts:["1","2","3"],a:2,x:"Mažas dvejetas priklauso vandeniliui: 2 vandenilio atomai + 1 deguonies = <b>3 atomai</b>. Tas mažas skaičius vadinamas indeksu."},
{k:"vs",t:"Vieninė ar sudėtinė medžiaga?",cols:[
 {e:"🧱",h:"Vieninė",items:["Vieno elemento atomai","O₂, N₂, Fe","Deimantas C"]},
 {e:"🧩",h:"Sudėtinė (junginys)",items:["Kelių elementų atomai","H₂O, CO₂, NaCl"]}]},
{k:"bins",q:"Ar ši medžiaga vieninė (vienas elementas), ar sudėtinė (keli elementai)?",bins:["Vieninė","Sudėtinė"],items:[["O₂",0],["NH₃",1],["Fe",0],["CO₂",1],["O₃",0],["NaCl",1],["N₂",0],["H₂O",1]],why:"Skaičiuok elementų ženklus: vienas – vieninė, du ar daugiau – sudėtinė. Indeksas nesvarbu."},
{k:"idea",e:"🔢",t:"Indeksas – mažas skaičius apačioje",big:"CO₂ = 1 C + 2 O",x:"Rodo, kiek to elemento atomų yra molekulėje. Rašomas po elemento ženklu, apačioje dešinėje. Vienetas nerašomas."},
{k:"num",q:"Kiek iš viso atomų yra vienoje amoniako NH₃ molekulėje?",num:4,tol:0,unit:"atomai",why:"1 azoto atomas (indeksas 1 nerašomas) + 3 vandenilio atomai = 4."},
{k:"analogy",e:"🖐️",t:"Valentingumas – kiek „rankų“ turi atomas",x:"Kiek rankų – tiek ryšių atomas gali sudaryti. Vandenilis turi vieną, deguonis – dvi, azotas – tris, anglis – keturias. Molekulėje nė viena ranka nelieka laisva."},
{k:"parts",t:"Keturi valentingumai, kuriuos verta mokėti",items:[
 {e:"☝️",h:"H – I",x:"Vandenilis visada vienvalentis: vienas ryšys."},
 {e:"✌️",h:"O – II",x:"Deguonis dvivalentis: du ryšiai, pvz., H–O–H."},
 {e:"🔱",h:"N – III",x:"Azotas amoniake NH₃ trivalentis: trys ryšiai."},
 {e:"🍀",h:"C – IV",x:"Anglis keturvalentė: keturi ryšiai, pvz., metane CH₄."}]},
{k:"steps",t:"Sudaryk vandens formulę: vandenilis – I, deguonis – II.",steps:[
 "Taisyklė: valentingumas · indeksas abiem elementams turi būti <b>lygūs</b>.",
 "Deguonis: II · 1 = 2.",
 "Vandeniliui reikia tiek pat: I · <b>2</b> = 2.",
 "Vadinasi, 2 vandenilio atomai ir 1 deguonies."],a:"H₂O"},
{k:"pick",q:"Azoto valentingumas III, vandenilio – I. Kokia jų junginio amoniako formulė?",opts:["NH₃","N₃H","NH","N₂H₃"],why:"III · 1 = I · 3. Vienam trivalenčiam azotui reikia trijų vienvalenčių vandenilių."},
{k:"pick",q:"Anglies valentingumas IV, deguonies – II. Kokia jų junginio formulė?",opts:["CO₂","C₂O","CO₄","CO"],why:"IV · 1 = II · 2 = 4. Vienai angliai reikia dviejų deguonies atomų."},
{k:"idea",e:"⚫",t:"Luiso formulė: elektronai – taškai",x:"Valentiniai elektronai žymimi taškais. Bendra pora tarp atomų = <b>ryšys</b> (brūkšnelis). Ryšio nesudaranti pora – <b>laisvoji pora</b>. <b>Okteto taisyklė</b>: kiekvienam atomui 8 elektronai, vandeniliui – 2."},
{k:"flow",t:"Luiso formulė per 4 žingsnius",steps:[{e:"🧮",x:"Suskaičiuok visus valentinius elektronus"},{e:"➖",x:"Sujunk atomus viengubais ryšiais"},{e:"⚫",x:"Išdėliok likusius elektronus poromis"},{e:"🟰",x:"Trūksta iki 8? Dvigubas ryšys"}]},
{k:"steps",t:"Vandens H₂O Luiso formulė",steps:[
 "Valentiniai elektronai: O – 6, H – po 1. Iš viso 6 + 1 + 1 = <b>8</b>.",
 "Sujunk: H–O–H. Du ryšiai sunaudoja 4 elektronus.",
 "Lieka 4 – tai <b>dvi laisvosios poros</b> prie deguonies.",
 "Patikra: deguonis turi 8, kiekvienas vandenilis – 2."],a:"H–O–H, deguonis turi 2 laisvąsias poras."},
{k:"num",q:"HCl: vandenilis turi 1 valentinį elektroną, chloras – 7. Ryšys H–Cl sunaudoja 2 elektronus. Kiek laisvųjų porų lieka chlorui?",num:3,tol:0,unit:"poros",why:"Iš viso 1 + 7 = 8 elektronai. 8 − 2 = 6 elektronai = 3 laisvosios poros prie chloro."},
{k:"steps",t:"Anglies dioksido CO₂ Luiso formulė",steps:[
 "Elektronai: C – 4, O – po 6. Iš viso 4 + 6 + 6 = <b>16</b>.",
 "Sujunk: O–C–O. Likusius 12 išdėliok deguonims.",
 "Angliai tenka tik 4 elektronai – trūksta iki 8!",
 "Kiekvienas deguonis vieną laisvąją porą paverčia ryšiu: <b>O=C=O</b>."],a:"O=C=O: du dvigubi ryšiai, kiekvienas deguonis turi 2 laisvąsias poras."},
{k:"pick",q:"O₂ molekulė turi 12 valentinių elektronų, o kiekvienam atomui jų reikia 8. Koks ryšys jungia jos atomus?",opts:["Dvigubas: O=O","Viengubas: O–O","Trigubas: O≡O"],why:"Su viengubu ryšiu atomams trūktų iki 8. O=O: 4 elektronai ryšyje ir po dvi laisvąsias poras."},
{k:"sort",q:"Sudėliok Luiso formulės sudarymo žingsnius nuo pirmo iki paskutinio",items:["Suskaičiuok valentinius elektronus","Sujunk atomus viengubais ryšiais","Išdėliok likusius elektronus","Jei trūksta iki 8 – sudaryk dvigubą ryšį"]},
{k:"vs",t:"Dvi formulės tai pačiai medžiagai",cols:[
 {e:"🔬",h:"Molekulinė",items:["Tikrasis atomų skaičius molekulėje","Gliukozė: C₆H₁₂O₆","Butanas: C₄H₁₀"]},
 {e:"➗",h:"Empirinė",items:["Paprasčiausias atomų santykis","Gliukozė: CH₂O","Butanas: C₂H₅"]}]},
{k:"memo",t:"Empirinė formulė = suprastinta trupmena",x:"Kaip 6/12 suprastini iki 1/2, taip visus indeksus padalini iš to paties didžiausio skaičiaus. C₆H₁₂O₆ : 6 → CH₂O. Nesiprastina (H₂O, CO₂)? Tada abi formulės sutampa."},
{k:"pick",q:"Kokia benzeno C₆H₆ empirinė (paprasčiausio atomų santykio) formulė?",opts:["CH","C₆H₆","C₃H₃","C₂H₂"],why:"Abu indeksus dalijame iš 6: santykis 1 : 1, taigi CH."},
{k:"tf",q:"Vandens H₂O molekulinė ir empirinė formulės yra vienodos.",a:true,why:"H₂O indeksai 2 ir 1 nebesiprastina, todėl abi formulės – H₂O."},
{k:"fill",q:"Valentingumas – tai skaičius ___, kuriuos atomas gali sudaryti.",opts:["ryšių","branduolių","elektronų sluoksnių"],why:"Deguonis dvivalentis – sudaro du ryšius, anglis keturvalentė – keturis."},
{k:"pick",q:"Kiek laisvųjų (ryšio nesudarančių) elektronų porų turi deguonies atomas vandens molekulėje H₂O?",opts:["Dvi","Nė vienos","Keturias"],why:"Iš 6 deguonies valentinių elektronų 2 dalyvauja ryšiuose, lieka 4 – dvi poros."},
{k:"num",q:"Gliukozės formulė – C₆H₁₂O₆. Kiek iš viso atomų yra vienoje jos molekulėje?",num:24,tol:0,unit:"atomai",why:"6 anglies + 12 vandenilio + 6 deguonies = 24 atomai."}
],
videos:[
{id:"cIuXl7o6mAw",t:"Lewis Diagrams Made Easy: How to Draw Lewis Dot Structures",lang:"en",min:7,why:"Luiso formulių sudarymas žingsnis po žingsnio"},
{id:"bmjg7lq4m4o",t:"Empirical, molecular, and structural formulas | AP Chemistry | Khan Academy",lang:"en",min:7,why:"Kuo skiriasi empirinė ir molekulinė formulės"}
],
sources:[
{t:"OpenStax Chemistry 2e – 2.4 Chemical Formulas",u:"https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas"},
{t:"OpenStax Chemistry 2e – 7.3 Lewis Symbols and Structures",u:"https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"},
{t:"Vikipedija – Valentingumas",u:"https://lt.wikipedia.org/wiki/Valentingumas"},
{t:"Wikipedia – Valence (chemistry)",u:"https://en.wikipedia.org/wiki/Valence_(chemistry)"},
{t:"Wikipedia – Empirical formula",u:"https://en.wikipedia.org/wiki/Empirical_formula"},
{t:"Wikipedia – Lewis structure",u:"https://en.wikipedia.org/wiki/Lewis_structure"},
{t:"KPU Pressbooks Organic Chemistry I – 1.2 Lewis Structure",u:"https://kpu.pressbooks.pub/organicchemistry/chapter/1-2-lewis-structure/"},
{t:"Wikipedia – Butane",u:"https://en.wikipedia.org/wiki/Butane"}
]
};
