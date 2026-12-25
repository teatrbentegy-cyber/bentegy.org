{
const H=document.documentElement,$=i=>document.getElementById(i),q=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
let L=0,ink='red';try{L=+localStorage.kl||0;ink=localStorage.ki||'red'}catch(e){}
const keep=()=>{try{localStorage.kl=L;localStorage.ki=ink}catch(e){}};
const t=(u,e)=>L?e:u,x=a=>a[L]||a[0],get=s=>SHOWS.find(d=>d.s===s);
const ORD=['under-the-uniform','kinets-zminy','mizh-svitom-i-dusheyu','promova','hra-na-vershyntsi','the-inferior-play','malenka-divchynka'];
const POS={'utu-promo-02':'50% 10%','utu-pokaz-03':'50% 20%','utu-promo-hero':'50% 25%','msid-2026-07':'62% 40%','vershynka-06':'66% 40%','vershynka-04':'40% 30%','inferior-play-2':'60% 50%','malenka-divchynka-karyna':'50% 20%','msid-promo-03':'50% 30%','utu-pokaz-02':'50% 20%','kinets-zminy-sea':'50% 40%'};
const FIRST={'under-the-uniform':'utu-promo-hero','kinets-zminy':'v1','hra-na-vershyntsi':'vershynka-04'};
const N=[
['14 грудня','14 December','t','Два вечори на Сцені 6 і повний склад уперше разом','Two nights at Stsena 6, the full cast together for the first time','utu-premiera-03','/media/pid-uniformoyu-premiera-kyiv/'],
['22 листопада, Павло','22 November, Pavlo','p','«Екстазі»: вистава, яка мене добила','Ecstasy, the show that finished me off','dunapart-ecstasy-katona','/media/vykhid-nazovni/'],
['12 листопада','12 November','t','Theater der Zeit про нас у Призрені','Theater der Zeit on us in Prizren','utu-prizren-06','https://tdz.de/artikel/kosovo-theatre-showcase-prizren'],
['1 листопада','1 November','t','«Між світом і душею» росте до 15 сцен','Between the World and the Soul grows to 15 scenes','msid-2026-07',['/protses/','/en/process/']],
['19 серпня, Павло','19 August, Pavlo','p','Що ми скажемо світові після того, як він почув про нашу війну','What will we tell the world now that it has heard about our war','utu-prizren-04','/media/shcho-my-skazhemo-svitovi/'],
['18 серпня, Павло','18 August, Pavlo','p','Філософія бідності','The philosophy of poverty','naoslip-talk','/media/filosofiia-bidnosti/']];
const nu=n=>{const u=Array.isArray(n[6])?n[6][L]:n[6][0]==='/'?(L?'/en':'')+n[6]:n[6];return u[0]==='/'?'https://bentegy.org'+u:u};
const im=(n,a='',l=1)=>/^v\d/.test(n)?`<video class="m" src="video/k${n[1]}.mp4" poster="video/k${n[1]}.jpg" muted loop playsinline ${still?'':'autoplay'} preload="metadata" aria-label="${a}"></video>`:`<img class="m" src="img/${n}.jpg" alt="${a}"${l?' loading="lazy"':''} style="object-position:${POS[n]||'50% 45%'}">`;
const k=(n,a,set)=>`<div class="k"${set?` data-set="${set.join()}"`:''}>${im(n,a)}</div>`;
const word=c=>`<img class="word" src="img/bentegy.png" alt="Бентеги" width="1800" height="709">`;

const end=()=>`<section class="end" id="come"><h2 class="xl">${t('Приходьте','Come')}</h2>
<div style="display:grid;gap:26px"><p class="md">${t('Лишіть пошту. Покличемо, щойно будуть дати.','Leave your email. We will call you when dates are out.')}</p><form id="nf"><input id="em" type="email" required autocomplete="email" aria-label="${t('Ваша пошта','Your email')}" placeholder="${t('Ваша пошта','Your email')}"><button class="bt">${t('Покличте мене','Call me')}</button></form></div>
<div class="cols"><div><a href="mailto:theatre@bentegy.org">theatre@bentegy.org</a><a href="tel:+380981514500">+380 98 151 45 00</a></div><div><a href="mailto:team@bentegy.org">${t('Запросити нас','Book us')}: team@bentegy.org</a><a href="mailto:press@bentegy.org">${t('Медіа','Press')}: press@bentegy.org</a></div><div><a href="https://bentegy.org${L?'/en/support/':'/pidtrymaty/'}">${t('Підтримати театр','Support the theatre')}</a><a href="https://bentegy.org${L?'/en/producer/':'/prodiuser/'}">${t('Продюсер Павло Коваль','Producer Pavlo Koval')}</a></div><div><a href="https://www.instagram.com/teatr.bentegy/">Instagram</a><a href="https://www.youtube.com/@BentegyTheatre">YouTube</a></div></div>
<p class="sm">${t('«Під уніформою» фінансується Європейським Союзом у межах Culture Helps Solidarity. Фото: Varvara Barbados, Анастасія Правік, Ангеліна Краснобай, Esad Duraki, Павло Коваль.','Under the Uniform is funded by the European Union through Culture Helps Solidarity. Photos: Varvara Barbados, Anastasiia Pravik, Anhelina Krasnobai, Esad Duraki, Pavlo Koval.')}</p>
<div class="wz" id="wz">${word()}</div></section>`;
const rows=l=>l.map(n=>`<a href="${nu(n)}" target="_blank" rel="noopener" data-peek="${n[5]}"><p>${n[L]}</p><h3>${n[3+L]}</h3></a>`).join('');

const home=()=>`<section class="open"><div class="tri">${k('v2',t('Уривок вистави «Кінець зміни»','Excerpt from End of Shift'))}${k('v1')}${k('v3')}</div>${word()}</section>
<section class="say"><h1 class="lg">${t('Незалежний театр із Києва. Граємо в барі, на сцені й уздовж прихованої річки.','An independent theatre from Kyiv. We play in a bar, on a stage and along a hidden river.')}</h1></section>
<section class="work" id="work">${ORD.map((s,i)=>{const d=get(s),f=FIRST[s]||d.ph[0];return `<a class="it w${i}" href="#${s}" data-sp="${[0,.05,-.07,.04,-.05,.06,0][i]}">${k(f,x(d.t),/^v/.test(f)?null:[f,...d.ph.filter(p=>p!==f)].slice(0,5))}<div class="c"><h2 class="${i===0||i===3?'xl':''}">${x(d.t)}</h2><p>${x(d.st==='development'?d.pr:d.h)}</p></div></a>`}).join('')}</section>
<section class="dia" id="news"><h2 class="xl" style="padding:0 var(--p) .35em">${t('Що в нас','What’s on our mind')}</h2>${rows(N.slice(0,4))}<a href="#diary"><p></p><h3>${t('Усі новини','All news')}</h3></a></section>${end()}`;
let flt='';
const diary=()=>`<section class="dia" style="padding-top:130px"><h1 class="xl" style="padding:0 var(--p) .3em">${t('Новини','News')}</h1><div class="tabs">${[['','Усе','All'],['t','Театр','Theatre'],['p','Павло','Pavlo']].map(f=>`<button type="button" data-f="${f[0]}" aria-pressed="${flt===f[0]}">${f[1+L]}</button>`).join('')}</div>${rows(N.filter(n=>!flt||n[2]===flt))}</section>${end()}`;
const show=d=>{const f=FIRST[d.s]||d.ph[0],g=d.ph.filter(p=>p!==f),nx=get(ORD[(ORD.indexOf(d.s)+1)%ORD.length]),gg=d.s==='kinets-zminy'?[g[0],'v2',...g.slice(1,3),g[3],'v3',...g.slice(4)]:g;
const ph=/Правік/.test(d.cr)?t('Анастасія Правік','Anastasiia Pravik'):/Краснобай/.test(d.cr)?t('Ангеліна Краснобай','Anhelina Krasnobai'):d.cr;
return `<section class="sh">${d.s==='kinets-zminy'?k('kinets-zminy-sea',x(d.t)):k(f,x(d.t),[f,...g].slice(0,5))}</section><section class="st"><h1>${x(d.t)}</h1></section>
<section class="in"><div class="f">${[[t('Що це','What'),x(d.g)],[t('Скільки','Length'),x(d.du)],[t('Вік','Age'),d.age],[t('Прем’єра','Premiere'),x(d.pr)]].filter(r=>r[1]).map(r=>`<p><span>${r[0]}</span>${r[1]}</p>`).join('')}<p><a class="bt" href="#come">${t('Покличте мене','Call me')}</a></p></div><div class="t"><p class="lg" style="font-weight:600;letter-spacing:-.055em;line-height:.98;text-wrap:balance">${x(d.h)}</p><div class="tx">${x(d.d).map(p=>`<p>${p}</p>`).join('')}</div></div></section>
${gg.length?`<section class="gl">${gg.filter(p=>d.s!=='kinets-zminy'||p!=='kinets-zminy-sea').map(p=>k(p)).join('')}</section>`:''}
<section class="cr">${d.c.map(c=>`<p><span>${c[L]}</span>${c[2+L]}</p>`).join('')}${ph?`<p><span>${t('Фото','Photos')}</span>${ph}</p>`:''}${d.fund?`<p style="grid-column:1/-1;font-size:15px;max-width:60em">${x(d.fund)}</p>`:''}</section>
<a class="nx" href="#${nx.s}">${k(nx.ph[0],x(nx.t))}<div class="c"><h2 class="xl">${x(nx.t)}</h2></div></a>${end()}`};

// кадр оживає: збій екрана, тоді справжній колір, тоді монтаж інших кадрів тієї ж вистави
const T=new Map;
const on=e=>{if(T.has(e))return;const s=(e.dataset.set||'').split(',').filter(Boolean),m=e.querySelector('img.m');T.set(e,[]);const a=T.get(e);
 if(!still)e.classList.add('crt');a.push(setTimeout(()=>{e.classList.remove('crt');e.classList.add('live')},still?0:170));
 if(m&&s.length>1&&!still){s.forEach(n=>{new Image().src=`img/${n}.jpg`});let i=0;a.push(setInterval(()=>{i=(i+1)%s.length;m.src=`img/${s[i]}.jpg`;m.style.objectPosition=POS[s[i]]||'50% 45%'},820))}};
const off=e=>{const a=T.get(e);if(!a)return;a.forEach(i=>{clearTimeout(i);clearInterval(i)});T.delete(e);e.classList.remove('crt','live');const s=(e.dataset.set||'').split(',')[0],m=e.querySelector('img.m');if(m&&s){m.src=`img/${s}.jpg`;m.style.objectPosition=POS[s]||'50% 45%'}};
let io,items=[];
function wire(){T.forEach((v,e)=>off(e));io?.disconnect();
 const ks=q('#app .k').filter(e=>!e.closest('.open'));
 if(hover)ks.forEach(e=>{const z=e.closest('a')||e;z.addEventListener('mouseenter',()=>on(e));z.addEventListener('mouseleave',()=>off(e));z.addEventListener('focus',()=>on(e));z.addEventListener('blur',()=>off(e))});
 else{io=new IntersectionObserver(l=>l.forEach(o=>o.isIntersecting?on(o.target):off(o.target)),{rootMargin:'-42% 0px -42% 0px'});ks.forEach(e=>io.observe(e))}
 items=still||innerWidth<801?[]:q('[data-sp]').map(e=>({e,s:+e.dataset.sp,y:e.offsetTop+e.offsetHeight/2}));move();
 const f=$('nf');if(f)f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='md';p.textContent=t('Покличемо. (Прототип: пошту нікуди не надіслано.)','We will. (Prototype: your email was not sent.)');f.replaceWith(p)};
 const w=$('wz');let lx=0,ly=0,pi=0;const P=['utu-promo-02','promova-2026-03','vershynka-06','utu-premiera-03','naoslip-9','inferior-play-2','kinets-zminy-sea','msid-2026-07'];
 if(w&&hover&&!still)w.addEventListener('mousemove',e=>{if(Math.hypot(e.clientX-lx,e.clientY-ly)<90)return;lx=e.clientX;ly=e.clientY;const r=w.getBoundingClientRect(),d=document.createElement('div');d.className='pop';d.style.left=lx-r.left+'px';d.style.top=ly-r.top+'px';const n=P[pi++%P.length];d.innerHTML=`<img src="img/${n}.jpg" alt="" style="object-position:${POS[n]||'50% 40%'}">`;w.append(d);setTimeout(()=>d.remove(),620)});
}
const move=()=>items.forEach(o=>o.e.style.transform=`translate3d(0,${((o.y-scrollY-innerHeight/2)*o.s).toFixed(1)}px,0)`);
addEventListener('scroll',move,{passive:true});addEventListener('resize',()=>{q('[data-sp]').forEach(e=>e.style.transform='');wire()});
// фото за курсором у новинах
const pk=document.createElement('div');pk.id='peek';pk.hidden=true;document.body.append(pk);
if(hover)addEventListener('mousemove',e=>{const a=e.target.closest?.('[data-peek]');if(!a){pk.hidden=true;return}const n=a.dataset.peek;if(pk.dataset.n!==n||pk.hidden){pk.dataset.n=n;pk.innerHTML=`<img src="img/${n}.jpg" alt="">`;pk.hidden=false}pk.style.transform=`translate(${Math.min(e.clientX+24,innerWidth-320)}px,${Math.min(e.clientY-105,innerHeight-220)}px)`});

function menu(o){$('menu').hidden=!o;$('mb').setAttribute('aria-expanded',o);$('hc').textContent=t('Прийти','Come');$('mb').textContent=o?t('Закрити','Close'):t('Меню','Menu');document.body.style.overflow=o?'hidden':'';
 if(o){$('menu').innerHTML=`<nav><div><a href="#work" data-b="kinets-zminy-sea">${t('Вистави','Shows')}</a><a href="#diary" data-b="utu-premiera-03">${t('Новини','News')}</a><a href="#come" data-b="naoslip-9">${t('Прийти','Come')}</a><a href="https://bentegy.org${L?'/en/about/':'/pro-teatr/'}" data-b="utu-prizren-06">${t('Люди','People')}</a><a href="https://bentegy.org${L?'/en/support/':'/pidtrymaty/'}" data-b="promova-2026-03">${t('Підтримати','Support')}</a></div><div class="bot"><button type="button" id="lg" style="min-height:48px;font-weight:600;font-size:20px" lang="${L?'uk':'en'}">${t('English','Українською')}</button><div class="inks" role="group" aria-label="${t('Фарба','Ink')}">${[['red','#e01408',t('Червона','Red')],['blue','#2f56ff',t('Синя','Blue')],['bw','#0a0a0a',t('Чорно-біла','Black and white')]].map(c=>`<button type="button" data-ink-b="${c[0]}" aria-label="${c[2]}" aria-pressed="${ink===c[0]}" style="background:${c[1]}"></button>`).join('')}</div></div></nav>${k('kinets-zminy-sea')}`;
 q('[data-b]',$('menu')).forEach(a=>a.addEventListener('mouseenter',()=>{const m=$('menu').querySelector('.m');m.src=`img/${a.dataset.b}.jpg`}));
 $('lg').onclick=()=>{L=1-L;keep();draw(1);menu(1)};
 q('[data-ink-b]').forEach(b=>b.onclick=()=>{ink=b.dataset.inkB;H.dataset.ink=ink;keep();q('[data-ink-b]').forEach(z=>z.setAttribute('aria-pressed',z===b))})}}
$('mb').onclick=()=>menu($('menu').hidden);
addEventListener('keydown',e=>e.key==='Escape'&&!$('menu').hidden&&menu(0));

let v0=null;
const scrollTo_=h=>{const id={come:'come',work:'work',news:'news'}[h],e=id&&$(id);if(!e)return scrollTo(0,0);items.forEach(o=>o.e.style.transform='');scrollTo(0,e.getBoundingClientRect().top+scrollY-(h==='work'?0:0))};
function draw(same){const h=location.hash.slice(1),d=get(h);let v=d?h:h==='diary'?'diary':'home';if(h==='come'&&v0)v=v0;H.lang=L?'en':'uk';H.dataset.ink=ink;
 const y=scrollY;if(v!==v0||same){$('app').innerHTML=v==='home'?home():v==='diary'?diary():show(get(v));v0=v}
 menu(0);wire();q('#app video').forEach(z=>{z.muted=true;if(!still)z.play().catch(()=>{})});same?scrollTo(0,y):scrollTo_(h)}
// склейка замість переходу
function go(){const h=location.hash.slice(1),d=get(h);if(still||h==='come'||h==='work'){draw();return}
 const s=d?d.ph.slice(0,3):['utu-premiera-03','naoslip-9','promova-2026-07'],c=$('cut');let i=0;c.className='on';const st=()=>{if(i>=s.length){draw();requestAnimationFrame(()=>c.className='');return}c.innerHTML=`<div class="k${i===1?' live':''}">${im(s[i++],'',0)}</div>`;setTimeout(st,95)};
 Promise.all(s.map(n=>{const g=new Image;g.src=`img/${n}.jpg`;return g.decode().catch(()=>{})})).then(st);setTimeout(()=>{if(i===0)st()},400)}
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();draw()}const b=e.target.closest('[data-f]');if(b){flt=b.dataset.f;draw(1)}});
draw();
}
