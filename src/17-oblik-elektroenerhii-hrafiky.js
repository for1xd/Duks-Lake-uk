// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: графіки

/* ---------- Облік електроенергії: графіки ----------
   Одна голуба шкала для всіх даних: більше спожив, насиченіший колір. Червоний лише для боргу й від’ємної різниці.
   Кожна функція бере готові числа й повертає вузол. Стилі — .pwv-… */
const PWV=(()=>{
  const N=(v,k)=>pwN(v,k||0),P1=v=>(+v||0).toLocaleString('uk-UA',{minimumFractionDigits:1,maximumFractionDigits:1}).replace('-','−')+'%',PT=v=>N(v,1)+'%';/* P1 — у стовпцях, PT — у реченнях */
  const NS='http://www.w3.org/2000/svg',se=(t,a,...k)=>{const n=document.createElementNS(NS,t);for(const x in a||{}){const v=a[x];if(v==null)continue;if(x.startsWith('on'))n.addEventListener(x.slice(2),v);else n.setAttribute(x,v);}n.append(...k);return n;};
  const pct=(v,t)=>(v/(t||1)*100).toFixed(2)+'%';
  /* підказка: значення першим рядком, далі пояснення; працює і з клавіатури */
  let box=null,own=null;const hide=()=>{own=null;if(box)box.classList.remove('on');};
  function tip(n,f){const show=e=>{const L=f().filter(Boolean);if(!L.length)return;if(!box){box=el('div',{class:'pwv-tip','aria-hidden':'true'});document.body.append(box);document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();},true);document.addEventListener('pointermove',v=>{if(own&&(!own.isConnected||!own.contains(v.target)))hide();},true);addEventListener('scroll',hide,true);}
      own=n;box.replaceChildren(el('b',{text:L[0]}),...L.slice(1).map(t=>el('span',{text:t})));box.classList.add('on');const q=n.getBoundingClientRect(),x=e.clientX||q.left+q.width/2,y=e.clientY||q.top,w=box.offsetWidth,h=box.offsetHeight;box.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+'px';box.style.top=(y-h-16<8?y+20:y-h-16)+'px';};
    n.addEventListener('pointermove',show);n.addEventListener('focus',()=>{if(n.matches(':focus-visible'))show({});});n.addEventListener('pointerleave',hide);n.addEventListener('blur',hide);n.addEventListener('click',hide);return n;}
  /* рядок графіка: кнопка, якщо є дія */
  const row=(cls,o,...k)=>{const e=el(o.go?'button':'div',{...(o.go?{type:'button',onclick:o.go,'data-k':o.k,'aria-pressed':o.on==null?null:String(!!o.on)}:{}),class:cls},...k);return o.tip?tip(e,o.tip):e;};
  const Head=(t,s,x)=>el('div',{class:'pwv-h'},el('div',{},el('h3',{'data-mx':'h',text:t}),s?el('p',{text:s}):null),x||null);
  const Card=(...k)=>el('section',{class:'card pwv-card'},...k);
  /* частка словом, коли вона близька до простого дробу */
  const frac=p=>{const f=[[50,'половину'],[100/3,'третину'],[25,'чверть']].find(x=>Math.abs(p-x[0])<=1.6);return f?(p<f[0]-.4?'майже ':'')+f[1]:PT(p);};
  /* скільки найбільших дають половину суми: {n, p} */
  const half=(L,v,tot)=>{let c=0,i=0;while(i<L.length&&c<tot/2)c+=v(L[i++]);return {n:i,w:c/(tot||1)<.525?'половину':'більше половини'};};

  /* ряд показників: [[число, підпис]] */
  const Facts=L=>el('dl',{class:'pwv-facts f'+L.length},L.map(([v,t])=>el('div',{},el('dt',{text:t}),el('dd',{'data-mn':'f'+t,text:v}))));
  /* велике число й ряд показників: {label, btns, v, u, facts [[число, підпис]]} */
  const Nums=o=>el('div',{class:'pwv-nums'},el('div',{},el('div',{class:'l'},el('span',{text:o.label}),...(o.btns||[]).filter(Boolean).map(([t,f,k])=>pwBtn('ghost sm',null,t,f,{'data-k':k}))),el('div',{class:'v','data-mn':'nums'},o.v,el('small',{text:o.u}))),Facts(o.facts));

  /* карта: кольорове фото, будинки підсвічено однією голубою шкалою — більше спожив, насиченіший колір. {items [{id, v, p — частка, tip}], sel}. Картинка одна на весь час роботи, щоб не блимала.
     shortcut: знімок для телефона чи комп’ютера обираємо під час малювання; після повороту екрана він оновиться з наступним перемальовуванням */
  function CMap(o){const K=matchMedia('(max-width:640px)').matches?'m':'w',M=PW_MAP[K],mx=Math.max(1,...o.items.map(i=>i.v)),go=id=>pwPick(o.sel===id?'':id),at=id=>'left:'+pct(M.at[id][0],M.W)+';top:'+pct(M.at[id][1],M.H)+(M.at[id][0]/M.W>.85?';--sx:-62%':'');
    const img=PWS.img[K]=PWS.img[K]||el('img',{src:PW_IMG[K],alt:'',width:M.W,height:M.H});
    const sv=se('svg',{viewBox:'0 0 '+M.W+' '+M.H,class:'pwv-svg','aria-hidden':'true'},...o.items.map(i=>tip(se('polygon',{class:'ar'+(!o.sel?'':o.sel===i.id?' on':' dim'),points:M.p[i.id],'data-mv':'m'+i.id,style:'--mv-t:'+pct(Math.max(0,i.v),mx),onclick:()=>go(i.id)}),i.tip)));
    return el('div',{class:'pwv-map',role:'group','aria-label':'Карта будинків'},img,sv,o.items.map(i=>tip(el('button',{type:'button',class:'pwv-tag','data-k':'pwm-'+i.id,'aria-pressed':String(o.sel===i.id),'aria-label':PW_BY[i.id].sh+' '+P1(i.p)+', '+N(i.v)+' кВт·год',style:at(i.id),onclick:()=>go(i.id)},K==='m'?PW_BY[i.id].sh.replace('Буд. ',''):PW_BY[i.id].sh,' ',el('small',{text:P1(i.p)})),i.tip)),el('span',{class:'pwv-tag no',style:at('hotel')+';--sx:-36%'},'Готель ',el('small',{text:'не в обліку'})));}

  /* смуги від однієї лінії: {rows [{k, n, t, v, p, tip, go, on}], f — формат числа, cls: two — назва над смугою; cls і номер рядка — ключ руху (mvPost): смуга росте чи меншає на своєму місці, w {n,t,v,p} — ширини стовпців} */
  function Bars(o){const mx=Math.max(...o.rows.map(r=>r.v),0)||1,F=o.f||N;return el('ul',{class:'pwv-bars '+(o.cls||''),style:Object.entries(o.w||{}).map(([k,v])=>'--'+k+':'+v+'px').join(';')||null},o.rows.map((r,i)=>{const w=r.v/mx*100,m=(o.mk||o.cls||'b')+i;
      return el('li',{},row('r',{...r,k:'pwb-'+String(r.k).replace(/["\\]/g,'')},el('span',{class:'n','data-mx':m},r.n,r.t?' ':null,r.t?el('small',{text:r.t}):null),el('span',{class:'t',text:r.t||''}),el('span',{class:'k'},r.v>0?el('i',{'data-mv':m,style:'--mv-w:'+w.toFixed(2)+'%'}):null),el('span',{class:'v','data-mn':m,text:F(r.v)}),el('span',{class:'p','data-mn':m+'p',text:r.p==null?'':P1(r.p)})));}));}

  /* одна смуга на 100%: {parts [{k, n, v, s, go, tip}], u} */
  function Stack(o){const A=o.parts.filter(p=>p.v>0),t=pwAdd(A,p=>p.v);return el('div',{class:'pwv-stack'},el('div',{class:'b','aria-hidden':'true'},A.map(p=>tip(el('i',{class:'c-'+p.k,'data-mv':'s'+p.k,style:'--mv-f:'+(p.v/t*100).toFixed(2)}),p.tip))),
    el('ul',{},A.map(p=>el('li',{},row('r',{go:p.go,k:'pwp-'+p.k},el('i',{class:'q c-'+p.k}),el('span',{},pwTag(p.k,p.n),el('small',{text:p.s})),el('span',{class:'e'},el('b',{'data-mn':'s'+p.k,text:P1(p.v/t*100)}),el('small',{'data-mn':'sv'+p.k,text:N(p.v)+' '+o.u})))))));}

  /* рівність a − b = c: parts [[число, підпис, bad]], ops */
  const Eq=(parts,ops)=>el('div',{class:'pwv-eqv'},parts.flatMap(([v,t,bad],i)=>[i?el('span',{class:'o',text:ops[i-1]}):null,el('div',{class:bad?'bad':null},el('b',{text:v}),el('small',{text:t}))]));

  /* справи: [{v, u, n, s, bad, go}] */
  const Act=L=>el('ul',{class:'pwv-act'},L.map((r,i)=>el('li',{class:r.bad?'bad':null},row('r'+(r.go?' pwv-tile':''),{go:r.go,k:'pwa-'+i},el('span',{class:'v'},r.v,el('small',{text:r.u})),el('span',{class:'x'},el('b',{text:r.n}),r.s?el('small',{text:r.s}):null),r.go?svg('<path d="m9 6 6 6-6 6"/>'):null))));

  /* ввід проти спожитого разом із МЗК на одній шкалі: rows [{k, n, i, u, c, d}], sel — вибраний будинок */
  function Bal(rows,sel){const mx=Math.max(1,...rows.flatMap(r=>[r.i||0,r.u+(r.c||0)])),bar=(c,v)=>{const w=v/mx*100;return el('div',{class:'tk'},el('i',{class:c,style:'--mv-w:'+w.toFixed(2)+'%'}));};return el('ul',{class:'pwv-bal'},rows.map(r=>{const bad=r.d!=null&&r.d<-1,u=r.u+(r.c||0);return el('li',{class:[bad?'bad':'',r.k===sel?'on':''].join(' ').trim()||null},el('div',{class:'r'},el('div',{class:'n'},el('b',{text:r.n}),el('small',{text:'МЗК '+(r.c==null?'не вписано':N(r.c))})),
      el('div',{class:'k'},el('div',{},...(r.i==null?[el('em',{class:'no',text:'ввід не вписано'})]:[bar('in',r.i),el('em',{text:'ввід '+N(r.i)})])),el('div',{},bar('us',u),el('em',{text:'спожито '+N(u)}))),
      el('div',{class:'d'},el('b',{text:r.d==null?'—':(r.d>0?'+':'')+N(r.d)}),el('small',{text:r.d==null?'не порахувати':bad?'ввід менший':r.d>1?'ввід більший':'зійшлось'}))));}));}
  const Key=L=>el('div',{class:'pwv-key'},L.map(([c,t])=>el('span',{},el('i',{class:c}),t)));

  /* шкала одна для всіх будинків: кВт·год за добу */
  const STEP=[50,150,400],step=v=>v<=0?0:1+STEP.filter(s=>v>s).length;
  const Leg=()=>el('div',{class:'pwv-key'},el('span',{class:'rm'},'До 50',[1,2,3,4].map(i=>el('i',{class:'c'+i})),'понад '+STEP[2]+' кВт·год за добу'),el('span',{},el('i',{class:'c0'}),'не споживає'),el('span',{},el('i',{class:'cw c2'}),'разом з іншим'));
  /* будинок по поверхах: поверхи зверху вниз, приміщення зліва направо. Кілька приміщень — повне споживання в першому, решта штриховкою. o: mini — силует, mon, open(x) */
  function House(L,o){const F=new Map(),add=(f,c)=>{if(!F.has(f))F.set(f,[]);F.get(f).push(c);};L.forEach(x=>{if(x.terr)add(-1,{x,k:9e4,l:''});else if(x.rm.length)x.rm.forEach((r,i)=>add(pwFlr(r),{x,k:pwRk(r),l:/^\d{1,2}$/.test(r)?r+' пов.':'№ '+r,many:x.rm.length>1,w:i?x.rm[0]:''}));else add(x.fl||0,{x,k:9e3,l:x.fl?'без номера':'будинок'});});
    const ord=[...F.keys()].sort((a,b)=>b-a),by=f=>F.get(f).sort((a,b)=>a.k-b.k),cls=c=>(c.w&&c.x.on?'cw ':'')+'c'+step(c.x.a);
    /* силует: двері посередині нижнього поверху */
    if(o.mini)return el('span',{class:'pwv-bl','aria-hidden':'true'},el('span',{class:'fls'},ord.filter(f=>f>=0).map((f,j,G)=>{const W=by(f).map(c=>el('i',{class:cls(c)}));if(j===G.length-1)W.splice(Math.ceil(W.length/2),0,el('u'));return el('span',{class:'fl'},W);})));
    const bd=el('div',{class:'pwv-bd'}),host=el('div',{class:'pwv-house','data-mx':'house','data-mxv':L[0].b},bd);const hl=(id,on)=>host.querySelectorAll('[data-id]').forEach(n=>n.classList.toggle('hl',on&&n.dataset.id===id));
    bd.append(...ord.map(f=>el('div',{class:'pwv-floor'},el('span',{text:f===-1?'Територія':f===0?'Увесь будинок':f+' поверх'}),el('div',{class:'pwv-cells'},by(f).map(c=>{const x=c.x;const n=tip(el(x.c?'button':'div',{...(x.c?{type:'button',onclick:()=>o.open(x)}:{}),class:'pwv-cell '+cls(c),'data-id':x.id},el('span',{},c.l||'№ немає',el('b',{text:x.on&&!c.w?N(x.a,x.a<10?1:0):''})),el('em',{text:c.w&&x.on?'разом з № '+c.w:x.s}),x.on?null:el('small',{text:'не споживає'})),
      ()=>x.on?[N(x.a,1)+' кВт·год за добу',x.full,c.many?'Разом на приміщення '+x.rm.join(', '):x.rm.length?'Приміщення '+x.rm[0]:null,N(x.net)+' кВт·год за '+o.mon]:['Ще не споживає',x.full]);n.addEventListener('pointerenter',()=>hl(x.id,true));n.addEventListener('pointerleave',()=>hl(x.id,false));return n;})))),el('div',{class:'pwv-door','aria-hidden':'true'}));return host;}
  /* картка будинку: силует і головне — скільки, частка, хто споживає. {id, n, v, a — за добу, p — частка, cnt, top, L, go} */
  const Mini=o=>el('button',{type:'button',class:'pwv-mini pwv-tile','data-k':'pwh-'+o.id,onclick:o.go},House(o.L,{mini:1}),el('b',{class:'h',text:o.n}),el('span',{class:'q'},N(o.v),el('small',{text:'кВт·год'})),[['за добу',N(o.a)],['частка',P1(o.p)],['споживає',o.cnt]].map(([t,v])=>el('span',{class:'s'},t,el('b',{text:v}))),o.top?el('span',{class:'s w'},'найбільше споживає',el('b',{text:o.top})):null);

  /* кнопки будинків у рядок: [[id, назва, підпис]] */
  const Bar=L=>el('div',{class:'pwv-bar',role:'group','aria-label':'Вибір будинку'},L.map(([id,t,s])=>el('button',{type:'button',class:'pwv-chip','data-k':'pwc-'+(id||'all'),'aria-pressed':String((S.pwBld||'')===id),onclick:()=>pwPick(id)},el('b',{text:t}),el('small',{},s,el('i',{text:' кВт·год'})))));

  /* дні роботи: по стовпчику на генератор, висота — години. {days [{d, h, g [години]}], gens, sel, go(d)} */
  function Days(o){const mx=Math.max(.01,...o.days.flatMap(x=>x.g));return el('div',{class:'pwv-days'+(o.days.length>16?' many':'')+(o.sel?' has':''),role:'group','aria-label':'Дні роботи генераторів'},o.days.map(x=>{const m=Math.max(...x.g),d=+x.d.slice(8);if(!m)return el('div',{class:'pwv-day z'},el('u'),el('span',{text:d},el('i',{class:'sr-only',text:', не працювали'})));
      return tip(el('button',{type:'button',class:'pwv-day','data-k':'pwd-'+d,'aria-pressed':String(o.sel===x.d),'aria-label':d+' '+pwDm(x.d).replace(/^\d+\s*/,'')+': '+x.g.map((h,i)=>'генератор '+o.gens[i].n+' — '+pwHt(h)).join(', '),onclick:()=>o.go(x.d)},el('u',{},el('b',{text:pwHm(m)}),el('i',{class:'pr',style:'--m:'+(m/mx).toFixed(4)},x.g.map((h,i)=>el('i',{class:'g'+(i%3+1),style:'--y:'+pct(h,m)})))),el('span',{text:d})),()=>[pwHt(m),pwDm(x.d),...x.g.map((h,i)=>'Генератор '+o.gens[i].n+': '+pwHt(h))]);}));}
  return {N,P1,PT,Head,Card,frac,half,Facts,Nums,CMap,Bars,Stack,Eq,Act,Bal,Key,Leg,House,Mini,Bar,Days,big:STEP[2]};
})();
/* вибір будинку один на весь модуль */
function pwPick(b){S.pwBld=b;render();}
function pwGo(tab,o){Object.assign(S,{pwTab:tab,pwQ:'',pwPay:''},o||{});SC().scrollTop=0;render();}
