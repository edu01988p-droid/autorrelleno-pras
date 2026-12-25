/* Prasy · primer mes de rural. Lo marcado y los teléfonos quedan solo en este aparato */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],LL='prasyMes';
const TEL=[['of','Oficina técnica'],['ho','Hospital que recibe'],['tr','Ambulancia o carro'],['ru','Rural vecino'],['li','Líder del pueblo']];
const MAL=['Oxígeno con manómetro','Ambú de adulto','Ambú de niño','Mascarillas','Cánulas orales','Aspirador','Catéteres y equipos de suero','Solución salina','Adrenalina','Glucosa hipertónica','Diazepam o midazolam','Sulfato de magnesio','Oxitocina en refrigeración','Salbutamol','Glucómetro con tiras','Tensiómetro','Linterna con pilas'];
const e=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let E={h:[],t:{},m:[]};try{const g=JSON.parse(localStorage.getItem(LL)||'null');if(g){E.h=Array.isArray(g.h)?g.h:[];E.t=g.t&&typeof g.t==='object'?g.t:{};E.m=Array.isArray(g.m)?g.m:[]}}catch{}
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(E))}catch{}};
const ET=$$('.cam button').map(b=>b.dataset.e),K=k=>$$(`#e-${k} .que input`);
/* si ya puso su fecha en «Mi rural», abre en la etapa que le toca */
const hoyE=()=>{try{const r=JSON.parse(localStorage.getItem('prasyRural')||'null');if(!r?.i)return null;const[a,m,d]=r.i.split('-').map(Number),h=new Date();h.setHours(12,0,0,0);const n=Math.round((h-new Date(a,m-1,d,12))/864e5);return n<0?['antes',-n]:n===0?['dia1',0]:n<7?['sem1',n+1]:n<21?['sem23',n+1]:['mes',n+1]}catch{return null}};
let act='antes';
function pinta(){let tot=0;for(const k of ET){const l=K(k),n=l.filter(x=>x.checked).length,b=$('#t-'+k);tot+=n;b.querySelector('small').textContent=`${n} de ${l.length}`;b.classList.toggle('hecha',n===l.length)}
 $('#cam1').style.clipPath=`inset(-12px ${100-tot*2.5}% -12px 0)`;$('#fn').textContent=tot;$('.fin h3').textContent=(tot===1?'cosa hecha':'cosas hechas')+' de 40';$('#ft').textContent=tot===40?'Todo listo. Ahora cuéntale a quien llega después.':tot>24?'Vas muy bien. Lo que falta puede esperar a mañana.':'No hace falta hacerlo todo. Empieza por lo que te da más tranquilidad.'}
function abre(k,foco){act=k;for(const x of ET){const s=x===k,b=$('#t-'+x);b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;$('#e-'+x).hidden=!s}if(foco)$('#t-'+k).focus({preventScroll:true})}
const ir=(k,f)=>{abre(k,f);try{history.replaceState(null,'','#'+k)}catch{}};
$('.cam ol').onclick=ev=>{const b=ev.target.closest('button');if(b)ir(b.dataset.e)};
$('.cam ol').onkeydown=ev=>{const i=ET.indexOf(act),n=ev.key==='ArrowRight'?i+1:ev.key==='ArrowLeft'?i-1:ev.key==='Home'?0:ev.key==='End'?4:-1;if(ET[n]){ev.preventDefault();ir(ET[n],true)}};
$$('.que input').forEach(i=>{i.checked=E.h.includes(i.dataset.h);i.onchange=()=>{E.h=$$('.que input').filter(x=>x.checked).map(x=>x.dataset.h);guarda();pinta()}});

const copia=async(t,b)=>{let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=D.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';D.body.append(a);a.select();ok=D.execCommand('copy');a.remove();b.focus()}const v=b.textContent;b.textContent=ok?'Copiado':'No se pudo copiar';setTimeout(()=>b.textContent=v,1800)};
const men=$('#men'),wa=()=>$('#wa').href='https://wa.me/?text='+encodeURIComponent(men.value);men.oninput=wa;wa();$('#cop').onclick=ev=>copia(men.value,ev.target);

$('#tel').innerHTML=TEL.map(([k,n])=>`<div><label for="tl-${k}">${n}</label><input id="tl-${k}" data-t="${k}" type="tel" inputmode="tel" maxlength="20" value="${e(E.t[k]||'')}"><a data-ll="${k}" hidden aria-label="Llamar a ${n}">Llamar</a></div>`).join('');
const llama=()=>TEL.forEach(([k])=>{const v=(E.t[k]||'').replace(/[^\d+]/g,''),a=$(`[data-ll="${k}"]`);a.hidden=v.length<3;if(!a.hidden)a.href='tel:'+v});llama();
$('#tel').oninput=ev=>{const k=ev.target.dataset.t;if(k){E.t[k]=ev.target.value.trim();guarda();llama()}};$('#tel').onsubmit=ev=>ev.preventDefault();

$('#mal').innerHTML=MAL.map((n,i)=>`<li><label><input type="checkbox" data-m="${i}"${E.m.includes(n)?' checked':''}><span>${n}</span></label></li>`).join('');
const no=()=>MAL.filter(n=>!E.m.includes(n)),fm=()=>{const l=no();$('#fm').textContent=!E.m.length?'':l.length?'Falta: '+l.join(', ')+'.':'Está completo. Revisa que nada esté caducado.';$('#cm').hidden=!E.m.length||!l.length};fm();
$('#mal').onchange=()=>{E.m=$$('#mal input').filter(x=>x.checked).map(x=>MAL[+x.dataset.m]);guarda();fm()};
$('#cm').onclick=ev=>copia('Falta en el maletín de emergencia:\n'+no().map(x=>'- '+x).join('\n'),ev.target);

const h=location.hash.slice(1),q=hoyE();if(q){const n=q[1];$('#av').textContent=q[0]==='antes'?(n===1?'Mañana empiezas. Marca lo que ya hiciste.':`Faltan ${n} días para que empieces. Marca lo que ya hiciste.`):q[0]==='dia1'?'Hoy es tu primer día. Uno a la vez.':n<=31?`Hoy es tu día ${n}. Marca lo que ya hiciste.`:'Marca lo que ya hiciste. Se guarda en este aparato, sin cuenta.'}
abre(ET.includes(h)?h:q?q[0]:'antes');pinta();addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(ET.includes(k))abre(k)});
})();
