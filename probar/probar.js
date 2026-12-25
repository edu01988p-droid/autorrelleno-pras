/* Prasy · probar sin instalar. Los textos los escribe motor.js, que es el analizador de la extensión. Aquí no se guarda ni se envía nada */
(()=>{
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],M=window.PrasyDemo,quieto=D.documentElement.classList.contains('quieto'),PC=matchMedia('(min-width:1000px)'),esp=ms=>new Promise(r=>setTimeout(r,ms));
const h=(t,a={},...k)=>{const e=D.createElement(t);for(const[n,v]of Object.entries(a)){if(v==null||v===false)continue;if(n==='class')e.className=v;else if(n.startsWith('on'))e[n]=v;else e.setAttribute(n,v===true?'':v)}e.append(...k.filter(x=>x!=null));return e};
const num=n=>n==null||n===''?'':String(n).replace('.',','),FIG=k=>`img/${k}.webp`;

/* ---------- pacientes inventados ---------- */
const P={
 bebe:{n:'Bebé',d:'8 meses',t:'rino',p:{meses:8,anios:0,sexo:'f',peso:7.8,talla:68.5,temp:37.8,fc:128,fr:38,sat:96},
  q:[['Fiebre de 39',{temp:39}],['Respira 56 por minuto',{fr:56}],['Pesa 5,9 kg',{peso:5.9}],['Es niño',{sexo:'m'}]]},
 nino:{n:'Niño',d:'4 años',t:'diarrea',p:{meses:51,anios:4,sexo:'m',peso:16.6,talla:104,temp:36.8,fc:96,fr:24,sat:97},
  q:[['Fiebre de 38,8',{temp:38.8}],['Mide 94 cm',{talla:94}],['Es niña',{sexo:'f'}]]},
 joven:{n:'Adolescente',d:'15 años',t:'control',p:{meses:184,anios:15,sexo:'f',peso:52,talla:158,temp:36.6,pas:108,pad:68,fc:76,fr:18,sat:97},
  q:[['Pesa 78 kg',{peso:78}],['Es hombre',{sexo:'m'}],['Fiebre de 38,5',{temp:38.5}]]},
 gestante:{n:'Embarazada',d:'22 semanas',t:'control',p:{meses:316,anios:26,sexo:'f',embarazada:true,sg:22,sd:3,peso:63.5,talla:156,temp:36.7,pas:110,pad:68,fc:84,fr:18,sat:97},
  q:[['Tiene 34 semanas',{sg:34,sd:0,peso:69}],['Presión 150/95',{pas:150,pad:95}],['Fiebre de 38,6',{temp:38.6}]]},
 adulto:{n:'Adulto',d:'34 años',t:'dengue',p:{meses:412,anios:34,sexo:'m',peso:72,talla:168,temp:38.6,pas:118,pad:74,fc:96,fr:20,sat:96,pab:88},
  q:[['Es mujer',{sexo:'f'},'q'],['Embarazada de 20 semanas',{sexo:'f',embarazada:true,sg:20,sd:0},'q'],['Tiene 6 años',{meses:76,anios:6,sexo:'m',embarazada:false,peso:20.5,talla:116,pas:98,pad:60,fc:110,fr:24,pab:null},'q'],['Ya no tiene fiebre',{temp:36.8}]]},
 mayor:{n:'Adulta mayor',d:'71 años',t:'hta',p:{meses:856,anios:71,sexo:'f',peso:66,talla:149,temp:36.4,pas:158,pad:92,fc:78,fr:18,sat:95,pab:94},
  q:[['Presión 124/76',{pas:124,pad:76}],['Fiebre de 38,4',{temp:38.4}],['Es hombre',{sexo:'m'}]]}};
const cara=p=>{const m=p.meses,f=p.sexo==='f';return m<24?'bebe':m<144?(f?'nina':'nino'):p.embarazada?'gestante':m<240?(f?'joven':'muchacho'):m<780?(f?'mujer':p.temp>=38?'adulto':'hombre'):f?'mayor':'abuelo'};
const edad=p=>M.edad(p).toLowerCase(),sem=p=>`${p.sg} semanas${p.sd?` y ${p.sd} ${p.sd===1?'día':'días'}`:''}`;
const quien=p=>`${p.meses<144?(p.sexo==='f'?'Niña':'Niño'):p.sexo==='f'?'Mujer':'Hombre'} de ${edad(p)}${p.embarazada?`, embarazo de ${sem(p)}`:''}`;

/* ---------- plantillas del panel: [clave, nombre, archivo, edad mínima en meses, sirve en embarazo] ---------- */
const PL=[['control','Control completo','',0,1],['rino','Rinofaringitis aguda','morbilidad-rinofaringitis-rinofaringitis-aguda-*',0,1],['diarrea','Diarrea aguda','morbilidad-diarrea-aguda-diarrea-aguda-sin-deshidratacion-*',0,1],['dengue','Dengue sin signos de alarma','morbilidad-dengue-dengue-sin-signos-de-alarma-*',0,1],['faringo','Faringoamigdalitis','morbilidad-faringoamigdalitis-faringoamigdalitis-aguda-*',36,0],['escabiosis','Escabiosis','morbilidad-escabiosis-escabiosis-*',0,0],['lumbalgia','Lumbalgia','morbilidad-lumbalgia-lumbalgia-aguda',216,0],['ivu','Infección urinaria','morbilidad-infeccion-de-vias-urinarias-ivu-no-complicada-adulto',216,0],['cefalea','Cefalea tensional','morbilidad-cefalea-cefalea-tensional-adulto',216,0],['hta','Control de hipertensión','cronicos-control-de-hipertension-arterial',360,0],['dm2','Control de diabetes tipo 2','cronicos-control-de-diabetes-mellitus-tipo-2',360,0]];
const lista=(p,pr)=>PL.filter(x=>p.meses>=x[3]&&(!p.embarazada||x[4])).sort((a,b)=>(b[0]===pr)-(a[0]===pr));
const archivo=(k,p)=>k==='control'?(M.control(p)||{}).id:PL.find(x=>x[0]===k)[2].replace('*',p.meses<216?'nino':'adulto');
let masCtl=null;const trae=async id=>{if(M.tiene(id))return;masCtl=masCtl||new Promise((ok,no)=>{const s=h('script',{src:'controles.js?v=20261225a'});s.onload=ok;s.onerror=()=>{masCtl=null;no()};D.head.append(s)});await masCtl};

const CIE={A09X:'Diarrea y gastroenteritis de presunto origen infeccioso',A970:'Dengue sin signos de alarma',B86X:'Escabiosis',E119:'Diabetes mellitus no insulinodependiente, sin mención de complicación',E43X:'Desnutrición proteicocalórica severa, no especificada',E440:'Desnutrición proteicocalórica moderada',E46X:'Desnutrición proteicocalórica, no especificada',E669:'Obesidad, no especificada',G442:'Cefalea debida a tensión',I10X:'Hipertensión esencial (primaria)',J00X:'Rinofaringitis aguda',J039:'Amigdalitis aguda, no especificada',M545:'Lumbago no especificado',N390:'Infección de vías urinarias, sitio no especificado',R509:'Fiebre, no especificada',Z000:'Examen médico general',Z001:'Control de salud de rutina del niño',Z002:'Examen durante el período de crecimiento rápido en la infancia',Z003:'Examen del estado de desarrollo del adolescente',Z017:'Examen de laboratorio',Z113:'Examen de pesquisa especial para infecciones de transmisión predominantemente sexual',Z114:'Examen de pesquisa especial para el virus de la inmunodeficiencia humana (VIH)',Z131:'Examen de pesquisa especial para diabetes mellitus',Z300:'Consejo y asesoramiento general sobre la anticoncepción',Z348:'Supervisión de otros embarazos normales',Z363:'Pesquisa prenatal de malformaciones usando ultrasonido y otros métodos físicos',Z713:'Consulta para instrucción y vigilancia de la dieta'};
const ZONA={cabeza:'Cabeza',cuello:'Cuello',torax:'Tórax',abdomen:'Abdomen',pelvis:'Pelvis',extremidades_in:'Extremidades inferiores',extremidades_sup:'Extremidades superiores',columna_vetebral:'Columna vertebral','EXAMEN GENERAL':'Examen general','EXAMEN NEUROLÓGICO':'Examen neurológico'};

/* ---------- de los pasos de la plantilla a los campos que se ven ---------- */
const lee=t=>{const o={tipo:'',lugar:'',motivo:'',ea:'',rev:false,ex:{},dx:[],ind:'',evo:'',n:0};let z='',d=null;
 for(const s of t.steps){const f=s.fieldId,v=s.valueText;if(s.type==='field'&&(v||s.value)||f==='revision_sin_patologia')o.n++;
  if(f==='tipoatencion')o.tipo=v;else if(f==='lugaratencion')o.lugar=v;else if(f==='motivo')o.motivo=v;else if(f==='enfermedad_actual')o.ea=v;else if(f==='revision_sin_patologia')o.rev=true;
  else if(f==='tipo_examen_fisico')z=v;else if(ZONA[f])z=f;else if(f==='texto_examen_fisico')o.ex[z]={t:v,ok:false};else if(f==='check_examen_fisico_sinpatologia'){if(o.ex[z])o.ex[z].ok=true}
  else if(f==='cie_codigo_texto'&&v)o.dx.push(d={c:v,auto:!!s._auto,con:'',cro:''});else if(f==='diagnostico_condicion')d.con=v;else if(f==='diagnostico_cronologia')d.cro=v;
  else if(f==='indicaciones_no_farmacologicas_texto')o.ind=v;else if(f==='evolucion_texto')o.evo=v}
 return o};

/* palabras de b que no estaban en a: devuelve tramos [inicio, fin] */
const pal=t=>{const L=[],r=/\S+/g;let m;while(m=r.exec(t))L.push([m.index,m.index+m[0].length,m[0].replace(/[.,;:()]+$/,'').replace(/^\(/,'')]);return L};
const dif=(a,b)=>{if(a===b)return[];const A=pal(a||''),B=pal(b||''),n=A.length,m=B.length,w=m+1,T=new Uint16Array((n+1)*w);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i*w+j]=A[i][2]===B[j][2]?T[(i+1)*w+j+1]+1:Math.max(T[(i+1)*w+j],T[i*w+j+1]);
 const R=[];let i=0,j=0;while(j<m){if(i<n&&A[i][2]===B[j][2]){i++;j++;continue}if(i<n&&T[(i+1)*w+j]>=T[i*w+j+1]){i++;continue}const u=R[R.length-1];if(u&&u[2]===j-1){u[1]=B[j][1];u[2]=j;u[3]++}else R.push([B[j][0],B[j][1],j,1]);j++}
 return R.map(([x,y,,k])=>{while(y>x&&/[.,;:]/.test(b[y-1]))y--;const s=b.slice(x,y);if(s[0]==='('&&!s.includes(')'))x++;else if(s.endsWith(')')&&!s.includes('('))y--;return[x,y,k]})};
/* de un tramo largo se marcan solo los datos: números y cómo los clasificó */
const DATO=/(?!\d\.\s)[-−]?\d+(?:[.,/]\d+)*(?:\s?(?:°C|%|KG|CM|LPM|RPM)(?![A-ZÁÉÍÓÚÑ]))?|(?:CON )?FEBR[IÍ][A-ZÁÉÍÓÚÑ]*|AFEBRIL|(?:NORMO|HIPER|HIPO)TENS[OA]|TAQUIC[A-ZÁÉÍÓÚÑ]*|TAQUIPN[A-ZÁÉÍÓÚÑ]*|\([A-ZÁÉÍÓÚÑ ]{4,44}\)/g;
const LLEVA={temp:/TEMPERATURA (?:DE )?([\d,]+)/,pa:/PRESIÓN ARTERIAL (?:DE )?(\d+\/\d+)/,fc:/FRECUENCIA CARDÍACA (?:DE )?(\d+)/,fr:/FRECUENCIA RESPIRATORIA (?:DE )?(\d+)/,sat:/SATURACIÓN DE OXÍGENO (?:DE )?(\d+)/,peso:/PESO (?:DE )?([\d,]+)/,talla:/TALLA (?:DE )?([\d,]+)/};
const tramos=(b,a)=>{const R=[];for(const[x,y,k]of dif(a,b)){if(k<=7){R.push([x,y]);continue}const t=b.slice(x,y);let m;DATO.lastIndex=0;while(m=DATO.exec(t))R.push([x+m.index,x+m.index+m[0].length]);const n=/NUTRICIONAL: ([^.]+)/.exec(t);if(n)R.push([x+n.index+13,x+n.index+n[0].length])}return R.sort((p,q)=>p[0]-q[0]).filter((r,i,L)=>!i||r[0]>=L[i-1][1])};
const pinta=(t,a,antes,lleva)=>{const f=D.createDocumentFragment(),nue=antes==null?[]:dif(antes,t),toca=(x,y)=>nue.some(n=>n[0]<y&&n[1]>x);let R=tramos(t,a);
 for(const[x,y,k]of nue)if(k<=7&&!R.some(r=>r[0]<y&&r[1]>x))R.push([x,y]);R.sort((p,q)=>p[0]-q[0]);
 const de={};if(lleva)for(const k in LLEVA){const m=LLEVA[k].exec(t);if(m)de[m.index+m[0].length-m[1].length]=k}
 let i=0;for(const[x,y]of R){f.append(t.slice(i,x),h('mark',{class:toca(x,y)?'nue':null,'data-s':de[x]},t.slice(x,y)));i=y}f.append(t.slice(i));return{f,n:R.length,nue:nue.length}};

/* ---------- formulario ---------- */
const form=$('#form'),SEC=[['mot','Motivo de consulta','Motivo'],['org','Órganos y sistemas','Órganos'],['fis','Examen físico','Examen físico'],['dx','Diagnóstico','Diagnóstico'],['ind','Indicaciones','Indicaciones'],['evo','Evolución','Evolución']];
let IT=[];
const vacio=()=>{IT=[];const c=(t,...k)=>h('div',{class:'c'},h('b',{},t),h('p',{},h('span',{})));
 form.replaceChildren(...SEC.map(([k,t])=>h('section',{class:'sec',id:'s-'+k},h('h2',{},t),...(k==='mot'?[h('div',{class:'par'},c('Tipo de atención'),c('Lugar de atención')),c('Motivo'),c('Enfermedad actual')]:k==='org'?[c('Revisión actual')]:k==='fis'?Object.values(ZONA).map(z=>c(z)):k==='dx'?[c('Código y nombre'),h('div',{class:'par'},c('Condición'),c('Cronología'))]:[c(k==='ind'?'Indicaciones no farmacológicas':'Evolución')]))));form.scrollTop=0;marcaTab()};
const POR=(c,p,gen)=>{if(c==='R509')return`por la temperatura de ${num(p.temp)}\u00a0°C`;const n=/NUTRICIONAL: ([^.]+)/.exec(gen)||/\((OBESIDAD[^)]*|DESNUTRICIÓN[^)]*)\)/.exec(gen);const q=n?n[1].toLowerCase().split(/, (?![^(]*\))/):[],u=q.filter(x=>(c[1]==='4'?/desnutri|talla baja|bajo peso/:/obesidad/).test(x));return n?`por el peso y la talla: ${(u.length?u:q).join(', ')}`:'por los datos del paciente'};
/* antes = campos de la versión anterior (cuando se cambia algo del paciente) */
const arma=(o,b,antes,p)=>{IT=[];let adap=0;const cam=[];const gen=(o.ex['EXAMEN GENERAL']||{}).t||'';
 const c=(t,v,a,x,n=1,ok,gral)=>{const r=pinta(v,a,antes?x||'':null,gral),e=h('div',{class:'c'},h('b',{},t,ok?h('em',{},'Sin patología'):null),h('p',{},h('span',{},r.f)));if(r.n)adap++;if(antes&&r.nue)cam.push([t,e]);IT.push({e,n:n+(ok?1:0),l:v.length,gral});return e};
 const A=antes||{ex:{},dx:[]},S={};
 S.mot=[h('div',{class:'par'},c('Tipo de atención',o.tipo,b.tipo,A.tipo),c('Lugar de atención',o.lugar,b.lugar,A.lugar)),c('Motivo',o.motivo,b.motivo,A.motivo),c('Enfermedad actual',o.ea,b.ea,A.ea)];
 S.org=[c('Revisión actual','Sin patología','Sin patología','Sin patología')];
 S.fis=Object.keys(ZONA).filter(z=>o.ex[z]).map(z=>c(ZONA[z],o.ex[z].t,(b.ex[z]||{t:''}).t,(A.ex[z]||{t:''}).t,1,o.ex[z].ok,z==='EXAMEN GENERAL'));
 S.dx=o.dx.map(d=>{const nue=antes&&!A.dx.some(x=>x.c===d.c),e=h('div',{class:'dx'},h('div',{},h('b',{},d.c+'. '+(CIE[d.c]||'')),h('p',{},`${d.con}. ${d.cro}`),d.auto?h('p',{class:'por'},h('mark',{class:nue?'nue':null},'Prasy lo agregó '+POR(d.c,p,gen))):null));if(d.auto)adap++;if(nue)cam.unshift(['Diagnóstico',e]);IT.push({e,n:3,l:60});return e});
 if(antes&&A.dx.some(x=>!o.dx.some(d=>d.c===x.c)))cam.unshift(['Diagnóstico',S.dx[0]]);
 S.ind=[c('Indicaciones no farmacológicas',o.ind,b.ind,A.ind)];
 S.evo=[c('Evolución',o.evo,b.evo,A.evo)];
 form.replaceChildren(...SEC.map(([k,t])=>h('section',{class:'sec',id:'s-'+k},h('h2',{},t),...S[k])),h('p',{class:'pie-f'},'La medicación no se llena sola: la decides tú.'));
 return{adap,cam}};

/* pestañas: dicen en qué parte vas */
const tabs=$('#tabs');tabs.append(...SEC.map(([k,,t])=>h('a',{href:'#s-'+k,onclick:e=>{e.preventDefault();usr=true;lleva($('#s-'+k),12)}},t)));
const marcaTab=()=>{const T=[...tabs.children],y=form.scrollTop+form.clientHeight*.3,fin=form.scrollTop+form.clientHeight>=form.scrollHeight-4&&form.scrollTop>8;let i=0;$$('.sec').forEach((s,k)=>{if(s.offsetTop<=y)i=k});if(fin)i=T.length-1;T.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
form.addEventListener('scroll',marcaTab,{passive:true});

/* ---------- el desplazamiento acompaña a lo que se llena; si la persona se mueve, manda ella ---------- */
let usr=false,meta=null,ult=0;
const Y=()=>PC.matches?form.scrollTop:scrollY,ponY=y=>PC.matches?form.scrollTop=y:scrollTo(0,y);
const zona=()=>{if(PC.matches){const r=form.getBoundingClientRect();return[r.top,r.bottom]}return[$('#signos').offsetHeight+$('#nav').offsetHeight,innerHeight-$('#panel').offsetHeight]};
const paso=t=>{if(meta==null)return;const d=Math.max(0,Math.min(50,t-ult));ult=Math.max(ult,t);if(!d){requestAnimationFrame(paso);return}const y=Y(),f=meta-y;if(Math.abs(f)<1){ponY(meta);meta=null;return}const s=f*(1-Math.exp(-d/115));ponY(y+(Math.abs(s)<1?Math.sign(f):s));if(Math.abs(Y()-y)<.2){meta=null;return}requestAnimationFrame(paso)};
const va=y=>{const tope=PC.matches?form.scrollHeight-form.clientHeight:D.documentElement.scrollHeight-innerHeight;y=Math.round(Math.max(0,Math.min(tope,y)));if(quieto){meta=null;ponY(y);return}const ya=meta!=null;meta=y;if(!ya){ult=performance.now();requestAnimationFrame(paso)}};
const lleva=(e,aire)=>{const[a,b]=zona(),r=e.getBoundingClientRect();if(aire==null){if(r.top>=a+8&&r.bottom<=b-16)return;aire=Math.max(12,Math.min((b-a)*.24,b-a-r.height-20))}va(Y()+r.top-a-aire)};
for(const ev of['wheel','touchmove'])addEventListener(ev,()=>{usr=true;meta=null},{passive:true});
addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End)/.test(e.key)){usr=true;meta=null}});
const arriba=()=>PC.matches?va(0):va(scrollY+$('#pras').getBoundingClientRect().top-$('#nav').offsetHeight);

/* ---------- signos: siempre a la vista y se pueden cambiar ---------- */
const SG=[['temp','T °C',34,43],['pa','PA'],['fc','FC',30,250],['fr','FR',8,120],['sat','SatO₂ %',50,100],['peso','Peso kg',.6,250],['talla','Talla cm',30,220]],LIM={temp:[34,43],pas:[50,260],pad:[30,160],fc:[30,250],fr:[8,120],sat:[50,100],peso:[.6,250],talla:[30,220]},DICE={temp:'temperatura',pas:'presión sistólica',pad:'presión diastólica',fc:'frecuencia cardíaca',fr:'frecuencia respiratoria',sat:'saturación',peso:'peso',talla:'talla'},IN={};
const campo=(k,l)=>IN[k]=h('input',{type:'text',inputmode:k==='temp'||k==='peso'||k==='talla'?'decimal':'numeric',maxlength:5,'aria-label':l,placeholder:'–',onfocus:e=>e.target.select(),oninput:()=>editado(k)});
$('#signos').append(...SG.map(([k,t])=>h('label',{class:'sg'+(k==='pa'?' pa':''),'data-s':k},h('span',{'aria-hidden':'true'},t),h('div',{},...(k==='pa'?[campo('pas','Presión sistólica'),h('em',{},'/'),campo('pad','Presión diastólica')]:[campo(k,{temp:'Temperatura en grados',fc:'Frecuencia cardíaca',fr:'Frecuencia respiratoria',sat:'Saturación de oxígeno',peso:'Peso en kilogramos',talla:'Talla en centímetros'}[k])])))));
$('#signos').onsubmit=e=>e.preventDefault();
const caja=k=>IN[k].closest('.sg');
const ponSignos=(p,avisa)=>{for(const k in IN){const v=num(p[k]);if(IN[k].value===v||D.activeElement===IN[k])continue;IN[k].value=v;if(avisa){const c=caja(k);c.classList.add('cam');setTimeout(()=>c.classList.remove('cam'),1600)}}$$('.sg.mal').forEach(c=>{c.classList.remove('mal');c.firstChild.textContent=SG.find(x=>x[0]===c.dataset.s)[1]})};
let esperaEd=0;const editado=k=>{clearTimeout(esperaEd);esperaEd=setTimeout(()=>{const t=IN[k].value.trim().replace(',','.'),v=t===''?null:+t,mal=v!=null&&!(v>=LIM[k][0]&&v<=LIM[k][1]);{const c=caja(k);c.classList.toggle('mal',mal);c.firstChild.textContent=mal?`${num(LIM[k][0])} a ${LIM[k][1]}`:SG.find(x=>x[0]===c.dataset.s)[1]}IN[k].setAttribute('aria-invalid',mal);
  if(mal){$('#voz').textContent=`Revisa la ${DICE[k]}`.replace('la peso','el peso');return}E.man[k]=v;cabeza();if(E.hecho)rehace()},420)};

/* ---------- estado ---------- */
const E={k:'',b:null,q:new Set(),man:{},sel:'',o:null,nom:'',hecho:false,tok:0};
const pac=()=>Object.assign({embarazada:false,sg:0,sd:0,signosCargados:true},E.b.p,...[...E.q].map(i=>E.b.q[i][1]),E.man);
const cabeza=()=>{const p=pac(),c=FIG(cara(p)),i=$('#cara');$('#quien').textContent=quien(p);if(!i.src.endsWith(c)){i.src=c;i.classList.remove('cam');void i.offsetWidth;i.classList.add('cam')}};
const modo=m=>{$('#aElige').hidden=m!=='elige';$('#prog').hidden=m!=='prog';$('#res').hidden=m!=='res';$('#otra').hidden=m!=='res';$('#panel').dataset.m=m;$('#res').classList.remove('todo');mas.textContent='Ver qué adaptó';if(m==='elige')$('#aSub').textContent='Elige la plantilla'};
const pintaLista=()=>{const p=pac(),L=lista(p,E.b.t),ct=M.control(p);E.sel=L[0][0];const op=h('div',{class:'op'},...L.map(([k,n],i)=>h('label',{},h('input',{type:'radio',name:'pl',value:k,checked:!i,onchange:()=>E.sel=k}),h('span',{},n,h('small',{},k==='control'?`El que toca: ${ct.quien.charAt(0).toLowerCase()+ct.quien.slice(1)}`:k==='hta'||k==='dm2'?'Con los signos de hoy':p.meses<216?'Versión de niño':'Versión de adulto')))));$('#lista').querySelector('.op')?.remove();$('#lista').append(op)};
const elige=(k,b)=>{E.tok++;E.k=k;E.b=b;E.q.clear();E.man={};E.hecho=false;E.o=null;meta=null;vacio();const p=pac();for(const i in IN)IN[i].blur();ponSignos(p,false);cabeza();pintaLista();modo('elige');$('#aplica').disabled=false};
const reinicia=()=>{E.tok++;E.hecho=false;E.o=null;E.q.clear();E.man={};vacio();ponSignos(pac(),false);cabeza();pintaLista();modo('elige');if(!usr||PC.matches)arriba()};

/* los signos viajan de la tira al examen general */
const vuela=async(e,t)=>{const M_=[...e.querySelectorAll('mark[data-s]')];M_.forEach(m=>m.classList.add('vuela'));await esp(60);
 await Promise.all(M_.map((m,i)=>{const s=$(`.sg[data-s="${m.dataset.s}"]>div`).getBoundingClientRect(),d=m.getBoundingClientRect(),x0=Math.max(6,Math.min(innerWidth-50,s.left+s.width/2-18)),c=h('span',{class:'dato','aria-hidden':'true'},m.textContent);D.body.append(c);
  const w=c.offsetWidth,hh=c.offsetHeight,A=[x0,s.top+(s.height-hh)/2],B=[d.left+(d.width-w)/2,d.top+(d.height-hh)/2],mx=(A[0]+B[0])/2,my=Math.min(A[1],B[1])+(Math.abs(B[1]-A[1])*.32),T=([x,y],s=1)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s})`;
  return c.animate([{transform:T(A,.8),opacity:0},{transform:T(A,1.12),opacity:1,offset:.14,easing:'cubic-bezier(.5,0,.4,1)'},{transform:T([mx,my],1.06),offset:.55,easing:'cubic-bezier(.3,.2,.2,1)'},{transform:T(B,.86),opacity:1,offset:.94},{transform:T(B,.8),opacity:0}],{duration:760,delay:i*75,fill:'both'}).finished.catch(()=>{}).then(()=>{c.remove();m.classList.remove('vuela');if(t===E.tok)m.classList.add('nue')})}))};

/* ---------- llenar ---------- */
let salta=false;
async function llena(rapido){
 const t=++E.tok,p=pac(),b=$('#aplica');b.disabled=true;E.hecho=false;usr=false;salta=quieto;const foco=$('#panel').contains(D.activeElement);
 let r;try{const id=E.sel==='control'?archivo('control',p):E.arch&&rapido?E.arch:archivo(E.sel,p);if(!rapido)E.arch=id;await trae(id);r=await M.llena(id,p)}catch(e){b.disabled=false;$('#aSub').textContent='No se pudo cargar la plantilla. Revisa tu conexión.';return}
 if(t!==E.tok)return;b.disabled=false;const o=lee(r.tpl),R=arma(o,lee(r.base),null,p);E.o=o;E.nom=r.nombre;
 $('#aSub').textContent=nom(r);modo('prog');if(foco)$('#salta').focus({preventScroll:true});
 const N=o.n,cu=$('#cuenta'),ba=$('#barraP'),pone=n=>{cu.textContent=`${n} de ${N} campos`;ba.style.transform=`scaleX(${n/N})`};pone(0);let n=0;
 const T=rapido?2600:6400,tot=IT.reduce((a,x)=>a+.6+Math.min(1,x.l/420),0);arriba();if(!salta)await esp(rapido?260:520);
 for(const x of IT){if(t!==E.tok)return;if(!salta&&!usr)lleva(x.e);const d=T*(.6+Math.min(1,x.l/420))/tot;
  if(!salta){x.e.style.setProperty('--d',Math.max(.22,d/1000*1.25)+'s');x.e.classList.add('entra')}x.e.classList.add('va');n+=x.n;pone(Math.min(N,n));
  if(!salta){if(x.gral&&!rapido){await esp(d*.7);if(t!==E.tok)return;if(!salta)await vuela(x.e,t)}else await esp(d)}}
 if(t!==E.tok)return;pone(N);if(!salta)await esp(420);if(t!==E.tok)return;
 E.hecho=true;resulta(r,o,R,p);modo('res');if(!usr)arriba();if(foco&&$('#prog').hidden)$('#res').focus({preventScroll:true});
 $('#voz').textContent=$('#hecho').textContent+'. '+r.avisos.join('. ')}

/* cambia algo del paciente: se vuelve a escribir en el acto y se marca lo que cambió */
async function rehace(){
 const p=pac(),t=E.tok,id=E.sel==='control'?archivo('control',p):E.arch;let r;try{await trae(id);r=await M.llena(id,p)}catch(e){return}if(t!==E.tok)return;
 if(r.nombre!==E.nom){llena(true);return}
 const antes=E.o,o=lee(r.tpl),y0=Y(),R=arma(o,lee(r.base),antes,p);ponY(y0);E.o=o;IT.forEach(x=>x.e.classList.add('va'));const abierto=$('#res').classList.contains('todo');resulta(r,o,R,p);$('#res').classList.toggle('todo',abierto);
 if(R.cam.length){usr=false;const d=R.cam.find(x=>x[0]==='Diagnóstico')||R.cam.find(x=>x[0]==='Examen general')||R.cam[0];lleva(d[1])}
 const N=[...new Set(R.cam.map(x=>x[0].toLowerCase()))];$('#voz').textContent=N.length?`Cambió: ${N.join(', ')}. ${r.avisos.join('. ')}`:'Nada cambió en los textos'}

const nom=r=>r.nombre.trim().replace(/^Niño Sano/,'Control de niño sano').replace(/\s+[-–]\s+/g,', ');
function resulta(r,o,R,p){
 $('#hecho').textContent=`${o.n} campos llenos, ${R.adap} adaptados a este paciente`;
 const ch=$('#chips');ch.replaceChildren(...E.b.q.map((q,i)=>h('button',{type:'button','aria-pressed':String(E.q.has(i)),onclick:()=>toca(i)},q[0])));
 const a=$('#avis');a.hidden=!r.avisos.length;a.replaceChildren(h('b',{},'Prasy te avisa'),...r.avisos.map(x=>h('p',{},x)));
 const L=[],gen=(o.ex['EXAMEN GENERAL']||{}).t||'',v=r.resumen.find(x=>/^Versión/.test(x));
 if(E.sel==='control')L.push(`Eligió el control que toca: ${nom(r)}`);
 if(v)L.push(`Cambió a la plantilla de ${/niñ/i.test(v)?'niño':'adulto'} por la edad`);
 o.dx.filter(d=>d.auto).forEach(d=>L.push(`Agregó el diagnóstico ${d.c} ${POR(d.c,p,gen)}`));
 L.push(`Escribió los textos para ${quien(p).charAt(0).toLowerCase()+quien(p).slice(1)}`,'Redactó el examen general con los signos de arriba');
 if(/PUNTAJE Z/.test(gen))L.push('Calculó los puntajes Z con las tablas de la OMS');else if(/MASA CORPORAL/.test(gen))L.push('Calculó el índice de masa corporal');
 $('#hizo').replaceChildren(...L.map(x=>h('li',{},x)))}
const toca=i=>{const q=E.b.q[i],si=!E.q.has(i);if(si){if(q[2])for(const j of[...E.q])if(E.b.q[j][2]===q[2])E.q.delete(j);E.q.add(i)}else E.q.delete(i);for(const k in q[1])delete E.man[k];const p=pac();ponSignos(p,true);cabeza();[...$('#chips').children].forEach((b,j)=>b.setAttribute('aria-pressed',E.q.has(j)));rehace()};

/* ---------- botones ---------- */
const mas=h('button',{type:'button',class:'mas',onclick:()=>{const v=$('#res').classList.toggle('todo');mas.textContent=v?'Ocultar':'Ver qué adaptó'}},'Ver qué adaptó');$('.hizo').before(mas);
$('#aplica').onclick=()=>llena();$('#salta').onclick=()=>{salta=true;meta=null};$('#otra').onclick=()=>{const f=D.activeElement===$('#otra');usr=false;reinicia();if(f)$('#lista input:checked')?.focus({preventScroll:true})};
$('#res').tabIndex=-1;
$('#pacs').append(h('div',{class:'fila'},...Object.entries(P).map(([k,b],i)=>h('label',{class:'pac'},h('input',{type:'radio',name:'pac',value:k,checked:!i,onchange:()=>{$('#propio span').textContent='Inventar otro paciente';elige(k,b)}}),h('span',{class:'t'},h('i',{},h('img',{src:FIG(k),alt:'',width:300,height:336})),h('b',{},b.n),h('small',{},b.d))))));

/* ---------- inventar otro paciente ---------- */
const dlg=$('#dlg'),sexo=()=>$('[name=sx]:checked').value,meses=()=>{const n=parseInt($('#ed').value,10);return isNaN(n)?NaN:$('#edU').value==='a'?n*12+(n<18?3:4):$('#edU').value==='m'?n:n/30.44};
const veSem=()=>{const m=meses();$('#cSem').hidden=!(sexo()==='f'&&m>=120&&m<600)};
$('#propio').onclick=()=>{veSem();$('#mDlg').textContent='';dlg.showModal();$('#ed').select()};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-cierra]'))dlg.close()});
for(const s of['#ed','#edU'])$(s).addEventListener('input',veSem);$$('[name=sx]').forEach(x=>x.onchange=veSem);
$('#fDlg').onsubmit=e=>{e.preventDefault();const u=$('#edU').value,n=parseInt($('#ed').value,10),m=meses(),mal=t=>{$('#mDlg').textContent=t};
 if(isNaN(n)||n<0||m>1320)return mal('Escribe una edad entre 0 días y 110 años.');if(u==='d'&&n>30)return mal('Con más de 30 días, ponla en meses.');if(u==='m'&&n>35)return mal('Desde los 3 años, ponla en años.');
 const w=$('#cSem').hidden?'':$('#sem').value.trim(),sg=w===''?0:parseInt(w,10);if(w!==''&&!(sg>=4&&sg<=41))return mal('Las semanas van de 4 a 41.');
 const f=sexo()==='f',mm=Math.floor(m),a=Math.floor(m/12),ad=mm>=228,z=ad?{talla:f?156:168,peso:f?60:70}:M.mediana({meses:mm,sexo:f?'f':'m'}),fila=[[12,130,38],[36,112,28],[72,100,24],[144,88,20],[9999,76,18]].find(x=>mm<x[0]),pa=mm<36?null:mm<72?[96,58]:mm<144?[102,64]:mm<216?[110,68]:[118,74];
 const p={meses:mm,anios:a,sexo:f?'f':'m',embarazada:!!sg,sg,sd:0,temp:36.6,fc:fila[1],fr:fila[2],sat:97,peso:sg?Math.round((z.peso+sg*.28)*10)/10:z.peso,talla:z.talla};if(u==='d')p.dias=n;if(pa)[p.pas,p.pad]=pa;if(ad&&!sg)p.pab=f?78:86;
 const q=[['Fiebre de 39',{temp:39}]];if(mm<60)q.push(['Respira 60 por minuto',{fr:60}]);if(mm>=216)q.push(['Presión 150/95',{pas:150,pad:95}]);if(mm>=24)q.push(['Pesa la mitad más',{peso:Math.round(p.peso*15)/10}]);if(!sg)q.push([mm<144?(f?'Es niño':'Es niña'):f?'Es hombre':'Es mujer',{sexo:f?'m':'f'}]);
 $$('[name=pac]').forEach(x=>x.checked=false);$('#propio span').textContent=`Tu paciente: ${quien(p).charAt(0).toLowerCase()+quien(p).slice(1)}`;dlg.close();elige('propio',{n:'Tu paciente',t:'control',p,q});if(!PC.matches)$('#ven').scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'})};

/* en el celular: mandarse el enlace para instalarla en la computadora */
$('#envia').onclick=async()=>{const url='https://edu01988p-droid.github.io/autorrelleno-pras/',m=$('#mEnv');try{if(navigator.share){await navigator.share({title:'Prasy',text:'Prasy llena la atención del PRAS. Se instala en la computadora, en Chrome o Brave:',url});return}await navigator.clipboard.writeText(url);m.textContent='Enlace copiado. Pégalo en un mensaje para ti.'}catch(e){if(e.name!=='AbortError')m.textContent=url}};

elige('bebe',P.bebe);
if(!M)$('#aSub').textContent='No se pudo cargar la prueba. Recarga la página.';
})();
