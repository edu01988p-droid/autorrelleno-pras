/* Prasy · «Ingresar a Prasy»: pestañas por grupo y estado de la cuenta */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),T=[...D.querySelectorAll('#tabs a')],S=T.map(a=>$(a.hash)),K='prasyIng';
D.querySelectorAll('.ing ul').forEach(u=>[...u.children].forEach((l,i)=>l.style.setProperty('--i',i)));
const ver=(k,mueve)=>{let i=T.findIndex(a=>a.dataset.t===k);if(i<0)i=0;T.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));S.forEach((s,j)=>{s.hidden=j!==i;s.classList.toggle('ve',j===i&&!!mueve)});
 const c=$('#tabs'),a=T[i];c.scrollTo({left:a.offsetLeft-(c.clientWidth-a.offsetWidth)/2,behavior:mueve?'smooth':'auto'});try{localStorage.setItem(K,T[i].dataset.t)}catch{}};
$('#tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();history.replaceState(null,'',a.hash);ver(a.dataset.t,1)});
let g='';try{g=localStorage.getItem(K)||''}catch{}ver(location.hash.slice(1)||g,1);if(location.hash)requestAnimationFrame(()=>scrollTo(0,0));addEventListener('hashchange',()=>ver(location.hash.slice(1),1));
/* arriba dice cómo está la cuenta y qué puede hacer la persona */
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},bot=(t,h,c)=>{const a=D.createElement('a');a.className='btn'+(c||'');a.href=h;a.textContent=t;return a};
const pinta=()=>{const e=$('#est'),c=$('#ac'),s=leer('arWeb'),p=leer('prasyPrem'),on=PrasyPlan.activo();c.replaceChildren();
 if(on){const f=p&&!p.s&&p.h?new Date(p.h):null;e.textContent='Premium activo'+(f&&!isNaN(f)?' hasta el '+f.toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'}):'')+'. Todo está abierto.'}
 else if(s){e.textContent='Tu cuenta es gratis: cada función se abre con su límite.';c.append(bot('Hazte Premium','../cuenta.html#pagar'))}
 else{e.textContent='Entra con tu cuenta para abrir todas las funciones Premium.';const b=bot('Iniciar sesión','../cuenta.html');b.onclick=()=>{try{localStorage.setItem('arVolver',JSON.stringify({u:'ingresar/',t:Date.now()}))}catch{}};c.append(b,bot('Ver planes','../index.html#planes',' sec'))}};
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
