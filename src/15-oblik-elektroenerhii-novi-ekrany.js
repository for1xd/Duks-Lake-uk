// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: нові екрани

/* ---------- Облік електроенергії: нові екрани ----------
   «Огляд» з картою комплексу, «Орендарі» за номерами приміщень, «Генератори» за таблицею обліку, «Питання».
   Імпорт таблиці енергетика, версії, історія й розрахунок (pwParse, pwCalc, pwImport, pwPut …) лишаються без змін.
   База: до ePeriods, eImports і eSet додається eGen/<YYYY-MM> — облік генерованої електроенергії. */
/* договірну потужність сховано; дані eSet/power і код імпорту лишаються. true — повернути блоки в «Мережу» й картку резидента */
const PW_POWER=false;
const PW_TABS=[['home','Огляд'],['ten','Орендарі'],['net','Мережа та баланс'],['gen','Генератори'],['dq','Питання']];
/* порядок і колір будинків сталі в усьому модулі; x — усі, хто не закріплений за будинком */
const PW_B=[['1.1','Будинок 1.1','Буд. 1.1','b11'],['1.2','Будинок 1.2','Буд. 1.2','b12'],['1.3','Будинок 1.3','Буд. 1.3','b13'],['2','Будинок 2','Буд. 2','b2'],['4','Будинок 4','Буд. 4','b4'],['5','Ресторан La Luce','Ресторан','b5'],['x','Інші, поза будинками','Інші','bx']].map(([id,n,sh,c])=>({id,n,sh,c:'var(--pwv-'+c+')'}));
const PW_BY=Object.fromEntries(PW_B.map(b=>[b.id,b]));
const PW_MN={g:['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],l:['січні','лютому','березні','квітні','травні','червні','липні','серпні','вересні','жовтні','листопаді','грудні'],i:['січнем','лютим','березнем','квітнем','травнем','червнем','липнем','серпнем','вереснем','жовтнем','листопадом','груднем']};
/* назва місяця: без k — «листопад», g — «листопада», l — «листопаді», i — «листопадом» */
const pwMon=(per,k)=>k?PW_MN[k][+per.slice(5,7)-1]:perLabel(per).split(' ')[0].toLowerCase();
const pwDm=d=>+d.slice(8)+' '+pwMon(d,'g');
const pwRez=n=>n+' '+plural(n,'резидент','резиденти','резидентів');
const pwAdd=(L,f)=>L.reduce((s,x)=>s+(+f(x)||0),0);
/* вузли екранів живуть між перемальовуваннями: діаграми плавно переходять, а не будуються заново */
const PWS={home:null,gen:null,D:null,G:null};
/* обгортка: від її ширини залежить розкладка */
const pwW=(c,...k)=>el('div',{class:'pwv-w'},el('div',{class:'pwv '+c},...k));

function pwLoad(){if(S.ePl||!S.db)return;S.ePl=true;S.eErr=false;const rr=()=>{if(S.tab==='uk')render();},bad=e=>{S.eErr=true;fail(e);rr();};
  const on=(name,key,err)=>S.db.collection(name).onSnapshot(q=>{S[key]={};q.docs.forEach(d=>{S[key][d.id]=d.data()||{};});S.eLoaded=!!(S.eP&&S.eS);rr();},err);
  /* генераторів решта екранів не чекає; порожня колекція чи відмова в доступі — це «обліку ще немає» */
  const none=()=>{if(!S.eG){S.eG={};rr();}};on('ePeriods','eP',bad);on('eSet','eS',bad);on('eGen','eG',e=>{logErr('eGen: '+(e&&e.message||e));none();});setTimeout(none,5000);}

/* ---- назви й приміщення ---- */
/* коротка назва для графіків: без ФОП/ТОВ, ініціалів і пояснень у дужках. Точну можна вписати в картці резидента (eSet/tenants, поле sh) */
function pwAutoShort(c){let s=pwTx(c).replace(/\s*\(прим\.[^)]*\)/i,'').replace(/[«»“”„"]/g,'');const m=s.match(/^([^(]*)\(([^)]+)\)/);const fop=/(^|\s)ФОП\s/i.test(s),org=/^(ор\.\s*)?(ТОВ|ТзОВ|ПП)\s/i.test(s);
  if(m&&/^\s*ФОП\s/i.test(m[1]))s=m[2].split(',')[0];else if(m&&!org)s=m[1];else if(!m&&/^\s*ФОП\s[^,]+,/i.test(s))s=s.slice(s.indexOf(',')+1);else if(!m&&fop&&!/^\s*ФОП\s/i.test(s))s=s.split(/\sФОП\s/i)[0];else if(!m&&!fop&&s.includes(','))s=s.split(',')[0];
  s=s.split('/')[0].replace(/^\s*(ор\.\s*)?(ФОП|ТОВ|ТзОВ|ПП|ЗНВ)\s+/i,'').split(/\s\+\s/).map(p=>p.replace(/^\s*ФОП\s+/i,'').replace(/\s+[А-ЯІЇЄҐA-Z]\.(\s*[А-ЯІЇЄҐA-Z]\.)?\s*$/,'').trim()).filter(Boolean).join(', ').trim();
  const up=!/[a-zа-яіїєґ]/.test(s);s=s.split(' ').map((w,i)=>w.split('-').map(p=>/^[А-ЯІЇЄҐ’']{4,}$|^[A-Z]{5,}$/.test(p)||up&&/^(НА|ПІД|ДЛЯ|ПРИ|ВІД|БІЛЯ)$/.test(p)?p[0]+p.slice(1).toLowerCase():p).join('-')).join(' ');
  return s.replace(/^([A-Z][a-z]{3,})([A-Z][a-z]{3,})$/,'$1 $2')||pwTx(c);}
function pwShort(c){return pwTx((pwE(c)||{}).sh)||pwAutoShort(c);}
const pwRooms=L=>[...new Set(L.map(x=>pwTx(x)).join(',').split(/\s*,\s*|\s+/).map(x=>x.replace(/\.0$/,'')).filter(Boolean))];
/* ключ порядку: 101, 102 … 201; «2» і «3» у ДЗ — цілий поверх; без номера — у кінці свого поверху; територія — остання */
const pwFlr=x=>{const n=parseInt(x,10);return n>=100?Math.floor(n/100):n||0;};
const pwRk=x=>{const n=parseInt(x,10);return n>=100?n:(n||0)*100;};
const pwOk=o=>o.terr?99999:o.rm.length?pwRk(o.rm[0]):o.fl?o.fl*100+99:0;
const pwOf=o=>o.terr?-1:o.rm.length?pwFlr(o.rm[0]):o.fl||0;

/* ---- усе про місяць: розрахунок + ДЗ + питання; рахується один раз на зміну даних ---- */
function pwData(per,P0){const P=P0||(S.eP||{})[per];if(!P||!P.rows)return null;const M=S.pwMemo;if(!P0&&M&&M.per===per&&M.P===P&&M.dz===S.dz&&M.s===S.eS&&M.e===S.eP)return M.D;
  const C=pwCalc(P,pwRes);const D={per,P,C,dzPer:pwDzPer(per),prem:PW_POWER?pwPrem(per):[]};const rows=D.dzPer?dzRows(D.dzPer,'util'):[];const used=new Set(),thr=pwThr();
  D.days=C.hours?C.hours/24:new Date(+per.slice(0,4),+per.slice(5,7),0).getDate();
  C.T.forEach(t=>{t.dz=t.other?[]:pwDzFind(t,rows);t.dz.forEach(r=>used.add(r.id));});
  /* друге коло: назви різні, але будинок і приміщення ті самі, а вільний рядок ДЗ один */
  C.T.forEach(t=>{if(t.other||t.dz.length)return;const rm=pwRooms(t.e);const L=rows.filter(r=>r.tenant&&!used.has(r.id)&&t.x.includes(r.bld)&&pwRooms([r.room]).some(x=>rm.includes(x)));if(L.length===1){t.dz=L;t.dzAs=L[0].tenant;used.add(L[0].id);}});
  C.T.forEach(t=>{t.pay=t.other?null:pwPay(t.dz);t.pow=PW_POWER?pwPow(t.c,D.prem):null;t.lim=t.pow?t.pow.kw:null;t.pct=t.lim&&t.kw!=null?t.kw/t.lim*100:null;
    t.use=!t.on?'off':t.lim==null?'nokw':t.kw==null?'na':t.lim===0||t.pct>thr.over?'over':t.pct>=thr.near?'near':'ok';});
  D.orph=rows.filter(r=>r.tenant&&!used.has(r.id));const pp=pwPers().filter(k=>k<per).pop();D.pp=pp&&perShift(pp,1)===per?pp:null;D.fix=[];D.W=pwWarn(D);D.open=D.W.filter(w=>!w.done);
  if(!P0)S.pwMemo={per,P,dz:S.dz,s:S.eS,e:S.eP,D};return D;}
/* резиденти для екранів: рядок на резидента в кожному будинку. b — де показуємо, nb — щит, від якого живиться */
function pwO(D){if(D.O)return D.O;const out=[];const mk=o=>{o.terr=o.b==='x';o.a=o.net/D.days;o.on=o.net>0;out.push(o);};const inB=x=>PW_BY[x]&&x!=='x'?x:'';const terr=(g,x)=>!x||x!=='5'&&/інші\s+резиденти/i.test(g||'');
  D.C.T.forEach(t=>{const xs=[...new Set(t.rows.map(r=>inB(r.x)))];xs.forEach(x=>{const L=xs.length>1?t.rows.filter(r=>inB(r.x)===x):t.rows;const rm=pwRooms(L.map(r=>r.e)),net=xs.length>1?pwAdd(L,r=>pwVal(r,D.P.rows)):t.net,b=t.other||terr((t.dz[0]||{}).bld,x)?'x':x;
      mk({id:t.c+'|'+x,c:t.c,s:pwShort(t.c),full:t.c.replace(/\s*\(прим\.[^)]*\)$/i,''),b,nb:x,rm,fl:rm.length||b==='5'?0:+L[0].fl||0,net,bill:D.C.pct==null?null:net*(1+D.C.pct/100),pay:t.other?'other':t.pay,t});});});
  D.orph.forEach(r=>mk({id:'dz|'+r.id,c:'',s:pwShort(r.tenant),full:r.tenant,b:terr(r.bld,inB(r.bld))?'x':r.bld,nb:inB(r.bld),rm:pwRooms([r.room]),fl:0,net:0,bill:null,pay:pwPay([r])}));
  return D.O=out;}
const pwIn=(o,b)=>!b||o.b===b;
const pwUniq=L=>new Set(L.map(o=>o.c||o.id)).size;
/* минулий місяць по будинках, лише якщо він завантажений і йде рівно перед цим */
function pwPrev(D){if(D.prevS!==undefined)return D.prevS;if(!D.pp)return D.prevS=null;const P=S.eP[D.pp],C=pwCalc(P,pwRes),by={},mp={};pwO(D).forEach(o=>{if(o.c)mp[o.c+'|'+o.nb]=o.b;});
  C.T.forEach(t=>t.rows.forEach(r=>{const x=PW_BY[r.x]?r.x:'',b=t.other||!x?'x':mp[t.c+'|'+x]||x;by[b]=(by[b]||0)+(pwVal(r,P.rows)||0);}));return D.prevS={days:C.hours?C.hours/24:pwLast(D.pp),by,net:C.net};}
/* оплата комунальних: лише ті, хто споживає; кВт·год і кількість резидентів за статусом */
function pwPayG(D,b){const G={};pwO(D).filter(o=>o.on&&o.pay!=='other'&&pwIn(o,b)).forEach(o=>{const g=G[o.pay]=G[o.pay]||{k:0,L:[]};g.k+=o.net;g.L.push(o);});for(const k in G)G[k].n=pwUniq(G[k].L);return G;}

/* ---- питання місяця: лише те, на що в таблицях і договорах немає відповіді, по одному на тему ----
   id — стала частина ключа, v — числа, від яких залежить відповідь: змінились числа — питання повертається. D.fix — що розібрано за правилами */
function pwWarn(D){const {P,C,per}=D,R=P.rows,W=[];const chk=((S.eS||{}).checks||{}).m||{},N=v=>pwN(v,0),uq=L=>[...new Set(L)],mon=pwMon(per);
  const ask=(k,id,v,o)=>{const h=pwHash(per+'|?'+k+'|'+id),q=chk[h];W.push({k,h,v:String(v),b:[],...o,d:o.d.filter(Boolean),done:!!(q&&q.a&&q.v===String(v)),dn:q});};const fix=(n,t,d)=>{if(n)D.fix.push({n,t,d});};
  const bill=r=>['ten','part','est'].includes(r.t),nm=r=>r.c?pwShort(pwRes(r.c)):r.b||pwTypeName(r.t),ct=c=>(pwE(c)||{}).ct||{},bs=L=>uq(L.flat()).filter(x=>PW_BY[x]);
  /* показник знято до кінця місяця: той самий лічильник є ще раз, попередній = поточному, а нового показника немає */
  R.forEach(a=>{if(!a.c||!pwSn(a.f)||a.h==null||!bill(a))return;const z=R.find(q=>q!==a&&q.c===a.c&&pwSn(q.f)===pwSn(a.f)&&q.k===a.h&&q.h==null);if(!z)return;const c=pwRes(a.c),m=(a.s||'').match(/(\d{3,})\s+(\d{1,2}\.\d{1,2})/),dk=m&&+m[1]>a.h?(+m[1]-a.h)*pwCoef(a):0;
    const tm=(Object.values(z.bad||{}).join(' ').match(/(\d{1,2})\.(\d{1,2})\.?\s*(\d{1,2}:\d{2})?/)||[]),day=tm[1]?+tm[1]+' '+PW_MN.g[+tm[2]-1]:'',cn=pwAdd(R.filter(q=>q.c===a.c&&q.t==='ctrl'&&q.n>0),q=>q.n),p2=dk&&P.sup!=null?(P.sup-C.net-dk)/(C.net+dk)*100:null;
    ask('early',pwSn(a.f),a.h+'/'+dk,{sh:pwShort(c),c:[c],b:bs([a.x]),t:dk?pwShort(c)+': '+N(dk)+' кВт·год'+(day?' після '+day:'')+' нікому не виставлено':pwShort(c)+': показник знято до кінця місяця',
      d:[(day?'Показник знято '+day+(tm[3]?' о '+tm[3]:''):'Показник знято раніше')+' ('+N(a.h)+')'+(dk?', а '+m[2]+' лічильник уже показував '+N(+m[1])+'.':'.')+(cn?' Контрольний лічильник за ті самі дні нарахував '+N(cn)+' кВт·год, тож споживання справжнє.':''),p2!=null?'Поки що ці кВт·год у транзиті: без них він був би '+pwN(p2,2)+'%, а не '+pwN(C.pct,2)+'%.':null],w:'Енергетик',a:'Включити їх у '+pwMon(perShift(per,1))+' чи донарахувати за '+mon+'?'});});
  /* реактивна енергія, яку немає кому виставити */
  if(Math.abs(C.kvarFree)>.5){const x=(C.kvarRow||{}).x||'',M={};R.filter(r=>r.c&&bill(r)&&(!x||r.x===x)&&(r.hr!=null||r.kr!=null)).forEach(r=>{const z=M[nm(r)]=M[nm(r)]||{v:0,no:0};if(r.hr!=null&&r.kr!=null)z.v+=(r.hr-r.kr)*pwCoef(r);else z.no++;});const L=Object.entries(M).map(([n,z])=>n+(z.no?' (немає попереднього показника)':' ('+N(z.v)+' за '+mon+')'));
    ask('kvar',x,C.kvarFree,{sh:'реактивна'+(x?' в '+x:''),b:bs([x]),t:'Кому виставити '+N(C.kvarFree)+' кВАр·год реактивної енергії'+(x?' в будинку '+x:''),d:[C.kvarRow?'У таблиці це число стоїть на рядку «'+C.kvarRow.b+'», без резидента.':'Це різниця між загальною й виставленою реактивною енергією.',L.length?'Реактивну'+(x?' в '+x:'')+' рахують лічильники: '+L.join(', ')+'.':null],w:'Енергетик',a:'Кому з них виставити чи як поділити?'});}
  /* вводи будинків */
  {const L=[],xs=[],V=[];const ext=(y,x)=>pwO(D).filter(o=>o.on&&o.b==='x'&&o.nb===x&&y.cs.includes(o.c)).map(o=>o.s);
    C.tree.forEach(t=>t.kids.forEach(b=>b.kids.forEach(y=>{const un=y.rows.filter(r=>r.t==='input'&&r.n==null&&r.h!=null&&r.k!=null&&r.h!==r.k),x=b.x;
      if(un.length)L.push(x+': показники вводів є ('+un.map(r=>N((r.h-r.k)*pwCoef(r))).join(' і ')+'), а споживання не вписано.');else if(y.inp!=null&&y.net>y.inp+1){const e=ext(y,x);L.push(x+': ввід '+N(y.inp)+', резиденти '+(e.length?'разом із «'+e.join('», «')+'» ':'')+N(y.net)+'.');}else return;xs.push(x);V.push(x+':'+un.length+':'+Math.round(y.net-(y.inp||0)));})));
    if(L.length){const u=uq(xs).sort();L.sort();ask('input','',V.join(),{sh:'вводи '+u.join(', '),b:bs(u),t:(u.length>1?'Вводи будинків '+u.slice(0,-1).join(', ')+' і '+u[u.length-1]+' показують':'Ввід будинку '+u[0]+' показує')+' менше, ніж спожили резиденти',d:[L.join(' '),'На рахунки резидентів це не впливає, лише на баланс мережі.'],w:'Енергетик',a:'Перевірити лічильники вводів і коефіцієнти.'});}}
  /* початковий показник за договором (картка резидента, «Дані з договору») більший, ніж узяв облік */
  R.forEach(r=>{if(!r.c||!bill(r)||r.k==null||r.h==null)return;const c=pwRes(r.c),z=ct(c);if(z.k0==null||r.k>=z.k0||z.sn&&pwSn(r.f)&&pwSn(r.f)!==pwSn(z.sn))return;const t=C.by[c]||{},v=(z.k0-r.k)*pwCoef(r);
    ask('start',c+(pwSn(r.f)?'|'+pwSn(r.f):''),z.k0+'/'+r.k,{sh:pwShort(c),c:[c],b:bs([r.x]),t:pwShort(c)+' могли нарахувати '+N(v)+' кВт·год зайвого',d:['У договорі на комунальні початковий показник лічильника'+(z.sn?' '+z.sn:'')+' дорівнює '+N(z.k0)+', а в обліку взято '+N(r.k)+'.'+(t.pay==='ok'?' Рахунок за '+N(t.net)+' кВт·год уже сплачено.':'')],w:'Бухгалтерія',a:'Зробити перерахунок чи ці '+N(v)+' кВт·год справді їхні?'});});
  /* номери лічильників */
  {const M={},L=[],who=new Set(),xs=[];const hit=(c,x)=>{who.add(c);xs.push(x);};R.filter(r=>r.c&&bill(r)&&pwSn(r.f)&&(r.h!=null||r.k!=null)).forEach(r=>(M[pwSn(r.f)]=M[pwSn(r.f)]||[]).push(r));
    Object.entries(M).forEach(([s,q])=>{const c=uq(q.map(r=>pwRes(r.c)));if(c.length>1){q.forEach(r=>hit(pwRes(r.c),r.x));L.push('Номер '+s+' записано різним резидентам: '+c.map(pwShort).join(', ')+'.');}});
    const no=R.filter(r=>r.c&&bill(r)&&!pwSn(r.f)&&r.h!=null&&!ct(pwRes(r.c)).sn);if(no.length){no.forEach(r=>hit(pwRes(r.c),r.x));L.push('Номера немає ні в обліку, ні в договорі: '+uq(no.map(nm)).join(', ')+'.');}
    pwEnt().filter(e=>e.ct&&pwSn(e.ct.sn)&&!(e.left&&e.left<=per)).forEach(e=>{const r=R.find(q=>q.c&&bill(q)&&pwSn(q.f)===pwSn(e.ct.sn));if(r&&pwRes(r.c)!==e.c){hit(e.c,r.x);hit(pwRes(r.c),r.x);L.push('Лічильник '+pwSn(e.ct.sn)+' в обліку записано на «'+pwShort(pwRes(r.c))+'», а в договорі на «'+pwShort(e.c)+'».');}});
    if(who.size)ask('sn','',[...who].sort().join('|'),{sh:'номери лічильників',c:[...who],b:bs(xs),t:'Звірити на місці номери лічильників: '+who.size,d:[L.join(' '),'Показники в них різні, тож на споживання це не впливає, лише на заміну лічильників.'],w:'Енергетик',a:'Переписати номери з корпусів лічильників.'});}
  /* зв’язок із дебіторкою */
  {const L=C.T.filter(t=>!t.other&&t.pay==='abs');if(L.length&&D.dzPer)ask('dzno','',L.map(t=>t.c).join('|'),{sh:'немає в ДЗ',c:L.map(t=>t.c),b:bs(L.map(t=>t.x)),t:'Немає в ДЗ «Комунальні»: '+L.map(t=>pwShort(t.c)).join(', '),d:['Ні назва, ні приміщення не збігаються з жодним вільним рядком ДЗ, тому статус оплати невідомий.'],w:'Дебіторка',a:'Обрати рядок ДЗ у картці резидента або уточнити назву.'});
    const Q=D.orph.filter(r=>pwPay([r])==='ok'&&+r.charge);if(Q.length)ask('dzpay','',Q.map(r=>r.tenant).join('|'),{sh:'немає в обліку',b:bs(Q.map(r=>r.bld)),t:'Комунальні сплачено, а в таблиці енергетика їх немає: '+uq(Q.map(r=>pwShort(r.tenant))).join(', '),d:['Резидент платить за комунальні, але рядка в обліку електроенергії немає.'],w:'Енергетик',a:'Чи є в них лічильник і куди його записано?'});}
  /* арифметика таблиці */
  {const wh=r=>nm(r)+(r.f?' (№ '+pwSn(r.f)+')':r.b&&r.c?' ('+r.b+')':'');const T=L=>L.slice(0,12).join('; ')+(L.length>12?'; і ще '+(L.length-12):'')+'.';const ar=(k,t,L,d)=>{if(L.length)ask(k,'',L.map(x=>x[1]).join(),{sh:t.toLowerCase(),c:uq(L.map(x=>x[2]).filter(Boolean)),b:bs(L.map(x=>x[3])),t:t+': '+L.length,d:[d,T(L.map(x=>x[0]))],w:'Енергетик',a:'Виправити в таблиці й завантажити ще раз.'});};const B=R.filter(r=>r.t!=='sum'&&r.t!=='head'),cc=r=>r.c&&bill(r)?pwRes(r.c):'';
    ar('type','Рядки без типу',B.filter(r=>!r.t).map(r=>['рядок '+r.i+' «'+nm(r)+'»',r.i,cc(r),r.x]),'Вони не входять у суми.');
    ar('sum','Підсумки не сходяться',C.sums.filter(z=>z.bad).map(z=>[z.b+': у таблиці '+pwN(z.f)+', пораховано '+pwN(z.v),z.b+z.d]),'Рядок «Підсумок» відрізняється від перерахунку більш як на 1 кВт·год.');
    ar('calc','Споживання не дорівнює різниці показників',B.map(r=>[r,pwOwn(r,R)]).filter(([r,o])=>r.n!=null&&o!=null&&Math.abs(o-r.n)>1).map(([r,o])=>[wh(r)+': у таблиці '+pwN(r.n)+', за показниками '+pwN(o),r.i+':'+r.n,cc(r),r.x]),'Беремо число з таблиці, але різниця показників × коефіцієнт дає інше.');
    ar('neg','Поточний показник менший за попередній',B.filter(r=>r.h!=null&&r.k!=null&&r.h<r.k).map(r=>[wh(r)+': '+pwN(r.k)+' → '+pwN(r.h),r.i+':'+r.h,cc(r),r.x]),'Від’ємне споживання не рахуємо.');
    ar('cont','Показники не збігаються з минулим місяцем',D.pp?pwCont(S.eP[D.pp],P).map(([k,r,z])=>[wh(r)+': було '+pwN(z.h)+', у файлі '+pwN(r.k),k+r.k,cc(r),r.x]):[],'Попередній показник має дорівнювати поточному з минулого місяця.');
    ar('non','Є показники, а споживання не пораховано',B.filter(r=>r.n==null&&['common','shared','part'].includes(r.t)&&r.h!=null&&r.k!=null&&r.h!==r.k&&pwOwn(r,R)==null).map(r=>[wh(r)+': '+pwN(r.h-r.k),r.i,cc(r),r.x]),'У колонці споживання порожньо.');
    /* дата, час або «вимкнуто» у клітинці показника — не помилка */
    const time=v=>/^\d{1,2}\.\d{1,2}\.?(\d{2,4})?\.?(\s*\d{1,2}[:.]\d{2})?$/.test(v)||/^вимкн/i.test(v);const X=B.flatMap(r=>Object.values(r.bad||{}).map(v=>[r,pwTx(v)]));
    ar('txt','Текст замість числа',X.filter(([,v])=>!time(v)).map(([r,v])=>[wh(r)+': «'+v+'»',r.i+v,cc(r),r.x]),'У клітинці показника або коефіцієнта стоїть текст.');fix(X.filter(([,v])=>time(v)).length,'Дата, час або «вимкнуто» замість показника','Це час зняття чи стан лічильника, а не помилка.');}
  /* розібрано за правилами */
  const z0=R.filter(r=>r.c&&bill(r)&&r.k===0&&r.h>0);fix(z0.length,'Попередній показник 0','Новий лічильник або перший рахунок: '+uq(z0.map(nm)).join(', ')+'.');
  const ro=C.T.filter(t=>t.dzAs);fix(ro.length,'Інша назва в ДЗ','Зв’язано за будинком і приміщенням: '+ro.map(t=>pwShort(t.c)+' = «'+t.dzAs+'»').join(', ')+'.');
  const cs=pwEnt().filter(e=>e.ct&&e.ct.sn&&!(e.left&&e.left<=per)&&R.some(r=>r.c&&bill(r)&&pwRes(r.c)===e.c&&r.h!=null&&pwSn(r.f)!==pwSn(e.ct.sn)&&(!pwSn(r.f)||pwSn(e.ct.sn).includes(pwSn(r.f).slice(0,4))))&&!R.some(q=>q.c&&bill(q)&&pwSn(q.f)===pwSn(e.ct.sn)&&pwRes(q.c)!==e.c));fix(cs.length,'Номер лічильника взято з договору',cs.map(e=>pwShort(e.c)+' — '+e.ct.sn).join(', ')+'.');
  const br=R.filter(r=>r.c&&/\(/.test(r.f||''));fix(br.length,'Примітка в серійному номері','Дужки відкидаємо, номер правильний: '+uq(br.map(nm)).join(', ')+'.');
  const ord=['early','kvar','input','start','sn','dzno','dzpay'];return W.sort((a,b)=>(ord.indexOf(a.k)+1||99)-(ord.indexOf(b.k)+1||99));}

/* Карта комплексу: рендер і контури будинків із duckslake.com, номери — з розмітки карти на сайті (B1-1 — 1.1, B1-2 — 1.2, B1-3 — 1.3, B2 — 2, B4 — 4, RESTRAUNT — ресторан, HOTEL — готель).
   w — широкий кадр 1920×850, m — мобільний 800×631; p — контури, at — де стоїть підпис. «hotel» — готель, в обліку його ще немає; «x» — набережна, тут живуть усі, хто не закріплений за будинком. */
const PW_MAP={
 w:{W:1920,H:850,at:{'1.1':[398,306],'1.2':[776,196],'1.3':[1200,162],'2':[318,424],'4':[912,452],'5':[1714,372],'hotel':[1522,118],'x':[1356,520]},p:{
  'x':'1180.5,609 1197,576 1201.5,555 1224,537 1251,529.5 1284,511.5 1314,490.5 1362,466.5 1392,459.6 1450.5,456.6 1464,474 1488,504 1510.5,531 1509,547.5 1488,553.5 1392,567 1272,589.5 1191,609',
  '4':'1049.12,244.22 928.27,286.01 928.84,311.42 750.39,374.67 719.89,356.6 558.39,411.94 574.77,512.46 552.74,521.49 579.67,543.03 583.78,596.94 615.68,621.84 656.66,604.63 702.39,641.21 702.39,656.46 680.84,667.01 676.59,669.1 742.48,720.83 1256.36,468.97 1268.22,331.19',
  '2':'702.39,641.21 656.66,604.63 615.68,621.84 585.49,597.54 579.67,543.03 552.74,521.49 547.2,524.23 545.4,519.23 523.38,502.86 519.42,467.28 360.74,353.21 119.61,428.32 176.65,636.69 311.61,790.29 351.71,771.09 372.6,793.11 451.66,756.97 492.88,801.02 651,723.66 645.92,684.13 702.39,656.46',
  '1.2':'827.75,118.29 597.92,179.28 616.15,347.2 667.94,374.67 722.15,356.6 753.21,374.67 928.27,310.86 928.27,286.01 947.47,280.36 947.47,164.6',
  '1.3':'1350.1,146.9 1215.71,104.74 1036.51,158.2 1033.8,249.52 1049.12,244.22 1268.22,331.19 1267.88,335.13 1343.7,303.52 1347.47,281.3 1335.42,275.66',
  '1.1':'667.94,374.67 603,340.22 560.65,353.21 545.4,239.7 399.71,158.95 211.1,204.69 254.12,386.42 360.74,353.21 519.42,467.28 523.38,502.86 546.48,522.23 574.77,511.33 561.21,411.94',
  '5':'1556.58,364.56 1554.32,380.38 1541.62,386.87 1539.64,397.6 1569.29,409.18 1555.73,419.34 1729.66,487.95 1743.5,476.94 1785.29,491.34 1773.99,500.09 1846.84,530.3 1878.46,507.43 1879.87,497.55 1844.3,485.41 1853.61,479.48 1854.18,471.58 1847.4,467.9 1889.76,439.1 1900.48,399.86 1862.93,386.02 1865.19,376.42 1784.16,348.47 1790.65,324.19 1757.61,313.46 1743.21,321.93 1740.67,334.92 1667.83,309.79 1654.56,317.98 1624.06,306.96 1573.24,331.81 1572.96,333.79 1535.4,352.7 1535.4,355.25',
  'hotel':'1679.89,70.48 1682.15,61.07 1504.46,20.41 1406.2,50.53 1380.6,233.68 1372.69,237.63 1353.49,229.73 1340.06,235.01 1335.42,275.66 1345.21,280.55 1343.7,303.52 1481.49,357.35 1632.46,280.93 1654.29,184.17 1667.47,177.02 1689.3,73.49'}},
 m:{W:800,H:631,at:{'1.1':[126,184],'1.2':[298,168],'1.3':[484,150],'2':[104,276],'4':[352,276],'5':[698,232],'hotel':[626,122],'x':[546,322]},p:{
  'x':'475.4,343.6 482.6,329.2 484.6,320.0 494.4,312.1 506.2,308.8 520.7,301.0 533.8,291.8 554.8,281.3 567.9,278.2 593.5,276.9 599.4,284.5 609.9,297.7 619.8,309.5 619.1,316.7 609.9,319.3 567.9,325.2 515.4,335.1 480.0,343.6',
  '4':'417.95,184.07 365.09,202.35 365.34,213.47 287.28,241.14 273.94,233.23 203.3,257.44 210.46,301.41 200.82,305.36 212.6,314.78 214.4,338.36 228.36,349.26 246.28,341.73 266.29,357.73 266.29,364.4 256.86,369.01 255,369.93 283.82,392.56 508.61,282.39 513.79,222.12',
  '2':'266.29,357.73 246.28,341.73 228.36,349.26 215.15,338.63 212.6,314.78 200.82,305.36 198.4,306.56 197.61,304.37 187.98,297.21 186.25,281.65 116.84,231.75 11.36,264.6 36.31,355.75 95.35,422.94 112.89,414.54 122.03,424.17 156.61,408.36 174.64,427.63 243.81,393.79 241.58,376.5 266.29,364.4',
  '1.2':'321.12,128.99 220.59,155.67 228.56,229.12 251.22,241.14 274.93,233.23 288.52,241.14 365.09,213.22 365.09,202.35 373.49,199.88 373.49,149.25',
  '1.3':'549.61,141.5 490.82,123.06 412.44,146.45 411.25,186.39 417.95,184.07 513.79,222.12 513.65,223.84 546.81,210.01 548.46,200.29 543.19,197.83',
  '1.1':'251.22,241.14 222.81,226.07 204.28,231.75 197.61,182.1 133.89,146.77 51.38,166.78 70.2,246.28 116.84,231.75 186.25,281.65 187.98,297.21 198.09,305.68 210.46,300.92 204.53,257.44',
  '5':'639.93,236.71 638.94,243.63 633.38,246.47 632.52,251.16 645.49,256.23 639.56,260.67 715.64,290.69 721.69,285.87 739.97,292.17 735.03,296 766.9,309.21 780.73,299.21 781.35,294.89 765.78,289.58 769.86,286.98 770.11,283.52 767.14,281.92 785.67,269.32 790.36,252.15 773.94,246.1 774.92,241.9 739.48,229.67 742.32,219.05 727.87,214.36 721.57,218.06 720.46,223.75 688.59,212.75 682.79,216.33 669.45,211.52 647.22,222.39 647.09,223.25 630.67,231.53 630.67,232.64',
  'hotel':'693.87,108.08 694.86,103.96 617.13,86.17 574.15,99.35 562.95,179.46 559.49,181.19 551.09,177.74 545.22,180.05 543.19,197.83 547.47,199.97 546.81,210.01 607.08,233.56 673.12,200.13 682.67,157.81 688.44,154.68 697.99,109.39'}}};
