// ===== M2 ir M3 nuorodos (iš mokytojo skaidrių ir atsiskaitymo lapų) =====
(function(){
const yt=(id,t,n)=>["v","https://www.youtube.com/watch?v="+id,t,n,id];
const drv=(id,t)=>["l","https://drive.google.com/file/d/"+id+"/view",t,"mokytojo vaizdo įrašas (Google Drive – reikia mokyklos paskyros)"];
const EMOK="https://gamta5-6.smp.emokykla.lt/";
Object.assign(LINKS,{
m2fiz1:[
 yt("phZeE7Att_s","Kaip veikia radiometrinis datavimas","Scientific American · anglų k. · 2 min"),
 yt("cnL_nwmCLpY","Silpnoji sąveika","anglų k. · 4 min"),
 ["l","https://vilniusradiocarbon.ftmc.lt/en/sample-quantities/","Vilniaus radioanglies laboratorija: kokių mėginių reikia","FTMC · anglų k."]],
m2fiz2:[
 yt("xrk7Mt2fx6Y","Branduolių sintezė ir skilimas: kuo skiriasi","anglų k. · 6 min"),
 yt("iRtTB27Wdek","Atominė ir vandenilinė bomba","28 min"),
 yt("tLBxZZ5rqKg","Dirbtinė saulė Žemėje","7 min"),
 yt("R7WPEYGr1Vs","Apie atomines elektrines","8 min"),
 yt("G0QMeTjcJDA","Radioaktyvusis skautas","6 min"),
 yt("_hzRMzSQdTk","Grandininė reakcija","trumpas bandymas"),
 yt("gFi3fgIoZ54","ITER tokamakas","termobranduolinis reaktorius"),
 yt("3p4NteQYhL0","Branduolinė energija","anglų k. · 10 min"),
 yt("YtCTzbh4mNQ","Branduolio skilimas","anglų k. · 1 min"),
 ["l","https://rsc.lrv.lt/","Radiacinės saugos centras","oficialus puslapis"]],
m2fiz3:[
 yt("muuJTQ-TtII","Inercija","trumpas bandymas"),
 yt("E43-CfukEgs","Kamuolys ir plunksnos vakuume","krinta vienodai"),
 yt("CDAKa1gOc_c","Kavendišo eksperimentas","kaip „pasverta“ Žemė"),
 yt("HLxvq_M4218","Einšteino teorijos įrodymas","6 min"),
 yt("uzjA5d0QXv8","Gravitacija paprastai","anglų k. · 2 min"),
 yt("PE7fWwP3Wlc","Erdvėlaikis","lietuvių k. · 6 min"),
 yt("2krcAJobiKk","Gravitacinis lęšis","2 min"),
 yt("el2eRPwREJE","Kur Žemėje sveriu mažiausiai?","8 min"),
 yt("a205YJsbBSQ","Reliatyvumas ir gravitacija","11 min"),
 yt("zHpAifN_2Sw","Išcentrinė jėga neegzistuoja","anglų k. · 4 min"),
 yt("_sayCU1TNyg","Koriolio efektas","4 min"),
 ["l","https://www.pbs.org/wgbh/nova/venice/tide_nf.html","Potvyniai ir atoslūgiai","PBS NOVA · anglų k."],
 ["l","https://spaceplace.nasa.gov/what-is-gravity/en/","Kas yra gravitacija?","NASA Space Place · anglų k."],
 ["l",EMOK+"course/view.php?id=13","Jėgos ir judėjimas","emokykla.lt"]],
m2fiz5:[
 drv("1qXmtvqkKzbVZm2jUbW6r-otUyJ9PClDG","Pamokos vaizdo įrašas: mechaninė energija, darbas, galia"),
 ["l",EMOK+"course/section.php?id=48","Energija ir darbas","emokykla.lt"]],
m2fiz6:[
 drv("1LuCzw0abQiPVpVM00Xi7Ft742taXy6zK","Pamokos vaizdo įrašas 1: paprastieji mechanizmai"),
 drv("1Jxjr1248V5H-mvQvkrY0VOdaby5NTHMR","Pamokos vaizdo įrašas 2: paprastieji mechanizmai"),
 ["l","https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html","Simuliacija „Balancing Act“ – sverto pusiausvyra","PhET · veikia naršyklėje"],
 ["l","https://gm1-4.smp.emokykla.lt/4-klase/jegos-inercija/mo-3-7/","Paprastieji mechanizmai","emokykla.lt"],
 ["l",EMOK+"course/section.php?id=38","Paprastieji mechanizmai ir naudingumo koeficientas","emokykla.lt"]],
m2fiz7:[
 ["l","https://mechsimulator.com/tools/simple-machines/","Paprastųjų mechanizmų simuliatorius","laboratoriniam darbui"],
 ["l","https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html","Simuliacija „Balancing Act“ – sverto pusiausvyra","PhET"]],
m2che4:[
 ["l","https://www.youtube.com/@TheOrganicChemistryTutor","The Organic Chemistry Tutor","YouTube kanalas · anglų k."]],
m3fiz1:[
 drv("1ePlp39nVXxFiZXVYgYkd_5oSPUzOE8cC","Pamokos vaizdo įrašas: formulės ir vienetų konvertavimas"),
 ["l","https://www.nsa.smsm.lt/wp-content/uploads/2026/06/FIZIKOS_VBE-2-2026_PRIEDAS-viesinimui.pdf","Fizikos formulių rinkinys","NŠA · PDF"],
 ["l","https://lt.wikipedia.org/wiki/SI_priešdėliai","SI priešdėliai","Vikipedija"],
 ["l","https://lt.wikipedia.org/wiki/Standartinė_skaičiaus_išraiška","Standartinė skaičiaus išraiška","Vikipedija"]],
m3fiz2:[
 drv("1qPr2y4uc7N9uHA9oBzygfjiEH__bKpDP","Pamokos vaizdo įrašas: uždavinio sprendimo algoritmas"),
 ["l","https://www.nsa.smsm.lt/wp-content/uploads/2026/06/FIZIKOS_VBE-2-2026_PRIEDAS-viesinimui.pdf","Fizikos formulių rinkinys","NŠA · PDF"]],
m3fiz3:[drv("13nZaiNvDCuiWfe2VsC-hJgYtYg-Ur8Yb","Pamokos vaizdo įrašas: masės centras, pusiausvyra, jėgos momentas")],
m3fiz4:[
 drv("1L6Nt2bw2eyMofDWppDTJQEwOVe-Yu_OI","Pamokos vaizdo įrašas: momentų taisyklė"),
 ["l","https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html","Simuliacija „Balancing Act“ – išbandyk momentų taisyklę","PhET"]],
m3fiz5:[
 drv("1Aq0qhcDEISnJXHBSsAjWKFJiiT5z_cha","Pamokos vaizdo įrašas: energijos tvermės dėsnis"),
 ["l","https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park_all.html","Simuliacija „Energy Skate Park“ – energijos virsmai","PhET"]],
m3fiz6:[
 drv("19gSkSkN4sjMgsZriHkoUrunEb3xXCcJT","Pamokos vaizdo įrašas: naudingumo koeficientas"),
 ["l",EMOK+"course/section.php?id=38","Paprastieji mechanizmai ir naudingumo koeficientas","emokykla.lt"]],
m3fiz7:[
 drv("1vE39TgR0tP8EE288hNWh6j8hd4MxFkl5","Pamokos vaizdo įrašas: vidinė energija ir šilumos perdavimas"),
 ["l",EMOK,"Gamtos mokslai 5–8 kl.","emokykla.lt"]],
m3fiz8:[
 drv("1QfvIkRvBrxkUcQakFdY5bWb3Gt2KO7gG","Pamokos vaizdo įrašas: energijos ištekliai"),
 ["l",EMOK,"Gamtos mokslai 5–8 kl.","emokykla.lt"]]
});
})();
