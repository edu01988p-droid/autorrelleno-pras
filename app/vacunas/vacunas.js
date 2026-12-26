/* Prasy · vacunas por edad: qué le toca, qué se le pasó y cuándo es la próxima. Esquema 2026 del MSP (app/controles/esquema.js). No guarda nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),PL=PrasyPlan,{VAC_NINO,VAC_EMB}=Esquema;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},largo=s=>{const d=de(s);return`${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}`},pl=(n,u,v)=>`${n} ${n===1?u:v}`;
/* sumar meses sin saltarse el fin de mes: 31 de agosto más 6 es 28 de febrero */
const masM=(s,n)=>{const d=de(s),x=new Date(d.getFullYear(),d.getMonth()+n,1,12),u=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(d.getDate(),u));return iso(x)};
/* tope en meses cumplidos: desde ese día ya no se aplica. Las de campaña van aparte */
const TOPE=[[/^BCG/,12],[/^Hepatitis B · dosis neonatal/,0],[/^Rotavirus · 1/,4],[/^Rotavirus · 2/,8],[/^Neumococo conjugada · 3/,12]];
const DOS=VAC_NINO.flatMap(g=>g.v.map((v,i)=>({k:g.m+'-'+i,m:g.m,e:g.e,t:v.replace(' · ',', ').replace(/ \((primeras 24 h|máximo).*$/,''),c:/campaña|anual/.test(v),d:(v.match(/\((.*)\)/)||[])[1]||'',x:(TOPE.find(a=>a[0].test(v))||[])[1]??null})));
function mira(nac,hoy,puestas){const r={hoy:[],tar:[],no:[],ya:[],pro:[],cam:[]};
 for(const v of DOS){const f=masM(nac,v.m);if(puestas.has(v.k)){r.ya.push({...v,f});continue}if(v.c){if(hoy>=f&&hoy<masM(nac,60))r.cam.push({...v,f});continue}
  if(hoy<f){r.pro.push({...v,f});continue}const fin=v.x===0?iso(new Date(+de(nac)+864e5)):v.x?masM(nac,v.x):null;if(fin&&(v.x===0?hoy>fin:hoy>=fin)){r.no.push({...v,f});continue}
  (hoy<masM(nac,v.m+1)?r.hoy:r.tar).push({...v,f,fin})}
 /* de cada campaña basta la última */
 const u={};for(const v of r.cam)u[v.t.slice(0,6)]=v;r.cam=Object.values(u);return r}
globalThis.PrasyVacunas={mira,masM,DOS};
const hoy=()=>iso(new Date());let P=new Set(),R=null,nac='';
const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'),edad=()=>{let m=0;while(masM(nac,m+1)<=hoy())m++;return m<24?pl(m,'mes','meses'):pl(Math.floor(m/12),'año','años')};
const fila=(v,s)=>`<li><label><input type="checkbox" data-k="${v.k}"${P.has(v.k)?' checked':''}><span><b>${e(v.t)}</b>${s(v)}</span></label></li>`;
function pinta(){const c=$('#res');if(!nac){c.hidden=true;return}c.hidden=false;R=mira(nac,hoy(),P);const B=(t,cl,l,s,p)=>l.length?`<section class="${cl}"><h2>${t}</h2>${p?`<p>${p}</p>`:''}<ul>${l.map(v=>fila(v,s)).join('')}</ul></section>`:'';
 const px=R.pro[0],g=px?R.pro.filter(v=>v.m===px.m):[];
 c.innerHTML=`<p class="eda">Tiene ${edad()}. Marca las que ya están en su carné.</p>`+
 (R.hoy.length||R.tar.length?'':'<section class="bien"><h2>Está al día</h2></section>')+
 B('Le toca ahora','toca',R.hoy,v=>`Desde el ${largo(v.f)}${v.fin?`. Se puede hasta antes del ${largo(v.fin)}`:''}`)+
 B('Atrasadas','tarde',R.tar,v=>`Le tocaba el ${largo(v.f)}${v.fin?`. Se puede hasta antes del ${largo(v.fin)}`:''}`,'Si son dosis seguidas de la misma vacuna, revisa el intervalo mínimo en el manual del Ministerio.')+
 (px?`<section class="prox"><h2>Próxima cita: ${largo(px.f)}</h2><ul>${g.map(v=>`<li>${e(v.t)}</li>`).join('')}</ul></section>`:'')+
 B('En campaña','camp',R.cam,()=>'Cuando haya campaña')+B('Ya pasó la edad','paso',R.no,v=>v.x===0?'Era en las primeras 24 horas. Márcala si la tiene':'Ya no se aplica a esta edad. Márcala si la tiene')+B('Ya las tiene','ya',R.ya,()=>'')+
 (R.pro.length>g.length?`<details><summary>Todo lo que sigue</summary><ul>${R.pro.slice(g.length).map(v=>`<li>${largo(v.f)}: ${e(v.t)}</li>`).join('')}</ul></details>`:'');
 $('#saca').hidden=false}
$('#nac').oninput=()=>{const v=$('#nac').value,m=$('#mV');m.textContent='';P=new Set();nac='';if(v){if(v>hoy())m.textContent='Esa fecha todavía no llega.';else if(v<masM(hoy(),-216))m.textContent='Es para menores de 18 años.';else nac=v}$('#saca').hidden=!nac;pinta()};
$('#res').onchange=ev=>{const k=ev.target.dataset.k;if(!k)return;ev.target.checked?P.add(k):P.delete(k);pinta();$(`[data-k="${k}"]`)?.focus({preventScroll:true})};
$('#todas').onclick=()=>{if(!nac)return;for(const v of DOS)if(masM(nac,v.m+1)<=hoy()&&!v.c)P.add(v.k);pinta()};
const di=t=>{$('#mV').textContent=t};
const frase=()=>{const a=[...R.tar,...R.hoy],px=R.pro[0];return[a.length?`Hoy le toca: ${a.map(v=>v.t).join('; ')}.`:'Está al día con sus vacunas.',px?`Próxima cita: ${largo(px.f)} (${R.pro.filter(v=>v.m===px.m).map(v=>v.t).join('; ')}).`:'','Lleva siempre el carné.'].filter(Boolean).join('\n')};
$('#cop').onclick=async()=>{try{await navigator.clipboard.writeText(frase());di('Copiado. Pégalo en WhatsApp.')}catch{di('El navegador no dejó copiar.')}};
$('#ics').onclick=()=>{const g=new Map();for(const v of R.pro)(g.get(v.f)||g.set(v.f,[]).get(v.f)).push(v.t);if(!g.size)return di('Ya no quedan citas por anotar.');const s=t=>t.replace(/[\\;,]/g,'\\$&'),l=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Vacunas//ES'];
 for(const[f,t]of g){const n=iso(new Date(+de(f)+864e5));l.push('BEGIN:VEVENT',`UID:vac-${f}-${Date.now()}@prasy`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART;VALUE=DATE:${f.replace(/-/g,'')}`,`DTEND;VALUE=DATE:${n.replace(/-/g,'')}`,'SUMMARY:Cita de vacunas',`DESCRIPTION:${s(t.join(', '))}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Cita de vacunas','TRIGGER:-P1D','END:VALARM','END:VEVENT')}
 l.push('END:VCALENDAR');const a=D.createElement('a');a.href=URL.createObjectURL(new Blob([l.join('\r\n')],{type:'text/calendar'}));a.download='Vacunas.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);di('Descargado. Ábrelo y el calendario avisa un día antes.')};
$('#imp').onclick=()=>{$('#informe').innerHTML=`<h1>Vacunas que le tocan</h1><p>Nombre: ______________________________ &nbsp; Nacimiento: ${largo(nac)}</p><table class="l2"><thead><tr><th>Cuándo</th><th>Vacuna</th><th>Fecha puesta</th></tr></thead><tbody>${[...R.tar,...R.hoy].map(v=>`<tr><td>Ahora</td><td>${e(v.t)}</td><td></td></tr>`).join('')}${R.pro.map(v=>`<tr><td>${largo(v.f)}</td><td>${e(v.t)}</td><td></td></tr>`).join('')}</tbody></table><p>No reemplaza el carné oficial.</p>`;const t=D.title;D.title='Vacunas que le tocan';window.print();D.title=t;$('#informe').innerHTML=''};
/* embarazo */
$('#sem').oninput=()=>{const v=$('#sem').value,s=parseInt(v,10),c=$('#emb');if(!v){c.innerHTML='';return}if(!(s>=1&&s<=42)){c.innerHTML='<li>Escribe de 1 a 42 semanas.</li>';return}c.innerHTML=VAC_EMB.map(x=>{const a=s>=x.desde&&(!x.hasta||s<=x.hasta),p=x.hasta&&s>x.hasta;return`<li class="${a?'si':''}"><b>${e(x.t)}</b>${a?e(x.d):p?'Ya pasó la semana '+x.hasta:'Desde la semana '+x.desde}</li>`}).join('')};
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
