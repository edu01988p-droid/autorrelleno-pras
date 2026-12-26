/* Prasy · programas del Ministerio como líneas de metro. Las casillas marcadas se guardan solo en este equipo y sin datos del paciente. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),P=PROGRAMAS,PL=PrasyPlan,mueve=D.documentElement.classList.contains('mueve')&&!D.documentElement.classList.contains('quieto');
const KA=[['','Todos'],['med','Medicina'],['enf','Enfermería'],['odo','Odontología'],['obs','Obstetricia']];
const lee=()=>{try{return JSON.parse(localStorage.getItem('prasyProg'))||{}}catch{return{}}},pon=v=>{try{localStorage.setItem('prasyProg',JSON.stringify(v))}catch{}};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bot=(x,f,c)=>{const b=el('button',c||'',x);b.type='button';b.onclick=f;return b};
const NS='http://www.w3.org/2000/svg',sv=(t,a)=>{const e=D.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
let V=lee(),k=V.k||'';const suma=p=>p.e.reduce((a,x)=>a+x[1].length,0),hechos=p=>Object.keys(V[p.id]||{}).length,libre=p=>PL.activo()||PL.tema('programas',p.id);
const CA='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
/* ---------- mapa ---------- */
function filtros(){$('#kar').replaceChildren(...KA.map(([i,n])=>{const b=bot(n,()=>{k=i;V.k=i;pon(V);filtros();mapa(true)});b.setAttribute('aria-pressed',i===k);return b}))}
function mapa(anima){const L=P.filter(p=>!k||p.k.includes(k)),ul=$('#lin');ul.replaceChildren(...L.map(p=>{const l=el('li'),a=el('a');a.href='#'+p.id;a.style.setProperty('--l',p.c);a.append(el('i'),el('b','',p.n),el('span','',p.q));if(!libre(p)){const e=el('em');e.innerHTML=CA;e.append('Premium');a.append(e)}else if(hechos(p)){a.append(el('em','av',`${hechos(p)} de ${suma(p)}`))}l.append(a);return l}));traza(anima&&mueve)}
function traza(anima){const c=$('#tren'),W=c.clientWidth,f=[...D.querySelectorAll('#lin li')];c.replaceChildren();if(W<120||!f.length)return;const y0=c.getBoundingClientRect().top,Y=f.map(x=>{const r=x.getBoundingClientRect();return r.top+r.height/2-y0}),H=c.clientHeight,n=f.length,g=Math.min(15,(H-60)/n),h0=H/2-g*(n-1)/2,s=sv('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,'aria-hidden':'true'}),x0=64;
 const L=P.filter(p=>!k||p.k.includes(k));
 L.forEach((p,i)=>{const h=h0+i*g,y=Y[i],d=y-h,m=Math.abs(d),mx=Math.max(...Y.map((q,j)=>Math.abs(q-h0-j*g))),paso=W-x0-34,di=Math.min(m,paso*.8),xb=x0+26+(paso-mx*Math.min(1,paso*.8/mx||1))*.35+(mx-m)*.12,xe=Math.min(xb+di,W-24),r=14;
  const q=m<3?`M${x0} ${h}H${W}`:m<32?`M${x0} ${h}H${xb-20}C${xb+10} ${h} ${xb+10} ${y} ${xb+40} ${y}H${W}`:`M${x0} ${h}H${xb-r}Q${xb} ${h} ${xb+r*.7} ${h+Math.sign(d)*Math.min(r*.7,m/2)}L${xe-r*.7} ${y-Math.sign(d)*Math.min(r*.7,m/2)}Q${xe} ${y} ${xe+r} ${y}H${W}`;
  const t=sv('path',{d:q,fill:'none',stroke:p.c,'stroke-width':9,'stroke-linejoin':'round',pathLength:1});if(anima){t.style.strokeDasharray='1 1';t.style.strokeDashoffset=1;t.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:760,delay:i*32,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'})}s.append(t)});
 s.append(sv('rect',{x:x0-17,y:h0-20,width:34,height:g*(n-1)+40,rx:17,fill:'#fff',stroke:'#0A2233','stroke-width':6}));
 const t=sv('text',{x:26,y:H/2,transform:`rotate(-90 26 ${H/2})`,'text-anchor':'middle',fill:'#0A2233','font-size':18,'font-weight':680});t.textContent='Tu centro de salud';s.append(t);c.append(s)}
/* ---------- una línea ---------- */
function linea(p){const z=$('#det');z.replaceChildren();z.style.setProperty('--l',p.c);const ab=libre(p),he=el('header'),vu=el('a','atr','Todos los programas');vu.href='#mapa';const h=el('h2','',p.n);h.tabIndex=-1;he.append(vu,h,el('p','',p.q));z.append(he);
 if(!ab){z.append(PL.muro('programas'));return h}
 const cu=el('div','dos'),v=el('ol','via'),T=suma(p),M=V[p.id]=V[p.id]||{},av=el('p','cuen'),ti=el('div','tira'),bo=[];av.setAttribute('role','status');
 const cuenta=()=>{const n=Object.keys(M).length;av.textContent=n?`${n} de ${T} pasos marcados`:'Marca lo que ya hiciste con este paciente. No se guarda su nombre.';lim.hidden=!n;p.e.forEach((x,i)=>{const t=x[1].every((_,j)=>M[i+'-'+j]);v.children[i].classList.toggle('ok',t);bo[i].classList.toggle('ok',t)});let u=0;while(u<5&&v.children[u].classList.contains('ok'))u++;ti.style.setProperty('--p',Math.min(u,4)/4)};
 const lim=bot('Otro paciente',()=>{V[p.id]={};pon(V);linea(p);$('#det h2').focus({preventScroll:true})},'btn suave');
 p.e.forEach(([t,L],i)=>{const l=el('li'),q=el('h3','',t),u=el('ul');l.id='e'+i;L.forEach((x,j)=>{const y=el('li'),la=el('label'),c=el('input');c.type='checkbox';c.checked=!!M[i+'-'+j];c.onchange=()=>{c.checked?M[i+'-'+j]=1:delete M[i+'-'+j];pon(V);cuenta()};la.append(c,el('span','',x));y.append(la);u.append(y)});l.append(el('i'),q,u);v.append(l);
  const b=bot(t,()=>{l.scrollIntoView({behavior:mueve?'smooth':'auto',block:'center'})});b.prepend(el('i'));bo.push(b);ti.append(b)});
 const la=el('aside'),re=el('section','ram');re.append(el('h3','',p.rt||'Refiere si…'));const ru=el('ul');p.r.forEach(x=>ru.append(el('li','',x)));re.append(ru);if(p.rt)re.classList.add('no');la.append(re);
 if(p.nota)la.append(el('p','ojo',p.nota));
 if(p.h.length){const s=el('section','her');s.append(el('h3','','Lo que vas a usar'));p.h.forEach(([n,u])=>{const a=el('a','btn suave',n);a.href=u;s.append(a)});la.append(s)}
 const fu=el('section','fue');fu.append(el('h3','','De dónde sale'));p.s.forEach(([n,u])=>{const a=el('a','',n);a.href=u;a.target='_blank';a.rel='noopener';fu.append(a)});la.append(fu);
 const im=bot('Imprimir la lista',()=>PL.activo()?print():PL.abre('programas'),'btn suave'),ac=el('div','acc');ac.append(av,lim,im);cu.append(v,la);z.append(ti,ac,cu);cuenta();return h}
function va(foco){const p=P.find(x=>x.id===location.hash.slice(1)),m=$('#map'),z=$('#det');m.hidden=!!p;z.hidden=!p;const f=()=>{if(p){const h=linea(p);D.title=p.n+' · Prasy';if(foco){scrollTo(0,0);h.focus({preventScroll:true})}}else{D.title='Programas del Ministerio · Prasy';mapa(foco!==0)}};f()}
filtros();va(0);addEventListener('hashchange',()=>va(1));let t;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>{if(!$('#map').hidden)traza(false)},90)}).observe($('#lin'));PL.alCambiar(()=>va(0));if(mueve&&!location.hash)traza(true);
})();
