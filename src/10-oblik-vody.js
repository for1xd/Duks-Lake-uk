// ЗГЕНЕРОВАНО з index.html (tools/split_src.py). Не редагуйте вручну — правки робляться в index.html.
// Розділ: Облік води

/* ---------- Облік води ---------- */
const MON_NOM=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
function perLabel(p){const [y,m]=p.split('-').map(Number);return MON_NOM[m-1]+' '+y;}
function perShift(p,k){let [y,m]=p.split('-').map(Number);m+=k;while(m<1){m+=12;y--;}while(m>12){m-=12;y++;}return y+'-'+pad(m);}
/* Період споживання (bp*) — період споживання (вода, сміття; електроенергія — коли з'явиться облік).
   Показники знімають / дані вносять на початку місяця за попередній: дата 1..N-го числа → попередній місяць, після N → поточний.
   N: settings/main.billDay = {all:10, water?, waste?, power?}; міняють керівники УК і Dev. Уся логіка періоду — лише тут. */
const BP_DEF=10;
function bpN(mod){const c=(S.cfg&&S.cfg.billDay)||{};const v=+(c[mod]!=null&&c[mod]!==''?c[mod]:c.all);return v>=1&&v<=28?v:BP_DEF;}
function billingPeriod(date,mod){const s=typeof date==='string'?date:ymd(date||new Date());const p=s.slice(0,7);return +s.slice(8,10)<=bpN(mod)?perShift(p,-1):p;}
function bpToday(){return ymd(new Date());}
/* дата зняття / внесення, з якою зараз вносяться дані (за замовчуванням — сьогодні, лише в минуле) */
function bpDay(mod){return (S.bpDate&&S.bpDate[mod])||bpToday();}
function bpHint(d,mod){return 'Дані від '+dm(d)+' → період: '+perLabel(billingPeriod(d,mod)).toLowerCase();}
function bpDmy(s){return s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4);}
/* дати зняття записів періоду: вода — reads[*].d (є кінцевий показник), сміття — rows[*].d або дата збереження обсягу */
function bpRecDate(mod,r){if(!r)return null;if(r.d)return r.d;return mod==='waste'&&r.at?ymd(new Date(r.at)):null;}
function bpRecs(mod,per){if(mod==='water'){const R=(S.wPerD[per]||{}).reads||{};return Object.keys(R).filter(k=>R[k]&&R[k].e!=null&&R[k].e!=='').map(k=>[k,R[k]]);}
  if(mod==='waste'){const R=(S.ws[per]||{}).rows||{};return Object.keys(R).filter(k=>R[k]&&R[k].vol!=null).map(k=>[k,R[k]]);}return [];}
function bpDates(mod,per){return [...new Set(bpRecs(mod,per).map(([,r])=>bpRecDate(mod,r)).filter(Boolean))].sort();}
/* «01–05.11.2026», «03.11.2026», «28.10–05.11.2026»; long=true — «01.11.2026 — 05.11.2026» для Excel */
function bpRange(ds,long,noYear){if(!ds.length)return '';const a=ds[0],b=ds[ds.length-1];if(long)return a===b?bpDmy(a):bpDmy(a)+' — '+bpDmy(b);
  const y=noYear?'':'.'+b.slice(0,4);if(a===b)return dm(a)+y;return (a.slice(0,7)===b.slice(0,7)?a.slice(8,10):dm(a))+'–'+dm(b)+y;}
function bpWord(mod){return mod==='waste'?'внесено':'знято';}
/* перемикач місяця: показує період споживання + коли знято дані; під ним (для тих, хто вносить) — дата зняття й підказка правила */
