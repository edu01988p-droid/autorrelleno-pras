'use strict';
/* Cambio de plaza: cada cuenta publica la plaza que tiene y a dónde quiere ir. Quién ve el contacto de quién lo decide la base:
   solo cuando las dos personas coinciden o las dos dicen «Me interesa». Usa las ayudas de app.js. */
let CAM=[],conCam=false,filCam={car:'',prov:''};
const miCam=()=>CAM.find(x=>x.mio&&!x.vence);
const avisosCam=()=>CAM.filter(x=>!x.mio&&(x.par||x.le));
const destino=b=>{const[p,c]=b.split('|');return c?c+', '+p:p};
async function cargarCambios(){try{const r=await rpc('mapa_cambios_ver');CAM=(r||[]).filter(x=>POR.has(x.cod));conCam=true}catch{conCam=false}}
const tieneCam=cod=>CAM.filter(x=>!x.vence&&x.cod===cod);
const quierenCam=c=>CAM.filter(x=>!x.vence&&x.cod!==c.cod&&(x.busca.includes(c.prov)||x.busca.includes(c.prov+'|'+c.can)));

function cCambio(x){const c=POR.get(x.cod),m=miCam(),ver=!x.mio&&x.usuario;
  return `<div class="carta cam${x.par?' par':''}">${x.mio?'<span class="tag a">Tu cambio</span>':x.par?'<span class="tag v">Coinciden</span>':x.le?'<span class="tag v">Le interesa tu plaza</span>':''}${admin&&x.rep?`<span class="tag m">${x.rep} reporte${x.rep>1?'s':''}</span>`:''}
  <dl><div><dt>Tiene</dt><dd><button class="volver" data-ir="${e(x.cod)}">${e(c.nom)}</button><small>${e(c.can===c.prov?c.prov:c.can+', '+c.prov)}${alerta(c)?' · provincia en estado de excepción':''}</small></dd></div><div><dt>Busca</dt><dd>${x.busca.map(b=>e(destino(b))).join('<br>')}</dd></div></dl>
  <p><b>${e(x.carrera)}</b>${x.nota?' · '+e(x.nota):''}</p>
  <div class="pie">${x.mio?`<button class="b ch" data-cam="editar">${x.vence?'Publicar otra vez':'Cambiar'}</button><button class="quitar" data-cam="quitar:${e(x.id)}">Quitar</button>`
    :`${ver?`<a class="b p ch" target="_blank" rel="noopener noreferrer" href="${e(urlRed(x))}">Escribir por ${e(x.red)}</a>`:x.di?'<span class="cuenta" style="margin:0">Ya le avisamos. Si también le interesa, verás aquí su contacto.</span>':m&&m.carrera!==x.carrera?`<span class="cuenta" style="margin:0">Solo se cambia con alguien de ${e(x.carrera)}.</span>`:`<button class="b ${x.le?'p ':''}ch" data-cam="interesa:${e(x.id)}">${x.le?'También me interesa':'Me interesa'}</button>`}${admin?`${x.rep?`<button class="quitar" data-cam="bien:${e(x.id)}">Está bien</button>`:''}<button class="quitar" data-cam="quitar:${e(x.id)}">Quitar</button>`:`<button class="quitar" data-cam="reportar:${e(x.id)}">Reportar</button>`}`}</div>${x.mio&&x.vence?'<p class="cuenta">Pasaron 120 días o alguien lo reportó: ya no se ve.</p>':''}</div>`}

function vCambios(){
  const mio=CAM.find(x=>x.mio),av=avisosCam(),l=CAM.filter(x=>!x.mio&&!av.includes(x)&&(!filCam.car||x.carrera===filCam.car)&&(!filCam.prov||POR.get(x.cod).prov===filCam.prov));
  panel.innerHTML=`<button class="volver" id="atrasCam">${IC.atras}Contactos</button><h1>Cambio de plaza</h1><p class="sub">Di qué plaza tienes y a dónde quieres ir. Si alguien tiene lo que buscas y busca lo que tienes, los dos ven el contacto del otro.</p>
  ${!conCam&&base==='ok'?'<div class="vacio"><p>Esta función se está activando. Prueba en unos minutos.</p></div>':`${mio?`<div class="bloque">${cCambio(mio)}</div>`:'<div class="acc"><button class="b p" data-cam="nuevo">Publicar mi cambio</button></div>'}
  ${av.length?`<div class="bloque"><h3>Para ti</h3>${av.map(cCambio).join('')}</div>`:mio&&!mio.vence?'<p class="cuenta">Todavía no hay nadie que coincida. Cuando aparezca, lo verás aquí y en «Mi rural».</p>':''}
  <div class="bloque"><h3>Quiénes buscan cambio</h3>${CAM.some(x=>!x.mio)?`<div class="dos camfil"><label>Carrera<select id="fcar"><option value="">Todas</option>${CAR.map(x=>opt(x,x,filCam.car)).join('')}</select></label><label>Tiene plaza en<select id="fprov"><option value="">Todo el país</option>${[...new Set(CAM.map(x=>POR.get(x.cod).prov))].sort((a,b)=>a.localeCompare(b,'es')).map(p=>opt(p,p,filCam.prov)).join('')}</select></label></div>${l.length?l.map(cCambio).join(''):'<div class="vacio"><p>Nadie más con ese filtro.</p></div>'}`:vacio('Todavía nadie ha publicado un cambio. Si publicas el tuyo, quien venga después lo encontrará.')}</div>`}
  <p class="consejo"><b>El cambio lo aprueba el Ministerio.</b> Aquí solo encuentras a la otra persona. Antes de decidir, pregunta en tu oficina técnica si se puede, qué piden y hasta cuándo. Conversa también sobre la seguridad del lugar y la vivienda.</p><p class="consejo"><b>Nadie debe pedirte dinero, tu cédula ni claves.</b> Si pasa, usa «Reportar».</p>`;
  $('#atrasCam').onclick=()=>ver('contactos');
  for(const[id,k]of[['#fcar','car'],['#fprov','prov']]){const s=$(id);if(s)s.onchange=()=>{filCam[k]=s.value;const y=lado.scrollTop;vCambios();lado.scrollTop=y;$(id)?.focus({preventScroll:true})}}
  pintar(CAM.length?[...new Set(CAM.map(x=>x.cod))].map(k=>POR.get(k)):C)}

/* bloque corto en la ficha del centro */
const cCamFicha=c=>{if(!conCam)return '';const t=tieneCam(c.cod).filter(x=>!x.mio).length,q=quierenCam(c).filter(x=>!x.mio).length,m=miCam(),p=n=>n===1?'1 persona':n+' personas';
  return `<div class="busco"><h2>Cambio de plaza</h2><p>${m&&m.cod===c.cod?'Ya publicaste tu cambio desde este centro.':t||q?[t?p(t)+(t===1?' tiene':' tienen')+' esta plaza y '+(t===1?'busca':'buscan')+' otra':'',q?p(q)+(q===1?' quiere':' quieren')+' venir a esta zona':''].filter(Boolean).join('. ')+'.':'¿Te tocó aquí y prefieres otro lugar? Encuentra a alguien que quiera lo contrario.'}</p><div class="acc" style="margin-bottom:0">${m&&m.cod===c.cod?'':`<button class="b ch" data-cam="nuevo">Quiero cambiar esta plaza</button>`}${t||q||m?'<button class="b ch" data-cam="ver">Ver cambios</button>':''}</div></div>`};

const cantones=p=>[...new Set(C.filter(c=>c.prov===p).map(c=>c.can))].sort((a,b)=>a.localeCompare(b,'es'));
function formCambio(){if(!sesion())return pedirCuenta('cambio');if(!conCam)return aviso('Esta función se está activando. Prueba en unos minutos.');
  const m=CAM.find(x=>x.mio)||null,c0=m&&!sel?POR.get(m.cod):sel?POR.get(sel):null,B=(m?.busca||[]).map(b=>b.split('|'));
  const dest=i=>{const[p,c]=B[i]||[];return `<div class="dos destino"><label>${i?'Otra opción <small>opcional</small>':'¿A dónde quieres ir?'}<select name="p${i}"${i?'':' required'}><option value="">${i?'Ninguna':'Elige provincia'}</option>${PROV.map(x=>opt(x,x,p)).join('')}</select></label><label>Cantón<select name="c${i}"${p?'':' disabled'}><option value="">Cualquiera</option>${p?cantones(p).map(x=>opt(x,x,c)).join(''):''}</select></label></div>`};
  dlg.innerHTML=`<form class="camf"><h2>${m?'Tu cambio de plaza':'Publicar mi cambio'}</h2><label>Plaza que tienes <small>nombre o unicódigo</small><input name="plaza" list="dl" required autocomplete="off" value="${c0?e(rot(c0)):''}"></label><datalist id="dl"></datalist>
  <label>Carrera<select name="carrera">${CAR.map(x=>opt(x,x,m?.carrera)).join('')}</select></label>${dest(0)+dest(1)}
  <div class="dos"><label>Que me escriban por<select name="red">${['WhatsApp','TikTok','Instagram'].map(x=>opt(x,x,m?.red)).join('')}</select></label><label><span id="redT"></span><input name="usuario" required></label></div>
  <label>Nota <small>opcional</small><textarea name="nota" maxlength="240" placeholder="Me gustaría cambiar antes de febrero">${e(m?.nota||'')}</textarea></label>
  <label class="chk"><input type="checkbox" required><span>Acepto que se vean mi carrera, mi plaza, a dónde quiero ir y la nota. Mi contacto solo lo verá quien coincida conmigo o quien me interese y también se interese en mi plaza.</span></label><p class="mal" role="alert"></p>${fin('Publicar cambio')}</form>`;mostrar();
  const f=dlg.querySelector('form'),E=f.elements,mal=f.querySelector('.mal'),bt=f.querySelector('.fin .p');
  const red=v=>{const wa=E.red.value==='WhatsApp';E.usuario.type=wa?'tel':'text';E.usuario.placeholder=wa?'09XXXXXXXX o +593…':'@tu.usuario';E.usuario.value=v||'';E.usuario.setCustomValidity('');$('#redT').textContent=wa?'Tu WhatsApp':'Tu usuario'};
  red(m?.usuario?m.red==='WhatsApp'?'+'+m.usuario:m.usuario:'');E.red.onchange=()=>red();E.usuario.oninput=()=>E.usuario.setCustomValidity('');
  for(const i of[0,1])E['p'+i].onchange=()=>{const p=E['p'+i].value,s=E['c'+i];s.disabled=!p;s.innerHTML='<option value="">Cualquiera</option>'+(p?cantones(p).map(x=>opt(x,x)).join(''):'')};
  E.plaza.oninput=()=>{E.plaza.setCustomValidity('');const q=n(E.plaza.value).split(/\s+/).filter(Boolean);$('#dl').innerHTML=q.length?C.filter(c=>q.every(w=>c.q.includes(w))).slice(0,12).map(c=>`<option value="${e(rot(c))}">`).join(''):''};
  f.onsubmit=async ev=>{ev.preventDefault();mal.textContent='';const t=E.plaza.value.trim(),k=/\(([^()]+)\)$/.exec(t),c=POR.get(k?k[1]:t.padStart(6,'0'));
    if(!c){E.plaza.setCustomValidity('Elige una plaza de la lista');return E.plaza.reportValidity()}
    const wa=E.red.value==='WhatsApp',u=wa?numeroWA(E.usuario.value):E.usuario.value.trim();
    if(wa?!u:!/^@?[A-Za-z0-9._]{2,30}$/.test(u)){E.usuario.setCustomValidity(wa?'Usa 09 seguido de 8 dígitos o incluye el prefijo internacional con +.':'Solo letras, números, puntos y guion bajo.');return E.usuario.reportValidity()}
    const busca=[...new Set([0,1].filter(i=>E['p'+i].value).map(i=>E['p'+i].value+(E['c'+i].value?'|'+E['c'+i].value:'')))],tx=bt.textContent;bt.disabled=true;bt.textContent='Enviando…';
    try{await rpc('mapa_cambio_poner',{p_cod:c.cod,p_datos:{prov:c.prov,can:c.can,busca,carrera:E.carrera.value,red:E.red.value,usuario:u,nota:E.nota.value}});await cargarCambios();contar();dlg.close();irCambios();const a=avisosCam().filter(x=>x.par).length;aviso(a?'¡Hay alguien que coincide contigo!':'Publicado')}
    catch(x){if(!sesion())return pedirCuenta('cambio');mal.textContent=err(x);bt.disabled=false;bt.textContent=tx}}}
function irCambios(){if(sel){sel=null;capaS.clearLayers();if(anillo){anillo.remove();anillo=null}}history.replaceState(null,'',location.pathname+'#cambios');ver('cambios')}
document.addEventListener('click',async ev=>{const t=ev.target.closest?.('[data-cam]');if(!t)return;const[k,id]=t.dataset.cam.split(':');
  if(k==='ver')return irCambios();if(k==='nuevo'||k==='editar')return formCambio();
  if(!sesion())return pedirCuenta('cambio');if(k==='interesa'&&!miCam()){aviso('Primero publica tu cambio, para que sepa qué ofreces');return formCambio()}
  if((k==='quitar'||k==='reportar')&&!seguro(t))return;
  t.disabled=true;try{await rpc('mapa_cambio_'+k,{p_id:id});if(k==='reportar'){t.textContent='Reportado';return aviso('Gracias, lo vamos a revisar')}
    await cargarCambios();contar();const y=lado.scrollTop;vCambios();lado.scrollTop=y;aviso(k==='interesa'?CAM.find(x=>x.id===id)?.usuario?'A los dos les interesa: ya ves su contacto':'Le avisamos en el mapa':k==='bien'?'Se queda':'Quitado')}
  catch(x){t.disabled=false;aviso(err(x))}});

/* ---------- novedades de las plazas guardadas: se comparan con la última visita, en este aparato ---------- */
let NOV=[];
const huella=c=>({p:[...D.contactos.filter(x=>x.cod===c.cod&&ok(x)&&!x.mio).map(x=>x.id)],r:de('resenas',c.cod).filter(x=>!x.mio).map(x=>x.id),q:de('cuentan',c.cod).filter(x=>!x.mio).map(x=>x.id),g:G.has(c.cod)&&!G.get(c.cod).mio?[G.get(c.cod).id]:[],c:tieneCam(c.cod).filter(x=>!x.mio).map(x=>x.id)});
const TXN={p:['1 contacto nuevo','contactos nuevos'],r:['1 reseña nueva','reseñas nuevas'],q:['1 consejo nuevo de alguien que estuvo','consejos nuevos de quienes estuvieron'],g:['Ya tiene grupo de WhatsApp',''],c:['Alguien de esta plaza busca cambio','personas de esta plaza buscan cambio']};
function novedades(){if(base!=='ok')return;const v=mem.leer('mapaVisto',{}),o={};
  for(const k of P.fav){const c=POR.get(k);if(!c)continue;const h=huella(c);if(!v[k]){o[k]=h;continue}o[k]=v[k];
    const t=Object.keys(TXN).map(a=>{const s=h[a].filter(i=>!(v[k][a]||[]).includes(i)).length;return s?s===1||a==='g'?TXN[a][0]:s+' '+TXN[a][1]:''}).filter(Boolean),i=NOV.findIndex(x=>x.cod===k);if(t.length)i<0?NOV.push({cod:k,t}):NOV[i].t=t}
  NOV=NOV.filter(x=>P.fav.includes(x.cod));mem.poner('mapaVisto',o)}
const nuevas=()=>NOV.filter(x=>!x.visto).length+avisosCam().filter(x=>!mem.leer('mapaCamVisto',[]).includes(x.id+(x.par||x.usuario?'c':'i'))).length;
function cNovedades(){const a=avisosCam();if(!NOV.length&&!a.length)return P.fav.length&&base==='ok'?'<p class="cuenta">Sin novedades desde tu última visita. Cuando alguien escriba sobre tu plaza guardada, lo verás aquí.</p>':'';
  return `<h2 class="rot">Novedades</h2><div class="nove">${a.length?`<button data-cam="ver"><b>Cambio de plaza</b><span>${a.some(x=>x.par)?'Hay alguien que coincide contigo':a.some(x=>x.usuario)?'Ya puedes ver su contacto':'A alguien le interesa tu plaza'}</span></button>`:''}${NOV.map(x=>`<button data-ir="${e(x.cod)}"><b>${e(POR.get(x.cod).nom)}</b><span>${x.t.join(' · ')}</span></button>`).join('')}</div>`}
/* al abrir «Mi rural» se da por visto; la lista sigue ahí hasta cerrar la página */
function vistas(){if(base!=='ok')return;const v={};for(const k of P.fav){const c=POR.get(k);if(c)v[k]=huella(c)}mem.poner('mapaVisto',v);NOV.forEach(x=>x.visto=1);mem.poner('mapaCamVisto',avisosCam().map(x=>x.id+(x.par||x.usuario?'c':'i')));contar()}
