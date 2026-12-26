/* Prasy · registro de actividades del mes: anotar, ver cuánto falta para la meta e imprimir el informe. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),A=globalThis.PrasyActividades,{pic,e}=globalThis.HojaPapel,T=A.TIPOS,NOM=Object.fromEntries(T.map(t=>[t[0],t[1]]));
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},pl=(n,u,v)=>`${n} ${n===1?u:v}`;
const txt=k=>{try{return localStorage.getItem(k)||''}catch{return''}},ponT=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const hoy=()=>iso(new Date());let mes=hoy().slice(0,7),dia='',ed=null;
const nomMes=m=>`${MES[+m.slice(5)-1]} de ${m.slice(0,4)}`,corre=(m,n)=>{const d=new Date(+m.slice(0,4),+m.slice(5)-1+n,1,12);return iso(d).slice(0,7)};
const delMes=()=>A.lista().filter(x=>x.f.startsWith(mes)),gente=l=>l.reduce((a,x)=>a+(+x.n||0),0);
function pinta(){const l=delMes(),M=A.metas(),con=T.filter(t=>+M[t[0]]>0);
 $('#mes').textContent=nomMes(mes);$('#sig').disabled=mes>=corre(hoy().slice(0,7),1);
 const p=gente(l),faltan=con.map(t=>Math.max(0,M[t[0]]-l.filter(x=>x.t===t[0]).length)).reduce((a,b)=>a+b,0);
 $('#suma').textContent=!l.length?'Todavía no anotas nada este mes.':`${pl(l.length,'actividad','actividades')}${p?` con ${pl(p,'persona','personas')}`:''}.${con.length?faltan?` Te ${faltan===1?'falta':'faltan'} ${faltan} para tus metas.`:' Cumpliste todas tus metas.':''}`;
 $('#tipos').innerHTML=T.map(([k,n,i])=>{const c=l.filter(x=>x.t===k).length,m=+M[k]||0;return`<button type="button" data-t="${k}" class="${m&&c>=m?'lista':''}">${pic(i)}<span>${n}</span><b>${m?`${c} de ${m}`:c||'Anotar'}</b>${m?`<i style="--v:${Math.min(1,c/m).toFixed(3)}"></i>`:''}</button>`}).join('');
 const n0=(new Date(+mes.slice(0,4),+mes.slice(5)-1,1,12).getDay()+6)%7,N=new Date(+mes.slice(0,4),+mes.slice(5),0).getDate();if(!dia.startsWith(mes))dia='';
 $('#dias').innerHTML='<i></i>'.repeat(n0)+Array.from({length:N},(_,i)=>{const f=`${mes}-${dos(i+1)}`,c=l.filter(x=>x.f===f).length;return`<button type="button" data-d="${f}" class="${c?'hay':''}${f===hoy()?' hoy':''}" aria-pressed="${f===dia}" aria-label="${DS[de(f).getDay()]} ${i+1}: ${c?pl(c,'actividad','actividades'):'sin actividades'}">${i+1}${c>1?`<em>${c}</em>`:''}</button>`}).join('');
 const v=dia?l.filter(x=>x.f===dia):l;$('#tLista').textContent=dia?`${DS[de(dia).getDay()]} ${+dia.slice(8)}`:'Todo el mes';$('#todas').hidden=!dia;
 $('#lista').innerHTML=v.length?v.map(x=>`<li><button type="button" data-id="${e(x.id)}"><time datetime="${x.f}"><b>${+x.f.slice(8)}</b>${DS[de(x.f).getDay()].slice(0,3)}</time><span><strong>${NOM[x.t]}</strong>${[x.d,x.l].filter(Boolean).map(e).join('. ')||'Toca para agregar el detalle'}</span><em>${x.n?pl(x.n,'persona','personas'):''}</em></button></li>`).join(''):`<li class="nada">${dia?'Ese día no tiene actividades.':'Toca una actividad para anotar la primera.'}</li>`;
 for(const b of['#imprime','#excel','#copia'])$(b).disabled=!l.length;PrasyCampoDib.pueblo($('#tipos'),l.length)}
/* anotar o corregir */
const dA=$('#dAct'),dM=$('#dMetas'),dI=$('#dImp');for(const d of[dA,dM,dI]){d.querySelector('.cerrar').onclick=()=>d.close();d.addEventListener('click',ev=>{if(ev.target===d)d.close()})}
$('#aTipo').innerHTML=T.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
const PISTA={charla:'Lavado de manos',visita:'Control de puerperio',escuela:'Salud bucal en cuarto de básica',comunidad:'Comité local de salud',club:'Adultos mayores',vacuna:'Refuerzo contra la influenza',casos:'Tos de más de 15 días',minga:'Eliminar criaderos de mosquitos',equipo:'Sala situacional',otra:'¿Qué hiciste?'};
const pista=()=>{$('#aDet').placeholder=PISTA[$('#aTipo').value]};$('#aTipo').onchange=pista;
function abre(x){ed=x.id?x:null;$('#tAct').textContent=ed?'Corregir actividad':'Anotar actividad';$('#aTipo').value=x.t;$('#aFecha').value=x.f||dia||(mes===hoy().slice(0,7)?hoy():`${mes}-01`);$('#aNum').value=x.n||'';$('#aLugar').value=x.l||'';$('#aDet').value=x.d||'';$('#mAct').textContent='';$('#aQuita').hidden=!ed;pista();dA.showModal()}
$('#tipos').onclick=ev=>{const b=ev.target.closest('[data-t]');if(b)abre({t:b.dataset.t})};
$('#lista').onclick=ev=>{const b=ev.target.closest('[data-id]'),x=b&&A.lista().find(y=>y.id===b.dataset.id);if(x)abre(x)};
$('#fAct').onsubmit=ev=>{ev.preventDefault();const f=$('#aFecha').value,m=$('#mAct');if(!/^\d{4}-\d\d-\d\d$/.test(f)){m.textContent='Pon la fecha.';return}if(f>hoy()){m.textContent='Esa fecha todavía no llega. Aquí van las actividades ya hechas.';return}
 const n=parseInt($('#aNum').value,10);if(!A.guarda({id:ed?.id,t:$('#aTipo').value,f,n:n>0?Math.min(n,9999):null,l:$('#aLugar').value.trim(),d:$('#aDet').value.trim()})){m.textContent='Este navegador no deja guardar. Abre la página en Chrome o Safari.';return}
 mes=f.slice(0,7);if(dia&&dia!==f)dia='';dA.close();di(ed?'Corregida.':'Anotada.');pinta()};
let ult=null;const di=(t,deshacer)=>{const m=$('#msg');m.textContent=t;$('#vuelve').hidden=!deshacer};
$('#aQuita').onclick=()=>{ult=ed;A.quita(ed.id);dA.close();di('Borrada.',true);pinta()};$('#vuelve').onclick=()=>{if(ult)A.guarda(ult);ult=null;di('Recuperada.');pinta()};
/* mes y día */
$('#ant').onclick=()=>{mes=corre(mes,-1);dia='';pinta()};$('#sig').onclick=()=>{mes=corre(mes,1);dia='';pinta()};
$('#dias').onclick=ev=>{const b=ev.target.closest('[data-d]');if(!b)return;const f=b.dataset.d;dia=dia===f?'':f;pinta();D.querySelector(`[data-d="${f}"]`).focus({preventScroll:true})};$('#todas').onclick=()=>{dia='';pinta()};
/* metas */
$('#metas').onclick=()=>{const M=A.metas();$('#lMetas').innerHTML=T.map(([k,n,i])=>`<label>${pic(i)}<span>${n}</span><input type="number" inputmode="numeric" min="0" max="999" data-m="${k}" value="${+M[k]||''}" placeholder="0" aria-label="Meta de ${n.toLowerCase()}"></label>`).join('');dM.showModal()};
$('#fMetas').onsubmit=ev=>{ev.preventDefault();const M={};D.querySelectorAll('[data-m]').forEach(i=>{const n=parseInt(i.value,10);if(n>0)M[i.dataset.m]=Math.min(n,999)});A.ponMetas(M);dM.close();pinta()};
/* sacar el informe */
const orden=()=>delMes().sort((a,b)=>a.f<b.f?-1:a.f>b.f?1:0);
const resumen=l=>{const M=A.metas();return T.map(([k,n])=>{const x=l.filter(y=>y.t===k),m=+M[k]||0;return{n,c:x.length,m,p:gente(x)}}).filter(x=>x.c||x.m)};
$('#imprime').onclick=()=>{$('#iCentro').value=txt('prasyCentro');$('#iQuien').value=txt('prasyQuien');dI.showModal()};
$('#fImp').onsubmit=ev=>{ev.preventDefault();const c=$('#iCentro').value.trim(),q=$('#iQuien').value.trim(),l=orden(),r=resumen(l);ponT('prasyCentro',c);ponT('prasyQuien',q);const hm=r.some(x=>x.m);
 $('#informe').innerHTML=`<h1>Informe mensual de actividades</h1><div class="d"><p><b>Mes:</b><span>${nomMes(mes)}</span></p><p><b>Centro de salud:</b><span>${e(c)}</span></p><p class="todo"><b>Responsable:</b><span>${e(q)}</span></p></div>
 <table class="r"><thead><tr><th>Actividad</th><th>Hechas</th>${hm?'<th>Meta</th><th>Cumplimiento</th>':''}<th>Personas</th></tr></thead><tbody>${r.map(x=>`<tr><td>${x.n}</td><td>${x.c}</td>${hm?`<td>${x.m||''}</td><td>${x.m?Math.round(x.c*100/x.m)+' %':''}</td>`:''}<td>${x.p||''}</td></tr>`).join('')}<tr class="t"><td>Total</td><td>${l.length}</td>${hm?'<td></td><td></td>':''}<td>${gente(l)||''}</td></tr></tbody></table>
 <h2>Detalle</h2><table class="l"><colgroup><col style="width:15mm"><col style="width:44mm"><col><col style="width:42mm"><col style="width:21mm"></colgroup><thead><tr><th>Fecha</th><th>Actividad</th><th>Tema o detalle</th><th>Lugar</th><th>Personas</th></tr></thead><tbody>${l.map(x=>`<tr><td>${+x.f.slice(8)}/${+x.f.slice(5,7)}</td><td>${NOM[x.t]}</td><td>${e(x.d)}</td><td>${e(x.l)}</td><td>${x.n||''}</td></tr>`).join('')}</tbody></table><div class="f"><p>Firma y sello del responsable</p><p>Firma de quien recibe</p></div>`;
 dI.close();const t=D.title;D.title=`Actividades de ${nomMes(mes)}`;window.print();D.title=t;$('#informe').innerHTML=''};
$('#excel').onclick=()=>{const l=orden(),neg=a=>Object.assign(a,{negrita:1}),b=globalThis.PrasyExcel.crear([{nombre:'Resumen',anchos:[34,12,12,16,12],filas:[[`Actividades de ${nomMes(mes)}`],neg(['Actividad','Hechas','Meta','Cumplimiento','Personas']),...resumen(l).map(x=>[x.n,x.c,x.m||'',x.m?Math.round(x.c*100/x.m)+' %':'',x.p||'']),neg(['Total',l.length,'','',gente(l)])]},{nombre:'Detalle',anchos:[14,30,46,30,12],filas:[['Fecha','Actividad','Tema o detalle','Lugar','Personas'],...l.map(x=>[x.f.split('-').reverse().join('/'),NOM[x.t],x.d||'',x.l||'',x.n||''])]}]);
 const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download=`Actividades de ${nomMes(mes)}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);di('Excel descargado.')};
$('#copia').onclick=async()=>{const l=orden(),t=[`Actividades de ${nomMes(mes)}`,...resumen(l).map(x=>`${x.n}: ${x.c}${x.m?` de ${x.m}`:''}${x.p?`, ${pl(x.p,'persona','personas')}`:''}`),'',...l.map(x=>`${+x.f.slice(8)}/${+x.f.slice(5,7)} ${NOM[x.t]}${x.d?': '+x.d:''}${x.l?` (${x.l})`:''}${x.n?`, ${pl(x.n,'persona','personas')}`:''}`)].join('\n');try{await navigator.clipboard.writeText(t);di('Copiado. Pégalo donde quieras.')}catch{di('No se pudo copiar. Usa el Excel o imprime.')}};
pinta();addEventListener('storage',pinta);addEventListener('pageshow',ev=>{if(ev.persisted)pinta()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
