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
{id:'paperA',tag:'Paper A · Measure · Davos, January–May 2027',
 t:'Metre-scale UAV albedo of seasonal Alpine snow from mid-winter to melt-out: variability, drivers and the imprint of light-absorbing impurities',
 q:'How much does snow albedo vary across one slope over one season, and what makes it vary?',
 chips:['target: The Cryosphere or Remote Sensing of Environment','data: 2027 season','draft: autumn 2027'],
 why:'Albedo controls how much sunlight snow absorbs: a fall from 0.85 to 0.65 more than doubles the absorbed share, from 15 % to 35 %. Stations measure albedo at one point and satellites at 10–500 m, so neither sees the metre-scale pattern created by snow age, terrain, forest shade and dust. Over a flat meadow of fresh snow, UAV hyperspectral retrievals gave broadband albedo within 1 % of a ground measurement [[ski23]]; on slopes, sensor footprint, tilt and terrain dominate the error [[mul22]] [[mod26]]. Near Davos, drone albedo profiles combined with the Groundeye model gave ground albedo of 0.54–0.98 depending on time, slope, aspect and terrain, and showed that drone albedo changes with flight height [[mod26]]. What is missing is a season-long, event-resolved UAV albedo record of seasonal snow with co-located impurity and microstructure samples. Our searches found none (not a systematic review; to be confirmed).',
 rq:['<b>RQ1 Variability.</b> At what spatial scale does albedo vary, and how does that change from January to melt-out? <i>H1:</i> spatial variance grows through spring and collapses after each snowfall.',
  '<b>RQ2 Drivers.</b> How much of the variance do grain size, impurity content, liquid water, illumination and canopy explain? <i>H2:</i> grain size dominates in mid-winter; impurities and liquid water take over in spring, most strongly after dust events.',
  '<b>RQ3 Scale.</b> How much albedo variability disappears in a 20 m Sentinel-2 or 30 m Landsat pixel?'],
 design:['<b>Where:</b> two plots of 0.3–1 km² in the lower Dischma valley, one open slope and one forest edge, plus the Weissfluhjoch station as a high reference with measured radiation [[wfj]].',
  '<b>How often:</b> one routine flight per plot and week near solar noon under clear sky with the sun higher than about 20°, plus event flights after snowfall, dust deposition and rain-on-snow. Incoming shortwave comes from a levelled ground pyranometer; the airborne upward sensor is tilt-corrected [[wan16]].',
  '<b>Sensors:</b> an upward and downward pyranometer pair for broadband albedo along transects (90 % of the downward signal comes from within about three flight heights, so this is albedo over tens of metres); a multispectral camera with a reflectance panel for metre-scale maps, slope-corrected [[pic20]], extended beyond the camera’s last band (about 840 nm) with a radiative transfer model, and calibrated against the pyranometer albedo [[rya17]]; photogrammetry for snow depth and slope (accuracy near Davos 0.07–0.15 m on meadows [[bue16]]).',
  '<b>Ground truth:</b> one fixed albedometer per plot logging continuously, which gives the daily albedo that Paper B needs; per flight 10–15 GNSS-marked surface points with impurity samples at 0–2 cm and 2–10 cm, grain size, density and liquid water; a weekly snow pit, including buried dust layers.'],
 analysis:'Variograms give the characteristic length scale of albedo on each date. A mixed-effects or random-forest model attributes albedo to its drivers. A radiative closure test with TARTES [[pic24]] or SNICAR [[fla07]], fed with measured grain size and impurities, checks whether the measured albedo is physically consistent and separates the grain-size from the impurity effect. Suncup roughness also lowers albedo and is hard to separate from impurities [[car26]]; photogrammetry from the same flights may resolve it, with the achievable accuracy still to be tested.',
 out:'Fig. 1 albedo maps through the season. Fig. 2 length scale of albedo against date. Fig. 3 variance explained by each driver. An open dataset of albedo, snow depth and surface samples.',
 risk:'Lost flight days (wind, cloud): event flights take priority and the cadence is relaxed. Low January sun (about 22° at noon): flights only above about 20° solar elevation, shaded valley floor and north slopes flagged. Tilt errors on steep slopes: IMU tilt correction and slopes below about 30°. If an albedometer drone is not available, multispectral maps calibrated with ground albedometer transects.',
 fig:'A',cap:'Schematic. Left: drone with pyranometer pair over a slope; the albedo raster darkens at the forest edge and on a dusty, sun-exposed patch. Right: an illustrative season, not data. Snowfall resets albedo, dust and rain lower it, spatial spread widens in spring.'},
{id:'paperB',tag:'Paper B · Process · natural events and labelled sprinkling experiments',
 t:'Rain on darkened snow: how antecedent albedo and impurities control the retention, release and isotopic signature of rain in an Alpine snowpack',
 q:'Does a darker snow surface in the days before a storm change what the snowpack does with the rain, and does the rain clean the surface?',
 chips:['target: Hydrology and Earth System Sciences or Water Resources Research','data: 2027 (+ 2028 Czech site)','draft: 2028'],
 why:'In two Czech low-mountain ranges, 82 % of 611 rain-on-snow events gave no significant runoff increase [[jur21]]. Whether rain is stored or released depends on the initial liquid water content and depth of the snowpack, as shown by more than 1 000 simulated events at 116 Swiss sites [[wur16]]. That initial state is built by the energy absorbed in the days before, so it depends on albedo, yet, to our knowledge, the albedo-driven preconditioning has not been measured. On the impurity side most evidence shows retention: only 10–30 % of the particles in melting snow moved down, so the top few centimetres enriched up to about fivefold at Arctic sites [[doh13]]; much soot was flushed but a residual persisted for weeks, and ash particles above 5 µm stayed [[con96]]; in the Sierra Nevada particles stayed until the last days of melt [[che26]]. Models such as GLASS use fixed scavenging factors (0.2 for black carbon, 0 for dust) applied to any liquid flow, with no rain-specific term [[zor25]]. We found no study of impurity redistribution during rain-on-snow (search not exhaustive; to be confirmed in Web of Science and Scopus).',
 rq:['<b>RQ1 Preconditioning.</b> Does the shortwave absorbed before the storm, computed from measured albedo, predict cold content and liquid water at rain onset and the share of rain retained? <i>H1, two competing hypotheses:</i> (a) darker plots reach 0 °C and wet conditions earlier and release rain sooner and in larger proportion; (b) cold snow passes rain quickly along preferential paths while ripe snow stores and mixes it [[jur17]].',
  '<b>RQ2 Surface.</b> What does rain do to albedo and impurities? <i>H2:</i> albedo drops immediately (liquid water, grain rounding); fine particles are partly flushed, coarse dust stays and concentrates at the surface.',
  '<b>RQ3 Water.</b> What share of outflow is rain, and how fast does it arrive? <i>H3:</i> more antecedent liquid water speeds the response but initially lowers the event-water share, because stored water is displaced first [[jur17]].'],
 design:['<b>Sprinkling experiments:</b> Juras’s portable rain simulator [[jur13]] with deuterium-labelled water [[jur16]] on isolated 1 m² blocks. Core treatment: controlled darkening with a known mass of local mineral dust applied days before, against clean control blocks, at least three replicates each (if SLF and the landowner agree); optionally pre-wetting with unlabelled water to vary liquid water directly. Open vs. shaded blocks and natural dust patches differ in more than albedo, so they serve as case studies only. The same method near Davos in 2015 found that rain never exceeded 86 % of outflow, with fast preferential flow in non-ripe snow and a slower response in ripe snow, where stored water was pushed out first [[jur17]]; tracer sprinkling on snow goes back to [[fen01]].',
  '<b>Per experiment:</b> albedo before and after; profiles of temperature, density and liquid water; impurity samples by layer before and after; outflow collected in a pan at the block base every 5–15 min; dye at the end to map flow paths.',
  '<b>Natural events (case studies):</b> trigger at forecast ≥ 10 mm rain with the rain–snow line above the plot. Flights before and after, pit before and within 24 h, sequential rain samples, outflow and stream samples (Dischma at Kriegsmatte [[mag25]]).'],
 analysis:'Retention ratio against antecedent energy (daily albedo from the fixed albedometers × measured radiation). Event-water share by two-component mixing with uncertainty [[gen98]] (Student t for small sample numbers) and the Bayesian HydroMix [[ber20]]. The pre-event end-member is pre-event outflow, not the bulk snow profile, because melt fractionates isotopes [[tay01]] [[rue19]]. Albedo drop per event and an impurity enrichment factor (surface concentration after / before). Shortwave during the storm itself is contested, with turbulent fluxes dominating in open terrain in one study [[gar14]] and simulated net radiation (including longwave, varying by site) in another [[maz08]], so the plan rests on the antecedent energy, which is less ambiguous.',
 out:'Fig. 1 event-water share against antecedent absorbed energy. Fig. 2 impurity profiles before and after rain. Fig. 3 albedo change per event. A tested relationship that Paper C can put into a model.',
 risk:'Rain-on-snow with large snowpack runoff is commoner in autumn and late spring, and winter snowpacks usually keep part of the rain [[wurT]]: lower plots, and the experiments guarantee data whatever the weather. A lysimeter may not be available: isolated blocks with collection pans and stream sampling replace it.',
 fig:'B',cap:'Schematic. Two isolated snow blocks under the rain simulator receive the same deuterium-labelled rain. Shown is one of two competing hypotheses (H1a): the darkened, wetter block releases more rain, sooner. Under H1b the cold block could pass rain faster along preferential paths. Right: illustrative breakthrough curves, not data.'},
{id:'paperC',tag:'Paper C · Model · Dischma catchment',
 t:'Does high-resolution albedo improve rain-on-snow runoff simulations? UAV-informed albedo in a distributed snow-hydrological model, validated with isotopes',
 q:'If a model knows the real albedo, does it predict rain-on-snow runoff better, and for the right reasons?',
 chips:['target: Hydrology and Earth System Sciences, Water Resources Research or Geoscientific Model Development','data: Dischma 2016–2023 + 2027','draft: 2028–2029'],
 why:'Distributed models estimate albedo from snow age and temperature, or take it from coarse satellite data. Errors in albedo accumulate into errors of cold content and liquid water at the moment rain starts, exactly the state that controls rain-on-snow runoff [[wur16]]. At SLF, a two-step assimilation (station snow depth, then Sentinel-2 snow cover tuning albedo-decay and redistribution parameters) cut the snow-cover error during melt by about half at observed locations [[obe26]], but snow cover is a coarse proxy for albedo. Rain-on-snow runoff in 58 Swiss catchments has been simulated without impurities [[wur18]], and, to our knowledge, impurity-aware models [[tuz17]] [[zor25]] have not been tested on rain-on-snow. Discharge alone cannot tell whether a model is right for the right reasons; isotope-derived event-water shares help [[ber26]].',
 rq:['<b>RQ1 Sensitivity.</b> How much do simulated cold content and liquid water at rain onset, and the resulting runoff, change between albedo scenarios?',
  '<b>RQ2 Skill.</b> Does UAV-informed albedo improve peak, volume, timing and event-water share of rain-on-snow events, compared with dry melt days?'],
 design:['<b>Catchment:</b> Dischma (42.9 km², outlet 1 671 m) with an open hourly 100 m dataset of forcing, discharge and snow for 2016–2023, which has no albedo observations [[mag25]]. The 2027 UAV plots sit inside it.',
  '<b>Model:</b> a distributed energy-balance snow model with runoff, e.g. Alpine3D [[leh06]] or FSM2 [[ess25]]; choice with SLF. Neither gives an event-water share without a water-tracer extension, which has to be added or borrowed from isotope-enabled modelling [[ber26]].',
  '<b>Scenarios:</b> S0 the model’s own albedo; S1 satellite albedo; S2 UAV albedo on flight days, extended with the driver model from Paper A; S3 S2 plus impurity- and rain-aware albedo change from Paper B. The driver model is calibrated on the 2027 plots; the scenarios run for 2027 and, with satellite inputs, for 2016–2023.',
  '<b>Validation:</b> UAV snow depth, station snow depth and SWE, discharge at Kriegsmatte, and event-water shares from Paper B and stream isotopes.'],
 analysis:'Skill scores split into rain-on-snow events and dry melt days. Maps of cold content at rain onset show where albedo errors matter. A factorial set-up separates the effect of albedo from that of precipitation input, which the Dischma dataset suggests is still underestimated [[mag25]].',
 out:'Fig. 1 hydrographs of rain-on-snow events under S0–S3. Fig. 2 skill gain against albedo error. Fig. 3 maps of cold content at rain onset.',
 risk:'The UAV plots cover under 1 km² of the 42.9 km² catchment, in a single season: upscaling with the driver model, checked against Sentinel-2. Fallback: 1-D SNOWPACK at the plots forced with measured albedo and using the preferential-flow scheme [[wur17]], which still answers RQ1.',
 fig:'C',cap:'Schematic. Albedo from the drone plots is extended over the catchment and fed to the model. Right: illustrative rain-on-snow hydrograph. The UAV-informed run follows the observed peak, and its event-water share matches the isotopes. Not data.'}];

$('#paperList').innerHTML=ART.map(a=>`<article class="paper" id="${a.id}" data-c="${a.id}">
 <div class="sh"><div><div class="ptag">${a.tag}</div><h3 style="margin-top:6px">${esc(a.t)}</h3></div></div>
 <p class="pq">${esc(a.q)}</p><div class="chips">${a.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
 <div class="pgrid"><div>
  <div class="blk"><h4>Why it matters and what is missing</h4><p>${cite(a.why)}</p></div>
  <div class="blk"><h4>Questions and hypotheses</h4><ul>${a.rq.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
  <div class="blk"><h4>Design</h4><ul>${a.design.map(x=>`<li>${cite(x)}</li>`).join('')}</ul></div>
 </div><div>
  <div class="pfig"><svg id="fig${a.fig}" role="img" aria-label="${esc(a.cap)}"></svg></div><p class="figcap">${esc(a.cap)}</p>
  <div class="blk"><h4>Analysis</h4><p>${cite(a.analysis)}</p></div>
  <div class="blk"><h4>Expected outputs</h4><p>${cite(a.out)}</p></div>
  <div class="blk"><h4>Risks and fallback</h4><p>${cite(a.risk)}</p></div>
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
 sd=21;const cs=Math.max(9,sw/30);o+=`<g clip-path="url(#clA)" data-tip="Metre-scale albedo map: darker cells absorb more sunlight.">`;
 for(let y=sh*.28;y<sh;y+=cs)for(let x=0;x<sw;x+=cs){let a=.86-.02*rnd();const fx=x/sw,fy=(y-sh*.3)/(sh*.7);if(fx<.22)a-=.18*(1-fx/.22);const dx=fx-.66,dy=fy-.55;if(dx*dx+dy*dy<.03)a-=.17;a-=fy*.05;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs+.6).toFixed(1)}" height="${(cs+.6).toFixed(1)}" fill="${aCol(a)}"/>`}
 o+=`</g><path d="M0 ${sh*.42} L${sw*.55} ${sh*.3} L${sw} ${sh*.5}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
 // trees
 for(let i=0;i<6;i++){const x=sw*.02+i*sw*.035,y=sh*.47+i*4+((i*7)%11);o+=`<path d="M${x} ${y-sh*.13} L${x-9} ${y} L${x+9} ${y} Z" fill="var(--leaf)"/><rect x="${x-1.5}" y="${y}" width="3" height="6" fill="var(--soil)"/>`}
 o+=`<g data-tip="Forest edge: shade and needle litter lower albedo.">${T(sw*.03,sh*.3,'forest edge','ax')}</g>`;
 // drone
 const dx=sw*.56,dy=sh*.12;o+=`<g data-tip="Drone with up- and down-looking pyranometers and a multispectral camera, flown weekly at solar noon."><path d="M${dx-6} ${dy+8} L${dx-sw*.16} ${sh*.62} L${dx+sw*.16} ${sh*.62} L${dx+6} ${dy+8} Z" fill="var(--water)" opacity=".12"/><line x1="${dx-24}" y1="${dy}" x2="${dx+24}" y2="${dy}" stroke="var(--ink)" stroke-width="3"/><ellipse cx="${dx-24}" cy="${dy-4}" rx="11" ry="2.4" fill="var(--mut)"/><ellipse cx="${dx+24}" cy="${dy-4}" rx="11" ry="2.4" fill="var(--mut)"/><rect x="${dx-8}" y="${dy-3}" width="16" height="10" rx="3" fill="var(--ink)"/><circle cx="${dx}" cy="${dy-7}" r="3" fill="var(--heat)"/><circle cx="${dx}" cy="${dy+10}" r="3" fill="var(--heat)"/></g>`;
 o+=T(dx+30,dy+4,narrow?'UAV':'UAV albedometer',null,null);
 // sample points
 [[.3,.66],[.45,.78],[.62,.62],[.72,.84],[.86,.7],[.18,.8]].forEach(p=>{const x=sw*p[0],y=sh*p[1];o+=`<g data-tip="GNSS-marked surface sample: impurities, grain size, density, liquid water."><path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}" stroke="var(--ink)" stroke-width="2"/></g>`});
 o+=`<g data-tip="Dust-laden, sun-exposed patch">${T(sw*.66,sh*.56,'dust','ax','middle')}</g>`;
 // legend
 const lx=sw*.05,ly=sh-18,lw=Math.min(120,sw*.32);o+=`<defs><linearGradient id="lgA"><stop offset="0" stop-color="${aCol(.5)}"/><stop offset="1" stop-color="${aCol(.9)}"/></linearGradient></defs><rect x="${lx}" y="${ly}" width="${lw}" height="8" fill="url(#lgA)" stroke="var(--line)"/>${T(lx,ly-5,'albedo 0.5','ax')}${T(lx+lw,ly-5,'0.9','ax','end')}`;
 // chart
 const cx0=narrow?44:sw+40,cy0=narrow?sh+18:28,cw2=(narrow?W:W)-cx0-14,ch=(narrow?H-sh-18:H-28)-34;
 const d=season(),X=i=>cx0+i/150*cw2,Y=a=>cy0+(1-(a-.4)/.5)*ch;
 for(let v=.4;v<=.901;v+=.1)o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>${T(cx0-6,Y(v)+4,v.toFixed(1),'ax','end')}`;
 ['Jan','Feb','Mar','Apr','May'].forEach((m,i)=>o+=T(X(i*30+15),cy0+ch+18,m,'ax','middle'));
 let up='',lo='';d.forEach((a,i)=>{const sp=.02+i/150*.09;up+=`${i?'L':'M'}${X(i).toFixed(1)} ${Y(Math.min(.9,a+sp)).toFixed(1)}`;lo=`L${X(i).toFixed(1)} ${Y(Math.max(.4,a-sp)).toFixed(1)}`+lo});
 o+=`<path d="${up}${lo}Z" fill="var(--water)" opacity=".14" data-tip="Spatial spread of albedo across the plot (illustrative)."/>`;
 o+=`<path d="M${d.map((a,i)=>X(i).toFixed(1)+' '+Y(a).toFixed(1)).join('L')}" fill="none" stroke="var(--water)" stroke-width="2.5" data-tip="Plot-median albedo (illustrative)."/>`;
 [[44,'snowfall','var(--water)'],[75,'dust','var(--dust)'],[110,'rain','var(--water)']].forEach(([i,l,c])=>{const x=X(i),y=Y(d[i]);o+=`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="var(--bg)" stroke-width="2"/>${T(x,i===44?y-12:y+20,l,'ax','middle',` style="fill:${c}"`)}`});
 o+=T(cx0+cw2,cy0+10,'illustrative','ax','end');
 s.innerHTML=o}
function figB(){const s=$('#figB'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;let o='';const narrow=W<520;
 const sw=narrow?W:W*.54,sh=narrow?H*.58:H,gy=sh*.74;
 o+=`<rect width="${sw}" height="${gy}" fill="var(--panel)"/><rect y="${gy}" width="${sw}" height="${sh-gy}" fill="var(--soil)"/>`;
 const bw=sw*.3,bh=gy-sh*.36;
 [[sw*.08,'clean, cold',0],[sw*.56,'darkened, wet',1]].forEach(([bx,lab,dk])=>{
  const top=gy-bh;o+=`<g data-tip="${dk?'Darkened block: absorbed more sun before the experiment, so it is warmer and wetter.':'Clean block: high albedo, still cold.'}">`;
  for(let i=0;i<5;i++)o+=`<rect x="${bx}" y="${top+bh*i/5}" width="${bw}" height="${bh/5}" fill="var(${i%2?'--snow2':'--snow'})" stroke="var(--line)"/>`;
  o+=`<rect x="${bx-3}" y="${top-2}" width="3" height="${bh+4}" fill="var(--mut)"/><rect x="${bx+bw}" y="${top-2}" width="3" height="${bh+4}" fill="var(--mut)"/>`;
  sd=dk?41:43;for(let i=0;i<(dk?30:5);i++)o+=`<circle cx="${bx+3+rnd()*(bw-6)}" cy="${top+1+rnd()*5}" r="${(1+rnd()*1.4).toFixed(1)}" fill="var(--dust)"/>`;
  if(dk)o+=`<rect x="${bx}" y="${top}" width="${bw}" height="${bh*.55}" fill="var(--water)" opacity=".14"/>`;
  const nf2=dk?4:2;sd=dk?7:9;for(let i=0;i<nf2;i++){const x=bx+bw*(i+.5)/nf2;let p=`M${x} ${top+3}`;const end=dk?gy:top+bh*.45;for(let yy=top+3;yy<end;yy+=12)p+=` L${(x+(rnd()-.5)*7).toFixed(1)} ${Math.min(end,yy+12).toFixed(1)}`;o+=`<path d="${p}" fill="none" stroke="var(--water)" stroke-width="2" opacity=".8"/>`}
  o+=`</g><g data-tip="Collection pan and timed bottles: outflow sampled every 5–15 min for δ²H."><rect x="${bx-6}" y="${gy}" width="${bw+12}" height="7" fill="var(--ink)"/>`;
  for(let i=0;i<3;i++){const bx2=bx+bw*.15+i*bw*.3,fl=dk?[.9,.8,.6][i]:[.15,.3,.35][i],bh2=Math.min(34,(sh-gy)*.6);o+=`<rect x="${bx2}" y="${gy+12}" width="${bw*.18}" height="${bh2}" rx="3" fill="var(--bg)" stroke="var(--snow2)"/><rect x="${bx2}" y="${gy+12+bh2*(1-fl)}" width="${bw*.18}" height="${bh2*fl}" rx="2" fill="var(--water)" opacity=".85"/>`}
  o+=`</g>`+T(bx+bw/2,top-sh*.025,lab,'ax','middle')});
 // simulator
 o+=`<g data-tip="Portable rain simulator (Juras et al. 2013) spraying deuterium-labelled water at a set intensity."><line x1="${sw*.5}" y1="${sh*.04}" x2="${sw*.5}" y2="${sh*.12}" stroke="var(--ink)" stroke-width="3"/><line x1="${sw*.14}" y1="${sh*.12}" x2="${sw*.86}" y2="${sh*.12}" stroke="var(--ink)" stroke-width="3"/>`;
 [sw*.23,sw*.71].forEach(x=>o+=`<path d="M${x-7} ${sh*.12}L${x+7} ${sh*.12}L${x+3} ${sh*.15}L${x-3} ${sh*.15}Z" fill="var(--ink)"/>`);
 o+=`</g>`;sd=5;o+=`<g data-tip="Labelled rain: δ²H far above any natural water, so every drop can be traced in the outflow.">`;
 [sw*.23,sw*.71].forEach(x=>{for(let i=0;i<12;i++){const xx=x+(rnd()-.5)*bw*.9;o+=`<line class="drop" x1="${xx}" y1="${sh*.16}" x2="${xx+(xx-x)*.25}" y2="${gy-bh-6}" style="stroke:var(--heat);animation-delay:${(-rnd()).toFixed(2)}s"/>`}});o+=`</g>`;
 o+=T(sw*.5,sh*.04+2,'δ²H-labelled rain','ax','start',` dx="8"`);
 // chart
 const cx0=narrow?44:sw+40,cy0=narrow?sh+16:28,cw2=W-cx0-14,ch=(narrow?H-sh-16:H-28)-34;
 const X=t=>cx0+t/180*cw2,Y=f=>cy0+(1-f)*ch;
 for(let v=0;v<=1.001;v+=.25)o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>${T(cx0-6,Y(v)+4,nf(v*100)+'%','ax','end')}`;
 [0,60,120,180].forEach(t=>o+=T(X(t),cy0+ch+18,t+(t===180?' min':''),'ax','middle'));
 const cur=(k,lag,mx)=>{let p='';for(let t=0;t<=180;t+=4){const f=t<lag?0:mx*(1-Math.exp(-(t-lag)/k));p+=`${t?'L':'M'}${X(t).toFixed(1)} ${Y(f).toFixed(1)}`}return p};
 o+=`<path d="${cur(55,40,.35)}" fill="none" stroke="var(--mut)" stroke-width="2.5" stroke-dasharray="6 4" data-tip="Clean, cold block under H1a: rain refreezes and is stored; little labelled water appears, late. Under H1b it could break through fast along preferential paths (illustrative)."/>`;
 o+=`<path d="${cur(25,8,.75)}" fill="none" stroke="var(--water)" stroke-width="3" data-tip="Darkened, wet block under H1a: labelled rain arrives early and its share rises through the event (illustrative)."/>`;
 o+=T(X(180),Y(.75)-8,'darkened','ax','end',' style="fill:var(--water)"')+T(X(180),Y(.35)-8,'clean','ax','end')+T(cx0+4,cy0+10,'rain share in outflow','ax');
 s.innerHTML=o}
function figC(){const s=$('#figC'),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;let o='';const narrow=W<520;
 const sw=narrow?W:W*.46,sh=narrow?H*.52:H;
 o+=`<rect width="${sw}" height="${sh}" fill="var(--panel)"/>`;
 // catchment outline (elongated valley, north at top, outlet at bottom)
 const cx=sw*.5,pts=[[0,-.46],[.16,-.36],[.22,-.12],[.2,.12],[.13,.34],[.04,.46],[-.06,.44],[-.16,.3],[-.22,.06],[-.2,-.18],[-.13,-.38]];
 const P=pts.map(p=>[cx+p[0]*sh*1.05,sh*.5+p[1]*sh*.9]);const path='M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
 o+=`<defs><clipPath id="clC"><path d="${path}"/></clipPath></defs><g clip-path="url(#clC)" data-tip="Dischma catchment (42.9 km²) on a model grid; albedo extended from the drone plots with the driver model of Paper A.">`;
 sd=33;const cs=Math.max(8,sh/26);for(let y=0;y<sh;y+=cs)for(let x=0;x<sw;x+=cs){const fy=y/sh,fx=Math.abs(x-cx)/sw;let a=.62+fy*-.1+(1-fy)*.22-fx*.25+(rnd()-.5)*.06;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(cs+.5).toFixed(1)}" height="${(cs+.5).toFixed(1)}" fill="${aCol(a)}"/>`}
 o+=`</g><path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 o+=`<path d="M${cx} ${sh*.08} C ${cx+8} ${sh*.3}, ${cx-10} ${sh*.6}, ${cx-2} ${sh*.9}" fill="none" stroke="var(--water)" stroke-width="2.5" data-tip="Dischma stream"/>`;
 [[.47,.62],[.53,.72]].forEach((p,i)=>o+=`<rect x="${sw*p[0]-9}" y="${sh*p[1]-9}" width="18" height="18" fill="none" stroke="var(--heat)" stroke-width="2" stroke-dasharray="3 2" data-tip="UAV plot ${i+1}: weekly albedo maps (Paper A)"/>`);
 o+=`<g data-tip="Gauge Kriegsmatte (outlet 1 671 m): hourly discharge, plus stream isotope samples during events."><circle cx="${cx-2}" cy="${sh*.92}" r="6" fill="var(--water)" stroke="var(--bg)" stroke-width="2"/></g>`;
 o+=T(cx+12,sh*.95,'gauge','ax')+T(sw*.62,sh*.58,'UAV plots','ax','start',' style="fill:var(--heat)"')+T(8,18,'N ↑','ax');
 // hydrograph
 const cx0=narrow?40:sw+40,cy0=narrow?sh+14:24,cw2=W-cx0-14,ch=(narrow?H-sh-14:H-24)-30,rb=ch*.22;
 const X=t=>cx0+t/72*cw2,Y=q=>cy0+rb+(1-q)*(ch-rb);
 sd=8;for(let t=10;t<30;t+=2){const r=(Math.sin((t-10)/20*Math.PI))*.9+.1;o+=`<rect x="${X(t)}" y="${cy0}" width="${cw2/36-1}" height="${rb*r}" fill="var(--water)" opacity=".55" data-tip="Rain intensity (illustrative)"/>`}
 o+=`<line x1="${cx0}" x2="${cx0+cw2}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)"/>`;
 [0,24,48,72].forEach(t=>o+=T(X(t),Y(0)+16,t+(t===72?' h':''),'ax','middle'));
 const hyd=(pk,lag,w,base)=>t=>base+pk*Math.exp(-(((t-lag)/w)**2));
 const obs=hyd(.78,30,9,.12),s0=hyd(.45,34,11,.12),s2=hyd(.74,31,9.5,.12);
 const line=(f,c,dash,wd,tp)=>{let p='';for(let t=0;t<=72;t+=1.5)p+=`${t?'L':'M'}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`;return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${wd}"${dash?` stroke-dasharray="${dash}"`:''} data-tip="${tp}"/>`};
 o+=line(s0,'var(--mut)','6 4',2.2,'S0: model with its own albedo, snowpack too cold at rain onset, peak too low and late (illustrative).');
 o+=line(s2,'var(--water)','',3,'S2: UAV-informed albedo, closer to the observed peak (illustrative).');
 for(let t=3;t<=72;t+=4.5)o+=`<circle cx="${X(t)}" cy="${Y(obs(t))}" r="2.6" fill="var(--ink)" data-tip="Observed discharge (illustrative)"/>`;
 o+=T(X(38),Y(.74)-6,'S2 UAV albedo','ax','start',' style="fill:var(--water)"')+T(X(44),Y(.42),'S0 default','ax','start');
 // inset bars: event-water share
 const ix=cx0+cw2*.66,iy=Y(.95),iw=cw2*.32;o+=T(ix,iy-4,'rain share','ax');
 [['isotopes',.46,'var(--ink)'],['S0',.22,'var(--mut)'],['S2',.42,'var(--water)']].forEach((b,i)=>{const y=iy+6+i*13;o+=`<rect x="${ix+52}" y="${y}" width="${(iw-56)*b[1]/.6}" height="9" fill="${b[2]}" data-tip="Event-water share: ${b[0]} ${nf(b[1]*100)} % (illustrative)"/>${T(ix+48,y+8,b[0],'ax','end')}`});
 s.innerHTML=o}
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
 ['Later seasons through CryoSCOPE','CryoSCOPE cold spots are Czech mountains, Finnish Lapland, the Swiss Alps and the Indian Himalaya [[cryo]], with ČZU as a partner; whether SLF takes part is a question for today. The same protocol could run there in 2028–2029.','later years'],
 ['Snow algae in Czech mountains','Roman Juras studies algae blooms in Krkonoše forests (EGU 2025). Blooms need long melt periods, so they are unlikely in Davos in January–May but relevant for a Czech season.','later years'],
 ['Lysimeter and isotope lab','Weissfluhjoch has a 5 m² lysimeter; the status of lower Davos lysimeters is unverified. Ask ČVUT LWIA and WSL for long-term precision and price per sample; no European list price was found.','to clarify']];
$('#ideaList').innerHTML=IDEAS.map(i=>`<div class="idea"><h4>${esc(i[0])}</h4><p>${cite(i[1])}</p><div class="st">${esc(i[2])}</div></div>`).join('');
}
