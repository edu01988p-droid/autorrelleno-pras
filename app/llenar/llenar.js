/* Prasy · cómo se llena. Tocas el papel y te explica cada dato; en el juego buscas los errores. No guarda ni envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},mv=()=>D.documentElement.classList.contains('mueve');
const PA=PAPELES,TR=TRAMITES,TODO=[...PA,...TR],hoja=$('#hoja'),lado=$('#lado');
const FIRMA='<svg viewBox="0 0 170 44" aria-hidden="true"><path pathLength="1" d="M6 32C18 4 30 4 25 27c-2 9 9 3 14-7 3-6 8-6 7 3-1 8 7 5 12-3 5-9 9-7 8 1-1 7 8 3 13-5 4-7 8-3 7 3 0 6 11 0 19-7M20 37c38-7 84-8 142-5"/></svg>',TRAZO='<svg viewBox="0 0 170 44" aria-hidden="true"><path pathLength="1" d="M30 30c20-14 44 8 78-8"/></svg>';
let p=null,modo='ver',malos=null,hall=null,fallos=0,sel=null;
const fuentes=l=>{const q=el('p','ll-f','Fuente: ');l.forEach(([t,h],i)=>{if(i)q.append(' · ');const a=el('a','',t);a.href=h;a.target='_blank';a.rel='noopener';q.append(a)});return q};
const enlace=([h,t],c)=>{const a=el('a',c||'',t);a.href=h;if(/^http/.test(h)){a.target='_blank';a.rel='noopener'}return a};
function escribe(d,v){d.replaceChildren();if(v==='~')d.innerHTML=TRAZO;else if(v[0]==='*'){d.innerHTML=FIRMA;d.append(el('em','',v.slice(1)))}else d.append(el('span','',v||'\u00a0'))}
function papel(){hoja.className='ll-h '+modo+' p-'+p.id;hoja.replaceChildren();
 const cab=el('div','ll-m');cab.append(el('h2','',p.t),el('small','','Ejemplo inventado. No es un formulario oficial.'));const g=el('div','ll-g');
 p.c.forEach((c,i)=>{const b=el('button','ll-x');b.type='button';b.dataset.k=c[0];b.style.setProperty('--w',c[3]);b.style.setProperty('--i',i);const v=el('span','ll-v');escribe(v,malos?.has(c[0])?c[5][0]:c[2]);b.append(el('i','',c[1]),v);b.setAttribute('aria-pressed','false');
  b.onclick=()=>modo==='ver'?explica(c,b):busca(c,b);g.append(b)});
 hoja.append(cab,g)}
const marca=b=>{hoja.querySelectorAll('.ll-x').forEach(x=>x.setAttribute('aria-pressed',x===b))};
function pie(){const d=el('div','ll-r');d.append(el('h3','','Antes de entregarla'));const u=el('ul');p.r.forEach(x=>u.append(el('li','',x)));d.append(u);if(p.ir)d.append(enlace(p.ir,'btn'));d.append(fuentes(p.f));return d}
function explica(c,b){sel=c[0];marca(b);if(innerWidth<821)requestAnimationFrame(()=>b.scrollIntoView({block:'nearest',behavior:mv()?'smooth':'auto'}));const i=p.c.indexOf(c),q=el('div','ll-e');q.append(el('h3','',c[1]),el('p','',c[4]));if(c[5]){const m=el('p','ll-no');const w=c[5][0];m.append(el('b','',w&&w!=='~'?'Así no: ':w?'Un trazo no: ':'Vacío no: '),(w&&w!=='~'?'«'+w+'». ':'')+c[5][1]);q.append(m)}
 const n=el('div','ll-n');[['Anterior',-1],['Siguiente',1]].forEach(([t,d])=>{const x=el('button','btn'+(d<0?' suave':''),t);x.type='button';x.disabled=!p.c[i+d];x.onclick=()=>{const k=p.c[i+d],y=hoja.querySelector(`[data-k="${k[0]}"]`);explica(k,y);y.scrollIntoView({block:'nearest',behavior:mv()?'smooth':'auto'});lado.querySelectorAll('.ll-n button')[d<0?0:1].focus({preventScroll:true})};n.append(x)});q.append(n);lado.replaceChildren(q,pie())}
/* el juego: entre 4 y 5 datos mal puestos, distintos cada vez */
function nuevo(){const L=p.c.filter(c=>c[5]).map(c=>c[0]);for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}malos=new Set(L.slice(0,5));hall=new Set;fallos=0;papel();tabla()}
function tabla(ult){const q=el('div','ll-e'),f=malos.size-hall.size;
 q.append(el('h3','',f?`Hay ${malos.size} errores en esta hoja`:'Hoja corregida'));const d=el('div','ll-p');d.setAttribute('role','img');d.setAttribute('aria-label',hall.size+' de '+malos.size+' encontrados');for(let i=0;i<malos.size;i++)d.append(el('i',i<hall.size?'si':''));q.append(d);
 if(ult)q.append(el('p',ult[0]?'ll-si':'ll-no',ult[1]));else q.append(el('p','','Toca lo que está mal escrito o lo que falta.'));
 if(!f)q.append(el('p','',fallos?`Tocaste ${fallos} ${fallos===1?'dato que estaba bien':'datos que estaban bien'}.`:'Sin tocar ninguno que estuviera bien.'));
 const n=el('div','ll-n'),a=el('button','btn'+(f?' suave':''),f?'Ver los que faltan':'Otra hoja');a.type='button';a.onclick=()=>{if(f){[...malos].filter(k=>!hall.has(k)).forEach(k=>{hall.add(k);const c=p.c.find(x=>x[0]===k),b=hoja.querySelector(`[data-k="${k}"]`);corrige(c,b,1)});tabla([1,'Estos eran los que faltaban. Toca cualquiera para leer por qué.'])}else nuevo()};n.append(a);q.append(n);lado.replaceChildren(q,pie())}
function corrige(c,b,ay){b.classList.add('bien');if(ay)b.classList.add('ay');escribe(b.querySelector('.ll-v'),c[2])}
function busca(c,b){marca(b);if(malos.has(c[0])){if(!hall.has(c[0])){hall.add(c[0]);corrige(c,b)}tabla([1,c[5][1]])}else{if(!b.classList.contains('sano')){b.classList.add('sano');fallos++}b.classList.remove('tiembla');void b.offsetWidth;b.classList.add('tiembla');tabla([0,`«${c[1]}» está bien.`])}}
function tramite(){hoja.className='ll-t';hoja.replaceChildren(el('h2','',p.n),el('p','ld',p.d));const dl=el('dl');p.dat.forEach(([a,b])=>{const d=el('div');d.append(el('dt','',a),el('dd','',b));dl.append(d)});
 const o=el('ol');p.p.forEach(([t,x,h],i)=>{const l=el('li');l.style.setProperty('--i',i);const d=el('div');d.append(el('b','',t),el('p','',x));if(h)d.append(enlace(h));l.append(d);o.append(l)});hoja.append(dl,o);if(p.no)hoja.append(el('p','ll-oj',p.no));hoja.append(fuentes(p.f))}
const T=[];
for(const[c,l]of[['#g1',PA],['#g2',TR]])l.forEach(x=>{const b=el('button','',x.n);b.type='button';b.onclick=()=>abre(x,1);$(c).append(b);T.push([x,b])});
function abre(x,toca){p=x;const es=PA.includes(x);T.forEach(([y,b])=>b.setAttribute('aria-pressed',y===x));$('#mod').hidden=!es;$('#mesa').className='ll-c'+(es?'':' solo');lado.hidden=!es;malos=null;
 if(es)pon(modo);else tramite();
 if(toca){history.replaceState(null,'','#'+x.id);if(innerWidth<821)$('#mesa').scrollIntoView({behavior:mv()?'smooth':'auto',block:'start'})}}
function pon(m){modo=m;D.querySelectorAll('#mod button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));if(m==='juego')nuevo();else{malos=null;papel();const c=p.c[0],b=hoja.querySelector('.ll-x');if(innerWidth>820)explica(c,b);else{const q=el('div','ll-e'),n=el('div','ll-n'),a=el('button','btn','Empezar');a.type='button';a.onclick=()=>explica(c,b);n.append(a);q.append(el('p','','Toca un dato del papel para ver cómo va.'),n);lado.replaceChildren(q,pie())}}}
$('#mod').onclick=e=>{const b=e.target.closest('button');if(b)pon(b.dataset.m)};
const va=()=>abre(TODO.find(x=>'#'+x.id===location.hash)||PA[0]);addEventListener('hashchange',va);va();
})();
