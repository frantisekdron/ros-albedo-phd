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
 need:['<b>Drone</b> with an upward and downward pyranometer pair (albedometer), ideally also a multispectral camera.','<b>Pilot:</b> an SLF pilot, or an EU drone pilot certificate that I obtain in the Czech Republic before the season.','<b>Access and permits</b> for two plots in the lower Dischma valley.','<b>Ground equipment:</b> a fixed albedometer per plot, GNSS, snow-pit kit and sample bottles.'],tag:'Paper A · Measure · proposal, needs a drone · Davos, January–May 2027',
 note:'Proposal: this paper assumes that a drone with an albedometer, and a pilot, are available at SLF. That is one of the questions for Dr. Beria.',
 t:'Metre-scale UAV albedo of seasonal Alpine snow from mid-winter to melt-out: variability, drivers and the imprint of light-absorbing impurities',
 q:'How much does snow albedo vary across one slope over one season, and what makes it vary?',
 chips:['target: The Cryosphere or Remote Sensing of Environment','data: 2027 season','draft: autumn 2027'],
 why:'Albedo controls how much sunlight snow absorbs: a fall from 0.85 to 0.65 more than doubles the absorbed share, from 15 % to 35 %. Stations measure albedo at one point and satellites at 10–500 m, so neither sees the metre-scale pattern created by snow age, terrain, forest shade and dust. Over a flat meadow of fresh snow, UAV hyperspectral retrievals gave broadband albedo within 1 % of a ground measurement [[ski23]]; on slopes, sensor footprint, tilt and terrain dominate the error [[mul22]] [[mod26]]. Near Davos, drone albedo profiles combined with the Groundeye model gave ground albedo of 0.54–0.98 depending on time, slope, aspect and terrain, and showed that drone albedo changes with flight height [[mod26]]. What is missing is a season-long, event-resolved UAV albedo record of seasonal snow with co-located impurity and microstructure samples. Our searches found none (not a systematic review; to be confirmed).',
 rq:['<b>RQ1 Variability.</b> At what spatial scale does albedo vary, and how does that change from January to melt-out? <i>H1:</i> spatial variance grows through spring and collapses after each snowfall.',
  '<b>RQ2 Drivers.</b> How much of the variance do grain size, impurity content, liquid water, illumination and canopy explain? <i>H2:</i> grain size dominates in mid-winter; impurities and liquid water take over in spring, most strongly after dust events.',
  '<b>RQ3 Scale.</b> How much albedo variability disappears in a 20 m Sentinel-2 or 30 m Landsat pixel?'],
 design:['<b>Where:</b> two plots of 0.3–1 km² in the lower Dischma valley, one open slope and one forest edge, plus the Weissfluhjoch station as a high reference with measured radiation [[wfj]].',
  '<b>How often:</b> one routine flight per plot and week near solar noon under clear sky with the sun higher than about 20°, plus event flights after snowfall, dust deposition and rain-on-snow. Incoming shortwave comes from a levelled ground pyranometer; the airborne upward sensor is tilt-corrected [[mul22]].',
  '<b>Sensors:</b> an upward and downward pyranometer pair for broadband albedo along transects (90 % of the downward signal comes from within about three flight heights, so this is albedo over tens of metres); a multispectral camera with a reflectance panel for metre-scale maps, slope-corrected [[pic20]], extended beyond the camera’s last band (about 840 nm) with a radiative transfer model, and calibrated against the pyranometer albedo [[rya17]]; photogrammetry for snow depth and slope (accuracy near Davos 0.07–0.15 m on meadows [[bue16]]).',
  '<b>Ground truth:</b> one fixed albedometer per plot logging continuously, which gives the daily albedo that Paper B needs; per flight 10–15 GNSS-marked surface points with impurity samples at 0–2 cm and 2–10 cm, grain size, density and liquid water; a weekly snow pit, including buried dust layers.'],
 analysis:'Variograms give the characteristic length scale of albedo on each date. A mixed-effects or random-forest model attributes albedo to its drivers. A radiative closure test with TARTES [[pic24]] or SNICAR [[fla07]], fed with measured grain size and impurities, checks whether the measured albedo is physically consistent and separates the grain-size from the impurity effect. Suncup roughness also lowers albedo and is hard to separate from impurities [[car26]]; photogrammetry from the same flights may resolve it, with the achievable accuracy still to be tested.',
 out:'Fig. 1 albedo maps through the season. Fig. 2 length scale of albedo against date. Fig. 3 variance explained by each driver. An open dataset of albedo, snow depth and surface samples.',
 risk:'Lost flight days (wind, cloud): event flights take priority and the cadence is relaxed. Low January sun (about 22° at noon): flights only above about 20° solar elevation, shaded valley floor and north slopes flagged. Tilt errors on steep slopes: IMU tilt correction and slopes below about 30°. If an albedometer drone is not available, multispectral maps calibrated with ground albedometer transects.',
 fig:'A',cap:'Schematic. (a) Drone with pyranometer pair over a slope; the albedo raster darkens at the forest edge and on a dusty, sun-exposed patch. (b) An illustrative season, not data. Snowfall resets albedo, dust and rain lower it, spatial spread widens in spring.'},
{id:'paperB',
 need:['<b>Rain simulator</b> (portable, ČZU) and deuterium-labelled water.','<b>Isotope analyses</b> of rain, outflow and stream samples (δ¹⁸O, δ²H): ČVUT LWIA in Prague or the WSL lab.','<b>Place and permission</b> for sprinkling experiments on undisturbed snow near Davos.','<b>Sampling material:</b> sealed bottles for water samples and local mineral dust for the darkened blocks.'],tag:'Paper B · Process · natural events and labelled sprinkling experiments',
 t:'Rain on darkened snow: how antecedent albedo and impurities control the retention, release and isotopic signature of rain in an Alpine snowpack',
 q:'Does a darker snow surface in the days before a storm change what the snowpack does with the rain, and does the rain clean the surface?',
 chips:['target: Hydrology and Earth System Sciences or Water Resources Research','data: 2027 (+ 2028 Czech site)','draft: 2028'],
 why:'In two Czech low-mountain ranges, 82 % of 611 rain-on-snow events gave no significant runoff increase [[jur21]]. Whether rain is stored or released depends on the initial liquid water content and depth of the snowpack, as shown by more than 1 000 simulated events at 116 Swiss sites [[wur16]]. That initial state is built by the energy absorbed in the days before, so it depends on albedo, yet, to our knowledge, the albedo-driven preconditioning has not been measured. On the impurity side most evidence shows retention: only 10–30 % of the particles in melting snow moved down, so the top few centimetres enriched up to about fivefold at Arctic sites [[doh13]]; much soot was flushed but a residual persisted for weeks, and ash particles above 5 µm stayed [[con96]]; in the Sierra Nevada particles stayed until the last days of melt [[che26]]. Models such as GLASS use fixed scavenging factors (0.2 for black carbon, 0 for dust) applied to any liquid flow, with no rain-specific term [[zor25]]. We found no study of impurity redistribution during rain-on-snow (search not exhaustive; to be confirmed in Web of Science and Scopus).',
 rq:['<b>RQ1 Preconditioning.</b> Does the shortwave absorbed before the storm, computed from measured albedo, predict cold content and liquid water at rain onset and the share of rain retained? <i>H1, two competing hypotheses:</i> (a) darker plots reach 0 °C and wet conditions earlier and release rain sooner and in larger proportion; (b) cold snow passes rain quickly along preferential paths while ripe snow stores and mixes it [[jur17]].',
  '<b>RQ2 Surface.</b> What does rain do to albedo and impurities? <i>H2:</i> albedo drops immediately (liquid water, grain rounding); fine particles are partly flushed, coarse dust stays and concentrates at the surface.',
  '<b>RQ3 Water.</b> What share of outflow is rain, and how fast does it arrive? <i>H3:</i> more antecedent liquid water speeds the response but initially lowers the event-water share, because stored water is displaced first [[jur17]].'],
 design:['<b>Sprinkling experiments:</b> Juras’s portable rain simulator [[jur13]] with deuterium-labelled water [[jur16]] on isolated 1 m² blocks. Core treatment: controlled darkening with a known mass of local mineral dust applied days before, against clean control blocks, at least three replicates each (if SLF and the landowner agree); optionally pre-wetting with unlabelled water to vary liquid water directly. Open vs. shaded blocks and natural dust patches differ in more than albedo, so they serve as case studies only. The same method near Davos in 2015 found that rain never exceeded 86 % of outflow, with signs of fast preferential flow in non-ripe snow and a slower response in ripe snow; at the start of every experiment, stored liquid water was pushed out first [[jur17]]. Earlier tracer sprinkling on snow includes [[fen01]].',
  '<b>Per experiment:</b> albedo before and after; profiles of temperature, density and liquid water; impurity samples by layer before and after; outflow collected in a pan at the block base every 5–15 min; dye at the end to map flow paths.',
  '<b>Natural events (case studies):</b> trigger at forecast ≥ 10 mm rain with the rain–snow line above the plot. Flights before and after, pit before and within 24 h, sequential rain samples, outflow and stream samples (Dischma at Kriegsmatte [[mag25]]).'],
 analysis:'Retention ratio against antecedent energy (daily albedo from the fixed albedometers × measured radiation). Event-water share by two-component mixing with uncertainty [[gen98]] (Student t for small sample numbers) and the Bayesian HydroMix [[ber20]]. The pre-event end-member is pre-event outflow, not the bulk snow profile, because melt fractionates isotopes [[tay01]] [[rue19]]. Albedo drop per event and an impurity enrichment factor (surface concentration after / before). Shortwave during the storm itself is contested, with turbulent fluxes dominating in open terrain in one study [[gar14]] and simulated net radiation (including longwave, varying by site) in another [[maz08]], so the plan rests on the antecedent energy, which is less ambiguous.',
 out:'Fig. 1 event-water share against antecedent absorbed energy. Fig. 2 impurity profiles before and after rain. Fig. 3 albedo change per event. A tested relationship that Paper C can put into a model.',
 risk:'Rain-on-snow with large snowpack runoff is commoner in autumn and late spring, and winter snowpacks usually keep part of the rain [[wurT]]: lower plots, and the experiments guarantee data whatever the weather. A lysimeter may not be available: isolated blocks with collection pans and stream sampling replace it.',
 fig:'B',cap:'Schematic. (a) Two isolated snow blocks under the rain simulator receive the same deuterium-labelled rain. Shown is one of two competing hypotheses (H1a): the darkened, wetter block releases more rain, sooner. Under H1b the cold block could pass rain faster along preferential paths. (b) Illustrative breakthrough curves, not data.'},
{id:'paperC',
 need:['<b>Data and results of Paper B</b>, and the albedo of Paper A if it runs.','<b>A running catchment model</b> at SLF (e.g. Alpine3D or FSM2) and help to set it up.','<b>Open Dischma data 2016–2023</b> (forcing, discharge, snow) [[mag25]].'],tag:'Paper C · Backup proposal · Model · Dischma catchment',
 note:'Backup proposal: it builds on the data and results of Paper B and needs a running catchment model, so it is the least certain part of the plan.',
 t:'Does high-resolution albedo improve rain-on-snow runoff simulations? UAV-informed albedo in a distributed snow-hydrological model, validated with isotopes',
 q:'If a model knows the real albedo, does it predict rain-on-snow runoff better, and for the right reasons?',
 chips:['target: Hydrology and Earth System Sciences, Water Resources Research or Geoscientific Model Development','data: Dischma 2016–2023 + 2027','draft: 2028–2029'],
 why:'Distributed models estimate albedo from snow age and temperature, or take it from coarse satellite data. Errors in albedo accumulate into errors of cold content and liquid water at the moment rain starts, a state that, together with snow depth, strongly influences rain-on-snow runoff [[wur16]]. At SLF, a two-step assimilation (station snow depth, then Sentinel-2 snow cover tuning albedo-decay and redistribution parameters) cut the snow-cover error during melt by about half at observed locations [[obe26]], but snow cover is a coarse proxy for albedo. Rain-on-snow runoff in 58 Swiss catchments has been simulated without impurities [[wur18]], and, to our knowledge, impurity-aware models [[tuz17]] [[zor25]] have not been tested on rain-on-snow. Discharge alone cannot tell whether a model is right for the right reasons; isotope-derived event-water shares help [[ber26]].',
 rq:['<b>RQ1 Sensitivity.</b> How much do simulated cold content and liquid water at rain onset, and the resulting runoff, change between albedo scenarios?',
  '<b>RQ2 Skill.</b> Does UAV-informed albedo improve peak, volume, timing and event-water share of rain-on-snow events, compared with dry melt days?'],
 design:['<b>Catchment:</b> Dischma (42.9 km², outlet 1 671 m) with an open hourly 100 m dataset of forcing, discharge and snow for 2016–2023, which has no albedo observations [[mag25]]. The 2027 UAV plots sit inside it.',
  '<b>Model:</b> a distributed energy-balance snow model with runoff, e.g. Alpine3D [[leh06]] or FSM2 [[ess25]]; choice with SLF. Neither gives an event-water share without a water-tracer extension, which has to be added or borrowed from isotope-enabled modelling [[ber26]].',
  '<b>Scenarios:</b> S0 the model’s own albedo; S1 satellite albedo; S2 UAV albedo on flight days, extended with the driver model from Paper A; S3 S2 plus impurity- and rain-aware albedo change from Paper B. The driver model is calibrated on the 2027 plots; the scenarios run for 2027 and, with satellite inputs, for 2016–2023.',
  '<b>Validation:</b> UAV snow depth, station snow depth and SWE, discharge at Kriegsmatte, and event-water shares from Paper B and stream isotopes.'],
 analysis:'Skill scores split into rain-on-snow events and dry melt days. Maps of cold content at rain onset show where albedo errors matter. A factorial set-up separates the effect of albedo from that of precipitation input, which the Dischma dataset suggests is still underestimated [[mag25]].',
 out:'Fig. 1 hydrographs of rain-on-snow events under S0–S3. Fig. 2 skill gain against albedo error. Fig. 3 maps of cold content at rain onset.',
 risk:'The UAV plots cover at most about 2 km² of the 42.9 km² catchment, in a single season: upscaling with the driver model, checked against Sentinel-2. Fallback: 1-D SNOWPACK at the plots forced with measured albedo and using the preferential-flow scheme [[wur17]], which still answers RQ1.',
 fig:'C',cap:'Schematic. (a) Albedo from the drone plots is extended over the catchment and fed to the model. (b) Illustrative rain-on-snow hydrograph: the UAV-informed run follows the observed peak. (c) Its event-water share matches the isotopes. Not data.'}];

$('#paperList').innerHTML=ART.map(a=>`<article class="paper" id="${a.id}" data-c="${a.id}">
 <div class="sh"><div><div class="ptag">${a.tag}</div><h3 style="margin-top:6px">${esc(a.t)}</h3></div></div>
 <p class="pq">${esc(a.q)}</p><div class="chips">${a.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>${a.note?`<p class="pnote">${cite(a.note)}</p>`:''}
 <div class="pgrid"><div>
  <div class="blk"><h4>Why it matters and what is missing</h4><p>${cite(a.why)}</p></div>
  <div class="blk"><h4>Questions and hypotheses</h4><ul>${a.rq.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
  <div class="blk"><h4>Design</h4><ul>${a.design.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
 </div><div>
  <div class="pfig"><svg id="fig${a.fig}" role="img" aria-label="${esc(a.cap)}"></svg></div><p class="figcap">${esc(a.cap)}</p>
  <div class="blk"><h4>Analysis</h4><p>${cite(a.analysis)}</p></div>
  <div class="blk"><h4>Expected outputs</h4><p>${cite(a.out)}</p></div>
  <div class="blk"><h4>Risks and fallback</h4><p>${cite(a.risk)}</p></div>
  ${a.need?`<div class="blk need"><h4>What is needed</h4><ul>${a.need.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>`:''}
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
const ILL='illustrative',ILLTIP='Illustrative curves and values, not data.',RAIN='rain';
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
 o+=G('Schematic Alpine slope in the lower Dischma valley, not to scale.',`<rect x="${X0}" y="${Y0}" width="${w}" height="${r1(top+h*.08)}" fill="url(#skA)"/><path d="${crPath(rid,false)}L${X0+w} ${r1(top+h*.1)}L${X0} ${r1(top+h*.1)}Z" fill="var(--snow2)" opacity=".75"/><path d="${crPath(rid,false)}" fill="none" stroke="var(--line)"/>`);
 const sx=X0+w*(wide?.88:.93),sy=Y0+(wide?h*.085:h*.15);let ray='';for(let k=0;k<8;k++){const a=k*Math.PI/4;ray+=`M${r1(sx+Math.cos(a)*10)} ${r1(sy+Math.sin(a)*10)}L${r1(sx+Math.cos(a)*13.5)} ${r1(sy+Math.sin(a)*13.5)}`}
 o+=G('Sun: albedo is the share of incoming sunlight that snow reflects; the rest is absorbed and warms the snowpack.',`<circle cx="${r1(sx)}" cy="${r1(sy)}" r="7" fill="var(--dlt)" stroke="var(--dust)" stroke-width="1.3"/><path d="${ray}" stroke="var(--dust)" stroke-width="1.3" stroke-linecap="round"/>`);
 // slope: metre-scale albedo raster
 let sl=`M${X0} ${r1(yc(0))}`;for(let k=1;k<=24;k++)sl+=`L${r1(X0+w*k/24)} ${r1(yc(k/24))}`;sl+=`L${X0+w} ${yb}L${X0} ${yb}Z`;
 const du=[.71,.52],dr=[.15,.2];
 const fA=(x,y)=>{const u=Math.max(0,Math.min(1,(x-X0)/w)),c=yc(u);if(y<c-8)return null;const v=Math.max(0,(y-c)/(yb-c));
  let a=.868-.035*v+(fbm(u*7,v*4)-.5)*.04;
  if(u<.34)a-=.17*Math.pow((.34-u)/.34,1.4);
  const dd=Math.hypot((u-du[0])/dr[0],(v-du[1])/dr[1])+(fbm(u*9+3,v*7+11)-.5)*.75;a-=.17*(1-sstep(.45,1,dd));
  if(fbm(u*30+7,v*22)>.74)a-=.03;return a};
 o+=`<defs><clipPath id="clA"><path d="${sl}"/></clipPath></defs>`;
 o+=G('Metre-scale albedo map: darker cells absorb more sunlight.',`<g clip-path="url(#clA)">${raster(X0-6,top-8,X0+w+6,yb+6,3,fA,.6,.9,20,['bfA',wide?1.1:.9])}</g><path d="M${X0} ${r1(yc(0))}${sl.slice(sl.indexOf('L'),sl.lastIndexOf(`L${X0+w} ${yb}`))}" fill="none" stroke="var(--mut)" stroke-opacity=".5" stroke-width="1.2"/>`);
 // dust patch: hover area + label
 const pu=X0+w*du[0],pv=(u,v)=>yc(u)+(yb-yc(u))*v,pc=pv(du[0],du[1]),prx=w*dr[0]*.9,pry=(yb-yc(du[0]))*dr[1]*.85;
 const dlx=X0+w*(wide?.84:.86),dly=pc-pry-(wide?14:9);
 o+=G('Dust-laden, sun-exposed patch',`<ellipse cx="${r1(pu)}" cy="${r1(pc)}" rx="${r1(prx)}" ry="${r1(pry)}" fill="transparent"/>${LD(dlx-2,dly+3,pu+prx*.45,pc-pry*.55)}${T(dlx,dly,'dust',null,'start',` style="fill:${DINK}"`)}`);
 // forest edge
 const tr=[[.03,.03,.15],[.085,.02,.13],[.14,.012,.115],[.19,.01,.1],[.235,.012,.085],[.055,.15,.17],[.12,.12,.145],[.175,.1,.12],[.02,.3,.19],[.09,.27,.16]].map(t=>[t[0],t[1],t[2]*(wide?1:1.3)]).sort((a,b)=>a[1]-b[1]);
 let trees='',tt=1e9;tr.forEach(([u,v,f])=>{const x=X0+u*w,yB=pv(u,v),ht=f*h,hw=ht*.3;tt=Math.min(tt,yB-ht*.92);trees+=`<ellipse cx="${r1(x+ht*.32)}" cy="${r1(yB+1)}" rx="${r1(ht*.42)}" ry="${r1(ht*.06)}" fill="var(--ink)" opacity=".05"/><rect x="${r1(x-1.2)}" y="${r1(yB-ht*.14)}" width="2.4" height="${r1(ht*.14)}" fill="var(--soil)"/>`;
  let p='';for(let k=0;k<3;k++){const b=yB-ht*(.1+.26*k),t=b-ht*(.42-.04*k),ww=hw*(1-.24*k);p+=`M${r1(x)} ${r1(t)}L${r1(x+ww)} ${r1(b)}L${r1(x-ww)} ${r1(b)}Z`}trees+=`<path d="${p}" fill="var(--leaf)"/>`});
 const fey=Math.max(Y0+34,tt-6);
 o+=G('Forest edge: shade and needle litter lower albedo.',trees+T(wide?X0+10:X0+w*.265,wide?fey:yc(.265)-7,'forest edge'));
 // drone + footprint cone
 const dx=X0+w*.56,dy=Y0+h*(wide?.17:.19),fy=pv(.56,.56),frx=w*(wide?.2:.13),fry=Math.min(frx*.3,(yb-fy)*.6);
 o+=G('Footprint of the downward pyranometer: 90 % of its signal comes from within about three flight heights, so it measures albedo over tens of metres.',`<path d="M${r1(dx-3)} ${r1(dy+8)}L${r1(dx+3)} ${r1(dy+8)}L${r1(dx+frx)} ${r1(fy)}A${r1(frx)} ${r1(fry)} 0 0 1 ${r1(dx-frx)} ${r1(fy)}Z" fill="url(#fpA)"/><ellipse cx="${r1(dx)}" cy="${r1(fy)}" rx="${r1(frx)}" ry="${r1(fry)}" fill="var(--water)" fill-opacity=".08" stroke="var(--water)" stroke-width="1" stroke-dasharray="3 2.5"/>`);
 const k=wide?1:.9,ar=22*k,dl=TL(dx+ar+12,dy-2,'UAV albedometer',10,'hd');
 o+=G('Drone with up- and down-looking pyranometers and a multispectral camera, flown weekly at solar noon.',`<path d="M${r1(dx-ar)} ${dy}H${r1(dx+ar)}M${r1(dx-ar)} ${dy}v-3.5M${r1(dx+ar)} ${dy}v-3.5M${r1(dx-6)} ${dy+4}l-4 7h-3M${r1(dx+6)} ${dy+4}l4 7h3" stroke="var(--ink)" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="${r1(dx-ar)}" cy="${dy-4}" rx="${r1(11*k)}" ry="1.8" fill="var(--mut)" opacity=".75"/><ellipse cx="${r1(dx+ar)}" cy="${dy-4}" rx="${r1(11*k)}" ry="1.8" fill="var(--mut)" opacity=".75"/><rect x="${r1(dx-9)}" y="${dy-4}" width="18" height="8" rx="3" fill="var(--ink)"/><path d="M${r1(dx-4)} ${dy-4}a4 4 0 0 1 8 0z" fill="var(--snow)" stroke="var(--ink)" stroke-width=".8"/><path d="M${r1(dx-4)} ${dy+4}a4 4 0 0 0 8 0z" fill="var(--snow)" stroke="var(--ink)" stroke-width=".8"/>${dl}`);
 // GNSS-marked surface samples
 const sp=(wide?[[.3,.42],[.45,.8],[.62,.3],[.79,.84],[.92,.56],[.19,.82]]:[[.3,.45],[.47,.82],[.66,.3],[.8,.86],[.94,.6],[.2,.8]]);let sm='';
 sp.forEach(p=>{const x=X0+w*p[0],y=pv(p[0],p[1]),c=`M${r1(x-3.5)} ${r1(y-3.5)}l7 7m0 -7l-7 7`;sm+=`<path d="${c}" stroke="var(--bg)" stroke-width="4" stroke-linecap="round"/><path d="${c}" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>`});
 if(wide){const q=sp[5],x=X0+w*q[0],y=pv(q[0],q[1]);sm+=LD(x+1,y+5,x+8,yb-20)+T(X0+10,yb-9,'surface samples')}
 o+=G('GNSS-marked surface sample: impurities, grain size, density, liquid water.',sm);
 o+=G('Panel a: drone survey of one slope (schematic, not to scale).',T(X0+10,Y0+18,'a','pl'));
 return o}
function chartA(X0,Y0,w,h){let o='';const L=X0+48,R=X0+w-14,T0=Y0+54,B0=Y0+h-28;
 const d=season(),X=i=>L+i/150*(R-L),Y=a=>T0+(1-(a-.4)/.5)*(B0-T0),sp=i=>.02+i/150*.09;
 // axes: albedo + colour scale of panel a; months 2027
 let ax=T(X0+10,Y0+18,'b','pl')+T(X0+28,Y0+18,'albedo','hd');
 for(let v=.4;v<=.901;v+=.1)ax+=`<path d="M${L} ${r1(Y(v))}H${R}" stroke="var(--line)"/>`+T(L-15,Y(v)+4,nf(v,1),'tk','end');
 o+=`<defs><linearGradient id="rmA" x1="0" y1="0" x2="0" y2="1">${[.9,.8,.7,.6,.5,.4].map((v,i)=>`<stop offset="${i/5}" stop-color="${aCol(v)}"/>`).join('')}</linearGradient></defs>`;
 o+=G('Albedo: the share of incoming sunlight that snow reflects. Fresh snow is high; old, wet or dusty snow is lower.',ax);
 o+=G('Colour scale of the albedo map in panel a.',`<rect x="${L-10}" y="${r1(Y(.9))}" width="5" height="${r1(Y(.4)-Y(.9))}" rx="1.5" fill="url(#rmA)" stroke="var(--line)" stroke-width=".6"/>`);
 let mx=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;for(let i=0;i<=150;i+=30)mx+=`<path d="M${r1(X(i))} ${B0}v4" stroke="var(--mut)"/>`;
 ['Jan','Feb','Mar','Apr','May'].forEach((m,i)=>mx+=T(X(i*30+15),B0+16,m,'tk','middle'));
 o+=G('Months of the 2027 field season, January to melt-out in May.',mx);
 o+=G(ILLTIP,T(R,Y0+18,ILL,'tk','end'));
 // spread band + median line, direct labels
 let up='',lo='';d.forEach((a,i)=>{up+=`${i?'L':'M'}${r1(X(i))} ${r1(Y(Math.min(.9,a+sp(i))))}`;lo=`L${r1(X(i))} ${r1(Y(Math.max(.4,a-sp(i))))}`+lo});
 const sx=X(100),sy=Y(.465),sst='spatial spread',sl=wrap(sst,(R-L)<230?10:30);
 o+=G('Spatial spread of albedo across the plot (illustrative).',`<path d="${up}${lo}Z" fill="var(--water)" opacity=".15"/>${LD(X(127),sy-11-(sl.length-1)*13,X(127),Y(d[127]-sp(127))+1)}${TL(sx,sy-(sl.length-1)*13,sst,(R-L)<230?10:30,'mu','middle')}`);
 const md='M'+d.map((a,i)=>r1(X(i))+' '+r1(Y(a))).join('L');
 o+=G('Plot-median albedo (illustrative).',`${HIT(md)}<path d="${md}" fill="none" stroke="var(--water)" stroke-width="2.2" stroke-linejoin="round"/>${LD(X(31),Y(.735)-10,X(31),Y(d[31])+1.5)}${T(X(31),Y(.735)+2,'plot median',null,'middle',' style="fill:var(--water)"')}`);
 // events: marker lane above plot, dashed guides down to curve
 const yl=T0-10,ly=T0-22;
 const glyph=(k,x)=>k==0?`<path d="M${r1(x)} ${yl-4}v8M${r1(x-3.5)} ${yl-2}l7 4M${r1(x-3.5)} ${yl+2}l7 -4" stroke="var(--water)" stroke-width="1.3" stroke-linecap="round"/>`:k==1?`<circle cx="${r1(x-2.6)}" cy="${yl+1.6}" r="1.7" fill="var(--dust)"/><circle cx="${r1(x+2.6)}" cy="${yl+1.6}" r="1.7" fill="var(--dust)"/><circle cx="${r1(x)}" cy="${yl-2.4}" r="1.7" fill="var(--dust)"/>`:`<path d="M${r1(x)} ${yl-5}C${r1(x+3.6)} ${yl},${r1(x+3.6)} ${yl+4.5},${r1(x)} ${yl+4.5}C${r1(x-3.6)} ${yl+4.5},${r1(x-3.6)} ${yl},${r1(x)} ${yl-5}Z" fill="var(--water)"/>`;
 const evt=(k,i)=>{const x=X(i),c=k==1?'var(--dust)':'var(--water)';return `<path d="M${r1(x)} ${yl+7}V${r1(Y(d[i])-5)}" stroke="${c}" stroke-opacity=".55" stroke-dasharray="1.5 2.5"/>${glyph(k,x)}<circle cx="${r1(x)}" cy="${r1(Y(d[i]))}" r="3.4" fill="${c}" stroke="var(--panel)" stroke-width="1.5"/>`};
 o+=G('Snowfall: fresh snow resets the albedo to a high value (illustrative).',[18,44,63,96].map(i=>evt(0,i)).join('')+T(X(44),ly,'snowfall',null,'middle',' style="fill:var(--water)"'));
 o+=G('Dust deposition, e.g. Saharan dust: albedo drops abruptly (illustrative).',evt(1,75)+T(X(75),ly,'dust',null,'middle',` style="fill:${DINK}"`));
 o+=G('Rain on snow: liquid water and grain rounding lower the albedo (illustrative).',evt(2,110)+T(X(110),ly,RAIN,null,'middle',' style="fill:var(--water)"'));
 return o}

/* ----- Figure B: sprinkling experiment on two snow blocks + illustrative breakthrough curves ----- */
function figB(){const s=$('#figB'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const L=split(W,H,.5);
 s.innerHTML=figCss('figB')+sceneB(...L.A,L.wide)+chartB(...L.B)+L.div}
function sceneB(X0,Y0,w,h,wide){let o='';
 const yB=Y0+(wide?36:30),top=Y0+h*(wide?.31:.34),bh=h*(wide?.29:.26),base=top+bh,gl=base+4;
 const btT=gl+(wide?13:10),btH=wide?32:Math.max(16,Math.min(26,h*.12)),labY=btT+btH+(wide?28:18);
 const cols=[[X0+w*.27,0],[X0+w*.73,1]],bw=Math.min(w*.3,104),x1=X0+12,x2=X0+w-12;
 // simulator frame, boom, nozzles
 o+=G('Portable rain simulator (Juras et al. 2013) spraying deuterium-labelled water at a set intensity.',`<path d="M${x1} ${r1(gl)}V${yB}M${x2} ${r1(gl)}V${yB}" stroke="var(--mut)" stroke-width="1.6"/><path d="M${x1} ${yB}H${x2}" stroke="var(--ink)" stroke-width="2.8" stroke-linecap="round"/>${cols.map(([cx])=>`<path d="M${r1(cx-6)} ${yB}h12l-3 6h-6z" fill="var(--ink)"/>`).join('')}`);
 // labelled rain: spray cones, animated drops
 sd=5;let rn='';cols.forEach(([cx])=>{const y1=yB+7,y2=top-6,hw=bw*.47;rn+=`<path d="M${r1(cx-3)} ${y1}L${r1(cx+3)} ${y1}L${r1(cx+hw)} ${r1(y2)}L${r1(cx-hw)} ${r1(y2)}Z" fill="var(--heat)" opacity=".07"/>`;
  for(let i=0;i<11;i++){const f=(rnd()-.5)*1.9;rn+=`<line class="drop" x1="${r1(cx+f*3)}" y1="${y1}" x2="${r1(cx+f*hw)}" y2="${r1(y2)}" style="stroke:var(--heat);animation-delay:${(-rnd()).toFixed(2)}s"/>`}});
 o+=G('Labelled rain: δ²H far above any natural water, so every drop can be traced in the outflow.',rn+T(X0+w/2,yB-11,'δ²H-labelled rain','hd','middle',' style="fill:var(--heat)"'));
 // ground under pans
 let gh='';for(let x=x1+4;x<x2-2;x+=6)gh+=`M${r1(x)} ${r1(gl+1)}l-4 5`;
 o+=G('Ground surface; outflow drains from the pans to the sampling bottles below.',`<path d="M${x1} ${r1(gl)}H${x2}" stroke="var(--mut)"/><path d="${gh}" stroke="var(--line)"/>`);
 cols.forEach(([cx,dk])=>{const bx=cx-bw/2;let b='';
  b+=`<rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="${r1(bh)}" fill="var(--snow)"/>`;
  [[.2,.07],[.47,.05],[.74,.09]].forEach(([f,t])=>b+=`<rect x="${r1(bx)}" y="${r1(top+bh*f)}" width="${r1(bw)}" height="${r1(bh*t)}" fill="var(--snow2)"/>`);
  sd=dk?11:13;let g='';for(let i=0;i<30;i++)g+=`M${r1(bx+2+rnd()*(bw-4))} ${r1(top+4+rnd()*(bh-7))}h.1`;
  b+=`<path d="${g}" stroke="color-mix(in oklab,var(--mut) 30%,var(--snow))" stroke-width="1.7" stroke-linecap="round"/>`;
  if(dk)b+=`<defs><linearGradient id="wetB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--water)" stop-opacity=".3"/><stop offset="1" stop-color="var(--water)" stop-opacity=".05"/></linearGradient></defs><rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="${r1(bh)}" fill="url(#wetB)"/>`;
  o+=G(dk?'Darkened block: absorbed more sun before the experiment, so it is warmer and wetter.':'Clean block: high albedo, still cold.',b);
  // flow fingers; refreezing front in clean block
  const nfg=dk?4:2,end=dk?base-1:top+bh*.42;sd=dk?7:9;let fp='';
  for(let i=0;i<nfg;i++){const x=bx+bw*(i+.5)/nfg,P=[[x,top+3]];for(let k=1;k<=5;k++)P.push([x+(rnd()-.5)*7,top+3+(end-top-3)*k/5]);fp+=`<path d="${crPath(P,false)}" fill="none" stroke="var(--water)" stroke-width="1.7" stroke-linecap="round" opacity=".85"/>`}
  o+=G('Preferential flow paths: rain moves down in fingers; dye at the end of each experiment maps them.',fp);
  if(!dk){const yI=top+bh*.46;o+=G('Refreezing front (H1a): rain freezes in the cold snow and is stored.',`<path d="M${r1(bx+bw*.1)} ${r1(yI)}q${r1(bw*.2)} -3 ${r1(bw*.4)} 0t${r1(bw*.4)} 0" fill="none" stroke="var(--ice)" stroke-width="2.6" stroke-linecap="round"/>`)}
  else{sd=41;let dp=`<rect x="${r1(bx)}" y="${r1(top)}" width="${r1(bw)}" height="3" fill="var(--dust)" opacity=".55"/>`;for(let i=0;i<30;i++)dp+=`<circle cx="${r1(bx+2+rnd()*(bw-4))}" cy="${r1(top+.5+rnd()*4)}" r="${(.8+rnd()*1.1).toFixed(1)}" fill="var(--dust)"/>`;
   o+=G('Dust spread on the surface days before the experiment darkens the block (controlled darkening).',dp)}
  o+=G('Side walls isolate each 1 m² block, so all of its outflow is collected.',`<rect x="${r1(bx-3)}" y="${r1(top-5)}" width="3" height="${r1(bh+5)}" fill="var(--mut)"/><rect x="${r1(bx+bw)}" y="${r1(top-5)}" width="3" height="${r1(bh+5)}" fill="var(--mut)"/>`);
  // block label + line style of panel b
  const lab=dk?'darkened, wet':'clean, cold',lw=18+6+tw(lab),lx=cx-lw/2;
  o+=G(dk?'Darkened block (solid brown line in panel b).':'Clean block (dashed grey line in panel b).',`<path d="M${r1(lx)} ${r1(labY-4)}h18" stroke="${dk?'var(--dust)':'var(--mut)'}" stroke-width="${dk?2.6:2}"${dk?'':' stroke-dasharray="5 3"'}/>${T(lx+24,labY,lab,'hd')}`);
 });
 // collection pans, timed bottles
 let bt='';cols.forEach(([cx,dk])=>{const vol=dk?[.86,.92,.9]:[.24,.36,.46],shr=dk?[.5,.68,.74]:[.05,.15,.3],bwid=Math.min(16,bw*.17),gap=bw*.3;
  bt+=`<rect x="${r1(cx-bw/2-6)}" y="${r1(base)}" width="${r1(bw+12)}" height="4" rx="1" fill="var(--ink)"/><path d="M${r1(cx)} ${r1(gl)}V${r1(btT-4)}M${r1(cx-gap)} ${r1(btT-4)}H${r1(cx+gap)}" stroke="var(--mut)" stroke-width="1.2" fill="none"/>`;
  for(let i=0;i<3;i++){const x=cx+(i-1)*gap,fh=(btH-3)*vol[i];bt+=`<path d="M${r1(x)} ${r1(btT-4)}v4" stroke="var(--mut)" stroke-width="1.2"/><rect x="${r1(x-bwid/2)}" y="${r1(btT)}" width="${r1(bwid)}" height="${r1(btH)}" rx="3" fill="var(--bg)" stroke="var(--mut)"/><rect x="${r1(x-bwid/2+1.5)}" y="${r1(btT+btH-1.5-fh)}" width="${r1(bwid-3)}" height="${r1(fh)}" rx="2" fill="color-mix(in oklab,var(--heat) ${Math.round(shr[i]*100)}%,var(--water))" opacity=".9" data-tip="Bottle colour: share of labelled rain in each sample (red = rain, blue = water already in the snow); left to right = later samples."/>`}});
 const ols='outflow samples',ol=wrap(ols,9);
 o+=G('Collection pan and timed bottles: outflow sampled every 5–15 min for δ²H.',bt+TL(X0+w/2,btT+btH/2+4-(ol.length-1)*6.5,ols,9,'mu','middle'));
  o+=G('Panel a: sprinkling experiment on two isolated snow blocks (schematic).',T(X0+10,Y0+18,'a','pl'));
 return o}
function chartB(X0,Y0,w,h){let o='';const L=X0+40,R=X0+w-14,T0=Y0+34,B0=Y0+h-40;
 const X=t=>L+t/180*(R-L),Y=f=>B0-f*(B0-T0);
 let ay=T(X0+10,Y0+18,'b','pl')+T(X0+28,Y0+18,'rain share in outflow'+' (%)','hd');
 [0,.25,.5,.75,1].forEach(v=>ay+=`<path d="M${L} ${r1(Y(v))}H${R}" stroke="var(--line)"/>`+T(L-7,Y(v)+4,nf(v*100),'tk','end'));
 o+=G('Share of labelled rain in the outflow, from two-component mixing of δ²H.',ay);
 let ax=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;[0,60,120,180].forEach(t=>ax+=`<path d="M${r1(X(t))} ${B0}v4" stroke="var(--mut)"/>`+T(X(t),B0+16,nf(t),'tk','middle'));
 o+=G('Minutes since the sprinkling started.',ax+T((L+R)/2,B0+32,'time since rain start (min)','mu','middle'));
 const cur=(k,lag,mx)=>{let p='';for(let t=0;t<=180;t+=3){const f=t<lag?0:mx*(1-Math.exp(-(t-lag)/k));p+=`${t?'L':'M'}${r1(X(t))} ${r1(Y(f))}`}return p};
 const c1=cur(55,40,.35),c2=cur(25,8,.75),e1=.35*(1-Math.exp(-140/55));
 o+=G('Clean, cold block under H1a: rain refreezes and is stored; little labelled water appears, late. Under H1b it could break through fast along preferential paths (illustrative).',`${HIT(c1)}<path d="${c1}" fill="none" stroke="var(--mut)" stroke-width="2.2" stroke-dasharray="6 4"/>${T(R,Y(e1)-8,'clean','mu','end')}`);
 o+=G('Darkened, wet block under H1a: labelled rain arrives early and its share rises through the event (illustrative).',`${HIT(c2)}<path d="${c2}" fill="none" stroke="var(--dust)" stroke-width="2.6"/>${T(R,Y(.75)-8,'darkened','hd','end',` style="fill:${DINK}"`)}`);
 o+=G('Shown is hypothesis H1a; under H1b the clean, cold block could pass rain faster along preferential paths.',T(L+6,Y(.92)+4,'H1a','tk'));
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
 o+=G('Dischma catchment (42.9 km²) on a model grid; albedo extended from the drone plots with the driver model of Paper A.',`<g clip-path="url(#clC)">${raster(Math.min(...xs)-6,Math.min(...ys)-6,Math.max(...xs)+6,Math.max(...ys)+6,cs,fC,.5,.9,20,['bfC',wide?1.1:.8])}</g>`);
 // stream network: main stream + tributaries
 let st='';const ms=[];for(let u=-.01;u<=.905;u+=.03)ms.push(S(u,vS(u)));const half=Math.round(ms.length*.55);
 st+=`<path d="${crPath(ms.slice(0,half+1),false)}" fill="none" stroke="var(--water)" stroke-width="${wide?2.2:1.8}" stroke-linecap="round"/><path d="${crPath(ms.slice(half),false)}" fill="none" stroke="var(--water)" stroke-width="${wide?1.5:1.2}" stroke-linecap="round"/>`;
 [[.12,-1,.06,.4],[.19,1,.08,.44],[.3,-1,.1,.6],[.39,1,.09,.64],[.5,-1,.12,.72],[.58,1,.1,.68],[.69,-1,.09,.62],[.76,1,.12,.76],[.86,-1,.09,.46],[.88,1,.07,.42]].forEach(([u0,sg,ul,ve],i)=>{const mid=[u0+ul*.45+(hsh(i,3)-.5)*.05,sg*ve*.5+vS(u0)*.5+(hsh(i,7)-.5)*.14];
  st+=`<path d="${crPath([S(u0+ul,sg*ve),S(...mid),S(u0,vS(u0))],false)}" fill="none" stroke="var(--water)" stroke-width="1" stroke-linecap="round" opacity=".85"/>`;
  if(ul>.085)st+=`<path d="${crPath([S(u0+ul*.15,sg*ve*.92),S(mid[0]+.012,mid[1]+sg*.12),S(...mid)],false)}" fill="none" stroke="var(--water)" stroke-width=".8" stroke-linecap="round" opacity=".7"/>`});
 o+=G('Dischma stream',st);
 o+=G('Catchment divide: all rain and melt inside it drains to the gauge.',`${HIT(outl)}<path d="${outl}" fill="none" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>`);
 // UAV plots (lower valley), gauge at outlet
 const pl=[S(.21,-.36),S(.27,.34)],z=Math.max(7,sc*.065);
 const upl='UAV plots',nE=S(.3,wide?-1.25:-1.75),lx=Math.max(X0+8,Math.min(X0+w-8-tw(upl),nE[0])),ly=Math.max(Y0+(wide?40:28),nE[1]);
 const up=pl.map((p,i)=>`<g data-tip="UAV plot ${i+1}: weekly albedo maps (Paper A)">${LD(lx+10,ly+4,p[0]+(i?z*.3:z*.3),p[1]-z/2)}<rect x="${r1(p[0]-z/2)}" y="${r1(p[1]-z/2)}" width="${r1(z)}" height="${r1(z)}" rx="1.5" fill="var(--heat)" fill-opacity=".18" stroke="var(--heat)" stroke-width="1.5"/></g>`).join('');
 o+=up+G('Two UAV plots of 0.3–1 km² in the lower valley: one open slope, one forest edge.',T(lx,ly,upl,'hd','start',' style="fill:var(--heat)"'));
 const g=S(-.012,0);
 o+=G('Gauge Kriegsmatte (outlet 1 671 m): hourly discharge, plus stream isotope samples during events.',`<circle cx="${r1(g[0])}" cy="${r1(g[1])}" r="4.5" fill="var(--water)" stroke="var(--panel)" stroke-width="2"/>${T(g[0]+(wide?-3:7),g[1]-(wide?10:6),'gauge')}`);
 // name, area, north arrow
 const nm=wide?[X0+w-14,Y0+h*.42]:[X0+w-8,Y0+h-24];
 o+=G('Dischma, the study catchment near Davos: 42.9 km², outlet at 1 671 m.',T(nm[0],nm[1],'Dischma','hd','end')+T(nm[0],nm[1]+14,nf(42.9,1)+' km²','tk','end'));
 const na=[X0+w-16,Y0+(wide?26:22)];
 o+=G('North arrow: the Dischma valley drains north-west to Davos.',`<path d="M${na[0]} ${na[1]-6}l5 13l-5 -3.5l-5 3.5z" fill="var(--ink)"/>${T(na[0],na[1]-10,'N','tk','middle')}`);
 o+=G('Map of the Dischma catchment (schematic).',T(X0+10,Y0+18,letter,'pl'));
 return o}
function hydroC(X0,Y0,w,h,letter){let o='';const L=X0+18,R=X0+w-14,T0=Y0+30,B0=Y0+h-38,rb=(B0-T0)*.22,Q0=T0+rb+10;
 const X=t=>L+t/72*(R-L),Y=q=>B0-q*(B0-Q0);
 o+=G('Discharge at the gauge Kriegsmatte (hourly).',T(X0+10,Y0+18,letter,'pl')+T(X0+28,Y0+18,'discharge (m³ s⁻¹)','hd')+`<path d="M${L} ${r1(Q0-4)}V${B0}" stroke="var(--mut)"/>`);
 o+=G(ILLTIP,T(R,Y0+18,ILL,'tk','end'));
 let ax=`<path d="M${L} ${B0}H${R}" stroke="var(--mut)"/>`;[0,24,48,72].forEach(t=>ax+=`<path d="M${r1(X(t))} ${B0}v4" stroke="var(--mut)"/>`+T(X(t),B0+16,nf(t),'tk','middle'));
 o+=G('Hours from the start of the illustrative event.',ax+T((L+R)/2,B0+32,'time (h)','mu','middle'));
 // rain hyetograph hanging from top
 let rb2=`<path d="M${L} ${T0}H${R}" stroke="var(--line)"/>`;for(let t=10;t<30;t+=2){const r=Math.sin((t-9)/20*Math.PI)*.9+.1;rb2+=`<rect x="${r1(X(t)+.5)}" y="${T0}" width="${r1(X(2)-X(0)-1)}" height="${r1(rb*r)}" fill="var(--water)" opacity=".45"/>`}
 o+=G('Rain intensity (illustrative)',rb2+T(X(31),T0+rb*.5+4,RAIN,'mu'));
 const hyd=(pk,lag,wd,b)=>t=>b+pk*Math.exp(-(((t-lag)/wd)**2)),obs=hyd(.78,30,9,.12),s0=hyd(.45,34,11,.12),s2=hyd(.74,31,9.5,.12);
 const ln=f=>{let p='';for(let t=0;t<=72;t+=1.5)p+=`${t?'L':'M'}${r1(X(t))} ${r1(Y(f(t)))}`;return p};
 const p0=ln(s0),p2=ln(s2);
 o+=G('S0: model with its own albedo, snowpack too cold at rain onset, peak too low and late (illustrative).',`${HIT(p0)}<path d="${p0}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 4"/>${T(X(45.5),Y(.37),'S0 default','mu')}`);
 o+=G('S2: UAV-informed albedo, closer to the observed peak (illustrative).',`${HIT(p2)}<path d="${p2}" fill="none" stroke="var(--water)" stroke-width="2.4"/>${T(X(36.5),Y(.76)+4,'S2 UAV albedo','hd',null,' style="fill:var(--water)"')}`);
 let ob='';for(let t=3;t<=72;t+=3)ob+=`<circle cx="${r1(X(t))}" cy="${r1(Y(obs(t)))}" r="2.3" fill="var(--ink)" stroke="var(--panel)" stroke-width=".8"/>`;
 o+=G('Observed discharge (illustrative)',ob+T(X(23)-7,Y(.55)+4,'observed',null,'end'));
 return o}
function shareC(X0,Y0,w,h,letter){let o='';const rows=[['isotopes',.46,'var(--ink)'],['S0',.22,'var(--mut)'],['S2',.42,'var(--water)']];
 const lab=X0+12+Math.max(...rows.map(r=>tw(r[0]))),b0=lab+7,vx=X0+w-12,bmax=Math.max(30,vx-34-b0),rh=Math.max(13,Math.min(17,(h-40)/3)),y0=Y0+30;
 o+=G('Share of event water (rain) in streamflow during the event: measured with isotopes, simulated by S0 and S2.',T(X0+10,Y0+18,letter,'pl')+T(X0+28,Y0+18,'event-water share','hd'));
 rows.forEach((b,i)=>{const y=y0+i*rh;o+=`<g data-tip="Event-water share: ${b[0]} ${nf(b[1]*100)} % (illustrative)">${T(lab,y+9,b[0],i?'mu':null,'end')}<rect x="${r1(b0)}" y="${r1(y)}" width="${r1(bmax*b[1]/.6)}" height="10" rx="2" fill="${b[2]}"/>${T(vx,y+9,nf(b[1]*100)+' %','tk','end')}</g>`});
 const ix=b0+bmax*.46/.6;
 o+=G('Dashed line: the isotope estimate, the benchmark for the model runs.',`<path d="M${r1(ix)} ${r1(y0-3)}V${r1(y0+2*rh+13)}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 2"/>`);
 return o}
[['#figA',figA],['#figB',figB],['#figC',figC]].forEach(([id,f])=>{const el=$(id);if(el){const ro=new ResizeObserver(f);ro.observe(el)}});

/* ---------- ideas ---------- */
const IDEAS=[
 ['Is sunlight important during the rain itself?','Contested: turbulent fluxes dominated rain-on-snow melt in open terrain in one study [[gar14]], simulated net radiation in another [[maz08]]. The plan therefore builds on the energy absorbed before the storm.','contested'],
 ['When does rain-on-snow happen at Davos?','Rain-on-snow with large snowpack runoff is commoner in autumn and late spring; in winter the snowpack usually keeps part of the rain [[wurT]]. Count January–April events at the lower Dischma altitude from IMIS and MeteoSwiss records before the season; the experiments keep Paper B safe in a dry year.','to count'],
 ['Does rain flush impurities or concentrate them?','Most evidence points to retention and surface enrichment [[doh13]] [[che26]], with partial flushing of fine soot [[con96]]. No rain-on-snow study found; confirm the gap in Web of Science and Scopus before claiming it.','gap to confirm'],
 ['Controlled darkening experiment','Spreading a known mass of local mineral dust on one plot gives a clean contrast for Papers A and B. Needs agreement of SLF and the landowner.','to discuss'],
 ['How often does Saharan dust arrive?','Strong events (modelled deposition over 800 mg m⁻² at Torgnon) hit the western Alps in February 2014 and April 2016 [[dim19]]; the February 2021 event was sampled at 70 locations and left more dust on south-facing slopes [[dum23]]. A verified count per year was not found.','unverified rate'],
 ['Black carbon is hard to measure with dust present','Dust interferes with thermal-optical black carbon methods, so starting with gravimetric dust and optical absorption may be wiser. Decide with the lab.','method choice'],
 ['Microplastics in Davos snow','Davos snow was among the samples of a study that found microplastics in 20 of 21 snow samples from the Alps to the Arctic [[bgm19]]. Whether they matter for albedo is untested. Optional, with strict contamination control.','optional'],
 ['Satellite albedo-decay tuning at SLF','Sentinel-2 snow cover assimilation that tunes albedo decay cut the snow-cover error during melt by about half at observed locations [[obe26]]. UAV albedo could constrain the same parameters directly, a natural link to the Snow Hydrology group.','opportunity'],
 ['Roughness and suncups','Roughness and impurities together lower albedo by 0.02–0.15 at Weissfluhjoch and are hard to separate [[car26]]. Photogrammetry from the same flights may resolve roughness; accuracy to be tested.','opportunity'],
 ['Later seasons through CryoSCOPE','CryoSCOPE cold spots include Czechia, Finnish Lapland, Iceland, the Indian Himalaya, the Swiss Alps, Norway and Svalbard [[cryo]], with ČZU as a partner. SLF is not listed in CORDIS, but Harsh Beria’s SLF profile lists CryoSCOPE among his projects; his role is a question for today. The same protocol could run there in 2028–2029.','later years'],
 ['Snow algae in Czech mountains','Roman Juras studies algae blooms in Krkonoše forests (EGU 2025). Blooms need long melt periods, so they are unlikely in Davos in January–May but relevant for a Czech season.','later years'],
 ['Lysimeter and isotope lab','Weissfluhjoch has a 5 m² lysimeter; the status of lower Davos lysimeters is unverified. Ask ČVUT LWIA and WSL for long-term precision and price per sample; no European list price was found.','to clarify']];
$('#ideaList').innerHTML=IDEAS.map(i=>`<div class="idea"><h4>${esc(i[0])}</h4><p>${cite(i[1])}</p><div class="st">${esc(i[2])}</div></div>`).join('');
}
