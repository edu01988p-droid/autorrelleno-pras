/* Prasy · plan de estudio: reparte los días hasta el examen según el peso de cada componente y lo que fallas en el simulador. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),K='prasyPlanE',IND=CACES_IND,PL=PrasyPlan,GRATIS=PL.REPARTO.plan.tope;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},mas=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},pl=(n,u,v)=>`${n} ${n===1?u:v}`,hoy=()=>iso(new Date());
const lee=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let P=lee(K);if(!P||!Array.isArray(P.t)||!IND[P.k])P=null;
const sim=k=>{const x=lee('prasyCaces');return x&&x[k]&&typeof x[k]==='object'?x[k]:{}};
/* aciertos por componente: hasta tener 5 respuestas se cuenta como término medio */
function fuerza(k){const v=sim(k).v||{},r={};for(const c in IND[k].c)r[c]=[0,0];for(const i in v){const c=i.split(/[-\d]/)[0].toUpperCase();if(r[c]){r[c][1]++;r[c][0]+=v[i]?1:0}}return r}
/* peso: preguntas que trae el examen, y hasta el doble si fallas mucho */
function pesos(k){const f=fuerza(k),w={};let s=0;for(const c in IND[k].c){const[a,n]=f[c],m=n>=5?a/n:.6;s+=w[c]=IND[k].c[c][1]*(1.6-m)}for(const c in w)w[c]/=s;return w}
function arma({k,f,d,q}){const dias=[];for(let x=de(hoy());iso(x)<f;x=mas(x,1))if(d.includes(x.getDay()))dias.push(iso(x));
 const n=dias.length,w=pesos(k),deuda=Object.fromEntries(Object.keys(w).map(c=>[c,0])),t=[];let ult='';
 dias.forEach((x,i)=>{const quedan=n-i;
  if(quedan===1&&n>3)return t.push({f:x,t:'fallos',q:20});
  if(n>=8&&(quedan===3||(i%7===6&&quedan>4)))return t.push({f:x,t:'sim',q:100});
  if(n>=6&&i%7===3)return t.push({f:x,t:'tar',q:10});
  for(const c in w)deuda[c]+=w[c];const c=Object.keys(w).filter(y=>y!==ult).sort((a,b)=>deuda[b]-deuda[a])[0];deuda[c]--;ult=c;t.push({f:x,t:c,q})});
 return t}
const nom=x=>({sim:'Simulacro completo',tar:'Tarjetas de repaso',fallos:'Repasa lo que fallaste'})[x.t]||IND[P.k].c[x.t]?.[0]||'',que=x=>({sim:'100 preguntas en 2 horas con 40 minutos',tar:'Las que te tocan hoy',fallos:'Y duerme bien antes del examen'})[x.t]||pl(x.q,'pregunta','preguntas'),liga=x=>'../#'+(({sim:'simulacro',tar:'tarjetas',fallos:'fallos'})[x.t]||'practica-'+x.t);
const larga=f=>{const d=de(f);return`${DS[d.getDay()].slice(0,3)} ${d.getDate()} de ${MES[d.getMonth()].slice(0,3)}`};
function pinta(){$('#plan').hidden=!P;$('#hacer').textContent=P?'Volver a armar mi plan':'Armar mi plan';if(!P)return;
 const h=hoy(),n=Math.round((de(P.f)-de(h))/864e5),a=PL.activo(),hechas=P.t.filter(x=>x.ok).length;
 $('#fN').textContent=Math.max(0,n);$('#fT').textContent=n===1?'día para el examen':n<=0?'El examen ya pasó. Pon otra fecha si lo repites.':'días para el examen';
 const s=P.t.find(x=>x.f===h&&!x.ok)||P.t.find(x=>!x.ok&&x.f>h),at=P.t.filter(x=>!x.ok&&x.f<h).length;
 $('#hT').textContent=!s?'Terminaste tu plan':(s.f===h?'Hoy: ':`${larga(s.f)}: `.replace(/^./,c=>c.toUpperCase()))+nom(s);$('#hQ').textContent=(s?que(s)+'. ':'')+(at?`Tienes ${pl(at,'día atrasado','días atrasados')}: toca «Volver a armar mi plan» para repartirlos.`:`Llevas ${hechas} de ${P.t.length} días.`);
 const go=$('#ir');go.hidden=!s||n<=0;if(s)go.href=liga(s);$('#va').style.setProperty('--v',P.t.length?hechas/P.t.length:0);
 const w=pesos(P.k),fz=fuerza(P.k),mx=Math.max(...Object.values(w)),cu=c=>P.t.filter(x=>x.t===c).length;$('#rep').innerHTML=Object.keys(w).sort((x,y)=>w[y]-w[x]).map(c=>`<div><b>${IND[P.k].c[c][0]}</b><i style="--v:${(w[c]/mx).toFixed(3)}"></i><span>${pl(cu(c),'día','días')}${fz[c][1]>=5?`, ${Math.round(fz[c][0]*100/fz[c][1])} %`:''}</span></div>`).join('');
 const vis=a?P.t:P.t.slice(0,GRATIS);let html='',sem=-1;vis.forEach((x,i)=>{const m=Math.floor(Math.round((mas(de(x.f),-(de(x.f).getDay()+6)%7)-mas(de(P.t[0].f),-(de(P.t[0].f).getDay()+6)%7))/864e5)/7);if(m!==sem){if(sem>=0)html+='</ol>';sem=m;html+=`<h3>Semana ${m+1}</h3><ol>`}
  html+=`<li class="${x.ok?'hecha ':''}${x.f===h?'es-hoy':''}"><input type="checkbox" data-i="${i}" ${x.ok?'checked':''} aria-label="Hecho: ${larga(x.f)}, ${nom(x)}"><time datetime="${x.f}">${larga(x.f)}</time><div><b>${nom(x)}</b><small>${que(x)}</small></div><a class="enl-p" href="${liga(x)}">Abrir</a></li>`});
 $('#sems').innerHTML=html+(html?'</ol>':'');const r=P.t.length-vis.length;$('#tapa').replaceChildren(...(r>0?[PL.muro('plan',`Faltan ${pl(r,'día','días')} de tu plan`)]:[]))}
const fo=$('#fPlan');
$('#kar').innerHTML=Object.entries(IND).map(([k,x],i)=>`<label><input type="radio" name="k" value="${k}" ${i?'':'checked'}><span>${x.n}</span></label>`).join('');
$('#fe').min=iso(mas(new Date(),2));$('#fe').max=iso(mas(new Date(),400));
{const x=P||{k:lee('prasyCaces')?.k,d:[1,2,3,4,5,6],q:20},c=(n,v)=>{const i=fo.querySelector(`[name=${n}][value="${v}"]`);if(i)i.checked=true};if(x.k)c('k',x.k);fo.querySelectorAll('[name=d]').forEach(i=>i.checked=x.d.includes(+i.value));c('q',x.q);if(P)$('#fe').value=P.f}
fo.onsubmit=ev=>{ev.preventDefault();const m=$('#mPlan'),v=new FormData(fo),f=$('#fe').value,d=v.getAll('d').map(Number);m.textContent='';
 if(!f||f<$('#fe').min)return m.textContent='Pon la fecha del examen. Tiene que faltar al menos 2 días.';if(f>$('#fe').max)return m.textContent='Esa fecha está muy lejos. Pon una de los próximos 13 meses.';if(!d.length)return m.textContent='Elige al menos un día de estudio.';
 const o={k:v.get('k'),f,d,q:+v.get('q')};/* al rehacerlo se conserva lo ya cumplido */const ya=P&&P.k===o.k?P.t.filter(x=>x.ok):[],t=arma(o).filter(x=>!ya.some(y=>y.f===x.f));if(!t.length)return m.textContent='Entre hoy y el examen no cae ninguno de esos días. Marca más días.';
 P={...o,t:[...ya,...t].sort((a,b)=>a.f<b.f?-1:1)};if(!pon(K,P))return m.textContent='Este navegador no deja guardar. Abre la página en Chrome o Safari.';pinta();$('#plan').scrollIntoView({behavior:D.documentElement.classList.contains('quieto')?'auto':'smooth'})};
$('#sems').onchange=ev=>{const i=ev.target.dataset.i;if(i==null)return;P.t[i].ok=ev.target.checked?1:0;pon(K,P);pinta();$(`#sems [data-i="${i}"]`).focus({preventScroll:true})};
/* el simulador abre en la carrera del plan */
D.addEventListener('click',ev=>{if(!P||!ev.target.closest('a[href^="../#"]'))return;const x=lee('prasyCaces')||{};x.k=P.k;pon('prasyCaces',x)});
$('#ics').onclick=()=>{const c=f=>f.replace(/-/g,''),x=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Plan//ES'];for(const y of P.t)if(!y.ok&&y.f>=hoy())x.push('BEGIN:VEVENT',`UID:prasy-plan-${y.f}@prasy`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART;VALUE=DATE:${c(y.f)}`,`DTEND;VALUE=DATE:${c(iso(mas(de(y.f),1)))}`,`SUMMARY:CACES: ${nom(y).replace(/,/g,'\\,')}`,`DESCRIPTION:${que(y).replace(/,/g,'\\,')}`,'END:VEVENT');
 x.push('END:VCALENDAR');const a=D.createElement('a');a.href=URL.createObjectURL(new Blob([x.join('\r\n')],{type:'text/calendar'}));a.download='Plan CACES.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
$('#impP').onclick=()=>window.print();
PL.alCambiar(pinta);pinta();addEventListener('pageshow',ev=>{if(ev.persisted)pinta()});
})();
