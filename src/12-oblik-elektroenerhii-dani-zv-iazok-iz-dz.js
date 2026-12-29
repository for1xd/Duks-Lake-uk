// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: дані, зв’язок із ДЗ, потужність, перевірки

/* ---------- Облік електроенергії: дані, зв’язок із ДЗ, потужність, перевірки ---------- */
/* База: ePeriods/<YYYY-MM> — чинна версія місяця; eImports/<YYYY-MM>_v<n> — усі версії (вантажаться лише в історії);
   eSet/tenants (перейменування, ручне зіставлення з ДЗ, нотатки, вибув), eSet/power (приміщення й кВт з датами дії), eSet/checks (позначки «перевірено»).
   Підписка — лише коли відкрито «Облік», щоб не сповільнювати старт. */
function pwLoad(){if(S.ePl||!S.db)return;S.ePl=true;S.eErr=false;const bad=e=>{S.eErr=true;fail(e);rr();};const rr=()=>{if(S.tab==='uk')render();};
  S.db.collection('ePeriods').onSnapshot(q=>{S.eP={};q.docs.forEach(d=>{S.eP[d.id]=d.data()||{};});S.eLoaded=!!S.eS;rr();},bad);
  S.db.collection('eSet').onSnapshot(q=>{S.eS={};q.docs.forEach(d=>{S.eS[d.id]=d.data()||{};});S.eLoaded=!!S.eP;rr();},bad);}
const pwK=v=>pwN(v,v!=null&&Math.abs(v)>=1000?0:2);
const pwKwt=v=>v==null?'—':pwN(v,2)+' кВт';
function pwPers(){return Object.keys(S.eP||{}).filter(k=>S.eP[k].rows).sort();}
function pwCurPer(){if(S.pwPer)return S.pwPer;const now=billingPeriod(bpToday(),'power'),ps=pwPers();return ps.includes(now)||!ps.length?now:ps[ps.length-1];}
function pwHash(s){let h=5381;s=String(s);for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return 'k'+h.toString(36)+s.length.toString(36);}
/* резиденти: рішення людей (не затираються імпортом) */
function pwEnt(){return Object.values(((S.eS||{}).tenants||{}).m||{}).filter(Boolean);}
function pwE(c){return pwEnt().find(t=>t.c===c)||null;}
function pwRes(c){const k=pwLc(c);const t=pwEnt().find(t=>(t.al||[]).some(a=>pwLc(a)===k));return t?t.c:c;}
/* запис у спільний документ eSet/<id>: чи він існує, питаємо базу, а не екран, інакше set стер би чужі рішення.
   shortcut: двоє, що створюють документ уперше в ту саму мить, — виграє останній; якщо трапиться, брати acquire */
async function pwSet(id,data){const d=JSON.parse(JSON.stringify({...data,at:Date.now(),by:S.myId||''})),ref=S.db.doc('eSet/'+id);const sn=await ref.get();return sn.exists?ref.update(d):ref.set(d);}
function pwSaveE(c,d){return pwSet('tenants',{m:{[pwHash(pwLc(c))]:{c,...d}}});}
/* ДЗ «Комунальні»: рахунок за електроенергію місяця M виставляють у місяці M+1 */
function pwDzPer(per){const n=perShift(per,1);const ps=dzPers().filter(p=>S.dz[p+'_util']);return ps.includes(n)?n:ps.filter(p=>p<=n).pop()||null;}
function pwDzKey(r){return [pwLc(r.tenant),pwLc(r.bld),pwLc(r.room)].join('|');}
function pwDzFind(t,rows){const e=pwE(t.c);if(e&&Array.isArray(e.dz))return e.dz.map(k=>{const [n,b,m]=k.split('|');return rows.find(r=>pwDzKey(r)===k)||(n?rows.find(r=>pwLc(r.tenant)===n&&pwLc(r.bld)===b):rows.find(r=>pwLc(r.bld)===b&&pwLc(r.room)===m));}).filter(Boolean);
  for(const nm of [t.c,...((e&&e.al)||[])]){const out=[];pwTx(nm).split(/\s\+\s/).forEach(p=>{const m=p.match(/\s*\(прим\.\s*([\d.]+)\/([^)]+)\)$/i);const n=pwLc(m?p.slice(0,m.index):p);let L=rows.filter(r=>r.tenant&&pwLc(r.tenant)===n);if(m)L=L.filter(r=>r.bld===m[1]&&pwLc(r.room)===pwLc(m[2]));if(L.length>1){const q=L.filter(r=>t.x.includes(r.bld));if(q.length)L=q;}L.forEach(r=>{if(!out.includes(r))out.push(r);});});if(out.length)return out;}
  const v=rows.filter(r=>!pwTx(r.tenant)&&t.x.includes(r.bld)&&t.e.includes(pwTx(r.room)));return v.length===1?v:[];}
const PW_PAY={ok:['Сплачено','ok'],part:['Сплачено частково','warn','Частково'],no:['Не сплачено','law'],none:['Рахунок не виставлявся','mute','Без рахунку'],abs:['Немає в ДЗ','mute']};
function pwPay(rs){if(!rs.length)return 'abs';const a=rs.map(r=>{const s=r.status||'';if(/част/i.test(s))return 'part';if(/^сплач/i.test(s))return 'ok';if(/не виставл/i.test(s))return 'none';if(s)return 'no';return dzCalc(r).debt>0.004?'no':+r.charge?'ok':'none';});return ['no','part','ok','none'].find(k=>a.includes(k));}
function pwPill(k,sh){const x=PW_PAY[k];return el('span',{class:'pill pw-pill t-'+x[1],title:'Комунальні: '+x[0].toLowerCase()},el('i'),sh&&x[2]||x[0]);}
/* договірна потужність: значення, чинне в місяці per (h — історія з датою дії from) */
const pwHs=r=>((r&&r.h)||[]).slice().sort((a,b)=>a.from<b.from?-1:a.from>b.from?1:(a.at||0)-(b.at||0));
function pwPrem(per){return Object.entries(((S.eS||{}).power||{}).rows||{}).filter(([,r])=>r&&!r.del).map(([id,r])=>{const h=pwHs(r);return {id,...r,t:[...new Set((r.t||[]).map(pwRes))],h,v:h.filter(z=>z.from<=per).pop()||h[0]||{}};}).sort((a,b)=>String(a.x).localeCompare(String(b.x),'uk',{numeric:true})||String(a.e||'').localeCompare(String(b.e||''),'uk',{numeric:true}));}
function pwPow(c,prem){const L=prem.filter(p=>p.t.includes(c));if(!L.length)return null;const K=L.filter(p=>p.v.kw!=null);return {L,kw:K.length?pwR(K.reduce((s,p)=>s+p.v.kw,0),4):null,shared:/\s\+\s/.test(c)||L.some(p=>p.t.length>1)};}
function pwThr(){const t=((S.eS||{}).power||{}).thr||{};return {near:+t.near||70,over:+t.over||100};}
const PW_USE={over:['перевищує договірну потужність','law'],near:['близько до межі','warn'],ok:['у межах договору','ok'],nokw:['немає договірної потужності','mute'],off:['не споживає','mute'],na:['немає дат показників','mute']};
/* усе про місяць: розрахунок + ДЗ + потужність + попередження; рахується один раз на зміну даних */
function pwData(per,P0){const P=P0||(S.eP||{})[per];if(!P||!P.rows)return null;const M=S.pwMemo;if(!P0&&M&&M.per===per&&M.P===P&&M.dz===S.dz&&M.s===S.eS&&M.e===S.eP)return M.D;
  const C=pwCalc(P,pwRes);const D={per,P,C,dzPer:pwDzPer(per),prem:pwPrem(per)};const rows=D.dzPer?dzRows(D.dzPer,'util'):[];const used=new Set();const thr=pwThr();
  C.T.forEach(t=>{t.dz=t.other?[]:pwDzFind(t,rows);t.dz.forEach(r=>used.add(r.id));t.pay=t.other?null:pwPay(t.dz);t.pow=pwPow(t.c,D.prem);t.lim=t.pow?t.pow.kw:null;t.pct=t.lim&&t.kw!=null?t.kw/t.lim*100:null;
    t.use=!t.on?'off':t.lim==null?'nokw':t.kw==null?'na':t.lim===0||t.pct>thr.over?'over':t.pct>=thr.near?'near':'ok';});
  D.orph=rows.filter(r=>r.tenant&&!used.has(r.id));const pp=pwPers().filter(k=>k<per).pop();D.pp=pp&&perShift(pp,1)===per?pp:null;D.W=pwWarn(D);D.open=D.W.filter(w=>!w.done&&PW_SEV[w.k]);
  if(!P0)S.pwMemo={per,P,dz:S.dz,s:S.eS,e:S.eP,D};return D;}
/* групи «Якість даних»: [ключ, назва, пояснення, важливість] */
const PW_WK=[['type','Рядок без типу','Файл старого формату: для рядка не вдалося визначити тип. Він не входить у суми.',2],['sum','Підсумок не сходиться','Рядок «Підсумок» у таблиці відрізняється від перерахунку застосунку більш як на 1 кВт·год.',2],['calc','Споживання не дорівнює різниці показників','Застосунок бере число з таблиці, але різниця показників × коефіцієнт дає інше.',2],['neg','Поточний показник менший за попередній','Від’ємне споживання не рахуємо. Перевірте показник або заміну лічильника.',2],['cont','Показник не збігається з минулим місяцем','Попередній показник має дорівнювати поточному з минулого місяця.',2],
  ['pwover','Перевищує договірну потужність','Середнє навантаження за місяць більше за потужність у договорі. Перевірте договір або облік.',2],['dzno','Є в обліку, немає в ДЗ «Комунальні»','Статус оплати показати неможливо. Оберіть рядок ДЗ вручну або уточніть назву.',2],['dzpay','Комунальні сплачено, електроенергії в обліку немає','Резидент платить, але в таблиці енергетика його немає.',2],['bill','Споживає, але рахунок не виставлявся','Є споживання, а в ДЗ стоїть «Рахунок ще не виставлявся».',2],['kvar','Реактивна енергія без орендаря','Стоїть на рядку підсумку, тому нікому не виставлена.',2],
  ['bal','Орендарі споживають більше, ніж показав ввід','Ввід або перелік орендарів обліковано не повністю.',1],['non','Є показники, а споживання не пораховано','Лічильник записано, але в колонці споживання порожньо.',1],['dup','Повторюється серійний номер','Лічильники розрізняємо за резидентом і щитом; номер варто уточнити.',1],['ser','Серійний номер відсутній або з текстом','Без номера заміну лічильника не відстежити.',1],['zero','Попередній показник 0','Уся величина показника пішла як споживання за місяць.',1],['txt','Текст замість числа','У клітинці показника або коефіцієнта стоїть текст.',1],
  ['pwdb','Потужність: оберіть резидента вручну','Назви не збігаються, тому автоматично не зіставлено.',1],['room','Різні номери приміщень','У файлі потужностей і в ДЗ номер різний. ДЗ не змінюємо.',1],['nopw','Споживає, а договірної потужності немає','У файлі потужностей немає даних для цього резидента.',0],['pwset','Підтвердьте зіставлення потужності','Приміщення з файлу потужностей уже враховано в розрахунку, але зв’язок ще не підтвердила людина.',0],['pwfree','Є договірна потужність, обліку електроенергії немає','Приміщення є у файлі потужностей, але в таблиці енергетика його немає.',0],['note','Примітки енергетика «уточнити»','Записи з колонки приміток таблиці.',0]];
/* лічильники, де попередній показник місяця Q не дорівнює поточному з місяця P */
function pwCont(P,Q){const A=pwKeys(P.rows,pwRes),L=[];pwKeys(Q.rows,pwRes).forEach((r,k)=>{const z=A.get(k);if(z&&z.h!=null&&r.k!=null&&Math.abs(z.h-r.k)>0.005)L.push([k,r,z]);});return L;}
/* позначка «перевірено» діє на місяць; ці групи — про сам лічильник чи приміщення, тож на всі місяці */
const PW_ALL=['ser','dup','pwdb','room','nopw','pwset','pwfree','note'];
const PW_SEV=Object.fromEntries(PW_WK.map(x=>[x[0],x[3]]));
function pwWarn(D){const {P,C,per}=D;const R=P.rows,W=[];const chk=((S.eS||{}).checks||{}).m||{};const add=(k,id,v,t,d,x)=>{const h=pwHash((PW_ALL.includes(k)?'':per+'|')+k+'|'+id);const q=chk[h];W.push({k,h,v:String(v),t,d,...x,done:!!(q&&q.v===String(v)),dn:q});};
  const who=r=>(r.c?pwRes(r.c):r.b||'')||pwTypeName(r.t);const wh=r=>[r.x&&(/^\d/.test(r.x)?'буд. '+r.x:r.x),r.y,r.b,r.f&&'№ '+r.f].filter(Boolean).join(' · ');const K=pwKeys(R,pwRes),rk=new Map();K.forEach((r,k)=>rk.set(r,k));const mt=r=>['ten','part','shared','est'].includes(r.t);
  C.sums.filter(z=>z.bad).forEach(z=>add('sum',z.b,z.d,z.b,'у таблиці '+pwN(z.f)+', пораховано '+pwN(z.v)+' (різниця '+pwN(z.d)+' кВт·год)'));
  R.forEach(r=>{if(r.t==='sum'||r.t==='head')return;const id=rk.get(r)||r.i,c=r.c&&['ten','part','est','ctrl'].includes(r.t)?pwRes(r.c):null;const X={c};
    if(!r.t)add('type',id,r.i,who(r),'рядок '+r.i+(r.n!=null?' · '+pwN(r.n)+' кВт·год':''),X);
    const own=pwOwn(r,R);if(r.n!=null&&own!=null&&Math.abs(own-r.n)>1)add('calc',id,r.n+'/'+own,who(r),'у таблиці '+pwN(r.n)+', за показниками '+pwN(own)+' кВт·год · '+wh(r),X);
    if(r.h!=null&&r.k!=null&&r.h<r.k)add('neg',id,r.h+'<'+r.k,who(r),'поточний '+pwN(r.h)+', попередній '+pwN(r.k)+' · '+wh(r),X);
    if(r.n==null&&['input','common','shared','part'].includes(r.t)&&r.h!=null&&r.k!=null&&r.h!==r.k)add('non',id,r.h-r.k,who(r),'різниця показників '+pwN(r.h-r.k)+' · '+wh(r),X);
    if(mt(r)&&r.k===0&&r.h>0)add('zero',id,r.h,who(r),'показник '+pwN(r.h)+' · '+wh(r),X);
    if(r.bad)add('txt',id,JSON.stringify(r.bad),who(r),Object.entries(r.bad).map(([k,v])=>({g:'коефіцієнт',h:'поточний 1.8.0',hr:'поточний 3.8.0',hg:'поточний 4.8.0',k:'попередній 1.8.0',kr:'попередній 3.8.0',kg:'попередній 4.8.0'}[k]||'число')+': «'+v+'»').join(', ')+' · '+wh(r),X);
    if((r.t==='ten'||r.t==='part')&&!r.f&&r.h!=null)add('ser',id,'-',who(r),'номера немає · '+wh(r),X);else if(r.f&&/[()?а-яіїє]/i.test(r.f))add('ser',id,r.f,who(r),'у номері текст: «'+r.f+'»',X);
    if(/уточнит|перевірит|не коефіц/i.test(r.a||'')&&!/однаковий серійний|попередній показник 0/i.test(r.a))add('note',id,r.a,who(r),r.a,X);});
  if(K.dup)K.dup.forEach(s=>{const L=R.filter(r=>pwSn(r.f)===s&&!['sum','head'].includes(r.t));add('dup',s,L.length,'№ '+s,[...new Set(L.map(r=>who(r)+(r.b&&r.c?' ('+r.b+')':'')))].join(' · '));});
  const by=t=>t.kids.forEach(b=>b.kids.forEach(y=>{if(y.inp!=null&&y.net>y.inp+1)add('bal',t.name+y.name,Math.round(y.net-y.inp),y.name,'ввід '+pwN(y.inp,0)+', орендарі '+pwN(y.net,0)+' → на '+pwN(y.net-y.inp,0)+' кВт·год більше');}));C.tree.forEach(by);
  if(Math.abs(C.kvarFree)>0.5)add('kvar','x',C.kvarFree,pwN(C.kvarFree)+' кВАр·год',C.kvarRow?'у таблиці стоїть на рядку «'+C.kvarRow.b+'»':'різниця між загальною і виставленою');
  if(D.pp)pwCont(S.eP[D.pp],P).forEach(([k,r,z])=>add('cont',k,z.h+'/'+r.k,who(r),'було '+pwN(z.h)+', у файлі '+pwN(r.k)+' · '+wh(r),{c:r.c?pwRes(r.c):null}));
  C.T.filter(t=>!t.other).forEach(t=>{const X={c:t.c},s=[t.x.map(x=>/^\d/.test(x)?'буд. '+x:x).join(', '),t.e.length&&'прим. '+t.e.join(', ')].filter(Boolean).join(' · ');
    if(t.pay==='abs'&&D.dzPer)add('dzno',t.c,'-',t.c,s,X);if(t.on&&t.pay==='none')add('bill',t.c,'-',t.c,pwK(t.net)+' кВт·год · '+s,X);
    if(t.use==='over')add('pwover',t.c,Math.round(t.pct),t.c,'середнє '+pwKwt(t.kw)+' з '+pwKwt(t.lim)+' за договором'+(t.pct!=null?' · '+pwN(t.pct,1)+'%':''),X);
    if(t.use==='nokw'&&D.prem.length)add('nopw',t.c,'-',t.c,'середнє навантаження '+pwKwt(t.kw)+' · '+s,X);
    if(t.pow&&t.e.length){const have=t.e.join(',').split(/[,\s]+/).filter(Boolean);const L=t.pow.L.filter(p=>p.e);if(L.length&&!L.some(p=>have.includes(String(p.e))))add('room',t.c,L.map(p=>p.e).join()+'/'+have.join(),t.c,'у файлі потужностей '+L.map(p=>p.e).join(', ')+', у ДЗ '+have.join(', ')+' · буд. '+t.x.join(', '),X);}});
  D.orph.forEach(r=>{if(pwPay([r])==='ok'&&+r.charge)add('dzpay',r.tenant+r.bld,'-',r.tenant,'буд. '+r.bld+(r.room?' · прим. '+r.room:''));});
  D.prem.forEach(p=>{const s=[(/^\d/.test(p.x)?'буд. ':'')+p.x,p.e&&'прим. '+p.e,pwKwt(p.v.kw)].filter(Boolean).join(' · ');if(p.t.length){if(!p.ok)add('pwset',p.id,p.t.join(),p.nm+' → '+p.t.join(', '),s,{p:p.id});}else if(p.db)add('pwdb',p.id,p.v.kw,p.nm,(p.sg?'можливо, '+p.sg+' · ':'')+s,{p:p.id});else add('pwfree',p.id,p.v.kw,p.nm,s,{p:p.id});});
  const ord=Object.fromEntries(PW_WK.map((x,i)=>[x[0],i]));return W.sort((a,b)=>ord[a.k]-ord[b.k]);}
