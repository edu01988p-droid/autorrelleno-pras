/* Prasy · qué es gratis y qué es Premium en la web. Todo el reparto está en REPARTO: para cambiarlo, se cambia aquí y nada más.
   dia: cuántas veces al día es gratis (0 = solo Premium). Lo que no aparece aquí es gratis y sin límite.
   En el HTML: data-prem="membrete" pone el candado a un botón; data-plan="docs" escribe cuánto queda.
   <html data-papel="aviso"> evita que Ctrl+P imprima lo que tiene límite: sale el aviso. */
(()=>{'use strict';
const REPARTO={
 caces:{dia:0,t:'Practicar sin límite es Premium',x:'Gratis tienes un simulador breve de 20 preguntas al día. Con Premium practicas por tema, repasas con tarjetas y repites lo que fallaste.'},
 breve:{dia:1,t:'Ya hiciste tu simulador breve de hoy',x:'Mañana tienes otro. Con Premium practicas las preguntas que quieras y haces el simulacro completo de 100.',n:['simulador breve','simuladores breves','otro, solo']},
 simulacro:{dia:0,t:'El simulacro completo es Premium',x:'Son 100 preguntas con el tiempo del examen. Gratis tienes un simulador breve de 20 preguntas al día.'},
 armar:{dia:0,t:'Armar tu simulacro es Premium',x:'Eliges el tema, cuántas preguntas y si van con reloj. Gratis tienes un simulador breve de 20 preguntas al día.'},
 fichas:{dia:15,t:'Ya viste tus 15 fichas de hoy',x:'Mañana tienes otras 15, y las que ya viste siguen abiertas. Con Premium repasas todas sin límite.',n:['ficha nueva','fichas nuevas','otras']},
 resumenes:{dia:0,t:'Este resumen es Premium',x:'El primer tema de cada componente es gratis. Con Premium se abren todos, los imprimes y practicas cada tema por separado.'},
 electro:{dia:2,t:'Ya leíste tus 2 electros de hoy',x:'Mañana tienes otros 2. Con Premium lees todos los que necesites y copias la lectura.',n:['electro','electros','otros']},
 plan:{dia:0,tope:3,t:'El plan de estudio completo es Premium',x:'Gratis ves los 3 primeros días. Con Premium ves todos hasta tu examen, los pasas a tu calendario y los imprimes.'},
 practicar:{dia:0,t:'Este caso es Premium',x:'Los 2 primeros casos de cada entrenador son gratis. Con Premium se abren los 120.'},
 guias:{dia:0,t:'Esta guía es Premium',x:'Dengue, bebé menor de 2 meses, serpiente, mordedura, pinchazo o violencia sexual, y depresión y suicidio son gratis. Con Premium se abren las 18.'},
 programas:{dia:0,t:'Este programa es Premium',x:'Vacunación, violencia y embarazo son gratis. Con Premium se abren todos los programas con su lista de tareas.'},
 simuladores:{dia:0,t:'Este simulador es Premium',x:'Oxígeno y altura, hemorragia, reanimación, presión arterial y cadena de frío son gratis. Con Premium se abren todos.'},
 atlas:{dia:0,t:'Esta parte del atlas es Premium',x:'Huesos y corazón son gratis. Con Premium se abren músculos, vasos, nervios, órganos, encéfalo, ojo y piel, y el juego completo.'},
 cursos:{dia:0,t:'Esta lección es Premium',x:'La primera lección de cada curso es gratis. Con Premium se abren todas, con sus ejercicios.'},
 tecnicas:{dia:0,t:'Esta técnica es Premium',x:'Lavado de manos, inyección intramuscular y curación son gratis. Con Premium se abren todas.'},
 algoritmos:{dia:0,t:'Este algoritmo es Premium',x:'Dolor de pecho, fiebre y dolor dental son gratis. Con Premium se abren todos.'},
 metodos:{dia:3,t:'Ya hiciste tus 3 consultas de métodos de hoy',x:'Mañana tienes otras 3. Con Premium la usas con todas tus pacientes.',n:['consulta','consultas','otras']},
 preinternado:{dia:0,t:'Este día es Premium',x:'Los 2 primeros días del curso son gratis. Con Premium haces los 7.'},
 sutura:{dia:0,t:'Esta parte es Premium',x:'Los pasos, si la herida se cierra, el tétanos y la lidocaína son gratis. Con Premium practicas los puntos completos y ves los trucos de cada zona.'},
 gases:{dia:0,t:'El análisis completo es Premium',x:'Saber qué trastorno es y si es urgente es gratis. Con Premium ves la compensación esperada, la brecha aniónica y qué suele causarlo.'},
 vive:{dia:0,t:'Esta situación es Premium',x:'Las 4 primeras son gratis. Con Premium vives las 12 y ves cómo termina tu año.'},
 dichos:{dia:0,t:'Esta frase es Premium',x:'Las frases más comunes y las que pueden ser una urgencia son gratis. Con Premium se abren todas.'},
 finanzas:{dia:0,t:'Tu presupuesto es Premium',x:'Ver tu sueldo, tus décimos y tus vacaciones es gratis. Con Premium pones tus gastos y ves tu ahorro mes por mes.'},
 odontograma:{dia:0,t:'Imprimir el odontograma es Premium',x:'Marcarlo y ver el CPO-D es gratis. Con Premium lo imprimes con los símbolos del formulario 033 y copias el resumen.'},
 lab:{dia:0,t:'Este examen es Premium',x:'Hemoglobina, plaquetas, glucosa, potasio y dengue son gratis. Con Premium se abren los 26.'},
 internado:{dia:0,t:'Este tema es Premium',x:'Los 20 temas del internado y del año rural se abren con Premium.'},
 agenda:{dia:0,t:'La agenda de campo es Premium',x:'Anotas visitas, brigadas y vacunación, ves tu mes y pasas los avisos a tu calendario.'},
 ficha:{dia:0,t:'La ficha familiar es Premium',x:'Llenas la casa, las personas y los riesgos. El familiograma se dibuja solo y la imprimes lista para firmar.'},
 charlas:{dia:0,t:'Presentar esta charla es Premium',x:'Suero oral, dengue y embarazo son gratis. Con Premium presentas las 15 a pantalla completa.'},
 controles:{dia:0,t:'Este control es Premium',x:'Niños y embarazo son gratis. Con Premium se abren adolescente, adulto, adulto mayor, y presión y diabetes.'},
 crecer:{dia:0,t:'Mostrar y copiar la curva es Premium',x:'Ver la curva y el resultado es gratis. Con Premium la muestras a la familia en palabras sencillas, la imprimes y copias el resultado.'},
 docs:{dia:3,t:'Ya sacaste tus 3 documentos de hoy',x:'Mañana tienes otros 3. Con Premium sacas formularios, hojas para el paciente y visitas sin límite.',n:['documento','documentos','otros']},
 papeles:{dia:0,t:'Bajar tus papeles llenos es Premium',x:'La lista, los pasos y los textos para copiar son gratis. Con Premium bajas tu ficha SIITH, tu declaración de domicilio, tu borrador y tu hoja de vida.'},
 membrete:{dia:0,t:'Imprimir con tu membrete es Premium',x:'Puedes armarlo y ver cómo queda. Con Premium lo imprimes con tu logo, tu firma y tu sello. La receta sin membrete está en Formularios.',p:'Arma tu membrete y mira cómo queda. Para imprimirlo necesitas Premium.'},
 sala:{dia:0,t:'Imprimir la sala situacional es Premium',x:'Puedes llenarla y verla completa en la pantalla. Con Premium la imprimes o la guardas en PDF.',p:'Llenarla y verla es gratis. Imprimirla es Premium.'},
 conteo:{dia:0,t:'El informe del conteo es Premium',x:'Contar y ver tus totales es gratis, y también copiarlos. Con Premium imprimes el mes o lo bajas en Excel.'},
 guardias:{dia:0,t:'Sacar tus guardias es Premium',x:'Anotarlas, ver tus horas y copiarlas es gratis. Con Premium las pasas al calendario de tu celular con aviso, las imprimes o las bajas en Excel.'},
 botiquin:{dia:0,tope:10,t:'El botiquín completo es Premium',x:'Gratis llevas hasta 10 productos y copias el pedido. Con Premium agregas todos, imprimes el inventario y lo bajas en Excel.'},
 aiepi:{dia:2,t:'Ya hiciste tus 2 clasificaciones de hoy',x:'Mañana tienes otras 2. Con Premium clasificas a todos los niños que veas. Lo que sale grave nunca se bloquea.',n:['clasificación','clasificaciones','otras']},
 vacunas:{dia:0,t:'Llevarte las citas es Premium',x:'Ver qué vacunas le tocan es gratis. Con Premium copias el mensaje para la familia, pasas las citas al calendario y las imprimes.'},
 sigue:{dia:0,tope:5,t:'El seguimiento completo es Premium',x:'Gratis llevas hasta 5 personas. Con Premium agregas a todas, imprimes la lista y la bajas en Excel.'},
 dia:{dia:0,t:'Ver tu semana es Premium',x:'Tu día de hoy es gratis. Con Premium ves los próximos 7 días, los pasas a tu calendario y los imprimes.'},
 turno:{dia:0,tope:3,t:'La entrega de turno completa es Premium',x:'Gratis entregas hasta 3 pacientes y copias el texto. Con Premium agregas a todos y la imprimes lista para firmar.'},
 informe:{dia:0,t:'Descargar el informe es Premium',x:'Ver tus totales, lo que conviene corregir y copiar el texto es gratis. Con Premium lo bajas en Excel o lo imprimes.'},
 excel:{dia:0,t:'Imprimir y bajar el Excel es Premium',x:'Anotar tus actividades, ver tus metas y copiar el resumen es gratis. Con Premium lo imprimes listo para firmar o lo bajas en Excel.'}};
/* temas que se abren sin Premium. Lo que alguien puede necesitar en una urgencia se queda aquí */
const LIBRES={guias:['dengue','bebe-2-meses','serpiente','mordedura-rabia','exposicion-vih','depresion'],lab:['hemoglobina','plaquetas','glucosa','potasio','dengue'],internado:[],programas:['vacunacion','violencia','prenatal'],simuladores:['altura','hemorragia','rcp','presion','frio'],atlas:['huesos','corazon'],tecnicas:['manos','im','curacion'],algoritmos:['pecho','fiebre','dolor-dental'],charlas:['suero','dengue','embarazo'],controles:['nino','emb']};
const D=document,RAIZ=new URL('./',D.currentScript.src).href,US='prasyUsos';
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const hoy=()=>new Date().toLocaleDateString('en-CA'),oyen=[];
const activo=()=>{const p=leer('prasyPrem',null);return !!p&&!!leer('arWeb',null)&&(p.s===true||new Date(p.h)>new Date())};
const usos=id=>{const u=leer(US,null);return u&&u.d===hoy()&&u.u?u.u[id]||0:0};
const quedan=id=>activo()?Infinity:Math.max(0,REPARTO[id].dia-usos(id));
const suma=(id,n=1)=>{if(activo())return;const u=leer(US,null),m=u&&u.d===hoy()&&u.u||{};m[id]=(m[id]||0)+n;poner(US,{d:hoy(),u:m});pinta()};
/* volver a imprimir lo mismo no gasta otro. La marca vive solo en la página abierta: puede salir de datos de un paciente */
const ya=new Set(),sale=()=>{D.documentElement.classList.add('pr-ok');clearTimeout(sale.t);sale.t=setTimeout(()=>D.documentElement.classList.remove('pr-ok'),12e4)};   // pr-ok: el permiso para imprimir lo que ya se contó
const gasta=(id,marca)=>{if(activo())return true;if(marca&&ya.has(marca)){sale();return true}if(!quedan(id)){abre(id);return false}if(marca)ya.add(marca);suma(id);sale();return true};

const LL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></svg>';
/* dibujo del aviso: cambia según lo que está cerrado, con el candado delante */
const FAM={preinternado:0,sutura:3,gases:3,vive:3,dichos:3,caces:0,resumenes:0,electro:3,algoritmos:3,tecnicas:3,metodos:3,odontograma:3,finanzas:1,fichas:0,programas:3,breve:0,simulacro:0,armar:0,plan:0,practicar:0,internado:0,docs:1,papeles:1,membrete:1,sala:1,conteo:1,informe:1,excel:1,turno:1,agenda:2,guardias:2,dia:2,sigue:2,vacunas:2,ficha:3,controles:3,crecer:3,aiepi:3},
 HOJ=(c,x)=>`<rect width="86" height="104" rx="13" fill="${c}"/>${x}`,LI='<path d="M17 58h52M17 72h52M17 86h30" stroke="#9BB3C4" stroke-width="7" stroke-linecap="round"/>',
 CEN=['<path d="M12 28 43 14l31 14-31 14z" fill="#0A2233"/><path d="M26 36v12c9 7 25 7 34 0V36" fill="none" stroke="#0A2233" stroke-width="6"/><path d="m25 78 11 11 25-26" fill="none" stroke="#0B7A51" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>','<path d="M0 13A13 13 0 0 1 13 0h60a13 13 0 0 1 13 13v24H0z" fill="#12609C"/><path d="M43 9v18M34 18h18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'+LI,'<path d="M0 13A13 13 0 0 1 13 0h60a13 13 0 0 1 13 13v15H0z" fill="#C8321F"/><g fill="#D5E1E9"><rect x="13" y="39" width="15" height="15" rx="4"/><rect x="36" y="39" width="15" height="15" rx="4"/><rect x="36" y="62" width="15" height="15" rx="4"/><rect x="59" y="62" width="15" height="15" rx="4"/><rect x="13" y="84" width="15" height="9" rx="4"/></g><g fill="#FFC53D"><rect x="59" y="39" width="15" height="15" rx="4"/><rect x="13" y="62" width="15" height="15" rx="4"/></g>','<circle cx="28" cy="32" r="13" fill="#0A2233"/><circle cx="59" cy="38" r="10" fill="#E8574A"/><path d="M10 92c0-26 8-40 18-40s18 14 18 40z" fill="#0A2233"/><path d="M46 92c0-20 4-34 13-34s14 14 14 34z" fill="#E8574A"/>'],
 dib=id=>{const k=el('div','pr-v f'+(FAM[id]??4));k.setAttribute('aria-hidden','true');k.innerHTML=`<svg viewBox="0 0 300 150"><g transform="translate(62 34) rotate(-13 43 52)"><g class="v1">${HOJ('#fff',LI)}</g></g><g transform="translate(152 34) rotate(13 43 52)"><g class="v2">${HOJ('#fff',LI)}</g></g><g transform="translate(107 18)"><g class="v3">${HOJ('#fff',CEN[FAM[id]]||LI)}</g></g><g transform="translate(168 92)"><g class="v4"><rect width="52" height="52" rx="16" fill="#0A2233"/><g transform="translate(10 8) scale(1.350)" fill="none" stroke="#FFC53D" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path class="v5" d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/></g></g></g></svg>`;return k};
let dl=null,vuelve=null;
/* temas: tema() dice si está abierto, muro() es lo que se ve en lugar del contenido y marca() pone el candado en la lista */
const tema=(id,k)=>activo()||LIBRES[id].includes(k),listas=[];
const muro=(id,tit)=>{const r=REPARTO[id],m=el('section','pr-m'),i=dib(id),h=el('h2','',tit||r.t),b=el('a','pr-b','Ver planes');h.tabIndex=-1;b.href=RAIZ+'index.html#planes';m.append(i,h,el('p','',tit?r.t+'. '+r.x:r.x),b);if(!leer('arWeb',null)){const e=el('p','pr-e','¿Ya tienes Premium? '),a=el('a','','Entra con tu cuenta');a.href=RAIZ+'cuenta.html';e.append(a);m.append(e)}return m};
/* cierra una sección entera: queda el título y, debajo, el muro */
const cierra=(id,caja,extra)=>{const f=()=>{const a=activo();caja.classList.toggle('pr-cerrada',!a);const m=caja.querySelector(':scope>.pr-m');if(a)m?.remove();else if(!m){const w=muro(id,REPARTO[id].t);w.querySelector('p').textContent=REPARTO[id].x;if(extra){const x=extra();if(x)w.append(x)}const h=caja.querySelector(':scope>.cab-f,:scope>h1');h?h.after(w):caja.prepend(w)}};oyen.push(f);f()};
const candados=()=>{for(const[id,L,k]of listas)for(const a of L){const v=!tema(id,k(a)),s=a.querySelector(':scope>.pr-k');if(!v)s?.remove();else if(!s){const x=el('span','pr-k');x.innerHTML=LL.replace('aria-hidden="true"','role="img" aria-label="Premium"');a.append(x)}}};
const marca=(id,L,k)=>{listas.push([id,[...L],k]);candados()};
function abre(id){const r=REPARTO[id],s=leer('arWeb',null);vuelve=D.activeElement;
 if(!dl){dl=el('dialog','pr-d');dl.setAttribute('aria-labelledby','prT');dl.onclick=e=>{if(e.target===dl)dl.close()};dl.onclose=()=>{vuelve?.isConnected&&vuelve.focus({preventScroll:true})};D.body.append(dl)}
 const c=el('div','pr-c'),i=dib(id),h=el('h2','',r.t),b=el('a','pr-b','Ver planes'),n=el('button','pr-n','Ahora no');h.id='prT';b.href=RAIZ+'index.html#planes';n.type='button';n.onclick=()=>dl.close();
 c.append(i,h,el('p','',r.x),el('p','pr-p','Desde $5,99 al mes, sin renovación automática. Incluye la extensión sin límites.'),b);
 if(!s){const e=el('p','pr-e','¿Ya tienes Premium? '),a=el('a','','Entra con tu cuenta');a.href=RAIZ+'cuenta.html';e.append(a);c.append(e)}
 c.append(n);dl.replaceChildren(c);if(!dl.open)dl.showModal()}

/* candado en los botones: se ve antes de tocar y se atiende antes que la acción del botón */
D.addEventListener('click',e=>{const b=e.target.closest?.('[data-prem]');if(!b||activo())return;e.preventDefault();e.stopImmediatePropagation();abre(b.dataset.prem)},true);
function pinta(){const a=activo();D.documentElement.classList.toggle('es-premium',a);
 for(const b of D.querySelectorAll('[data-prem]')){const s=b.querySelector(':scope>.pr-s');if(a)s?.remove();else if(!s){const x=el('span','pr-s');x.innerHTML=LL;x.append(el('span','',' Premium'));b.append(x)}}
 for(const p of D.querySelectorAll('[data-plan]')){const r=REPARTO[p.dataset.plan],q=quedan(p.dataset.plan);p.classList.add('pr-l');p.replaceChildren();if(a){p.textContent='Premium activo: sin límite.';continue}
  const v=el('a','','Ver Premium');v.href=RAIZ+'index.html#planes';p.append((r.dia?q?`Gratis: hoy te ${q===1?'queda':'quedan'} ${q} ${r.n[q===1?0:1]}.`:`${r.t}. Mañana tienes ${r.n[2]} ${r.dia}.`:r.p||r.x)+' ',v)}
 candados();for(const f of oyen)f(a)}
/* pregunta al servidor si la cuenta tiene Premium; sin internet vale lo último que se supo */
async function revisa(){const s=leer('arWeb',null),g=leer('prasyPrem',null);if(!s){if(g){try{localStorage.removeItem('prasyPrem')}catch{}pinta()}return}
 if(!navigator.onLine||activo()&&Date.now()-(g.v||0)<18e5)return;const K={apikey:'sb_publishable_nANdvYJ9tKUXiJP82235LA_zgfOBOKC','Content-Type':'application/json'},B='https://vvmyvaxudplwkcdzphll.supabase.co';
 try{let t=s.access_token;if(Date.now()/1000>(s.expires_at||0)-60){const r=await fetch(B+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:K,body:JSON.stringify({refresh_token:s.refresh_token})});if(!r.ok)return;const d=await r.json();d.expires_at??=Math.floor(Date.now()/1000)+ +(d.expires_in||3600);poner('arWeb',d);t=d.access_token}
  const r=await fetch(B+'/rest/v1/rpc/estado_cuenta',{method:'POST',headers:{...K,Authorization:'Bearer '+t},body:JSON.stringify({p_dispositivo:'web'})});if(!r.ok)return;const p=await r.json();if(!p)return;
  poner('prasyPrem',{s:!!(p.permanente||p.es_admin),h:p.premium_hasta||0,v:Date.now()});pinta()}catch{}}
globalThis.PrasyPlan={activo,quedan,gasta,suma,abre,pinta,alCambiar:f=>oyen.push(f),REPARTO,tema,muro,marca,cierra};
addEventListener('storage',e=>{if(e.key==='arWeb'||e.key==='prasyPrem'){pinta();if(e.key==='arWeb')revisa()}else if(e.key===US)pinta()});
pinta();D.readyState==='loading'?D.addEventListener('DOMContentLoaded',()=>{pinta();revisa()}):revisa();
})();
