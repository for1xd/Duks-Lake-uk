#!/usr/bin/env python3
"""Складає дизайн-файл для Figma зі знятих екранів (tools/figma/capture.js).
   python3 tools/figma_file.py ТЕЛЕФОН.json КОМПЮТЕР.json ПАПКА
Повтори стають майстер-елементами, екрани складаються з них. У ПАПКУ (поза репозиторієм: там назви з екранів)
кладеться готовий плагін, його і підключають у Figma."""
import json,re,sys,pathlib,collections,shutil
R=pathlib.Path(__file__).resolve().parent
INK='#1c232b'
LOOSE={'Аватар','Ярлик','Чип','Плитка розділу','Лічильник'}   # колір не робить окремого виду, його міняють на місці
TIGHT={'Кнопка','Вкладка','Ярлик','Чип'}   # за взірець беремо найвужчий: у нього природні відступи
MANY=20                                          # з якої кількості написів робити окремий стиль тексту
def copy(n):
    z=json.loads(json.dumps({**n,'x':0,'y':0}))
    for k in('k','m','abs','grow'):z.pop(k,None)
    return z
COL=json.loads((R.parent/'design/tokens.json').read_text('utf-8'))['Кольори']
def rgb(k):return tuple(bytes.fromhex(COL[k][0][1:]))
def fill(n):
    f=n.get('f')
    if not f:return 'Прозора'
    f=f[-1]
    if isinstance(f,dict):
        c=tuple(f['st'][0][0][:3]);return {rgb('main-1'):'Головна',rgb('sel-1'):'Вибрана'}.get(c,'Кольорова')
    return {(233,239,242):'Звичайна',(255,255,255):'Біла',(230,237,240):'Поле'}.get(tuple(f[:3]),'Кольорова')
def menu(n):
    """меню: пам'ятаємо вибраний розділ (для кожного свій вид), підписам на телефоні даємо місце"""
    n['sel']='Нічого'
    for q in [q for q in walk(n) if q.get('k')=='Пункт меню']:
        t=first(q)
        if t and max(t['s'][0][1][2][:3])<50:n['sel']=t['s'][0][0]
        if q['w']<120 and q.get('a'):
            q['a']=['V',3,[6,4,6,4],'CENTER','CENTER'];q['c'][0].update(w=23,h=23)
            for c in q['c'][1:]:
                c.pop('clip',None)
                if c.get('a'):c['a'][3]='CENTER'
def walk(n):
    yield n
    for c in n.get('c',[]):yield from walk(c)
def texts(n):return [x for x in walk(n) if x['t']=='T']
def first(n):
    t=texts(n);return t[0] if t else None
def sig(n,loose=False,top=True):
    if not top and n.get('k'):return '<'+n['k']+'>'
    if 'sel' in n and n.get('k'):return json.dumps([n['sel'],n['h']>200])
    t=n['t']
    if t=='T':return 'T%s/%s'%(n['s'][0][1][0],n['s'][0][1][1])
    if t=='V':return 'i' if n.get('ic') else 'V'+str(hash(n['svg']))
    if t=='I':return 'I'
    f=('*' if n.get('f') else '') if loose else json.dumps(n.get('f'))
    return 'F%s|%s|%s|%s[%s]'%(f,n.get('rad'),len(n.get('sh',[])),bool(n.get('st')),','.join(('~' if c.get('abs') else '')+sig(c,loose,False) for c in n.get('c',[])))
def props(k,n,comps):
    has=lambda s:any('m' in x and comps[x['m']]['set']==s for x in walk(n) if x is not n)
    T=first(n);size=T['s'][0][1][0] if T else 0;ic=any('ic' in x or 'i' in x for x in walk(n));pc=n['w']
    yes=lambda b:'Так' if b else 'Ні'
    if k=='Кнопка':return {'Вид':fill(n),'Вміст':('Іконка і напис' if ic else 'Напис') if T else 'Іконка','Розмір':'Велика' if size>=15 else 'Мала' if 0<size<14 else 'Середня','Форма':'Пігулка' if n.get('rad')==999 else 'Плитка'}
    if k=='Вкладка':return {'Стан':'Вибрана' if fill(n)!='Прозора' else 'Звичайна','Вміст':'Іконка і напис' if ic else 'Напис і число' if len(texts(n))>1 else 'Напис','Розмір':'%g'%size}
    if k=='Пункт меню':return {'Екран':"Комп'ютер" if pc>120 else 'Телефон','Стан':'Вибраний' if T and T['s'][0][1][1]>=750 else 'Звичайний','Лічильник':yes(has('Лічильник'))}
    if k=='Меню':return {'Екран':"Комп'ютер" if n['h']>200 else 'Телефон','Вибрано':n['sel']}
    if k=='Шапка':return {'Екран':"Комп'ютер" if pc>500 else 'Телефон','Кнопка назад':yes('m' in n['c'][0])}
    if k=='Кругла кнопка':return {'Вид':fill(n),'Позначка':yes(len(n.get('c',[]))>1)}
    if k=='Аватар':return {'Розмір':str(round(n['w']))}
    if k in('Поле','Список'):return {'Вид':{'Поле':'Звичайне','Біла':'Пошук'}.get(fill(n),'Без тла'),'Текст':'Введений' if T and T['s'][0][1][1]>=600 else 'Підказка' if T else 'Порожнє'}
    if k=='Ярлик':return {'Крапка':yes(any(c['t']=='F' and not c.get('c') for c in n.get('c',[]))),'Розмір':'%g'%size}
    if k=='Плашка шапки':return {'Вид':fill(n),'Вміст':'Аватари' if has('Аватар') else 'Іконка і напис'}
    return {'Вид':'Основний'}
def styles(L,extra):
    size={v[0]:k for k,v in json.loads((R.parent/'design/tokens.json').read_text('utf-8'))['Текст'].items()};word={400:'звичайний',500:'середній',600:'напівжирний',700:'жирний',800:'найжирніший'}
    def key(n):
        z,w=n['s'][0][1][:2]
        if z in size and not n.get('ls'):return size[z],400 if w<450 else 500 if w<=550 else 600 if w<=650 else 700 if w<=750 else 800,'щільно' if n['lh']/z<1.36 else ''
    G=collections.defaultdict(collections.Counter)
    for n in L:
        if n['t']=='T' and key(n):G[key(n)][round(n['lh']/n['s'][0][1][0]*100,1)]+=1
    out=[];at={}
    for q in sorted(G,key=lambda q:(list(size.values()).index(q[0]),q[1],q[2])):
        if sum(G[q].values())>=MANY:at[q]=len(out);out.append({'name':'Текст/%s · %s'%(q[0],word[q[1]])+(', щільно' if q[2] else ''),'k':q[0],'w':q[1],'lh':G[q].most_common(1)[0][0]})
    for n in L+extra:
        if n['t']=='T' and key(n) in at:
            s=out[at[key(n)]]
            if abs(s['lh']/100*n['s'][0][1][0]-n['lh'])<=1.3:n['ts']=at[key(n)]
    return out
def face(n):
    """порожнє фото в кружечку (на тестовій копії фото людини немає) → звичайний аватар з літерою"""
    if n['t']=='I' and n['w']<=60 and len(n['src'])<400:
        w=n['w'];n.pop('src');n.update({'t':'F','f':[[46,139,94,1]],'rad':999,'hug':1,'a':['H',0,[(w-20)/2,(w-10)/2,(w-20)/2,(w-10)/2],'CENTER','CENTER'],'c':[{'t':'T','x':(w-10)/2,'y':(w-20)/2,'w':10,'h':20,'s':[['О',[14,700,[255,255,255,1]]]],'lh':20,'n':1,'al':'C'}]})
def pack(files):
    data=[json.loads(pathlib.Path(f).read_text('utf-8')) for f in files];cnt=collections.Counter();icons={};names=collections.Counter()
    for D in data:
        for d in D:
            for r in d['c']:
                for n in walk(r):
                    face(n)
                    if n.get('k')=='Меню':menu(n)
                for n in walk(r):
                    if n.get('k'):cnt[n['k'],sig(n,n['k'] in LOOSE)]+=1
    def icon(n,label):
        u=n['ic'].lower();key=(n['svg']+n['root']).lower().replace(u,INK)
        if key not in icons:
            nm=re.sub(r'[\d:«»"…·]+','',label or '').strip().split('\n')[0][:26].strip(' ,.-–—+') or 'Знак';nm=nm[0].upper()+nm[1:];names[nm]+=1
            icons[key]={'id':len(icons),'name':'Іконка/'+nm+(' %d'%names[nm] if names[nm]>1 else ''),'svg':'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"%s>%s</svg>'%(n['root'].lower().replace(u,INK),n['svg'].replace(n['ic'],INK))}
        h=n['ic'];n['i']=icons[key]['id'];n['col']=[int(h[i:i+2],16) for i in(1,3,5)]+[1]
        for k in('svg','root','vb','ic'):n.pop(k,None)
    comps=[];by={};form=collections.defaultdict(lambda:collections.defaultdict(list));used=collections.Counter()
    def mark(n,label):
        t=first(n);label=n.get('nm') if n.get('nm') not in(None,'Позначка','Заголовок','Графік') else (t['s'][0][0] if t else label)
        k=n.get('k');key=k and(k,sig(n,k in LOOSE))
        for c in n.get('c',[]):mark(c,label)
        if n.get('ic'):icon(n,label)
        if not k:return
        form[key][json.dumps([n['w'],n['h'],n.get('a')])].append(n)
        if key in by and k in TIGHT and n['w']<comps[by[key]]['n']['w']:comps[by[key]]['n']=copy(n)
        if cnt[key]<2 and k not in('Плитка розділу','Меню'):n.pop('k');return
        if key not in by:
            p=props(k,n,comps);z=(k,tuple(p.items()));used[z]+=1
            by[key]=len(comps);comps.append({'set':k,'p':p,'v':used[z],'n':copy(n)})
        n['m']=by[key];n.pop('k')
    for D in data:
        for d in D:
            for r in d['c']:mark(r,d['name'])
    for key,i in by.items():
        if key[0] not in TIGHT:comps[i]['n']=copy(max(form[key].values(),key=len)[0])   # решта: найчастіший розмір
    ts=styles([n for D in data for d in D for r in d['c'] for n in walk(r)],[n for c in comps for n in walk(c['n'])])
    many={c['set'] for c in comps if c['v']>1}
    for c in comps:
        v=c.pop('v')
        if c['set'] in many:c['p']['Варіант']=str(v)
    return {'icons':sorted(icons.values(),key=lambda x:x['id']),'comps':comps,'ts':ts,'tel':data[0],'pc':data[1]}
if __name__=='__main__':
    D=pack(sys.argv[1:3]);out=pathlib.Path(sys.argv[3]).expanduser().resolve()
    if R.parent in(out,*out.parents):raise SystemExit('Папка має бути поза репозиторієм: у плагіні назви з екранів')
    out.mkdir(exist_ok=True)
    line='const D=null;';s=(R/'figma/pages.js').read_text('utf-8');assert s.count(line)==1
    s=s.replace(line,'const D='+json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('\u2028','\\u2028').replace('\u2029','\\u2029')+';')
    (out/'code.js').write_text((R/'figma/code.js').read_text('utf-8')+s,'utf-8')
    for f in('manifest.json','ui.html'):shutil.copy(R/'figma'/f,out/f)
    sets=collections.Counter(c['set'] for c in D['comps']);use=sum(1 for z in('tel','pc') for d in D[z] for r in d['c'] for n in walk(r) if 'm' in n)
    print('майстрів:',dict(sets),'| іконок:',len(D['icons']),'| екранів:',len(D['tel'])+len(D['pc']),'| місць, складених із майстрів:',use)
