/* Prasy · arma la hoja del paciente. Solo se recuerda el nombre del centro; lo demás vive en la pantalla. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),{T,FORMAS,HORAS}=globalThis.HojaTemas,{papel,texto,ajusta,imagen,pic,e}=globalThis.HojaPapel,quieto=D.documentElement.classList.contains('quieto');
const nueva=()=>({nombre:'',forma:'pastilla',tomas:['','','',''],dias:'',nota:''});
const o={k:'suero',quita:new Set(),centro:'',cita:'',hora:'',extra:'',medicinas:[nueva()]};
const lee=k=>{try{return localStorage.getItem(k)||''}catch{return''}},pon=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const TEMAS=[...T.map(t=>[t.k,t.n,t.i]),['medicinas','Cómo tomar las medicinas','pastillas']];
function pinta(){const p=$('#papel');p.innerHTML=papel(o);const cabe=ajusta(p);aviso(cabe?'':'Es mucho para una sola hoja. Quita alguna frase o medicina.')}
const aviso=t=>$('#aviso').textContent=t;
function elige(k,mueve){o.k=k;o.quita.clear();$('#temas').querySelectorAll('button').forEach(b=>{const si=b.dataset.k===k;b.setAttribute('aria-pressed',si);if(si&&mueve)b.scrollIntoView({inline:'center',block:'nearest',behavior:quieto?'auto':'smooth'})});
 const med=k==='medicinas',t=T.find(x=>x.k===k);$('#medis').hidden=!med;$('#frases').hidden=med;
 if(t){const l=[...t.h.map((x,i)=>['h'+i,x[1]]),...(t.d?[['d',t.d]]:[]),...t.v.map((x,i)=>['v'+i,x[1]])];$('#lista').replaceChildren(...l.map(([id,x])=>{const w=D.createElement('label'),q=D.createElement('input'),s=D.createElement('span');q.type='checkbox';q.checked=true;s.textContent=x;q.onchange=()=>{q.checked?o.quita.delete(id):o.quita.add(id);pinta()};w.append(q,s);return w}))}
 try{history.replaceState(null,'','#'+k)}catch{}pinta()}
$('#temas').innerHTML=TEMAS.map(([k,n,i])=>`<button type="button" data-k="${k}">${pic(i)}<span>${e(n)}</span></button>`).join('');
$('#temas').onclick=ev=>{const b=ev.target.closest('button');if(b)elige(b.dataset.k,true)};
/* medicinas */
function filas(foco){const c=$('#filas');c.innerHTML=o.medicinas.map((m,i)=>`<div class="fila" data-i="${i}"><label class="campo"><span>Medicina</span><input data-c="nombre" maxlength="60" autocomplete="off" value="${e(m.nombre)}"></label><label class="campo"><span>Cómo viene</span><select data-c="forma">${Object.entries(FORMAS).map(([k,f])=>`<option value="${k}"${k===m.forma?' selected':''}>${f[0]}</option>`).join('')}</select></label><div class="tomas">${HORAS.map(([,n],j)=>`<label class="campo"><span>${n}</span><input data-t="${j}" maxlength="6" autocomplete="off" value="${e(m.tomas[j])}"></label>`).join('')}</div><div class="dos"><label class="campo"><span>Indicación</span><input data-c="nota" maxlength="60" autocomplete="off" placeholder="Con comida" value="${e(m.nota)}"></label><label class="campo"><span>Durante</span><input data-c="dias" maxlength="24" autocomplete="off" placeholder="7 días" value="${e(m.dias)}"></label></div>${o.medicinas.length>1?`<button class="quita" type="button" aria-label="Quitar la medicina ${i+1}">Quitar</button>`:''}</div>`).join('');$('#otra').hidden=o.medicinas.length>=6;if(foco!=null)c.children[foco]?.querySelector('input').focus()}
$('#filas').oninput=ev=>{const f=ev.target.closest('.fila'),m=f&&o.medicinas[f.dataset.i];if(!m)return;const{c,t}=ev.target.dataset;if(c)m[c]=ev.target.value;else m.tomas[t]=ev.target.value;pinta()};
$('#filas').onclick=ev=>{const b=ev.target.closest('.quita');if(!b)return;o.medicinas.splice(b.closest('.fila').dataset.i,1);filas();pinta()};
$('#otra').onclick=()=>{o.medicinas.push(nueva());filas(o.medicinas.length-1);pinta()};
for(const k of['cita','hora','extra'])$('#'+k).addEventListener('input',ev=>{o[k]=ev.target.value;pinta()});
$('#centro').value=o.centro=lee('prasyCentro');$('#centro').addEventListener('input',ev=>{o.centro=ev.target.value.trim();pon('prasyCentro',o.centro);pinta()});
$('#cita').min=new Date().toLocaleDateString('en-CA');
/* en la extensión no existe PrasyPlan: allí no se cuenta */
const puede=()=>!globalThis.PrasyPlan||PrasyPlan.gasta('docs','hoja'+JSON.stringify(o));
$('#imprime').onclick=()=>{if(puede())window.print()};
$('#copia').onclick=async()=>{try{await navigator.clipboard.writeText(texto(o));aviso('Copiado. Pégalo en WhatsApp o donde quieras.')}catch{aviso('El navegador no dejó copiar. Prueba con «Enviar como imagen».')}};
let lista=null;
$('#foto').onclick=async ev=>{const b=ev.currentTarget;if(!puede())return;b.disabled=true;aviso('Preparando la imagen…');try{const bl=await imagen($('#papel').innerHTML,'papel.css?v=20261225d','../../fuentes/mona-sans.woff2'),n=(TEMAS.find(x=>x[0]===o.k)[1]).normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-').toLowerCase()+'.png',f=new File([bl],n,{type:'image/png'});lista=bl.size;
 const cel=matchMedia('(pointer:coarse)').matches;if(cel&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});aviso('')}else{const u=URL.createObjectURL(bl),a=D.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),4e3);aviso('La imagen está en tus descargas. Ya la puedes enviar.')}}
 catch(x){aviso(x&&x.name==='AbortError'?'':'Este navegador no pudo crear la imagen. Usa «Copiar como texto» o guarda el PDF.')}b.disabled=false};
filas();const k=location.hash.slice(1);elige(TEMAS.some(x=>x[0]===k)?k:'suero',!!k);
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k!==o.k&&TEMAS.some(x=>x[0]===k))elige(k,true)});
if(D.fonts)D.fonts.ready.then(pinta);
/* la extensión entrega aquí los datos de la atención abierta */
globalThis.HojaUI={o,elige,aviso,pinta,nueva,pon(d){if(d.nombre!=null)o.nombre=d.nombre;if(d.centro&&!o.centro)$('#centro').value=o.centro=d.centro;if(d.medicinas?.length){o.medicinas=d.medicinas.slice(0,6).map(m=>({...nueva(),...m}));filas()}elige(TEMAS.some(x=>x[0]===d.k)?d.k:o.k,true)}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
