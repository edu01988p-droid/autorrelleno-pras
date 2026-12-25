/* Prasy · portada de la app: instalar, guardar para usar sin internet y accesos con lo tuyo. No envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),H=D.documentElement,U=navigator.userAgent;
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const pl=(n,u,v)=>`${n} ${n===1?u:v}`;
/* un «sí» solo si es seguro: los navegadores de TikTok, Instagram y Facebook no dejan instalar */
const DENTRO=/Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|trill_/i.test(U),IOS=/iPhone|iPad|iPod/.test(U)||(/Macintosh/.test(U)&&navigator.maxTouchPoints>1),ANDROID=/Android/.test(U);
H.classList.add(DENTRO?'es-dentro':IOS?'es-ios':ANDROID?'es-android':'es-pc');

/* ---------- los días de rural ---------- */
const fecha=s=>{const[a,m,d]=String(s).split('-').map(Number);return new Date(a,m-1,d,12)},entre=(a,b)=>Math.round((b-a)/864e5);
function dias(){const E=leer('prasyRural',null),v=/^\d{4}-\d\d-\d\d$/;if(!E||!v.test(E.i)||!v.test(E.f)){H.classList.remove('cuenta');return}
 const h=new Date();h.setHours(12,0,0,0);const i=fecha(E.i),f=fecha(E.f),T=entre(i,f)+1,n=entre(i,h)+1,falta=T-n;H.classList.add('cuenta');
 const[a,b,c]=n<1?[1-n,1-n===1?'día para empezar tu rural':'días para empezar tu rural','']:n>T?[T,'días de rural. Lo lograste.','']:[n,n===1?'día de rural':'días de rural',falta?`Te ${falta===1?'falta':'faltan'} ${pl(falta,'día','días')}`:'Hoy es tu último día'];
 $('#dn').textContent=a;$('#du').textContent=b;$('#df').textContent=c}
dias();

/* ---------- lo tuyo en cada herramienta ---------- */
const pz=leer('mapaPlazas',[]);if(Array.isArray(pz)&&pz.length&&Array.isArray(pz[0])){const a=$('#tu');a.hidden=false;a.textContent=pz.length>1?`Tus ${pz.length} plazas guardadas`:'Tu plaza: '+pz[0][1];a.href=pz.length>1?'../mapa/#mirural':'../mapa/#p='+encodeURIComponent(pz[0][0])}
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const ac=leer('prasyActividades',[]);if(Array.isArray(ac)){const h=new Date(),m=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0'),n=ac.filter(x=>String(x?.f).startsWith(m)).length;if(n)$('#ta').textContent=`${n} en ${MES[h.getMonth()]}`}
const vis=leer('prasyFamilias',[]);if(Array.isArray(vis)&&vis.length){const s=vis.filter(x=>/^\d{4}-/.test(x?.p)).sort((a,b)=>a.p<b.p?-1:1)[0];if(s){const f=fecha(s.p);$('#tv').textContent=`Próxima: ${String(s.c).slice(0,24)}, ${f.getDate()} de ${MES[f.getMonth()]}`}}
new IntersectionObserver((l,o)=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ve');o.disconnect()}}),{threshold:.5}).observe($('.caces'));

/* ---------- guardar para usar sin internet: cada carpeta tiene su propio obrero ---------- */
const PUEDE='serviceWorker'in navigator&&'caches'in window&&isSecureContext,PARTES={mapa:'../mapa/',app:'./',guias:'../guias/'};
const esta=async d=>!!await caches.match(new URL(d,location.href).href).catch(()=>null);
const pinta=(k,c,t)=>{const li=$(`[data-e=${k}]`);li.className=c;li.lastElementChild.textContent=t};
async function obrero(d){const r=await navigator.serviceWorker.register(d+'sw.js',{scope:d}),n=r.installing||r.waiting;
 if(n&&n.state!=='activated')await new Promise(f=>{const t=setTimeout(f,12000);n.addEventListener('statechange',()=>{if(n.state==='activated'||n.state==='redundant'){clearTimeout(t);f()}})});
 if(!r.active)throw 0;return r.active}
const pide=w=>new Promise(f=>{const c=new MessageChannel(),t=setTimeout(()=>f(false),120000);c.port1.onmessage=e=>{clearTimeout(t);f(e.data===true)};w.postMessage('guardar',[c.port2])});
let hay={};
async function mira(){if(!PUEDE)return;for(const k in PARTES){hay[k]=await esta(PARTES[k]);pinta(k,hay[k]?'bien':'',hay[k]?'Guardado':'Falta guardar')}
 const falta=Object.keys(PARTES).filter(k=>!hay[k]).length;$('#todo').textContent=falta?'Guardar todo':'Volver a guardar';$('#todo').classList.toggle('suave',!falta);
 D.querySelectorAll('.t[data-h]').forEach(t=>{const h=t.dataset.h;t.classList.toggle('falta',h==='caces'||!hay[h==='visita'?'app':h])})}
let ocupado=false;
$('#todo').onclick=async()=>{const m=$('#mSin'),b=$('#todo');if(ocupado)return;if(!navigator.onLine){m.className='msg mal';m.textContent='Ahora no tienes internet. Prueba cuando tengas señal.';return}
 ocupado=true;b.disabled=true;b.textContent='Guardando…';m.className='msg';m.textContent='No cierres esta pantalla. Tarda menos de un minuto.';let mal=0;
 for(const k in PARTES)pinta(k,'va','Guardando…');
 await Promise.all(Object.keys(PARTES).map(async k=>{let ok=false;try{ok=await pide(await obrero(PARTES[k]))}catch{}if(ok&&k==='mapa')poner('mapaSin',Date.now());if(!ok)mal++;pinta(k,ok?'bien':'',ok?'Guardado':'No se pudo')}));
 try{navigator.storage?.persist?.()}catch{}
 ocupado=false;b.disabled=false;await mira();if(mal){m.className='msg mal';m.textContent='Se cortó la señal. Toca «Guardar todo» para seguir.';b.textContent='Guardar todo';b.classList.remove('suave')}else{m.className='msg bien';m.textContent='Listo. Ya puedes abrirla sin internet.'}};
if(PUEDE)mira();else{$('#todo').hidden=true;$('#mSin').textContent='Este navegador no permite guardar. Abre la página en Chrome o Safari.'}
/* la app se deja lista sola: pesa poco. El mapa y las guías, solo si los pides */
if(PUEDE)addEventListener('load',()=>obrero('./').catch(()=>{}));
const red=()=>H.classList.toggle('sinred',!navigator.onLine);addEventListener('online',red);addEventListener('offline',red);red();
D.addEventListener('click',e=>{const t=e.target.closest('.t.falta');if(t&&!navigator.onLine){e.preventDefault();const m=$('#mSin');m.className='msg mal';m.textContent='Eso no está guardado y ahora no tienes internet.';$('#sinr').scrollIntoView({block:'center'})}});

/* ---------- instalar ---------- */
let P=null;const lista=()=>{$('#inst2').hidden=!P};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();P=e;lista()});
async function instala(){if(!P){$('#instala').scrollIntoView({behavior:H.classList.contains('quieto')?'auto':'smooth',block:'start'});return}
 const p=P;P=null;p.prompt();const r=await p.userChoice.catch(()=>null);if(r?.outcome!=='accepted'){$('#mIns').className='msg';$('#mIns').textContent='Cuando quieras, la instalas desde el menú de tu navegador.'}lista()}
$('#inst').onclick=instala;$('#inst2').onclick=instala;
addEventListener('appinstalled',()=>{P=null;lista();$('#inst').hidden=true;const m=$('#mIns');m.className='msg bien';m.textContent='Instalada. Búscala en tu pantalla de inicio.'});
if(!IOS&&!ANDROID&&!DENTRO)$('#inst').textContent='Cómo instalarla';

/* ---------- mandarse el enlace para abrirlo en la computadora ---------- */
const RAIZ=new URL('../',location.href).href,en=$('#envia');if(IOS||ANDROID)en.hidden=false;
en.onclick=async()=>{const m=$('#mPc');try{if(navigator.share){await navigator.share({title:'Prasy',text:'Prasy llena el PRAS por ti. Ábrelo en Chrome, en la computadora:',url:RAIZ});return}await navigator.clipboard.writeText(RAIZ);m.textContent='Enlace copiado. Pégalo en un chat contigo.'}catch(e){if(e.name!=='AbortError')m.textContent=RAIZ}};
/* si vuelves a la app después de medianoche, el número ya cambió */
D.addEventListener('visibilitychange',()=>{if(!D.hidden)dias()});
})();
