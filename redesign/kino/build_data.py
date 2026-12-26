"""Збирає data.js і фото прототипу з content/. Зміст не змінює; прибирає лише спойлер «Під уніформою» і розділ про Per Forma."""
import yaml,re,json,os,markdown
from PIL import Image,ImageOps,ImageEnhance
B=os.path.dirname(os.path.abspath(__file__));C=B+'/../../content/';U=B+'/../../static/uploads/';SZ={}
P={'under-the-uniform':['utu-pokaz-04','utu-pokaz-02','utu-promo-06','utu-pokaz-03','utu-premiera-03','utu-prizren-06','utu-rehearsal-11','utu-promo-hero'],
'mizh-svitom-i-dusheyu':['msid-2026-07','msid-scene-2','msid-hands','msid-2026-08','msid-show-1','msid-reh-01','msid-scene-1'],
'promova':['promova-2026-03','promova-2026-01','promova-2026-07','promova-2026-06','promova-2026-04','promova-2026-02','promova-2026-10'],
'kinets-zminy':['kinets-zminy-dance','kinets-zminy-2026-05','kinets-zminy-hands','kinets-zminy-2026-01','kinets-zminy-buckets','kinets-zminy-sea','kinets-zminy-stage'],
'the-inferior-play':['inferior-play-2905-02','inferior-play-2905-03'],
'hra-na-vershyntsi':['vershynka-06','vershynka-03','vershynka-01','vershynka-04'],
'malenka-divchynka':[]}
SPOIL=('закохана пара','У статуті')
def img(n,m=1600,q=80):
    i=ImageOps.exif_transpose(Image.open(U+n+'.jpg')).convert('RGB');i.thumbnail((m,m));SZ[n]=round(i.width/i.height,3)
    ImageEnhance.Color(i).enhance(.84).save(f'{B}/img/g/{n}.jpg',quality=q,progressive=True);return n
def cut(s): # розділ «Про Per Forma» до наступного заголовка
    return re.sub(r'(?ms)^## (?:Про|About) Per Forma.*?(?=^## |\Z)','',s or '')
def md(s): return [re.sub(r'[*_]{1,2}','',re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',p)).replace('\n',' ').strip() for p in (s or '').strip().split('\n\n') if p.strip() and 'Per Forma' not in p]
def html(s):
    h=markdown.markdown(cut(s),extensions=['sane_lists']);h=re.sub(r'href="/(?!/)','href="https://bentegy.org/',h).replace('<a ','<a target="_blank" rel="noopener" ');return re.sub(r'<img[^>]*>','',h)
D=[]
for s,ph in P.items():
    d=yaml.safe_load(open(C+f'productions/{s}.yml'));g=lambda k:[d.get(k+'_uk') or '',d.get(k+'_en') or '']
    a,b=md(d.get('description_uk')),md(d.get('description_en'));assert len(a)==len(b),s
    k=[i for i,p in enumerate(a) if not any(w in p for w in SPOIL)]
    f=d.get('funding');cr=str(d.get('photo_credit') or '');q=(d.get('quotes') or [None])[0]
    D.append(dict(s=s,st=d['status'],t=g('title'),h=g('hook'),g=g('genre'),pr=g('premiere'),du=g('duration'),age=d.get('age') or '',d=[[a[i] for i in k],[b[i] for i in k]],
      c=[[c.get('role_uk',''),c.get('role_en',''),c.get('names',''),c.get('names_en') or c.get('names','')] for c in d.get('credits',[]) if 'Per Forma' not in str(c)],
      ph=[img(x) for x in ph],cr=['Варвара Барбадос, Esad Duraki','Varvara Barbados, Esad Duraki'] if s=='under-the-uniform' else [x.strip() for x in cr.split('/')]if cr else None,
      q=[q.get('text_uk',''),q.get('text_en',''),q.get('author','')] if q else None,
      fund=[f['text_uk']+' '+f['disclaimer_uk'],f['text_en']+' '+f['disclaimer_en']] if f else None))
M=[]
cov={'mizh-svitom-i-dusheyu-premiera':'msid-ladder','pid-uniformoyu-premiera-kyiv':'utu-premiera-03','tdz-kosovo-showcase':'utu-prizren-06','suspilne-naoslip':'naoslip-talk','filosofiia-bidnosti':'naoslip-p04','naoslip':'naoslip-9','shcho-my-skazhemo-svitovi':'utu-prizren-04','kinets-zminy-premiera':'kinets-zminy-stage'}
for f in sorted(os.listdir(C+'media')):
    d=yaml.safe_load(open(C+'media/'+f));k=f[:-4]
    if d.get('hidden') or d.get('draft'):continue
    g=lambda x:[d.get(x+'_uk') or '',d.get(x+'_en') or '']
    c=cov.get(k) or os.path.basename(d.get('cover') or '')[:-4]
    M.append(dict(k=k,ty='p' if d['type']=='text' else 'm' if d['type']=='article' else 't',d=str(d['date']),t=g('title'),l=g('lead'),o=g('outlet'),u=d.get('url') or '',v=d.get('production') or '',i=img(c) if c else '',cap=g('cover_caption') if not cov.get(k) else ['',''],b=[html(d.get('body_uk')),html(d.get('body_en'))]))
for f in sorted(os.listdir(C+'process')):
    d=yaml.safe_load(open(C+'process/'+f));g=lambda x:[d.get(x+'_uk') or '',d.get(x+'_en') or '']
    M.append(dict(k='',ty='t',d=str(d['date']),t=[x.split(':')[0] if len(x)>90 else x for x in g('text')],l=[f"{a}, {b}" for a,b in zip(g('kind'),g('place'))],o=['',''],u='',v=d.get('production') or '',i=img(os.path.basename(d['image'])[:-4]),cap=['',''],b=['','']))
M.sort(key=lambda m:m['d'],reverse=True)
J=lambda x:json.dumps(x,ensure_ascii=False)
open(B+'/data.js','w').write('const SHOWS='+J(D)+';\nconst MEDIA='+J(M)+';\nconst RATIO='+J(SZ)+';\n')
s=open(B+'/data.js').read();[print('!!',w) for w in ('Per Forma','K41','закохан','ліхтарик','couple of veterans','koni-0') if w in s]
for m in M:print(m['d'],m['ty'],m['i'],m['t'][0][:70],len(m['b'][0]))
