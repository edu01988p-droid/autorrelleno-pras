/* Prasy · guías rápidas. El peso solo se usa aquí y no se guarda. */
(()=>{
const $=s=>document.querySelector(s),A=[...document.querySelectorAll('.gui article')],L=[...document.querySelectorAll('#cual a')],B=document.body,ancho=matchMedia('(min-width:901px)'),PL=PrasyPlan;let W=null;
function abre(foco){const k=location.hash.slice(1),e=A.find(x=>x.id===k);B.classList.toggle('sinf',!e&&!ancho.matches);const a=e||A.find(x=>x.id==='dengue'),libre=PL.tema('guias',a.id),h=a.querySelector('h2');W?.remove();W=null;if(!libre){W=PL.muro('guias',h.firstChild.textContent);a.after(W)}
 for(const x of A)x.hidden=x!==a||!libre;for(const l of L)l.hash==='#'+a.id&&(e||ancho.matches)?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current');
 document.title=(e?h.firstChild.textContent+' · ':'')+'Guías rápidas · Prasy';if(foco){scrollTo(0,0);if(e)(W||a).querySelector('h2').focus({preventScroll:true})}}
L.forEach(l=>l.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(l.hash!==location.hash)history.pushState(null,'',l.hash);abre(true)});
$('#volver').onclick=()=>{history.pushState(null,'','./');abre(true)};ancho.addEventListener('change',()=>abre());
addEventListener('popstate',()=>abre(true));addEventListener('hashchange',()=>abre(true));abre();PL.marca('guias',L,l=>l.hash.slice(1));let era=PL.activo();PL.alCambiar(a=>{if(a!==era){era=a;abre()}});

/* busca en el título y dentro de cada guía */
const lim=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),T=new Map(A.map(a=>[a.id,lim(a.textContent)]));
$('#bus').oninput=()=>{const q=lim($('#bus').value).split(/\s+/).filter(Boolean);let n=0;for(const l of L){const t=T.get(l.hash.slice(1))+' '+lim(l.textContent),s=q.every(x=>t.includes(x));l.hidden=!s;n+=s}
 for(const d of document.querySelectorAll('#cual div'))d.hidden=![...d.querySelectorAll('a')].some(a=>!a.hidden);$('#nada').hidden=!!n};

/* líquidos del dengue */
const n=x=>x.toLocaleString('es-EC',{maximumFractionDigits:x<20?1:0}),r=(kg,a,b)=>`${n(kg*a)} a ${n(kg*b)} ml por hora`;
function calcula(){const v=$('#kg').value.trim().replace(',','.'),kg=Number(v),ad=$('input[name=ed]:checked').value==='a',o=$('#dg'),p=(t,c)=>{const e=document.createElement('p');e.textContent=t;if(c)e.className=c;return e};
 if(!v)return o.replaceChildren(p('Escribe el peso para ver las cantidades.','vacio'));
 if(!(kg>=2&&kg<=250))return o.replaceChildren(p('Revisa el peso: debe estar entre 2 y 250 kilos.','mal'));
 const hs=kg<=10?kg*100:kg<=20?1000+(kg-10)*50:1500+(kg-20)*20;
 const F=[['Acetaminofén por dosis',ad?'500 mg cada 6 horas':`${n(Math.min(500,kg*10))} mg cada 6 horas`],
  ['B1 si no bebe',ad?r(kg,2,4):`${n(hs/24)} ml por hora (Holliday-Segar)`],
  ['B2, cada carga',`${n(kg*10)} ml en 1 hora, hasta 3 veces`],['B2, si mejora',`${r(kg,5,7)}, luego ${r(kg,3,5)}, luego ${r(kg,2,4)}`],
  ['C, cada bolo',`${n(kg*20)} ml en 15 a 30 minutos, hasta 3 veces`],['C, si mejora',`${n(kg*10)} ml por hora, luego ${r(kg,5,7)}`]];
 const d=document.createElement('dl');for(const[a,b]of F){const x=document.createElement('div'),t=document.createElement('dt'),y=document.createElement('dd');t.textContent=a;y.textContent=b;x.append(t,y);d.append(x)}
 o.replaceChildren(d,p('Con Ringer o solución salina al 0,9 %. Reevalúa después de cada carga. En embarazo, adulto mayor u otra enfermedad, y en obesidad, individualiza el volumen.','nota'))}
$('#kg').oninput=calcula;document.querySelectorAll('input[name=ed]').forEach(x=>x.onchange=calcula);

/* se guarda sola para usarla sin internet */
const s=$('#sin');if('serviceWorker'in navigator&&isSecureContext)(async()=>{try{await navigator.serviceWorker.register('sw.js');const g=await navigator.serviceWorker.ready;
 if(!navigator.onLine){s.textContent='Estás sin internet. Ves la copia guardada.';return}
 const ok=await new Promise(f=>{const c=new MessageChannel();c.port1.onmessage=e=>f(e.data);setTimeout(()=>f(false),30000);g.active.postMessage('guardar',[c.port2])});if(ok)s.textContent='Guardada en este equipo. Ya la puedes abrir sin internet.'}catch{}})();
})();
