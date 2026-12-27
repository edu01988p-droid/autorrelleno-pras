/* Prasy · formularios. Lo del paciente vive solo en esta pantalla; en el equipo se recuerdan el centro y el profesional si se pide */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],{e,cabe,MOT}=Hojas,fo=$('#fo'),LL='prasyForm';
const TODOS=[['paciente','Paciente'],['pide','Destino'],['cuadro','Cuadro'],['dx','Diagnóstico'],['firma','Firma']],NOM={'053':'Destino','007':'Pedido','012':'Pedido',rx:'Medicinas','010':'Exámenes','024':'Procedimiento'},COD={'012':'012A','010':'010A'};let PASOS=TODOS;
const PROPIOS=['ci','cu','cn','ct','mn','ma1','ma2','mc','espo','pv','ue'];
const p2=n=>String(n).padStart(2,'0'),hoy=()=>{const d=new Date;return[`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`,`${p2(d.getHours())}:${p2(d.getMinutes())}`]};
const nuevo=()=>{const[f,h]=hoy();return{ap1:'',ap2:'',no1:'',no2:'',hc:'',sexo:'',nac:'',edad:'',cond:'A',tel:'',rp:'',rc:'',rq:'',arch:'',tipo:'R',motivo:'',serv:'C',cama:'',sala:'',dn:'',di:'MSP',ds:'Consulta externa',de:'',urg:'N',est:'',estx:'',prio:'R',sed:'N',cont:'N',fum:'',motx:'',resumen:'',hallazgos:'',plan:'',hoja8:'',ex:[],xt:{},muestra:'',sitio:'',biomol:'',tto:'',cno:'',cq:'',cc:'',cd:'',gra:'',cb:'',cf:'',cg:'',cx:'',ca:'',cm:'',cs:'',rn:'',rce:'',rpa:'',rx:[],dx:[],fecha:f,hora:h}};
let o={...nuevo(),ci:'MSP',cu:'',cn:'',ct:'',mn:'',ma1:'',ma2:'',mc:'',espo:'Medicina general',pv:'',ue:''},f='053',paso='paciente',antes=null,lugar=null,copia=null;
const lee=()=>{try{return JSON.parse(localStorage.getItem(LL)||'null')}catch{return null}},guarda=()=>{try{$('#recuerda').checked?localStorage.setItem(LL,JSON.stringify({...Object.fromEntries(PROPIOS.map(k=>[k,o[k]])),lugar})):localStorage.removeItem(LL)}catch{}};
const m0=lee();if(m0){for(const k of PROPIOS)if(typeof m0[k]==='string')o[k]=m0[k];lugar=m0.lugar||null;$('#recuerda').checked=true}

$('#motivo').innerHTML='<option value="">Elige</option>'+MOT.map((t,i)=>`<option value="${i+1}">${t}</option>`).join('');
$('#l-esp').innerHTML=['Medicina general','Medicina familiar','Medicina interna','Pediatría','Ginecología y obstetricia','Cirugía general','Traumatología y ortopedia','Cardiología','Dermatología','Endocrinología','Gastroenterología','Hematología','Infectología','Nefrología','Neumología','Neurología','Oftalmología','Oncología','Otorrinolaringología','Psicología','Psiquiatría','Reumatología','Urología','Odontología','Nutrición','Rehabilitación'].map(t=>`<option>${t}`).join('');

/* la hoja */
const mide=D.createElement('div');mide.id='mide';mide.setAttribute('aria-hidden','true');D.body.append(mide);
let mal=new Set(),t0;const tope=()=>({'053':4,rx:2,'010':2,'024':1})[f]||6;
const listo=()=>{const d={...o,dx:o.dx.slice(0,tope()),edadl:edadLarga()};
 if($('#na').checked&&/^0(53|07|12)$/.test(f)){for(const k of['arch','ap2','no2','tel','hallazgos',...(f==='007'?['cama','sala','plan']:f==='012'?['cama','sala','fum']:[])])if(!d[k])d[k]='NA'}
 if(!d.edad)d.cond='';return d};
function pinta(){clearTimeout(t0);const h=Hojas[f](listo());mide.innerHTML=h;mal=cabe(mide);const x=mide.innerHTML;mide.textContent='';
 $('#papel').innerHTML=x+(f==='053'&&$('#dosh').checked?x.replace('class="fo"','class="fo copia" aria-hidden="true"'):'');marca();falta()}
const luego=()=>{clearTimeout(t0);t0=setTimeout(pinta,160)};
const marca=()=>$$('#papel .fo:not(.copia) [data-p]').forEach(b=>b.classList.toggle('aqui-va',b.dataset.p===paso&&!b.querySelector(`[data-p="${paso}"]`)));
$('#papel').onclick=ev=>{const b=ev.target.closest('[data-p]');if(b){va(b.dataset.p);if(innerWidth<861)$('#pasos').scrollIntoView({block:'center',behavior:D.documentElement.classList.contains('mueve')?'smooth':'auto'})}};

/* pasos */
function pestanas(){$('#pasos').innerHTML=PASOS.map(([k,n])=>`<button type="button" role="tab" id="p-${k}" data-p="${k}" aria-selected="${k===paso}" tabindex="${k===paso?0:-1}">${k==='pide'?NOM[f]:k==='cuadro'&&f==='024'?'Riesgos':n}</button>`).join('')}
function va(k,foco){paso=k;$$('#fo section').forEach(s=>{s.hidden=s.dataset.p!==k;s.setAttribute('aria-labelledby','p-'+s.dataset.p)});$$('#pasos button').forEach(b=>{const si=b.dataset.p===k;b.setAttribute('aria-selected',si);b.tabIndex=si?0:-1;if(si){const c=$('#pasos');c.scrollLeft=b.offsetLeft-(c.clientWidth-b.offsetWidth)/2;if(foco==='tab')b.focus()}});
 $('#atras').hidden=k==='paciente';$('#sigue').textContent=k==='firma'?'Imprimir o guardar en PDF':'Siguiente';
 if(k==='dx')carga('cie');if(k==='firma'||k==='pide'&&f==='053')carga('centros');if(k==='pide'&&f==='rx'){if(!o.rx.length)otra(false);recetas()}marca();falta();
 if(foco===true){const i=$(`#fo section[data-p="${k}"] :is(input:not([type=radio]),textarea,select)`);i?.focus({preventScroll:true});$('#pasos').scrollIntoView({block:'nearest'})}}
$('#pasos').onclick=ev=>{const b=ev.target.closest('button');if(b)va(b.dataset.p)};
$('#pasos').onkeydown=ev=>{const i=PASOS.findIndex(x=>x[0]===paso),n=ev.key==='ArrowRight'?i+1:ev.key==='ArrowLeft'?i-1:-1;if(PASOS[n]){ev.preventDefault();va(PASOS[n][0],'tab')}};
$('#atras').onclick=()=>va(PASOS[PASOS.findIndex(x=>x[0]===paso)-1][0],true);
fo.onsubmit=ev=>{ev.preventDefault();const i=PASOS.findIndex(x=>x[0]===paso);if(i<PASOS.length-1)return va(PASOS[i+1][0],true);pinta();if(!PrasyPlan.gasta('docs',JSON.stringify([f,o])))return;
 const t=D.title;D.title=f==='rx'?`Receta ${o.fecha}`:`Formulario ${COD[f]||f} ${o.fecha}`;addEventListener('afterprint',()=>D.title=t,{once:true});print()};

/* lo que falta */
const FAL={'053':[['paciente','ap1','apellido'],['paciente','no1','nombre'],['paciente','hc','cédula'],['paciente','sexo','sexo'],['paciente','edad','edad'],['pide','motivo','motivo'],['pide','de','especialidad'],['cuadro','resumen','resumen'],['dx','dx','diagnóstico'],['firma','cn','tu centro'],['firma','ma1','tu nombre'],['firma','mc','tu cédula']]};
FAL['007']=[...FAL['053'].slice(0,5),['pide','de','especialidad'],['pide','motx','por qué lo pides'],...FAL['053'].slice(7)];
FAL['012']=[...FAL['053'].slice(0,5),['pide','est','estudio'],['pide','motx','por qué lo pides'],...FAL['053'].slice(7)];
FAL['010']=[...FAL['053'].slice(0,5),['pide','ex','examen'],...FAL['053'].slice(8)];
FAL['024']=[...FAL['053'].slice(0,5),['pide','cno','procedimiento'],['pide','cq','en qué consiste'],['pide','cc','cómo se realiza'],['cuadro','cb','beneficios'],['cuadro','cf','riesgos frecuentes'],['cuadro','cg','riesgos graves'],['cuadro','ca','alternativas'],['cuadro','cs','qué pasa si no se hace'],['dx','dx','diagnóstico'],['firma','cn','tu centro'],['firma','ma1','tu nombre']];
FAL.rx=[...FAL['053'].slice(0,5),['pide','rx','medicina'],['dx','dx','diagnóstico'],['firma','cn','tu centro'],['firma','ma1','tu nombre']];
const TX={pauta:'la pauta',adv:'la advertencia',resumen:'el resumen',hallazgos:'los exámenes',plan:'el tratamiento',motx:'el motivo',estx:'la descripción del estudio',biomol:'la biología molecular',tto:'el tratamiento',cq:'en qué consiste',cc:'cómo se realiza',cd:'la duración',cb:'los beneficios',cf:'los riesgos frecuentes',cg:'los riesgos graves',cx:'los riesgos propios',ca:'las alternativas',cm:'los cuidados',cs:'lo que pasa si no se hace'};
function falta(){const c=$('#falta'),no=[...mal].map(k=>TX[k]).filter(Boolean),hueco=['resumen','motx','estx','hallazgos','plan'].some(k=>/_{3}/.test(o[k]));c.classList.toggle('mal',!!no.length);
 if(no.length){c.textContent=`No cabe ${no.join(' ni ')}. Acórtalo para que salga completo.`;return}
 if(paso!=='firma'){c.textContent='';return}
 const l=FAL[f].filter(([,k])=>k==='dx'?!o.dx.length:k==='rx'?!o.rx.some(r=>r.n.trim()):!String(o[k]).trim());
 if(f==='024'&&menor())for(const[k,n]of[['rn','quién lo representa'],['rce','su cédula'],['rpa','parentesco']])if(!o[k].trim())l.push(['firma',k,n]);
 if(f==='rx')for(const r of o.rx)if(r.n.trim()){const q=[['c','concentración'],['f','forma'],['d','dosis'],['h','cada cuánto'],['q','cantidad']].filter(([k])=>!String(r[k]).trim()).map(x=>x[1]);if(q.length)l.push(['pide','',`${q.join(', ')} de ${e(r.n)}`])}
 c.innerHTML=(hueco?'Quedan espacios ___ sin llenar en el texto. ':'')+(l.length?'Falta: '+l.map(([p,,n])=>`<button type="button" data-va="${p}">${n}</button>`).join(', ')+'. También puedes completarlo a mano.':hueco?'':f==='rx'?'Está completa. Firma y sella las dos partes de cada receta.':f==='010'?'Está completo. Firma, sella y dile al paciente si va en ayunas.':f==='024'?'Está completo. Explícalo con palabras sencillas, resuelve sus dudas y fírmenlo antes de empezar.':'Está completo. Firma con esfero azul y adjunta copia de los resultados.')}
$('#falta').onclick=ev=>{const b=ev.target.closest('[data-va]');if(b)va(b.dataset.va,true)};

/* campos */
function edad(){if(!o.nac)return;const a=new Date(o.nac+'T12:00'),b=new Date((o.fecha||hoy()[0])+'T12:00');if(!(a<=b))return;let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;
 const d=Math.round((b-a)/864e5);if(m>=12){o.edad=''+Math.floor(m/12);o.cond='A'}else if(m>=1){o.edad=''+m;o.cond='M'}else if(d>=1){o.edad=''+d;o.cond='D'}else{o.edad='';o.cond='H'}pon('edad');pon('cond')}
const edadLarga=()=>{if(!o.edad)return'';const u={A:['año','años'],M:['mes','meses'],D:['día','días'],H:['hora','horas']}[o.cond];let s=`${o.edad} ${u[+o.edad===1?0:1]}`;if(o.cond==='A'&&o.nac){const a=new Date(o.nac+'T12:00'),b=new Date((o.fecha||hoy()[0])+'T12:00');let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;if(Math.floor(m/12)===+o.edad&&m%12)s+=` ${m%12} ${m%12===1?'mes':'meses'}`}return s};
const pon=k=>$$(`[data-k="${k}"]`).forEach(i=>{if(i.type==='radio')i.checked=i.value===o[k];else if(i.value!==o[k])i.value=o[k]});
const todo=()=>{$$('[data-k]').forEach(i=>pon(i.dataset.k));dxs();cedula();partes();if(f==='010')examenes()};
function cedula(){const c=o.hc.trim(),a=$('#mal-hc');let ok=true;if(/^\d{10}$/.test(c)){const p=+c.slice(0,2);let s=0;for(let i=0;i<9;i++){let x=+c[i]*(i%2?1:2);if(x>9)x-=9;s+=x}ok=(p>=1&&p<=24||p===30)&&(10-s%10)%10===+c[9]}a.textContent=ok?'':'Esa cédula no cuadra. Revisa los números.'}
const menor=()=>!!o.edad&&(o.cond!=='A'||+o.edad<18);
function partes(){$('#camas').hidden=o.serv!=='H'||f==='024';$('#v-mue').hidden=!o.ex.some(x=>/^mi_/.test(x));
 $('#rep-p').textContent=menor()?`Es menor de edad: firma su madre, su padre o su tutor.${o.cond==='A'&&+o.edad>=12?' Explícaselo también a la persona.':''}`:'Si la persona no puede firmar, escribe quién la representa. Si no sabe firmar, pone su huella.';$('#gra-p').textContent=o.gra.startsWith('data:')?'Tu imagen se queda en esta pantalla. No se sube a ningún lado.':'La norma pide un dibujo que ayude a la persona a entender.';$('#v-fum').hidden=o.sexo==='H';$('#igual').hidden=!lugar||!!(o.rp||o.rc||o.rq);$('#sig').hidden=!/_{3}/.test(o.resumen);$('#v-h8').hidden=o.serv!=='E'}
fo.addEventListener('input',ev=>{const i=ev.target,k=i.dataset.k;if(i.dataset.xt){o.xt[i.dataset.xt]=i.value;return luego()}if(!k)return;o[k]=i.value;if(k==='nac'||k==='fecha')edad();if(k==='hc')cedula();if(k==='sexo'&&o.sexo==='H'){o.fum='';pon('fum')}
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

/* recetas: una por medicamento */
const SOL=/tableta|cápsula|comprimido|óvulo|supositorio|sobre/i,FORMAS=['Tableta','Tableta recubierta','Cápsula','Jarabe','Suspensión oral','Polvo para suspensión oral','Solución oral','Gotas orales','Sobre','Crema','Ungüento','Loción','Champú','Gotas oftálmicas','Ungüento oftálmico','Gotas óticas','Aerosol para inhalar','Óvulo','Supositorio','Solución inyectable','Polvo para inyección','Dispositivo médico'],CADA=[['4','Cada 4 horas'],['6','Cada 6 horas'],['8','Cada 8 horas'],['12','Cada 12 horas'],['24','Una vez al día'],['N','Al acostarse'],['P','Cada 8 horas si hay dolor o fiebre'],['S','Una vez por semana'],['D','Dosis única']],VIAS=['Oral','Sublingual','Tópica','Oftálmica','Ótica','Nasal','Inhalatoria','Vaginal','Rectal','Intramuscular','Subcutánea','Intravenosa'],HM={4:'mdtn',6:'mdtn',8:'mtn',P:'mtn',12:'mn',24:'m',N:'n'};
const VF=[[/oftálm/i,'Oftálmica'],[/ótica/i,'Ótica'],[/crema|ungüento|loción|champú/i,'Tópica'],[/inhalar/i,'Inhalatoria'],[/óvulo/i,'Vaginal'],[/supositorio/i,'Rectal'],[/inyec/i,'Intramuscular'],[/dispositivo/i,''],[/./,'Oral']];
const FISC=/morfina|fentanil|metadona|oxicodona|hidromorfona|buprenorfina|petidina|meperidina|codeina|tramadol|tapentadol|ketamina|diazepam|midazolam|clonazepam|alprazolam|lorazepam|bromazepam|clobazam|zolpidem|fenobarbital|metilfenidato/;
let abierta=0,MED=[];
function otra(foco=true){if(o.rx.length>=8)return;o.rx.push({id:'',n:'',c:'',f:'',d:'',h:'',t:'',q:'',v:'Oral',hm:'',w:'',mano:false});abierta=o.rx.length-1;if(foco){recetas();$('#rx-n').focus();pinta()}}
const num=d=>{const s=quita(d).replace(',','.').trim();if(/^media\b/.test(s))return .5;let m=s.match(/^(\d+)\s*(?:y|e)\s*(?:1\/2|media)/);if(m)return+m[1]+.5;m=s.match(/^(\d+)\/(\d+)/);if(m)return m[1]/m[2];m=s.match(/^\d+(\.\d+)?/);return m?+m[0]:0};
const total=r=>{const n=num(r.d),k={N:1,24:1,D:1,S:1/7}[r.h]||(+r.h?24/r.h:r.h==='P'?3:0),t=r.h==='D'?1:+r.t;return n&&k&&t?Math.ceil(n*k*t-1e-9):0};
function ayudaRx(r){const a=[],x=MED.find(m=>m.id===r.id&&quita(m.n)===quita(r.n.trim())),t=total(r);
 if(r.f&&!SOL.test(r.f)&&/\bml\b/i.test(r.d)&&t)a.push(`En total son ${t} ml. Pon en la cantidad cuántos frascos alcanzan.`);
 if(FISC.test(quita(r.n)))a.push('<b class="mal">Puede necesitar receta especial de medicamentos fiscalizados. Esta no la reemplaza.</b>');
 if(x){const nino=o.edad&&(o.cond!=='A'||+o.edad<12);a.push(`<b>${nino?'Niños':'Adultos'}:</b> ${e(nino?x.k:x.a)}`);if(x.c)a.push(`<b>No usar:</b> ${e(x.c)}`);if(o.sexo!=='H'&&(!o.edad||o.cond==='A'&&+o.edad>=10&&+o.edad<55)&&x.e)a.push(`<b>Embarazo:</b> ${e(x.e[1])}`);a.push(`<a href="../medicamentos/#${x.id}" target="_blank" rel="noopener">Ver la ficha con su fuente</a>`)}
 return a.map(s=>`<p>${s}</p>`).join('')}
const opc=(l,v,vac)=>`${vac?`<option value="">${vac}</option>`:''}`+l.map(x=>Array.isArray(x)?`<option value="${x[0]}"${x[0]===v?' selected':''}>${x[1]}</option>`:`<option${x===v?' selected':''}>${x}</option>`).join('');
function recetas(){const c=$('#rxs');abierta=Math.min(abierta,o.rx.length-1);c.innerHTML=o.rx.map((r,i)=>i!==abierta?`<li><button type="button" class="ab" data-ab="${i}"><b>${e(r.n)||'Medicina sin nombre'}</b><small>${e([r.c,r.f].filter(Boolean).join(', '))}</small></button><button class="q" type="button" data-qr="${i}" aria-label="Quitar ${e(r.n)||'medicina'}"></button></li>`:`<li class="ya">
 <div class="campo busca"><label for="rx-n"><span>Medicina ${o.rx.length>1?i+1:''}</span></label><input id="rx-n" data-r="n" maxlength="70" placeholder="Nombre genérico" value="${e(r.n)}"><ul class="sale" hidden></ul></div>
 <div class="dos"><label class="campo"><span>Concentración</span><input data-r="c" maxlength="40" placeholder="500 mg" value="${e(r.c)}"></label><label class="campo"><span>Forma</span><select data-r="f">${opc(FORMAS,r.f,'Elige')}</select></label></div>
 <div class="dos"><label class="campo"><span>Dosis</span><input data-r="d" maxlength="40" placeholder="1 tableta" value="${e(r.d)}"></label><label class="campo"><span>Cada cuánto</span><select data-r="h">${opc(CADA,r.h,'Elige')}</select></label></div>
 <div class="tres"><label class="campo"><span>Cuántos días</span><input data-r="t" inputmode="numeric" maxlength="3" placeholder="7" value="${e(r.t==='C'?'':r.t)}"></label><label class="campo"><span>Cantidad</span><input data-r="q" inputmode="numeric" maxlength="4" value="${e(r.q)}"></label><label class="campo"><span>Vía</span><select data-r="v">${opc(VIAS,r.v,'')}</select></label></div>
 <div class="campo"><span id="t-hm">Horas que se marcan para el paciente</span><div class="op hm" role="group" aria-labelledby="t-hm">${[['m','Mañana'],['d','Mediodía'],['t','Tarde'],['n','Noche']].map(([k,n])=>`<label><input type="checkbox" data-hm="${k}"${r.hm.includes(k)?' checked':''}><i>${n}</i></label>`).join('')}</div></div>
 <label class="campo"><span>Advertencia <em>si hace falta</em></span><input data-r="w" maxlength="150" placeholder="Con comida. Vuelve si sale erupción." value="${e(r.w)}"></label>
 <div class="ficha" id="rx-a">${ayudaRx(r)}</div>${o.rx.length>1?`<button class="liga" type="button" data-qr="${i}">Quitar esta medicina</button>`:''}</li>`).join('');
 $('#mas-rx').hidden=o.rx.length>=8;const i=$('#rx-n');if(i)busca(i,'med',meds,x=>` class="so"><span>${e(x.n)}</span><small>${e(x.u)}</small>`,x=>{const r=o.rx[abierta];r.n=x.n;r.id=x.id;i.value=x.n;$('#rx-a').innerHTML=ayudaRx(r);luego();$('[data-r="c"]').focus()},'No está en las fichas de Prasy. Escríbela completa y sigue.')}
const meds=t=>MED.map(x=>[quita(x.n).startsWith(t)?0:quita(x.n+' '+(x.o||'')).split(/[\s,]+/).some(w=>w.startsWith(t))?1:-1,x]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]||a[1].n.localeCompare(b[1].n)).slice(0,12).map(x=>x[1]);
$('#rxs').addEventListener('input',ev=>{const i=ev.target,r=o.rx[abierta],k=i.dataset.r;if(i.dataset.hm){r.hm=$$('#rxs [data-hm]').filter(x=>x.checked).map(x=>x.dataset.hm).join('');return luego()}if(!k)return;
 r[k]=k==='q'||k==='t'?i.value.replace(/\D/g,''):i.value;if(r[k]!==i.value)i.value=r[k];const pone=(n,v)=>{r[n]=v;const x=$(`#rxs [data-r="${n}"]`);if(x)x.value=v};
 if(k==='q')r.mano=!!r.q;if(k==='f'){const v=VF.find(x=>x[0].test(r.f)||!r.f);pone('v',v?v[1]||'Oral':'Oral')}
 if(k==='h'){r.hm=HM[r.h]||'';$$('#rxs [data-hm]').forEach(x=>x.checked=r.hm.includes(x.dataset.hm))}
 if(!r.mano&&'fdht'.includes(k)){const t=SOL.test(r.f)?total(r):0;pone('q',t?''+t:'')}
 copia=null;$('#deshaz').hidden=true;$('#rx-a').innerHTML=ayudaRx(r);luego()});
$('#rxs').addEventListener('click',ev=>{const a=ev.target.closest('[data-ab]'),b=ev.target.closest('[data-qr]');if(a){abierta=+a.dataset.ab;recetas();$('#rx-n').focus()}else if(b){o.rx.splice(+b.dataset.qr,1);if(!o.rx.length)otra(false);abierta=Math.min(abierta,o.rx.length-1);recetas();pinta();$('#rx-n').focus()}});
$('#mas-rx').onclick=()=>otra();

/* 010: exámenes */
const XG=[...Lab.T.map(b=>[b.t,b.c.flat().filter(x=>x.id)]),...Lab.X.map(([,t,l])=>[t,l.map(([id,n])=>({id,n}))])];
const chx=(x,mas='')=>`<label><input type="checkbox" data-x="${x.id}"${o.ex.includes(x.id)?' checked':''}><i>${e(x.n)}${mas}</i></label>`;
const cerca=t=>Object.values(Lab.TODO).map(x=>{const b=quita(x.n+' '+(Lab.S[x.id]||''));return[quita(x.n).startsWith(t)?0:t.split(/\s+/).every(w=>b.split(/[^a-z0-9]+/).some(y=>y.startsWith(w)))?1:-1,x]}).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function examenes(){const t=quita($('#ex-q').value.trim()),c=$('#exs'),ab=new Set($$('#exs details[open]').map(d=>d.dataset.g));
 $('#packs').innerHTML=Lab.P.map(([n,l],i)=>`<label><input type="checkbox" data-pk="${i}"${l.split(' ').every(x=>o.ex.includes(x))?' checked':''}><i>${n}</i></label>`).join('');
 if(t.length>1){const l=cerca(t);c.innerHTML=`<div class="mc">${l.map(x=>chx(x,`<small>${e(x.g)}</small>`)).join('')}</div>`;$('#ex-n').textContent=l.length?'':'No está en la hoja 010A. Prueba con otra palabra.'}
 else{$('#ex-n').textContent='';c.innerHTML=XG.map(([g,l])=>{const n=l.filter(x=>o.ex.includes(x.id)).length;return`<details data-g="${e(g)}"${ab.has(g)?' open':''}><summary>${e(g)}<span>${n||''}</span></summary><div class="mc">${l.map(x=>chx(x)).join('')}</div></details>`}).join('')}
 elegidos()}
function elegidos(){const n=o.ex.length;$('#eleg').hidden=!n;$('#eleg-t').textContent=n===1?'Pides 1 examen':`Pides ${n} exámenes`;$('#eleg-l').innerHTML=o.ex.map(id=>`<button type="button" data-nx="${id}" aria-label="Quitar ${e(Lab.TODO[id].n)}">${e(Lab.TODO[id].n)}</button>`).join('');
 const p=o.ex.filter(id=>Lab.TODO[id].p),d=$('#ex-tx');if(d.dataset.l!==p.join()){d.dataset.l=p.join();d.innerHTML=p.map(id=>`<label class="campo"><span>${e(Lab.TODO[id].n)}: ${e(Lab.TODO[id].p.toLowerCase())}</span><input data-xt="${id}" maxlength="50" value="${e(o.xt[id]||'')}"></label>`).join('')}partes()}
const mueve=(id,si)=>{o.ex=o.ex.filter(x=>x!==id);if(si)o.ex.push(id);else delete o.xt[id]};
const foco=(s)=>{examenes();$(s)?.focus({preventScroll:true});copia=null;$('#deshaz').hidden=true;pinta()};
$('#ex-q').addEventListener('input',examenes);$('#ex-q').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();const x=$('#exs [data-x]');if(x&&$('#ex-q').value.trim().length>1){mueve(x.dataset.x,!x.checked);$('#ex-q').value='';foco('#ex-q')}}});
$('#exs').addEventListener('change',ev=>{const x=ev.target.dataset.x;if(x){mueve(x,ev.target.checked);foco(`#exs [data-x="${x}"]`)}});
$('#packs').addEventListener('change',ev=>{const i=ev.target.dataset.pk;if(i==null)return;const[,l,m]=Lab.P[i],si=ev.target.checked,otros=new Set(Lab.P.filter(([,z],j)=>j!=i&&z.split(' ').every(x=>o.ex.includes(x))).flatMap(p=>p[1].split(' ')));l.split(' ').forEach(x=>{if(si||!otros.has(x))mueve(x,si)});if(si&&m)for(const k in m)if(!o[k]){o[k]=m[k];pon(k)}foco(`#packs [data-pk="${i}"]`)});
$('#eleg-l').onclick=ev=>{const b=ev.target.closest('[data-nx]');if(b){const i=o.ex.indexOf(b.dataset.nx);mueve(b.dataset.nx,false);foco('#ex-q');($$('#eleg-l button')[Math.min(i,o.ex.length-1)]||$('#ex-q')).focus({preventScroll:true})}};

/* 024: modelos de consentimiento y dibujo */
$('#mods').innerHTML=Object.entries(Cons.M).map(([k,m])=>`<button type="button" data-m="${k}">${m[0]}</button>`).join('');
$('#mods').onclick=ev=>{const b=ev.target.closest('[data-m]');if(!b)return;const m=Cons.M[b.dataset.m],esc=Cons.K.some(k=>o[k].trim()&&!Object.values(Cons.M).some(x=>x.includes(o[k])));const c=esc?{...o}:null;Cons.K.forEach((k,i)=>{o[k]=m[i];pon(k)});partes();pinta();copia=c;$('#deshaz').hidden=!c};
$('#gra-f').onchange=ev=>{const a=ev.target.files[0];ev.target.value='';if(!a)return;const u=URL.createObjectURL(a),m=new Image;m.onload=()=>{const q=Math.min(1,1400/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=Math.round(m.width*q);c.height=Math.round(m.height*q);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);o.gra=c.toDataURL('image/jpeg',.86);pon('gra');partes();pinta()};m.onerror=()=>{URL.revokeObjectURL(u);$('#gra-p').textContent='No se pudo abrir. Usa una imagen JPG o PNG.'};m.src=u};

/* aviso: diagnóstico de notificación obligatoria */
function avisa(){const l=o.dx.map(x=>[x,PrasyNoti.cie(x.c)]).filter(x=>x[1]);$('#avi-n').innerHTML=l.map(([x,n])=>`<b>${e(n.n)} se notifica ${n.u==='I'?'en las primeras 24 horas':'cada lunes'}.</b> <a href="../notificar/#cie=${x.c}" target="_blank" rel="noopener">Ver cómo y llenar el EPI 1</a>`).join('<br>')}

/* listas que se cargan cuando hacen falta */
const quita=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cargas={};let CIE=[],CEN=[];
const guion=u=>new Promise((s,n)=>{const g=D.createElement('script');g.src=u;g.onload=s;g.onerror=()=>{g.remove();n()};D.head.append(g)});
const TIPO=['','CS-A','CS-B','CS-C','PS','HB','HG','HE','HES','CE',''],TX2=['Centro de salud','Centro de salud tipo A','Centro de salud tipo B','Centro de salud tipo C','Puesto de salud','Hospital básico','Hospital general','Hospital especializado','Hospital de especialidades','Centro especializado','Unidad anidada'];
function carga(q){return cargas[q]??=(q==='med'?guion('../medicamentos/datos.js').then(()=>{MED=PrasyMedicamentos.filter(x=>!x.ir)}):q==='cie'?guion('cie10.js?v=20261227a').then(()=>{const l=CIE10_TXT.split('\n').map(x=>x.split('|')).filter(x=>x.length===2&&/^[A-Z]\d\d/.test(x[0])),sub=new Set(l.filter(x=>x[0].length>3).map(x=>x[0].slice(0,3)));
  CIE=l.filter(x=>x[0].length>3||!sub.has(x[0])).map(([c,n])=>({c:c.length===3?c+'X':c,n,b:quita(n)}));globalThis.CIE10_TXT=''}):guion('../../mapa/centros.js').then(()=>{CEN=CENTROS.map(r=>({cu:r[0],n:r[1],p:r[2],c:r[3],q:r[4],t:r[5],b:quita(`${r[0]} ${r[1]} ${TX2[r[5]]||''} ${r[3]} ${r[2]}`)}))})).catch(()=>{delete cargas[q];throw 0})}
/* campo con sugerencias: teclado, clic y lector de pantalla */
function busca(inp,ds,halla,fila,elige,nada='Sin resultados. Prueba con otra palabra.'){const ul=inp.parentNode.querySelector('.sale');let l=[],i=-1,id=0;ul.id='s-'+inp.id;ul.setAttribute('role','listbox');Object.entries({role:'combobox','aria-expanded':'false','aria-controls':ul.id,'aria-autocomplete':'list'}).forEach(([k,v])=>inp.setAttribute(k,v));
 const cierra=()=>{ul.hidden=true;i=-1;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant')};
 const senala=n=>{i=n;[...ul.children].forEach((x,j)=>{x.setAttribute('aria-selected',j===n);if(j===n){x.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',x.id)}})};
 const mira=async()=>{const t=quita(inp.value.trim()),m=++id;if(t.length<2)return cierra();try{await carga(ds)}catch{if(m===id){ul.innerHTML='<li class="no so">No se pudo cargar la lista. Revisa tu conexión.</li>';ul.hidden=false}return}if(m!==id)return;
  l=halla(t);ul.innerHTML=l.length?l.map((x,j)=>`<li role="option" id="${ul.id}-${j}" data-i="${j}" aria-selected="false"${fila(x)}</li>`).join(''):`<li class="no so">${nada}</li>`;ul.hidden=false;ul.scrollTop=0;i=-1;inp.setAttribute('aria-expanded','true')};
 inp.addEventListener('input',mira);
 inp.addEventListener('keydown',ev=>{if(ul.hidden)return;if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();if(l.length)senala((i+(ev.key==='ArrowDown'?1:i<0?0:-1)+l.length)%l.length)}else if(ev.key==='Enter'){ev.preventDefault();if(l.length)toma(Math.max(i,0))}else if(ev.key==='Escape'){ev.stopPropagation();cierra()}});
 const toma=j=>{const x=l[j];id++;cierra();if(x)elige(x)};
 ul.addEventListener('pointerdown',ev=>ev.preventDefault());ul.addEventListener('click',ev=>{const x=ev.target.closest('[data-i]');if(x)toma(+x.dataset.i)});inp.addEventListener('blur',()=>{id++;cierra()})}
const puntos=(b,t,w)=>w.every(x=>b.includes(x))?(b===t?0:b.startsWith(t)?1:b.includes(' '+t)?2:3)*1000+b.length:-1;
const IGUAL=[[/\bpresion alta\b/,'hipertension'],[/\bazucar alta\b/,'diabetes'],[/\bgripe\b|\bresfriado\b/,'rinofaringitis'],[/\bpresion arterial\b/,'hipertension'],[/\bdolor de cabeza\b/,'cefalea'],[/\bdiarrea\b/,'gastroenteritis'],[/\banemia\b/,'anemia'],[/\bitu\b|infeccion urinaria/,'vias urinarias'],[/\bepoc\b/,'pulmonar obstructiva cronica'],[/\biam\b/,'infarto agudo del miocardio']];
/* lo que más se ve en un centro de salud sale primero */
const COMUN=new Set('I10X E119 E117 E780 E782 E785 E669 E039 J00X J029 J039 J069 J209 J189 J459 J304 A09X N390 N760 N771 N939 N946 K297 K30X K219 K359 K37X K590 K800 K802 R104 R103 R101 R509 R51X R074 M545 M255 M796 L309 L209 L010 B86X B369 B829 B82X D509 D649 G439 H109 H669 H526 F329 F411 F419 O200 O234 O149 O13X O800 Z340 Z348 Z359 Z001 Z000 Z300 Z309 Z390 Z392 T149 S019 S610 S934 I219 I209 I500 I639 A970 A971 A972 A979 B349 E43X E440 E441 R620 R628 P599 Q211 N40X N209 N200 N23X K409 K429 I839 J449 M179 M069 G409'.split(' '));
const cie=t=>{const cod=t.replace(/[.\s]/g,'').toUpperCase();if(/^[A-Z]\d/.test(cod))return CIE.filter(x=>x.c.startsWith(cod)||x.c.startsWith(cod.slice(0,3))&&x.c===cod.slice(0,3)+'X').slice(0,40);for(const[a,b]of IGUAL)t=t.replace(a,b);const w=t.split(/\s+/);return CIE.map(x=>{const n=puntos(x.b,t,w);return[n>=0&&COMUN.has(x.c)?n/1e4:n,x]}).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1])};
busca($('#cie'),'cie',cie,x=>`><b>${x.c}</b><span>${e(x.n)}</span>`,x=>{const i=$('#cie');i.value='';if(o.dx.some(y=>y.c===x.c)||o.dx.length>=tope())return;o.dx.push({c:x.c,n:x.n,t:'P'});dxs();pinta()});
const centros=t=>{const w=t.split(/\s+/);return CEN.map(x=>[puntos(x.b,t,w),x]).filter(x=>x[0]>=0).sort((a,b)=>(quita(b[1].n).startsWith(t)-quita(a[1].n).startsWith(t))||a[1].n.length-b[1].n.length).slice(0,30).map(x=>x[1])};
const nombre=x=>/hospital|centro|puesto|unidad/i.test(x.n)?x.n:x.t===4?'Puesto de Salud '+x.n:x.t<4?'Centro de Salud '+x.n:x.t<9?(TX2[x.t]+' '+x.n):x.n;
const filaC=x=>` class="so"><span>${e(nombre(x))}</span><small>${e([TX2[x.t],x.c,x.p].filter(Boolean).join(', '))}</small>`;
busca($('#cn'),'centros',centros,filaC,x=>{o.cn=nombre(x);o.cu=x.cu;o.ct=TIPO[x.t]||'';o.ci='MSP';o.pv=x.p;lugar=[x.p,x.c,x.q];['cn','cu','ct','ci','pv'].forEach(pon);guarda();partes();pinta()});
busca($('#dn'),'centros',centros,filaC,x=>{o.dn=nombre(x);o.di='MSP';pon('dn');pon('di');pinta()});

const NDX={rx:['En la receta sale solo el código.','En la receta salen los códigos de los dos primeros.'],'010':['En el pedido salen hasta dos.','En el pedido salen los dos primeros.'],'024':['Pon el diagnóstico por el que se hace.','En el consentimiento sale el primero.']};
function dxs(){avisa();const c=$('#dxs');c.classList.toggle('solo',!!NDX[f]);c.innerHTML=o.dx.length?o.dx.map((x,i)=>`<li><span><b>${x.c}</b> ${e(x.n)}</span><div class="op" role="group" aria-label="Tipo de diagnóstico"><label><input type="radio" name="d${i}" value="P" data-i="${i}"${x.t==='P'?' checked':''}><i>Presuntivo</i></label><label><input type="radio" name="d${i}" value="D" data-i="${i}"${x.t==='D'?' checked':''}><i>Definitivo</i></label></div><button class="q" type="button" data-q="${i}" aria-label="Quitar ${e(x.n)}"></button></li>`).join('')+(o.dx.length>tope()?`<li class="va">${NDX[f]?.[1]||'En el 053 salen los cuatro primeros.'}</li>`:''):`<li class="va">${NDX[f]?.[0]||'Pon primero el diagnóstico por el que lo envías.'}</li>`;$('#cie').disabled=o.dx.length>=tope()}
$('#dxs').onchange=ev=>{const i=ev.target.dataset.i;if(i!=null){o.dx[i].t=ev.target.value;pinta()}};$('#dxs').onclick=ev=>{const b=ev.target.closest('[data-q]');if(b){o.dx.splice(+b.dataset.q,1);dxs();pinta();$('#cie').focus()}};

/* cambiar de formulario, borrar y salir */
function elige(k){f=k;PASOS=k==='rx'||k==='010'?TODOS.filter(x=>x[0]!=='cuadro'):TODOS;if(PASOS.length<5&&paso==='cuadro')paso='pide';$$('.cual button').forEach(b=>{const si=b.dataset.f===k,c=b.parentNode;b.setAttribute('aria-pressed',si);if(si)c.scrollLeft=b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2});$$('[data-de]').forEach(x=>x.hidden=!x.dataset.de.split(' ').includes(k));pestanas();va(paso);dxs();partes();if(k==='010')examenes();try{history.replaceState(null,'','#'+k)}catch{}pinta()}
$('.cual').onclick=ev=>{const b=ev.target.closest('button');if(b)elige(b.dataset.f)};
const sucio=()=>['ap1','no1','hc','resumen','hallazgos','motx','cno','cx'].some(k=>o[k].trim())||o.ex.length>0||o.rx.some(r=>r.n.trim());
$('#borra').onclick=()=>{const c=sucio()?{...o,dx:o.dx.map(x=>({...x})),rx:o.rx.map(x=>({...x})),xt:{...o.xt}}:null;o={...o,...nuevo()};abierta=0;$('#ex-q').value='';todo();va('paciente',true);pinta();copia=c;$('#deshaz').hidden=!c};
$('#deshaz').onclick=()=>{if(copia)o=copia;copia=null;$('#deshaz').hidden=true;todo();if(f==='rx'&&paso==='pide')recetas();pinta()};
addEventListener('beforeunload',ev=>{if(sucio())ev.preventDefault()});
addEventListener('beforeprint',pinta);
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(Hojas[h]&&FAL[h])elige(h)});
todo();const h0=location.hash.slice(1);elige(FAL[h0]?h0:'053');
})();
