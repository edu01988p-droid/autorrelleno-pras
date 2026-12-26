/* Prasy · botiquín: qué hay, qué falta y qué está por caducar. Todo queda en este aparato. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),K='prasyBotiquin',PL=PrasyPlan,GRATIS=PL.REPARTO.botiquin.tope,MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const e=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),lim=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),pl=(n,u,v)=>`${n} ${n===1?u:v}`;
let L=[];try{const x=JSON.parse(localStorage.getItem(K)||'[]');if(Array.isArray(x))L=x.filter(y=>y&&y.id&&y.n)}catch{}
let ver='todo',ed=null,ult=null;const di=(t,des)=>{$('#msg').textContent=t;$('#vuelve').hidden=!des};
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(L));return true}catch{di('Este navegador no deja guardar. Abre la página en Chrome o Safari.');return false}};
/* sirve hasta el último día del mes de caducidad. 0: más de 12 meses, 1: de 6 a 12, 2: menos de 6, 3: caducado, 9: sin fecha */
const meses=v=>{const m=/^(\d{4})-(\d\d)$/.exec(v||'');if(!m)return null;const h=new Date();return(+m[1]-h.getFullYear())*12+ +m[2]-1-h.getMonth()},est=x=>{const m=meses(x.v);return m==null?9:m<0?3:m<6?2:m<12?1:0},falta=x=>Math.max(0,(+x.m||0)-(est(x)===3?0:+x.c||0));
const cuando=x=>{const m=meses(x.v);return m==null?['Sin fecha','']:[`${MES[+x.v.slice(5)-1]} ${x.v.slice(0,4)}`,m<0?'Caducado: sepáralo':m===0?'Caduca este mes':`${m===1?'Falta':'Faltan'} ${pl(m,'mes','meses')}`]};
const FI={todo:['En tu lista',()=>true],ven:['Caducados',x=>est(x)===3&&+x.c>0],pro:['Caducan en menos de 6 meses',x=>est(x)===2&&+x.c>0],med:['Caducan entre 6 y 12 meses',x=>est(x)===1&&+x.c>0],fal:['Por pedir',x=>falta(x)>0]};
const orden=l=>[...l].sort((a,b)=>(meses(a.v)??1e4)-(meses(b.v)??1e4)||a.n.localeCompare(b.n,'es'));
function pinta(){$('#fil').innerHTML=Object.entries(FI).map(([k,[t,f]])=>{const n=L.filter(f).length;return`<button type="button" class="${k}${n?' si':''}" data-k="${k}" aria-pressed="${k===ver}"><b>${n}</b>${t}</button>`}).join('');
 const q=lim($('#bus').value).split(/\s+/).filter(Boolean),l=orden(L.filter(FI[ver][1]).filter(x=>{const t=lim(`${x.n} ${x.p} ${x.u} ${x.l}`);return q.every(w=>t.includes(w))}));
 $('#lista').innerHTML=l.length?l.map(x=>{const[a,b]=cuando(x),f=falta(x);return`<li class="e${est(x)}" data-id="${e(x.id)}"><i aria-hidden="true"></i><button type="button" class="nom"><strong>${e(x.n)}</strong><span>${[x.p,x.l&&'Lote '+x.l,x.u].filter(Boolean).map(e).join(' · ')||'Toca para completar'}</span></button><p class="ve"><b>${a}</b>${b}</p><div class="can-c"><button type="button" data-s="-1" aria-label="Quitar uno de ${e(x.n)}">−</button><b>${+x.c||0}</b><button type="button" data-s="1" aria-label="Sumar uno a ${e(x.n)}">+</button>${f?`<small>Pedir ${f}</small>`:''}</div></li>`}).join(''):`<li class="nada">${L.length?'Nada en esta lista.':'Agrega lo primero que tengas en la vitrina. Con la fecha de caducidad, la lista se ordena sola.'}</li>`;
 $('#cupo').textContent=PL.activo()?'':`Gratis puedes llevar ${GRATIS} productos. Tienes ${L.length}.`;for(const s of['#imprime','#excel'])$(s).disabled=!L.length;$('#pide').disabled=!L.some(falta)}
$('#fil').onclick=ev=>{const b=ev.target.closest('[data-k]');if(!b)return;ver=b.dataset.k;pinta();$(`#fil [data-k=${ver}]`).focus({preventScroll:true})};$('#bus').oninput=pinta;
const dB=$('#dBot');dB.querySelector('.cerrar').onclick=()=>dB.close();dB.addEventListener('click',ev=>{if(ev.target===dB)dB.close()});
const C={n:'#bN',p:'#bP',c:'#bC',m:'#bM',v:'#bV',l:'#bL',u:'#bU'};
function abre(x){if(!x&&!PL.activo()&&L.length>=GRATIS)return PL.abre('botiquin');ed=x||null;$('#tBot').textContent=x?'Corregir producto':'Agregar producto';for(const k in C)$(C[k]).value=x?.[k]??'';$('#mBot').textContent='';$('#quita').hidden=!x;dB.showModal()}
$('#nuevo').onclick=()=>abre();
$('#lista').onclick=ev=>{const li=ev.target.closest('[data-id]'),x=li&&L.find(y=>y.id===li.dataset.id);if(!x)return;const s=ev.target.closest('[data-s]');if(s){x.c=Math.max(0,Math.min(99999,(+x.c||0)+ +s.dataset.s));guarda();pinta();$(`[data-id="${CSS.escape(x.id)}"] [data-s="${s.dataset.s}"]`)?.focus({preventScroll:true})}else if(ev.target.closest('.nom'))abre(x)};
$('#fBot').onsubmit=ev=>{ev.preventDefault();const o={};for(const k in C)o[k]=$(C[k]).value.trim();const m=$('#mBot');if(!o.n){m.textContent='Escribe el nombre.';return}
 /* donde no hay selector de mes se puede escribir 03/2027 */
 if(o.v){const a=/^(\d{1,2})[/-](\d{4})$/.exec(o.v);if(a)o.v=`${a[2]}-${a[1].padStart(2,'0')}`;if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(o.v)){m.textContent='Escribe la caducidad como 03/2027.';return}}
 for(const k of['c','m']){const n=parseInt(o[k],10);o[k]=n>0?Math.min(n,99999):0}
 if(ed)Object.assign(ed,o);else L.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...o});if(!guarda())return;dB.close();di(ed?'Corregido.':'Agregado.');pinta()};
$('#quita').onclick=()=>{ult=ed;L=L.filter(x=>x!==ed);guarda();dB.close();di('Borrado.',true);pinta()};$('#vuelve').onclick=()=>{if(ult)L.push(ult);ult=null;guarda();di('Recuperado.');pinta()};
$('#pide').onclick=async()=>{const l=L.filter(falta).sort((a,b)=>a.n.localeCompare(b.n,'es'));try{await navigator.clipboard.writeText(['Pedido para el botiquín',...l.map(x=>`${x.n}${x.p?' '+x.p:''}: ${falta(x)}`)].join('\n'));di('Pedido copiado. Pégalo en WhatsApp o en un correo.')}catch{di('El navegador no dejó copiar.')}};
const hoy=()=>new Date().toLocaleDateString('es-EC');
$('#excel').onclick=()=>{const n=a=>Object.assign(a,{negrita:1}),a=D.createElement('a');a.href=URL.createObjectURL(PrasyExcel.crear([{nombre:'Inventario',anchos:[34,28,10,10,14,14,22,10],filas:[[`Botiquín al ${hoy()}`],n(['Producto','Presentación','Hay','Mínimo','Caduca','Lote','Dónde está','Pedir']),...orden(L).map(x=>[x.n,x.p||'',+x.c||0,+x.m||'',cuando(x)[0],x.l||'',x.u||'',falta(x)||''])]}]));a.download='Botiquin.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);di('Excel descargado.')};
$('#imprime').onclick=()=>{const l=orden(L);$('#informe').innerHTML=`<h1>Inventario del botiquín</h1><p>Fecha: ${hoy()}</p><table class="l2"><thead><tr><th>Producto</th><th>Presentación</th><th>Hay</th><th>Mínimo</th><th>Caduca</th><th>Lote</th><th>Dónde está</th><th>Pedir</th></tr></thead><tbody>${l.map(x=>`<tr><td>${e(x.n)}</td><td>${e(x.p)}</td><td>${+x.c||0}</td><td>${+x.m||''}</td><td>${cuando(x)[0]}${est(x)===3?' (caducado)':''}</td><td>${e(x.l)}</td><td>${e(x.u)}</td><td>${falta(x)||''}</td></tr>`).join('')}</tbody></table><div class="f"><p>Firma del responsable</p><p>Firma de quien revisa</p></div>`;const t=D.title;D.title='Inventario del botiquín';window.print();D.title=t;$('#informe').innerHTML=''};
PL.alCambiar(pinta);pinta();addEventListener('pageshow',ev=>{if(ev.persisted)pinta()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
