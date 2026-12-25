/* Prasy · dibuja los formularios 053, 007 y 012A (SNS-MSP/HCU 2021, Acuerdo Ministerial 00115-2021) */
globalThis.Hojas=(()=>{'use strict';
const e=t=>String(t??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const cols=a=>`grid-template-columns:${a.map(n=>`minmax(0,${n}fr)`).join(' ')}`;
const f=(an,cel,l,v,mas='')=>`<div class="f" style="${cols(an)}${l?`;--l:${l}em`:''}${v?`;--v:${v}em`:''}"${mas}>${cel.join('')}</div>`;
const c=(t,v='',k='')=>`<div class="c ${k}"><b><u>${t}</u></b><div class="v"><s>${e(v)}</s></div></div>`;
const sl=(t,k='')=>`<div class="c solo ${k}"><u>${t}</u></div>`,va=(v,k='')=>`<div class="c solo ${k}"><s>${e(v)}</s></div>`,eq=b=>`<div class="c solo"><s class="x">${b?'X':''}</s></div>`;
const cond=(q,t)=>`<div class="c cond"><b><u>${t||'CONDICIÓN EDAD (MARCAR)'}</u></b><div>${'HDMA'.split('').map(x=>`<div class="c"><b><u>${x}</u></b><div class="v"><s class="x">${q===x?'X':''}</s></div></div>`).join('')}</div></div>`;
const bl=(t,p,d,n='')=>`<section class="bl"${p?` data-p="${p}"`:''}><h3>${t}${n?`<small>${n}</small>`:''}</h3>${d}</section>`;
/* renglones: n líneas de alto a (em). El texto se ajusta después con cabe() */
const ren=(n,a,t='',k='',rot='',sang=0)=>`<div class="ren" data-n="${n}" data-a="${a}"${k?` data-k="${k}"`:''} style="height:${(n*a).toFixed(2)}em">${rot?`<u style="height:${a}em"><em>${rot}</em></u>`:''}<p style="text-indent:${sang}em">${e(t)}</p></div>`;
const dx=(l,o,p,alto)=>{const d=p?o.dx:[],g=i=>{const x=d[i]||{};return[`<div class="c solo"><u>${i+1}.</u></div>`,`<div class="c solo izq"><s>${e(x.n)}</s></div>`,va(x.c),eq(x.t==='P'),eq(x.t==='D')]};
 const W=[24,550,78,61,55,27,480,93,47,57];
 return`<section class="bl"${p?` data-p="${p}"`:''}><div class="f" style="${cols([574,78,61,55,507,93,47,57])};--v:1.4em;border-top:0;background:#e6eaec"><div class="c solo izq" style="justify-content:space-between"><b style="font-size:var(--t,1.08em);font-weight:700">${l}. DIAGNÓSTICO</b><u style="font-size:.5em;text-align:right">PRE= PRESUNTIVO<br>DEF= DEFINITIVO</u></div>${sl('CIE')+sl('PRE')+sl('DEF')+sl('')+sl('CIE')+sl('PRE')+sl('DEF')}</div>${[0,1,2].map(i=>f(W,[...g(i),...g(i+3)],0,alto)).join('')}</section>`};
const prof=(l,o,p,l1,v1,v2)=>{const m=p?o:{};return bl(`${l}. DATOS DEL PROFESIONAL RESPONSABLE`,p,f([210,163,427,333,343],[c('FECHA<br>(aaaa-mm-dd)',m.fecha),c('HORA<br>(hh:mm)',m.hora),c('PRIMER NOMBRE',m.mn),c('PRIMER APELLIDO',m.ma1),c('SEGUNDO APELLIDO',m.ma2)],l1,v1)+f([373,522,582],[c('NÚMERO DE DOCUMENTO DE IDENTIFICACIÓN',m.mc),c('FIRMA'),c('SELLO')],1.05,v2))};
const pag=(g,d)=>`<div class="fo"><div class="h" style="--g:${g}em${g<.5?';--t:1em;--ar:1.8em':''}">${d}</div></div>`;
const pie=(n,t)=>`<div class="fpie"><u>SNS-MSP/HCU-form.${n}/2021</u><b>${t}</b></div>`;

const MOT=['Accesibilidad geográfica','Falta de espacio físico','Falta de equipamiento','Equipos en mal estado','Problemas de infraestructura','Problemas de abastecimiento','Insuficiencia de profesionales','Inadecuada capacidad resolutiva','Ausencia de la prestación en la cartera de servicios'];
function h053(o){const m=i=>`<div><span>${i+1}. ${MOT[i]}</span><q>${+o.motivo===i+1?'X':''}</q></div>`,R=1.16,Q=1.06;
 const inst=(p,x)=>f([376,108,318,110,268,300],[c('INSTITUCIÓN DEL SISTEMA',x.ci),c('UNICÓDIGO',x.cu),c('ESTABLECIMIENTO DE SALUD',x.cn),c('TIPOLOGÍA',x.ct),c('NÚMERO DE HISTORIA CLÍNICA ÚNICA',x.hc),c('NÚMERO DE ARCHIVO',x.arch)],1,1.45,p?' data-p="firma"':'');
 return pag(.34,
 bl('A. DATOS DEL ESTABLECIMIENTO DE ORIGEN Y USUARIO / PACIENTE','paciente',inst(1,o)+f([360,252,265,200,45,103,57,198],[c('PRIMER APELLIDO',o.ap1),c('SEGUNDO APELLIDO',o.ap2),c('PRIMER NOMBRE',o.no1),c('SEGUNDO NOMBRE',o.no2),c('SEXO',o.sexo),c('FECHA<br>NACIMIENTO',o.nac),c('EDAD',o.edad),cond(o.cond)],1.8,1.45)
  +`<div class="f" style="${cols([658,822])};height:7.05em"><div style="min-width:0">${`<div style="${cols([1])};display:grid;--l:1em;--v:2.1em">${c('No. TELÉFONO (CELULAR O CONVENCIONAL)',o.tel)}</div><div class="f" style="${cols([1])};--v:.95em">${sl('LUGAR DE RESIDENCIA ACTUAL')}</div>`+f([255,208,195],[c('PROVINCIA',o.rp),c('CANTÓN',o.rc),c('PARROQUIA',o.rq)],.95,1.6)}</div><div class="c" data-p="pide"><div class="mo"><div class="t"><span>REFERENCIA<q>${o.tipo==='R'?'X':''}</q></span><span>DERIVACIÓN<q>${o.tipo==='D'?'X':''}</q></span></div><div class="m"><section>${[0,1,2,3,4].map(m).join('')}</section><section><div class="n" style="padding-left:0">MOTIVO</div>${[5,6,7,8].map(m).join('')}</section></div></div></div></div>`)
 +bl('B. DATOS DEL ESTABLECIMIENTO AL QUE SE REFIERE - DERIVA','pide',f([376,384,316,404],[c('INSTITUCIÓN DEL SISTEMA',o.di),c('ESTABLECIMIENTO DE SALUD',o.dn),c('SERVICIO',o.ds),c('ESPECIALIDAD',o.de)],1,1.5))
 +bl('C. RESUMEN DEL CUADRO CLÍNICO','cuadro',ren(8,R,o.resumen,'resumen'))
 +bl('D. HALLAZGOS RELEVANTES DE EXÁMENES Y PROCEDIMIENTOS DIAGNÓSTICOS','cuadro',ren(4,R,o.hallazgos,'hallazgos'))
 +dx('E',o,'dx',1.35)+prof('F',o,'firma',1.5,1.5,3.6)
 +bl('G. EVALUACIÓN DE LA REFERENCIA / DERIVACIÓN','',f([515,50,50,50,50,160,375,50,50,50,50],[sl('REFERENCIA JUSTIFICADA'),sl('SI'),sl(''),sl('NO'),sl(''),sl(''),sl('DERIVACIÓN JUSTIFICADA'),sl('SI'),sl(''),sl('NO'),sl('')],0,1.2))
 +`<div class="ci"><span>CONTRAREFERENCIA<q></q></span><span>REFERENCIA INVERSA<q></q></span></div>`
 +bl('A. DATOS DEL ESTABLECIMIENTO QUE CONTRAREFIERE O REALIZA LA REFERENCIA INVERSA','',inst(0,{}))
 +bl('B. DATOS DEL ESTABLECIMIENTO AL CUAL SE CONTRAREFIERE O SE REALIZA REFERENCIA INVERSA','',f([376,384,166,550],[c('INSTITUCIÓN DEL SISTEMA'),c('ESTABLECIMIENTO DE SALUD'),c('DISTRITO'),c('FECHA (aaaa-mm-dd)')],1,1.4))
 +bl('C. RESUMEN DEL CUADRO CLÍNICO','',ren(4,Q))+bl('D. HALLAZGOS RELEVANTES DE EXÁMENES Y PROCEDIMIENTOS DIAGNÓSTICOS','',ren(4,Q))+bl('E. TRATAMIENTOS Y PROCEDIMIENTOS TERAPÉUTICOS REALIZADOS','',ren(4,Q))
 +dx('F',o,'',1.35)+bl('G. TRATAMIENTO RECOMENDADO A SEGUIR EN ESTABLECIMIENTO DE SALUD AL QUE SE CONTRAREFIERE','',ren(4,Q))+prof('H',o,'',1.4,1.35,3.1)
 +pie('053','REFERENCIA - DERIVACIÓN - CONTRAREFERENCIA - REFERENCIA INVERSA'))}

const serv=o=>[sl('EMERGENCIA'),eq(o.serv==='E'),sl('CONSULTA<br>EXTERNA'),eq(o.serv==='C'),sl('HOSPITALIZACIÓN'),eq(o.serv==='H')];
const tit=(an,t)=>`<div class="f" style="${cols(an)};--v:1.1em">${t.map(x=>sl(x)).join('')}</div>`;
function h007(o){const V=1.75,R=1.62;
 return pag(1.15,bl('A. DATOS DEL ESTABLECIMIENTO Y USUARIO / PACIENTE','paciente',f([248,114,273,350,245,145],[c('INSTITUCIÓN DEL SISTEMA',o.ci),c('UNICÓDIGO',o.cu),c('ESTABLECIMIENTO DE SALUD',o.cn),c('NÚMERO DE HISTORIA CLÍNICA ÚNICA',o.hc),c('NÚMERO DE ARCHIVO',o.arch),c('No. HOJA',o.nh)],1.5,V,' data-p="firma"')
  +f([322,274,193,215,60,78,232],[c('PRIMER APELLIDO',o.ap1),c('SEGUNDO APELLIDO',o.ap2),c('PRIMER NOMBRE',o.no1),c('SEGUNDO NOMBRE',o.no2),c('SEXO',o.sexo),c('EDAD',o.edad),cond(o.cond)],2.2,V))
 +bl('B. CARACTERÍSTICA DE LA SOLICITUD, MOTIVO Y PRIORIDAD DE ATENCIÓN','pide',tit([460,372,117,197,232],['SERVICIO','ESPECIALIDAD','No. CAMA','No. SALA','URGENTE'])
  +f([113,38,96,38,137,38,372,117,197,58,58,58,58],[...serv(o),va(o.espo),va(o.cama),va(o.sala),sl('SI'),eq(o.urg==='S'),sl('NO'),eq(o.urg==='N')],0,V)
  +f([267,1111],[sl('ESPECIALIDAD CONSULTADA','izq'),va(o.de,'izq')],0,V)+ren(3,V,o.motx,'motx','DESCRIPCIÓN DEL MOTIVO',15))
 +bl('C. CUADRO CLÍNICO ACTUAL','cuadro',ren(8,R,o.resumen,'resumen'),'REGISTRAR DE MANERA OBLIGATORIA')
 +bl('D. RESULTADOS DE EXÁMENES Y PROCEDIMIENTOS DIAGNÓSTICOS RELEVANTES','cuadro',ren(8,R,o.hallazgos,'hallazgos'))
 +dx('E',o,'dx',1.75)+bl('F. PLAN TERAPÉUTICO REALIZADO','cuadro',ren(12,R,o.plan,'plan'))+prof('G',o,'firma',1.8,1.8,4)+pie('007','INTERCONSULTA - SOLICITUD'))
 +pag(1.35,bl('A. DATOS DEL ESTABLECIMIENTO Y USUARIO / PACIENTE','paciente',f([260,115,355,325,205],[c('INSTITUCIÓN DEL SISTEMA'),c('UNICÓDIGO'),c('ESTABLECIMIENTO DE SALUD'),c('NÚMERO DE HISTORIA CLÍNICA ÚNICA',o.hc),c('NÚMERO DE ARCHIVO')],1.4,V)
  +f([318,263,187,212,54,74,152],[c('PRIMER APELLIDO',o.ap1),c('SEGUNDO APELLIDO',o.ap2),c('PRIMER NOMBRE',o.no1),c('SEGUNDO NOMBRE',o.no2),c('SEXO',o.sexo),c('EDAD',o.edad),cond(o.cond)],2.2,V))
 +bl('B. CUADRO CLÍNICO DE INTERCONSULTA','',ren(13,R))+bl('C. RESUMEN DEL CRITERIO CLÍNICO','',ren(9,R))+dx('D',o,'',1.7)+bl('E. PLAN DE DIAGNÓSTICO PROPUESTO','',ren(4,R))+bl('F. PLAN TERAPÉUTICO PROPUESTO','',ren(11,R))+prof('G',o,'',1.8,1.7,4)+pie('007','INTERCONSULTA - INFORME'))}

const EST=['RX<br>CONVENCIONAL','RX<br>PORTÁTIL','TOMOGRAFÍA','RESONANCIA','ECOGRAFÍA','MAMOGRAFÍA','PROCEDIMIENTO','OTRO'];
function h012(o){const V=2.1,R=2;
 return pag(1.3,bl('A. DATOS DEL ESTABLECIMIENTO Y USUARIO / PACIENTE','paciente',f([280,117,343,349,264],[c('INSTITUCIÓN DEL SISTEMA',o.ci),c('UNICÓDIGO',o.cu),c('ESTABLECIMIENTO DE SALUD',o.cn),c('NÚMERO DE HISTORIA CLÍNICA ÚNICA',o.hc),c('NÚMERO DE ARCHIVO',o.arch)],1.7,V,' data-p="firma"')
  +f([280,240,226,190,58,124,66,170],[c('PRIMER APELLIDO',o.ap1),c('SEGUNDO APELLIDO',o.ap2),c('PRIMER NOMBRE',o.no1),c('SEGUNDO NOMBRE',o.no2),c('SEXO',o.sexo),c('FECHA<br>NACIMIENTO',o.nac),c('EDAD',o.edad),cond(o.cond)],2.4,V))
 +bl('B. SERVICIO Y PRIORIDAD DE ATENCIÓN','pide',tit([472,323,117,117,324],['SERVICIO','ESPECIALIDAD','CAMA','SALA','PRIORIDAD'])+f([106,40,110,40,136,40,323,117,117,77,31,64,31,90,31],[...serv(o),va(o.espo),va(o.cama),va(o.sala),sl('URGENTE'),eq(o.prio==='U'),sl('RUTINA'),eq(o.prio==='R'),sl('CONTROL'),eq(o.prio==='C')],0,V))
 +bl('C. ESTUDIO DE IMAGENOLOGÍA SOLICITADO','pide',f([112,34,76,34,100,34,100,34,92,34,100,34,122,34,54,34,84,30,34,34,34],[...EST.flatMap((t,i)=>[sl(t),eq(+o.est===i+1)]),sl('SEDACIÓN'),sl('SI'),eq(o.sed==='S'),sl('NO'),eq(o.sed==='N')],0,V)+ren(3,R,o.estx,'estx','DESCRIPCIÓN',8.5))
 +bl('D. MOTIVO DE LA SOLICITUD','pide',f([188,228,264,34,40,34,40,526],[sl('FUM<br>(aaaa-mm-dd)'),va(o.fum),sl('PACIENTE CONTAMINADO'),sl('SI'),eq(o.cont==='S'),sl('NO'),eq(o.cont==='N'),sl('')],0,1.9)+ren(3,R,o.motx,'motx'),'REGISTRAR LAS RAZONES PARA SOLICITAR EL ESTUDIO')
 +bl('E. RESUMEN CLÍNICO ACTUAL','cuadro',ren(6,R,o.resumen,'resumen'),'REGISTRAR DE MANERA OBLIGATORIA EL CUADRO CLÍNICO ACTUAL DEL PACIENTE')
 +dx('F',o,'dx',1.9)+prof('G',o,'firma',2,2.1,5)+pie('012A','IMAGENOLOGÍA - SOLICITUD'))}

/* Acomoda el texto en una caja de 794 px y devuelve qué campos no caben. Todo queda en em: sirve igual en pantalla y en papel */
function cabe(caja){const mal=new Set();
 caja.querySelectorAll('.ren').forEach(r=>{const p=r.querySelector('p'),n=+r.dataset.n,a=+r.dataset.a,H=n*a,rot=r.querySelector('u');let m=n,ok=!p.textContent,tope=Math.max(n,Math.floor(H/.98));
  const pon=()=>{const l=H/m,s=Math.min(1.12,l*.8);p.style.fontSize=s.toFixed(3)+'em';p.style.lineHeight=(l/s).toFixed(4);if(rot){p.style.textIndent=(parseFloat(p.dataset.s??(p.dataset.s=parseFloat(p.style.textIndent)))/s).toFixed(2)+'em';rot.style.height=l.toFixed(3)+'em'}};
  pon();while(!ok){ok=p.scrollHeight<=r.clientHeight+2;if(ok||m>=tope)break;m++;pon()}
  if(!ok)mal.add(r.dataset.k);let s='';for(let i=1;i<m;i++)s+=`<i style="top:${(H/m*i).toFixed(3)}em"></i>`;r.insertAdjacentHTML('afterbegin',s)});
 caja.querySelectorAll('.c>.v>s,.c.solo>s').forEach(s=>{if(!s.textContent)return;const v=s.parentNode;let t=.95;const pasa=()=>s.offsetWidth>v.clientWidth-3||s.offsetHeight>v.clientHeight+1;
  while(pasa()&&t>.68){t-=.03;s.style.fontSize=t.toFixed(2)+'em'}
  if(pasa()){s.style.whiteSpace='normal';t=.8;do{s.style.fontSize=t.toFixed(2)+'em';t-=.03}while(pasa()&&t>.5)}});
 return mal}
return{'053':h053,'007':h007,'012':h012,cabe,MOT,e}})();
