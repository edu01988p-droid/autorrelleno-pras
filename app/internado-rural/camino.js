/* Prasy · portada de la guía: la ruta con sus paradas. Lo visitado y tu momento quedan solo en este aparato. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],port=$('#port');if(!port)return;
const esc=$('#escena'),sv=$('#ruta'),carro=$('#carro'),PC=matchMedia('(min-width:901px)'),quieto=D.documentElement.classList.contains('quieto'),LL='prasyCamino',NS='http://www.w3.org/2000/svg';
let M={g:'',v:[],int:'',rur:''};try{const g=JSON.parse(localStorage.getItem(LL)||'{}');if(g&&typeof g==='object')M={...M,...g,v:Array.isArray(g.v)?g.v:[]}}catch{}
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(M))}catch{}};
/* en qué momento estás: lleva a la parada que te sirve hoy */
const MOM={int:[['Aún no empiezo','antes'],['Tengo guardia','guardia'],['Ya estoy rotando','rotaciones'],['Voy a presentar un caso','presentar'],['Me pinché','accidente']],
 rur:[['Recién me gradué','camino'],['Voy a postular','requisitos'],['Elijo plaza','plaza'],['Voy a firmar','contrato'],['Estoy en mi centro','deberes'],['Estoy por terminar','certificado']]};
/* cada parada en computadora: lugar a lo ancho, vuelta del camino y ondulación */
const X=[[.1,0,.6],[.355,0,-1],[.61,0,1],[.86,0,-.6],[.83,1,.6],[.57,1,-1],[.31,1,1],[.13,2,0],[.42,2,1],[.7,2,-1],[.83,3,.6],[.57,3,-1],[.31,3,1],[.13,4,0],[.42,4,1],[.7,4,-1]];
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const VU=()=>X[Math.min(X.length,par.length)-1][1];
let G='int',elegida='',par=[],largo=[],en=0,ruta=null,hecha=null,cuadro=0;
const subt=id=>{const u=$('#'+id+' .uso');return u?u.textContent:''};
const actual=()=>{const e=par.findIndex(p=>p.id===elegida);if(e>=0)return e;const i=Math.max(0,par.findIndex(p=>p.id===M[G])),n=par.length;for(let k=0;k<n;k++)if(!M.v.includes(par[(i+k)%n].id))return(i+k)%n;return n-1};

function pinta(g){G=g;M.g=g;guarda();port.dataset.g=g;
 $$('#port .cual button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===g));
 $('#mom').replaceChildren(...MOM[g].map(([t,id])=>{const b=el('button','',t);b.type='button';b.dataset.i=id;b.onclick=()=>{M[G]=elegida=id;guarda();marca();viaja(actual())};return b}));
 par=$$('#l-'+g+' a').map((a,i)=>{const li=el('li'),l=el('a'),n=el('i','',String(i+1));l.href=a.getAttribute('href');n.setAttribute('aria-hidden','true');l.append(n,el('span','',a.textContent));li.append(l);return{id:a.hash.slice(1),li,l,t:a.textContent}});
 $('#paradas').replaceChildren(...par.map(p=>p.li));marca();mide(true)}

function marca(){const k=actual(),h=par.filter(p=>M.v.includes(p.id)).length;
 par.forEach((p,i)=>{const y=M.v.includes(p.id);p.li.className=(y?'ya ':'')+(i===k?'aqui':'');p.l.setAttribute('aria-label',(i+1)+'. '+p.t+(y?', ya la leíste':'')+(i===k?', te toca ahora':''))});
 $$('#mom button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===M[G]));
 const p=par[k];$('#tocaT').textContent=p.t;$('#tocaS').textContent=subt(p.id);$('#tocaA').href='#'+p.id;
 $('#avance').textContent=h?h+' de '+par.length+' leídas':par.length+' paradas';$('#barra').style.setProperty('--p',h/par.length)}

/* la ruta se dibuja a la medida de la pantalla: en computadora serpentea, en el celular baja */
function mide(salta){if(port.hidden||!esc.clientWidth)return;
 const pc=PC.matches,n=par.length;
 /* la primera vuelta pasa por debajo de los paneles; si la pantalla es baja, el paisaje crece */
 const y0=pc?Math.max(...$$('.alto>*').map(e=>e.offsetTop+e.offsetHeight))+52:0;esc.style.minHeight=pc?y0+98+135*VU()+'px':n>10?150+(n-1)*78+'px':'';
 const w=esc.clientWidth,h=esc.clientHeight,vu=(h-98-y0)/VU();
 const pts=par.map((p,i)=>pc?[X[i][0]*w,y0+X[i][1]*vu+X[i][2]*9]:[w*(i%2?.85:.15),92+i*((h-150)/(n-1))]);
 par.forEach((p,i)=>{p.li.style.left=pts[i][0]+'px';p.li.style.top=pts[i][1]+'px';p.li.dataset.l=pc?'':i%2?'izq':'der';
  /* el rótulo se ajusta a su texto cuando ocupa dos líneas */
  const t=p.l.lastChild,r=D.createRange();t.style.width='';r.selectNodeContents(t);const m=getComputedStyle(t);t.style.width=Math.ceil(r.getBoundingClientRect().width+parseFloat(m.paddingLeft)*2+1)+'px'});
 let d;const tra=[],z=pts[n-1];
 if(pc){const s=i=>X[i][1]%2?-1:1,[a0,b0]=pts[0];
  d='M-60 '+(b0+8)+' C'+[a0*.4,b0+8,a0*.6,b0,a0,b0].join(' ');tra.push(d);
  for(let i=1;i<n;i++){const[a,b]=pts[i-1],[c,e]=pts[i],k=s(i-1)===s(i)?Math.abs(c-a)*.45:w*.13;d+=' C'+[a+s(i-1)*k,b,c-s(i)*k,e,c,e].join(' ');tra.push(d)}
  d+=' C'+[z[0]+w*.12,z[1],w*.93,z[1]+6,w+60,z[1]+4].join(' ')}
 else{d='M'+pts[0][0]+' -40 L'+pts[0].join(' ');tra.push(d);
  for(let i=1;i<n;i++){const[a,b]=pts[i-1],[c,e]=pts[i],k=(e-b)*.62;d+=' C'+[a,b+k,c,e-k,c,e].join(' ');tra.push(d)}
  d+=' L'+z[0]+' '+(h+40)}
 sv.setAttribute('viewBox','0 0 '+w+' '+h);
 sv.replaceChildren(...['borde','piso','raya','hecho'].map(c=>{const p=D.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class',c);return p}));
 ruta=sv.children[1];hecha=sv.children[3];
 const aux=D.createElementNS(NS,'path');largo=tra.map(t=>{aux.setAttribute('d',t);return aux.getTotalLength()});
 hecha.style.strokeDasharray=ruta.getTotalLength();cancelAnimationFrame(cuadro);
 const k=actual(),fin=meta(k);if(salta&&!quieto&&!D.hidden){pon(Math.max(4,fin-420));viaja(k)}else pon(fin)}
const meta=i=>Math.max(4,largo[i]-(PC.matches?62:40));
function pon(l){en=l;const L=ruta.getTotalLength(),p=ruta.getPointAtLength(l),q=ruta.getPointAtLength(Math.min(L,l+3)),izq=q.x<p.x-.4;
 let a=Math.atan2(q.y-p.y,Math.abs(q.x-p.x))*180/Math.PI;a=PC.matches?Math.max(-24,Math.min(24,a)):0;
 carro.style.transform='translate('+p.x+'px,'+p.y+'px) scaleX('+(izq?-1:1)+') rotate('+a+'deg)';hecha.style.strokeDashoffset=L-l}
function viaja(i){if(!ruta)return;const a=en,b=meta(i);cancelAnimationFrame(cuadro);if(quieto||Math.abs(b-a)<3)return pon(b);
 const t0=performance.now(),T=Math.min(1900,520+Math.abs(b-a)*.75);port.classList.add('anda');
 const f=t=>{const x=Math.max(0,Math.min(1,(t-t0)/T)),e=x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2;pon(a+(b-a)*e);if(x<1)cuadro=requestAnimationFrame(f);else port.classList.remove('anda')};
 cuadro=requestAnimationFrame(f)}

$$('#port .cual button').forEach(b=>b.onclick=()=>{if(b.dataset.c===G)return;const f=()=>{pinta(b.dataset.c);history.replaceState(null,'',b.dataset.c==='rur'?'#rural':'#internado')};D.startViewTransition&&!quieto?D.startViewTransition(f):f()});
let tr;new ResizeObserver(()=>{clearTimeout(tr);tr=setTimeout(()=>mide(false),60)}).observe(esc);
/* el paisaje se mueve apenas con el puntero */
if(!quieto&&matchMedia('(hover:hover)').matches){let r=0;esc.addEventListener('pointermove',e=>{if(r)return;r=requestAnimationFrame(()=>{r=0;const b=esc.getBoundingClientRect();esc.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5).toFixed(3))})})}

/* lo llama etapas.js */
window.CAMINO={guia:()=>M.g,ver(g){port.hidden=false;pinta(g||G)},fuera(){elegida='';port.hidden=true;cancelAnimationFrame(cuadro);port.classList.remove('anda')},leida(id){if(!M.v.includes(id)){M.v.push(id);guarda()}},leidas:()=>M.v};
})();
