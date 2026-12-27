/* Prasy · dibujos animados que explican cada respuesta del simulador. Base, esquemas y trazados. Sin librerías. */
(()=>{
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const K={piel:'#F3CBAA',piel2:'#E4AC85',musc:'#CF6A5E',san:'#C0392B',ven:'#4A7FB5',hue:'#F6EEDC',pul:'#F0A8A0',aire:'#CBE5F4',liq:'#8CC3E6',ner:'#FFC53D',bil:'#8DAA3B',ute:'#E88F95',pla:'#A63A44',hig:'#A6483C',tin:'#0A2233',mar:'#12609C',bien:'#0B6B47',mal:'#B3261A',gris:'#C9D6DE'};
let I=0;                                                   // turno en que aparece cada parte
const i=(p=1)=>`--i:${Math.round((I+=p)*10)/10}`;
const parte=(t,n)=>String(t).split('|').flatMap(s=>{const o=[''];for(const w of s.split(' ')){const u=o[o.length-1];if(u&&(u+' '+w).length>n)o.push(w);else o[o.length-1]=u?u+' '+w:w}return o});
const svg=(h,c)=>`<svg viewBox="0 0 360 ${h}" aria-hidden="true" focusable="false">${c}</svg>`;
const tx=(x,y,t,o={})=>`<text class="ap ${o.c||''}" style="${i(o.p??1)}" x="${x}" y="${y}" text-anchor="${o.a||'start'}"${o.f?` fill="${o.f}"`:''}>${parte(t,o.n||99).map((l,k)=>`<tspan x="${x}"${k?' dy="17"':''}>${E(l)}</tspan>`).join('')}</text>`;
const tr=(d,o={})=>`<path class="tr" style="${i(o.p??1)};--t:${o.t||.7}s" pathLength="1" d="${d}" fill="none" stroke="${o.s||K.tin}" stroke-width="${o.w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const foco=(x,y,c=K.mal,r=5)=>`<g class="cr" style="${i(.5)}"><circle class="on" cx="${x}" cy="${y}" r="${r*2}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/></g>`;
/* rótulos a la derecha del dibujo, unidos con una línea y sin pisarse */
const rot=(L,o={})=>{const x0=o.x||246,n=o.n||13,a=o.y0||12,b=o.y1||226;L=L.map(([x,y,t,c])=>({x,y,l:parte(t,n),c:c||K.mal})).sort((p,q)=>p.y-q.y);let y=a;
 for(const k of L){k.h=k.l.length*17+9;k.m=Math.max(y+k.h/2,k.y);y=k.m+k.h/2}
 y=b;for(let j=L.length;j--;){const k=L[j];k.m=Math.min(k.m,y-k.h/2);y=k.m-k.h/2}
 return L.map(k=>foco(k.x,k.y,k.c)+tr(`M${k.x} ${k.y}L${x0-18} ${k.m}H${x0-6}`,{w:1.6,p:.3,t:.4})+tx(x0,k.m-(k.l.length-1)*8.5+5.4,k.l.join('|'),{p:.4,c:'r'})).join('')};
const suave=P=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let k=0;k<P.length-1;k++){const a=P[k-1]||P[k],b=P[k],c=P[k+1],e=P[k+2]||c,f=v=>v.toFixed(1);d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d};
const R={};

/* ---------- esquemas ---------- */
R.compara=({c,s,f})=>{const S=[].concat(s??-1),q=k=>S.includes(k)?' class="s"':'';return`<table class="d-cmp${c.length>3?' n4':''}"><thead><tr>${c.map((x,k)=>`<th scope="col"${q(k)}>${E(x)}</th>`).join('')}</tr></thead>${f.map(r=>`<tbody class="ap" style="${i()}"><tr><th colspan="${c.length}">${E(r[0])}</th></tr><tr>${r.slice(1).map((x,k)=>`<td${q(k)}>${E(x)}</td>`).join('')}</tr></tbody>`).join('')}</table>`};
R.intervalo=({e:[a,b],v,u=1})=>{const X=q=>24+(q-a)/(b-a)*312,h=v.length*62+52;return svg(h,`<path d="M${X(u)} 4V${h-44}" stroke="${K.tin}" stroke-width="2" stroke-dasharray="5 5"/>`+v.map(([n,t,l,m,s],k)=>{const y=v.length&&k*62+42,c=l>u||s<u?K.bien:'#8A6A12';return tx(4,y-22,n,{c:'r'})+tx(356,y-22,t,{a:'end',p:0})+tr(`M${X(l)} ${y}H${X(s)}`,{s:c,w:5})+tr(`M${X(l)} ${y-8}V${y+8}M${X(s)} ${y-8}V${y+8}`,{s:c,w:3,p:.4})+`<rect class="ap" style="${i(.4)}" x="${X(m)-8}" y="${y-8}" width="16" height="16" rx="3" fill="${c}"/>`}).join('')+tx(X(u),h-26,'1 = sin efecto',{a:'middle',c:'r'})+tx(4,h-4,'Protege',{p:.2})+tx(356,h-4,'Aumenta el riesgo',{a:'end',p:0}))};
R.linea=({t,p})=>{const T=t.reduce((a,x)=>a+(x[2]||1),0),an=Math.max(...t.map(([n,q,w])=>Math.max(...n.split(' ').map(x=>x.length*8.9),...String(q||'').split(' ').map(x=>x.length*8.1),t.length>1?(n+q).length*2.3:0)*T/(w||1)))+4*t.length;let u=0;   // ancho que necesita para que ninguna palabra se encime
 const s=t.map(([n,q,w,c])=>{const a=u;u+=(w||1)/T;return`<div class="ap ${c||''}" style="flex-grow:${w||1};${i()}"><i></i><b>${E(n)}</b><span>${E(q)}</span>${p&&p[0]>=a&&p[0]<u?`<em>${E(p[1])}</em>`:''}</div>`}).join('');return`<div class="d-lin${an>500?' v':an>296?' vc':''}">${p?`<div class="d-mar ap" style="--x:${p[0]};${i()}"><b>${E(p[1])}</b><i></i></div>`:''}<div class="d-seg">${s}</div></div>`};
R.rangos=({v})=>`<div class="d-ran">${v.map(([n,t,[a,b],[l,h],x,g])=>{const P=y=>Math.max(1.5,Math.min(98.5,(y-a)/(b-a)*100)),m=x<l?'bajo':x>h?'alto':'normal';return`<div class="ap${m==='normal'?'':' fu'}" style="${i()}"><p><span>${E(n)}</span><b>${E(t)}</b><em>${E(g||m)}</em></p><div class="d-via"><i style="left:${P(l)}%;width:${P(h)-P(l)}%"></i><u style="left:${P(x)}%;--c:${P((l+h)/2)}%;${i(.6)}"></u></div></div>`}).join('')}<p class="d-ley"><i></i>Zona normal</p></div>`;
R.pasos=({p,s})=>{const S=[].concat(s??-1);return`<ol class="d-pas">${p.map((x,k)=>{const[a,b]=[].concat(x);return`<li class="ap${S.includes(k)?' s':''}" style="${i(1.3)}"><b>${E(a)}</b>${b?`<span>${E(b)}</span>`:''}</li>`}).join('')}</ol>`};
R.cadena=({p,f})=>`<ol class="d-cad ${f||''}">${p.map(x=>`<li class="ap" style="${i(1.6)}">${E(x)}</li>`).join('')}</ol>`;
const barras=b=>{const m=b.every(x=>/%|de cada 100/.test(x[2]||''))?100:Math.max(...b.map(x=>x[1]));return`<div class="d-bar">${b.map(x=>`<div class="ap" style="${i()}"><span>${E(x[0])}</span><i class="${x[3]||''}" style="--w:${x[1]/m};${i(.4)}"></i><b>${E(x[2]??x[1])}</b></div>`).join('')}</div>`};
R.cuenta=({l,b})=>`<div class="d-cta">${l.map(x=>`<p class="ap" style="${i(1.7)}">${E(x)}</p>`).join('')}${b?barras(b):''}</div>`;
R.barras=({b})=>barras(b);
R.tabla2=({f,c,a,r,t})=>`<table class="d-t2${a.flat().some(x=>String(x).length>9)?' t':''}"><thead><tr><td></td>${c.map(x=>`<th scope="col">${E(x)}</th>`).join('')}</tr></thead><tbody>${a.map((q,k)=>`<tr class="ap" style="${i()}"><th scope="row">${E(f[k])}</th>${q.map((x,j)=>`<td${t&&t[k]&&t[k][j]?' class="s"':''}>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="d-cta">${(r||[]).map(x=>`<p class="ap" style="${i(1.7)}">${E(x)}</p>`).join('')}</div>`;
R.personas=({n,k,t,c})=>{I=10;return`<div class="d-per"><div class="d-pun" style="--c:${c||10}">${Array.from({length:n},(_,j)=>`<i class="cr${j<k?' s':''}" style="--i:${(j*10/n).toFixed(1)}"></i>`).join('')}</div>${t.map((x,j)=>`<p class="ap" style="${i()}"><i${j?'':' class="s"'}></i>${E(x)}</p>`).join('')}</div>`};
R.escala=({f,t})=>`<div class="d-esc">${f.map(([n,v,m,d])=>`<div class="ap" style="${i()}"><p><span>${E(n)}</span><b>${v}</b></p><div>${Array.from({length:m},(_,j)=>`<i${j<v?' class="s"':''}></i>`).join('')}</div>${d?`<em>${E(d)}</em>`:''}</div>`).join('')}<p class="d-tot ap" style="${i()}">${E(t)}</p></div>`;
R.lista=({p,r})=>`<ul class="d-lis">${p.map(x=>{const[a,s]=Array.isArray(x)?x:[x,1];return`<li class="ap ${s?'s':'n'}" style="${i(1.2)}">${E(a)}</li>`}).join('')}</ul>${r?`<p class="d-tot ap" style="${i()}">${E(r)}</p>`:''}`;
R.principios=({s})=>`<div class="d-pri">${[['Autonomía','La persona decide sobre su cuerpo'],['Beneficencia','Buscar su bien'],['No maleficencia','No causar daño'],['Justicia','Repartir sin discriminar']].map(([a,b],k)=>`<div class="ap${[].concat(s).includes(k)?' s':''}" style="${i(.6)}"><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
R.foto=({k,m,e})=>{const f=(globalThis.CACES_FOTOS||{})[k];if(!f)return'';return`<div class="d-fot" style="aspect-ratio:${f.w}/${f.h}"><img src="img/${k}.webp" width="${f.w}" height="${f.h}" alt="${E(e||f.t||'')}" loading="lazy" decoding="async">${(m||[]).map(([x,y,r])=>`<i class="cr" style="left:${x}%;top:${y}%;width:${r*2}%;${i(3)}"></i>`).join('')}</div><p class="d-cre">Foto: <a href="${E(f.u)}" target="_blank" rel="noopener">${E(f.a)}</a>, ${E(f.l)}</p>`};

/* ---------- curvas ---------- */
R.curvas=({x,s,b,y})=>{const X=v=>30+v*316,Y=v=>160-v*132,C=[K.mal,K.mar,'#A86A00',K.bien];let h='';
 if(b)h+=`<rect class="ap" style="${i()}" x="${X(b[0])}" y="16" width="${X(b[1])-X(b[0])}" height="144" rx="6" fill="#FFE9B0"/>`+tx((X(b[0])+X(b[1]))/2,33,b[2],{a:'middle',c:'r p',p:0,n:15});
 h+=`<path d="M30 14V160H348" fill="none" stroke="${K.tin}" stroke-width="1.6" stroke-linecap="round"/>`+x.map((t,k)=>`<text class="p" x="${X(x.length>1?k/(x.length-1):.5)}" y="180" text-anchor="${k?(k===x.length-1?'end':'middle'):'start'}">${E(t)}</text>`).join('')+(y?`<text class="p" x="30" y="8">${E(y)}</text>`:'');
 s.forEach(([n,P,q,c],k)=>{c=c||C[k%4];h+=tr(suave(P.map(([a,v])=>[X(a),Y(v)])),{s:c,w:3.4,t:1.3,p:1.5})+tx(X(q[0]),Y(q[1]),n,{f:c,c:'r',p:2,a:q[2]||'start',n:18})});return svg(188,h)};

/* ---------- electrocardiograma ---------- */
const G=(t,a,m,w)=>a*Math.exp(-((t-m)**2)/(2*w*w)),L=(t,a,b,w=.012)=>1/(1+Math.exp(-(t-a)/w))-1/(1+Math.exp(-(t-b)/w));
const LAT={ // forma de un latido alrededor de la onda R
 n:t=>G(t,.13,-.17,.025)+G(t,-.08,-.035,.01)+G(t,1,0,.012)+G(t,-.22,.036,.012)+G(t,.26,.25,.045),
 sinP:t=>G(t,-.08,-.035,.01)+G(t,1,0,.012)+G(t,-.22,.036,.012)+G(t,.2,.24,.045),
 st:t=>G(t,.12,-.17,.025)+G(t,-.16,-.04,.013)+G(t,.8,0,.012)+.42*L(t,.03,.27,.02)+G(t,.2,.22,.05),
 inf:t=>G(t,.12,-.17,.025)+G(t,1,0,.012)-.24*L(t,.04,.2,.014)-G(t,.12,.24,.04),
 k:t=>G(t,.03,-.2,.03)+G(t,.7,0,.03)+G(t,-.3,.07,.026)+G(t,.92,.25,.027),
 u:t=>G(t,.14,-.17,.025)+G(t,1,0,.012)+G(t,-.2,.036,.012)-.07*L(t,.06,.2)+G(t,.06,.22,.035)+G(t,.2,.39,.04),
 anc:t=>G(t,.95,0,.045)+G(t,-.55,.15,.05),
 per:t=>G(t,.12,-.17,.025)-.07*L(t,-.14,-.04)+G(t,.8,0,.012)+.16*L(t,.03,.2,.02)+G(t,.34,.23,.05)};
const RIT={
 normal:{b:[.45,1.25,2.05,2.85,3.65],f:'n',m:'Ritmo regular con ondas P'},stemi:{b:[.45,1.2,1.95,2.7,3.45,4.2],f:'st',m:'Segmento ST elevado',z:[.04,.27]},infra:{b:[.45,1.2,1.95,2.7,3.45,4.2],f:'inf',m:'Segmento ST descendido',z:[.03,.2]},
 fa:{b:[.3,.86,1.62,2.03,2.86,3.3,4.02],f:'sinP',r:t=>.05*Math.sin(44*t)+.035*Math.sin(33*t+1),m:'Ritmo irregular, sin ondas P'},flutter:{b:[.5,1.3,2.1,2.9,3.7],f:'sinP',r:t=>.16*(((t*5)%1)*-2+1),m:'Ondas en dientes de sierra'},
 tsv:{b:Array.from({length:13},(_,k)=>.2+k*.33),f:'sinP',m:'QRS angosto, regular y muy rápido'},tv:{b:Array.from({length:12},(_,k)=>.2+k*.36),f:'anc',m:'QRS ancho y rápido'},
 fv:{b:[],r:t=>.42*Math.sin(27*t+Math.sin(5*t)*2)*(.6+.4*Math.sin(3.1*t))+.2*Math.sin(41*t+2),m:'Trazo caótico, sin QRS'},asistolia:{b:[],r:t=>.015*Math.sin(5*t),m:'Línea casi plana'},
 bav1:{b:[.6,1.5,2.4,3.3],f:'sinP',P:[.24,1.14,2.04,2.94,3.84],m:'PR largo y constante'},mobitz2:{b:[.45,1.25,2.85,3.65],f:'sinP',P:[.28,1.08,1.88,2.68,3.48],m:'Una onda P sin QRS',q:[1.88]},wenck:{b:[.4,1.26,2.12,3.6],f:'sinP',P:[.24,1.02,1.8,2.58,3.44],m:'El PR se alarga hasta que falta un QRS',q:[2.58]},
 bav3:{b:[.9,2.4,3.9],f:'anc',P:[.2,.86,1.52,2.18,2.84,3.5,4.12],m:'Ondas P y QRS cada una por su lado'},hiperk:{b:[.45,1.25,2.05,2.85,3.65],f:'k',m:'Onda T alta y picuda',z:[.16,.34]},hipok:{b:[.45,1.3,2.15,3,3.85],f:'u',m:'T aplanada y onda U',z:[.3,.48]},pericarditis:{b:[.45,1.2,1.95,2.7,3.45,4.2],f:'per',m:'ST elevado y cóncavo en casi todas',z:[.04,.3]},
 brad:{b:[.6,2,3.4],f:'n',m:'Ritmo lento y regular'}};
R.ecg=({r='normal',d,m})=>{const q=RIT[r],W=360,T=4.3,X=t=>t/T*W,Y=v=>104-v*70;let P='';for(let x=0;x<=W;x+=.75){const t=x/W*T;let v=q.r?q.r(t):0;for(const b of q.b)if(Math.abs(t-b)<.62)v+=LAT[q.f](t-b);for(const p of q.P||[])v+=G(t,.14,p,.028);P+=(x?'L':'M')+x.toFixed(2)+' '+Y(v).toFixed(1)}
 const g=(p,w,o)=>{let s='';for(let x=0;x<=W;x+=p)s+=`M${x.toFixed(1)} 14V146`;for(let y=14;y<=146.1;y+=p)s+=`M0 ${y.toFixed(1)}H360`;return`<path d="${s}" stroke="#E9A9A0" stroke-width="${w}" opacity="${o}"/>`};
 let h=`<rect y="14" width="360" height="132" rx="10" fill="#FFF6F3"/>`+g(3.348,.35,.5)+g(16.74,.7,.75);
 h+=`<path class="tr" style="--i:0;--t:3s" pathLength="1" d="${P}" fill="none" stroke="${K.tin}" stroke-width="2" stroke-linejoin="round"/>`;I=12;
 if(q.z)h+=q.b.slice(1,4).map(b=>`<rect class="ap" style="${i(.4)}" x="${X(b+q.z[0])}" y="26" width="${X(q.z[1]-q.z[0])}" height="92" rx="5" fill="#FFC53D" opacity=".42"/>`).join('');
 if(q.q)h+=q.q.map(b=>foco(X(b),Y(.14),K.mal,4)).join('');
 h+=(d?`<text class="p" x="2" y="10">Derivación ${E(d)}</text>`:'')+tx(180,170,m||q.m,{a:'middle',c:'r'});return svg(178,h)};

/* ---------- monitoreo fetal: arriba el corazón del bebé, abajo las contracciones ---------- */
R.ctg=({x='tardia'})=>{const C=[70,180,290],A={tardia:[26,24,30],temprana:[0,22,24],variable:[-14,11,46],normal:[0,17,-20]}[x];let P='',Q='',s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647-.5;
 for(let u=0;u<=360;u+=2){let f=58+az()*5+Math.sin(u/9)*2.2,c=0;C.forEach((k,j)=>{const a=x==='variable'?A[0]+j*13:A[0];f+=A[2]*Math.exp(-((u-k-a)**2)/(2*(A[1]*.62)**2));c+=Math.exp(-((u-k)**2)/(2*17**2))});P+=(u?'L':'M')+u+' '+f.toFixed(1);Q+=(u?'L':'M')+u+' '+(176-c*44).toFixed(1)}
 let h=`<text class="p" x="2" y="11">Corazón del bebé</text><rect width="360" height="104" y="18" rx="10" fill="#fff"/><text class="p" x="2" y="141">Contracciones</text><rect width="360" height="60" y="148" rx="10" fill="#fff"/>`+[40,62,84,106].map(y=>`<path d="M0 ${y}H360" stroke="#E3ECF1"/>`).join('')+`<path class="tr" style="--i:1;--t:3s" pathLength="1" d="${P}" fill="none" stroke="${K.mal}" stroke-width="2.2"/><g transform="translate(0 25)"><path class="tr" style="--i:1;--t:3s" pathLength="1" d="${Q}" fill="none" stroke="${K.mar}" stroke-width="2.4"/></g>`;I=13;
 if(x==='tardia'||x==='temprana')h+=C.map(k=>tr(`M${k} 157V46`,{s:K.mar,w:1.4,p:.3,t:.3})+(A[0]?tr(`M${k+A[0]} 98V46`,{s:K.mal,w:1.4,p:.2,t:.3}):'')).join('');
 h+=tx(180,230,{tardia:'La caída llega después de la contracción',temprana:'La caída coincide con la contracción',variable:'Caídas bruscas, sin relación fija',normal:'Sube con los movimientos: es buena señal'}[x],{a:'middle',c:'r'});return svg(238,h)};

globalThis.DIBUJOS={R,E,K,i,parte,svg,tx,tr,foco,rot,suave,cero:()=>{I=0}};
/* arma la figura completa: dibujo, frase y botón para verlo otra vez */
const ojo=globalThis.IntersectionObserver&&new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('esp');ojo.unobserve(e.target);e.target.guia?.()}}),{rootMargin:'0px 0px -16% 0px'});
/* recorrido: después de aparecer, cada parte se ilumina en orden, al ritmo de lectura. Una sola vuelta, con pausa */
const SEL={compara:'tbody.ap',tabla2:'tbody .ap',lista:'li.ap,.d-tot'};let vez=0;
const recorre=(g,t,b)=>{let k=-1,h,L=[];const fin=()=>{clearTimeout(h);h=0;L.forEach(x=>x.classList.remove('act'));g.classList.remove('guia');b.textContent='Ver otra vez'},va=()=>{if(!g.isConnected)return fin();L[k]?.classList.remove('act');if(++k>=L.length)return fin();L[k].classList.add('act');h=setTimeout(va,Math.min(4200,1100+L[k].textContent.length*34))};
 return{ini(e=900){fin();L=[...g.querySelectorAll('.d-caja '+(SEL[t]||'.ap'))].filter(x=>x.textContent.trim());if(L.length<2)return;k=-1;const n=L.length*130;h=setTimeout(()=>{g.classList.add('guia');b.textContent='Pausar';va()},e+n)},pausa(){if(h){clearTimeout(h);h=0;b.textContent='Seguir';g.classList.add('par');return}g.classList.remove('par');b.textContent='Pausar';va()},get activo(){return g.classList.contains('guia')}}};
const doc=()=>{const G=globalThis.GENTE;if(!G)return'';const v=vez++%4;return`<svg class="ge d-doc" viewBox="-46 -192 116 196" aria-hidden="true">${G.per(0,0,{m:1,r:'#F4F8FA',t:'#1F6E8C',p:v,a:'s',l:v%2,c:['#231710','#3A2418','#1B1B1B','#5A3A22'][v]})}</svg>`};
globalThis.dibujo=s=>{const[t,o,c]=s,g=document.createElement('figure');g.className='dib t-'+t;if(ojo){g.classList.add('esp');ojo.observe(g)}
 const pon=()=>{I=0;const h=R[t]?R[t](o||{}):'';if(h)g.querySelector('.d-caja').innerHTML=h;return!!h};
 g.innerHTML=`<div class="d-caja"></div>${c?`<figcaption>${doc()}<span>${E(c)}</span></figcaption>`:''}`;if(!pon())return null;
 if((t!=='foto'||o.m)&&!document.documentElement.classList.contains('quieto')){const b=document.createElement('button');b.type='button';b.className='d-rep';b.textContent='Ver otra vez';const r=recorre(g,t,b);b.onclick=()=>{if(r.activo)r.pausa();else{pon();r.ini()}};g.guia=()=>r.ini(1300);if(!ojo)g.guia();g.append(b)}
 return g};
/* el caso: dibuja a la persona del enunciado solo con lo que el texto dice (edad, sexo, embarazo y dónde le duele) */
const NO='(?<!sin |sin fiebre ni |niega |no tiene |ni |tuvo |antes tenía )',ZO=[['dolor (torácico|precordial|de pecho|en el pecho|retroesternal)|opresión (torácica|en el pecho)',0,-98],['cefalea|dolor de cabeza',0,-160],['odinofagia|dolor de garganta',0,-126],['epigastri|dolor abdominal|dolor (?:[a-záéíóú ,]{0,40})(?:abdomen|barriga|hipocondrio|fosa ilíaca)',0,-78],['disuria|sangrado vaginal|flujo vaginal|ardor al orinar|sangra por la vagina',0,-62],['lumbalgia|dolor lumbar|dolor de espalda',16,-78],['no mueve el brazo|dolor (?:de|en el|del) (?:brazo|hombro|codo)',30,-84],['dolor (?:de|en la|en las) (?:pierna|rodilla|pantorrilla)s?|pierna hinchada',11,-36],['\\btos\\b|disnea|falta de aire|le falta el aire|silbidos',0,-98]].map(([r,x,y])=>[RegExp(NO+'(?:'+r+')','i'),x,y]);
globalThis.dibujaCaso=q=>{const G=globalThis.GENTE;if(!G)return null;const x=q.replace(/\s+/g,' ');if(/no responde|no respira|inconsciente|desploma|\bparo\b|reanima|convulsi|coma\b|muert|murió|fallec|cadáver|suicid|matarse|quitarse la vida|abus|viola|agre[ds]|golpe[aó]|maltrat|amputa|óbito/i.test(x))return null;const m=x.match(/(\d{1,3}) (años|año|meses|mes|días|día|semanas)(?: de (?:edad|vida|nacid[oa]))?(?=[ .,;:?])/i),emb=/\b(embarazada|gestante|primigesta|multigesta|semanas de (?:embarazo|gestación))\b/i.test(x)&&!/\bno (?:está )?embarazada/i.test(x),pue=/\b(puérpera|posparto)\b/i.test(x);
 const fem=emb||pue||/\b(mujer|niña|adolescente femenina|una paciente|señora)\b/i.test(x),mas=!fem&&/\b(hombre|varón|niño|un paciente|señor|un adolescente)\b/i.test(x),beb=/\b(recién nacid[oa]|neonato|lactante|bebé)\b/i.test(x);if(/\b(niños|hombres|mujeres|estudio|comunidad|gestantes|embarazadas)\b/i.test(x)&&!m)return null;
 const n=m?+m[1]:0,u=m?m[2].toLowerCase():'',ed=/^año/.test(u),chi=/^(mes|dí)/.test(u)&&(beb||fem||mas)&&!emb&&!pue,s=[...x].reduce((t,c)=>t+c.charCodeAt(0),0),R=['#D98B2B','#7A5BB5','#3E8E6E','#B5485E','#2C7FB8'][s%5];
 const beBrazos=(chi&&n<(/^mes/.test(u)?18:99))||(beb&&!ed&&/^sem/.test(u)&&n<9);let rot,per;
 if(beBrazos){if(/^dí/.test(u)&&!beb)return null;rot=m[1]+' '+u;per=G.per(500,400,{f:1,l:1,r:R,p:s%4,g:'s',a:'d',v:1,e:1.25,x:'<g class="ge-c"><circle cx="42" cy="-104" r="15" fill="#C98A5E"/><circle cx="37" cy="-104" r="2" fill="#1B2A35"/><circle cx="47" cy="-104" r="2" fill="#1B2A35"/><path d="M30-94q-22 14-9 36h32q10-22-2-36z" fill="#FFC53D"/></g>'})}
 else{if(emb&&/^sem/.test(u)&&n>3&&n<43)rot=n+' semanas|embarazada';else if(ed&&n>1&&n<111&&(fem||mas)&&!(emb&&(n<10||n>55)))rot=n+' años'+(emb?'|embarazada':'');else return null;
 const a=ed?n:28,e=a<4?.62:a<10?.8:a<15?.98:1.25,z=ZO.find(o=>o[0].test(x));per=G.per(500,400,{f:fem,l:fem,r:R,p:s%4,c:a>=60?'#A9A9A9':['#231710','#3A2418','#1B1B1B'][s%3],g:'t',a:'b',v:1,e,x:(emb?'<ellipse cx="7" cy="-78" rx="19" ry="18" fill="'+R+'"/>':'')+(z?'<g class="d-lat"><circle cx="'+z[1]+'" cy="'+z[2]+'" r="15" fill="#E5484D" opacity=".32"/><circle cx="'+z[1]+'" cy="'+z[2]+'" r="8" fill="none" stroke="#E5484D" stroke-width="3.5"/></g>':'')})}
 const f=document.createElement('figure');f.className='dib t-caso';f.innerHTML='<div class="d-caja">'+G.svg('El paciente del caso: '+rot.replace('|',', '),G.pais('dentro')+G.per(290,400,{m:1,r:'#F4F8FA',t:'#1F6E8C',p:(s+1)%4,l:s%2,a:'f',g:'s',e:1.25})+per+G.dice(610,142,/\|/.test(rot)?200:150,rot))+'</div>';f.querySelector('svg').setAttribute('viewBox','170 120 540 300');return f};
})();
