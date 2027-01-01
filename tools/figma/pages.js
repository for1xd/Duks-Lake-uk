/* Друга половина плагіна: майстри й сторінки застосунку. tools/figma_file.py дописує її до code.js разом зі знятими екранами D.
   Шар даних — той самий, що в capture.js, плюс m номер майстра, i номер іконки, ts номер стилю тексту */
const D=null;
const PG=['1 · Основа й майстри','2 · Телефон',"3 · Комп'ютер"],WT={400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',800:'ExtraBold'},CORN=['topLeftRadius','topRightRadius','bottomRightRadius','bottomLeftRadius'];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ck=c=>[c.r,c.g,c.b].map(x=>Math.round(x*255)).join()+','+Math.round((c.a==null?1:c.a)*100)/100;
/* малюємо лише в порожньому файлі й ніколи нічого не стираємо, навіть після збою */
async function busy(){await figma.loadAllPagesAsync();const L=figma.root.children;
  if(PG.every(n=>L.some(p=>p.name===n&&p.getPluginData('стан')==='готово')))return'Сторінки вже намальовано, нічого не змінено. Щоб намалювати наново, створи порожній файл і запусти плагін там.';
  return L.some(p=>p.children.length)?'У цьому файлі вже щось намальовано, нічого не чіпаю. Створи порожній файл і запусти плагін там.':'';}
async function pages(){
  const say=t=>{figma.ui.postMessage({text:t});return new Promise(r=>setTimeout(r,0));},st={inst:0,plain:0,far:{}},note=x=>{st.far[x]=(st.far[x]||0)+1;};
  const P=PG.map(n=>figma.root.children.find(p=>p.name===n));P[0]=P[0]||figma.root.children[0];
  PG.forEach((n,i)=>{if(!P[i])P[i]=figma.createPage();P[i].name=n;});for(const p of P){p.setPluginData('стан','почато');}
  /* змінні, розміри, стилі */
  const{c,M}=await vars(),mode=c.modes[0].modeId;
  let c2=(await figma.variables.getLocalVariableCollectionsAsync()).find(x=>x.name===COL2);if(!c2)c2=figma.variables.createVariableCollection(COL2);const E={};for(const v of await figma.variables.getLocalVariablesAsync())if(v.variableCollectionId===c2.id)E[v.name]=v;
  for(const k in X)if(!E[k]){E[k]=figma.variables.createVariable(k,c2,'COLOR');E[k].setValueForMode(c2.modes[0].modeId,rgb(X[k]));}
  const byC={},byT={},K=T['Кольори'];for(const k in X)byC[ck(rgb(X[k]))]=byT[ck(rgb(X[k]))]=E[k];for(const k in K){const q=ck(rgb(K[k][0]));if(!/^(main-t|sel-t)$/.test(k))byC[q]=M['Кольори/'+k];if(k!=='card')byT[q]=M['Кольори/'+k];}
  const rads={},sizes={};for(const k in T['Заокруглення'])rads[T['Заокруглення'][k][0]]=M['Заокруглення/'+k];for(const k in T['Текст'])sizes[T['Текст'][k][0]]=M['Розмір/'+k];
  const shk=L=>L.map(e=>[e.type,e.offset.x,e.offset.y,e.radius,e.spread,ck(e.color)].join()).join('|'),ES={},EN={};for(const s of await figma.getLocalEffectStylesAsync()){EN[s.name]=s;for(const k in T['Тіні'])if(s.name==='Тіні/'+k)ES[shk(shIn(T['Тіні'][k][0]))]=s;}
  const av=(await figma.listAvailableFontsAsync()).map(f=>f.fontName),has=f=>av.filter(x=>x.family===f),fam=has('Manrope').length?has('Manrope'):has('Inter'),FN={};for(const w in WT)FN[w]=fam.find(f=>f.style.replace(/\s/g,'').toLowerCase()===WT[w].toLowerCase())||fam[0];
  await Promise.all(Object.values(FN).map(f=>figma.loadFontAsync(f)));const wt=w=>FN[w<450?400:w<=550?500:w<=650?600:w<=750?700:800];
  const TS={};for(const s of await figma.getLocalTextStylesAsync())TS[s.name]=s;
  const styles=D.ts.map(q=>{let s=TS[q.name];if(!s){s=TS[q.name]=figma.createTextStyle();s.name=q.name;s.description=T['Текст'][q.k][1];s.fontName=wt(q.w);s.fontSize=T['Текст'][q.k][0];s.setBoundVariable('fontSize',M['Розмір/'+q.k]);s.lineHeight={unit:'PERCENT',value:q.lh};}return s;});
  /* фарби */
  const C=a=>({r:a[0]/255,g:a[1]/255,b:a[2]/255}),bind=v=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',v);
  const paint=(f,w,h,t)=>{if(Array.isArray(f)){const v=(t?byT:byC)[f.join()];return v?bind(v):{type:'SOLID',color:C(f),opacity:f[3]};}
    const stops=f.st.map(([q,p])=>{const v=byC[q.join()],s={position:p,color:{...C(q),a:q[3]}};if(v)s.boundVariables={color:{type:'VARIABLE_ALIAS',id:v.id}};return s;});if(f.g==='r')return{type:'GRADIENT_RADIAL',gradientTransform:[[1,0,0],[0,1,0]],gradientStops:stops};
    const r=f.ang*Math.PI/180,L=Math.abs(w*Math.sin(r))+Math.abs(h*Math.cos(r))||1,a=w*Math.sin(r)/L,b=-h*Math.cos(r)/L;return{type:'GRADIENT_LINEAR',gradientTransform:[[a,b,.5-(a+b)/2],[-b,a,.5+(b-a)/2]],gradientStops:stops};};
  const fillsOf=n=>(n.f||[]).map(f=>paint(f,n.w,n.h));
  const eff=async(o,n)=>{const L=(n.sh||[]).filter(s=>s[1]||s[2]||s[3]||s[4]).map(s=>({type:s[0]?'INNER_SHADOW':'DROP_SHADOW',visible:true,blendMode:'NORMAL',offset:{x:s[1],y:s[2]},radius:s[3],spread:s[4],color:{...C(s[5]),a:s[5][3]},...(s[0]?{}:{showShadowBehindNode:false})})),e=ES[shk(L)];if(e)await o.setEffectStyleIdAsync(e.id);else if(L.length)o.effects=L;};
  const imgs={},pic=n=>[{type:'IMAGE',scaleMode:'FILL',imageHash:imgs[n.src]||(imgs[n.src]=figma.createImage(figma.base64Decode(n.src)).hash)}];
  async function text(t,n){const s=n.s,f=s[0][1],q=n.ts!=null&&styles[n.ts];t.fontName=q?q.fontName:wt(f[1]);t.characters=s.map(x=>x[0]).join('');
    if(q)await t.setTextStyleIdAsync(q.id);else{t.fontSize=f[0];if(sizes[f[0]])t.setBoundVariable('fontSize',sizes[f[0]]);t.lineHeight={unit:'PERCENT',value:Math.round(n.lh/f[0]*1000)/10};if(n.ls)t.letterSpacing={unit:'PIXELS',value:n.ls};}
    t.fills=[paint(f[2],1,1,1)];if(n.up)t.textCase='UPPER';if(n.ul)t.textDecoration='UNDERLINE';t.textAlignHorizontal={C:'CENTER',R:'RIGHT'}[n.al]||'LEFT';
    let a=0;s.forEach(([x,g],i)=>{const b=a+x.length;if(i&&b>a){if(wt(g[1])!==wt(f[1]))t.setRangeFontName(a,b,wt(g[1]));if(g[0]!==f[0]){t.setRangeFontSize(a,b,g[0]);if(sizes[g[0]])t.setRangeBoundVariable(a,b,'fontSize',sizes[g[0]]);}if(!same(g[2],f[2]))t.setRangeFills(a,b,[paint(g[2],1,1,1)]);}a=b;});}
  const tint=(o,col)=>{const p=paint(col,1,1,1);for(const x of o.findAll(x=>'fills'in x&&!x.children)){for(const k of['fills','strokes'])if(x[k].length)x[k]=[{...p,opacity:x[k][0].opacity}];}};
  /* ширина: FILL тягнеться за батьком, HUG обіймає вміст, FIXED стала */
  const pads=n=>{const p=[...n.a[2]];if(n._h!=='HUG'&&n.a[3]==='MIN'&&n.a[4]==='MIN'&&p[1]>p[3]+2)p[1]=p[3];return p;},still=n=>n.i!=null||n.t==='V'||n.t==='I'||n.m!=null&&/^(Кругла кнопка|Аватар|Лічильник|Ярлик|Чип)$/.test(D.comps[n.m].set);
  function wide(n,P){if(P&&P._h==='HUG'&&!n.abs&&(n.t==='T'?n.n===1&&!n.cut:n.t==='F'&&n.m==null&&n.a&&!n.f&&!n.st&&n.a[4]!=='SPACE_BETWEEN'))return'HUG';const own=n.t==='T'?(n.fx?'FIXED':'HUG'):n.a&&n.a[4]!=='SPACE_BETWEEN'&&(n.g||n.hug&&Math.abs(n.a[2][1]-n.a[2][3])<3)&&!n.c.some(q=>q.grow)?'HUG':'FIXED';if(!P||!P.a||n.abs||P._h==='HUG'||still(n)||n.t==='T'&&!n.fx)return own;
    const p=pads(P),W=P.w-p[1]-p[3];if(P.a[0]==='V')return Math.abs(n.w-W)<1.6?'FILL':own;if(n.grow)return'FILL';if(P.a[4]!=='MIN'||P.c.some(q=>q.grow))return own;
    const L=P.c.filter(q=>!q.abs),sum=L.reduce((a,q)=>a+q.w,0)+P.a[1]*(L.length-1),mx=Math.max(...L.filter(q=>!still(q)).map(q=>q.w));return Math.abs(sum-W)<1.6&&n.w>mx-1.6&&n.w>60?'FILL':own;}
  function place(o,n,P){if(!P||!P.a||n.abs){if(P&&P.a)o.layoutPositioning='ABSOLUTE';o.x=n.x;o.y=n.y;}if(n._h==='FILL')o.layoutSizingHorizontal='FILL';else if(n._h==='HUG'&&n.t!=='T')o.layoutSizingHorizontal='HUG';}
  const icon=[],master=[];let who='';
  /* на скільки пікселів написи й іконки відійшли від знятого екрана */
  const far=(o,n)=>{const A=o.absoluteTransform;let m=0;who='';const go=(x,q,X,Y)=>{if(q.t==='T'||q.i!=null){const B=x.absoluteTransform,k=q.al==='C'||q.i!=null?.5:0;const dx=B[0][2]+x.width*k-A[0][2]-X-q.w*k,dy=B[1][2]+x.height/2-A[1][2]-Y-q.h/2,z=Math.max(Math.abs(dx),Math.abs(dy));if(z>m){m=z;who=(q.s?q.s[0][0].slice(0,12):'іконка')+' '+Math.round(dx)+'/'+Math.round(dy);}}else if(x.children&&q.c&&x.children.length===q.c.length)q.c.forEach((z,i)=>go(x.children[i],z,X+z.x,Y+z.y));};go(o,n,0,0);return m;};
  async function over(o,n,b){ // b — дані майстра, правимо лише відмінне
    if(n.t==='T'){if(!same(n.s,b.s))await text(o,n);return;}if(n.i!=null){if(n.i!==b.i)o.swapComponent(icon[n.i]);if(n.i!==b.i||!same(n.col,b.col))tint(o,n.col);return;}if(n.t==='I'){if(n.src!==b.src)o.fills=pic(n);return;}if(n.t!=='F')return;
    if(!same(n.f,b.f))o.fills=fillsOf(n);for(let i=0;i<(n.c||[]).length;i++){const q=n.c[i],x=o.children[i];let z=b.c[i];if(q.m!=null&&q.m!==z.m){x.swapComponent(await comp(q.m));z=D.comps[q.m].n;}q._h=wide(q,n);if(q._h==='FILL'){if(x.layoutSizingHorizontal!=='FILL')try{x.layoutSizingHorizontal='FILL';}catch(e){}}else if(q._h==='FIXED'&&Math.abs(x.width-q.w)>1)try{x.resize(q.w,q.a||q.t==='T'?x.height:q.h);}catch(e){}await over(x,q,z);}}
  async function inst(n,par,P){const o=(await comp(n.m)).createInstance(),B=D.comps[n.m];par.appendChild(o);let why;
    try{const h=Math.abs(n.h-o.height)>1?n.h:o.height;if(n._h==='FIXED'||n._h==='FILL')o.resize(n.w,h);else if(h===n.h)o.resize(o.width,h);await over(o,n,B.n);if(n._h==='HUG'&&Math.abs(o.width-n.w)>6){n._h='FIXED';o.resize(n.w,o.height);}const d=far(o,n);if(d<=(B.set==='Меню'?16:6)){place(o,n,P);st.inst++;return o;}why=who;}catch(e){why=e&&e.message||e;}
    st.plain++;note(B.set+': '+why+' ш'+Math.round(o.width-n.w));o.remove();return null;}
  async function make(n,par,P){n._h=wide(n,P);if(n.m!=null){const o=await inst(n,par,P);if(o)return o;}
    let o;const sz=()=>o.resize(Math.max(.1,n.w),Math.max(.1,n.h));
    if(n.i!=null){o=icon[n.i].createInstance();par.appendChild(o);if(Math.abs(n.w-24)>.5)o.rescale(n.w/24);if(!same(n.col,[28,35,43,1]))tint(o,n.col);}
    else if(n.t==='T'){o=figma.createText();par.appendChild(o);await text(o,n);const w=n.fx&&n._h!=='HUG'||n.n>1;o.textAutoResize=w?'HEIGHT':'WIDTH_AND_HEIGHT';if(w)o.resize(Math.max(1,n.w),Math.max(1,n.h));if(n.cut){o.textTruncation='ENDING';o.maxLines=n.n||1;}}
    else if(n.t==='I'){o=figma.createRectangle();par.appendChild(o);o.name='Фото';sz();o.fills=pic(n);if(n.rad)o.cornerRadius=n.rad;}
    else if(n.t==='V'){o=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+n.w+'" height="'+n.h+'" viewBox="'+n.vb.join(' ')+'"'+(n.par?' preserveAspectRatio="none"':'')+n.root+'>'+n.svg+'</svg>');par.appendChild(o);o.name=n.nm||'Малюнок';}
    else{o=figma.createFrame();par.appendChild(o);await dress(o,n,P);return o;}
    if(n.op)o.opacity=n.op;place(o,n,P);return o;}
  async function dress(o,n,P){o.name=n.nm||(n.m!=null?D.comps[n.m].set:n.g?'Група':n.f?'Картка':'Блок');o.resize(Math.max(.1,n.w),Math.max(.1,n.h));o.fills=fillsOf(n);/* від'ємне розширення тіні Figma рахує лише в рамках, що обрізають вміст */o.clipsContent=!!n.clip||!!n.sh&&!(n.c||[]).some(q=>q.x<0||q.y<0||q.x+q.w>n.w+1||q.y+q.h>n.h+1);if(n.op)o.opacity=n.op;await eff(o,n);
    if(n.rad){if(Array.isArray(n.rad))CORN.forEach((k,i)=>o[k]=n.rad[i]);else if(rads[n.rad])CORN.forEach(k=>o.setBoundVariable(k,rads[n.rad]));else o.cornerRadius=n.rad;}
    if(n.st){o.strokes=[paint(n.st[1],1,1)];o.strokeAlign='INSIDE';['strokeTopWeight','strokeRightWeight','strokeBottomWeight','strokeLeftWeight'].forEach((k,i)=>o[k]=n.st[0][i]);}
    if(n.a){const[ax,gap,,cr,pr]=n.a;o.layoutMode=ax==='V'?'VERTICAL':'HORIZONTAL';o.primaryAxisSizingMode=o.counterAxisSizingMode='FIXED';o.itemSpacing=gap;[o.paddingTop,o.paddingRight,o.paddingBottom,o.paddingLeft]=pads(n);o.counterAxisAlignItems=cr;o.primaryAxisAlignItems=pr;}
    for(const q of n.c||[])await make(q,o,n);if(n.a&&n.c.some(q=>!q.abs))o.layoutSizingVertical='HUG';if(P===0){if(n._h==='HUG')o.layoutSizingHorizontal='HUG';}else place(o,n,P);}
  async function comp(i){if(master[i])return master[i];const q=D.comps[i],n=q.n;n._h=wide(n,null);const o=master[i]=figma.createComponent();hold.appendChild(o);await dress(o,n,0);o.name=Object.entries(q.p).map(e=>e.join('=')).join(', ');return o;}
  /* сторінка 1 */
  await figma.setCurrentPageAsync(P[0]);const hold=figma.createFrame();hold.name='Тимчасове';hold.y=-9000;const col=k=>bind(M['Кольори/'+k]);
  const box=(name,par,o={})=>{const f=figma.createFrame(),g=o.gap==null?16:o.gap;par.appendChild(f);f.name=name;f.fills=o.fill?[col(o.fill)]:[];f.clipsContent=false;f.layoutMode=o.row?'HORIZONTAL':'VERTICAL';f.itemSpacing=g;f.primaryAxisSizingMode=f.counterAxisSizingMode='AUTO';if(o.w){f.layoutSizingHorizontal='FIXED';f.resize(o.w,f.height);f.layoutSizingVertical='HUG';if(o.row){f.layoutWrap='WRAP';f.counterAxisSpacing=g;}}if(o.pad)f.paddingTop=f.paddingBottom=f.paddingLeft=f.paddingRight=o.pad;if(o.r)CORN.forEach(k=>f.setBoundVariable(k,M['Заокруглення/'+o.r]));return f;};
  const word=async(s,k,par,ink='ink',w)=>{const t=figma.createText(),q=TS['Текст/'+k];par.appendChild(t);t.fontName=q.fontName;t.characters=s;await t.setTextStyleIdAsync(q.id);t.fills=[col(ink)];if(w){t.textAutoResize='HEIGHT';t.resize(w,t.height);}return t;};
  await say('Малюю основу: кольори, тексти, іконки…');
  const main=box('Основа й майстри',P[0],{gap:72,pad:80,w:2040,fill:'well'}),part=async(h,about)=>{const f=box(h,main,{gap:20});await word(h,'h1',f);if(about)await word(about,'lead',f,'ink-2',1100);return f;};
  {const f=await part("Duck's Lake: дизайн-файл",'Сторінка 1 — основа й майстри. Сторінки 2 і 3 — екрани застосунку в тому порядку, як ними користуються.');
    for(const s of['Колір, розмір тексту чи заокруглення: клацни порожнє місце, праворуч відкрий Variables, зміни значення. Оновиться всюди.','Кнопка, вкладка, меню, шапка: міняй майстра нижче на цій сторінці. Усі екрани підхоплять.','Напис або іконка на одному екрані: клацни кнопку там, праворуч поля «Напис» та «Іконка».','Нове вікно: унизу цієї сторінки є заготовки. Скопіюй одну й складай із майстрів (ліворуч Assets, перетягуй).','Готово? Запусти плагін, кнопка 2, і напиши Claude: «забери стилі з Figma».'])await word('—  '+s,'body',f,'ink',1100);}
  {const f=await part('Кольори','Спершу кольори, які плагін переносить у застосунок. Далі стани, аватари й графіки: їх Claude переносить окремо.');
    for(const L of[Object.keys(K).map(k=>[K[k][1],M['Кольори/'+k],k]),Object.keys(X).map(k=>[k,E[k]])]){const g=box('Кольори',f,{row:1,w:1880});for(const[nm,v,k]of L){const q=box(nm,g,{gap:8}),r=figma.createRectangle();q.appendChild(r);r.resize(164,72);r.fills=[bind(v)];CORN.forEach(z=>r.setBoundVariable(z,M['Заокруглення/r-ctl']));await word(nm,'small',q,'ink',164);if(k)await word(k,'micro',q,'ink-2');}}}
  {const f=await part('Тексти');for(const k in T['Текст'])await word(T['Текст'][k][1],k,f);}
  {const f=await part('Заокруглення й тіні'),g=box('Зразки',f,{row:1,w:1880,gap:32});for(const k in T['Заокруглення'])await word(T['Заокруглення'][k][1],'ctl',box(k,g,{pad:28,fill:'card',r:k}));for(const k in T['Тіні']){const q=box(k,g,{pad:28,fill:'card',r:'r-card'});q.clipsContent=true;await q.setEffectStyleIdAsync(EN['Тіні/'+k].id);await word(T['Тіні'][k][1],'ctl',q);}}
  {const f=await part('Іконки',D.icons.length+' іконок застосунку. Зміниш малюнок тут — зміниться на всіх екранах.'),g=box('Іконки',f,{row:1,w:1880});
    for(const ic of D.icons){const s=figma.createNodeFromSvg(ic.svg),o=figma.createComponent(),q=box(ic.name.slice(7),g,{gap:8});q.counterAxisAlignItems='CENTER';q.appendChild(o);o.resize(24,24);o.fills=[];o.clipsContent=false;for(const z of[...s.children])o.appendChild(z);s.remove();o.findAll(z=>'constraints'in z).forEach(z=>z.constraints={horizontal:'SCALE',vertical:'SCALE'});o.name=ic.name;icon[ic.id]=o;tint(o,[28,35,43,1]);(await word(ic.name.slice(7),'micro',q,'ink-2',130)).textAlignHorizontal='CENTER';}}
  await say('Складаю майстер-елементи…');
  {const f=await part('Майстер-елементи','Кожна зміна тут переходить на всі екрани.'),by={};D.comps.forEach((q,i)=>(by[q.set]=by[q.set]||[]).push(i));
    const low=['Кругла кнопка','Кнопка','Вкладка','Ярлик','Чип','Лічильник','Аватар'];for(const s of[...low,...Object.keys(by).filter(x=>!low.includes(x))].filter(x=>by[x])){const q=box(s,f,{gap:12}),L=[];for(const i of by[s])L.push(await comp(i));await word(s,'h2',q);let o=L[0];if(L.length>1){o=figma.combineAsVariants(L,q);o.layoutMode='HORIZONTAL';o.layoutSizingHorizontal='FIXED';o.resize(1880,o.height);o.layoutWrap='WRAP';o.itemSpacing=o.counterAxisSpacing=24;o.paddingTop=o.paddingBottom=o.paddingLeft=o.paddingRight=28;o.layoutSizingVertical='HUG';o.fills=[col('soft')];o.cornerRadius=20;}else q.appendChild(o);o.name=s;
      const leaf=(n,t)=>t(n)?n:(n.c||[]).map(q=>leaf(q,t)).find(Boolean);
      /* поле в майстра одне на всі види, тому й у даних ставимо його типове значення: з ним потім порівнюємо екрани */
      const prop=(nm,type,kid,ref)=>{let id,ic;for(let j=0;j<L.length;j++){const t=L[j].findOne(x=>x.type===kid),z=leaf(D.comps[by[s][j]].n,x=>type==='TEXT'?x.t==='T':x.i!=null);if(!t||!z)continue;try{if(!id){ic=z.i;id=o.addComponentProperty(nm,type,type==='TEXT'?nm:icon[ic].id);}t.componentPropertyReferences={[ref]:id};if(type==='TEXT')z.s=[[nm,z.s[0][1]]];else z.i=ic;}catch(e){note('поле «'+nm+'» у '+s+': '+(e.message||e));}}};
      if(/^(Кнопка|Вкладка|Ярлик|Чип)$/.test(s))prop('Напис','TEXT','TEXT','characters');if(/^(Кнопка|Кругла кнопка)$/.test(s))prop('Іконка','INSTANCE_SWAP','INSTANCE','mainComponent');}
    const q=box('Основа вікна',f,{gap:12});await word('Картки, вікно, стан під мишкою','h2',q);await base(box('Основа',q,{row:1,gap:32}),M,c,TS,EN,/^(Картка|Вікно|Блок|Кнопка.*мишкою)/);}
  /* екрани */
  const screen=async(d,par)=>{const f=figma.createFrame();par.appendChild(f);f.name=d.name;f.resize(d.w,Math.round(d.h));f.fills=d.bg.map(q=>paint(q,d.w,d.h));f.clipsContent=true;f.cornerRadius=d.w<500?28:12;for(const n of d.c)await make(n,f,null);return f;};
  const find=(d,s)=>{let r;const go=(n,x,y)=>{if(r)return;if(n.m!=null&&D.comps[n.m].set===s){r={...JSON.parse(JSON.stringify(n)),x,y};return;}for(const q of n.c||[])go(q,x+q.x,y+q.y);};for(const n of d.c)go(n,n.x,n.y);return r;};
  {const f=await part('Заготовки для нових вікон','Виділи заготовку, Cmd+C, перейди на сторінку 2 або 3, Cmd+V. Вміст тягни з Assets.'),g=box('Заготовки',f,{row:1,gap:48});
    for(const[L,nm,h]of[[D.tel,'Телефон: новий екран',812],[D.pc,"Комп'ютер: новий екран",1110]]){const d=L.find(x=>x.name==='Задачі'),H=find(d,'Шапка'),m=find(d,'Меню'),s=await screen({...d,h,name:nm,c:[H,m].filter(Boolean)},g),b=box('Вміст: складай сюди',s,{gap:12});b.x=H.x;b.y=H.y+H.h+12;
      const k=box('Картка',b,{gap:8,pad:20,fill:'card',r:'r-card'});k.clipsContent=true;k.layoutSizingHorizontal='FIXED';k.resize(H.w,k.height);await k.setEffectStyleIdAsync(EN['Тіні/sh-card'].id);await word('Заголовок картки','h3',k);await word('Текст картки','body',k,'ink-2');}}
  for(const[p,L]of[[P[1],D.tel],[P[2],D.pc]]){await figma.setCurrentPageAsync(p);let y=0,no=0;for(const g of new Set(L.map(d=>d.group))){const S=figma.createSection();p.appendChild(S);S.name=g;let x=80,h=0;
      for(const d of L.filter(d=>d.group===g)){await say(p.name+': '+(++no)+' з '+L.length+' — '+d.name);const f=await screen(d,S);f.name=String(no).padStart(2,'0')+' · '+d.name;f.x=x;f.y=100;x+=d.w+80;h=Math.max(h,f.height);}S.resizeWithoutConstraints(x,100+h+80);S.x=0;S.y=y;y+=S.height+160;}}
  hold.remove();P.forEach(p=>p.setPluginData('стан','готово'));figma.viewport.scrollAndZoomIntoView(P[2].children);
  return'Готово. Екранів: '+(D.tel.length+D.pc.length)+'. Складено з майстрів: '+st.inst+', звичайними шарами: '+st.plain+'.\n'+Object.entries(st.far).sort((a,b)=>b[1]-a[1]).slice(0,16).map(x=>x[1]+'× '+x[0]).join('\n');}
