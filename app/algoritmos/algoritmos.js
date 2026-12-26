/* Prasy · algoritmos: una pregunta a la vez y, al lado, el árbol entero con el camino que llevas. No guarda nada del paciente. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),L=ALGOS,PL=PrasyPlan,KA=[['','Todos'],['med','Medicina'],['enf','Enfermería'],['odo','Odontología'],['obs','Obstetricia']],mueve=D.documentElement.classList.contains('mueve')&&!D.documentElement.classList.contains('quieto');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bot=(x,f,c)=>{const b=el('button',c||'',x);b.type='button';b.onclick=f;return b};
const libre=a=>PL.activo()||PL.tema('algoritmos',a.id),CA='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>',TI={r:'Emergencia',a:'Hoy mismo',v:'En tu centro'};
let k='',A=null,cam='';
const en=(a,c)=>[...c].reduce((x,y)=>x[y],a.r);
/* cada pregunta en su fila; el sí sale a la derecha y el no sigue hacia abajo: nunca se cruzan */
function pone(x,col,fila,c,o){o.push({x,col,fila,c});if(x.c)return 1;const a=pone(x.s,col+1,fila,c+'s',o),b=pone(x.n,col,fila+a,c+'n',o);o[o.findIndex(q=>q.c===c)].baja=a;return a+b}
function mini(a){const o=[];const n=pone(a.r,0,0,'',o),W=1+Math.max(...o.map(q=>q.col)),X=c=>14+c*34,Y=f=>12+f*15,H=Y(n-1)+12;let g='';for(const q of o)if(!q.x.c)g+=`<path d="M${X(q.col)} ${Y(q.fila)}H${X(q.col+1)}M${X(q.col)} ${Y(q.fila)}V${Y(q.fila+q.baja)}"/>`;for(const q of o)g+=q.x.c?`<circle class="${q.x.c}" cx="${X(q.col)}" cy="${Y(q.fila)}" r="6"/>`:`<circle cx="${X(q.col)}" cy="${Y(q.fila)}" r="4.500"/>`;return`<svg viewBox="0 0 ${X(W-1)+14} ${H}" aria-hidden="true">${g}</svg>`}
function filtros(){$('#kar').replaceChildren(...KA.map(([i,n])=>{const b=bot(n,()=>{k=i;filtros();lista()});b.setAttribute('aria-pressed',i===k);return b}))}
function lista(){$('#lis').replaceChildren(...L.filter(a=>!k||a.k.includes(k)).map(a=>{const l=el('li'),e=el('a');e.href='#'+a.id;e.innerHTML=mini(a);const t=el('span');t.append(el('b','',a.n),el('small','',a.d));if(!libre(a)){const c=el('em');c.innerHTML=CA;c.append('Premium');t.append(c)}e.append(t);l.append(e);return l}))}
function pregunta(foco){const x=en(A,cam),z=$('#paso'),y=el('div',x.c?'fin '+x.c:'preg');z.replaceChildren(y);
 if(x.c){y.append(el('span','ti',TI[x.c]));const h=el('h2','',x.t);h.tabIndex=-1;const u=el('ul');x.l.forEach(t=>u.append(el('li','',t)));y.append(h,u);if(x.h.length){const d=el('div','ir');x.h.forEach(([n,q])=>{const e=el('a','btn',n);e.href=q;d.append(e)});y.append(d)}}
 else{const h=el('h2','',x.p);h.tabIndex=-1;y.append(h);if(x.a)y.append(el('p','',x.a));const d=el('div','sn');d.append(bot('Sí',()=>va('s'),'si'),bot('No',()=>va('n'),'no'));y.append(d)}
 const r=el('ol','ras');[...cam].forEach((c,i)=>{const q=en(A,cam.slice(0,i)),b=bot('',()=>{cam=cam.slice(0,i);pinta(1)});b.append(el('b','',c==='s'?'Sí':'No'),el('span','',q.p.replace(/[¿?]/g,'').trim()));b.setAttribute('aria-label',`Cambiar: ${q.p} Respondiste ${c==='s'?'sí':'no'}`);const l=el('li');l.append(b);r.append(l)});
 if(cam){const s=el('section','atras');s.append(el('h3','','Lo que respondiste'),el('p','','Toca una respuesta para cambiarla.'),r,bot('Empezar de nuevo',()=>{cam='';pinta(1)},'btn suave'));z.append(s)}
 if(foco)y.querySelector('h2').focus({preventScroll:true});if(foco&&innerWidth<900)z.scrollIntoView({behavior:mueve?'smooth':'auto',block:'start'})}
const va=c=>{cam+=c;pinta(1)};
function arbol(){const o=[],n=pone(A.r,0,0,'',o),g=$('#arb'),W=1+Math.max(...o.map(q=>q.col));g.replaceChildren();g.style.setProperty('--n',W);
 for(const q of o){const b=bot('',()=>{cam=q.c;pinta(1)},'nd '+(q.x.c||'q'));b.dataset.c=q.c;b.style.gridArea=`${q.fila+1}/${q.col+1}`;b.textContent=q.x.p||q.x.t;g.append(b);if(!q.x.c){const s=el('i','ls'),d=el('i','ln');s.dataset.c=q.c+'s';d.dataset.c=q.c+'n';s.style.gridArea=`${q.fila+1}/${q.col+1}`;d.style.gridArea=`${q.fila+1}/${q.col+1}/${q.fila+q.baja+1}/${q.col+2}`;s.append(el('u','','Sí'));d.append(el('u','','No'));g.prepend(s,d)}}}
function pinta(foco){pregunta(foco);for(const e of D.querySelectorAll('#arb [data-c]')){const c=e.dataset.c;e.classList.toggle('en',cam.startsWith(c)&&(e.localName==='button'||c.length>0));if(e.localName==='button')c===cam?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')}
 const c=$('#arb [aria-current]'),b=$('#caja');if(c&&b.scrollWidth>b.clientWidth)b.scrollTo({left:c.offsetLeft-60,behavior:mueve?'smooth':'auto'})}
function abre(foco){A=L.find(a=>a.id===location.hash.slice(1))||null;cam='';$('#todo').hidden=!!A;const z=$('#uno');z.hidden=!A;if(!A){D.title='Algoritmos · Prasy';lista();return}D.title=A.n+' · Prasy';
 const h=$('#tit');h.textContent=A.n;$('#deq').textContent=A.d;const ok=libre(A);$('#cu').hidden=!ok;$('#mu').replaceChildren(...(ok?[]:[PL.muro('algoritmos')]));if(ok){arbol();pinta();$('#fue').replaceChildren(...A.s.map(([n,u])=>{const l=el('li'),e=el('a','',n);e.href=u;if(u.startsWith('http')){e.target='_blank';e.rel='noopener'}l.append(e);return l}))}if(foco){scrollTo(0,0);h.focus({preventScroll:true})}}
$('#imp').onclick=()=>PL.activo()?print():PL.abre('algoritmos');
filtros();abre(0);addEventListener('hashchange',()=>abre(1));let ac=PL.activo();PL.alCambiar(()=>{if(ac!==PL.activo()){ac=PL.activo();abre(0)}});
})();
