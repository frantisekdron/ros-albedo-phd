/* Papers, figures, ideas and references for the PhD plan page. */
{
const {$, $$, esc, nf}=window.ROS;
let sd=1;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;

/* ---------- references (all DOIs checked in Crossref / DataCite, 10 Dec 2026) ---------- */
const REF=[
['jur13','Juras et al. 2013','Juras R., Pavlásek J., Děd P., Tomášek V., Máca P. (2013). A portable simulator for investigating rain-on-snow events. Z. Geomorphol. Suppl. 57, 73–89.','10.1127/0372-8854/2012/S-00088'],
['jur16','Juras et al. 2016','Juras R., Pavlásek J., Vitvar T., Šanda M. et al. (2016). Isotopic tracing of the outflow during artificial rain-on-snow event. J. Hydrol. 541, 1145–1154.','10.1016/j.jhydrol.2016.08.018'],
['jur17','Juras et al. 2017','Juras R., Würzer S., Pavlásek J., Vitvar T., Jonas T. (2017). Rainwater propagation through snowpack during rain-on-snow sprinkling experiments under different snow conditions. Hydrol. Earth Syst. Sci. 21, 4973–4987.','10.5194/hess-21-4973-2017'],
['jur21','Juras et al. 2021','Juras R., Blöcher J. R., Jeníček M., Hotový O., Markonis Y. (2021). What affects the hydrological response of rain-on-snow events in low-altitude mountain ranges in Central Europe? J. Hydrol. 603, 127002.','10.1016/j.jhydrol.2021.127002'],
['wur16','Würzer et al. 2016','Würzer S., Jonas T., Wever N., Lehning M. (2016). Influence of initial snowpack properties on runoff formation during rain-on-snow events. J. Hydrometeorol. 17, 1801–1815.','10.1175/JHM-D-15-0181.1'],
['wur17','Würzer et al. 2017','Würzer S., Wever N., Juras R., Lehning M., Jonas T. (2017). Modelling liquid water transport in snow under rain-on-snow conditions – considering preferential flow. Hydrol. Earth Syst. Sci. 21, 1741–1756.','10.5194/hess-21-1741-2017'],
['wur18','Würzer & Jonas 2018','Würzer S., Jonas T. (2018). Spatio-temporal aspects of snowpack runoff formation during rain on snow. Hydrol. Process. 32, 3434–3445.','10.1002/hyp.13240'],
['wurT','Würzer 2018','Würzer S. (2018). Snowpack runoff formation processes during rain-on-snow events. PhD thesis, EPFL Lausanne.','10.5075/epfl-thesis-8197'],
['wev14','Wever et al. 2014','Wever N., Jonas T., Fierz C., Lehning M. (2014). Model simulations of the modulating effect of the snow cover in a rain-on-snow event. Hydrol. Earth Syst. Sci. 18, 4657–4669.','10.5194/hess-18-4657-2014'],
['rue19','Rücker et al. 2019','Rücker A., Boss S., Kirchner J. W., von Freyberg J. (2019). Monitoring snowpack outflow volumes and their isotopic composition to better understand streamflow generation during rain-on-snow events. Hydrol. Earth Syst. Sci. 23, 2983–3005.','10.5194/hess-23-2983-2019'],
['bra22','Brandt et al. 2022','Brandt W. T., Haleakala K., Hatchett B. J., Pan M. (2022). A review of the hydrologic response mechanisms during mountain rain-on-snow. Front. Earth Sci. 10, 791760.','10.3389/feart.2022.791760'],
['gen98','Genereux 1998','Genereux D. (1998). Quantifying uncertainty in tracer-based hydrograph separations. Water Resour. Res. 34, 915–919.','10.1029/98WR00010'],
['ber18','Beria et al. 2018','Beria H., Larsen J. R., Ceperley N. C., Michelon A., Vennemann T., Schaefli B. (2018). Understanding snow hydrological processes through the lens of stable water isotopes. WIREs Water 5, e1311.','10.1002/wat2.1311'],
['ber20','Beria et al. 2020','Beria H., Larsen J. R., Michelon A., Ceperley N. C., Schaefli B. (2020). HydroMix v1.0: a new Bayesian mixing framework for attributing uncertain hydrological sources. Geosci. Model Dev. 13, 2433–2450.','10.5194/gmd-13-2433-2020'],
['ber26','Beria et al. 2026','Beria H., Benoit L., Mariethoz G., Ceperley N. C. et al. (2026). Isotope-enabled modeling of fast streamflow dynamics in a steep Alpine catchment. EGUsphere preprint.','10.5194/egusphere-2026-4249'],
['pop25','Popp et al. 2025','Popp A. L., Beria H., Sprenger M., Ala-aho P. et al. (2025). Recent advances in tracer-aided mixing modeling of water in the critical zone. Rev. Geophys. 63, e2024RG000866.','10.1029/2024RG000866'],
['mod26','Mödl et al. 2026','Mödl et al. (2026). Vertical profiles of broadband albedo in snow-covered complex terrain. Front. Earth Sci.','10.3389/feart.2026.1769486'],
['bue16','Bühler et al. 2016','Bühler Y., Adams M. S., Bösch R., Stoffel A. (2016). Mapping snow depth in alpine terrain with unmanned aerial systems (UASs): potential and limitations. The Cryosphere 10, 1075–1088.','10.5194/tc-10-1075-2016'],
['ski23','Skiles et al. 2023','Skiles S. M., Donahue C. P., Hunsaker A. G., Jacobs J. M. (2023). UAV hyperspectral imaging for multiscale assessment of Landsat 9 snow grain size and albedo. Front. Remote Sens. 3, 1038287.','10.3389/frsen.2022.1038287'],
['mul22','Mullen et al. 2022','Mullen A., Sproles E. A., Hendrikx J., Shaw J. A. et al. (2022). An operational methodology for validating satellite-based snow albedo measurements using a UAV. Front. Remote Sens. 2, 767593.','10.3389/frsen.2021.767593'],
['bur17','Burkhart et al. 2017','Burkhart J. F. et al. (2017). Unmanned aerial system nadir reflectance and MODIS nadir BRDF-adjusted surface reflectances intercompared over Greenland. The Cryosphere 11, 1575–1589.','10.5194/tc-11-1575-2017'],
['car26','Carletti et al. 2026','Carletti F., Helbig N., Wever N., Brouet L. et al. (2026). Seasonal evolution of suncup roughness describes broadband albedo decay on alpine snow. EGUsphere preprint.','10.5194/egusphere-2026-3049'],
['obe26','Oberrauch et al. 2026','Oberrauch M., Cluzet B., Magnusson J., Schwaizer G. et al. (2026). Combined assimilation of Sentinel-2 snow cover fraction and snow station data improves fully distributed snow simulation across multiple spatial scales. EGUsphere preprint.','10.5194/egusphere-2026-2725'],
['mag25','Magnusson et al. 2025','Magnusson J., Bühler Y., Quéno L., Cluzet B. et al. (2025). High-resolution hydrometeorological and snow data for the Dischma catchment in Switzerland. Earth Syst. Sci. Data 17, 703–717.','10.5194/essd-17-703-2025'],
['leh06','Lehning et al. 2006','Lehning M., Völksch I., Gustafsson D., Nguyen T. A. et al. (2006). ALPINE3D: a detailed model of mountain surface processes and its application to snow hydrology. Hydrol. Process. 20, 2111–2128.','10.1002/hyp.6204'],
['ess25','Essery et al. 2025','Essery R., Mazzotti G., Barr S., Jonas T. et al. (2025). A Flexible Snow Model (FSM 2.1.1) including a forest canopy. Geosci. Model Dev. 18, 3583–3605.','10.5194/gmd-18-3583-2025'],
['tuz17','Tuzet et al. 2017','Tuzet F. et al. (2017). A multilayer physically based snowpack model simulating direct and indirect radiative impacts of light-absorbing impurities in snow. The Cryosphere 11, 2633–2653.','10.5194/tc-11-2633-2017'],
['pic24','Picard & Libois 2024','Picard G., Libois Q. (2024). Simulation of snow albedo and solar irradiance profile with the Two-streAm Radiative TransfEr in Snow (TARTES) v2.0 model. Geosci. Model Dev. 17, 8927–8953.','10.5194/gmd-17-8927-2024'],
['fla07','Flanner et al. 2007','Flanner M. G. et al. (2007). Present-day climate forcing and response from black carbon in snow. J. Geophys. Res. 112, D11202.','10.1029/2006JD008003'],
['dim19','Di Mauro et al. 2019','Di Mauro B. et al. (2019). Saharan dust events in the European Alps: role in snowmelt and geochemical characterization. The Cryosphere 13, 1147–1165.','10.5194/tc-13-1147-2019'],
['gab15','Gabbi et al. 2015','Gabbi J., Huss M., Bauder A., Cao F. et al. (2015). The impact of Saharan dust and black carbon on albedo and long-term mass balance of an Alpine glacier. The Cryosphere 9, 1385–1400.','10.5194/tc-9-1385-2015'],
['rev22','Réveillet et al. 2022','Réveillet M. et al. (2022). Black carbon and dust alter the response of mountain snow cover under climate change. Nat. Commun. 13.','10.1038/s41467-022-32501-y'],
['dum23','Dumont et al. 2023','Dumont M. et al. (2023). Spatial variability of Saharan dust deposition revealed through a citizen science campaign. Earth Syst. Sci. Data 15, 3075.','10.5194/essd-15-3075-2023'],
['doh13','Doherty et al. 2013','Doherty S. J., Grenfell T. C., Forsström S., Hegg D. L. et al. (2013). Observed vertical redistribution of black carbon and other insoluble light-absorbing particles in melting snow. J. Geophys. Res. Atmos. 118, 5553–5569.','10.1002/jgrd.50235'],
['con96','Conway et al. 1996','Conway H. et al. (1996). Albedo of dirty snow during conditions of melt. Water Resour. Res. 32.','10.1029/96WR00712'],
['che26','Chellman et al. 2026','Chellman N., Ammatelli J. H., Moosmüller H., McCrimmon D. et al. (2026). Light absorbing particles are retained in snow during springtime snowmelt in the Sierra Nevada, CA. J. Geophys. Res. Atmos. 131, e2025JD046083.','10.1029/2025JD046083'],
['zor25','Zorzetto et al. 2025','Zorzetto E., Ginoux P., Malyshev S., Shevliakova E. (2025). Quantifying radiative effects of light-absorbing particle deposition on snow at the SnowMIP sites. The Cryosphere 19, 1313–1334.','10.5194/tc-19-1313-2025'],
['ski18','Skiles et al. 2018','Skiles S. M. et al. (2018). Radiative forcing by light-absorbing particles in snow. Nat. Clim. Change 8.','10.1038/s41558-018-0296-5'],
['bgm19','Bergmann et al. 2019','Bergmann M. et al. (2019). White and wonderful? Microplastics prevail in snow from the Alps to the Arctic. Sci. Adv. 5, eaax1157.','10.1126/sciadv.aax1157'],
['gar14','Garvelmann et al. 2014','Garvelmann J., Pohl S., Weiler M. (2014). Variability of observed energy fluxes during rain-on-snow and clear sky snowmelt in a midlatitude mountain environment. J. Hydrometeorol. 15, 1220–1237.','10.1175/JHM-D-13-0187.1'],
['maz08','Mazurkiewicz et al. 2008','Mazurkiewicz A. B., Callery D. G., McDonnell J. J. (2008). Assessing the controls of the snow energy balance and water available for runoff in a rain-on-snow environment. J. Hydrol. 354.','10.1016/j.jhydrol.2007.12.027'],
['hot25','Hotovy et al. 2025','Hotovy O., Nedelcev O., Seibert J., Jenicek M. (2025). Rain-on-snow events in mountainous catchments under climate change. Hydrol. Earth Syst. Sci. 29, 4199–4217.','10.5194/hess-29-4199-2025'],
['wfj','WSL-SLF WFJ_MOD','WSL Institute for Snow and Avalanche Research SLF: WFJ_MOD, meteorological, snow and lysimeter data from Weissfluhjoch (EnviDat).','10.16904/1'],
['pic20','Picard et al. 2020','Picard G., Dumont M., Lamare M., Tuzet F. et al. (2020). Spectral albedo measurements over snow-covered slopes: theory and slope effect corrections. The Cryosphere 14, 1497–1517.','10.5194/tc-14-1497-2020'],
['rya17','Ryan et al. 2017','Ryan J. C., Hubbard A., Box J. E., Brough S. et al. (2017). Derivation of high spatial resolution albedo from UAV digital imagery: application over the Greenland Ice Sheet. Front. Earth Sci. 5, 40.','10.3389/feart.2017.00040'],
['tay01','Taylor et al. 2001','Taylor S., Feng X., Kirchner J. W., Osterhuber R. et al. (2001). Isotopic evolution of a seasonal snowpack and its melt. Water Resour. Res. 37, 759–769.','10.1029/2000WR900341'],
['fen01','Feng et al. 2001','Feng X., Kirchner J. W., Renshaw C. E., Osterhuber R. S. et al. (2001). A study of solute transport mechanisms using rare earth element tracers and artificial rainstorms on snow. Water Resour. Res. 37, 1425–1435.','10.1029/2000WR900376'],
['ber26b','Beria et al. 2026b','Beria H., Kotlarski S., Michel A., Magnusson J. et al. (2026). Modeling 21st century snow dynamics in Switzerland using high-resolution Climate CH2025 scenarios. EGUsphere preprint.','10.5194/egusphere-2026-3478'],
['cryo','CryoSCOPE','CryoSCOPE, Horizon Europe grant 101184736 (2025–2029), coordinated by FMI; partners include ČZU and ETH Zurich. cordis.europa.eu/project/id/101184736','']];
const RI={};REF.forEach((r,i)=>RI[r[0]]=i+1);
const cite=s=>s.replace(/\[\[([A-Za-z0-9]+)\]\]/g,(m,k)=>RI[k]?`<a href="#r-${k}" data-tip="${esc(REF[RI[k]-1][2])}">${REF[RI[k]-1][1]}</a>`:m);
$('#refList').innerHTML=REF.map(r=>`<li id="r-${r[0]}">${esc(r[2])}${r[3]?` <a href="https://doi.org/${r[3]}">doi:${r[3]}</a>`:''}</li>`).join('');

/* ---------- papers ---------- */
const ART=[
{id:'paperA',
 need:['<b>Dron</b> s dvojicí pyranometrů nahoru a dolů (albedometr), ideálně i s multispektrální kamerou.','<b>Pilot:</b> pilot ze SLF, nebo vlastní průkaz pilota dronu podle pravidel EU, který si udělám v Česku před sezónou.','<b>Přístup a povolení</b> pro dvě plochy v dolní části údolí Dischma.','<b>Vybavení na zemi:</b> pevný albedometr na každé ploše, GNSS, výbava pro sněhový profil a lahvičky na vzorky.'],tag:'Článek A · Měření · návrh, potřebuje dron · Davos, leden–květen 2027',
 note:'Návrh: článek počítá s tím, že na SLF bude k dispozici dron s albedometrem a pilot. To je jedna z otázek pro Dr. Beriu.',
 t:'Albedo sezonního alpského sněhu z UAV v metrovém měřítku od poloviny zimy do odtání: variabilita, řídicí faktory a otisk nečistot pohlcujících světlo',
 q:'Jak výrazně se albedo sněhu liší v rámci jednoho svahu během jedné sezony a co tyto rozdíly způsobuje?',
 chips:['cílový časopis: The Cryosphere nebo Remote Sensing of Environment','data: sezona 2027','rukopis: podzim 2027'],
 why:'Albedo určuje, kolik slunečního záření sníh pohltí: pokles z 0,85 na 0,65 více než zdvojnásobí pohlcený podíl, z 15 % na 35 %. Stanice měří albedo v jednom bodě a družice v rozlišení 10–500 m, takže žádný z těchto zdrojů nezachytí prostorový vzor v metrovém měřítku, který vytváří stáří sněhu, terén, zastínění lesem a prach. Nad rovinnou loukou s čerstvým sněhem poskytly hyperspektrální odhady z UAV širokopásmové albedo, které se od pozemního měření lišilo méně než o 1 % [[ski23]]; na svazích v chybě převládá vliv stopy (zorného pole) senzoru, náklonu a terénu [[mul22]] [[mod26]]. U Davosu poskytly profily albeda z dronu v kombinaci s modelem Groundeye albedo na úrovni povrchu 0,54–0,98 v závislosti na čase, sklonu, orientaci svahu a terénu a ukázaly, že albedo měřené dronem se mění s výškou letu [[mod26]]. Chybí celosezonní záznam albeda sezonního sněhu z UAV s rozlišením jednotlivých událostí a s prostorově souběžnými vzorky nečistot a mikrostruktury. Naše vyhledávání žádný takový nenašlo (nejde o systematickou rešerši; je třeba ověřit).',
 rq:['<b>RQ1 Variabilita.</b> V jakém prostorovém měřítku se albedo mění a jak se to vyvíjí od ledna do odtání? <i>H1:</i> prostorový rozptyl během jara roste a po každém sněžení prudce klesne.',
  '<b>RQ2 Řídicí faktory.</b> Jakou část rozptylu vysvětlují velikost zrn, obsah nečistot, kapalná voda, osvětlení a zápoj korun? <i>H2:</i> v polovině zimy dominuje velikost zrn; na jaře převládnou nečistoty a kapalná voda, nejvýrazněji po událostech depozice prachu.',
  '<b>RQ3 Měřítko.</b> Jaká část variability albeda zanikne v pixelu Sentinel-2 o velikosti 20 m nebo v pixelu Landsat o velikosti 30 m?'],
 design:['<b>Kde:</b> dvě plochy o rozloze 0,3–1 km² v dolní části údolí Dischma, jedna na otevřeném svahu a jedna na okraji lesa, a k tomu stanice Weissfluhjoch jako vysokohorská reference s měřenou radiací [[wfj]].',
  '<b>Jak často:</b> jeden pravidelný let na plochu týdně kolem slunečního poledne za jasné oblohy a při výšce Slunce nad zhruba 20°, k tomu lety po událostech: sněžení, depozici prachu a dešti na sníh. Dopadající krátkovlnné záření měří vodorovně ustavený pozemní pyranometr; palubní senzor orientovaný vzhůru se koriguje na náklon [[mul22]].',
  '<b>Senzory:</b> dvojice pyranometrů orientovaných vzhůru a dolů pro širokopásmové albedo podél transektů (90 % signálu senzoru orientovaného dolů pochází z okruhu zhruba tří výšek letu, jde tedy o albedo na škále desítek metrů); multispektrální kamera s referenčním (kalibračním) panelem pro mapy v metrovém měřítku, korigované na sklon svahu [[pic20]], rozšířené za poslední pásmo kamery (asi 840 nm) modelem radiačního přenosu a kalibrované podle albeda z pyranometrů [[rya17]]; fotogrammetrie pro výšku sněhu a sklon (přesnost u Davosu 0,07–0,15 m na loukách [[bue16]]).',
  '<b>Pozemní validace:</b> na každé ploše jeden pevný albedometr s kontinuálním záznamem, který poskytuje denní albedo potřebné pro článek B; při každém letu 10–15 povrchových bodů zaměřených GNSS se vzorky nečistot z vrstev 0–2 cm a 2–10 cm, velikostí zrn, hustotou a obsahem kapalné vody; jednou týdně sněhová sonda (profil), včetně pohřbených prachových vrstev.'],
 analysis:'Variogramy udávají charakteristické délkové měřítko albeda pro každý termín. Model se smíšenými efekty nebo model náhodného lesa přiřadí albedo jednotlivým řídicím faktorům. Test radiačního uzávěru s modelem TARTES [[pic24]] nebo SNICAR [[fla07]], do něhož vstupuje měřená velikost zrn a obsah nečistot, ověří, zda je měřené albedo fyzikálně konzistentní, a oddělí vliv velikosti zrn od vlivu nečistot. Albedo snižuje také drsnost v podobě slunečních misek (suncups), kterou je obtížné odlišit od vlivu nečistot [[car26]]; mohla by ji zachytit fotogrammetrie ze stejných letů, dosažitelnou přesnost je však ještě třeba otestovat.',
 out:'Obr. 1 mapy albeda v průběhu sezony. Obr. 2 délkové měřítko albeda v závislosti na datu. Obr. 3 rozptyl vysvětlený jednotlivými řídicími faktory. Otevřená datová sada albeda, výšky sněhu a povrchových vzorků.',
 risk:'Ztracené letové dny (vítr, oblačnost): přednost mají lety po událostech a interval pravidelných letů se prodlouží. Nízké lednové Slunce (v poledne asi 22°): lety jen při výšce Slunce nad zhruba 20°, data ze zastíněného dna údolí a ze severních svahů se označí příznakem. Chyby z náklonu na strmých svazích: korekce náklonu z IMU a jen svahy se sklonem pod zhruba 30°. Pokud nebude k dispozici dron s albedometrem, použijí se multispektrální mapy kalibrované pozemními transekty s albedometrem.',
 fig:'A',cap:'Schéma. (a) Dron s dvojicí pyranometrů nad svahem; rastr albeda tmavne na okraji lesa a na prašné, osluněné ploše. (b) Ilustrační sezona, nejde o data. Sněžení albedo obnoví, prach a déšť ho snižují, prostorový rozptyl se na jaře zvětšuje.'},
{id:'paperB',
 need:['<b>Simulátor deště</b> (přenosný, ČZU) a voda značená deuteriem.','<b>Izotopové analýzy</b> vzorků deště, výtoku a toku (δ¹⁸O, δ²H): ČVUT LWIA v Praze nebo laboratoř WSL.','<b>Místo a souhlas</b> pro zadešťovací pokusy na neporušeném sněhu u Davosu.','<b>Materiál na odběry:</b> těsné lahvičky na vzorky vody a místní minerální prach pro ztmavené bloky.'],tag:'Článek B · Procesy · přirozené události a zadešťovací experimenty se značenou vodou',
 t:'Déšť na ztmavlý sníh: jak předchozí albedo a nečistoty řídí zadržení, uvolnění a izotopovou signaturu deště v alpské sněhové pokrývce',
 q:'Změní tmavší povrch sněhu ve dnech před srážkovou událostí to, co sněhová pokrývka s deštěm udělá, a očistí déšť povrch?',
 chips:['cílový časopis: Hydrology and Earth System Sciences nebo Water Resources Research','data: 2027 (+ 2028 česká lokalita)','rukopis: 2028'],
 why:'Ve dvou českých středohořích nevedlo 82 % z 611 událostí deště na sníh k významnému zvýšení odtoku [[jur21]]. Zda se déšť zadrží, nebo uvolní, závisí na počátečním obsahu kapalné vody a výšce sněhové pokrývky, jak ukázalo více než 1 000 simulovaných událostí na 116 švýcarských lokalitách [[wur16]]. Tento počáteční stav vytváří energie pohlcená v předchozích dnech, takže závisí na albedu; pokud víme, nebylo však toto albedem řízené utváření výchozího stavu dosud změřeno. Pokud jde o nečistoty, většina dokladů ukazuje na jejich zadržení: v tajícím sněhu se dolů přesunulo jen 10–30 % částic, takže svrchních několik centimetrů se na arktických lokalitách obohatilo až zhruba pětinásobně [[doh13]]; velká část sazí byla vyplavena, zbytek však přetrval týdny a částice popela větší než 5 µm zůstaly [[con96]]; v pohoří Sierra Nevada zůstaly částice až do posledních dnů tání [[che26]]. Modely jako GLASS používají pevné koeficienty vymývání (0,2 pro černý uhlík, 0 pro prach) uplatněné na jakékoli proudění kapalné vody, bez členu specifického pro déšť [[zor25]]. Nenašli jsme žádnou studii o přerozdělení nečistot během deště na sníh (vyhledávání nebylo vyčerpávající; je třeba ověřit ve Web of Science a Scopus).',
 rq:['<b>RQ1 Výchozí stav.</b> Předpovídá krátkovlnné záření pohlcené před srážkovou událostí, vypočtené z měřeného albeda, chladový obsah a obsah kapalné vody na začátku deště a podíl zadrženého deště? <i>H1, dvě konkurenční hypotézy:</i> (a) tmavší plochy dosáhnou 0 °C a vlhkého stavu dříve a uvolní déšť dříve a ve větším podílu; (b) studený sníh propouští déšť rychle preferenčními cestami, zatímco zralý sníh ho zadržuje a promíchává [[jur17]].',
  '<b>RQ2 Povrch.</b> Co déšť udělá s albedem a nečistotami? <i>H2:</i> albedo okamžitě klesne (kapalná voda, zakulacování zrn); jemné částice se zčásti vyplaví, hrubý prach zůstane a koncentruje se na povrchu.',
  '<b>RQ3 Voda.</b> Jaký podíl výtoku tvoří dešťová voda a jak rychle dorazí? <i>H3:</i> více kapalné vody před deštěm urychlí odezvu, ale zpočátku sníží podíl vody události, protože nejdříve se vytlačí uložená voda [[jur17]].'],
 design:['<b>Zadešťovací experimenty:</b> Jurasův přenosný simulátor deště [[jur13]] s vodou značenou deuteriem [[jur16]] na izolovaných blocích o ploše 1 m². Hlavní varianta: řízené ztmavení známou hmotností místního minerálního prachu naneseného několik dní předem, ve srovnání s čistými kontrolními bloky, nejméně tři opakování každé varianty (pokud SLF a vlastník pozemku souhlasí); volitelně předběžné zvlhčení neznačenou vodou pro přímou změnu obsahu kapalné vody. Otevřené a zastíněné bloky a přirozené prachové skvrny se neliší jen albedem, proto slouží pouze jako případové studie. Stejná metoda u Davosu v roce 2015 ukázala, že déšť nikdy nepřekročil 86 % výtoku, se známkami rychlého preferenčního proudění v nezralém sněhu a pomalejší odezvou ve zralém sněhu; na začátku každého pokusu se nejprve vytlačila uložená kapalná voda [[jur17]]. Dřívější zadešťování sněhu se stopovačem zahrnuje např. práci [[fen01]].',
  '<b>U každého experimentu:</b> albedo před a po; profily teploty, hustoty a obsahu kapalné vody; vzorky nečistot po vrstvách před a po; výtok jímaný do sběrné vany u báze bloku každých 5–15 min; na závěr barvivo pro zmapování cest proudění.',
  '<b>Přirozené události (případové studie):</b> spouštěcí kritérium je předpověď ≥ 10 mm deště a hranice déšť–sníh nad plochou. Lety před a po, sněhová sonda před a do 24 h, sekvenční vzorky deště, vzorky výtoku a toku (Dischma v profilu Kriegsmatte [[mag25]]).'],
 analysis:'Podíl zadrženého deště v závislosti na předem pohlcené energii (denní albedo z pevných albedometrů × měřená radiace). Podíl vody události dvousložkovým směšováním s nejistotou [[gen98]] (Studentovo t-rozdělení pro malý počet vzorků) a bayesovským modelem HydroMix [[ber20]]. Předudálostním koncovým členem je předudálostní výtok, nikoli celkový sněhový profil, protože tání frakcionuje izotopy [[tay01]] [[rue19]]. Pokles albeda na událost a faktor obohacení nečistotami (povrchová koncentrace po / před). Role krátkovlnného záření během samotné srážkové události je sporná: v jedné studii v otevřeném terénu dominovaly turbulentní toky [[gar14]], v jiné simulovaná čistá radiace (včetně dlouhovlnné složky, s rozdíly mezi lokalitami) [[maz08]], plán proto stojí na předem pohlcené energii, jejíž role je jednoznačnější.',
 out:'Obr. 1 podíl vody události v závislosti na předem pohlcené energii. Obr. 2 profily nečistot před deštěm a po něm. Obr. 3 změna albeda na událost. Otestovaný vztah, který může článek C zabudovat do modelu.',
 risk:'Události deště na sníh s velkým odtokem ze sněhové pokrývky jsou častější na podzim a koncem jara a zimní sněhová pokrývka obvykle část deště zadrží [[wurT]]: řešením jsou níže položené plochy a experimenty, které zajistí data za každého počasí. Lyzimetr nemusí být k dispozici: nahradí ho izolované bloky se sběrnými vanami a vzorkování toku.',
 fig:'B',cap:'Schéma. (a) Dva izolované sněhové bloky pod simulátorem deště dostávají stejný déšť značený deuteriem. Znázorněna je jedna ze dvou konkurenčních hypotéz (H1a): ztmavlý, vlhčí blok uvolní více deště a dříve. Podle H1b by studený blok mohl propouštět déšť rychleji preferenčními cestami. (b) Ilustrační průnikové křivky, nejde o data.'},
{id:'paperC',
 need:['<b>Data a výsledky Článku B</b> a albedo z Článku A, pokud proběhne.','<b>Funkční model povodí</b> na SLF (např. Alpine3D nebo FSM2) a pomoc s jeho nastavením.','<b>Otevřená data Dischma 2016–2023</b> (meteorologické vstupy, průtok, sníh) [[mag25]].'],tag:'Článek C · Záložní návrh · Model · povodí Dischma',
 note:'Záložní návrh: staví na datech a výsledcích Článku B a potřebuje funkční model povodí, proto je to nejistější část plánu.',
 t:'Zlepší se simulace odtoku při dešti na sníh díky albedu ve vysokém rozlišení? Albedo z měření UAV v distribuovaném sněhově-hydrologickém modelu ověřeném pomocí izotopů',
 q:'Pokud model zná skutečné albedo, předpovídá odtok při dešti na sníh lépe, a to ze správných důvodů?',
 chips:['cílový časopis: Hydrology and Earth System Sciences, Water Resources Research nebo Geoscientific Model Development','data: Dischma 2016–2023 + 2027','rukopis: 2028–2029'],
 why:'Distribuované modely odhadují albedo ze stáří sněhu a teploty, nebo ho přebírají z družicových dat hrubého rozlišení. Chyby albeda se kumulují do chyb chladového obsahu a obsahu kapalné vody v okamžiku, kdy začne pršet, tedy stavu, který spolu s výškou sněhu výrazně ovlivňuje odtok při dešti na sníh [[wur16]]. V SLF snížila dvoukroková asimilace (výška sněhu ze stanic, poté pokrytí sněhem ze Sentinel-2, které ladí parametry poklesu albeda a přerozdělení sněhu) chybu pokrytí sněhem během tání v pozorovaných místech zhruba o polovinu [[obe26]], pokrytí sněhem je však pro albedo jen hrubým zástupným ukazatelem. Odtok při dešti na sníh v 58 švýcarských povodích byl simulován bez nečistot [[wur18]] a modely zahrnující nečistoty [[tuz17]] [[zor25]] nebyly, pokud víme, na déšť na sníh testovány. Samotný průtok neukáže, zda model funguje správně ze správných důvodů; pomáhají podíly vody události odvozené z izotopů [[ber26]].',
 rq:['<b>RQ1 Citlivost.</b> Jak moc se mezi scénáři albeda mění simulovaný chladový obsah a obsah kapalné vody na začátku deště a výsledný odtok?',
  '<b>RQ2 Úspěšnost.</b> Zlepší albedo z měření UAV simulaci kulminace, objemu, načasování a podílu vody události při událostech deště na sníh ve srovnání s dny suchého tání?'],
 design:['<b>Povodí:</b> Dischma (42,9 km², uzávěrový profil 1 671 m n. m.) s otevřenou hodinovou datovou sadou v rozlišení 100 m (vstupní meteorologická data, průtok a sníh) za roky 2016–2023, která neobsahuje pozorování albeda [[mag25]]. Plochy UAV z roku 2027 leží uvnitř povodí.',
  '<b>Model:</b> distribuovaný sněhový model energetické bilance s odtokem, např. Alpine3D [[leh06]] nebo FSM2 [[ess25]]; výběr společně s SLF. Žádný z nich neposkytuje podíl vody události bez rozšíření o stopovač vody, které je třeba doplnit nebo převzít z modelování zahrnujícího izotopy [[ber26]].',
  '<b>Scénáře:</b> S0 vlastní albedo modelu; S1 družicové albedo; S2 albedo z UAV ve dnech letů, rozšířené modelem řídicích faktorů z článku A; S3 jako S2 plus změna albeda zohledňující nečistoty a déšť z článku B. Model řídicích faktorů se kalibruje na plochách z roku 2027; scénáře běží pro rok 2027 a s družicovými vstupy pro období 2016–2023.',
  '<b>Validace:</b> výška sněhu z UAV, výška sněhu a vodní hodnota sněhu (SWE) ze stanic, průtok v profilu Kriegsmatte a podíly vody události z článku B a z izotopů v toku.'],
 analysis:'Skóre úspěšnosti rozdělená na události deště na sníh a dny suchého tání. Mapy chladového obsahu na začátku deště ukážou, kde chyby albeda hrají roli. Faktoriální uspořádání oddělí vliv albeda od vlivu srážkového vstupu, který je, jak naznačuje datová sada Dischma, stále podhodnocen [[mag25]].',
 out:'Obr. 1 hydrogramy událostí deště na sníh ve scénářích S0–S3. Obr. 2 zlepšení úspěšnosti v závislosti na chybě albeda. Obr. 3 mapy chladového obsahu na začátku deště.',
 risk:'Plochy UAV pokrývají nejvýše asi 2 km² z 42,9 km² povodí, a to v jediné sezoně: převod do většího měřítka modelem řídicích faktorů s kontrolou proti Sentinel-2. Záložní řešení: 1D SNOWPACK na plochách s měřeným albedem jako vstupem a se schématem preferenčního proudění [[wur17]], což stále umožní zodpovědět RQ1.',
 fig:'C',cap:'Schéma. (a) Albedo z ploch měřených dronem se rozšíří na celé povodí a vstupuje do modelu. (b) Ilustrační hydrogram události deště na sníh: simulace s albedem z UAV sleduje pozorovanou kulminaci. (c) Její podíl vody události odpovídá izotopům. Nejde o data.'}];

$('#paperList').innerHTML=ART.map(a=>`<article class="paper" id="${a.id}" data-c="${a.id}">
 <div class="sh"><div><div class="ptag">${a.tag}</div><h3 style="margin-top:6px">${esc(a.t)}</h3></div></div>
 <p class="pq">${esc(a.q)}</p><div class="chips">${a.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>${a.note?`<p class="pnote">${cite(a.note)}</p>`:''}
 <div class="pgrid"><div>
  <div class="blk"><h4>Proč je to důležité a co chybí</h4><p>${cite(a.why)}</p></div>
  <div class="blk"><h4>Otázky a hypotézy</h4><ul>${a.rq.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
  <div class="blk"><h4>Uspořádání výzkumu</h4><ul>${a.design.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
 </div><div>
  <div class="pfig"><svg id="fig${a.fig}" role="img" aria-label="${esc(a.cap)}"></svg></div><p class="figcap">${esc(a.cap)}</p>
  <div class="blk"><h4>Analýza</h4><p>${cite(a.analysis)}</p></div>
  <div class="blk"><h4>Očekávané výstupy</h4><p>${cite(a.out)}</p></div>
  <div class="blk"><h4>Rizika a záložní řešení</h4><p>${cite(a.risk)}</p></div>
  ${a.need?`<div class="blk need"><h4>Co je potřeba</h4><ul>${a.need.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>`:''}
 </div></div></article>`).join('');

/* ---------- figures (schematic and illustrative; colours only from the CSS variables in index.html) ---------- */
const r1=v=>Math.round(v*10)/10;
const T=(x,y,t,cls,anchor,extra)=>`<text x="${r1(x)}" y="${r1(y)}"${cls?` class="${cls}"`:''}${anchor?` text-anchor="${anchor}"`:''}${extra||''}>${t}</text>`;
const wrap=(t,max)=>{if(t.length<=max||!t.includes(' '))return [t];let b=-1;for(let i=0;i<t.length;i++)if(t[i]==' '&&(b<0||Math.abs(i-t.length/2)<Math.abs(b-t.length/2)))b=i;return [t.slice(0,b),t.slice(b+1)]};
const TL=(x,y,t,max,cls,anchor,extra)=>{const L=wrap(t,max);return `<text x="${r1(x)}" y="${r1(y)}"${cls?` class="${cls}"`:''}${anchor?` text-anchor="${anchor}"`:''}${extra||''}>${L.map((s,i)=>`<tspan x="${r1(x)}"${i?' dy="13"':''}>${s}</tspan>`).join('')}</text>`};
const tw=(t,fs=12)=>t.length*fs*.56;
const G=(tip,c)=>`<g data-tip="${tip}">${c}</g>`;
const LD=(x1,y1,x2,y2)=>`<path d="M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}" stroke="var(--mut)" stroke-width=".9" fill="none"/>`;
const HIT=d=>`<path d="${d}" fill="none" stroke="transparent" stroke-width="12"/>`;
const ILL='ilustrační',ILLTIP='Ilustrační křivky a hodnoty, ne data.',RAIN='déšť';
const DINK='color-mix(in oklab,var(--dust) 72%,var(--ink))';
const figCss=id=>`<style>#${id} text{font-size:12px;stroke:var(--panel);stroke-width:3px}#${id} .tk{font-size:11px;fill:var(--mut)}#${id} .mu{fill:var(--mut)}#${id} .pl{font-size:13px;font-weight:600}#${id} .hd{font-weight:500}</style>`;
/* albedo colour scale 0.4–0.9: soil → dust → snow; maps + chart axis share it */
function aCol(a){const t=Math.max(0,Math.min(1,(a-.4)/.5));return t<.5?`color-mix(in oklab,var(--dust) ${Math.round(t*200)}%,var(--soil))`:`color-mix(in oklab,var(--snow) ${Math.round(t*200-100)}%,var(--dust))`}
/* fine raster: one path per colour class keeps SVG light */
function raster(x0,y0,x1,y1,cs,fn,lo,hi,n,blur){const P=Array(n).fill('');x0=Math.floor(x0);y0=Math.floor(y0);
 for(let y=y0;y<y1;y+=cs)for(let x=x0;x<x1;x+=cs){const a=fn(x+cs/2,y+cs/2);if(a==null)continue;P[Math.max(0,Math.min(n-1,Math.floor((a-lo)/(hi-lo)*n)))]+=`M${x} ${y}h${cs}v${cs}h-${cs}z`}
 return `${blur?`<filter id="${blur[0]}" x="-3%" y="-3%" width="106%" height="106%"><feGaussianBlur stdDeviation="${blur[1]}"/></filter>`:''}<g shape-rendering="crispEdges"${blur?` filter="url(#${blur[0]})"`:''}>${P.map((p,k)=>p?`<path d="${p}" fill="${aCol(lo+(k+.5)*(hi-lo)/n)}"/>`:'').join('')}</g>`}
/* smooth Catmull-Rom curve through points */
function crPath(P,closed){const n=P.length,g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];let d=`M${r1(P[0][0])} ${r1(P[0][1])}`;
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${r1(b[0]+(c[0]-a[0])/6)} ${r1(b[1]+(c[1]-a[1])/6)} ${r1(c[0]-(e[0]-b[0])/6)} ${r1(c[1]-(e[1]-b[1])/6)} ${r1(c[0])} ${r1(c[1])}`}
 return d+(closed?'Z':'')}
/* deterministic smooth noise for natural-looking fields */
const hsh=(i,j)=>{let h=(Math.imul(i,374761393)+Math.imul(j,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>.55*vn(x,y)+.3*vn(2.03*x+17,2.03*y+5)+.15*vn(4.1*x+3,4.1*y+29);
const sstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function season(){const d=[];let a=.86;for(let i=0;i<=150;i++){if([18,44,63,96].includes(i))a=Math.max(a,.88);if(i===75)a-=.12;if(i===110)a-=.07;a-=.0028+(i>90?.0022:0);a=Math.max(.42,a);d.push(a)}return d}
const split=(W,H,narrowShare)=>{const wide=W>=470,aw=wide?Math.round(W*.5):W,ah=wide?H:Math.round(Math.max(140,H*narrowShare));return {wide,A:[0,0,aw,ah],B:wide?[aw,0,W-aw,H]:[0,ah,W,H-ah],div:wide?`<path d="M${aw} 0V${H}" stroke="var(--line)"/>`:`<path d="M0 ${ah}H${W}" stroke="var(--line)"/>`}};

/* ----- Figure A: UAV albedo map over a slope + illustrative season ----- */
function figA(){const s=$('#figA'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const L=split(W,H,.45);
 s.innerHTML=figCss('figA')+sceneA(...L.A,L.wide)+chartA(...L.B)+L.div}
function sceneA(X0,Y0,w,h,wide){let o='';const yb=Y0+h,base=wide?.42:.43,amp=wide?.08:.1;
 const yc=u=>Y0+h*(base-amp*Math.sin(Math.PI*(.15+.8*u)));
 const top=Y0+h*(base-amp);
 // sky, sun, background ridge
 const rid=[[0,.31],[.13,.26],[.25,.28],[.4,.19],[.52,.245],[.66,.205],[.8,.26],[.92,.235],[1,.28]].map(p=>[X0+p[0]*w,Y0+p[1]*h*(wide?1:1.05)]);
 o+=`<defs><linearGradient id="skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wlt)"/><stop offset="1" stop-color="var(--panel)"/></linearGradient><linearGradient id="fpA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water)" stop-opacity=".26"/><stop offset="1" stop-color="var(--water)" stop-opacity=".06"/></linearGradient></defs>`;
 o+=G('Schematický alpský svah v dolní části údolí Dischma, není v měřítku.',`<rect x="${X0}" y="${Y0}" width="${w}" height="${r1(top+h*.08)}" fill="url(#skA)"/><path d="${crPath(rid,false)}L${X0+w} ${r1(top+h*.1)}L${X0} ${r1(top+h*.1)}Z" fill="var(--snow2)" opacity=".75"/><path d="${crPath(rid,false)}" fill="none" stroke="var(--line)"/>`);
 const sx=X0+w*(wide?.88:.93),sy=Y0+(wide?h*.085:h*.15);let ray='';for(let k=0;k<8;k++){const a=k*Math.PI/4;ray+=`M${r1(sx+Math.cos(a)*10)} ${r1(sy+Math.sin(a)*10)}L${r1(sx+Math.cos(a)*13.5)} ${r1(sy+Math.sin(a)*13.5)}`}
 o+=G('Slunce: albedo je podíl dopadajícího slunečního záření, který sníh odrazí; zbytek se pohltí a ohřívá sněhovou pokrývku.',`<circle cx="${r1(sx)}" cy="${r1(sy)}" r="7" fill="var(--dlt)" stroke="var(--dust)" stroke-width="1.3"/><path d="${ray}" stroke="var(--dust)" stroke-width="1.3" stroke-linecap="round"/>`);
 // slope: metre-scale albedo raster
 let sl=`M${X0} ${r1(yc(0))}`;for(let k=1;k<=24;k++)sl+=`L${r1(X0+w*k/24)} ${r1(yc(k/24))}`;sl+=`L${X0+w} ${yb}L${X0} ${yb}Z`;
 const du=[.71,.52],dr=[.15,.2];
 const fA=(x,y)=>{const u=Math.max(0,Math.min(1,(x-X0)/w)),c=yc(u);if(y<c-8)return null;const v=Math.max(0,(y-c)/(yb-c));
  let a=.868-.035*v+(fbm(u*7,v*4)-.5)*.04;
  if(u<.34)a-=.17*Math.pow((.34-u)/.34,1.4);
  const dd=Math.hypot((u-du[0])/dr[0],(v-du[1])/dr[1])+(fbm(u*9+3,v*7+11)-.5)*.75;a-=.17*(1-sstep(.45,1,dd));
  if(fbm(u*30+7,v*22)>.74)a-=.03;return a};
 o+=`<defs><clipPath id="clA"><path d="${sl}"/></clipPath></defs>`;
 o+=G('Mapa albeda v metrovém měřítku: tmavší buňky pohlcují více slunečního záření.',`<g clip-path="url(#clA)">${raster(X0-6,top-8,X0+w+6,yb+6,3,fA,.6,.9,20,['bfA',wide?1.1:.9])}</g><path d="M${X0} ${r1(yc(0))}${sl.slice(sl.indexOf('L'),sl.lastIndexOf(`L${X0+w} ${yb}`))}" fill="none" stroke="var(--mut)" stroke-opacity=".5" stroke-width="1.2"/>`);
 // dust patch: hover area + label
 const pu=X0+w*du[0],pv=(u,v)=>yc(u)+(yb-yc(u))*v,pc=pv(du[0],du[1]),prx=w*dr[0]*.9,pry=(yb-yc(du[0]))*dr[1]*.85;
 const dlx=X0+w*(wide?.84:.86),dly=pc-pry-(wide?14:9);
 o+=G('Prachem pokrytá, osluněná plocha',`<ellipse cx="${r1(pu)}" cy="${r1(pc)}" rx="${r1(prx)}" ry="${r1(pry)}" fill="transparent"/>${LD(dlx-2,dly+3,pu+prx*.45,pc-pry*.55)}${T(dlx,dly,'prach',null,'start',` style="fill:${DINK}"`)}`);
 // forest edge
 const tr=[[.03,.03,.15],[.085,.02,.13],[.14,.012,.115],[.19,.01,.1],[.235,.012,.085],[.055,.15,.17],[.12,.12,.145],[.175,.1,.12],[.02,.3,.19],[.09,.27,.16]].map(t=>[t[0],t[1],t[2]*(wide?1:1.3)]).sort((a,b)=>a[1]-b[1]);
 let trees='',tt=1e9;tr.forEach(([u,v,f])=>{const x=X0+u*w,yB=pv(u,v),ht=f*h,hw=ht*.3;tt=Math.min(tt,yB-ht*.92);trees+=`<ellipse cx="${r1(x+ht*.32)}" cy="${r1(yB+1)}" rx="${r1(ht*.42)}" ry="${r1(ht*.06)}" fill="var(--ink)" opacity=".05"/><rect x="${r1(x-1.2)}" y="${r1(yB-ht*.14)}" width="2.4" height="${r1(ht*.14)}" fill="var(--soil)"/>`;
  let p='';for(let k=0;k<3;k++){const b=yB-ht*(.1+.26*k),t=b-ht*(.42-.04*k),ww=hw*(1-.24*k);p+=`M${r1(x)} ${r1(t)}L${r1(x+ww)} ${r1(b)}L${r1(x-ww)} ${r1(b)}Z`}trees+=`<path d="${p}" fill="var(--leaf)"/>`});
 const fey=Math.max(Y0+34,tt-6);
 o+=G('Okraj lesa: stín a opad jehličí snižují albedo.',trees+T(wide?X0+10:X0+w*.265,wide?fey:yc(.265)-7,'okraj lesa'));
 // drone + footprint cone
 const dx=X0+w*.56,dy=Y0+h*(wide?.17:.19),fy=pv(.56,.56),frx=w*(wide?.2:.13),fry=Math.min(frx*.3,(yb-fy)*.6);
 o+=G('Stopa pyranometru orientovaného dolů: 90 % jeho signálu pochází z okruhu zhruba tří výšek letu, měří tedy albedo na ploše desítek metrů.',`<path d="M${r1(dx-3)} ${r1(dy+8)}L${r1(dx+3)} ${r1(dy+8)}L${r1(dx+frx)} ${r1(fy)}A${r1(frx)} ${r1(fry)} 0 0 1 ${r1(dx-frx)} ${r1(fy)}Z" fill="url(#fpA)"/><ellipse cx="${r1(dx)}" cy="${r1(fy)}" rx="${r1(frx)}" ry="${r1(fry)}" fill="var(--water)" fill-opacity=".08" stroke="var(--water)" stroke-width="1" stroke-dasharray="3 2.5"/>`);
 const k=wide?1:.9,ar=22*k,dl=TL(dx+ar+12,dy-2,'albedometr na UAV',10,'hd');
 o+=G('Dron s pyranometry orientovanými vzhůru a dolů a s multispektrální kamerou, létá jednou týdně kolem slunečního poledne.',`<path d="M${r1(dx-ar)} ${dy}H${r1(dx+ar)}M${r1(dx-ar)} ${dy}v-3.5M${r1(dx+ar)} ${dy}v-3.5M${r1(dx-6)} ${dy+4}l-4 7h-3M${r1(dx+6)} ${dy+4}l4 7h3" stroke="var(--ink)" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="${r1(dx-ar)}" cy="${dy-4}" rx="${r1(11*k)}" ry="1.8" fill="var(--mut)" opacity=".75"/><ellipse cx="${r1(dx+ar)}" cy="${dy-4}" rx="${r1(11*k)}" ry="1.8" fill="var(--mut)" opacity=".75"/><rect x="${r1(dx-9)}" y="${dy-4}" width="18" height="8" rx="3" fill="var(--ink)"/><path d="M${r1(dx-4)} ${dy-4}a4 4 0 0 1 8 0z" fill="var(--snow)" stroke="var(--ink)" stroke-width=".8"/><path d="M${r1(dx-4)} ${dy+4}a4 4 0 0 0 8 0z" fill="var(--snow)" stroke="var(--ink)" stroke-width=".8"/>${dl}`);
 // GNSS-marked surface samples
 const sp=(wide?[[.3,.42],[.45,.8],[.62,.3],[.79,.84],[.92,.56],[.19,.82]]:[[.3,.45],[.47,.82],[.66,.3],[.8,.86],[.94,.6],[.2,.8]]);let sm='';
 sp.forEach(p=>{const x=X0+w*p[0],y=pv(p[0],p[1]),c=`M${r1(x-3.5)} ${r1(y-3.5)}l7 7m0 -7l-7 7`;sm+=`<path d="${c}" stroke="var(--bg)" stroke-width="4" stroke-linecap="round"/><path d="${c}" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>`});
 if(wide){const q=sp[5],x=X0+w*q[0],y=pv(q[0],q[1]);sm+=LD(x+1,y+5,x+8,yb-20)+T(X0+10,yb-9,'povrchové vzorky')}
 o+=G('Povrchový vzorek zaměřený GNSS: nečistoty, velikost zrn, hustota, kapalná voda.',sm);
 o+=G('Panel a: měření jednoho svahu dronem (schéma, není v měřítku).',T(X0+10,Y0+18,'a','pl'));
 return o}
function chartA(X0,Y0,w,h){let o='';const L=X0+48,R=X0+w-14,T0=Y0+54,B0=Y0+h-28;
 const d=season(),X=i=>L+i/150*(R-L),Y=a=>T0+(1-(a-.4)/.5)*(B0-T0),sp=i=>.02+i/150*.09;
 // axes: albedo + colour scale of panel a; months 2027
 let ax=T(X0+10,Y0+18,'b','pl')+T(X0+28,Y0+18,'albedo','hd');
 for(let v=.4;v<=.901;v+=.1)ax+=`<path d="M${L} ${r1(Y(v))}H${R}" stroke="var(--line)"/>`+T(L-15,Y(v)+4,nf(v,1),'tk','end');
 o+=`<defs><linearGradient id="rmA" x1="0" y1="0" x2="0" y2="1">${[.9,.8,.7,.6,.5,.4].map((v,i)=>`<stop offset="${i/5}" stop-color="${aCol(v)}"/>`).join('')}</linearGradient></defs>`;
 o+=G('Albedo: podíl dopadajícího slunečního záření, který sníh odrazí. Čerstvý sníh má albedo vysoké, starý, mokrý nebo zaprášený sníh nižší.',ax);
 o+=G('Barevná škála mapy albeda v panelu a.',`<rect x="${L-10}" y="${r1(Y(.9))}" width="5" height="${r1(Y(.4)-Y(.9))}" rx="1.5" fill="url(#rmA)" stroke="var(--line)" stroke-width=".6"/>`);
 let mx=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;for(let i=0;i<=150;i+=30)mx+=`<path d="M${r1(X(i))} ${B0}v4" stroke="var(--mut)"/>`;
 ['led','úno','bře','dub','kvě'].forEach((m,i)=>mx+=T(X(i*30+15),B0+16,m,'tk','middle'));
 o+=G('Měsíce terénní sezóny 2027, od ledna do roztátí sněhu v květnu.',mx);
 o+=G(ILLTIP,T(R,Y0+18,ILL,'tk','end'));
 // spread band + median line, direct labels
 let up='',lo='';d.forEach((a,i)=>{up+=`${i?'L':'M'}${r1(X(i))} ${r1(Y(Math.min(.9,a+sp(i))))}`;lo=`L${r1(X(i))} ${r1(Y(Math.max(.4,a-sp(i))))}`+lo});
 const sx=X(100),sy=Y(.465),sst='prostorový rozptyl',sl=wrap(sst,(R-L)<230?10:30);
 o+=G('Prostorový rozptyl albeda na ploše (ilustrační).',`<path d="${up}${lo}Z" fill="var(--water)" opacity=".15"/>${LD(X(127),sy-11-(sl.length-1)*13,X(127),Y(d[127]-sp(127))+1)}${TL(sx,sy-(sl.length-1)*13,sst,(R-L)<230?10:30,'mu','middle')}`);
 const md='M'+d.map((a,i)=>r1(X(i))+' '+r1(Y(a))).join('L');
 o+=G('Medián albeda na ploše (ilustrační).',`${HIT(md)}<path d="${md}" fill="none" stroke="var(--water)" stroke-width="2.2" stroke-linejoin="round"/>${LD(X(31),Y(.735)-10,X(31),Y(d[31])+1.5)}${T(X(31),Y(.735)+2,'medián plochy',null,'middle',' style="fill:var(--water)"')}`);
 // events: marker lane above plot, dashed guides down to curve
 const yl=T0-10,ly=T0-22;
 const glyph=(k,x)=>k==0?`<path d="M${r1(x)} ${yl-4}v8M${r1(x-3.5)} ${yl-2}l7 4M${r1(x-3.5)} ${yl+2}l7 -4" stroke="var(--water)" stroke-width="1.3" stroke-linecap="round"/>`:k==1?`<circle cx="${r1(x-2.6)}" cy="${yl+1.6}" r="1.7" fill="var(--dust)"/><circle cx="${r1(x+2.6)}" cy="${yl+1.6}" r="1.7" fill="var(--dust)"/><circle cx="${r1(x)}" cy="${yl-2.4}" r="1.7" fill="var(--dust)"/>`:`<path d="M${r1(x)} ${yl-5}C${r1(x+3.6)} ${yl},${r1(x+3.6)} ${yl+4.5},${r1(x)} ${yl+4.5}C${r1(x-3.6)} ${yl+4.5},${r1(x-3.6)} ${yl},${r1(x)} ${yl-5}Z" fill="var(--water)"/>`;
 const evt=(k,i)=>{const x=X(i),c=k==1?'var(--dust)':'var(--water)';return `<path d="M${r1(x)} ${yl+7}V${r1(Y(d[i])-5)}" stroke="${c}" stroke-opacity=".55" stroke-dasharray="1.5 2.5"/>${glyph(k,x)}<circle cx="${r1(x)}" cy="${r1(Y(d[i]))}" r="3.4" fill="${c}" stroke="var(--panel)" stroke-width="1.5"/>`};
 o+=G('Sněžení: čerstvý sníh vrátí albedo na vysokou hodnotu (ilustrační).',[18,44,63,96].map(i=>evt(0,i)).join('')+T(X(44),ly,'sněžení',null,'middle',' style="fill:var(--water)"'));
 o+=G('Spad prachu, např. saharského: albedo náhle klesne (ilustrační).',evt(1,75)+T(X(75),ly,'prach',null,'middle',` style="fill:${DINK}"`));
 o+=G('Déšť na sníh: kapalná voda a zakulacování zrn snižují albedo (ilustrační).',evt(2,110)+T(X(110),ly,RAIN,null,'middle',' style="fill:var(--water)"'));
 return o}

/* ----- Figure B: sprinkling experiment on two snow blocks + illustrative breakthrough curves ----- */
function figB(){const s=$('#figB'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const L=split(W,H,.5);
 s.innerHTML=figCss('figB')+sceneB(...L.A,L.wide)+chartB(...L.B)+L.div}
function sceneB(X0,Y0,w,h,wide){let o='';
 const yB=Y0+(wide?36:30),top=Y0+h*(wide?.31:.34),bh=h*(wide?.29:.26),base=top+bh,gl=base+4;
 const btT=gl+(wide?13:10),btH=wide?32:Math.max(16,Math.min(26,h*.12)),labY=btT+btH+(wide?28:18);
 const cols=[[X0+w*.27,0],[X0+w*.73,1]],bw=Math.min(w*.3,104),x1=X0+12,x2=X0+w-12;
 // simulator frame, boom, nozzles
 o+=G('Přenosný simulátor deště (Juras et al. 2013) rozstřikující vodu značenou deuteriem s nastavenou intenzitou.',`<path d="M${x1} ${r1(gl)}V${yB}M${x2} ${r1(gl)}V${yB}" stroke="var(--mut)" stroke-width="1.6"/><path d="M${x1} ${yB}H${x2}" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/>${cols.map(([cx])=>`<path d="M${r1(cx-6)} ${yB}h12l-3 6h-6z" fill="var(--ink)"/>`).join('')}`);
 // labelled rain: spray cones, animated drops
 sd=5;let rn='';cols.forEach(([cx])=>{const y1=yB+7,y2=top-6,hw=bw*.47;rn+=`<path d="M${r1(cx-3)} ${y1}L${r1(cx+3)} ${y1}L${r1(cx+hw)} ${r1(y2)}L${r1(cx-hw)} ${r1(y2)}Z" fill="var(--heat)" opacity=".07"/>`;
  for(let i=0;i<11;i++){const f=(rnd()-.5)*1.9;rn+=`<line class="drop" x1="${r1(cx+f*3)}" y1="${y1}" x2="${r1(cx+f*hw)}" y2="${r1(y2)}" style="stroke:var(--heat);animation-delay:${(-rnd()).toFixed(2)}s"/>`}});
 o+=G('Značený déšť: δ²H daleko nad hodnotami jakékoli přírodní vody, takže každou kapku lze ve výtoku vystopovat.',rn+T(X0+w/2,yB-11,'déšť značený δ²H','hd','middle',' style="fill:var(--heat)"'));
 // ground under pans
 let gh='';for(let x=x1+4;x<x2-2;x+=6)gh+=`M${r1(x)} ${r1(gl+1)}l-4 5`;
 o+=G('Povrch terénu; výtok odtéká ze sběrných van do vzorkovacích lahví pod nimi.',`<path d="M${x1} ${r1(gl)}H${x2}" stroke="var(--mut)"/><path d="${gh}" stroke="var(--line)"/>`);
 cols.forEach(([cx,dk])=>{const bx=cx-bw/2;let b='';
  b+=`<rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="${r1(bh)}" fill="var(--snow)"/>`;
  [[.2,.07],[.47,.05],[.74,.09]].forEach(([f,t])=>b+=`<rect x="${r1(bx)}" y="${r1(top+bh*f)}" width="${r1(bw)}" height="${r1(bh*t)}" fill="var(--snow2)"/>`);
  sd=dk?11:13;let g='';for(let i=0;i<30;i++)g+=`M${r1(bx+2+rnd()*(bw-4))} ${r1(top+4+rnd()*(bh-7))}h.1`;
  b+=`<path d="${g}" stroke="color-mix(in oklab,var(--mut) 30%,var(--snow))" stroke-width="1.7" stroke-linecap="round"/>`;
  if(dk)b+=`<defs><linearGradient id="wetB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water)" stop-opacity=".3"/><stop offset="1" stop-color="var(--water)" stop-opacity=".05"/></linearGradient></defs><rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="${r1(bh)}" fill="url(#wetB)"/>`;
  o+=G(dk?'Ztmavlý blok: před experimentem pohltil více slunečního záření, je proto teplejší a vlhčí.':'Čistý blok: vysoké albedo, stále studený.',b);
  // flow fingers; refreezing front in clean block
  const nfg=dk?4:2,end=dk?base-1:top+bh*.42;sd=dk?7:9;let fp='';
  for(let i=0;i<nfg;i++){const x=bx+bw*(i+.5)/nfg,P=[[x,top+3]];for(let k=1;k<=5;k++)P.push([x+(rnd()-.5)*7,top+3+(end-top-3)*k/5]);fp+=`<path d="${crPath(P,false)}" fill="none" stroke="var(--water)" stroke-width="1.7" stroke-linecap="round" opacity=".85"/>`}
  o+=G('Preferenční cesty proudění: déšť prosakuje dolů v prstech; barvivo na konci každého experimentu je zviditelní.',fp);
  if(!dk){const yI=top+bh*.46;o+=G('Fronta znovuzamrzání (H1a): déšť ve studeném sněhu zamrzne a zůstane v něm.',`<path d="M${r1(bx+bw*.1)} ${r1(yI)}q${r1(bw*.2)} -3 ${r1(bw*.4)} 0t${r1(bw*.4)} 0" fill="none" stroke="var(--ice)" stroke-width="2.6" stroke-linecap="round"/>`)}
  else{sd=41;let dp=`<rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="3" fill="var(--dust)" opacity=".55"/>`;for(let i=0;i<30;i++)dp+=`<circle cx="${r1(bx+2+rnd()*(bw-4))}" cy="${r1(top+.5+rnd()*4)}" r="${(.8+rnd()*1.1).toFixed(1)}" fill="var(--dust)"/>`;
   o+=G('Prach rozprostřený na povrch několik dní před experimentem blok ztmaví (řízené ztmavení).',dp)}
  o+=G('Boční stěny izolují každý blok o ploše 1 m², takže se zachytí veškerý jeho výtok.',`<rect x="${r1(bx-3)}" y="${r1(top-5)}" width="3" height="${r1(bh+5)}" fill="var(--mut)"/><rect x="${r1(bx+bw)}" y="${r1(top-5)}" width="3" height="${r1(bh+5)}" fill="var(--mut)"/>`);
  // block label + line style of panel b
  const lab=dk?'ztmavlý, vlhký':'čistý, studený',lw=18+6+tw(lab),lx=cx-lw/2;
  o+=G(dk?'Ztmavlý blok (plná hnědá čára v panelu b).':'Čistý blok (čárkovaná šedá čára v panelu b).',`<path d="M${r1(lx)} ${r1(labY-4)}h18" stroke="${dk?'var(--dust)':'var(--mut)'}" stroke-width="${dk?2.6:2}"${dk?'':' stroke-dasharray="5 3"'}/>${T(lx+24,labY,lab,'hd')}`);
 });
 // collection pans, timed bottles
 let bt='';cols.forEach(([cx,dk])=>{const vol=dk?[.86,.92,.9]:[.24,.36,.46],shr=dk?[.5,.68,.74]:[.05,.15,.3],bwid=Math.min(16,bw*.17),gap=bw*.3;
  bt+=`<rect x="${r1(cx-bw/2-6)}" y="${r1(base)}" width="${r1(bw+12)}" height="4" rx="1" fill="var(--ink)"/><path d="M${r1(cx)} ${r1(gl)}V${r1(btT-4)}M${r1(cx-gap)} ${r1(btT-4)}H${r1(cx+gap)}" stroke="var(--mut)" stroke-width="1.2" fill="none"/>`;
  for(let i=0;i<3;i++){const x=cx+(i-1)*gap,fh=(btH-3)*vol[i];bt+=`<path d="M${r1(x)} ${r1(btT-4)}v4" stroke="var(--mut)" stroke-width="1.2"/><rect x="${r1(x-bwid/2)}" y="${r1(btT)}" width="${r1(bwid)}" height="${r1(btH)}" rx="3" fill="var(--bg)" stroke="var(--mut)"/><rect x="${r1(x-bwid/2+1.5)}" y="${r1(btT+btH-1.5-fh)}" width="${r1(bwid-3)}" height="${r1(fh)}" rx="2" fill="color-mix(in oklab,var(--heat) ${Math.round(shr[i]*100)}%,var(--water))" opacity=".9" data-tip="Barva lahve: podíl značeného deště ve vzorku (červená = déšť, modrá = voda, která už byla ve sněhu); zleva doprava pozdější vzorky."/>`}});
 const ols='vzorky výtoku',ol=wrap(ols,9);
 o+=G('Sběrná vana a časované lahve: výtok vzorkovaný každých 5–15 min pro stanovení δ²H.',bt+TL(X0+w/2,btT+btH/2+4-(ol.length-1)*6.5,ols,9,'mu','middle'));
  o+=G('Panel a: experiment s umělým deštěm na dvou izolovaných sněhových blocích (schéma).',T(X0+10,Y0+18,'a','pl'));
 return o}
function chartB(X0,Y0,w,h){let o='';const L=X0+40,R=X0+w-14,T0=Y0+34,B0=Y0+h-40;
 const X=t=>L+t/180*(R-L),Y=f=>B0-f*(B0-T0);
 let ay=T(X0+10,Y0+18,'b','pl')+T(X0+28,Y0+18,'podíl deště ve výtoku'+' (%)','hd');
 [0,.25,.5,.75,1].forEach(v=>ay+=`<path d="M${L} ${r1(Y(v))}H${R}" stroke="var(--line)"/>`+T(L-7,Y(v)+4,nf(v*100),'tk','end'));
 o+=G('Podíl značeného deště ve výtoku, ze dvousložkového směšovacího modelu δ²H.',ay);
 let ax=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;[0,60,120,180].forEach(t=>ax+=`<path d="M${r1(X(t))} ${B0}v4" stroke="var(--mut)"/>`+T(X(t),B0+16,nf(t),'tk','middle'));
 o+=G('Minuty od začátku umělého deště.',ax+T((L+R)/2,B0+32,'čas od začátku deště (min)','mu','middle'));
 const cur=(k,lag,mx)=>{let p='';for(let t=0;t<=180;t+=3){const f=t<lag?0:mx*(1-Math.exp(-(t-lag)/k));p+=`${t?'L':'M'}${r1(X(t))} ${r1(Y(f))}`}return p};
 const c1=cur(55,40,.35),c2=cur(25,8,.75),e1=.35*(1-Math.exp(-140/55));
 o+=G('Čistý, studený blok podle H1a: déšť znovu zamrzá a je zadržen; značené vody se objeví málo a pozdě. Podle H1b by mohl rychle proniknout preferenčními cestami (ilustrační).',`${HIT(c1)}<path d="${c1}" fill="none" stroke="var(--mut)" stroke-width="2.2" stroke-dasharray="6 4"/>${T(R,Y(e1)-8,'čistý','mu','end')}`);
 o+=G('Ztmavlý, vlhký blok podle H1a: značený déšť dorazí brzy a jeho podíl během události roste (ilustrační).',`${HIT(c2)}<path d="${c2}" fill="none" stroke="var(--dust)" stroke-width="2.6"/>${T(R,Y(.75)-8,'ztmavlý','hd','end',` style="fill:${DINK}"`)}`);
 o+=G('Zobrazena je hypotéza H1a; podle H1b by čistý, studený blok mohl propouštět déšť rychleji preferenčními cestami.',T(L+6,Y(.92)+4,'H1a','tk'));
 o+=G(ILLTIP,T(R,Y0+18,ILL,'tk','end'));
 return o}

/* ----- Figure C: Dischma catchment map + illustrative hydrograph + event-water share ----- */
function figC(){const s=$('#figC'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const wide=W>=470;let o=figCss('figC');
 if(wide){const aw=Math.round(W*.46),bh=Math.round(H*.7);o+=mapC(0,0,aw,H,'a',1)+hydroC(aw,0,W-aw,bh,'b')+shareC(aw,bh,W-aw,H-bh,'c')+`<path d="M${aw} 0V${H}M${aw} ${bh}H${W}" stroke="var(--line)"/>`}
 else{const th=Math.round(Math.max(124,H*.4)),mw=Math.round(W*.5);o+=mapC(0,0,mw,th,'a',0)+shareC(mw,0,W-mw,th,'c')+hydroC(0,th,W,H-th,'b')+`<path d="M${mw} 0V${th}M0 ${th}H${W}" stroke="var(--line)"/>`}
 s.innerHTML=o}
function mapC(X0,Y0,w,h,letter,wide){let o='';
 // valley axis: outlet (NW, near Davos) → head (SE); north up
 const D=[.629,.777],N=[-.777,.629],WM=.2,loc=(u,v)=>[u*D[0]+v*WM*N[0],u*D[1]+v*WM*N[1]];
 const pts=[[0,-.1],[.06,-.3],[.14,-.52],[.24,-.62],[.34,-.7],[.44,-.64],[.54,-.8],[.64,-.86],[.74,-.8],[.84,-.72],[.92,-.56],[.98,-.3],[1.01,0],[.98,.32],[.92,.62],[.84,.84],[.74,.92],[.64,.86],[.54,.76],[.44,.8],[.34,.7],[.24,.58],[.14,.46],[.06,.28],[0,.1]];
 const dn=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];for(let k=0;k<3;k++){const t=k/3,u=p[0]+(q[0]-p[0])*t,v=p[1]+(q[1]-p[1])*t;dn.push([u,v*(1+.2*(fbm(u*13+(v>0?7:0),3.3)-.5)*Math.min(1,u*6))])}});
 const Q=dn.map(p=>loc(...p)),mnx=Math.min(...Q.map(q=>q[0])),mxx=Math.max(...Q.map(q=>q[0])),mny=Math.min(...Q.map(q=>q[1])),mxy=Math.max(...Q.map(q=>q[1]));
 const m=wide?[48,18,14,14]:[32,8,18,10],aw=w-m[2]-m[3],ah=h-m[0]-m[1],sc=Math.min(aw/(mxx-mnx),ah/(mxy-mny));
 const ox=X0+m[2]+(wide?(aw-(mxx-mnx)*sc)/2:0)-mnx*sc,oy=Y0+m[0]+(ah-(mxy-mny)*sc)/2-mny*sc;
 const S=(u,v)=>{const p=loc(u,v);return [ox+p[0]*sc,oy+p[1]*sc]},P=dn.map(p=>S(...p)),outl=crPath(P,true);
 const vS=u=>.05*Math.sin(7*u)+.03*Math.sin(17*u+1);
 const fC=(x,y)=>{const rx=(x-ox)/sc,ry=(y-oy)/sc,u=rx*D[0]+ry*D[1],v=(rx*N[0]+ry*N[1])/WM,dv=Math.min(1,Math.abs(v-vS(u))),z=.3*Math.max(0,Math.min(1,u))+.7*Math.pow(dv,.8);
  let a=.7+.2*z;if(v<vS(u))a-=.04*dv;if(z<.3&&u<.5)a-=.06*(1-z/.3);return a+(fbm(u*13,v*2.6)-.5)*.05};
 const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),cs=3;
 o+=`<defs><clipPath id="clC"><path d="${outl}"/></clipPath></defs>`;
 o+=G('Povodí Dischma (42,9 km²) v modelové síti; albedo rozšířené z ploch měřených dronem pomocí modelu řídicích faktorů z článku A.',`<g clip-path="url(#clC)">${raster(Math.min(...xs)-6,Math.min(...ys)-6,Math.max(...xs)+6,Math.max(...ys)+6,cs,fC,.5,.9,20,['bfC',wide?1.1:.8])}</g>`);
 // stream network: main stream + tributaries
 let st='';const ms=[];for(let u=-.01;u<=.905;u+=.03)ms.push(S(u,vS(u)));const half=Math.round(ms.length*.55);
 st+=`<path d="${crPath(ms.slice(0,half+1),false)}" fill="none" stroke="var(--water)" stroke-width="${wide?2.2:1.8}" stroke-linecap="round"/><path d="${crPath(ms.slice(half),false)}" fill="none" stroke="var(--water)" stroke-width="${wide?1.5:1.2}" stroke-linecap="round"/>`;
 [[.12,-1,.06,.4],[.19,1,.08,.44],[.3,-1,.1,.6],[.39,1,.09,.64],[.5,-1,.12,.72],[.58,1,.1,.68],[.69,-1,.09,.62],[.76,1,.12,.76],[.86,-1,.09,.46],[.88,1,.07,.42]].forEach(([u0,sg,ul,ve],i)=>{const mid=[u0+ul*.45+(hsh(i,3)-.5)*.05,sg*ve*.5+vS(u0)*.5+(hsh(i,7)-.5)*.14];
  st+=`<path d="${crPath([S(u0+ul,sg*ve),S(...mid),S(u0,vS(u0))],false)}" fill="none" stroke="var(--water)" stroke-width="1" stroke-linecap="round" opacity=".85"/>`;
  if(ul>.085)st+=`<path d="${crPath([S(u0+ul*.15,sg*ve*.92),S(mid[0]+.012,mid[1]+sg*.12),S(...mid)],false)}" fill="none" stroke="var(--water)" stroke-width=".8" stroke-linecap="round" opacity=".7"/>`});
 o+=G('Tok Dischma',st);
 o+=G('Rozvodnice povodí: všechen déšť a tající voda uvnitř odtékají k vodoměrné stanici.',`${HIT(outl)}<path d="${outl}" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`);
 // UAV plots (lower valley), gauge at outlet
 const pl=[S(.21,-.36),S(.27,.34)],z=Math.max(7,sc*.065);
 const upl='plochy UAV',nE=S(.3,wide?-1.25:-1.75),lx=Math.max(X0+8,Math.min(X0+w-8-tw(upl),nE[0])),ly=Math.max(Y0+(wide?40:28),nE[1]);
 const up=pl.map((p,i)=>`<g data-tip="Plocha UAV ${i+1}: týdenní mapy albeda (článek A)">${LD(lx+10,ly+4,p[0]+(i?z*.3:z*.3),p[1]-z/2)}<rect x="${r1(p[0]-z/2)}" y="${r1(p[1]-z/2)}" width="${r1(z)}" height="${r1(z)}" rx="1.5" fill="var(--heat)" fill-opacity=".18" stroke="var(--heat)" stroke-width="1.5"/></g>`).join('');
 o+=up+G('Dvě plochy UAV o rozloze 0,3–1 km² v dolní části údolí: jeden otevřený svah, jeden okraj lesa.',T(lx,ly,upl,'hd','start',' style="fill:var(--heat)"'));
 const g=S(-.012,0);
 o+=G('Vodoměrná stanice Kriegsmatte (uzávěrový profil 1 671 m n. m.): hodinový průtok a během událostí i vzorky toku na izotopy.',`<circle cx="${r1(g[0])}" cy="${r1(g[1])}" r="4.5" fill="var(--water)" stroke="var(--panel)" stroke-width="2"/>${T(g[0]+(wide?-3:7),g[1]-(wide?10:6),'stanice')}`);
 // name, area, north arrow
 const nm=wide?[X0+w-14,Y0+h*.42]:[X0+w-8,Y0+h-24];
 o+=G('Dischma, studované povodí u Davosu: 42,9 km², uzávěrový profil v 1 671 m n. m.',T(nm[0],nm[1],'Dischma','hd','end')+T(nm[0],nm[1]+14,nf(42.9,1)+' km²','tk','end'));
 const na=[X0+w-16,Y0+(wide?26:22)];
 o+=G('Severka: údolí Dischma se odvodňuje k severozápadu do Davosu.',`<path d="M${na[0]} ${na[1]-6}l5 13l-5 -3.5l-5 3.5z" fill="var(--ink)"/>${T(na[0],na[1]-10,'S','tk','middle')}`);
 o+=G('Mapa povodí Dischma (schéma).',T(X0+10,Y0+18,letter,'pl'));
 return o}
function hydroC(X0,Y0,w,h,letter){let o='';const L=X0+18,R=X0+w-14,T0=Y0+30,B0=Y0+h-38,rb=(B0-T0)*.22,Q0=T0+rb+10;
 const X=t=>L+t/72*(R-L),Y=q=>B0-q*(B0-Q0);
 o+=G('Průtok ve vodoměrné stanici Kriegsmatte (hodinové hodnoty).',T(X0+10,Y0+18,letter,'pl')+T(X0+28,Y0+18,'průtok (m³ s⁻¹)','hd')+`<path d="M${L} ${r1(Q0-4)}V${B0}" stroke="var(--mut)"/>`);
 o+=G(ILLTIP,T(R,Y0+18,ILL,'tk','end'));
 let ax=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;[0,24,48,72].forEach(t=>ax+=`<path d="M${r1(X(t))} ${B0}v4" stroke="var(--mut)"/>`+T(X(t),B0+16,nf(t),'tk','middle'));
 o+=G('Hodiny od začátku ilustrační události.',ax+T((L+R)/2,B0+32,'čas (h)','mu','middle'));
 // rain hyetograph hanging from top
 let rb2=`<path d="M${L} ${T0}H${R}" stroke="var(--line)"/>`;for(let t=10;t<30;t+=2){const r=Math.sin((t-9)/20*Math.PI)*.9+.1;rb2+=`<rect x="${r1(X(t)+.5)}" y="${T0}" width="${r1(X(2)-X(0)-1)}" height="${r1(rb*r)}" fill="var(--water)" opacity=".45"/>`}
 o+=G('Intenzita deště (ilustrační)',rb2+T(X(31),T0+rb*.5+4,RAIN,'mu'));
 const hyd=(pk,lag,wd,b)=>t=>b+pk*Math.exp(-(((t-lag)/wd)**2)),obs=hyd(.78,30,9,.12),s0=hyd(.45,34,11,.12),s2=hyd(.74,31,9.5,.12);
 const ln=f=>{let p='';for(let t=0;t<=72;t+=1.5)p+=`${t?'L':'M'}${r1(X(t))} ${r1(Y(f(t)))}`;return p};
 const p0=ln(s0),p2=ln(s2);
 o+=G('S0: model s vlastním albedem, sněhová pokrývka na začátku deště příliš studená, kulminace příliš nízká a pozdní (ilustrační).',`${HIT(p0)}<path d="${p0}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 4"/>${T(X(45.5),Y(.37),'S0 výchozí','mu')}`);
 o+=G('S2: albedo z měření UAV, blíže pozorované kulminaci (ilustrační).',`${HIT(p2)}<path d="${p2}" fill="none" stroke="var(--water)" stroke-width="2.4"/>${T(X(36.5),Y(.76)+4,'S2 albedo z UAV','hd',null,' style="fill:var(--water)"')}`);
 let ob='';for(let t=3;t<=72;t+=3)ob+=`<circle cx="${r1(X(t))}" cy="${r1(Y(obs(t)))}" r="2.3" fill="var(--ink)" stroke="var(--panel)" stroke-width=".8"/>`;
 o+=G('Pozorovaný průtok (ilustrační)',ob+T(X(23)-7,Y(.55)+4,'pozorovaný',null,'end'));
 return o}
function shareC(X0,Y0,w,h,letter){let o='';const rows=[['izotopy',.46,'var(--ink)'],['S0',.22,'var(--mut)'],['S2',.42,'var(--water)']];
 const lab=X0+12+Math.max(...rows.map(r=>tw(r[0]))),b0=lab+7,vx=X0+w-12,bmax=Math.max(30,vx-34-b0),rh=Math.max(13,Math.min(17,(h-40)/3)),y0=Y0+30;
 o+=G('Podíl vody události (deště) v průtoku během události: změřený pomocí izotopů, simulovaný ve scénářích S0 a S2.',T(X0+10,Y0+18,letter,'pl')+T(X0+28,Y0+18,'podíl vody události','hd'));
 rows.forEach((b,i)=>{const y=y0+i*rh;o+=`<g data-tip="Podíl vody události: ${b[0]} ${nf(b[1]*100)} % (ilustrační)">${T(lab,y+9,b[0],i?'mu':null,'end')}<rect x="${r1(b0)}" y="${r1(y)}" width="${r1(bmax*b[1]/.6)}" height="10" rx="2" fill="${b[2]}"/>${T(vx,y+9,nf(b[1]*100)+' %','tk','end')}</g>`});
 const ix=b0+bmax*.46/.6;
 o+=G('Čárkovaná čára: odhad z izotopů, měřítko pro modelové běhy.',`<path d="M${r1(ix)} ${r1(y0-3)}V${r1(y0+2*rh+13)}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 2"/>`);
 return o}
[['#figA',figA],['#figB',figB],['#figC',figC]].forEach(([id,f])=>{const el=$(id);if(el){const ro=new ResizeObserver(f);ro.observe(el)}});

/* ---------- ideas ---------- */
const IDEAS=[
 ['Je sluneční záření důležité i během samotného deště?','Sporné: v jedné studii dominovaly tání při dešti na sníh v otevřeném terénu turbulentní toky [[gar14]], v jiné simulovaná čistá radiace [[maz08]]. Plán proto stojí na energii pohlcené před srážkovou událostí.','sporné'],
 ['Kdy u Davosu dochází k dešti na sníh?','Události deště na sníh s velkým odtokem ze sněhové pokrývky jsou častější na podzim a koncem jara; v zimě sněhová pokrývka obvykle část deště zadrží [[wurT]]. Před sezonou spočítat události v lednu až dubnu v nadmořské výšce dolní části údolí Dischma ze záznamů IMIS a MeteoSwiss; experimenty zajistí článek B i v suchém roce.','spočítat'],
 ['Vyplavuje déšť nečistoty, nebo je koncentruje?','Většina dokladů ukazuje na zadržení a povrchové obohacení [[doh13]] [[che26]], s částečným vyplavením jemných sazí [[con96]]. Studii zaměřenou na déšť na sníh jsme nenašli; než mezeru uvedeme, je třeba ji ověřit ve Web of Science a Scopus.','mezera k ověření'],
 ['Experiment s řízeným ztmavením','Rozprostření známé hmotnosti místního minerálního prachu na jedné ploše poskytne čistý kontrast pro články A a B. Vyžaduje souhlas SLF a vlastníka pozemku.','k projednání'],
 ['Jak často přichází saharský prach?','Silné události (modelovaná depozice přes 800 mg m⁻² v Torgnonu) zasáhly západní Alpy v únoru 2014 a v dubnu 2016 [[dim19]]; událost z února 2021 byla vzorkována na 70 místech a zanechala více prachu na jižně orientovaných svazích [[dum23]]. Ověřený počet událostí za rok jsme nenašli.','neověřená četnost'],
 ['Černý uhlík se v přítomnosti prachu obtížně měří','Prach ruší termo-optické metody stanovení černého uhlíku, proto může být rozumnější začít gravimetrickým stanovením prachu a optickou absorpcí. Rozhodnout s laboratoří.','volba metody'],
 ['Mikroplasty ve sněhu u Davosu','Sníh z Davosu patřil ke vzorkům studie, která našla mikroplasty ve 20 z 21 vzorků sněhu od Alp po Arktidu [[bgm19]]. Zda ovlivňují albedo, nebylo testováno. Volitelné, s přísnou kontrolou kontaminace.','volitelné'],
 ['Ladění poklesu albeda z družic v SLF','Asimilace pokrytí sněhem ze Sentinel-2, která ladí pokles albeda, snížila chybu pokrytí sněhem během tání v pozorovaných místech zhruba o polovinu [[obe26]]. Albedo z UAV by mohlo tytéž parametry omezit přímo, což je přirozené propojení se skupinou Snow Hydrology.','příležitost'],
 ['Drsnost a sluneční misky (suncups)','Drsnost a nečistoty společně snižují albedo na lokalitě Weissfluhjoch o 0,02–0,15 a je obtížné je od sebe oddělit [[car26]]. Drsnost by mohla zachytit fotogrammetrie ze stejných letů; přesnost je třeba otestovat.','příležitost'],
 ['Další sezony v rámci CryoSCOPE','Klíčovými oblastmi (cold spots) projektu CryoSCOPE jsou mimo jiné Česko, finské Laponsko, Island, indický Himálaj, švýcarské Alpy, Norsko a Špicberky [[cryo]], ČZU je partnerem. SLF v seznamu CORDIS není, ale profil Harshe Berii na SLF uvádí CryoSCOPE mezi jeho projekty; jeho role je otázkou pro dnešek. Stejný protokol by tam mohl běžet v letech 2028–2029.','pozdější roky'],
 ['Sněžné řasy v českých horách','Roman Juras studuje kvetení řas v lesích Krkonoš (EGU 2025). Kvetení vyžaduje dlouhá období tání, proto je v Davosu v lednu až květnu nepravděpodobné, ale relevantní pro českou sezonu.','pozdější roky'],
 ['Lyzimetr a izotopová laboratoř','Weissfluhjoch má lyzimetr o ploše 5 m²; stav níže položených lyzimetrů u Davosu je neověřený. Zeptat se ČVUT LWIA a WSL na dlouhodobou přesnost a cenu za vzorek; evropskou ceníkovou cenu jsme nenašli.','k vyjasnění']];
$('#ideaList').innerHTML=IDEAS.map(i=>`<div class="idea"><h4>${esc(i[0])}</h4><p>${cite(i[1])}</p><div class="st">${esc(i[2])}</div></div>`).join('');
}
