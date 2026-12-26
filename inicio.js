/* Prasy · portada "La jornada": amanece, el PRAS se llena solo, pasa el día y de noche las estrellas forman el Ecuador.
   Desplazamiento normal del navegador; aquí solo se lee la posición. Sin librerías. */
(function(){
'use strict';
const D=document,H=D.documentElement,$=(s,c=D)=>c.querySelector(s),$$=(s,c=D)=>[...c.querySelectorAll(s)];
const quieto=document.documentElement.classList.contains('quieto'),raton=matchMedia('(hover:hover) and (pointer:fine)').matches,VERT=matchMedia('(max-width:900px) and (max-aspect-ratio:3/2),(max-aspect-ratio:999/1000)'),PIE=matchMedia('(max-aspect-ratio:999/1000)'),EST=matchMedia('(max-width:640px) and (max-aspect-ratio:3/2)'),FLU=matchMedia('(max-width:640px),(max-height:560px)');
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v,mez=(a,b,t)=>a+(b-a)*t,tr=(p,a,b)=>lim((p-a)/(b-a));
const suave=t=>t*t*(3-2*t),sale=t=>1-(1-t)**3,ida=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
/* valor entre fotogramas clave: K(p,[p0,v0,p1,v1,...]) */
const K=(p,l,e=suave)=>{let i=0;while(i<l.length-2&&p>l[i+2])i+=2;return i>=l.length-2?l[l.length-1]:p<=l[i]?l[i+1]:mez(l[i+1],l[i+3],e((p-l[i])/(l[i+2]-l[i])))};
const pon=(el,k,v)=>{if(el['_'+k]!==v){el['_'+k]=v;el.style[k]=v}},clase=(el,c,v)=>{if(el['$'+c]!==v){el['$'+c]=v;el.classList.toggle(c,v)}};
/* transparente pero alcanzable con el teclado y el lector de pantalla */
const luce=(el,o)=>{o=Math.round(o*1e3)/1e3;pon(el,'opacity',o);pon(el,'pointerEvents',o>.5?'auto':'none')};
const ver=(el,o)=>{o=Math.round(o*1e3)/1e3;pon(el,'opacity',o);pon(el,'visibility',o>.004?'visible':'hidden')};
const CURVA='cubic-bezier(.23,1,.32,1)',IDA='cubic-bezier(.77,0,.175,1)';
const elegir=(b,n)=>{const c=b[0].parentElement;b.forEach((x,j)=>{x.setAttribute('aria-selected',j===n);x.tabIndex=j===n?0:-1});return c};
const alaVista=(caja,b)=>{if(caja.scrollWidth>caja.clientWidth+4){const r=b.getBoundingClientRect(),q=caja.getBoundingClientRect();caja.scrollTo({left:caja.scrollLeft+r.left-q.left-(q.width-r.width)/2,behavior:quieto?'auto':'smooth'})}};
const flechas=(c,b,f)=>c.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],k=b.indexOf(D.activeElement);let n=d?(k+d+b.length)%b.length:e.key==='Home'?0:e.key==='End'?b.length-1:-1;if(n<0||k<0)return;e.preventDefault();b[n].focus({preventScroll:true});f(n)});
const alVer=(el,f,o={})=>{if(!('IntersectionObserver'in window))return f(true);new IntersectionObserver(e=>f(e[e.length-1].isIntersecting),o).observe(el)};
const guion=u=>new Promise((s,n)=>{const x=D.createElement('script');x.src=u;x.onload=s;x.onerror=n;D.head.append(x)});

/* ---------- piezas ---------- */
const nav=$('#nav'),jor=$('.jornada'),cie=$('.cierre'),esJ=$('.escenario',jor),esC=$('.escenario',cie),fun=$('#funciones'),pla=$('#planes'),mur=$('#plantillas');
const portada=$('.portada'),sombra=$('.sombra-izq'),tres=$('.tres'),pasos=$$('.tres li'),cajaV=$('.ven-caja'),ven=$('.ven'),panel=$('.panel'),loma=$('.loma',jor),cursor=$('.cursor'),aviso=$('.v-aviso'),fija=$('.pl-fija'),plT=$('.pl-txt'),lib=$('.lib'),campos=$$('.campo'),filas=$$('.a-lista p'),aplicar=$('.a-btn'),progT=$('.a-prog span'),progN=$('.a-prog em'),progB=$('.a-prog b');
const prasy=$('.prasy'),logoP=$('svg',prasy),marca=$('.marca',nav),logoN=$('img',marca),mando=$('.mando'),prog=$('.a-prog');
const textos=campos.map(c=>{const p=$('p',c);return{c,p,t:p.textContent,n:-1}});
const L1=$('.l1'),L2=$('.l2'),L3=$('.l3'),ultimo=$('.ultimo'),prasyF=$('.prasy',ultimo),VERS=(D.currentScript&&D.currentScript.src.split('?')[1])||'';
const datos=quieto?[]:campos.map(c=>{const d=D.createElement('span');d.className='dato';d.textContent=c.dataset.c;ven.append(d);return d});
/* otras funciones de Prasy alrededor de la ventana. Cada pantalla va pasando las suyas y es un enlace */
const apas=$$('.apas'),todo=$('.dev-todo'),dev=$$('.dev').map((e,i)=>({e,i,L:JSON.parse(e.dataset.l),n:0,t:i*1.5,b:$('b',e),p:$('.pan',e),dx:[.10,-.05,.16][i],dy:[-.08,.14,.05][i],z:[5,9,14][i]}));
function pasaDev(o){const x=o.L[o.n=(o.n+1)%o.L.length],a=$('img',o.p),m=a.cloneNode();m.src='img/escena/'+x[0]+'.webp';o.esp=1;m.decode().then(()=>{o.p.append(m);m.className='entra';o.e.href=x[2];o.b.textContent=x[1];setTimeout(()=>{a.remove();m.className='';o.esp=0;o.t=0},760)}).catch(()=>{o.esp=0;o.t=0})}
function escenaDev(p,dt){const s=tr(p,.004,.062),v=s<1,td=tr(T1,1.1,1.6)*(1-tr(s,0,.5));ver(todo,td);pon(todo,'pointerEvents',td>.6?'auto':'none');dev.forEach(o=>{const n=sale(tr(T1,.5+o.i*.14,1.15+o.i*.14)),a=n*(1-tr(s,0,.8)),w=Q.ap.w;ver(o.e,a);pon(o.e,'pointerEvents',a>.6?'auto':'none');if(!v)return;const x=o.dx*w*ida(s)+pX*o.z,y=o.dy*w*ida(s)+(1-n)*36+pY*o.z*.6;pon(o.e,'transform',`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(.95+.05*n).toFixed(4)})`);if(!pausa&&s===0&&T1>2&&!o.esp&&!o.e.matches(':hover,:focus-visible')&&(o.t+=dt)>5)pasaDev(o)})}
let VW,VH,vertical,est,flujo,J,C,F,P,M,A,Q={},L={},vivo=true;

function medir(){
 VW=H.clientWidth;VH=innerHeight;vertical=VERT.matches;est=EST.matches;flujo=quieto||FLU.matches;const y=scrollY,caja=e=>{const r=e.getBoundingClientRect();return{y:r.top+y,h:r.height}};
 J=caja(jor);J.real=Math.max(1,J.h-esJ.offsetHeight);J.d=flujo&&!quieto?J.real/.76:J.real;C=caja(cie);C.d=Math.max(1,C.h-esC.offsetHeight);F=caja(fun);P=caja(pla);M=caja(mur);A=caja($('#anillo'));
 const en=(e,x,y)=>{let a=0,b=0,o=e;while(o&&o!==ven){a+=o.offsetLeft;b+=o.offsetTop;o=o.offsetParent}return[a+e.offsetWidth*x,b+e.offsetHeight*y]};
 {const n=$('.portada .nota'),mv=$('.ver-mov'),t=n.offsetHeight?n:$('.portada .acciones'),b=quieto&&mv.offsetHeight?mv:t,arr=portada.offsetTop+prasy.offsetTop,ab=portada.offsetTop+b.offsetTop+b.offsetHeight;let baja=ab;
  if(!quieto){Q.w=ven.offsetWidth;Q.h=ven.offsetHeight;let x=0,yy=0,o=cajaV;while(o&&o!==esJ){x+=o.offsetLeft;yy+=o.offsetTop;o=o.offsetParent}Q.x=x+Q.w/2;Q.y=yy+Q.h/2;
   /* cómo descansa la ventana en la primera pantalla: junto al texto, o debajo de él en las verticales */
   let k=1,cx=0,cy;if(!vertical){k=Math.min(1,(Q.x+Q.w/2-portada.offsetLeft-prasy.offsetLeft)*.535/Q.w);cx=Q.w/2*(1-k);cy=(arr+ab)/2;baja=Math.max(ab,cy+Q.h*k/2);
    /* la ventana deja sitio a las otras pantallas: atrás, abajo y al lado */
    const an=Math.min(Q.w*k,(VH*.955-arr)/.98),de=Q.x+Q.w/2;Q.ap={x:de-an,y:arr,w:an};k=an*.79/Q.w;cx=de-an+Q.w*k/2-Q.x;cy=arr+an*.265+Q.h*k/2}
   else{const a0=ab+Math.max(16,VH*.024);k=est?1:lim((VH*.955-a0)/Q.h,.8,1);cy=a0+Q.h*k/2;Q.ap={x:0,y:0,w:VW}}
   Q.r={k,x:cx,y:cy-Q.y-.1*Q.h*(1-k)};Q.ab=ab}
  Q.sol=baja+(PIE.matches?Math.max(38,VH*.045):Math.max(44,VH*.062));
  /* dónde nace el sol en la imagen; el texto se acomoda justo encima en cualquier pantalla */
  const e=PIE.matches,Hc=$('.fondo').clientHeight,a=VW/Hc,I=e?900/1530:1.6,z=1/1.045,es=a>I?I/a*z:z,of=a>I?Math.max(0,(1-I/a)*(e?.2:.12)):0;Q.sol0=(1-((e?.445:.44)-of)/es)*Hc;Q.bajo=lim(Q.sol0-Q.sol,0,VH*.13);Q.su0=lim((Q.sol+Q.bajo-Q.sol0)/Hc,0,.40);
  /* al ocaso, la franja brillante queda por debajo de los botones */
  const f=$('.ultimo .acciones'),h2=$('h2',ultimo),t3=$('p:not(.prasy)',ultimo),fin=ultimo.offsetTop+f.offsetTop+f.offsetHeight;
  /* al ocaso el título está arriba; de noche baja y le deja el sitio a la marca */
  Q.sube=quieto?0:Math.max(0,h2.offsetTop-(vertical?nav.offsetHeight+VH*(est?.06:.09):VH<480?nav.offsetHeight+VH*.05:lim(VH*.16,100,190)));
  Q.su3=lim((.53-of)/es-1+(fin-Q.sube)/Hc,.12,.42);
  {const h=L1.offsetHeight*1.02;Q.lo3=lim(fin+VH*.02-(L1.offsetTop+L1.offsetHeight-h*(PIE.matches?.45:.38)),0,h*.32)}
  Q.marca={x:ultimo.offsetLeft+prasyF.offsetLeft,y:ultimo.offsetTop+prasyF.offsetTop,w:prasyF.offsetWidth,h:prasyF.offsetHeight};
  /* franja del cielo que se oscurece detrás de cada título */
  Q.hc=Hc;Q.oy=[1-(Q.sol+Q.bajo+VH*.03)/Hc,1-(portada.offsetTop+t.offsetTop+t.offsetHeight+Q.bajo)/Hc];Q.oy3=[1-(fin-Q.sube+VH*.10)/Hc,1-(ultimo.offsetTop+t3.offsetTop+t3.offsetHeight-Q.sube)/Hc]}
 if(quieto){pon(portada,'transform',`translate3d(0,${Q.bajo.toFixed(1)}px,0)`);biblio.mide();return}
 apas.forEach(e=>{pon(e,'left',Q.ap.x.toFixed(1)+'px');pon(e,'top',vertical?'0px':(Q.ap.y+Q.bajo).toFixed(1)+'px');pon(e,'width',Q.ap.w.toFixed(1)+'px')});
 Q.em=parseFloat(getComputedStyle(cajaV).fontSize);Q.filas=filas.map(e=>en(e,.62,.5));Q.r.y+=Q.bajo;{const h=loma.offsetHeight*1.02;Q.lo=lim(Q.ab+Q.bajo+VH*.014-(loma.offsetTop+loma.offsetHeight-h*(PIE.matches?.78:.54)),0,h*(PIE.matches?.6:VH<760?.42:.30))}
 if(est){pon(mando,'top',(Q.y-Q.h/2+Q.r.y+Q.em*1.35-22).toFixed(1)+'px');pon(mando,'left',(Q.x-Q.w/2+Q.em*2.68-22).toFixed(1)+'px')}else{pon(mando,'top','');pon(mando,'left','')}
 Q.btn=en(aplicar,.55,.5);Q.campo=textos.map(t=>en(t.p,.02,.12));
 /* de dónde sale y a dónde llega la marca */
 {const z=marca.style.transform;marca.style.transform='none';const n=logoN.getBoundingClientRect(),m=marca.getBoundingClientRect(),g=logoP.getBoundingClientRect(),o=portada.getBoundingClientRect(),k=g.width/n.width;marca.style.transform=z;Q.g={k,x:g.left-o.left+portada.offsetLeft-m.left-k*(n.left-m.left),y:g.top-o.top+portada.offsetTop+Q.bajo-m.top-k*(n.top-m.top)}}
  cabs.forEach(o=>{let b=o.e.offsetHeight,e=o.e;while(e){b+=e.offsetTop;e=e.offsetParent}o.y=b});biblio.mide();Q.pf=flujo?2:lim((M.y-J.y)/J.d,.5,1);anilloMide();
}

/* el Mapa Rural se prepara cuando falta poco para llegar a él */


/* ---------- paisaje ---------- */
let cielo=null,luz=quieto?1:0,peli=null;const f1=$('.f1'),f2=$('.f2'),NOM=['alba','manana','dia','tarde','ocaso','noche'],T0=performance.now();
function abreCielo(){
 if(quieto||!window.Cielo)return;let cv=$('#cielo');if(cielo){cielo.vivo=false;const n=cv.cloneNode();cv.replaceWith(n);cv=n}
 try{cielo=Cielo(cv,{base:'img/andes/',movil:PIE.matches,forzar:/[?&]gl=1/.test(location.search),perdido(){cielo=null;H.classList.remove('gl');despierta()}})}catch(e){cielo=null}
 if(!cielo){H.classList.add('sincielo');return}const i=hora()[0];Promise.all([cielo.pide('prof'),cielo.pide(NOM[i])]).then(()=>{if(!cielo)return;if(+getComputedStyle(fondo,'::after').opacity<.97)luz=1;H.classList.add('gl');if(estE)cielo.estrellas(estE);despierta()}).catch(()=>{});
}
const dentro=(o,y,m=0)=>y+VH>o.y-m&&y<o.y+o.h+m;
/* hora del paisaje según la parte de la página */
const HO=100; /* las esquinas redondeadas de las hojas dejan ver el paisaje un poco antes */
function hora(y=scrollY){
 if(quieto){if(y<J.y+J.h&&y+VH>J.y)return[0,0]}
 else if(y+VH>J.y&&y<F.y-VH*.25){const R=J.y+J.real,K1=Math.max(R+VH*.7,F.y-VH*.3);if(y<R)return[0,suave(tr((y-J.y)/J.d,.10,.62))];if(y<K1)return[1,suave(tr(y,R,K1))]}
 if(dentro(F,y,HO))return[2,quieto?0:.5*tr(y,Math.max(F.y-VH*.3,F.y-VH+VH*.7),F.y+F.h)];if(dentro(P,y,HO))return[3,quieto?0:.45*tr(y,P.y-VH,P.y+P.h)];
 if(y+VH>C.y-HO)return[4,quieto?0:suave(tr((y-C.y)/C.d,.10,.52))];return[y<F.y?1:y<P.y?2:3,0]}
let fA='',fB='';
/* color del cielo por encima de cada imagen, para cuando la imagen baja */
const ALTO=[[[96,90,147],[93,161,210],[97,172,218],[126,159,198],[104,50,104],[5,6,12]],[[50,65,139],[59,144,207],[63,157,216],[84,138,196],[82,36,100],[4,5,12]]],fondo=$('.fondo');
function respaldo(h,z,su){ /* sin WebGL: las mismas imágenes, mezcladas */
 {const l=ALTO[PIE.matches?1:0],a=l[h[0]],b=l[Math.min(5,h[0]+1)],m=su>.002?'linear-gradient(transparent,#000 30%)':'none';pon(fondo,'backgroundColor',`rgb(${a.map((v,i)=>Math.round(mez(v,b[i],h[1])))})`);[f1,f2].forEach(e=>{pon(e,'webkitMaskImage',m);pon(e,'maskImage',m)})}
 const b=PIE.matches?'vm-':'v-',u=i=>`url(img/andes/${b}${NOM[Math.min(5,i)]}.webp)`,a=u(h[0]),c=u(h[0]+1);if(fA!==a){fA=a;f1.style.backgroundImage=a}if(h[1]>0&&fB!==c){fB=c;f2.style.backgroundImage=c}
 pon(f2,'opacity',h[1]);const t=`translate3d(0,${(su*100).toFixed(2)}%,0) scale(${(1+z*.3).toFixed(4)})`;pon(f1,'transform',t);pon(f2,'transform',t)}
/* sin WebGL, el cielo detrás del título lo oscurece una capa que multiplica */
const som=$('.som');function oscuro(o,y){if(!o||o[3]<=0){pon(som,'opacity',0);return}pon(som,'background',`linear-gradient(to top,#fff ${(y[0]*100).toFixed(1)}%,rgb(${o.slice(0,3).map(v=>Math.round(v*255))}) ${(y[1]*100).toFixed(1)}%)`);pon(som,'opacity',Math.round(o[3]*100)/100)}
/* los títulos de las secciones con paisaje entran cuando ya están sobre el cielo, no sobre el valle */
const cabs=quieto?[]:$$('.funciones .cab>*,.planes-sec .cab>*').map(e=>({e,y:0}));
function titulos(y){for(const o of cabs){const k=1-tr(o.y-y,VH*.67,VH*.88);pon(o.e,'opacity',Math.round(k*100)/100);pon(o.e,'transform',`translate3d(0,${((1-sale(k))*34).toFixed(1)}px,0)`)}}
let ptX=0,ptY=0,pX=0,pY=0;
if(raton&&!quieto)addEventListener('pointermove',e=>{ptX=(e.clientX/VW*2-1)*.58;ptY=(e.clientY/VH*2-1)*.58;despierta()},{passive:true});

/* ---------- escena 1: amanece y el PRAS se llena ---------- */
const FI=.425,FP=.034,FV=.040,FT=.045; /* inicio del llenado, separación, vuelo y escritura de cada campo */
/* la demostración: en la primera pantalla se reproduce sola, plantilla tras plantilla; al bajar, la conduce el desplazamiento */
const PR=[{f:2,c:campos[3].dataset.c,l:filas.map(x=>[$('i',x).style.background,$('span',x).textContent,$('em',x).textContent]),t:textos.map(o=>o.t)},...(window.PRUEBAS||[])],lineal=t=>t;
const GUION=[0,.255,.5,.266,1.5,.340,1.8,.362,2.5,.411,2.8,.425,6.8,.645,7.2,.680,10.4,.680],GUIONC=[0,.424,.4,.425,4.3,.645,4.7,.680,8,.680];
const solo={on:null,t:-.7,i:0,b:0};let pausa=false,T1=0;
function plantilla(i){const d=PR[i];if(d.l!==PR[solo.i].l)filas.forEach((x,k)=>{const f=d.l[k];$('i',x).style.background=f[0];$('span',x).textContent=f[1];$('em',x).textContent=f[2]});solo.i=i;textos.forEach((o,k)=>{o.t=d.t[k];o.n=-1});datos[3].textContent=d.c}
function borra(f,i=0){if(solo.b)return;solo.b=1;clase(ven,'borra',true);clase(ven,'borral',PR[i].l!==PR[solo.i].l);setTimeout(()=>{f();solo.b=0;clase(ven,'borra',false);clase(ven,'borral',false);despierta()},250)}
function guia(p,dt){
 const arriba=p<.012,G=est?GUIONC:GUION;if(solo.on===null)solo.on=arriba;
 if(solo.on){
  if(!arriba)borra(()=>{solo.on=false;if(solo.i)plantilla(0)});
  else if(!pausa&&!solo.b){solo.t+=dt;if(solo.t>=G[G.length-2]){const i=(solo.i+1)%PR.length;borra(()=>{solo.t=0;plantilla(i)},i)}}
  return K(solo.t,G,lineal)}
 if(arriba)borra(()=>{solo.on=true;solo.t=0});
 return p;
}
/* la marca grande vuela a su sitio en la cabecera */
function marcaVuela(p){
 const e=nav.classList.contains('menu')?1:ida(tr(p,0,.055)),g=Q.g,k=mez(g.k,1,e);
 pon(prasy,'visibility',p>0?'hidden':'visible');pon(marca,'opacity',p>0||e===1?1:0);pon(marca,'transform',e>=1?'none':`translate3d(${(g.x*(1-e)).toFixed(2)}px,${(g.y*(1-e)).toFixed(2)}px,0) scale(${k.toFixed(4)})`);
}
function escena1(p,dt){
 const v=vertical,f=Q.pf,d=guia(p,dt);
 pon(portada,'transform',`translate3d(0,${(Q.bajo-sale(tr(p,0,.16))*(v?.05:.10)*VH).toFixed(1)}px,0)`);const po=1-tr(p,.008,.048);luce(portada,po);luce(mando,po*tr(T1,.55,.92));pon(mando,'visibility',po>0?'visible':'hidden');
 const lb=ida(tr(p,0,.17));pon(loma,'transform',`translate3d(${(-pX*10).toFixed(1)}px,calc(${(lb*112).toFixed(2)}% + ${(Q.lo*(1-lb)).toFixed(1)}px),0) scale(${(1.02+lb*.30).toFixed(4)})`);ver(loma,lb<1?1:0);
 /* al abrir la página la ventana se levanta de frente, como la tapa de la laptop; luego pasa a su sitio junto a los pasos y al final la cámara entra en ella */
 const ll=1-sale(tr(T1,.06,.9)),en=1-ida(tr(p,.018,.15)),kl=flujo?0:ida(tr(p,f+.004,f+.112)),s=(1+en*(Q.r.k-1))*(kl?mez(1,L.w/Q.w,kl):1),x=en*Q.r.x+(kl?kl*(L.cx-Q.x):0),y=en*Q.r.y+ll*Math.min(46,VH*.06)+(kl?kl*(L.y-Q.y+Q.h/2)-.6*Q.h*(1-s):0);
 const q=(1-kl)*(1-ll);
 pon(cajaV,'transform',`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(${(Q.w*1.7).toFixed(0)}px) rotateX(${(ll*11-pY*1.5*q).toFixed(2)}deg) rotateY(${(pX*2*q).toFixed(2)}deg) scale(${s.toFixed(4)})`);const lo=flujo?1:tr(kl,.05,.42);ver(cajaV,lo>=1&&!flujo?0:tr(T1,.12,.5));escenaDev(p,dt);
 /* la biblioteca aparece en el mismo sitio y con la misma forma, y crece hasta la suya */
 if(!flujo){luce(lib,lo);const k=mez(Q.w,L.w,kl)/L.w;pon(lib,'height',kl>0&&kl<1?(mez(Q.h,L.h,kl)/k).toFixed(1)+'px':'');pon(lib,'transform',kl>=1?'none':`translate3d(${((1-kl)*(Q.x-L.cx)).toFixed(1)}px,${((1-kl)*(Q.y-Q.h/2-L.y)).toFixed(1)}px,0) scale(${k.toFixed(4)})`);
  const tx=tr(p,f+.048,f+.108);luce(plT,tx);pon(plT,'transform',tx>=1?'none':`translate3d(0,${((1-sale(tx))*30).toFixed(1)}px,0)`);biblio.gira(dt,kl>=1&&yS<J.y+J.real+4)}
 /* los tres pasos */
 const te=tr(p,.07,.12),ts=flujo?0:tr(p,f,f+.045);ver(tres,te*(1-ts));pon(tres,'transform',v?`translate3d(0,${((1-sale(te))*30-ts*30).toFixed(1)}px,0)`:`translate3d(${((1-sale(te))*-50-ts*60).toFixed(1)}px,-50%,0)`);Q.osc=te;pon(sombra,'opacity',Math.round(Q.osc*100)/100);
 const k=p<.275?0:p<.41?1:2;pasos.forEach((l,i)=>clase(l,'va',i===k));
 /* el panel lateral se abre dentro de la ventana; en el celular se retira para dejar ver el formulario */
 clase(ven,'pan',est?!solo.on&&d>.15&&d<.44:d>.15);
 /* puntero */
 const fil=PR[solo.i].f,qf=Q.filas[fil],c0=[Q.w*(est?.86:.70),Q.h*1.05],a=ida(tr(d,.272,.335)),b=ida(tr(d,.365,.408)),px=mez(mez(c0[0],qf[0],a),Q.btn[0],b),py=mez(mez(c0[1],qf[1],a),Q.btn[1],b),cl=(d>.340&&d<.356)||(d>.412&&d<.430);
 pon(cursor,'transform',`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${cl?.82:1})`);ver(cursor,tr(d,.262,.280)*(1-tr(d,.445,.47)));
 filas.forEach((x,i)=>clase(x,'on',i===fil&&d>.348));clase(aplicar,'on',d>.414&&d<.436);clase(prasy,'zas',d>.414&&d<.47);
 /* cada dato vuela a su casilla y se escribe */
 textos.forEach((o,i)=>{const s0=FI+i*FP,vu=tr(d,s0,s0+FV),es=tr(d,s0+FV*.97,s0+FV*.97+FT),n=Math.round(es*o.t.length),c=datos[i];
  if(n!==o.n){o.n=n;o.p.textContent=n?o.t.slice(0,n):''}clase(o.c,'llena',es>0);
  const e=ida(vu),g=Q.campo[i],o0=est?[Q.w*.5,Q.h*.92]:Q.btn;pon(c,'transform',`translate3d(${(mez(o0[0]-Q.em*3,g[0],e)).toFixed(1)}px,${(mez(o0[1]-Q.em,g[1],e)-Math.sin(e*3.1416)*Q.em*(2+i*.6)).toFixed(1)}px,0) scale(${(1.08-.12*e).toFixed(3)})`);ver(c,vu<=0||vu>=1?0:Math.min(1,vu*6,(1-vu)*5.5))});
 const fi=FI+4*FP+FV*.97+FT,pr=tr(d,FI,fi),q12=Math.round(pr*12);if(progN._q!==q12){progN._q=q12;progN.textContent=q12+' de 12';progT.textContent=q12===12?'Atención llenada':'Llenando el PRAS…'}pon(progB,'transform',`scaleX(${pr.toFixed(3)})`);ver(prog,tr(d,.414,.428));
 const av=sale(tr(d,fi+.004,fi+.03));pon(aviso,'transform',`translate(-50%,${((1-av)*(est?-40:46)).toFixed(1)}px) scale(${(.94+.06*av).toFixed(3)})`);ver(aviso,est&&solo.on?0:av*(1-ts));
}
$('.pausa',mando).onclick=e=>{pausa=!pausa;clase(mando,'en-pausa',pausa);e.currentTarget.setAttribute('aria-label',pausa?'Reanudar la animación':'Pausar la animación');despierta()};

/* ---------- plantillas: la biblioteca completa, para probarla ---------- */
const biblio=(function(){
 const zona=$('#plantillas'),aB=$$('.pl-areas button'),cG=$('.pl-grupos'),gB=$$('button',cG),lis=$('.l-lista'),res=$('#bg-res'),bus=$('#plBusca'),form=$('.l-form'),pr=$('.l-pras'),cue=$('.l-cuerpo'),tit=$('.l-tit'),vas=$('.l-var'),tabs=$('.l-tabs'),tB=$$('button',tabs),pie=$('.l-pie'),pieT=$('span',pie),pieN=$('em',pie),pieB=$('i b',pie),voz=$('.l-voz'),mas=$('.l-mas'),pau=$('.l-pausa'),marcaB=$('.a-cab img',lib);
 const llano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),nG={};gB.forEach(b=>nG[b.id.slice(3)]=b.firstChild.textContent);
 const FL=$$('.bg li>button',lis).map((b,r)=>{const g=b.closest('.bg').id.slice(3),n=$('span',b).textContent,c=($('em',b)||{}).textContent||'';return{b,r,g,n,c,k:llano([n,c,nG[g]].join(' '))}});
 const TIP=[['Atención médica','Atención llenada'],['Enfermería','Registro llenado'],['Prescripción','Receta llenada'],['Odontología','Atención llenada']],TAB=[0,2,3,4,5];
 let cat=null,pide=null,cur={r:0,v:0},anim=0,cambio=0,fs=[],encima=false;
 const trae=()=>pide||(pide=guion('catalogo.js?'+VERS).then(()=>{cat=window.CATALOGO;FL.forEach((f,i)=>{const d=cat.p[i],m=d[1][0].find(o=>o[0]===0);f.k+=' '+llano((m?m[1]:'')+' '+(d[3]||''))})}).catch(e=>{pide=null;throw e}));
 /* cuántas filas quedan por ver */
 function sobra(){let n=0;if(FLU.matches){const g=$('.bg.va',lis);n=lis.classList.contains('buscando')||g.classList.contains('todas')?0:Math.max(0,$$('li',g).length-7)}else{const b=lis.getBoundingClientRect().bottom-10;if(lis.scrollHeight-lis.clientHeight-lis.scrollTop>10)n=$$('li',lis).filter(x=>x.offsetHeight&&x.getBoundingClientRect().bottom>b).length}mas.hidden=!n;if(n)mas.textContent=n>1?`Ver ${n} más`:'Ver más'}
 function grupo(k){const b=gB.find(x=>x.id==='bt-'+k),a=b.dataset.a;aB.forEach(x=>x.setAttribute('aria-pressed',x.dataset.a===a));gB.forEach(x=>{x.hidden=x.dataset.a!==a;x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});$$('.bg',lis).forEach(x=>x.classList.toggle('va',x.id==='bg-'+k));lis.scrollTop=0;alaVista(cG,b);sobra()}
 const cortes=()=>{fs.forEach(o=>{const v=!FLU.matches&&!o.e.classList.contains('abre')&&o.tx.scrollHeight>o.tx.clientHeight+4;o.e.classList.toggle('corta',v)})};
 function abre(o,v){fs.forEach(x=>{const s=x===o&&v;x.e.classList.toggle('abre',s);const b=$('.todo',x.e);b.textContent=s?'Ver menos':'Ver todo';b.setAttribute('aria-expanded',s)});cortes();if(v)form.scrollTop=o.e.offsetTop-form.offsetTop-6;else form.scrollTop=0}
 const pestana=k=>tB.forEach((b,i)=>b.setAttribute('aria-pressed',i===(k<2?0:k-1)));
 function casilla(e){const o={e,k:+e.dataset.k,p:$('p',e),tx:$('.tx',e),a:$('.e',e)};o.x=o.a.textContent;o.r=$('.r',e);if(!o.r){o.r=D.createElement('span');o.r.className='r';o.a.after(o.r)}const b=D.createElement('button');b.type='button';b.className='todo';b.textContent='Ver todo';b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Ver todo: '+$('b',e).textContent);$('b',e).append(b);
  o.p.onclick=()=>{if(FLU.matches||String(getSelection()))return;const v=!e.classList.contains('abre');if(v&&!e.classList.contains('corta'))return;abre(o,v);if(v&&cat&&cat.p[cur.r][2]%3===0)pestana(o.k)};b.onclick=()=>{const v=!e.classList.contains('abre');abre(o,v);if(v)pestana(o.k)};return o}
 function variantes(d,v){vas.textContent='';if(d[0].length>1)d[0].forEach((n,i)=>{const b=D.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===v);vas.append(b)});else if(d[0][0]){const s=D.createElement('span');s.textContent=d[0][0];vas.append(s)}}
 vas.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;para();const i=[...vas.children].indexOf(b);trae().then(()=>{pone(cur.r,i,true);const n=vas.children[i];if(n)n.focus({preventScroll:true})}).catch(()=>{})});
 /* escribe la plantilla en el formulario */
 function pone(r,v,habla){
  const d=cat.p[r],c0=d[1][v]||d[1][0],T=TIP[d[2]],f=FL[r];cur={r,v};FL.forEach(x=>x.r===r?x.b.setAttribute('aria-current','true'):x.b.removeAttribute('aria-current'));$$('button[data-r]',res).forEach(x=>+x.dataset.r===r?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));
  cancelAnimationFrame(anim);clearTimeout(cambio);
  const monta=()=>{tit.lastChild.data=T[0];tabs.hidden=d[2]===1||d[2]===2;tB.forEach((b,i)=>b.hidden=!c0.some(o=>o[0]===TAB[i]));pestana(0);variantes(d,v);form.textContent='';form.scrollTop=0;
   fs=c0.map(([k,x])=>{const e=D.createElement('div'),b=D.createElement('b'),p=D.createElement('p'),s=D.createElement('span'),a=D.createElement('span');e.className='lf';e.dataset.k=k;b.textContent=cat.c[k];s.className='tx';a.className='e';a.textContent=x;s.append(a);p.append(s);e.append(b,p);form.append(e);return casilla(e)});cortes();
   const N=fs.length,fin=()=>{fs.forEach(o=>{o.a.textContent=o.x;o.r.textContent='';o.e.classList.add('llena')});pieN.textContent=N+' de '+N;pieT.textContent=T[1];pon(pieB,'transform','scaleX(1)')};
   if(habla)voz.textContent=f.n+': '+T[1].toLowerCase()+'.';
   if(quieto){fin();return}
   if(marcaB.animate)marcaB.animate([{transform:'scale(1)'},{transform:'scale(1.22) rotate(-5deg)',offset:.35},{transform:'scale(1)'}],{duration:460,easing:CURVA});
   fs.forEach(o=>{o.r.textContent=o.x;o.a.textContent=''});pieT.textContent='Llenando el PRAS…';let t0=0,n0=-1;
   anim=requestAnimationFrame(function va(t){t0=t0||t;const q=t-t0;let l=0;fs.forEach((o,i)=>{const z=lim((q-i*(N>3?92:130))/(240+Math.min(280,o.x.length*.5))),n=Math.round(z*o.x.length);if(z>0&&!o.y){o.y=1;o.e.classList.add('llena')}if(n!==o.n){o.n=n;o.a.textContent=o.x.slice(0,n);o.r.textContent=o.x.slice(n)}if(z>=1)l++});if(l!==n0){n0=l;pieN.textContent=l+' de '+N;pon(pieB,'transform',`scaleX(${(l/N).toFixed(3)})`)}if(l<N)anim=requestAnimationFrame(va);else fin()});
  };
  if(quieto||flujo)monta();else{lib.classList.add('cambia');cambio=setTimeout(()=>{monta();lib.classList.remove('cambia')},115)}
 }
 /* en el celular el formulario se abre debajo de la fila que se toca */
 function abreEn(b){const li=b.parentElement,y0=b.getBoundingClientRect().top;if(pr.parentElement===li){cue.prepend(pr);b.setAttribute('aria-expanded','false');b.removeAttribute('aria-current');cur.r=-1;return false}$$('[aria-expanded=true]',lis).forEach(x=>x.setAttribute('aria-expanded','false'));li.append(pr);b.setAttribute('aria-expanded','true');const d=b.getBoundingClientRect().top-y0;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'});return true}
 function elige(b,habla){const r=+b.dataset.r;return trae().then(()=>{if(FLU.matches){if(!abreEn(b))return}else if(!gB.some(x=>x.id==='bt-'+FL[r].g&&x.getAttribute('aria-selected')==='true')){const y=lis.scrollTop,z=lis.classList.contains('buscando');grupo(FL[r].g);if(z)lis.scrollTop=y}pone(r,0,habla)}).catch(()=>{voz.textContent='No se pudo cargar la plantilla. Vuelve a intentarlo.'})}
 lis.addEventListener('click',e=>{const b=e.target.closest('button[data-r]');if(!b)return;para();elige(b,true)});
 lis.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key],l=d&&$$('button[data-r]',lis).filter(x=>x.offsetHeight),i=d?l.indexOf(D.activeElement):-1;if(i<0)return;e.preventDefault();const n=l[i+d];if(n)n.focus();else if(d<0)bus.focus()});
 lis.addEventListener('scroll',sobra,{passive:true});
 mas.onclick=()=>{para();if(FLU.matches){const g=$('.bg.va',lis),n=$$('li>button',g)[7];g.classList.add('todas');sobra();if(n)n.focus({preventScroll:true})}else{lib.classList.add('activo');lis.scrollBy({top:lis.clientHeight*.8,behavior:quieto?'auto':'smooth'})}};
 aB.forEach(b=>b.onclick=()=>{para();limpia();const g=gB.find(x=>x.dataset.a===b.dataset.a);cierra();grupo(g.id.slice(3))});
 gB.forEach(b=>b.onclick=()=>{para();limpia();cierra();grupo(b.id.slice(3))});
 cG.addEventListener('keydown',e=>{const l=gB.filter(x=>!x.hidden),d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],k=l.indexOf(D.activeElement),n=d?(k+d+l.length)%l.length:e.key==='Home'?0:e.key==='End'?l.length-1:-1;if(n<0||k<0)return;e.preventDefault();para();limpia();cierra();grupo(l[n].id.slice(3));l[n].focus({preventScroll:true})});
 tB.forEach((b,i)=>b.onclick=()=>{const o=fs.find(x=>x.k===(i?TAB[i]:1));if(!o)return;pestana(o.k);abre(o,o.e.classList.contains('corta')||o.e.classList.contains('abre'));if(i===0)form.scrollTop=0});
 const cierra=()=>{if(FLU.matches&&pr.parentElement!==cue)cue.prepend(pr)};
 /* buscador */
 const limpia=()=>{if(!bus.value&&!lis.classList.contains('buscando'))return;bus.value='';cierra();lis.classList.remove('buscando');sobra()};
 function busca(){const v=llano(bus.value.trim()).split(/\s+/).filter(Boolean);cierra();if(!v.length)return limpia();const n0=v.join(' '),l=FL.filter(f=>v.every(w=>f.k.includes(w))).sort((a,b)=>{const p=f=>{const n=llano(f.n);return llano(f.c)===n0?0:n.startsWith(n0)?1:v.every(w=>n.includes(w))?2:3};return p(a)-p(b)});
  lis.classList.add('buscando');lis.scrollTop=0;$('h3',res).textContent=l.length?l.length+(l.length>1?' resultados':' resultado'):'Sin resultados';const u=$('ul',res);u.textContent='';
  l.slice(0,40).forEach(f=>{const li=D.createElement('li'),b=D.createElement('button'),i=D.createElement('i'),s=D.createElement('span'),m=D.createElement('small');b.type='button';b.dataset.r=f.r;i.style.background=getComputedStyle(gB.find(x=>x.id==='bt-'+f.g)).getPropertyValue('--c');s.textContent=f.n;m.textContent=nG[f.g];s.append(m);b.append(i,s);if(f.c){const e=D.createElement('em');e.textContent=f.c;b.append(e)}if(f.r===cur.r&&!FLU.matches)b.setAttribute('aria-current','true');li.append(b);u.append(li)});
  if(!l.length){const li=D.createElement('li');li.className='nada';li.textContent='No hay una plantilla con ese nombre. En la extensión puedes grabar la tuya y usarla igual que estas.';u.append(li)}sobra()}
 bus.addEventListener('focus',()=>{para();trae().then(()=>{if(bus.value)busca()}).catch(()=>{})});bus.addEventListener('input',()=>{busca();trae().then(busca).catch(()=>{})});
 bus.addEventListener('keydown',e=>{if(e.key==='Escape'&&bus.value){e.preventDefault();limpia()}else if(e.key==='Enter'||e.key==='ArrowDown'){const b=$$('button[data-r]',lis).find(x=>x.offsetHeight);if(!b)return;e.preventDefault();if(e.key==='Enter')elige(b,true);else b.focus()}});
 /* las listas de adentro solo se desplazan cuando la persona ya las está usando: así la página nunca se queda atrapada */
 lib.addEventListener('pointerdown',()=>{lib.classList.add('activo');para()});lib.addEventListener('focusin',()=>lib.classList.add('activo'));
 lib.addEventListener('pointerenter',()=>{encima=raton;trae().catch(()=>{})});lib.addEventListener('pointerleave',()=>{encima=false;if(raton&&!lib.contains(D.activeElement))lib.classList.remove('activo')});
 /* recorrido de muestra: una plantilla de cada grupo, una sola vez; se detiene en cuanto alguien toca algo */
 const GIRA=[['mus','Lumbalgia'],['cab','Migraña'],['pi2','Dermatitis atópica'],['cro','Hipertensión arterial'],['ns','2 meses'],['emb','Captación de embarazo'],['resp','Rinofaringitis aguda']];let gi=0,gt=1.2,fin=quieto;
 function para(){if(fin)return;fin=true;pau.hidden=true}
 pau.onclick=e=>{para();if(!e.detail)bus.focus({preventScroll:true})};
 function gira(dt,va){if(fin||!va||encima||pausa)return;if(!cat){trae().catch(()=>{});return}pau.hidden=false;gt+=dt;if(gt<4.1)return;gt=0;if(gi>=GIRA.length){para();return}const[g,n]=GIRA[gi++],f=FL.find(x=>x.g===g&&x.n===n);if(!f)return;if(!FL[f.r].b.offsetHeight)grupo(g);const q=f.b.offsetTop-lis.offsetTop;if(q>lis.clientHeight-60)lis.scrollTop=q-lis.clientHeight/2;pone(f.r,0,false)}
 fs=$$('.lf',form).map(casilla);const j0=FL[0].b;let antes=null;
 function mide(){
  if(antes!==FLU.matches){antes=FLU.matches;cue.prepend(pr);$$('[aria-expanded]',lis).forEach(x=>x.removeAttribute('aria-expanded'));if(antes)FL.forEach(x=>{x.b.setAttribute('aria-expanded','false');x.b.removeAttribute('aria-current')});else if(cur.r<0||cur.r===0){cur.r=0;j0.setAttribute('aria-current','true')}else FL[cur.r].b.setAttribute('aria-current','true')}
  if(flujo){['transform','opacity','pointerEvents','height'].forEach(k=>{pon(lib,k,'');pon(plT,k,'')})}
  else{const h=lib.style.height;lib.style.height='';L={w:lib.offsetWidth,h:lib.offsetHeight,cx:lib.offsetLeft+lib.offsetWidth/2,y:lib.offsetTop};lib.style.height=h}
  cortes();sobra();
 }
 return{mide,gira,trae};
})();

/* ---------- funciones: anillo de capturas ---------- */
const ani=$('#anillo'),figs=$$('#anillo figure'),fArt=$$('.f-textos article'),fBot=$$('.f-lista button'),fLis=$('.f-lista'),NF=figs.length;
let an={p:0,m:0,v:0,w:300,R:900,i:0,giro:0,act:0},ag=null;
const GR=11; /* grados entre una captura y la siguiente */
function anilloMide(){an.w=figs[0].offsetWidth||300;an.R=an.w*1.11/(2*Math.tan(GR*Math.PI/360));an.act=1}
function funcion(i,mover=true){i=(i%NF+NF)%NF;if(mover){let d=i-((Math.round(an.m)%NF)+NF)%NF;if(d>NF/2)d-=NF;if(d<-NF/2)d+=NF;an.m=Math.round(an.m)+d}
 if(i!==an.i){const a=fArt[an.i],b=fArt[i],s=lim(Math.round(an.m)-an.ult||1,-1,1)||1;fArt.forEach(x=>{x.classList.remove('sale');x.style.setProperty('--d',s)});a.classList.remove('va');a.classList.add('sale');void b.offsetWidth;b.classList.add('va');an.i=i;elegir(fBot,i);alaVista(fLis,fBot[i])}
 an.ult=Math.round(an.m);an.act=1;if(quieto){const g=figs[i];ani.scrollTo({left:g.offsetLeft-(ani.clientWidth-g.offsetWidth)/2})}despierta()}
an.ult=0;
fBot.forEach((b,i)=>b.onclick=()=>funcion(i));flechas(fLis,fBot,funcion);
function anillo(dt){
 if(!ag){const k=vertical?80:70;an.v+=((an.m-an.p)*k-an.v*15.5)*dt;an.p+=an.v*dt;if(Math.abs(an.m-an.p)<.0008&&Math.abs(an.v)<.002){an.p=an.m;an.v=0;an.act=0}}
 const q=an.p-an.giro;figs.forEach((f,i)=>{let d=((i-q)%NF+NF)%NF;if(d>NF/2)d-=NF;const a=Math.abs(d),mx=VW>2000?5.8:4.7;if(a>mx){ver(f,0);return}ver(f,Math.min(1,(mx-a)*1.6));
  pon(f,'transform',`translate(-50%,-50%) translateZ(${(-an.R).toFixed(0)}px) rotateY(${(d*GR).toFixed(2)}deg) translateZ(${(an.R+Math.max(0,1-a)*36).toFixed(1)}px)`);pon(f,'zIndex',String(20-Math.round(a*4)));f.style.setProperty('--o',lim(a*.06,0,.2).toFixed(2))})}
if(!quieto){
 ani.addEventListener('pointerdown',e=>{if(e.button)return;ag={x:e.clientX,p:an.p,t:e.timeStamp,ux:e.clientX,v:0,m:0,id:e.pointerId}});
 ani.addEventListener('pointermove',e=>{if(!ag||e.pointerId!==ag.id)return;const dx=e.clientX-ag.x;if(!ag.m){if(Math.abs(dx)<6)return;ag.m=1;ag.x=e.clientX;ani.setPointerCapture(ag.id);ani.classList.add('agarra');return}
  const dt=Math.max(1,e.timeStamp-ag.t);ag.v=ag.v*.6+(-(e.clientX-ag.ux)/(an.w*.92)/dt*1000)*.4;ag.ux=e.clientX;ag.t=e.timeStamp;an.p=ag.p-(e.clientX-ag.x)/(an.w*.92);an.act=1;const c=Math.round(an.p);if(c!==an.m){an.m=c;funcion(c,false)}despierta()});
 const suelta=e=>{if(!ag||e.pointerId!==ag.id)return;const g=ag;ag=null;ani.classList.remove('agarra');if(g.m){const v=e.timeStamp-g.t>90?0:lim(g.v,-14,14);an.v=v;an.m=Math.round(an.p+v*.16);funcion(an.m,false)}else if(e.type==='pointerup'){const f=e.target.closest('figure');if(f)funcion(+f.dataset.i)}an.act=1;despierta()};
 ani.addEventListener('pointerup',suelta);ani.addEventListener('pointercancel',suelta);ani.addEventListener('dragstart',e=>e.preventDefault());
}else figs.forEach((f,i)=>f.onclick=()=>funcion(i));

/* ---------- atajos: el mismo mecanismo de la extensión ---------- */
(function(){
 const ta=$('#casilla'),cu=$('#frCuenta'),ch=$('#frChips'),pa=$('.fr-papel'),Z=()=>window.DATOS?DATOS.f:{};let demo=0,tec=0,anim=0;
 const cuenta=()=>{cu.innerHTML=ta.value?`Escribiste <b>${tec}</b> ${tec===1?'letra':'letras'} y el PRAS recibió <b>${ta.value.length.toLocaleString('es-EC')}</b>.`:'Más de 40 frases listas, y puedes crear las tuyas.'};
 const brilla=()=>{pa.classList.add('brilla');clearTimeout(brilla.t);brilla.t=setTimeout(()=>pa.classList.remove('brilla'),520)};
 function expande(ini,fin,t){const v=ta.value,a=v.slice(0,ini),b=v.slice(fin);cancelAnimationFrame(anim);brilla();const pone=n=>{ta.value=a+t.slice(0,n)+(n>=t.length?' ':'')+b;const c=ini+Math.min(n,t.length)+(n>=t.length?1:0);if(D.activeElement===ta)ta.setSelectionRange(c,c);ta.scrollTop=ta.scrollHeight;cuenta()};
  if(quieto)return pone(t.length);const t0=performance.now(),dur=420;(function va(){const k=Math.min(1,(performance.now()-t0)/dur);pone(Math.round(sale(k)*t.length));if(k<1)anim=requestAnimationFrame(va)})()}
 const busca=esp=>{const c=ta.selectionStart,m=(esp?/(^|\s)\/([a-zñ]+)\s$/i:/(^|\s)\/([a-zñ]+)$/i).exec(ta.value.slice(0,c)),t=m&&Z()[m[2].toLowerCase()];if(!t)return false;expande(m.index+m[1].length,c,t);return true};
 const para=()=>{if(demo){clearTimeout(demo);demo=0;ta.value='';tec=0;cuenta()}demo=-1};
 ta.addEventListener('pointerdown',()=>demo>0&&para());ta.addEventListener('focus',()=>demo>0&&para());
 ta.addEventListener('input',e=>{demo=-1;if(e.inputType==='insertText'||e.inputType==='insertCompositionText')tec+=Math.max(1,(e.data||' ').length>2?1:(e.data||' ').length);if(!ta.value)tec=0;busca(true)||cuenta()});
 ta.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&busca(false)){tec++;e.preventDefault()}});
 ['abdomen','orofaringe','pulmonar','alarma','hidratacion','lactancia'].forEach(k=>{const b=D.createElement('button');b.type='button';b.textContent='/'+k;b.onclick=()=>{para();cancelAnimationFrame(anim);ta.value='';tec=k.length+2;const t=Z()[k];if(t)expande(0,0,t)};ch.append(b)});
 if(!quieto){let ya=0;alVer(ta,si=>{if(!si||ya||demo<0||D.activeElement===ta)return;ya=1;const s='/abdomen';let i=0;demo=setTimeout(function va(){if(demo<0)return;ta.value=s.slice(0,++i);tec=i;cuenta();if(i<s.length)demo=setTimeout(va,95+(i%3)*30);else demo=setTimeout(()=>{if(demo<0)return;demo=-1;tec++;expande(0,s.length,Z().abdomen||s)},480)},500)},{threshold:.9})}
})();

/* ---------- IA: la nota se escribe sola mientras está a la vista ---------- */
if(!quieto){const c=$('.ia-nota');alVer(c,v=>c.classList.toggle('viva',v),{threshold:.35})}

/* ---------- videos ---------- */
function vuela(img,destino){ /* la miniatura vuela hasta la pantalla */
 if(quieto)return;const a=img.getBoundingClientRect(),b=destino.getBoundingClientRect();if(!a.width||!b.width)return;const c=D.createElement('div'),i=img.cloneNode();i.removeAttribute('loading');c.className='vuela';c.append(i);Object.assign(c.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px'});D.body.append(c);
 c.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`,opacity:1},{transform:'none',opacity:1,offset:.78},{transform:'none',opacity:0}],{duration:620,easing:IDA}).onfinish=()=>c.remove()}
(function(){
 const v=$('#uVid'),b=$$('#uPasos button'),c=$('#uPasos');let a=0;v.src='https://edu01988p-droid.github.io/autorrelleno-pras/videos/uso/1.mp4?v=5.5';
 const ir=(n,toca)=>{a=n;elegir(b,n);alaVista(c,b[n]);v.poster=`img/videos/uso-${n+1}.webp`;v.src=`https://edu01988p-droid.github.io/autorrelleno-pras/videos/uso/${n+1}.mp4?v=5.5`;if(toca){const r=v.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight)v.scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'});else vuela($('img',b[n]),v);v.play().catch(()=>{})}};
 b.forEach((x,i)=>x.onclick=()=>ir(i,1));flechas(c,b,n=>ir(n,0));
})();

/* ---------- instalar: el sendero hasta la cumbre ---------- */
(function(){
 const X=[[64,236],[196,204],[326,216],[452,168],[584,180],[716,122],[850,128],[986,52],[1128,150]],c=$('.c-in'),b=$$('.c-in button'),v=$('#vid'),caja=$('#cumbre');let nv='chrome',n=0,lg=[],tot=1;
 let d=`M${X[0]}`;for(let i=0;i<X.length-1;i++){const p0=X[i-1]||X[i],p1=X[i],p2=X[i+1],p3=X[i+2]||p2;d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2}`}
 $('.c-tierra').setAttribute('d',`M-900 330L-900 318L-420 300L-190 262L${X[0]}`+d.slice(d.indexOf('C'))+'L1240 212L1330 200L1560 286L2100 318L2100 330Z');
 const cerros=(b,a,s)=>{let r='M-900 330';for(let x=-900;x<=2100;x+=12)r+=`L${x} ${(b-a*(Math.abs(Math.sin(x*.0021+s))**1.6*.8+Math.abs(Math.sin(x*.0057+s*2.1))*.26+Math.sin(x*.021+s)*.045+Math.sin(x*.047+s*3)*.028)).toFixed(1)}`;return r+'L2100 330Z'},cl=$$('.c-lejos');cl[0].setAttribute('d',cerros(250,205,1.9));cl[1].setAttribute('d',cerros(292,175,.35));
 if(!quieto){const s=$('.ruta');alVer(s,v=>{s._v=v});addEventListener('scroll',()=>{if(!s._v)return;const k=lim((s.getBoundingClientRect().top-VH*.2)/VH,-1,1);cl[0].style.transform=`translateY(${(k*46).toFixed(1)}px)`;cl[1].style.transform=`translateY(${(k*22).toFixed(1)}px)`},{passive:true})}$('.c-senda').setAttribute('d',d);const h=$('.c-hecho');h.setAttribute('d',d);
 X.forEach(([x,y],i)=>{b[i].style.setProperty('--x',x/12+'%');b[i].style.setProperty('--y',y/3.3+'%')});
 const largo=()=>{tot=h.getTotalLength();let k=0;lg=X.map(([x])=>{while(k<tot&&h.getPointAtLength(k).x<x-.5)k+=4;return Math.min(k,tot)});h.style.strokeDasharray=`${tot+2} ${tot+2}`;traza()};
 const traza=()=>h.style.strokeDashoffset=tot+2-lg[n];
 const src=()=>{const k=b[n].dataset.p;v.poster=`img/videos/${nv}-${k}.webp`;v.src=`https://edu01988p-droid.github.io/autorrelleno-pras/videos/${nv}/${k}.mp4?v=5.5`};
 const ir=(i,toca)=>{n=i;elegir(b,n);b.forEach((x,j)=>x.classList.toggle('hecho',j<=n));alaVista(caja,b[n]);traza();src();if(toca)v.play().catch(()=>{})};
 b.forEach((x,i)=>x.onclick=()=>ir(i,1));flechas(c,b,i=>ir(i,0));
 $$('#vNav button').forEach((x,_,t)=>x.onclick=()=>{nv=x.dataset.n;t.forEach(y=>y.setAttribute('aria-pressed',y===x));src()});
 elegir(b,0);b[0].classList.add('hecho');v.src='https://edu01988p-droid.github.io/autorrelleno-pras/videos/chrome/paso1.mp4?v=5.5';largo();requestAnimationFrame(()=>requestAnimationFrame(()=>h.style.transition='stroke-dashoffset .8s '+IDA));
})();

/* ---------- planes ---------- */
(function(){const t=$('#tabla'),a=$$('article',t),r=$('.realce',t);const va=i=>{a.forEach((x,j)=>x.classList.toggle('act',j===i));r.style.transform=`translateX(${i*100}%)`};a.forEach((x,i)=>{if(raton)x.addEventListener('pointerenter',()=>va(i));x.addEventListener('focusin',()=>va(i))});va(2)})();

/* ---------- código de invitación: letrero de estación ---------- */
if(!quieto){const l=$$('#cod b'),f=l.map(x=>x.textContent),Z='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let ya=0;alVer($('#cod'),si=>{if(!si||ya)return;ya=1;l.forEach((b,i)=>{let k=0;const N=7+i*3;(function va(){const fin=k>=N;b.textContent=fin?f[i]:Z[(i*7+k*5)%Z.length];b.animate([{transform:'perspective(420px) rotateX(-86deg)'},{transform:'perspective(420px) rotateX(0)'}],{duration:fin?360:78,easing:fin?CURVA:'linear'});if(!fin){k++;setTimeout(va,78)}})()})},{threshold:.5})}

/* ---------- cierre: cae la noche, se apaga la luz del centro y las estrellas forman la marca ---------- */
let mapaE=null,estE=null;
/* se dibuja el logo con su nombre en un lienzo y se siembran estrellas dentro, sin que se toquen */
function siembra(){
 const E=200/parseFloat(getComputedStyle(prasyF).fontSize),a=$('svg',prasyF).getBoundingClientRect(),b=$('span',prasyF).getBoundingClientRect(),W=Math.round((b.right-a.left)*E),h=Math.round(a.height*E),cv=D.createElement('canvas');if(!(W>200&&h>50))return null;cv.width=W;cv.height=h;
 const g=cv.getContext('2d',{willReadFrequently:true}),R='#f00',G='#0f0',B='#00f',caja=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},aro=(r,o)=>{g.beginPath();g.arc(368,360,r,0,6.2832);o?g.stroke():g.fill()};
 g.save();g.scale(h/480,h/480);g.translate(-16,-16);g.lineWidth=18;g.strokeStyle=G;caja(26,26,460,460,102);g.stroke();g.strokeStyle=R;g.lineWidth=20;caja(130,114,212,284,32);g.stroke();g.fillStyle=R;caja(172,72,128,62,28);g.fill();caja(160,318,116,24,12);g.fill();caja(160,358,88,24,12);g.fill();
 g.fillStyle=G;g.fill(new Path2D('M212 160h48v40h40v48h-40v40h-48v-40h-40v-48h40z'));g.globalCompositeOperation='destination-out';aro(104);g.globalCompositeOperation='source-over';g.lineWidth=18;aro(87,1);g.fillStyle=B;g.fill(new Path2D('M384 296l-56 76h36l-16 56 60-80h-36z'));g.restore();
 g.font='semi-expanded 700 200px "Mona Sans",sans-serif';if('letterSpacing'in g)g.letterSpacing='-7px';const m=g.measureText('Prasy'),cy=((b.top+b.bottom)-(a.top+a.bottom))/2*E+h/2;g.save();g.translate((b.left-a.left)*E,cy+(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2);g.scale(b.width*E/m.width,1);g.fillStyle=R;g.fillText('Prasy',0,0);g.restore();
 const px=g.getImageData(0,0,W,h).data,r=6.1,l=r/Math.SQRT2,nx=Math.ceil(W/l),ny=Math.ceil(h/l),re=new Int16Array(nx*ny).fill(-1),X=[],Y=[],c=[];let s=29;const az=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let k=0;k<90000&&c.length<3600;k++){const x=az()*W,y=az()*h,i=((y|0)*W+(x|0))*4,t=px[i]>127?0:px[i+1]>127?1:px[i+2]>127?2:-1;if(t<0)continue;const u=x/l|0,v=y/l|0;let ok=true;for(let q=Math.max(0,v-2);ok&&q<=Math.min(ny-1,v+2);q++)for(let o=Math.max(0,u-2);o<=Math.min(nx-1,u+2);o++){const j=re[q*nx+o];if(j>=0&&(X[j]-x)**2+(Y[j]-y)**2<r*r){ok=false;break}}if(ok){re[v*nx+u]=c.length;X.push(x);Y.push(y);c.push(t)}}
 const n=c.length,cl=420,p=new Float32Array((n+cl)*2),C=new Uint8Array(n+cl).fill(3);for(let i=0;i<n;i++){p[i*2]=X[i]/W;p[i*2+1]=Y[i]/h;C[i]=c[i]}return{p,c:C,n}
}
function estrellea(){if(quieto||estE||!cielo)return;const f=D.fonts;if(f&&f.status!=='loaded'){f.ready.then(estrellea);return}estE=siembra();if(estE&&H.classList.contains('gl'))cielo.estrellas(estE)}
function escena3(p,y){
 const n=suave(tr(p,.10,.52)),of=suave(tr(p,.86,.92)),b=ida(tr(p,.18,.62)),t=`translate3d(${(-pX*10).toFixed(1)}px,${(Q.lo3*b).toFixed(1)}px,0) scale(1.02)`;
 [L1,L2,L3].forEach(l=>pon(l,'transform',t));ver(L1,n<1?1:0);ver(L2,of<1?n:0);ver(L3,of);
 const e0=sale(tr(y,C.y-VH*.66,C.y-VH*.12));luce(ultimo,e0);pon(ultimo,'transform',`translate3d(0,${((1-e0)*60-Q.sube*(1-b)).toFixed(1)}px,0)`);
 const so=estE&&H.classList.contains('gl')?suave(tr(p,.89,.97)):tr(p,.52,.66);ver(prasyF,so);clase(prasyF,'zas',so>.15&&so<1);
 const q=Q.marca,fu=Math.max(0,y-(C.y+C.d));mapaE={vi:tr(p,.24,.44),so:tr(p,.94,.985),m:suave(tr(p,.40,.88)),x:q.x/VW,y:q.y-fu,w:q.w/VW,h:q.h,ap:lim(q.h/150,.62,1.2)};
}


/* ---------- cabecera: colores y menú ---------- */
const tema=$('meta[name=theme-color]'),enl=$$('#menu a[href^="#"]');let estado='';
function cabecera(y){
 const ci=!quieto&&y>C.y-4,cl=quieto?y<24:ci||y<J.y+J.real+8,no=y>C.y+(quieto?ultimo.offsetHeight-nav.offsetHeight-2:C.d+4),e=cl?(ci?'#1a1633':'#14366a'):no?'#050813':'#ffffff';clase(nav,'clara',cl);if(estado!==e){estado=e;tema.content=e}
 clase(nav,'noche',no);let act='';for(const s of SEC)if(s.y<y+VH*.35)act=s.id;enl.forEach(a=>clase(a,'act',a.hash==='#'+act&&y<C.y-VH*.4));
}
let SEC=[];const secciones=()=>{SEC=enl.map(a=>({id:a.hash.slice(1),y:D.getElementById(a.hash.slice(1)).getBoundingClientRect().top+scrollY})).sort((a,b)=>a.y-b.y)};
(function(){const b=$('.menu-b'),abre=v=>{nav.classList.toggle('menu',v);if(!quieto)marcaVuela(lim((scrollY-J.y)/J.d));b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Cerrar menú':'Menú')};b.onclick=()=>abre(!nav.classList.contains('menu'));D.addEventListener('click',e=>{if(!e.target.closest('#nav')||e.target.closest('#menu a'))abre(false)});D.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('menu')){abre(false);b.focus()}})})();
try{if(localStorage.getItem('arWeb'))for(const c of document.querySelectorAll('#topCuenta,#menu a.solo[href^=cuenta]'))c.textContent='Mi cuenta'}catch(e){}

/* enlaces dentro de la página */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),s=id&&D.getElementById(id);if(!s)return;if(id==='novedades'&&s.firstElementChild)s.firstElementChild.open=true;e.preventDefault();history.pushState(null,'','#'+id);if(id==='plantillas'&&!flujo){scrollTo({top:J.y+J.d*(Q.pf+.13),behavior:'smooth'});return}s.scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'});if(a.classList.contains('saltar')){s.tabIndex=-1;s.focus({preventScroll:true})}});
/* con el teclado, la escena acompaña al foco */
if(!quieto){portada.addEventListener('focusin',()=>{if(scrollY>J.y+J.d*.09)scrollTo({top:J.y})});fija.addEventListener('focusin',e=>{if(flujo||!e.target.matches(':focus-visible'))return;const p=(scrollY-J.y)/J.d;if(p<Q.pf+.112||p>1.02)scrollTo({top:J.y+J.d*(Q.pf+.13)})});ultimo.addEventListener('focusin',()=>{const p=(scrollY-C.y)/C.d;if(p<0||p>1.12)scrollTo({top:C.y+C.d*.05})})}

/* versión y novedades */
fetch('version.json',{cache:'no-store'}).then(r=>r.json()).then(v=>{const a=$('#verActual');if(a)a.textContent='Versión actual: '+v.version+(v.fecha?' ('+v.fecha+')':'')+'.';if(v.novedades&&v.novedades.length){const n=$('#novedades'),d=D.createElement('details'),s=D.createElement('summary'),u=D.createElement('ul');d.open=innerWidth>980||location.hash==='#novedades';s.textContent='Novedades de la versión '+v.version;v.novedades.forEach(x=>{const l=D.createElement('li');l.textContent=x;u.append(l)});d.append(s,u);n.append(d);n.hidden=false;medir();secciones()}}).catch(()=>{});

/* ---------- un solo reloj para todo ---------- */
let reloj=0,corre=false,ult=0,yS=scrollY,quietos=0,par=0,lento=0,cuentaL=0;
function despierta(){if(quieto)return;if(!corre&&vivo){corre=true;ult=performance.now();requestAnimationFrame(cuadro)}}
function cuadro(t){
 const dt=Math.min(.05,Math.max(.001,(t-ult)/1000)),y=scrollY,brusco=Math.abs(y-yS)>VH*5;ult=t;yS=brusco?y:yS+(y-yS)*(1-Math.exp(-dt*12));if(Math.abs(y-yS)<.4)yS=y;
 pX+=(ptX-pX)*(1-Math.exp(-dt*5));pY+=(ptY-pY)*(1-Math.exp(-dt*5));const mueve=yS!==y||Math.abs(ptX-pX)+Math.abs(ptY-pY)>.004;let sigue=mueve;
 cabecera(y);
 const R=J.y+J.real,enM=yS>R&&yS<F.y+HO,enJ=yS<J.y+J.h&&yS+VH>J.y,enF=dentro(F,y,HO),enP=dentro(P,y,HO),enC=y+VH>C.y-HO;if(!pausa)reloj+=dt;T1+=dt;marcaVuela(lim((yS-J.y)/J.d));const seg=reloj;let h=hora(yS),z=0,su=0,ex=0,ey=0,ve=false,os=null,oy=null,oi=0,oc=0;if(enF||enP)titulos(yS);mapaE=null;
 if(enJ){const p=lim((Math.min(yS,R)-J.y)/J.d);escena1(p,dt);z=K(p,[0,0,.45,.50,1,.62]);ex=K(p,[0,0,.3,-.6]);if(cielo)su=Q.su0*(1-ida(tr(p,.02,.34)));ve=true;oc=lim((yS-R)/VH);os=[.40,.36,.60,1-tr(p,.03,.16)];oy=Q.oy;oi=Q.osc||0}
 /* la cámara pasa sin cortes de la ventana al valle donde está el panel */
 if(enM||enF){const p=tr(yS,F.y-VH,F.y+F.h),k=suave(tr(yS,R,Math.max(R+VH*.7,F.y-VH*.3))),p0=lim(J.real/J.d);z=mez(K(p0,[0,0,.45,.50,1,.62]),mez(.05,.45,p),k);ex=mez(K(p0,[0,0,.3,-.6]),(an.p%NF)*.02,k);ey=mez(0,mez(-.4,.5,p),k);ve=true}
 if(enF){an.giro=(1-sale(tr(yS,A.y-VH*.95,A.y-VH*.12)))*2.2;if(an.act||mueve||ag){anillo(dt);if(an.act)sigue=true}}
 if(enP){const p=tr(yS,P.y-VH,P.y+P.h);z=mez(.42,.05,p);ey=mez(-.5,.5,p);ve=true}
 if(enC){const p=lim((yS-C.y)/C.d);escena3(p,y);su=Q.su3;z=K(p,[0,.24,.6,.04]);ve=true;os=[.50,.31,.46,tr(y,C.y-VH*.7,C.y-VH*.15)*(1-tr(p,.18,.46))];oy=Q.oy3}
 /* solo se pinta lo que se ve */
 if(ve){if(!pausa||luz<1||T1<1.5)sigue=true;if(luz<1&&cielo)luz=Math.min(1,luz+dt/2.3);
  if(cielo&&H.classList.contains('gl')){const mv=mueve||luz<1||Math.abs(an.v)>.01;par^=1;if(mv||par||cielo.sucio){const i=h[0],ch=$('#cielo').clientHeight;if(!cielo.tiene(NOM[i]))cielo.pide(NOM[i]).catch(()=>{});if(h[1]>0&&!cielo.tiene(NOM[i+1]))cielo.pide(NOM[i+1]).catch(()=>{});
    cielo.sucio=false;cielo.pinta({os,oi,oc,oy:oy||[0,1],hora:h,px:pX+ex,py:pY+ey,z,su,t:seg,luz,mapa:mapaE&&mapaE.vi>0?{...mapaE,y:mapaE.y/ch,h:mapaE.h/ch}:null})}
   if(mv){const ms=(t-(cuadro.a||t));if(ms>4&&ms<200){lento=lento*.94+ms*.06;if(++cuentaL>70&&lento>25&&(cielo.escala||1)>.5){cielo.escala=(cielo.escala||1)*.8;cielo.mide();cuentaL=0;lento=16}}}cuadro.a=t}
  else{respaldo(h,z,su);oscuro(os,oy)}}
 if(sigue)requestAnimationFrame(cuadro);else{corre=false;cuadro.a=0}
}
/* se adelanta a cargar las horas que vienen */
let adel=0;function adelanta(){const y=scrollY;if(cielo){const l=y>J.y+J.d*.04?[1]:[];if(y>J.y+J.d*.6){l.push(2);biblio.trae().catch(()=>{})}if(y>J.y+J.real)l.push(3);if(y>P.y-VH*4)l.push(3,4);if(y>C.y-VH*3)l.push(4,5);if(y>P.y-VH*2)estrellea();l.forEach(i=>cielo.pide(NOM[i]).catch(()=>{}))}}
const reAjusta=()=>{medir();secciones();if(cielo)cielo.mide();an.act=1;despierta()};
if(quieto){medir();secciones();
 /* sin animaciones: el mismo paisaje, quieto; solo se oscurece el cielo que queda detrás de cada título */
 const f=()=>{const y=scrollY,a=y<J.y+VH,b=y+VH>C.y-HO,d=(a?y-J.y:y-C.y)/Q.hc;cabecera(y);respaldo(hora(),0,a?Q.su0:b?Q.su3:0);if(a)oscuro([.40,.36,.60,1],Q.oy.map(v=>v+d));else if(b)oscuro([.50,.31,.46,1],Q.oy3.map(v=>v+d));else oscuro()};addEventListener('scroll',f,{passive:true});addEventListener('resize',()=>{medir();secciones();f()});f()}
else{
 medir();secciones();if(scrollY>VH*.5)luz=1;abreCielo();
 addEventListener('scroll',()=>{const n=performance.now();if(n-adel>200){adel=n;adelanta()}despierta()},{passive:true});
 let tR;addEventListener('resize',()=>{clearTimeout(tR);tR=setTimeout(reAjusta,60)});PIE.addEventListener('change',()=>{setTimeout(()=>{reAjusta();abreCielo()},80)});
 if(D.fonts&&D.fonts.ready)D.fonts.ready.then(reAjusta);addEventListener('load',()=>{reAjusta();adelanta()});if('ResizeObserver'in window)new ResizeObserver(()=>{clearTimeout(tR);tR=setTimeout(reAjusta,80)}).observe($('#contenido'));
 despierta();
}
/* con o sin animaciones: manda lo que elige la persona; si no elige, lo que pide su equipo */
$$('[data-mov]').forEach(b=>{if(b.closest('.pie'))b.textContent=quieto?'Ver con animaciones':'Quitar las animaciones';b.onclick=()=>{try{localStorage.setItem('prasyMov',quieto?'si':'no')}catch(e){return}history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:'instant'});location.reload()}});
if(!quieto && 'IntersectionObserver' in window && Element.prototype.animate){
 const entradas=new IntersectionObserver(items=>{
  for(const item of items) if(item.isIntersecting){
   entradas.unobserve(item.target);
   item.target.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:580,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
 },{rootMargin:'0px 0px -4% 0px'});
 document.querySelectorAll('.fr-txt,.fr-caja,.ia-txt,.ia-nota,.usar .cab,.invita,.ayuda .ay-cab,.f-abajo').forEach(el=>entradas.observe(el));
}
H.classList.add('listo');
})();
