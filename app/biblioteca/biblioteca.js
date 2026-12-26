/* Prasy · biblioteca: cada especialidad es un libro del estante. No guarda ni envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),mv=()=>D.documentElement.classList.contains('mueve'),E=$('#est'),L=$('#libro');
/* lomos en azules y verdes de Prasy; el libro abierto se pone amarillo */
const LOM=['#12609C','#0B3F6B','#1C7C94','#2F4F86','#0E5A54','#3C6F9E','#17324F'],COR={cardio:'Corazón',pulmon:'Pulmón',endocrino:'Diabetes',rinon:'Riñón',infecciosas:'Infecciones',neuro:'Cerebro',mental:'Salud mental',huesos:'Huesos',piel:'Piel y heridas',cirugia:'Cirugía',embarazo:'Embarazo',mujer:'Mujer',recien:'Recién nacido',ninos:'Niños',dental:'Odontología',enfermeria:'Enfermería',publica:'Salud pública'};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},nor=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const PL={'Emergencia':'Emergencias','Paso a paso':'Paso a paso','Guía rápida':'Guías rápidas','Calculadora':'Calculadoras','Técnica':'Técnicas','Laboratorio':'Laboratorio','Programa':'Programas','Herramienta':'Herramientas','Resumen':'Resúmenes','Simulador':'Simuladores','Practicar':'Practicar','Fichas':'Fichas'};
let act=null,hoy=null;
const bs=BIBLIO.map((b,i)=>{const e=el('button');e.type='button';e.style.setProperty('--c',LOM[i*3%LOM.length]);e.style.setProperty('--h',[196,214,188,206,222,192][i*5%6]+'px');e.style.setProperty('--i',i);e.append(el('span','',COR[b.id]));e.setAttribute('aria-label',b.n);e.onclick=()=>{$('#q').value='';abre(i,1)};E.append(e);if(i===8)E.append(el('hr'));return e});
E.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key],i=bs.indexOf(D.activeElement);if(!d||i<0)return;e.preventDefault();bs[(i+d+bs.length)%bs.length].focus()};
const guias=(l,con)=>{const u=el('ul','bb-g');l.forEach(([t,a,h,de])=>{const i=el('li'),x=el('a'),c=el('div');x.href=h;x.target='_blank';x.rel='noopener';c.append(el('b','',t));if(con)c.append(el('small','',de));x.append(c,el('span','',a||''));i.append(x);u.append(i)});return u};
const cosas=l=>{const d=el('dl','bb-d'),v=new Set();for(const k in PL){const f=l.filter(x=>x[0]===k&&!v.has(x[2]));if(!f.length)continue;const r=el('div'),q=el('dd');r.append(el('dt','',PL[k]),q);f.forEach(x=>{v.add(x[2]);const a=el('a','',x[1]);a.href='../../'+x[2];q.append(a)});d.append(r)}return d};
const pon=(I,R,dir)=>{const p=$('#pi'),q=$('#pd');if(mv()&&dir){L.querySelectorAll('.bb-h').forEach(x=>x.remove());const h=el('div','bb-h'+(dir<0?' atras':''));h.append(el('i'),el('i'));h.onanimationend=()=>h.remove();L.append(h)}
 for(const[x,c]of[[p,I],[q,R]]){x.classList.remove('en');x.replaceChildren(...c);void x.offsetWidth;x.classList.add('en')}};
const abre=(i,toca)=>{const b=BIBLIO[i],an=act;act=i;bs.forEach((x,j)=>{x.setAttribute('aria-pressed',j===i);x.classList.remove('no')});hoy=null;
 const o=[...b.l].sort((x,y)=>y[1]-x[1]);pon([el('h2','',b.n),...(o.length?[el('h3','','Guías oficiales'),guias(o)]:[el('p','bb-v','Aquí todavía no hay una guía oficial. Mientras tanto, mira lo que tiene Prasy.')])],[el('h3','','En Prasy'),cosas(b.p)],an==null||an===i&&toca?0:i>(an??0)?1:-1);
 if(toca){history.replaceState(null,'','#'+b.id);if(innerWidth<821)L.scrollIntoView({behavior:mv()?'smooth':'auto',block:'start'})}};
const busca=()=>{const q=nor($('#q').value.trim()).split(/\s+/).filter(Boolean),c=q.join(' ');if(!q.length)return abre(act??0);if(c===hoy)return;hoy=c;const si=(...s)=>{const z=nor(s.join(' '));return q.every(w=>z.includes(w))},g=[],p=[],de=new Set(),v=new Set();
 BIBLIO.forEach((b,i)=>{for(const x of b.l)if(si(x[0],b.n)){de.add(i);if(!v.has(x[2])){v.add(x[2]);g.push([...x.slice(0,3),b.n])}}for(const x of b.p)if(si(x[1],b.n,x[0])){de.add(i);if(!v.has(x[2])){v.add(x[2]);p.push(x)}}});
 bs.forEach((x,j)=>{x.setAttribute('aria-pressed','false');x.classList.toggle('no',!de.has(j))});g.sort((a,b)=>b[1]-a[1]);
 if(!g.length&&!p.length){const b=el('button','btn','Buscar en todo Prasy');b.type='button';b.onclick=()=>D.querySelector('.bus-b')?.click();pon([el('h2','','No encontré ese tema'),el('p','bb-v','Prueba con otra palabra o busca en toda la página.'),b],[],0);return}
 pon([el('h2','',g.length?`Guías oficiales, ${g.length}`:'Sin guías oficiales'),g.length?guias(g,1):el('p','bb-v','Ese tema solo está en lo que tiene Prasy.')],[el('h3','',p.length?`En Prasy, ${p.length}`:'En Prasy no hay nada con ese nombre'),cosas(p)],0)};
$('#q').oninput=busca;const lee=()=>{const i=BIBLIO.findIndex(b=>b.id===location.hash.slice(1));return i};
addEventListener('hashchange',()=>{const i=lee();if(i>=0&&i!==act)abre(i)});abre(Math.max(0,lee()));if(mv()){E.classList.add('nace');setTimeout(()=>E.classList.remove('nace'),1200)}
})();
