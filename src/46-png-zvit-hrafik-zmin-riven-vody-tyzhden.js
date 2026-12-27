// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: PNG-звіт «Графік змін» («Рівень води»): тиждень-таблиця 2400×1350 (1200×675 × 2), тиждень для телефону 1080×N, один день 1080×1350.

/* SCX:BEGIN — PNG-звіт «Графік змін» («Рівень води»): тиждень-таблиця 2400×1350 (1200×675 × 2), тиждень для телефону 1080×N, один день 1080×1350.
   Окремий прихований DOM фіксованого розміру (не залежить від екрана), кольори — SCX_PAL для світлої й темної теми. Дані графіка не змінюються.
   html2canvas 1.4.1: box-shadow і вбудований <svg> не малюються — об’єм дає нижня грань, хвиля й логотип ідуть як <img>. */
const SCX_PAL={
 light:{canvas:'#E8F1F0',card:'#FFFFFF',edge:'#C3D6D4',off:'#DCE8E6',track:'#E3ECEB',fg:'#0F2A33',mut:'#4A5F66',headA:'#0F4A51',headB:'#1F6F78',headFg:'#FFFFFF',headMut:'#D6EBE9',now:'#C9E3E0',we:'#8A4B00',water:'#1F6F78',waterFg:'#FFFFFF',dry:'#B86E00',warnBg:'#FFE3B0',warnFg:'#6B4210',
  sh:{am:['#1E8F66','#0E6B4A'],pm:['#D9622B','#9A3A12'],full:['#2F6FCB','#1D4F96'],mg:['#7556C4','#4E348F']}},
 dark:{canvas:'#0C1A1F',card:'#1A313A',edge:'#2B4A55',off:'#11232A',track:'#0F2229',fg:'#E6F0EF',mut:'#9DB3B8',headA:'#0F3940',headB:'#1B5A62',headFg:'#FFFFFF',headMut:'#BFE0E0',now:'#173F45',we:'#F3CF92',water:'#5CC3CC',waterFg:'#0C1A1F',dry:'#E0A23C',warnBg:'#4A3512',warnFg:'#F3CF92',
  sh:{am:['#4CC495','#7FE0B6'],pm:['#F08A5D','#F6A982'],full:['#6FA8F0','#9CC6F5'],mg:['#A78BF0','#C7B5F5']}}};
const SCX_TYPE={am:'Ранок',pm:'Вечір',full:'Повний день',mg:'Менеджер'};
const SCX_GROUPS=[['manager','Менеджери'],['cleaner','Клінери'],['gardener','Садівники']];
const SCX_DAYF=['Понеділок','Вівторок','Середа','Четвер','П’ятниця','Субота','Неділя'];
function scxParse(p){if(p==='Д')return {t:'mg',a:8.5,b:17.5,txt:'8:30–17:30',h:9};const m=String(p).match(/(\d{1,2})(?::(\d{2}))?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?/);
  if(!m)return {t:'note',txt:String(p),h:0};const a=+m[1]+(+m[2]||0)/60,b=+m[3]+(+m[4]||0)/60;const f=x=>Math.floor(x)+':'+pad(Math.round((x%1)*60));const e=b<a?b+24:b,h=e-a;/* до півночі або через північ */
  return {t:h>=7&&e<=24?'full':a<13?'am':'pm',a,b:e,txt:f(a)+'–'+f(b),h};}
function scxH(h){return (Math.round(h*10)/10+'').replace('.',',');}
function scxData(ws,o){const w=S.week||{};
  const rows=schedStaff().map(s=>{const days=DS.map((_,i)=>shiftParts(dayValue(s.id,i)).map(scxParse).sort((x,y)=>(x.a||0)-(y.a||0)));
    return {s,days,hrs:days.flat().reduce((a,x)=>a+x.h,0),empty:days.every(d=>!d.length)};});
  const used=['am','pm','full','mg'].filter(t=>rows.some(r=>r.days.some(d=>d.some(x=>x.t===t))));
  const groups=[];if(o.grp){const seen=new Set();SCX_GROUPS.forEach(([r,n])=>{const g=rows.filter(x=>x.s.role===r);g.forEach(x=>seen.add(x));if(g.length)groups.push({n,rows:g});});const rest=rows.filter(x=>!seen.has(x));if(rest.length)groups.push({n:'Інші',rows:rest});}
  else groups.push({n:null,rows});
  const rd=w.respDays||{};
  return {ws,we:addDays(ws,6),rows,groups,used,clean:rows.filter(r=>r.s.role==='cleaner'||r.s.role==='gardener'),main:w.responsibleId&&staffById(w.responsibleId),hasDays:[0,1,2,3,4,5,6].some(i=>rd[i]||rd[String(i)]),
    hours:w.responsibleHours||'8:00–20:00',tIdx:isThisWeekStart(ws)?todayIdx():-1,total:rows.reduce((a,r)=>a+r.hrs,0)};}
function isThisWeekStart(ws){return ws===mondayOf(new Date());}
/* прибирання за день: відрізки 8–20 з кількістю клінерів і садівників; попередження — лише коли немає ранку, вечора або нікого (денна перерва планова) */
function scxCover(D,i){const cl=x=>Math.max(8,Math.min(20,x));const ppl=D.clean.map(r=>r.days[i].filter(x=>x.h).map(x=>[cl(x.a),cl(x.b)]).filter(([a,b])=>b>a));const iv=ppl.flat();
  const pts=[...new Set([8,20,...iv.flat()])].sort((a,b)=>a-b);const seg=[];
  for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1],n=ppl.filter(p=>p.some(v=>v[0]<=a&&v[1]>=b)).length,l=seg[seg.length-1];if(l&&l.n===n)l.b=b;else seg.push({a,b,n});}
  const am=iv.some(v=>v[0]<12),pm=iv.some(v=>v[1]>17);const h=x=>Math.floor(x)+(x%1?':'+pad(Math.round((x%1)*60)):'');
  seg.forEach(s=>{s.warn=!s.n&&((!am&&s.a===8)||(!pm&&s.b===20));});
  if((!am||!pm)&&D.clean.some(r=>r.days[i].some(x=>x.t==='note'))){seg.forEach(s=>{s.warn=false;});return {seg,warn:false,txt:['див.','нотатку']};}
  if(!am||!pm)return {seg,warn:true,txt:!iv.length?['нікого','немає']:am?['немає','вечора']:pm?['немає','ранку']:['лише','вдень']};
  const g=seg.filter(s=>!s.n).sort((a,b)=>(b.b-b.a)-(a.b-a.a))[0];
  return {seg,warn:false,txt:!g?['без','перерв']:g.a===8?['початок','о '+h(g.b)]:g.b===20?['кінець','о '+h(g.a)]:['перерва',h(g.a)+'–'+h(g.b)]};}
function scxVars(th){const P=SCX_PAL[th];const v=[];Object.entries(P).forEach(([k,x])=>{if(k!=='sh')v.push('--x-'+k+':'+x);});
  Object.entries(P.sh).forEach(([k,[b,f]])=>v.push('--x-'+k+':'+b,'--x-'+k+'Fg:'+f));return v.join(';');}
function scxAv(s,plain){const i=S.staff.findIndex(x=>x.id===s.id);const cols=['#1F6F78','#94591A','#5B6CD9','#267A51','#C2416B','#7B5CC9','#2A6FC0','#B4232A'];
  return s.photo&&!plain?el('img',{class:'scx-av',src:s.photo,alt:'','data-sid':s.id}):el('span',{class:'scx-av',style:'background:'+cols[(i<0?0:i)%cols.length]},(s.name||'?').trim()[0].toUpperCase());}
function scxPos(a,b){const c=x=>(Math.max(8,Math.min(20,x))-8)/12*100;return 'left:'+c(a)+'%;width:'+(c(b)-c(a))+'%';}
function scxBar(ps){const w=ps.filter(x=>x.h);return w.length?el('div',{class:'scx-bar'},w.map(x=>el('i',{class:'xb-'+x.t,style:scxPos(x.a,x.b)}))):null;}
function scxCell(ps){return ps.length?el('div',{class:'scx-c n'+ps.length},ps.map(x=>el('span',{class:'xt-'+x.t,text:x.txt})),scxBar(ps)):el('div',{class:'scx-c off',text:'вихідний'});}
function scxTank(c){return el('div',{class:'scx-tank'},c.seg.map(s=>el('i',{class:s.n?'l'+Math.min(s.n,3):'dry'+(s.warn?' warn':''),style:scxPos(s.a,s.b)},s.n&&s.b-s.a>=2?el('span',{text:String(s.n)}):null)));}
function scxWt(c){return el('div',{class:'scx-wt'+(c.warn?' warn':'')},el('span',{text:c.txt[0]}),' ',el('span',{text:c.txt[1]}));}
function scxWater(D,i){const c=scxCover(D,i);return el('div',{class:'scx-w'},scxTank(c),scxWt(c));}
function scxPer(D){const a=parseYmd(D.ws),b=parseYmd(D.we);return a.getMonth()===b.getMonth()?a.getDate()+' – '+b.getDate()+' '+MON_G[b.getMonth()]+' '+b.getFullYear():a.getDate()+' '+MON_G[a.getMonth()]+' – '+b.getDate()+' '+MON_G[b.getMonth()]+' '+b.getFullYear();}
function scxHead(o,h1,per,resp,W,wh){const img=s=>'data:image/svg+xml,'+encodeURIComponent(s);const q=W/4;
  return el('div',{class:'scx-band'},el('div',{class:'scx-br'},el('img',{class:'scx-logo',alt:'',src:img(DL_LOGO_SVG.replace('<svg ','<svg width="224" height="224" '))}),el('div',{},el('div',{class:'scx-h1',text:h1}),el('div',{class:'scx-per',text:per}))),
    resp?el('div',{class:'scx-resp'},resp.s?scxAv(resp.s):null,el('div',{},el('small',{text:resp.l}),el('b',{text:resp.t}))):null,
    el('img',{class:'scx-wave',alt:'',style:'height:'+wh+'px',src:img('<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+wh+'" viewBox="0 0 '+W+' 18" preserveAspectRatio="none"><path fill="'+SCX_PAL[o.th].canvas+'" d="M0 10C'+q/3+' 0 '+q*2/3+' 0 '+q+' 10S'+q*5/3+' 20 '+q*2+' 10S'+q*8/3+' 0 '+q*3+' 10S'+q*11/3+' 20 '+W+' 10V18H0Z"/></svg>')}));}
function scxResp(D){return D.hasDays?{l:'Відповідальні за об’єкт · '+D.hours,t:'по днях, під датою'}:D.main?{s:D.main,l:'Відповідальний за об’єкт',t:D.main.name+' · '+D.hours}:null;}
function scxFoot(D,used,warn){const me=myStaff();const d=new Date();
  return el('div',{class:'scx-ft'},el('span',{text:'Сформовано '+dmy(d)+', '+pad(d.getHours())+':'+pad(d.getMinutes())+(me?' · '+me.name:'')}),
    el('div',{class:'scx-lg'},el('span',{text:'Смужка — день від 8:00 до 20:00'}),used.map(t=>el('span',{},el('i',{class:'xb-'+t}),SCX_TYPE[t])),warn?el('span',{},el('i',{class:'xb-warn'}),'Нікому прибирати'):null));}
function scxWho(D){return D.clean.some(r=>r.s.role==='gardener')?'клінери й садівники на зміні':'скільки людей на зміні';}
function scxAnyWarn(D){return D.clean.length>0&&DS.some((_,i)=>scxCover(D,i).warn);}
function scxDayHead(D,i){const s=D.hasDays?staffById(respOn(S.week,i)):null;return el('div',{class:'scx-d'+(i>=5?' we':'')},DS[i],el('small',{text:dm(addDays(D.ws,i))}),i===D.tIdx?el('small',{text:'сьогодні'}):null,D.hasDays?el('small',{text:s?s.name:'—'}):null);}
/* --- 1. Тиждень, таблиця 1200×675 (×2) --- */
function scxWeekTable(D,o){const wat=D.clean.length>0;
  const fit=dn=>Math.floor((675-(dn?84:104)-8-42-(D.hasDays?14:0)-(D.tIdx>=0?14:0)-(dn?0:D.groups.filter(g=>g.n).length*22)-(wat?(dn?66:112):0)-38)/Math.max(1,D.rows.length));
  const dense=fit(false)<66,row=Math.max(42,Math.min(112,fit(dense)));const lbl=g=>g.n&&!dense;
  const g=el('div',{class:'scx-g',style:'grid-template-columns:172px repeat(7,minmax(0,1fr))'+(o.hrs?' 60px':'')},D.tIdx>=0?el('div',{class:'scx-now',style:'grid-column:'+(D.tIdx+2)+'/'+(D.tIdx+3)}):null,
    el('div'),DS.map((_,i)=>scxDayHead(D,i)),o.hrs?el('div',{class:'scx-hr h',text:'Годин'}):null,
    D.groups.flatMap(gr=>[lbl(gr)?el('div',{class:'scx-gl',text:gr.n}):null,...gr.rows.flatMap(r=>[el('div',{class:'scx-n'},scxAv(r.s),el('span',{},r.s.name,lbl(gr)?null:el('small',{text:roleName(r.s.role)||''}))),
      ...(r.empty?[el('div',{class:'scx-c off',style:'grid-column:span 7',text:'немає змін цього тижня'})]:r.days.map(scxCell)),o.hrs?el('div',{class:'scx-hr',text:scxH(r.hrs)}):null])]),
    wat?[el('div',{class:'scx-n'},el('span',{},'Прибирання',el('small',{text:scxWho(D)}))),...DS.map((_,i)=>scxWater(D,i)),o.hrs?el('div',{class:'scx-hr sum'},el('small',{text:'усього'}),el('span',{text:scxH(D.total)})):null]:null);
  return el('div',{class:'scx scx-tbl'+(dense?' dense'+(row>=72?' roomy':''):''),style:scxVars(o.th)+';--row:'+row+'px'},scxHead(o,'Графік змін','Duck’s Lake · '+scxPer(D),scxResp(D),1200,18),g,scxFoot(D,D.used,scxAnyWarn(D)));}
/* --- 2. Тиждень для телефону 1080×N: дні вниз, люди вбік (до 4 у блоці), клінери першими --- */
function scxWeekPhone(D,o){const ppl=[...D.clean,...D.rows.filter(r=>!D.clean.includes(r))];const size=Math.ceil(ppl.length/Math.ceil(ppl.length/4))||1;const blocks=[];
  for(let k=0;k<ppl.length;k+=size){const b=ppl.slice(k,k+size);blocks.push(el('div',{class:'scx-g',style:'grid-template-columns:'+(D.hasDays?136:112)+'px repeat('+size+',minmax(0,1fr))'},el('div'),
    [...Array(size)].map((_,j)=>b[j]?el('div',{class:'scx-n'},scxAv(b[j].s),el('span',{},b[j].s.name,el('small',{text:roleName(b[j].s.role)||''}))):el('div')),
    DS.flatMap((_,i)=>[i===D.tIdx?el('div',{class:'scx-now',style:'grid-row:'+(i+2)+'/'+(i+3)+';grid-column:1/-1'}):null,scxDayHead(D,i),...[...Array(size)].map((_,j)=>b[j]?scxCell(b[j].days[i]):el('div'))])));}
  return el('div',{class:'scx scx-ph',style:scxVars(o.th)},scxHead(o,'Графік змін',scxPer(D),scxResp(D),1080,30),blocks.length?blocks:el('div',{class:'scx-empty',text:'У графіку ще немає людей'}),
    D.clean.length?[el('div',{class:'scx-sh'},'Прибирання',el('small',{text:scxWho(D)+', з 8:00 до 20:00'})),el('div',{class:'scx-g scx-wk',style:'grid-template-columns:repeat(7,minmax(0,1fr))'},DS.map((d,i)=>el('div',{class:'scx-d'+(i>=5?' we':''),text:d})),DS.map((_,i)=>scxWater(D,i)))]:null,
    scxFoot(D,D.used,scxAnyWarn(D)));}
/* --- 3. Один день 1080×1350 --- */
function scxDay(D,o,i){const st=r=>{const x=r.days[i].find(x=>x.h);return x?x.a:99;};const on=D.rows.filter(r=>r.days[i].length).sort((a,b)=>st(a)-st(b)),off=D.rows.filter(r=>!r.days[i].length);
  const resp=staffById(respOn(S.week,i));const d=parseYmd(addDays(D.ws,i));const c=scxCover(D,i);
  return el('div',{class:'scx scx-dy',style:scxVars(o.th)},scxHead(o,SCX_DAYF[i]+', '+d.getDate()+' '+MON_G[d.getMonth()],i===D.tIdx?'Сьогодні на зміні':'На зміні',resp?{s:resp,l:'Відповідальний за об’єкт',t:resp.name+' · '+D.hours}:null,1080,30),
    on.length?el('div',{class:'scx-dl'+(on.length>4?' many':'')},on.map(r=>el('div',{class:'scx-dp'},scxAv(r.s),el('div',{},el('div',{class:'scx-dt'},el('div',{},r.s.name,el('small',{text:roleName(r.s.role)||''})),el('div',{class:'hh'},r.days[i].map(x=>el('span',{class:'xt-'+x.t,text:x.txt})))),scxBar(r.days[i]))))):el('div',{class:'scx-empty',text:'У цей день ніхто не працює'}),
    off.length?el('div',{class:'scx-offl',text:'Вихідні: '+off.map(r=>r.s.name).join(', ')}):null,
    D.clean.length?[el('div',{class:'scx-sh'},el('div',{},'Прибирання',el('small',{text:scxWho(D)})),scxWt(c)),el('div',{class:'scx-w'},scxTank(c),el('div',{class:'scx-ax'},[8,12,16,20].map(t=>el('span',{style:'left:'+(t-8)/12*100+'%',text:t+':00'}))))]:null,
    scxFoot(D,D.used.filter(t=>on.some(r=>r.days[i].some(x=>x.t===t))),D.clean.length>0&&c.warn));}
const SCX_VAR={table:{n:'Тиждень — таблиця',d:'2400×1350 · ПК, друк',W:1200,H:675,sc:2,sfx:''},phone:{n:'Тиждень — для телефону',d:'1080 px · Telegram, Viber',W:1080,H:0,sc:1,sfx:'_телефон'},day:{n:'Один день',d:'1080×1350 · хто сьогодні на зміні',W:1080,H:1350,sc:1,sfx:''}};
function scxBuild(ws,o){const D=scxData(ws,o);return o.v==='phone'?scxWeekPhone(D,o):o.v==='day'?scxDay(D,o,o.day):scxWeekTable(D,o);}
function scxName(ws,o){const we=addDays(ws,6);if(o.v==='day')return 'Графік_DucksLake_'+DS[o.day]+'_'+dm(addDays(ws,o.day))+'.png';return 'Графік_DucksLake_'+dm(ws)+'–'+dm(we)+'.'+we.slice(0,4)+SCX_VAR[o.v].sfx+'.png';}
async function scxRender(ws,o){const V=SCX_VAR[o.v];await loadPdfLibs();if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  const host=el('div',{class:'rp-host scx-host','aria-hidden':'true'});const node=scxBuild(ws,o);host.append(node);document.body.append(host);
  try{node.style.width=V.W+'px';node.style.minHeight=V.H+'px';
    await Promise.all([...node.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{const p=staffById(im.dataset.sid);p?im.replaceWith(scxAv(p,true)):im.remove();}):null));
    const h=Math.max(V.H,Math.ceil(node.scrollHeight)),tall=V.H>0&&h>V.H;
    const cv=await html2canvas(node,{scale:V.sc,backgroundColor:SCX_PAL[o.th].canvas,useCORS:true,logging:false,width:V.W,height:h,windowWidth:Math.max(1300,V.W+100)});
    if(cv.width!==V.W*V.sc||cv.height!==h*V.sc)throw {code:'size',msg:'Розмір картинки '+cv.width+'×'+cv.height+' замість '+V.W*V.sc+'×'+h*V.sc};
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob)throw {code:'encode'};return {blob,w:cv.width,h:cv.height,tall};}
  finally{if(!window.__keepScx)host.remove();}}
function scxOpts(){let o={};try{o=JSON.parse(localStorage.getItem('dl.scx')||'{}')||{};}catch(e){}const canH=hasAny(['dev','manager','director']);
  return {v:SCX_VAR[o.v]?o.v:'table',th:o.th==='dark'?'dark':'light',hrs:canH&&o.hrs!==false,grp:o.grp!==false,day:isThisWeekStart(S.weekStart)?todayIdx():0,canH};}
function scExportImg(ws){const o=scxOpts();const save=()=>{try{localStorage.setItem('dl.scx',JSON.stringify({v:o.v,th:o.th,hrs:o.hrs,grp:o.grp}));}catch(e){}};
  const thumb={table:'<rect x="3" y="6" width="26" height="16" rx="2"/><path d="M3 11h26M10 6v16"/>',phone:'<rect x="10" y="2" width="12" height="24" rx="2"/><path d="M13 7h6M13 11h6M13 15h6"/>',day:'<rect x="7" y="3" width="18" height="22" rx="2"/><path d="M11 9h10M11 13h7M11 17h9"/>'};
  const vs=el('div',{class:'scx-vs',role:'radiogroup','aria-label':'Формат'});const opts=el('div',{class:'stack',style:'gap:4px'});const prev=el('div',{class:'scx-prev','aria-label':'Попередній перегляд'});const err=el('p',{class:'iw-err',role:'alert',hidden:true});
  const tog=(id,lbl,key)=>{const c=el('input',{type:'checkbox',class:'ck',id,checked:o[key]?true:null});c.addEventListener('change',()=>{o[key]=c.checked;save();draw();});return el('label',{class:'ck-row',for:id},c,el('span',{text:lbl}));};
  const draw=()=>{vs.replaceChildren(...Object.entries(SCX_VAR).map(([k,v])=>el('button',{type:'button',role:'radio',class:'scx-vc','aria-checked':String(o.v===k),onclick:()=>{o.v=k;save();draw();}},el('span',{class:'scx-vt'},svg(thumb[k])),el('b',{text:v.n}),el('small',{text:v.d}))));
    const th=el('div',{class:'iw-seg',role:'radiogroup','aria-label':'Тема'},[['light','Світла'],['dark','Темна']].map(([k,l])=>el('button',{type:'button',role:'radio',class:'iw-sb','aria-checked':String(o.th===k),onclick:()=>{o.th=k;save();draw();}},l)));
    const day=o.v==='day'?el('div',{class:'iw-seg seven',role:'radiogroup','aria-label':'День'},DS.map((d,i)=>el('button',{type:'button',role:'radio',class:'iw-sb','aria-checked':String(o.day===i),onclick:()=>{o.day=i;draw();}},d))):null;
    opts.replaceChildren(el('fieldset',{class:'iw-fs'},el('legend',{class:'flabel',text:'Тема'}),th),day?el('fieldset',{class:'iw-fs'},el('legend',{class:'flabel',text:'День'}),day):'',o.v==='table'&&o.canH?tog('scxH','Показати години','hrs'):'',o.v==='table'?tog('scxG','Групувати за ролями','grp'):'');
    const V=SCX_VAR[o.v];const node=scxBuild(ws,o);node.style.width=V.W+'px';node.style.minHeight=V.H+'px';const inner=el('div',{class:'scx-pin'},node);prev.replaceChildren(inner);
    requestAnimationFrame(()=>{const k=Math.min(1,(prev.clientWidth-2)/V.W);inner.style.transform='scale('+k+')';inner.style.width=V.W+'px';const h=node.scrollHeight;prev.style.height=Math.min(V.H?h*k:Math.min(h*k,420),640)+'px';});};
  const go=el('button',{class:'btn',type:'button',onclick:async()=>{err.hidden=true;go.disabled=true;const t=go.textContent;go.textContent='Готуємо зображення…';
    try{const r=await scxRender(ws,o);window.__lastPng=r.blob;await saveFile(scxName(ws,o),r.blob);devLog('Графік: PNG «'+SCX_VAR[o.v].n+'» '+dm(ws));if(r.tall)toast('Людей багато, тож картинка вийшла вищою за стандарт');closeSheet();}
    catch(e){console.error(e);err.textContent=(e&&e.msg)||'Не вдалося зібрати зображення.';err.hidden=false;go.textContent='Спробувати ще раз';go.disabled=false;return;}go.disabled=false;go.textContent=t;}},'Завантажити PNG');
  openSheet(el('h2',{text:'Графік картинкою'}),el('p',{class:'muted',style:'margin:0',text:'Тиждень '+dm(ws)+' – '+dm(addDays(ws,6))+'. Картинка однакова з телефону й комп’ютера.'}),vs,opts,prev,err,
    el('div',{class:'btn-pair end'},el('button',{class:'btn ghost',type:'button',onclick:closeSheet},'Скасувати'),go));
  const sh=document.querySelector('#sheetRoot .sheet');if(sh)sh.classList.add('wide');draw();}
/* SCX:END */
function viewSchedule(){
  const out=[];const ws=S.weekStart;
  const we=addDays(ws,6);const fmtD=d=>(+dm(d).slice(0,2))+' '+MON_N[+dm(d).slice(3,5)-1];
  out.push(el('div',{class:'w-per card sc-nav'},el('button',{class:'iconbtn',type:'button','aria-label':'Попередній тиждень',onclick:()=>{S.weekStart=addDays(ws,-7);watchWeek();render();}},svg('<path d="M15 5l-7 7 7 7"/>')),
    el('div',{class:'w-per-c'},el('b',{text:fmtD(ws)+' – '+fmtD(we)}),el('span',{class:'muted small'+(isThisWeek()?' sc-now':''),text:isThisWeek()?'● цей тиждень':(ws<mondayOf(new Date())?'минулий тиждень':'наступний тиждень')})),
    el('button',{class:'iconbtn',type:'button','aria-label':'Наступний тиждень',onclick:()=>{S.weekStart=addDays(ws,7);watchWeek();render();}},svg('<path d="m9 5 7 7-7 7"/>'))));
  if(!S.weekLoaded)return out;
  if(!S.weekExists){
    out.push(el('div',{class:'card empty'},el('h2',{text:'Графіка на цей тиждень ще немає'}),
      canPlan()?el('div',{class:'row',style:'justify-content:center'},
        el('button',{class:'btn',type:'button',onclick:copyPrevWeek},'Скопіювати попередній тиждень'),
        el('button',{class:'btn ghost',type:'button',onclick:scPhoto},'З фото таблиці'),
        el('button',{class:'btn ghost',type:'button',onclick:()=>write(()=>S.db.doc('weeks/'+ws).set({start:ws,days:{}}),'Порожній графік створено')},'Почати з нуля'))
      :el('p',{class:'muted',text:'Керівник додасть його найближчим часом.'})));
    return out;
  }
  const edit=canPlan();const showHrs=hasAny(['dev','manager','director']);const list=schedStaff();const tIdx=isThisWeek()?todayIdx():-1;
  const cnt=i=>list.filter(x=>isWorking(dayValue(x.id,i))).length;
  const IC_D='<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',IC_W='<path d="M4 6h16M4 12h16M4 18h16"/>';
  /* перемикач вигляду — окремим рядком на всю ширину; дії поруч на ПК і під ним на телефоні */
  out.push(el('div',{class:'sc-bar'},el('div',{class:'sg full sc-seg',role:'tablist','aria-label':'Вигляд графіка'},
      el('button',{type:'button',role:'tab','aria-selected':String(S.schedView!=='week'),'aria-pressed':String(S.schedView!=='week'),onclick:()=>{S.schedView='day';render();}},svg(IC_D),el('span',{text:'По днях'})),
      el('button',{type:'button',role:'tab','aria-selected':String(S.schedView==='week'),'aria-pressed':String(S.schedView==='week'),onclick:()=>{S.schedView='week';render();}},svg(IC_W),el('span',{class:'sc-lg',text:'Весь тиждень'}),el('span',{class:'sc-sh',text:'Тиждень'}))),
    el('div',{class:'sc-acts'},!isThisWeek()?el('button',{class:'btn ghost sm',type:'button',onclick:()=>{S.weekStart=mondayOf(new Date());S.day=todayIdx();watchWeek();render();}},svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),' Сьогодні'):null,
      el('button',{class:'btn ghost sm',type:'button',title:'Графік тижня картинкою: таблиця, для телефону або один день','aria-label':'Завантажити графік картинкою PNG',onclick:()=>scExportImg(ws)},svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="m21 17-5-5-9 9"/>'),el('span',{class:'sc-lg',text:' Завантажити PNG'}),el('span',{class:'sc-sh',text:' PNG'})))));
  if(edit)out.push(scToolbar());
  if(S.schedView!=='week'){
    out.push(el('div',{class:'sc-days'},DS.map((d,i)=>{const n=cnt(i);return el('button',{type:'button',class:'sc-day'+(i>=5?' we':'')+(i===tIdx?' now':''),'aria-pressed':String(S.day===i),onclick:()=>{S.day=i;render();}},
      el('small',{text:d}),el('b',{text:String(+dm(addDays(ws,i)).slice(0,2))}),el('span',{class:'sc-dots'},n?Array.from({length:Math.min(n,5)},()=>el('i')):el('em',{text:'—'})));})));
    const n=cnt(S.day);
    out.push(el('div',{class:'row between'},el('span',{style:'font-weight:800;font-size:17px',text:DAYS[S.day]+', '+(+dm(addDays(ws,S.day)).slice(0,2))+' '+MON_N[+dm(addDays(ws,S.day)).slice(3,5)-1]}),el('span',{class:'muted small',text:'на змінах: '+n+(edit?' · торкніться, щоб змінити':'')})));
    out.push(el('div',{class:'stack list'},list.map(s=>personRow(s,S.day,edit))));
  }else{
    const short=p=>p.replace(/:00(?=\D|$)/g,'');const typ=p=>{if(p==='Д')return 'mg';const m=p.match(/(\d{1,2})(?::(\d{2}))?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?/);if(!m)return 'full';const a=+m[1]+(+m[2]||0)/60,b=+m[3]+(+m[4]||0)/60;return b-a>=7?'full':a<12?'am':'pm';};
    const hrs=p=>{if(p==='Д')return 9;const m=p.match(/(\d{1,2})(?::(\d{2}))?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?/);return m?Math.max(0,(+m[3]+(+m[4]||0)/60)-(+m[1]+(+m[2]||0)/60)):0;};
    if(matchMedia('(max-width:700px)').matches){const pr=p=>{const t=p==='Д'?'8:30–17:30':p;const m=t.match(/(\d{1,2})(?::(\d{2}))?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?/);if(!m)return null;return {a:+m[1]+(+m[2]||0)/60,b:+m[3]+(+m[4]||0)/60,ta:m[1]+(m[2]&&m[2]!=='00'?':'+m[2]:''),tb:m[3]+(m[4]&&m[4]!=='00'?':'+m[4]:'')};};
      const H0=7,H1=21;const g=el('div',{class:'scg'});
      g.append(...DS.map((d,i)=>el('span',{class:'scg-h'+(i>=5?' we':'')+(i===tIdx?' now':'')},el('small',{text:d}),el('b',{text:String(+dm(addDays(ws,i)).slice(0,2))}))));
      list.forEach(st=>{let tot=0;
        g.append(el('div',{class:'scg-n'+(S.brush!=null?' paint':''),onclick:S.brush!=null?()=>scPaint(st,[0,1,2,3,4,5,6]):null},avatar(st,'scg-av'),el('b',{text:st.name}),el('small',{class:'scg-t'})));const nEl=g.lastChild.querySelector('.scg-t');
        DS.forEach((_,i)=>{const parts=shiftParts(dayValue(st.id,i));parts.forEach(p=>tot+=hrs(p));const lbl=st.name+', '+DAYS[i]+': '+(parts.length?parts.map(p=>p==='Д'?'8:30–17:30':p).join(', '):'вихідний');
          const kids=[];if(parts.length){const tr=el('span',{class:'scg-tr'});parts.forEach(p=>{const q=pr(p);if(!q)return;tr.append(el('i',{class:'t-'+typ(p),style:'left:'+((q.a-H0)/(H1-H0)*100)+'%;width:'+((q.b-q.a)/(H1-H0)*100)+'%'}));});kids.push(tr);
            kids.push(el('span',{class:'scg-tx'},parts.map(p=>{const q=pr(p);if(!q)return el('span',{class:'t-'+typ(p),text:p});const one=(q.ta+q.tb).length<=4;return el('span',{class:'t-'+typ(p)+(one?'':' two')},one?q.ta+'–'+q.tb:[el('b',{text:q.ta}),el('b',{text:q.tb})]);})));}
          const cls='scg-c'+(i===tIdx?' now':'')+(parts.length?'':' off');g.append(edit?el('button',{class:cls,type:'button','aria-label':lbl,onclick:()=>editShift(st,i)},kids):el('div',{class:cls,'aria-label':lbl},kids));});
        if(showHrs)nEl.textContent=String(Math.round(tot*10)/10).replace('.',',')+' год';});
      g.append(el('span',{class:'scg-n scg-f'},'На зміні'),...DS.map((_,i)=>el('span',{class:'scg-c scg-f'+(i===tIdx?' now':'')},String(cnt(i)))));
      out.push(el('div',{class:'card scg-card'},g,el('div',{class:'sc-leg'},[['am','Ранкова'],['pm','Вечірня'],['full','Повний день'],['mg','Менеджер']].map(([k,l])=>el('span',{class:'t-'+k},el('i'),l)))));
    }else{
    const tb=el('div',{class:'sc-wk'+(showHrs?'':' nosum'),role:'table','aria-label':'Графік на тиждень',style:'--cols:7'});
    tb.append(el('div',{class:'sc-h sc-n',role:'columnheader'},el('span',{text:'Працівник'})));
    DS.forEach((d,i)=>tb.append(el('div',{class:'sc-h'+(i>=5?' we':'')+(i===tIdx?' now':''),role:'columnheader'},el('small',{text:d}),el('b',{text:dm(addDays(ws,i)).slice(0,2)}),el('span',{text:cnt(i)+' на зміні'}))));
    if(showHrs)tb.append(el('div',{class:'sc-h sc-sum',role:'columnheader'},el('small',{text:'За тиждень'})));
    list.forEach((st,r)=>{let tot=0;
      tb.append(el('div',{class:'sc-n sc-row'+(S.brush!=null?' paint':''),role:'rowheader',title:st.name,onclick:S.brush!=null?()=>scPaint(st,[0,1,2,3,4,5,6]):null},avatar(st,'sc-av'),el('span',{class:'sc-nm'},el('b',{text:st.name.split(' ')[0]}),el('small',{text:roleName(st.role)||''}))));
      DS.forEach((_,i)=>{const v=dayValue(st.id,i);const parts=shiftParts(v);parts.forEach(p=>tot+=hrs(p));
        const lbl=st.name+', '+DAYS[i]+': '+(parts.length?parts.map(p=>p==='Д'?'8:30–17:30':p).join(', '):'вихідний');
        const SIC={am:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',pm:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',full:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',mg:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>'};
        const fmt=p=>{const t=p==='Д'?'8:30–17:30':p;const m=t.match(/(\d{1,2}(?::\d{2})?)\s*[–-]\s*(\d{1,2}(?::\d{2})?)/);return m?[m[1].includes(':')?m[1]:m[1]+':00',m[2].includes(':')?m[2]:m[2]+':00']:[t,''];};
        const kids=parts.length?parts.map(p=>{const ty=typ(p);const [a,b]=fmt(p);return el('span',{class:'sc-p t-'+ty},el('span',{class:'sc-pi'},svg(SIC[ty])),el('span',{class:'sc-pt'},el('b',{text:a+(b?'–'+b:'')}),el('em',{text:(Math.round(hrs(p)*10)/10+'').replace('.',',')+' год'})));}):[el('span',{class:'sc-off',text:'—'})];
        const cls='sc-c'+(i===tIdx?' now':'')+(i>=5?' we':'');
        tb.append(edit?el('button',{class:cls,type:'button','aria-label':lbl,onclick:()=>editShift(st,i)},kids):el('div',{class:cls,role:'cell','aria-label':lbl},kids));});
      if(showHrs)tb.append(el('div',{class:'sc-c sc-sum'},el('b',{text:String(Math.round(tot*10)/10).replace('.',',')}),el('small',{text:'год'}),el('span',{class:'sc-hb'},el('i',{style:'width:'+Math.min(100,tot/45*100)+'%'}))));});
    tb.append(el('div',{class:'sc-n sc-foot'},el('b',{text:'На змінах'})));
    DS.forEach((_,i)=>tb.append(el('div',{class:'sc-c sc-foot'+(i===tIdx?' now':'')},el('b',{text:String(cnt(i))}))));if(showHrs)tb.append(el('div',{class:'sc-c sc-foot sc-sum'}));
    const wrap=el('div',{class:'card sc-card'},el('div',{class:'sc-scroll'},tb),
      el('div',{class:'sc-leg'},[['am','Ранкова до 13:00'],['pm','Вечірня після 13:00'],['full','Повний день'],['mg','Менеджер 8:30–17:30']].map(([k,l])=>el('span',{class:'t-'+k},el('i'),l)),edit?el('span',{class:'muted',text:'· торкніться клітинки, щоб змінити'}):null));
    out.push(wrap);
    }
    if(tIdx>=0)setTimeout(()=>{const sc=document.querySelector('.sc-scroll'),c=document.querySelector('.sc-h.now');if(sc&&c&&sc.scrollWidth>sc.clientWidth)sc.scrollLeft=Math.max(0,c.offsetLeft-120);},60);
  }
  {const rc=respCard(ws,canPlan(),isThisWeek()?todayIdx():-1);if(rc)out.push(rc);}
  return out;
}
