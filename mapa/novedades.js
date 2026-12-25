'use strict';
/* ---------- novedades de las plazas guardadas: se comparan con la última visita, en este aparato ---------- */
let NOV=[];
const huella=c=>({p:[...D.contactos.filter(x=>x.cod===c.cod&&ok(x)&&!x.mio).map(x=>x.id)],r:de('resenas',c.cod).filter(x=>!x.mio).map(x=>x.id),q:de('cuentan',c.cod).filter(x=>!x.mio).map(x=>x.id),g:G.has(c.cod)&&!G.get(c.cod).mio?[G.get(c.cod).id]:[]});
const TXN={p:['1 contacto nuevo','contactos nuevos'],r:['1 reseña nueva','reseñas nuevas'],q:['1 consejo nuevo de alguien que estuvo','consejos nuevos de quienes estuvieron'],g:['Ya tiene grupo de WhatsApp','']};
function novedades(){if(base!=='ok')return;const v=mem.leer('mapaVisto',{}),o={};
  for(const k of P.fav){const c=POR.get(k);if(!c)continue;const h=huella(c);if(!v[k]){o[k]=h;continue}o[k]=v[k];
    const t=Object.keys(TXN).map(a=>{const s=h[a].filter(i=>!(v[k][a]||[]).includes(i)).length;return s?s===1||a==='g'?TXN[a][0]:s+' '+TXN[a][1]:''}).filter(Boolean),i=NOV.findIndex(x=>x.cod===k);if(t.length)i<0?NOV.push({cod:k,t}):NOV[i].t=t}
  NOV=NOV.filter(x=>P.fav.includes(x.cod));mem.poner('mapaVisto',o)}
const nuevas=()=>NOV.filter(x=>!x.visto).length;
function cNovedades(){if(!NOV.length)return P.fav.length&&base==='ok'?'<p class="cuenta">Sin novedades desde tu última visita. Cuando alguien escriba sobre tu plaza guardada, lo verás aquí.</p>':'';
  return `<h2 class="rot">Novedades</h2><div class="nove">${NOV.map(x=>`<button data-ir="${e(x.cod)}"><b>${e(POR.get(x.cod).nom)}</b><span>${x.t.join(' · ')}</span></button>`).join('')}</div>`}
/* al abrir «Mi rural» se da por visto; la lista sigue ahí hasta cerrar la página */
function vistas(){if(base!=='ok')return;const v={};for(const k of P.fav){const c=POR.get(k);if(c)v[k]=huella(c)}mem.poner('mapaVisto',v);NOV.forEach(x=>x.visto=1);contar()}
