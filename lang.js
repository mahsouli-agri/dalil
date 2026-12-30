const S={
ar:{names:NAMES,found:'نتائج البحث',home:'القائمة الرئيسية: اختر محصولا',crop:c=>`أمراض ونقص عناصر ${NAMES[c]}`,h:['كيف تعرفه؟','الوقاية','الحل الحيوي','طريقة الاستعمال'],safe:'البس قفازات وكمامة، وخذ المقدار ومدة الانتظار قبل الجني من ملصق منتج مرخص من ONSSA.',none:'لا توجد نتيجة. جرّب كلمة أخرى أو اختر «الكل».',nohow:'ركز على الوقاية، وافحص الحقل أسبوعيا، واستشر مختصا إذا انتشرت الإصابة.',soon:''},
fr:{names:{tomato:'Tomate',cucumber:'Concombre',maize:'Maïs',potato:'Pomme de terre'},found:'Résultats',home:'Menu principal : choisissez une culture',crop:c=>`${S.fr.names[c]} : maladies et carences`,h:['Comment le reconnaître ?','Prévention','Solution biologique','Mode d’emploi'],safe:'Portez des gants et un masque. Suivez la dose et le délai avant récolte sur l’étiquette d’un produit homologué par l’ONSSA.',none:'Aucun résultat. Essayez un autre mot.',nohow:'Misez sur la prévention, inspectez chaque semaine et consultez un spécialiste si l’attaque s’étend.',soon:'Les fiches de cette culture ne sont pas encore traduites ; elles s’affichent en arabe.'},
en:{names:{tomato:'Tomato',cucumber:'Cucumber',maize:'Maize',potato:'Potato'},found:'Results',home:'Main menu: choose a crop',crop:c=>`${S.en.names[c]}: diseases and deficiencies`,h:['How to recognise it','Prevention','Biological solution','How to use it'],safe:'Wear gloves and a mask. Take the dose and pre-harvest interval from the label of an ONSSA-registered product.',none:'No results. Try another word.',nohow:'Focus on prevention, check the field weekly and ask a specialist if it spreads.',soon:'Sheets for this crop are not translated yet, so they appear in Arabic.'}};
const rows2=t=>t.trim().split('\n').map(r=>r.split('|'));
const TOM={
fr:rows2(`
Tuta absoluta (mineuse de la tomate)|Galeries transparentes dans les feuilles, trous dans les fruits.|Pièges à phéromones, filets anti-insectes, retrait des feuilles atteintes.|Punaise prédatrice Nesidiocoris tenuis et Bacillus thuringiensis.|Petit papillon nocturne qui pond sur les feuilles ; la chenille creuse à l’intérieur. Se multiplie vite par temps chaud.
Aleurode et virus TYLCV|Petits insectes blancs sous les feuilles, puis feuilles jaunes enroulées et nanisme.|Filets, pièges jaunes, variétés résistantes, arrachage des plants virosés.|Contre l’insecte : parasitoïdes Eretmocerus et Encarsia. Aucun traitement contre le virus.|L’aleurode transmet le virus de plante en plante. Une infection précoce est la plus grave.
Mildiou|Taches sombres d’aspect huileux sur feuilles, tiges et fruits.|Aérer, ne pas mouiller le feuillage, espacer les plants.|Cuivre homologué en préventif et avec modération, car il s’accumule dans le sol.|Se propage vite par temps frais et humide et peut détruire une parcelle en quelques jours.
Pourriture grise (Botrytis)|Duvet gris sur fruits, fleurs et tiges.|Réduire l’humidité, éviter les blessures.|Produits homologués à base de Trichoderma ou Bacillus.|Pénètre par les blessures et les fleurs fanées, surtout sous serre mal aérée.
Oïdium|Poudre blanche ou taches jaunes sur les feuilles.|Aérer et surveiller tôt.|Soufre ou bicarbonate de potassium en produits homologués.|Apparaît par temps doux, même sans feuillage mouillé.
Virus du fruit rugueux brun (ToBRFV)|Feuilles marbrées, fruits tachés et rugueux.|Semences contrôlées, désinfection stricte, au moins 3 mois de vide cultural.|Aucun traitement. Signalez tout soupçon à l’ONSSA.|Se transmet par contact, outils, vêtements et semences, et persiste dans les débris.
Alternariose|Taches brunes en anneaux concentriques.|Rotation et retrait des feuilles basses.|Produits homologués à base de Bacillus.|Commence par les vieilles feuilles ; favorisée par la chaleur et la rosée.
Fusariose vasculaire|Jaunissement d’un côté et flétrissement.|Variétés résistantes ou plants greffés.|Trichoderma en préventif. Pas de traitement du plant atteint.|Champignon du sol qui bouche les vaisseaux ; la tige coupée montre des stries brunes.
Chancre bactérien|Flétrissement, chancres sur tige, taches sur fruits.|Semences saines, outils désinfectés.|Pas de traitement fiable ; éliminez le plant atteint.|Se transmet par les semences, les outils et l’arrosage par aspersion.
Nématodes à galles|Nanisme et galles sur les racines.|Rotation et solarisation du sol.|Compost et produits biologiques homologués.|Vers microscopiques qui attaquent les racines, fréquents en sol sableux et chaud.
Acarien tétranyque|Points jaunes et toiles fines.|Surveiller le dessous des feuilles.|Acarien prédateur Phytoseiulus.|Se multiplie par temps chaud et sec ; visible à la loupe.
Thrips et virus TSWV|Taches argentées ou anneaux sur feuilles et fruits.|Pièges bleus et désherbage.|Punaise prédatrice Orius contre les thrips.|Le virus est transmis par les thrips et touche aussi des mauvaises herbes.`),
en:rows2(`
Tuta absoluta (tomato leaf miner)|Clear tunnels in leaves, holes in fruit.|Pheromone traps, insect nets, removal of mined leaves.|Predatory bug Nesidiocoris tenuis and Bacillus thuringiensis.|A small night-flying moth lays eggs on leaves and the caterpillar mines inside. It multiplies fast in heat.
Whitefly and TYLCV virus|Small white insects under leaves, then yellow curled leaves and stunting.|Nets, yellow traps, resistant varieties, pulling infected plants.|Against the insect: Eretmocerus and Encarsia parasitoids. No cure for the virus.|Whiteflies carry the virus from plant to plant. Early infection is the worst.
Late blight|Dark water-soaked patches on leaves, stems and fruit.|Ventilate, keep leaves dry, space plants.|Registered copper, preventively and sparingly, as it builds up in soil.|Spreads fast in cool wet weather and can destroy a field in days.
Grey mould (Botrytis)|Grey fuzz on fruit, flowers and stems.|Lower humidity, avoid wounds.|Registered products based on Trichoderma or Bacillus.|Enters through wounds and dead flowers, especially in poorly aired greenhouses.
Powdery mildew|White powder or yellow spots on leaves.|Ventilate and monitor early.|Sulfur or potassium bicarbonate in registered products.|Appears in mild weather and does not need wet leaves.
Tomato brown rugose fruit virus (ToBRFV)|Mottled leaves, blotched wrinkled fruit.|Tested seed, strict disinfection, at least a 3-month crop-free break.|No cure. Report suspected cases to ONSSA.|Spreads by touch, tools, clothing and seed, and survives in plant debris.
Early blight|Brown spots with concentric rings.|Crop rotation and removal of lower leaves.|Registered Bacillus-based products.|Starts on older leaves and worsens with heat and dew.
Fusarium wilt|Yellowing on one side and wilting.|Resistant varieties or grafted seedlings.|Trichoderma preventively. An infected plant cannot be cured.|A soil fungus that blocks the vessels; a cut stem shows brown streaks.
Bacterial canker|Wilting, stem cankers, fruit spots.|Healthy seed, disinfected tools.|No reliable cure; remove the infected plant.|Spreads by seed, tools and overhead watering.
Root-knot nematodes|Stunting and galls on roots.|Rotation and soil solarisation.|Compost and registered biological products.|Microscopic worms that attack roots, common in warm sandy soil.
Spider mite|Fine yellow dots and thin webbing.|Check leaf undersides.|Predatory mite Phytoseiulus.|Multiplies in hot dry weather; visible with a hand lens.
Thrips and TSWV virus|Silvery patches or rings on leaves and fruit.|Blue traps and weeding.|Predatory bug Orius against thrips.|Thrips transmit the virus, which also lives on many weeds.`)};
const DEFT={
fr:rows2(`
Carence en azote (N)|Jaunissement général commençant par les vieilles feuilles.|Analyse du sol, légumineuses.|Compost ou fumier bien décomposé.
Carence en phosphore (P)|Nanisme, teinte pourpre ou vert foncé.|Analyse du sol ; aggravée par le froid.|Compost et phosphate naturel selon l’analyse.
Carence en potassium (K)|Bords des vieilles feuilles brûlés, fruits faibles.|Important pour la pomme de terre et la tomate.|Sulfate de potassium d’origine naturelle.
Carence en magnésium (Mg)|Jaunissement entre les nervures des vieilles feuilles.|Ne pas abuser du potassium.|Sulfate de magnésium.
Carence en calcium (Ca)|Nécrose apicale de la tomate, jeunes feuilles déformées.|Arrosage régulier.|Correction du calcium selon l’analyse.
Carence en fer (Fe)|Jeunes feuilles jaunes aux nervures vertes.|Fréquente en sol calcaire.|Chélate de fer homologué.
Carence en zinc (Zn)|Bandes blanches sur le maïs, petites feuilles.|Éviter l’excès de phosphore.|Pulvérisation foliaire homologuée selon l’analyse.
Carence en bore (B)|Mort du sommet, fruits ou tubercules fendus.|L’écart entre carence et toxicité est faible.|N’en ajoutez qu’après analyse.`),
en:rows2(`
Nitrogen (N) deficiency|General yellowing starting on older leaves.|Soil test, grow legumes.|Compost or well-rotted manure.
Phosphorus (P) deficiency|Stunting, purple or dark green colour.|Soil test; worse in cold weather.|Compost and rock phosphate as the test indicates.
Potassium (K) deficiency|Scorched edges on older leaves, poor fruit.|Important for potato and tomato.|Potassium sulfate from a natural source.
Magnesium (Mg) deficiency|Yellowing between veins of older leaves.|Do not overapply potassium.|Magnesium sulfate.
Calcium (Ca) deficiency|Blossom-end rot in tomato, distorted young leaves.|Regular watering.|Calcium correction as the test indicates.
Iron (Fe) deficiency|Yellow young leaves with green veins.|Common in chalky soil.|Registered iron chelate.
Zinc (Zn) deficiency|White bands on maize, small leaves.|Avoid excess phosphorus.|Registered foliar spray as the test indicates.
Boron (B) deficiency|Dead growing tip, cracked fruit or tubers.|The margin between deficiency and toxicity is narrow.|Add only after a test.`)};
const HOWT={
fr:rows2(`
Bacillus thuringiensis|Traiter les jeunes chenilles|Pulvériser le soir, sur les deux faces|Renouveler après la pluie et selon l’étiquette
Produits à base de Bacillus|En préventif ou dès la première tache|Matin ou soir, bien couvrir|Renouveler selon l’étiquette
Trichoderma|À la pépinière ou au trou de plantation|Sol humide sans excès|Ne pas mélanger avec un fongicide
Cuivre|Avant les périodes humides|Couvrir sans ruissellement|Respecter le nombre maximal d’applications
Soufre|Dès les premiers signes|Éviter les fortes chaleurs (environ 28 °C et plus)|Ne pas mélanger avec des huiles
Bicarbonate de potassium|Tester sur quelques feuilles, attendre 2 jours|Traiter les deux faces|Agit par contact : renouveler selon l’étiquette
Pièges à phéromones|Poser dès la plantation|Compter les captures chaque semaine|Changer la capsule selon la notice
Pièges englués|Juste au-dessus des plants|Les remonter avec la croissance|Les changer quand ils sont pleins
Auxiliaires|Commander chez un fournisseur spécialisé|Lâcher dès les premiers ravageurs|Éviter les pesticides à large spectre
Nématodes utiles|Le soir sur sol humide|Utiliser dès la préparation|Garder le sol humide
Compost|Bien mûr, à odeur de terre|Incorporer avant plantation|Jamais frais près des racines
Correction d’une carence|Analyser d’abord le sol ou les feuilles|N’apporter que l’élément manquant|Suivre les nouvelles feuilles
Éliminer les plants atteints|Les marquer|Arracher par temps sec, mettre en sac, pas au compost|Se laver les mains et désinfecter les outils`),
en:rows2(`
Bacillus thuringiensis|Treat young caterpillars|Spray in the evening, both leaf sides|Repeat after rain and as the label says
Bacillus products|Preventively or at the first spot|Morning or evening, full coverage|Repeat as the label says
Trichoderma|In the nursery or planting hole|Moist but not waterlogged soil|Do not mix with a fungicide
Copper|Before humid spells|Cover leaves without run-off|Do not exceed the maximum number of sprays
Sulfur|At the first signs|Avoid hot days (about 28 °C and above)|Do not mix with oils
Potassium bicarbonate|Test a few leaves and wait 2 days|Spray both sides|Works on contact: repeat as the label says
Pheromone traps|Set out at planting|Count catches weekly|Replace lures as instructed
Sticky traps|Just above the plants|Raise them as plants grow|Replace when full
Natural enemies|Order from a specialist supplier|Release at the first pests|Avoid broad-spectrum pesticides
Beneficial nematodes|Apply in the evening to moist soil|Use as soon as mixed|Keep the soil moist
Compost|Fully mature, smells like earth|Work in before planting|Never fresh near roots
Correcting a deficiency|Test soil or leaves first|Add only the missing element|Watch the new leaves
Removing infected plants|Mark them|Pull on a dry day, bag them, do not compost|Wash hands and disinfect tools`)};
const CAP={'الفراشة البالغة':['Papillon adulte','Adult moth'],'الذبابة البيضاء الناقلة':['Aleurode vecteur','Whitefly vector'],'أسفل الورقة':['Dessous de la feuille','Leaf underside'],'على الثمار':['Sur les fruits','On fruit'],'عفن رمادي على ثمرة':['Pourriture grise sur fruit','Grey mould on fruit'],'على الأوراق':['Sur les feuilles','On leaves'],'تبقع الثمار (يشبه أمراضا أخرى)':['Fruits marbrés (ressemble à d’autres maladies)','Blotched fruit (resembles other diseases)'],'على ثمرة. © صاحب الصورة (أرشيف 539341…)':['Sur fruit. © auteur (archive 539341…)','On fruit. © photographer (archive 539341…)'],'اصفرار من جهة':['Jaunissement d’un côté','One-sided yellowing'],'داخل الساق':['Intérieur de la tige','Inside the stem'],'حواف محترقة':['Bords brûlés','Scorched edges'],'عقد على الجذور':['Galles racinaires','Root galls'],'جذر سليم ومصاب':['Racine saine et atteinte','Healthy and infected roots'],'العنكبوت مكبرا':['Acarien grossi','Magnified mite'],'الضرر. © D. Blancard (INRA)':['Dégâts. © D. Blancard (INRA)','Damage. © D. Blancard (INRA)'],'حشرة التربس':['Thrips','Thrips insect'],'حلقات TSWV':['Anneaux TSWV','TSWV rings']};

let lang='ar';
try{lang=S[localStorage.getItem('lang')]?localStorage.getItem('lang'):'ar'}catch(e){}
function tr(c,d){if(lang==='ar')return null;let i=DEF.indexOf(d);if(i>=0){const r=DEFT[lang][i];return{d:[r[0],d[1],r[1],r[2],r[3],'']}}
i=c?CROPS[c].indexOf(d):-1;if(i<0)return null;const r=(c==='tomato'?TOM[lang]:MORET[lang][c])[i];return{d:[r[0],d[1],r[1],r[2],r[3],r[4]]}}
function steps(d,ok){const t=d[3]+' '+d[4];const out=HOW.map((h,i)=>h[0].test(t)?(ok&&lang!=='ar'?HOWT[lang][i]:[h[1],...h[2].split('|')]):null).filter(Boolean);
return out.map(r=>`<h4>${r[0]}</h4><ol>${r.slice(1).map(x=>`<li>${x}</li>`).join('')}</ol>`).join('')||`<p>${S[ok?lang:'ar'].nohow}</p>`}
function show(f){filter=f;const T=S[lang],words=norm(q.value).split(/\s+/).filter(Boolean),home=!crop&&!words.length;
document.getElementById('home').hidden=!home;
const pool=words.length?[...Object.keys(CROPS).flatMap(c=>CROPS[c].map(d=>[c,d])),...DEF.map(d=>['',d])]:crop?[...CROPS[crop],...DEF].map(d=>[crop,d]):[];
const found=pool.filter(([c,d])=>{const x=tr(c,d),text=norm([NAMES[c],T.names[c],d[0],d[2],d[3],x&&x.d[0],x&&x.d[2],x&&x.d[3]].join(' '));return(f==='all'||d[1].includes(f))&&words.every(w=>text.includes(w))});
document.getElementById('title').textContent=words.length?`${T.found} (${found.length})`:home?T.home:T.crop(crop);
list.innerHTML=found.map(([c,d],i)=>{const x=tr(c,d),ok=lang==='ar'||!!x,e=x?x.d:d,U=S[ok?lang:'ar'],m=IMG[D.indexOf(d)];
return `<details name="disease" style="--i:${i}"${ok?'':' dir="rtl" lang="ar"'}><summary>${e[0]}${words.length&&c?` (${U.names[c]})`:''}</summary><div class="body"><div class="pics">${(m||[]).map(p=>{const cap=ok&&lang!=='ar'&&CAP[p[1]]?CAP[p[1]][lang==='fr'?0:1]:p[1];return `<figure><img loading="lazy" decoding="async" src="${p[0]}" alt="${cap}"><figcaption>${cap}</figcaption></figure>`}).join('')}</div><h3>${U.h[0]}</h3><p>${e[2]} ${e[5]||''}</p><h3>${U.h[1]}</h3><p>${e[3]}</p><h3>${U.h[2]}</h3><p>${e[4]}</p><h3>${U.h[3]}</h3>${steps(d,ok)}<p class="note">${U.safe}</p></div></details>`}).join('')||(home?'':`<p>${T.none}</p>`)}

const UI={
'h1':[['Guide des cultures'],['Crop Guide']],
'header p':[['Pour les producteurs de tomate, concombre, maïs et pomme de terre au Maroc : reconnaître le problème, puis prévenir et agir biologiquement.'],['For tomato, cucumber, maize and potato growers in Morocco: identify the problem, then prevent and act biologically.']],
'#menu':[['☰ Menu'],['☰ Menu']],
'#side h2':[['Choisissez la culture','Où voyez-vous le problème ?'],['Choose the crop','Where do you see the problem?']],
'#crops button':[['Tomate','Concombre','Maïs','Pomme de terre'],['Tomato','Cucumber','Maize','Potato']],
'#home a':[['Tomate','Concombre','Maïs','Pomme de terre'],['Tomato','Cucumber','Maize','Potato']],
'#chips button':[['Tout','Feuilles','Fruits, tubercules ou épis','Insectes visibles','Carences'],['All','Leaves','Fruit, tubers or cobs','Insects seen','Deficiencies']],
'#side nav a':[['🏠 Menu principal','Risques des pesticides','Protéger la culture'],['🏠 Main menu','Pesticide risks','Protect your crop']],
'#chem h2':[['Pourquoi réduire les pesticides chimiques ?'],['Why use fewer chemical pesticides?']],
'#chem li':[['Ils peuvent nuire à l’applicateur sans gants, masque et tenue.','Des résidus peuvent rester si le délai avant récolte n’est pas respecté.','Ils tuent abeilles et auxiliaires et peuvent polluer l’eau et le sol.','Leur usage répété favorise les résistances.'],['They can harm anyone spraying without gloves, mask and overalls.','Residues can remain if the pre-harvest interval is ignored.','They kill bees and beneficial insects and can pollute water and soil.','Repeated use makes pests resistant.']],
'#rules h2':[['Règles qui protègent la culture'],['Rules that protect your crop']],
'#rules li':[['Semences et plants sains, d’origine connue.','Arroser au goutte-à-goutte et bien aérer la serre.','Inspecter les plants chaque semaine.','Retirer les parties atteintes et les éloigner.','Désinfecter outils et mains.'],['Use healthy seed and seedlings of known origin.','Drip irrigate and ventilate the greenhouse well.','Inspect plants every week.','Remove affected parts from the field.','Disinfect tools and hands.']],
'main>p.note':[['Guide de sensibilisation, pas un diagnostic certain. « Naturel » ne veut pas toujours dire « sans danger ». N’utilisez que des produits homologués par l’ONSSA, suivez l’étiquette et consultez un ingénieur agronome.'],['An awareness guide, not a certain diagnosis. “Natural” does not always mean “safe”. Use only ONSSA-registered products, follow the label and ask an agronomist.']]};
const AR={},PH={ar:q.placeholder,fr:'Décrivez : taches, galeries…',en:'Describe: spots, tunnels…'};
for(const s in UI)AR[s]=[...document.querySelectorAll(s)].map(el=>el.lastChild.textContent);
function setLang(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}
document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
for(const s in UI){const t=l==='ar'?AR[s]:UI[s][l==='fr'?0:1];document.querySelectorAll(s).forEach((el,i)=>el.lastChild.textContent=t[i])}
q.placeholder=PH[l];q.setAttribute('aria-label',PH[l]);
document.querySelectorAll('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));show(filter)}
document.getElementById('langs').onclick=e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.l)};
setLang(lang);
const th=document.getElementById('theme'),root=document.documentElement,sys=matchMedia('(prefers-color-scheme: dark)');
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':sys.matches;
const paint=()=>{th.textContent=dark()?'☀️':'🌙';th.setAttribute('aria-pressed',dark())};
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
th.onclick=()=>{root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}paint()};
paint();
