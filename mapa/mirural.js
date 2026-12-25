'use strict';
/* Mi rural: plaza guardada para abrir sin internet, lista del primer día y guías cortas. Todo queda en el navegador de cada persona. */
const TODAS=[0,1,2,3];
/* este archivo se carga antes que app.js: aquí todavía no existe «mem» */
const leer0=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}};
/* [clave, texto, carreras a las que se muestra]. La clave no debe cambiar: es lo que recuerda qué está marcado */
const LISTAS=[
 ['Antes de viajar',[
  ['v1','Preguntar en la oficina técnica qué día, a qué hora y dónde me presento'],
  ['v2','Escribir a alguien que ya estuvo en mi plaza'],
  ['v3','Preguntar cómo es la seguridad y a qué hora conviene llegar'],
  ['v4','Saber dónde voy a dormir la primera semana'],
  ['v5','Vacunas al día: hepatitis B, tétanos e influenza. Fiebre amarilla si voy a la Amazonía'],
  ['v6','Dejar dicho en mi casa a dónde voy y con quién']]],
 ['En la maleta',[
  ['m1','Cédula, título y firma electrónica, con copia'],
  ['m2','Botas de caucho, altas si hay culebras en la zona, y poncho impermeable'],
  ['m3','Linterna de cabeza y batería cargada para el celular'],
  ['m4','Fonendoscopio, tensiómetro, oxímetro, termómetro y reloj con segundero',[0,1,3]],
  ['m5','Mi instrumental básico y lentes de protección',[2]],
  ['m6','Cinta métrica para los controles',[0,1,3]],
  ['m7','Guías descargadas en el celular, por si no hay señal'],
  ['m8','Repelente, mosquitero y mis propias medicinas']]],
 ['El primer día',[
  ['d1','Saludar a todo el equipo por su nombre'],
  ['d2','Revisar el coche de paro: oxígeno, ambú, laringoscopio y fechas de caducidad',[0,1,3]],
  ['d3','Revisar el sillón, la luz, el compresor y el esterilizador',[2]],
  ['d4','Revisar la refrigeradora de vacunas y su registro de temperatura',[1]],
  ['d5','Ver dónde está el equipo de parto y si está completo',[0,1,3]],
  ['d6','Anotar a dónde se refiere, a qué número se llama y cuánto tarda la ambulancia'],
  ['d7','Pedir mi usuario del PRAS y probar que entra'],
  ['d8','Preguntar horarios, turnos y a quién aviso si me pasa algo']]],
 ['La primera semana',[
  ['s1','Ver el mapa parlante: embarazadas, niños con desnutrición y adultos mayores que no salen'],
  ['s2','Conocer al presidente de la comunidad y a la partera'],
  ['s3','Pedir la lista de embarazadas y la fecha del próximo control de cada una',[0,1,3]],
  ['s4','Pedir la lista de escuelas que me toca visitar',[2]],
  ['s5','Salir a una visita domiciliaria con quien ya conoce el camino'],
  ['s6','Escribir cada atención el mismo día, con hora']]]];
const GUIAS=[
 ['Tu primera visita domiciliaria',['Elige a quién visitar: la embarazada que faltó al control, el niño con bajo peso, el adulto mayor que ya no camina.','Avisa. Acuerda el día y la hora, y deja escrito a dónde vas.','Lleva la ficha familiar, el tensiómetro, el termómetro y la cinta métrica.','En la puerta di tu nombre, de dónde vienes y para qué. Si alguien no quiere responder, se respeta.','Haz al menos tres cosas útiles: tomar la presión, revisar vacunas, enseñar a tratar el agua.','Llega a un acuerdo: una sola cosa que la familia va a cambiar.','Escribe todo y pon la fecha de la próxima visita.'],'Dura entre 30 y 40 minutos. No vayas solo: ve con tu equipo.'],
 ['El mapa parlante',['Consigue un croquis en la junta parroquial o en el municipio.','Dibuja lo que todos reconocen: ríos, caminos, la cancha.','Numera las casas.','Siéntate con la comunidad y que te digan qué sector tiene más riesgo.','Pon los íconos con lo que encuentras en cada visita.'],'El error más común es dejarlo como estaba: el bebé ya nació y el mapa todavía dice embarazada.'],
 ['¿Qué es PELDI?',['Controles del embarazo, completos.','Controles del niño sano, con el peso y la talla bien tomados.','Vacunas a tiempo.','Conversar con la familia sobre la lactancia, la comida y el agua segura.'],'Es el Proyecto Ecuador Libre de Desnutrición Infantil. Registra el control el mismo día: si no está registrado, a ese niño nadie lo busca.'],
 ['La ficha familiar',['Preséntate y explica para qué sirve.','Escribe a todos los que viven ahí, también a quien está trabajando.','Ubica a cada persona en su grupo: 1 sanos, 2 con algún riesgo, 3 con una enfermedad, 4 con discapacidad.','Marca los riesgos de la casa: agua, basura, humo, animales.','Pon fecha para volver.'],'No es llenar casilleros: es ver lo que nadie te cuenta.']];
const SIGLAS=[['EAIS','Equipo de atención integral de salud: medicina, enfermería y el técnico'],['TAPS','Técnico de atención primaria: conoce cada casa y cada camino'],['PRAS','Plataforma donde registras cada atención'],['HEARTS','Programa para controlar la presión alta y cuidar el corazón'],['PELDI','Proyecto contra la desnutrición infantil'],['ASIS','Análisis de la situación de salud: de qué se enferma tu gente y por qué'],['SIVE Alerta','Sistema donde avisas las enfermedades que se vigilan'],['053','Hoja para referir a tu paciente a otro nivel']];

/* ---------- sin internet ---------- */
const puedeSin='serviceWorker'in navigator&&isSecureContext;
let sinLista=leer0('mapaSin',0)?'si':'no';
/* guarda la página y los datos del mapa en el aparato; se pide solo cuando alguien guarda una plaza */
async function guardarSin(){
  if(!puedeSin||sinLista==='va')return sinLista==='si';sinLista='va';pintarSin();
  try{await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;
    const bien=await new Promise(si=>{const c=new MessageChannel(),t=setTimeout(()=>si(false),90000);c.port1.onmessage=m=>{clearTimeout(t);si(m.data===true)};r.active.postMessage('guardar',[c.port2])});
    if(!bien)throw 0;mem.poner('mapaSin',Date.now());sinLista='si'}
  catch{sinLista=mem.leer('mapaSin',0)?'si':'mal'}
  pintarSin();return sinLista==='si'}
const TXSIN={si:['Lista para abrir sin internet','Entra a esta misma dirección aunque no tengas señal. Las calles del mapa y los contactos sí necesitan internet.'],va:['Guardando en tu celular…','No cierres la página todavía.'],mal:['No se pudo guardar','Revisa tu internet e inténtalo otra vez.'],no:['Todavía no se abre sin internet','Guárdala antes de viajar.']};
const cSin=()=>{const[t,d]=TXSIN[sinLista];return `<div class="sin ${sinLista}" id="sin" role="status"><b>${t}</b><p>${d}</p>${puedeSin&&(sinLista==='mal'||sinLista==='no')?'<button class="b ch" data-sin>Guardar para abrir sin internet</button>':''}</div>`};
function pintarSin(){const o=$('#sin');if(o)o.outerHTML=cSin()}
function red(){const s=!navigator.onLine;$('#red').hidden=!s;document.documentElement.classList.toggle('sinred',s)}
addEventListener('online',()=>{red();avisoCalles.remove();calles.redraw();if(base==='mal')cargar()});addEventListener('offline',red);

/* ---------- la pestaña ---------- */
let MR=leer0('mapaMiRural',{car:null,ok:[]});if(!Array.isArray(MR?.ok))MR={car:null,ok:[]};
const items=()=>LISTAS.map(([t,l])=>[t,l.filter(x=>(x[2]||TODAS).includes(MR.car??0))]);
const hechos=l=>l.filter(x=>MR.ok.includes(x[0])).length;
function avance(){const l=items().flatMap(x=>x[1]),h=hechos(l);$('#av').style.transform=`scaleX(${h/l.length})`;$('#avt').textContent=h===l.length?'Todo listo. Buen viaje.':h?`${h} de ${l.length} listas`:`${l.length} cosas por preparar`;
  items().forEach(([,x],i)=>{const o=$('#gr'+i);if(o)o.textContent=hechos(x)+' de '+x.length})}
function vMiRural(){
  const fav=P.fav.map(k=>POR.get(k)).filter(Boolean),abiertos=new Set([...panel.querySelectorAll('details[open][id^=mr]')].map(x=>x.id));
  panel.innerHTML=`<h1>Prepara tu rural</h1><p class="sub">Tu plaza, tu lista y guías cortas. Se guarda en este aparato, sin cuenta.</p>
  ${cNovedades()}<h2 class="rot">Mi plaza</h2>${fav.length?`<ul class="lista">${fav.map(fila).join('')}</ul>${puedeSin?cSin():''}`:`<div class="vacio"><p>Busca tu plaza y toca «Guardar». Después la abres aunque no tengas internet.</p><button class="b p ch" data-buscar>Buscar mi plaza</button></div>`}
  <h2 class="rot mr-t">Mi lista</h2><div class="chips carrera" role="group" aria-label="Tu carrera">${CAR.map((x,i)=>`<button class="chip" data-mcar="${i}" aria-pressed="${(MR.car??0)===i}">${x}</button>`).join('')}</div>
  <div class="avance" aria-hidden="true"><i id="av"></i></div><p class="cuenta" id="avt" role="status"></p>
  ${items().map(([t,l],i)=>`<details id="mr${i}"${abiertos.size?abiertos.has('mr'+i)?' open':'':i===0?' open':''}><summary><span>${t}<small id="gr${i}"></small></span></summary><div>${l.map(([k,x])=>`<label class="paso"><input type="checkbox" value="${k}"${MR.ok.includes(k)?' checked':''}><span>${x}</span></label>`).join('')}</div></details>`).join('')}
  <h2 class="rot mr-t">Guías cortas</h2>${GUIAS.map(([t,p,f],i)=>`<details id="mrg${i}"${abiertos.has('mrg'+i)?' open':''}><summary>${t}</summary><div><ol class="pasos">${p.map(x=>`<li>${x}</li>`).join('')}</ol><p class="consejo">${f}</p></div></details>`).join('')}
  <details id="mrs"${abiertos.has('mrs')?' open':''}><summary>Diccionario de siglas</summary><div><dl class="siglas">${SIGLAS.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></details>
  <p class="cuenta mr-t">¿Prefieres verlo en video? <a href="https://www.tiktok.com/@prasy.auto" target="_blank" rel="noopener">Prasy en TikTok</a></p>`;
  panel.querySelectorAll('[data-mcar]').forEach(b=>b.onclick=()=>{MR.car=+b.dataset.mcar;mem.poner('mapaMiRural',MR);const y=lado.scrollTop;vMiRural();lado.scrollTop=y;panel.querySelector(`[data-mcar="${MR.car}"]`).focus({preventScroll:true})});
  panel.querySelectorAll('.paso input').forEach(b=>b.onchange=()=>{MR.ok=b.checked?[...new Set([...MR.ok,b.value])]:MR.ok.filter(k=>k!==b.value);mem.poner('mapaMiRural',MR);avance()});
  const bu=panel.querySelector('[data-buscar]');if(bu)bu.onclick=()=>{ver('plazas');$('#q').focus()};
  avance();pintar(fav.length?fav:C);vistas()}
document.addEventListener('click',x=>{if(x.target.closest?.('[data-sin]'))guardarSin()});
