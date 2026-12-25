"""Збирає data.js і фото для прототипу «Кобальт» із content/."""
import yaml,re,json,os
from PIL import Image,ImageOps
B=os.path.dirname(os.path.abspath(__file__));C=B+'/../../content/';U=B+'/../../static/uploads/'
P={'under-the-uniform':['utu-promo-02','utu-pokaz-03','utu-promo-hero','utu-pokaz-04','utu-premiera-03','utu-rehearsal-11','utu-prizren-06','utu-pokaz-02','utu-promo-06'],
'mizh-svitom-i-dusheyu':['msid-2026-07','msid-scene-1','msid-2026-08','msid-hands','msid-promo-03','msid-show-1','msid-reh-05','msid-promo-04'],
'promova':['promova-2026-03','promova-2026-01','promova-2026-07','promova-2026-06','promova-2026-13','promova-2026-02','promova-2026-12','promova-2026-15'],
'kinets-zminy':['kinets-zminy-sea','kinets-zminy-2026-05','kinets-zminy-poles','kinets-zminy-hands','kinets-zminy-dance','kinets-zminy-2026-01','kinets-zminy-buckets','kinets-zminy-stage'],
'the-inferior-play':['inferior-play-2','inferior-play-2905-02','inferior-play-2905-03'],
'hra-na-vershyntsi':['vershynka-06','vershynka-03','vershynka-01','vershynka-05','vershynka-04'],
'malenka-divchynka':['malenka-divchynka-karyna']}
X=['naoslip-9','naoslip-6','naoslip-5','naoslip-talk','naoslip-p03','utu-prizren-04','utu-pokaz-09','utu-rehearsal-18','dunapart-ecstasy-katona','team-anastasiia-kushta','team-nina-smyk','team-sofiia-fornika','team-viktoriia-dub','pavlo-koval','process-1','promova-2026-08']
def img(n,m=1500):
    i=ImageOps.exif_transpose(Image.open(U+n+'.jpg')).convert('RGB');i.thumbnail((m,m));i.save(f'{B}/img/{n}.jpg',quality=80,progressive=True);return n
def md(s): return [re.sub(r'[*_]{1,2}','',re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',p)).replace('\n',' ').strip() for p in (s or '').strip().split('\n\n') if p.strip() and 'Per Forma' not in p]
SPOIL=('закохана пара','У статуті')  # спойлер «Під уніформою»: абзаци прибираємо в обох мовах за номером
D=[]
for s,ph in P.items():
    d=yaml.safe_load(open(C+f'productions/{s}.yml'));g=lambda k:[d.get(k+'_uk') or '',d.get(k+'_en') or '']
    du,de=md(d.get('description_uk')),md(d.get('description_en'));assert len(du)==len(de),s
    keep=[i for i,p in enumerate(du) if not any(w in p for w in SPOIL)];du=[du[i] for i in keep];de=[de[i] for i in keep]
    D.append(dict(s=s,st=d['status'],t=g('title'),h=g('hook'),g=g('genre'),pr=g('premiere'),du=g('duration'),age=d.get('age') or '',d=[du,de],
      c=[[c.get('role_uk',''),c.get('role_en',''),c.get('names',''),c.get('names_en') or c.get('names','')] for c in d.get('credits',[]) if 'Per Forma' not in str(c)],
      ph=[img(x) for x in ph],cr='Varvara Barbados, Esad Duraki' if s=='under-the-uniform' else str(d.get('photo_credit') or ''),live=s,
      q=[[q.get('text_uk',''),q.get('text_en',''),q.get('author',''),q.get('source') or q.get('source_uk') or q.get('outlet') or ''] for q in (d.get('quotes') or [])[:1]],
      fund=[d['funding']['text_uk'],d['funding']['text_en']] if d.get('funding') else None))
for x in X: img(x,1100)
open(B+'/data.js','w').write('const SHOWS='+json.dumps(D,ensure_ascii=False,indent=1)+';\n')
for d in D: print(d['s'],d['h'],d['cr'][:80],[x[0][:30] for x in d['c']][:4],d['q'] and d['q'][0][2:])
