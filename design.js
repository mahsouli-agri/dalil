(()=>{
const X={
ar:{k:'دليل المزارع المغربي',h:'اقرأ نبتتك',p:'تعرّف على أمراض محاصيلك، وابدأ بالوقاية والحلول الحيوية.',go:'ابدأ التشخيص',lib:'المكتبة',c:'اختر محصولك',g:'ما الذي يصيب النبات؟',cap:['توتا أبسولوتا','الميلديو','ذبول الفيوزاريوم','نيماتودا الجذور'],d:'شخّص خطوة بخطوة',q:['المحصول','الجزء المصاب','الأعراض (اختر واحدا أو أكثر)'],parts:['الأوراق','الساق','الجذور','الثمار / الدرنات / الكيزان','النبات كله'],sym:['اصفرار','بقع بنية أو داكنة','سواد','بياض أو مسحوق','ذبول','تجعد أو تشوه','ثقوب أو أنفاق','تعفن','حشرات','عقد أو انتفاخات'],pick:'اختر عرضا واحدا على الأقل.',none:'لا توجد مطابقة. استشر مختصا.',m:['تطابق أكبر','تطابق جزئي'],w:'نتائج إرشادية وليست تشخيصا مؤكدا. للتأكد استشر مهندسا فلاحيا أو اطلب تحليلا مخبريا.',s:'الوقاية أولا',st:['بذور وشتلات سليمة ودورة زراعية','مراقبة أسبوعية للحقل','أعداء طبيعية وحلول حيوية مرخصة','مبيد كيميائي عند الضرورة فقط، حسب ملصق منتج مرخص من ONSSA'],end:'أرض سليمة، محصول سليم'},
fr:{k:'Le guide du producteur marocain',h:'Lisez votre plante',p:'Reconnaissez les problèmes de vos cultures, puis prévenez et agissez biologiquement.',go:'Diagnostiquer',lib:'Bibliothèque',c:'Choisissez votre culture',g:'Qu’arrive-t-il à la plante ?',cap:['Tuta absoluta','Mildiou','Fusariose','Nématodes à galles'],d:'Diagnostic pas à pas',q:['Culture','Partie atteinte','Symptômes (un ou plusieurs)'],parts:['Feuilles','Tige','Racines','Fruits / tubercules / épis','Plante entière'],sym:['Jaunissement','Taches brunes ou sombres','Noircissement','Poudre blanche','Flétrissement','Enroulement ou déformation','Trous ou galeries','Pourriture','Insectes','Galles ou tumeurs'],pick:'Choisissez au moins un symptôme.',none:'Aucune correspondance. Consultez un spécialiste.',m:['Forte correspondance','Correspondance partielle'],w:'Résultats indicatifs, pas un diagnostic certain. Consultez un agronome ou demandez une analyse.',s:'D’abord la prévention',st:['Semences saines et rotation','Surveillance hebdomadaire','Auxiliaires et solutions biologiques homologuées','Chimie seulement si nécessaire, selon l’étiquette d’un produit homologué ONSSA'],end:'Sol sain, récolte saine'},
en:{k:'The Moroccan grower’s guide',h:'Read your plant',p:'Recognise crop problems, then prevent them and act biologically.',go:'Start diagnosis',lib:'Library',c:'Choose your crop',g:'What is affecting the plant?',cap:['Tuta absoluta','Late blight','Fusarium wilt','Root-knot nematodes'],d:'Step-by-step diagnosis',q:['Crop','Affected part','Symptoms (one or more)'],parts:['Leaves','Stem','Roots','Fruit / tubers / cobs','Whole plant'],sym:['Yellowing','Brown or dark spots','Blackening','White powder','Wilting','Curling or distortion','Holes or tunnels','Rot','Insects','Galls or swellings'],pick:'Choose at least one symptom.',none:'No match. Ask a specialist.',m:['Stronger match','Partial match'],w:'Indicative results, not a certain diagnosis. Ask an agronomist or get a lab test.',s:'Prevention first',st:['Healthy seed and crop rotation','Weekly field checks','Natural enemies and registered biological products','Chemicals only when necessary, following an ONSSA-registered label'],end:'Healthy soil, healthy harvest'}};
const PART=[/ورق|أوراق/,/ساق/,/جذر|جذور/,/ثمر|درن|كوز|حبوب/,/ذبول|تقزم|شتل/],SYM=[/صفر/,/بني|داكن/,/سود/,/أبيض|بيضاء|مسحوق/,/ذبول|ذابل/,/تجعد|ملتف|تشوه/,/ثقوب|أنفاق/,/تعفن|عفن/,/حشرات|يرقات|خنافس|ديدان/,/عقد|انتفاخ/];
const C=['tomato','cucumber','maize','potato'];let sel={c:0,p:0,s:new Set()};
const el=(h)=>{const t=document.createElement('div');t.innerHTML=h;return t.firstElementChild};
const menu=document.getElementById('menu'),lay=document.querySelector('.layout');lay.id='library';
const hero=el('<section id="hero"><div class="txt"></div><i class="cue"></i></section>'),story=el('<div id="story"></div>');
menu.before(hero,story);
const end=el('<footer class="ch dark"></footer>');lay.after(end);
const go=id=>document.getElementById(id).scrollIntoView({behavior:'smooth'});
const chips=(a,k,on)=>a.map((t,i)=>`<button class="pill" data-${k}="${i}" aria-pressed="${on(i)}">${t}</button>`).join('');
const head=(n,t)=>`<span class="no">${n}</span><h2>${t}</h2>`;
function render(){const l=document.documentElement.lang,T=X[l],N=S[l].names;
hero.querySelector('.txt').innerHTML=`<p>${T.k}</p><p class="big disp">${T.h}</p><p>${T.p}</p><button class="pill" data-go="diag">${T.go}</button><button class="pill" data-go="library">${T.lib}</button>`;
story.innerHTML=`<section class="ch">${head('01',T.c)}<div class="crops">${C.map((c,i)=>`<button data-open="${c}"><span>${N[c]}</span><em lang="la" dir="ltr">${['Solanum lycopersicum','Cucumis sativus','Zea mays','Solanum tuberosum'][i]}</em></button>`).join('')}</div></section>
<section class="ch">${head('02',T.g)}<div class="gal">${['1-1','3-1','8-1','10-1'].map((f,i)=>`<figure><img loading="lazy" src="images/tomato-${f}.webp" alt="${T.cap[i]}" width="360" height="480"><figcaption>${T.cap[i]}</figcaption></figure>`).join('')}</div></section>
<section class="ch dark" id="diag">${head('03',T.d)}<p>${T.q[0]}</p>${chips(C.map(c=>N[c]),'c',i=>i===sel.c)}<p>${T.q[1]}</p>${chips(T.parts,'p',i=>i===sel.p)}<p>${T.q[2]}</p>${chips(T.sym,'s',i=>sel.s.has(i))}<div id="out" aria-live="polite"></div><p><small>${T.w}</small></p></section>
<section class="ch">${head('04',T.s)}<ol class="steps">${T.st.map(t=>`<li>${t}</li>`).join('')}</ol></section>`;
end.innerHTML=`<h2>${T.end}</h2><button class="pill" data-go="hero">↑</button><button class="pill" data-go="diag">${T.go}</button>`;
diagnose()}
function diagnose(){const l=document.documentElement.lang,T=X[l],c=C[sel.c],out=document.getElementById('out');
if(!sel.s.size){out.innerHTML=`<p>${T.pick}</p>`;return}
const res=[...CROPS[c],...DEF].map(d=>{const t=[d[0],d[2],d[5]].join(' '),hit=[...sel.s].filter(i=>SYM[i].test(t)).length;
const part=PART[sel.p].test(t)||(sel.p===0&&d[1].includes('leaf'))||(sel.p===3&&d[1].includes('fruit'));return{d,hit,part,score:hit*3+(part?2:0)}}).filter(r=>r.hit&&r.part).sort((a,b)=>b.score-a.score).slice(0,4);
out.innerHTML=res.map(r=>{const x=tr(c,r.d),e=x?x.d:r.d;return `<button class="res" data-res="${e[0]}"><b>${e[0]}</b><small>${T.m[r.hit===sel.s.size?0:1]} · ${e[2]}</small></button>`}).join('')||`<p>${T.none}</p>`}
function open(c,name){location.hash=c;setTimeout(()=>{const d=name&&[...document.querySelectorAll('#list summary')].find(s=>s.textContent===name);if(d){d.parentElement.open=true;d.scrollIntoView()}else go('library')},60)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset;
if(k.go)go(k.go);if(k.open)open(k.open);if(k.res)open(C[sel.c],k.res);
if(b.closest('#diag'))for(const key of ['c','p','s'])if(k[key]!==undefined){const i=+k[key];if(key==='s'){sel.s.has(i)?sel.s.delete(i):sel.s.add(i);b.setAttribute('aria-pressed',sel.s.has(i))}else{sel[key]=i;b.parentElement.querySelectorAll(`[data-${key}]`).forEach(x=>x.setAttribute('aria-pressed',x===b))}diagnose()}});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);gsap.from('#hero .txt>*',{y:60,opacity:0,stagger:.15,duration:1.1,ease:'power3.out'});
document.querySelectorAll('.ch h2,.gal figure,.crops button').forEach(n=>gsap.from(n,{y:50,opacity:0,duration:.9,scrollTrigger:{trigger:n,start:'top 90%'}}))}
if(window.THREE)try{
const R=new THREE.WebGLRenderer({antialias:true,alpha:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100),plant=new THREE.Group();
R.setPixelRatio(Math.min(devicePixelRatio,1.5));hero.prepend(R.domElement);cam.position.set(0,1,11);
sc.add(new THREE.HemisphereLight(0xf4f0e4,0x14301f,1.1));const sun=new THREE.DirectionalLight(0xffe2b0,.8);sun.position.set(3,4,5);sc.add(sun);
const P=[],V=[];const seg=(A,x,y,z,x2,y2,z2)=>A.push(x,y,z,x2,y2,z2);
function leaflet(ox,oy,ang,len,wid){const ca=Math.cos(ang),sa=Math.sin(ang);
const pt=(u,v)=>[ox+u*ca-v*sa,oy+u*sa+v*ca,.5*Math.sin(Math.PI*u/len)-.35*v*v];
const line=(A,f,n)=>{let p=pt(...f(0));for(let i=1;i<=n;i++){const q=pt(...f(i/n));seg(A,...p,...q);p=q}};
const edge=t=>wid*Math.sin(Math.PI*Math.pow(t,.75));
for(const side of[1,-1]){for(const k of[1,.66,.33])line(k===1?P:V,t=>[t*len,side*k*edge(t)*(1+(k===1?.16*((t*11)%1):0))],90);
for(let j=1;j<8;j++){const u=j/10;line(V,t=>[len*(u+.2*t),side*edge(u+.2*t)*.95*Math.pow(t,.7)],12)}}
line(P,t=>[t*len,0],20)}
const stem=t=>[.45*Math.sin(t*2.4)-.3,-3.4+6*t];
for(let i=0;i<60;i++)seg(P,...stem(i/60),0,...stem((i+1)/60),0);
[[.2,1],[.45,-1],[.62,1],[.82,-1]].forEach(([t,d],i)=>{const[x,y]=stem(t);leaflet(x,y,d>0?.6:2.54,2.5-i*.2,.75-i*.05)});
leaflet(...stem(1),1.45,1.9,.62);
const lines=(A,color,opacity)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color,transparent:true,opacity}));plant.add(l);return l};
const art=[lines(P,0xeae3c8,.85),lines(V,0xa9b98a,.38)];
const pos=new Float32Array(240);for(let i=0;i<240;i++)pos[i]=(Math.random()-.5)*12;
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
const dust=new THREE.Points(pg,new THREE.PointsMaterial({color:0xc9a86a,size:.025,transparent:true,opacity:.6}));sc.add(plant,dust);
let mx=0,seen=true,g=calm?1:0;
const size=()=>{const w=hero.clientWidth,h=hero.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();plant.position.y=w>800?0:1.2;plant.position.x=w>800?(document.documentElement.dir==='rtl'?-2.6:2.6):0;R.render(sc,cam)};
addEventListener('resize',size);addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5);
new IntersectionObserver(a=>seen=a[0].isIntersecting).observe(hero);size();
if(!calm)(function loop(t=0){requestAnimationFrame(loop);if(!seen)return;g=Math.min(1,g+.004);art.forEach(l=>{const n=l.geometry.attributes.position.count;l.geometry.setDrawRange(0,Math.floor(n*g/2)*2)});plant.rotation.y=Math.sin(t/4200)*.32+mx*.6;dust.rotation.y=-t/40000;R.render(sc,cam)})();
}catch(e){}
})();
