/* Prasy · contador de la rural. Las fechas se guardan solo en este aparato: esta página no envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),H=D.documentElement,quieto=H.classList.contains('quieto'),LL='prasyRural',AND='../../img/andes/';
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],SEM=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const FASES=[['alba','Madrugada'],['manana','Mañana'],['dia','Mediodía'],['tarde','Tarde'],['ocaso','Atardecer'],['noche','Noche']],EN=[0,.17,.42,.64,.84,1];
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),pl=(n,u,v)=>`${n} ${n===1?u:v}`;
const leer=()=>{try{return JSON.parse(localStorage.getItem(LL))}catch{return null}},guardar=()=>{try{localStorage.setItem(LL,JSON.stringify(E))}catch{}};
const vale=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&!isNaN(fecha(s)),fecha=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)};
const iso=f=>`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,'0')}-${String(f.getDate()).padStart(2,'0')}`;
const mas=(f,n)=>{const x=new Date(f);x.setDate(x.getDate()+n);return x},dias=(a,b)=>Math.round((b-a)/864e5),hoy=()=>{const x=new Date();x.setHours(12,0,0,0);return x};
const unAnio=s=>{const x=fecha(s);x.setFullYear(x.getFullYear()+1);return iso(mas(x,-1))};
const larga=f=>`${SEM[f.getDay()]} ${f.getDate()} de ${MES[f.getMonth()]} de ${f.getFullYear()}`,corta=f=>`${f.getDate()} de ${MES[f.getMonth()]}`;
let E=leer();if(!E||!vale(E.i)||!vale(E.f)){E=null;H.classList.remove('ya')}
/* día 1 es el primer día de trabajo; en el último ya no falta ninguno */
function cuenta(h=hoy()){const i=fecha(E.i),f=fecha(E.f),T=dias(i,f)+1,n=dias(i,h)+1;return{i,f,T,n,falta:T-n,es:n<1?'antes':n>T?'fin':'va',p:lim(n/T,0,1),hecho:lim(n,0,T)}}

/* ---------- el paisaje: seis momentos del mismo día, fundidos según cuánto va del año ---------- */
const ALTO=matchMedia('(max-width:820px) and (max-aspect-ratio:999/1000)'),capas=['#cielos','#colinas'].map(s=>FASES.map(()=>$(s).appendChild(D.createElement('i')))),puestas=new Map();
function pon(k){const m=ALTO.matches?'m':'',c=k+m;if(puestas.has(c))return puestas.get(c);const u=['v','l'].map(t=>`${AND}${t}${m}-${FASES[k][0]}.webp`);
 const p=Promise.all(u.map(x=>{const i=new Image();i.src=x;return i.decode().catch(()=>{})})).then(()=>{u.forEach((x,j)=>capas[j][k].style.backgroundImage=`url(${x})`)});puestas.set(c,p);return p}
const donde=p=>{let k=0;while(k<4&&p>EN[k+1])k++;let w=lim(((p-EN[k])/(EN[k+1]-EN[k])-.3)/.4,0,1);return[k,w*w*(3-2*w)]};
function escena(p){const[k,w]=donde(p);pon(k);if(w)pon(k+1);for(const c of capas)c.forEach((i,j)=>{const o=j===k?1:j===k+1?w:0;if(i.o!==o)i.style.opacity=i.o=o})}
const faseDe=p=>{const[k,w]=donde(p);return FASES[w>.5?k+1:k][0]};
ALTO.addEventListener('change',()=>{puestas.clear();if(E)escena(vista/cuenta().T)});

/* ---------- los puntos: un renglón por mes, un punto por día ---------- */
const cv=$('#pts'),g=cv.getContext('2d');let G=null,vista=0,sel=0;
function malla(c,an,lab){const P=[],M=[];let y=-1,m=-1;const paso=(an-lab)/31;for(let d=1;d<=c.T;d++){const f=mas(c.i,d-1);if(f.getMonth()!==m){m=f.getMonth();y++;M.push([MES[m].slice(0,3),y])}P.push([lab+(f.getDate()-.5)*paso,y])}return{P,M,paso,filas:y+1}}
function mide(){const c=cuenta(),an=cv.clientWidth;if(!an)return;const x=malla(c,an,an<430?32:46),fila=x.paso*(an<430?1.26:1.12),al=Math.ceil(x.filas*fila),d=Math.min(3,devicePixelRatio||1);G={...x,fila,an,al,c};cv.style.height=al+'px';cv.width=an*d;cv.height=al*d;g.setTransform(d,0,0,d,0,0);puntos()}
function puntos(x=g,m=G,d=vista,marca=sel){if(!m)return;const{P,M,paso,fila,an,al,c}=m,r=paso*.33,cy=y=>(y+.5)*fila;if(x===g)x.clearRect(0,0,an,al);
 x.font=`600 ${Math.max(11,paso*.86).toFixed(1)}px "Mona Sans",system-ui,sans-serif`;x.textBaseline='middle';x.textAlign='left';x.fillStyle='#fff';for(const[t,y]of M)x.fillText(t,0,cy(y));
 P.forEach(([px,y],k)=>{const n=k+1,h=n<=d,fr=h&&d-n<14&&x===g&&corre?1+(14-(d-n))/14*.7:1;x.beginPath();x.arc(px,cy(y),r*fr,0,7);x.fillStyle=h?'#FFC53D':'rgba(255,255,255,.36)';x.fill()});
 const k=marca||(c.es==='va'&&!corre?c.n:0);if(k){const[px,y]=P[k-1];x.beginPath();x.arc(px,cy(y),r*1.5,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=Math.max(1.5,r*.5);x.strokeStyle='#0A2233';x.stroke()}}

/* ---------- el número ---------- */
const num=$('#num'),uni=$('#uni'),fal=$('#falta');let corre=false,cuadro=0;
function textos(c){return c.es==='antes'?[c.i>hoy()?dias(hoy(),c.i):0,'para empezar tu rural',`Empiezas el ${larga(c.i)}`]:c.es==='fin'?[c.T,'de rural. Lo lograste.',`Terminaste el ${larga(c.f)}`]:[c.n,'de rural',c.falta===0?'Hoy es tu último día':`Te ${c.falta===1?'falta':'faltan'} ${pl(c.falta,'día','días')}. Llevas el ${Math.round(c.p*100)} %`]}
const escribe=(n,u,f)=>{num.textContent=n;uni.textContent=(n===1?'día ':'días ')+u;fal.textContent=f};
function quieta(){const c=cuenta();corre=false;sel=0;vista=c.hecho;escena(c.p);puntos();escribe(...textos(c));cv.setAttribute('aria-label',c.es==='va'?`Año de ${c.T} días. Van ${c.n} y faltan ${c.falta}.`:`Año de ${c.T} días.`)}
function anima(a,b,ms){cancelAnimationFrame(cuadro);const c=cuenta();if(quieto||D.hidden)return quieta();corre=true;const t0=performance.now();(function paso(t){const k=lim((t-t0)/ms,0,1),d=a+(b-a)*(1-Math.pow(1-k,3));vista=d;sel=0;escena(d/c.T);puntos();if(c.es!=='antes')num.textContent=Math.max(1,Math.round(d));if(k<1)cuadro=requestAnimationFrame(paso);else quieta()})(t0)}
/* al abrir, el año pasa de la madrugada hasta hoy; si las fotos tardan, no se espera */
async function empieza(){const c=cuenta();mide();escribe(...textos(c));const[k,w]=donde(c.p),F=[];for(let j=0;j<=k+(w?1:0);j++)F.push(pon(j));
 if(quieto||c.es==='antes'||c.hecho<3){quieta();return}escena(0);num.textContent=1;vista=1;corre=true;puntos();const listo=await Promise.race([Promise.all(F).then(()=>1),new Promise(s=>setTimeout(s,2600))]);listo?anima(1,c.hecho,1500+c.p*1500):quieta()}

/* ---------- pasar el dedo por el año ---------- */
let toca=false;const cual=e=>{const b=cv.getBoundingClientRect(),y=lim(Math.floor((e.clientY-b.top)/G.fila),0,G.filas-1),x=e.clientX-b.left;let m=0,t=1e9;G.P.forEach(([px,py],k)=>{if(py===y&&Math.abs(px-x)<t){t=Math.abs(px-x);m=k+1}});return m};
function mira(e){const m=cual(e);if(!m||m===sel)return;cancelAnimationFrame(cuadro);corre=false;sel=m;vista=m;escena(m/G.c.T);puntos();escribe(m,'de rural',larga(mas(G.c.i,m-1)).replace(/^./,x=>x.toUpperCase()));$('#pista').style.opacity=0}
const suelta=()=>{if(!toca&&!sel)return;toca=false;if(sel){const a=sel;escribe(...textos(cuenta()));anima(a,cuenta().hecho,520)}};
cv.addEventListener('pointerdown',e=>{if(!G)return;toca=true;try{cv.setPointerCapture(e.pointerId)}catch{}mira(e)});
cv.addEventListener('pointermove',e=>{if(G&&(toca||e.pointerType==='mouse'))mira(e)});
for(const t of['pointerup','pointercancel','pointerleave'])cv.addEventListener(t,suelta);

/* ---------- las fechas ---------- */
const hitos=c=>[[1,'Primer día'],[100,'Día 100'],[Math.ceil(c.T/2),'La mitad'],[c.T-100,'Faltan 100 días'],[c.T-30,'Faltan 30 días'],[c.T,'Último día']].filter(([n],i,l)=>n>0&&n<=c.T&&l.findIndex(x=>x[0]===n)===i).sort((a,b)=>a[0]-b[0]);
function fechas(){const c=cuenta();let sig=false;$('#lista').replaceChildren(...hitos(c).map(([n,t])=>{const li=D.createElement('li'),k=n-c.n,b=D.createElement('b'),s=D.createElement('span'),e=D.createElement('em');b.textContent=t;s.textContent=larga(mas(c.i,n-1)).replace(/^./,x=>x.toUpperCase());e.textContent=k<0?'Cumplido':k?`En ${pl(k,'día','días')}`:'Hoy';li.className=k<0?'ya-paso':sig?'':'toca';if(k>=0)sig=true;li.append(b,s,e);return li}));$('#ics').hidden=c.es==='fin'}
$('#ics').onclick=()=>{const c=cuenta(),f=x=>iso(x).replace(/-/g,''),ya=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Mi rural//ES',...hitos(c).filter(([n])=>n>=c.n).flatMap(([n,x])=>['BEGIN:VEVENT',`UID:prasy-rural-${n}-${f(c.i)}@prasy`,`DTSTAMP:${ya}`,`DTSTART;VALUE=DATE:${f(mas(c.i,n-1))}`,`DTEND;VALUE=DATE:${f(mas(c.i,n))}`,`SUMMARY:Mi rural: ${x.toLowerCase()}`,'TRANSP:TRANSPARENT','END:VEVENT']),'END:VCALENDAR'].join('\r\n');
 descarga(new Blob([t],{type:'text/calendar'}),'mi-rural.ics')};
function descarga(b,n){const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download=n;D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}

/* ---------- la imagen para compartir ---------- */
const im=$('#img'),op={fmt:'historia',pai:''},ya=new Map();let turno=0,LOGO;
const foto=u=>{if(!ya.has(u))ya.set(u,new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=()=>{ya.delete(u);n(u)};i.src=u}));return ya.get(u)};
const dichos=c=>{const n=c.es==='antes'?dias(hoy(),c.i):c.hecho;return c.es==='antes'?[n,n===1?'día para mi rural':'días para mi rural',`Empiezo el ${corta(c.i)}`]:c.es==='fin'?[n,'días de rural','Lo logré']:[n,n===1?'día de rural':'días de rural',c.falta===0?'Hoy es mi último día':`Me ${c.falta===1?'falta':'faltan'} ${pl(c.falta,'día','días')}`]};
async function imagen(){if(!E)return;const yo=++turno,c=cuenta(),hi=op.fmt==='historia',W=1080,A=hi?1920:1350,k=op.pai||faseDe(c.p),m=hi?'m':'';
 const[v,l,lo]=await Promise.all([foto(`${AND}v${m}g-${k}.webp`).catch(()=>foto(`${AND}v${m}-${k}.webp`)),foto(`${AND}l${m}-${k}.webp`),LOGO??=foto('../../img/prasy.svg'),D.fonts.load('760 200px "Mona Sans"'),D.fonts.load('600 40px "Mona Sans"')]).catch(()=>[]);
 if(yo!==turno)return;if(!v){$('#m2').textContent='No se pudo cargar el paisaje. Revisa tu internet.';return}
 im.width=W;im.height=A;const x=im.getContext('2d'),e=Math.max(W/v.width,A/v.height),vw=v.width*e,vh=v.height*e;x.drawImage(v,(W-vw)*(hi?.5:.72),A-vh,vw,vh);
 const som=x.createLinearGradient(0,0,0,A*(hi?.66:.7));som.addColorStop(0,'rgba(8,24,66,.8)');som.addColorStop(.62,'rgba(8,24,66,.5)');som.addColorStop(1,'rgba(8,24,66,0)');x.fillStyle=som;x.fillRect(0,0,W,A);
 const lw=hi?W:1130,lh=lw*l.height/l.width;x.drawImage(l,0,A-lh,lw,lh);
 const X=88,[n,u,f]=dichos(c),letra=(p,t,s='112%')=>{x.font=`${p} ${t}px "Mona Sans",system-ui,sans-serif`;try{x.fontStretch=p>700?'expanded':'semi-expanded'}catch{}};x.fillStyle='#fff';x.textBaseline='alphabetic';x.textAlign='left';
 const y0=hi?548:322,tn=hi?384:290;letra(760,tn);x.letterSpacing=`${-tn*.05}px`;x.fillText(n,X-tn*.04,y0);x.letterSpacing='-1px';letra(660,hi?88:72);x.fillText(u,X,y0+(hi?108:88));letra(560,hi?50:42);x.letterSpacing='0px';x.fillText(f,X,y0+(hi?180:146));
 const an=W-2*X,G2={...malla(c,an,72),an,c};G2.fila=G2.paso*(hi?1.12:.9);const gy=y0+(hi?232:184);x.save();x.translate(X,gy);puntos(x,G2,c.hecho,c.es==='va'?c.n:0);x.restore();
 let y=gy+G2.filas*G2.fila+(hi?84:74);const q=[E.q&&E.q.trim(),E.v&&E.p&&E.p.trim()].filter(Boolean);x.fillStyle='#fff';x.textBaseline='alphabetic';x.shadowColor='rgba(6,18,50,.75)';x.shadowBlur=22;
 q.forEach((t,j)=>{let s=j||!E.q?(hi?42:36):(hi?56:44);letra(j||!E.q?560:660,s);while(x.measureText(t).width>an&&s>22)letra(j||!E.q?560:660,--s);x.fillText(t,X,y);y+=s*1.36});x.shadowBlur=0;x.shadowColor='transparent';
 /* la marca, abajo a la derecha, lejos de la casa */
 letra(700,hi?50:42);const tm=hi?50:42,t1='Prasy',w1=x.measureText(t1).width;letra(560,tm*.68);const t2='@prasy.auto',w2=x.measureText(t2).width,an2=tm*1.35+12+Math.max(w1,w2)+44,ax=W-an2-44,ay=A-(hi?250:176);
 x.fillStyle='rgba(4,16,42,.78)';x.beginPath();x.roundRect?x.roundRect(ax,ay,an2,tm*2.5,26):x.rect(ax,ay,an2,tm*2.5);x.fill();x.drawImage(lo,ax+20,ay+tm*.58,tm*1.35,tm*1.35);x.fillStyle='#fff';letra(700,tm);x.fillText(t1,ax+20+tm*1.35+14,ay+tm*1.16);letra(560,tm*.68);x.fillText(t2,ax+20+tm*1.35+14,ay+tm*1.98);
 im.setAttribute('aria-label',`Tu imagen: ${n} ${u}. ${f}.`)}
const archivo=async()=>{await imagen();const b=await new Promise(s=>im.toBlob(s,'image/png'));return new File([b],`mi-rural-dia-${cuenta().hecho}.png`,{type:'image/png'})};
let listo=null;const prepara=()=>{listo=null;const p=archivo().then(f=>{if(listo===p)listo.f=f;return f});listo=p;p.catch(()=>{})};
const puede=(()=>{try{return!!navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})}catch{return false}})();if(!puede)$('#comp').hidden=true,$('#baja').classList.remove('suave');
$('#comp').onclick=async()=>{const m=$('#m2');m.className='msg';try{const f=listo?.f||await archivo();await navigator.share({files:[f],title:'Mi rural'});m.textContent=''}catch(e){if(e.name!=='AbortError'){m.className='msg mal';m.textContent='Tu navegador no pudo compartirla. Usa «Guardar imagen».'}}};
$('#baja').onclick=async()=>{const f=listo?.f||await archivo();descarga(f,f.name);$('#m2').className='msg bien';$('#m2').textContent='Imagen guardada. Búscala en tus descargas.'};
$('#fmt').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;op.fmt=b.dataset.f;D.querySelectorAll('#fmt button').forEach(x=>x.setAttribute('aria-pressed',x===b));prepara()};
const pinPai=()=>{const k=op.pai||faseDe(cuenta().p);D.querySelectorAll('#pai button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k))};
$('#pai').append(...FASES.map(([k,t])=>{const b=D.createElement('button');b.type='button';b.dataset.p=k;b.title=t;b.setAttribute('aria-label',t);b.onclick=()=>{op.pai=k;pinPai();prepara()};return b}));
new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();D.querySelectorAll('#pai button').forEach(b=>b.style.backgroundImage=`url(${AND}vm-${b.dataset.p}.webp)`)}},{rootMargin:'400px'}).observe($('#pai'));
let esp=0;$('#frase').oninput=e=>{E.q=e.target.value;clearTimeout(esp);esp=setTimeout(()=>{guardar();prepara()},260)};
$('#vePla').onchange=e=>{E.v=e.target.checked;guardar();prepara()};

/* ---------- poner y cambiar las fechas ---------- */
const plaza=()=>{$('#cPla').hidden=!E.p;$('#vePla').checked=!!E.v;$('#frase').value=E.q||''};
function todo(primera){H.classList.add('ya');plaza();fechas();pinPai();if(primera)empieza();else{mide();const c=cuenta();anima(0,c.hecho,900)}prepara()}
$('#inicio').onsubmit=e=>{e.preventDefault();const v=$('#d1').value,m=$('#m1');if(!vale(v)){m.className='msg mal';m.textContent='Elige el día en el calendario.';$('#d1').focus();return}E={i:v,f:unAnio(v),p:'',q:'',v:false};guardar();todo(true);scrollTo(0,0);$('#cambia').focus({preventScroll:true})};
const dlg=$('#dlg'),cierra=()=>dlg.close();$('#cambia').onclick=()=>{$('#fi').value=E.i;$('#ff').value=E.f;$('#pla').value=E.p||'';$('#m3').textContent='';dlg.showModal()};
$('[data-cierra]').onclick=cierra;dlg.onclick=e=>{if(e.target===dlg)cierra()};
let suyo=false;$('#ff').oninput=()=>suyo=true;$('#fi').onchange=e=>{if(!suyo&&vale(e.target.value))$('#ff').value=unAnio(e.target.value)};
$('#fDlg').onsubmit=e=>{e.preventDefault();const i=$('#fi').value,f=$('#ff').value,m=$('#m3');if(!vale(i)||!vale(f))return m.textContent='Pon las dos fechas.';const T=dias(fecha(i),fecha(f))+1;if(T<30||T>800)return m.textContent=T<1?'El último día debe ser después del primero.':'Revisa las fechas: entre las dos debe haber de 1 mes a 2 años.';E={...E,i,f,p:$('#pla').value.trim()};guardar();cierra();todo()};
$('#borra').onclick=()=>{try{localStorage.removeItem(LL)}catch{}E=null;H.classList.remove('ya');cierra();cancelAnimationFrame(cuadro);escena(0);$('#d1').value='';$('#m1').className='msg';$('#m1').textContent='Listo, se borró. Puedes contar otra vez cuando quieras.';scrollTo(0,0)};
/* los nombres de los centros pesan: se piden solo al escribir la plaza */
$('#pla').addEventListener('focus',()=>{if(window.CENTROS)return;const s=D.createElement('script');s.src='../../mapa/centros.js';D.head.append(s)},{once:true});
const llano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
$('#pla').addEventListener('input',e=>{const q=llano(e.target.value.trim());if(q.length<3||!window.CENTROS)return;$('#plazas').replaceChildren(...CENTROS.filter(c=>llano(c[1]).includes(q)).slice(0,12).map(c=>{const o=D.createElement('option');o.value=`${c[1]}, ${c[2]}`.slice(0,60);return o}))});

let ancho=innerWidth;addEventListener('resize',()=>{if(innerWidth===ancho)return;ancho=innerWidth;if(E)mide()});
/* si pasó la medianoche con la página abierta, el número se actualiza al volver */
let dia=iso(hoy());D.addEventListener('visibilitychange',()=>{if(!D.hidden&&E&&iso(hoy())!==dia){dia=iso(hoy());mide();quieta();fechas();pinPai();prepara()}});
if(E)D.fonts.ready.then(()=>todo(true));else{escena(0);$('#d1').min='2015-01-01'}
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
