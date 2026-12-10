// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Обладнання по будинках (вкладка в Плановому ТО)

/* ---------- Обладнання по будинках (вкладка в Плановому ТО) ---------- */
const EQ_BN={'1.1':'Medical Space','1.2':'Lucky Space Invest','1.3':'Lucky Office Rent','2':'Lucky Offices Investment','4':'Coworking'};
function eqBL(b){return /^\d/.test(b)?'Будинок '+b:b;}
/* генератори та інше, що живить цей будинок з іншого місця */
function eqFeeds(b){return (S.eq||[]).filter(x=>x.bld!==b&&(x.feeds||[]).includes(b));}
/* ТО, прив'язане до цього обладнання; старі картки без прив'язки — за системою й будинком */
function eqTo(x){return (S.pm||[]).filter(t=>t.equipId?t.equipId===x.id:t.cat===x.cat&&t.bld===x.bld).sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999'));}
function eqView(){const L=S.eq||[];const B=PM_BLD.includes(S.eqB)?S.eqB:'1.1';const out=[];const PLUS='<path d="M12 5v14M5 12h14"/>';
  const cnt=g=>g.reduce((a,x)=>a+(+x.qty||1),0);const catC=id=>pmCat(id).c;
  out.push(el('div',{class:'eq-bs',role:'group','aria-label':'Будинок'},PM_BLD.map(b=>{const bi=L.filter(x=>x.bld===b);const bc=[...new Set(bi.map(x=>x.cat))];
    return el('button',{type:'button',class:'eq-b','aria-pressed':String(B===b),onclick:()=>{S.eqB=b;S.eqC='all';render();}},
      el('span',{class:'eq-bn',text:b}),el('span',{class:'eq-bt',text:EQ_BN[b]||(/^\d/.test(b)?'Будинок':'Зона')}),
      el('span',{class:'eq-bf'},el('small',{text:bi.length?cnt(bi)+' од.':'порожньо'}),el('span',{class:'eq-dots'},bc.slice(0,5).map(id=>el('i',{style:'--cc:'+catC(id)})))));})));
  const its=L.filter(x=>x.bld===B);const cats=PM_CAT.filter(c=>its.some(x=>x.cat===c.id));const C=S.eqC&&cats.some(c=>c.id===S.eqC)?S.eqC:'all';const fd=eqFeeds(B);
  out.push(el('section',{class:'sos-hero eq-hero'},el('div',{class:'eq-hl'},el('span',{class:'eyebrow',text:'Обладнання'}),el('h2',{text:eqBL(B)}),EQ_BN[B]?el('p',{class:'eq-hn',text:EQ_BN[B]}):null,
      el('div',{class:'eq-kpi'},[[cnt(its),'одиниць'],[cats.length,'систем'],[its.filter(x=>eqTo(x).some(t=>t.next)).length,'з ТО']].map(([n,l])=>el('span',{},el('b',{text:String(n)}),el('small',{text:l})))),
      fd.length?el('p',{class:'eq-pw'},svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),'Живлення: ',...fd.map((g,i)=>el('button',{type:'button',class:'plink inl',onclick:()=>eqSheet(g)},i?', ':'',el('span',{text:g.name+' ('+eqBL(g.bld)+')'})))):null),
    el('button',{class:'btn eq-add',type:'button',onclick:()=>eqSheet(null,{bld:B,cat:C!=='all'?C:''})},svg(PLUS),' Додати')));
  if(!its.length){out.push(el('div',{class:'card eq-empty'},el('span',{class:'sos-ti',style:'--cc:var(--accent)'},svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>')),
    el('b',{text:'У '+(/^\d/.test(B)?'будинку '+B:B)+' ще немає обладнання'}),el('p',{class:'muted',text:'Вентустановки, блоки на даху, насосна, щитові, генератори.'}),
    el('button',{class:'btn',type:'button',onclick:()=>eqSheet(null,{bld:B})},'+ Додати перше')));return out;}
  if(cats.length>1)out.push(el('div',{class:'eq-cs',role:'group','aria-label':'Система'},
    el('button',{type:'button',class:'eq-c','aria-pressed':String(C==='all'),onclick:()=>{S.eqC='all';render();}},el('span',{text:'Усі'}),el('b',{class:'eq-cn',text:String(cnt(its))})),
    cats.map(c=>el('button',{type:'button',class:'eq-c','aria-pressed':String(C===c.id),style:'--cc:'+c.c,onclick:()=>{S.eqC=C===c.id?'all':c.id;render();}},
      el('span',{class:'sos-ti xs'},svg(c.ic)),el('span',{text:pmCN(c.id)}),el('b',{class:'eq-cn',text:String(cnt(its.filter(x=>x.cat===c.id)))})))));
  cats.filter(c=>C==='all'||c.id===C).forEach(c=>{const g=its.filter(x=>x.cat===c.id).sort((a,b)=>(a.name||'').localeCompare(b.name||''));
    out.push(el('section',{class:'card eq-g',style:'--cc:'+c.c},
      el('div',{class:'eq-gh'},el('span',{class:'sos-ti sm'},svg(c.ic)),el('b',{text:pmCN(c.id)}),el('span',{class:'eq-q',text:cnt(g)+' од.'}),
        el('button',{class:'btn ghost sm eq-gp',type:'button','aria-label':'Додати в '+pmCN(c.id),onclick:()=>eqSheet(null,{bld:B,cat:c.id})},svg(PLUS))),
      el('div',{class:'eq-list'},g.map(x=>{const t=eqTo(x).find(t=>t.next);const st=t?pmStatus(t):null;
        return el('button',{type:'button',class:'eq-it',onclick:()=>eqSheet(x)},
          el('span',{class:'eq-ic'},(x.ph||[]).length?el('img',{src:x.ph[0].thumb,alt:''}):svg(c.ic)),
          el('span',{class:'eq-nm'},el('span',{class:'eq-t'},el('b',{text:x.name}),(+x.qty||1)>1?el('span',{class:'eq-qty',text:'×'+x.qty}):null),
            el('small',{class:'eq-m',text:[x.place,x.brand,x.org].filter(Boolean).join(' · ')||'Деталі не вказано'}),
            (x.feeds||[]).length?el('small',{class:'eq-fd',text:'Живить: '+x.feeds.map(eqBL).join(', ')}):null),
          el('span',{class:'eq-to'},t?el('span',{class:'pill t-'+st[1],title:t.title},el('i'),'ТО '+dm(t.next)):el('span',{class:'pill eq-none',text:'Без ТО'})));}))));});
  return out;}
function eqSheet(x,pre){if(!pmCan())return;const isNew=!x;x=x||{cat:'',qty:1,feeds:[],...(pre||{})};const ph=(x.ph||[]).slice();const feeds=(x.feeds||[]).slice();let busy=false;const st={cat:x.cat||''};
  const cat=el('select',{id:'eqC'},el('option',{value:'',text:'— оберіть систему —'}),PM_CAT.map(c=>el('option',{value:c.id,text:pmCN(c.id)})));cat.value=st.cat;
  const nm=el('input',{id:'eqN',value:x.name||'',placeholder:'Напр.: Вентустановка Aerostar / Дизель-генератор №1',maxlength:'120'});
  const qt=el('input',{id:'eqQ',type:'number',min:'1',step:'1',inputmode:'numeric',value:String(x.qty||1)});
  const bl=el('select',{id:'eqB'},[...PM_BLD,...(x.bld&&!PM_BLD.includes(x.bld)?[x.bld]:[])].map(b=>el('option',{value:b,text:eqBL(b)})));bl.value=x.bld||'1.1';
  const pl=el('input',{id:'eqP',value:x.place||'',placeholder:'Покрівля, підвал, 3 поверх…'});
  const br=el('input',{id:'eqBr',value:x.brand||'',placeholder:'Марка, модель'});const sn=el('input',{id:'eqS',value:x.serial||'',placeholder:'Серійний / інвентарний №'});
  const orgs=[...new Set([...(S.pm||[]).map(i=>i.org),...(S.eq||[]).map(i=>i.org)].filter(Boolean))];
  const og=el('input',{id:'eqO',value:x.org||'',placeholder:'Хто обслуговує',list:'eqOrgs'});const ogl=el('datalist',{id:'eqOrgs'},orgs.map(o=>el('option',{value:o})));
  const nt=el('textarea',{id:'eqT',rows:'3',placeholder:'Потужність, особливості, контакти сервісу…'});nt.value=x.note||'';
  const fdBox=el('div',{class:'pm-rems'},PM_BLD.filter(b=>/^\d/.test(b)||b==='Паркінг').map(b=>el('button',{type:'button',class:'pm-rem','aria-pressed':String(feeds.includes(b)),onclick:e=>{const i=feeds.indexOf(b);if(i>=0)feeds.splice(i,1);else feeds.push(b);e.currentTarget.setAttribute('aria-pressed',String(i<0));}},eqBL(b))));
  const fdWrap=el('div',{class:'stack',style:'gap:6px'},el('span',{class:'flabel',text:'Живить будинки (для генераторів, ТП, щитових)'}),fdBox);fdWrap.hidden=st.cat!=='energy';
  cat.addEventListener('change',()=>{st.cat=cat.value;fdWrap.hidden=st.cat!=='energy';});
  const box=el('div',{class:'thumbs'});const draw=()=>box.replaceChildren(...ph.map((p,i)=>el('span',{class:'thumb rm'},el('button',{type:'button',class:'thumb','aria-label':'Відкрити фото',onclick:()=>viewPhoto(p.id)},el('img',{src:p.thumb,alt:''})),
      el('button',{type:'button',class:'x','aria-label':'Прибрати фото',onclick:()=>{ph.splice(i,1);draw();}},'×'))),
    ...(ph.length<6?[el('button',{type:'button',class:'thumb sz-add','aria-label':'Додати фото',onclick:async()=>{if(busy)return;const f=await pickPhoto();if(!f||busy||ph.length>=6)return;busy=true;try{const img=await loadImg(f);
      const r=await S.db.collection('photos').add({equip:x.id||'new',img:shrinkFit(img),by:S.myId,at:Date.now()});ph.push({id:r.id,thumb:shrink(img,160,.55)});}catch(e){toast('Не вдалося додати фото');}busy=false;draw();}},svg(I_CAM))]:[]));draw();
  const tos=isNew?[]:eqTo(x);
  openSheet(el('h2',{text:isNew?'Нове обладнання':x.name}),
    el('div',{class:'grid2'},el('label',{for:'eqC'},'Система',cat),el('label',{for:'eqB'},'Будинок / зона',bl)),
    el('label',{for:'eqN'},'Назва',nm),
    el('div',{class:'grid2'},el('label',{for:'eqQ'},'Кількість',qt),el('label',{for:'eqP'},'Де стоїть',pl)),
    el('div',{class:'grid2'},el('label',{for:'eqBr'},'Марка, модель',br),el('label',{for:'eqS'},'Серійний №',sn)),
    el('label',{for:'eqO'},'Сервісна організація',og,ogl),fdWrap,
    el('label',{for:'eqT'},'Примітка',nt),el('div',{class:'flabel',text:'Фото (табличка, загальний вигляд)'}),box,
    isNew?null:el('div',{class:'stack',style:'gap:6px'},el('span',{class:'flabel',text:'Планове ТО ('+pmCN(x.cat)+', '+eqBL(x.bld)+')'}),
      tos.length?tos.map(t=>el('button',{type:'button',class:'eq-tol',onclick:()=>{closeSheet();pmDetail(t.id);}},el('b',{text:t.title}),el('small',{class:'muted',text:t.next?'наступне '+dm(t.next):'наступне не призначено'}))):el('p',{class:'muted small',style:'margin:0',text:'Записів ТО для цієї системи в будинку ще немає.'}),
      el('button',{class:'btn ghost sm',type:'button',onclick:()=>{closeSheet();pmEdit(null,x.cat,{title:x.name,bld:x.bld,place:x.place||'',org:x.org||'',equipId:x.id});}},'+ Записати ТО')),
    el('div',{class:'row'},el('button',{class:'btn',type:'button',style:'flex:1',onclick:()=>{if(busy){toast('Зачекайте, фото ще завантажується');return;}const n=nm.value.trim();
        if(!st.cat){toast('Оберіть систему');return;}if(!n){toast('Вкажіть назву');nm.focus();return;}
        const q=Math.min(999,Math.max(1,Math.round(+qt.value)||1));
        const d={cat:st.cat,name:n,qty:q,bld:bl.value,place:pl.value.trim(),brand:br.value.trim(),serial:sn.value.trim(),org:og.value.trim(),note:nt.value.trim(),feeds:st.cat==='energy'?feeds.filter(b=>b!==bl.value):[],ph,editedBy:S.myId,editedAt:Date.now()};closeSheet();
        S.eqB=d.bld;
        if(isNew)write(()=>S.db.collection('equip').add({...d,by:S.myId,at:Date.now()}),'Обладнання додано');
        else write(()=>S.db.doc('equip/'+x.id).update(d),'Збережено');}},isNew?'Додати':'Зберегти'),
      isNew?null:el('button',{class:'btn danger',type:'button',onclick:()=>confirmSheet('Видалити «'+x.name+'» зі списку обладнання?','Видалити',()=>write(async()=>{await S.db.doc('equip/'+x.id).delete();for(const p of x.ph||[])try{await S.db.doc('photos/'+p.id).delete();}catch(e){}},'Видалено'))},'Видалити')),
    el('button',{class:'btn ghost',type:'button',onclick:closeSheet},'Скасувати'));}
function pmUkStaff(){const UKR=['manager','senior','engineer','director','dev'];return S.staff.filter(s=>UKR.includes(s.role)||UKR.includes(s.extraRole));}
function pmRespSel(id,cur){const uk=pmUkStaff();const rest=sortedStaff().filter(s=>!uk.includes(s));
  const s=el('select',{id},el('option',{value:'',text:'— не призначено —'}),el('optgroup',{label:'Facility'},uk.map(x=>el('option',{value:x.id,text:x.name}))),rest.length?el('optgroup',{label:'Інші працівники'},rest.map(x=>el('option',{value:x.id,text:x.name+' · '+(ROLE_NAME[x.role]||'')}))):null);s.value=cur||'';return s;}
function pmRemBox(rem){return el('div',{class:'pm-rems'},PM_REM.map(d=>el('button',{type:'button',class:'pm-rem','aria-pressed':String(rem.includes(d)),onclick:e=>{const i=rem.indexOf(d);if(i>=0)rem.splice(i,1);else rem.push(d);e.currentTarget.setAttribute('aria-pressed',String(i<0));}},d?'за '+d+' '+plural(d,'день','дні','днів'):'у день ТО')));}
function pmWhoBox(ids){return el('div',{class:'pm-who'},pmUkStaff().map(s=>el('button',{type:'button',class:'pm-wb','aria-pressed':String(ids.includes(s.id)),title:s.email?s.email:'пошту не вказано — тільки в застосунку',onclick:e=>{const i=ids.indexOf(s.id);if(i>=0)ids.splice(i,1);else ids.push(s.id);e.currentTarget.setAttribute('aria-pressed',String(i<0));}},avatar(s),el('span',{text:s.name.split(' ')[0]}),s.email?null:el('small',{text:'без пошти'}))));}
function pmResBox(state){const box=el('div',{class:'sos-sevs'},[[true,'Успішно','#1baf7a','обладнання працює штатно'],[false,'Неуспішно','#d03b3b','виявлено несправність / не завершено']].map(([v,l,c,s])=>el('button',{type:'button',class:'sos-sb','aria-pressed':String(state.ok===v),style:'--sc:'+c,onclick:e=>{state.ok=v;box.querySelectorAll('.sos-sb').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));}},el('b',{},el('i'),l),el('small',{text:s}))));return box;}
/* Періодичність: при виборі сама рахує наступну дату від дати ТО */
function pmPerBox(state,onPick){const box=el('div',{class:'pm-rems'},PM_PER.map(([n,l])=>el('button',{type:'button',class:'pm-rem','aria-pressed':String(state.per===n),onclick:e=>{state.per=n;box.querySelectorAll('.pm-rem').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));onPick(n);}},l)));return box;}
/* Нове ТО або редагування картки */
function pmEdit(x,cat,pre){if(!pmCan())return;const isNew=!x;const m=myStaff();x=x||{cat:cat||'',rem:PM_REM.slice(),notify:m?[m.id]:[],per:null,...(pre||{})};const rem=(x.rem||PM_REM).slice();const who=(x.notify||[]).slice();const st={ok:true,per:x.per==null?null:+x.per};
  const catBox=el('div',{class:'sos-pick'},PM_CAT.map(c=>el('button',{type:'button',class:'sos-pc','aria-pressed':String(x.cat===c.id),style:'--cc:'+c.c,onclick:e=>{x.cat=c.id;catBox.querySelectorAll('.sos-pc').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));otherHint.hidden=c.id!=='other';}},el('span',{class:'sos-ti sm'},svg(c.ic)),el('span',{text:c.n}))));
  const otherHint=el('p',{class:'muted small',style:'margin:-4px 0 0',text:'Для «Інше» обов’язково вкажіть, що саме обслуговували, і за потреби — критерії в коментарі.'});otherHint.hidden=x.cat!=='other';
  const ti=el('input',{id:'pmT',value:x.title||'',placeholder:'Напр.: Ліфт №2, Буд. 3 / Чилер на даху / Вогнегасники 2 поверх',maxlength:'120'});
  const bl=el('select',{id:'pmB'},el('option',{value:'',text:'— не вказано —'}),PM_BLD.map(b=>el('option',{value:b,text:/^\d/.test(b)?'Будинок '+b:b})));bl.value=x.bld||'';
  const pl=el('input',{id:'pmP',value:x.place||'',placeholder:'Поверх, приміщення'});
  /* вибір обладнання будинку: підставляє систему, назву, місце й організацію */
  let eqId=x.equipId||null;const auto={t:null,p:null,o:null};const eqs=el('select',{id:'pmE'});const eqFill=()=>{const L=(S.eq||[]).filter(e=>e.bld===bl.value).sort((a,b)=>pmCN(a.cat).localeCompare(pmCN(b.cat))||(a.name||'').localeCompare(b.name||''));
    eqs.replaceChildren(el('option',{value:'',text:bl.value?(L.length?'— оберіть обладнання ('+L.length+') —':'— у цьому будинку обладнання не внесено —'):'— спершу оберіть будинок —'}),...L.map(e=>el('option',{value:e.id,text:pmCN(e.cat)+' · '+e.name+((+e.qty||1)>1?' ×'+e.qty:'')})));eqs.value=eqId||'';eqs.disabled=!L.length;};
  bl.addEventListener('change',()=>{const e=(S.eq||[]).find(i=>i.id===eqId);if(e&&e.bld!==bl.value)eqId=null;eqFill();});
  /* підставляємо лише в порожні поля або ті, що вже заповнила попередня підстановка */
  const put=(inp,k,v)=>{if(v&&(!inp.value.trim()||inp.value===auto[k])){inp.value=v;auto[k]=v;}};
  eqs.addEventListener('change',()=>{const e=(S.eq||[]).find(i=>i.id===eqs.value);eqId=e?e.id:null;if(!e)return;
    x.cat=e.cat;catBox.querySelectorAll('.sos-pc').forEach((b,i)=>b.setAttribute('aria-pressed',String(PM_CAT[i].id===e.cat)));otherHint.hidden=e.cat!=='other';
    put(ti,'t',e.name);put(pl,'p',e.place);put(og,'o',e.org);toast('Підставлено дані обладнання');});
  const orgs=[...new Set((S.pm||[]).flatMap(i=>[i.org,...(i.hist||[]).map(h=>h.org)]).filter(Boolean))];
  const og=el('input',{id:'pmO',value:x.org||'',placeholder:'Підрядник або «власними силами»',list:'pmOrgs'});const ogl=el('datalist',{id:'pmOrgs'},orgs.map(o=>el('option',{value:o})));
  const rs=pmRespSel('pmR',x.resp);
  const today=ymd(new Date());
  const dd=el('input',{id:'pmD',type:'date',max:today});dd.value=isNew?today:'';
  const nt=el('textarea',{id:'pmN',rows:'3',placeholder:'Що зроблено, замінені деталі, показники, інші критерії…'});
  const nx=el('input',{id:'pmX',type:'date'});nx.value=x.next||'';
  const perBox=pmPerBox(st,n=>{if(n)nx.value=pmAddM(dd.value||today,n);});
  const doneBlock=isNew?[el('span',{class:'flabel',text:'Проведене обслуговування'}),el('label',{for:'pmD'},'Дата ТО (порожньо — лише запланувати)',dd),el('span',{class:'flabel',text:'Результат'}),pmResBox(st),el('label',{for:'pmN'},'Коментар',nt)]:[];
  eqFill();
  openSheet(el('h2',{text:isNew?'Записати ТО':'Редагувати картку ТО'}),
    el('div',{class:'grid2 pm-eqrow'},el('label',{for:'pmB'},'1. Будинок / зона',bl),el('label',{for:'pmE'},'2. Обладнання (заповнить решту)',eqs)),
    el('span',{class:'flabel',text:'Інженерна система'}),catBox,otherHint,
    el('div',{class:'grid2'},el('label',{for:'pmT'},'Що обслуговували',ti),el('label',{for:'pmP'},'Точне місце',pl)),
    el('div',{class:'grid2'},el('label',{for:'pmR'},'Відповідальний',rs),el('label',{for:'pmO'},'Організація',og,ogl)),
    ...doneBlock,
    el('span',{class:'flabel',text:'Як часто проводиться ТО'}),perBox,
    el('label',{for:'pmX'},'Наступне ТО',nx),
    el('span',{class:'flabel',text:'Нагадування'}),pmRemBox(rem),
    el('span',{class:'flabel',text:'Кому нагадати (у застосунку та на пошту)'}),pmWhoBox(who),
    el('div',{class:'row'},el('button',{class:'btn',type:'button',style:'flex:1',onclick:()=>{const t=ti.value.trim();
      if(!x.cat){toast('Оберіть інженерну систему');return;}if(!t){toast(x.cat==='other'?'Вкажіть, що саме обслуговували':'Вкажіть, що обслуговували');ti.focus();return;}
      if(isNew&&!dd.value&&!nx.value){toast('Вкажіть дату проведеного або наступного ТО');return;}
      if(isNew&&dd.value&&dd.value>today){toast('Дата проведеного ТО не може бути в майбутньому');return;}
      if(rs.value&&!who.includes(rs.value))who.push(rs.value);
      const d={cat:x.cat,title:t,bld:bl.value,place:pl.value.trim(),org:og.value.trim(),resp:rs.value||null,per:st.per,next:nx.value||'',rem:rem.slice().sort((a,b)=>b-a),notify:who,equipId:eqId||null};closeSheet();
      if(isNew){const hist=dd.value?[{date:dd.value,ok:st.ok,note:nt.value.trim(),resp:d.resp,org:d.org,by:m?m.id:null,at:Date.now(),prevNext:'',nextSet:d.next}]:[];
        write(()=>S.db.collection('maint').add({...d,hist,sent:[],at:Date.now(),by:S.myId,sid:m?m.id:null}),dd.value?'ТО записано':'ТО заплановано');}
      else write(()=>S.db.doc('maint/'+x.id).update({...d,sent:d.next===x.next?(x.sent||[]):[],editedAt:Date.now()}),'Збережено');}},isNew?'Зберегти':'Зберегти зміни'),
      !isNew?el('button',{class:'btn danger',type:'button',onclick:()=>confirmSheet('Видалити картку «'+x.title+'» разом з усією історією ТО?','Видалити',()=>write(()=>S.db.doc('maint/'+x.id).delete(),'Видалено'))},'Видалити'):null),
    el('button',{class:'btn ghost',type:'button',onclick:closeSheet},'Скасувати'));}
/* Записати проведене ТО (idx == null) або редагувати запис історії (idx — його номер) */
function pmDone(x,idx){if(!pmCan())return;const m=myStaff();const today=ymd(new Date());const hist=(x.hist||[]).slice();const E=idx!=null?hist[idx]:null;const st={ok:E?E.ok!==false:true,per:x.per==null?null:+x.per};
  const dd=el('input',{id:'pmD2',type:'date',max:today});dd.value=E?E.date:today;
  const rs=pmRespSel('pmR2',E?E.resp:x.resp);
  const og=el('input',{id:'pmO2',value:E?(E.org||''):(x.org||''),placeholder:'Підрядник або «власними силами»'});
  const nt=el('textarea',{id:'pmN2',rows:'3',placeholder:'Що зроблено, замінені деталі, показники, інші критерії…'});nt.value=E?(E.note||''):'';
  const nx=el('input',{id:'pmX2',type:'date'});
  const prevGap=(()=>{if(x.next&&hist.length){const a=parseYmd(hist[hist.length-1].date),b=parseYmd(x.next);return Math.round((b-a)/864e5);}return null;})();
  if(E)nx.value=x.next||'';else if(st.per)nx.value=pmAddM(today,st.per);else if(prevGap&&prevGap>0)nx.value=addDays(today,prevGap);
  dd.addEventListener('change',()=>{if(!E&&st.per)nx.value=pmAddM(dd.value||today,st.per);});
  const perBox=pmPerBox(st,n=>{if(n)nx.value=pmAddM(dd.value||today,n);});
  openSheet(el('h2',{text:E?'Редагувати запис ТО':'Проведене ТО'}),el('p',{class:'muted',style:'margin:-6px 0 4px',text:x.title+(pmWhere(x)?' · '+pmWhere(x):'')}),
    el('div',{class:'grid2'},el('label',{for:'pmD2'},'Дата ТО',dd),el('label',{for:'pmR2'},'Відповідальний',rs)),
    el('label',{for:'pmO2'},'Організація',og),el('span',{class:'flabel',text:'Результат'}),pmResBox(st),el('label',{for:'pmN2'},'Коментар',nt),
    el('span',{class:'flabel',text:'Як часто проводиться ТО'}),perBox,
    el('label',{for:'pmX2'},'Наступне ТО'+(!E&&!st.per&&prevGap?' (підставлено той самий інтервал — '+prevGap+' дн.)':''),nx),
    el('div',{class:'row'},el('button',{class:'btn',type:'button',style:'flex:1',onclick:()=>{if(!dd.value){toast('Вкажіть дату ТО');return;}if(dd.value>today){toast('Дата ТО не може бути в майбутньому');return;}
      const h={...(E||{}),date:dd.value,ok:st.ok,note:nt.value.trim(),resp:rs.value||null,org:og.value.trim()};
      if(E){h.editedAt=Date.now();h.editedBy=m?m.id:null;hist[idx]=h;}else{h.by=m?m.id:null;h.at=Date.now();h.prevNext=x.next||'';h.nextSet=nx.value||'';hist.push(h);}
      hist.sort((a,b)=>a.date.localeCompare(b.date)||(a.at||0)-(b.at||0));
      const notify=(x.notify||[]).slice();if(h.resp&&!notify.includes(h.resp))notify.push(h.resp);
      const upd={hist,per:st.per,next:nx.value||'',notify,editedAt:Date.now()};if(nx.value!==x.next)upd.sent=[];
      if(!E){upd.resp=h.resp||x.resp||null;upd.org=h.org||x.org||'';}
      closeSheet();write(()=>S.db.doc('maint/'+x.id).update(upd),E?'Запис оновлено':(st.ok?'ТО записано':'Записано: ТО неуспішне'));}},'Зберегти'),
      el('button',{class:'btn ghost',type:'button',onclick:closeSheet},'Скасувати')));}
/* Деталізація одного проведеного ТО */
function pmHistDetail(x,idx){const h=(x.hist||[])[idx];if(!h)return;const c=pmCat(x.cat);const w=staffById(h.resp);const by=staffById(h.by);const eb=h.editedBy&&staffById(h.editedBy);const can=pmCan();
  const ontime=h.prevNext?(h.date<=h.prevNext?'вчасно (план '+pmFull(h.prevNext)+')':'із запізненням на '+Math.round((parseYmd(h.date)-parseYmd(h.prevNext))/864e5)+' дн. (план '+pmFull(h.prevNext)+')'):null;
  openSheet(el('div',{class:'sos-dh',style:'--cc:'+c.c+';--sc:'+(h.ok===false?'#d03b3b':'#1baf7a')},el('span',{class:'sos-ti big'},svg(c.ic)),el('div',{class:'grow'},el('span',{class:'muted small',text:x.title+(pmWhere(x)?' · '+pmWhere(x):'')}),
      el('h2',{style:'margin:2px 0 6px',text:'ТО '+pmFull(h.date)}),el('span',{class:'pill t-'+(h.ok===false?'law':'ok')},el('i'),h.ok===false?'Неуспішно':'Успішно'))),
    el('div',{class:'dz-info'},[['Система',pmCN(x.cat)],['Відповідальний',w?w.name:'не вказано'],['Організація',h.org||'—'],['Місце',pmWhere(x)||'—'],
      ontime?['Строк',ontime]:null,h.nextSet?['Наступне ТО призначено на',pmFull(h.nextSet)]:null,
      (by||h.at>1e12)?['Запис вніс',[by?by.name:'',h.at>1e12?dm(ymd(new Date(h.at)))+' '+hm(h.at):''].filter(Boolean).join(' · ')]:null,eb?['Змінено',eb.name+' · '+dm(ymd(new Date(h.editedAt)))+' '+hm(h.editedAt)]:null].filter(Boolean).map(([a,b])=>el('div',{},el('small',{text:a}),el('b',{text:b})))),
    el('span',{class:'flabel',text:'Коментар'}),h.note?el('p',{class:'sos-desc',text:h.note}):el('p',{class:'muted',style:'margin:0',text:'Коментар не залишили.'}),
    can?el('div',{class:'row'},el('button',{class:'btn ghost',type:'button',style:'flex:1',onclick:()=>{closeSheet();setTimeout(()=>pmDone(x,idx),220);}},'Редагувати запис'),
      el('button',{class:'btn danger',type:'button',onclick:()=>pmHistDel(x,idx)},'Видалити запис')):null,
    el('button',{class:'btn ghost',type:'button',onclick:()=>{closeSheet();setTimeout(()=>pmDetail(x.id),220);}},'← До картки'));}
function pmHistDel(x,idx){const hist=(x.hist||[]).slice();const h=hist[idx];if(!h)return;const last=idx===hist.length-1;const revert=last&&h.nextSet!=null&&h.prevNext!=null&&x.next===h.nextSet&&h.prevNext;
  confirmSheet('Видалити запис ТО від '+pmFull(h.date)+'?'+(revert?' Дата наступного ТО повернеться на '+pmFull(h.prevNext)+'.':''),'Видалити',()=>{hist.splice(idx,1);const upd={hist,editedAt:Date.now()};if(revert){upd.next=h.prevNext;upd.sent=[];}
    write(()=>S.db.doc('maint/'+x.id).update(upd),'Запис ТО видалено');});}
function pmDetail(id){const x=(S.pm||[]).find(i=>i.id===id);if(!x)return;const c=pmCat(x.cat);const st=pmStatus(x);const r=x.resp&&staffById(x.resp);const can=pmCan();
  const hist=(x.hist||[]).map((h,i)=>[h,i]).reverse();
  openSheet(el('div',{class:'sos-dh',style:'--cc:'+c.c+';--sc:'+st[2]},el('span',{class:'sos-ti big'},svg(c.ic)),el('div',{class:'grow'},el('span',{class:'muted small',text:[pmCN(x.cat),pmWhere(x)].filter(Boolean).join(' · ')}),el('h2',{style:'margin:2px 0 6px',text:x.title}),
      el('div',{class:'row',style:'gap:6px;flex-wrap:wrap'},el('span',{class:'pill t-'+st[1]},el('i'),x.next?'Наступне '+pmFull(x.next)+' · '+st[0]:'Наступне не призначено')))),
    el('div',{class:'dz-info'},[['Відповідальний',r?r.name:'не призначено'],['Організація',x.org||'—'],['Періодичність',pmPerN(x.per)||'не вказано'],['Нагадування',(x.rem||[]).length?(x.rem||[]).map(d=>d?d+' дн.':'в день ТО').join(', '):'вимкнено'],['Кому нагадувати',(x.notify||[]).map(i=>(staffById(i)||{}).name).filter(Boolean).join(', ')||'—']].map(([a,b])=>el('div',{},el('small',{text:a}),el('b',{text:b})))),
    el('div',{class:'sos-tl'},el('span',{class:'flabel',text:'Історія обслуговування · '+hist.length}),
      hist.length?hist.map(([h,i])=>{const w=staffById(h.resp);return el('button',{type:'button',class:'sos-ti-r pm-hr '+(h.ok===false?'s-open':'s-done'),onclick:()=>{closeSheet();setTimeout(()=>pmHistDetail(x,i),220);}},el('i'),el('span',{},el('b',{text:pmFull(h.date)+' · '+(h.ok===false?'неуспішно':'успішно')}),
        el('small',{text:[w?w.name:'',h.org].filter(Boolean).join(' · ')||'—'}),h.note?el('span',{class:'pm-note',text:h.note}):null),el('span',{class:'pm-hgo','aria-hidden':'true',text:'›'}));}):el('p',{class:'muted small',style:'margin:4px 0',text:'Проведених ТО ще не записано.'})),
    can?el('div',{class:'row',style:'flex-wrap:wrap'},el('button',{class:'btn',type:'button',style:'flex:1',onclick:()=>{closeSheet();setTimeout(()=>pmDone(x),220);}},'✓ Записати проведене ТО')):null,
    el('div',{class:'row'},can?el('button',{class:'btn ghost',type:'button',style:'flex:1',onclick:()=>{closeSheet();setTimeout(()=>pmEdit(x),220);}},'Редагувати'):null,el('button',{class:'btn ghost',type:'button',style:can?null:'flex:1',onclick:closeSheet},'Закрити')));}
/* ТО конкретного працівника — у профілі та задачах */
function pmPersonCard(sid,title){const L=pmMine(sid);if(!L.length)return null;
  return el('div',{class:'card pf-card pm-mine'},el('div',{class:'pf-ch'},el('b',{text:title||'Планове ТО'}),el('span',{class:'pf-cnt',text:String(L.length)})),
    el('div',{class:'stack',style:'gap:6px'},L.map(x=>{const c=pmCat(x.cat);const st=pmStatus(x);return el('button',{type:'button',class:'pm-mr',style:'--cc:'+c.c+';--sc:'+st[2],onclick:()=>pmDetail(x.id)},
      el('span',{class:'sos-ti sm'},svg(c.ic)),el('span',{class:'pm-mm'},el('b',{text:x.title}),el('small',{text:[pmCN(x.cat),pmWhere(x)].filter(Boolean).join(' · ')})),
      el('span',{class:'pm-md'},el('b',{text:dm(x.next)}),el('small',{style:'color:'+st[2],text:st[0]})));})));}
/* Картка на «Сьогодні» */
function pmTodayCard(){const m=myStaff();if(!pmCan()){return m?pmPersonCard(m.id,'🛠 Моє планове ТО'):null;}
  const L=pmSoon().sort((a,b)=>a.next.localeCompare(b.next));if(!L.length)return null;
  return el('div',{class:'card pm-today'},el('div',{class:'row between'},el('b',{text:'🛠 Планове ТО найближчим часом'}),el('button',{class:'btn ghost sm',type:'button',onclick:()=>go('pm')},'Усі ТО')),
    el('div',{class:'sos-list'},L.slice(0,4).map(pmCard)));}
