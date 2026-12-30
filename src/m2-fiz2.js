// ===== M2 · FIZIKA (5–10) =====
MOD="M2";
L({id:"m2fiz5", s:"fiz", code:"Fiz5", t:"Mechaninė energija. Darbas. Galia", d:"2026-10-27", icon:"⚡",
sum:[
"<b>Mechaninis darbas (A)</b> atliekamas, kai kūną veikia jėga ir jis dėl to pasislenka: <b>A = F·s</b>. Vienetas – <b>džaulis</b>: 1 J = 1 N · 1 m. Darbas – skaliaras.",
"Darbas <b>teigiamas</b>, kai jėga nukreipta judėjimo kryptimi; <b>neigiamas</b>, kai priešinga (trintis); <b>lygus nuliui</b>, kai kūnas nejuda arba jėga statmena judėjimui.",
"<b>Galia (N)</b> rodo darbo atlikimo spartą: <b>N = A / t</b>. Vienetas – <b>vatas</b>: 1 W = 1 J/s. Dar galioja N = F·v.",
"<b>Kinetinė energija</b> – judančio kūno energija: <b>Eₖ = m·v² / 2</b>. Priklauso nuo masės ir greičio.",
"<b>Potencinė energija</b> – sąveikos (padėties) energija: <b>Eₚ = m·g·h</b>. Priklauso nuo masės ir aukščio virš pasirinkto nulinio lygio.",
"<b>Pilnutinė mechaninė energija</b> E = Eₖ + Eₚ. Kūno energija = mechaninė energija + vidinė energija (dalelių kinetinė ir potencinė).",
"<b>Energijos tvermės dėsnis</b>: energija niekur nedingsta ir iš niekur neatsiranda, ji tik virsta iš vienos rūšies į kitą. Uždaroje sistemoje be trinties Eₖ + Eₚ = const.",
"Kūnui krintant Eₚ mažėja, Eₖ didėja; viršuje Eₚ didžiausia, apačioje – Eₖ. Dviratininkas įkalnėje Eₖ verčia Eₚ, nuokalnėje – atvirkščiai."
],
qa:[
["Kas yra mechaninis darbas ir kada jis atliekamas?","Fizikinis dydis, apibūdinantis jėgos poveikį judančiam kūnui: A = F·s. Darbas atliekamas tik tada, kai kūną veikia jėga ir kūnas dėl jos pasislenka."],
["Kada darbas teigiamas, neigiamas ir lygus nuliui?","Teigiamas – kai jėgos ir judėjimo kryptys sutampa (stumiame vežimėlį pirmyn). Neigiamas – kai jos priešingos (trinties jėga stabdo). Nulinis – kai kūnas nejuda (laikome krepšį vietoje) arba jėga statmena judėjimui (nešame krepšį horizontaliai)."],
["Koks darbo vienetas ir kaip jis susijęs su niutonu bei metru?","Džaulis (J). 1 J – darbas, kurį atlieka 1 N jėga 1 m kelyje: 1 J = 1 N·m."],
["Kas yra galia?","Dydis, rodantis, kaip sparčiai atliekamas darbas: N = A / t. Vienetas – vatas (W), 1 W = 1 J/s. Galingesnis mechanizmas per tą patį laiką atlieka daugiau darbo arba tą patį darbą atlieka greičiau."],
["Kuo skiriasi kinetinė ir potencinė energija? Pateik pavyzdžių.","Kinetinę energiją turi judantys kūnai: skriejantis kamuolys, važiuojantis automobilis. Potencinę – kūnai, pakelti virš žemės ar deformuoti: krepšys ant spintos, užtvankos vanduo, ištempta spyruoklė."],
["Nuo ko priklauso kinetinė ir potencinė energija?","Kinetinė – nuo masės ir greičio (Eₖ = m·v²/2; greičiui padidėjus 2 kartus, energija padidėja 4 kartus). Potencinė – nuo masės ir aukščio (Eₚ = m·g·h)."],
["Suformuluok mechaninės energijos tvermės dėsnį. Kada jis galioja?","Uždaroje sistemoje, kai nėra trinties ir oro pasipriešinimo, pilnutinė mechaninė energija nekinta: Eₖ + Eₚ = const. Energija tik virsta iš potencinės į kinetinę ir atgal."],
["Kokie energijos virsmai vyksta akmeniui krintant?","Viršuje akmuo turi didžiausią potencinę energiją, o kinetinė lygi nuliui. Krintant aukštis mažėja – Eₚ mažėja, greitis didėja – Eₖ didėja. Prie pat žemės visa pradinė potencinė energija būna virtusi kinetine."],
["Kur dingsta mechaninė energija, kai yra trintis?","Niekur nedingsta – dalis jos virsta vidine (šilumine) energija: paviršiai ir oras įšyla."],
["Darbininkas pastumia dėžę 12 m, veikdamas ją 250 N jėga judėjimo kryptimi. Kokį darbą jis atlieka?","A = F·s = 250 · 12 = 3000 J = 3 kJ."],
["Kranas per 20 s tolygiai pakelia 500 kg krovinį į 10 m aukštį (g ≈ 10 m/s²). Kokia krano galia?","A = m·g·h = 500 · 10 · 10 = 50 000 J. N = A / t = 50 000 / 20 = 2500 W = 2,5 kW."],
["0,2 kg obuolys krenta iš 5 m aukščio (g ≈ 10 m/s², oro pasipriešinimo nepaisome). Kokia jo kinetinė energija ir greitis prie pat žemės?","Eₚ = 0,2 · 10 · 5 = 10 J. Prie žemės visa ji virsta kinetine: Eₖ = 10 J. Greitis v = √(2·g·h) = √100 = 10 m/s."]
],
quiz:[
["Pagal kokią formulę skaičiuojamas mechaninis darbas?",["A = F·s","A = F / s","A = m·g","A = N / t"],"Darbas – jėgos ir kelio sandauga."],
["Koks mechaninio darbo vienetas?",["Džaulis (J)","Vatas (W)","Niutonas (N)","Paskalis (Pa)"],"1 J = 1 N · 1 m."],
["Kada kūną veikiančios jėgos mechaninis darbas lygus nuliui?",["Kai kūnas nepasislenka","Kai jėga nukreipta judėjimo kryptimi","Kai jėga nukreipta prieš judėjimą","Kai kūnas juda labai lėtai"],"Be poslinkio darbo nėra, kad ir kaip stipriai stumtum sieną."],
["Dėžė slysta grindimis. Koks yra ją stabdančios trinties jėgos darbas?",["Neigiamas","Teigiamas","Lygus nuliui","Iš pradžių teigiamas, paskui neigiamas"],"Trintis nukreipta priešinga judėjimui kryptimi."],
["Ką rodo fizikinis dydis galia?",["Kaip sparčiai atliekamas darbas","Kiek iš viso darbo atlikta","Kokį kelią nuėjo kūnas","Kokia jėga veikia kūną"],"N = A / t."],
["Koks galios vienetas?",["Vatas (W)","Džaulis (J)","Niutonas (N)","Kilogramas (kg)"],"1 W = 1 J/s."],
["Darbininkas pastumia dėžę 12 m, veikdamas ją 250 N jėga judėjimo kryptimi. Kokį darbą (džauliais) jis atlieka?",{num:3000,tol:0.5,unit:"J"},"A = 250 · 12 = 3000 J."],
["Kranas per 20 s atlieka 50 000 J darbą. Kokia jo galia (vatais)?",{num:2500,tol:0.5,unit:"W"},"N = A / t = 50 000 / 20 = 2500 W."],
["0,4 kg masės kamuolys skrieja 15 m/s greičiu. Kokia jo kinetinė energija (džauliais)?",{num:45,tol:0.1,unit:"J"},"Eₖ = m·v²/2 = 0,4 · 225 / 2 = 45 J."],
["2 kg masės krepšys guli ant spintos, 2,5 m aukštyje virš grindų (g ≈ 10 m/s²). Kokia jo potencinė energija grindų atžvilgiu?",{num:50,tol:0.1,unit:"J"},"Eₚ = m·g·h = 2 · 10 · 2,5 = 50 J."],
["Kūno greitis padidėjo 2 kartus, o masė nepakito. Kaip pakito jo kinetinė energija?",["Padidėjo 4 kartus","Padidėjo 2 kartus","Nepakito","Sumažėjo 2 kartus"],"Eₖ priklauso nuo greičio kvadrato."],
["Kaip kinta žemyn krintančio kūno mechaninė energija (oro pasipriešinimo nepaisome)?",["Potencinė virsta kinetine","Kinetinė virsta potencine","Ir kinetinė, ir potencinė didėja","Ir kinetinė, ir potencinė mažėja"],"Aukštis mažėja, greitis didėja."],
["Kuriame taške besisupančios sūpynės turi didžiausią kinetinę energiją?",["Žemiausiame","Aukščiausiame","Pusiaukelėje tarp jų","Visuose taškuose ji vienoda"],"Apačioje greitis didžiausias, o Eₚ mažiausia."],
["Ką teigia energijos tvermės dėsnis?",["Energija nedingsta ir neatsiranda, tik virsta kita rūšimi","Energija nuolat mažėja, kol visiškai išnyksta","Energija atsiranda, kai kūną ima veikti jėga","Kūno kinetinė energija visada lygi jo potencinei"],"Uždaroje sistemoje pilnutinė energija pastovi."],
["0,2 kg obuolys krenta iš 5 m aukščio (g ≈ 10 m/s², oro pasipriešinimo nepaisome). Kokia jo kinetinė energija prie pat žemės?",{num:10,tol:0.1,unit:"J"},"Eₚ = 0,2 · 10 · 5 = 10 J virsta kinetine."]
],
terms:[
["Mechaninis darbas","Jėgos ir jos kryptimi nueito kelio sandauga, F·s"],
["Džaulis (J)","Darbo ir energijos vienetas: 1 N · 1 m"],
["Galia","Darbas, atliktas per laiko vienetą"],
["Vatas (W)","Galios vienetas: 1 J per 1 s"],
["Kinetinė energija","Judančio kūno energija, m·v²/2"],
["Potencinė energija","Pakelto kūno energija, m·g·h"],
["Pilnutinė mechaninė energija","Kinetinės ir potencinės energijos suma"],
["Energijos tvermės dėsnis","Energija nedingsta ir neatsiranda, tik keičia rūšį"],
["Uždara sistema","Sistema, kurios neveikia išorinės jėgos"],
["Vidinė energija","Kūno dalelių judėjimo ir sąveikos energija"],
["Neigiamas darbas","Jėgos, nukreiptos prieš judėjimą, darbas"]
]
});

L({id:"m2fiz6", s:"fiz", code:"Fiz6", t:"Auksinė mechanikos taisyklė. Paprastieji mechanizmai", d:"2026-10-27", icon:"⚙️",
sum:[
"<b>Paprastieji mechanizmai</b> – įrenginiai, palengvinantys darbą: jie <b>keičia jėgos dydį</b>, <b>keičia jėgos kryptį</b> arba <b>perduoda jėgą per atstumą</b>. Darbo jie nesumažina.",
"Dvi šeimos: <b>svertas</b> (jam giminingi skridinys ir ratas su ašimi) ir <b>nuožulnioji plokštuma</b> (jai giminingi sraigtas ir pleištas).",
"<b>Svertas</b> – standus kūnas, galintis suktis apie atramos tašką. Pusiausvyros sąlyga: <b>F₁ / F₂ = l₂ / l₁</b>. Kuo ilgesnis petys, tuo mažesnės jėgos reikia.",
"<b>Nekilnojamasis skridinys</b> jėgos nelaimi – tik keičia jos kryptį. <b>Kilnojamasis skridinys</b> laimi jėgos 2 kartus, bet virvę reikia traukti 2 kartus ilgesnį kelią.",
"<b>Nuožulnioji plokštuma</b>: krovinį keliame mažesne jėga, bet ilgesniu keliu. F·l = Fₛ·h.",
"<b>Auksinė mechanikos taisyklė</b>: joks mechanizmas neleidžia laimėti darbo. Kiek kartų laimime jėgos, tiek kartų pralaimime kelio: <b>F₁·s₁ = F₂·s₂</b>.",
"<b>Naudingumo koeficientas</b>: η = Aₙ / Aᵥ · 100 %. Naudingasis darbas Aₙ (pvz., m·g·h) visada mažesnis už visą atliktą darbą Aᵥ dėl trinties ir mechanizmo svorio, todėl η < 100 %."
],
qa:[
["Kam naudojami paprastieji mechanizmai ir kokias tris funkcijas jie atlieka?","Darbui palengvinti. Jie gali pakeisti jėgos dydį (laimėti jėgos), pakeisti jėgos veikimo kryptį (traukti žemyn, kai krovinys kyla aukštyn) ir perduoti jėgą per atstumą."],
["Išvardyk šešis paprastuosius mechanizmus. Kurie iš jų giminingi svertui, o kurie – nuožulniajai plokštumai?","Svertas, skridinys (nekilnojamasis ir kilnojamasis), ratas su ašimi, nuožulnioji plokštuma, sraigtas, pleištas. Skridinys ir ratas su ašimi – sverto atmainos, sraigtas ir pleištas – nuožulniosios plokštumos atmainos."],
["Suformuluok auksinę mechanikos taisyklę.","Joks paprastasis mechanizmas neleidžia sutaupyti darbo. Kiek kartų laimime jėgos, tiek kartų pralaimime kelio (ir atvirkščiai): F₁·s₁ = F₂·s₂, arba A₁ = A₂."],
["Kuo skiriasi nekilnojamasis ir kilnojamasis skridinys?","Nekilnojamojo ašis pritvirtinta: jis jėgos nelaimi, tik pakeičia jos kryptį, o virvę traukiame tiek pat, kiek pakyla krovinys. Kilnojamasis kyla kartu su kroviniu: jėgos reikia 2 kartus mažiau, bet virvę reikia ištraukti 2 kartus ilgesnę."],
["Kaip nuožulnioji plokštuma padeda pakelti sunkų daiktą?","Užuot kėlę krovinį stačiai aukštyn didele jėga trumpu keliu, stumiame jį ilgesniu nuožulniu keliu mažesne jėga. Kuo plokštuma ilgesnė (nuolaidesnė), tuo mažesnės jėgos reikia."],
["Kodėl joks mechanizmas neleidžia sutaupyti darbo?","Dėl energijos tvermės dėsnio: krovinio potencinė energija padidėja tiek pat, kad ir kokiu būdu jį keltume. Mechanizmas tik „išmaino“ jėgą į kelią."],
["Kas yra naudingasis ir visas darbas?","Naudingasis darbas Aₙ – darbas, kurio reikia tikslui pasiekti be jokių nuostolių (krovinį pakelti: Aₙ = m·g·h). Visas darbas Aᵥ – darbas, kurį iš tikrųjų atlieka žmogus ar variklis. Jis didesnis, nes tenka įveikti trintį ir kelti paties mechanizmo dalis."],
["Kas yra naudingumo koeficientas ir kodėl jis mažesnis už 100 %?","η = Aₙ / Aᵥ · 100 % rodo, kokia viso atlikto darbo dalis yra naudinga. Dėl trinties ir mechanizmo svorio dalis energijos virsta šiluma, todėl η visada mažesnis nei 100 %."],
["Iš kokių dalių sudarytas svertas?","Atrama (atramos taškas), pečiai – atstumai nuo atramos iki jėgų veikimo linijų, apkrova (keliamas kūnas) ir veikianti jėga (atsvara)."],
["400 N sveriantis akmuo keliamas svertu: akmuo guli ant trumpojo 0,2 m peties, o žmogus spaudžia ilgąjį 0,8 m petį. Kokios jėgos reikia svertui išlaikyti pusiausvyroje?","Ilgasis petys 4 kartus ilgesnis, vadinasi, jėgos laimima 4 kartus: F₂ = 400 · 0,2 / 0,8 = 100 N. Jei akmuo pakyla 0,1 m, ilgasis galas nusileidžia 0,4 m; darbas 400 · 0,1 = 100 · 0,4 = 40 J."],
["60 kg krovinį keliame į 8 m aukštį (g ≈ 10 m/s², be trinties). Kokia jėga ir kiek metrų virvės reikia traukti naudojant nekilnojamąjį, o kiek – kilnojamąjį skridinį?","Sunkio jėga 600 N, naudingasis darbas 600 · 8 = 4800 J. Nekilnojamasis: 600 N, virvės 8 m. Kilnojamasis: 300 N, virvės 16 m."],
["100 kg statinė ridenama 6 m ilgio nuožulniąja plokštuma į 1,5 m aukštį (be trinties, g ≈ 10 m/s²). Kokia jėga reikia ją stumti?","Fₛ = 1000 N, Aₙ = 1000 · 1,5 = 1500 J. F = Fₛ·h / l = 1500 / 6 = 250 N. Jėgos laimėta 4 kartus, kelias pailgėjo 4 kartus."],
["Ką apie svertą yra pasakęs Archimedas ir ką šis posakis reiškia?","„Duokite man atramos tašką, ir aš pajudinsiu Žemę!“ – turint pakankamai ilgą svertą, maža jėga galima pakelti kiek nori sunkų kūną."]
],
quiz:[
["Ko neleidžia laimėti joks paprastasis mechanizmas?",["Darbo","Jėgos","Kelio","Greičio"],"Tai ir yra auksinė mechanikos taisyklė."],
["Kaip baigiasi auksinė mechanikos taisyklė: „Kiek kartų laimime jėgos, tiek kartų pralaimime…“?",["…kelio","…masės","…galios","…svorio"],"F₁·s₁ = F₂·s₂: jėga mažesnė, kelias ilgesnis, darbas tas pats."],
["Ką daro nekilnojamasis skridinys?",["Tik pakeičia jėgos kryptį","Sumažina reikalingą jėgą 2 kartus","Sutrumpina traukiamos virvės kelią 2 kartus","Sumažina atliekamą darbą 2 kartus"],"Jo ašis pritvirtinta, virvę traukiame ta pačia jėga."],
["Kiek kartų jėgos laimi vienas kilnojamasis skridinys (trinties ir skridinio svorio nepaisome)?",["2 kartus","Jėgos nelaimi","4 kartus","10 kartų"],"Bet virvės reikia ištraukti dvigubai daugiau."],
["Kuris iš šių mechanizmų yra nuožulniosios plokštumos atmaina?",["Sraigtas","Skridinys","Ratas su ašimi","Svertas"],"Sraigtas – aplink ašį apvyniota nuožulnioji plokštuma; pleištas – taip pat jos atmaina."],
["Kurio iš šių daiktų veikimas pagrįstas sverto principu?",["Replių","Rampos","Pleišto","Varžto"],"Replės, sūpuoklės, karutis, laužtuvas – svertai. Rampa, pleištas ir varžtas (sraigtas) – nuožulniosios plokštumos šeima."],
["400 N sveriantis akmuo guli ant trumpojo sverto peties (0,2 m). Kokia jėga reikia spausti ilgąjį petį (0,8 m), kad svertas būtų pusiausviras?",{num:100,tol:0.1,unit:"N"},"F₂ = 400 · 0,2 / 0,8 = 100 N."],
["600 N sveriantį krovinį keliame vienu kilnojamuoju skridiniu (trinties ir skridinio svorio nepaisome). Kokia jėga reikia traukti virvę?",{num:300,tol:0.1,unit:"N"},"Kilnojamasis skridinys jėgą sumažina perpus."],
["Krovinį vienu kilnojamuoju skridiniu reikia pakelti 8 m. Kiek metrų virvės teks ištraukti?",{num:16,tol:0.01,unit:"m"},"Kelio pralaimime 2 kartus: 2 · 8 = 16 m."],
["1000 N sverianti statinė stumiama 6 m ilgio nuožulniąja plokštuma į 1,5 m aukštį (be trinties). Kokia jėga reikia ją stumti?",{num:250,tol:0.1,unit:"N"},"F = Fₛ·h / l = 1000 · 1,5 / 6 = 250 N."],
["Kas yra naudingumo koeficientas?",["Naudingojo darbo ir viso darbo santykis","Jėgos ir kelio sandauga","Visas darbas, padalytas iš laiko","Sverto pečių santykis"],"η = Aₙ / Aᵥ · 100 %."],
["Kodėl realaus mechanizmo naudingumo koeficientas mažesnis už 100 %?",["Dėl trinties ir mechanizmo dalių svorio","Dėl per mažos žmogaus jėgos","Dėl per sunkaus krovinio","Dėl per trumpo sverto peties"],"Dalis darbo virsta šiluma ir sunaudojama mechanizmui judinti."],
["Naudingasis darbas 800 J, visas atliktas darbas 1000 J. Koks naudingumo koeficientas (procentais)?",{num:80,tol:0.1,unit:"%"},"η = 800 / 1000 · 100 % = 80 %."],
["Kaip vadinamas atstumas nuo sverto atramos iki jėgos veikimo linijos?",["Petys","Atsvara","Apkrova","Ašis"],"Kuo ilgesnis petys, tuo mažesnės jėgos reikia."],
["Tą patį krovinį reikia užstumti į tą patį aukštį (be trinties). Kuria nuožulniąja plokštuma stumiant reikės mažesnės jėgos?",["Ilgesne ir nuolaidesne","Trumpesne ir statesne","Abiem – jėga nuo ilgio nepriklauso","Platesne, nors ir tokio pat ilgio"],"F = Fₛ·h / l: kuo plokštuma ilgesnė, tuo mažesnės jėgos reikia."]
],
terms:[
["Paprastasis mechanizmas","Bendras sverto, skridinio, pleišto ir panašių įrenginių pavadinimas"],
["Svertas","Standus kūnas, besisukantis apie atramos tašką"],
["Sverto petys","Atstumas nuo atramos iki jėgos veikimo linijos"],
["Nekilnojamasis skridinys","Skridinys, kuris tik keičia jėgos kryptį"],
["Kilnojamasis skridinys","Skridinys, laimintis jėgos du kartus"],
["Nuožulnioji plokštuma","Pasviręs paviršius kroviniui kelti mažesne jėga"],
["Pleištas","Dviguba nuožulnioji plokštuma, pvz., kirvis"],
["Sraigtas","Aplink ašį apvyniota nuožulnioji plokštuma"],
["Auksinė mechanikos taisyklė","Kiek laimime jėgos, tiek pralaimime kelio"],
["Naudingasis darbas","Darbas, kurio reikėtų tikslui pasiekti be nuostolių"],
["Visas darbas","Darbas, iš tikrųjų atliktas kartu su nuostoliais"],
["Naudingumo koeficientas","Naudingojo ir viso darbo santykis procentais"]
]
});

L({id:"m2fiz7", s:"fiz", code:"Fiz7–9", t:"Laboratoriniai darbai: paprastieji mechanizmai", d:"2026-11-11", icon:"🔧",
sum:[
"Laboratorinis darbas aprašomas pagal <b>mokslinio metodo etapus</b>: tikslas, hipotezė, priemonės, darbo eiga, rezultatų lentelė, skaičiavimai, išvados.",
"<b>Nuožulnioji plokštuma</b>: naudingasis darbas Aₙ = P·h (svoris × aukštis), visas darbas Aᵥ = F·l (traukimo jėga × plokštumos ilgis). η = Aₙ / Aᵥ.",
"Kuo plokštuma statesnė (aukštis didesnis tam pačiam ilgiui), tuo didesnės jėgos reikia. Darbai Aₙ ir Aᵥ nesutampa dėl <b>trinties</b>.",
"<b>Svertas</b>: tikrinama jėgų momentų taisyklė. Jėgos momentas <b>M = F·l</b> (svoris × atstumas iki ašies). Pusiausvyra, kai momentai prieš ir pagal laikrodžio rodyklę lygūs.",
"Jei svareliai kabo ant kelių padalų toje pačioje pusėje, jų momentai <b>sudedami</b>.",
"<b>Skridinių sistemos</b>: nekilnojamasis skridinys jėgos nelaimi; kiekvienas kilnojamasis skridinys jėgą sumažina perpus. Kuo daugiau kilnojamųjų skridinių, tuo mažesnės jėgos reikia, bet tuo daugiau virvės tenka ištraukti.",
"Svoris skaičiuojamas P = m·g (g = 9,8 m/s², apytiksliai 10 m/s²). Naudingumo koeficientas visada mažesnis už 1 (100 %)."
],
qa:[
["Kokie laboratorinio darbo aprašo etapai?","Tikslas (ką tiriame), hipotezė (ko tikimės), priemonės, darbo eiga, matavimų rezultatai (lentelė su vienetais), skaičiavimai ir išvados (ar hipotezė pasitvirtino, kokios paklaidų priežastys)."],
["Kaip nuožulniosios plokštumos bandyme randamas naudingasis ir visas darbas?","Naudingasis darbas – tai darbas keliant detalę tiesiai aukštyn: Aₙ = P·h. Visas darbas – darbas traukiant detalę plokštuma: Aᵥ = F·l, kur F – dinamometro rodoma jėga, l – plokštumos ilgis."],
["Kada tą pačią detalę traukiant nuožulniąja plokštuma reikia didesnės jėgos – kai plokštuma statesnė ar kai nuolaidesnė?","Kai plokštuma statesnė – tą patį ilgį atitinka didesnis aukštis. Nuolaidžia plokštuma traukti lengviau, bet kelias ilgesnis."],
["Kodėl nuožulniosios plokštumos bandyme naudingasis ir visas darbas nesutampa?","Dėl trinties tarp detalės ir plokštumos: dalis darbo virsta šiluma. Todėl Aᵥ > Aₙ, o naudingumo koeficientas mažesnis už 1. Dar prisideda matavimo paklaidos."],
["Kaip apskaičiuoti naudingumo koeficientą?","η = Aₙ / Aᵥ (padauginus iš 100 % – procentais). Pvz., Aₙ = 1,2 J, Aᵥ = 1,5 J: η = 0,8 = 80 %."],
["Kas yra jėgos momentas?","Jėgos ir jos peties sandauga: M = F·l. Vienetas – niutonmetras (N·m). Jis rodo jėgos gebėjimą sukti kūną apie ašį."],
["Kaip tikrinama jėgų momentų taisyklė su svertu?","Ant sverto abiejose pusėse kabinami svareliai ir matuojami atstumai iki ašies. Kiekvienai pusei apskaičiuojamas momentas (svoris × atstumas). Svertas yra pusiausviras, kai momentas prieš laikrodžio rodyklę lygus momentui pagal laikrodžio rodyklę."],
["Kaip apskaičiuoti vienos sverto pusės jėgų momentą, jei toje pusėje svareliai kabo ant kelių skirtingų padalų?","Kiekvienai kabinimo vietai apskaičiuoti atskirą sandaugą (svarelių kiekis × padalų skaičius) ir visas tos pusės sandaugas sudėti."],
["Sverto kairėje pusėje ant 4-os padalos nuo ašies kabo 3 vienodi svareliai. Ant kelintos padalos dešinėje pakabinti 2 tokius pat svarelius, kad svertas būtų pusiausviras?","Kairėje 3 · 4 = 12. Dešinėje 2 · x = 12, x = 6 – ant šeštos padalos."],
["Kaip jėgos laimėjimas priklauso nuo kilnojamųjų skridinių skaičiaus?","Kiekvienas kilnojamasis skridinys krovinio svorį padalija dviem virvės šakoms, todėl jėga sumažėja perpus. Daugiau kilnojamųjų skridinių – mažesnė jėga, bet virvės reikia ištraukti atitinkamai daugiau."],
["Kur skridinių sistemoje „pralaimima kelio“?","Traukiamas virvės galas nueina ilgesnį kelią, nei pakyla krovinys: su vienu kilnojamuoju skridiniu – dvigubai ilgesnį."],
["Kodėl mechanizmų naudingumo koeficientas visada mažesnis už 1?","Dalis darbo sunaudojama trinčiai įveikti ir paties mechanizmo dalims (skridiniams, virvėms, svertui) kelti, todėl naudingasis darbas visada mažesnis už visą."]
],
quiz:[
["Kas rašoma laboratorinio darbo išvadose?",["Ar hipotezė pasitvirtino ir kodėl","Kokių priemonių prireiks bandymui","Spėjimas, koks bus bandymo rezultatas","Bandymo veiksmai iš eilės"],"Išvados susieja rezultatus su tikslu ir hipoteze."],
["Pagal kurią formulę apskaičiuojamas ramiai kabančios detalės svoris P, kai žinoma jos masė m?",["P = m·g","P = m / g","P = m·h","P = g / m"],"Masė dauginama iš laisvojo kritimo pagreičio."],
["0,5 kg masės detalė pakeliama į 0,2 m aukštį (g ≈ 10 m/s²). Koks naudingasis darbas atliekamas?",{num:1,tol:0.01,unit:"J"},"P = 5 N; Aₙ = 5 · 0,2 = 1 J."],
["Detalė užtraukiama 0,5 m ilgio nuožulniąja plokštuma, veikiant 2,5 N jėga išilgai plokštumos. Koks visas atliktas darbas?",{num:1.25,tol:0.01,unit:"J"},"Aᵥ = F·l = 2,5 · 0,5 = 1,25 J."],
["Naudingasis darbas 1 J, visas darbas 1,25 J. Koks naudingumo koeficientas (procentais)?",{num:80,tol:0.1,unit:"%"},"η = 1 / 1,25 = 0,8 = 80 %."],
["Detalė traukiama nuožulniąja plokštuma aukštyn. Kodėl visas atliktas darbas didesnis už naudingąjį?",["Dėl trinties","Dėl per trumpos plokštumos","Dėl per lengvos detalės","Dėl per lėto traukimo"],"Dalis darbo virsta šiluma."],
["Kada tą pačią detalę traukti nuožulniąja plokštuma aukštyn reikia didesnės jėgos?",["Kai plokštuma statesnė","Kai plokštuma nuolaidesnė","Jėga nuo plokštumos statumo nepriklauso","Kai plokštumos paviršius slidesnis"],"Statesnė plokštuma – mažesnis jėgos laimėjimas."],
["Pagal kurią formulę apskaičiuojamas jėgos momentas (l – jėgos petys)?",["M = F·l","M = F / l","M = l / F","M = F + l"],"Jėga dauginama iš peties."],
["Sverto kairėje pusėje ant 4-os padalos nuo ašies kabo 3 vienodi svareliai. Ant kelintos padalos dešinėje reikia pakabinti 2 tokius pat svarelius, kad svertas būtų pusiausviras?",{num:6,tol:0.01,unit:"padala"},"3 · 4 = 2 · x, x = 6."],
["2 N sveriantis svarelis kabo ant sverto 0,3 m atstumu nuo ašies. Koks jo svorio jėgos momentas?",{num:0.6,tol:0.01,unit:"N·m"},"M = 2 · 0,3 = 0,6 N·m."],
["Kuris skridinys tik pakeičia jėgos kryptį, bet jėgos nelaimi?",["Nekilnojamasis","Kilnojamasis","Ir vienas, ir kitas","Nė vienas"],"Nekilnojamasis tik keičia jėgos kryptį."],
["Svarelius, sveriančius 4 N, tolygiai keliame vienu kilnojamuoju skridiniu (trinties ir skridinio svorio nepaisome). Kokią jėgą rodys dinamometras, kuriuo traukiame virvę?",{num:2,tol:0.05,unit:"N"},"Jėga perpus mažesnė: 2 N."],
["Tą patį krovinį keliame keturiais būdais (trinties nepaisome). Kuriuo atveju reikės mažiausios jėgos?",["Sistema su dviem kilnojamaisiais skridiniais","Vienu kilnojamuoju skridiniu","Vienu nekilnojamuoju skridiniu","Tiesiai rankomis, be skridinių"],"Kiekvienas kilnojamasis skridinys jėgą sumažina perpus: su dviem jos reikia 4 kartus mažiau. Nekilnojamasis jėgos nelaimi."],
["Koks visada yra realaus mechanizmo naudingumo koeficientas?",["Mažesnis už 1 (100 %)","Lygus 1 (100 %)","Didesnis už 1 (100 %)","Lygus 0"],"Nuostolių dėl trinties išvengti neįmanoma."]
],
terms:[
["Hipotezė","Spėjimas, kurį tikriname bandymu"],
["Išvados","Aprašo pabaiga: ar bandymas patvirtino hipotezę"],
["Naudingasis darbas (plokštuma)","Detalės svoris, padaugintas iš aukščio"],
["Visas darbas (plokštuma)","Traukimo jėga, padauginta iš plokštumos ilgio"],
["Jėgos momentas","Jėgos ir peties sandauga, N·m"],
["Momentų taisyklė","Pusiausvyra, kai abiejų krypčių momentai lygūs"],
["Skridinių sistema","Keli sujungti skridiniai jėgai laimėti"],
["Dinamometras","Prietaisas jėgai matuoti"],
["Paklaida","Matavimo rezultato netikslumas"],
["Trintis","Priežastis, kodėl visas darbas didesnis už naudingąjį"]
],
order:{title:"Sudėliok laboratorinio darbo aprašo dalis nuo pirmos iki paskutinės",items:["Tikslas","Hipotezė","Priemonės","Darbo eiga","Rezultatų lentelė","Skaičiavimai","Išvados"]}
});

L({id:"m2fiz10", s:"fiz", code:"Fiz10", t:"Huko dėsnis ir masės centras. Laboratoriniai darbai", d:"2026-11-18", icon:"🪀",
sum:[
"<b>Huko dėsnis</b>: tamprumo jėga tiesiogiai proporcinga pailgėjimui – <b>F = k·Δl</b>. Δl = l − l₀ (ilgis su kroviniu minus pradinis ilgis).",
"<b>Tamprumo (standumo) koeficientas</b> k = F / Δl, vienetas N/m. Kuo k didesnis, tuo spyruoklė standesnė.",
"Bandymas: prie spyruoklės kabinami vis sunkesni svareliai, kiekvieną kartą matuojamas pailgėjimas. Tamprumo jėga lygi svarelių svoriui P = m·g.",
"Grafikas F(Δl) – <b>tiesė, einanti per koordinačių pradžią</b>. Kuo tiesė statesnė, tuo didesnis k.",
"Huko dėsnis galioja tik <b>tampriosioms deformacijoms</b> – kol neperžengta elastingumo riba.",
"<b>Masės centras</b> – taškas, kuriame tarsi sutelkta visa kūno masė; per jį eina sunkio jėgos veikimo linija.",
"Plokščios figūros masės centras randamas ją <b>pakabinant už dviejų skirtingų taškų</b> ir kaskart nubrėžiant svambalo (vertikalės) liniją. Linijų <b>susikirtimo taškas</b> – masės centras.",
"Paremta masės centre figūra išlieka pusiausvira. Taisyklingų vienalyčių figūrų masės centras sutampa su geometriniu centru."
],
qa:[
["Kaip bandymu nustatomas spyruoklės tamprumo koeficientas?","Išmatuojamas spyruoklės ilgis be krovinio l₀. Pakabinamas žinomos masės svarelis ir išmatuojamas ilgis l. Pailgėjimas Δl = l − l₀, jėga F = m·g. Tada k = F / Δl. Bandymas kartojamas su keliais svareliais ir imamas vidurkis."],
["Prie spyruoklės ramiai kabo svarelis. Kam lygi spyruoklės tamprumo jėga?","Kai svarelis kabo nejudėdamas, spyruoklės tamprumo jėga atsveria svarelio sunkio jėgą: F = m·g."],
["Kaip atrodo spyruoklės tamprumo jėgos priklausomybės nuo pailgėjimo grafikas, kol galioja Huko dėsnis?","Tai tiesė, einanti per koordinačių pradžią: kiek kartų padidėja jėga, tiek kartų padidėja pailgėjimas. Tiesės polinkis priklauso nuo k – standesnės spyruoklės tiesė statesnė."],
["Kada Huko dėsnis nebegalioja?","Kai deformacija per didelė ir peržengiama elastingumo riba: spyruoklė nebegrįžta į pradinį ilgį, o grafikas nebėra tiesė."],
["Nuo ko priklauso spyruoklės tamprumo koeficientas k?","Nuo medžiagos, iš kurios pagamintas kūnas, ir nuo jo formos bei matmenų (vielos storio, vijų skaičiaus, spyruoklės ilgio)."],
["Kas yra masės centras?","Taškas, kuriame galima laikyti sutelktą visą kūno masę. Sunkio jėga veikia taip, tarsi būtų pridėta šiame taške."],
["Kaip bandymu rasti plokščios netaisyklingos figūros masės centrą?","Figūrą pakabinti už vieno taško kartu su svambalu ir nubrėžti vertikalią liniją. Pakabinti už kito taško ir nubrėžti antrą liniją. Masės centras – linijų susikirtimo taške. Patikrinimas: paremta tame taške figūra laikosi pusiausvira."],
["Kodėl pakabinta figūra visada nusistovi taip, kad masės centras būtų po pakabinimo tašku?","Tada sunkio jėgos veikimo linija eina per pakabinimo tašką ir sunkio jėgos momentas lygus nuliui – figūros niekas nebesuka."],
["Kur yra vienalyčių taisyklingų figūrų masės centras?","Geometriniame centre: skritulio – centre, stačiakampio – įstrižainių susikirtimo taške, trikampio – pusiaukraštinių susikirtimo taške."],
["Ar masės centras visada yra pačiame kūne?","Ne. Žiedo, lanko ar tuščiavidurio kamuolio masės centras yra tuščioje vietoje – ten, kur medžiagos nėra."],
["Spyruoklė be krovinio yra 10 cm ilgio, o pakabinus 2 N sveriantį svarelį – 14 cm. Koks jos tamprumo koeficientas k?","Δl = 14 − 10 = 4 cm = 0,04 m. k = 2 / 0,04 = 50 N/m."]
],
quiz:[
["Kuria formule užrašomas Huko dėsnis?",["F = k·Δl","F = m·g","F = μ·N","F = m·a"],"Tamprumo jėga proporcinga pailgėjimui."],
["Kokiais vienetais matuojamas spyruoklės tamprumo koeficientas k?",["N/m","N·m","J","kg/m³"],"k = F / Δl: niutonai dalijami iš metrų."],
["Kaip apskaičiuojamas spyruoklės pailgėjimas?",["Iš ilgio su kroviniu atimamas pradinis ilgis","Ilgis su kroviniu sudedamas su pradiniu ilgiu","Ilgis su kroviniu dalijamas iš pradinio ilgio","Pradinis ilgis dauginamas iš krovinio masės"],"Δl = l − l₀."],
["Spyruoklė pailgėjo 0,04 m, kai ją tempė 2 N jėga. Koks jos tamprumo koeficientas k?",{num:50,tol:0.1,unit:"N/m"},"k = 2 / 0,04 = 50 N/m."],
["Spyruoklės tamprumo koeficientas k = 100 N/m. Kiek metrų ji pailgės, pakabinus 5 N sveriantį svarelį?",{num:0.05,tol:0.001,unit:"m"},"Δl = F / k = 5 / 100 = 0,05 m."],
["Spyruoklės tamprumo koeficientas k = 200 N/m, jos pailgėjimas 0,1 m. Kokia tamprumo jėga joje atsirado?",{num:20,tol:0.1,unit:"N"},"F = k·Δl = 200 · 0,1 = 20 N."],
["Kaip atrodo spyruoklės tamprumo jėgos priklausomybės nuo pailgėjimo grafikas, kol galioja Huko dėsnis?",["Tiesė, einanti per koordinačių pradžią","Tiesė, neinanti per koordinačių pradžią","Horizontali tiesė","Parabolė"],"Tiesioginis proporcingumas."],
["Grafike F(Δl) jėga atidėta vertikalioje ašyje, pailgėjimas – horizontalioje. Kurios spyruoklės tiesė statesnė?",["Standesnės (didesnis k)","Minkštesnės (mažesnis k)","Tos, prie kurios kabo sunkesnis svarelis","Visų spyruoklių vienoda"],"Tam pačiam pailgėjimui reikia didesnės jėgos."],
["Kada spyruoklei Huko dėsnis nebegalioja?",["Kai peržengiama elastingumo riba","Kai pakabinamas labai lengvas svarelis","Kai spyruoklė pagaminta iš plieno","Kai spyruoklė kabo vertikaliai"],"Tada deformacija nebėra tamprioji."],
["Kas yra masės centras?",["Taškas, kuriame tarsi sutelkta visa kūno masė","Sunkiausia kūno dalis","Kūno paviršiaus vidurys","Taškas, kuriame kūnas remiasi į žemę"],"Per jį eina sunkio jėgos veikimo linija."],
["Plokščios figūros masės centro ieškome ją kabindami už skirtingų taškų ir brėždami svambalo linijas. Kiek kartų mažiausiai reikia ją pakabinti?",["Du kartus","Vieną kartą","Tris kartus","Penkis kartus"],"Dviejų svambalo linijų susikirtimas nurodo tašką (trečias kartas – patikrinimui)."],
["Kur yra vienalyčio stačiakampio masės centras?",["Įstrižainių susikirtimo taške","Viename iš kampų","Ilgosios kraštinės viduryje","Už stačiakampio ribų"],"Taisyklingos figūros masės centras sutampa su geometriniu centru."],
["Kurio iš šių kūnų masės centras yra tuščioje vietoje, kur nėra medžiagos?",["Žiedo","Plytos","Pilnavidurio rutulio","Medinio kubo"],"Žiedo masės centras – tuščiame jo viduryje."],
["Ieškant masės centro, figūra pakabinama. Kokia priemone tada nustatoma vertikali kryptis?",["Svambalu","Dinamometru","Matlankiu","Skriestuvu"],"Svambalas – siūlas su svareliu – rodo vertikalią kryptį."]
],
terms:[
["Huko dėsnis","Tamprumo jėga proporcinga pailgėjimui"],
["Pailgėjimas Δl","Ilgio su kroviniu ir pradinio ilgio skirtumas"],
["Tamprumo koeficientas","Dydis k = F / Δl, rodantis spyruoklės standumą"],
["Elastingumo riba","Riba, kurią peržengus kūnas nebeatgauna pradinės formos"],
["Tamprioji deformacija","Deformacija, išnykstanti nustojus veikti jėgai"],
["Masės centras","Taškas, kuriame tarsi sutelkta visa kūno masė"],
["Svambalas","Siūlas su svareliu, rodantis vertikalę"],
["Geometrinis centras","Taisyklingos vienalytės figūros masės centro vieta"],
["Tiesioginis proporcingumas","Ryšys, kai vienam dydžiui didėjant kitas didėja tiek pat kartų"]
]
});
