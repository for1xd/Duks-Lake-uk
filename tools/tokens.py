#!/usr/bin/env python3
"""Переносить майстер-значення з design/tokens.json у блок ds:tokens файлу index.html.
   python3 tools/tokens.py          оновити index.html
   python3 tools/tokens.py --check  лише перевірити, що блок збігається з файлом"""
import json,re,sys,pathlib
A,B='/* ds:tokens — не правити тут: значення живуть у design/tokens.json, переносить tools/tokens.py */','/* ds:tokens:end */'
OK={'Кольори':(r'#[0-9A-Fa-f]{6}|rgba?\([\d., ]+\)','колір пишемо так: #2C3A47'),'Тіні':(r'[^{}<>;]+','без символів { } < > ;'),'Рух':(r'\d+ms|\d+(\.\d+)?|cubic-bezier\([\d., -]+\)','час пишемо так: 220ms')}
def css(T):
    out=[]
    for g,L in T.items():
        for k,x in L.items():
            v=x[0]
            if not re.fullmatch(r'[a-z0-9-]+',k):raise SystemExit('Погана назва «%s»'%k)
            if g in('Текст','Заокруглення'):
                if type(v) not in(int,float) or v<0:raise SystemExit('«%s»: розмір пишемо числом без px'%k)
                v='%spx'%v
            elif g not in OK:raise SystemExit('Невідомий розділ «%s»'%g)
            elif not re.fullmatch(OK[g][0],str(v)):raise SystemExit('«%s»: %s'%(k,OK[g][1]))
            out.append('--ds-%s%s:%s'%('fs-' if g=='Текст' else '',k,v))
    return A+'\n:root{'+';'.join(out)+'}\n'+B
def put(html,T):
    if html.count(A)!=1 or html.count(B)!=1:raise SystemExit('В index.html немає блоку ds:tokens')
    i=html.index(A);j=html.index(B)+len(B);new=css(T);have=set(re.findall(r'(--ds-[a-z0-9-]+):',new));use=set(re.findall(r'--ds-[a-z0-9-]+',html[:i]+html[j:]))
    if use-have:raise SystemExit('Застосунок бере значення, яких немає у файлі: '+', '.join(sorted(use-have)))
    if have-use:raise SystemExit('Значення ні на що не впливають: '+', '.join(sorted(have-use)))
    return html[:i]+new+html[j:]
if __name__=='__main__':
    R=pathlib.Path(__file__).resolve().parent.parent;p=R/'index.html';old=p.read_text('utf-8')
    try:T=json.loads((R/'design/tokens.json').read_text('utf-8'))
    except ValueError as e:raise SystemExit('design/tokens.json пошкоджено: %s'%e)
    new=put(old,T)
    if '--check' in sys.argv:sys.exit(0 if old==new else 'index.html не збігається з design/tokens.json')
    p.write_text(new,'utf-8');print('оновлено' if new!=old else 'без змін')
