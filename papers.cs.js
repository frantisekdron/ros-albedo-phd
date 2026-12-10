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
['wan16','Wang et al. 2016','Wang W., Zender C. S., van As D., Smeets P. C. J. P. et al. (2016). A retrospective, iterative, geometry-based (RIGB) tilt-correction method for radiation observed by automatic weather stations on snow-covered surfaces: application to Greenland. The Cryosphere 10, 727–741.','10.5194/tc-10-727-2016'],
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
{id:'paperA',tag:'Článek A · Měření · Davos, leden–květen 2027',
 t:'Albedo sezonního alpského sněhu z UAV v metrovém měřítku od poloviny zimy do odtání: variabilita, řídicí faktory a otisk nečistot pohlcujících světlo',
 q:'Jak výrazně se albedo sněhu liší v rámci jednoho svahu během jedné sezony a co tyto rozdíly způsobuje?',
 chips:['cílový časopis: The Cryosphere nebo Remote Sensing of Environment','data: sezona 2027','rukopis: podzim 2027'],
 why:'Albedo určuje, kolik slunečního záření sníh pohltí: pokles z 0,85 na 0,65 více než zdvojnásobí pohlcený podíl, z 15 % na 35 %. Stanice měří albedo v jednom bodě a družice v rozlišení 10–500 m, takže žádný z těchto zdrojů nezachytí prostorový vzor v metrovém měřítku, který vytváří stáří sněhu, terén, zastínění lesem a prach. Nad rovinnou loukou s čerstvým sněhem poskytly hyperspektrální odhady z UAV širokopásmové albedo, které se od pozemního měření lišilo méně než o 1 % [[ski23]]; na svazích v chybě převládá vliv stopy (zorného pole) senzoru, náklonu a terénu [[mul22]] [[mod26]]. U Davosu poskytly profily albeda z dronu v kombinaci s modelem Groundeye albedo na úrovni povrchu 0,54–0,98 v závislosti na čase, sklonu, orientaci svahu a terénu a ukázaly, že albedo měřené dronem se mění s výškou letu [[mod26]]. Chybí celosezonní záznam albeda sezonního sněhu z UAV s rozlišením jednotlivých událostí a s prostorově souběžnými vzorky nečistot a mikrostruktury. Naše vyhledávání žádný takový nenašlo (nejde o systematickou rešerši; je třeba ověřit).',
 rq:['<b>RQ1 Variabilita.</b> V jakém prostorovém měřítku se albedo mění a jak se to vyvíjí od ledna do odtání? <i>H1:</i> prostorový rozptyl během jara roste a po každém sněžení prudce klesne.',
  '<b>RQ2 Řídicí faktory.</b> Jakou část rozptylu vysvětlují velikost zrn, obsah nečistot, kapalná voda, osvětlení a zápoj korun? <i>H2:</i> v polovině zimy dominuje velikost zrn; na jaře převládnou nečistoty a kapalná voda, nejvýrazněji po událostech depozice prachu.',
  '<b>RQ3 Měřítko.</b> Jaká část variability albeda zanikne v pixelu Sentinel-2 o velikosti 20 m nebo v pixelu Landsat o velikosti 30 m?'],
 design:['<b>Kde:</b> dvě plochy o rozloze 0,3–1 km² v dolní části údolí Dischma, jedna na otevřeném svahu a jedna na okraji lesa, a k tomu stanice Weissfluhjoch jako vysokohorská reference s měřenou radiací [[wfj]].',
  '<b>Jak často:</b> jeden pravidelný let na plochu týdně kolem slunečního poledne za jasné oblohy a při výšce Slunce nad zhruba 20°, k tomu lety po událostech: sněžení, depozici prachu a dešti na sníh. Dopadající krátkovlnné záření měří vodorovně ustavený pozemní pyranometr; palubní senzor orientovaný vzhůru se koriguje na náklon [[wan16]].',
  '<b>Senzory:</b> dvojice pyranometrů orientovaných vzhůru a dolů pro širokopásmové albedo podél transektů (90 % signálu senzoru orientovaného dolů pochází z okruhu zhruba tří výšek letu, jde tedy o albedo na škále desítek metrů); multispektrální kamera s referenčním (kalibračním) panelem pro mapy v metrovém měřítku, korigované na sklon svahu [[pic20]], rozšířené za poslední pásmo kamery (asi 840 nm) modelem radiačního přenosu a kalibrované podle albeda z pyranometrů [[rya17]]; fotogrammetrie pro výšku sněhu a sklon (přesnost u Davosu 0,07–0,15 m na loukách [[bue16]]).',
  '<b>Pozemní validace:</b> na každé ploše jeden pevný albedometr s kontinuálním záznamem, který poskytuje denní albedo potřebné pro článek B; při každém letu 10–15 povrchových bodů zaměřených GNSS se vzorky nečistot z vrstev 0–2 cm a 2–10 cm, velikostí zrn, hustotou a obsahem kapalné vody; jednou týdně sněhová sonda (profil), včetně pohřbených prachových vrstev.'],
 analysis:'Variogramy udávají charakteristické délkové měřítko albeda pro každý termín. Model se smíšenými efekty nebo model náhodného lesa přiřadí albedo jednotlivým řídicím faktorům. Test radiačního uzávěru s modelem TARTES [[pic24]] nebo SNICAR [[fla07]], do něhož vstupuje měřená velikost zrn a obsah nečistot, ověří, zda je měřené albedo fyzikálně konzistentní, a oddělí vliv velikosti zrn od vlivu nečistot. Albedo snižuje také drsnost v podobě slunečních misek (suncups), kterou je obtížné odlišit od vlivu nečistot [[car26]]; mohla by ji zachytit fotogrammetrie ze stejných letů, dosažitelnou přesnost je však ještě třeba otestovat.',
 out:'Obr. 1 mapy albeda v průběhu sezony. Obr. 2 délkové měřítko albeda v závislosti na datu. Obr. 3 rozptyl vysvětlený jednotlivými řídicími faktory. Otevřená datová sada albeda, výšky sněhu a povrchových vzorků.',
 risk:'Ztracené letové dny (vítr, oblačnost): přednost mají lety po událostech a interval pravidelných letů se prodlouží. Nízké lednové Slunce (v poledne asi 22°): lety jen při výšce Slunce nad zhruba 20°, data ze zastíněného dna údolí a ze severních svahů se označí příznakem. Chyby z náklonu na strmých svazích: korekce náklonu z IMU a jen svahy se sklonem pod zhruba 30°. Pokud nebude k dispozici dron s albedometrem, použijí se multispektrální mapy kalibrované pozemními transekty s albedometrem.',
 fig:'A',cap:'Schéma. Vlevo: dron s dvojicí pyranometrů nad svahem; rastr albeda tmavne na okraji lesa a na prašné, osluněné ploše. Vpravo: ilustrační sezona, nejde o data. Sněžení albedo obnoví, prach a déšť ho snižují, prostorový rozptyl se na jaře zvětšuje.'},
{id:'paperB',tag:'Článek B · Procesy · přirozené události a zadešťovací experimenty se značenou vodou',
 t:'Déšť na ztmavlý sníh: jak předchozí albedo a nečistoty řídí zadržení, uvolnění a izotopovou signaturu deště v alpské sněhové pokrývce',
 q:'Změní tmavší povrch sněhu ve dnech před srážkovou událostí to, co sněhová pokrývka s deštěm udělá, a očistí déšť povrch?',
 chips:['cílový časopis: Hydrology and Earth System Sciences nebo Water Resources Research','data: 2027 (+ 2028 česká lokalita)','rukopis: 2028'],
 why:'Ve dvou českých středohořích nevedlo 82 % z 611 událostí deště na sníh k významnému zvýšení odtoku [[jur21]]. Zda se déšť zadrží, nebo uvolní, závisí na počátečním obsahu kapalné vody a výšce sněhové pokrývky, jak ukázalo více než 1 000 simulovaných událostí na 116 švýcarských lokalitách [[wur16]]. Tento počáteční stav vytváří energie pohlcená v předchozích dnech, takže závisí na albedu; pokud víme, nebylo však toto albedem řízené utváření výchozího stavu dosud změřeno. Pokud jde o nečistoty, většina dokladů ukazuje na jejich zadržení: v tajícím sněhu se dolů přesunulo jen 10–30 % částic, takže svrchních několik centimetrů se na arktických lokalitách obohatilo až zhruba pětinásobně [[doh13]]; velká část sazí byla vyplavena, zbytek však přetrval týdny a částice popela větší než 5 µm zůstaly [[con96]]; v pohoří Sierra Nevada zůstaly částice až do posledních dnů tání [[che26]]. Modely jako GLASS používají pevné koeficienty vymývání (0,2 pro černý uhlík, 0 pro prach) uplatněné na jakékoli proudění kapalné vody, bez členu specifického pro déšť [[zor25]]. Nenašli jsme žádnou studii o přerozdělení nečistot během deště na sníh (vyhledávání nebylo vyčerpávající; je třeba ověřit ve Web of Science a Scopus).',
 rq:['<b>RQ1 Výchozí stav.</b> Předpovídá krátkovlnné záření pohlcené před srážkovou událostí, vypočtené z měřeného albeda, chladový obsah a obsah kapalné vody na začátku deště a podíl zadrženého deště? <i>H1, dvě konkurenční hypotézy:</i> (a) tmavší plochy dosáhnou 0 °C a vlhkého stavu dříve a uvolní déšť dříve a ve větším podílu; (b) studený sníh propouští déšť rychle preferenčními cestami, zatímco zralý sníh ho zadržuje a promíchává [[jur17]].',
  '<b>RQ2 Povrch.</b> Co déšť udělá s albedem a nečistotami? <i>H2:</i> albedo okamžitě klesne (kapalná voda, zakulacování zrn); jemné částice se zčásti vyplaví, hrubý prach zůstane a koncentruje se na povrchu.',
  '<b>RQ3 Voda.</b> Jaký podíl výtoku tvoří dešťová voda a jak rychle dorazí? <i>H3:</i> více kapalné vody před deštěm urychlí odezvu, ale zpočátku sníží podíl vody události, protože nejdříve se vytlačí uložená voda [[jur17]].'],
 design:['<b>Zadešťovací experimenty:</b> Jurasův přenosný simulátor deště [[jur13]] s vodou značenou deuteriem [[jur16]] na izolovaných blocích o ploše 1 m². Hlavní varianta: řízené ztmavení známou hmotností místního minerálního prachu naneseného několik dní předem, ve srovnání s čistými kontrolními bloky, nejméně tři opakování každé varianty (pokud SLF a vlastník pozemku souhlasí); volitelně předběžné zvlhčení neznačenou vodou pro přímou změnu obsahu kapalné vody. Otevřené a zastíněné bloky a přirozené prachové skvrny se neliší jen albedem, proto slouží pouze jako případové studie. Stejná metoda u Davosu v roce 2015 ukázala, že déšť nikdy nepřekročil 86 % výtoku, s rychlým preferenčním prouděním v nezralém sněhu a pomalejší odezvou ve zralém sněhu, kde se nejprve vytlačila uložená voda [[jur17]]; zadešťování sněhu se stopovačem má počátky v práci [[fen01]].',
  '<b>U každého experimentu:</b> albedo před a po; profily teploty, hustoty a obsahu kapalné vody; vzorky nečistot po vrstvách před a po; výtok jímaný do sběrné vany u báze bloku každých 5–15 min; na závěr barvivo pro zmapování cest proudění.',
  '<b>Přirozené události (případové studie):</b> spouštěcí kritérium je předpověď ≥ 10 mm deště a hranice déšť–sníh nad plochou. Lety před a po, sněhová sonda před a do 24 h, sekvenční vzorky deště, vzorky výtoku a toku (Dischma v profilu Kriegsmatte [[mag25]]).'],
 analysis:'Podíl zadrženého deště v závislosti na předem pohlcené energii (denní albedo z pevných albedometrů × měřená radiace). Podíl vody události dvousložkovým směšováním s nejistotou [[gen98]] (Studentovo t-rozdělení pro malý počet vzorků) a bayesovským modelem HydroMix [[ber20]]. Předudálostním koncovým členem je předudálostní výtok, nikoli celkový sněhový profil, protože tání frakcionuje izotopy [[tay01]] [[rue19]]. Pokles albeda na událost a faktor obohacení nečistotami (povrchová koncentrace po / před). Role krátkovlnného záření během samotné srážkové události je sporná: v jedné studii v otevřeném terénu dominovaly turbulentní toky [[gar14]], v jiné simulovaná čistá radiace (včetně dlouhovlnné složky, s rozdíly mezi lokalitami) [[maz08]], plán proto stojí na předem pohlcené energii, jejíž role je jednoznačnější.',
 out:'Obr. 1 podíl vody události v závislosti na předem pohlcené energii. Obr. 2 profily nečistot před deštěm a po něm. Obr. 3 změna albeda na událost. Otestovaný vztah, který může článek C zabudovat do modelu.',
 risk:'Události deště na sníh s velkým odtokem ze sněhové pokrývky jsou častější na podzim a koncem jara a zimní sněhová pokrývka obvykle část deště zadrží [[wurT]]: řešením jsou níže položené plochy a experimenty, které zajistí data za každého počasí. Lyzimetr nemusí být k dispozici: nahradí ho izolované bloky se sběrnými vanami a vzorkování toku.',
 fig:'B',cap:'Schéma. Dva izolované sněhové bloky pod simulátorem deště dostávají stejný déšť značený deuteriem. Znázorněna je jedna ze dvou konkurenčních hypotéz (H1a): ztmavlý, vlhčí blok uvolní více deště a dříve. Podle H1b by studený blok mohl propouštět déšť rychleji preferenčními cestami. Vpravo: ilustrační průnikové křivky, nejde o data.'},
{id:'paperC',tag:'Článek C · Model · povodí Dischma',
 t:'Zlepší albedo ve vysokém rozlišení simulace odtoku při dešti na sníh? Albedo z měření UAV v distribuovaném sněhově-hydrologickém modelu ověřeném pomocí izotopů',
 q:'Pokud model zná skutečné albedo, předpovídá odtok při dešti na sníh lépe, a to ze správných důvodů?',
 chips:['cílový časopis: Hydrology and Earth System Sciences, Water Resources Research nebo Geoscientific Model Development','data: Dischma 2016–2023 + 2027','rukopis: 2028–2029'],
 why:'Distribuované modely odhadují albedo ze stáří sněhu a teploty, nebo ho přebírají z družicových dat hrubého rozlišení. Chyby albeda se kumulují do chyb chladového obsahu a obsahu kapalné vody v okamžiku, kdy začne pršet, tedy právě stavu, který řídí odtok při dešti na sníh [[wur16]]. V SLF snížila dvoukroková asimilace (výška sněhu ze stanic, poté pokrytí sněhem ze Sentinel-2, které ladí parametry poklesu albeda a přerozdělení sněhu) chybu pokrytí sněhem během tání v pozorovaných místech zhruba o polovinu [[obe26]], pokrytí sněhem je však pro albedo jen hrubým zástupným ukazatelem. Odtok při dešti na sníh v 58 švýcarských povodích byl simulován bez nečistot [[wur18]] a modely zahrnující nečistoty [[tuz17]] [[zor25]] nebyly, pokud víme, na déšť na sníh testovány. Samotný průtok neukáže, zda model funguje správně ze správných důvodů; pomáhají podíly vody události odvozené z izotopů [[ber26]].',
 rq:['<b>RQ1 Citlivost.</b> Jak moc se mezi scénáři albeda mění simulovaný chladový obsah a obsah kapalné vody na začátku deště a výsledný odtok?',
  '<b>RQ2 Úspěšnost.</b> Zlepší albedo z měření UAV simulaci kulminace, objemu, načasování a podílu vody události při událostech deště na sníh ve srovnání s dny suchého tání?'],
 design:['<b>Povodí:</b> Dischma (42,9 km², uzávěrový profil 1 671 m n. m.) s otevřenou hodinovou datovou sadou v rozlišení 100 m (vstupní meteorologická data, průtok a sníh) za roky 2016–2023, která neobsahuje pozorování albeda [[mag25]]. Plochy UAV z roku 2027 leží uvnitř povodí.',
  '<b>Model:</b> distribuovaný sněhový model energetické bilance s odtokem, např. Alpine3D [[leh06]] nebo FSM2 [[ess25]]; výběr společně s SLF. Žádný z nich neposkytuje podíl vody události bez rozšíření o stopovač vody, které je třeba doplnit nebo převzít z modelování zahrnujícího izotopy [[ber26]].',
  '<b>Scénáře:</b> S0 vlastní albedo modelu; S1 družicové albedo; S2 albedo z UAV ve dnech letů, rozšířené modelem řídicích faktorů z článku A; S3 jako S2 plus změna albeda zohledňující nečistoty a déšť z článku B. Model řídicích faktorů se kalibruje na plochách z roku 2027; scénáře běží pro rok 2027 a s družicovými vstupy pro období 2016–2023.',
  '<b>Validace:</b> výška sněhu z UAV, výška sněhu a vodní hodnota sněhu (SWE) ze stanic, průtok v profilu Kriegsmatte a podíly vody události z článku B a z izotopů v toku.'],
 analysis:'Skóre úspěšnosti rozdělená na události deště na sníh a dny suchého tání. Mapy chladového obsahu na začátku deště ukážou, kde chyby albeda hrají roli. Faktoriální uspořádání oddělí vliv albeda od vlivu srážkového vstupu, který je, jak naznačuje datová sada Dischma, stále podhodnocen [[mag25]].',
 out:'Obr. 1 hydrogramy událostí deště na sníh ve scénářích S0–S3. Obr. 2 zlepšení úspěšnosti v závislosti na chybě albeda. Obr. 3 mapy chladového obsahu na začátku deště.',
 risk:'Plochy UAV pokrývají méně než 1 km² z 42,9 km² povodí, a to v jediné sezoně: převod do většího měřítka modelem řídicích faktorů s kontrolou proti Sentinel-2. Záložní řešení: 1D SNOWPACK na plochách s měřeným albedem jako vstupem a se schématem preferenčního proudění [[wur17]], což stále umožní zodpovědět RQ1.',
 fig:'C',cap:'Schéma. Albedo z ploch měřených dronem se rozšíří na celé povodí a vstupuje do modelu. Vpravo: ilustrační hydrogram události deště na sníh. Simulace s albedem z UAV sleduje pozorovanou kulminaci a její podíl vody události odpovídá izotopům. Nejde o data.'}];

$('#paperList').innerHTML=ART.map(a=>`<article class="paper" id="${a.id}" data-c="${a.id}">
 <div class="sh"><div><div class="ptag">${a.tag}</div><h3 style="margin-top:6px">${esc(a.t)}</h3></div></div>
 <p class="pq">${esc(a.q)}</p><div class="chips">${a.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
 <div class="pgrid"><div>
  <div class="blk"><h4>Proč je to důležité a co chybí</h4><p>${cite(a.why)}</p></div>
  <div class="blk"><h4>Otázky a hypotézy</h4><ul>${a.rq.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
  <div class="blk"><h4>Uspořádání výzkumu</h4><ul>${a.design.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
 </div><div>
  <div class="pfig"><svg id="fig${a.fig}" role="img" aria-label="${esc(a.cap)}"></svg></div><p class="figcap">${esc(a.cap)}</p>
  <div class="blk"><h4>Analýza</h4><p>${cite(a.analysis)}</p></div>
  <div class="blk"><h4>Očekávané výstupy</h4><p>${cite(a.out)}</p></div>
  <div class="blk"><h4>Rizika a záložní řešení</h4><p>${cite(a.risk)}</p></div>
 </div></div></article>`).join('');

/* ---------- figures ---------- */
const T=(x,y,t,cls,anchor,extra)=>`<text x="${x}" y="${y}"${cls?` class="${cls}"`:''}${anchor?` text-anchor="${anchor}"`:''}${extra||''}>${t}</text>`;
function aCol(a){const t=Math.max(0,Math.min(1,(a-.5)/.4));const c1=[168,102,27],c2=[250,252,255];return `rgb(${c1.map((v,i)=>Math.round(v+(c2[i]-v)*t)).join(',')})`}
function season(){const d=[];let a=.86;for(let i=0;i<=150;i++){if([18,44,63,96].includes(i))a=Math.max(a,.88);if(i===75)a-=.12;if(i===110)a-=.07;a-=.0028+(i>90?.0022:0);a=Math.max(.42,a);d.push(a)}return d}
function figA(){const s=$('#figA'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;let o='';const narrow=W<520;
 const sw=narrow?W:W*.54,sh=narrow?H*.56:H;
 o+=`<defs><linearGradient id="skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--wlt)"/><stop offset="1" stop-color="var(--panel)"/></linearGradient><clipPath id="clA"><path d="M0 ${sh*.42} L${sw*.55} ${sh*.3} L${sw} ${sh*.5} L${sw} ${sh} L0 ${sh} Z"/></clipPath></defs>`;
 o+=`<rect width="${sw}" height="${sh}" fill="url(#skA)"/>`;
 o+=`<path d="M${sw*.35} ${sh*.32} L${sw*.62} ${sh*.08} L${sw*.9} ${sh*.34} Z" fill="var(--snow2)" opacity=".7"/>`;
 // albedo raster
 sd=21;const cs=Math.max(9,sw/30);o+=`<g clip-path="url(#clA)" data-tip="Mapa albeda v metrovém měřítku: tmavší buňky pohlcují více slunečního záření.">`;
 for(let y=sh*.28;y<sh;y+=cs)for(let x=0;x<sw;x+=cs){let a=.86-.02*rnd();const fx=x/sw,fy=(y-sh*.3)/(sh*.7);if(fx<.22)a-=.18*(1-fx/.22);const dx=fx-.66,dy=fy-.55;if(dx*dx+dy*dy<.03)a-=.17;a-=fy*.05;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs+.6).toFixed(1)}" height="${(cs+.6).toFixed(1)}" fill="${aCol(a)}"/>`}
 o+=`</g><path d="M0 ${sh*.42} L${sw*.55} ${sh*.3} L${sw} ${sh*.5}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
 // trees
 for(let i=0;i<6;i++){const x=sw*.02+i*sw*.035,y=sh*.47+i*4+((i*7)%11);o+=`<path d="M${x} ${y-sh*.13} L${x-9} ${y} L${x+9} ${y} Z" fill="var(--leaf)"/><rect x="${x-1.5}" y="${y}" width="3" height="6" fill="var(--soil)"/>`}
 o+=`<g data-tip="Okraj lesa: stín a opad jehličí snižují albedo.">${T(sw*.03,sh*.3,'okraj lesa','ax')}</g>`;
 // drone
 const dx=sw*.56,dy=sh*.12;o+=`<g data-tip="Dron s pyranometry orientovanými vzhůru a dolů a s multispektrální kamerou, létá jednou týdně kolem slunečního poledne."><path d="M${dx-6} ${dy+8} L${dx-sw*.16} ${sh*.62} L${dx+sw*.16} ${sh*.62} L${dx+6} ${dy+8} Z" fill="var(--water)" opacity=".12"/><line x1="${dx-24}" y1="${dy}" x2="${dx+24}" y2="${dy}" stroke="var(--ink)" stroke-width="3"/><ellipse cx="${dx-24}" cy="${dy-4}" rx="11" ry="2.4" fill="var(--mut)"/><ellipse cx="${dx+24}" cy="${dy-4}" rx="11" ry="2.4" fill="var(--mut)"/><rect x="${dx-8}" y="${dy-3}" width="16" height="10" rx="3" fill="var(--ink)"/><circle cx="${dx}" cy="${dy-7}" r="3" fill="var(--heat)"/><circle cx="${dx}" cy="${dy+10}" r="3" fill="var(--heat)"/></g>`;
 o+=T(dx+30,dy+4,narrow?'UAV':'albedometr na UAV',null,null);
 // sample points
 [[.3,.66],[.45,.78],[.62,.62],[.72,.84],[.86,.7],[.18,.8]].forEach(p=>{const x=sw*p[0],y=sh*p[1];o+=`<g data-tip="Povrchový vzorek zaměřený GNSS: nečistoty, velikost zrn, hustota, kapalná voda."><path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}" stroke="var(--ink)" stroke-width="2"/></g>`});
 o+=`<g data-tip="Prachem pokrytá, osluněná plocha">${T(sw*.66,sh*.56,'prach','ax','middle')}</g>`;
 // legend
 const lx=sw*.05,ly=sh-18,lw=Math.min(120,sw*.32);o+=`<defs><linearGradient id="lgA"><stop offset="0" stop-color="${aCol(.5)}"/><stop offset="1" stop-color="${aCol(.9)}"/></linearGradient></defs><rect x="${lx}" y="${ly}" width="${lw}" height="8" fill="url(#lgA)" stroke="var(--line)"/>${T(lx,ly-5,'albedo 0,5','ax')}${T(lx+lw,ly-5,'0,9','ax','end')}`;
 // chart
 const cx0=narrow?44:sw+40,cy0=narrow?sh+18:28,cw2=(narrow?W:W)-cx0-14,ch=(narrow?H-sh-18:H-28)-34;
 const d=season(),X=i=>cx0+i/150*cw2,Y=a=>cy0+(1-(a-.4)/.5)*ch;
 for(let v=.4;v<=.901;v+=.1)o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>${T(cx0-6,Y(v)+4,nf(v,1),'ax','end')}`;
 ['led','úno','bře','dub','kvě'].forEach((m,i)=>o+=T(X(i*30+15),cy0+ch+18,m,'ax','middle'));
 let up='',lo='';d.forEach((a,i)=>{const sp=.02+i/150*.09;up+=`${i?'L':'M'}${X(i).toFixed(1)} ${Y(Math.min(.9,a+sp)).toFixed(1)}`;lo=`L${X(i).toFixed(1)} ${Y(Math.max(.4,a-sp)).toFixed(1)}`+lo});
 o+=`<path d="${up}${lo}Z" fill="var(--water)" opacity=".14" data-tip="Prostorový rozptyl albeda na ploše (ilustrační)."/>`;
 o+=`<path d="M${d.map((a,i)=>X(i).toFixed(1)+' '+Y(a).toFixed(1)).join('L')}" fill="none" stroke="var(--water)" stroke-width="2.5" data-tip="Medián albeda na ploše (ilustrační)."/>`;
 [[44,'sněžení','var(--water)'],[75,'prach','var(--dust)'],[110,'déšť','var(--water)']].forEach(([i,l,c])=>{const x=X(i),y=Y(d[i]);o+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="var(--bg)" stroke-width="2"/>${T(x,i===44?y-12:y+20,l,'ax','middle',` style="fill:${c}"`)}`});
 o+=T(cx0+cw2,cy0+10,'ilustrační','ax','end');
 s.innerHTML=o}
function figB(){const s=$('#figB'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;let o='';const narrow=W<520;
 const sw=narrow?W:W*.54,sh=narrow?H*.58:H,gy=sh*.74;
 o+=`<rect width="${sw}" height="${gy}" fill="var(--panel)"/><rect y="${gy}" width="${sw}" height="${sh-gy}" fill="var(--soil)"/>`;
 const bw=sw*.3,bh=gy-sh*.36;
 [[sw*.08,'čistý, studený',0],[sw*.56,'ztmavlý, vlhký',1]].forEach(([bx,lab,dk])=>{
  const top=gy-bh;o+=`<g data-tip="${dk?'Ztmavlý blok: před experimentem pohltil více slunečního záření, je proto teplejší a vlhčí.':'Čistý blok: vysoké albedo, stále studený.'}">`;
  for(let i=0;i<5;i++)o+=`<rect x="${bx}" y="${top+bh*i/5}" width="${bw}" height="${bh/5}" fill="var(${i%2?'--snow2':'--snow'})" stroke="var(--line)"/>`;
  o+=`<rect x="${bx-3}" y="${top-2}" width="3" height="${bh+4}" fill="var(--mut)"/><rect x="${bx+bw}" y="${top-2}" width="3" height="${bh+4}" fill="var(--mut)"/>`;
  sd=dk?41:43;for(let i=0;i<(dk?30:5);i++)o+=`<circle cx="${bx+3+rnd()*(bw-6)}" cy="${top+1+rnd()*5}" r="${(1+rnd()*1.4).toFixed(1)}" fill="var(--dust)"/>`;
  if(dk)o+=`<rect x="${bx}" y="${top}" width="${bw}" height="${bh*.55}" fill="var(--water)" opacity=".14"/>`;
  const nf2=dk?4:2;sd=dk?7:9;for(let i=0;i<nf2;i++){const x=bx+bw*(i+.5)/nf2;let p=`M${x} ${top+3}`;const end=dk?gy:top+bh*.45;for(let yy=top+3;yy<end;yy+=12)p+=` L${(x+(rnd()-.5)*7).toFixed(1)} ${Math.min(end,yy+12).toFixed(1)}`;o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2" opacity=".8"/>`}
  o+=`</g><g data-tip="Sběrná vana a časované lahve: výtok vzorkovaný každých 5–15 min pro stanovení δ²H."><rect x="${bx-6}" y="${gy}" width="${bw+12}" height="7" fill="var(--ink)"/>`;
  for(let i=0;i<3;i++){const bx2=bx+bw*.15+i*bw*.3,fl=dk?[.9,.8,.6][i]:[.15,.3,.35][i],bh2=Math.min(34,(sh-gy)*.6);o+=`<rect x="${bx2}" y="${gy+12}" width="${bw*.18}" height="${bh2}" rx="3" fill="var(--bg)" stroke="var(--snow2)"/><rect x="${bx2}" y="${gy+12+bh2*(1-fl)}" width="${bw*.18}" height="${bh2*fl}" rx="2" fill="var(--water)" opacity=".85"/>`}
  o+=`</g>`+T(bx+bw/2,top-sh*.025,lab,'ax','middle')});
 // simulator
 o+=`<g data-tip="Přenosný simulátor deště (Juras et al. 2013) rozstřikující vodu značenou deuteriem s nastavenou intenzitou."><line x1="${sw*.5}" y1="${sh*.04}" x2="${sw*.5}" y2="${sh*.12}" stroke="var(--ink)" stroke-width="3"/><line x1="${sw*.14}" y1="${sh*.12}" x2="${sw*.86}" y2="${sh*.12}" stroke="var(--ink)" stroke-width="3"/>`;
 [sw*.23,sw*.71].forEach(x=>o+=`<path d="M${x-7} ${sh*.12}L${x+7} ${sh*.12}L${x+3} ${sh*.15}L${x-3} ${sh*.15}Z" fill="var(--ink)"/>`);
 o+=`</g>`;sd=5;o+=`<g data-tip="Značený déšť: δ²H daleko nad hodnotami jakékoli přírodní vody, takže každou kapku lze ve výtoku vystopovat.">`;
 [sw*.23,sw*.71].forEach(x=>{for(let i=0;i<12;i++){const xx=x+(rnd()-.5)*bw*.9;o+=`<line class="drop" x1="${xx}" y1="${sh*.16}" x2="${xx+(xx-x)*.25}" y2="${gy-bh-6}" style="stroke:var(--heat);animation-delay:${(-rnd()).toFixed(2)}s"/>`}});o+=`</g>`;
 o+=T(sw*.5,sh*.04+2,'déšť značený δ²H','ax','start',` dx="8"`);
 // chart
 const cx0=narrow?44:sw+40,cy0=narrow?sh+16:28,cw2=W-cx0-14,ch=(narrow?H-sh-16:H-28)-34;
 const X=t=>cx0+t/180*cw2,Y=f=>cy0+(1-f)*ch;
 for(let v=0;v<=1.001;v+=.25)o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>${T(cx0-6,Y(v)+4,nf(v*100)+'%','ax','end')}`;
 [0,60,120,180].forEach(t=>o+=T(X(t),cy0+ch+18,t+(t===180?' min':''),'ax','middle'));
 const cur=(k,lag,mx)=>{let p='';for(let t=0;t<=180;t+=4){const f=t<lag?0:mx*(1-Math.exp(-(t-lag)/k));p+=`${t?'L':'M'}${X(t).toFixed(1)} ${Y(f).toFixed(1)}`}return p};
 o+=`<path d="${cur(55,40,.35)}" fill="none" stroke="var(--mut)" stroke-width="2.5" stroke-dasharray="6 4" data-tip="Čistý, studený blok podle H1a: déšť znovu zamrzá a je zadržen; značené vody se objeví málo a pozdě. Podle H1b by mohl rychle proniknout preferenčními cestami (ilustrační)."/>`;
 o+=`<path d="${cur(25,8,.75)}" fill="none" stroke="var(--water)" stroke-width="3" data-tip="Ztmavlý, vlhký blok podle H1a: značený déšť dorazí brzy a jeho podíl během události roste (ilustrační)."/>`;
 o+=T(X(180),Y(.75)-8,'ztmavlý','ax','end',' style="fill:var(--water)"')+T(X(180),Y(.35)-8,'čistý','ax','end')+T(cx0+4,cy0+10,'podíl deště ve výtoku','ax');
 s.innerHTML=o}
function figC(){const s=$('#figC'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;let o='';const narrow=W<520;
 const sw=narrow?W:W*.46,sh=narrow?H*.52:H;
 o+=`<rect width="${sw}" height="${sh}" fill="var(--panel)"/>`;
 // catchment outline (elongated valley, north at top, outlet at bottom)
 const cx=sw*.5,pts=[[0,-.46],[.16,-.36],[.22,-.12],[.2,.12],[.13,.34],[.04,.46],[-.06,.44],[-.16,.3],[-.22,.06],[-.2,-.18],[-.13,-.38]];
 const P=pts.map(p=>[cx+p[0]*sh*1.05,sh*.5+p[1]*sh*.9]);const path='M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
 o+=`<defs><clipPath id="clC"><path d="${path}"/></clipPath></defs><g clip-path="url(#clC)" data-tip="Povodí Dischma (42,9 km²) v modelové síti; albedo rozšířené z ploch měřených dronem pomocí modelu řídicích faktorů z článku A.">`;
 sd=33;const cs=Math.max(8,sh/26);for(let y=0;y<sh;y+=cs)for(let x=0;x<sw;x+=cs){const fy=y/sh,fx=Math.abs(x-cx)/sw;let a=.62+fy*-.1+(1-fy)*.22-fx*.25+(rnd()-.5)*.06;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs+.5).toFixed(1)}" height="${(cs+.5).toFixed(1)}" fill="${aCol(a)}"/>`}
 o+=`</g><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 o+=`<path d="M${cx} ${sh*.08} C ${cx+8} ${sh*.3}, ${cx-10} ${sh*.6}, ${cx-2} ${sh*.9}" fill="none" stroke="var(--water)" stroke-width="2.5" data-tip="Tok Dischma"/>`;
 [[.47,.62],[.53,.72]].forEach((p,i)=>o+=`<rect x="${sw*p[0]-9}" y="${sh*p[1]-9}" width="18" height="18" fill="none" stroke="var(--heat)" stroke-width="2" stroke-dasharray="3 2" data-tip="Plocha UAV ${i+1}: týdenní mapy albeda (článek A)"/>`);
 o+=`<g data-tip="Vodoměrná stanice Kriegsmatte (uzávěrový profil 1 671 m n. m.): hodinový průtok a během událostí i vzorky toku na izotopy."><circle cx="${cx-2}" cy="${sh*.92}" r="6" fill="var(--water)" stroke="var(--bg)" stroke-width="2"/></g>`;
 o+=T(cx+12,sh*.95,'stanice','ax')+T(sw*.62,sh*.58,'plochy UAV','ax','start',' style="fill:var(--heat)"')+T(8,18,'S ↑','ax');
 // hydrograph
 const cx0=narrow?40:sw+40,cy0=narrow?sh+14:24,cw2=W-cx0-14,ch=(narrow?H-sh-14:H-24)-30,rb=ch*.22;
 const X=t=>cx0+t/72*cw2,Y=q=>cy0+rb+(1-q)*(ch-rb);
 sd=8;for(let t=10;t<30;t+=2){const r=(Math.sin((t-10)/20*Math.PI))*.9+.1;o+=`<rect x="${X(t)}" y="${cy0}" width="${cw2/36-1}" height="${rb*r}" fill="var(--water)" opacity=".55" data-tip="Intenzita deště (ilustrační)"/>`}
 o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)"/>`;
 [0,24,48,72].forEach(t=>o+=T(X(t),Y(0)+16,t+(t===72?' h':''),'ax','middle'));
 const hyd=(pk,lag,w,base)=>t=>base+pk*Math.exp(-(((t-lag)/w)**2));
 const obs=hyd(.78,30,9,.12),s0=hyd(.45,34,11,.12),s2=hyd(.74,31,9.5,.12);
 const line=(f,c,dash,wd,tp)=>{let p='';for(let t=0;t<=72;t+=1.5)p+=`${t?'L':'M'}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`;return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${wd}"${dash?` stroke-dasharray="${dash}"`:''} data-tip="${tp}"/>`};
 o+=line(s0,'var(--mut)','6 4',2.2,'S0: model s vlastním albedem, sněhová pokrývka na začátku deště příliš studená, kulminace příliš nízká a pozdní (ilustrační).');
 o+=line(s2,'var(--water)','',3,'S2: albedo z měření UAV, blíže pozorované kulminaci (ilustrační).');
 for(let t=3;t<=72;t+=4.5)o+=`<circle cx="${X(t)}" cy="${Y(obs(t))}" r="2.6" fill="var(--ink)" data-tip="Pozorovaný průtok (ilustrační)"/>`;
 o+=T(X(38),Y(.74)-6,'S2 albedo z UAV','ax','start',' style="fill:var(--water)"')+T(X(44),Y(.42),'S0 výchozí','ax','start');
 // inset bars: event-water share
 const ix=cx0+cw2*.66,iy=Y(.95),iw=cw2*.32;o+=T(ix,iy-4,'podíl deště','ax');
 [['izotopy',.46,'var(--ink)'],['S0',.22,'var(--mut)'],['S2',.42,'var(--water)']].forEach((b,i)=>{const y=iy+6+i*13;o+=`<rect x="${ix+52}" y="${y}" width="${(iw-56)*b[1]/.6}" height="9" fill="${b[2]}" data-tip="Podíl vody události: ${b[0]} ${nf(b[1]*100)} % (ilustrační)"/>${T(ix+48,y+8,b[0],'ax','end')}`});
 s.innerHTML=o}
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
 ['Další sezony v rámci CryoSCOPE','Klíčovými oblastmi (cold spots) projektu CryoSCOPE jsou české hory, finské Laponsko, švýcarské Alpy a indický Himálaj [[cryo]], ČZU je partnerem; zda se účastní i SLF, je otázkou pro dnešek. Stejný protokol by tam mohl běžet v letech 2028–2029.','pozdější roky'],
 ['Sněžné řasy v českých horách','Roman Juras studuje kvetení řas v lesích Krkonoš (EGU 2025). Kvetení vyžaduje dlouhá období tání, proto je v Davosu v lednu až květnu nepravděpodobné, ale relevantní pro českou sezonu.','pozdější roky'],
 ['Lyzimetr a izotopová laboratoř','Weissfluhjoch má lyzimetr o ploše 5 m²; stav níže položených lyzimetrů u Davosu je neověřený. Zeptat se ČVUT LWIA a WSL na dlouhodobou přesnost a cenu za vzorek; evropskou ceníkovou cenu jsme nenašli.','k vyjasnění']];
$('#ideaList').innerHTML=IDEAS.map(i=>`<div class="idea"><h4>${esc(i[0])}</h4><p>${cite(i[1])}</p><div class="st">${esc(i[2])}</div></div>`).join('');
}
