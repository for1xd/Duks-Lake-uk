/* Знімає відкритий екран застосунку у дерево шарів для плагіна Figma: figCap([корені], {w,h}) → {w,h,bg,c}, потім figLay(шар) ставить авторозкладку.
   Шар: t F рамка | T текст | V малюнок svg | I фото; x,y відносно батька; a — авторозкладка [вісь, проміжок, [в,п,н,л], поперечне, головне]; k — майстер-елемент */
(()=>{
const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),CC={};
const col=c=>{if(!c||c==='transparent'||c==='none')return null;if(c in CC)return CC[c];let m=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?\)$/.exec(c)||/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)$/.exec(c);if(m){const k=c[0]==='c'?255:1,a=m[4]==null?1:+m[4];return CC[c]=a<.012?null:[...m.slice(1,4).map(x=>Math.round(x*k)),Math.round(a*100)/100];}cv.canvas.width=cv.canvas.height=1;cv.fillStyle='#000';cv.fillStyle=c;cv.fillRect(0,0,1,1);const d=cv.getImageData(0,0,1,1).data,a=d[3]/255;return CC[c]=a<.012?null:[d[0],d[1],d[2],Math.round(a*100)/100];};
const R=v=>Math.round(v*10)/10,M=x=>Math.round(x),num=v=>parseFloat(v)||0,hx=c=>'#'+c.slice(0,3).map(x=>x.toString(16).padStart(2,'0')).join('');
const split=s=>{const o=[];let d=0,b='';for(const ch of s){if(ch==='(')d++;if(ch===')')d--;if(ch===','&&!d){o.push(b.trim());b='';}else b+=ch;}if(b.trim())o.push(b.trim());return o;};
const SIDE={'to top':0,'to right':90,'to bottom':180,'to left':270,'to bottom right':135,'to top right':45,'to bottom left':225,'to top left':315};
function grad(s){const m=/^(linear|radial)-gradient\((.*)\)$/s.exec(s);if(!m)return null;const p=split(m[2]);let ang=180;
  if(m[1]==='linear'){if(/deg$/.test(p[0]))ang=parseFloat(p.shift());else if(/^to /.test(p[0]))ang=SIDE[p.shift()]??180;}else if(!/^(rgb|#|color|oklch|hsl|transparent)/.test(p[0]))p.shift();
  const st=p.map(x=>{const q=/^(.*?)\s*(-?[\d.]+%)?(?:\s+-?[\d.]+%)?$/.exec(x);return[col(q[1])||[255,255,255,0],q[2]?parseFloat(q[2])/100:null];});if(st.length<2||st.every(x=>!x[0][3]))return null;
  st.forEach((x,i)=>{if(x[1]==null)x[1]=i/(st.length-1);x[1]=Math.max(0,Math.min(1,x[1]));});return{g:m[1][0],ang,st};}
const fills=s=>{const o=[],c=col(s.backgroundColor);if(c)o.push(c);if(s.backgroundImage!=='none')for(const g of split(s.backgroundImage).reverse()){const q=grad(g);if(q)o.push(q.st.every(x=>String(x[0])===String(q.st[0][0]))?q.st[0][0]:q);}let i=o.length-1;for(;i>0;i--)if(o[i].g?o[i].st.every(x=>x[0][3]===1):o[i][3]===1)break;return o.slice(Math.max(0,i));};
const shadow=s=>s.boxShadow==='none'?[]:split(s.boxShadow).map(x=>{const m=/^((?:rgba?|color|oklch|hsl|oklab)\([^)]*\)|#\w+)\s+(.*)$/.exec(x);if(!m)return null;const c=col(m[1]),q=m[2].split(/\s+/);return c&&[q.includes('inset')?1:0,...q.slice(0,4).map(num),c];}).filter(Boolean);
const rect=(r,o)=>({x:r.left-o.x,y:r.top-o.y,w:r.width,h:r.height});
const shown=(e,s)=>s.display!=='none'&&s.visibility!=='hidden'&&num(s.opacity)>.02&&!e.hidden&&(!e.checkVisibility||e.checkVisibility())&&!/^(SCRIPT|STYLE|TEMPLATE|DATALIST|OPTION|NOSCRIPT)$/i.test(e.tagName);
const INL=/^(inline|contents)$/;
function plainInline(e){for(const n of e.childNodes){if(n.nodeType===3||n.nodeName==='BR'||n.nodeType!==1)continue;const s=getComputedStyle(n);if(s.display==='none')continue;
  if(!INL.test(s.display)||/^(SVG|IMG|INPUT|BUTTON|CANVAS|SELECT)$/i.test(n.tagName)||s.position==='absolute'||fills(s).length||shadow(s).length||num(s.paddingLeft)||num(s.borderTopWidth)||!plainInline(n))return false;}return true;}
const piece=(n,s)=>{const t=/^pre/.test(s.whiteSpace)?n.data:n.data.replace(/[ \t\n\r]+/g,' ');return t?[t,[num(s.fontSize),+s.fontWeight||400,col(s.color)||[0,0,0,1]]]:null;};
function segs(n,o){if(n.nodeName==='BR'){o.push(['\n',null]);return o;}if(n.nodeType===3){const q=piece(n,getComputedStyle(n.parentElement));if(q)o.push(q);return o;}if(n.nodeType===1&&getComputedStyle(n).display!=='none')for(const c of n.childNodes)segs(c,o);return o;}
function textNode(nodes,host,o,box){ // nodes — вузли, що йдуть підряд
  const s0=getComputedStyle(host),g=[];for(const n of nodes)segs(n,g);let T=[];
  for(const q of g){const l=T[T.length-1],t=l&&/\s$/.test(l[0])?q[0].replace(/^ /,''):q[0];if(!t)continue;if(l&&(q[1]===null||JSON.stringify(l[1])===JSON.stringify(q[1])))l[0]+=t;else T.push([t,q[1]||(l&&l[1])]);}
  if(!T.length)return null;T[0][0]=T[0][0].replace(/^\s+/,'');T[T.length-1][0]=T[T.length-1][0].replace(/\s+$/,'');T=T.filter(x=>x[0]&&x[1]);if(!T.length)return null;
  const r=document.createRange();r.setStartBefore(nodes[0]);r.setEndAfter(nodes[nodes.length-1]);const L=[...r.getClientRects()].filter(q=>q.width>.5&&q.height>.5);if(!L.length)return null;
  const x0=Math.min(...L.map(q=>q.left)),x1=Math.max(...L.map(q=>q.right)),y0=Math.min(...L.map(q=>q.top)),y1=Math.max(...L.map(q=>q.bottom)),rows=[];for(const q of L)if(!rows.some(t=>Math.abs(t-q.bottom)<q.height*.6))rows.push(q.bottom);
  const fs=Math.max(...T.map(q=>q[1][0])),lh=num(s0.lineHeight)||fs*1.25,n=rows.length,b={left:x0,top:(y0+y1)/2-lh*n/2,width:x1-x0,height:lh*n},al=s0.textAlign==='center'?'C':/right|end/.test(s0.textAlign)?'R':'L';let cut=0,fx=0;
  if(box){if(box.width>b.width+1.5||n>1){b.left=box.left;b.width=box.width;fx=1;}if(s0.textOverflow==='ellipsis'&&host.scrollWidth>host.clientWidth+1){b.left=box.left;b.width=box.width;fx=cut=1;}}else if(n>1)b.width+=2;
  const N={t:'T',...rect(b,o),s:T,lh:R(lh),n,al};if(fx)N.fx=1;if(cut)N.cut=1;const ls=num(s0.letterSpacing);if(ls)N.ls=Math.round(ls*100)/100;if(s0.textTransform==='uppercase')N.up=1;if(/underline/.test(s0.textDecorationLine))N.ul=1;return N;}
function svgNode(e,o){const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;const q=e.cloneNode(true),A=[e,...e.querySelectorAll('*')],B=[q,...q.querySelectorAll('*')],txt=[];
  A.forEach((a,i)=>{const b=B[i],s=getComputedStyle(a);if(s.display==='none'||s.visibility==='hidden'){b.setAttribute('data-rm',1);return;}
    if(a.tagName==='text'){const t=a.textContent.trim(),p=a.getBoundingClientRect();if(t&&p.width>0){const fs=num(s.fontSize)*(p.height/(a.getBBox().height||p.height));txt.push({t:'T',...rect(p,o),s:[[t,[R(fs),+s.fontWeight||400,col(s.fill)||[0,0,0,1]]]],lh:R(p.height),n:1,al:'L'});}b.setAttribute('data-rm',1);return;}
    if(!/^(path|circle|rect|line|polyline|polygon|ellipse|use)$/.test(a.tagName)&&a!==e)return;const f=col(s.fill),k=col(s.stroke);
    if(!/^url/.test(s.fill)){const u=f?f[3]*num(s.fillOpacity):0;b.setAttribute('fill',f?hx(f):'none');if(f&&u<1)b.setAttribute('fill-opacity',u);}
    b.setAttribute('stroke',k?hx(k):'none');if(k){const u=k[3]*num(s.strokeOpacity);b.setAttribute('stroke-width',num(s.strokeWidth));if(u<1)b.setAttribute('stroke-opacity',u);b.setAttribute('stroke-linecap',s.strokeLinecap);b.setAttribute('stroke-linejoin',s.strokeLinejoin);if(s.strokeDasharray!=='none')b.setAttribute('stroke-dasharray',s.strokeDasharray.replace(/px/g,''));}
    if(num(s.opacity)<1&&a!==e)b.setAttribute('opacity',s.opacity);});
  q.querySelectorAll('[data-rm],title,desc,style,script').forEach(x=>x.remove());
  let ang=0;for(let p=e,i=0;p&&i<3;p=p.parentElement,i++){const m=/^matrix\(([^)]+)\)/.exec(getComputedStyle(p).transform);if(m){const v=m[1].split(',').map(Number);ang+=Math.round(Math.atan2(v[1],v[0])*180/Math.PI);}}
  const vb=(e.getAttribute('viewBox')||'0 0 '+r.width+' '+r.height).split(/[\s,]+/).map(Number);let inner=q.innerHTML.replace(/\s(class|style|data-[\w-]+|aria-[\w-]+|role|tabindex|focusable)="[^"]*"/g,'');if(ang%360)inner='<g transform="rotate('+ang+' '+(vb[0]+vb[2]/2)+' '+(vb[1]+vb[3]/2)+')">'+inner+'</g>';
  const inn=txt.map(t=>({...t,x:t.x-(r.left-o.x),y:t.y-(r.top-o.y)}));if(!/<(path|circle|rect|line|poly|ellipse|use)/.test(inner))return txt.length?{t:'F',...rect(r,o),c:inn,noA:1}:null;
  const root=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].map(k=>q.hasAttribute(k)?' '+k+'="'+q.getAttribute(k)+'"':'').join('');
  const N={t:'V',...rect(r,o),vb,svg:inner,root};if(e.getAttribute('preserveAspectRatio')==='none')N.par=1;
  if(vb[2]===24&&vb[3]===24&&!/url\(/.test(inner)){const one=new Set((inner+root).match(/#[0-9a-f]{6}/g)||[]);if(one.size===1)N.ic=[...one][0];}
  return txt.length?{t:'F',...rect(r,o),noA:1,nm:'Графік',c:[{...N,x:0,y:0},...inn]}:N;}
function photo(src,r,o,s){try{const iw=src.naturalWidth||src.width,ih=src.naturalHeight||src.height;if(!iw)return null;const k=Math.min(2,1600/Math.max(r.width,r.height)),c=document.createElement('canvas');c.width=Math.max(1,r.width*k);c.height=Math.max(1,r.height*k);
  const con=s.objectFit==='contain',z=(con?Math.min:Math.max)(c.width/iw,c.height/ih);c.getContext('2d').drawImage(src,(c.width-iw*z)/2,(c.height-ih*z)/2,iw*z,ih*z);const png=con||src.tagName==='CANVAS'||r.width*r.height<20000;
  return{t:'I',...rect(r,o),src:c.toDataURL(png?'image/png':'image/jpeg',.82).split(',')[1],rad:num(s.borderTopLeftRadius)};}catch(e){return null;}}
window.figKeys=window.figKeys||[];const keyOf=e=>{for(const[q,k]of window.figKeys)if(e.matches(q))return k;};
const radOf=(s,w,h)=>{const q=['TopLeft','TopRight','BottomRight','BottomLeft'].map(k=>{const v=s['border'+k+'Radius'];return R(Math.min(/%/.test(v)?num(v)/100*Math.min(w,h):num(v),999));});return q.every(x=>x===q[0])?(q[0]>0&&q[0]>=Math.min(w,h)/2-.6?999:q[0]):q;};
function pseudo(e,w,r){const s=getComputedStyle(e,w);if(s.content==='none'||s.display==='none'||num(s.opacity)<.02||s.visibility==='hidden'||s.position!=='absolute')return null;const f=fills(s),W=num(s.width),H=num(s.height);if(!f.length||W<1||H<1||W>r.width*1.5)return null;
  let x=s.left!=='auto'?num(s.left):r.width-num(s.right)-W,y=s.top!=='auto'?num(s.top):r.height-num(s.bottom)-H;const m=/^matrix\(([^)]+)\)/.exec(s.transform);if(m){const v=m[1].split(',').map(Number);x+=v[4];y+=v[5];if(Math.abs(v[0])<.05)return null;}
  if(s.translate&&s.translate!=='none')s.translate.split(' ').forEach((v,i)=>{const d=/%/.test(v)?num(v)/100*(i?H:W):num(v);if(i===0)x+=d;else if(i===1)y+=d;});
  return{t:'F',x,y,w:W,h:H,f,rad:radOf(s,W,H),abs:1,z:+s.zIndex||0,nm:'Позначка'};}
const ord=e=>{const s=getComputedStyle(e),z=+s.zIndex;return s.position==='static'||s.position==='relative'&&!z?0:z<0?-1:z>0?2+z:1;};
function walk(e,o){const s=getComputedStyle(e);if(!shown(e,s))return null;
  if(e.tagName.toLowerCase()==='svg'){const v=svgNode(e,o);if(v){if(num(s.opacity)<1)v.op=num(s.opacity);if(s.position==='absolute')v.abs=1;}return v;}
  const r=e.getBoundingClientRect();if(e.classList.contains('sr-only')||s.clip==='rect(0px, 0px, 0px, 0px)')return null;
  let kids=[];const O={x:r.left,y:r.top},N={t:'F',...rect(r,o)};if(/absolute|fixed/.test(s.position))N.abs=1;
  if(/^(IMG|CANVAS)$/.test(e.tagName)){if(r.width<2)return null;let p=photo(e,r,o,s);if(!p&&e.tagName==='IMG')p={t:'F',...rect(r,o),f:[[75,139,95,1]],rad:999,k:'Аватар',row:1,hug:1,c:[{t:'T',x:r.width/2-5,y:r.height/2-10,w:10,h:20,s:[['О',[14,700,[255,255,255,1]]]],lh:20,n:1,al:'C'}]};if(p&&N.abs)p.abs=1;return p;}
  const bw=['Top','Right','Bottom','Left'].map(k=>s['border'+k+'Style']==='none'?0:num(s['border'+k+'Width'])),box={left:r.left+num(s.paddingLeft)+bw[3],width:r.width-num(s.paddingLeft)-num(s.paddingRight)-bw[1]-bw[3]};
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)){const ty=(e.type||'').toLowerCase();if(r.width<2)return null;
    if(!/^(checkbox|radio|range|file|color)$/.test(ty)){const v=e.tagName==='SELECT'?(e.selectedOptions[0]||{}).text:ty==='password'?'••••••':e.value,t=(v||e.placeholder||'').trim();
      if(t){const c=col(v?s.color:getComputedStyle(e,'::placeholder').color)||[60,73,83,1],lh=num(s.lineHeight)||num(s.fontSize)*1.3,y=e.tagName==='TEXTAREA'?num(s.paddingTop):(r.height-lh)/2;kids.push({t:'T',x:box.left-r.left,y,w:box.width,h:e.tagName==='TEXTAREA'?Math.max(lh,r.height-2*y):lh,s:[[t,[num(s.fontSize),+s.fontWeight||400,c]]],lh:R(lh),n:e.tagName==='TEXTAREA'?2:1,al:s.textAlign==='center'?'C':'L',fx:1});}}}
  else if(plainInline(e)){if(e.textContent.trim()){const list=[...e.childNodes].filter(n=>n.nodeType===3||n.nodeType===1),t=textNode(list,e,O,/inline|flex|grid/.test(s.display)?null:box);if(t)kids.push(t);}}
  else{let run=[];const els=[],flush=()=>{if(run.some(n=>n.textContent.trim())){const t=textNode(run,e,O,null);if(t)els.push([0,t]);}run=[];};
    for(const c of e.childNodes){if(c.nodeType===3){run.push(c);continue;}if(c.nodeType!==1)continue;const cs=getComputedStyle(c);if(cs.display==='none')continue;
      if(run.length&&INL.test(cs.display)&&/^(B|STRONG|EM|I|SPAN|SMALL|A|BR)$/.test(c.tagName)&&!fills(cs).length&&cs.position!=='absolute'&&plainInline(c)&&!keyOf(c)&&!/flex|grid/.test(s.display)){run.push(c);continue;}
      flush();for(const q of cs.display==='contents'?c.children:[c]){const k=walk(q,O);if(k)els.push([ord(q),k]);}}
    flush();els.map((x,i)=>[x[0],i,x[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(x=>kids.push(x[2]));}
  for(const w of['::before','::after']){const p=pseudo(e,w,r);if(p)(p.z<0||w==='::before'&&p.z<1)?kids.unshift(p):kids.push(p);}
  const f=fills(s),sh=shadow(s);if(f.length)N.f=f;if(sh.length)N.sh=sh;if(bw.some(Boolean)){const c=col(s['border'+['Top','Right','Bottom','Left'][bw.findIndex(Boolean)]+'Color']);if(c)N.st=[bw,c];}
  const ra=radOf(s,r.width,r.height),vis=N.f||N.sh||N.st;if(ra&&(vis||s.overflow!=='visible'))N.rad=ra;if(num(s.opacity)<1)N.op=num(s.opacity);if(/hidden|auto|scroll|clip/.test(s.overflowX))N.clip=1;
  const k=keyOf(e);if(k)N.k=k;const lab=e.getAttribute('aria-label')||e.title;if(lab)N.nm=lab.slice(0,40);else if(/^H[1-4]$/.test(e.tagName))N.nm='Заголовок';
  if(/flex/.test(s.display)&&/row/.test(s.flexDirection))N.row=1;if(num(s.flexGrow))N.grow=1;if(/inline/.test(s.display)||e.tagName==='BUTTON')N.hug=1;
  if(!vis&&!kids.length)return null;
  if(!vis&&(r.width<1||r.height<1)){const b=bb(kids);kids.forEach(q=>{q.x-=b.x;q.y-=b.y;});N.x+=b.x;N.y+=b.y;N.w=b.w;N.h=b.h;}
  if(!vis&&!N.k&&!N.clip&&!N.op&&kids.length===1){const q=kids[0];q.x+=N.x;q.y+=N.y;if(N.abs)q.abs=1;if(N.grow)q.grow=1;if(N.nm&&!q.nm)q.nm=N.nm;return q;}
  if(kids.length)N.c=kids;return N;}
/* авторозкладка: прямі розрізи, доки проміжки в кожній групі не стануть рівними */
const bb=L=>{const x=Math.min(...L.map(q=>q.x)),y=Math.min(...L.map(q=>q.y));return{x,y,w:Math.max(...L.map(q=>q.x+q.w))-x,h:Math.max(...L.map(q=>q.y+q.h))-y};};
function cuts(L,ax){const p=ax==='V'?'y':'x',z=ax==='V'?'h':'w',S=[...L].sort((a,b)=>a[p]-b[p]),G=[[S[0]]],gaps=[];let end=S[0][p]+S[0][z];for(const q of S.slice(1)){if(q[p]>=end-.9){gaps.push(q[p]-end);G.push([q]);}else G[G.length-1].push(q);end=Math.max(end,q[p]+q[z]);}return G.length>1?{G,gaps}:null;}
function arrange(P,L,pref){if(!L.length)return false;const W=P.w,H=P.h;let ax,G,gap=0;
  if(L.length===1){ax=pref;G=[L];}else{let q=null;for(const a of pref==='H'?['H','V']:['V','H']){q=cuts(L,a);if(q){ax=a;break;}}if(!q)return false;const mx=Math.max(...q.gaps),mn=Math.min(...q.gaps);
    if(mx-mn<=1.2){G=q.G;gap=q.gaps.reduce((a,b)=>a+b,0)/q.gaps.length;}else{G=[[...q.G[0]]];q.gaps.forEach((g,i)=>{if(g>=mx-1.2)G.push([...q.G[i+1]]);else G[G.length-1].push(...q.G[i+1]);});gap=mx;}}
  const items=G.map(g=>{if(g.length===1)return g[0];const b=bb(g),F={t:'F',...b,g:1,c:g.map(q=>({...q,x:q.x-b.x,y:q.y-b.y}))};arrange(F,F.c.slice(),ax==='V'?'H':'V');return F;});
  const b=bb(items),c=ax==='V'?['x','w',W]:['y','h',H],m=ax==='V'?['y','h',H]:['x','w',W],lo=b[c[0]],hi=lo+b[c[1]],mid=q=>Math.abs(q[c[0]]+q[c[1]]/2-(lo+hi)/2)<1.6;
  let cr=items.every(mid)&&ax==='H'?'CENTER':items.every(q=>Math.abs(q[c[0]]-lo)<1.1)?'MIN':items.every(mid)?'CENTER':items.every(q=>Math.abs(q[c[0]]+q[c[1]]-hi)<1.1)?'MAX':null;
  if(!cr){items.forEach((q,i)=>{const d=q[c[0]]-lo;if(d<1.1)return;const V={t:'F',g:1,x:q.x,y:q.y,w:q.w,h:q.h};V[c[0]]=lo;V[c[1]]=d+q[c[1]];V.c=[{...q,x:q.x-V.x,y:q.y-V.y}];V.a=[ax==='V'?'H':'V',0,ax==='V'?[0,0,0,M(d)]:[M(d),0,0,0],'MIN','MIN'];items[i]=V;});cr='MIN';}
  const s0=b[m[0]],s1=m[2]-s0-b[m[1]];let pr='MIN';if(ax==='H'&&items.length===2&&gap>24&&!P.hug)pr='SPACE_BETWEEN';else if(Math.abs(s0-s1)<1.6&&(ax==='H'?P.hug||items.length===1:H<90&&!P.g))pr='CENTER';
  P.a=[ax,M(gap),[b.y,W-b.x-b.w,H-b.y-b.h,b.x].map(v=>Math.max(0,M(v))),cr,pr];P.c=items;return true;}
function lay(n){if(!n.c)return;n.c.forEach(lay);if(n.a||n.noA)return;const ab=n.c.filter(q=>q.abs),L=n.c.filter(q=>!q.abs),out=L.some(q=>q.x<-1||q.y<-1||!n.clip&&(q.x+q.w>n.w+1.5||q.y+q.h>n.h+1.5)),q={...n};
  if(L.length&&!out&&arrange(q,L,n.row||n.hug?'H':'V')){const i0=n.c.indexOf(L[0]),first=ab.filter(z=>n.c.indexOf(z)<i0);n.a=q.a;n.c=[...first,...q.c,...ab.filter(z=>!first.includes(z))];}else n.c.forEach(z=>delete z.abs);}
const clean=n=>{for(const k of['x','y','w','h'])n[k]=R(n[k]);for(const k of['z','row','noA'])delete n[k];(n.c||[]).forEach(clean);return n;};
window.figCap=(roots,o={})=>{const O={x:0,y:0},c=[];for(const r of roots){const n=walk(typeof r==='string'?document.querySelector(r):r,O);if(n)c.push(n);}let bg=fills(getComputedStyle(document.body));if(!bg.length)bg=fills(getComputedStyle(document.documentElement));return{w:o.w||innerWidth,h:o.h||innerHeight,bg,c};};
window.figLay=n=>{lay(n);return clean(n);};
})();
