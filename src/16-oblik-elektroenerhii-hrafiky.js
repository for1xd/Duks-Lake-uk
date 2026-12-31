// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: графіки

/* ---------- Облік електроенергії: графіки ----------
   Компоненти без даних застосунку: карта, кільце, стовпчики, горизонтальні смуги, два кола, розріз будинку. Стилі — .pwv-… */
const PWV=(()=>{
  const NS='http://www.w3.org/2000/svg',quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,N=(v,k)=>pwN(v,k||0),P1=v=>N(v,1)+'%',sum=pwAdd;
  const se=(t,a,...k)=>{const n=document.createElementNS(NS,t);for(const x in a||{}){const v=a[x];if(v==null)continue;if(x==='text')n.textContent=v;else if(x.startsWith('on'))n.addEventListener(x.slice(2),v);else n.setAttribute(x,v);}n.append(...k);return n;};
  /* число плавно переходить від старого до нового */
  function count(n,to,k){const from=n._v||0;n._v=to;const set=v=>{n.textContent=N(v,k);};if(quiet()||from===to)return set(to);const t0=performance.now(),id=n._i=(n._i||0)+1;(function f(t){if(n._i!==id)return;const p=Math.max(0,Math.min(1,(t-t0)/520)),e=1-Math.pow(1-p,3);set(from+(to-from)*e);if(p<1)requestAnimationFrame(f);})(t0);}
  /* підказка: значення першим рядком, далі пояснення; працює і з клавіатури */
  let box=null,own=null;const hide=()=>{own=null;if(box)box.classList.remove('on');};
  function tip(n,f){const show=e=>{const L=f().filter(Boolean);if(!L.length)return;if(!box){box=el('div',{class:'pwv-tip','aria-hidden':'true'});document.body.append(box);document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();},true);document.addEventListener('pointermove',v=>{if(own&&(!own.isConnected||!own.contains(v.target)))hide();},true);addEventListener('scroll',hide,true);}
      own=n;box.replaceChildren(el('b',{text:L[0]}),...L.slice(1).map(t=>el('span',{text:t})));box.classList.add('on');const q=n.getBoundingClientRect(),x=e.clientX||q.left+q.width/2,y=e.clientY||q.top,w=box.offsetWidth,h=box.offsetHeight;box.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+'px';box.style.top=(y-h-16<8?y+20:y-h-16)+'px';};
    n.addEventListener('pointermove',show);n.addEventListener('focus',()=>{if(n.matches(':focus-visible'))show({});});n.addEventListener('pointerleave',hide);n.addEventListener('blur',hide);n.addEventListener('click',hide);return n;}

  /* Карта комплексу: будинок на рендері — кнопка.
     o: ids — що натискається; col(b) — колір; v(b) — число, від якого залежить насиченість; op(b) — або стала прозорість; t(b) — [назва, число] на підписі; tip(b);
     box — вирізати частину широкого кадру [x,y,w,h]; at — свої місця підписів; only — без готелю */
  function CMap(o){const host=el('div',{class:'pwv-map'});let A=null;const cur=()=>o.sel();
    function build(){const K=o.box?'w':host.clientWidth<560?'m':'w';if(!host.clientWidth||(A&&A.K===K))return;const D=PW_MAP[K],V=o.box||[0,0,D.W,D.H],P={...D.at,...o.at},id='pwvm'+(CMap.n=(CMap.n||0)+1);
      const svgN=se('svg',{viewBox:V.join(' '),class:'pwv-svg','aria-hidden':'true'}),hole=se('polygon',{fill:'#000'}),T={},E={},L={};const shade=se('rect',{class:'sh',width:D.W,height:D.H,mask:'url(#'+id+')'});
      svgN.append(se('defs',{},se('mask',{id},se('rect',{width:D.W,height:D.H,fill:'#fff'}),hole)),se('image',{href:PW_IMG[K],width:D.W,height:D.H}));
      const hov=(b,on)=>{E[b].classList.toggle('hv',on);L[b].classList.toggle('hv',on);},go=b=>pwPick(cur()===b?'':b),z=b=>b==='x'?' z':'';const wire=(n,b)=>{n.addEventListener('pointerenter',()=>hov(b,true));n.addEventListener('pointerleave',()=>hov(b,false));return tip(n,()=>o.tip(b));};
      o.ids.forEach(b=>{T[b]=se('polygon',{class:'t'+z(b),points:D.p[b]});svgN.append(T[b]);});svgN.append(shade);o.ids.forEach(b=>{E[b]=se('polygon',{class:'e'+z(b),'data-b':b,points:D.p[b],onclick:()=>go(b)});svgN.append(wire(E[b],b));});
      const at=b=>'left:'+((P[b][0]-V[0])/V[2]*100).toFixed(2)+'%;top:'+((P[b][1]-V[1])/V[3]*100).toFixed(2)+'%';
      host.replaceChildren(svgN,...o.ids.map(b=>wire(L[b]=el('button',{type:'button',class:'pwv-tag','data-b':b,style:at(b)+';--c:'+o.col(b),onclick:()=>go(b)},el('b'),el('small')),b)));if(!o.only)host.append(el('span',{class:'pwv-tag no',style:at('hotel')},el('b',{text:'Готель'}),el('small',{text:'в обліку немає'})));A={K,D,T,E,L,hole};set();}
    function set(){if(!A)return build();const s=cur(),mx=Math.max(...o.ids.map(b=>o.v(b)),1);host.classList.toggle('has',!!s);A.hole.setAttribute('points',s?A.D.p[s]:'');
      o.ids.forEach(b=>{const k=o.op?o.op(b):.15+.38*o.v(b)/mx,[n,x]=o.t(b),l=A.L[b];A.T[b].style.fill=o.col(b);A.T[b].style.fillOpacity=s?(s===b?Math.min(k,.34):0):k;A.E[b].classList.toggle('on',s===b);l.style.setProperty('--c',o.col(b));l.setAttribute('aria-pressed',String(s===b));l.children[0].textContent=n;l.children[1].textContent=x;l.setAttribute('aria-label',PW_BY[b].n+', '+x);});}
    new ResizeObserver(build).observe(host);return {host,set};}

  /* Кільце: будинки всередині, резиденти зовні; вибір будинку плавно розгортає його на все коло.
     get() → {unit, groups:[{id,n,c,items:[{id,n,v}]}]}; o: all, aria, item(it), col — вузька картка */
  const T2=Math.PI*2;
  function arc(a0,a1,r0,r1,g){if(a1-a0<1e-4)return '';if(a1-a0>T2-1e-3){const c=(r,s)=>'M0 '+-r+'A'+r+' '+r+' 0 1 '+s+' 0 '+r+'A'+r+' '+r+' 0 1 '+s+' 0 '+-r+'Z';return c(r1,1)+c(r0,0);}
    const p=(a,r)=>(Math.sin(a)*r).toFixed(2)+' '+(-Math.cos(a)*r).toFixed(2),d1=Math.min(g/2/r1,(a1-a0)/2.2),d0=Math.min(g/2/r0,(a1-a0)/2.2),big=a1-a0>Math.PI?1:0;return 'M'+p(a0+d1,r1)+'A'+r1+' '+r1+' 0 '+big+' 1 '+p(a1-d1,r1)+'L'+p(a1-d0,r0)+'A'+r0+' '+r0+' 0 '+big+' 0 '+p(a0+d0,r0)+'Z';}
  function Sun(get,o){const s0=se('svg',{viewBox:'-150 -150 300 300',role:'img',class:'pwv-svg'}),gs=se('g'),gt=se('g');s0.append(gs,gt);const mid=el('div',{class:'pwv-mid'}),leg=el('div',{class:'pwv-leg'}),host=el('div',{class:'pwv-sun'+(o.col?' v':'')},el('div',{class:'pwv-ring'},s0,mid),leg);const cur=new Map();let raf=0,D={groups:[]},tot=1;const gv=g=>sum(g.items,i=>i.v),pal=(j,n)=>Math.max(.34,1-j*(n<6?.17:.105)),sel=()=>S.pwBld||'';
    function target(b){const M=new Map(),one=b&&D.groups.find(g=>g.id===b);let a=0,past=false;D.groups.forEach(g=>{const v=gv(g),a0=one?(g===one?0:past?T2:0):a,a1=one?(g===one?T2:a0):a+v/tot*T2;if(g===one)past=true;M.set('@'+g.id,{a0,a1,r0:one?74:70,r1:one?82:113,o:1,c:g.c,g:1});let q=a0;
        g.items.slice().sort((x,y)=>y.v-x.v).forEach((it,i)=>{const w=v?it.v/v*(a1-a0):0;M.set(it.id,{a0:q,a1:q+w,r0:one?86:117,r1:146,o:one?pal(i,g.items.length):Math.max(.42,.86-i*.07),c:g.c});q+=w;});if(!one)a=a1;});return M;}
    function draw(L){cur.forEach((q,k)=>{if(!L.has(k)){q.n.remove();cur.delete(k);}});L.forEach((v,k)=>{let q=cur.get(k);if(!q){q={n:se('path',{'data-k':k,onclick:()=>click(k)})};q.n.addEventListener('pointerenter',()=>hover(k));q.n.addEventListener('pointerleave',()=>hover(null));gs.append(q.n);cur.set(k,q);}q.v=v;q.n.setAttribute('d',arc(v.a0,v.a1,v.r0,v.r1,2.2));q.n.style.fill=v.c;q.n.setAttribute('fill-opacity',v.o);});}
    function labels(b){gt.replaceChildren();cur.forEach((q,k)=>{const v=q.v,s=v.a1-v.a0;if(b?v.g:!v.g)return;const r=(v.r0+v.r1)/2;if(s*r<40)return;const a=(v.a0+v.a1)/2;gt.append(se('text',{x:(Math.sin(a)*r).toFixed(1),y:(-Math.cos(a)*r).toFixed(1),fill:ink(v.c,v.o*100)==='w'?'#fff':'#000',text:s>T2-1e-3?'100%':P1(s/T2*100)}));});}
    const find=k=>{for(const g of D.groups){if('@'+g.id===k)return {g,n:g.n,v:gv(g)};const it=g.items.find(i=>i.id===k);if(it)return {g,it,n:it.n,v:it.v};}return null;};
    function center(k){const b=D.groups.find(g=>g.id===sel()&&gv(g)),f=k&&find(k),base=b?gv(b):D.groups.length?sum(D.groups,gv):0;mid.replaceChildren(el('span',{text:f?f.n:b?b.n:o.all}),el('b',{text:N(f?f.v:base)}),el('span',{text:f?P1(f.v/(base||1)*100)+(b&&b.id!=='x'?' будинку':''):D.unit}));}
    function hover(k){s0.classList.toggle('hv',!!k);cur.forEach((q,kk)=>q.n.classList.toggle('on',kk===k));leg.querySelectorAll('[data-k]').forEach(n=>n.classList.toggle('on',n.dataset.k===k));center(k);}
    function click(k){const f=find(k);if(!f)return;if(!f.it)pwPick(sel()===f.g.id?'':f.g.id);else if(o.item)o.item(f.it);}
    function legend(b){const one=b&&D.groups.find(g=>g.id===b);const row=(k,c,op,n,v,base,fn)=>{const r=el(fn?'button':'div',{...(fn?{type:'button',onclick:fn}:{}),'data-k':k,style:'--c:'+c+';--o:'+op},el('i'),el('span',{text:n,title:n}),el('em',{text:N(v)}),el('em',{text:P1(v/(base||1)*100)}));if(fn){r.addEventListener('pointerenter',()=>hover(k));r.addEventListener('pointerleave',()=>hover(null));}return r;};
      if(!one){leg.replaceChildren(...D.groups.filter(gv).map(g=>row('@'+g.id,g.c,1,g.n,gv(g),tot,()=>pwPick(g.id))));return;}
      const base=gv(one),L=one.items.filter(i=>i.v>0).sort((x,y)=>y.v-x.v),mx=o.col?6:8,head=L.slice(0,L.length>mx?mx-1:mx),rest=L.slice(head.length);leg.replaceChildren(...head.map((i,j)=>row(i.id,one.c,pal(j,L.length),i.n,i.v,base,()=>o.item&&o.item(i))));if(rest.length)leg.append(row('',one.c,.3,'ще '+pwRez(rest.length),sum(rest,i=>i.v),base,null));}
    function set(anim){D=get();tot=sum(D.groups,gv)||1;const b=D.groups.some(g=>g.id===sel()&&gv(g))?sel():'',to=target(b);s0.setAttribute('aria-label',o.aria+': '+D.groups.filter(gv).map(g=>g.n+' '+P1(gv(g)/tot*100)).join(', '));legend(b);center();cancelAnimationFrame(raf);
      const from=new Map([...to].map(([k,v])=>[k,cur.has(k)?cur.get(k).v:{...v,a1:v.a0}]));if(quiet()||!anim){draw(to);labels(b);return;}gt.replaceChildren();const t0=performance.now();
      (function f(t){const p=Math.max(0,Math.min(1,(t-t0)/680)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,L=new Map();to.forEach((v,k)=>{const q=from.get(k),m={c:v.c,g:v.g};for(const x of ['a0','a1','r0','r1','o'])m[x]=q[x]+(v[x]-q[x])*e;L.set(k,m);});draw(L);if(p<1)raf=requestAnimationFrame(f);else labels(b);})(t0);}
    return {host,set};}

  /* Стовпчики з числами зверху: скільки вміститься, решту рахує done(n, L) */
  function Cols(o){const host=el('div',{class:'pwv-cols'},el('div',{class:'pwv-base'})),nodes=new Map();let L=[],W0=0,H0=0;
    function lay(){const W=host.clientWidth;if(!W)return;W0=W;H0=host.clientHeight;const n=Math.min(L.length,Math.max(4,Math.floor(W/(W<520?54:62)))),V=L.slice(0,n),mx=Math.max(...V.map(x=>x.v),1),slot=Math.min(W/Math.max(n,1),112),x0=(W-slot*n)/2,H=host.clientHeight-108,keep=new Set();
      V.forEach((x,i)=>{keep.add(x.id);let q=nodes.get(x.id);if(!q){q=tip(el('button',{type:'button',class:'pwv-col',onclick:()=>o.item(q._x)},el('i'),el('b'),el('span'),el('small')),()=>[N(q._x.v)+' '+o.unit,q._x.full||q._x.n,...(q._x.tip||[])]);q.style.cssText='left:'+(x0+slot*i)+'px;width:'+slot+'px;--h:0px;opacity:0';host.append(q);nodes.set(x.id,q);q.getBoundingClientRect();}
        q._x=x;q.style.setProperty('--c',x.c);q.style.left=x0+slot*i+'px';q.style.width=slot+'px';q.style.opacity=1;q.style.setProperty('--h',Math.max(3,x.v/mx*H)+'px');const [,b,s,m]=q.children;b.textContent=N(x.v);s.textContent=x.n.replace('&','&\u200B').replace(/[A-Za-z]{11,}/g,w=>w.slice(0,-6)+'\u00AD'+w.slice(-6));m.textContent=x.sub||'';q.setAttribute('aria-label',x.n+', '+N(x.v)+' '+o.unit);});
      nodes.forEach((q,k)=>{if(!keep.has(k)){nodes.delete(k);q.style.opacity=0;q.style.setProperty('--h','0px');setTimeout(()=>q.remove(),quiet()?0:380);}});if(o.done)o.done(n,L);}
    new ResizeObserver(()=>{if(Math.abs(host.clientWidth-W0)>6||Math.abs(host.clientHeight-H0)>6)lay();}).observe(host);return {host,set(x){L=x;lay();}};}

  /* Горизонтальні стовпчики: [{n, v, c}], v:null — ще немає даних (пунктирний контур) */
  function HBars(){const host=el('div',{class:'pwv-hb'}),R=[];return {host,set(L){while(R.length<L.length){const r=el('div',{class:'pwv-hr'},el('span'),el('u',{},el('i')),el('b'));R.push(r);host.append(r);r.getBoundingClientRect();}const mx=Math.max(...L.map(x=>x.v||0),1);
      L.forEach((x,i)=>{const [n,u,b]=R[i].children;R[i].classList.toggle('no',x.v==null);n.textContent=x.n;u.firstChild.style.setProperty('--w',(x.v==null?100:Math.max(1,x.v/mx*100)).toFixed(2)+'%');u.firstChild.style.setProperty('--c',x.c);if(x.v==null){b._v=0;b._i=(b._i||0)+1;b.textContent='—';}else count(b,x.v);});}};}

  /* Два кола, площі яких відповідають числам; стоять поруч на одній лінії й торкаються. o: [{k, n, c}] — дві відмітки, go(k), tip(k) */
  function Balls(o){const host=el('div',{class:'pwv-balls'});const B=o.m.map(m=>{const n=tip(el('button',{type:'button',class:'pwv-ball',style:'--c:'+m.c,onclick:()=>o.go(m.k)},el('b'),el('span',{text:m.n})),()=>o.tip(m.k));host.append(n);return n;});const W=190,R0=64;
    return {host,set(v,t){const [a,b]=v.map(x=>x||0),mx=Math.max(a,b)||1,q=Math.sqrt(Math.sqrt(Math.min(a,b)/mx)),R=Math.min(R0,W/((1+q)*(1+q)));const ra=R*Math.sqrt(a/mx),rb=R*Math.sqrt(b/mx),xs=[0,a&&b?ra+2*Math.sqrt(ra*rb)-rb:0];
      host.style.width=(a&&b?ra+2*Math.sqrt(ra*rb)+rb:2*Math.max(ra,rb)).toFixed(1)+'px';host.style.height=(2*Math.max(ra,rb)).toFixed(1)+'px';
      B.forEach((n,i)=>{const r=[ra,rb][i],p=v[i]/(t||1)*100;n.hidden=!v[i];n.style.setProperty('--d',(2*r).toFixed(1)+'px');n.style.left=xs[i].toFixed(1)+'px';n.classList.toggle('s',r<46);n.classList.toggle('xs',r<21);n.children[0].textContent=N(p,p<1?1:0)+'%';n.setAttribute('aria-label',o.m[i].n+': '+P1(p));});}};}

  /* невелике кільце з часток, parts: [{v: 0…1, c}] */
  function Ring(parts,big,small){let a=0;const g=parts.length>1?1.1:0,s=se('svg',{viewBox:'0 0 148 148',class:'pwv-svg','aria-hidden':'true'});parts.forEach(p=>{const l=Math.max(0,p.v*100-g),c=se('circle',{cx:74,cy:74,r:62,'stroke-width':18,pathLength:100,'stroke-dasharray':l+' '+(100-l),'stroke-dashoffset':-a});c.style.stroke=p.c;a+=p.v*100;s.append(c);});return el('div',{class:'pwv-arc'},s,el('div',{},el('b',{text:big}),el('span',{text:small})));}

  /* чорний чи білий текст на кольоровому тлі: що контрастніше */
  const cv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lum=c=>c.map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}).reduce((t,v,i)=>t+v*[.2126,.7152,.0722][i],0);
  function ink(col,k){const a=rgb(cv(col.slice(4,-1))||'#888888'),b=rgb(cv('--pwv-cell')||'#ffffff'),L=lum(a.map((v,i)=>v*k/100+b[i]*(1-k/100)));return 1.05/(L+.05)>(L+.05)/.05?'w':'d';}

  /* Розріз будинку: поверхи зверху вниз, приміщення зліва направо, темніший колір — більше за добу. o: mini, mon, open(x) */
  function House(L,col,o){const F=new Map(),add=(f,c)=>{if(!F.has(f))F.set(f,[]);F.get(f).push(c);};L.forEach(x=>{if(x.terr)add(-1,{x,k:9e4,l:''});else if(x.rm.length)x.rm.forEach((r,i)=>add(pwFlr(r),{x,k:pwRk(r),l:/^\d{1,2}$/.test(r)?r+' пов.':r,many:x.rm.length>1,w:i?x.rm[0]:''}));else add(x.fl||0,{x,k:9e3,l:x.fl?'без №':'будинок'});});
    const mx=Math.max(...L.map(x=>x.a),1),fk=v=>v>0?12+80*Math.sqrt(v/mx):0,ord=[...F.keys()].sort((a,b)=>b-a),by=f=>F.get(f).sort((a,b)=>a.k-b.k);if(o.mini)return ord.filter(f=>f>=0).map(f=>el('p',{},by(f).map(c=>el('i',{style:'--k:'+fk(c.x.a).toFixed(0)}))));
    const host=el('div',{class:'pwv-house',style:'--c:'+col});const hl=(id,on)=>host.querySelectorAll('[data-id]').forEach(n=>n.classList.toggle('hl',on&&n.dataset.id===id));
    host.append(...ord.map(f=>el('div',{class:'pwv-floor'},el('span',{text:f===-1?'Територія':f===0?'Увесь будинок':f+' поверх'}),el('div',{class:'pwv-cells'},by(f).map(c=>{const x=c.x,k=fk(x.a);const n=tip(el(x.c?'button':'div',{...(x.c?{type:'button',onclick:()=>o.open(x)}:{}),class:'pwv-cell '+(x.on?ink(col,k):'off'),'data-id':x.id,style:'--k:'+k.toFixed(0)},el('u',{},el('b',{text:c.l||'№ немає'}),el('em',{text:!x.on?'—':c.w?'':N(x.a,x.a<10?1:0)})),el('small',{},x.s,c.w&&x.on?el('i',{text:'разом з '+c.w}):null)),
      ()=>x.on?[N(x.a,1)+' кВт·год за добу',x.full,c.many?'Разом на приміщення '+x.rm.join(', '):x.rm.length?'Приміщення '+x.rm[0]:null,N(x.net)+' кВт·год за '+o.mon]:['Ще не споживає',x.full]);n.addEventListener('pointerenter',()=>hl(x.id,true));n.addEventListener('pointerleave',()=>hl(x.id,false));return n;})))));return host;}

  /* кнопки будинків у рядок: [[id, назва, підпис]] */
  function Bar(L){const n=el('div',{class:'pwv-bar',role:'group','aria-label':'Вибір будинку'},L.map(([id,t,s])=>el('button',{type:'button',class:'pwv-chip'+(id?'':' all'),'data-k':'pwb-'+(id||'all'),'aria-pressed':String((S.pwBld||'')===id),style:id?'--c:'+PW_BY[id].c:null,onclick:()=>pwPick(id)},el('b',{text:t}),el('small',{},s,el('i',{text:' кВт·год'})))));return n;}
  return {se,count,tip,CMap,Sun,Cols,HBars,Balls,Ring,House,Bar,N,P1};
})();
/* вибір будинку один на весь модуль. «Огляд» і «Генератори» оновлюємо на місці, решту перемальовуємо */
function pwPick(b){S.pwBld=b;const t=S.pwTab||'home';if(t==='home'&&PWS.home)pwHomeSet();else if(t==='gen'&&PWS.gen)pwGenSet();else render();}
function pwGo(tab,o){Object.assign(S,{pwTab:tab,pwQ:'',pwPay:''},o||{});SC().scrollTop=0;render();}
