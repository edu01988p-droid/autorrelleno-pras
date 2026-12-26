/* Prasy · «Ingresar a Prasy»: saludo y paisaje según la hora, menú al costado, lo último que usaste y tus favoritas */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),T=[...D.querySelectorAll('#tabs a')],S=T.map(a=>$(a.hash)),quieto=D.documentElement.classList.contains('quieto');
const H=new Date().getHours();D.documentElement.classList.add('h-'+(H<5||H>18?'noche':H<7?'alba':H<11?'manana':H<15?'dia':H<18?'tarde':'ocaso'));$('#hola').textContent=H<5||H>18?'Buenas noches':H<12?'Buenos días':'Buenas tardes';
/* el menú marca el grupo que se está viendo */
let fijo=0;const marca=()=>{if(Date.now()<fijo)return;const y=innerWidth>1080?innerHeight*.38:nav.offsetHeight+130;let k=-1;S.forEach((s,i)=>{if(!s.hidden&&(k<0||s.getBoundingClientRect().top<y))k=i});if(innerHeight+scrollY>=D.documentElement.scrollHeight-4)k=S.length-1;pone(k)},nav=$('#nav');
const pone=k=>{T.forEach((a,i)=>{if(i!==k){a.removeAttribute('aria-current');return}if(a.hasAttribute('aria-current'))return;a.setAttribute('aria-current','true');const c=$('#tabs');if(c.scrollWidth>c.clientWidth+4)c.scrollTo({left:a.offsetLeft-(c.clientWidth-a.offsetWidth)/2,behavior:quieto?'auto':'smooth'})})};
let pide=0;addEventListener('scroll',()=>{if(!pide)pide=requestAnimationFrame(()=>{pide=0;marca()})},{passive:true});
$('#tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();history.replaceState(null,'',a.hash);fijo=Date.now()+900;pone(T.indexOf(a));$(a.hash).scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'})});
/* arriba dice cómo está la cuenta y qué puede hacer la persona */
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},bot=(t,h,c)=>{const a=D.createElement('a');a.className='btn'+(c||'');a.href=h;a.textContent=t;return a};
const pinta=()=>{const e=$('#est'),c=$('#ac'),s=leer('arWeb'),p=leer('prasyPrem'),on=PrasyPlan.activo();c.replaceChildren();
 if(on){const f=p&&!p.s&&p.h?new Date(p.h):null;e.textContent='Premium activo'+(f&&!isNaN(f)?' hasta el '+f.toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'}):'')+'. Todo está abierto.'}
 else if(s){e.textContent='Tu cuenta es gratis: cada función se abre con su límite.';c.append(bot('Hazte Premium','../cuenta.html#pagar'))}
 else{e.textContent='Entra con tu cuenta para abrir todas las funciones Premium.';const b=bot('Iniciar sesión','../cuenta.html');b.onclick=()=>{try{localStorage.setItem('arVolver',JSON.stringify({u:'ingresar/',t:Date.now()}))}catch{}};c.append(b,bot('Ver planes','../index.html#planes',' sec'))}};
/* lo tuyo: lo guarda buscar.js en este aparato cada vez que abres una función */
const SV='<svg viewBox="0 0 24 24" aria-hidden="true">',EST=SV+'<path d="m12 4 2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/></svg>',REL=SV+'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/></svg>',INF={};
D.querySelectorAll('.ing [data-u]').forEach(l=>{const u=l.dataset.u;INF[u]={t:l.querySelector('b').textContent,c:getComputedStyle(l).getPropertyValue('--c'),i:l.querySelector('a>svg')?.outerHTML||REL}});
const lee=k=>{const v=leer(k);return Array.isArray(v)?v:[]};
const mio=()=>{const F=lee('prasyFav').filter(u=>INF[u]),R=lee('prasyUso').filter(x=>x&&typeof x.u==='string'&&/^[\w/-]+$/.test(x.u)&&!F.includes(x.u)).slice(0,Math.max(2,6-F.length)),m=$('#mio'),q=[...F.map(u=>[u,INF[u].t,'Favorita',INF[u].i,1]),...R.map(x=>[x.u,(INF[x.u]?.t||x.t||'').slice(0,60),'La abriste '+cuando(x.d),INF[x.u]?.i||REL,0])].filter(x=>x[1]);
 m.replaceChildren(...q.map(([u,t,d,i,f])=>{const l=D.createElement('li'),a=D.createElement('a'),s=D.createElement('span'),b=D.createElement('b'),z=D.createElement('small');a.href='../'+u;if(f)a.className='f';a.innerHTML=f?EST:i;if(INF[u])a.style.setProperty('--c',INF[u].c);b.textContent=t;z.textContent=d;s.append(b,z);a.append(s);l.append(a);return l}));
 $('#tuyo').hidden=T[0].hidden=!q.length;D.querySelectorAll('.fav').forEach(b=>b.setAttribute('aria-pressed',F.includes(b.parentElement.dataset.u)))};
const cuando=d=>{const a=new Date(d),h=new Date();a.setHours(0,0,0,0);h.setHours(0,0,0,0);const n=Math.round((h-a)/864e5);return n<1||isNaN(n)?'hoy':n===1?'ayer':`hace ${n} días`};
D.addEventListener('click',e=>{const b=e.target.closest('.fav');if(!b)return;const u=b.parentElement.dataset.u,F=lee('prasyFav'),y=b.getBoundingClientRect().top;try{localStorage.setItem('prasyFav',JSON.stringify(F.includes(u)?F.filter(x=>x!==u):[...F,u].slice(-12)))}catch{}mio();scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})});
mio();addEventListener('pageshow',e=>{if(e.persisted)mio()});
{const k=T.findIndex(a=>a.hash===location.hash);if(k>0){pone(k);fijo=Date.now()+500;S[k].scrollIntoView({behavior:'instant',block:'start'})}else marca()}
/* tu avance: solo lee lo que ya guardaron las otras páginas en este aparato */
const META=20,pl=(n,u,v)=>`${n} ${n===1?u:v}`,iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},esF=s=>/^\d{4}-\d\d-\d\d$/.test(s||''),dif=(a,b)=>Math.round((de(b)-de(a))/864e5);
const fila=(u,v,g,t,x)=>{const l=D.createElement('li'),a=D.createElement('a'),r=D.createElement('i'),s=D.createElement('span'),b=D.createElement('b'),m=D.createElement('small');a.href=u;r.style.setProperty('--v',Math.max(0,Math.min(1,v||0)));r.textContent=g;r.setAttribute('aria-hidden','true');b.textContent=t;m.textContent=x;s.append(b,m);a.append(r,s);l.append(a);return l};
const avance=()=>{const I=globalThis.CACES_IND||{},C=leer('prasyCaces')||{},n=new Date(),dh=Math.floor((n-n.getTimezoneOffset()*6e4)/864e5),R=C.r||{},ya=R[dh]||0,h=iso(n),o=[];
 let d=ya?dh:dh-1,ra=0;while(R[d]>0){ra++;d--}
 o.push(fila('../caces/',ya/META,ya,ya>=META?'Meta de hoy cumplida':`Hoy: ${ya} de ${META} preguntas`,ra>1?`Racha de ${ra} días`+(ya?'':'. No la pierdas'):ya?'Vuelve mañana y empieza tu racha':'Responde una y empieza tu racha'));
 const k=I[C.k]?C.k:'med',v=C[k]?.v||{},f={};let b=0,t=0;for(const i in v){const c=i.split(/[-\d]/)[0].toUpperCase();if(!I[k]?.c[c])continue;f[c]??=[0,0];f[c][1]++;t++;if(v[i]){f[c][0]++;b++}}
 if(t){const p=Math.round(b/t*100),e=Object.keys(f).filter(c=>f[c][1]>=5&&f[c][0]/f[c][1]<.7).sort((x,y)=>f[x][0]/f[x][1]-f[y][0]/f[y][1])[0];o.push(fila(e?'../caces/#practica-'+e:'../caces/',b/t,p+'%',`Aciertas ${p} de cada 100`,e?'Refuerza '+I[k].c[e][0]:`${pl(t,'pregunta vista','preguntas vistas')} de ${I[k].n}`))}
 else o.push(fila('../caces/',0,'?','Mide cómo estás','20 preguntas gratis al día'));
 const P=leer('prasyPlanE'),q=P&&esF(P.f)&&Array.isArray(P.t)?dif(h,P.f):-1;
 if(q>=0){const s=P.t.find(x=>x.f===h&&!x.ok)||P.t.find(x=>!x.ok&&x.f>h),nm=s&&(({sim:'un simulacro',tar:'tarjetas',fallos:'lo que fallaste'})[s.t]||I[P.k]?.c[s.t]?.[0]),hc=P.t.filter(x=>x.ok).length;o.push(fila('../caces/plan/',hc/P.t.length,q,q?`${q===1?'Falta 1 día':'Faltan '+q+' días'} para tu examen`:'Hoy es tu examen',nm?(s.f===h?'Hoy toca ':'Sigue ')+nm:'Terminaste tu plan'))}
 else o.push(fila('../caces/plan/',0,'+','Arma tu plan de estudio','Qué repasar cada día hasta el examen'));
 const E=leer('prasyRural');if(E&&esF(E.i)&&esF(E.f)&&E.f>E.i){const T=dif(E.i,E.f)+1,y=dif(E.i,h)+1;o.push(fila('../app/rural/',y/T,y<1?1-y:Math.min(y,T),y<1?`${y===0?'Falta 1 día':'Faltan '+(1-y)+' días'} para tu rural`:y>T?'Terminaste tu rural':`Día ${y} de tu rural`,y<1?'Revisa tu primer mes':y>T?'Felicitaciones':T-y?`Te ${T-y===1?'falta 1 día':'faltan '+(T-y)+' días'}`:'Hoy es el último'))}
 else o.push(fila('../app/rural/',0,'+','Cuenta tu año rural','Pon la fecha en que empiezas'));
 $('#av').replaceChildren(...o)};
avance();addEventListener('pageshow',e=>{if(e.persisted)avance()});addEventListener('storage',avance);
PrasyPlan.alCambiar(pinta);pinta();
})();
