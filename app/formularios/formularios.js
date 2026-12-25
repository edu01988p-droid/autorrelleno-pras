/* Prasy · formularios. Lo del paciente vive solo en esta pantalla; en el equipo se recuerdan el centro y el profesional si se pide */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],{e,cabe,MOT}=Hojas,fo=$('#fo'),LL='prasyForm';
const PASOS=[['paciente','Paciente'],['pide','Destino'],['cuadro','Cuadro'],['dx','Diagnóstico'],['firma','Firma']],NOM={'053':'Destino','007':'Pedido','012':'Pedido'};
const PROPIOS=['ci','cu','cn','ct','mn','ma1','ma2','mc','espo'];
const p2=n=>String(n).padStart(2,'0'),hoy=()=>{const d=new Date;return[`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,`${p2(d.getHours())}:${p2(d.getMinutes())}`]};
const nuevo=()=>{const[f,h]=hoy();return{ap1:'',ap2:'',no1:'',no2:'',hc:'',sexo:'',nac:'',edad:'',cond:'A',tel:'',rp:'',rc:'',rq:'',arch:'',tipo:'R',motivo:'',serv:'C',cama:'',sala:'',dn:'',di:'MSP',ds:'Consulta externa',de:'',urg:'N',est:'',estx:'',prio:'R',sed:'N',cont:'N',fum:'',motx:'',resumen:'',hallazgos:'',plan:'',dx:[],fecha:f,hora:h}};
let o={...nuevo(),ci:'MSP',cu:'',cn:'',ct:'',mn:'',ma1:'',ma2:'',mc:'',espo:'Medicina general'},f='053',paso='paciente',antes=null,lugar=null,copia=null;
const lee=()=>{try{return JSON.parse(localStorage.getItem(LL)||'null')}catch{return null}},guarda=()=>{try{$('#recuerda').checked?localStorage.setItem(LL,JSON.stringify({...Object.fromEntries(PROPIOS.map(k=>[k,o[k]])),lugar})):localStorage.removeItem(LL)}catch{}};
const m0=lee();if(m0){for(const k of PROPIOS)if(typeof m0[k]==='string')o[k]=m0[k];lugar=m0.lugar||null;$('#recuerda').checked=true}

$('#motivo').innerHTML='<option value="">Elige</option>'+MOT.map((t,i)=>`<option value="${i+1}">${t}</option>`).join('');
$('#l-esp').innerHTML=['Medicina general','Medicina familiar','Medicina interna','Pediatría','Ginecología y obstetricia','Cirugía general','Traumatología y ortopedia','Cardiología','Dermatología','Endocrinología','Gastroenterología','Hematología','Infectología','Nefrología','Neumología','Neurología','Oftalmología','Oncología','Otorrinolaringología','Psicología','Psiquiatría','Reumatología','Urología','Odontología','Nutrición','Rehabilitación'].map(t=>`<option>${t}`).join('');

/* la hoja */
const mide=D.createElement('div');mide.id='mide';mide.setAttribute('aria-hidden','true');D.body.append(mide);
let mal=new Set(),t0;
const listo=()=>{const d={...o,dx:o.dx.slice(0,f==='053'?4:6)};
 if($('#na').checked){for(const k of['arch','ap2','no2','tel','hallazgos',...(f==='007'?['cama','sala','plan']:f==='012'?['cama','sala','fum']:[])])if(!d[k])d[k]='NA'}
 if(!d.edad)d.cond='';return d};
function pinta(){clearTimeout(t0);const h=Hojas[f](listo());mide.innerHTML=h;mal=cabe(mide);const x=mide.innerHTML;mide.textContent='';
 $('#papel').innerHTML=x+(f==='053'&&$('#dosh').checked?x.replace('class="fo"','class="fo copia" aria-hidden="true"'):'');marca();falta()}
const luego=()=>{clearTimeout(t0);t0=setTimeout(pinta,160)};
const marca=()=>$$('#papel .fo:not(.copia) [data-p]').forEach(b=>b.classList.toggle('aqui-va',b.dataset.p===paso&&!b.querySelector(`[data-p="${paso}"]`)));
$('#papel').onclick=ev=>{const b=ev.target.closest('[data-p]');if(b){va(b.dataset.p);if(innerWidth<861)$('#pasos').scrollIntoView({block:'center',behavior:D.documentElement.classList.contains('mueve')?'smooth':'auto'})}};

/* pasos */
function pestanas(){$('#pasos').innerHTML=PASOS.map(([k,n])=>`<button type="button" role="tab" id="p-${k}" data-p="${k}" aria-selected="${k===paso}" tabindex="${k===paso?0:-1}">${k==='pide'?NOM[f]:n}</button>`).join('')}
function va(k,foco){paso=k;$$('#fo section').forEach(s=>{s.hidden=s.dataset.p!==k;s.setAttribute('aria-labelledby','p-'+s.dataset.p)});$$('#pasos button').forEach(b=>{const si=b.dataset.p===k;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;if(si){const c=$('#pasos');c.scrollLeft=b.offsetLeft-(c.clientWidth-b.offsetWidth)/2;if(foco==='tab')b.focus()}});
 $('#atras').hidden=k==='paciente';$('#sigue').textContent=k==='firma'?'Imprimir o guardar en PDF':'Siguiente';
 if(k==='dx')carga('cie');if(k==='firma'||k==='pide')carga('centros');marca();falta();
 if(foco===true){const i=$(`#fo section[data-p="${k}"] :is(input:not([type=radio]),textarea,select)`);i?.focus({preventScroll:true});$('#pasos').scrollIntoView({block:'nearest'})}}
$('#pasos').onclick=ev=>{const b=ev.target.closest('button');if(b)va(b.dataset.p)};
$('#pasos').onkeydown=ev=>{const i=PASOS.findIndex(x=>x[0]===paso),n=ev.key==='ArrowRight'?i+1:ev.key==='ArrowLeft'?i-1:-1;if(PASOS[n]){ev.preventDefault();va(PASOS[n][0],'tab')}};
$('#atras').onclick=()=>va(PASOS[PASOS.findIndex(x=>x[0]===paso)-1][0],true);
fo.onsubmit=ev=>{ev.preventDefault();const i=PASOS.findIndex(x=>x[0]===paso);if(i<4)return va(PASOS[i+1][0],true);pinta();
 const t=D.title;D.title=`Formulario ${f==='012'?'012A':f} ${o.fecha}`;addEventListener('afterprint',()=>D.title=t,{once:true});print()};

/* lo que falta */
const FAL={'053':[['paciente','ap1','apellido'],['paciente','no1','nombre'],['paciente','hc','cédula'],['paciente','sexo','sexo'],['paciente','edad','edad'],['pide','motivo','motivo'],['pide','de','especialidad'],['cuadro','resumen','resumen'],['dx','dx','diagnóstico'],['firma','cn','tu centro'],['firma','ma1','tu nombre'],['firma','mc','tu cédula']]};
FAL['007']=[...FAL['053'].slice(0,5),['pide','de','especialidad'],['pide','motx','por qué lo pides'],...FAL['053'].slice(7)];
FAL['012']=[...FAL['053'].slice(0,5),['pide','est','estudio'],['pide','motx','por qué lo pides'],...FAL['053'].slice(7)];
const TX={resumen:'el resumen',hallazgos:'los exámenes',plan:'el tratamiento',motx:'el motivo',estx:'la descripción del estudio'};
function falta(){const c=$('#falta'),no=[...mal].map(k=>TX[k]).filter(Boolean),hueco=['resumen','motx','estx','hallazgos','plan'].some(k=>/_{3}/.test(o[k]));c.classList.toggle('mal',!!no.length);
 if(no.length){c.textContent=`No cabe ${no.join(' ni ')}. Acórtalo para que salga completo.`;return}
 if(paso!=='firma'){c.textContent='';return}
 const l=FAL[f].filter(([,k])=>k==='dx'?!o.dx.length:!String(o[k]).trim());
 c.innerHTML=(hueco?'Quedan espacios ___ sin llenar en el texto. ':'')+(l.length?'Falta: '+l.map(([p,,n])=>`<button type="button" data-va="${p}">${n}</button>`).join(', ')+'. También puedes completarlo a mano.':hueco?'':'Está completo. Firma con esfero azul y adjunta copia de los resultados.')}
$('#falta').onclick=ev=>{const b=ev.target.closest('[data-va]');if(b)va(b.dataset.va,true)};

/* campos */
function edad(){if(!o.nac)return;const a=new Date(o.nac+'T12:00'),b=new Date((o.fecha||hoy()[0])+'T12:00');if(!(a<=b))return;let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;
 const d=Math.round((b-a)/864e5);if(m>=12){o.edad=''+Math.floor(m/12);o.cond='A'}else if(m>=1){o.edad=''+m;o.cond='M'}else if(d>=1){o.edad=''+d;o.cond='D'}else{o.edad='';o.cond='H'}pon('edad');pon('cond')}
const pon=k=>$$(`[data-k="${k}"]`).forEach(i=>{if(i.type==='radio')i.checked=i.value===o[k];else if(i.value!==o[k])i.value=o[k]});
const todo=()=>{$$('[data-k]').forEach(i=>pon(i.dataset.k));dxs();cedula();partes()};
function cedula(){const c=o.hc.trim(),a=$('#mal-hc');let ok=true;if(/^\d{10}$/.test(c)){const p=+c.slice(0,2);let s=0;for(let i=0;i<9;i++){let x=+c[i]*(i%2?1:2);if(x>9)x-=9;s+=x}ok=(p>=1&&p<=24||p===30)&&(10-s%10)%10===+c[9]}a.textContent=ok?'':'Esa cédula no cuadra. Revisa los números.'}
function partes(){$('#camas').hidden=o.serv!=='H';$('#v-fum').hidden=o.sexo==='H';$('#igual').hidden=!lugar||!!(o.rp||o.rc||o.rq);$('#sig').hidden=!/_{3}/.test(o.resumen)}
fo.addEventListener('input',ev=>{const i=ev.target,k=i.dataset.k;if(!k)return;o[k]=i.value;if(k==='nac'||k==='fecha')edad();if(k==='hc')cedula();if(k==='sexo'&&o.sexo==='H'){o.fum='';pon('fum')}
 if(k==='tipo'){if(o.tipo==='D'&&o.di==='MSP')o.di='';if(o.tipo==='R'&&!o.di)o.di='MSP';pon('di')}
 if(k==='cn'){lugar=null;if(o.cu){o.cu=o.ct='';pon('cu');pon('ct')}}
 if(PROPIOS.includes(k))guarda();copia=null;$('#deshaz').hidden=true;partes();luego()});
fo.addEventListener('change',ev=>{const i=ev.target;if(i.id==='recuerda')guarda();if(i.id==='na'||i.id==='dosh')pinta()});
$('#igual').onclick=()=>{[o.rp,o.rc,o.rq]=lugar;['rp','rc','rq'].forEach(pon);partes();pinta()};

/* guía para escribir */
const quien=()=>{const u={A:['año','años'],M:['mes','meses'],D:['día','días'],H:['hora','horas']}[o.cond];return`Paciente${o.sexo?o.sexo==='M'?' femenina':' masculino':''}${o.edad?` de ${o.edad} ${u[+o.edad===1?0:1]}`:''}`};
$('[data-guia]').onclick=()=>{const g=`${quien()}, con cuadro clínico de ___ de evolución, caracterizado por ___. Antecedentes: ___. Signos vitales: PA ___, FC ___, FR ___, T ___, SatO2 ___. Al examen físico: ___. Tratamiento recibido: ___.`,r=$('#resumen');o.resumen=(o.resumen.trim()?o.resumen.trim()+'\n':'')+g;pon('resumen');partes();pinta();salta(r,o.resumen.length-g.length)};
const salta=(r,d)=>{let i=r.value.indexOf('___',d);if(i<0)i=r.value.indexOf('___');if(i<0)return;r.focus();r.setSelectionRange(i,i+3)};
$('#sig').onclick=()=>{const r=$('#resumen');salta(r,r.selectionEnd)};

/* listas que se cargan cuando hacen falta */
const quita=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cargas={};let CIE=[],CEN=[];
const guion=u=>new Promise((s,n)=>{const g=D.createElement('script');g.src=u;g.onload=s;g.onerror=()=>{g.remove();n()};D.head.append(g)});
const TIPO=['','CS-A','CS-B','CS-C','PS','HB','HG','HE','HES','CE',''],TX2=['Centro de salud','Centro de salud tipo A','Centro de salud tipo B','Centro de salud tipo C','Puesto de salud','Hospital básico','Hospital general','Hospital especializado','Hospital de especialidades','Centro especializado','Unidad anidada'];
function carga(q){return cargas[q]??=(q==='cie'?guion('cie10.js').then(()=>{const l=CIE10_TXT.split('\n').map(x=>x.split('|')).filter(x=>x.length===2&&/^[A-Z]\d\d/.test(x[0])),sub=new Set(l.filter(x=>x[0].length>3).map(x=>x[0].slice(0,3)));
  CIE=l.filter(x=>x[0].length>3||!sub.has(x[0])).map(([c,n])=>({c:c.length===3?c+'X':c,n,b:quita(n)}));globalThis.CIE10_TXT=''}):guion('../../mapa/centros.js').then(()=>{CEN=CENTROS.map(r=>({cu:r[0],n:r[1],p:r[2],c:r[3],q:r[4],t:r[5],b:quita(`${r[0]} ${r[1]} ${TX2[r[5]]||''} ${r[3]} ${r[2]}`)}))})).catch(()=>{delete cargas[q];throw 0})}
/* campo con sugerencias: teclado, clic y lector de pantalla */
function busca(inp,ds,halla,fila,elige){const ul=inp.parentNode.querySelector('.sale');let l=[],i=-1,id=0;ul.id='s-'+inp.id;ul.setAttribute('role','listbox');Object.entries({role:'combobox','aria-expanded':'false','aria-controls':ul.id,'aria-autocomplete':'list'}).forEach(([k,v])=>inp.setAttribute(k,v));
 const cierra=()=>{ul.hidden=true;i=-1;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant')};
 const senala=n=>{i=n;[...ul.children].forEach((x,j)=>{x.setAttribute('aria-selected',j===n);if(j===n){x.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',x.id)}})};
 const mira=async()=>{const t=quita(inp.value.trim()),m=++id;if(t.length<2)return cierra();try{await carga(ds)}catch{if(m===id){ul.innerHTML='<li class="no so">No se pudo cargar la lista. Revisa tu conexión.</li>';ul.hidden=false}return}if(m!==id)return;
  l=halla(t);ul.innerHTML=l.length?l.map((x,j)=>`<li role="option" id="${ul.id}-${j}" data-i="${j}" aria-selected="false"${fila(x)}</li>`).join(''):'<li class="no so">Sin resultados. Prueba con otra palabra.</li>';ul.hidden=false;ul.scrollTop=0;i=-1;inp.setAttribute('aria-expanded','true')};
 inp.addEventListener('input',mira);
 inp.addEventListener('keydown',ev=>{if(ul.hidden)return;if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();if(l.length)senala((i+(ev.key==='ArrowDown'?1:i<0?0:-1)+l.length)%l.length)}else if(ev.key==='Enter'){ev.preventDefault();if(l.length)toma(Math.max(i,0))}else if(ev.key==='Escape'){ev.stopPropagation();cierra()}});
 const toma=j=>{const x=l[j];id++;cierra();if(x)elige(x)};
 ul.addEventListener('pointerdown',ev=>ev.preventDefault());ul.addEventListener('click',ev=>{const x=ev.target.closest('[data-i]');if(x)toma(+x.dataset.i)});inp.addEventListener('blur',()=>{id++;cierra()})}
const puntos=(b,t,w)=>w.every(x=>b.includes(x))?(b===t?0:b.startsWith(t)?1:b.includes(' '+t)?2:3)*1000+b.length:-1;
const IGUAL=[[/\bpresion alta\b/,'hipertension'],[/\bazucar alta\b/,'diabetes'],[/\bgripe\b|\bresfriado\b/,'rinofaringitis'],[/\bpresion arterial\b/,'hipertension'],[/\bdolor de cabeza\b/,'cefalea'],[/\bdiarrea\b/,'gastroenteritis'],[/\banemia\b/,'anemia'],[/\bitu\b|infeccion urinaria/,'vias urinarias'],[/\bepoc\b/,'pulmonar obstructiva cronica'],[/\biam\b/,'infarto agudo del miocardio']];
/* lo que más se ve en un centro de salud sale primero */
const COMUN=new Set('I10X E119 E117 E780 E782 E785 E669 E039 J00X J029 J039 J069 J209 J189 J459 J304 A09X N390 N760 N771 N939 N946 K297 K30X K219 K359 K37X K590 K800 K802 R104 R103 R101 R509 R51X R074 M545 M255 M796 L309 L209 L010 B86X B369 B829 B82X D509 D649 G439 H109 H669 H526 F329 F411 F419 O200 O234 O149 O13X O800 Z340 Z348 Z359 Z001 Z000 Z300 Z309 Z390 Z392 T149 S019 S610 S934 I219 I209 I500 I639 A970 A971 A972 A979 B349 E43X E440 E441 R620 R628 P599 Q211 N40X N209 N200 N23X K409 K429 I839 J449 M179 M069 G409'.split(' '));
const cie=t=>{const cod=t.replace(/[.\s]/g,'').toUpperCase();if(/^[A-Z]\d/.test(cod))return CIE.filter(x=>x.c.startsWith(cod)||x.c.startsWith(cod.slice(0,3))&&x.c===cod.slice(0,3)+'X').slice(0,40);for(const[a,b]of IGUAL)t=t.replace(a,b);const w=t.split(/\s+/);return CIE.map(x=>{const n=puntos(x.b,t,w);return[n>=0&&COMUN.has(x.c)?n/1e4:n,x]}).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1])};
busca($('#cie'),'cie',cie,x=>`><b>${x.c}</b><span>${e(x.n)}</span>`,x=>{const i=$('#cie');i.value='';const tope=f==='053'?4:6;if(o.dx.some(y=>y.c===x.c)||o.dx.length>=tope)return;o.dx.push({c:x.c,n:x.n,t:'P'});dxs();pinta()});
const centros=t=>{const w=t.split(/\s+/);return CEN.map(x=>[puntos(x.b,t,w),x]).filter(x=>x[0]>=0).sort((a,b)=>(quita(b[1].n).startsWith(t)-quita(a[1].n).startsWith(t))||a[1].n.length-b[1].n.length).slice(0,30).map(x=>x[1])};
const nombre=x=>/hospital|centro|puesto|unidad/i.test(x.n)?x.n:x.t===4?'Puesto de Salud '+x.n:x.t<4?'Centro de Salud '+x.n:x.t<9?(TX2[x.t]+' '+x.n):x.n;
const filaC=x=>` class="so"><span>${e(nombre(x))}</span><small>${e([TX2[x.t],x.c,x.p].filter(Boolean).join(', '))}</small>`;
busca($('#cn'),'centros',centros,filaC,x=>{o.cn=nombre(x);o.cu=x.cu;o.ct=TIPO[x.t]||'';o.ci='MSP';lugar=[x.p,x.c,x.q];['cn','cu','ct','ci'].forEach(pon);guarda();partes();pinta()});
busca($('#dn'),'centros',centros,filaC,x=>{o.dn=nombre(x);o.di='MSP';pon('dn');pon('di');pinta()});

function dxs(){const c=$('#dxs'),tope=f==='053'?4:6;c.innerHTML=o.dx.length?o.dx.map((x,i)=>`<li><span><b>${x.c}</b> ${e(x.n)}</span><div class="op" role="group" aria-label="Tipo de diagnóstico"><label><input type="radio" name="d${i}" value="P" data-i="${i}"${x.t==='P'?' checked':''}><i>Presuntivo</i></label><label><input type="radio" name="d${i}" value="D" data-i="${i}"${x.t==='D'?' checked':''}><i>Definitivo</i></label></div><button class="q" type="button" data-q="${i}" aria-label="Quitar ${e(x.n)}"></button></li>`).join('')+(o.dx.length>tope?`<li class="va">En el 053 salen los cuatro primeros.</li>`:''):'<li class="va">Pon primero el diagnóstico por el que lo envías.</li>';$('#cie').disabled=o.dx.length>=tope}
$('#dxs').onchange=ev=>{const i=ev.target.dataset.i;if(i!=null){o.dx[i].t=ev.target.value;pinta()}};$('#dxs').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b){o.dx.splice(+b.dataset.q,1);dxs();pinta();$('#cie').focus()}};

/* cambiar de formulario, borrar y salir */
function elige(k){f=k;$$('.cual button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));$$('[data-de]').forEach(x=>x.hidden=!x.dataset.de.split(' ').includes(k));pestanas();va(paso);dxs();try{history.replaceState(null,'','#'+k)}catch{}pinta()}
$('.cual').onclick=ev=>{const b=ev.target.closest('button');if(b)elige(b.dataset.f)};
const sucio=()=>['ap1','no1','hc','resumen','hallazgos','motx'].some(k=>o[k].trim());
$('#borra').onclick=()=>{const c=sucio()?{...o,dx:o.dx.map(x=>({...x}))}:null;o={...o,...nuevo()};todo();va('paciente',true);pinta();copia=c;$('#deshaz').hidden=!c};
$('#deshaz').onclick=()=>{if(copia)o=copia;copia=null;$('#deshaz').hidden=true;todo();pinta()};
addEventListener('beforeunload',ev=>{if(sucio())ev.preventDefault()});
addEventListener('beforeprint',pinta);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(Hojas[h]&&FAL[h])elige(h)});
todo();const h0=location.hash.slice(1);elige(FAL[h0]?h0:'053');
})();
