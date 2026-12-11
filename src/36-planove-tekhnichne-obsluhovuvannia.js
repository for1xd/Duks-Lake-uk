// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Планове технічне обслуговування

/* ---------- Планове технічне обслуговування ---------- */
const PM_CAT=[
 {id:'door',n:'Двері',d:'замки, доводчики, автоматичні двері, ворота',c:'#B0742A',ic:'<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="14.5" cy="12" r=".9" fill="currentColor"/>'},
 {id:'lift',n:'Ліфти',d:'ліфти, підйомники, ескалатори',c:'#5B6CD9',ic:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18"/><path d="m8 9 1.5-2L11 9M13 15l1.5 2 1.5-2"/>'},
 {id:'hvac',n:'Кондиціо­нування',d:'кондиціонери, чилери, фанкойли, опалення',c:'#2BA3C9',ic:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2"/>'},
 {id:'energy',n:'Енергетика',d:'щитові, генератори, ДБЖ, котельня',c:'#D9692B',ic:'<rect x="3" y="7" width="15" height="10" rx="2"/><path d="M21 10v4"/><path d="m10 9-2 3h3l-2 3"/>'},
 {id:'water',n:'Водопостачання та водовідведення',d:'насоси, бойлери, фільтри, каналізація',c:'#2E86DE',ic:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'},
 {id:'vent',n:'Вентиляція',d:'припливна й витяжна, фільтри, димовидалення',c:'#3FA796',ic:'<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h8"/>'},
 {id:'fire',n:'Пожежна безпека',d:'сигналізація, спринклери, вогнегасники',c:'#E0452B',ic:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-4 2.5-5.2.2 1.8 1 2.7 2 3.2C11 9 11 6 12 3z"/>'},
 {id:'acs',n:'Контроль доступу та СКД',d:'турнікети, зчитувачі, домофони, відео',c:'#4B6584',ic:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6"/><circle cx="12" cy="14" r="3"/><path d="M12 13v1.5"/>'},
 {id:'tech',n:'Техніка УК',d:'прибиральна техніка, авто, інструмент',c:'#8E6BBF',ic:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'},
 {id:'other',n:'Інше',d:'усе, що не підходить під інші системи',c:'#7F8C8D',ic:'<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>'}];
const PM_REM=[10,5,3,0];
const PM_PER=[[1,'Щомісяця'],[3,'Щокварталу'],[6,'Раз на пів року'],[12,'Щороку'],[0,'Інша / разово']];
const PM_BLD=['1.1','1.2','1.3','2','3','4','Паркінг','Територія'];
/* Доступ: директор, менеджери (вкл. старшого), головний інженер; Dev — для підтримки */
function pmCan(){return hasAny(['director','manager','senior','engineer','dev']);}
function pmCat(id){return PM_CAT.find(c=>c.id===id)||PM_CAT[PM_CAT.length-1];}
function pmCN(id){return pmCat(id).n.replace(/­/g,'');}
function pmPerN(p){const f=PM_PER.find(x=>x[0]===+p);return f&&f[0]?f[1]:'';}
function pmDays(s){if(!s)return null;return Math.round((parseYmd(s)-parseYmd(ymd(new Date())))/864e5);}
function pmFull(s){return s?dm(s)+'.'+s.slice(0,4):'—';}
function pmAddM(s,n){const d=parseYmd(s);const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return ymd(d);}
function pmLast(x){const h=x.hist||[];return h.length?h[h.length-1]:null;}
function pmStatus(x){const d=pmDays(x.next);if(d==null)return ['без дати','muted','#7f8c8d','без дати'];
  const dd=Math.abs(d)+' '+plural(Math.abs(d),'день','дні','днів');
  if(d<0)return ['прострочено на '+dd,'law','#d03b3b','прострочено'];
  if(d===0)return ['сьогодні','law','#d03b3b','сьогодні'];
  if(d<=3)return ['через '+dd,'warn','#ec835a','незабаром'];
  if(d<=10)return ['через '+dd,'warn','#eda100','незабаром'];
  return ['через '+dd,'ok','#1baf7a','за графіком'];}
function pmUrgent(){return (S.pm||[]).filter(x=>{const d=pmDays(x.next);return d!=null&&d<=3;});}
function pmSoon(){return (S.pm||[]).filter(x=>{const d=pmDays(x.next);return d!=null&&d<=10;});}
function pmMine(sid){return (S.pm||[]).filter(x=>x.resp===sid&&x.next).sort((a,b)=>a.next.localeCompare(b.next));}
function pmWhere(x){return [x.bld?(/^\d/.test(x.bld)?'Буд. '+x.bld:x.bld):'',x.place].filter(Boolean).join(' · ');}
function pmCard(x){const c=pmCat(x.cat);const st=pmStatus(x);const l=pmLast(x);const r=x.resp&&staffById(x.resp);
  return el('button',{type:'button',class:'sos-c pm-c',style:'--sc:'+st[2]+';--cc:'+c.c,onclick:()=>pmDetail(x.id)},
    el('span',{class:'sos-ci'},svg(c.ic)),
    el('span',{class:'sos-cm'},el('b',{text:x.title}),el('small',{text:[pmCN(x.cat),pmWhere(x),x.org].filter(Boolean).join(' · ')}),
      el('span',{class:'sos-ct'},el('span',{class:'pill t-'+st[1]},el('i'),x.next?'Наступне '+dm(x.next)+' · '+st[0]:'Наступне не призначено'),
        l?el('span',{class:'pm-res '+(l.ok===false?'bad':'good'),text:(l.ok===false?'✕ неуспішно ':'✓ ')+dm(l.date)}):null)),
    el('span',{class:'pm-cr'},r?avatar(r):el('span',{class:'pm-noav',text:'?'}),
      el('span',{class:'pm-crt'},el('b',{text:r?r.name:'Без відповідального'}),el('small',{},pmPerN(x.per)?el('span',{text:pmPerN(x.per)+' · '}):null,el('span',{class:'pm-st',style:'color:'+st[2],text:st[3]})))));}
function pmFiltered(){const L=(S.pm||[]).slice().sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999'));const f=S.pmF||'all';
  return L.filter(x=>(!S.pmCat||x.cat===S.pmCat)&&(!S.pmB||x.bld===S.pmB)&&(!S.pmR||x.resp===S.pmR)&&
    (f==='all'||(f==='soon'?(pmDays(x.next)!=null&&pmDays(x.next)<=10):f==='fail'?(pmLast(x)||{}).ok===false:true)));}
function pmFilters(){const L=S.pm||[];const resp=[...new Set(L.map(x=>x.resp).filter(Boolean))].map(staffById).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name));
  const blds=PM_BLD.filter(b=>L.some(x=>x.bld===b)||b===S.pmB);
  const mk=(id,lbl,cur,opts,set)=>{const s=el('select',{id,'aria-label':lbl},el('option',{value:'',text:lbl}),opts.map(([v,t])=>el('option',{value:v,text:t})));s.value=cur||'';s.addEventListener('change',()=>{set(s.value);render();});return s;};
  const any=S.pmCat||S.pmB||S.pmR;
  return el('div',{class:'pm-flt'},
    mk('pmFB','Усі будинки',S.pmB,blds.map(b=>[b,/^\d/.test(b)?'Будинок '+b:b]),v=>S.pmB=v),
    mk('pmFC','Усі системи',S.pmCat,PM_CAT.map(c=>[c.id,pmCN(c.id)]),v=>S.pmCat=v),
    mk('pmFR','Усі відповідальні',S.pmR,resp.map(s=>[s.id,s.name]),v=>S.pmR=v),
    any?el('button',{class:'btn ghost sm',type:'button',onclick:()=>{S.pmCat='';S.pmB='';S.pmR='';render();}},'✕ Скинути'):null);}
const PM_PLUS='<path d="M12 5v14M5 12h14"/>';
/* перемикач вкладок: спершу ковзає «бігунок» в наявному DOM, потім перемальовуємо */
function pmTab(k,i,e){if((S.pmView==='eq'?'eq':'plan')===k)return;const t=e.currentTarget.parentNode;t.style.setProperty('--i',i);
  t.querySelectorAll('.pm-tab').forEach((b,j)=>b.setAttribute('aria-selected',String(j===i)));S.pmView=k;S._pmDir=i?1:-1;S._pmAnim=1;
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>{render();S._pmAnim=0;},rm?0:190);}
function pmQB(){return el('div',{class:'pm-qb'},el('span',{class:'muted small',text:'Записати ТО для:'}),
  PM_BLD.map(b=>el('button',{type:'button',class:'pm-qbb',onclick:()=>pmEdit(null,null,{bld:b})},el('b',{text:b}),EQ_BN[b]?el('small',{text:EQ_BN[b]}):null)));}
function viewPm(){if(!pmCan())return [el('div',{class:'card empty'},el('p',{class:'muted',text:'Розділ доступний директору, менеджерам і головному інженеру.'}))];
  const L=(S.pm||[]).slice();const out=[];const pv=S.pmView==='eq'?'eq':'plan';
  if(S._pmSeen!==S.tab+pv){S._pmSeen=S.tab+pv;if(S._pmAnim!==1)S._pmAnim=2;}
  const A=S._pmAnim;const dir=A===1?(S._pmDir>0?' pm-in dir-r':' pm-in dir-l'):'';const ani=d=>A===2?{cls:' pm-in',st:'--d:'+d}:{cls:'',st:''};
  if(A===2)setTimeout(()=>{if(S._pmAnim===2)S._pmAnim=0;},0);
  const over=L.filter(x=>{const d=pmDays(x.next);return d!=null&&d<0;});const today=L.filter(x=>pmDays(x.next)===0);const soon=L.filter(x=>{const d=pmDays(x.next);return d!=null&&d>0&&d<=10;});
  const TABS=[['plan','Графік ТО','<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',over.length+today.length],
    ['eq','Обладнання','<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',0]];
  out.push(el('div',{class:'pm-tabs',role:'tablist','aria-label':'Розділ ТО',style:'--i:'+(pv==='eq'?1:0)},el('span',{class:'pm-tab-th','aria-hidden':'true'}),
    ...TABS.map(([k,l,ic,n],i)=>el('button',{type:'button',role:'tab',class:'pm-tab','aria-selected':String(pv===k),onclick:e=>pmTab(k,i,e)},svg(ic),el('span',{text:l}),n?el('b',{class:'pm-tab-n'+(A===2?' pm-in':''),text:String(n)}):null))));
  if(pv==='eq'){const v=eqView();if(dir&&v[0]&&v[0].classList)v.forEach((n,i)=>{if(i<3&&n.classList)n.classList.add(...dir.trim().split(' '));});out.push(...v);return out;}
  const mo=ymd(new Date()).slice(0,7);const doneMo=L.reduce((a,x)=>a+(x.hist||[]).filter(h=>(h.date||'').slice(0,7)===mo).length,0);
  const fails=L.filter(x=>{const l=pmLast(x);return l&&l.ok===false;});const sel=S.pmCat||'';
  const h0=ani(0);
  out.push(el('section',{class:'sos-hero pm-hero'+(over.length||today.length?' alarm':'')+dir+h0.cls,style:h0.st},el('div',{class:'sos-hl'},el('span',{class:'eyebrow',text:'Планове ТО'}),
      el('h2',{text:over.length?over.length+' '+plural(over.length,'прострочене ТО','прострочені ТО','прострочених ТО'):today.length?today.length+' ТО на сьогодні':soon.length?soon.length+' ТО найближчі 10 днів':L.length?'Графік ТО під контролем':'Запишіть перше ТО'}),
      el('p',{text:'Провели обслуговування? Натисніть «Записати ТО», оберіть будинок і обладнання — решта заповниться сама.'}),
      el('small',{class:'pm-hsub',text:'Нагадування прийде за 10, 5, 3 дні та в день ТО.'})),
    el('div',{class:'pm-hb'},el('button',{class:'btn sos-new',type:'button',onclick:()=>pmEdit(null,sel||null)},svg(PM_PLUS),el('span',{text:'Записати ТО'})),
      el('button',{class:'btn pm-rep',type:'button','aria-label':'Звіт по ТО',onclick:()=>pmReport()},svg('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>'),el('span',{text:'Звіт по ТО'})))));
  const q0=ani(1);const qb=pmQB();if(dir)qb.classList.add(...dir.trim().split(' '));if(q0.cls){qb.classList.add('pm-in');qb.style.cssText=q0.st;}out.push(qb);
  if(L.length){const k0=ani(1);out.push(el('div',{class:'dz-kpi sos-kpi'+k0.cls,style:k0.st},
    el('div',{class:'card dz-k'},el('span',{class:'muted small',text:'Прострочено'}),el('b',{class:over.length?'crit':'',text:String(over.length)}),el('small',{class:'muted',text:'дата ТО вже минула'})),
    el('div',{class:'card dz-k'},el('span',{class:'muted small',text:'Найближчі 10 днів'}),el('b',{text:String(today.length+soon.length)}),el('small',{class:'muted',text:today.length?today.length+' сьогодні':'включно з сьогодні'})),
    el('div',{class:'card dz-k'},el('span',{class:'muted small',text:'Проведено цього місяця'}),el('b',{text:String(doneMo)}),el('small',{class:'muted',text:'записів про ТО'})),
    el('div',{class:'card dz-k'},el('span',{class:'muted small',text:'Останнє ТО неуспішне'}),el('b',{class:fails.length?'crit':'',text:String(fails.length)}),el('small',{class:'muted',text:'потребують повторного ТО'}))));}
  out.push(el('div',{class:'pm-sh'},el('h2',{text:'Системи'}),el('small',{class:'muted',text:'Натисніть плитку, щоб побачити графік. Кнопка «+» — записати ТО.'})));
  out.push(el('div',{class:'sos-grid'},PM_CAT.map((c,i)=>{const its=L.filter(x=>x.cat===c.id).sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999'));const u=its.filter(x=>{const d=pmDays(x.next);return d!=null&&d<=3;}).length;const nx=its.find(x=>x.next);
    const cr=its.some(x=>{const d=pmDays(x.next);return d!=null&&d<0;});const t0=ani(Math.min(i+2,10));
    return el('div',{class:'sos-t pm-t'+(sel===c.id?' on':'')+(cr?' cr':'')+(its.length?'':' pm-none')+t0.cls,style:'--cc:'+c.c+(t0.st?';'+t0.st:'')},
      el('button',{type:'button',class:'sos-tm','aria-pressed':String(sel===c.id),onclick:()=>{S.pmCat=sel===c.id?'':c.id;render();setTimeout(()=>{const t=document.querySelector('.sos-list-h');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});},50);}},
        el('span',{class:'sos-ti'},svg(c.ic)),u?el('span',{class:'sos-tb',text:String(u)}):null,el('b',{text:c.n}),el('small',{text:c.d}),
        el('em',{text:its.length?its.length+' '+plural(its.length,'об’єкт','об’єкти','об’єктів')+(nx?' · наступне '+dm(nx.next):''):'Записів ще немає'})),
      el('button',{type:'button',class:'sos-tadd','aria-label':'Записати ТО: '+pmCN(c.id),onclick:()=>pmEdit(null,c.id)},svg(PM_PLUS),el('span',{text:'Записати ТО'})));})));
  const f=S.pmF||'all';const vis=pmFiltered();
  out.push(el('div',{class:'row between sos-list-h'},el('h2',{text:'Графік обслуговування'}),
    el('div',{class:'sg sm'},[['all','Усі'],['soon','≤ 10 днів'],['fail','Неуспішні']].map(([k,l])=>el('button',{type:'button','aria-pressed':String(f===k),onclick:()=>{S.pmF=k;render();}},l)))));
  if(L.length)out.push(pmFilters());
  out.push(vis.length?el('div',{class:'sos-list'},vis.map((x,i)=>{const n=pmCard(x);const a=ani(Math.min(i,8)+4);if(a.cls){n.classList.add('pm-in');n.style.setProperty('--d',String(Math.min(i,8)+4));}return n;}))
    :L.length?el('div',{class:'card empty'},el('p',{class:'muted',text:'За цими фільтрами нічого не знайдено.'}))
    :el('div',{class:'card pm-empty'},el('span',{class:'sos-ti big',style:'--cc:var(--accent)'},svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>')),
      el('b',{text:'ТО ще не записано'}),el('p',{class:'muted',text:'Оберіть будинок і обладнання — система, назва, місце й підрядник заповняться самі.'}),
      el('button',{class:'btn',type:'button',onclick:()=>pmEdit(null,sel||null)},'+ Записати ТО')));
  out.push(el('button',{class:'btn pm-fab'+(A===2?' pm-in':''),type:'button',onclick:()=>pmEdit(null,sel||null)},svg(PM_PLUS),el('span',{text:'Записати ТО'})));
  return out;}
