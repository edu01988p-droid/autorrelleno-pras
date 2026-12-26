/* Prasy · documentos para la rural. Todo pasa en el aparato: nada se envía. */
(()=>{'use strict';
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],L=window.LISTAS,main=$('#doc'),K='prasyPapeles',KL='prasyPapelesLista';
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const SN=['NO','SÍ'],CAR={MEDICINA:['MÉDICO/A','MÉDICO/A RURAL','MEDICINA'],ENFERMERÍA:['LICENCIADO/A EN ENFERMERÍA','ENFERMERO/A RURAL','ENFERMERÍA'],ODONTOLOGÍA:['ODONTÓLOGO/A','ODONTÓLOGO/A RURAL','ODONTOLOGÍA'],OBSTETRICIA:['OBSTETRIZ/OBSTETRA','OBSTETRIZ/OBSTETRA RURAL','OBSTETRICIA']};
const HACE={MEDICINA:'Atención de pacientes en consulta, emergencia y hospitalización bajo supervisión. Historias clínicas, evoluciones y recetas supervisadas. Procedimientos básicos y guardias.',ENFERMERÍA:'Cuidado directo de pacientes en hospitalización, emergencia y comunidad bajo supervisión. Administración de medicación, vacunas, signos vitales y registros de enfermería.',ODONTOLOGÍA:'Diagnóstico, prevención, operatoria, extracciones simples y educación en salud bucal bajo supervisión. Registro en historia clínica odontológica.',OBSTETRICIA:'Control prenatal, atención del parto y posparto bajo supervisión, planificación familiar y educación a la comunidad.'};

/* ---------- campos: [clave, texto, tipo, extra] ---------- */
const S={
'l-datos':['Tus datos','Escríbelos una sola vez. Sirven para los cuatro papeles.',[
 ['car','Carrera','s',Object.keys(CAR)],['ced','Cédula','c'],['ape','Apellidos (los dos)','t'],['nom','Nombres','t'],['fn','Fecha de nacimiento','d'],['sexo','Sexo','s',L.sexo],['civ','Estado civil','s',L.civ],['san','Tipo de sangre','s',L.san],['nac','Nacionalidad','s',L.nac],['res','Años que vives en Ecuador','n',{si:d=>d.nac&&d.nac!=='ECUATORIANA'}],['etn','Cómo te identificas','s',L.etn],['nin','Nacionalidad indígena','s',{l:L.nin,si:d=>d.etn==='INDÍGENA'}],['cel','Celular','tel'],['cor','Correo personal','email'],['mil','Libreta militar','t','Si tienes'],['dis','¿Tienes discapacidad?','s',SN],['con','Número del carné','t',{si:d=>d.dis==='SÍ'}],['tdis','Tipo de discapacidad','s',{l:L.tdis,si:d=>d.dis==='SÍ'}],['cat','¿Tienes una enfermedad catastrófica?','s',SN],['sus','¿Eres sustituto de alguien?','s',SN]]],
'l-domicilio':['Domicilio y contacto','Tu casa de siempre, la de la planilla de luz o agua.',[
 ['prov','Provincia','s',L.prov],['cant','Cantón','t'],['parr','Parroquia','t'],['calle','Calle principal','t'],['num','Número de casa','t','Si no tiene: S/N'],['sec','Calle secundaria','t'],['ref','Sector o referencia','t'],['tel','Teléfono de la casa','tel','Si tienes'],
 ['*','Tu plaza'],['uni','Centro de salud donde harás la rural','t'],['mis','¿La plaza está en la misma ciudad de tu casa?','s',SN],['ttr','Teléfono del centro','tel','Si lo sabes'],['ini','Inicio de tu contrato','d'],
 ['*','A quién llamamos en una emergencia'],['eape','Apellidos','t'],['enom','Nombres','t'],['ecel','Celular','tel'],['etel','Teléfono fijo','tel','Si tiene']]],
'l-familia':['Pareja e hijos','Si no tienes, pasa al siguiente.',[
 ['*','Tu pareja','Solo si estás casado o en unión de hecho.'],['pced','Cédula','c'],['pape','Apellidos','t'],['pnom','Nombres','t'],['pact','A qué se dedica','t'],['pcar','Cargo y lugar de trabajo','t'],['ppub','¿Trabaja en el sector público?','s',SN],['psep','¿Tienen separación de bienes?','s',SN],
 ['+','hijos','Hijos','hijo',3,[['ape','Apellidos','t'],['nom','Nombres','t'],['ced','Cédula','c'],['fn','Fecha de nacimiento','d'],['niv','Nivel de instrucción','s',L.niv]]]]],
'l-estudios':['Estudios y banco','Los datos del registro de tu título.',[
 ['uni3','Universidad','t'],['tit','Título, como está registrado','t'],['reg','Número de registro del título','t'],['anios','Años de estudio','n'],['sems','Semestres','n'],['pes','País donde estudiaste','s',L.pais],['col','Colegio donde te graduaste','t'],['bac','Título de bachiller','t'],
 ['*','Posgrado','Solo si ya tienes uno terminado.'],['t4','Tipo','s',['DIPLOMADO','ESPECIALIZACIÓN','MAESTRÍA']],['n4','Título de posgrado','t'],
 ['*','Cuenta donde te pagarán'],['ban','Banco o cooperativa','t'],['tcta','Tipo de cuenta','s',L.cta],['ncta','Número de cuenta','t'],
 ['*','Sector público e IESS'],['iess','Número de aportaciones al IESS','n','Está en tu historia laboral'],['spu','Fecha en que entraste al sector público','d','Si es la primera vez, el inicio del contrato'],
 ['*','Para tu hoja de vida'],['per','Preséntate en dos o tres líneas','a'],['idi','Idiomas y nivel','t','Ej.: Español nativo, inglés B1'],['log','Logros, becas o ayudantías','a']]],
'l-cursos':['Cursos','La ficha acepta cinco. Empieza por los más recientes.',[
 ['+','cursos','','curso',5,[['ev','Nombre del curso','t'],['tip','Tipo','s',L.tev],['aus','Institución que lo dio','t'],['hor','Horas','n'],['cer','Certificado de','s',L.cer],['por','Quién firma el certificado','t'],['ini','Inicio','d'],['fin','Fin','d'],['pa','País','s',L.pais]]]]],
'l-trabajos':['Trabajos','La ficha acepta cinco. Pon primero el más reciente. El internado también cuenta.',[
 ['+','trabajos','','trabajo',5,[['ins','Institución','t'],['tip','Tipo','s',['PÚBLICA','PRIVADA','PÚBLICA OTRA']],['uni','Área o servicio','t'],['pue','Cargo','t'],['ini','Entrada','d'],['fin','Salida','d'],['mi','Motivo de ingreso','s',L.ing],['ms','Motivo de salida','s',L.sal],['fun','Qué hacías','a'],['fic','¿Ponerlo en la ficha SIITH?','s',['SÍ','NO']]]],
 ['+','refe','Personas que dan referencia de ti','persona',3,[['nom','Nombre','t'],['car','Cargo y lugar','t'],['tel','Teléfono','tel']]]]],
'l-bienes':['Lo que tienes y lo que debes','Es el borrador de tu declaración juramentada. Pon lo tuyo, lo de tu pareja y lo de tus hijos menores.',[
 ['+','ctas','Cuentas','cuenta',9,[['tit','A nombre de','t'],['ent','Banco o cooperativa','t'],['tip','Tipo','s',L.cta],['num','Número','t'],['val','Saldo de hoy','m']]],
 ['+','inv','Pólizas, acciones, criptomonedas y otros','inversión',9,[['tit','A nombre de','t'],['tip','Qué es','s',['PÓLIZA','OTRA INVERSIÓN','ACCIONES O PARTICIPACIONES','MEDIOS DIGITALES (CRIPTOMONEDAS)','DERECHOS POR HERENCIA','FONDO PRIVADO DE CESANTÍA O JUBILACIÓN']],['ent','Dónde','t'],['fec','Fecha','d'],['val','Valor de hoy','m']]],
 ['+','cob','Te deben','deuda a tu favor',9,[['ent','Quién te debe','t'],['ced','Su cédula o RUC','t'],['fec','Fecha','d'],['mon','Cuánto prestaste','m'],['val','Cuánto te debe hoy','m']]],
 ['+','veh','Carros y motos','vehículo',9,[['tit','A nombre de','t'],['tip','Tipo','s',['AUTOMÓVIL','CAMIONETA','MOTOCICLETA','OTRO']],['pla','Placa','t'],['cha','Chasis','t'],['mar','Marca y modelo','t'],['ani','Año','n'],['fec','Fecha de compra','d'],['val','Valor','m','No menos que el avalúo de la matrícula']]],
 ['+','mue','Objetos que valen más de tres salarios básicos','objeto',9,[['tip','Tipo','s',['OBRAS DE ARTE, JOYAS, COLECCIONES','MENAJE DE CASA','EQUIPO DE OFICINA','SEMOVIENTES','INVENTARIOS / MERCADERÍAS','MAQUINARIA Y EQUIPO','OTROS']],['des','Qué es','t'],['val','Valor','m']]],
 ['+','inm','Casas y terrenos','inmueble',9,[['tit','A nombre de','t'],['tip','Tipo','s',['CASA','DEPARTAMENTO','TERRENO','LOCAL','OTRO']],['ubi','Ciudad y dirección','t'],['sup','Superficie en m²','t'],['pre','Número de predio','t'],['fec','Fecha de compra','d'],['ins','Fecha de inscripción','d'],['val','Valor','m','No menos que el avalúo municipal']]],
 ['+','deu','Deudas','deuda',9,[['ent','A quién le debes','t'],['tip','Tipo','s',['PERSONAL','HIPOTECARIO','PRENDARIO','EDUCATIVO','TARJETA DE CRÉDITO','CASA COMERCIAL','OTRO']],['fec','Fecha','d'],['pla','Plazo en meses','n'],['mon','Monto original','m'],['val','Saldo de hoy','m']]],
 ['+','tar','Tarjetas de crédito','tarjeta',9,[['ent','Banco que la emite','t'],['fec','Fecha en que te la dieron','d'],['cup','Cupo máximo','m']]],
 ['*','Para terminar'],['ir','Año de tu última declaración de impuesto a la renta','n','Vacío si nunca has declarado'],['obs','Observaciones','a']]],
'l-bajar':['Descargar todo lleno','',[]]};
const REP={};for(const k in S)for(const c of S[k][2])if(c[0]==='+')REP[c[1]]=c;
const nuevo=()=>{const d={nac:'ECUATORIANA',dis:'NO',cat:'NO',sus:'NO',pes:'ECUADOR',mis:'NO'};for(const k in REP)d[k]=[];return d};
let V=lee(K),guardado=!!V;V=Object.assign(nuevo(),V||{});

/* ---------- dinero, fechas, cédula ---------- */
const din=t=>{t=String(t??'').replace(/[^\d.,-]/g,'');if(!t)return 0;const c=t.lastIndexOf(','),p=t.lastIndexOf('.');let dec=c>p?c:p;if(dec>=0&&!(c>=0&&p>=0)){const cola=t.length-dec-1,veces=t.split(t[dec]).length-1;if(cola===3||veces>1)dec=-1}const n=dec<0?+t.replace(/[.,]/g,''):+(t.slice(0,dec).replace(/[.,]/g,'')+'.'+t.slice(dec+1));return isFinite(n)?n:0};
const plata=n=>{const[a,b]=Math.abs(n).toFixed(2).split('.');return(n<0?'-':'')+a.replace(/\B(?=(\d{3})+$)/g,'.')+','+b};
const fe=f=>f&&/^\d{4}-/.test(f)?f.slice(8,10)+'/'+f.slice(5,7)+'/'+f.slice(0,4):'';
const cedOk=c=>{if(!/^\d{10}$/.test(c))return false;const s=[...c].slice(0,9).reduce((a,x,i)=>{let n=+x*(i%2?1:2);return a+(n>9?n-9:n)},0);return(10-s%10)%10===+c[9]};
const edad=f=>{if(!f)return'';const h=new Date,[a,m,d]=f.split('-').map(Number);return h.getFullYear()-a-(h.getMonth()+1<m||h.getMonth()+1===m&&h.getDate()<d?1:0)};
const suma=(k,c='val')=>V[k].reduce((a,x)=>a+din(x[c]),0),ACT=['ctas','inv','cob','veh','mue','inm'];
const total=()=>{const a=ACT.reduce((s,k)=>s+suma(k),0),p=suma('deu');return{a,p,n:a-p}};
/* MÉDICO/A pasa a MÉDICA o MÉDICO según el sexo elegido */
const gen=s=>{const f=V.sexo==='FEMENINO',m=V.sexo==='MASCULINO';return f||m?String(s??'').replace(/O\/A(?![A-Z])/g,f?'A':'O').replace(/OBSTETRIZ\/OBSTETRA/g,f?'OBSTETRIZ':'OBSTETRA'):String(s??'')};
const M=s=>gen(String(s??'').trim().toUpperCase()),yo=()=>M(V.ape+' '+V.nom).replace(/UNDEFINED/g,'').trim();
const lleno=o=>Object.values(o).some(x=>String(x??'').trim());

/* ---------- formulario ---------- */
const caja=$('#llena');let paso='';
function campo(c,o,id){const[k,t,tp,x]=c,v=E(o[k]??''),ay=typeof x==='string'?x:'',lista=Array.isArray(x)?x:x&&x.l,a=`id="${id}" data-k="${k}"${ay?` aria-describedby="${id}-a"`:''}`;let i;
 if(tp==='s')i=`<select ${a}><option value="">Elige</option>${lista.map(l=>`<option${l===o[k]?' selected':''}>${E(l)}</option>`).join('')}</select>`;
 else if(tp==='a')i=`<textarea ${a} rows="3">${v}</textarea>`;
 else i=`<input ${a} value="${v}" autocomplete="off" type="${tp==='d'?'date':tp==='tel'||tp==='email'?tp:'text'}"${tp==='c'||tp==='n'?' inputmode="numeric"':tp==='m'?' inputmode="decimal" placeholder="0,00"':''}${tp==='c'?' maxlength="13"':''}>`;
 return`<label class="campo${tp==='a'?' ancho':''}" for="${id}"><span>${E(t)}</span>${i}${ay?`<small id="${id}-a">${E(ay)}</small>`:''}${tp==='c'?`<small class="av" id="${id}-v" role="status"></small>`:''}</label>`}
const ver=(c,o)=>!(c[3]&&c[3].si&&!c[3].si(o));
function grupo(c){const[,k,t,uno,mx,cs]=c,A=V[k];return`<div class="rep" data-r="${k}">${t?`<h3>${t}</h3>`:''}${A.map((o,i)=>`<fieldset data-i="${i}"><legend>${uno[0].toUpperCase()+uno.slice(1)} ${i+1}</legend><button type="button" class="quita" aria-label="Quitar ${uno} ${i+1}">Quitar</button><div class="cam">${cs.map(f=>campo(f,o,`${k}-${i}-${f[0]}`)).join('')}</div></fieldset>`).join('')}${A.length<mx?`<div class="bts"><button type="button" class="btn suave mas">Añadir ${uno}</button>${k==='trabajos'?'<button type="button" class="btn suave inter">Añadir mi internado</button>':''}</div>`:`<p class="nota">Aquí caben ${mx}.</p>`}</div>`}
function pinta(id){paso=id;const[t,u,cs]=S[id];if(id==='l-bajar')return bajar();let h=`<h2>${t}</h2><p class="uso">${u}</p>`,ab=false;const cierra=()=>{if(ab){h+='</div>';ab=false}};
 for(const c of cs){if(c[0]==='*'){cierra();h+=`<h3>${c[1]}</h3>${c[2]?`<p class="nota">${c[2]}</p>`:''}`}else if(c[0]==='+'){cierra();h+=grupo(c)}else if(ver(c,V)){if(!ab){h+='<div class="cam">';ab=true}h+=campo(c,V,'d-'+c[0])}}
 cierra();if(id==='l-bienes')h+='<div class="tot" id="tot" role="status"></div>';caja.innerHTML=h+pie();if(id==='l-bienes')tot();$$('[data-k=ced],[data-k=pced]',caja).forEach(avisa)}
const pie=()=>`<div class="guar"><label><input type="checkbox" id="gua"${guardado?' checked':''}><span>Guardar en este aparato</span></label><button type="button" class="enlace" id="bor">Borrar todo lo que escribí</button><p id="gm" role="status">${guardado?'Guardado solo en este navegador.':'Si cierras la página, se borra.'}</p></div>`;
const tot=()=>{const t=total(),b=$('#tot');if(b)b.innerHTML=`<div><span>Tienes</span><b>$${plata(t.a)}</b></div><div><span>Debes</span><b>$${plata(t.p)}</b></div><div class="pat"><span>Patrimonio</span><b>$${plata(t.n)}</b></div>`};
const avisa=i=>{const b=$('#'+CSS.escape(i.id+'-v')),v=i.value.trim();if(b)b.textContent=v&&/^\d{10}$/.test(v)&&!cedOk(v)?'Revisa: ese número de cédula no cuadra.':v&&/^\d+$/.test(v)&&v.length<10?'Faltan números.':''};
const sale=()=>{if(guardado&&!guarda(K,V)){guardado=false;const g=$('#gm');if(g)g.textContent='Este navegador no deja guardar.'}};
const obj=n=>{const f=n.closest('fieldset');return f?V[f.closest('.rep').dataset.r][+f.dataset.i]:V};
caja.addEventListener('input',e=>{const n=e.target,k=n.dataset.k;if(!k)return;obj(n)[k]=n.value;if(paso==='l-bienes')tot();sale()});
caja.addEventListener('change',e=>{const n=e.target,k=n.dataset.k;
 if(n.id==='gua'){guardado=n.checked;if(guardado){sale();if(guardado)$('#gm').textContent='Guardado solo en este navegador.'}else{localStorage.removeItem(K);$('#gm').textContent='Si cierras la página, se borra.'}return}
 if(!k)return;if(n.inputMode==='decimal'&&n.value.trim()){n.value=plata(din(n.value));obj(n)[k]=n.value;tot();sale()}
 if(k==='ced'||k==='pced')avisa(n);
 if(k==='car'&&CAR[n.value]&&(!V.tit||Object.values(CAR).some(c=>c[0]===V.tit)))V.tit=CAR[n.value][0];
 if(k==='ini'&&n.id==='d-ini'&&!V.spu)V.spu=n.value;
 if(['nac','etn','dis'].includes(k)){const y=n.id;pinta(paso);$('#'+y).focus()}});
caja.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=b.closest('.rep'),k=r&&r.dataset.r;
 if(b.matches('.mas,.inter')){const cs=REP[k][5],o={};for(const f of cs)o[f[0]]='';if('tit'in o)o.tit=yo();if('pa'in o)o.pa='ECUADOR';if('fic'in o)o.fic='SÍ';if(k==='hijos')o.ape='';if(b.matches('.inter')){o.tip='PÚBLICA';o.pue='INTERNO/A ROTATIVO/A DE '+(CAR[V.car]||['','','MEDICINA'])[2];o.fun=HACE[V.car]||HACE.MEDICINA;o.ms='TERMINACIÓN DEL CONTRATO'}V[k].push(o);pinta(paso);const f=$$(`[data-r=${k}] fieldset`).pop();$('input,select',f).focus();sale()}
 else if(b.matches('.quita')){const i=+b.closest('fieldset').dataset.i;if(lleno({...V[k][i],pa:'',fic:'',tit:''})&&!b.dataset.ok){b.dataset.ok=1;b.textContent='Toca otra vez para quitar';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='Quitar'}},3500);return}V[k].splice(i,1);pinta(paso);sale();const m=$(`[data-r=${k}] .mas`);m&&m.focus()}
 else if(b.id==='bor'){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toca otra vez para borrar todo';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='Borrar todo lo que escribí'}},3500);return}V=nuevo();guardado=false;localStorage.removeItem(K);$('#papel').innerHTML='';pinta(paso);$('#gm').textContent='Listo, ya no queda nada.'}
 else if(b.dataset.b){if(b.dataset.b!=='mod'&&!PrasyPlan.activo())return PrasyPlan.abre('papeles');BOT[b.dataset.b](b)}});

/* ---------- Excel oficiales ---------- */
const X=()=>window.EXCEL,f2=f=>f?X().serie(f):'',n2=n=>/^\d+$/.test(String(n??'').trim())?+n:M(n);
function ficha(){const v=V,C={M4:M(v.ced),M5:v.nac,W5:v.nac!=='ECUATORIANA'?n2(v.res):'',M6:M(v.mil),M7:M(v.ape),M8:M(v.nom),M9:f2(v.fn),T9:v.fn?edad(v.fn):'',M10:v.sexo,W10:v.san,M11:v.civ,M12:M(v.pced),M13:M(v.pape),M14:M(v.pnom),M15:v.dis,Y15:v.dis==='SÍ'?M(v.con):'NO',M16:v.dis==='SÍ'?v.tdis:'',M17:v.cat,Z17:v.sus,M18:'NO',M19:v.etn,Z19:v.etn==='INDÍGENA'?v.nin:'',M20:n2(v.iess),M21:f2(v.spu||v.ini),M22:f2(v.ini),
 M37:M(v.eape),M38:M(v.enom),M39:M(v.etel),AA39:M(v.ecel),M43:M(v.ban),M44:v.tcta,M45:M(v.ncta),M59:n2(v.anios),U59:n2(v.sems)};
 v.hijos.slice(0,3).forEach((h,i)=>{const r=24+i*4;C['M'+r]=M(h.ape);C['M'+(r+1)]=M(h.nom);C['M'+(r+2)]=M(h.ced);C['M'+(r+3)]=f2(h.fn);C['Y'+(r+3)]=h.niv});
 const x=(r,t)=>{if(t){C['N'+r]='X';C['P'+r]=t}};if(v.tit||v.uni3){x(51,'TERCER NIVEL');x(56,M(v.tit))}x(52,M(v.reg));x(53,M(v.uni3));x(54,M(v.bac));x(57,v.tit?'SALUD Y BIENESTAR':'');x(58,v.tit||v.uni3?v.pes:'');
 if(v.t4&&v.n4){const r={DIPLOMADO:63,'ESPECIALIZACIÓN':64,'MAESTRÍA':65}[v.t4];x(r,M(v.n4))}
 v.cursos.slice(0,5).forEach((c,i)=>{const r=70+i*10;[M(c.ev),c.tip,M(c.aus),n2(c.hor),c.cer,M(c.por),f2(c.ini),f2(c.fin),c.pa].forEach((t,j)=>C['M'+(r+j)]=t)});
 v.trabajos.filter(t=>t.fic!=='NO').slice(0,5).forEach((t,i)=>{const r=122+i*10;C[({'PRIVADA':'U','PÚBLICA':'AA','PÚBLICA OTRA':'AG'}[t.tip]||'AA')+r]=t.tip?'X':'';[M(t.ins),M(t.uni),M(t.pue),f2(t.ini),f2(t.fin),t.mi,t.ms].forEach((q,j)=>C['M'+(r+1+j)]=q)});return C}
function domi(){const v=V,b=v.mis==='SÍ'?12:21;return{M5:M(v.ced),M6:M(v.ape),M7:M(v.nom),M8:M(v.uni),['M'+b]:'ECUADOR',['M'+(b+1)]:v.prov,['Y'+(b+1)]:M(v.cant),['M'+(b+2)]:M(v.parr),['M'+(b+3)]:M(v.calle),['Y'+(b+3)]:M(v.num),['M'+(b+4)]:M(v.sec),['Y'+(b+4)]:M(v.ref),['M'+(b+5)]:M(v.tel),['Y'+(b+5)]:M(v.cel),['M'+(b+6)]:M(v.ttr)}}
async function baja(b,url,C,n){const t=b.textContent;b.disabled=true;b.textContent='Llenando…';try{const f=await X().llena(url,C),u=URL.createObjectURL(f),a=D.createElement('a');a.href=u;a.download=n;D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='Descargado'}catch{b.textContent='No se pudo. Intenta otra vez'}b.disabled=false;setTimeout(()=>b.isConnected&&(b.textContent=t),2800)}

/* ---------- borrador de la declaración ---------- */
const fila=(a,b)=>b?`<tr><th scope="row">${a}</th><td>${E(b)}</td></tr>`:'';
const cuadro=(t,k,cs)=>{const A=V[k].filter(o=>lleno({...o,tit:''}));return`<h3>${t}</h3>`+(A.length?`<table class="dt"><thead><tr>${cs.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${A.map(o=>`<tr>${cs.map(c=>{const v=o[c[1]];return`<td${c[2]==='m'?' class="r"':''}>${E(c[2]==='m'?plata(din(v)):c[2]==='d'?fe(v):M(v))}</td>`}).join('')}</tr>`).join('')}</tbody></table>`:'<p>No tengo.</p>')};
function dpj(){const v=V,t=total();return`<div class="imp"><h1>Borrador de mi declaración patrimonial jurada</h1><p class="sub">Para copiar en la página de la Contraloría, en el mismo orden. Este papel no se entrega y no reemplaza la constancia.</p>
<h2>1 a 3. Tipo, datos y domicilio</h2><table>${fila('Tipo','INICIO DE GESTIÓN')}${fila('Cédula',v.ced)}${fila('Apellidos y nombres',yo())}${fila('Nacionalidad',v.nac)}${fila('Estado civil',v.civ)}${fila('Provincia y ciudad',M([v.prov,v.cant].filter(Boolean).join(', ')))}${fila('Calle principal y número',M([v.calle,v.num].filter(Boolean).join(' ')))}${fila('Calle secundaria',M(v.sec))}${fila('Sector',M(v.ref))}${fila('Teléfonos',[v.tel,v.cel].filter(Boolean).join(' / '))}${fila('Correo personal',v.cor)}${fila('Contacto',M([v.eape,v.enom].filter(Boolean).join(' '))+(v.ecel?' · '+v.ecel:''))}</table>
<h2>4. Cónyuge o conviviente</h2>${v.pced||v.pape?`<table>${fila('Cédula',v.pced)}${fila('Apellidos y nombres',M([v.pape,v.pnom].filter(Boolean).join(' ')))}${fila('Actividad',M(v.pact))}${fila('Cargo y lugar',M(v.pcar))}${fila('Sector público',v.ppub)}${fila('Separación de bienes',v.psep)}</table>`:'<p>No tengo.</p>'}
<h2>5. Institución</h2><table>${fila('Institución','MINISTERIO DE SALUD PÚBLICA')}${fila('Cargo',gen((CAR[v.car]||[])[1])||'Como diga el contrato')}${fila('Desde',fe(v.ini))}${fila('Hasta','EN FUNCIONES')}${fila('Provincia y ciudad','Confirmar con la oficina técnica')}</table>
<h2>6. Lo que tengo (activos)</h2>${cuadro('Cuentas','ctas',[['Titular','tit'],['Entidad','ent'],['Tipo','tip'],['Número','num'],['Saldo USD','val','m']])}${cuadro('Inversiones, acciones, medios digitales y derechos','inv',[['Titular','tit'],['Tipo','tip'],['Dónde','ent'],['Fecha','fec','d'],['Valor USD','val','m']])}${cuadro('Cuentas por cobrar','cob',[['Deudor','ent'],['Cédula o RUC','ced'],['Fecha','fec','d'],['Crédito','mon','m'],['Saldo USD','val','m']])}${cuadro('Vehículos','veh',[['Titular','tit'],['Tipo','tip'],['Placa','pla'],['Chasis','cha'],['Marca y modelo','mar'],['Año','ani'],['Compra','fec','d'],['Valor USD','val','m']])}${cuadro('Otros bienes muebles','mue',[['Tipo','tip'],['Detalle','des'],['Valor USD','val','m']])}${cuadro('Inmuebles','inm',[['Titular','tit'],['Tipo','tip'],['Ubicación','ubi'],['m²','sup'],['Predio','pre'],['Compra','fec','d'],['Inscripción','ins','d'],['Valor USD','val','m']])}
<h2>Lo que debo (pasivos)</h2>${cuadro('Deudas','deu',[['Acreedor','ent'],['Tipo','tip'],['Fecha','fec','d'],['Meses','pla'],['Monto original','mon','m'],['Saldo USD','val','m']])}
<h2>7. Patrimonio</h2><table class="su">${fila('Total de activos',plata(t.a))}${fila('Total de pasivos',plata(t.p))}${fila('Patrimonio',plata(t.n))}</table>
<h2>8. Tarjetas de crédito</h2>${cuadro('Emitidas a mi nombre o de mi pareja','tar',[['Emisor','ent'],['Fecha','fec','d'],['Cupo USD','cup','m']])}
<h2>9 en adelante</h2><table>${fila('Último impuesto a la renta',v.ir||'Revisar en el SRI')}${fila('Observaciones',v.obs)}</table></div>`}

/* ---------- hoja de vida ---------- */
const rango=o=>[fe(o.ini),fe(o.fin)].filter(Boolean).join(' a '),dir=()=>[[V.calle,V.num].filter(Boolean).join(' '),V.sec&&'y '+V.sec,V.cant,V.prov].filter(Boolean).join(', ').replace(', y ',' y ');
function vida(){const v=V,q=(t,h)=>h?`<h2>${t}</h2>${h}`:'';return`<div class="imp cv"><h1>${E(v.nom||'')} ${E(v.ape||'')}</h1><p class="sub">${E(gen(v.tit))}</p><p>${[v.ced&&'C.I. '+v.ced,v.cel,v.cor,dir()].filter(Boolean).map(E).join(' · ')}</p>
${q('Perfil',v.per&&`<p>${E(v.per)}</p>`)}${q('Formación',[v.tit&&`<p><b>${E(gen(v.tit))}</b><br>${E([v.uni3,v.pes].filter(Boolean).join(', '))}${v.reg?'<br>Registro '+E(v.reg):''}</p>`,v.n4&&`<p><b>${E(v.n4)}</b></p>`,v.bac&&`<p><b>${E(v.bac)}</b><br>${E(v.col||'')}</p>`].filter(Boolean).join(''))}
${q('Experiencia',v.trabajos.filter(t=>t.ins||t.pue).map(t=>`<p><b>${E(gen(t.pue))}</b><br>${E([t.ins,t.uni].filter(Boolean).join(', '))}<br>${rango(t)}${t.fun?'<br>'+E(t.fun):''}</p>`).join(''))}${q('Cursos',v.cursos.filter(c=>c.ev).map(c=>`<p><b>${E(c.ev)}</b><br>${E([c.aus,c.hor&&c.hor+' horas',rango(c)].filter(Boolean).join(' · '))}</p>`).join(''))}
${q('Idiomas',v.idi&&`<p>${E(v.idi)}</p>`)}${q('Logros',v.log&&`<p>${E(v.log)}</p>`)}${q('Referencias',v.refe.filter(r=>r.nom).map(r=>`<p><b>${E(r.nom)}</b><br>${E([r.car,r.tel].filter(Boolean).join(' · '))}</p>`).join(''))}</div>`}
const lin=(...a)=>a.filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n');
function modulos(){const v=V;return[
 ['Información personal',lin(['Cédula',v.ced],['Apellidos',v.ape],['Nombres',v.nom],['Nacimiento',fe(v.fn)],['Sexo',v.sexo],['Estado civil',v.civ],['Etnia',v.etn],['Nacionalidad',v.nac],['Celular',v.cel],['Teléfono',v.tel],['Correo',v.cor],['Dirección',dir()])],
 ['Oficio y preferencias',v.car?lin(['Puesto que busco',gen((CAR[v.car]||[])[1])],['Área','Salud'],['Disponible para vivir en otra ciudad','Sí']):''],
 ['Instrucción formal',lin(['Nivel',v.tit&&'Tercer nivel'],['Título',gen(v.tit)],['Institución',v.uni3],['Registro',v.reg],['País',(v.tit||v.uni3)&&v.pes],['Posgrado',v.n4],['Bachillerato',v.bac],['Colegio',v.col])],
 ['Idiomas',v.idi||''],
 ['Capacitaciones',v.cursos.filter(c=>c.ev).map(c=>lin(['Curso',c.ev],['Tipo',c.tip],['Institución',c.aus],['Horas',c.hor],['Certificado',c.cer],['Fechas',rango(c)])).join('\n\n')],
 ['Experiencia laboral',v.trabajos.filter(t=>t.ins||t.pue).map(t=>lin(['Institución',t.ins],['Tipo',t.tip],['Área',t.uni],['Cargo',gen(t.pue)],['Fechas',rango(t)],['Actividades',t.fun],['Motivo de salida',t.ms])).join('\n\n')],
 ['Logros personales',v.log||''],
 ['Discapacidad y condiciones',v.dis==='SÍ'?lin(['Discapacidad',v.tdis],['Carné',v.con]):''],
 ['Referencias personales',v.refe.filter(r=>r.nom).map(r=>lin(['Nombre',r.nom],['Cargo',r.car],['Teléfono',r.tel])).join('\n\n')]].filter(m=>m[1])}
const copia=async(t,b)=>{let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=D.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';D.body.append(a);a.select();ok=D.execCommand('copy');a.remove();b.focus()}const v=b.textContent;b.textContent=ok?'Copiado':'No se pudo';setTimeout(()=>b.isConnected&&(b.textContent=v),1800)};
const imprime=(h,t)=>{const v=D.title;$('#papel').innerHTML=h;D.title=t;window.print();D.title=v};
const arch=t=>(t+' '+M(V.ape).split(' ')[0]).trim().replace(/[^\wÁÉÍÓÚÑ -]/g,'');
const BOT={fic:b=>baja(b,'ficha-personal.xlsx',ficha(),arch('Ficha personal')+'.xlsx'),dom:b=>baja(b,'domicilio.xlsx',domi(),arch('Declaracion de domicilio')+'.xlsx'),dpj:()=>imprime(dpj(),arch('Borrador declaracion juramentada')),cv:()=>imprime(vida(),arch('Hoja de vida')),mod:b=>copia(modulos()[+b.dataset.i][1],b)};
const PIDE=[['l-datos',['car','ced','ape','nom','fn','sexo','civ','san','etn','cel','cor']],['l-domicilio',['prov','cant','parr','calle','uni','ini','eape','enom','ecel']],['l-estudios',['uni3','tit','reg','ban','tcta','ncta']]];
function bajar(){const f=PIDE.map(([p,ks])=>[p,ks.filter(k=>!String(V[k]??'').trim()).map(k=>S[p][2].find(c=>c[0]===k)[1].toLowerCase())]).filter(x=>x[1].length),m=modulos();
 caja.innerHTML=`<h2>Descargar todo lleno</h2>${f.length?`<div class="falta"><b>Todavía falta</b><ul>${f.map(([p,l])=>`<li><a href="#${p}">${S[p][0]}</a>: ${l.join(', ')}</li>`).join('')}</ul><p>Puedes descargar igual y completar en Excel.</p></div>`:'<p class="uso">Está completo. Revisa cada papel antes de firmarlo.</p>'}
<div class="sal"><div><h3>Ficha personal SIITH</h3><p>El Excel del Ministerio con tus datos en su casilla. La foto la pegas tú.</p><button type="button" class="btn" data-b="fic">Descargar Excel</button></div>
<div><h3>Declaración de domicilio</h3><p>El Excel del Ministerio. ${V.mis==='SÍ'?'Va en el primer cuadro: trabajas en tu ciudad.':'Va en el segundo cuadro: trabajas fuera de tu ciudad.'}</p><button type="button" class="btn" data-b="dom">Descargar Excel</button></div>
<div><h3>Borrador de la declaración juramentada</h3><p>En el orden de la Contraloría y con las sumas hechas. Lo copias allá.</p><button type="button" class="btn" data-b="dpj">Imprimir o guardar PDF</button></div>
<div><h3>Hoja de vida sencilla</h3><p>Para enviar por correo. La que piden para el contrato se imprime desde Encuentra Empleo.</p><button type="button" class="btn" data-b="cv">Imprimir o guardar PDF</button></div></div>
<h3>Textos para Encuentra Empleo</h3>${m.length?`<div class="mods">${m.map((x,i)=>`<details><summary>${x[0]}</summary><pre>${E(x[1])}</pre><button type="button" class="btn suave" data-b="mod" data-i="${i}">Copiar</button></details>`).join('')}</div>`:'<p>Llena tus datos y aquí aparecen.</p>'}
<p class="ojo">Prasy no puede escribir dentro de la página de la Contraloría ni de Encuentra Empleo: ahí entras tú con tu clave. Los dos Excel son los que el Ministerio tiene publicados desde 2020. Si tu oficina te da otro, usa ese.</p>`+pie()}

/* ---------- listas para marcar ---------- */
const mar=lee(KL)||{};const cuenta=()=>$$('.cuenta').forEach(p=>{const c=$$(`[data-l=${p.dataset.c}] input`),n=c.filter(i=>i.checked).length;p.textContent=n?`${n} de ${c.length} listos`:''});
$$('.que input').forEach(i=>{i.checked=!!mar[i.dataset.h];i.onchange=()=>{if(i.checked)mar[i.dataset.h]=1;else delete mar[i.dataset.h];guarda(KL,mar);cuenta()}});cuenta();

/* ---------- moverse ---------- */
const enl=$$('#lista a'),gru=g=>{$$('#gr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));$$('#lista>div').forEach(d=>d.hidden=d.dataset.g!==g)};
$$('#gr button').forEach(b=>b.onclick=()=>{gru(b.dataset.g);if(innerWidth>900)location.hash=$(`#lista>div[data-g=${b.dataset.g}] a`).hash});
$$('#ficha>section').forEach(s=>{const i=enl.findIndex(a=>a.hash==='#'+s.id),a=enl[i],n=enl[i+1];if(n&&n.parentNode===a.parentNode)s.insertAdjacentHTML('beforeend',`<a class="sig" href="${n.hash}"><small>Sigue</small>${E(n.textContent.replace(/^\d+\. /,''))}</a>`)});
function ir(mueve){let id=decodeURIComponent(location.hash.slice(1));const hay=enl.some(a=>a.hash==='#'+id);main.classList.toggle('con',hay);main.classList.toggle('sinf',!hay);if(!hay)id='orden';const a=enl.find(x=>x.hash==='#'+id),g=a.parentNode.dataset.g;gru(g);enl.forEach(x=>x===a&&(hay||innerWidth>900)?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));
 $$('#ficha>section').forEach(s=>s.hidden=s.id!==id);caja.hidden=g!=='llenar';$('#nota').hidden=g!=='llenar';if(g==='llenar'){pinta(id);const n=enl[enl.indexOf(a)+1];if(n)$('.guar',caja).insertAdjacentHTML('beforebegin',`<a class="btn gr" href="${n.hash}">Seguir: ${E(n.textContent.toLowerCase())}</a>`)}
 if(mueve){scrollTo(0,0);$('#ficha').focus({preventScroll:true})}}
addEventListener('hashchange',()=>ir(true));$('#volver').onclick=()=>{history.pushState(null,'',location.pathname);ir(true)};addEventListener('popstate',()=>ir(false));ir(false);
window.PAPELES={ficha,domi,dpj,vida,modulos,total,din,plata,cedOk,get V(){return V},set V(x){V=Object.assign(nuevo(),x)}};
})();
