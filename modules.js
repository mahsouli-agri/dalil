(()=>{
const svg=p=>`<svg class="art" viewBox="0 0 120 120" aria-hidden="true">${p.map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</svg>`;
const ART=[
svg(['M60 30C30 20 12 45 16 68C20 94 42 106 60 103C80 106 104 92 105 66C107 42 90 22 60 30','M60 30L38 24L52 36L40 46L60 39L78 48L68 35L86 27L60 30L62 12','M60 40C40 52 36 80 48 101','M60 40C82 52 86 80 74 101','M26 60C27 50 33 43 40 40']),
svg(['M24 98C10 86 28 70 50 52C72 32 88 14 100 22C112 32 92 52 72 72C52 92 36 108 24 98','M30 92C48 80 74 54 94 28','M36 98C58 82 80 60 100 32','M100 22L110 10','M45 72h1M62 60h1M58 76h1M78 46h1M40 86h1M84 36h1']),
svg(['M60 10C42 24 40 70 52 100H68C80 70 78 24 60 10','M60 10V100','M51 22C46 46 47 74 55 100','M69 22C74 46 73 74 65 100','M46 32h28M43 44h34M43 56h34M44 68h32M46 80h28M49 90h22','M52 106C30 96 22 70 20 46C36 58 48 80 56 104','M68 106C90 96 98 70 100 46C84 58 72 80 64 104','M60 100V116']),
svg(['M28 40C46 20 80 24 96 42C114 62 100 94 72 98C50 101 40 90 28 88C10 82 12 56 28 40','M40 48q6 5 12 0M76 46q5 6 11 2M62 74q6 5 12 0M32 72q5 4 10 0M84 72q4 4 8 0','M34 44C50 32 72 32 86 42','M24 76C40 90 70 92 90 78'])];
const leaf=(x,y,a)=>`M${x} ${y}q${10*a} ${-16} ${26} ${-14*a}q${-8} ${16*a} ${-26} ${14*a}l20 ${-11*a}`;
const SPRIG=`<svg class="art sprig" viewBox="0 0 220 40" aria-hidden="true">${['M0 22C60 14 140 30 220 18',leaf(30,20,1),leaf(72,20,-1),leaf(114,23,1),leaf(156,23,-1)].map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</svg>`;
const rows=t=>t.split('\n').map(r=>r.split('|'));
const T={
ar:{soil:'التربة والسقي',si:rows(`حموضة التربة pH|أغلب هذه المحاصيل تناسبها تربة بين 6 و7 تقريبا. خارج هذا المجال تقل إتاحة بعض العناصر.
الملوحة EC|تقاس بـ dS/m. فوق العتبة يبدأ المردود في الانخفاض.
المادة العضوية|الكمبوست الناضج يحسن بنية التربة وحفظها للماء.
قوام التربة|الرملية تصرف بسرعة وتحتاج سقيا متقاربا، والطينية تحتفظ بالماء وقد تختنق.
ماء السقي|حلله قبل الموسم: الملوحة والصوديوم والبور.
التنقيط|يقلل الضياع وبلل الأوراق. نظف النقاطات وتأكد من تساويها.
التسميد مع السقي|يعتمد على تحليل التربة والماء، ولا تخلط أسمدة دون التأكد من توافقها.`),th:'عتبة ملوحة التربة (ECe) حسب FAO',glo:'القاموس الزراعي',find:'ابحث عن مصطلح',j:'دفتر تتبع الحقل',f:['اسم الحقل','المحصول','تاريخ الزرع','تاريخ الملاحظة','الأعراض','ما قمت به','ملاحظات المتابعة'],save:'حفظ',del:'حذف',sure:'اضغط للتأكيد',empty:'لا توجد ملاحظات بعد.',local:'تحفظ البيانات في هذا الجهاز فقط، وقد تضيع إذا مسحت بيانات المتصفح.',fail:'تعذر الحفظ في هذا المتصفح.',ph:'صورة النبتة',cam:'التقط صورة',up:'اختر صورة',ai:'المعاينة فقط: الصورة لا ترسل ولا تحلل. التشخيص بالصور يحتاج ربط نموذج ذكاء اصطناعي حقيقي.',bad:'اختر صورة JPEG أو PNG أو WebP أقل من 8 ميغا.'},
fr:{soil:'Sol et irrigation',si:rows(`pH du sol|La plupart de ces cultures préfèrent environ 6 à 7. Hors de cette plage, certains éléments sont moins disponibles.
Salinité (CE)|Mesurée en dS/m. Au-delà du seuil, le rendement baisse.
Matière organique|Un compost mûr améliore la structure et la rétention d’eau.
Texture|Le sable draine vite et demande des apports fréquents ; l’argile retient l’eau et peut asphyxier.
Eau d’irrigation|Analysez avant la saison : salinité, sodium, bore.
Goutte-à-goutte|Moins de pertes et de feuillage mouillé. Nettoyez et contrôlez les goutteurs.
Fertigation|Sur la base d’analyses ; ne mélangez pas des engrais sans vérifier leur compatibilité.`),th:'Seuil de salinité du sol (ECe) selon la FAO',glo:'Glossaire agricole',find:'Chercher un terme',j:'Carnet de suivi',f:['Parcelle','Culture','Date de plantation','Date d’observation','Symptômes','Actions menées','Suivi'],save:'Enregistrer',del:'Supprimer',sure:'Confirmer',empty:'Aucune observation.',local:'Données enregistrées sur cet appareil seulement ; elles peuvent être perdues si vous effacez le navigateur.',fail:'Enregistrement impossible.',ph:'Photo de la plante',cam:'Prendre une photo',up:'Choisir une image',ai:'Aperçu seulement : l’image n’est ni envoyée ni analysée. Le diagnostic par image exige un vrai modèle d’IA.',bad:'Image JPEG, PNG ou WebP de moins de 8 Mo.'},
en:{soil:'Soil and irrigation',si:rows(`Soil pH|Most of these crops like about 6 to 7. Outside it some nutrients become less available.
Salinity (EC)|Measured in dS/m. Above the threshold, yield falls.
Organic matter|Mature compost improves structure and water holding.
Texture|Sand drains fast and needs frequent watering; clay holds water and can suffocate roots.
Irrigation water|Test before the season: salinity, sodium, boron.
Drip irrigation|Less waste and leaf wetness. Clean and check emitters.
Fertigation|Base it on soil and water tests; check fertilisers are compatible before mixing.`),th:'Soil salinity threshold (ECe), FAO',glo:'Farming glossary',find:'Search a term',j:'Field journal',f:['Field name','Crop','Planting date','Observation date','Symptoms','Actions taken','Follow-up'],save:'Save',del:'Delete',sure:'Confirm',empty:'No records yet.',local:'Stored on this device only; records may be lost if browser data is cleared.',fail:'Could not save.',ph:'Plant photo',cam:'Take a photo',up:'Choose an image',ai:'Preview only: the image is not sent or analysed. Image diagnosis needs a real AI model.',bad:'Use a JPEG, PNG or WebP under 8 MB.'}};
const GLO=rows(`السقي بالتنقيط|Irrigation goutte-à-goutte|Drip irrigation
التسميد مع السقي|Fertigation|Fertigation
الدورة الزراعية|Rotation des cultures|Crop rotation
المكافحة الحيوية|Lutte biologique|Biological control
المكافحة المتكاملة|Lutte intégrée|Integrated pest management
المشتل|Pépinière|Nursery
البيت المغطى|Serre|Greenhouse
مدة ما قبل الجني|Délai avant récolte|Pre-harvest interval
الشتلة|Plant|Seedling
التطعيم|Greffage|Grafting
الملوحة|Salinité|Salinity
العائل|Hôte|Host
الناقل|Vecteur|Vector
نقص العنصر|Carence|Deficiency`);
let J=[];try{J=JSON.parse(localStorage.getItem('journal'))||[]}catch(e){}
const box=document.createElement('div');document.querySelector('footer.ch').before(box);
const head=(n,t)=>`<span class="no">${n}</span><h2>${t}</h2>`;
const $=s=>box.querySelector(s);
function list(){const t=T[document.documentElement.lang],o=$('#jl');o.textContent=J.length?'':t.empty;
J.forEach((r,i)=>{const a=document.createElement('article');r.forEach((v,k)=>{if(!v)return;const p=document.createElement('p');p.dir='auto';p.textContent=t.f[k]+': '+v;a.append(p)});const b=document.createElement('button');b.className='pill';b.textContent=t.del;b.dataset.del=i;a.append(b);o.append(a)})}
const store=()=>{try{localStorage.setItem('journal',JSON.stringify(J))}catch(e){$('#jm').textContent=T[document.documentElement.lang].fail}};
function render(){const l=document.documentElement.lang,t=T[l],N=S[l].names;
box.innerHTML=`<section class="ch">${ART[3]}${head('05',t.soil)}<div class="cols2">${t.si.map(r=>`<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div><h3>${t.th}</h3><table>${[['tomato',2.5],['cucumber',2.5],['maize',1.7],['potato',1.7]].map(([c,v])=>`<tr><td>${N[c]}</td><td dir="ltr">${v} dS/m</td></tr>`).join('')}</table><p><a href="https://www.fao.org/4/Y4263E/y4263e0e.htm" target="_blank" rel="noopener">FAO – Crop salt tolerance data</a></p></section>
<section class="ch">${ART[0]}${head('06',t.ph)}<label class="pill">${t.cam}<input hidden type="file" accept="image/*" capture="environment"></label><label class="pill">${t.up}<input hidden type="file" accept="image/jpeg,image/png,image/webp"></label><p id="pm"></p><img id="pv" alt="${t.ph}" hidden><p><small>${t.ai}</small></p></section>
<section class="ch">${ART[2]}${head('07',t.j)}<div class="form">${t.f.map((f,i)=>`<label>${f}${i===1?`<select>${Object.values(N).map(n=>`<option>${n}</option>`).join('')}</select>`:`<input maxlength="300" type="${i===2||i===3?'date':'text'}">`}</label>`).join('')}</div><button class="pill" id="js">${t.save}</button><p id="jm"></p><div id="jl"></div><p><small>${t.local}</small></p></section>
<section class="ch">${ART[1]}${head('08',t.glo)}<div class="form"><input id="gq" type="search" placeholder="${t.find}" aria-label="${t.find}"></div><table id="gt">${GLO.map(r=>`<tr><td lang="ar">${r[0]}</td><td lang="fr">${r[1]}</td><td lang="en">${r[2]}</td></tr>`).join('')}</table></section>`;
list();decorate()}
const io=window.IntersectionObserver&&new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));
function decorate(){document.querySelectorAll('.crops button').forEach((b,i)=>{if(!b.querySelector('svg'))b.insertAdjacentHTML('beforeend',ART[i])});
document.querySelectorAll('#home a').forEach((a,i)=>{if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',ART[i])});
document.querySelectorAll('.ch h2').forEach(h=>{if(!h.nextElementSibling?.matches('.sprig'))h.insertAdjacentHTML('afterend',SPRIG)});
document.querySelectorAll('.art').forEach(s=>io?io.observe(s):s.classList.add('on'))}
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.id==='js'){const v=[...box.querySelectorAll('.form label>*')].map(x=>x.value.trim());if(!v[0]&&!v[4])return;J.unshift(v);store();list()}
if(b.dataset.del!==undefined){if(!b.dataset.ok){b.dataset.ok=1;b.textContent=T[document.documentElement.lang].sure;return}J.splice(+b.dataset.del,1);store();list()}});
box.addEventListener('input',e=>{if(e.target.id==='gq'){const q=e.target.value.toLowerCase();box.querySelectorAll('#gt tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q))}});
box.addEventListener('change',e=>{if(e.target.type!=='file')return;const f=e.target.files[0],m=$('#pm'),v=$('#pv');if(!f)return;
if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>8e6){m.textContent=T[document.documentElement.lang].bad;v.hidden=true;return}
m.textContent='';const r=new FileReader();r.onload=()=>{v.src=r.result;v.hidden=false};r.readAsDataURL(f)});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
})();
