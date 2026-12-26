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
function pinta(){const c=$('#res');if(!nac){R=null;c.hidden=true;mapa();detalle();return}c.hidden=false;R=mira(nac,hoy(),P);const B=(t,cl,l,s,p)=>l.length?`<section class="${cl}"><h2>${t}</h2>${p?`<p>${p}</p>`:''}<ul>${l.map(v=>fila(v,s)).join('')}</ul></section>`:'';
 const px=R.pro[0],g=px?R.pro.filter(v=>v.m===px.m):[];
 c.innerHTML=`<p class="eda">Tiene ${edad()}. Marca las que ya están en su carné.</p>`+
 (R.hoy.length||R.tar.length?'':'<section class="bien"><h2>Está al día</h2></section>')+
 B('Le toca ahora','toca',R.hoy,v=>`Desde el ${largo(v.f)}${v.fin?`. Se puede hasta antes del ${largo(v.fin)}`:''}`)+
 B('Atrasadas','tarde',R.tar,v=>`Le tocaba el ${largo(v.f)}${v.fin?`. Se puede hasta antes del ${largo(v.fin)}`:''}`,'Si son dosis seguidas de la misma vacuna, revisa el intervalo mínimo en el manual del Ministerio.')+
 (px?`<section class="prox"><h2>Próxima cita: ${largo(px.f)}</h2><ul>${g.map(v=>`<li>${e(v.t)}</li>`).join('')}</ul></section>`:'')+
 B('En campaña','camp',R.cam,()=>'Cuando haya campaña')+B('Ya pasó la edad','paso',R.no,v=>v.x===0?'Era en las primeras 24 horas. Márcala si la tiene':'Ya no se aplica a esta edad. Márcala si la tiene')+B('Ya las tiene','ya',R.ya,()=>'')+
 (R.pro.length>g.length?`<details><summary>Todo lo que sigue</summary><ul>${R.pro.slice(g.length).map(v=>`<li>${largo(v.f)}: ${e(v.t)}</li>`).join('')}</ul></details>`:'');
 $('#saca').hidden=false;mapa();detalle()}
$('#nac').oninput=()=>{const v=$('#nac').value,m=$('#mV');m.textContent='';P=new Set();nac='';if(v){if(v>hoy())m.textContent='Esa fecha todavía no llega.';else if(v<masM(hoy(),-216))m.textContent='Es para menores de 18 años.';else nac=v}$('#saca').hidden=!nac;if(nac){const r=mira(nac,hoy(),P);sel=(r.hoy[0]||r.tar[0]||r.pro[0]||DOS[0]).k}pinta()};
$('#res').onchange=ev=>{const k=ev.target.dataset.k;if(!k)return;ev.target.checked?P.add(k):P.delete(k);pinta();$(`[data-k="${k}"]`)?.focus({preventScroll:true})};
$('#todas').onclick=()=>{if(!nac)return;for(const v of DOS)if(masM(nac,v.m+1)<=hoy()&&!v.c)P.add(v.k);pinta()};
const di=t=>{$('#mV').textContent=t};
const frase=()=>{const a=[...R.tar,...R.hoy],px=R.pro[0];return[a.length?`Hoy le toca: ${a.map(v=>v.t).join('; ')}.`:'Está al día con sus vacunas.',px?`Próxima cita: ${largo(px.f)} (${R.pro.filter(v=>v.m===px.m).map(v=>v.t).join('; ')}).`:'','Lleva siempre el carné.'].filter(Boolean).join('\n')};
$('#cop').onclick=async()=>{try{await navigator.clipboard.writeText(frase());di('Copiado. Pégalo en WhatsApp.')}catch{di('El navegador no dejó copiar.')}};
$('#ics').onclick=()=>{const g=new Map();for(const v of R.pro)(g.get(v.f)||g.set(v.f,[]).get(v.f)).push(v.t);if(!g.size)return di('Ya no quedan citas por anotar.');const s=t=>t.replace(/[\\;,]/g,'\\$&'),l=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Vacunas//ES'];
 for(const[f,t]of g){const n=iso(new Date(+de(f)+864e5));l.push('BEGIN:VEVENT',`UID:vac-${f}-${Date.now()}@prasy`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART;VALUE=DATE:${f.replace(/-/g,'')}`,`DTEND;VALUE=DATE:${n.replace(/-/g,'')}`,'SUMMARY:Cita de vacunas',`DESCRIPTION:${s(t.join(', '))}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Cita de vacunas','TRIGGER:-P1D','END:VALARM','END:VEVENT')}
 l.push('END:VCALENDAR');const a=D.createElement('a');a.href=URL.createObjectURL(new Blob([l.join('\r\n')],{type:'text/calendar'}));a.download='Vacunas.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);di('Descargado. Ábrelo y el calendario avisa un día antes.')};
$('#imp').onclick=()=>{$('#informe').innerHTML=`<h1>Vacunas que le tocan</h1><p>Nombre: ______________________________ &nbsp; Nacimiento: ${largo(nac)}</p><table class="l2"><thead><tr><th>Cuándo</th><th>Vacuna</th><th>Fecha puesta</th></tr></thead><tbody>${[...R.tar,...R.hoy].map(v=>`<tr><td>Ahora</td><td>${e(v.t)}</td><td></td></tr>`).join('')}${R.pro.map(v=>`<tr><td>${largo(v.f)}</td><td>${e(v.t)}</td><td></td></tr>`).join('')}</tbody></table><p>No reemplaza el carné oficial.</p>`;const t=D.title;D.title='Vacunas que le tocan';window.print();D.title=t;$('#informe').innerHTML=''};
/* el mapa: una fila por vacuna y una columna por edad. En el celular se agrupa por edad */
const FAM=[],CUI={'BCG':'Las formas graves de tuberculosis en niños pequeños.','Hepatitis B':'La hepatitis B que se pasa de la madre al nacer.','Hexavalente celular':'Difteria, tétanos, tos ferina, polio, hepatitis B y Haemophilus influenzae tipo b.','Neumococo conjugada':'Neumonía, meningitis y otitis por neumococo.','Rotavirus':'La diarrea grave que deshidrata a los bebés.','bOPV oral':'Poliomielitis, que deja parálisis.','Influenza estacional':'La gripe grave y sus neumonías.','COVID-19':'Las formas graves de COVID-19.','SRP':'Sarampión, rubéola y paperas.','Fiebre amarilla':'Fiebre amarilla, que transmite un mosquito.','Varicela':'Varicela y sus complicaciones.','DPT':'Difteria, tos ferina y tétanos.','VPH':'Cáncer de cuello uterino y otros por este virus.','dT':'Difteria y tétanos.'},
 CORT={'Hexavalente celular':'Hexavalente','Neumococo conjugada':'Neumococo','bOPV oral':'Polio oral','Influenza estacional':'Influenza'},EST={hoy:'Le toca ahora',tar:'Atrasada',ya:'Ya la tiene',no:'Ya pasó la edad',cam:'En campaña',pro:'Todavía no'};
const crudo={};VAC_NINO.forEach(g=>g.v.forEach((v,i)=>{const n=v.split(' · ')[0].replace(/ \(.*/,'');crudo[g.m+'-'+i]=[n,v.split(' · ')[1].replace(/ \(.*/,'')];if(!FAM.includes(n))FAM.push(n)}));
const corto=s=>/refuerzo/.test(s)?'R'+s[0]:/^\d\.ª/.test(s)?s.slice(0,3):/anual/.test(s)?'Año':'1';let sel=DOS[2].k;
const donde=k=>R&&Object.keys(EST).find(e=>R[e].some(v=>v.k===k))||(R?'pro':'');
const el=(t,c,x)=>{const n=D.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
function mapa(){const M=$('#mapa'),foco=D.activeElement?.dataset?.d;M.style.setProperty('--n',VAC_NINO.length);M.replaceChildren();FAM.forEach((n,i)=>{const r=el('span','mv-n',CORT[n]||n);r.style.setProperty('--f',i+2);M.append(r)});
 let q=0;VAC_NINO.forEach((g,c)=>{const s=el('section','mv-e'),h=el('h3','',g.e);s.style.setProperty('--c',c+2);if(R){const m=masM(nac,g.m),z=VAC_NINO[c+1];if(hoy()>=m&&(!z||hoy()<masM(nac,z.m)))s.classList.add('aqui')}s.append(h);
  g.v.forEach((v,i)=>{const k=g.m+'-'+i,[n,d]=crudo[k],b=el('button','mv-d '+donde(k));b.type='button';b.dataset.d=k;b.style.setProperty('--f',FAM.indexOf(n)+2);b.style.setProperty('--i',q++);b.setAttribute('aria-pressed',k===sel);b.setAttribute('aria-label',`${CORT[n]||n}, ${d}, ${g.e}${R?': '+EST[donde(k)].toLowerCase():''}`);b.append(el('b','',corto(d)),el('span','',CORT[n]||n));b.onclick=()=>{sel=k;mapa();detalle()};s.append(b)});M.append(s)});
 if(foco)M.querySelector(`[data-d="${foco}"]`)?.focus({preventScroll:true})}
function detalle(){const v=DOS.find(x=>x.k===sel),[n,d]=crudo[sel],c=$('#det'),e0=donde(sel);c.replaceChildren(el('h2','',CORT[n]||n),el('p','mv-s',`${d.charAt(0).toUpperCase()+d.slice(1)}. ${v.e}.`));const p=el('p','','Cuida de: ');p.lastChild.remove();p.append(el('b','','De qué cuida'),CUI[n]||'');c.append(p);
 if(v.d){const w=el('p');w.append(el('b','','Ten en cuenta'),v.d.charAt(0).toUpperCase()+v.d.slice(1)+'.');c.append(w)}
 if(R){const w=el('p');w.append(el('b','',EST[e0]),e0==='ya'?'Marcada en el carné.':e0==='cam'?'Cuando haya campaña.':(e0==='hoy'?'Desde el ':hoy()<masM(nac,v.m)?'Le toca el ':'Le tocaba el ')+largo(masM(nac,v.m))+'.');c.append(w);const b=el('button','btn',P.has(sel)?'Quitar la marca':'Ya la tiene');b.type='button';b.onclick=()=>{P.has(sel)?P.delete(sel):P.add(sel);pinta();c.querySelector('.btn').focus({preventScroll:true})};c.append(b)}}
/* embarazo: cada vacuna es una barra sobre las 40 semanas */
function emb(){const v=$('#sem').value,s=parseInt(v,10),ok=s>=1&&s<=42,c=$('#emb'),W=42;c.replaceChildren();if(v&&!ok)c.append(el('p','msg','Escribe de 1 a 42 semanas.'));const g=el('div','me-g');for(const x of VAC_EMB){const a=ok&&s>=x.desde&&(!x.hasta||s<=x.hasta),p=ok&&x.hasta&&s>x.hasta,f=el('div','me-f'+(a?' si':p?' no':'')),b=el('div','me-b'),i=el('i');i.style.left=x.desde/W*100+'%';i.style.width=((x.hasta||W)-x.desde)/W*100+'%';b.append(i);const tx=el('div');tx.append(el('b','',x.t),el('small','',ok?a?'Le toca ahora. '+x.d+'.':p?'Ya pasó la semana '+x.hasta+'.':'Desde la semana '+x.desde+'.':x.hasta?`Semanas ${x.desde} a ${x.hasta}`:x.desde?'Desde la semana '+x.desde:'En cualquier momento'));f.append(tx,b);g.append(f)}
 const r=el('div','me-r');for(const n of[0,10,20,30,40]){const z=el('span','',n?n+'':'Semana');z.style.left=n/W*100+'%';r.append(z)}if(ok){const m=el('i','me-m');m.style.setProperty('--x',s/W);g.append(m)}g.append(r);c.append(g)}
$('#sem').oninput=emb;emb();mapa();detalle();
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
