'use strict';
/* ---------- datos ---------- */
const TIPOS=['Centro de salud','Centro de salud tipo A','Centro de salud tipo B','Centro de salud tipo C','Puesto de salud','Hospital básico','Hospital general','Hospital especializado','Hospital de especialidades','Centro especializado','Unidad anidada'];
/* en el mapa van solo puestos de salud, centros de salud (tipo A, B, C y los que el Ministerio lista sin tipo) y hospitales básicos */
const MUESTRA=new Set([0,1,2,3,4,5]);
const TODOS=CENTROS.map(r=>({cod:r[0],nom:r[1],prov:r[2],can:r[3],par:r[4],t:r[5],h:r[6],dir:r[7],dis:r[8],y:r[9],x:r[10],alt:r[11],aprox:r[13]})),C=TODOS.filter(c=>MUESTRA.has(c.t));
C.forEach((c,i)=>{const x=EXTRA[c.cod];if(x)[c.z,c.ci,c.min,c.lej]=x,c.pl=x.slice(4)});
const POR=new Map(C.map(c=>[c.cod,c]));
const CIU={Ambato:[-1.2417,-78.6197],Azogues:[-2.7397,-78.8486],Babahoyo:[-1.8022,-79.5344],Cuenca:[-2.9006,-79.0045],'El Coca':[-.4625,-76.9842],Esmeraldas:[.9682,-79.6517],Guaranda:[-1.5926,-79.0010],Guayaquil:[-2.1894,-79.8891],Ibarra:[.3517,-78.1223],'Lago Agrio':[.0847,-76.8828],Latacunga:[-.9333,-78.6148],Loja:[-3.9931,-79.2042],Macas:[-2.3087,-78.1114],Machala:[-3.2581,-79.9554],Manta:[-.9677,-80.7089],Portoviejo:[-1.0546,-80.4545],Puyo:[-1.4924,-78.0024],Quevedo:[-1.0286,-79.4635],Quito:[-.1807,-78.4678],Riobamba:[-1.6636,-78.6546],'Santa Elena':[-2.2267,-80.8583],'Santo Domingo':[-.2530,-79.1754],Tena:[-.9938,-77.8129],Tulcán:[.8119,-77.7173],Zamora:[-4.0669,-78.9549]};
const ROL={estuve:'Ya estuvo aquí',estoy:'Está aquí ahora',voy:'Le tocó ir aquí',busco:'Busca a alguien de aquí'};
const CAR=['Medicina','Enfermería','Odontología','Obstetricia'];
const CLI={frio:['Frío','#2f6fc4'],templado:['Templado','#7aa52a'],calor:['Caluroso','#e8661b']};
const OPI={buena:'Muy recomendada',regular:'Opiniones divididas',mala:'Poco recomendada',pocas:'Pocas opiniones',sin:'Sin opiniones'};
/* qué tan aislado está el centro, calculado con datos (puntaje.js) y dicho con palabras: la nota del 1 al 5 es solo la de las reseñas */
const PUN=window.PUNTAJE||{},NIV={facil:['Bien comunicada','#3fae7f'],media:['Intermedia','#eeb23c'],dura:['Más aislada','#e2705f']};
const pun=c=>PUN[c.cod]?.[0]/10||null,nivel=c=>{const p=pun(c);return p==null?null:p>=3.7?'facil':p>=2.7?'media':'dura'},num=v=>v.toFixed(1).replace('.',','),grado=(c,i,t)=>{const v=PUN[c.cod][i]/10;return v>=3.7?[t[0],'facil']:v>=2.7?[t[1],'media']:[t[2],'dura']};
const clima=c=>c.alt==null?null:c.alt>=2400?'frio':c.alt>=1000?'templado':'calor';
const ACC={normal:['Acceso normal','#3f8f8a'],dificil:['Difícil acceso','#7b4bb0']},BON={A:20,B:10};
/* difícil: sin carretera a 2 km, o más de hora y media en carro a la ciudad más cercana; mandan los rurales si 2 o más coinciden */
const acceso=c=>{const v=de('resenas',c.cod).map(x=>x.acc).filter(Boolean),d=v.filter(x=>x==='dificil').length;if(v.length>1&&d*2!==v.length)return d*2>v.length?'dificil':'normal';return c.min==null?null:c.min<0||c.lej>2000||c.min>90?'dificil':'normal'};
const hm=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'');
const porque=c=>c.min==null?'Sin dato':c.prov==='Galápagos'&&(c.min<0||c.lej>2000)?'En otra isla: se llega por mar o aire':c.min<0?'Sin ruta por carretera':c.lej>2000?`La carretera más cercana está a ${kmt(c.lej/1000)}`:`${hm(c.min)} en carro a ${CIUDADES[c.ci]}`;
const corte=window.ASIGNACION_2027||{};
function libres(c){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(corte.fecha)||!corte.asignadas?.[c.cod])return [];
  return (c.pl||[]).map((total,i)=>{
    const usados=corte.asignadas[c.cod][i];
    return Number.isInteger(usados)&&usados>=0&&usados<=total?total-usados:null;
  });
}
const hayCorte=C.some(c=>libres(c).some(x=>x!==null));
const fechaCorte=hayCorte?new Date(corte.fecha+'T12:00').toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'}):'';
/* estado de excepción por violencia: Decreto Ejecutivo 558, siete provincias, 60 días desde el 15 de diciembre de 2026. Al renovarse, cambiar esta línea */
const EXCEP={hasta:'2027-02-13',prov:new Set(['El Oro','Esmeraldas','Guayas','Los Ríos','Manabí','Santa Elena','Santo Domingo de los Tsáchilas']),link:'https://www.primicias.ec/politica/daniel-noboa-decreto558-estado-excepcion-ecuador-guayas-manabi-esmeraldas-139406/'};
const vigente=Date.now()<new Date(EXCEP.hasta+'T00:00:00-05:00'),alerta=c=>vigente&&EXCEP.prov.has(c.prov);
/* plazas libres de la carrera elegida, o de todas */
const nLib=c=>libres(c).reduce((s,v,i)=>s+(v>0&&(F.pl===''||i===+F.pl)?v:0),0);
function disponibilidad(c){
  const cupos=libres(c);
  return CAR.map((nombre,i)=>c.pl?.[i]>0?cupos[i]==null?nombre+' · sin confirmar':nombre+' · '+cupos[i]+' de '+c.pl[i]:'').filter(Boolean).join('<br>');
}
const plz=c=>(c.pl||[]).map((v,i)=>v?`${CAR[i]} ${v}`:'').filter(Boolean).join(' · ');
/* ---------- cuenta de Prasy (la misma sesión de cuenta.html) y base de datos ---------- */
const URL0='https://vvmyvaxudplwkcdzphll.supabase.co',KEY='sb_publishable_nANdvYJ9tKUXiJP82235LA_zgfOBOKC'; // clave pública, igual que en cuenta.html
const mem={leer(k,v){try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},poner(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const sesion=()=>mem.leer('arWeb',null);
async function api(ruta,cuerpo,t){const a=new AbortController(),q=setTimeout(()=>a.abort(),20000);
  try{const r=await fetch(URL0+ruta,{method:'POST',signal:a.signal,headers:{apikey:KEY,'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:JSON.stringify(cuerpo)}),x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch{}
    if(!r.ok)throw Object.assign(new Error(j?.message||j?.msg||'Error '+r.status),{status:r.status});return j}finally{clearTimeout(q)}}
async function token(){const s=sesion();if(!s)return null;if(Date.now()/1000<(s.expires_at||0)-60)return s.access_token;
  try{const d=await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh_token});d.expires_at??=Math.floor(Date.now()/1000)+ +(d.expires_in||3600);mem.poner('arWeb',d);return d.access_token}
  catch(x){if(x.status>=400&&x.status<500){mem.poner('arWeb',null);cuenta();return null}throw x}}
const rpc=async(f,a)=>api('/rest/v1/rpc/'+f,a||{},await token());
const ERR={sin_sesion:'Tu sesión venció. Vuelve a entrar con tu cuenta.',cuenta_bloqueada:'Tu cuenta está bloqueada en Prasy.',muchas_solicitudes:'Llegaste al límite de 10 solicitudes por día. Prueba mañana.',demasiados:'Llegaste al límite de 15 publicaciones por día. Prueba mañana.',telefono_invalido:'Revisa el teléfono: solo números, de 7 a 15 cifras.',datos_invalidos:'Falta algo o hay un dato que no cuadra. Revisa el formulario.',plaza_invalida:'Elige una plaza de la lista.',fuera_de_ecuador:'Ese punto está fuera de Ecuador.',no_encontrado:'Eso ya no existe. Recarga la página.',no_admin:'Solo el administrador puede hacer esto.',cuenta_algo:'Responde al menos una pregunta.',anio_invalido:'Revisa el año: cuatro cifras, por ejemplo 2026.',sin_telefonos:'Quita los teléfonos, cédulas y enlaces: esto se ve en público. Para compartir tu contacto usa «Ya estuve aquí».',grupo_existe:'Alguien ya creó el grupo de este centro. Cierra esta ventana y entra con el botón.',grupo_repetido:'Ese enlace ya se usó en un centro. Crea un grupo nuevo para este.',muchos_grupos:'Puedes crear hasta 3 grupos.',enlace_invalido:'Ese no es un enlace de grupo de WhatsApp. Empieza con https://chat.whatsapp.com/'};
const err=x=>ERR[x.message]||(x.status===401?ERR.sin_sesion:'No se pudo conectar. Revisa tu internet e inténtalo otra vez.');
const LISTA={contacto:'contactos',resena:'resenas',dato:'aportes',nuevo:'aportes',cuentan:'cuentan'};
let YO={ver:null,sol:[],rev:[]},conSol=false,G=new Map(),conGru=false;
let D={contactos:[],resenas:[],aportes:[],cuentan:[]},P=mem.leer('mapaRural',{fav:[],casa:'Quito'}),base='cargando',admin=false;
const guardar=()=>{mem.poner('mapaRural',P);aLaApp()};
/* la portada de la app enseña tus plazas sin tener que cargar el mapa */
const aLaApp=()=>mem.poner('mapaPlazas',P.fav.length?P.fav.map(k=>POR.get(k)).filter(Boolean).slice(0,6).map(c=>[c.cod,c.nom]):null);
const plana=f=>({...f.datos,id:f.id,clase:f.clase,cod:f.cod,estado:f.estado,mio:f.mio,rep:f.rep||0,ver:!!f.ver,sol:f.sol||null});
async function cargar(){base='cargando';
  try{const[r,g]=await Promise.all([rpc('mapa_ver'),sesion()?rpc('mapa_mis_premios').catch(()=>null):null]);PRE=g||PRE;D={contactos:[],resenas:[],aportes:[],cuentan:[]};r.lista.forEach(f=>LISTA[f.clase]&&D[LISTA[f.clase]].push(plana(f)));sumarNuevos();for(const k in D)D[k]=D[k].filter(x=>x.clase==='nuevo'||POR.has(x.cod));admin=!!r.admin;conSol=Array.isArray(r.solicitudes);conGru=Array.isArray(r.grupos);G=new Map((r.grupos||[]).filter(g=>POR.has(g.cod)).map(g=>[g.cod,g]));YO={ver:r.verificacion||null,sol:r.solicitudes||[],rev:r.verificar||[]};base='ok';llevar();novedades()}
  catch{base='mal';if(!D.cuentan.length)D.cuentan=mem.leer('mapaCuentan',[]).filter(x=>POR.has(x.cod))}
  contar();repintar()}
/* lo que cuentan de las plazas guardadas viaja en el aparato: es justo lo que hace falta sin señal */
const llevar=()=>{if(base==='ok')mem.poner('mapaCuentan',D.cuentan.filter(x=>ok(x)&&P.fav.includes(x.cod)).map(x=>({...x,mio:false,rep:0})))};
const vacio=(t,x='')=>`<div class="vacio"><p>${base==='ok'?t:base==='mal'?'No se pudo cargar lo que escribe la gente. El mapa funciona igual.':'Cargando…'}</p>${base==='ok'?x:base==='mal'?'<button class="b ch" data-otra>Intentar de nuevo</button>':''}</div>`;

/* ---------- ayudas ---------- */
const ic=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,IC={atras:ic('M15 5l-7 7 7 7'),fav:ic('M6.5 4h11v16.5L12 16.2l-5.5 4.3z')};
const $=s=>document.querySelector(s),panel=$('#panel'),lado=$('#lado'),dlg=$('#dlg');
const e=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const indexar=c=>{c.q=n([c.nom,c.can,c.par,c.prov,c.cod,+c.cod||''].join(' '));return c};C.forEach(indexar);
const km=(a,b,c,d)=>{const r=Math.PI/180,s=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(s))};
const dis=(a,b)=>km(a.y,a.x,b.y,b.x),kmt=v=>v<1?Math.max(50,Math.round(v*20)*50)+' m':(v<10?v.toFixed(1).replace('.',','):Math.round(v))+' km';
const ok=x=>x.estado==='aprobado';
const de=(k,cod)=>D[k].filter(x=>x.cod===cod&&ok(x));
/* las estrellas: las que ponen en Prasy y las que rurales ya habían puesto en otros mapas (otros.js trae solo cuántas de cada una) */
const OM=window.OTROSMAPAS||{c:{},w:[]},cuantas=k=>k===1?'1 opinión':k.toLocaleString('es-EC')+' opiniones';
const votos=c=>{const v=[...(OM.c[c.cod]||[0,0,0,0,0])];de('resenas',c.cod).forEach(x=>v[Math.min(5,Math.max(1,Math.round(+x.nota)))-1]++);return v};
const nota=c=>{const v=votos(c),k=v.reduce((a,b)=>a+b,0);return k?{v:v.reduce((a,b,i)=>a+b*(i+1),0)/k,k}:null};
/* qué tanto la recomiendan: cuántas de cada cien personas le pusieron 4 o 5. Con menos de tres opiniones no se saca conclusión */
const recom=c=>{const v=votos(c),k=v.reduce((a,b)=>a+b,0);if(!k)return null;const p=Math.round((v[3]+v[4])*100/k);return{p,k,v:k<3?'pocas':p>=70?'buena':p>=40?'regular':'mala'}};
const valoracion=c=>{const o=nota(c);return o?'★ '+num(o.v)+' de 5 · '+cuantas(o.k):'Sin opiniones todavía'};
/* para ordenar: una sola nota de 5 no pasa por encima de diez notas de 4,6 */
const peso=c=>{const o=nota(c);return o?(o.v*o.k+2.9*3)/(o.k+3):0};
/* cinco estrellas que se llenan según la nota; sin opiniones quedan vacías */
const estr=v=>`<i class="es" style="--v:${v?(v*20).toFixed(0):0}%" aria-hidden="true"></i>`;
const opinion=c=>recom(c)?.v||'sin';
const pend=()=>Object.keys(D).flatMap(k=>D[k].filter(x=>!ok(x)||x.rep).map(x=>({k,x}))),mios=()=>Object.keys(D).flatMap(k=>D[k].filter(x=>x.mio).map(x=>({k,x})));
const opt=(v,t,s)=>`<option value="${e(v)}"${String(s)===String(v)?' selected':''}>${e(t)}</option>`;
const lugar=c=>[c.can,c.prov].filter(Boolean).join(', ');
/* quien pidió menos movimiento en su equipo no ve vuelos del mapa ni deslizamientos */
const quieto=document.documentElement.classList.contains('quieto'),vuelo=o=>quieto?{animate:false,...o}:o;
let tm;function aviso(t){const o=$('#toast');o.textContent=t;o.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>o.classList.remove('on'),3200)}
/* el foco entra en el título: se lee de qué trata y en el celular no salta el teclado */
function mostrar(){const h=dlg.querySelector('h2');h.tabIndex=-1;h.autofocus=true;dlg.showModal()}
/* centros agregados por la gente y ya aprobados */
function sumarNuevos(){for(let i=C.length-1;i>=0;i--)if(C[i].nuevo){POR.delete(C[i].cod);C.splice(i,1)}
  D.aportes.filter(a=>a.clase==='nuevo'&&ok(a)).forEach(a=>{const c=indexar({cod:a.cod,nom:a.nombre,prov:a.prov,can:a.canton,par:'',t:+a.tipo,h:'',dir:'',dis:'',y:a.y,x:a.x,alt:a.alt??null,nuevo:1});C.push(c);POR.set(c.cod,c)})}
let vista='plazas',sel=null,F={q:'',cli:'',acc:'',bon:'',pl:'',libre:'',res:'',opi:'',prov:'',tipo:'',ciu:'',rad:''};

/* ---------- mapa ---------- */
const CONT=[[1.5,-83.8],[-5.05,-75.15]],GAL=[[.75,-91.75],[-1.5,-89.2]];
Object.assign(L.Control.Zoom.prototype.options,{zoomInTitle:'Acercar',zoomOutTitle:'Alejar'});
const mapa=L.map('mapa',{preferCanvas:true,zoomSnap:1,maxBounds:[[4.5,-95],[-8,-72.5]],maxBoundsViscosity:1,minZoom:5,zoomAnimation:!quieto,markerZoomAnimation:!quieto,inertia:!quieto});
/* el encuadre usa zoom fino para llenar la pantalla; la rueda y los botones van por niveles enteros, donde las calles se ven nítidas */
const enmarcar=(b,o)=>{const m=innerWidth<=760&&innerWidth<innerHeight*1.5;const v={paddingTopLeft:m?[b===CONT?46:8,8]:[24,20],paddingBottomRight:m?[8,30]:[24,28],...vuelo(o)};mapa.options.zoomSnap=.25;if(b===CONT){mapa.options.minZoom=5;/* no se aleja más que el país entero */const z=mapa._getBoundsCenterZoom(L.latLngBounds(b),v).zoom;mapa.fitBounds(b,v);mapa.options.minZoom=z}else mapa.fitBounds(b,v);mapa.options.zoomSnap=1};
enmarcar(CONT,{animate:false});
/* el gesto de acercar funciona solo dentro del mapa: fuera de él no agranda la página */
addEventListener('wheel',x=>{if(x.ctrlKey&&!x.target.closest?.('#mapa'))x.preventDefault()},{passive:false});
addEventListener('gesturestart',x=>{if(!x.target.closest?.('#mapa'))x.preventDefault()},{passive:false});
/* de lejos se ve un mapa propio: el país por regiones, con sus provincias y todos sus centros; al acercarse aparecen las calles */
mapa.createPane('tapa').style.zIndex=350;mapa.getPane('tapa').style.pointerEvents='none';
{const rend=L.svg({pane:'tapa',padding:1});L.polygon([[[60,-150],[60,-20],[-60,-20],[-60,-150]],...ECUADOR],{pane:'tapa',renderer:rend,stroke:false,className:'mar',fillOpacity:1,interactive:false}).addTo(mapa);
const bo=L.polygon(ECUADOR.map(p=>[p]),{pane:'tapa',renderer:rend,fill:false,className:'costa',weight:1.4,interactive:false}).addTo(mapa);
/* de cerca, el borde simplificado cortaría el mar: se apaga */mapa.on('zoomend',()=>bo.setStyle({opacity:mapa.getZoom()<8.5?1:0}))}
// El contorno sigue visible si las imágenes de las calles tardan o fallan.
mapa.createPane('baseLocal').style.zIndex=150;
mapa.getPane('baseLocal').style.pointerEvents='none';
L.polygon(ECUADOR.map(p=>[p]),{pane:'baseLocal',renderer:L.svg({pane:'baseLocal'}),interactive:false,stroke:false,fillOpacity:1,className:'suelo'}).addTo(mapa);
const LEJOS=8.5,lejos=()=>mapa.getZoom()<LEJOS,PRO={},LEMA=n=>n==='Santo Domingo de los Tsáchilas'?'Santo Domingo':n;
mapa.createPane('pais').style.zIndex=360;
{const r=L.svg({pane:'pais',padding:1}),o={pane:'pais',renderer:r},capa=L.layerGroup().addTo(mapa);
 const suelo=L.polygon(ECUADOR.map(p=>[p]),{...o,className:'suelo',stroke:false,fillOpacity:1,interactive:false}).addTo(capa);
 const A=PROVS.a.map(v=>{const l=[];let x=0,y=0;for(let i=0;i<v.length;i+=2)x+=v[i],y+=v[i+1],l.push([y/1000,x/1000]);return l});
 const an=PROVS.p.map(p=>p[2].map(a=>[a.flatMap(k=>(k>=0?A[k]:[...A[~k]].reverse()).slice(0,-1))]));
 /* el borde de las provincias es más sencillo que el del país: un trazo ancho del mismo color llega hasta la costa y el contorno lo recorta */
 PROVS.p.forEach((p,i)=>L.polygon(an[i],{...o,className:'pv ancho '+p[1],weight:26,opacity:1,fill:false,interactive:false}).addTo(capa));
 PROVS.p.forEach((p,i)=>{PRO[p[0]]=L.polygon(an[i],{...o,className:'pv '+p[1],stroke:false,fillOpacity:1}).on('click',ev=>poniendo||elegirProv(p[0],ev)).addTo(capa);if(matchMedia('(hover:hover)').matches)PRO[p[0]].bindTooltip(()=>dichoProv(p[0]),{sticky:true,direction:'top',offset:[0,-14]})});
 L.polyline(A.filter((_,i)=>PROVS.i[i]),{...o,className:'lim',weight:1.3,interactive:false}).addTo(capa);
 suelo._path.id='ecuSuelo';const d=document.createElementNS('http://www.w3.org/2000/svg','defs');d.innerHTML='<clipPath id="ecuCorte"><use href="#ecuSuelo"/></clipPath>';r._container.prepend(d);
 r._container.querySelectorAll('.pv,.lim').forEach(x=>x.setAttribute('clip-path','url(#ecuCorte)'))}
const calles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:8,maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · Centros: Ministerio de Salud Pública'}).addTo(mapa);
const avisoCalles=L.control({position:'bottomright'});
avisoCalles.onAdd=()=>{
 const box=L.DomUtil.create('div','sincalles');
 box.style.cssText='background:white;color:#153e36;padding:10px;border-radius:12px;font-size:14px;max-width:235px';
 L.DomEvent.disableClickPropagation(box);
 box.innerHTML='No se cargaron las calles. <button type="button" class="b ch">Reintentar</button>';
 box.querySelector('button').onclick=()=>{avisoCalles.remove();calles.redraw()};
 return box;
};
let fallos=0;
calles.on('loading',()=>{fallos=0});
calles.on('tileerror',()=>{fallos++});
calles.on('load',()=>{if(fallos>=2)avisoCalles.addTo(mapa);else avisoCalles.remove()});
/* si el mapa ya se está moviendo, espera a que termine */
let tMover;const mover=f=>{clearTimeout(tMover);tMover=setTimeout(function va(){mapa._animatingZoom?tMover=setTimeout(va,60):f()},50)};mapa.attributionControl.setPrefix(innerWidth<760?false:'<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
/* Galápagos se dibuja junto a la costa, a la misma escala que el continente, como en los mapas del Ecuador; al tocarla se va a su sitio real */
const enGal=()=>mapa.getCenter().lng<-86;let movido=false;
const ir=L.control({position:'bottomleft'});ir.onAdd=()=>{const d=L.DomUtil.create('div','saltos');d.innerHTML='<button type="button" class="todo" hidden>Ver todo Ecuador</button>';
  const t=d.firstChild;t.onclick=()=>{movido=false;mover(()=>enmarcar(CONT))};mapa.on('moveend',()=>t.hidden=!enGal()&&mapa.getZoom()<mapa.getBoundsZoom(CONT)+1);L.DomEvent.disableClickPropagation(d);return d};ir.addTo(mapa);
const CERCA=7.98,isla=c=>c.x<-85,islas=L.layerGroup(),irGal=()=>mover(()=>enmarcar(GAL));
mapa.createPane('islas').style.zIndex=450;const trazo=L.svg({pane:'islas',padding:.5});
L.rectangle([[.74,-83.78],[-1.6,-81.13]],{pane:'islas',renderer:trazo,className:'marco',weight:1,fillOpacity:1}).on('click',irGal).addTo(islas);
L.polygon(ECUADOR.filter(p=>p[0][1]<-85&&p[0][0]<.9).map(p=>[p.map(q=>[q[0],q[1]+CERCA])]),{pane:'islas',renderer:trazo,className:'pv g costa',weight:1,fillOpacity:1}).on('click',irGal).addTo(islas);
L.marker([-1.6,-82.455],{title:'Ver Galápagos de cerca',alt:'Ver Galápagos de cerca',icon:L.divIcon({className:'',iconSize:[120,26],iconAnchor:[60,-3],html:'<div class="nomgal">Galápagos</div>'})}).on('click',irGal).addTo(islas);
mapa.on('dragstart',()=>movido=true);mapa.getContainer().addEventListener('wheel',()=>movido=true,{passive:true});
mapa.on('resize',()=>{if(!movido&&!sel&&!enGal()&&mapa.getZoom()<8.5)mover(()=>enmarcar(CONT,{animate:false}))});
/* al acercarse, los centros vecinos se juntan en una etiqueta con su cantidad */
const CRUZ='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.200 2h3.600v4.200H14v3.600H9.800V14H6.200V9.800H2V6.200h4.200z"/></svg>';
/* el alejamiento máximo no es un número entero y la librería lo compara con niveles enteros: sin esto se perdían los centros sueltos */
{const f=L.MarkerCluster.prototype._recursively;L.MarkerCluster.prototype._recursively=function(b,z,...r){return f.call(this,b,Math.floor(z),...r)}}
const grupo=L.markerClusterGroup({animate:!quieto,maxClusterRadius:z=>z<9.5?58:z<11?48:40,disableClusteringAtZoom:12,showCoverageOnHover:false,spiderfyOnMaxZoom:false,iconCreateFunction:g=>L.divIcon({html:`<div class="gr">${g.getChildCount()}</div>`,className:'pinw',iconSize:[0,0]})}).addTo(mapa);
/* de cerca, o si ya se ve su sitio real, las islas dibujadas se quitan */
const verIslas=()=>{const s=mapa.getZoom()<Math.min(LEJOS,mapa.getBoundsZoom(CONT)+1.6)&&!enGal()&&mapa.getBounds().getWest()>-89.4;s?islas.addTo(mapa):islas.remove()};mapa.on('moveend',verIslas);verIslas();
const capaRI=L.layerGroup().addTo(islas),capaS=L.layerGroup().addTo(mapa),capaN=L.layerGroup().addTo(mapa),capaE=L.layerGroup().addTo(mapa);let anillo=null;
const ley=L.control({position:'bottomright'});ley.onAdd=()=>{const d=L.DomUtil.create('div','leyenda');d.innerHTML=`<span class="cerca"><i class="cz">${CRUZ}</i>Centro o puesto de salud</span><span class="cerca"><i class="cz h">H</i>Hospital básico</span><span class="cerca"><i class="gr">8</i>Varios centros juntos</span><span><i class="con"></i>Estrellas de rurales</span><small>Las estrellas no miden la seguridad</small>`;return d};ley.addTo(mapa);
/* cada centro es un punto fino: de lejos se ve dónde están todos, y al filtrar, cuáles quedan */
mapa.createPane('polvo').style.zIndex=370;mapa.getPane('polvo').style.pointerEvents='none';
const polvo=new(L.Layer.extend({l:[],onAdd(m){this.c=L.DomUtil.create('canvas','leaflet-zoom-animated',m.getPane('polvo'));m.on('moveend resize',this.d,this).on('zoomanim',this.z,this);this.d()},
 z(x){const m=this._map;if(this.b)L.DomUtil.setTransform(this.c,m._latLngBoundsToNewLayerBounds(this.b,x.zoom,x.center).min,m.getZoomScale(x.zoom,this.e))},
 pon(l){this.l=l;this.d()},
 d(){const m=this._map;if(!m||m._animatingZoom)return;const t=m.getSize(),r=devicePixelRatio||1,c=this.c,g=c.getContext('2d'),R=Math.max(.75,Math.min(1.7,(m.getZoom()-4.4)*.5));this.b=m.getBounds();this.e=m.getZoom();c.width=t.x*r;c.height=t.y*r;c.style.width=t.x+'px';c.style.height=t.y+'px';L.DomUtil.setTransform(c,m.containerPointToLayerPoint([0,0]),1);
  g.scale(r,r);g.fillStyle=getComputedStyle(m.getContainer()).getPropertyValue('--punto')||'#12609C';const T=this.tapa||[],inset=m.hasLayer(islas),p=(y,x)=>{const q=m.latLngToContainerPoint([y,x]);if(q.x<-4||q.y<-4||q.x>t.x+4||q.y>t.y+4||T.some(o=>q.x>o[0]&&q.x<o[2]&&q.y>o[1]&&q.y<o[3]))return;g.beginPath();g.arc(q.x,q.y,R,0,7);g.fill()};this.l.forEach(k=>{p(k.y,k.x);if(inset&&isla(k))p(k.y,k.x+CERCA)})}}))().addTo(mapa);
mapa.createPane('nombres').style.zIndex=610;
/* un centro con estrellas las lleva encima; los demás, una cruz; el hospital básico, una H */
const dicho=c=>{const r=recom(c);return `<b>${e(c.nom)}</b><br>${valoracion(c)}${r?.v?'<br>'+OPI[r.v]:''}${alerta(c)?'<br>Provincia en estado de excepción':''}`};
/* la marca de la plaza abierta ocupa el lugar de la suya */
const tapado=document.head.appendChild(document.createElement('style'));
const pin=(c,d)=>{const o=nota(c),r=recom(c),t=c.nom+', '+(o?num(o.v)+' de 5, '+cuantas(o.k):'sin opiniones');return L.marker([c.y,c.x+(d?CERCA:0)],{zIndexOffset:o?600:0,riseOnHover:true,icon:L.divIcon({className:'pinw',iconSize:[0,0],html:o?`<div data-c="${e(c.cod)}" class="pin ${opinion(c)}"><i></i>${num(o.v)}</div>`:`<div data-c="${e(c.cod)}" class="cz${c.t===5?' h':c.t===4?' p':''}">${c.t===5?'H':CRUZ}</div>`})}).on('add',m=>m.target.getElement()?.setAttribute('aria-label',t)).bindTooltip(()=>dicho(c),{offset:[0,o?-36:-12],direction:'top'}).on('click',()=>poniendo||abrir(c.cod))};
/* nombres de las provincias, con sus centros y su promedio */
const RP={};let Lista=[],junto=null,poniendo=false;
PROVS.p.forEach(p=>{if(p[1]!=='g')RP[p[0]]=L.marker([p[3],p[4]],{pane:'nombres',icon:L.divIcon({className:'np',iconSize:[0,0],html:'<span></span>'})}).on('click',ev=>poniendo||elegirProv(p[0],ev)).addTo(capaN)});
const deProv=p=>Lista.filter(c=>c.prov===p),media=l=>{let s=0,k=0;l.forEach(c=>{const o=nota(c);if(o)s+=o.v*o.k,k+=o.k});return k?{v:s/k,k}:null};
const dichoProv=p=>{const l=deProv(p),m=media(l);return `<b>${e(p)}</b><br>${l.length?l.length+(l.length===1?' centro':' centros'):'Sin resultados aquí'}${m?`<br>★ ${num(m.v)} en ${cuantas(m.k)}`:''}`};
function elegirProv(p,ev){if(sel)cerrarFicha();if(F.prov===p&&ev?.latlng)return mover(()=>mapa.setView(ev.latlng,Math.min(12,Math.floor(mapa.getZoom())+2),vuelo()));F.prov=p;if(vista!=='plazas')vista='plazas',marcar();vPlazas();const m=$('#mf');if(m)m.open=true;lado.scrollTop=0;encuadrar()}
/* si dos nombres se pisan, el de la provincia con menos centros se corre un poco, se queda solo con el nombre o se guarda; los puntos no pasan por debajo de las letras */
const CORRE=[[0,0],[0,-13],[0,13],[17,0],[-17,0],[20,14],[-20,14],[20,-14],[-20,-14],[0,24],[0,-24]];
function acomoda(){if(!lejos()||capaE.getLayers().length){polvo.tapa=[];return}const v=junto?[]:[...document.querySelectorAll('#mapa .leaflet-marker-pane .pinw>*')].map(x=>x.getBoundingClientRect()),nm=v.length,b0=mapa.getContainer().getBoundingClientRect(),cabe=el=>{const r=el.getBoundingClientRect();return v.some(o=>r.left<o.right+2&&r.right>o.left-2&&r.top<o.bottom-1&&r.bottom>o.top+1)?null:r};
  Object.values(RP).map(m=>[m.getElement()?.firstElementChild,m.k||0]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).forEach(([el])=>{let r=null;el.classList.remove('oc');
    for(const cor of[0,1]){el.classList.toggle('cor',!!cor);for(const[x,y]of CORRE){el.style.translate=x+'px '+y+'px';if(r=cabe(el))break}if(r)break}
    r?v.push(r):el.classList.add('oc')});
  polvo.tapa=v.slice(nm).map(r=>[r.left-b0.left,r.top-b0.top,r.right-b0.left,r.bottom-b0.top])}
/* al pedir las mejor valoradas se ven sus estrellas desde lejos: entran de la mejor a la peor mientras no se pisen */
function estrellas(si){capaE.clearLayers();$('#mapa').classList.toggle('conest',si);if(!si)return;const v=[],t=mapa.getSize(),m=innerWidth<760?14:34;
  for(const c of[...Lista].sort((a,b)=>F.opi==='mala'?peso(a)-peso(b):peso(b)-peso(a))){if(v.length>=m)break;if(F.res&&alerta(c))continue;if(isla(c)&&!mapa.hasLayer(islas))continue;const q=mapa.latLngToContainerPoint([c.y,c.x+(isla(c)?CERCA:0)]);if(q.x<30||q.x>t.x-30||q.y<44||q.y>t.y-10||v.some(o=>Math.abs(o.x-q.x)<62&&Math.abs(o.y-q.y)<36))continue;v.push(q);pin(c,isla(c)).addTo(capaE)}}
function dibuja(cambio){const l=Lista,uno=F.prov&&l.length&&l.every(c=>c.prov===F.prov)?F.prov:'',porEs=!!(F.res||F.opi&&F.opi!=='sin')&&vista==='plazas'&&!sel,j=lejos()&&!uno&&(l.length>60||porEs&&l.length>0);
  $('#mapa').classList.toggle('lejos',lejos());$('#mapa').classList.toggle('junto',j);
  for(const p in PRO){const x=PRO[p]._path?.classList;x?.toggle('si',p===uno);x?.toggle('no',!!uno&&p!==uno)}
  if(cambio||j!==junto){grupo.clearLayers();capaRI.clearLayers();if(!j){grupo.addLayers(l.map(c=>pin(c)));l.filter(isla).forEach(c=>pin(c,1).addTo(capaRI))}
   for(const p in RP){const d=deProv(p),m=j&&media(d);RP[p].k=d.length;const s=RP[p].getElement()?.firstElementChild;if(s)s.innerHTML=`<b>${e(LEMA(p))}</b>${j&&d.length?`<em>${d.length}${m?`<i></i>${num(m.v)}`:''}</em>`:''}`}}
  junto=j;estrellas(j&&porEs);acomoda();polvo.pon(lejos()?l:[]);clearTimeout(dibuja.t);if(!j&&lejos())dibuja.t=setTimeout(()=>{acomoda();polvo.d()},320)}
mapa.on('zoomend',()=>dibuja());mapa.on('dragend',()=>{if(capaE.getLayers().length)estrellas(true)});mapa.on('resize',()=>{acomoda();polvo.d()});document.fonts?.ready.then(()=>{acomoda();polvo.d()});
new MutationObserver(()=>polvo.d()).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
function pintar(l){Lista=l;dibuja(true)}

/* ---------- plazas ---------- */
function filtradas(){const q=n(F.q.trim()).split(/\s+/).filter(Boolean),o=CIU[F.ciu];
  let r=C.filter(c=>(!F.libre||libres(c).some((v,i)=>v>0&&(F.pl===''||i===+F.pl)))&&(!F.res||nota(c)?.v>=4)&&(!F.cli||clima(c)===F.cli)&&(!F.opi||opinion(c)===F.opi)&&(!F.acc||acceso(c)===F.acc)&&(!F.bon||c.z)&&(F.pl===''||(c.pl||[])[F.pl]>0)&&(!F.prov||c.prov===F.prov)&&(!F.tipo||(F.tipo==='24'?c.h==='24':c.t===+F.tipo))&&q.every(w=>c.q.includes(w)));
  if((F.res||F.opi&&F.opi!=='sin')&&!o)r.sort((a,b)=>alerta(a)-alerta(b)||(F.opi==='mala'?peso(a)-peso(b):peso(b)-peso(a)));else if(!o&&!q.length)r.sort((a,b)=>(F.libre?alerta(a)-alerta(b):0)||(pun(b)||0)-(pun(a)||0));
  if(o)r=r.map(c=>({c,d:km(o[0],o[1],c.y,c.x)})).filter(z=>!F.rad||z.d<=+F.rad).sort((a,b)=>a.d-b.d).map(z=>z.c);
  return r}
const pill=c=>{const o=nota(c),k=opinion(c);return `<span class="op ${k}">${valoracion(c)}</span>`};
const pillC=c=>{const k=clima(c);return k?`<span class="op ${k}">${CLI[k][0]} · ${c.alt.toLocaleString('es-EC')} m</span>`:''};
const pillA=c=>{const k=acceso(c);return (k?`<span class="op ${k}">${ACC[k][0]}</span>`:'')+(c.z?`<span class="op bono">Bono ${BON[c.z]} %</span>`:'')};
const fila=c=>{const k=de('contactos',c.cod).filter(x=>x.rol==='estuve').length,cl=clima(c);
  return `<li><button class="fila" data-ir="${e(c.cod)}"><b>${e(c.nom)}</b><span class="nt">${estr(nota(c)?.v)}${nota(c)?`<strong>${num(nota(c).v)}</strong> ${cuantas(nota(c).k)}${recom(c).v!=='pocas'?' · '+OPI[recom(c).v].toLowerCase():''}`:'Sin opiniones todavía'}</span>${plz(c)?`<span class="oferta">Cupos 2027 · ${plz(c)}</span>`:""}${libres(c).some(v=>v>0)?`<span class="oferta lib">Libres · ${libres(c).map((v,i)=>v>0?CAR[i]+" "+v:"").filter(Boolean).join(" · ")}</span>`:""}<span>${e(lugar(c))}${cl?' · '+CLI[cl][0]:''}${F.ciu?' · a '+kmt(km(CIU[F.ciu][0],CIU[F.ciu][1],c.y,c.x))+' de '+e(F.ciu):''}</span>${k||c.z||nivel(c)||acceso(c)==='dificil'||alerta(c)?'<br>':''}${nivel(c)?`<span class="tag ${nivel(c)}">${NIV[nivel(c)][0]}</span>`:''}${alerta(c)?'<span class="tag exc">Estado de excepción</span>':''}${acceso(c)==='dificil'?'<span class="tag d">Difícil acceso</span>':''}${c.z?`<span class="tag o">Bono ${BON[c.z]} %</span>`:''}${k?`<span class="tag v">${k} contacto${k>1?'s':''}</span>`:''}</button></li>`};
const PROV=[...new Set(C.map(c=>c.prov))].sort((a,b)=>a.localeCompare(b,'es'));
const mas=()=>F.opi||F.prov||F.tipo||F.ciu;
function vPlazas(){
  panel.innerHTML=`<h1>¿Dónde te tocó la rural?</h1><p class="sub">Escribe tu plaza o toca un punto del mapa.</p>
  <input class="busca" id="q" type="search" placeholder="Nombre, cantón o unicódigo" aria-label="Buscar plaza" value="${e(F.q)}">
  <h2 class="rot">Tu carrera</h2><div class="chips carrera" role="group" aria-label="Tu carrera">${CAR.map((x,i)=>`<button class="chip" data-car="${i}" aria-pressed="${F.pl===String(i)}">${x}</button>`).join('')}</div>
  ${hayCorte||C.some(nota)?`<div class="chips">${hayCorte?`<button class="chip" data-libre aria-pressed="${!!F.libre}">Con plazas libres</button>`:''}${C.some(nota)?`<button class="chip" data-res aria-pressed="${!!F.res}"><i class="e1"></i>Mejor valoradas</button>`:''}</div>`:''}
  <h2 class="rot">Clima y acceso</h2><div class="desliza"><div class="chips" role="group" aria-label="Clima">${Object.entries(CLI).map(([k,[t,c]])=>`<button class="chip" data-cli="${k}" aria-pressed="${F.cli===k}">${t}</button>`).join('')}</div>
  <div class="chips" role="group" aria-label="Acceso y bono">${Object.entries(ACC).map(([k,[t,c]])=>`<button class="chip" data-acc="${k}" aria-pressed="${F.acc===k}">${t}</button>`).join('')}<button class="chip" data-bon aria-pressed="${!!F.bon}">Con bono geográfico</button></div></div>
  <details id="mf"${mas()?' open':''} style="margin:0 0 4px"><summary>Más filtros</summary><div class="filtros"><select data-f="opi" aria-label="Opinión">${opt('','Opinión',F.opi)+Object.entries(OPI).map(([k,v])=>opt(k,v,F.opi)).join('')}</select>
  <select data-f="prov" aria-label="Provincia">${opt('','Provincia',F.prov)+PROV.map(p=>opt(p,p,F.prov)).join('')}</select>
  <select data-f="tipo" aria-label="Tipo">${opt('','Tipo',F.tipo)+opt('1','Centro tipo A',F.tipo)+opt('2','Centro tipo B',F.tipo)+opt('3','Centro tipo C',F.tipo)+opt('5','Hospital básico',F.tipo)+opt('4','Puesto de salud',F.tipo)+opt('0','Centro sin tipo indicado',F.tipo)+opt('24','Atienden 24 horas',F.tipo)}</select>
  <select data-f="ciu" aria-label="Cerca de">${opt('','Cerca de…',F.ciu)+Object.keys(CIU).map(p=>opt(p,'Cerca de '+p,F.ciu)).join('')}</select>${F.ciu?`<select data-f="rad" aria-label="Distancia">${opt('','Cualquier distancia',F.rad)+[15,30,60,100].map(k=>opt(k,'Hasta '+k+' km',F.rad)).join('')}</select>`:''}</div></details>
  ${P.fav.length?`<details><summary>Mis plazas guardadas (${P.fav.length})</summary><div>${comparar()}</div></details>`:''}
  ${mios().length?`<details><summary>Lo que publiqué (${mios().length})</summary><div>${mios().map(cMio).join('')}</div></details>`:''}
  <div id="res"></div><p class="cuenta" style="margin-top:20px">¿No aparece tu centro?</p><button class="b ch" data-nuevo>Agregar un centro</button><p class="fuente">Mapa gratuito · Oferta 2027 del <a href="https://www.salud.gob.ec/ano-de-salud-rural-periodo-enero-diciembre-2027/" target="_blank" rel="noopener">Ministerio de Salud Pública</a>. ${hayCorte?'Plazas libres: nuestra cuenta con la lista oficial del '+fechaCorte+'.':'Cupos disponibles por confirmar.'}</p>`;
  $('#q').oninput=x=>{F.q=x.target.value;clearTimeout(vPlazas.t);clearTimeout(vPlazas.m);vPlazas.t=setTimeout(resultados,150);vPlazas.m=setTimeout(encuadrar,800)};
  $('#q').onkeydown=x=>{if(x.key==='Enter'){clearTimeout(vPlazas.t);clearTimeout(vPlazas.m);resultados();encuadrar();if(innerWidth<760)x.target.blur()}};
  const marca=()=>{panel.querySelectorAll('[data-cli]').forEach(b=>b.setAttribute('aria-pressed',F.cli===b.dataset.cli));panel.querySelectorAll('[data-acc]').forEach(b=>b.setAttribute('aria-pressed',F.acc===b.dataset.acc));panel.querySelector('[data-bon]').setAttribute('aria-pressed',!!F.bon);panel.querySelector('[data-libre]')?.setAttribute('aria-pressed',!!F.libre);panel.querySelector('[data-res]')?.setAttribute('aria-pressed',!!F.res);panel.querySelectorAll('[data-car]').forEach(b=>b.setAttribute('aria-pressed',F.pl===b.dataset.car));resultados();encuadrar()};
  panel.querySelectorAll('[data-cli]').forEach(b=>b.onclick=()=>{F.cli=F.cli===b.dataset.cli?'':b.dataset.cli;marca()});
  panel.querySelectorAll('[data-car]').forEach(b=>b.onclick=()=>{F.pl=F.pl===b.dataset.car?'':b.dataset.car;marca()});
  panel.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{F.acc=F.acc===b.dataset.acc?'':b.dataset.acc;marca()});panel.querySelector('[data-bon]').onclick=()=>{F.bon=F.bon?'':1;marca()};const bl=panel.querySelector('[data-libre]');if(bl)bl.onclick=()=>{F.libre=F.libre?'':1;marca()};const br=panel.querySelector('[data-res]');if(br)br.onclick=()=>{F.res=F.res?'':1;marca()};
  panel.querySelectorAll('[data-f]').forEach(s=>s.onchange=()=>{F[s.dataset.f]=s.value;if(!F.ciu)F.rad='';else if(s.dataset.f==='ciu'&&!F.rad)F.rad='30';if(s.dataset.f==='ciu'){vPlazas();panel.querySelector('[data-f=ciu]').focus()}else resultados();encuadrar()});
  resultados()}
/* si buscan un hospital u otro lugar que no se muestra, se dice en vez de dejar la duda */
const oculto=q=>{const w=n(q.trim()).split(/\s+/).filter(Boolean),o=w.length&&TODOS.find(c=>!MUESTRA.has(c.t)&&w.every(z=>n(c.nom+' '+c.can+' '+c.cod).includes(z)));return o?`<b>${e(o.nom)}</b> (${e(o.can)}) es ${o.t===10?'una unidad anidada':o.t===9?'un centro especializado':'otro tipo de hospital'}. Este mapa muestra puestos, centros de salud y hospitales básicos.`:''};
function resultados(){const r=filtradas(),f=F.q||F.cli||F.acc||F.bon||F.libre||F.res||mas(),t=r.reduce((s,c)=>s+(F.libre?nLib(c):F.pl===''?0:c.pl[F.pl]),0);pintar(r);
  const cab=`${r.length.toLocaleString('es-EC')} centro${r.length===1?'':'s'}${F.libre?` · ${t.toLocaleString('es-EC')} plaza${t===1?'':'s'} libre${t===1?'':'s'}${F.pl===''?'':' de '+CAR[F.pl]}`:F.pl===''?'':` · ${t.toLocaleString('es-EC')} cupos de ${CAR[F.pl]} en la oferta 2027`}`;
  $('#res').innerHTML=!r.length?`<div class="vacio"><p>${oculto(F.q)||'No encontramos nada así. Prueba con el cantón o quita un filtro.'}</p></div>`:`<p class="cuenta">${cab}</p>${F.libre?'<div class="aviso-seg" role="note"><b>Que esté libre no quiere decir que te convenga</b><p>Algunas quedaron vacías por la inseguridad o por lo lejos que están. Antes de pedir un cambio, habla con alguien que ya estuvo ahí y pregunta por la seguridad en tu oficina técnica.</p></div>':''}${F.res?'<p class="orden">Primero las que tienen mejor nota y más opiniones. Las de provincias en estado de excepción van al final y no se destacan en el mapa. Las estrellas no miden la seguridad: pregunta a quien ya estuvo.</p>':''}`+(f?`<ul class="lista">${r.slice(0,40).map(fila).join('')}</ul>${r.length>40?'<p class="cuenta">Se muestran 40. Escribe más para afinar.</p>':''}`:`<h2 class="rot">Elige una provincia</h2><div class="provs">${PROV.map(p=>{const l=r.filter(c=>c.prov===p);return l.length?`<button data-prov="${e(p)}">${e(p)}<span>${F.pl===''?l.length:l.reduce((s,c)=>s+c.pl[F.pl],0)}</span></button>`:''}).join('')}</div>`);
  $('#res').querySelectorAll('[data-prov]').forEach(b=>b.onclick=()=>{F.prov=b.dataset.prov;vPlazas();$('#mf').open=true;lado.scrollTop=0;encuadrar()})}
function encuadrar(){const r=filtradas(),k=r.filter(c=>c.x>-85);if(!r.length)return;movido=false;
  /* si hay centros en el continente y en las islas, manda el continente; las islas siguen en su recuadro */
  mover(()=>r.length===C.length?enmarcar(CONT):enmarcar(L.latLngBounds((k.length?k:r).map(c=>[c.y,c.x])).pad(.08),{maxZoom:15}))}
function comparar(){const t=P.fav.map(k=>POR.get(k)).filter(Boolean).slice(0,4),f=(a,g)=>`<tr><th scope="row">${a}</th>${t.map(c=>`<td>${g(c)}</td>`).join('')}</tr>`;
  return `<div class="tabla"><table><thead><tr><td></td>${t.map(c=>`<th scope="col"><button class="volver" data-ir="${e(c.cod)}" style="margin:0;text-align:left">${e(c.nom)}</button></th>`).join('')}</tr></thead><tbody>${f('Estrellas',c=>valoracion(c))+f('La recomiendan',c=>recom(c)?recom(c).p+' %<br>'+OPI[recom(c).v]:'Sin dato')+f('Según el mapa',c=>nivel(c)?NIV[nivel(c)][0]:'Sin dato')+f('Seguridad',c=>alerta(c)?'Provincia en estado de excepción':'Pregunta a quien estuvo')+f('Clima',c=>clima(c)?CLI[clima(c)][0]:'Sin dato')+f('Acceso',c=>acceso(c)?ACC[acceso(c)][0]+'<br>'+e(porque(c)):'Sin dato')+f('Bono',c=>c.z?BON[c.z]+' %':'No consta')+f('Oferta 2027',c=>plz(c)||'Sin oferta registrada')+f('Libres',c=>hayCorte&&plz(c)?disponibilidad(c):'Sin confirmar')+f('Cantón',c=>e(c.can))+f('Horario',c=>c.h?c.h+' horas':'Sin dato')+f('Contactos',c=>de('contactos',c.cod).filter(x=>x.rol==='estuve').length)}</tbody></table></div>`}

/* ---------- contactos ---------- */
const NOM={contacto:'Contacto',resena:'Reseña',dato:'Dato del centro',nuevo:'Centro nuevo',cuentan:'Lo que nadie te dice'},rev=x=>ok(x)?'':'<span class="tag e">En revisión</span>';
const cMio=({k,x})=>{const c=POR.get(x.cod);return `<div class="carta"><b>${NOM[x.clase]}</b> ${rev(x)}<br>${c?`<button class="volver" data-ir="${e(x.cod)}">${e(c.nom)}, ${e(c.can)}</button>`:e(x.nombre+', '+x.canton)}<div class="pie"><span></span>${quitar(k,x)}</div></div>`};
function numeroWA(valor){
 const n=valor.trim().replace(/[\s().-]/g,'');
 if(/^09\d{8}$/.test(n))return '593'+n.slice(1);
 if(/^\+?5939\d{8}$/.test(n))return n.replace('+','');
 return /^\+(?!593)[1-9]\d{7,14}$/.test(n)?n.slice(1):'';
}
const urlRed=x=>x.red==='WhatsApp'?'https://wa.me/'+encodeURIComponent(x.usuario):(x.red==='Instagram'?'https://www.instagram.com/':'https://www.tiktok.com/@')+encodeURIComponent(x.usuario.replace(/^@/,''));
const quitar=(k,x)=>x.mio||admin?`<button class="quitar" data-quitar="${k}:${e(x.id)}">Quitar</button>`:`<button class="quitar" data-rep="${e(x.id)}">Reportar</button>`;
const sello=x=>x.ver?'<span class="tag v">Perfil comprobado</span>':conSol?'<span class="tag e">Sin comprobar</span>':'';
const nomC=x=>x.usuario?(x.red==='WhatsApp'?'WhatsApp':'@'+e(x.usuario.replace(/^@/,''))):'Contacto por '+e(x.red);
/* «Solicito contacto»: el celular solo le llega a quien está anotado en ese centro como «ya estuve» o «estoy ahí» (lo decide la base) */
const cBusco=(x,p)=>{const c=POR.get(x.cod);return `<div class="carta">${p?`<button class="volver" data-ir="${e(x.cod)}" style="margin:0;text-align:left">${e(c.nom)}, ${e(c.can)}</button><br>`:''}<b>${x.mio?'Tu solicitud':e(x.carrera)}</b><br><span class="tag a">${ROL.busco}</span>${x.nota?`<p>${e(x.nota)}</p>`:''}<div class="pie">${x.mio?`<span class="cuenta" style="margin:0">Tu número: +${e(x.usuario)}. Lo ve quien esté anotado en este centro, durante 90 días.</span>`:x.usuario?`<span class="acc" style="margin:0"><a class="b p ch" target="_blank" rel="noopener noreferrer" href="${e(urlRed(x))}">Escribir por WhatsApp</a><a class="b ch" href="tel:+${e(x.usuario)}">Llamar</a></span>`:`<button class="b ch" data-form="contacto:estuve">Yo estuve aquí</button>`}${quitar('contactos',x)}</div></div>`};
/* un grupo de WhatsApp por centro: lo crea la primera persona y queda ahí; el enlace solo llega a quien tiene cuenta */
const entrar=g=>g.enlace?`<a class="b p" target="_blank" rel="noopener noreferrer" href="${e(g.enlace)}">Entrar al grupo</a>`:`<button class="b p" data-form="grupo:">Entrar al grupo</button>`;
const cGrupo=cod=>{const g=G.get(cod),h='<div class="busco grupo"><h2>Grupo de WhatsApp de este centro</h2>';
  return !g||g.oculto&&!g.mio&&!admin?h+'<p>Todavía no hay grupo. La primera persona lo crea y queda aquí para quienes vengan después.</p><button class="b p" data-form="grupo:">Crear el grupo</button></div>'
  :h+`<p>${g.oculto?'Varias personas avisaron que este enlace no sirve. Cámbialo por uno nuevo.':'Para quienes van, están o ya estuvieron aquí. Al entrar, el grupo verá tu número.'}</p><div class="acc">${entrar(g)}</div><div class="pie">${g.mio?'<button class="quitar" data-form="grupo:cambiar">Cambiar el enlace</button>':`<button class="quitar" data-grep="${e(g.id)}">Reportar o avisar que no sirve</button>`}${admin?`<button class="quitar" data-gno="${e(g.id)}">Quitar</button>`:''}</div></div>`};
const buscan=cod=>de('contactos',cod).filter(x=>x.rol==='busco');
const cContacto=(x,p)=>{if(x.rol==='busco')return cBusco(x,p);const c=POR.get(x.cod);return `<div class="carta">${p?`<button class="volver" data-ir="${e(x.cod)}" style="margin:0;text-align:left">${e(c.nom)}, ${e(c.can)}</button><br>`:''}<b>${nomC(x)}</b> · ${e(x.carrera)}${x.anio?' · '+e(x.anio):''}<br><span class="tag ${x.rol==='voy'?'':'v'}">${ROL[x.rol]}</span>${sello(x)}${x.nota?`<p>${e(x.nota)}</p>`:''}<div class="pie">${x.usuario?`<a class="b ch" target="_blank" rel="noopener noreferrer" href="${e(urlRed(x))}">Escribir por ${e(x.red)}</a>`:x.sol?'<span class="cuenta" style="margin:0">Solicitud enviada. Si acepta, verás aquí su contacto.</span>':`<button class="b p ch" data-form="solicitar:${e(x.id)}">Solicitar contacto</button>`}${quitar('contactos',x)}</div></div>`};
/* quien pide y quien recibe ven el contacto del otro solo cuando se acepta */
const cSol=x=>{const c=POR.get(x.cod);return `<div class="carta"><b>${e(x.datos.carrera)}</b> quiere preguntarte por <b>${e(c?c.nom:'tu plaza')}</b><br>${sello(x)}${x.datos.nota?`<p>${e(x.datos.nota)}</p>`:''}<div class="pie">${x.estado==='aceptada'?`<a class="b ch" target="_blank" rel="noopener noreferrer" href="${e(urlRed(x.datos))}">Escribir por ${e(x.datos.red)}</a>`:`<span class="acc" style="margin:0"><button class="b p ch" data-si2="${e(x.id)}">Aceptar</button><button class="b ch" data-no2="${e(x.id)}">No, gracias</button></span>`}</div></div>`};
const vPerfil=()=>{const v=YO.ver;if(!conSol)return '';
  return `<div class="bloque"><h3>Tu perfil</h3>${!v||v.estado==='rechazado'?`<div class="vacio"><p>${v?'No encontramos el código en tu perfil. Puedes intentarlo otra vez.':'Comprueba que tu cuenta de TikTok o Instagram es tuya. Quien lea tu contacto verá la marca «Perfil comprobado».'}</p><button class="b ch" data-form="verificar:">Comprobar mi perfil</button></div>`:v.estado==='aprobado'?`<div class="vacio"><p><span class="tag v">Perfil comprobado</span> @${e(v.perfil.replace(/^@/,''))} en ${e(v.red)}</p></div>`:`<div class="vacio"><p>Pon este código en la biografía de <b>@${e(v.perfil.replace(/^@/,''))}</b> en ${e(v.red)}. Déjalo ahí hasta que lo revisemos; después puedes borrarlo.</p><p class="codigo">${e(v.codigo)}</p><button class="b ch" data-copia="${e(v.codigo)}">Copiar código</button> <button class="quitar" data-form="verificar:">Cambiar de cuenta</button></div>`}</div>`};
function vContactos(){
  const van=new Set(D.contactos.filter(x=>x.rol==='voy'||x.rol==='busco').map(x=>x.cod)),par=[...van].filter(k=>D.contactos.some(x=>x.cod===k&&x.rol==='estuve'));
  panel.innerHTML=`<h1>Habla con alguien de tu plaza</h1><p class="sub">${conSol?'Quien ya hizo la rural se anota en su plaza. Su usuario no se muestra: tú lo solicitas y esa persona decide.':'Quien ya hizo la rural deja su usuario. Quien llega le escribe.'}</p><div class="acc"><button class="b p" data-form="contacto:estuve">Ya hice la rural</button><button class="b" data-form="contacto:voy">Me toca ir</button><button class="b" data-form="busco:">Solicito contacto</button></div>
  ${(l=>l.length?`<div class="bloque"><h3>Te están buscando</h3><p class="sub">Dejaron su número para hablar con alguien de tu centro.</p>${l.map(x=>cBusco(x,1)).join('')}</div>`:'')(D.contactos.filter(x=>x.rol==='busco'&&x.usuario&&!x.mio))}
  ${par.length?`<div class="bloque"><h3>Ya se pueden conocer</h3><p class="sub">En estas plazas hay alguien que va y alguien que ya estuvo.</p><ul class="lista">${par.map(k=>fila(POR.get(k))).join('')}</ul></div>`:''}
  ${YO.sol.length?`<div class="bloque"><h3>Solicitudes para ti</h3>${YO.sol.map(cSol).join('')}</div>`:''}
  <div class="bloque"><h3>Grupos de WhatsApp</h3>${(l=>l.length?`<p class="sub">Uno por centro. Toca el tuyo para entrar.</p><ul class="lista">${l.slice(0,40).map(g=>fila(POR.get(g.cod))).join('')}</ul>${l.length>40?'<p class="cuenta">Se muestran 40. Busca tu centro en «Plazas».</p>':''}`:vacio('Todavía no hay grupos. Crea el de tu centro y quedará para los que vengan después.'))([...G.values()].filter(g=>!g.oculto))}<div class="acc"><button class="b ch" data-form="grupo:">Crear el grupo de mi centro</button></div></div>
  <div class="bloque"><h3>Personas</h3>${D.contactos.length?D.contactos.map(x=>cContacto(x,1)).join(''):vacio('Todavía no hay nadie. Empieza tú: quien llegue a tu plaza te va a encontrar.')}</div>${vPerfil()}<p class="consejo"><b>Cuídate de las estafas:</b> nadie debe pedirte dinero, tu cédula ni claves por darte información de una plaza. Si pasa, usa «Reportar».</p>`;
  pintar(C.filter(c=>G.has(c.cod)||D.contactos.some(x=>x.cod===c.cod)))}
/* lo que publicaron otras páginas: aparte de las reseñas y sin nota */
const MESES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
function enWeb(c){const I=window.INTERNET;if(!I)return'';const A=I.a[c.cod]||[],C=(I.c[c.prov+'|'+c.can]||[]).filter(k=>!A.includes(k)),f=x=>{const[a,m,d]=x.split('-');return d?`${+d} de ${MESES[m-1]} de ${a}`:a},viejo=x=>+x.slice(0,4)<=new Date().getFullYear()-3;
 const una=k=>{const n=I.N[k];return`<article class="enw"><p>${e(n.x)}</p><a href="${e(n.u)}" target="_blank" rel="noopener noreferrer">${e(n.m)}, ${f(n.f)}</a>${viejo(n.f)?' <span>Es antigua: puede haber cambiado.</span>':''}</article>`};
 return`<div class="bloque enweb"><h3>En otras páginas</h3>${A.map(una).join('')}${C.length?`${A.length?`<h4>Del cantón ${e(c.can)}</h4>`:''}${C.map(una).join('')}`:''}<details><summary>De la rural en todo el país</summary><div>${I.p.map(una).join('')}</div></details></div>`}
/* ---------- ficha de una plaza ---------- */
/* la nota, qué tanto la recomiendan y cómo se repartieron las estrellas. De otros mapas solo se toman los números y se dice de dónde salen */
function bNota(c){const o=nota(c);if(!o)return'<b class="nada">Sin opiniones todavía</b><span>Si ya estuviste aquí, la primera nota puede ser la tuya.</span>';
 const v=votos(c),r=recom(c),x=OM.c[c.cod]?.reduce((a,b)=>a+b,0)||0,mx=Math.max(...v);
 return`<div class="nota"><p class="gde">${num(o.v)}<small>de 5</small></p>${estr(o.v)}<span>${cuantas(o.k)} de rurales</span></div>
 <ul class="rep" aria-label="Cómo se reparten las estrellas">${[5,4,3,2,1].map(i=>`<li aria-label="${i} estrellas: ${v[i-1]}"><span>${i}</span><i><u style="--p:${v[i-1]/mx}"></u></i><em>${v[i-1]}</em></li>`).join('')}</ul>
 <div class="reco ${r.v}"><p><b>${r.v==='pocas'?'Pocas opiniones':OPI[r.v]}</b>${r.v==='pocas'?`${v[3]+v[4]} de ${o.k} le ${v[3]+v[4]===1?'puso':'pusieron'} 4 o 5 estrellas. Todavía no alcanza para sacar una conclusión.`:`${r.p} de cada 100 le pusieron 4 o 5 estrellas.`}</p></div>
 ${x?`<p class="deotros">${x===o.k?'Son':x+' de ellas son'} estrellas que rurales pusieron en ${OM.w.map(([t,u])=>`<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(t)}</a>`).join(' y ')}. No podemos comprobar quién puso cada una; ahí puedes leer sus comentarios.</p>`:''}`}
let yLista=0;
const entra=x=>panel.animate(quieto?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});
/* cada ficha abierta desde la lista cuenta como una página: el botón atrás del teléfono regresa a la lista */
function abrir(cod,volar=true,paso=true){clearTimeout(vPlazas.t);clearTimeout(vPlazas.m);const c=POR.get(cod);if(!c)return;const otra=sel!==cod;if(sel===null)yLista=lado.scrollTop;
  history[otra&&sel===null&&paso&&listo?'pushState':'replaceState'](otra&&sel===null&&paso&&listo?{ficha:1}:history.state,'','#p='+cod);sel=cod;if(otra)capaS.clearLayers();
  const anteriores=de('contactos',cod).filter(x=>x.rol==='estuve'),rs=de('resenas',cod),bs=rs.filter(x=>x.bono==='si'||x.bono==='no'),ap=de('aportes',cod),fv=P.fav.includes(cod),suyo=mios().filter(({x})=>x.cod===cod&&!ok(x));
  const refs=ap.filter(x=>x.ref);
  const vec=(k,f)=>D[k].filter(x=>x.cod!==cod&&ok(x)&&POR.has(x.cod)&&f(x)).map(x=>({x,d:dis(c,POR.get(x.cod))})).filter(z=>z.d<=30).sort((a,b)=>a.d-b.d).slice(0,2);
  const h=TODOS.filter(x=>x.t>=5&&x.t<=8&&x.cod!==c.cod).map(x=>({x,d:dis(c,x)})).sort((a,b)=>a.d-b.d)[0];
  panel.innerHTML=`<button class="volver" id="atras">${IC.atras}Volver</button><h1>${e(c.nom)}</h1><p class="sub">${e([c.par!==c.can?c.par:'',c.can,c.prov].filter(Boolean).join(', '))}</p>
  <div class="votada">${bNota(c)}
   ${(y=>`<div class="vota" role="group" aria-label="Valorar esta plaza"><span>${y?'Tu nota. Toca otra estrella para cambiarla.':'Si ya hiciste tu rural aquí, toca una estrella.'}</span><div>${[1,2,3,4,5].map(i=>`<button type="button" data-form="resena:${i}"${y&&i<=+y.nota?' class="on"':''} aria-label="${i} de 5 estrellas"></button>`).join('')}</div></div>`)(D.resenas.find(x=>x.mio&&x.cod===cod))}</div>
  ${pun(c)?`<div class="punt"><h2>${NIV[nivel(c)][0]}</h2><ul>${[['Llegar',acceso(c)?ACC[acceso(c)][0].replace(/ ?acceso ?/i,''):'Sin dato',acceso(c)==='dificil'?'dura':'facil'],['Servicios cerca',...grado(c,2,['Varios','Algunos','Pocos'])],['Hospital público',...grado(c,3,['Cerca','A media distancia','Lejos'])]].map(([t,v,k])=>`<li>${t}<b class="${k}">${e(v[0].toUpperCase()+v.slice(1))}</b></li>`).join('')}</ul><small>Son datos del mapa, no la opinión de nadie. Pueden faltar servicios. <b>No mide la seguridad del sector.</b></small></div>`:''}
  <div class="aviso-seg${alerta(c)?'':' leve'}" role="note"><b>${alerta(c)?'Provincia en estado de excepción por violencia':'Pregunta por la seguridad'}</b><p>${alerta(c)?`Vigente hasta febrero de 2027 (<a href="${EXCEP.link}" target="_blank" rel="noopener">Decreto 558</a>). El riesgo cambia de un sector a otro: pregunta a quien ya estuvo cómo es llegar, moverse y vivir ahí.`:'Este mapa no mide la inseguridad. Habla con quien ya estuvo antes de viajar o de pedir la plaza.'} Si te amenazan, llama al 911 y avisa a tu oficina técnica.</p></div>
  <div>${pillC(c)}${pun(c)?'':pillA(c)}${pun(c)&&c.z?`<span class="op bono">Bono ${BON[c.z]} %</span>`:''}</div>${c.aprox?'<p class="cuenta">Ubicación aproximada: el Ministerio todavía no publica sus coordenadas.</p>':''}
  <div class="acc ppal"><button class="b p" data-form="contacto:voy">Me tocó aquí</button><button class="b" data-form="contacto:estuve">Ya estuve aquí</button><button class="b fav" id="fav" aria-pressed="${fv}" aria-label="${fv?'Guardada':'Guardar'}">${IC.fav}<span>${fv?'Guardada':'Guardar'}</span></button></div>
  ${(l=>`<div class="busco"><h2>¿Buscas a alguien de este centro?</h2>${l.some(x=>x.mio)?'':de('contactos',cod).some(x=>x.mio&&(x.rol==='estuve'||x.rol==='estoy'))?`<p>${l.length?'Estas personas quieren hablar contigo.':'Cuando alguien busque contacto aquí, verás su número en este espacio.'}</p>`:'<p>Deja tu número y te escribirá quien esté o haya estado aquí.</p><button class="b p" data-form="busco:">Solicito contacto</button>'}${l.map(x=>cBusco(x)).join('')}</div>`)(buscan(cod))}
  ${cGrupo(cod)}
  <details id="anteriores" style="margin:16px 0"><summary style="color:#13588b;font-weight:700;cursor:pointer">Contactar a rurales anteriores</summary>
  ${anteriores.length?anteriores.map(x=>cContacto(x)).join(''):vacio('Aún nadie que haya hecho la rural en esta plaza ha compartido su contacto.','<button class="b ch" id="pedir">Copiar mensaje para preguntar</button>')}</details>
  ${plz(c)?`<div class="cupos" role="group" aria-label="Cupos en la oferta 2027">${CAR.map((x,i)=>`<div class="${c.pl[i]?'':'no'}"><b>${c.pl[i]||0}</b><span>${x}</span>${c.pl[i]&&libres(c)[i]!=null?`<em class="${libres(c)[i]?'si':''}">${libres(c)[i]===0?'Llena':libres(c)[i]===1?'1 libre':libres(c)[i]+' libres'}</em>`:''}</div>`).join('')}</div><p class="cuenta">Plazas de la oferta 2027.${hayCorte?` Las libres salen de la lista oficial del ${fechaCorte}. Pregunta en tu oficina técnica si todavía se pueden pedir.`:''}</p>`:'<p class="cuenta">Este centro no consta en la oferta 2027.</p>'}
  <dl class="datos"><div><dt>Acceso</dt><dd>${e(porque(c))}<small style="font-weight:400">${rs.filter(x=>x.acc).length?`Según rurales: ${rs.filter(x=>x.acc==='dificil').length} difícil, ${rs.filter(x=>x.acc==='normal').length} normal`:'Estimado, sin contar buses ni lluvia'}</small></dd></div><div><dt>Bono geográfico</dt><dd>${c.prov==='Galápagos'?'Galápagos tiene su propia tabla':c.z?`${BON[c.z]} % más de sueldo`:'No consta en la lista'}<small style="font-weight:400">${bs.length?`Rurales que lo cobraron: ${bs.filter(x=>x.bono==='si').length} de ${bs.length}`:c.z?`Zona ${c.z}, listas oficiales de 2012 y 2014. Confirma si lo están pagando`:c.prov==='Galápagos'?'':'Pregunta en tu oficina técnica'}</small></dd></div><div><dt>Cómo llegar</dt><dd><a class="tel" href="https://www.google.com/maps/dir/?api=1&destination=${c.y},${c.x}" target="_blank" rel="noopener noreferrer">Abrir ruta</a></dd></div><div><dt>Unicódigo</dt><dd>${c.nuevo?'Sin confirmar':e(c.cod)}</dd></div><div><dt>Tipo</dt><dd>${TIPOS[c.t]}${c.t===0&&!c.nuevo?'<small style="font-weight:400">El Ministerio no indica si es A, B o C</small>':''}</dd></div><div><dt>Horario</dt><dd>${c.h?c.h+' horas':'Sin dato'}</dd></div></dl>
  ${cCuentan(cod)}
  <div class="bloque"><h3>Reseñas</h3>${rs.length?rs.map(x=>cRes(x)).join(''):vacio('Todavía nadie escribió una reseña en Prasy.')}<div class="acc"><button class="b ch" data-form="resena:">Escribir una reseña</button>${FO.hay?`<button class="b ch" data-fo="ir:${e(cod)}">Preguntar en el foro de ${e(c.prov)}</button>`:''}</div></div>
  ${enWeb(c)}
  <details id="dl1"><summary>Cómo llegar</summary><div>${refs.map(x=>`<div class="carta"><b>Referencia:</b> ${e(x.ref)}</div>`).join('')}${c.dir?`<p style="margin:0 0 8px">${e(c.dir)}</p>`:''}<label>Salgo desde <select id="casa" style="padding:8px;border:1.5px solid #B9CAD6;border-radius:12px;background:#fff">${Object.keys(CIU).map(k=>opt(k,k,P.casa)).join('')}</select></label><p id="ruta" aria-live="polite"></p><a class="b ch" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${c.y},${c.x}">Abrir en Google Maps</a><p class="cuenta">Hospital público más cercano: <b>${e(h.x.nom)}</b> (${e(h.x.can)}), a ${kmt(h.d)} en línea recta.</p></div></details>
  <details id="dl2"><summary>Qué hay alrededor</summary><div id="alr" aria-live="polite"></div></details>
  <details id="dl3"><summary>El clima esta semana</summary><div id="cli" aria-live="polite"></div></details>
  <div class="acc" style="margin-top:20px"><button class="b" id="tarj">Tarjeta para mis historias</button><button class="b" id="comp">Compartir</button></div>
  <button class="volver" data-form="dato:">Agregar referencia para llegar</button>${suyo.length?`<div class="bloque"><h3>Lo que enviaste</h3><p class="cuenta">Solo tú lo ves hasta que lo aprobemos.</p>${suyo.map(cMio).join('')}</div>`:''}`;
  if(otra){lado.scrollTop=0;if(listo)entra(10)}
  $('#atras').onclick=()=>history.state?.ficha?history.back():cerrarFicha();
  $('#fav').onclick=ev=>{const b=ev.currentTarget,si=!P.fav.includes(cod),t=si?'Guardada':'Guardar';P.fav=si?[...P.fav,cod]:P.fav.filter(k=>k!==cod);guardar();llevar();b.setAttribute('aria-pressed',si);b.setAttribute('aria-label',t);b.lastChild.textContent=t;if(si){pronostico(c);if(puedeSin)guardarSin().then(o=>aviso(o?'Guardada. La abres sin internet en «Mi rural»':'Guardada en «Mi rural»'));else aviso('Guardada en «Mi rural»')}};
  $('#comp').onclick=()=>copiar(`${c.nom} (${lugar(c)})\n${location.href}`,'Enlace copiado');
  $('#tarj').onclick=()=>tarjeta(c);
  const pe=$('#pedir');if(pe)pe.onclick=()=>copiar(`¿Alguien que haya hecho la rural en ${c.nom} (${lugar(c)})? 🙋 Me toca ir y quiero hacerle unas preguntas.`,'Mensaje copiado para compartir');
  $('#dl1').ontoggle=ev=>ev.target.open&&ruta(c);$('#casa').onchange=x=>{P.casa=x.target.value;guardar();ruta(c)};
  $('#dl2').ontoggle=ev=>ev.target.open&&alrededor(c);$('#dl3').ontoggle=ev=>ev.target.open&&semana(c);
  if(anillo)anillo.remove();tapado.textContent=`#mapa [data-c="${CSS.escape(cod)}"]{opacity:0}`;anillo=L.marker([c.y,c.x],{interactive:false,keyboard:false,zIndexOffset:2000,icon:L.divIcon({className:'elw',iconSize:[0,0],html:`<div class="elegido"><svg viewBox="0 0 48 60" aria-hidden="true"><path d="M24 2C12 2 3 11 3 23c0 14.500 15 24.500 19.500 34a1.700 1.700 0 0 0 3 0C30 47.500 45 37.500 45 23 45 11 36 2 24 2z"/></svg>${c.t===5?'<b>H</b>':CRUZ}</div>`})}).addTo(mapa);
  if(volar)mover(()=>mapa.setView([c.y,c.x],Math.max(mapa.getZoom(),15),vuelo()))}
const cRes=(x,s)=>`<div class="carta"><b role="img" aria-label="${e(x.nota)} de 5">${estr(+x.nota)}</b>${x.carrera?' · '+e(x.carrera):''}<br>${[['Señal',x.senal],['Vivienda',x.viv],['Transporte',x.tra]].filter(a=>a[1]).map(([k,v])=>`<span class="tag">${k}: ${e(v)}</span>`).join('')}${x.acc?`<span class="tag">Llegar: ${x.acc==='dificil'?'difícil':'normal'}</span>`:''}${x.bono?`<span class="tag">Bono: ${x.bono==='si'?'sí':'no'}</span>`:''}${x.bueno?`<p>${e(x.bueno)}</p>`:''}${x.dificil?`<p><b>Lo difícil:</b> ${e(x.dificil)}</p>`:''}${s===1?'':quitar('resenas',x)}</div>`;
/* ---------- lo que nadie te dice ---------- */
/* 3 días de Prasy por contar una plaza: lo decide la base al aprobar; aquí solo se explica */
let PRE={por:3,tope:4,minimo:3,plazas:[]};
const premia=cod=>!admin&&!PRE.plazas.includes(cod)&&PRE.plazas.length<PRE.tope;
const PREG=[['bus','El bus','¿Dónde se toma, a qué hora sale el último y cuánto cuesta?','Sale del parque, el último a las 17h00. Cuesta $2'],['senal','La señal','¿Qué operadora funciona dentro del centro?','Claro entra bien. Las otras, solo en la cancha'],['dormir','Dónde dormir','¿Hay cuartos y cuánto se paga al mes?','Hay cuartos cerca del parque, desde $60'],['agua','Agua y luz','¿Se van seguido? ¿A qué horas?','El agua llega en la mañana. Conviene guardar'],['comida','La comida','¿Dónde se almuerza y qué hay que llevar?','Hay un comedor de $2,50. En la noche no hay nada abierto'],['equipo','El centro','¿Qué funciona y qué suele faltar?','El ecógrafo sirve. A veces faltan guantes'],['relevo','Para quien llega','¿Qué te hubiera gustado saber el primer día?','Pide que te presenten a la partera: conoce a todos']];
function cCuentan(cod){const l=de('cuentan',cod).sort((a,b)=>b.anio-a.anio),mia=D.cuentan.find(x=>x.cod===cod&&x.mio),dijo=(x,k)=>`<p>${e(x[k])} <small>Rural ${e(x.anio)}</small></p>`;
  return `<div class="bloque" id="cuentan"><h3>Lo que nadie te dice</h3>${l.length?`<p class="sub">Lo cuentan rurales que ya estuvieron. Confirma antes de viajar: puede haber cambiado.</p><dl class="cuentan">${PREG.map(([k,t])=>{const r=l.filter(x=>x[k]);return r.length?`<div><dt>${t}</dt><dd>${r.slice(0,2).map(x=>dijo(x,k)).join('')}${r.length>2?`<details><summary>${r.length-2} más</summary>${r.slice(2).map(x=>dijo(x,k)).join('')}</details>`:''}</dd></div>`:''}).join('')}</dl>${l.map(x=>x.mio||base!=='ok'?'':`<button class="quitar" data-rep="${e(x.id)}">Reportar lo de ${e(x.anio)}</button>`).join('')}`:vacio('El bus, la señal, dónde dormir, la comida y qué falta en el centro. Todavía nadie lo ha contado.')}${mia&&!ok(mia)?'<p class="cuenta">Lo que enviaste está en revisión.</p>':''}${PRE.plazas.includes(cod)?`<p class="premio">Contaste esta plaza y ganaste ${PRE.por} días de Prasy. ¡Gracias!</p>`:base==='ok'&&!mia&&premia(cod)?`<p class="premio">Cuéntala y gana ${PRE.por} días de Prasy Premium.</p>`:''}${base==='ok'?`<div class="acc"><button class="b ch" data-form="cuentan:">${mia?'Cambiar lo que conté':'Ya estuve ahí, quiero contar'}</button></div>`:''}</div>`}
function cerrarFicha(){sel=null;capaS.clearLayers();if(location.hash)history.replaceState(null,'',location.pathname+location.search);if(anillo){anillo.remove();anillo=null;tapado.textContent=''}ver(vista);lado.scrollTop=yLista;entra(-10)}
addEventListener('popstate',()=>{const p=new URLSearchParams(location.hash.slice(1)).get('p');if(POR.has(p))abrir(p,true,false);else if(sel)cerrarFicha()});
async function pedir(u){const a=new AbortController(),t=setTimeout(()=>a.abort(),20000);try{const r=await fetch(u,{signal:a.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}}
const traer=(f,v)=>traer[f]??=new Promise((si,no)=>{const x=document.createElement('script');x.src=f;x.onload=()=>si(window[v]);x.onerror=()=>{traer[f]=null;no()};document.head.append(x)});
async function ruta(c){const p=$('#ruta'),k=P.casa;p.textContent='Calculando…';
  try{const V=await traer('viajes.js','VIAJES');if(sel!==c.cod||P.casa!==k)return;const w=(V.v[c.cod]||'').substr(V.c.indexOf(k)*4,4);
    if(!w||w==='zzzz'||c.lej>2000){p.innerHTML='<b>No hay carretera registrada hasta el centro.</b> Puede que se llegue a pie, por río, mar o avioneta: pregunta antes de viajar.';return}
    const m=parseInt(w.slice(0,2),36)*10,hh=Math.floor(m/60);p.innerHTML=`En carro: <b>${m<10?'menos de 10 min':(hh?hh+' h ':'')+(m%60?m%60+' min':'')}</b> aprox. (${parseInt(w.slice(2),36)} km). En bus tarda más.`
  }catch{if(sel===c.cod)p.textContent='No se pudo cargar. Usa Google Maps.'}}
async function alrededor(c){const d=$('#alr');d.textContent='Buscando…';
  try{const l=((await traer('alrededor.js','ALREDEDOR'))[c.cod]||[]).map(([k,y,x,nom])=>({k,y,x,nom,d:km(c.y,c.x,y,x)}));if(sel!==c.cod)return;capaS.clearLayers();
    l.forEach(v=>L.marker([v.y,v.x],{icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="ser">${e(v.k)}</div>`})}).addTo(capaS));
    d.innerHTML=l.length?`<ul class="cerca">${l.map(v=>`<li><b>${e(v.k)}</b> ${kmt(v.d)}${v.nom?' · '+e(v.nom):''}</li>`).join('')}</ul><p class="cuenta">Lo más cercano de cada cosa, en 3 km. Datos de OpenStreetMap: puede faltar algo.</p>`:'<p style="margin:0">No hay nada registrado en 3 km. Pregunta a alguien de la plaza qué conviene llevar.</p>';
    if(l.length)mapa.fitBounds(L.latLngBounds([[c.y,c.x],...l.map(v=>[v.y,v.x])]).pad(.2),vuelo({maxZoom:16}))
  }catch{if(sel===c.cod)d.textContent='No se pudo cargar. Intenta de nuevo.'}}
const met=(y,x)=>pedir(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${(+y).toFixed(4)}&lon=${(+x).toFixed(4)}`);
/* el último pronóstico de cada plaza guardada se conserva 3 días, para leerlo sin internet */
async function pronostico(c){const t=(await met(c.y,c.x).catch(()=>null))?.properties?.timeseries;if(!t)return null;
  const D7=t.filter(h=>new Date(h.time)-Date.now()<6048e5),g=D7.flatMap(h=>{const s=h.data.next_6_hours?.details;return[h.data.instant.details.air_temperature,s?.air_temperature_max,s?.air_temperature_min]}).filter(v=>v!=null),dia={};
  D7.forEach(h=>{const u=new Date(new Date(h.time)-18e6).toISOString(),s=h.data.next_6_hours?.details;if(s&&+u.slice(11,13)%6===1)dia[u.slice(0,10)]=(dia[u.slice(0,10)]||0)+s.precipitation_amount});
  const v=Object.values(dia),o={min:Math.round(Math.min(...g)),max:Math.round(Math.max(...g)),ll:v.filter(q=>q>=1).length,de:v.length,t:Date.now()};
  if(P.fav.includes(c.cod)){const m=mem.leer('mapaClima',{});m[c.cod]=o;for(const k in m)if(!P.fav.includes(k))delete m[k];mem.poner('mapaClima',m)}
  return o}
async function semana(c){const d=$('#cli');d.textContent='Consultando…';let o=await pronostico(c),viejo=false;if(sel!==c.cod)return;
  if(!o){o=mem.leer('mapaClima',{})[c.cod];viejo=true;if(!o||Date.now()-o.t>2592e5){d.textContent='No se pudo consultar ahora.';return}}
  d.innerHTML=`<p style="margin:0">Entre <b>${+o.min} °C</b> y <b>${+o.max} °C</b>. ${o.ll?`Lluvia en ${+o.ll} de ${+o.de} días.`:'Casi sin lluvia.'}</p>${c.alt>=1000?'<p class="cuenta">Por la altura, recuerda ajustar la hemoglobina.</p>':''}<p class="cuenta">Pronóstico de MET Norway (yr.no)${viejo?', guardado el '+new Date(o.t).toLocaleDateString('es-EC',{day:'numeric',month:'long'}):''}.</p>`}
async function copiar(t,m){try{await navigator.clipboard.writeText(t);aviso(m)}catch{dlg.innerHTML=`<div class="caja"><h2>Copia este texto</h2><p>${e(t)}</p><button class="b" data-cerrar>Cerrar</button></div>`;mostrar()}}

/* ---------- tarjeta para historias: Ecuador dibujado con sus propios centros ---------- */
async function tarjeta(c){dlg.innerHTML=`<div class="caja"><h2>Tu tarjeta</h2><p class="sub">Súbela a tus historias o a TikTok para que alguien de tu plaza te encuentre.</p><div class="chips"><button class="chip" data-m="voy" aria-pressed="true">Me tocó ir</button><button class="chip" data-m="fui" aria-pressed="false">Ya estuve</button></div><canvas id="lienzo" width="1080" height="1920" role="img" aria-label="Tarjeta con tu plaza en el mapa de Ecuador"></canvas><div class="fin"><button class="b" data-cerrar>Cerrar</button><button class="b p" id="baja">Descargar</button></div></div>`;mostrar();
  const foto=u=>new Promise(si=>{const x=new Image();x.onload=()=>si(x);x.onerror=()=>si(null);x.src='../img/andes/'+u});
  let noche,loma;try{[noche,loma]=await Promise.all([foto('vm-noche.webp'),foto('lm-noche.webp'),document.fonts.load('800 90px "Mona Sans"'),document.fonts.load('600 40px "Mona Sans"')])}catch{}
  const cv=$('#lienzo'),g=cv.getContext('2d');
  const linea=(t,y,mxW,tam,peso,col,an='')=>{let s=tam;do g.font=`${an} ${peso} ${s}px "Mona Sans",sans-serif`;while(g.measureText(t).width>mxW&&(s-=3)>34);g.fillStyle=col;g.fillText(t,540,y);return s};
  /* de noche: los centros de salud son las estrellas y abajo el consultorio con la luz encendida */
  const pinta=m=>{g.fillStyle='#04050d';g.fillRect(0,0,1080,1920);if(noche){g.drawImage(noche,-25,249,1130,1921);const z=g.createLinearGradient(0,249,0,700);z.addColorStop(0,'#04050d');z.addColorStop(1,'#04050d00');g.fillStyle=z;g.fillRect(0,249,1080,451)}if(loma)g.drawImage(loma,-25,1061,1130,859);
    {const z=g.createLinearGradient(0,0,0,1250);z.addColorStop(0,'#0d2a5c66');z.addColorStop(1,'#0d2a5c00');g.fillStyle=z;g.fillRect(0,0,1080,1250)}
    g.textAlign='center';linea(m==='voy'?'Me tocó la rural en':'Hice mi rural en',262,900,54,560,'#d5e2f0');linea(c.nom,384,960,118,740,'#fff','semi-expanded');linea(lugar(c),462,900,46,600,'#ffc53d');
    const gal=c.x<-85,E=C.filter(k=>gal?k.x<-85:k.x>-82),x0=Math.min(...E.map(k=>k.x)),x1=Math.max(...E.map(k=>k.x)),y0=Math.min(...E.map(k=>k.y)),y1=Math.max(...E.map(k=>k.y)),s=Math.min(760/(x1-x0),590/(y1-y0)),X=v=>540+(v-(x0+x1)/2)*s,Y=v=>822-(v-(y0+y1)/2)*s;
    E.forEach((k,i)=>{g.fillStyle=['#dbe9ff','#9fc0ee','#ffe2ad','#86a9da'][i%4];g.globalAlpha=.62+.38*((i*37%10)/10);g.beginPath();g.arc(X(k.x),Y(k.y),gal?7:2.5+(i*53%10)/10*1.7,0,7);g.fill()});g.globalAlpha=1;
    const a=X(c.x),b=Y(c.y),h=g.createRadialGradient(a,b,0,a,b,120);h.addColorStop(0,'#ffc53dcc');h.addColorStop(.35,'#ffc53d55');h.addColorStop(1,'#ffc53d00');g.fillStyle=h;g.fillRect(a-120,b-120,240,240);g.fillStyle='#ffc53d';g.beginPath();g.arc(a,b,20,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#fff';g.stroke();
    {const z=g.createLinearGradient(0,1110,0,1470);z.addColorStop(0,'#04081800');z.addColorStop(.4,'#040818a8');z.addColorStop(1,'#04081800');g.fillStyle=z;g.fillRect(0,1110,1080,360)}
    linea(m==='voy'?'¿Alguien de ahí?':'¿Te toca ir?',1248,960,92,740,'#fff','semi-expanded');linea(m==='voy'?'Escríbeme, tengo mil preguntas':'Pregúntame lo que quieras',1318,900,46,540,'#d5e2f0');linea('Mapa Rural de Prasy',1392,900,38,620,'#ffc53d')};
  let m='voy';pinta(m);dlg.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=b.dataset.m;dlg.querySelectorAll('[data-m]').forEach(z=>z.setAttribute('aria-pressed',z===b));pinta(m)});
  $('#baja').onclick=()=>cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mi-rural-'+n(c.nom).replace(/[^a-z0-9]+/g,'-')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})}

/* ---------- formularios ---------- */
const rot=c=>`${c.nom}, ${c.can} (${c.cod})`;
const lista=()=>`<label>Plaza <small>nombre o unicódigo</small><input name="plaza" list="dl" required autocomplete="off" value="${sel?e(rot(POR.get(sel))):''}"></label><datalist id="dl"></datalist>`;
const carr=`<label>Carrera<select name="carrera">${CAR.map(x=>opt(x,x)).join('')}</select></label>`;
const pubT=wa=>conSol?'Acepto que se vean mi carrera, el año y la plaza. Mi '+(wa?'número':'usuario')+' solo lo verá quien yo acepte.':wa?'Acepto que mi número de WhatsApp sea público y que cualquiera pueda escribirme.':'Acepto que esto se vea en público.',pub=k=>`<label class="chk"><input type="checkbox" required><span>${k==='contacto'?pubT():'Acepto que esto se vea en público.'}</span></label>`;
const fin=t=>`<div class="fin"><button type="button" class="b" data-cerrar>Cancelar</button><button class="b p">${t}</button></div>`;
const REV='Lo revisamos antes de publicarlo.';
function pedirCuenta(k,v){const u='mapa/#'+(sel?'p='+sel+'&':'')+(k?`f=${k}:${v||''}`:'');
  dlg.innerHTML=`<div class="caja"><h2>Entra con tu cuenta de Prasy</h2><p class="sub">Es gratis y es la misma de la web y la extensión. Sirve para evitar mensajes falsos y para que puedas borrar lo tuyo. Al entrar vuelves aquí.</p><div class="fin apilar"><button class="b" data-cerrar>Ahora no</button><a class="b" href="../cuenta.html">Ya tengo cuenta</a><a class="b p" href="../cuenta.html#crear">Crear cuenta gratis</a></div></div>`;
  dlg.querySelectorAll('a').forEach(a=>a.onclick=()=>mem.poner('arVolver',{u,t:Date.now()}));mostrar()}
const REDES='<select name="red"><option>TikTok</option><option>Instagram</option><option>WhatsApp</option></select>',CAMPO='<label><span id="redTitulo">Tu usuario</span><input name="usuario" required pattern="@?[A-Za-z0-9._]{2,30}" title="Solo letras, números, puntos y guion bajo" placeholder="@tu.usuario"></label>';
function formulario(k,v,xy){if(!sesion())return pedirCuenta(k,v);
  if(k==='grupo'&&sel&&G.has(sel)&&!G.get(sel).mio&&!G.get(sel).oculto)return aviso('Este centro ya tiene grupo');
  const des=k==='solicitar'&&D.contactos.find(x=>x.id===v);if(k==='solicitar'&&!des)return;
  const h={contacto:()=>`<h2>${v==='voy'?'Me tocó ir a esta plaza':'Conozco esta plaza'}</h2><p class="sub">Elige cómo podrán contactarte.</p>${lista()}<label>¿Cuál es tu caso?<select name="rol">${opt('estuve','Ya estuve ahí',v)+opt('estoy','Estoy ahí ahora',v)+opt('voy','Me toca ir',v)}</select></label><div class="dos">${carr}<label>Año de tu rural<input name="anio" inputmode="numeric" pattern="20[0-9]{2}" placeholder="2026"></label><label>Red${REDES}</label>${CAMPO}</div><label>Nota <small>opcional</small><textarea name="nota" maxlength="240"></textarea></label>`,
  busco:()=>`<h2>Solicito contacto</h2>${sel?`<p class="sub">${e(rot(POR.get(sel)))}</p><input type="hidden" name="plaza" value="${e(rot(POR.get(sel)))}">`:lista()}<label>Tu número de celular <small>con WhatsApp</small><input name="usuario" type="tel" autocomplete="tel" required placeholder="09XXXXXXXX o +593…"></label>${carr}<label>¿Qué quieres saber? <small>opcional</small><textarea name="nota" maxlength="240" placeholder="Me toca ir en enero. ¿Es seguro? ¿Dónde puedo vivir?"></textarea></label>`,
  grupo:()=>`<h2>${v==='cambiar'?'Cambiar el enlace del grupo':'Crear el grupo del centro'}</h2>${sel?`<p class="sub">${e(rot(POR.get(sel)))}</p><input type="hidden" name="plaza" value="${e(rot(POR.get(sel)))}">`:lista()}
  <ol class="pasos">${v==='cambiar'?'':`<li>Crea un grupo en WhatsApp.${sel?` Puedes llamarlo <b>${e(('Rurales '+POR.get(sel).nom).slice(0,60))}</b>.`:''}</li>`}<li>Abre la información del grupo y toca la opción para invitar con un enlace.</li><li>Copia el enlace y pégalo aquí.</li></ol>
  <label>Enlace del grupo<input name="enlace" required inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://chat.whatsapp.com/…"></label><p class="cuenta">Queda aquí aunque termines tu rural. Antes de irte, deja a otra persona como administradora del grupo.</p>`,
  solicitar:()=>`<h2>Solicitar contacto</h2><p class="sub">${e(des.carrera)} · ${e(POR.get(des.cod).nom)}. Si acepta, se verán los contactos el uno al otro.</p><div class="dos">${carr}<label>Que me escriba por${REDES}</label></div>${CAMPO}<label>¿Qué quieres saber? <small>opcional</small><textarea name="nota" maxlength="240" placeholder="Me toca ir en enero. ¿Cómo es la vivienda?"></textarea></label>`,
  verificar:()=>`<h2>Comprobar mi perfil</h2><p class="sub">Te daremos un código para que lo pongas en tu biografía. Así sabemos que la cuenta es tuya. Nunca te pediremos cédula ni claves.</p><div class="dos"><label>Red<select name="red"><option>TikTok</option><option>Instagram</option></select></label>${CAMPO}</div>`,
  resena:()=>`<h2>Valora esta plaza</h2>${sel?`<p class="sub">${e(rot(POR.get(sel)))}</p><input type="hidden" name="plaza" value="${e(rot(POR.get(sel)))}">`:lista()}
  <fieldset class="votos"><legend>Tu puntuación</legend><div>${[1,2,3,4,5].map(n=>`<label><input type="radio" name="nota" value="${n}"${String(n)===v?' checked':''} required aria-label="${n} de 5 estrellas"><span aria-hidden="true">★</span></label>`).join('')}</div></fieldset>
  <label>Comentario <small>opcional</small><textarea name="bueno" placeholder="Cuéntanos tu experiencia sin incluir nombres." maxlength="300"></textarea></label>
  <details><summary>Más detalles (opcional)</summary><div class="dos">${carr.replace('<select name="carrera">','<select name="carrera"><option value="">Sin indicar</option>')}<label>Señal de celular<select name="senal"><option value="">Sin indicar</option><option>Buena</option><option>A ratos</option><option>No hay</option></select></label><label>Vivienda<select name="viv"><option value="">Sin indicar</option><option>Fácil</option><option>Difícil</option><option>La da el centro</option></select></label></div><label>Transporte<select name="tra"><option value="">Sin indicar</option><option>Buses todo el día</option><option>Pocos buses</option><option>Camioneta o lancha</option><option>Avioneta</option><option>A pie</option></select></label><div class="dos"><label>Llegar es<select name="acc"><option value="">Sin indicar</option><option value="normal">Normal</option><option value="dificil">Difícil</option></select></label><label>¿Te pagaron bono geográfico?<select name="bono"><option value="">No sé</option><option value="si">Sí</option><option value="no">No</option></select></label></div></details>`,
  cuentan:()=>{const m=D.cuentan.find(x=>x.mio&&x.cod===sel)||{};return `<h2>Lo que nadie te dice</h2>${sel?`<p class="sub">${e(rot(POR.get(sel)))}</p><input type="hidden" name="plaza" value="${e(rot(POR.get(sel)))}">`:lista()}<p class="sub">Responde solo lo que sepas. ${sel&&!premia(sel)||!sel&&PRE.plazas.length>=PRE.tope?'Con una basta.':`Si respondes ${PRE.minimo} o más, ganas ${PRE.por} días de Prasy Premium cuando la publiquemos.`}</p>
  <label>¿Qué año estuviste?<input name="anio" required inputmode="numeric" pattern="20[0-9]{2}" title="Cuatro cifras, por ejemplo 2026" placeholder="2026" value="${e(m.anio||'')}"></label>${PREG.map(([k,t,p,j])=>`<label class="preg">${t} <small>${p}</small><textarea name="${k}" rows="2" maxlength="200" placeholder="${e(j)}">${e(m[k]||'')}</textarea></label>`).join('')}<p class="cuenta">Se ve en público, sin tu nombre. No escribas nombres, teléfonos ni datos de pacientes. Lo revisamos antes de mostrarlo.</p>`},
  dato:()=>`<h2>Completar este centro</h2><p class="sub">${REV}</p>${lista()}<label>Referencia para llegar<textarea name="ref" maxlength="240" placeholder="Junto al parque, frente a la escuela"></textarea></label>`,
  nuevo:()=>`<h2>Agregar un centro</h2><p class="sub">${REV}</p><label>Nombre<input name="nombre" required maxlength="70"></label><div class="dos"><label>Provincia<select name="prov">${PROV.map(p=>opt(p,p,xy.c.prov)).join('')}</select></label><label>Cantón<input name="canton" required maxlength="50" value="${e(xy.c.can)}"></label></div><label>Tipo<select name="tipo">${[4,1,2,3,5,0].map(i=>opt(i,TIPOS[i])).join('')}</select></label><label>Referencia para llegar<textarea name="ref" maxlength="240"></textarea></label>`}[k]();
  dlg.innerHTML=`<form>${h}${['contacto','resena'].includes(k)?pub(k):k==='busco'?'<label class="chk"><input type="checkbox" required><span>Acepto que vean mi número las personas anotadas en este centro como «ya estuve» o «estoy ahí». Mi carrera y mi pregunta se ven en público. Puedo quitarlo cuando quiera.</span></label>':k==='grupo'?'<label class="chk"><input type="checkbox" required><span>Acepto que cualquier persona con cuenta de Prasy vea este enlace y pueda entrar al grupo.</span></label>':''}<p class="mal" role="alert"></p>${fin({contacto:'Publicar',busco:'Solicitar contacto',solicitar:'Enviar solicitud',verificar:'Darme un código',grupo:v==='cambiar'?'Cambiar enlace':'Publicar grupo'}[k]||'Enviar a revisión')}</form>`;mostrar();
  const f=dlg.querySelector('form'),p=f.plaza,dl=$('#dl');
  if(k==='busco')f.elements.usuario.oninput=ev=>ev.target.setCustomValidity('');
  if(k==='contacto'||k==='solicitar'){
   const u=f.elements.usuario,red=f.elements.red,cons=f.querySelector('.chk input'),texto=f.querySelector('.chk span');
   const patron=u.pattern,ayuda=u.title;
   u.oninput=()=>u.setCustomValidity('');
   red.onchange=()=>{
    const wa=red.value==='WhatsApp';
    u.value='';u.setCustomValidity('');u.type=wa?'tel':'text';u.placeholder=wa?'09XXXXXXXX o +593…':'@tu.usuario';
    if(wa)u.removeAttribute('pattern');else u.pattern=patron;
    u.title=wa?'Celular ecuatoriano o número con prefijo internacional':ayuda;
    f.querySelector('#redTitulo').textContent=wa?'Tu WhatsApp':'Tu usuario';
    if(cons){cons.checked=false;texto.textContent=pubT(wa)}
   };
  }
  if(p&&p.type!=='hidden')p.oninput=()=>{p.setCustomValidity('');const q=n(p.value).split(/\s+/).filter(Boolean);dl.innerHTML=q.length?C.filter(c=>q.every(w=>c.q.includes(w))).slice(0,12).map(c=>`<option value="${e(rot(c))}">`).join(''):''};
  f.onsubmit=async ev=>{ev.preventDefault();if(k==='busco'&&!conSol||k==='grupo'&&!conGru){f.querySelector('.mal').textContent='Esta función se está activando. Prueba en unos minutos.';return}const o=Object.fromEntries(new FormData(f)),mal=f.querySelector('.mal'),bt=f.querySelector('.fin .p'),tx=bt.textContent;let cod='';mal.textContent='';if(k==='busco')Object.assign(o,{rol:'busco',red:'WhatsApp',anio:''});
    if((k==='contacto'||k==='solicitar'||k==='busco')&&o.red==='WhatsApp'){
      o.usuario=numeroWA(o.usuario);
      if(!o.usuario){const u=f.elements.usuario;u.setCustomValidity('Usa 09 seguido de 8 dígitos o incluye el prefijo internacional con +.');u.reportValidity();return}
    }
    if(k==='solicitar'||k==='verificar'){bt.disabled=true;bt.textContent='Enviando…';
      try{if(k==='solicitar'){await rpc('mapa_solicitar',{p_id:v,p_datos:o});des.sol='enviada'}else YO.ver=await rpc('mapa_verificar',{p_red:o.red,p_perfil:o.usuario});
        dlg.close();if(k==='verificar'){sel=null;ver('contactos');$('#panel .codigo')?.scrollIntoView({block:'center'})}else repintar();aviso(k==='solicitar'?'Solicitud enviada':'Tu código está listo')}
      catch(x){if(!sesion())return pedirCuenta(k,v);mal.textContent=err(x);bt.disabled=false;bt.textContent=tx}return}
    if(k==='nuevo')Object.assign(o,{y:xy.lat,x:xy.lng});
    else{const m=/\(([^()]+)\)$/.exec(o.plaza.trim()),c=POR.get(m?m[1]:o.plaza.trim().padStart(6,'0'));
      if(!c){p.setCustomValidity('Elige una plaza de la lista');p.reportValidity();return}
      if(k==='cuentan'&&!PREG.some(([q])=>o[q].trim())){mal.textContent=ERR.cuenta_algo;return}
      if(k==='dato'&&!o.ref.trim()){mal.textContent='Escribe una referencia para llegar.';return}
      delete o.plaza;cod=c.cod}
    if(k==='grupo'){const m=/chat\.whatsapp\.com\/(?:invite\/)?([A-Za-z0-9]{20,24})(?![A-Za-z0-9])/.exec(o.enlace);if(!m){mal.textContent=ERR.enlace_invalido;return}bt.disabled=true;bt.textContent='Enviando…';
      try{const g=await rpc('mapa_grupo_poner',{p_cod:cod,p_enlace:'https://chat.whatsapp.com/'+m[1]});G.set(cod,g);contar();dlg.close();abrir(cod,sel!==cod);$('.grupo')?.scrollIntoView({block:'center'});aviso(v==='cambiar'?'Enlace cambiado':'Listo. El grupo ya está en la ficha del centro')}
      catch(x){if(!sesion())return pedirCuenta(k,v);if(x.message==='grupo_existe')cargar();mal.textContent=err(x);bt.disabled=false;bt.textContent=tx}return}
    bt.disabled=true;bt.textContent='Enviando…';
    try{const x=plana(await(k==='cuentan'?rpc('mapa_contar',{p_cod:cod,p_datos:o}):rpc('mapa_publicar',{p_clase:k==='busco'?'contacto':k,p_cod:cod,p_datos:o}))),l=LISTA[k==='busco'?'contacto':k];
      if(['contacto','busco','resena','cuentan'].includes(k))D[l]=D[l].filter(z=>!(z.mio&&z.cod===x.cod));D[l].unshift(x);contar();dlg.close();
      if(k==='nuevo')ver('plazas');else abrir(x.cod,sel!==x.cod);if(k==='contacto'&&conSol)cargar();aviso(k==='contacto'?'Publicado':k==='busco'?'Listo. Quien haya estado aquí podrá escribirte':k==='cuentan'&&premia(cod)&&PREG.filter(([q])=>o[q].trim()).length>=PRE.minimo?`Enviado a revisión. Al publicarse ganas ${PRE.por} días de Prasy`:'Enviado a revisión. ¡Gracias!')}
    catch(x){if(!sesion())return pedirCuenta(k,v);mal.textContent=err(x);bt.disabled=false;bt.textContent=tx}}}
function ponerCentro(){if(!sesion())return pedirCuenta('nuevo');poniendo=true;$('#mapa').classList.add('poner');const b=document.createElement('div');b.className='barra';b.innerHTML='Toca el mapa donde está el centro <button>Cancelar</button>';$('#mapa').append(b);L.DomEvent.disableClickPropagation(b);
  const fuera=()=>{poniendo=false;b.remove();$('#mapa').classList.remove('poner');mapa.off('click',cl)},cl=ev=>{fuera();const c=C.map(k=>({k,d:km(k.y,k.x,ev.latlng.lat,ev.latlng.lng)})).sort((a,b)=>a.d-b.d)[0].k;formulario('nuevo','',{lat:+ev.latlng.lat.toFixed(5),lng:+ev.latlng.lng.toFixed(5),c})};
  b.querySelector('button').onclick=fuera;mapa.on('click',cl);aviso('Acerca el mapa y toca el lugar exacto')}

/* ---------- revisión (solo el administrador; la base lo vuelve a comprobar) ---------- */
function vRevision(){const l=pend();
  panel.innerHTML=`<h1>Revisión</h1><p class="sub">Nada de esto se ve hasta que lo apruebes. Lo reportado sigue visible hasta tener 3 reportes.</p>${YO.rev.map(x=>`<div class="carta"><span class="tag">Comprobar perfil</span><br><b>@${e(x.perfil.replace(/^@/,''))}</b> en ${e(x.red)}<p>Busca este código en su biografía: <b>${e(x.codigo)}</b></p><p><a target="_blank" rel="noopener noreferrer" href="${e(urlRed({red:x.red,usuario:x.perfil}))}">Abrir el perfil</a></p><div class="acc" style="margin-bottom:0"><button class="b p ch" data-vsi="${e(x.id)}">Tiene el código</button><button class="b ch" data-vno="${e(x.id)}">No lo tiene</button></div></div>`).join('')}${gRep().map(g=>{const c=POR.get(g.cod);return `<div class="carta"><span class="tag">Grupo de WhatsApp</span><span class="tag m">${g.rep} reporte${g.rep>1?'s':''}</span><br><b>${e(c.nom)}, ${e(c.can)}</b><p><a target="_blank" rel="noopener noreferrer" href="${e(g.enlace)}">Abrir el enlace</a></p><div class="acc" style="margin-bottom:0"><button class="b p ch" data-gsi="${e(g.id)}">Está bien</button><button class="b ch" data-gno="${e(g.id)}">Quitar</button></div></div>`}).join('')}${l.length||YO.rev.length||gRep().length?l.map(({k,x})=>{const c=POR.get(x.cod);return `<div class="carta"><span class="tag">${NOM[x.clase]}</span>${x.rep?`<span class="tag m">${x.rep} reporte${x.rep>1?'s':''}</span>`:''}<br><b>${e(c?c.nom+', '+c.can:x.nombre+', '+x.canton)}</b>${k==='resenas'?cRes(x,1):''}${k==='cuentan'?`<p>Rural ${e(x.anio)}</p>${PREG.filter(([q])=>x[q]).map(([q,t])=>`<p><b>${t}:</b> ${e(x[q])}</p>`).join('')}`:''}${k==='contactos'?`<p>${e(x.usuario)} en ${e(x.red)}</p><p>${e(x.nota)}</p>`:''}${k==='aportes'?`${x.tel?`<p>Teléfono: <b>${e(x.tel)}</b></p>`:''}${x.ref?`<p>Referencia: ${e(x.ref)}</p>`:''}${x.clase==='nuevo'?`<p><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps?q=${x.y},${x.x}">Ver el lugar</a></p>`:''}`:''}<div class="acc" style="margin-bottom:0"><button class="b p ch" data-ap="${k}:${e(x.id)}">${ok(x)?'Está bien':'Aprobar'}</button><button class="b ch" data-re="${k}:${e(x.id)}">${ok(x)?'Quitar':'Rechazar'}</button></div></div>`}).join(''):vacio('No hay nada por revisar.')}`}
async function aprobar(k,id){const x=D[k].find(z=>z.id===id);if(!x)return;let alt=null;
  if(x.clase==='nuevo')try{alt=Math.round((await met(x.y,x.x)).geometry.coordinates[2])}catch{}
  await rpc('mapa_aprobar',{p_id:id,p_alt:alt});Object.assign(x,{estado:'aprobado',rep:0},alt==null?{}:{alt});sumarNuevos();contar();vRevision();pintar(C);aviso('Aprobado: ya se ve en el mapa')}
const seguro=b=>{if(b.dataset.si)return true;const t=b.textContent;b.dataset.si=1;b.textContent='Toca otra vez para confirmar';setTimeout(()=>{delete b.dataset.si;b.textContent=t},4000);return false};
document.addEventListener('click',async ev=>{const t=ev.target.closest('[data-ir],[data-form],[data-quitar],[data-cerrar],[data-ap],[data-re],[data-rep],[data-nuevo],[data-otra],[data-si2],[data-no2],[data-vsi],[data-vno],[data-copia],[data-grep],[data-gsi],[data-gno]');if(!t)return;const s=t.dataset;
  if(s.ir)return abrir(s.ir);if(s.form!=null)return formulario(...s.form.split(':'));if(s.nuevo!=null)return ponerCentro();if(s.cerrar!=null)return dlg.close();if(s.otra!=null){t.disabled=true;return cargar()}
  if(s.copia)return copiar(s.copia,'Código copiado');
  if((s.rep||s.grep)&&!sesion())return pedirCuenta();if(!s.ap&&!s.si2&&!s.vsi&&!s.gsi&&!seguro(t))return;
  t.disabled=true;
  try{if(s.si2||s.no2){await rpc('mapa_responder',{p_id:s.si2||s.no2,p_ok:!!s.si2});await cargar();return aviso(s.si2?'Aceptada: ya ves su contacto':'Listo, no verá tu contacto')}
    if(s.grep){await rpc('mapa_grupo_reportar',{p_id:s.grep});t.textContent='Reportado';return aviso('Gracias, lo vamos a revisar')}
    if(s.gsi||s.gno){await rpc('mapa_grupo_revisar',{p_id:s.gsi||s.gno,p_ok:!!s.gsi});await cargar();return aviso(s.gsi?'El grupo se queda':'Grupo quitado')}
    if(s.vsi||s.vno){await rpc('mapa_verificar_fin',{p_id:s.vsi||s.vno,p_ok:!!s.vsi});await cargar();return aviso(s.vsi?'Perfil comprobado':'Marcado sin código')}
    if(s.ap)return await aprobar(...s.ap.split(':'));if(s.rep){await rpc('mapa_reportar',{p_id:s.rep});t.textContent='Reportado';return aviso('Gracias, lo vamos a revisar')}
    const[a,b]=(s.re||s.quitar).split(':');await rpc('mapa_borrar',{p_id:b});D[a]=D[a].filter(x=>x.id!==b);sumarNuevos();contar();repintar();aviso(s.re?'Rechazado':'Quitado')}
  catch(x){t.disabled=false;aviso(err(x))}});

/* ---------- arranque ---------- */
const PEST=document.querySelectorAll('.segm button');
function cuenta(){const a=$('#topCuenta');a.textContent=sesion()?'Mi cuenta':'Iniciar sesión';a.onclick=()=>sesion()||mem.poner('arVolver',{u:'mapa/'+location.hash,t:Date.now()})}
const gRep=()=>admin?[...G.values()].filter(g=>g.rep):[];
function contar(){const b=$('#rev');b.hidden=!admin;b.textContent='Revisión ('+(pend().length+YO.rev.length+gRep().length)+')';const w=YO.sol.filter(x=>x.estado==='pendiente').length,nv=nuevas();document.querySelector('[data-v=contactos]').textContent='Contactos'+(w?' ('+w+')':'');document.querySelector('[data-v=mirural]').textContent='Mi rural'+(nv?' ('+nv+')':'');cuenta()}
function repintar(){if(sel&&POR.has(sel))return abrir(sel,false);const f=document.activeElement?.id,y=lado.scrollTop;sel=null;ver(vista);lado.scrollTop=y;if(f==='q'||f==='qa'){const i=$('#'+f);i?.focus();i?.setSelectionRange(i.value.length,i.value.length)}}
const marcar=()=>PEST.forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(vista)));
function ver(v){vista=v;marcar();({plazas:vPlazas,contactos:vContactos,mirural:vMiRural,revision:vRevision,foro:vForo})[v]();lado.scrollTop=0}
PEST.forEach(b=>b.onclick=()=>{sel=null;FO.hilo=null;capaS.clearLayers();if(anillo){anillo.remove();anillo=null;tapado.textContent=''}history.replaceState(null,'',location.pathname);ver(b.dataset.v);mover(()=>enmarcar(CONT))});
const ini=Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
let listo=false;contar();red();aLaApp();ver('mirural'in ini?'mirural':'plazas');if(POR.has(ini.p))abrir(ini.p);listo=true;
/* al volver de iniciar sesión se abre lo que se estaba escribiendo */
if(/^(contacto|resena|dato|nuevo|verificar|cuentan):\w*$/.test(ini.f||'')&&sesion()){const[k,v]=ini.f.split(':');k==='nuevo'?ponerCentro():formulario(k,v)}
foroCarga().then(()=>{if(!FO.hay)return;const f=ini.foro||(/^foro:([\w-]+)$/.exec(ini.f||'')||[])[1];if(f)ver('foro'),foAbre(f,false);else if('foro'in ini||ini.f==='foro:'){ver('foro');if(ini.f&&sesion())foForma()}else if(sel)abrir(sel,false)});
cargar().then(()=>{if(!sel&&POR.has(ini.p))abrir(ini.p,true,false);if('revision'in ini&&admin)ver('revision');if(/^solicitar:[\w-]+$/.test(ini.f||'')&&sesion())formulario(...ini.f.split(':'));if(/^grupo:/.test(ini.f||'')&&sesion())sel&&G.has(sel)&&!G.get(sel).oculto?$('.grupo')?.scrollIntoView({block:'center'}):formulario('grupo','')});

