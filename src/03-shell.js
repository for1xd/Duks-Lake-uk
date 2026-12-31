// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: shell

/* ---------- shell ---------- */
function fitTitle(){const h=document.getElementById('pageTitle');if(!h)return;h.style.removeProperty('font-size');let fs=parseFloat(getComputedStyle(h).fontSize)||24;let n=0;while(h.scrollWidth>h.clientWidth+1&&fs>13&&n<30){fs-=1;h.style.setProperty('font-size',fs+'px','important');n++;}}
addEventListener('resize',()=>requestAnimationFrame(fitTitle));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitTitle());[300,900,2000].forEach(t=>setTimeout(fitTitle,t));
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>fitTitle());

function hwDeco(){let d=document.getElementById('hwDeco');const on=document.documentElement.classList.contains('hw');
  if(!on){if(d)d.remove();const b=document.getElementById('hwBats');if(b)b.remove();return;}if(d)return;
  const web=cls=>el('span',{class:'hwd-web '+cls},artSvg(`<g fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round"><path d="M0 0L60 60M0 0L30 64M0 0L64 30M0 0L12 66M0 0L66 12"/><path d="M14 0Q16 14 0 14M28 0Q31 27 0 28M44 0Q48 44 0 44M60 0Q64 60 0 60"/></g>`,'0 0 66 66'));
  const spider=el('span',{class:'hwd-spider'},el('i',{class:'thread'}),artSvg(`<g fill="#1A1024"><ellipse cx="20" cy="22" rx="7" ry="8"/><circle cx="20" cy="12" r="4.6"/></g><g stroke="#1A1024" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M14 18 5 12 2 16M14 22 3 22 1 27M14 26 5 31 4 36M26 18l9-6 3 4M26 22h11l2 5M26 26l9 5 1 5"/></g><circle cx="18.3" cy="11.4" r="1.1" fill="#FFD166"/><circle cx="21.7" cy="11.4" r="1.1" fill="#FFD166"/>`,'0 0 40 40'));
  const bat=c=>el('span',{class:'hwd-bat '+c},svg('<path d="M12 8c-1.2-1.6-3-1.4-3.6.2-1-1.6-3.5-2-5.4-.8 1.6.7 2.4 2.3 2.2 3.8 1.3-.9 2.9-.7 3.6.5.4-1 1.4-1.4 2.2-1.2l1 1.5 1-1.5c.8-.2 1.8.2 2.2 1.2.7-1.2 2.3-1.4 3.6-.5-.2-1.5.6-3.1 2.2-3.8-1.9-1.2-4.4-.8-5.4.8C15 6.6 13.2 6.4 12 8z" fill="currentColor" stroke="none"/>'));
  d=el('div',{id:'hwDeco','aria-hidden':'true'},web('tl'),web('tr'),spider,el('span',{class:'hwd-fog'}));document.body.prepend(d);document.body.append(el('div',{id:'hwBats','aria-hidden':'true'},bat('a'),bat('b'),bat('c')));}

const MON_N=['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
function pageSubText(){const m=myStaff();const t=S.tab;const today=ymd(new Date());
  if(t==='today')return 'Огляд дня';
  if(t==='schedule')return 'Тиждень '+dm(S.weekStart)+' – '+dm(addDays(S.weekStart,6));
  if(t==='meet')return 'Облік, SOS і планове ТО · звіт у PDF';
  if(t==='pm'){const u=pmUrgent().length,s10=pmSoon().length;return u?u+' ТО потребують уваги':s10?s10+' ТО найближчі 10 днів':'Графік обслуговування систем';}
  if(t==='sos'){const o=(S.sos||[]).filter(x=>x.status!=='done').length;return o?o+' відкритих ситуацій':'Відкритих ситуацій немає';}
  if(t==='map')return 'Зони території · '+mzAll().filter(mzTaskable).length+' зон';
  if(t==='tasks'){const n=S.tasks.filter(x=>!isDone(x)).length;const k=n%10,h=n%100;return n?n+(k===1&&h!==11?' відкрита задача':(k>=2&&k<=4&&(h<12||h>14)?' відкриті задачі':' відкритих задач')):'Усі задачі виконано';}
  if(t==='chat'){if(S.room&&!WIDE2.matches)return roomMeta(S.room).desc||'';const n=sortedStaff().filter(x=>x.userId&&isOnline(x.id)).length;return myRooms().length+' чатів · '+n+' у мережі';}
  if(t==='team')return S.staff.length+' людей у колективі';
  if(t==='shift')return earns(m)?'Відмітки з фото та години':'Контроль виходу на зміни';
  if(t==='fun')return 'Міні-ігри та рейтинги';
  if(t==='uk')return S.ukSec?'Облік · '+UKS[S.ukSec].name:'Facility відділ';
  if(t==='support')return isDev()?'Запити від колективу':'Помилки й пропозиції';
  if(t==='profile')return 'Ваші дані та налаштування';
  return '';}
function onlinePop(anchor){const old=document.getElementById('onlPop');if(old){old.remove();return;}
  const all=S.staff.filter(x=>x.userId);const onl=all.filter(x=>isOnline(x.id));const off=all.filter(x=>!isOnline(x.id)).sort((a,b)=>(((S.pres[b.id]||{}).at||0)-((S.pres[a.id]||{}).at||0)));
  const row=x=>el('button',{type:'button',class:'op-r',onclick:()=>{pop.remove();openPerson(x.id);}},avatarP(x),el('span',{class:'op-t'},el('b',{text:x.name}),el('small',{class:isOnline(x.id)?'online':'',text:seenText(x.id)})),
    myStaff()&&x.id!==myStaff().id?el('span',{class:'op-dm',title:'Написати',onclick:e=>{e.stopPropagation();pop.remove();go('chat');openRoom(dmId(myStaff().id,x.id));}},svg('<path d="M4 5h16v11H9l-5 4z"/>')):null);
  const pop=el('div',{id:'onlPop',class:'onl-pop'},el('span',{class:'t-lbl',text:'У мережі · '+onl.length}),onl.length?onl.map(row):el('span',{class:'muted small',style:'padding:4px 8px',text:'Зараз нікого'}),off.length?el('span',{class:'t-lbl',text:'Не в мережі · '+off.length}):null,off.map(row));
  document.body.append(pop);const r=anchor.getBoundingClientRect();pop.style.top=(r.bottom+8)+'px';pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,r.left+r.width/2-pop.offsetWidth/2))+'px';
  setTimeout(()=>document.addEventListener('pointerdown',function h(e){if(!pop.contains(e.target)&&!anchor.contains(e.target)){pop.remove();document.removeEventListener('pointerdown',h,true);}},true),0);}
function renderHdrInfo(){const box=document.getElementById('hdrInfo');const sub=document.getElementById('pageSub');if(!box)return;
  if(sub)sub.textContent=pageSubText();
  if(!WIDE.matches||!S.db){box.replaceChildren();return;}
  const d=new Date();const tIdx=todayIdx();const thisWk=S.weekStart===mondayOf(d)&&S.week;
  const onl=sortedStaff().filter(x=>x.userId&&isOnline(x.id));
  const onShift=thisWk?sortedStaff().filter(s=>isWorking(dayValue(s.id,tIdx))).length:null;
  const myT=myStaff()?S.tasks.filter(t=>myOpen(t,myStaff())).length:0;
  box.replaceChildren(...[
    el('span',{class:'hi-chip clock'},svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),el('span',{},el('b',{text:pad(d.getHours())+':'+pad(d.getMinutes())}),' '+DS[tIdx].toLowerCase()+', '+d.getDate()+' '+MON_N[d.getMonth()])),
    el('button',{type:'button',class:'hi-chip',onclick:e=>onlinePop(e.currentTarget),title:onl.map(x=>x.name).join(', ')},el('span',{class:'hi-avs'},onl.slice(0,3).map(x=>avatar(x))),el('span',{},el('b',{text:String(onl.length)}),' у мережі')),
    onShift!=null?el('button',{type:'button',class:'hi-chip',onclick:()=>go('schedule')},svg('<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>'),el('span',{},el('b',{text:String(onShift)}),' на зміні')):null,
    el('button',{type:'button',class:'hi-chip'+(myT?' hot':''),onclick:()=>go('tasks')},svg('<path d="m4 12 4 4 12-12"/>'),el('span',{},el('b',{text:String(myT)}),' мої задачі')),
    inspCanReview()&&(inspPending()+clPending())?el('button',{type:'button',class:'hi-chip hot',onclick:()=>{if(!inspPending()){if(S.tab!=='uk')go('uk');S.fg='clean';S.ukSec=null;S.clTab='revs';S.clF={per:'all',st:'submitted'};S.clR=null;S.clW=null;render();return;}S.inspTab='feed';S.inspF={per:'all',s:'submitted'};if(S.tab!=='uk')go('uk');S.fg='insp';S.ukSec=null;S.inspR=null;S.inspW=null;render();}},svg('<path d="M9 4h6v3H9z"/><path d="M15 5.5h2a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h2"/><path d="m9 13 2 2 4-4"/>'),el('span',{},el('b',{text:String(inspPending()+clPending())}),' на перевірці')):null].filter(Boolean));}
setInterval(()=>{if(WIDE.matches)renderHdrInfo();},30000);
function render(){{const fe=document.fullscreenElement||document.webkitFullscreenElement;if(fe&&fe.classList&&fe.classList.contains('pk-3d')){S._pendRender=true;return;}}if(typeof dzTipOff==='function')dzTipOff();hwDeco();setTimeout(()=>{renderHdrInfo();tgHead();fitTitle();fancySel(document.getElementById('app'));},0);document.body.dataset.tab=S.tab;if(S.tab!=='map')document.body.classList.remove('mz-lock');setTimeout(fitPad,0);setTimeout(chatFade,0);setTimeout(chatFade,300);requestAnimationFrame(fitTitle);setTimeout(fitTitle,250);updBar();
  asBar();if(!S.db)return;
  renderTabs();renderMe();if(S.loaded&&S.loaded.staff)welcomeMaybe();
  const td=TABS.find(t=>t.id===S.tab);document.getElementById('pageTitle').textContent=(S.tab==='uk'&&S.wObjSel&&S.ukSec==='water')?((S.wObj.find(o=>o.id===S.wObjSel)||{}).name||'Об’єкт'):(S.tab==='uk'&&S.ukSec)?(WIDE.matches?UKS[S.ukSec].name:UKS[S.ukSec].short):(S.tab==='uk'&&S.fg==='arch'&&S.arB)?arTitle():(S.tab==='uk'&&S.fg)?(FG.find(g=>g.id===S.fg)||{}).name:(S.tab==='chat'&&S.room&&!WIDE2.matches)?roomMeta(S.room).name:td?tabName(td):(S.tab==='ticket'?'Запит':((staffById(S.viewSid)||{}).name||'Профіль'));
  const app=document.getElementById('app');
  if(!S.loaded.staff){return;}
  const view={uk:viewUK,fun:viewFun,shift:viewShift,today:viewToday,schedule:viewSchedule,map:mapView,sos:viewSos,pm:viewPm,meet:viewMeet,tasks:viewTasks,team:viewTeam,chat:viewChat,profile:viewProfile,person:viewPerson,support:viewSupport,ticket:viewTicket}[S.tab]();
  let arr=[].concat(view).filter(Boolean);
  if(WIDE2.matches&&['today','profile','person'].includes(S.tab)){const i=arr.findIndex(n=>n&&n.classList&&n.classList.contains('split'));
    if(i>0)arr=[el('div',{class:'cols2'},el('div',{class:'stack colA'},...arr.slice(0,i)),el('div',{class:'stack colB'},...arr.slice(i)))];}
  const ae=document.activeElement;const fk=ae&&ae.dataset&&ae.dataset.k;const fv=fk?ae.value:null;
  const fi=fk?-1:mvAll('[aria-expanded]').indexOf(ae);const mv=mvPre();app.replaceChildren(...arr);if(fi>=0){const n=mvAll('[aria-expanded]')[fi];if(n)n.focus({preventScroll:true});}
  if(fk){const n=app.querySelector('[data-k="'+fk+'"]');if(n){n.value=fv;n.focus({preventScroll:true});}}
  mvPost(mv);
  const bb=document.getElementById('backBtn');bb.hidden=WIDE.matches?!(S.tab==='person'||S.tab==='ticket'||(S.tab==='uk'&&(S.ukSec||S.fg))||(S.tab==='chat'&&S.room&&!WIDE2.matches)):!(canBack()&&(S.hist.length>0||!BAR.includes(S.tab)||(S.tab==='chat'&&S.room)));bb.onclick=back;document.body.classList.toggle('hasback',!bb.hidden);
  const chatOn=S.tab==='chat'&&(!!S.room||WIDE2.matches);document.body.classList.toggle('chatmode',chatOn);
  document.getElementById('composer').hidden=!(chatOn&&myStaff());
  if(chatOn){markChatSeen();if(S.chatStick){const sm=!!S.chatShown&&S.shownRoom===curRoom();if(sm)requestAnimationFrame(()=>{const e=SC();e.scrollTo({top:e.scrollHeight,behavior:'smooth'});});else stickBottom();}S.chatShown=true;S.shownRoom=curRoom();}else{S.chatShown=false;S.knownMsgs=null;}
  drawFab();placeComposer();
}
function badgeFor(id){if(id==='pm')return pmCan()?pmUrgent().length:0;if(id==='sos')return sosBadge();const mine=myStaff();
  if(id==='tasks'){const n=mine?S.tasks.filter(t=>myOpen(t,mine)).length:0;return n;}
  if(id==='team')return canAdmin()?S.requests.length:0;
  if(id==='chat')return unreadChat();
  if(id==='fun')return psMyPending();
  if(id==='uk')return inspBadge()+clBadge();
  if(id==='support')return tkBadge();
  return 0;}
function SC(){return document.getElementById('scroller');}
function stickBottom(){const e=SC();if(!e)return;const t0=performance.now();let user=false;const stopU=()=>{user=true;};e.addEventListener('wheel',stopU,{passive:true,once:true});e.addEventListener('touchstart',stopU,{passive:true,once:true});
  e.scrollTop=e.scrollHeight;const loop=()=>{if(user||performance.now()-t0>900||S.tab!=='chat')return;e.scrollTop=e.scrollHeight;S.chatStick=true;requestAnimationFrame(loop);};requestAnimationFrame(loop);}
function placeInd(){const nav=document.querySelector('nav.tabs');if(!nav)return;let ind=nav.querySelector('.tab-ind');
  if(!ind){ind=el('span',{class:'tab-ind','aria-hidden':'true'});nav.prepend(ind);}
  const a=nav.querySelector('.in button.nb[aria-current="page"]');if(!a){ind.style.opacity='0';return;}
  const nr=nav.getBoundingClientRect(),r=a.getBoundingClientRect();
  const inn=a.closest('.in');const ir=inn?inn.getBoundingClientRect():nr;const ct=Math.max(0,ir.top-r.top),cb=Math.max(0,r.bottom-ir.bottom);if(ct+cb>=r.height){ind.style.opacity='0';return;}ind.style.clipPath=(ct||cb)?'inset('+ct+'px 0 '+cb+'px -14px)':'none';
  ind.style.opacity='1';ind.style.left=(r.left-nr.left)+'px';ind.style.top=(r.top-nr.top)+'px';ind.style.width=r.width+'px';ind.style.height=r.height+'px';}
window.addEventListener('resize',()=>requestAnimationFrame(placeInd));
document.addEventListener('scroll',e=>{const t=e.target;if(!t||!t.closest||!t.closest('nav.tabs'))return;const nav=t.closest('nav.tabs');nav.classList.add('ind-scroll');placeInd();clearTimeout(nav._st);nav._st=setTimeout(()=>nav.classList.remove('ind-scroll'),160);},true);
function fitChatPad(){const c=document.getElementById('composer');const sc=SC();if(!c||!sc)return;
  if(c.hidden||S.tab!=='chat'){document.documentElement.style.removeProperty('--cpb');return;}
  const r=c.getBoundingClientRect();const vh=window.visualViewport?visualViewport.height:innerHeight;
  const stick=sc.scrollTop+sc.clientHeight>=sc.scrollHeight-40;
  document.documentElement.style.setProperty('--cpb',Math.max(60,Math.round(vh-r.top+10))+'px');
  if(stick)sc.scrollTop=sc.scrollHeight;}
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(fitChatPad,60));
document.addEventListener('load',e=>{if(e.target&&e.target.tagName==='IMG'&&S.tab==='chat'&&S.chatStick){const sc=SC();if(sc)sc.scrollTop=sc.scrollHeight;}},true);
addEventListener('resize',()=>setTimeout(fitChatPad,60));
if(window.ResizeObserver){const _ro=new ResizeObserver(()=>fitChatPad());setTimeout(()=>{const c=document.getElementById('composer');if(c)_ro.observe(c);},0);}
function placeAside(){const a=document.querySelector('.chataside'),g=document.querySelector('.chatgrid');if(!a||!g)return;const r=g.getBoundingClientRect();a.style.left=(r.right-a.offsetWidth)+'px';
  /* панель чатів — під шапкою, якою б високою вона не була (Graphite Glass має вищу шапку) */const h=document.querySelector('header.top');const top=Math.max(96,Math.round((h?h.getBoundingClientRect().bottom:84)+12));a.style.setProperty('top',top+'px','important');a.style.maxHeight=(innerHeight-top-20)+'px';}
addEventListener('resize',()=>requestAnimationFrame(placeAside));
function placeComposer(){setTimeout(fitChatPad,0);requestAnimationFrame(placeAside);const c=document.getElementById('composer');if(!c)return;const col=document.querySelector('.chatcol');
  if(WIDE.matches&&S.tab==='chat'&&col){const r=col.getBoundingClientRect();c.style.setProperty('left',r.left+'px','important');c.style.setProperty('width',r.width+'px','important');c.style.setProperty('right','auto','important');
    const fb=document.getElementById('toBottom');if(fb){fb.style.left=(r.right-62)+'px';fb.style.right='auto';}}
  else{c.style.removeProperty('left');c.style.removeProperty('width');c.style.removeProperty('right');const fb=document.getElementById('toBottom');if(fb){fb.style.left='';fb.style.right='';}}}
window.addEventListener('resize',()=>requestAnimationFrame(placeComposer));
function drawFab(){const b=document.getElementById('toBottom');if(!b)return;const show=S.tab==='chat'&&!S.chatStick;b.hidden=!show;
  b.replaceChildren(...[svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),S.belowNew?el('span',{class:'badge',text:String(S.belowNew)}):null].filter(Boolean));}
function snap(){return {tab:S.tab,sid:S.viewSid,tk:S.viewTicket,room:S.room,uk:S.ukSec,wo:S.wObjSel,fg:S.fg,ab:S.arB,af:S.arF,at:S.arT,iw:S.inspW,ir:S.inspR,ia:S.inspA};}
/* ---- Плавні переходи: рухається лише те, що змінилося (час і криві — навичка plavni-perekhody) ----
   render() будує екран заново. Перед ним mvPre запам'ятовує старий стан, після нього mvPost програє рух від старого до нового:
   повзунок у вкладках, data-mv — смуга чи фігура (змінні --mv-w, --mv-t, --mv-f), data-mn — число (перший текст усередині), data-mx — напис чи блок, що м'яко проявляється, коли змінився (data-mxv, якщо порівнювати не текст), зміна сторінки чи вкладки — старе гасне, нове підіймається.
   Оновлення з бази без дії людини нічого не рухає, крім чисел і смуг, які справді змінилися */
function dsV(k){return getComputedStyle(document.documentElement).getPropertyValue(k).trim();}
function dsN(k,d){const n=parseFloat(dsV(k));return isNaN(n)?d:n;}
const MV={E:dsV('--ds-e')||'cubic-bezier(.22,1,.36,1)',V:['--mv-w','--mv-t','--mv-f'],ON:'[aria-pressed=true],[aria-checked=true],[aria-selected=true]',AT:['aria-pressed','aria-checked','aria-selected'],sg:-9e9,at:-9e9,y:0,off:()=>matchMedia('(prefers-reduced-motion:reduce)').matches};
const mvAll=q=>[...document.querySelectorAll('#app '+q)].filter(n=>!n.closest('.mv-ghost,.mv-fg'));
const mvKey=s=>[...s.children].map(b=>([...b.childNodes].find(n=>n.nodeType===3)||b).textContent).join('|');
const mvScr=()=>[S.tab,S.viewSid,S.viewTicket,S.ukSec,S.wObjSel,S.fg,S.arB,S.clR,S.inspR,!!S.inspW,S.inspA].join('|');
const MV_N=/[−-]?\d[\d\s\u00a0\u202f]*(,\d+)?/;
function mvNum(t){const m=MV_N.exec(t||'');return m?+m[0].replace(/[\s\u00a0\u202f]/g,'').replace('−','-').replace(',','.'):null;}
const mvX=n=>n.dataset.mx==='h'?'h'+[...document.querySelectorAll('#app [data-mx=h]')].indexOf(n):n.dataset.mx;
const mvTxt=n=>[...n.childNodes].find(c=>c.nodeType===3);
/* групи «одне з кількох»: [група, вибране]. Стовпчики, рядки діаграм і карта рухаються по-своєму */
function mvSegs(r){return [...r.querySelectorAll(MV.ON)].filter(b=>{const p=b.parentElement,a=MV.AT.find(x=>b.getAttribute(x)==='true');if(b.closest('.mv-ghost,.pwv-bars,.pwv-map,.pwv-days,.mz-map,.pk-3d')||p.children.length>40)return false;const L=[...p.children].filter(x=>x.hasAttribute(a));return L.length>1&&L.filter(x=>x.getAttribute(a)==='true').length===1&&/flex|grid/.test(getComputedStyle(p).display);}).map(b=>[b.parentElement,b]);}
/* однакові групи на одному екрані розрізняє порядковий номер */
function mvIdx(){const N={};return s=>{const k=mvKey(s);return k+'#'+(N[k]=(N[k]||0)+1);};}
function mvSnap(r){const M={},K=mvIdx();for(const [s,b] of mvSegs(r)){const q=(b.querySelector(':scope>.mv-pill')||b).getBoundingClientRect(),o=s.getBoundingClientRect();M[K(s)]={x:q.left-o.left+s.scrollLeft,y:q.top-o.top,w:q.width,h:q.height};}return M;}
function mvSlide(r,M){MV.sg=performance.now();const K=mvIdx();for(const [s,b] of mvSegs(r)){const o=M[K(s)];if(!o)continue;const r=b.getBoundingClientRect(),q=s.getBoundingClientRect(),x=o.x-(r.left-q.left+s.scrollLeft),y=o.y-(r.top-q.top);if(!r.width||Math.abs(x)+Math.abs(y)<2)continue;
    s.querySelectorAll(':scope>*>.mv-pill').forEach(n=>n.remove());s.classList.remove('mv-run');const c=getComputedStyle(b),p=el('i',{class:'mv-pill','aria-hidden':'true',style:'background:'+c.background+';box-shadow:'+c.boxShadow+';border-radius:'+c.borderRadius});s.classList.add('mv-run');b.prepend(p);
    p.animate([{translate:x+'px '+y+'px',width:o.w+'px',height:o.h+'px'},{translate:'0 0',width:r.width+'px',height:r.height+'px'}],{duration:dsN('--ds-t-sel',360),easing:MV.E}).onfinish=()=>{p.remove();if(!s.querySelector('.mv-pill'))s.classList.remove('mv-run');};}}
/* перемикач, що не викликає render(): стан до кліку, рух у найближчому кадрі */
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[aria-pressed],[aria-checked],[aria-selected]');if(!b||MV.off())return;const root=()=>document.querySelector('#sheetRoot .sheet')||document.getElementById('app'),M=mvSnap(root()),t=performance.now();requestAnimationFrame(()=>{if(MV.sg<t)mvSlide(root(),M);});},true);
function mvPre(){const app=document.getElementById('app'),M={y:SC().scrollTop,h:app.offsetHeight,old:[...app.children].filter(n=>!n.matches('.mv-ghost')),seg:{},mv:{},mn:{},mx:{}};if(MV.off())return M;
  M.seg=mvSnap(app);M.fold=mvFolds();
  mvAll('[data-mv]').forEach(n=>{const c=getComputedStyle(n);M.mv[n.dataset.mv]=[...MV.V.map(v=>c.getPropertyValue(v)),c.fillOpacity];});
  mvAll('[data-mx]').forEach(n=>{M.mx[mvX(n)]=n.dataset.mxv||n.textContent;});
  mvAll('[data-mn]').forEach(n=>{const t=mvTxt(n);M.mn[n.dataset.mn]=n._mv!=null?n._mv:t?mvNum(t.data):null;});return M;}
function mvCount(n,a){const x=mvTxt(n),t=x&&x.data,m=MV_N.exec(t||''),b=mvNum(t);if(a==null||b==null||a===b)return;const s=m[0].trimEnd(),d=m[1]?m[1].length-1:0,i=m.index,t0=performance.now();
  const f=()=>{if(!n.isConnected)return;const p=Math.min(1,(performance.now()-t0)/450);if(p===1){x.data=t;n._mv=null;return;}n._mv=a+(b-a)*(1-Math.pow(1-p,4));x.data=t.slice(0,i)+n._mv.toLocaleString('uk-UA',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−')+t.slice(i+s.length);requestAnimationFrame(f);};f();}
/* блоки з'являються один за одним; run — скільки мс появи вже минуло, якщо база оновилась посеред неї */
function mvIn(L,ms,y,run){const H=innerHeight;let i=0;for(const n of L){const r=n.getBoundingClientRect();if(!r.height||r.top>H||r.bottom<0)continue;
  n.animate([{opacity:0,...(y?{translate:'0 '+y+'px'}:{})},{opacity:1,...(y?{translate:'0 0'}:{})}],{duration:ms,delay:60+Math.min(i++,5)*35,easing:MV.E,fill:'backwards'}).currentTime=run;}}
/* старий вміст гасне там, де його бачили; dy — наскільки з того часу зсунулась прокрутка */
function mvGhost(L,top){const app=document.getElementById('app');L=L.filter(n=>!n.isConnected);if(!L.length||app.style.transform)return;const g=el('div',{class:'mv-ghost','aria-hidden':'true',inert:true,style:'top:'+top+'px'},L);app.append(g);
  g.animate([{opacity:1},{opacity:0}],{duration:120,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'}).onfinish=()=>g.remove();}
/* коротший вміст не смикає сторінку: стара висота тримається, доки рух не завершився, а прокрутка доїжджає сама */
function mvHold(M){const app=document.getElementById('app'),sc=SC();clearTimeout(MV.hT);app.style.minHeight='';const short=app.offsetHeight<M.h,max=sc.scrollHeight-sc.clientHeight;if(short)app.style.minHeight=M.h+'px';if(sc.scrollTop!==M.y)sc.scrollTop=M.y;
  if(short){if(M.y>max+1)sc.scrollTo({top:max,behavior:MV.off()?'auto':'smooth'});MV.hT=setTimeout(()=>{app.style.minHeight='';},620);}}
function mvPost(M){const app=document.getElementById('app'),sc=SC(),now=performance.now(),scr=mvScr(),tb=document.querySelector('#app>:not(.mv-ghost) .pw-tabs>[aria-pressed=true]'),sub=tb?tb.dataset.k:'',page=MV.scr!=null&&MV.scr!==scr,tab=!page&&!!MV.sub&&!!sub&&MV.sub!==sub,was=MV.y;MV.scr=scr;MV.sub=sub;MV.y=M.y;
  if(S.tab==='chat'&&page){clearTimeout(MV.hT);app.style.minHeight='';}
  if(S.tab==='chat')return page&&!MV.off()?mvIn([...app.children],200,0,0):null;
  const head=()=>[...app.children].findIndex(n=>n.matches('.pw-tabs')||n.querySelector('.pw-tabs'));
  if(page)clearTimeout(MV.hT),app.style.minHeight='';else mvHold(M);
  if(MV.off())return;
  if(page){MV.at=now;MV.k=0;mvGhost(M.old,M.y-was);}
  if(tab){MV.at=now;MV.k=1;const i=head(),k=M.old.findIndex(n=>n.matches('.pw-tabs')||n.querySelector('.pw-tabs'));if(i>=0&&k>=0){const h=app.children[i],a=app.getBoundingClientRect().top;mvGhost(M.old.slice(k+1),h.getBoundingClientRect().bottom-a+parseFloat(getComputedStyle(app).rowGap||0)+M.y-was);}}
  const run=now-MV.at;if(run<500){const all=[...app.children].filter(n=>!n.matches('.mv-ghost')).flatMap((n,i)=>MV.k&&i<=head()?[]:n.matches('.pwv-w')?[...n.firstChild.children]:[n]);mvIn(all,MV.k?280:340,MV.k?8:10,run);}
  mvSlide(app,M.seg);if(!page&&!tab)mvFold(M.fold);
  mvAll('[data-mv]').forEach(n=>{const c=getComputedStyle(n),o=M.mv[n.dataset.mv]||(run<500?null:['0%','0%','0',c.fillOpacity]),k=[...MV.V,'fillOpacity'],e=[...MV.V.map(v=>c.getPropertyValue(v)),c.fillOpacity],A={},B={};if(!o)return;k.forEach((v,i)=>{if(o[i]!==e[i]){A[v]=o[i];B[v]=e[i];}});if(Object.keys(A).length)n.animate([A,B],{duration:450,easing:MV.E});});
  mvAll('[data-mn]').forEach(n=>mvCount(n,M.mn[n.dataset.mn]));
  if(run>=500)mvAll('[data-mx]').forEach(n=>{const o=M.mx[mvX(n)];if(o!=null&&o!==(n.dataset.mxv||n.textContent))n.animate([{opacity:0},{opacity:1}],{duration:280,easing:MV.E});});}
/* розкриття блоків: [aria-expanded] і summary. Блок росте вниз, решта сторінки їде за ним; натиснута шапка відпускається плавно, а не стрибком після перебудови екрана */
const MV_F={h:null,t:0,run:{}};
addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('[aria-expanded]');if(h){MV_F.h=h;MV_F.t=performance.now();}},true);
function mvFolds(){const N={};return mvAll('[aria-expanded]').map(h=>{const t=h.textContent.trim()||h.parentElement.textContent.trim(),k=t+'#'+(N[t]=(N[t]||0)+1),row=h.closest('.cl-gr')||h,P=row.parentElement,B=[],W=row.nextElementSibling&&row.nextElementSibling.matches('.mv-fw')?row.nextElementSibling:null;
  if(W)B.push(...W.children);else for(let n=row.nextElementSibling;n&&!n.matches('[aria-expanded]')&&!n.querySelector('[aria-expanded]');n=n.nextElementSibling)B.push(n);
  return {k,h,row,P,on:h.getAttribute('aria-expanded')==='true',B:B.filter(x=>!x.matches('.mv-fg')),G:B.filter(x=>x.matches('.mv-fg')),H:P.offsetHeight,w:W?W.offsetHeight:null,s:getComputedStyle(h).scale,list:[...P.children].some(n=>n!==row&&!B.includes(n)&&n!==W&&(n.matches('[aria-expanded]')||n.querySelector('[aria-expanded]')))};});}
function mvGrow(E,a,b,gap,D,e){const c='inset(-40px -40px 0)';return E.animate([{height:a+'px',clipPath:c,...(gap?{marginTop:a?0:-gap+'px'}:{})},{height:b+'px',clipPath:c,...(gap?{marginTop:b?0:-gap+'px'}:{})}],{duration:D||dsN('--ds-t-fold',460),easing:e||dsV('--ds-e-fold')||MV.E,fill:'forwards'});}
/* рухаємо, коли шапку справді натиснули; якщо посеред руху екран оновився з бази, рух триває з того самого місця */
function mvFold(O){const M={},L=mvFolds(),now=performance.now(),T=dsN('--ds-t-fold',460),E=dsV('--ds-e-fold')||MV.E;O.forEach(o=>M[o.k]=o);const hit=now-MV_F.t<400&&L.some(n=>M[n.k]&&M[n.k].h===MV_F.h&&M[n.k].on!==n.on);
 for(const n of L){const o=M[n.k];if(!o)continue;const ch=o.on!==n.on,D=ch?T:T-(now-(MV_F.run[n.k]||-9e9));if(ch?!hit:D<40)continue;
  if(ch){MV_F.run[n.k]=now;if(o.s!=='none')n.h.animate([{scale:o.s},{scale:'1'}],{duration:D,easing:MV.E});
    const v=n.h.querySelector('.cl-bhv svg,.wst-chev svg'),w=v||(n.h.matches('.dk-tg,.cl-gtg')?n.h.querySelector('svg'):null);if(w)w.animate([{rotate:v?(n.on?'-90deg':'90deg'):'180deg'},{rotate:'0deg'}],{duration:D,easing:E});}
  const B=n.on?n.B:ch?o.B:o.G;if(!B.length)continue;if(!n.on)B.forEach(x=>{x.classList.add('mv-fg');x.inert=true;x.setAttribute('aria-hidden','true');});
  if(ch||!n.on)B.forEach(x=>x.animate([{opacity:n.on?0:ch?1:.4},{opacity:n.on?1:0}],{duration:n.on?D:D*.6,easing:n.on?MV.E:dsV('--ds-e-in')||'ease-in',fill:'both'}).onfinish=e=>{if(n.on)e.target.cancel();});
  if(!n.list){if(!n.on)n.P.append(...B);const a=mvGrow(n.P,o.H,n.H,0,D,ch?E:MV.E);a.onfinish=()=>{if(!n.on)B.forEach(x=>x.remove());a.cancel();};}
  else{const x=el('div',{class:'mv-fw'});n.row.after(x);x.append(...B);const h=x.offsetHeight,a=mvGrow(x,o.w!=null?o.w:n.on?0:h,n.on?h:0,parseFloat(getComputedStyle(n.P).rowGap)||0,D,ch?E:MV.E);
    a.onfinish=()=>{const f=document.activeElement,k=x.contains(f);n.on&&x.isConnected?x.replaceWith(...B):x.remove();if(k&&f.isConnected)f.focus({preventScroll:true});};}}}
addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('summary'),d=s&&s.parentElement;if(!d||MV.off()||e.defaultPrevented)return;const a=d.offsetHeight;if(d._f){d._f.onfinish=null;d._f.cancel();d._f=null;}
  if(d.open&&!d._x){e.preventDefault();d.open=false;const b=d.offsetHeight;d.open=true;d._x=1;d._f=mvGrow(d,a,b);d._f.onfinish=()=>{d.open=false;d._x=0;d._f.cancel();d._f=null;};}
  else{if(d._x){e.preventDefault();d._x=0;}requestAnimationFrame(()=>{d._f=mvGrow(d,a,d.offsetHeight);d._f.onfinish=()=>{d._f.cancel();d._f=null;};});}});
document.getElementById('scroller').addEventListener('scroll',()=>{MV.y=SC().scrollTop;document.body.classList.toggle('scrolled',MV.y>300);},{passive:true});
function animIn(dir){const a=document.getElementById('app');a.style.transition='';a.style.transform='';a.style.opacity='';
  const t=document.getElementById('pageTitle');t.classList.remove('tfade');void t.offsetWidth;t.classList.add('tfade');}
function go(id,opt){if(id==='uk'&&S.tab==='uk'&&(S.ukSec||S.fg)){closeMenu();S.hist=S.hist.filter(h=>h.tab!=='uk');S.ukSec=null;S.wObjSel=null;S.fg=null;S.arB=null;S.inspW=null;S.inspR=null;S.inspA=false;S.inspDone=null;SC().scrollTop=0;render();animIn(-1);return;}
  if(id==='chat'&&S.tab==='chat'&&S.room&&!WIDE2.matches){closeMenu();S.hist=S.hist.filter(h=>h.tab!=='chat');S.room=null;SC().scrollTop=0;render();animIn(-1);return;}
  if(id===S.tab){closeMenu();SC().scrollTo({top:0,behavior:'smooth'});return;}if(id==='chat')S.room=null;if(id==='uk'){S.ukSec=null;S.wObjSel=null;}
  const order=TABS.map(t=>t.id);const dir=(S.tab==='person'||S.tab==='ticket')?-1:(order.indexOf(id)>order.indexOf(S.tab)?1:-1);
  const rootSwitch=BAR.includes(id)&&id!=='chat'&&(BAR.includes(S.tab)&&S.tab!=='chat');
  if(rootSwitch)S.hist=[];else S.hist.push(snap());
  if(S.hist.length>30)S.hist.shift();
  S.tab=id;S.chatStick=true;try{localStorage.setItem('dl.tab',id);}catch(e){}closeMenu();SC().scrollTop=0;render();animIn(dir);}
function canBack(){if(S.tab==='chat'&&S.room&&!WIDE2.matches)return true;return S.hist.length>0||!(BAR.includes(S.tab)&&S.tab!=='chat');}
function back(){closeMenu();const p=S.hist.pop();
  if(p){S.tab=p.tab;S.viewSid=p.sid;S.viewTicket=p.tk;S.room=p.room||null;S.ukSec=p.uk||null;S.wObjSel=p.wo||null;S.fg=p.fg||null;S.arB=p.ab||null;S.arF=p.af==null?null:p.af;S.arT=p.at||'fl';S.arHi=null;S.inspW=p.iw||null;S.inspR=p.ir||null;S.inspA=p.ia||false;S.inspAD=null;S.inspDone=null;}else if(S.tab==='chat'&&S.room){S.room=null;}else{S.tab='today';}
  S.chatStick=true;try{if(TABS.some(t=>t.id===S.tab))localStorage.setItem('dl.tab',S.tab);}catch(e){}SC().scrollTop=0;render();animIn(-1);}
function initEdgeSwipe(){let st=null,raf=0;const app=()=>document.getElementById('app');
  const ind=el('div',{class:'edge-ind','aria-hidden':'true'},svg('<path d="M15 5l-7 7 7 7"/>'));document.body.append(ind);
  const TH=72;const rub=dx=>{const W=innerWidth,soft=Math.min(150,W*.36),max=Math.min(220,W*.5);return dx<=soft?dx:soft+(max-soft)*(1-Math.exp(-(dx-soft)/(max-soft)));};
  const paint=()=>{raf=0;if(!st)return;const d=rub(st.dx);const a=app();a.style.transform='translate3d('+d.toFixed(1)+'px,0,0)';
    const k=Math.min(1,st.dx/TH);ind.style.opacity=String(k);ind.style.transform='translate3d('+(-48+k*62).toFixed(1)+'px,-50%,0) scale('+(.6+.4*k).toFixed(3)+')';
    const ready=st.dx>TH;if(ready!==st.ready){st.ready=ready;ind.classList.toggle('ready',ready);if(ready&&navigator.vibrate)try{navigator.vibrate(8);}catch(_){}}};
  document.addEventListener('touchstart',e=>{if(e.touches.length!==1||!canBack())return;if(document.getElementById('sheetRoot').children.length||document.getElementById('mpopRoot'))return;
    const t=e.touches[0];if(t.clientX>28)return;st={x:t.clientX,y:t.clientY,dx:0,lock:null,ready:false};},{passive:true});
  document.addEventListener('touchmove',e=>{if(!st)return;const t=e.touches[0];const x=t.clientX-st.x,y=t.clientY-st.y;
    if(st.lock===null){if(Math.abs(x)<8&&Math.abs(y)<8)return;st.lock=(x>0&&Math.abs(x)>Math.abs(y)*1.3)?'x':'y';if(st.lock==='x'){const a=app();a.style.transition='none';a.style.willChange='transform';ind.style.transition='none';}}
    if(st.lock!=='x'){st=null;return;}
    st.dx=Math.max(0,x);if(!raf)raf=requestAnimationFrame(paint);},{passive:true});
  const end=()=>{if(!st)return;const go2=st.lock==='x'&&st.dx>TH;const a=app();st=null;cancelAnimationFrame(raf);raf=0;
    ind.style.transition='opacity .2s, transform .3s cubic-bezier(.2,.9,.25,1)';ind.style.opacity='0';ind.style.transform='translate3d(-40px,-50%,0) scale(.6)';ind.classList.remove('ready');
    if(go2){a.style.transition='';a.style.transform='';a.style.willChange='';back();}
    else{a.style.transition='transform .42s cubic-bezier(.2,.9,.25,1)';a.style.transform='';setTimeout(()=>{a.style.willChange='';},450);}};
  document.addEventListener('touchend',end);document.addEventListener('touchcancel',end);}
