// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік електроенергії: дані, зв’язок із ДЗ, потужність, перевірки

/* ---------- Облік електроенергії: дані, зв’язок із ДЗ, потужність, перевірки ---------- */
/* База: ePeriods/<YYYY-MM> — чинна версія місяця; eImports/<YYYY-MM>_v<n> — усі версії (вантажаться лише в історії);
   eSet/tenants (перейменування, ручне зіставлення з ДЗ, нотатки, вибув), eSet/power (приміщення й кВт з датами дії), eSet/checks (позначки «перевірено»).
   Підписка — лише коли відкрито «Облік», щоб не сповільнювати старт. */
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
/* лічильники, де попередній показник місяця Q не дорівнює поточному з місяця P */
function pwCont(P,Q){const A=pwKeys(P.rows,pwRes),L=[];pwKeys(Q.rows,pwRes).forEach((r,k)=>{const z=A.get(k);if(z&&z.h!=null&&r.k!=null&&Math.abs(z.h-r.k)>0.005)L.push([k,r,z]);});return L;}
