/* Prasy · qué es gratis y qué es Premium en la web. Todo el reparto está en REPARTO: para cambiarlo, se cambia aquí y nada más.
   dia: cuántas veces al día es gratis (0 = solo Premium). Lo que no aparece aquí es gratis y sin límite.
   En el HTML: data-prem="membrete" pone el candado a un botón; data-plan="docs" escribe cuánto queda. */
(()=>{'use strict';
const REPARTO={
 caces:{dia:20,t:'Ya respondiste tus 20 preguntas de hoy',x:'Mañana tienes otras 20. Con Premium practicas las que quieras, armas simulacros a tu medida y repites el simulacro completo.',n:['pregunta','preguntas','otras']},
 simulacro:{dia:0,t:'Ya hiciste tu simulacro gratis',x:'El primero de 100 preguntas es gratis. Con Premium haces todos los que quieras, y cada vez salen preguntas distintas.'},
 armar:{dia:0,t:'Armar tu simulacro es Premium',x:'Eliges el tema, cuántas preguntas y si van con reloj. Gratis puedes practicar 20 preguntas al día de cualquier componente.'},
 practicar:{dia:0,t:'Este caso es Premium',x:'Los 4 primeros casos de cada entrenador son gratis. Con Premium se abren los 87.'},
 docs:{dia:5,t:'Ya imprimiste tus 5 documentos de hoy',x:'Mañana tienes otros 5. Con Premium imprimes formularios y fichas familiares sin límite.',n:['documento','documentos','otros']},
 membrete:{dia:0,t:'Imprimir con tu membrete es Premium',x:'Puedes armarlo y ver cómo queda. Con Premium lo imprimes con tu logo, tu firma y tu sello. La receta sin membrete está en Formularios.',p:'Arma tu membrete y mira cómo queda. Para imprimirlo necesitas Premium.'},
 sala:{dia:0,t:'Imprimir la sala situacional es Premium',x:'Puedes llenarla y verla completa en la pantalla. Con Premium la imprimes o la guardas en PDF.',p:'Llenarla y verla es gratis. Imprimirla es Premium.'},
 conteo:{dia:0,t:'El informe del conteo es Premium',x:'Contar y ver tus totales es gratis, y también copiarlos. Con Premium imprimes el mes o lo bajas en Excel.'},
 informe:{dia:0,t:'Descargar el informe es Premium',x:'Ver tus totales, lo que conviene corregir y copiar el texto es gratis. Con Premium lo bajas en Excel o lo imprimes.'},
 excel:{dia:0,t:'El Excel es Premium',x:'Imprimir y copiar es gratis. Con Premium lo bajas en Excel, listo para mandarlo.'}};
const D=document,RAIZ=new URL('./',D.currentScript.src).href,US='prasyUsos';
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const hoy=()=>new Date().toLocaleDateString('en-CA'),oyen=[];
const activo=()=>{const p=leer('prasyPrem',null);return !!p&&!!leer('arWeb',null)&&(p.s===true||new Date(p.h)>new Date())};
const usos=id=>{const u=leer(US,null);return u&&u.d===hoy()&&u.u?u.u[id]||0:0};
const quedan=id=>activo()?Infinity:Math.max(0,REPARTO[id].dia-usos(id));
const suma=(id,n=1)=>{if(activo())return;const u=leer(US,null),m=u&&u.d===hoy()&&u.u||{};m[id]=(m[id]||0)+n;poner(US,{d:hoy(),u:m});pinta()};
/* volver a imprimir lo mismo no gasta otro. La marca vive solo en la página abierta: puede salir de datos de un paciente */
const ya=new Set();
const gasta=(id,marca)=>{if(activo())return true;if(marca&&ya.has(marca))return true;if(!quedan(id)){abre(id);return false}if(marca)ya.add(marca);suma(id);return true};

const LL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
let dl=null,vuelve=null;
function abre(id){const r=REPARTO[id],s=leer('arWeb',null);vuelve=D.activeElement;
 if(!dl){dl=el('dialog','pr-d');dl.setAttribute('aria-labelledby','prT');dl.onclick=e=>{if(e.target===dl)dl.close()};dl.onclose=()=>{vuelve?.isConnected&&vuelve.focus({preventScroll:true})};D.body.append(dl)}
 const c=el('div','pr-c'),i=el('span','pr-i'),h=el('h2','',r.t),b=el('a','pr-b','Ver planes'),n=el('button','pr-n','Ahora no');i.innerHTML=LL;h.id='prT';b.href=RAIZ+'index.html#planes';n.type='button';n.onclick=()=>dl.close();
 c.append(i,h,el('p','',r.x),el('p','pr-p','Desde $5,99 al mes, sin renovación automática. Incluye la extensión sin límites.'),b);
 if(!s){const e=el('p','pr-e','¿Ya tienes Premium? '),a=el('a','','Entra con tu cuenta');a.href=RAIZ+'cuenta.html';e.append(a);c.append(e)}
 c.append(n);dl.replaceChildren(c);if(!dl.open)dl.showModal()}

/* candado en los botones: se ve antes de tocar y se atiende antes que la acción del botón */
D.addEventListener('click',e=>{const b=e.target.closest?.('[data-prem]');if(!b||activo())return;e.preventDefault();e.stopImmediatePropagation();abre(b.dataset.prem)},true);
function pinta(){const a=activo();D.documentElement.classList.toggle('es-premium',a);
 for(const b of D.querySelectorAll('[data-prem]')){const s=b.querySelector(':scope>.pr-s');if(a)s?.remove();else if(!s){const x=el('span','pr-s');x.innerHTML=LL;x.append(el('span','',' Premium'));b.append(x)}}
 for(const p of D.querySelectorAll('[data-plan]')){const r=REPARTO[p.dataset.plan],q=quedan(p.dataset.plan);p.classList.add('pr-l');p.replaceChildren();if(a){p.textContent='Premium activo: sin límite.';continue}
  const v=el('a','','Ver Premium');v.href=RAIZ+'index.html#planes';p.append((r.dia?q?`Gratis: hoy te ${q===1?'queda':'quedan'} ${q} ${r.n[q===1?0:1]}.`:`${r.t}. Mañana tienes ${r.n[2]} ${r.dia}.`:r.p)+' ',v)}
 for(const f of oyen)f(a)}
/* pregunta al servidor si la cuenta tiene Premium; sin internet vale lo último que se supo */
async function revisa(){const s=leer('arWeb',null),g=leer('prasyPrem',null);if(!s){if(g){try{localStorage.removeItem('prasyPrem')}catch{}pinta()}return}
 if(!navigator.onLine||activo()&&Date.now()-(g.v||0)<18e5)return;const K={apikey:'sb_publishable_nANdvYJ9tKUXiJP82235LA_zgfOBOKC','Content-Type':'application/json'},B='https://vvmyvaxudplwkcdzphll.supabase.co';
 try{let t=s.access_token;if(Date.now()/1000>(s.expires_at||0)-60){const r=await fetch(B+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:K,body:JSON.stringify({refresh_token:s.refresh_token})});if(!r.ok)return;const d=await r.json();d.expires_at??=Math.floor(Date.now()/1000)+ +(d.expires_in||3600);poner('arWeb',d);t=d.access_token}
  const r=await fetch(B+'/rest/v1/rpc/estado_cuenta',{method:'POST',headers:{...K,Authorization:'Bearer '+t},body:JSON.stringify({p_dispositivo:'web'})});if(!r.ok)return;const p=await r.json();if(!p)return;
  poner('prasyPrem',{s:!!(p.permanente||p.es_admin),h:p.premium_hasta||0,v:Date.now()});pinta()}catch{}}
globalThis.PrasyPlan={activo,quedan,gasta,suma,abre,pinta,alCambiar:f=>oyen.push(f),REPARTO};
addEventListener('storage',e=>{if(e.key==='arWeb'||e.key==='prasyPrem'){pinta();if(e.key==='arWeb')revisa()}else if(e.key===US)pinta()});
pinta();D.readyState==='loading'?D.addEventListener('DOMContentLoaded',()=>{pinta();revisa()}):revisa();
})();
