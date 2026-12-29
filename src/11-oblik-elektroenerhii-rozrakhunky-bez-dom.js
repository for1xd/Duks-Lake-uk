// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: розрахунки (без DOM)

/* ---------- Облік електроенергії: розрахунки (без DOM) ---------- */
/* Джерело даних — таблиця енергетика (аркуш «Облік»). Рядок таблиці = рядок у ePeriods/<місяць>.rows; дерево мережі, лічильники й резиденти будуються з рядків.
   поля рядка: i № рядка, b щит, c резидент, d назва в енергетика, e приміщення, f серійний, g коеф., h/hr/hg поточні 1.8.0/3.8.0/4.8.0, k/kr/kg попередні,
   n нетто, o реактивна, q з транзитом (з файлу), r реактивна до виставлення, u дорахунок, s коментарі, a примітки, t тип, w ТП, x будинок, y ВРП, bad {поле: текст замість числа} */
const PW_T=[['ten','Орендар',/^орендар/i],['part','Лічильник орендаря',/^лічильник орендаря/i],['shared','Лічильник (спільний)',/спільний/i],['input','Ввід',/^ввід/i],['common','МЗК / тех. облік',/^мзк|тех\.? облік/i],['est','Оцінка без обліку',/^оцінка/i],['ctrl','Контроль',/^контроль/i],['tr','Трансформатор',/^трансформатор/i],['other','Інший споживач',/^інший спож/i],['gen','Генератор',/^генератор/i],['sum','Підсумок',/^підсумок/i],['head','Заголовок',/^заголовок/i]];
const pwTypeName=t=>(PW_T.find(x=>x[0]===t)||[0,'Потребує типу'])[1];
const pwTx=v=>v==null?'':v instanceof Date?ymd(new Date(v.getTime()+12*36e5)):String(v).replace(/\s+/g,' ').trim();
const pwLc=s=>pwTx(s).toLowerCase().replace(/[’'`ʼ"«»“”„]/g,'');
const pwR=(v,k)=>{const m=Math.pow(10,k==null?2:k);return Math.round((v+Number.EPSILON)*m)/m;};
function pwNum(v){if(typeof v==='number')return isFinite(v)?v:null;const t=pwTx(v).replace(/\s/g,'').replace(',','.');return /^-?\d+(\.\d+)?$/.test(t)?+t:null;}
function pwDate(v){const t=pwTx(v),z=t.match(/\d{4}-\d{2}-\d{2}/);if(z)return z[0];const m=t.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);return m?(m[3].length===2?'20'+m[3]:m[3])+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):null;}
const pwSn=f=>pwTx(f).replace(/\(.*$/,'').replace(/[^0-9a-zа-яіїєґ.]/gi,'');
/* колонки за текстом шапки (рядки 2–4), а не за літерами: групу «Показники» ділить дата / «попередні», усередині — 1.8.0, 3.8.0, 4.8.0 */
function pwCols(a){const H=[1,2,3].map(i=>(a[i]||[]).map(pwTx));const W=Math.max(...H.map(r=>r.length));const C={rem:[]};let g='',p='';const ds=H[1].map(pwDate).filter(Boolean).sort(),last=ds[ds.length-1];const prior=t=>/поперед/i.test(t)||!!pwDate(t)&&pwDate(t)<last;
  const code=t=>/4[.,]8/.test(t)&&!/3[.,]8/.test(t)?'g':/3[.,]8/.test(t)?'r':/1[.,]8/.test(t)?'a':'';
  const one=[['num',/^№\s*п/i],['b',/електроустанов/i],['c',/^резидент/i],['d',/назва в обліку|за договором/i],['e',/^приміщення/i],['f',/серійн/i],['g',/коефіц/i],['p',/^транзит/i],['u',/дорахун/i],['t',/^тип рядка/i],['w',/^тп$/i],['x',/^будинок/i],['y',/^врп$/i],['z',/^статус/i],['a',/^примітк/i]];
  for(let j=0;j<W;j++){const t=H.map(r=>r[j]||'');if(t[0]){g=t[0];p='';}if(t[1])p=t[1];
    const k=t[0]&&one.find(([k,re])=>C[k]==null&&re.test(t[0]));if(k){C[k[0]]=j;continue;}
    if(/^показники/i.test(g)){const c=code(t[2]);if(c){const key=(prior(p)?'k':'h')+(c==='a'?'':c);if(C[key]==null)C[key]=j;}}
    else if(/загальн/i.test(g)){const c=code(t[1]||t[2]);if(c==='a'&&C.q==null)C.q=j;else if(c==='r'&&C.r==null)C.r=j;else if(!t.join('')&&C.r!=null)C.rem.push(j);}
    else if(/^споживання/i.test(g)){const c=code(t[1]||t[2]);if(c==='a'&&C.n==null)C.n=j;else if(c==='r'&&C.o==null)C.o=j;}}
  C.dates=[C.h,C.k].map(j=>{for(let i=j;i!=null&&i>=0;i--)if(H[1][i])return H[1][i];return '';});return C;}
const PW_REQ=[['c','Резидент'],['f','Серійний номер лічильника'],['h','Показники → поточні 1.8.0'],['k','Показники → попередні 1.8.0'],['n','Споживання 1.8.0'],['w','ТП'],['x','Будинок'],['y','ВРП']];
function pwParse(a){const C=pwCols(a);const miss=PW_REQ.filter(([k])=>C[k]==null).map(x=>x[1]);const old=C.t==null;if(miss.length&&!(old&&miss.every(m=>/ТП|Будинок|ВРП/.test(m))))return {miss};
  const P={rows:[],old,read:pwDate(C.dates[0]),prev:pwDate(C.dates[1]),title:pwTx((a[0]||[]).find(v=>pwTx(v))),sup:null,supR:null,pctFile:null};
  let fl='',vk='';
  for(let i=4;i<a.length;i++){const R=a[i]||[];const v=k=>C[k]==null?null:R[C[k]];const tx=k=>pwTx(v(k));
    if(P.sup==null&&!tx('t')&&/фактичне спожив|від мереж/i.test(tx('b'))&&pwNum(v('q'))!=null){P.sup=pwNum(v('q'));P.supR=pwNum(v('r'));P.pctFile=pwNum(v('p'));continue;}
    const r={i:i+1,b:tx('b'),c:tx('c'),d:tx('d'),e:tx('e'),f:tx('f'),w:tx('w'),x:tx('x'),y:tx('y'),a:tx('a'),s:C.rem.map(j=>typeof R[j]==='number'?String(pwR(R[j],4)):pwTx(R[j])).filter(Boolean).join(' · ')};
    if(r.b==='—')r.b='';const bad={};
    for(const k of ['g','h','hr','hg','k','kr','kg','n','o','q','r','u']){const raw=v(k);if(raw==null||pwTx(raw)==='')continue;const n=pwNum(raw);if(n==null)bad[k]=pwTx(raw);else r[k]=k==='q'||k==='n'||k==='o'?pwR(n,6):n;}
    if(Object.keys(bad).length)r.bad=bad;const ty=tx('t');const T=ty?PW_T.find(x=>x[2].test(ty)):null;r.t=T?T[0]:'';
    if(!ty&&!(r.w||r.x)&&!P.old)continue;if(!r.b&&!r.c&&!r.f&&r.n==null)continue;
    if(r.y!==vk){vk=r.y;fl='';}const m=r.b.match(/(\d+)-?й?\s*пов/i);if(m)fl=m[1];if(fl&&!['sum','head','input'].includes(r.t))r.fl=fl;
    if(/генератор/i.test(r.b+' '+r.c)&&(r.t!=='head'||r.h!=null||r.k!=null||r.n!=null))r.gen=1;
    for(const k in r)if(r[k]===''&&k!=='t')delete r[k];P.rows.push(r);}
  return P;}
/* серійний номер — ключ лічильника; якщо порожній або повторюється — серійний + резидент + щит + ВРП */
function pwKeys(rows,res){const L=rows.filter(r=>!['sum','head'].includes(r.t)&&(r.f||r.h!=null||r.k!=null||r.n!=null||r.b||r.c));const cnt={};L.forEach(r=>{const s=pwSn(r.f);if(s)cnt[s]=(cnt[s]||0)+1;});
  const M=new Map(),used={};L.forEach(r=>{const s=pwSn(r.f);let k=s&&cnt[s]===1?'s:'+s:'p:'+[s,pwLc(res&&r.c?res(r.c):r.c),pwLc(r.b),r.y||''].join('|');used[k]=(used[k]||0)+1;if(used[k]>1)k+='#'+used[k];M.set(k,r);});M.dup=Object.keys(cnt).filter(s=>cnt[s]>1);return M;}
const pwCoef=r=>r.g==null?1:r.g;
const pwArea=r=>{const m=pwTx(r.d).match(/площа\s+([\d\s]+(?:[.,]\d+)?)\s*м/i);return m?+m[1].replace(/\s/g,'').replace(',','.'):null;};
/* власний розрахунок рядка за формулами таблиці; null — порахувати нічим */
function pwOwn(r,R){const u=r.u||0;
  if(r.t==='ten'){const sh=R.find(z=>z.t==='shared'&&z.y===r.y&&z.w===r.w);const ar=pwArea(r);
    if(sh&&ar){const all=R.filter(z=>z.t==='ten'&&z.y===r.y&&z.w===r.w&&pwArea(z));const S0=pwVal(sh,R);return S0==null?null:S0*ar/all.reduce((s,z)=>s+pwArea(z),0)+u;}
    if(r.h==null){const ps=R.filter(z=>(z.t==='part'||z.t==='est')&&z.c===r.c&&z.x===r.x);if(ps.length)return ps.reduce((s,z)=>s+(pwVal(z,R)||0),0)+u;
      if(/^разом/i.test(r.b||'')){const inp=R.filter(z=>z.t==='input'&&z.y===r.y&&z.w===r.w);if(inp.length)return inp.reduce((s,z)=>s+(pwVal(z,R)||0),0)+u;}
      return r.u!=null?u:null;}}
  if(r.h!=null&&r.k!=null){const v=(r.h-r.k)*pwCoef(r);return v<0?null:v+u;}
  return r.u!=null&&r.t==='other'?u:null;}
const pwVal=(r,R)=>r.n!=null?(r.n<0&&r.h!=null&&r.k!=null&&r.h<r.k?0:r.n):['ten','part','est','other'].includes(r.t)?pwOwn(r,R):null;
/* res: назва з файлу → назва резидента (перейменування) */
function pwCalc(P,res){const R=P.rows;const nm=res||(c=>c);const S0=(f)=>R.filter(f).reduce((s,r)=>s+(pwVal(r,R)||0),0);
  const C={ten:S0(r=>r.t==='ten'),oth:S0(r=>r.t==='other')};C.net=C.ten+C.oth;C.sup=P.sup;C.transit=P.sup==null?null:P.sup-C.net;
  C.pct=P.sup!=null&&C.net?C.transit/C.net*100:P.pctFile||null;const bl=v=>C.pct==null?null:v*(1+C.pct/100);C.bill=bl(C.net);C.hours=P.read&&P.prev?Math.round((parseYmd(P.read)-parseYmd(P.prev))/864e5)*24:0;
  const T={};const mk=c=>T[c]||(T[c]={c,rows:[],ms:[],net:0,kvar:0,adj:0,x:[],y:[],w:[],e:[],d:[]});
  R.forEach(r=>{if(!r.c||!['ten','part','est','ctrl','other'].includes(r.t))return;if(r.t==='ctrl'&&!R.some(z=>z.t==='ten'&&z.c===r.c))return;const t=mk(nm(r.c));
    if(r.t==='ten'||r.t==='other'){t.rows.push(r);t.net+=pwVal(r,R)||0;t.kvar+=r.r||0;t.other=r.t==='other';['x','y','w'].forEach(k=>{if(r[k]&&!t[k].includes(r[k]))t[k].push(r[k]);});if(r.e&&!t.e.includes(r.e))t.e.push(r.e);}
    if(r.u)t.adj+=r.u;if(r.d&&!t.d.includes(r.d))t.d.push(r.d);if(r.t!=='ten'||r.f||r.h!=null||r.k!=null)t.ms.push(r);});
  C.T=Object.values(T).filter(t=>t.rows.length);C.T.forEach(t=>{t.net=pwR(t.net,4);t.bill=bl(t.net);t.on=t.net>0;t.kw=C.hours?t.net/C.hours:null;});C.by=Object.fromEntries(C.T.map(t=>[t.c,t]));
  C.kvar=R.filter(r=>r.t==='ten'||r.t==='other').reduce((s,r)=>s+(r.r||0),0);C.kvarFree=P.supR==null?0:pwR(P.supR-C.kvar);C.kvarRow=R.find(r=>r.t==='sum'&&r.r&&r.x);
  /* дерево мережі: ТП → будинок → ВРП */
  const isIn=r=>(r.t==='input'||(r.t==='ten'&&/^ввід/i.test(r.b||'')))&&r.n!=null;
  const node=(name,f,kids)=>{const L=R.filter(f);const inp=L.filter(isIn);const cs=[...new Set(L.filter(r=>r.t==='ten'||r.t==='other').map(r=>nm(r.c)))];const part=(kids||[]).some(k=>k.inp==null&&k.net);return {name,rows:L,inp:inp.length&&!part?inp.reduce((s,r)=>s+r.n,0):null,net:L.filter(r=>r.t==='ten'||r.t==='other').reduce((s,r)=>s+(pwVal(r,R)||0),0),com:L.filter(r=>r.t==='common').reduce((s,r)=>s+(r.n||0),0),cs,nm:L.filter(r=>r.f&&!['sum','head'].includes(r.t)).length,kids:kids||[]};};
  const uq=a=>[...new Set(a)];
  C.tree=uq(R.filter(r=>r.w).map(r=>r.w)).map(w=>node(w,r=>r.w===w,uq(R.filter(r=>r.w===w&&r.x).map(r=>r.x)).map(x=>Object.assign(node(x,r=>r.w===w&&r.x===x,uq(R.filter(r=>r.w===w&&r.x===x&&r.y).map(r=>r.y)).map(y=>node(y,r=>r.w===w&&r.x===x&&r.y===y))),{x}))));
  C.loose=uq(R.filter(r=>!r.w&&r.x).map(r=>r.x)).map(x=>Object.assign(node(x,r=>!r.w&&r.x===x),{x}));
  /* звірка: рядки «Підсумок» проти перерахунку */
  C.sums=R.filter(r=>r.t==='sum').map(r=>{const b=pwLc(r.b);let v=null,f=r.n;const sc=z=>(!r.w||z.w===r.w)&&(!r.x||z.x===r.x)&&(!r.y||z.y===r.y);
    if(/транзит/.test(b)){v=C.transit;f=r.q;}
    else if(/всього спожив/.test(b))v=C.net;
    else{const cons=/орендар|спожива/.test(b),sec=b.match(/ввід\s*(\d)/);let rows=R.filter(sc);
      if(sec){let cur='';rows=rows.filter(z=>{if(z.t==='input'){const m=pwLc(z.b).match(/ввід\s*(\d)/);if(m)cur=m[1];}return cur===sec[1]&&z.i<r.i;});}
      v=cons?rows.filter(z=>z.t==='ten').reduce((s,z)=>s+(pwVal(z,R)||0),0):r.x||r.y?rows.filter(isIn).reduce((s,z)=>s+z.n,0):rows.filter(z=>z.t==='tr').reduce((s,z)=>s+(z.n||0),0);}
    return {i:r.i,b:r.b,f,v,d:f==null||v==null?null:pwR(f-v),bad:f!=null&&v!=null&&Math.abs(f-v)>1};}).filter(z=>z.f!=null);
  return C;}
/* що змінилось: A — було, B — стало; same — той самий місяць (інша версія) */
const PW_FL={n:'споживання',h:'поточний',k:'попередній',hr:'поточний 3.8.0',kr:'попередній 3.8.0',hg:'поточний 4.8.0',kg:'попередній 4.8.0',r:'реактивна до виставлення'};
const pwFl=(z,r,ks)=>ks.filter(k=>(z[k]??null)!==(r[k]??null)).map(k=>PW_FL[k]+' '+pwN(z[k])+' → '+pwN(r[k])).join(', ');
function pwDiff(A,B,res,same){const Ca=pwCalc(A,res),Cb=pwCalc(B,res),Ka=pwKeys(A.rows,res),Kb=pwKeys(B.rows,res);const nm=res||(c=>c);const out=[];const add=(k,o)=>out.push({k,...o});
  if(same&&Ca.sup!==Cb.sup)add('sup',{from:Ca.sup,to:Cb.sup,dk:Cb.sup-Ca.sup});
  if(same)Cb.T.forEach(t=>{const o=Ca.by[t.c];if(o&&Math.abs(o.net-t.net)>0.005){const L=[];Kb.forEach((r,k)=>{const z=Ka.get(k),s=z&&nm(r.c)===t.c?pwFl(z,r,Object.keys(PW_FL).slice(1)):'';if(s)L.push((r.f?'№ '+pwSn(r.f)+': ':'')+s);});add('val',{c:t.c,from:o.net,to:t.net,dk:t.net-o.net,sub:L.join('; ')});}});
  const nw=Cb.T.filter(t=>!Ca.by[t.c]),gone=Ca.T.filter(t=>!Cb.by[t.c]);const paired=new Set();
  nw.forEach(t=>{const sk=new Set(t.ms.map(r=>pwSn(r.f)).filter(Boolean));const g=gone.find(o=>!paired.has(o.c)&&(o.ms.some(r=>pwSn(r.f)&&sk.has(pwSn(r.f)))||(o.x[0]===t.x[0]&&o.e.some(e=>t.e.includes(e)))));
    if(g){paired.add(g.c);add('ren',{c:t.c,old:g.c,dk:t.net-g.net});}else add('new',{c:t.c,to:t.net,dk:t.net});});
  gone.filter(o=>!paired.has(o.c)).forEach(o=>add('gone',{c:o.c,from:o.net,dk:-o.net}));
  const ren=c=>{const z=out.find(q=>q.k==='ren'&&q.old===c);return z?z.c:c;};const newM=[],goneM=[];let notes=0;
  Kb.forEach((r,k)=>{const z=Ka.get(k);if(!z){if(r.f)newM.push(r);return;}const w=pwVal(r,B.rows)||0;const lab=(r.c?nm(r.c)+' · ':'')+(r.f?'№ '+pwSn(r.f):r.b||'');
    if(same&&!(r.c&&out.some(q=>q.k==='val'&&q.c===nm(r.c)))){const s=pwFl(z,r,Object.keys(PW_FL));if(s)add('net',{c:lab,dk:(r.n||0)-(z.n||0),sub:s});}
    if(z.t!==r.t)add('type',{c:lab,from:pwTypeName(z.t),to:pwTypeName(r.t),dk:w});
    if(pwCoef(z)!==pwCoef(r))add('coef',{c:lab,from:pwCoef(z),to:pwCoef(r),dk:r.h!=null&&r.k!=null?(r.h-r.k)*(pwCoef(r)-pwCoef(z)):0});
    if((z.u||0)!==(r.u||0)&&(r.t!=='other'))add('adj',{c:lab,from:z.u||0,to:r.u||0,dk:(r.u||0)-(z.u||0),sub:r.s||''});
    if((z.x||'')!==(r.x||'')||(z.y||'')!==(r.y||'')||ren(nm(z.c||''))!==nm(r.c||''))add('move',{c:lab,from:[z.x&&'буд. '+z.x,z.y,z.c].filter(Boolean).join(' · '),to:[r.x&&'буд. '+r.x,r.y,r.c].filter(Boolean).join(' · '),dk:w});
    if((z.s||'')!==(r.s||'')||(z.a||'')!==(r.a||''))notes++;});
  Ka.forEach((r,k)=>{if(!Kb.get(k)&&r.f)goneM.push(r);});
  newM.forEach(r=>{const j=goneM.findIndex(z=>z.y===r.y&&nm(z.c||'')===nm(r.c||'')&&(!z.b||!r.b||z.b===r.b));if(j>=0&&!r.k){const z=goneM.splice(j,1)[0];add('repl',{c:r.c?nm(r.c):r.b||'',from:'№ '+pwSn(z.f),to:'№ '+pwSn(r.f),dk:r.u||0,sub:r.u?'дорахунок '+pwN(r.u)+' кВт·год'+(r.s?' · '+r.s:''):''});}
    else if(!nw.some(t=>t.c===nm(r.c||'')))add('newM',{c:(r.c?nm(r.c)+' · ':'')+'№ '+pwSn(r.f),dk:pwVal(r,B.rows)||0});});
  goneM.forEach(r=>{if(!gone.some(o=>o.c===nm(r.c||'')))add('goneM',{c:(r.c?nm(r.c)+' · ':'')+'№ '+pwSn(r.f),dk:0});});
  return {L:out,notes,Ca,Cb,n:new Set(out.filter(z=>['val','new','gone','ren'].includes(z.k)).map(z=>z.c)).size,dk:pwR(Cb.net-Ca.net),lost:gone.length-paired.size};}
function pwN(v,k){return v==null||isNaN(v)?'—':(Math.abs(v)<5e-7?0:v).toLocaleString('uk-UA',{maximumFractionDigits:k==null?2:k}).replace('-','−');}
/* розмітка файлу старого формату (без «Тип рядка») за попереднім періодом */
function pwOldTypes(P,Q,like){const K=pwKeys(Q.rows),inv=new Map();P.rows.forEach(r=>{r.t='?';});pwKeys(P.rows).forEach((r,k)=>inv.set(r,K.get(k)));const bn={},put=(k,r)=>{if(k)bn[k]=k in bn&&bn[k]!==r?0:r;};
  const ak=r=>'a|'+[r.b,r.c,r.d,r.e].map(pwLc).join('|');Q.rows.forEach(r=>{put(ak(r),r);put('b|'+pwLc(r.b)+'|'+pwLc(r.c),r);if(r.d)put('d|'+pwLc(r.d),r);});let n=0;
  P.rows=P.rows.filter(r=>{const z=inv.get(r)||bn[ak(r)]||bn['b|'+pwLc(r.b)+'|'+pwLc(r.c)]||(r.d&&bn['d|'+pwLc(r.d)])||(r.c&&bn['d|'+pwLc(r.c)]);if(z){r.t=z.t;['w','x','y','e'].forEach(k=>{if(!r[k]&&z[k])r[k]=z[k];});if(z.c&&z.t!=='sum'&&(!r.c||[z.c,z.d].some(c=>c&&(pwLc(c)===pwLc(r.c)||like&&like(r.c,c))))){if(r.c&&r.c!==z.c)r.d=r.d||r.c;r.c=z.c;}return true;}
    if(r.n==null&&r.h==null&&!r.f)return false;r.t='';n++;return true;});return n;}
