/* Claims not yet 100 % verified, from the fact check of 10 Dec 2026. Shown in the "Uncertain" section (both languages)
   and marked "?" in the text. at = where in the page: container id, element tag, index of that element in the container. */
window.UNC=[
{
"id": "gap-uav-albedo-season",
"en": {
"claim": "No season-long, event-resolved UAV albedo record of seasonal snow with co-located impurity and microstructure samples exists yet.",
"why": "This rests on a negative result from a non-systematic search on 10 Dec 2026. Close work exists: single-day UAV albedo on fresh snow (Skiles 2023), drone albedo profiles near Davos (Mödl 2026) and ice-sheet UAV albedo (Ryan 2017), so a precedent may have been missed.",
"check": "Run a systematic Web of Science/Scopus search, e.g. (UAV OR drone OR UAS) AND albedo AND snow AND (season* OR \"time series\") AND (impurit* OR dust OR \"black carbon\"). Ask Mödl/Lehning (SLF) and Skiles about unpublished datasets.",
"depends": "The novelty statement of Paper A."
},
"cs": {
"claim": "Zatím neexistuje celosezónní záznam albeda sezónního sněhu z dronu, který by zachytil jednotlivé události a měl na stejných místech odebrané vzorky nečistot a mikrostruktury.",
"why": "Opírá se jen o negativní výsledek nesystematického hledání z 10. 12. 2026. Existují blízké práce: jednodenní albedo z dronu na čerstvém sněhu (Skiles 2023), dronové profily albeda u Davosu (Mödl 2026) a albedo z dronu na grónském ledovci (Ryan 2017). Podobná studie tedy mohla uniknout.",
"check": "Udělat systematickou rešerši ve Web of Science a Scopusu, např. (UAV OR drone OR UAS) AND albedo AND snow AND (season* OR \"time series\") AND (impurit* OR dust OR \"black carbon\"). Zeptat se Mödlové a Lehninga (SLF) a Skilesové, zda nemají nepublikovaná data.",
"depends": "Tvrzení o novosti článku A."
},
"at": [
{
"sec": "paperA",
"tag": "p",
"i": 3
}
]
},
{
"id": "gap-albedo-preconditioning",
"en": {
"claim": "The albedo-driven preconditioning of the snowpack before rain-on-snow has not been measured.",
"why": "This is a 'to our knowledge' statement from a non-systematic search. The cited studies model the initial snowpack state (Würzer 2016, 2018) without isolating albedo. Field work may exist under other terms, such as antecedent energy balance or pre-event conditions.",
"check": "Search (antecedent OR pre-event) AND albedo AND \"rain-on-snow\", and go through the articles citing Würzer et al. 2016 and Juras et al. 2021.",
"depends": "Novelty of Paper B, its RQ1 and both versions of H1."
},
"cs": {
"claim": "Vliv albeda na stav sněhové pokrývky před deštěm na sníh (předpřipravení) zatím nikdo nezměřil.",
"why": "Je to tvrzení „podle našich znalostí“ z nesystematického hledání. Citované práce modelují počáteční stav sněhu (Würzer 2016, 2018), ale albedo zvlášť nevyčleňují. Terénní studie mohou existovat pod jinými pojmy, např. energetická bilance nebo podmínky před událostí.",
"check": "Vyhledat (antecedent OR pre-event) AND albedo AND \"rain-on-snow\" a projít práce, které citují Würzera et al. 2016 a Jurase et al. 2021.",
"depends": "Novost článku B, jeho RQ1 a obě verze H1."
},
"at": [
{
"sec": "paperB",
"tag": "p",
"i": 3
}
]
},
{
"id": "gap-impurity-flushing-ros",
"en": {
"claim": "No study has measured how rain-on-snow redistributes impurities within the snowpack.",
"why": "This is a negative result of a non-exhaustive search. All cited evidence is about meltwater (Doherty 2013, Conway 1996, Chellman 2026), not rain.",
"check": "Web of Science/Scopus: (\"rain-on-snow\" OR rain) AND (\"black carbon\" OR dust OR \"light-absorbing\") AND (scaveng* OR flush* OR elution). Also check Sterle et al. 2013 and the articles citing Doherty et al. 2013.",
"depends": "RQ2/H2 of Paper B and the impurity flushing factors that Paper B hands to Paper C (scenario S3)."
},
"cs": {
"claim": "Žádná studie zatím neměřila, jak déšť na sníh přemisťuje nečistoty ve sněhové pokrývce.",
"why": "Je to negativní výsledek neúplného hledání. Všechny citované doklady se týkají tající vody (Doherty 2013, Conway 1996, Chellman 2026), ne deště.",
"check": "Web of Science a Scopus: (\"rain-on-snow\" OR rain) AND (\"black carbon\" OR dust OR \"light-absorbing\") AND (scaveng* OR flush* OR elution). Projít také Sterle et al. 2013 a práce citující Dohertyho et al. 2013.",
"depends": "RQ2/H2 článku B a faktory vyplavování nečistot, které článek B předává článku C (scénář S3)."
},
"at": [
{
"sec": "paperB",
"tag": "p",
"i": 3
},
{
"sec": "ideas",
"tag": "p",
"i": 5
}
]
},
{
"id": "gap-impurity-models-ros",
"en": {
"claim": "Impurity-aware snow models have not been tested on rain-on-snow, and the Swiss 58-catchment rain-on-snow simulations ran without impurities.",
"why": "This is a 'to our knowledge' claim. The Würzer & Jonas 2018 abstract does not mention impurities, so 'without impurities' is inferred from SNOWPACK's standard albedo scheme. The Crocus (Tuzet 2017) and GLASS (Zorzetto 2025) papers do not cover rain-on-snow, but later applications might.",
"check": "Search Crocus/SURFEX, GLASS and SNICAR-coupled land models together with rain-on-snow, and read the SNOWPACK albedo set-up in the full text of Würzer & Jonas 2018.",
"depends": "Novelty of Paper C, especially scenario S3 (impurity- and rain-aware albedo)."
},
"cs": {
"claim": "Modely sněhu s nečistotami zatím nikdo netestoval na dešti na sníh a švýcarské simulace deště na sníh pro 58 povodí běžely bez nečistot.",
"why": "Je to tvrzení „podle našich znalostí“. Abstrakt Würzer & Jonas 2018 nečistoty vůbec nezmiňuje, takže „bez nečistot“ je jen odvozené ze standardního schématu albeda v SNOWPACKu. Práce o Crocusu (Tuzet 2017) a GLASS (Zorzetto 2025) déšť na sníh neřeší, pozdější aplikace ale mohou.",
"check": "Vyhledat Crocus/SURFEX, GLASS a modely povrchu se SNICARem ve spojení s deštěm na sníh. V plném textu Würzer & Jonas 2018 ověřit nastavení albeda ve SNOWPACKu.",
"depends": "Novost článku C, hlavně scénář S3 (albedo zohledňující nečistoty a déšť)."
},
"at": [
{
"sec": "paperC",
"tag": "p",
"i": 3
}
]
},
{
"id": "ros-events-jan-may",
"en": {
"claim": "About three rain-on-snow storms per January–May season can be expected at the lower Dischma plots, more than at Weissfluhjoch.",
"why": "The planner default of 3 is an assumption. The sources only say that large snowpack runoff from rain-on-snow is commoner in autumn and late spring and that winter snowpacks usually retain part of the rain (Würzer 2016, 2018 and the thesis abstract). No count for the lower Dischma altitude was found.",
"check": "Count January–May days with rain of 10 mm or more on existing snow from IMIS/SLF stations near Davos, MeteoSwiss Davos and the Dischma 2016–2023 dataset.",
"depends": "The planner default of 3 storms and the odds of at least 3 sampled events; the natural-event part of Paper B; the choice of plot altitude."
},
"cs": {
"claim": "Na nižších plochách v údolí Dischma lze za sezónu leden–květen čekat asi tři deště na sníh, víc než na Weissfluhjochu.",
"why": "Výchozí hodnota 3 v plánovači je jen předpoklad. Zdroje říkají pouze to, že velký odtok ze sněhu při dešti na sníh je častější na podzim a pozdním jaře a že zimní sníh obvykle část deště zadrží (Würzer 2016, 2018 a abstrakt disertace). Počet událostí pro nadmořskou výšku dolní části Dischmy jsme nenašli.",
"check": "Spočítat dny v lednu až květnu s deštěm aspoň 10 mm na existující sníh ze stanic IMIS/SLF u Davosu, ze stanice MeteoSwiss Davos a z datové sady Dischma 2016–2023.",
"depends": "Výchozí 3 deště v plánovači a šance zachytit aspoň 3 události; část článku B o přirozených událostech; volba nadmořské výšky ploch."
},
"at": [
{
"sec": "tp2",
"tag": "p",
"i": 0
},
{
"sec": "ideas",
"tag": "p",
"i": 4
},
{
"sec": "campaign",
"tag": "p",
"i": 2
}
]
},
{
"id": "dust-events-per-season",
"en": {
"claim": "About two Saharan dust events per season reach the Davos area.",
"why": "The planner default is an assumption. Only case studies are verified: February 2014 and April 2016 at Torgnon, and February 2021 across the Alps. The one climatology found (Jungfraujoch, 22 months) gives seasonality but no deposition counts per winter.",
"check": "Count events from Jungfraujoch aerosol records (method of Collaud Coen et al. 2004), SLF/MeteoSwiss observations or CAMS dust-deposition reanalysis for Davos, 2010–2026.",
"depends": "The planner default of 2 dust events and the chance of sampling a dust event for Papers A and B."
},
"cs": {
"claim": "Do oblasti Davosu dorazí za sezónu asi dvě události saharského prachu.",
"why": "Výchozí hodnota v plánovači je předpoklad. Ověřené jsou jen jednotlivé případy: únor 2014 a duben 2016 v Torgnonu a únor 2021 napříč Alpami. Jediná nalezená klimatologie (Jungfraujoch, 22 měsíců) udává sezónnost, ne počty spadů za zimu.",
"check": "Spočítat události z aerosolových měření na Jungfraujochu (metoda Collaud Coen et al. 2004), z pozorování SLF a MeteoSwiss nebo z reanalýzy depozice prachu CAMS pro Davos za roky 2010–2026.",
"depends": "Výchozí 2 prachové události v plánovači a šance odebrat vzorky z prachové události pro články A a B."
},
"at": [
{
"sec": "ideas",
"tag": "p",
"i": 7
}
]
},
{
"id": "isotope-lab-precision-price",
"en": {
"claim": "Laser analysers give δ18O 0.1 ‰ and δ2H 0.4 ‰ in practice, an analysis costs about 15 € per sample, and the default end-member values are realistic.",
"why": "None of these numbers comes from the lab that will be used. For ČVUT LWIA, Juras et al. 2017 report a δ2H standard deviation of 0.58 ‰ between results of the same sample (95 % CI 0.33 ‰). No price list was found. The natural-rain defaults (rain −9 ‰ vs pre-event −16 ‰) are illustrative.",
"check": "Ask ČVUT LWIA (Šanda, Vitvar) and the WSL isotope lab for long-term precision on standards and the price per sample, and put their numbers into the calculator. Take a realistic rain–snow δ18O contrast from Davos precipitation isotope data.",
"depends": "The results of the isotope calculator, the planner's cost estimate in euros and question 3 for today."
},
"cs": {
"claim": "Laserové analyzátory dávají v praxi přesnost δ18O 0,1 ‰ a δ2H 0,4 ‰, rozbor stojí asi 15 € za vzorek a výchozí hodnoty koncových členů jsou realistické.",
"why": "Žádné z těch čísel nepochází z laboratoře, kterou použijeme. Pro ČVUT LWIA uvádějí Juras et al. 2017 směrodatnou odchylku δ2H mezi výsledky téhož vzorku 0,58 ‰ (95% interval 0,33 ‰). Ceník jsme nenašli. Výchozí hodnoty pro přirozený déšť (déšť −9 ‰, voda před událostí −16 ‰) jsou jen ilustrační.",
"check": "Zeptat se ČVUT LWIA (Šanda, Vitvar) a izotopové laboratoře WSL na dlouhodobou přesnost na standardech a cenu za vzorek a jejich čísla dát do kalkulačky. Realistický rozdíl δ18O mezi deštěm a sněhem vzít z izotopových dat srážek v Davosu.",
"depends": "Výsledky izotopové kalkulačky, odhad nákladů v eurech v plánovači a otázka 3 pro dnešek."
},
"at": [
{
"sec": "tp1",
"tag": "p",
"i": 2
},
{
"sec": "ideas",
"tag": "p",
"i": 14
}
]
},
{
"id": "end-member-standard-error",
"en": {
"claim": "The uncertainty of each end-member shrinks with the square root of the number of samples (standard error), as in Genereux (1998).",
"why": "Genereux (1998) allows any consistent uncertainty values but recommends standard deviations multiplied by Student's t (quoted in Yang et al. 2019, HESS 23, 1103). The calculator divides by √n instead. With Genereux's recommended choice, extra pre-event samples barely reduce the uncertainty, so the 'How many samples?' answer depends on this choice.",
"check": "Decide with Juras and Beria whether the end-member is the mean of the samples (standard error) or a variable source (standard deviation), and compare with HydroMix, which samples the whole source distribution.",
"depends": "The sample-number recommendation of the isotope calculator and the isotope sample counts in the planner and campaign."
},
"cs": {
"claim": "Nejistota každého koncového členu klesá s odmocninou počtu vzorků (směrodatná chyba průměru), jak to dělá Genereux (1998).",
"why": "Genereux (1998) připouští jakékoli konzistentní nejistoty, ale doporučuje směrodatnou odchylku vynásobenou Studentovým t (citováno v Yang et al. 2019, HESS 23, 1103). Kalkulačka místo toho dělí √n. Při Genereuxově doporučené volbě by další vzorky vody před událostí nejistotu skoro nesnížily. Odpověď na otázku „kolik vzorků?“ tedy na této volbě přímo závisí.",
"check": "Rozhodnout s Jurasem a Beriou, zda je koncový člen průměr vzorků (směrodatná chyba), nebo proměnlivý zdroj (směrodatná odchylka). Porovnat s HydroMixem, který pracuje s celým rozdělením zdroje.",
"depends": "Doporučený počet vzorků z izotopové kalkulačky a počty izotopových vzorků v plánovači a v plánu kampaně."
},
"at": [
{
"sec": "tp1",
"tag": "p",
"i": 0
}
]
},
{
"id": "event-water-model-extension",
"en": {
"claim": "Neither Alpine3D nor FSM2 gives an event-water share without a tracer extension that has to be added or borrowed.",
"why": "This is plausible but not confirmed in the model documentation. No isotope or tracer module for SNOWPACK/Alpine3D was found. An isotope-enabled FSM ('FSM-Iso', Wang & Ala-aho, EGU26-2596) exists only as a conference abstract.",
"check": "Ask SLF (Snow Processes, OSHD) whether Alpine3D or FSM2oshd has water-age or tracer options, and contact Ala-aho (University of Oulu, also a CryoSCOPE beneficiary) about FSM-Iso.",
"depends": "The event-water validation of Paper C (RQ2) and its workload."
},
"cs": {
"claim": "Alpine3D ani FSM2 nedají podíl dešťové vody bez rozšíření o stopovač, které je nutné doprogramovat nebo převzít.",
"why": "Je to pravděpodobné, ale v dokumentaci modelů nepotvrzené. Izotopový ani stopovací modul pro SNOWPACK/Alpine3D jsme nenašli. Izotopová verze FSM („FSM-Iso“, Wang & Ala-aho, EGU26-2596) existuje zatím jen jako konferenční abstrakt.",
"check": "Zeptat se na SLF (skupina Snow Processes, OSHD), zda Alpine3D nebo FSM2oshd umí sledovat stáří vody nebo stopovač. Kontaktovat Ala-aha (Univerzita v Oulu, také partner CryoSCOPE) kvůli FSM-Iso.",
"depends": "Ověření pomocí vody události v článku C (RQ2) a jeho pracnost."
},
"at": [
{
"sec": "paperC",
"tag": "li",
"i": 4
}
]
},
{
"id": "plots-in-gauged-catchment",
"en": {
"claim": "The lower-Dischma UAV plots will lie inside the gauged Dischma catchment and can be accessed and flown.",
"why": "No plots have been chosen yet. The Kriegsmatte gauge is at 1671 m, so the lowest part of the valley between Davos Dorf and the gauge lies outside the catchment. Access, landowner consent and permits are open (question 1 for today).",
"check": "Overlay candidate plots on the catchment polygon of the Dischma dataset (Magnusson et al. 2025), keep them above 1671 m and ask SLF about access and permits.",
"depends": "Paper C's use of the 2027 plots for upscaling and validation; the plot design of Paper A."
},
"cs": {
"claim": "Plochy pro drony v dolní části Dischmy budou ležet uvnitř povodí nad vodoměrnou stanicí a půjde na ně dostat a létat nad nimi.",
"why": "Plochy zatím nejsou vybrané. Vodoměrná stanice Kriegsmatte je ve výšce 1671 m, takže nejnižší část údolí mezi Davos Dorf a stanicí leží mimo povodí. Přístup, souhlas vlastníků a povolení jsou otevřené (otázka 1 pro dnešek).",
"check": "Zakreslit kandidátní plochy do polygonu povodí z datové sady Dischma (Magnusson et al. 2025), držet je nad 1671 m a zeptat se SLF na přístup a povolení.",
"depends": "Využití ploch z roku 2027 v článku C pro převod na celé povodí a validaci; uspořádání ploch v článku A."
},
"at": [
{
"sec": "paperC",
"tag": "li",
"i": 3
}
]
},
{
"id": "drone-rules-site",
"en": {
"claim": "The flights can stay in the open category without FOCA authorisation.",
"why": "The general rule is verified: EU drone rules apply in Switzerland since 1 January 2023, and beyond-visual-line-of-sight flights need the specific category. The open category still requires operator registration and pilot training, though, and possible local restrictions for the plots (e.g. wildlife rest areas, zones around heliports, the A1/A2/A3 subcategory given the drone's mass) were not checked.",
"check": "Check the federal drone map (map.geo.admin.ch, drone restriction layers) for the plots, register on UAS.gate and confirm the subcategory from the drone's take-off mass.",
"depends": "Every flight of Paper A and the event flights of Paper B."
},
"cs": {
"claim": "Lety se vejdou do otevřené kategorie bez povolení FOCA.",
"why": "Obecné pravidlo je ověřené: pravidla EU pro drony platí ve Švýcarsku od 1. 1. 2023 a lety mimo dohled vyžadují specifickou kategorii. Otevřená kategorie ale i tak vyžaduje registraci provozovatele a výcvik pilota. Možná místní omezení pro plochy (např. klidové zóny pro zvěř, okolí heliportů, podkategorie A1/A2/A3 podle hmotnosti dronu) jsme neověřovali.",
"check": "Zkontrolovat plochy ve federální mapě pro drony (map.geo.admin.ch, vrstvy omezení pro drony), zaregistrovat se v UAS.gate a podle vzletové hmotnosti dronu potvrdit podkategorii.",
"depends": "Všechny lety článku A a lety po událostech v článku B."
},
"at": [
{
"sec": "campaign",
"tag": "p",
"i": 3
}
]
},
{
"id": "teaching-model-constants",
"en": {
"claim": "The constants of the albedo → runoff calculator (35 % damping, −15 °C cap, 5 % holding capacity, fresh-snow albedo 0.86, preset fluxes) represent Davos conditions.",
"why": "They are teaching assumptions and are stated as such. Only some were checked roughly: clear-sky shortwave of about 100 W/m² in January and 250 W/m² or more in April agrees with a top-of-atmosphere calculation and typical transmissivity. The rest are not taken from Davos data.",
"check": "Replace them with SLF station data (Weissfluhjoch, IMIS near Davos) and the 2027 measurements, and compare the outputs with SNOWPACK runs.",
"depends": "Only the illustrative outputs of the calculator; no paper relies on them."
},
"cs": {
"claim": "Konstanty kalkulačky albedo → odtok (tlumení 35 %, strop −15 °C, zadržovací kapacita 5 %, albedo čerstvého sněhu 0,86, přednastavené toky) odpovídají podmínkám v Davosu.",
"why": "Jsou to výukové předpoklady a stránka je tak označuje. Hrubě jsme ověřili jen některé: krátkovlnné záření za jasna asi 100 W/m² v lednu a 250 W/m² a víc v dubnu odpovídá výpočtu z horní hranice atmosféry a běžné propustnosti. Zbytek nepochází z dat z Davosu.",
"check": "Nahradit je daty ze stanic SLF (Weissfluhjoch, IMIS u Davosu) a měřeními z roku 2027 a výstupy porovnat s výpočty SNOWPACKu.",
"depends": "Jen ilustrační výstupy kalkulačky; žádný článek na nich nestojí."
},
"at": [
{
"sec": "tp0",
"tag": "details",
"i": 0
}
]
},
{
"id": "snow-algae-davos",
"en": {
"claim": "Snow algae blooms are unlikely in Davos between January and May.",
"why": "This is an inference from the EGU 2025 abstract (blooms need prolonged melt periods). No Davos observations were checked, and May melt at 1700–2000 m might allow blooms.",
"check": "Look for snow-algae records from the Davos and Grisons area in the literature and ask Roman Juras.",
"depends": "Only the 'later years' snow-algae idea."
},
"cs": {
"claim": "Květy sněžných řas jsou v Davosu mezi lednem a květnem nepravděpodobné.",
"why": "Je to jen úvaha odvozená z abstraktu EGU 2025 (květy potřebují dlouhé období tání). Pozorování z Davosu jsme neověřovali a květnové tání ve výšce 1700–2000 m by květy umožnit mohlo.",
"check": "Dohledat v literatuře záznamy sněžných řas z okolí Davosu a Graubündenu a zeptat se Romana Jurase.",
"depends": "Jen námět se sněžnými řasami „v dalších letech“."
},
"at": [
{
"sec": "ideas",
"tag": "p",
"i": 13
}
]
}
];
