#!/usr/bin/env python3
"""Місток із Figma без підписки: плагін tools/figma працює на комп'ютері власника.
   python3 tools/figma.py          записати поточні значення з design/tokens.json у плагін
   python3 tools/figma.py ФАЙЛ     показати, що змінено у Figma
   python3 tools/figma.py ФАЙЛ -y  перенести зміни в design/tokens.json і index.html"""
import json,re,sys,pathlib
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent));import tokens
R=pathlib.Path(__file__).resolve().parent.parent;TJ=R/'design/tokens.json';CJ=R/'tools/figma/code.js'
def build(T):
    s=CJ.read_text('utf-8');new,n=re.subn(r'^const T=\{.*\};$',lambda m:'const T='+json.dumps(T,ensure_ascii=False,separators=(',',':'))+';',s,flags=re.M)
    if n!=1:raise SystemExit('У tools/figma/code.js немає рядка T');
    CJ.write_text(new,'utf-8')
def diff(T,F):
    return [(g,k,x[0],F[g][k]) for g in T for k,x in T[g].items() if k in F.get(g,{}) and F[g][k]!=x[0]]
def apply(raw,D):
    for g,k,a,b in D:
        o,n=('"%s": [%s'%(k,json.dumps(v,ensure_ascii=False)) for v in(a,b));i=raw.index('"%s": {'%g);j=raw.index(o+',',i);raw=raw[:j]+n+raw[j+len(o):]
    return raw
if __name__=='__main__':
    raw=TJ.read_text('utf-8');T=json.loads(raw);A=[a for a in sys.argv[1:] if a!='-y']
    if A:
        F=json.loads(pathlib.Path(A[0]).expanduser().read_text('utf-8'));D=diff(T,F)
        for g,k,a,b in D:print('%s · %s (%s): %s → %s'%(g,T[g][k][1],k,a,b))
        print('змін: %d'%len(D));new=apply(raw,D);T=json.loads(new)
        html=tokens.put((R/'index.html').read_text('utf-8'),T)  # тут же перевіряються формати
        if '-y' not in sys.argv:sys.exit()
        TJ.write_text(new,'utf-8');(R/'index.html').write_text(html,'utf-8')
    build(T);print('плагін оновлено')
