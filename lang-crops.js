const parse=t=>t.trim().split('\n').map(r=>r.split('|'));
const MORET={fr:{
cucumber:parse(`
Oïdium|Poudre blanche sur les feuilles.|Variétés résistantes, aération, espacement.|Soufre ou bicarbonate de potassium homologués. Le concombre est sensible au soufre par forte chaleur.|Favorisé par un temps doux, l’ombre et une mauvaise aération.
Mildiou|Taches jaunes anguleuses, duvet gris sous la feuille.|Limiter l’humidité du feuillage, goutte-à-goutte, variétés résistantes.|Cuivre homologué en préventif, avec modération.|Se propage très vite avec l’humidité et la rosée.
Pucerons et aleurodes|Petits insectes sous les feuilles, miellat, crispation.|Filets, pièges jaunes, désherbage.|Coccinelles et chrysopes contre les pucerons, Encarsia contre l’aleurode.|Sucent la sève, transmettent des virus ; la fumagine noire pousse sur le miellat.
Acarien tétranyque|Fins points jaunes et toiles.|Surveiller le dessous des feuilles, éviter poussière et stress hydrique.|Acarien prédateur Phytoseiulus persimilis.|Se multiplie par temps chaud et poussiéreux.
Virus de la mosaïque du concombre|Feuilles et fruits marbrés et déformés.|Variétés résistantes et lutte contre les pucerons.|Aucun traitement, arracher les plants atteints.|Transmis en quelques secondes par les pucerons ; les traiter ne suffit pas à l’arrêter.
Fusariose|Flétrissement progressif et jaunissement.|Plants greffés et rotation.|Trichoderma en préventif.|Persiste des années dans le sol ; le flétrissement apparaît d’abord à midi.
Fonte des semis (Pythium)|Pourriture du collet et chute des plantules.|Sol drainant, pas d’excès d’eau.|Trichoderma en pépinière.|Attaque les plantules en sol gorgé d’eau.
Anthracnose|Taches sombres en creux.|Semences saines et rotation.|Cuivre homologué en préventif.|Disséminée par les éclaboussures, par temps chaud et humide.
Thrips|Taches argentées et déformations.|Pièges bleus.|Punaise prédatrice Orius.|Très petits insectes cachés dans les fleurs et les bourgeons.
Nématodes à galles|Nanisme et galles sur les racines.|Rotation et solarisation.|Compost et produits biologiques homologués.|Gênent l’absorption de l’eau : la plante flétrit malgré l’arrosage.`),
maize:parse(`
Sésamie (foreur des tiges)|Trous dans la tige et les feuilles, flétrissement du sommet.|Détruire les résidus, respecter la date de semis, rotation.|Trichogrammes, et Bacillus thuringiensis avant l’entrée dans la tige.|La chenille hiverne dans les résidus de tiges puis attaque la nouvelle culture.
Noctuelle de l’épi (Helicoverpa armigera)|Chenilles mangeant les grains au sommet de l’épi.|Pièges à phéromones pour suivre les vols.|Bacillus thuringiensis et trichogrammes.|Le papillon pond sur les soies ; la chenille pénètre par le sommet.
Pucerons|Colonies sur les feuilles et la panicule.|Surveiller, éviter l’excès d’azote.|Préserver coccinelles et chrysopes.|Plus gênants à la floraison, ils peuvent gêner la pollinisation.
Charbon commun|Tumeurs grises remplies de poudre noire.|Variétés tolérantes, éviter les blessures, rotation.|Retirer et détruire les tumeurs avant leur ouverture.|Pénètre par les blessures ; les spores restent des années dans le sol.
Rouille|Pustules brun orangé.|Variétés tolérantes.|La surveillance suffit souvent.|Favorisée par un temps doux et humide.
Helminthosporiose du nord|Longues taches gris verdâtre.|Rotation et enfouissement des résidus.|Variétés résistantes.|Commence par les feuilles basses, favorisée par une rosée prolongée.
Fusariose de la tige et de l’épi|Moisissure rose ou blanche.|Lutter contre les foreurs et bien sécher la récolte.|Ne pas donner les grains moisis au bétail.|Entre par les trous d’insectes et peut produire des mycotoxines dangereuses.
Virus de la mosaïque nanisante|Stries claires et nanisme.|Variétés résistantes et désherbage.|Aucun traitement.|Transmis par les pucerons à partir de graminées adventices.
Vers gris et taupins|Plantules coupées ou flétries.|Labour et surveillance avant semis.|Nématodes utiles en produits homologués.|Actifs la nuit près de la surface, surtout sur terrain enherbé.`),
potato:parse(`
Mildiou|Taches sombres sur les feuilles, pourriture brune des tubercules.|Plants certifiés, buttage, garder le feuillage sec.|Cuivre homologué en préventif, avec modération.|Favorisé par le froid humide ; la pluie entraîne les spores vers les tubercules.
Alternariose|Taches brunes en anneaux concentriques.|Rotation, fertilisation et irrigation équilibrées.|Produits homologués à base de Bacillus.|Plus forte sur les plants âgés ou affaiblis.
Teigne de la pomme de terre|Galeries dans les feuilles et les tubercules.|Buttage, récolte à temps, stockage frais et propre.|Pièges à phéromones et Bacillus thuringiensis homologué.|Atteint les tubercules découverts et continue au stockage.
Jambe noire (bactérie)|Base de la tige noire, pourriture molle.|Plants certifiés et sol drainant.|Aucun traitement, éliminer les plants atteints.|Transmise par les plants contaminés, aggravée en sol saturé d’eau.
Gale commune|Croûtes rugueuses sur les tubercules.|Rotation et arrosage régulier.|Éviter le fumier non composté.|Plus forte en sol sec et alcalin à la tubérisation.
Rhizoctone brun|Points noirs sur les tubercules, levée faible.|Plants sains.|Trichoderma.|Favorisé par un sol froid et humide.
Virus PVY|Marbrures et crispation.|Plants certifiés et lutte contre les pucerons.|Aucun traitement, arracher les plants atteints.|Transmis par les pucerons ; s’accumule si l’on replante ses propres tubercules.
Nématodes à kystes|Nanisme et jaunissement par foyers.|Longue rotation et plants certifiés.|Signaler tout soupçon à l’ONSSA.|Les kystes restent de nombreuses années dans le sol.
Doryphore|Coléoptères rayés mangeant les feuilles.|Ramassage manuel et rotation.|Bacillus thuringiensis tenebrionis en produit homologué.|Hiverne dans le sol ; œufs orangés sous les feuilles.`)},
en:{
cucumber:parse(`
Powdery mildew|White powder on leaves.|Resistant varieties, airflow, spacing.|Registered sulfur or potassium bicarbonate. Cucumber is sensitive to sulfur in heat.|Favoured by mild weather, shade and poor ventilation.
Downy mildew|Angular yellow spots, grey fuzz under the leaf.|Keep leaves dry, drip irrigate, resistant varieties.|Registered copper, preventively and sparingly.|Spreads very fast with humidity and dew.
Aphids and whitefly|Small insects under leaves, sticky honeydew, curling.|Nets, yellow traps, weeding.|Ladybirds and lacewings for aphids, Encarsia for whitefly.|They suck sap and carry viruses; black sooty mould grows on the honeydew.
Spider mite|Fine yellow dots and webbing.|Check leaf undersides, avoid dust and water stress.|Predatory mite Phytoseiulus persimilis.|Multiplies in hot dusty weather.
Cucumber mosaic virus|Mottled, distorted leaves and fruit.|Resistant varieties and aphid control.|No cure, pull infected plants.|Aphids transmit it within seconds, so spraying them will not stop it.
Fusarium wilt|Gradual wilting and yellowing.|Grafted seedlings and rotation.|Trichoderma preventively.|Survives years in soil; wilting first shows at midday.
Damping-off (Pythium)|Rotting stem base and collapsing seedlings.|Free-draining soil, no overwatering.|Trichoderma in the nursery.|Attacks seedlings in waterlogged soil.
Anthracnose|Dark sunken spots.|Healthy seed and rotation.|Registered copper, preventively.|Spread by rain and water splash in warm humid weather.
Thrips|Silvery patches and distortion.|Blue traps.|Predatory bug Orius.|Tiny insects hiding in flowers and buds.
Root-knot nematodes|Stunting and root galls.|Rotation and solarisation.|Compost and registered biological products.|They block water uptake, so plants wilt despite watering.`),
maize:parse(`
Stem borer (Sesamia)|Holes in stem and leaves, wilting tip.|Destroy residues, keep to the sowing date, rotate.|Trichogramma, and Bacillus thuringiensis before larvae enter the stem.|Larvae overwinter in stalk residues and attack the new crop.
Cob worm (Helicoverpa armigera)|Caterpillars eating kernels at the cob tip.|Pheromone traps to monitor moths.|Bacillus thuringiensis and Trichogramma.|The moth lays eggs on the silks and the larva enters the tip.
Aphids|Colonies on leaves and tassel.|Monitor, avoid excess nitrogen.|Protect ladybirds and lacewings.|Worst at flowering, when they can hinder pollination.
Common smut|Grey galls full of black powder.|Tolerant varieties, avoid wounds, rotate.|Remove and destroy galls before they burst.|Enters through wounds; spores stay in soil for years.
Rust|Orange-brown pustules.|Tolerant varieties.|Monitoring is often enough.|Favoured by mild humid weather.
Northern leaf blight|Long grey-green lesions.|Rotate and bury residues.|Resistant varieties.|Starts on lower leaves and worsens with long dew periods.
Fusarium stalk and ear rot|Pink or white mould.|Control borers and dry the harvest well.|Do not feed mouldy grain to animals.|Enters through insect holes and can produce dangerous mycotoxins.
Maize dwarf mosaic virus|Pale streaks and stunting.|Resistant varieties and weeding.|No cure.|Aphids carry it from grassy weeds.
Cutworms and wireworms|Cut or wilting seedlings.|Plough and check before sowing.|Beneficial nematodes in registered products.|Active at night near the soil surface, especially in weedy land.`),
potato:parse(`
Late blight|Dark patches on leaves, brown rot in tubers.|Certified seed tubers, earthing up, keep leaves dry.|Registered copper, preventively and sparingly.|Favoured by cool wet weather; rain washes spores down to tubers.
Early blight|Brown spots with concentric rings.|Rotation, balanced feeding and watering.|Registered Bacillus-based products.|Worse on old or weakened plants.
Potato tuber moth|Tunnels in leaves and tubers.|Earthing up, timely harvest, cool clean storage.|Pheromone traps and registered Bacillus thuringiensis.|Reaches exposed tubers and continues in storage.
Blackleg (bacteria)|Black stem base, soft rot.|Certified seed tubers and drained soil.|No cure, remove infected plants.|Carried by infected seed tubers, worse in waterlogged soil.
Common scab|Rough crusts on tubers.|Rotation and regular watering.|Avoid uncomposted manure.|Worse in dry alkaline soil while tubers form.
Black scurf (Rhizoctonia)|Black specks on tubers, poor emergence.|Healthy seed tubers.|Trichoderma.|Favoured by cold wet soil.
Potato virus Y|Mottling and crinkling.|Certified seed tubers and aphid control.|No cure, pull infected plants.|Carried by aphids; builds up if you replant your own tubers.
Potato cyst nematodes|Stunting and yellowing in patches.|Long rotation and certified seed tubers.|Report suspicion to ONSSA.|Cysts survive in soil for many years.
Colorado potato beetle|Striped beetles eating leaves.|Hand picking and rotation.|Bacillus thuringiensis tenebrionis in a registered product.|Overwinters in soil; orange eggs under leaves.`)}};
