// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік ресурсів: інвентар

/* ---------- Облік ресурсів: інвентар ---------- */
const INV_CATS=[['tech','Садова та прибиральна техніка','🚜'],['attach','Навісне обладнання','🔩'],['hand','Ручний інвентар','🧹'],['home','Побутова техніка','🧺'],['furn','Меблі та літня зона','⛱️'],['light','Освітлення та гірлянди','💡'],
  ['elec','Кабель та електрика','🔌'],['clim','Кліматичне обладнання','❄️'],['sec','Безпека та знаки','🦺'],['eng','Інженерне обладнання','🛠️'],['decor','Декор і сезонне','🎄'],['other','Інше','📦']];
const INV_KIND={use:'В експлуатації',store:'На зберіганні'};const INV_COND={ok:'Справне',fix:'Потребує ремонту',off:'Списано'};
const INV_OWNS=['УК','ASGARD','Маркетинг'];
function invOwnCol(o){const i=INV_OWNS.indexOf(o);const P=[['#1F6F78','#3aa7a0'],['#6250d6','#9085e9'],['#eb6834','#d95926']];return i<0?'#8FA3A8':P[i][dzDark()?1:0];}
function invCat(id){return INV_CATS.find(c=>c[0]===id)||INV_CATS[INV_CATS.length-1];}
const INV_IC={
 tech:['#2E8B5E','#7BC47F','<path d="M3 4l4.5 9"/><rect x="6" y="11" width="14" height="5" rx="1.5"/><circle cx="8.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/>'],
 attach:['#6250D6','#9085E9','<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>'],
 hand:['#B0742A','#E2A75A','<path d="M12 3v11"/><path d="M5 14h14"/><path d="M6 14v5M9.5 14v5M14.5 14v5M18 14v5"/>'],
 home:['#3E8FD6','#2BB3C9','<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M8 6.5h.01M11 6.5h5"/>'],
 furn:['#E07A2E','#F2A65A','<path d="M3 11a9 9 0 0 1 18 0z"/><path d="M12 11v9"/><path d="M12 2v1"/><path d="M8 21h8"/>'],
 light:['#E0A21A','#F2C14E','<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>'],
 elec:['#D03B3B','#EC835A','<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>'],
 clim:['#1F8FB8','#5CC6E6','<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h6"/>'],
 sec:['#E5484D','#F28B8E','<path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'],
 eng:['#1F6F78','#3AA7A0','<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'],
 decor:['#C2416B','#EA7E9E','<path d="M12 2 6.5 10h3L5 16h14l-4.5-6h3z"/><path d="M12 16v5"/>'],
 other:['#5F6F7A','#93A4AE','<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>']};
function invIc(k){return INV_IC[k]||INV_IC.other;}
function invGuess(n){const s=lc(n);const R=[['home',['пралк','сушарк','пилосос керхер']],['attach',['для райдера','навісн','відгортачка','прицеп','причеп']],['tech',['stihl','мотокос','газонокос','райдер','снігоприбир','дуйк','пилосос садов','керхер для','оприскувач','насос керхер','генератор','бензопил','тример']],
  ['furn',['стол','стіл','парасол','крісл','шезлонг','шизлонг','шатро','лавк']],['clim',['кондиц','конд.','рефнет','вентиль','hr -']],['light',['прожектор','ламп','гірлянд','ліхтар']],['sec',['пандус','камер','каск','знак','сітка','огорож']],
  ['eng',['лічильник','личильник','колодяз']],['elec',['кабель','сіп','ввг','переноска','щитов','подовжувач','автомат']],['decor',['ялинк','іграш','банер','декор']],
  ['hand',['лопат','грабл','льодокол','мотик','ножиці','пила','щітк','тачк','їжак','лійк','драбин','насос ручний','тара','каністр','катушк','котушк','відро','шланг']]];
  for(const [k,w] of R)if(w.some(x=>s.includes(x)))return k;return 'other';}
function invQtyP(v){if(v==null||v==='')return {qty:null,unit:'шт',qtyText:''};if(typeof v==='number')return {qty:v,unit:'шт',qtyText:''};const s=strP(v);
  let m=s.match(/^(\d+(?:[.,]\d+)?)\s*(шт|м|пари|пара|ящик|ящики|мішки|мішків|мішок|компл|л|кг)?\.?$/i);if(m){const u=(m[2]||'шт').toLowerCase();return {qty:parseFloat(m[1].replace(',','.')),unit:{пара:'пари',мішків:'мішки',мішок:'мішки',ящики:'ящик'}[u]||u,qtyText:''};}
  m=s.match(/(\d+(?:[.,]\d+)?)/);return {qty:m?parseFloat(m[1].replace(',','.')):null,unit:/\bм\b/.test(s)?'м':'шт',qtyText:s};}
function invQtyS(r){if(r.qtyText)return r.qtyText;if(r.qty==null)return '—';return String(r.qty).replace('.',',')+' '+(r.unit||'шт');}
function invDoc(){return S.inv.main||null;}
function invRows(){const d=invDoc();if(!d||!d.rows)return [];return Object.entries(d.rows).filter(([,r])=>r).map(([id,r])=>({id,...r})).sort((a,b)=>(a.order||0)-(b.order||0));}
