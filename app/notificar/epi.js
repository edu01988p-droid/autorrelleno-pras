/* Prasy · EPI 1 individual y ficha de investigación clínico-epidemiológica del SIVE, redibujadas en em (1em = 10 px con la hoja a 794 px). Usa Hojas.u de formularios/hojas.js */
globalThis.Epi=(()=>{'use strict';
const{e,ren,pag}=Hojas.u;
const ancho=w=>w==='*'?'flex:1 1 0':`flex:0 0 ${w}em`;
const t=(s,w,k='')=>`<span class="et ${k}"${w?` style="${ancho(w)}"`:''}>${s}</span>`;
const b=(v,w,cap,k='')=>`<span class="eb ${k}" style="${ancho(w)}"><i><s>${e(v)}</s></i>${cap?`<small>${cap}</small>`:''}</span>`;
const g=(...x)=>`<span class="eg">${x.join('')}</span>`,gg=(...x)=>`<span class="eg ll">${x.join('')}</span>`;
const x=(s,on,w)=>`<span class="ex"${w?` style="${ancho(w)}"`:''}><b>${s}</b><q>${on?'X':''}</q></span>`;
const par=iso=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(iso||'');return m?[+m[3],+m[2],m[1]]:['','','']};
const f3=(iso,cap=1,w=3.6)=>{const[d,m,a]=par(iso);return g(b(d,w,cap&&'día'),b(m,w,cap&&'mes'),b(a,w+1.2,cap&&'año'))};
const r=(...i)=>`<div class="er">${i.join('')}</div>`,esp='<span class="es"></span>',ln=(v,w)=>`<span class="el" style="${ancho(w)}"><s>${e(v)}</s></span>`;
const sec=(p,tit,...h)=>`<section class="ep" data-p="${p}"><h3><span>${tit}</span></h3><div>${h.join('')}</div></section>`;
const tb=(cols,filas,k='')=>`<div class="etb ${k}" style="grid-template-columns:${cols.map(c=>`minmax(0,${c}fr)`).join(' ')}">${filas.join('')}</div>`;
const h=(s,n=1,k='',m=1)=>`<b style="grid-column:span ${n};grid-row:span ${m}" class="${k}">${s}</b>`,v=(s,k='')=>`<i class="${k}"><s>${e(s)}</s></i>`,ff=iso=>par(iso).map(z=>v(z)).join('');
const n=(i,s,w)=>`<span class="en"><em>${i}</em>${s}</span>`;
const INS=[['MSP','MSP'],['IESS','IESS'],['FFAA','FFAA'],['POL','POL'],['JBG','JBG'],['MEC','MEC'],['DRS','DRS'],['PRIV','PRIV'],['ONG','ONG']];

function epi1(o){const E=o.ed||['','',''],m=[0,1,2].map(i=>o.m[i]||{}),c=[0,1,2].map(i=>o.con[i]||{});
 return pag(.5,`<header class="eh"><p>MINISTERIO DE SALUD PÚBLICA</p><p>DIRECCIÓN NACIONAL DE VIGILANCIA EPIDEMIOLÓGICA</p><p>NOTIFICACIÓN Y CIERRE DE CASO</p></header>`
 +`<div class="ek" data-p="caso"><span class="ej">SIVE - ALERTA<br>EPI 1 - Individual</span><span class="ej f">SEMANA EPIDEMIOLÓGICA</span><span class="ej n"><s>${o.se||''}</s></span></div>`
 +sec('firma','I. Datos<br>notificación',r(t('1. Institución',9),tb(INS.map(()=>1),[...INS.map(z=>h(z[0])),...INS.map(z=>v(o.inst===z[0]?'X':''))],'ins'),t('2. Nombre unidad que notifica:',16),b(o.cn,'*')),
  r(t('3. Ubicación unidad',13),g(b(o.up,'*','Provincia'),b(o.uc,'*','Cantón'),b(o.uq,'*','Parroquia'))),
  r(t('4. Fecha de atención',13),f3(o.at),esp,t('5. Nombre de quien notifica',15),b(o.quien,25)))
 +sec('paciente','II. Datos del paciente',r(t('6. Nombre',6),g(b(o.ap1,'*','Primer apellido'),b(o.ap2,'*','Segundo apellido'),b(o.no1,'*','Primer nombre'),b(o.no2,'*','Segundo nombre')),t('7. No. documento de identificación',10,'dl'),b(o.hc,13)),
  r(t('8. Número de expediente / Historia clínica',23),b(o.arch,15),esp,t('9. Nacionalidad',9),b(o.nacio,17)),
  r(t('10. Sexo',5),g(b(o.sexo==='H'?'X':'',5,'Hombre')),g(b(o.sexo==='M'?'X':'',5,'Mujer')),esp,t('11. Fecha de nacimiento:',12.5),f3(o.nac),esp,t('12. Edad en:',7),g(b(E[0],4,'años'),b(E[1],4,'meses'),b(E[2],4,'días'))),
  r(t('13. Lugar de residencia:',13),g(b(o.rp,'*','Provincia'),b(o.rc,'*','Cantón'),b(o.rq,'*','Parroquia'))),
  r(t('14. Dirección exacta',13),b(o.dir,'*'),t('Telf:',3),b(o.tel,12)),
  r(t('15. Lugar probable de infección',17),b(o.lpi,'*')),
  r(t('Personas de contacto',13),tb([14,14,10,10,10],[...['Apellidos','Nombres','Cédula','Teléfono','Parentesco'].map(z=>h(z)),...c.flatMap(z=>[v(z.ap),v(z.no),v(z.ce),v(z.te),v(z.pa)])])))
 +sec('clinica','III. Datos<br>clínicos',r(t('16. Fecha de inicio de síntomas',18),f3(o.ini),esp,t('17. Diagnóstico inicial:',12),b([o.cie,o.dx].filter(Boolean).join(' '),26)),
  r(t('18. Embarazada:',18),x('Sí',o.emb==='S'),x('No',o.emb==='N'),esp,t('19. Semanas de gestación:',14),b(o.emb==='S'?o.sg:'',10)))
 +sec('lab','IV. Muestras<br>laboratorio',`<div class="e2"><div>${r(t('20. Muestra de laboratorio',15),x('Sí',o.mu==='S'),x('No',o.mu==='N'))}${r(t('22. Nombre y ubicación del laboratorio',12,'dl'),b(o.labn,'*'))}</div>${tb([16,4,4,5],[h('21. Tipo de muestra',1,'iz',2),h('Fecha toma',3),h('día'),h('mes'),h('año'),...m.flatMap(z=>[v(z.t,'iz'),ff(z.toma)])])}</div>`)
 +sec('cierre','V. Laboratorio',tb([20,3.4,3.6,4.6,3.6,3.6,3.4,3.6,4.6,3.4,3.6,4.6],[h('23. Tipo de muestra',1,'iz',2),h('Fecha recepción',3),h('Muestra adecuada',2),h('Fecha de procesamiento',3),h('Fecha entrega resultado',3),...['día','mes','año','sí','no','día','mes','año','día','mes','año'].map(z=>h(z)),...m.flatMap((z,i)=>[v(`${i+1}. ${z.t||''}`,'iz'),ff(z.rec),v(z.ade==='S'?'X':''),v(z.ade==='N'?'X':''),ff(z.pro),ff(z.ent)])]),
  r(t('24. Resultado',8),x('Positivo',o.res==='P'),x('Negativo',o.res==='N'),x('Dudoso',o.res==='D'),esp,t('25. Resultado (agente)',11.5),gg(b(`1. ${o.ag1}`,24,'','iz'),b(`2. ${o.ag2}`,24,'','iz'))),
  r(t('Observaciones:',8),b(o.obs,'*','','iz')))
 +sec('cierre','VI. Investi-<br>gación',r(t('26. Se realizó investigación',15),x('Sí',o.inv==='S'),x('No',o.inv==='N')),r(t('27. Fecha de investigación',15),f3(o.finv),esp,t('28. Nº contactos sintomáticos',16),b(o.ncs,8)))
 +sec('cierre','VII. Evolución<br>caso',r(t('29. Evolución del caso',15),`<span class="ec">${x('Ambulatorio',o.evo==='A')}${x('Hospitalización',o.evo==='H')}${x('UCI',o.evo==='U')}</span>`,esp,t('30. Condición final del caso',16),`<span class="ec">${x('Vivo',o.fin==='V')}${x('Con discapacidad',o.fin==='D')}${x('Muerto',o.fin==='M')}</span>`),
  r(esp,t('31. Fecha de fallecimiento',16),f3(o.fin==='M'?o.ffa:'')))
 +sec('cierre','VIII. Cierre caso',r(t('32. Clasificación final caso:',15),x('Confirmado',o.cla==='C'),x('Descartado',o.cla==='D'),x('No concluyente',o.cla==='N')),
  `<div class="e2 b"><div>${r(t('33. Confirmado por',15),`<span class="ec">${x('Laboratorio',o.cla==='C'&&o.por==='L')}${x('Clínico',o.cla==='C'&&o.por==='C')}${x('Nexo epid.',o.cla==='C'&&o.por==='N')}</span>`)}</div><div>${r(t('34. Diagnóstico final',12),b(o.dxf,'*'))}${r(t('35. Fecha cierre caso',12),f3(o.fci))}${r(t('36. Responsable epid.:',12),b(o.resp,'*'))}</div></div>`,
  r(esp,t('37. Firma digital',12),'<span class="efi"></span>'))+'<footer class="ef"><b>SIVE - ALERTA / EPI 1 INDIVIDUAL</b></footer>').replace('class="fo','class="fo epi')}

const SIG=[['Adenopatías','Alt. neurológicas del nivel periférico','Alt. neurológicas del nivel central','Anorexia','Apnea','Artralgia','Ascitis','Cefalea'],['Cianosis','Convulsiones','Deshidratación','Diarrea','Dificultad respiratoria','Dolor abdominal','Dolor de garganta','Erupción'],['Escalofríos','Espasmo muscular','Estridor respiratorio','Fiebre','Ictericia','Mialgias','Náuseas/vómitos','Parálisis'],['Prurito','Rigidez muscular','Sangrados','Tos','Trismus','Visión borrosa']];
const VAC=['BCG','HB','Rotavirus','OPV','Penta','Influenza','Neumococo conjugado','SR','FA','dT','DPT','DT','SRP','Varicela','Neumococo polisacárido','VPH'];
const CON=['Animal','Persona sintomática','Alimentos','Agua/suelos','Basurales','Metanol','Metales pesados','Solventes','Plaguicidas','Otros'];
const EXP=['Ocupacional','Intencional suicida','Reacción adversa','Accidental','Intencional homicida','Desconocida','Otros'],PRO=['Casa','Restaurante','Calle','Reunión social'],LUG=['Unidades de salud del MSP','Domicilio','Farmacia','Otras unidades del sector público','Unidades de salud privadas'];
const GEN=[['vis','Visita domiciliaria'],['bus','Búsqueda activa de casos'],['seg','Seguimiento de contactos']],ESPE=[['vab','Vacunación de bloqueo'],['pro','Profilaxis de contactos'],['mon','Monitoreo rápido de cobertura'],['cri','Tratamiento de criadero de vectores']];
function ficha(o){const c=Array.from({length:18},(_,i)=>o.con[i]||{}),A=(k)=>o.acts[k]||{},has=(l,k)=>l.includes(k);
 const act=l=>tb([18,3,3,4,4,5],[h('',1,'nb'),h('Sí'),h('No'),h('día'),h('mes'),h('año'),...l.flatMap(([k,z])=>[v(z,'iz nb'),v(A(k).s==='S'?'X':''),v(A(k).s==='N'?'X':''),ff(A(k).f)])],'act');
 return pag(.5,`<div class="ek2" data-p="caso"><header class="eh"><p>MINISTERIO DE SALUD PÚBLICA</p><p>Dirección Nacional de Vigilancia Epidemiológica</p><p>Ficha de investigación clínico epidemiológica</p></header>${r(esp,t('CI del paciente:',9),b(o.hc,14))}${r(t('Diagnóstico inicial',10),b(o.dx,'*'),t('CIE 10',4),b(o.cie,6),t('Semana epidemiológica',11),b(o.se,4))}</div>`
 +sec('firma','Datos de la unidad',r(n(1,'Nombre unidad que investiga'),ln(o.cn,'*'),n(2,'Fecha de investigación'),f3(o.finv)),r(n(3,'Ubicación de unidad'),g(b(o.up,'*','Provincia'),b(o.uc,'*','Cantón'),b(o.uq,'*','Parroquia'))))
 +sec('paciente','Datos de identificación del caso',r(n(4,'Nombre'),g(b(o.ap1,'*','Primer apellido'),b(o.ap2,'*','Segundo apellido'),b(o.no1,'*','Primer nombre'),b(o.no2,'*','Segundo nombre')),n(5,'Sexo'),g(b(o.sexo==='H'?'X':'',2.4,'H'),b(o.sexo==='M'?'X':'',2.4,'M'))),
  r(n(6,'Edad'),f3(o.nac),n(7,'Estado civil'),b(o.ec,'*'),n(8,'Escolaridad'),b(o.esc,'*')),
  r(n(9,'Ocupación'),b(o.ocu,'*'),n(10,'Telf.'),b(o.tel,14)),
  r(t('Lugar de residencia',12),g(b(o.rp,'*','Provincia'),b(o.rc,'*','Cantón'),b(o.rq,'*','Parroquia'))),r(n(11,'Dirección exacta'),b(o.dir,'*')))
 +sec('clinica','Datos clínicos del caso',r(n(12,'Nombre del paciente o responsable'),ln(o.nre,'*')),
  r(n(13,'Signos y síntomas'),esp,t('Fecha inicio de cuadro clínico',16),b(o.hin,5,'hora'),f3(o.ini)),
  r(t('Síntoma/signo más relevante',14),b(o.srl,'*'),t('Fecha de inicio',8),b(o.hsi,5,'hora'),f3(o.fsi),t('No. días',4.5),b(o.dias,4)),
  `<div class="esg">${SIG.map(l=>`<div>${l.map(z=>x(z,has(o.sig,z))).join('')}</div>`).join('')}</div>`,r(t('Otros signos y síntomas',12),ln(o.sot,'*')),
  r(n(14,'Caracterizar el/los signos/síntomas más relevantes')),`<div class="erb">${ren(5,1.7,o.car,'car')}</div>`,
  r(n(15,'Recibió tratamiento'),x('Sí',o.tra==='S'),x('No',o.tra==='N'),t('Especifique cuál',9),b(o.trc,'*')),
  r(`<span class="ec">${x('Mejoró',o.tev==='M')}${x('Iguales condiciones',o.tev==='I')}${x('Empeoró',o.tev==='E')}</span>`,t('Lugar donde recibió el tratamiento',10,'dl'),`<span class="ec">${x(LUG[1],has(o.tlu,LUG[1]))}${x(LUG[2],has(o.tlu,LUG[2]))}</span>`,esp,`<span class="ec">${[0,3,4].map(i=>x(LUG[i],has(o.tlu,LUG[i]))).join('')}</span>`),
  r(n(16,'Hospitalizado'),x('Sí',o.hos==='S'),x('No',o.hos==='N'),t('Fecha',3),f3(o.fho),t('N. HCU',4),ln(o.hcu,8),t('Servicio',4.5),ln(o.hse,'*')),
  r(t('Nombre del hospital',10),b(o.hno,'*'),n(17,'Ingreso a UCI'),x('Sí',o.uci==='S'),x('No',o.uci==='N')),
  r(n(18,'Condición egreso'),x('Vivo',o.fin&&o.fin!=='M'),x('Muerto',o.fin==='M'),esp,n(19,'Fecha de fallecimiento'),f3(o.fin==='M'?o.ffa:'')))
 +sec('contacto','Datos epidemiológicos',r(n(20,'Antecedentes vacunas'),x('Sí',o.vac==='S'),x('No',o.vac==='N'),x('Desconoce',o.vac==='D')),`<div class="esg v">${VAC.map(z=>x(z,has(o.vas,z))).join('')}</div>`,
  r(n(21,'Última dosis'),f3(o.vul),esp,n(22,'No. de dosis recibidas'),b(o.vdo,5)),
  r(n(23,'Fuente de información'),x('Tarjeta vacunación',o.vfu==='T'),x('Registro servicio salud',o.vfu==='R'),x('Verbal',o.vfu==='V')),
  r(n(24,'Antecedentes de contacto con')),`<div class="esg c">${CON.map(z=>x(z,has(o.cco,z))).join('')}</div>`)
 +'<footer class="ef"><u></u><b>FICHA CLÍNICO EPIDEMIOLÓGICA (1)</b></footer>').replace('class="fo','class="fo epi fic')
 +pag(.5,sec('contacto','Datos epidemiológicos del caso',r(n(25,''),g(b(o.lge,'*','Lugar geográfico'),b(o.fco,'*','Forma del contacto'),b(o.oco,'*','Origen del contacto'))),
  r(n(26,'Fecha de contacto'),f3(o.fct,0),esp),
  r(n(27,'En caso de contacto con agua/alimentos, procedencia:')),r(...PRO.map(z=>x(z,has(o.pcd,z))),t('Otro',3),b(o.pot,'*')),
  r(n(28,'Tipo de exposición')),`<div class="esg x">${EXP.map(z=>x(z,o.exp===z)).join('')}${ln(o.exo,'*')}</div>`,
  r(n(29,'Antecedentes de transfusión sanguínea'),x('Sí',o.trf==='S'),x('No',o.trf==='N'),esp,t('Embarazada',6.5),x('Sí',o.emb==='S'),x('No',o.emb==='N'),t('Semanas de gestación',10.5),b(o.emb==='S'?o.sg:'',3.6)),
  r(n(30,'Antecedentes de viaje, visitas'),x('Sí',o.via==='S'),x('No',o.via==='N'),t('Lugar',3),ln(o.vlu,'*')),r(esp,t('Fecha de estadía desde',11),f3(o.vde,0),t('hasta',3),f3(o.vha,0)),
  r(n(31,'Caracterizar los factores de riesgo identificados')),`<div class="erb">${ren(4,1.75,o.rie,'rie')}</div>`,
  r(n(32,'Información de contactos, período de incubación y transmisibilidad')),
  tb([17,4,3.4,10,16,2.6,2.6,7,11],[h('Nombre',1,'',2),h('Edad',1,'',2),h('Sexo',1,'',2),h('Relación con el caso',1,'',2),h('Dirección domiciliaria/telf.',1,'',2),h('Enfermo',2),h('Fecha inicio de síntoma',1,'',2),h('Observaciones',1,'',2),h('sí'),h('no'),...c.flatMap(z=>[v([z.no,z.ap].filter(Boolean).join(' '),'iz'),v(z.ed),v(z.sx),v(z.pa),v([z.di,z.te].filter(Boolean).join(', '),'iz'),v(z.en==='S'?'X':''),v(z.en==='N'?'X':''),v(z.fi?par(z.fi).join('/'):''),v(z.ob,'iz')])],'con'))
 +sec('lab','Laboratorio',r(n(33,'Se tomó muestras de laboratorio'),x('Sí',o.mu==='S'),x('No',o.mu==='N'),esp,t('Antes de dar tratamiento',12),x('Sí',o.man==='S'),x('No',o.man==='N')),r(n(34,'Tipo de muestra'),ln(o.m.map(z=>z.t).filter(Boolean).join(', '),'*')),r(n(35,'Resultado de laboratorio'),ln([{P:'Positivo',N:'Negativo',D:'Dudoso'}[o.res],o.ag1,o.ag2].filter(Boolean).join(', '),'*')))
 +sec('cierre','Clasificación<br>final',r(n(36,'Diagnóstico definitivo'),ln(o.dxf,'*'),t('Confirmado por:',8),x('Laboratorio',o.cla==='C'&&o.por==='L'),x('Clínica',o.cla==='C'&&o.por==='C'),x('Nexo',o.cla==='C'&&o.por==='N')),r(n(37,''),x('En caso aislado',o.bro==='A'),esp,x('Es parte de brote o epidemia',o.bro==='B'),esp))
 +sec('control','Actividades de control ejecutadas',`<div class="e2 c">${`<div>${r(n(38,'Actividades generales'))}${act(GEN)}</div>`}<div>${r(t('Observaciones',7),b(o.og,'*','','iz'))}${r(t('No. de casos sospechosos encontrados','*'),b(o.sos,8))}${r(t('Fecha de último día de seguimiento','*'),f3(o.fse,0,2.6))}</div></div>`,
  `<div class="e2 c"><div>${r(n(39,'Actividades específicas'))}${act(ESPE)}</div><div>${r(t('Observaciones',7),b(o.oe,'*','','iz'))}${r(t('% de vacunados que se encontró','*'),b(o.pva,8))}</div></div>`,
  r(t('Describa otras actividades de control realizadas:')),ren(4,1.75,o.otr,'otr'))
 +`<div class="ekf" data-p="firma"><div>${r(n(40,'Responsable:'),ln(o.quien,'*'))}${r(n(41,'Fecha'),f3(o.fre))}</div>${t('Firma digital:',7)}<span class="efi"></span></div><footer class="ef"><u></u><b>FICHA CLÍNICO EPIDEMIOLÓGICA (2)</b></footer>`).replace('class="fo','class="fo epi fic')}
/* achica el texto que no entra en su casilla */
function cabe(caja){caja.querySelectorAll('.epi .eb>i>s,.epi .etb>i>s,.epi .el>s').forEach(s=>{if(!s.textContent)return;const p=s.parentNode;let t=.95;const no=()=>s.offsetWidth>p.clientWidth-2||s.offsetHeight>p.clientHeight+1;while(no()&&t>.6){t-=.05;s.style.fontSize=t.toFixed(2)+'em'}
  if(no()){s.style.whiteSpace='normal';t=.75;do{s.style.fontSize=t.toFixed(2)+'em';t-=.04}while(no()&&t>.42)}})}
return{epi1,ficha,cabe,SIG,VAC,CON,EXP,PRO,LUG,GEN,ESPE,INS}})();
