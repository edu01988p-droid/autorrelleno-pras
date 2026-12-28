/* Prasy, simulador del MIR. Todo se guarda en el navegador de cada persona. */
(()=>{'use strict';
const M=window.MIR,I=M.indice.q.map(([id,s,t,a,n,k,f,z])=>({id,s,t,a,n,k,z,x:f&1,v:f&2,c:f&4,im:f&8})),T=M.indice.temas,por=new Map(I.map(q=>[q.id,q])),ANIOS=[...new Set(I.map(q=>q.a))].filter(Boolean).sort((a,z)=>z-a);
const NIV=['','Simple','Media','Compleja'];
const $=document.getElementById('contenido'),dlg=document.getElementById('dlg'),raiz=document.documentElement,MIN=270/210;
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem('prasy-mir-'+k))??d}catch{return d}},pon=(k,v)=>{try{localStorage.setItem('prasy-mir-'+k,JSON.stringify(v))}catch{}};
const hecho=lee('hecho',{}),marca=lee('marca',{}),dias=lee('dias',{}),hist=lee('hist',[]),notas=lee('notas',{}),tarj=lee('tarj',{}),aj={tema:'auto',color:'prasy',letra:'prasy',cuerpo:'m',modo:'ya',meta:40,nombre:'',fecha:'',...lee('ajustes',{})};
let S=lee('sesion',null),tic=0,turno=0,mazo=null;
if(S&&(!Array.isArray(S.q)||S.q.some(i=>!por.has(i))))S=null;

/* utilidades: los datos entran siempre como texto, nunca como HTML */
const h=(t,p,...c)=>{const e=document.createElement(t);for(const k in p||{}){const v=p[k];if(k==='on')e.addEventListener('click',v);else if(k==='css')e.style.cssText=v;else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}e.append(...c.flat(3).filter(x=>x!=null&&x!==false&&x!==''));return e};
const b=(t,on,c='',off)=>h('button',{type:'button',class:('b '+c).trim(),on,disabled:!!off},t);
const num=n=>n.toLocaleString('es-ES',{useGrouping:'always'}),pl=(n,u,v)=>num(n)+' '+(n===1?u:v),pc=(a,t)=>t?Math.round(a/t*100)+' %':'';
const baraja=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const dia=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,mas=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()+n);return d};
const pide=new Map(),carga=f=>{if(!pide.has(f))pide.set(f,new Promise((ok,no)=>{const s=h('script',{src:'datos/'+f+'.js'});s.onload=ok;s.onerror=()=>{pide.delete(f);s.remove();no(new Error(f))};document.head.append(s)}));return pide.get(f)};
const trozo=(f,n,l)=>Promise.all([...new Set(l.map(i=>f+'-'+[...i].reduce((s,c)=>s+c.charCodeAt(0),0)%n))].map(carga));
const dato=async id=>{const s=por.get(id).s;await carga(s);return M.bancos[s][id]};
const guarda=()=>pon('sesion',S),suma=n=>{const d=dia();dias[d]=(dias[d]||0)+n;pon('dias',dias)};
const pinta=(v,...n)=>{clearInterval(tic);turno++;document.body.dataset.v=v;$.replaceChildren(...n.flat().filter(Boolean));scrollTo(0,0);for(const a of document.querySelectorAll('.nav nav a'))a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');const t=$.querySelector('h1,h2');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}};
const abre=(t,...c)=>{dlg.replaceChildren(h('h2',{id:'dlgT'},t),...c.flat().filter(Boolean));if(!dlg.open)dlg.showModal()},cierra=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)cierra()});
const opcion=(v,t,sel)=>h('option',{value:v,selected:sel},t),campo=(t,e)=>h('label',{class:'campo'},t,e);
const ir=v=>{if(location.hash==='#'+v)ruta();else location.hash=v};

/* apariencia */
const oscuro=matchMedia('(prefers-color-scheme:dark)');
function viste(){raiz.dataset.tema=aj.tema==='auto'?(oscuro.matches?'oscuro':'claro'):aj.tema;raiz.dataset.color=aj.color;raiz.dataset.letra=aj.letra;raiz.dataset.cuerpo=aj.cuerpo}
oscuro.addEventListener('change',viste);viste();

/* empezar un simulacro */
function empieza(titulo,qs,o={}){if(!qs.length)return;
  const ya=()=>{S={titulo,q:qs.map(q=>q.id),r:{},f:{},i:0,ver:o.ver||(o.examen?'fin':aj.modo),seg:o.reloj?Math.round(qs.length*MIN*60):0,fin:false,ex:o.examen||0};guarda();if(dlg.open)cierra();ir('pregunta')};
  const n=S&&!S.fin?Object.keys(S.r).length:0;
  if(n)abre('Tienes un simulacro a medias',h('p',{},`«${S.titulo}» tiene ${n} de ${S.q.length} respondidas. Si empiezas otro, se pierde.`),h('div',{class:'fila'},b('Seguir con el que tenía',()=>{cierra();ir('pregunta')},'p'),b('Empezar el nuevo',ya)));else ya()}
const orden=a=>a.sort((x,y)=>parseFloat(x.n)-parseFloat(y.n));

/* la portada escribe MIR en casillas y rellena las de hoy */
const LETRAS=['X...X.XXX.XXXX.','XX.XX..X..X...X','X.X.X..X..X...X','X...X..X..XXXX.','X...X..X..X.X..','X...X..X..X..X.','X...X.XXX.X...X'],CASILLAS=(()=>{const c=[];for(const [a,z] of [[0,5],[6,9],[10,15]])for(let y=0;y<7;y++)for(let x=a;x<z;x++)if(LETRAS[y][x]==='X')c.push((y+1)*17+x+1);return c})();
function hoja(){const hoy=dias[dia()]||0,lleno=Math.floor(CASILLAS.length*Math.min(1,hoy/aj.meta)),g=h('div',{class:'hoja','aria-hidden':'true'});
  for(let i=0;i<153;i++){const k=CASILLAS.indexOf(i);g.append(h('i',{class:k<0?null:k<lleno?'l f':'l',css:k>=0&&k<lleno?'--i:'+k:null}))}
  return h('div',{class:'der'},g,h('p',{class:'hoy'},hoy>=aj.meta?`Hoja completa: hoy llevas ${pl(hoy,'pregunta','preguntas')}.`:`Hoy llevas ${hoy} de ${aj.meta}. Cada respuesta rellena un poco la hoja.`))}
function falta(){if(!aj.fecha)return'';const n=Math.round((new Date(aj.fecha+'T12:00')-new Date(dia()+'T12:00'))/864e5);return n>1?`Faltan ${n} días para tu examen.`:n===1?'Tu examen es mañana.':n===0?'Tu examen es hoy. Mucha suerte.':''}

function inicio(){const fallos=I.filter(q=>hecho[q.id]===0),guard=I.filter(q=>marca[q.id]),of=I.filter(q=>q.a).length,cuatro=I.filter(q=>q.k===4&&q.x),con=I.filter(q=>q.im);
  pinta('inicio',
  h('div',{class:'portada'},h('div',{},h('h1',{},aj.nombre?`Hola, ${aj.nombre}`:'Practica para el MIR'),h('p',{},falta()||`${num(of)} preguntas oficiales de ${ANIOS.at(-1)} a ${ANIOS[0]} y ${num(I.length-of)} nuevas, con el porqué de cada opción.`),h('div',{class:'fila'},b('Simulacro breve de 20',()=>empieza('Simulacro breve',baraja(cuatro).slice(0,20)),'p'),b('Examen completo de 210',()=>empieza('Examen completo',baraja(cuatro).slice(0,210),{examen:1,reloj:1})))),hoja()),
  S&&!S.fin&&h('div',{class:'sigue'},h('span',{},`«${S.titulo}» sigue abierto: ${Object.keys(S.r).length} de ${S.q.length} respondidas.`),b('Continuar',()=>ir('pregunta'),'n')),
  fallos.length+guard.length>0&&h('section',{},h('h2',{},'Tus repasos'),h('p',{},'Las que fallas se guardan solas y salen de aquí cuando las aciertas.'),h('div',{class:'fila'},b(`Repasar fallos (${num(fallos.length)})`,()=>empieza('Repaso de fallos',baraja(fallos).slice(0,50)),'n',!fallos.length),b(`Guardadas (${num(guard.length)})`,()=>empieza('Preguntas guardadas',guard),'',!guard.length))),
  h('section',{},h('h2',{},'Por complejidad'),h('p',{},'Empieza por las directas y sube cuando aciertes la mayoría.'),h('div',{class:'niveles'},[[1,'Un dato o un concepto'],[2,'Reconocer el cuadro y decidir'],[3,'Varios pasos, cálculos o excepciones']].map(([z,t])=>{const q=I.filter(x=>x.z===z),d=q.filter(x=>x.id in hecho),a=d.filter(x=>hecho[x.id]).length;return h('button',{type:'button',on:()=>nivel(z)},h('span',{class:'pt','aria-hidden':'true'},[1,2,3].map(i=>h('i',{class:i<=z?'si':null}))),h('b',{},NIV[z]+'s'),h('span',{},t),h('span',{},d.length?`${num(d.length)} de ${num(q.length)}, aciertas el ${pc(a,d.length)}`:pl(q.length,'pregunta','preguntas')))}))),
  con.length>0&&h('section',{},h('h2',{},'Con imagen'),h('p',{},`${num(con.length)} preguntas en las que hay que leer una imagen: un electro, una radiografía, un fondo de ojo, un frotis, una gráfica… Son ilustraciones hechas para practicar.`),h('div',{class:'fila'},b('Practicar 20 con imagen',()=>empieza('Preguntas con imagen',baraja(con).slice(0,20)),'n'))),
  h('section',{},h('h2',{},'Exámenes oficiales'),h('p',{},'Con reloj y la corrección al final. Faltan las anuladas y las que llevan imagen.'),h('div',{class:'anios'},ANIOS.map(a=>{const q=I.filter(x=>x.a===a),u=hist.filter(x=>x.t==='MIR '+a).at(-1);return h('button',{type:'button',on:()=>empieza('MIR '+a,orden(q.slice()),{examen:1,reloj:1})},h('b',{},String(a)),h('span',{},u?`Acertaste el ${pc(u.ok,u.n)}`:q.length+' preguntas'))}))),
  arma(),
  h('section',{},h('h2',{},'Por asignatura'),h('p',{},'Elige una y, si quieres, un tema concreto.'),h('div',{class:'asigs'},asigs().map(([s,n,q])=>{const d=q.filter(x=>x.id in hecho).length;return h('button',{type:'button',class:'asig',css:`--w:${d/q.length*100}%`,on:()=>elige(s)},h('b',{},n),h('span',{},d?`${d} de ${q.length}`:q.length),h('i',{}))}))),
  h('section',{},h('p',{class:'fino'},'Las explicaciones son propias y no son oficiales. Si encuentras un error, avísanos.'),h('p',{class:'fino'},'Origen de las preguntas oficiales: Ministerio de Sanidad (España), exámenes MIR. Prasy no tiene relación con el Ministerio. Algunas explicaciones son de médicos de CasiMedicos, con licencia CC BY 4.0, y llevan su firma.')))}
const asigs=()=>Object.entries(T).map(([s,[n]])=>[s,n,I.filter(x=>x.s===s)]).sort((x,y)=>x[1].localeCompare(y[1],'es'));

/* simulacro a medida */
function arma(){const g={as:new Set(),de:ANIOS.at(-1),a:ANIOS[0],n:30,cu:'todas',ni:[],vi:false,im:false,nu:true,re:false,ver:aj.modo,...lee('arma',{})};g.as=new Set((g.as&&[...g.as])||[]);
  const cuenta=h('p',{class:'fino',role:'status'}),fuera=()=>I.filter(q=>(!g.as.size||g.as.has(q.s))&&(q.a?q.a>=Math.min(g.de,g.a)&&q.a<=Math.max(g.de,g.a):g.nu)&&(!g.ni.length||g.ni.includes(q.z))&&(!g.vi||q.v)&&(!g.im||q.im)&&(g.cu==='sin'?!(q.id in hecho):g.cu==='mal'?hecho[q.id]===0:true)),bo=b('Empezar mi simulacro',()=>empieza('Simulacro a medida',baraja(fuera()).slice(0,g.n),{examen:g.ver==='fin'?1:0,reloj:g.re,ver:g.ver}),'p');
  const pinto=()=>{const n=fuera().length;cuenta.textContent=n?`Hay ${pl(n,'pregunta','preguntas')} con estos filtros. ${n<g.n?'Saldrán todas.':`Saldrán ${num(g.n)} al azar.`}`:'No hay ninguna con estos filtros. Quita alguno.';bo.disabled=!n;pon('arma',{...g,as:[...g.as]})};
  const chip=(t,on,f)=>{const i=h('input',{type:'checkbox'});i.checked=on;i.addEventListener('change',()=>{f(i.checked);pinto()});return h('label',{class:'chip'},i,t)},sel=(k,o,n)=>{const e=h('select',{},o.map(([v,t])=>opcion(v,t,String(g[k])===String(v))));e.addEventListener('change',()=>{g[k]=n?+e.value:e.value;pinto()});return e};
  const an=ANIOS.map(a=>[a,a]);pinto();
  return h('section',{id:'arma'},h('h2',{},'Arma tu simulacro'),h('p',{},'Si no marcas ninguna asignatura, entran todas. Se recuerda lo último que elegiste.'),h('div',{class:'arma'},h('fieldset',{},h('legend',{},'Asignaturas'),h('div',{class:'chips'},asigs().map(([s,n])=>chip(n,g.as.has(s),x=>x?g.as.add(s):g.as.delete(s))))),
   h('div',{},h('div',{class:'dos'},campo('Desde el año',sel('de',an,1)),campo('Hasta el año',sel('a',an,1))),h('div',{class:'dos'},campo('Cuántas',sel('n',[10,20,30,50,100,210].map(v=>[v,v+' preguntas']),1)),campo('Cuáles',sel('cu',[['todas','Todas'],['sin','Sin hacer'],['mal','Falladas']]))),h('fieldset',{css:'margin-bottom:18px'},h('legend',{},'Complejidad'),h('div',{class:'chips'},[1,2,3].map(z=>chip(NIV[z],g.ni.includes(z),x=>g.ni=x?[...g.ni,z]:g.ni.filter(v=>v!==z))))),campo('Ver la explicación',sel('ver',[['ya','Al responder'],['fin','Al final']])),
   h('div',{class:'chips',css:'margin-bottom:18px'},chip('Con reloj',g.re,x=>g.re=x),chip('Con imagen',g.im,x=>g.im=x),chip('Con animación o cuadro',g.vi,x=>g.vi=x),chip('Incluir las nuevas',g.nu,x=>g.nu=x)),bo,h('div',{css:'margin-top:12px'},cuenta))))}

function nivel(z){const de=I.filter(q=>q.z===z),st=h('select',{},opcion('','Todas las asignaturas'),asigs().map(([s,n])=>opcion(s,`${n} (${de.filter(q=>q.s===s).length})`))),sc=h('select',{},[10,20,50].map(v=>opcion(v,v+' preguntas'))),av=h('p',{role:'status',css:'margin-top:14px'});
  abre(`Preguntas ${NIV[z].toLowerCase()}s`,campo('Asignatura',st),campo('Cuántas',sc),av,h('div',{class:'fila'},b('Empezar',()=>{const q=de.filter(q=>!st.value||q.s===st.value);if(!q.length){av.textContent='No hay preguntas de este nivel en esa asignatura.';return}const n=q.filter(x=>!(x.id in hecho));empieza(`${NIV[z]}s${st.value?', '+T[st.value][0]:''}`,[...baraja(n),...baraja(q.filter(x=>x.id in hecho))].slice(0,+sc.value))},'p'),b('Cancelar',cierra)))}

function elige(s){const [n,ts]=T[s],de=I.filter(q=>q.s===s),st=h('select',{},opcion('',`Todos los temas (${de.length})`),ts.map((t,i)=>[t,i]).filter(([,i])=>de.some(q=>q.t===i)).sort((a,z)=>a[0].localeCompare(z[0],'es')).map(([t,i])=>opcion(i,`${t} (${de.filter(q=>q.t===i).length})`))),sc=h('select',{},[10,20,50].map(v=>opcion(v,v+' preguntas')),opcion(9999,'Todas')),so=h('select',{},opcion('','Todas'),opcion('n','Sin hacer todavía'),opcion('m','Las que fallé')),sn=h('select',{},opcion('','Todas'),[1,2,3].map(z=>opcion(z,`${NIV[z]}s (${de.filter(q=>q.z===z).length})`)));
  const aviso=h('p',{role:'status',css:'margin-top:14px'});
  abre(n,campo('Tema',st),campo('Cuántas',sc),h('div',{class:'dos'},campo('Cuáles',so),campo('Complejidad',sn)),aviso,h('div',{class:'fila'},b('Empezar',()=>{const q=de.filter(q=>(st.value===''||q.t===+st.value)&&(!sn.value||q.z===+sn.value)&&(so.value==='n'?!(q.id in hecho):so.value==='m'?hecho[q.id]===0:true));if(!q.length){aviso.textContent='No hay preguntas con esos filtros. Prueba con «Todas».';return}empieza(st.value===''?n:ts[+st.value],baraja(q).slice(0,+sc.value))},'p'),b('Cancelar',cierra)))}

/* pregunta */
const hora=s=>{s=Math.max(0,s);const p=n=>String(n).padStart(2,'0');return `${Math.floor(s/3600)}:${p(Math.floor(s/60)%60)}:${p(s%60)}`};
const TACHA='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 10h14M6 5.500h8M6 14.500h8"/></svg>';
async function pregunta(){if(!S)return ir('inicio');const yo=++turno,id=S.q[S.i],m=por.get(id);let q,pv;S.f??={};
  try{q=await dato(id);if(q.cp)pv=await dato(q.cp)}catch{if(yo===turno)pinta('pregunta',h('div',{class:'preg'},h('h2',{},'No se pudo cargar la pregunta'),h('p',{},'Revisa tu conexión y vuelve a intentarlo.'),h('div',{class:'mov'},b('Volver al inicio',()=>ir('inicio')),b('Reintentar',pregunta,'p'))));return}
  if(yo!==turno)return;
  const r=S.r[id],ve=S.fin||(S.ver==='ya'&&r!=null),reloj=h('span',{class:'reloj',role:'timer'}),fu=new Set(S.f[id]||[]);
  const gu=b(marca[id]?'Guardada':'Guardar',()=>{if(marca[id])delete marca[id];else marca[id]=1;pon('marca',marca);gu.textContent=marca[id]?'Guardada':'Guardar';gu.setAttribute('aria-pressed',String(!!marca[id]))});gu.setAttribute('aria-pressed',String(!!marca[id]));
  const ops=h('ol',{class:'ops'},q.o.map((o,j)=>{const ok=ve&&j===q.r,no=ve&&j===r&&j!==q.r,op=h('button',{type:'button',class:['op',ok?'ok':no?'no':r===j?'m':'',!ve&&fu.has(j)?'fuera':''].filter(Boolean).join(' '),disabled:ve,'aria-pressed':String(r===j),on:()=>responde(id,j,q.r)},h('i',{},String(j+1)),h('span',{},o,ok?h('small',{},r===j?'Correcta, la has acertado':'Correcta'):no?h('small',{},'La que marcaste'):''));
    let ta='';if(!ve){ta=h('button',{type:'button',class:'tacha','aria-label':`Descartar la opción ${j+1}`,title:'Descartar','aria-pressed':String(fu.has(j)),on:()=>{fu.has(j)?fu.delete(j):fu.add(j);S.f[id]=[...fu];guarda();op.classList.toggle('fuera',fu.has(j));ta.setAttribute('aria-pressed',String(fu.has(j)))}});ta.innerHTML=TACHA}
    return h('li',{},op,ta)}));
  const ult=S.i===S.q.length-1,pasa=d=>{S.i+=d;guarda();pregunta()};
  const caja=h('article',{class:'preg'},h('p',{class:'de'},m.a?`${T[m.s][0]}, MIR ${m.a}, pregunta ${m.n}`:`${T[m.s][0]}, pregunta nueva`,ve&&m.z?`. ${NIV[m.z]}.`:''),pv&&h('div',{class:'previo'},h('b',{},'Caso de la pregunta anterior'),pv.e.map(t=>h('p',{},t))),h('h2',{class:'enun'},q.e.map(t=>h('span',{},t))),q.g&&dibujo(q),q.im&&h('figure',{},h('img',{src:'datos/imagenes/'+q.im,alt:q.alt||'Imagen de la pregunta'})),ops);
  if(ve)caja.append(explica(q),nota(id));
  caja.append(h('div',{class:'mov'},b('Anterior',()=>pasa(-1),'',!S.i),ult?b(S.fin?'Ver resultado':'Terminar',()=>S.fin?ir('resultado'):termina(),'p'):b('Siguiente',()=>pasa(1),'p')));
  const lado=S.q.length>1&&h('aside',{class:'lado','aria-label':'Mapa de preguntas'},h('h3',{},'Tu hoja'),casillas());
  pinta('pregunta',h('div',{class:'barra',css:`--v:${(S.i+1)/S.q.length}`},h('span',{class:'n'},`${S.i+1} de ${S.q.length}`),reloj,gu,b('Mapa',mapa)),h('div',{class:'mesa'+(lado?' con':'')},caja,lado||''));
  lado&&lado.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'});scrollTo(0,0);
  if(S.seg&&!S.fin){const p=()=>{reloj.textContent=hora(S.seg);reloj.classList.toggle('poco',S.seg<600)};p();let u=Date.now();tic=setInterval(()=>{const d=Math.floor((Date.now()-u)/1000);if(!d)return;u+=d*1000;S.seg-=d;p();if(S.seg%5===0)guarda();if(S.seg<=0){S.seg=0;if(dlg.open)cierra();corrige()}},500)}
  if(ve){const pz=caja.querySelector('.piezas');piezas(q,pz).catch(()=>pz.append(h('p',{},'No se pudieron cargar los esquemas de esta pregunta.')))}}

async function responde(id,j,ok){if(S.fin||(S.ver==='ya'&&S.r[id]!=null))return;
  if(S.ver==='ya'){S.r[id]=j;hecho[id]=j===ok?1:0;pon('hecho',hecho);suma(1);guarda();const y=scrollY;await pregunta();scrollTo(0,y);$.querySelector('.exp>h3')?.focus({preventScroll:true});return}
  if(S.r[id]===j)delete S.r[id];else S.r[id]=j;guarda();
  $.querySelectorAll('.op').forEach((e,k)=>{const s=S.r[id]===k;e.classList.toggle('m',s);e.setAttribute('aria-pressed',String(s))});$.querySelector('.lado [aria-current]')?.classList.toggle('m',S.r[id]!=null)}

/* dibujo del enunciado: electro, gráfica, frotis, esquema... */
function dibujo(q){const d=h('div',{class:'marco',role:q.g.t==='tabla'?null:'img','aria-label':q.g.t==='tabla'?null:q.alt||'Imagen de la pregunta'}),f=h('figure',{class:'fig-'+q.g.t+(q.g.doce?' doce':'')},d);
  try{if(q.g.t==='esquema')window.animacionMIR(d,{titulo:q.alt||'',h:q.g.h,el:q.g.el,pasos:[{t:'',ver:q.g.el.map(e=>e.id)}]});else d.innerHTML=window.dibujoMIR(q.g,innerWidth<560)}catch{return h('p',{class:'aviso'},'No se pudo dibujar la imagen. '+(q.alt||''))}
  requestAnimationFrame(()=>{if(d.scrollWidth>d.clientWidth+2){d.tabIndex=0;f.append(h('figcaption',{},'Desliza la imagen hacia los lados para verla entera.'))}});return f}

/* explicación: la correcta, las otras una a una y la clave */
function explica(q){const e=h('div',{class:'exp'},h('h3',{tabindex:-1},'Por qué'));if(q.d)e.append(h('p',{class:'aviso',css:'margin:0 0 14px'},'La respuesta de esta pregunta admite discusión.'));
  if(!q.x)e.append(h('p',{},`La correcta es la ${q.r+1}. La explicación todavía está en preparación.`));
  for(const x of q.x||[]){if(x.a)e.append(h('h4',{},'Comentario de '+x.a));let li=null;
    for(const t of x.p){const m=t.match(/^(\d): ?(.+)$/s),k=t.match(/^Clave MIR: ?(.+)$/s);
      if(m&&!x.a){if(!li)e.append(li=h('ul',{class:'otras'}));li.append(h('li',{},h('i',{class:+m[1]===q.r+1?'si':null},m[1]),h('p',{},m[2][0].toUpperCase()+m[2].slice(1))));continue}
      li=null;e.append(k&&!x.a?h('p',{class:'clave'},h('b',{},'Clave: '),k[1]):h('p',{class:/^Ojo/.test(t)?'aviso':/^Correcta/.test(t)?'bien':null},t))}}
  e.append(h('div',{class:'piezas'}));return e}
async function piezas(q,el){if(q.a){await trozo('animaciones',24,q.a);for(const a of q.a){const d=h('div',{class:'lamina'});el.append(h('div',{class:'pieza'},h('h3',{},M.animaciones[a].titulo),d));window.animacionMIR(d,M.animaciones[a])}}
  if(q.c){await trozo('cuadros',12,q.c.map(c=>c[0]));for(const [c,r] of q.c){const d=h('div',{class:'lamina'});el.append(h('div',{class:'pieza'},h('h3',{},M.cuadros[c].titulo),d));window.cuadroMIR(d,M.cuadros[c],r)}}}
function nota(id){const t=h('textarea',{rows:2,placeholder:'Escribe algo que te ayude a recordarla'});t.value=notas[id]||'';t.addEventListener('input',()=>{if(t.value.trim())notas[id]=t.value;else delete notas[id];pon('notas',notas)});return h('div',{class:'nota'},campo('Mi nota',t))}

/* mapa, corrección y resultado */
const clase=id=>{const r=S.r[id];if(r==null)return'';if(!S.fin&&S.ver!=='ya')return'm';const q=M.bancos?.[por.get(id).s]?.[id];return q?(q.r===r?'ok':'no'):hecho[id]?'ok':'no'};
const casillas=()=>h('div',{class:'mapa'},S.q.map((id,i)=>h('button',{type:'button',class:(clase(id)+(marca[id]?' g':'')).trim(),'aria-current':i===S.i&&!S.res?'true':null,'aria-label':`Pregunta ${i+1}${S.r[id]!=null?', respondida':', sin responder'}`,on:()=>{S.i=i;guarda();if(dlg.open)cierra();if(document.body.dataset.v==='pregunta')pregunta();else ir('pregunta')}},String(i+1))));
function mapa(){abre('Mapa de preguntas',h('p',{},`${Object.keys(S.r).length} respondidas de ${S.q.length}. Las guardadas llevan un aro.`),casillas(),h('div',{class:'fila'},S.fin?b('Ver resultado',()=>{cierra();ir('resultado')},'p'):b('Terminar y corregir',()=>{cierra();termina()},'p'),b('Salir y guardar',()=>{cierra();guarda();ir('inicio')}),b('Cerrar',cierra)))}
function termina(){const f=S.q.length-Object.keys(S.r).length;if(!f)return corrige();abre('¿Terminar ya?',h('p',{},f===1?'Te queda 1 pregunta en blanco. En blanco no resta.':`Te quedan ${f} preguntas en blanco. En blanco no restan.`),h('div',{class:'fila'},b('Terminar y corregir',()=>{cierra();corrige()},'p'),b('Seguir respondiendo',cierra)))}
async function corrige(){clearInterval(tic);try{await Promise.all([...new Set(S.q.map(i=>por.get(i).s))].map(carga))}catch{abre('No se pudo corregir',h('p',{},'Faltan datos por cargar. Tus respuestas están guardadas.'),h('div',{class:'fila'},b('Reintentar',()=>{cierra();corrige()},'p')));return}
  let ok=0,no=0;for(const id of S.q)if(S.r[id]!=null){const a=S.r[id]===M.bancos[por.get(id).s][id].r;hecho[id]=a?1:0;a?ok++:no++}pon('hecho',hecho);if(S.ver!=='ya')suma(ok+no);
  S.fin=true;guarda();hist.push({t:S.titulo,d:dia(),ok,no,n:S.q.length});if(hist.length>200)hist.shift();pon('hist',hist);ir('resultado')}
async function resultado(){if(!S||!S.fin)return ir('inicio');try{await Promise.all([...new Set(S.q.map(i=>por.get(i).s))].map(carga))}catch{}
  let ok=0,no=0;const A={};for(const id of S.q){const s=por.get(id).s,a=A[s]??=[0,0,0],c=clase(id);if(!c)a[2]++;else if(c==='ok'){a[0]++;ok++}else{a[1]++;no++}}
  const bl=S.q.length-ok-no,mal=S.q.filter(i=>clase(i)==='no').map(i=>por.get(i));
  pinta('resultado',h('div',{class:'res'},h('h1',{},`${ok} de ${S.q.length} correctas`),h('p',{},`${pl(no,'fallo','fallos')} y ${bl} en blanco. Con la puntuación del MIR son ${num(ok*3-no)} puntos de ${num(S.q.length*3)}: cada acierto suma 3 y cada fallo resta 1.`),h('div',{class:'fila'},b('Revisar las respuestas',()=>{S.i=0;guarda();ir('pregunta')},'p'),mal.length?b('Repetir los fallos',()=>empieza('Repaso de fallos',baraja(mal))):'',b('Volver al inicio',()=>ir('inicio')))),
  h('section',{},h('h2',{},'Por asignatura'),h('div',{class:'tabla',css:'margin-top:16px'},h('table',{},h('thead',{},h('tr',{},['Asignatura','Bien','Mal','Blanco'].map(t=>h('th',{scope:'col'},t)))),h('tbody',{},Object.entries(A).sort((x,y)=>y[1][1]-x[1][1]).map(([s,a])=>h('tr',{},h('td',{},T[s][0]),a.map(n=>h('td',{},String(n))))))))),
  h('section',{},h('h2',{},'Pregunta a pregunta'),h('p',{},'Toca una para ver por qué.'),casillas()))}

/* tarjetas: cada acierto sube un escalón y tarda más en volver */
const ESC=[0,1,3,7,16,35];
function tarjetas(){const pool=I.filter(q=>q.c),hoy=dia(),toca=pool.filter(q=>tarj[q.id]&&tarj[q.id][1]<=hoy),nuevas=pool.filter(q=>!tarj[q.id]),caj=ESC.map((_,k)=>pool.filter(q=>tarj[q.id]&&tarj[q.id][0]===k).length),s=h('select',{},opcion('','Todas las asignaturas'),asigs().map(([k,n])=>opcion(k,n)));
  const va=(l,n)=>{const f=l.filter(q=>!s.value||q.s===s.value);if(!f.length){av.textContent='No hay tarjetas de esa asignatura ahora mismo.';return}mazo=baraja(f).slice(0,n);carta()},av=h('p',{class:'fino',role:'status'});
  pinta('tarjetas',h('h1',{class:'tit'},'Tarjetas'),h('p',{class:'fino'},'Piensa la respuesta antes de darle la vuelta. Si la sabes, sube un escalón y tarda más en volver; si no, vuelve hoy.'),
  h('ul',{class:'cajas'},ESC.map((d,k)=>h('li',{},h('b',{},num(caj[k])),k?pl(d,'día','días'):'Hoy'))),
  h('div',{css:'max-width:420px'},campo('Asignatura',s)),h('div',{class:'fila'},b(`Repasar las de hoy (${toca.length})`,()=>va(toca,40),toca.length?'p':'',!toca.length),b('Aprender 10 nuevas',()=>va(nuevas,10),toca.length?'':'p',!nuevas.length)),h('div',{css:'margin-top:12px'},av))}
async function carta(){if(!mazo?.length){mazo=null;pinta('tarjetas',h('div',{class:'carta'},h('h2',{},'Has terminado esta tanda'),h('p',{css:'margin-top:10px'},'Las que no sabías vuelven hoy. Las demás, cuando les toque.'),h('div',{class:'fila'},b('Volver a las tarjetas',tarjetas,'p'))));return}
  const yo=++turno,m=mazo[0];let q;try{q=await dato(m.id)}catch{abre('No se pudo cargar',h('p',{},'Revisa tu conexión y vuelve a intentarlo.'),h('div',{class:'fila'},b('Cerrar',cierra,'p')));return}if(yo!==turno)return;
  const sabe=v=>{const e=tarj[m.id]?.[0]??0,k=v?Math.min(ESC.length-1,e+1):0;tarj[m.id]=[k,dia(mas(ESC[k]))];pon('tarj',tarj);mazo.shift();carta()},fila=h('div',{class:'fila'}),c=h('article',{class:'carta'},h('p',{class:'fino',css:'margin-bottom:10px'},`${T[m.s][0]}. Quedan ${mazo.length}.`),h('h2',{class:'enun'},q.e.map(t=>h('span',{},t))),fila);
  fila.append(b('Ver la respuesta',()=>{const cl=q.x[0].p.find(t=>t.startsWith('Clave MIR'));fila.before(h('div',{class:'resp',tabindex:-1},h('b',{},q.o[q.r]),cl?h('p',{},cl.replace(/^Clave MIR: ?/,'').replace(/^./,z=>z.toUpperCase())):''));fila.replaceChildren(b('No la sabía',()=>sabe(0)),b('La sabía',()=>sabe(1),'p'));c.querySelector('.resp').focus()},'p'));
  pinta('tarjetas',c)}

/* progreso */
function progreso(){const ids=Object.keys(hecho).filter(i=>por.has(i)),ok=ids.filter(i=>hecho[i]).length,fila=asigs().map(([s,n,q])=>{const d=q.filter(x=>x.id in hecho),b=d.filter(x=>hecho[x.id]).length;return{s,n,q:q.length,d:d.length,b}}).sort((a,z)=>(a.d?a.b/a.d:2)-(z.d?z.b/z.d:2));
  const corto=d=>new Date(d+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'long'});
  pinta('progreso',h('h1',{class:'tit'},'Tu progreso'),h('p',{class:'fino'},ids.length?`Has hecho ${num(ids.length)} de ${num(I.length)} preguntas y aciertas el ${pc(ok,ids.length)}.`:'Aquí verás tus aciertos por asignatura. Empieza con un simulacro breve.'),
  h('section',{},h('h2',{},'Últimos 28 días'),h('p',{},`Cada casilla es un día. Se llena al llegar a tu meta de ${aj.meta} preguntas.`),h('ul',{class:'dias'},[...Array(28)].map((_,i)=>{const d=dia(mas(i-27)),n=dias[d]||0;return h('li',{class:i===27?'hoyd':null,css:`--p:${Math.min(100,n/aj.meta*100)}%`,role:'img','aria-label':`${corto(d)}: ${pl(n,'pregunta','preguntas')}`,title:`${corto(d)}: ${pl(n,'pregunta','preguntas')}`})}))),
  h('section',{},h('h2',{},'Por asignatura'),h('p',{},'Primero, las que más te cuestan. Toca una para practicarla.'),h('div',{class:'tabla'},h('table',{},h('thead',{},h('tr',{},['Asignatura','Hechas','Aciertos'].map(t=>h('th',{scope:'col'},t)))),h('tbody',{},fila.map(f=>h('tr',{},h('td',{},h('button',{type:'button',class:'enla',on:()=>elige(f.s)},f.n)),h('td',{},`${f.d} de ${f.q}`),h('td',{},pc(f.b,f.d)||'Sin datos'))))))),
  hist.length?h('section',{},h('h2',{},'Simulacros terminados'),h('div',{class:'tabla',css:'margin-top:16px'},h('table',{},h('thead',{},h('tr',{},['Simulacro','Día','Bien','Mal','Puntos'].map(t=>h('th',{scope:'col'},t)))),h('tbody',{},hist.slice(-12).reverse().map(x=>h('tr',{},h('td',{},x.t),h('td',{},corto(x.d)),h('td',{},String(x.ok)),h('td',{},String(x.no)),h('td',{},`${num(x.ok*3-x.no)} de ${num(x.n*3)}`))))))):'')}

/* ajustes */
function ajustes(){const pone=(k,v)=>{aj[k]=v;pon('ajustes',aj);viste()},grupo=(t,k,o)=>h('fieldset',{},h('legend',{},t),h('div',{class:'chips'},o.map(([v,n,c])=>{const i=h('input',{type:'radio',name:k,value:v});i.checked=String(aj[k])===String(v);i.addEventListener('change',()=>pone(k,v));return h('label',{class:'chip',css:c?'--m:'+c:null},i,n)}))),texto=(t,k,p)=>{const i=h('input',{...p,value:aj[k]});i.addEventListener('input',()=>pone(k,i.value.trim()));return campo(t,i)};
  pinta('ajustes',h('h1',{class:'tit'},'A tu manera'),h('p',{class:'fino'},'Los cambios se ven al momento y se guardan en este navegador.'),
  h('div',{class:'ajus'},h('div',{},h('h2',{},'Tú y tu examen'),h('div',{class:'dos'},texto('Cómo te llamas','nombre',{type:'text',maxlength:24,autocomplete:'given-name'}),texto('Fecha del examen','fecha',{type:'date'})),grupo('Meta de cada día','meta',[20,40,80,120].map(n=>[n,n+' preguntas']))),
  h('div',{},h('h2',{},'Aspecto'),h('div',{css:'display:grid;gap:22px'},grupo('Tema','tema',[['auto','Como mi dispositivo'],['claro','Claro'],['sepia','Sepia'],['oscuro','Oscuro']]),grupo('Color','color',[['prasy','Prasy','linear-gradient(90deg,#0B2540 50%,#FFC53D 50%)'],['bosque','Bosque','linear-gradient(90deg,#10382F 50%,#9BE3BD 50%)'],['granate','Granate','linear-gradient(90deg,#471427 50%,#FFB9A6 50%)'],['violeta','Violeta','linear-gradient(90deg,#2B1F55 50%,#CDBCFF 50%)']]))),
  h('div',{},h('h2',{},'Lectura'),h('div',{css:'display:grid;gap:22px'},grupo('Letra de las preguntas','letra',[['prasy','Normal'],['serif','De libro'],['amplia','Más ancha']]),grupo('Tamaño','cuerpo',[['s','Pequeño'],['m','Mediano'],['l','Grande'],['xl','Muy grande']]),grupo('Ver la explicación','modo',[['ya','Al responder'],['fin','Al final']]),h('p',{class:'preg fino',css:'margin:0'},'Mujer de 62 años con disnea de esfuerzo progresiva. Así se leerán tus preguntas.'))),
  h('div',{},h('h2',{},'Tus datos'),h('p',{class:'fino'},'Tus respuestas, notas y tarjetas están solo en este navegador.'),h('div',{class:'fila',css:'margin-top:14px'},b('Guardar una copia',copia),b('Recuperar una copia',recupera),b('Borrar mi progreso',()=>abre('¿Borrar tu progreso?',h('p',{},'Se borran respuestas, fallos, guardadas, notas, tarjetas y simulacros. No se puede deshacer. Tus ajustes se quedan.'),h('div',{class:'fila'},b('Borrar todo',()=>{for(const k of CL)if(k!=='ajustes')try{localStorage.removeItem('prasy-mir-'+k)}catch{}S=null;location.hash='inicio';location.reload()},'p'),b('Cancelar',cierra))))))))}
const CL=['hecho','marca','dias','hist','notas','tarj','ajustes','sesion','arma'];
function copia(){if(S)guarda();const o={prasyMir:1};for(const k of CL)o[k]=lee(k,null);const u=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'})),a=h('a',{href:u,download:`prasy-mir-${dia()}.json`});a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
function recupera(){const i=h('input',{type:'file',accept:'.json,application/json'});i.addEventListener('change',async()=>{try{const o=JSON.parse(await i.files[0].text());if(o.prasyMir!==1)throw 0;S=null;for(const k of CL)if(o[k]!=null)pon(k,o[k]);location.hash='inicio';location.reload()}catch{abre('Ese archivo no sirve',h('p',{},'Elige una copia guardada desde este simulador. Se llama prasy-mir y termina en .json.'),h('div',{class:'fila'},b('Cerrar',cierra,'p')))}});i.click()}

/* teclado y navegación */
addEventListener('keydown',e=>{if(document.body.dataset.v!=='pregunta'||dlg.open||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
  if(/^[1-5]$/.test(e.key))$.querySelectorAll('.op')[e.key-1]?.click();else if(e.key==='ArrowRight'&&S&&S.i<S.q.length-1)$.querySelector('.mov .b.p')?.click();else if(e.key==='ArrowLeft')$.querySelector('.mov .b')?.click()});
const V={inicio,pregunta,resultado,tarjetas,progreso,ajustes};
function ruta(){const v=location.hash.slice(1);if(v==='contenido')return;if(dlg.open)cierra();if(S)guarda();(V[v]||inicio)()}
addEventListener('hashchange',ruta);addEventListener('pagehide',()=>{if(S)guarda()});
ruta()})();
