{
const H=document.documentElement,$=i=>document.getElementById(i);let L=0;
try{L=+localStorage.lang2||0}catch(e){}
const t=(u,e)=>L?e:u,x=a=>a[L]||a[0],SITE=()=>'https://bentegy.org'+(L?'/en':'');
const pic=(n,alt,pos)=>`<img src="img/${n}.jpg" alt="${alt||''}" loading="lazy"${pos?` style="object-position:${pos}"`:''}>`;
const get=s=>SHOWS.find(d=>d.s===s);
const POS={'under-the-uniform':'50% 12%','malenka-divchynka':'50% 18%','hra-na-vershyntsi':'62% 40%','the-inferior-play':'66% 50%','mizh-svitom-i-dusheyu':'62% 40%'};
// who: 't' театр, 'p' Павло
const NEWS=[
{d:['14 грудня','14 December'],w:'t',h:['Два вечори на Сцені 6 і повний склад уперше разом','Two nights at Stsena 6, the full cast together for the first time'],i:'utu-premiera-03',pos:'50% 47%',u:['/media/pid-uniformoyu-premiera-kyiv/','/en/media/pid-uniformoyu-premiera-kyiv/']},
{d:['22 листопада, пише Павло','22 November, by Pavlo'],w:'p',h:['«Екстазі»: вистава, яка мене добила','Ecstasy, the show that finished me off'],i:'dunapart-ecstasy-katona',u:['/media/vykhid-nazovni/','/en/media/vykhid-nazovni/']},
{d:['12 листопада, Theater der Zeit','12 November, Theater der Zeit'],w:'t',h:['Німецький журнал про нас у Призрені','A German magazine on us in Prizren'],i:'utu-prizren-06',u:['https://tdz.de/artikel/kosovo-theatre-showcase-prizren','https://tdz.de/artikel/kosovo-theatre-showcase-prizren']},
{d:['1 листопада','1 November'],w:'t',h:['«Між світом і душею» росте до 15 сцен','Between the World and the Soul grows to 15 scenes'],i:'msid-2026-07',pos:'60% 40%',u:['/protses/','/en/process/']},
{d:['19 серпня, пише Павло','19 August, by Pavlo'],w:'p',h:['Що ми скажемо світові після того, як він почув про нашу війну','What will we tell the world now that it has heard about our war'],i:'utu-prizren-04',u:['/media/shcho-my-skazhemo-svitovi/','/en/media/shcho-my-skazhemo-svitovi/']},
{d:['18 серпня, пише Павло','18 August, by Pavlo'],w:'p',h:['Філософія бідності','The philosophy of poverty'],i:'naoslip-talk',u:['/media/filosofiia-bidnosti/','/en/media/filosofiia-bidnosti/']}];
const TEAM=[['pavlo-koval','Павло Коваль','Pavlo Koval','Засновник, продюсер','Founder, producer'],['team-anastasiia-kushta','Анастасія Кушта','Anastasiia Kushta','Проєктна менеджерка','Project manager'],['team-sofiia-fornika','Софія Форніка','Sofiia Fornika','Стейдж-менеджерка','Stage manager'],['team-viktoriia-dub','Вікторія Дуб','Viktoriia Dub','SMM-менеджерка','Social media manager'],['team-nina-smyk','Ніна Смик','Nina Smyk','Редакторка','Editor']];
const nurl=n=>{const u=n.u[L];return u[0]==='/'?'https://bentegy.org'+u:u};
const ph=(n,c,r,alt,pos,href)=>`<a class="f" style="--c:${c};--r:${r}" href="${href}">${pic(n,alt,pos)}</a>`;
const nt=(n,c,k)=>`<a class="news ${k||''}" style="--c:${c}" href="${nurl(n)}" target="_blank" rel="noopener"><span>${x(n.d)}</span><b>${x(n.h)}</b></a>`;
const card=d=>`<a class="show" href="#${d.s}"><div class="f">${pic(d.ph[0],x(d.t),POS[d.s])}</div><div><h3>${x(d.t)}</h3><p>${x(d.st==='development'?d.pr:d.h)}</p></div></a>`;

const come=()=>`<section class="come" id="come"><div><h2>${t('Покличемо, щойно будуть дати','We will call you when dates are out')}</h2><form id="nf"><input id="em" type="email" required autocomplete="email" aria-label="${t('Ваша пошта','Your email')}" placeholder="${t('Ваша пошта','Your email')}"><button class="btn">${t('Покличте мене','Call me')}</button></form></div>
<div class="dk" id="support"><h2>${t('Допоможіть новій виставі статися','Help the next show happen')}</h2><div class="sums">${(L?['€20','€35','€100','€300']:['300 ₴','800 ₴','1500 ₴','5000 ₴']).map(s=>`<a href="https://bentegy.org${L?'/en/support/':'/pidtrymaty/'}" target="_blank" rel="noopener">${s}</a>`).join('')}</div></div></section>`;

const home=()=>{const u=get('under-the-uniform'),N=NEWS;return `<section class="hero"><img src="img/move.jpg" alt="${t('Актор «Під уніформою» в смугастому костюмі танцює','Actor of Under the Uniform dancing in a pinstripe suit')}"><h1>${t('<span>Під</span><span>уніформою</span>','<span>Under the</span><span>Uniform</span>')}</h1><div class="say"><p>${x(u.h)}</p><a class="btn" href="#come">${t('Покличте мене на показ','Tell me when it plays')}</a></div></section>
<section><div class="row"><h2 class="h">${t('Вистави','Shows')}</h2></div><div class="shows">${['kinets-zminy','mizh-svitom-i-dusheyu','promova','hra-na-vershyntsi','the-inferior-play','malenka-divchynka'].map(s=>card(get(s))).join('')}</div></section>
<section><div class="row"><h2 class="h">${t('Що в нас нового','What is new')}</h2><a class="btn" href="#news">${t('Усі новини','All news')}</a></div><div class="mos">
${ph(N[0].i,2,2,t('Глядачка сміється на прем’єрі','Audience member laughing'),'50% 47%',nurl(N[0]))}${nt(N[0],2)}${ph('promova-2026-03',1,1,'','60% 40%','#promova')}${ph('naoslip-9',1,1,'','50% 50%','#news')}
${ph('utu-prizren-06',1,1,'','40% 40%',nurl(N[2]))}${nt(N[1],2,'dk')}${ph('vershynka-05',1,1,'','50% 80%','#hra-na-vershyntsi')}
${ph('kinets-zminy-hands',1,1,'','60% 50%','#kinets-zminy')}${nt(N[3],2)}${ph('dunapart-ecstasy-katona',2,2,t('«Екстазі», театр Катона','Ecstasy, Katona theatre'),'',nurl(N[1]))}${ph('msid-promo-03',1,1,'','50% 40%','#mizh-svitom-i-dusheyu')}
${ph('naoslip-6',1,1,'','50% 60%','#news')}${nt(N[4],2,'dk')}${ph('utu-rehearsal-11',1,1,'','30% 30%','#under-the-uniform')}</div></section>
<section id="people"><div class="row"><h2 class="h">${t('Люди','People')}</h2></div><div class="ppl">${TEAM.map(p=>`<a href="https://bentegy.org${L?'/en/about/':'/pro-teatr/'}" target="_blank" rel="noopener" style="text-decoration:none"><div class="f">${pic(p[0],p[1+L],'50% 25%')}</div><p class="cap"><strong>${p[1+L]}</strong>${p[3+L]}</p></a>`).join('')}</div></section>${come()}`};

let flt='';
const news=()=>`<section><div class="row"><h1 class="h">${t('Новини','News')}</h1><div class="tabs">${[['','Усе','All'],['t','Театр','Theatre'],['p','Павло','Pavlo']].map(f=>`<button type="button" data-f="${f[0]}" aria-pressed="${flt===f[0]}">${f[1+L]}</button>`).join('')}</div></div><div class="list">${NEWS.filter(n=>!flt||n.w===flt).map(n=>`<a href="${nurl(n)}" target="_blank" rel="noopener"><p>${x(n.d)}</p><h3>${x(n.h)}</h3><div class="f">${pic(n.i,'',n.pos)}</div></a>`).join('')}</div></section>${come()}`;

const show=d=>{const i=SHOWS.indexOf(d),nx=SHOWS[(i+1)%SHOWS.length],cv=d.s==='under-the-uniform'?1:0,g=d.ph.filter((p,k)=>k!==cv);
const spans=[[3,2],[3,2],[2,2],[2,2],[2,2],[3,2],[3,2],[6,3]];
const cr=d.cr.replace(/\s*\/\s*Anastasiia Pravik|\s*\/\s*Anhelina Krasnobai/,'').split(' | ').map(s=>s.replace(/\s*\(.*$/,'')).join(', ');
const crE=/Пр[а]вік/.test(d.cr)?'Anastasiia Pravik':/Краснобай/.test(d.cr)?'Anhelina Krasnobai':cr;
const info=[[t('Що це','What'),x(d.g)],[t('Скільки','Length'),x(d.du)],[t('Вік','Age'),d.age],[d.st==='development'?t('Коли','When'):t('Прем’єра','Premiere'),x(d.pr)]].filter(r=>r[1]);
return `<section class="sh-h"><h1>${x(d.t)}</h1></section><div class="sh-c">${pic(d.ph[cv],x(d.t),d.s==='under-the-uniform'?'50% 22%':d.s==='malenka-divchynka'?'50% 24%':'50% 42%').replace(' loading="lazy"','')}</div>
<div class="sh-i">${info.map(r=>`<p><span>${r[0]}</span>${r[1]}</p>`).join('')}</div>
<section class="sh-t"><div style="display:grid;gap:34px;align-content:start;justify-items:start"><h2>${x(d.h)}</h2><a class="btn" href="#come">${t('Покличте мене на показ','Tell me when it plays')}</a><a href="mailto:team@bentegy.org">${t('Запросити виставу: team@bentegy.org','Book this show: team@bentegy.org')}</a></div><div class="tx">${x(d.d).map(p=>`<p>${p}</p>`).join('')}</div></section>
${g.length?`<div class="gal">${g.map((p,k)=>{let s=spans[k];if(k===g.length-1&&g.length%2)s=g.length===3?[6,3]:s;return `<div class="f" style="grid-column:span ${s[0]};grid-row:span ${s[1]}">${pic(p,'', /promo-02/.test(p)?'50% 12%':/promo-03/.test(p)?'50% 40%':'50% 35%')}</div>`}).join('')}</div>`:''}
${d.q.length?`<section class="quote"><p>${t('«','“')}${x(d.q[0]).replace(/\.$/,'')}${t('»','”')}</p><p>Lina Wölfel, Theater der Zeit</p></section>`:''}
<section class="cre">${d.c.map(c=>`<p><span>${c[L]}</span>${c[2+L]}</p>`).join('')}${cr?`<p><span>${t('Фото','Photos')}</span>${L?crE:cr}</p>`:''}</section>
${d.fund?`<section style="padding:0 var(--p) 70px;max-width:62em;font-size:16px"><p>${x(d.fund)}</p></section>`:''}
<a class="next" href="#${nx.s}"><div><span>${t('Далі','Next')}</span><h2>${x(nx.t)}</h2></div><div class="f">${pic(nx.ph[0],x(nx.t),POS[nx.s])}</div></a>${come()}`};

function chrome(cur){
$('nav').innerHTML=`<a href="#shows">${t('Вистави','Shows')}</a><a href="#news"${cur==='news'?' aria-current="page"':''}>${t('Новини','News')}</a><a href="#people">${t('Люди','People')}</a><a href="#support">${t('Підтримати','Support')}</a><button type="button" id="lang" lang="${L?'uk':'en'}">${t('EN','UA')}</button><a class="btn" href="#come">${t('Прийти','Come')}</a>`;
$('menu').textContent=t('Меню','Menu');
$('foot').innerHTML=`<div><a href="mailto:theatre@bentegy.org">theatre@bentegy.org</a><a href="tel:+380981514500">+380 98 151 45 00</a></div><div><a href="mailto:press@bentegy.org">${t('Медіа','Press')}: press@bentegy.org</a><a href="mailto:team@bentegy.org">${t('Співпраця','Work with us')}: team@bentegy.org</a></div><div><a href="https://www.instagram.com/teatr.bentegy/">Instagram</a><a href="https://www.youtube.com/@BentegyTheatre">YouTube</a></div><div><a href="${SITE()}${L?'/producer/':'/prodiuser/'}">${t('Продюсер Павло Коваль','Producer Pavlo Koval')}</a><a href="${SITE()}${L?'/press/':'/presa/'}">${t('Преса про нас','In the press')}</a></div><p class="sm">${t('Театр Бентеги, незалежна театральна компанія, Київ. «Під уніформою» фінансується Європейським Союзом у межах Culture Helps Solidarity. Фото: Varvara Barbados, Анастасія Правік, Ангеліна Краснобай, Esad Duraki, Павло Коваль.','Bentegy Theatre, an independent theatre company in Kyiv. Under the Uniform is funded by the European Union through Culture Helps Solidarity. Photos: Varvara Barbados, Anastasiia Pravik, Anhelina Krasnobai, Esad Duraki, Pavlo Koval.')}</p>`;
$('lang').onclick=()=>{L=1-L;try{localStorage.lang2=L}catch(e){}H.lang=L?'en':'uk';draw(true)};
}
let last=null;
function draw(keep){
const h=location.hash.slice(1),d=get(h),y=scrollY;let v=d?h:h==='news'?'news':'home';
if((h==='come'||h==='support')&&last&&last!=='home')v=last;
const same=v===last;last=v;chrome(v);H.lang=L?'en':'uk';
if(!same||keep)$('app').innerHTML=v==='home'?home():v==='news'?news():show(get(v));
closeM();
const f=$('nf');if(f)f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.style.cssText='font-size:22px';p.textContent=t('Дякуємо, покличемо. (Прототип: пошту нікуди не надіслано.)','Thank you, we will. (Prototype: your email was not sent.)');f.replaceWith(p)};
const el=h==='shows'?document.querySelector('.shows')?.previousElementSibling:['come','support','people'].includes(h)?$(h):null;
if(keep)scrollTo(0,y);else if(el)el.scrollIntoView();else scrollTo(0,0);
}
const closeM=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)};
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').addEventListener('click',e=>e.target.closest('a')&&closeM());
// повторний дотик до того самого пункту теж має вести до місця
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();draw()}const b=e.target.closest('[data-f]');if(b){flt=b.dataset.f;draw(true)}});
addEventListener('hashchange',()=>draw());
draw();
}
