/* Prasy · simuladores. Cada simulador se registra con SIM.pon({id,n,g,u,c,ctl,casos,retos,ini,paso,dib,gra,lee,dice}).
   dib(g,s,t) dibuja en un lienzo de 600×520; gra(g,s,t,w,h) en píxeles reales. Nada se guarda salvo qué retos resolviste. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),LL='prasySimu',quieto=D.documentElement.classList.contains('quieto');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const bot=(t,f,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=f;return b};
const lim=(v,a,b)=>v<a?a:v>b?b:v,mez=(a,b,p)=>a+(b-a)*p;
const GR=[['cuerpo','Cuerpo humano'],['manos','Con tus manos'],['centro','En el centro de salud']];
let H={};try{const g=JSON.parse(localStorage.getItem(LL)||'{}');if(g&&typeof g==='object'&&!Array.isArray(g))H=g}catch{}
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(H))}catch{}};
const M=[],CAND='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
const libre=m=>PrasyPlan.activo()||PrasyPlan.tema('simuladores',m.id);

/* ayudas de dibujo */
function pincel(x,k){const g={x,k,
 txt(s,a,b,o={}){x.save();x.font=`${o.w||600} ${(o.t||15)/g.k}px "Mona Sans",system-ui,sans-serif`;x.textAlign=o.a||'left';x.textBaseline=o.b||'middle';if(o.f){const m=x.measureText(s).width,h=(o.t||15)*1.75/g.k,p=9/g.k,l=o.a==='center'?a-m/2:o.a==='right'?a-m:a;x.fillStyle=o.f;x.beginPath();x.roundRect(l-p,b-h/2,m+p*2,h,8/g.k);x.fill()}x.fillStyle=o.c||'#fff';x.fillText(s,a,b);x.restore()},
 lin(p,c,w,o={}){x.save();x.strokeStyle=c;x.lineWidth=w;x.lineJoin=x.lineCap=o.cap||'round';if(o.d)x.setLineDash(o.d);if(o.al)x.globalAlpha=o.al;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));if(o.z)x.closePath();x.stroke();x.restore()},
 cir(a,b,r,c,o={}){x.save();if(o.al!=null)x.globalAlpha=o.al;x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,o.ry??r),o.g||0,0,7);if(c){x.fillStyle=c;x.fill()}if(o.s){x.strokeStyle=o.s;x.lineWidth=o.w||2;x.stroke()}x.restore()},
 cam(d,c,o={}){x.save();const p=d instanceof Path2D?d:new Path2D(d);if(o.t)x.transform(...o.t);if(o.al!=null)x.globalAlpha=o.al;if(c){x.fillStyle=c;x.fill(p)}if(o.s){x.strokeStyle=o.s;x.lineWidth=o.w||2;x.lineJoin=x.lineCap='round';x.stroke(p)}x.restore()},
 caj(a,b,w,h,r,c,o={}){x.save();if(o.al!=null)x.globalAlpha=o.al;x.beginPath();x.roundRect(a,b,w,h,r);if(c){x.fillStyle=c;x.fill()}if(o.s){x.strokeStyle=o.s;x.lineWidth=o.w||2;x.stroke()}x.restore()},
 /* texto en varias líneas */
 par(s,a,b,w,o={}){const T=o.t||15;x.save();x.font=`${o.w||600} ${T/g.k}px "Mona Sans",system-ui,sans-serif`;let l='',n=0;const L=[];for(const q of s.split(' ')){const m=l?l+' '+q:q;if(x.measureText(m).width>w&&l){L.push(l);l=q}else l=m}L.push(l);x.restore();L.forEach((q,i)=>g.txt(q,a,b+i*T*1.25/g.k,o));return L.length*T*1.25/g.k},
 gl(a,b,r,c){const q=x.createRadialGradient(a,b,r*.05,a,b,r);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q},
 gv(y0,y1,c){const q=x.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q},
 gh(x0,x1,c){const q=x.createLinearGradient(x0,0,x1,0);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q},
 /* gráfica: ejes, rejilla y curva. e={x:[a,b],y:[a,b],l,r,t,b} */
 eje(w,h,e){const l=e.l??46,r=e.r??14,t=e.t??26,b=e.b??30,X=v=>l+(v-e.x[0])/(e.x[1]-e.x[0])*(w-l-r),Y=v=>h-b-(v-e.y[0])/(e.y[1]-e.y[0])*(h-t-b);
  x.save();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1;(e.yt||[]).forEach(v=>{x.beginPath();x.moveTo(l,Y(v));x.lineTo(w-r,Y(v));x.stroke();g.txt(e.yf?e.yf(v):String(v),l-8,Y(v),{t:13,a:'right',c:'#B7C7D4',w:500})});(e.xt||[]).forEach(v=>g.txt(e.xf?e.xf(v):String(v),X(v),h-b+15,{t:13,a:'center',c:'#B7C7D4',w:500}));x.restore();
  if(e.n)g.txt(e.n,l,12,{t:13.5,c:'#DCE7EF',w:600});return{X,Y,l,r:w-r,t,b:h-b}}};return g}

/* partículas que recorren un camino de puntos */
const camino=p=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=L[L.length-1];return{T,en(u){u=(u%1+1)%1*T;let i=1;while(i<L.length-1&&L[i]<u)i++;const f=(u-L[i-1])/(L[i]-L[i-1]||1);return[mez(p[i-1][0],p[i][0],f),mez(p[i-1][1],p[i][1],f),Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])]}}};

let m=null,s=null,meta=null,vista='probar',caso=null,pausa=quieto,t0=0,T=0,rA=0,ret=0,LI=null,GRA=null;
function lienzo(c,virt){const x=c.getContext('2d'),o={c,x,w:0,h:0,g:pincel(x,1)};const aj=()=>{const r=c.getBoundingClientRect();if(!r.width)return;const q=Math.min(2,devicePixelRatio||1);o.w=r.width;o.h=r.height;c.width=Math.round(r.width*q);c.height=Math.round(r.height*q);o.q=q;o.e=virt?Math.min(r.width/virt[0],r.height/virt[1]):1;o.ox=virt?(r.width-virt[0]*o.e)/2:0;o.oy=virt?(r.height-virt[1]*o.e)/2:0;o.g.k=o.e;if(o.pinta)o.pinta()};new ResizeObserver(aj).observe(c);o.aj=aj;
 o.limpia=()=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(o.q*o.e,0,0,o.q*o.e,o.q*o.ox,o.q*o.oy)};return o}

/* escena 3D: un solo lienzo para todos los simuladores que la usan */
let V=null,lista3=false;const PIN=[];
function pines(){const L=lista3&&m.pines?m.pines(s,V)||[]:[],z=$('#pin');while(PIN.length<L.length){const e=el('span');z.append(e);PIN.push(e)}PIN.forEach((e,i)=>{const q=L[i];if(!q){e.hidden=true;return}const[a,b,ok]=V.proy(q.p);e.hidden=!ok;if(e.textContent!==q.t)e.textContent=q.t;const c=(q.c||'')+(q.t?'':' punto');if(e.className!==c)e.className=c;const mw=q.t?Math.min(V.w/2-4,e.offsetWidth/2+4):0;e.style.transform=`translate(${Math.max(mw,Math.min(V.w-mw,a))}px,${b}px) translate(-50%,${q.t?'-135%':'-50%'})`})}
async function escena(x){const c=$('#t3');lista3=false;if(!V){V=V3D(c,{rueda:false});if(!V){$('#av3').textContent='Este aparato no puede mostrar gráficos en 3D.';$('#av3').hidden=false;return}window.ESC=V}V3D.limpia(V);V.sucia();const a=$('#av3');a.textContent='Bajando el modelo 3D…';a.hidden=false;try{for(const f of x.tri)if(!V.g[f]){const g=await V.carga('../3d/'+f+'.bin?v=1');V3D.viste(g);g.ps.forEach(p=>p.vis=false)}}catch(e){a.textContent=e.message==='viejo'?'Tu navegador es muy antiguo para el 3D. Actualízalo.':'No se pudo bajar el modelo. Revisa tu internet y vuelve a entrar.';return}if(m!==x)return;a.hidden=true;V3D.limpia(V);x.mon(V,s);V.toca=(a1,b1)=>{if(m.toca3&&lista3){m.toca3(V,s,a1,b1);ctls();numeros()}};V.sigue();lista3=true;V.despues=pines}
function pinta(){if(!m||!s)return;if(m.tri){if(lista3){m.cua&&m.cua(V,s,quieto&&pausa?0:.016,T);V.sucia()}}else if(LI.w){LI.limpia();m.dib(LI.g,s,T)}if(GRA.w&&m.gra){GRA.limpia();m.gra(GRA.g,s,T,GRA.w,GRA.h)}}
let ult='',ul2=0;
function numeros(){const oc=vista==='retos'&&!hecho&&!!m.retos[ret].op;const L=m.lee?m.lee(s,oc):[];const caj=$('#lee');if(caj.children.length!==L.length)caj.replaceChildren(...L.map(()=>{const d=el('div');d.append(el('dt'),el('dd'));return d}));
 L.forEach((l,i)=>{const d=caj.children[i];if(d.firstChild.textContent!==l[0])d.firstChild.textContent=l[0];const v=l[1]+(l[2]?' '+l[2]:'');if(d.lastChild.textContent!==v)d.lastChild.textContent=v;d.className=l[3]||''});
 const z=m.dice(s,oc),q=Array.isArray(z)?z:['',z];const k=q.join('|');if(k!==ult){ult=k;$('#dT').textContent=q[0];$('#dX').textContent=q[1]}}
function cuadro(t){rA=requestAnimationFrame(cuadro);const dt=Math.min(.05,(t-t0)/1000||0);t0=t;if(D.hidden)return;
 if(meta){let f=0;for(const k in meta){const d=meta[k]-s[k];if(typeof meta[k]!=='number'||Math.abs(d)<1e-3*(Math.abs(meta[k])||1)){s[k]=meta[k];delete meta[k]}else{s[k]+=d*Math.min(1,dt*3.2);f=1}}ctls();if(!f&&!Object.keys(meta).length)meta=null}
 if(!pausa){T+=dt;if(m.paso)m.paso(s,dt,T)}
 pinta();if(t-ul2>140){ul2=t;numeros();if(vista==='retos')mira()}}

function ctls(){D.querySelectorAll('#ctl [data-k]').forEach(i=>{const c=m.ctl.find(q=>q.k===i.dataset.k);if(c.o){i.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(s[c.k])===b.dataset.v))}else{const v=s[c.k];if(D.activeElement!==i||meta)i.value=v;i.style.setProperty('--p',(v-c.a)/(c.b-c.a)*100+'%');i.closest('label').querySelector('output').textContent=fm(c,v);i.setAttribute('aria-valuetext',fm(c,v))}})}
const fm=(c,v)=>c.f?c.f(v):(Math.round(v/(c.p||1))*(c.p||1)).toFixed(c.d||0).replace('.',',')+(c.un?' '+c.un:'');
function panelProbar(){const P=$('#pan'),d=el('div');d.id='ctl';
 m.ctl.forEach(c=>{if(c.o){const f=el('div','opc');f.dataset.k=c.k;f.setAttribute('role','group');f.setAttribute('aria-label',c.n);f.append(el('span','',c.n));const z=el('div');c.o.forEach(([v,n])=>{const b=bot(n,()=>{s[c.k]=v;caso=null;if(m.cambia)m.cambia(s,c.k);ctls();pinta();numeros()});b.dataset.v=String(v);z.append(b)});f.append(z);d.append(f)}
  else{const l=el('label','des'),a=el('span'),o=el('output'),i=el('input');a.append(c.n,o);i.type='range';i.min=c.a;i.max=c.b;i.step=c.p||1;i.dataset.k=c.k;i.oninput=()=>{meta=null;s[c.k]=+i.value;caso=null;if(m.cambia)m.cambia(s,c.k);ctls();pinta();numeros()};l.append(a,i);if(c.x)l.append(el('small','',c.x));d.append(l)}});
 if(m.bot)d.append(...m.bot.map(([n,f])=>bot(n,()=>{f(s,T);pinta();numeros()},'btn suave')));P.replaceChildren(d);ctls()}
function pon(v){meta={};for(const k in v){if(typeof v[k]==='number'&&typeof s[k]==='number'&&m.ctl.some(c=>c.k===k&&!c.o))meta[k]=v[k];else s[k]=v[k]}if(quieto){Object.assign(s,meta);meta=null}if(m.cambia)m.cambia(s,'*')}
function panelCasos(){const P=$('#pan'),l=el('div','cas');m.casos.forEach((c,i)=>{const b=bot('',()=>{caso=i;pon({...base(),...c.v});if(m.reinicia)m.reinicia(s);panelCasos()});b.append(el('b','',c.n));if(c.q)b.append(el('span','',c.q));b.setAttribute('aria-pressed',caso===i);l.append(b)});P.replaceChildren(l);
 if(caso!=null){const c=m.casos[caso],d=el('div','cqh');d.append(el('h3','','Qué pasa'),el('p','',c.p));if(c.h)d.append(el('h3','','Qué haces'),el('p','',c.h));if(c.ir){const a=el('a','',c.ir[1]);a.href=c.ir[0];d.append(a)}P.append(d)}}
const base=()=>Object.fromEntries(m.ctl.map(c=>[c.k,c.v]));
/* retos: con meta (hay que lograrlo moviendo) o con opciones */
let hecho=false;
function panelRetos(){const P=$('#pan'),r=m.retos[ret];hecho=false;const d=el('div','ret');d.append(el('p','num',`Reto ${ret+1} de ${m.retos.length}`),el('h3','',r.q));
 if(r.v){pon({...base(),...r.v});if(m.reinicia)m.reinicia(s)}
 if(r.op){const o=el('div','ops');const or=r.op.map((x,i)=>[x,i]);for(let i=or.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[or[i],or[j]]=[or[j],or[i]]}or.forEach(([x,i])=>{const b=bot(x,()=>{if(hecho)return;[...o.children].forEach(q=>{q.disabled=true;if(q.dataset.i==0)q.classList.add('si')});if(i)b.classList.add('no');fin(!i,r.x)});b.dataset.i=i;o.append(b)});d.append(o)}
 else{const c=el('div');c.id='ctl';d.append(c);P.replaceChildren(d);const z=el('div');P.append(z);const tm=$('#pan');panelProbar();const mv=$('#ctl');tm.replaceChildren(d);c.replaceWith(mv);d.append(el('p','mira','Muévelo hasta lograrlo.'));return}
 P.replaceChildren(d)}
function mira(){const r=m.retos[ret];if(!hecho&&r.meta&&!meta&&r.meta(s))fin(true,r.x)}
function fin(ok,x){hecho=true;const d=$('#pan .ret');const y=d.querySelector('.mira');if(y)y.remove();const f=el('div','fin '+(ok?'bien':'mal'));f.setAttribute('role','status');f.append(el('b','',ok?'Bien.':'No es esa.'),el('p','',x));
 if(ok){const h=new Set(H[m.id]||[]);h.add(ret);H[m.id]=[...h];guarda()}
 const ult=ret===m.retos.length-1;f.append(bot(ult?'Empezar otra vez':'Siguiente reto',()=>{ret=ult?0:ret+1;panelRetos();pest()},'btn'));d.append(f);pest();f.scrollIntoView({block:'nearest',behavior:quieto?'auto':'smooth'})}
function pest(){D.querySelectorAll('#modo button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.v===vista);if(b.dataset.v==='retos'){const n=(H[m.id]||[]).length;b.textContent=n?`Retos ${n}/${m.retos.length}`:'Retos'}b.hidden=b.dataset.v==='casos'&&!m.casos?.length||b.dataset.v==='retos'&&!m.retos?.length})}
function ve(v){vista=v;pest();if(v==='probar')panelProbar();else if(v==='casos')panelCasos();else panelRetos()}

/* portada: cada tarjeta es el simulador en pequeño; se mueve al pasar por encima */
function portada(){$('#uno').hidden=true;$('#hub').hidden=false;cancelAnimationFrame(rA);rA=0;m=null;lista3=false;if(V)V.para();D.title='Simuladores · Prasy';const c=$('#gru');if(c.children.length){hechos();return}
 for(const[g,n]of GR){const L=M.filter(x=>x.g===g);if(!L.length)continue;const z=el('section');z.id='g-'+g;z.append(el('h2','',n));const u=el('div','rej');L.forEach(x=>u.append(tarj(x)));z.append(u);c.append(z)}hechos()}
function hechos(){D.querySelectorAll('#gru .ta').forEach(a=>{const x=M.find(y=>y.id===a.dataset.i),n=(H[x.id]||[]).length;a.querySelector('i').textContent=n?`${n} de ${x.retos.length} retos`:''})}
function tarj(x){const a=el('a','ta');a.href='#'+x.id;a.dataset.i=x.id;a.style.background=x.c[0];const c=el('canvas'),d=el('div');c.setAttribute('aria-hidden','true');d.append(el('b','',x.n),el('span','',x.u),el('i'));if(x.tri){const i=el('img');i.src='img/'+x.id+'.webp?v=1';i.alt='';i.loading='lazy';i.width=600;i.height=520;a.append(i,d,el('u','','3D'))}else a.append(c,d);if(!libre(x)){const k=el('em');k.innerHTML=CAND;k.append(el('span','solo-v','Premium'));a.append(k)}
 if(x.tri)return a;const ss=Object.fromEntries(x.ctl.map(q=>[q.k,q.v]));if(x.ini)x.ini(ss);if(x.mini)Object.assign(ss,x.mini);let tt=x.mt||1.3,li=null,ra=0,u=0;const f=()=>{if(!li||!li.w)return;li.limpia();li.g.mini=true;x.dib(li.g,ss,tt)};
 const pre=()=>{if(x.paso)for(let i=0;i<x.mt0||0;i++)x.paso(ss,.02,i*.02)};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();li=lienzo(c,[600,520]);li.pinta=f;pre();li.aj();D.fonts&&D.fonts.ready.then(f)}},{rootMargin:'300px'}).observe(a);
 const cor=t=>{const dt=Math.min(.05,(t-u)/1000);u=t;tt+=dt;if(x.paso)x.paso(ss,dt,tt);f();ra=requestAnimationFrame(cor)};
 a.onpointerenter=()=>{if(!quieto&&!ra){u=performance.now();ra=requestAnimationFrame(cor)}};a.onpointerleave=()=>{cancelAnimationFrame(ra);ra=0};return a}

function abre(){const id=location.hash.slice(1),x=M.find(y=>y.id===id);if(!x){portada();if(id.startsWith('g-'))$('#'+id)?.scrollIntoView();return}
 if(!libre(x)){history.replaceState(null,'',' ');location.hash='';portada();PrasyPlan.abre('simuladores');return}
 m=x;s={...base()};if(m.ini)m.ini(s);$('#esc').classList.toggle('tri',!!x.tri);$('#li').hidden=!!x.tri;$('#ca3').hidden=!x.tri;if(V)V.para();if(x.tri)escena(x);else lista3=false;T=0;ret=0;caso=null;meta=null;ult='';$('#hub').hidden=true;$('#uno').hidden=false;$('#sN').textContent=x.n;$('#sU').textContent=x.u;const e=$('#esc');e.style.background=`linear-gradient(160deg,${x.c[0]},${x.c[1]})`;e.classList.toggle('sg',!x.gra);D.title=x.n+' · Simuladores · Prasy';
 if(!LI){LI=lienzo($('#li'),[600,520]);GRA=lienzo($('#gr'));LI.c.addEventListener('pointerdown',ev=>{if(!m.toca)return;const r=LI.c.getBoundingClientRect(),p=[(ev.clientX-r.left-LI.ox)/LI.e,(ev.clientY-r.top-LI.oy)/LI.e];LI.c.setPointerCapture(ev.pointerId);m.toca(s,p[0],p[1],'baja',T);pinta();numeros()});
  for(const[k,v]of[['pointermove','mueve'],['pointerup','sube'],['pointercancel','sube']])LI.c.addEventListener(k,ev=>{if(!m.toca||(v==='mueve'&&!ev.buttons))return;const r=LI.c.getBoundingClientRect();m.toca(s,(ev.clientX-r.left-LI.ox)/LI.e,(ev.clientY-r.top-LI.oy)/LI.e,v,T);if(v==='mueve')ctls()})}
 $('#t3').setAttribute('aria-label',x.n+' en 3D. Arrastra para girar.');LI.c.setAttribute('aria-label',x.n);LI.c.style.touchAction=m.toca?(m.arr?'none':'manipulation'):'auto';LI.c.style.cursor=m.toca?'pointer':'';LI.aj();GRA.aj();ve(m.abre||'probar');$('#fue').replaceChildren(...(m.fu||[]).map(([n,h])=>{const l=el('li'),a=el('a','',n);a.href=h;a.rel='noopener';l.append(a);return l}));$('#fueC').hidden=!m.fu;
 const i=M.indexOf(x),sg=M[(i+1)%M.length];$('#sig').href='#'+sg.id;$('#sig').textContent=sg.n;pz();if(!rA){t0=performance.now();rA=requestAnimationFrame(cuadro)}scrollTo(0,0);numeros()}
const pz=()=>{const b=$('#pau');b.setAttribute('aria-pressed',pausa);b.textContent=pausa?'Seguir':'Pausar'};
window.SIM={s:()=>s,el,bot,lim,mez,camino,quieto,M,pon:x=>M.push(x),orden(a){M.sort((p,q)=>a.indexOf(p.id)-a.indexOf(q.id))},ctls,num:()=>numeros(),
 /* sonido: un solo contexto, creado al primer toque */
 son(){if(!SIM.ac){try{SIM.ac=new(window.AudioContext||webkitAudioContext)}catch{}}SIM.ac?.resume?.();return SIM.ac},
 toc(f=120,d=.09,v=.35){const a=SIM.ac;if(!a)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*.45,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start();o.stop(n+d+.02)},
 arranca(){D.querySelectorAll('#modo button').forEach(b=>b.onclick=()=>ve(b.dataset.v));$('#pau').onclick=()=>{pausa=!pausa;pz()};$('#rei').onclick=()=>{s={...base()};if(m.ini)m.ini(s);T=0;caso=null;meta=null;if(m.tri&&lista3){V3D.limpia(V);m.mon(V,s);V.toca=(a1,b1)=>{if(m.toca3){m.toca3(V,s,a1,b1);ctls();numeros()}};V.despues=pines}ve(vista)};addEventListener('hashchange',abre);PrasyPlan.alCambiar(()=>{$('#gru').replaceChildren();if(!m)portada()});abre()}};
})();
