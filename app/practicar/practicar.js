/* Prasy · entrenadores: escuchar, leer y examinar. Los sonidos y dibujos se hacen aquí mismo; no son de pacientes.
   Cada entrenador se registra con PR.pon({id,t,uso,casos,monta}). Lo reconocido queda solo en este aparato. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],NS='http://www.w3.org/2000/svg',LL='prasyPractica';
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* dibujo: PR.sv('path',{d:'…'},padre) */
const sv=(t,a,p)=>{const e=D.createElementNS(NS,t);for(const k in a||{})e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const bot=(t,f,c)=>{const b=el('button',c||'',t);b.type='button';b.onclick=f;return b};
const quieto=D.documentElement.classList.contains('quieto');
const azar=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let H={};try{const g=JSON.parse(localStorage.getItem(LL)||'{}');if(g&&typeof g==='object'&&!Array.isArray(g))H=g}catch{}
const GRATIS=2,abierto=(x,c)=>PrasyPlan.activo()||x.casos.indexOf(c)<GRATIS,CANDADO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(H))}catch{}};
const hechas=m=>m.casos.filter(c=>(H[m.id]||[]).includes(c.id)).length;
const M=[];let m=null,ctl=null,caso=null,modo='ver',cola=[],bien=0,van=0,resp=false;

/* las pestañas de arriba */
function pestañas(){$('#pes').replaceChildren(...M.map((x,i)=>{const b=bot('',()=>va('#'+x.id));b.setAttribute('role','tab');b.setAttribute('aria-controls','caja');b.dataset.m=x.id;b.append(el('b','',x.t),el('small',''));
 b.onkeydown=e=>{const n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-1;if(M[n]){e.preventDefault();va('#'+M[n].id);$$('#pes button')[n].focus()}};return b}));cuenta()}
function cuenta(){$$('#pes button').forEach((b,i)=>{const h=hechas(M[i]);b.setAttribute('aria-selected',M[i]===m);b.tabIndex=M[i]===m?0:-1;b.lastChild.textContent=h?h+' de '+M[i].casos.length:M[i].casos.length+' casos'})}

const ficha=c=>{const a=el('div','fi');if(c.tab){const t=el('dl','lee');for(const[k,v]of c.tab){const d=el('div');d.append(el('dt','',k),el('dd','',v));t.append(d)}a.append(t)}
 const p=(t,x)=>{if(!x)return;a.append(el('h3','',t));if(Array.isArray(x)){const u=el('ul');u.append(...x.map(y=>el('li','',y)));a.append(u)}else a.append(el('p','',x))};
 p('Cómo se reconoce',c.r);p('Qué significa',c.s);p('Qué haces',c.h);if(c.ir){const q=el('p','irs2');c.ir.forEach(([h,t],i)=>{const l=el('a','',t);l.href=h;if(i)q.append(' · ');q.append(l)});a.append(q)}return a};

function panel(){const P=$('#pan');$$('#modo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===modo));
 if(modo==='ver'){const l=el('div','casos');l.setAttribute('role','group');l.setAttribute('aria-label','Casos');l.append(...m.casos.map(c=>{const li=abierto(m,c),b=bot(c.n,()=>{if(!abierto(m,c))return PrasyPlan.abre('practicar');caso=c;history.replaceState(null,'','#'+m.id+'/'+c.id);ctl.ver(c,false);panel()});b.setAttribute('aria-pressed',c===caso);if((H[m.id]||[]).includes(c.id))b.classList.add('ya');if(!li){b.classList.add('con-c');b.insertAdjacentHTML('beforeend',CANDADO);b.append(el('span','solo-voz',' Premium'))}return b}));
  const h=el('h2','',caso.n);h.tabIndex=-1;const f=P.querySelector('.casos')?.contains(D.activeElement);P.replaceChildren(l,h,ficha(caso));const q=l.querySelector('[aria-pressed=true]');if(q){l.scrollTop=q.offsetTop-l.clientHeight/2+q.offsetHeight/2;if(f)q.focus({preventScroll:true})}return}
 if(!cola.length){const f=el('div','fin');f.append(el('h2','',bien===van?'Todos bien':bien+' de '+van),el('p','lead',bien===van?'Los reconociste todos.':'Repite los que fallaste: vuelven a salir mezclados.'),bot('Otra ronda',ronda,'btn'));P.replaceChildren(f);cuenta();return}
 const h=el('h2','',m.pre),o=el('div','ops'),n=el('p','van',van?'Llevas '+bien+' de '+van:'Quedan '+cola.length);h.tabIndex=-1;
 const otros=azar(m.casos.filter(c=>c!==caso&&!(caso.no||[]).includes(c.id))),cerca=(caso.p||[]).map(i=>m.casos.find(c=>c.id===i)).filter(Boolean),op=azar([caso,...[...new Set([...azar(cerca),...otros])].slice(0,3)]);
 o.append(...op.map(c=>{const b=bot(c.n,()=>{if(resp)return;resp=true;van++;const ok=c===caso;if(ok){bien++;H[m.id]=[...new Set([...(H[m.id]||[]),caso.id])];guarda();cuenta()}
   [...o.children].forEach(x=>{x.disabled=true;if(x.textContent===caso.n)x.classList.add('si');else if(x===b)x.classList.add('no')});
   ctl.ver(caso,false,true);const r=el('div','resp');r.setAttribute('role','status');r.append(el('p',ok?'bien':'mal',ok?'Correcto.':'Era: '+caso.n+'.'));n.textContent='Llevas '+bien+' de '+van;
   const s=bot(cola.length>1?'Siguiente':'Ver resultado',()=>{cola.shift();sigue()},'btn');P.append(r,s,ficha(caso));s.focus({preventScroll:true})});return b}));P.replaceChildren(n,h,o)}
function ronda(){cola=azar(m.casos.filter(c=>abierto(m,c))).slice(0,10);bien=van=0;sigue()}
function sigue(){resp=false;if(cola.length){caso=cola[0];ctl.ver(caso,true)}panel();const h=$('#pan h2');if(h&&van)h.focus({preventScroll:true});if(innerWidth<901&&van)$('#caja').scrollIntoView({block:'start'})}
function cambia(v){modo=v;if(v==='adivina')ronda();else{caso=caso||m.casos[0];ctl.ver(caso,false);panel()}}

function abre(){const[a,b]=decodeURIComponent(location.hash.slice(1)).split('/'),x=M.find(y=>y.id===a)||M[0];
 if(x!==m){if(ctl&&ctl.sale)ctl.sale();m=x;const e=$('#esc');e.replaceChildren();e.className='esc e-'+m.id;D.title=m.t+' · Practica · Prasy';$('#uso').textContent=m.uso;ctl=m.monta(e);modo='ver';caso=null;$('#pes [data-m='+m.id+']').scrollIntoView({block:'nearest',inline:'center'})}
 if(modo==='ver'){let q=m.casos.find(c=>c.id===b);if(q&&!abierto(m,q)){q=null;PrasyPlan.abre('practicar')}caso=q||caso||m.casos[0];ctl.ver(caso,false);panel()}cuenta()}
const va=h=>{if(location.hash===h)return;history.pushState(null,'',h);abre()};
addEventListener('popstate',abre);addEventListener('hashchange',abre);
window.PR={el,sv,bot,quieto,azar,pon:x=>M.push(x),
 /* lienzo nítido que se ajusta a su caja; dibuja(ctx,w,h) */
 lienzo(p,clase,dibuja){const c=el('canvas',clase);p.append(c);const x=c.getContext('2d');let w=0,h=0;const o={c,x,get w(){return w},get h(){return h},pinta(){if(w){x.setTransform(o.k,0,0,o.k,0,0);dibuja(x,w,h)}},k:1};
  new ResizeObserver(()=>{const r=c.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;o.k=Math.min(2,devicePixelRatio||1);c.width=Math.round(w*o.k);c.height=Math.round(h*o.k);o.pinta()}).observe(c);return o},
 arranca(){pestañas();$$('#modo button').forEach(b=>b.onclick=()=>{if(b.dataset.v!==modo||modo==='adivina')cambia(b.dataset.v)});abre();let era=PrasyPlan.activo();PrasyPlan.alCambiar(a=>{if(a!==era){era=a;if(modo==='ver')panel()}})}};
})();
