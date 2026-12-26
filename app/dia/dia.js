/* Prasy · Tu día: junta lo que ya anotaste en las otras herramientas. Solo lee este aparato y no envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),PL=PrasyPlan;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const e=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),pl=(n,u,v)=>`${n} ${n===1?u:v}`,dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},mas=(s,n)=>{const d=de(s);d.setDate(d.getDate()+n);return iso(d)},hoy=()=>iso(new Date()),esF=s=>/^\d{4}-\d\d-\d\d$/.test(s||''),dias=(a,b)=>Math.round((de(b)-de(a))/864e5);
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},lst=x=>Array.isArray(x)?x.filter(y=>y&&typeof y==='object'):[],di=t=>{$('#msg').textContent=t};
const TU={g24:['Guardia de 24 horas',0],dia:['Turno de día',0],noc:['Turno de noche',12],jor:['Jornada de 8 horas',0],lla:['De llamada',0],lib:['Libre',null]};
const AG={charla:'Charla educativa',visita:'Visita domiciliaria',escuela:'Escuela o colegio',comunidad:'Reunión con la comunidad',club:'Club o grupo de apoyo',vacuna:'Jornada de vacunación',casos:'Búsqueda de casos',minga:'Minga o feria de salud',equipo:'Reunión del equipo',turno:'Turno o guardia',informe:'Entrega de informe',curso:'Capacitación',otra:'Otra actividad'};
/* cada cosa: f fecha, h hora, k color, t título, x detalle, u adónde lleva */
function junta(){const o=[],h=hoy();
 const g=lee('prasyGuardias',{}),H0=/^\d\d:\d\d$/.test(g?.h)?g.h:'08:00';for(const f in g?.d||{}){const T=TU[g.d[f]];if(!esF(f)||!T)continue;const hh=T[1]==null?'':`${dos((+H0.slice(0,2)+T[1])%24)}:${H0.slice(3)}`;o.push({f,h:hh,k:g.d[f]==='lib'?'lib':'gua',t:T[0],x:hh?`Entras a las ${hh}`:'Descansa',u:'../guardias/'})}
 for(const x of lst(lee('prasyCampo',{})?.ag))if(esF(x.f)&&!x.ok)o.push({f:x.f,h:/^\d\d:\d\d$/.test(x.h)?x.h:'',k:'cam',t:x.d||AG[x.t]||'Salida de campo',x:[AG[x.t],x.l].filter(Boolean).join(' · ')||'Agenda de campo',u:'../campo/#agenda'});
 const ya=new Set(o.filter(x=>x.k==='cam').map(x=>x.f+x.t));
 for(const x of lst(lee('prasyFamilias',[])))if(esF(x.p)&&!ya.has(x.p+'Familia '+x.c))o.push({f:x.p,h:'',k:'cam',t:'Familia '+(x.c||'sin código'),x:'Visita de seguimiento',u:'../visita/'});
 const G={emb:'Embarazada',nin:'Niño o niña',cro:'Crónico',otr:'Seguimiento'};for(const x of lst(lee('prasySigue',[])))if(esF(x.p)&&x.c)o.push({f:x.p,h:'',k:'con',t:x.c,x:[G[x.t],x.s].filter(Boolean).join(' · '),u:'../seguimiento/',late:1});
 const P=lee('prasyPlanE',null);for(const x of lst(P?.t))if(esF(x.f)&&!x.ok)o.push({f:x.f,h:'',k:'est',t:({sim:'Simulacro completo',tar:'Tarjetas de repaso',fallos:'Repasa lo que fallaste'})[x.t]||`Practica ${pl(+x.q||10,'pregunta','preguntas')}`,x:'Plan para el CACES',u:'../../caces/plan/',late:1});
 if(esF(P?.f))o.push({f:P.f,h:'',k:'est',t:'Examen del CACES',x:'Tu plan termina hoy',u:'../../caces/plan/'});
 for(const x of lst(lee('prasyBotiquin',[]))){if(!/^\d{4}-\d\d$/.test(x.v||'')||!(+x.c>0))continue;const[a,m]=x.v.split('-').map(Number);o.push({f:iso(new Date(a,m,0,12)),h:'',k:'bot',t:x.n,x:'Caduca este día',u:'../botiquin/',late:1})}
 return o.sort((a,b)=>(a.f+(a.h||'99'))<(b.f+(b.h||'99'))?-1:1).map(x=>({...x,pas:x.f<h}))}
let ver=hoy(),T=[];const abierto=f=>PL.activo()||f===hoy();
const rot=f=>{const n=dias(hoy(),f);return n===0?'Hoy':n===1?'Mañana':DS[de(f).getDay()].replace(/^./,c=>c.toUpperCase())},larga=f=>{const d=de(f);return`${DS[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`};
const fila=x=>`<li class="k-${x.k}"><a href="${x.u}"><time>${x.h||''}</time><i aria-hidden="true"></i><span><b>${e(x.t)}</b>${e(x.x)}${x.pas?`. Hace ${pl(-dias(hoy(),x.f),'día','días')}`:''}</span></a></li>`;
/* el sol recorre el arco según la hora */
function sol(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),dia=m>=360&&m<1080,p=dia?(m-360)/720:((m+1440-1080)%1440)/720,a=Math.PI*(1-p),x=300+252*Math.cos(a),y=196-158*Math.sin(a);$('#sol').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);$('#cielo').classList.toggle('noche',!dia);$('#hora').textContent=`${dos(n.getHours())}:${dos(n.getMinutes())}`}
function pinta(){T=junta();const h=hoy(),d=Array.from({length:7},(_,i)=>mas(h,i));if(!d.includes(ver))ver=h;
 const q=(()=>{try{return localStorage.getItem('prasyQuien')||''}catch{return''}})(),n=T.filter(x=>x.f===h&&x.k!=='lib').length,hr=new Date().getHours();
 $('#sal').textContent=(hr>4&&hr<12?'Buenos días':hr>4&&hr<19?'Buenas tardes':'Buenas noches')+(q?', '+String(q).slice(0,40):'');$('#cuan').textContent=n?`Hoy tienes ${pl(n,'cosa','cosas')}`:'Hoy no tienes nada anotado';
 $('#sem').innerHTML=d.map(f=>{const l=T.filter(x=>x.f===f),c=abierto(f);return`<button type="button" data-f="${f}" aria-pressed="${f===ver}"${c?'':' class="cer"'}><span>${f===h?'Hoy':DS[de(f).getDay()].slice(0,3).replace(/^./,c=>c.toUpperCase())}</span><b>${+f.slice(8)}</b><em aria-hidden="true">${l.slice(0,4).map(x=>`<i class="k-${x.k}"></i>`).join('')}</em><small class="solo">${c?pl(l.length,'cosa','cosas'):'Premium'}</small></button>`}).join('');
 const l=T.filter(x=>x.f===ver);$('#tD').textContent=larga(ver);$('#lista').innerHTML=l.length?l.map(fila).join(''):`<li class="nada">Nada anotado para ${ver===h?'hoy':'este día'}.</li>`;
 const a=T.filter(x=>x.pas&&x.late).slice(-60).reverse();$('#atr').hidden=!a.length;$('#nA').textContent=a.length;$('#lA').innerHTML=a.map(fila).join('');
 $('#vacio').hidden=!!T.length;$('#cupo').textContent=PL.activo()?'':'Gratis ves tu día de hoy. Con Premium ves la semana completa.'}
$('#sem').onclick=ev=>{const b=ev.target.closest('[data-f]');if(!b)return;if(!abierto(b.dataset.f))return PL.abre('dia');ver=b.dataset.f;pinta();$(`#sem [data-f="${ver}"]`).focus({preventScroll:true})};
const sem=()=>{const h=hoy(),f=mas(h,6);return T.filter(x=>x.f>=h&&x.f<=f)};
$('#cal').onclick=()=>{const l=sem().filter(x=>x.k!=='lib');if(!l.length)return di('No hay nada que pasar esta semana.');const E=t=>String(t).replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,' '),n=s=>s.replace(/-/g,''),sello=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 const pli=s=>{const o=[];let r='',b=0;for(const c of s){const k=new TextEncoder().encode(c).length;if(b+k>73){o.push(r);r=' ';b=1}r+=c;b+=k}o.push(r);return o.join('\r\n')};
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Tu dia//ES',...l.flatMap((x,i)=>['BEGIN:VEVENT',`UID:${x.f}-${i}-${x.k}@prasyec.com`,`DTSTAMP:${sello}`,...(x.h?[`DTSTART:${n(x.f)}T${x.h.replace(':','')}00`,'DURATION:PT1H']:[`DTSTART;VALUE=DATE:${n(x.f)}`]),`SUMMARY:${E(x.t)}`,`DESCRIPTION:${E(x.x)}`,'END:VEVENT']),'END:VCALENDAR'].map(pli).join('\r\n')+'\r\n';
 baja(new Blob([t],{type:'text/calendar'}),'Mi semana.ics');di('Abre el archivo para pasarlo a tu calendario.')};
const baja=(b,n)=>{const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
$('#imprime').onclick=()=>{const l=sem();$('#informe').innerHTML=`<h1>Mi semana</h1><p>Del ${larga(hoy())} al ${larga(mas(hoy(),6))}</p><table class="l2"><thead><tr><th>Día</th><th>Hora</th><th>Qué</th><th>Detalle</th><th>Hecho</th></tr></thead><tbody>${l.map(x=>`<tr><td>${larga(x.f)}</td><td>${x.h}</td><td>${e(x.t)}</td><td>${e(x.x)}</td><td></td></tr>`).join('')||'<tr><td colspan="5">Nada anotado</td></tr>'}</tbody></table>`;const t=D.title;D.title='Mi semana';window.print();D.title=t;$('#informe').innerHTML=''};

/* ---------- copia de tus datos: un archivo que haces y abres tú. Es gratis: lo que anotaste es tuyo ---------- */
const NO=new Set(['prasyPrem','prasyUsos','prasyMudanza','prasyV','prasyMov']),VALE=k=>(/^prasy[A-Z]\w{0,40}$/.test(k)&&!NO.has(k))||k==='mapaPlazas'||k==='calcFav';
$('#guardaC').onclick=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(VALE(k))d[k]=localStorage.getItem(k)}if(!Object.keys(d).length){$('#msgC').textContent='Todavía no hay nada que copiar.';return}baja(new Blob([JSON.stringify({prasy:1,fecha:new Date().toISOString(),datos:d})],{type:'application/json'}),`Copia de Prasy ${hoy()}.json`);$('#msgC').textContent='Copia descargada. Pásala a tu otro aparato y ábrela en esta misma página.'};
let listo=null;const dC=$('#dC');$('#abreC').onclick=()=>$('#arch').click();
$('#arch').onchange=async ev=>{const a=ev.target.files[0];ev.target.value='';if(!a)return;$('#msgC').textContent='';try{if(a.size>2e7)throw 0;const x=JSON.parse(await a.text());if(x?.prasy!==1||!x.datos||typeof x.datos!=='object')throw 0;const d=Object.entries(x.datos).filter(([k,v])=>VALE(k)&&typeof v==='string'&&!/<\s*[a-z!/]/i.test(v));if(!d.length)throw 0;listo=d;const f=new Date(x.fecha);$('#tC').textContent=isNaN(f)?'¿Usar esta copia?':`¿Usar la copia del ${f.getDate()} de ${MES[f.getMonth()]}?`;dC.showModal()}catch{$('#msgC').textContent='Ese archivo no es una copia de Prasy.'}};
dC.onclick=ev=>{if(ev.target===dC)dC.close()};$('#noC').onclick=()=>dC.close();
$('#siC').onclick=()=>{const antes=listo.map(([k])=>[k,localStorage.getItem(k)]);try{for(const[k,v]of listo)localStorage.setItem(k,v);$('#msgC').textContent='Listo. Tus datos ya están en este aparato.'}catch{for(const[k,v]of antes)try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}$('#msgC').textContent='No hay espacio en este navegador. Todo quedó como estaba.'}dC.close();pinta()};
PL.alCambiar(pinta);pinta();sol();setInterval(sol,3e4);D.addEventListener('visibilitychange',()=>{if(!D.hidden){pinta();sol()}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
