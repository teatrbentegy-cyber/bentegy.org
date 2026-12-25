import re
src=open('v-montazh/index.html').read()
lines=src.split('\n')
def between(a,b):
    i=src.index(a); j=src.index(b,i); return i,j
head_end=src.index('</style>')
hero_i,hero_j=between('<div class="hero">','<section id="shows">')
shows_j=src.index('<section class="about"')
scr_i=src.index('<script>'); scr_j=src.index('</script>',scr_i)+len('</script>')
base_css=src[:head_end]
mid=src[shows_j:scr_i]  # about..dock
common_js=r"""
const H=document.documentElement;
let lang='uk',showChr=true;
document.querySelectorAll('[data-set-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.setLang;H.lang=lang;document.querySelectorAll('[data-set-lang]').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
document.querySelectorAll('[data-set-state]').forEach(b=>b.addEventListener('click',()=>{H.dataset.state=b.dataset.setState;document.querySelectorAll('[data-set-state]').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
const cb=document.querySelector('[data-set-proto-char]');
cb.addEventListener('click',()=>{showChr=!showChr;cb.setAttribute('aria-pressed',showChr);document.querySelectorAll('.chr-el').forEach(e=>e.style.display=showChr?'':'none');});
const dock=document.getElementById('dock');
const dio=new IntersectionObserver(([e])=>dock.classList.toggle('off',e.isIntersecting));
dio.observe(document.querySelector('[data-dock-anchor]'));
document.getElementById('nf').addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').textContent=lang==='en'?'Prototype: on the live site this goes to the current newsletter (Brevo).':'Прототип: на живому сайті тут спрацює чинна розсилка (Brevo).';e.target.reset();});
"""
def T(uk,en): return f'<span lang="uk">{uk}</span><span lang="en">{en}</span>'
TIX=f'<a class="btn" href="#tickets">{T("Квитки","Tickets")}</a>'
TELL=f'<a class="btn ghost" href="#news">{T("Скажіть мені про наступний показ","Tell me about the next show")}</a>'
SHOWS=[
 dict(k='utu',img='utu-pokaz-03.jpg',cr=('Varvara Barbados','Varvara Barbados'),t=('Під уніформою','Under the Uniform'),
  s=('Один вечір, два шоу: те, яке мало статися, і те, яке сталося насправді. Яке з них яке, вирішує кожен.','One evening, two shows: the one that was supposed to happen and the one that actually did. Which is which is up to each of you.'),
  m=('Постдокументальна вистава | близько 1 год 40 хв | 18+','A post-documentary performance | approx. 1 h 40 min | 18+'),d=True,pos='50% 20%'),
 dict(k='msid',img='msid-2026-10.jpg',cr=('Анастасія Правік','Anastasiia Pravik'),t=('Між світом і душею','Between the World and the Soul'),
  s=('Памʼять, спротив і моральний вибір крізь постать поета Василя Стуса.','Memory, resistance and moral choice through the figure of the Ukrainian poet Vasyl Stus.'),
  m=('Монодрама, фізичний театр | 55–65 хв | 16+ | грає Антон Старостін','Solo performance, physical theatre | 55–65 min | 16+ | performed by Anton Starostin'),d=True,pos='50% 60%'),
 dict(k='promova',img='promova-2026-01.jpg',cr=('Ангеліна Краснобай','Anhelina Krasnobai'),t=('Промова 2.0','The Speech 2.0'),
  s=('Троє жінок шукають вихід з бару. Єдина умова простору: сказати промову.','Three women look for a way out of a bar. The space sets one condition: each must deliver a speech.'),
  m=('Постдраматична вистава в барі | 45 хв | 16+','A postdramatic performance in a bar | 45 min | 16+'),d=False,pos='50% 40%'),
 dict(k='kz',img='kinets-zminy-2026-01.jpg',cr=('Анастасія Правік','Anastasiia Pravik'),t=('Кінець зміни','End of Shift'),tag=True,
  s=('Як колективний тиск переписує ідентичність і що потрібно, щоб лишатися собою.','How collective pressure rewrites identity, and what it takes to remain yourself.'),
  m=('Фізичний і танцювальний театр | 60 хв | 12+ | Владислав Дирда, «Межа», і 14 виконавців','Physical and dance theatre | 60 min | 12+ | Vladyslav Dyrda, Mezha, and 14 performers'),d=None,pos='50% 30%'),
]
def actions(sh):
    if sh['d'] is None: return ''
    if sh['d']:
        return (f'<div class="row dates"><span class="when">{T("[ДАТА] | [МІСЦЕ] | від [ЦІНА]","[DATE] | [VENUE] | from [PRICE]")}</span>{TIX}</div>'
                f'<div class="row nodates">{TELL}</div>')
    return f'<div class="row">{TELL}</div>'
def tag(sh): return f'<span class="tag">{T("Ми продюсуємо","We produce")}</span>' if sh.get('tag') else ''

def page(title,search,css,hero,shows,js):
    out=base_css.replace('Бентеги: прототип головної В «Монтаж»',title)
    out=re.sub(r'<meta name="claude:search" content="[^"]*">',f'<meta name="claude:search" content="{search}">',out)
    out+=css+'\n</style>\n</head>\n<body>\n'
    body_start=src[src.index('<div class="proto"'):src.index('<main id="top">')+len('<main id="top">')]
    out+=body_start+'\n'+hero+'\n'+shows+'\n'+mid.replace('<div class="dock off" id="dock"','<div class="dock off" id="dock"')
    out+='<script>\n{'+common_js+js+'\n}\n</script>\n</body>\n</html>\n'
    return out

# ---------- А «Погляд» ----------
A_CSS=r"""
.hero{position:relative;padding-top:100px;display:grid;align-content:start}
.face{position:relative;height:calc(100svh - 340px);min-height:300px;background:#161413}
.face img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.face .credit{position:absolute;left:12px;top:12px;background:var(--k);font-size:13px;padding:4px 8px;color:var(--g)}
.one{order:2;background:var(--r);padding:18px 16px 22px;display:flex;flex-direction:column;gap:10px}
.one h1{font-size:clamp(52px,15vw,150px)}
.one p{font-weight:600;font-size:17px}
.one .btn{align-self:flex-start;min-width:180px}
.cards{display:grid;gap:56px}
.card{display:grid;gap:14px}
.card .ph{position:relative}
.card .ph img{width:100%;aspect-ratio:4/5;object-fit:cover}
.card .ph span{position:absolute;left:0;bottom:0;background:var(--k);font-size:13px;color:var(--g);padding:4px 10px}
.card h3{font-size:clamp(48px,12vw,84px)}
.card .meta{color:var(--g);font-size:15px}
.card .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.card .when{font-weight:600}
.one br.d{display:none}
@media(min-width:900px){
 .one br.d{display:inline}
 .hero{grid-template-columns:minmax(0,5fr) minmax(0,7fr);min-height:auto}
 .face{height:calc(100svh - 100px);order:2}
 .one{order:1;justify-content:flex-end;padding:40px}
 .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:72px 40px}
 .card .ph img{aspect-ratio:4/3}
 .card:first-child{grid-column:1/-1}
 .card:first-child .ph img{aspect-ratio:16/8}
}
"""
A_HERO=f"""<div class="hero">
 <div class="one" data-dock-anchor>
  <h1>{T("Під <br class=d>уніформою","Under the <br class=d>Uniform")}</h1>
  <p class="dates">{T("[ДАТА], [МІСТО], [МІСЦЕ]","[DATE], [CITY], [VENUE]")}</p>
  <p class="nodates">{T("Тур 2027. Нові дати першими отримують у розсилці","Touring in 2027. New dates go to the newsletter first")}</p>
  <a class="btn dates" href="#tickets">{T("Квитки","Tickets")}</a>
  <a class="btn nodates" href="#news">{T("Скажіть мені про наступний показ","Tell me about the next show")}</a>
 </div>
 <div class="face">
  <img src="img/utu-promo-02.jpg" alt="{'Актор «Під уніформою» в смугастому костюмі дивиться в камеру'}" width="1067" height="1600">
  <span class="credit">{T("Фото: Varvara Barbados","Photo: Varvara Barbados")}</span>
 </div>
</div>
"""
cards=''
for sh in SHOWS:
    cards+=f"""<article class="card">
  <div class="ph"><img src="img/{sh['img']}" alt="{sh['t'][0]}" loading="lazy" style="object-position:{sh['pos']}"><span>{T(sh['cr'][0],sh['cr'][1])}</span></div>
  {tag(sh)}<h3>{T(*sh['t'])}</h3><p>{T(*sh['s'])}</p><p class="meta">{T(*sh['m'])}</p>{actions(sh)}
 </article>
"""
A_SHOWS=f"""<section id="shows">
 <div class="wrap">
  <p class="kicker">{T("Вистави","Productions")}</p>
  <div class="cards">
{cards} </div>
 </div>
</section>

"""
open('v-pohliad/index.html','w').write(page('Бентеги: прототип головної А «Погляд»',
 'Робочий прототип головної сторінки сайту незалежного театру: перший екран тримає одне обличчя, назву однієї вистави й одну кнопку квитка. Нижче вистави великими картками, про театр, преса, підтримка й розсилка. Чорне тло, білий текст, багряні блоки, дві мови й два стани: є дати і дат немає.',
 A_CSS,A_HERO,A_SHOWS,'').replace('<img src="img/utu-promo-02.jpg" alt="Актор «Під уніформою» в смугастому костюмі" loading="lazy" style="object-position:50% 20%">','<img src="img/utu-rehearsal-11.jpg" alt="Актор сміється на репетиції «Під уніформою»" loading="lazy" style="object-position:40% 30%">'))

# ---------- Б «Афіша» ----------
B_CSS=r"""
.hero{padding:116px 16px 0;min-height:100svh;display:flex;flex-direction:column}
.poster{flex:1;display:flex;flex-direction:column}
.pl{border-top:3px solid var(--w);padding:12px 0 14px}
.pl button{all:unset;cursor:pointer;display:block;width:100%}
.pl button:focus-visible{outline:3px solid var(--w);outline-offset:3px}
.pl .d{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
.pl h2{font-size:clamp(58px,16vw,150px)}
.pl .m{display:block;color:var(--g);font-size:15px;margin-top:6px}
.pl .hint{display:inline-block;margin-top:8px;font-size:14px;font-weight:600;border-bottom:1px solid var(--w)}
.pl .reveal{display:none;margin-top:12px}
.pl.open .reveal{display:block}
.pl .reveal img{width:100%;max-height:70svh;object-fit:cover}
.pl .reveal span{display:block;font-size:13px;color:var(--g);margin-top:4px}
.pl .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
.hero .foot{background:var(--r);margin:24px -16px 0;padding:18px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.hero .foot p{font-weight:600;font-size:17px;max-width:30ch}
.more{display:grid;gap:0}
.more .pl h2{font-size:clamp(44px,11vw,96px)}
@media(min-width:900px){
 .hero{padding:132px 40px 0}
 .hero .foot{margin:32px -40px 0;padding:22px 40px}
 .pl .reveal img{max-height:60svh}
 .poster .pl{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:40px;align-items:end}
 .poster .pl .reveal{grid-column:1/-1}
}
"""
def pl(sh,big=True,date=True):
    dline=''
    if sh['d']:
        dline=f'<span class="d dates">{T("[ДАТА], 19:00","[DATE], 7 pm")}</span><span class="d nodates">{T("Нові дати скоро","New dates soon")}</span>'
    elif sh['d'] is False:
        dline=f'<span class="d">{T("Наступні покази оголосимо в розсилці","Next shows go to the newsletter first")}</span>'
    else:
        dline=f'<span class="d">{T("Ми продюсуємо","We produce")}</span>'
    return f"""<div class="pl">
   <button type="button" aria-expanded="false">{dline}<h2>{T(*sh['t'])}</h2><span class="m">{T(*sh['m'])}</span><span class="hint">{T("Показати фото","Show photo")}</span></button>
   <div class="reveal"><img src="img/{sh['img']}" alt="{sh['t'][0]}" loading="lazy" style="object-position:{sh['pos']}"><span>{T('Фото: '+sh['cr'][0],'Photo: '+sh['cr'][1])}</span><p style="margin-top:10px;max-width:60ch">{T(*sh['s'])}</p></div>
   {actions(sh)}
  </div>
"""
B_HERO=f"""<div class="hero">
 <div class="poster">
{pl(SHOWS[0])}{pl(SHOWS[1])}
 </div>
 <div class="foot" data-dock-anchor>
  <p class="dates">{T("Квитки на всі покази: один дотик","Tickets for every show in one tap")}</p>
  <p class="nodates">{T("Нові дати першими отримують у розсилці","New dates go to the newsletter first")}</p>
  <a class="btn dates" href="#tickets">{T("Квитки","Tickets")}</a>
  <a class="btn nodates" href="#news">{T("Скажіть мені про наступний показ","Tell me about the next show")}</a>
 </div>
</div>
"""
B_SHOWS=f"""<section id="shows">
 <div class="wrap">
  <p class="kicker">{T("Ще вистави","More productions")}</p>
  <div class="more">
{pl(SHOWS[2])}{pl(SHOWS[3])}  </div>
 </div>
</section>

"""
B_JS=r"""
document.querySelectorAll('.pl button').forEach(b=>b.addEventListener('click',()=>{const p=b.parentElement;const o=p.classList.toggle('open');b.setAttribute('aria-expanded',o);const h=b.querySelector('.hint');h.innerHTML=o?'<span lang="uk">Сховати фото</span><span lang="en">Hide photo</span>':'<span lang="uk">Показати фото</span><span lang="en">Show photo</span>';}));
"""
open('v-afisha/index.html','w').write(page('Бентеги: прототип головної Б «Афіша»',
 'Робочий прототип головної сторінки сайту незалежного театру: перший екран складено як вулична афіша з великими назвами вистав і датами, фото відкривається на дотик. Нижче інші вистави, про театр, преса, підтримка й розсилка. Чорне тло, білий текст, багряні блоки, дві мови й два стани: є дати і дат немає.',
 B_CSS,B_HERO,B_SHOWS,B_JS))
print('ok')
