/* Prasy · escalas que solo están en la web. motor.js sale de la extensión y no se toca: estas se suman aquí. Cada una enlaza a su fuente. */
(()=>{'use strict';
const C=globalThis.Calculadoras,U=C._ui;
const n=x=>{const v=parseFloat(String(x??'').replace(',','.'));return isFinite(v)?v:NaN},es=(x,d=1)=>x.toLocaleString('es-EC',{maximumFractionDigits:d});
const sel=(id,etq,ops)=>({id,etq,tipo:'sel',ops:[['','—'],...ops]}),num=(id,etq,unidad)=>({id,etq,tipo:'num',unidad}),chk=(id,etq,pts=1)=>({id,etq,tipo:'chk',pts});
const res=(titulo,lineas)=>({titulo,lineas,copiar:`${titulo.toUpperCase()}: ${lineas.map(l=>l.replace(/⚠️ ?/g,'')).join('. ').toUpperCase()}`});
const suma=(v,c)=>c.reduce((s,k)=>s+(k.tipo==='chk'?(v[k.id]?k.pts:0):k.tipo==='sel'?+v[k.id]||0:0),0);
const falta=(v,c)=>c.some(k=>k.tipo==='sel'&&v[k.id]==='');
const pm=i=>`https://pubmed.ncbi.nlm.nih.gov/${i}/`,pto=p=>`${es(p)} punto${p===1?'':'s'}`;
const SN=[['0','No'],['1','Sí']];

/* ---------- NEWS2: tabla del Royal College of Physicians (2017) ---------- */
const FR=x=>x<=8?3:x<=11?1:x<=20?0:x<=24?2:3,PAS=x=>x<=90?3:x<=100?2:x<=110?1:x<=219?0:3,FC=x=>x<=40?3:x<=50?1:x<=90?0:x<=110?1:x<=130?2:3,
 TE=x=>x<=35?3:x<=36?1:x<=38?0:x<=39?1:2,S1=x=>x<=91?3:x<=93?2:x<=95?1:0,S2=(x,o)=>x<=83?3:x<=85?2:x<=87?1:x<=92||!o?0:x<=94?1:x<=96?2:3;
const news2={id:'news2',cat:'Urgencias',nombre:'NEWS2 (deterioro del adulto)',nota:'Para mayores de 16 años que no están embarazadas. Repítela con cada toma de signos: importa si sube.',
 fuente:['Royal College of Physicians, 2017','https://www.rcp.ac.uk/media/a4ibkkbf/news2-final-report_0_0.pdf'],
 campos:[num('fr','Frecuencia respiratoria','por min'),num('sat','Saturación','%'),{...sel('o2','¿Recibe oxígeno?',[]),ops:[['0','Aire ambiente'],['2','Con oxígeno']]},{...sel('esc','Meta de saturación',[]),ops:[['1','Habitual'],['2','88 a 92 % (retiene CO₂)']]},
  num('pas','Presión sistólica','mmHg'),num('fc','Pulso','por min'),{...sel('con','Conciencia',[]),ops:[['0','Alerta'],['3','Confusión nueva o no está alerta']]},num('t','Temperatura','°C')],
 calc:v=>{const fr=n(v.fr),s=n(v.sat),p=n(v.pas),f=n(v.fc),t=n(v.t);if([fr,s,p,f,t].some(isNaN))return null;
  if(fr<1||fr>80||s<40||s>100||p<40||p>300||f<20||f>250||t<28||t>43)return res('NEWS2',['Escribe de nuevo los signos: hay un valor fuera de lo posible']);
  const o=v.o2==='2',P={'Respiración':FR(Math.round(fr)),'Saturación':v.esc==='2'?S2(Math.round(s),o):S1(Math.round(s)),'Oxígeno':o?2:0,'Presión':PAS(Math.round(p)),'Pulso':FC(Math.round(f)),'Conciencia':+v.con,'Temperatura':TE(Math.round(t*10)/10)};
  const tot=Object.values(P).reduce((a,b)=>a+b,0),tres=Object.values(P).includes(3);
  const r=tot>=7?['⚠️ Emergencia: evaluación médica inmediata y referencia','Vigilancia continua de los signos']:tot>=5?['⚠️ Evaluación médica urgente. Piensa en sepsis','Signos cada hora, como mínimo']:tres?['⚠️ Un solo signo da 3 puntos: evaluación médica urgente','Signos cada hora, como mínimo']:tot>=1?['Riesgo bajo: que enfermería decida si hay que vigilar más seguido','Signos cada 4 a 6 horas, como mínimo']:['Riesgo bajo','Signos cada 12 horas, como mínimo'];
  const d=Object.entries(P).filter(x=>x[1]).map(([k,x])=>`${k} ${x}`).join(', ');
  return res('NEWS2',[pto(tot),...r,...(d?[`Suman: ${d}`]:[]),...(P['Saturación']&&s>=85?['Sobre 2.500 m la saturación normal es más baja: compárala con la habitual de tu zona']:[])])}};

/* ---------- presión media e índice de choque ---------- */
const choque={id:'choque',cat:'Urgencias',nombre:'Índice de choque y presión media',nota:'Sirve cuando la presión todavía parece normal: el pulso sube antes de que la presión caiga.',
 fuente:['Estudio en hemorragia y sepsis materna, 2019',pm(31001814)],
 campos:[num('pas','Presión sistólica','mmHg'),num('pad','Presión diastólica','mmHg'),num('fc','Frecuencia cardiaca','por min'),{...sel('emb','¿Embarazada o en el posparto?',[]),ops:SN}],
 calc:v=>{const s=n(v.pas),d=n(v.pad),f=n(v.fc);if([s,d,f].some(isNaN))return null;if(d>=s||s<30||s>300||d<10||f<20||f>250)return res('Índice de choque',['Escribe de nuevo la presión y el pulso: hay un valor que no cuadra']);
  const i=f/s,m=(s+2*d)/3,I=Math.round(i*100)/100,g=v.emb==='1';
  return res('Índice de choque',[`${es(i,2)}`,
   g?(I>=1.7?'⚠️ Muy alto: riesgo grave. Activa la clave que corresponda y refiere ya':I>=.9?'⚠️ Alto: más riesgo de complicación. Busca sangrado o infección y prepara la referencia':'Menor de 0,9: riesgo bajo. No descarta: sigue midiendo el sangrado'):(I>=1?'⚠️ Alto: sospecha choque aunque la presión sea normal':I>=.7?'En el límite: busca sangrado, deshidratación o infección y repite en minutos':'Dentro de lo habitual (0,5 a 0,7)'),
   `${m<65?'⚠️ ':''}Presión arterial media: ${es(m,0)} mmHg${m<65?'. En choque, la meta es 65 o más':''}`,'La fiebre, el dolor, los betabloqueantes y el marcapasos cambian el pulso y este valor'])}};

/* ---------- abdomen ---------- */
const alvarado={id:'alvarado',cat:'Urgencias',nombre:'Alvarado (apendicitis)',fuente:['Alvarado, 1986',pm(3963537)],
 campos:[chk('m','El dolor empezó en el ombligo y pasó a la fosa iliaca derecha'),chk('a','Sin apetito'),chk('n','Náusea o vómito'),chk('d','Dolor al palpar la fosa iliaca derecha',2),chk('r','Dolor al soltar (rebote)'),chk('t','Temperatura de 37,3 °C o más'),chk('l','Más de 10.000 leucocitos',2),chk('i','Neutrófilos altos (desviación a la izquierda)')],
 calc:(v,c)=>{const p=suma(v,c);return res('Alvarado',[`${p} de 10`,p>=9?'⚠️ Apendicitis muy probable: refiere a cirugía':p>=7?'⚠️ Apendicitis probable: refiere a cirugía':p>=5?'Apendicitis posible: observa, repite el examen y pide ecografía':'Poco probable. Explica los signos de alarma y vuelve a examinar si sigue el dolor',...(p>=5?['Nada por boca y vía venosa mientras se resuelve']:[]),...(!v.l&&!v.i?['Sin biometría faltan hasta 3 puntos: un valor bajo no descarta']:[]),'Falla más en niños pequeños, embarazadas y adultos mayores'])}};
const bisap={id:'bisap',cat:'Urgencias',nombre:'BISAP (pancreatitis)',nota:'Con datos de las primeras 24 horas.',fuente:['Wu y colaboradores, 2008',pm(18519429)],
 campos:[chk('b','Urea mayor de 53 mg/dL (BUN mayor de 25)'),chk('g','Confuso o somnoliento (Glasgow menor de 15)'),chk('s','Dos o más: temperatura menor de 36 o mayor de 38 °C, pulso mayor de 90, respiración mayor de 20, leucocitos menores de 4.000 o mayores de 12.000'),chk('e','Más de 60 años'),chk('d','Derrame pleural')],
 calc:(v,c)=>{const p=suma(v,c);return res('BISAP',[`${p} de 5`,p>=3?'⚠️ Riesgo alto de muerte: necesita hospital con cuidados intensivos':'Riesgo bajo por ahora. Igual se maneja en hospital','Vuelve a calcular a las 24 y 48 horas'])}};
const ranson={id:'ranson',cat:'Urgencias',nombre:'Ranson (pancreatitis)',nota:'Criterios para pancreatitis que no es por cálculos. Se completa recién a las 48 horas: para decidir al inicio usa BISAP.',fuente:['Ranson y colaboradores, 1974',pm(4834279)],
 campos:[{tipo:'tit',etq:'Al ingreso'},chk('a','Más de 55 años'),chk('b','Más de 16.000 leucocitos'),chk('c','Glucosa mayor de 200 mg/dL'),chk('d','LDH mayor de 350 U/L'),chk('e','AST (TGO) mayor de 250 U/L'),
  {tipo:'tit',etq:'A las 48 horas'},chk('f','El hematocrito bajó más de 10 puntos'),chk('g','La urea subió más de 10,7 mg/dL (BUN más de 5)'),chk('h','Calcio menor de 8 mg/dL'),chk('i','PaO₂ menor de 60 mmHg'),chk('j','Déficit de base mayor de 4 mEq/L'),chk('k','Retuvo más de 6 litros de líquido')],
 calc:(v,c)=>{const p=suma(v,c);return res('Ranson',[`${p} de 11`,p>=3?'⚠️ Pancreatitis grave probable: hospital con cuidados intensivos':'Menos de 3: evolución grave poco probable','En la altura la PaO₂ normal es más baja: ese criterio puede dar positivo sin serlo'])}};

/* ---------- paciente grave ---------- */
const sofa={id:'sofa',cat:'Urgencias',nombre:'SOFA (falla de órganos)',nota:'Versión original. En 2025 se publicó SOFA-2, con otros cortes: si tu hospital ya la usa, no las mezcles.',fuente:['Vincent y colaboradores, 1996',pm(8844239)],
 campos:[sel('r','PaO₂/FiO₂',[['0','400 o más'],['1','300 a 399'],['2','200 a 299, o menos sin soporte'],['3','100 a 199 con soporte respiratorio'],['4','Menos de 100 con soporte respiratorio']]),
  sel('p','Plaquetas (por mm³)',[['0','150.000 o más'],['1','100.000 a 149.000'],['2','50.000 a 99.000'],['3','20.000 a 49.000'],['4','Menos de 20.000']]),
  sel('b','Bilirrubina (mg/dL)',[['0','Menos de 1,2'],['1','1,2 a 1,9'],['2','2 a 5,9'],['3','6 a 11,9'],['4','12 o más']]),
  sel('c','Presión y vasopresores (mcg/kg/min)',[['0','Presión media de 70 o más'],['1','Presión media menor de 70'],['2','Dopamina hasta 5, o dobutamina'],['3','Dopamina más de 5, o noradrenalina o adrenalina hasta 0,1'],['4','Dopamina más de 15, o noradrenalina o adrenalina más de 0,1']]),
  sel('g','Glasgow',[['0','15'],['1','13 a 14'],['2','10 a 12'],['3','6 a 9'],['4','Menos de 6']]),
  sel('k','Creatinina (mg/dL) o diuresis',[['0','Menos de 1,2'],['1','1,2 a 1,9'],['2','2 a 3,4'],['3','3,5 a 4,9, u orina menos de 500 mL al día'],['4','5 o más, u orina menos de 200 mL al día']])],
 calc:(v,c)=>{if(falta(v,c))return null;const p=suma(v,c);return res('SOFA',[`${p} de 24`,p>=2?'⚠️ Si hay infección y esto es 2 puntos o más sobre su valor habitual, es sepsis':'Con infección, menos de 2 puntos no cumple criterio de sepsis','Si no conoces su valor habitual, cuenta desde 0','Repítela cada día: si sube, empeora'])}};
const RA=[['4','+4 Combativo: es un peligro para el personal'],['3','+3 Muy agitado: se quita sondas o vías, agresivo'],['2','+2 Agitado: se mueve sin propósito'],['1','+1 Inquieto: ansioso, sin agresividad'],['0','0 Alerta y tranquilo'],['-1','−1 Somnoliento: a la voz, te mira más de 10 segundos'],['-2','−2 Sedación leve: a la voz, te mira menos de 10 segundos'],['-3','−3 Sedación moderada: a la voz se mueve, pero no te mira'],['-4','−4 Sedación profunda: solo responde al tocarlo'],['-5','−5 No responde ni al tocarlo']];
const rass={id:'rass',cat:'Urgencias',nombre:'RASS (agitación y sedación)',nota:'Primero obsérvalo. Si no está alerta, llámalo por su nombre. Si no responde a la voz, estimúlalo con el tacto.',fuente:['Sessler y colaboradores, 2002',pm(12421743)],
 campos:[sel('r','¿Cómo está?',RA)],calc:v=>{if(v.r==='')return null;const r=+v.r;return res('RASS',[r>0?`+${r}`:r<0?`−${-r}`:'0',r>=2?'⚠️ Agitado: busca falta de oxígeno, dolor, glucosa baja, globo vesical o abstinencia antes de sedar':r===1?'Inquieto: busca dolor o falta de oxígeno':r===0?'Alerta y tranquilo':r>=-2?'Sedación ligera':r===-3?'Sedación moderada':'⚠️ Sedación profunda: cuida la vía aérea y busca la causa',r>=-3?'Se puede evaluar delirium con CAM-ICU':'Todavía no se puede evaluar delirium'])}};
const camicu={id:'camicu',cat:'Urgencias',nombre:'CAM-ICU (delirium)',nota:'Se aplica cuando el RASS es −3 o más. Para la atención, di 10 letras y pide que apriete tu mano solo con la A.',fuente:['Ely y colaboradores, 2001',pm(11730446)],
 campos:[sel('a','¿Cambió de golpe su estado mental, o va y viene en 24 horas?',SN),sel('b','¿Más de 2 errores en la prueba de atención?',SN),sel('c','¿Su RASS es distinto de 0?',SN),sel('d','¿Más de 1 error con preguntas simples y una orden?',SN)],
 calc:v=>{const no=res('CAM-ICU',['Negativo: sin delirium por ahora','Repítelo en cada turno: el delirium va y viene']);if(v.a==='0'||v.b==='0')return no;if(!v.a||!v.b)return null;if(v.c==='1'||v.d==='1')return res('CAM-ICU',['⚠️ Positivo: tiene delirium','Busca la causa: infección, falta de oxígeno, dolor, glucosa, electrolitos, retención de orina, medicamentos o abstinencia','Ayuda con luz de día, lentes, audífonos, familia cerca y dormir de noche']);if(!v.c||!v.d)return null;return no}};

/* ---------- embolia y ACV ---------- */
const wellstep={id:'wellstep',cat:'Urgencias',nombre:'Wells (embolia pulmonar)',fuente:['Wells y colaboradores, 2000',pm(10744147)],
 campos:[chk('a','Signos de trombosis en una pierna: hinchazón y dolor al palpar',3),chk('b','No hay otro diagnóstico más probable',3),chk('c','Pulso mayor de 100',1.5),chk('d','Cirugía en las últimas 4 semanas o 3 días en cama',1.5),chk('e','Trombosis o embolia antes',1.5),chk('f','Tose sangre'),chk('g','Cáncer activo')],
 calc:(v,c)=>{const p=suma(v,c);return res('Wells embolia pulmonar',[pto(p),p>4?'⚠️ Embolia probable: refiere para angiotomografía':'Embolia poco probable: dímero D, o PERC si tu sospecha es baja','Si está inestable, no esperes la escala: refiere ya'])}};
const perc={id:'perc',cat:'Urgencias',nombre:'PERC (descartar embolia)',nota:'Úsala solo si, por la clínica, crees que la embolia es poco probable. Marca lo que tenga.',fuente:['Kline y colaboradores, 2008',pm(18318689)],
 campos:[chk('a','50 años o más'),chk('b','Pulso de 100 o más'),chk('c','Saturación menor de 95 %'),chk('d','Una pierna hinchada'),chk('e','Tose sangre'),chk('f','Cirugía o trauma en las últimas 4 semanas'),chk('g','Trombosis o embolia antes'),chk('h','Toma estrógenos')],
 calc:(v,c)=>{const p=suma(v,c);return res('PERC',[p?'⚠️ No descarta embolia':'Negativo: con sospecha baja, no necesita más estudios',...(p?[`Tiene ${p} criterio${p>1?'s':''}: sigue con dímero D`]:[]),...(v.c?['En la Sierra una saturación menor de 95 % puede ser normal: compárala con la de tu zona']:[])])}};
const cincinnati={id:'cincinnati',cat:'Urgencias',nombre:'Cincinnati (ACV)',nota:'Mide la glucosa: una hipoglucemia puede parecer un ACV.',fuente:['Kothari y colaboradores, 1999',pm(10092713)],
 campos:[sel('c','Pídele que sonría',[['0','Igual en los dos lados'],['1','Un lado no se mueve']]),sel('b','Brazos al frente, ojos cerrados, 10 segundos',[['0','Los mantiene igual'],['1','Uno cae o no lo levanta']]),sel('h','Pídele que repita una frase',[['0','La dice bien'],['1','Arrastra, se equivoca o no habla']]),num('t','Horas desde que se lo vio bien por última vez','h')],
 calc:(v,c)=>{const p=suma(v,c);if(!p&&falta(v,c))return null;const t=n(v.t);if(!p)return res('Cincinnati',['Negativo','No descarta: el vértigo, la pérdida de visión o la marcha inestable también pueden ser un ACV']);
  return res('Cincinnati',[`⚠️ Sospecha de ACV: ${p} de 3 signos`,'Llama al 911 y refiere ya a un hospital con tomógrafo',...(isNaN(t)?['Anota la hora en que se lo vio bien por última vez']:t<=4.5?['Está dentro de las 4,5 horas para trombólisis: cada minuto cuenta']:t<=24?['Pasaron más de 4,5 horas: hasta las 24 horas algunos pacientes aún pueden recibir trombectomía']:[]),'Nada por boca. No bajes la presión en el centro de salud sin indicación del hospital'])}};

/* ---------- fibrilación auricular ---------- */
const chads={id:'chads',cat:'Escalas',nombre:'CHA₂DS₂-VASc (fibrilación auricular)',nota:'Riesgo de embolia sin anticoagulante. No se aplica con válvula mecánica ni estenosis mitral moderada o grave.',fuente:['Lip y colaboradores, 2010',pm(19762550)],
 campos:[chk('c','Insuficiencia cardiaca'),chk('h','Hipertensión'),{id:'e',etq:'Edad',tipo:'sel',ops:[['0','Menos de 65'],['1','65 a 74'],['2','75 o más']]},chk('d','Diabetes'),chk('s','ACV, ataque isquémico transitorio o embolia antes',2),chk('v','Infarto, arteriopatía de piernas o placa en la aorta'),chk('x','Sexo femenino')],
 calc:(v,c)=>{const t=suma(v,c),a=t-(v.x?1:0);return res('CHA₂DS₂-VASc',[pto(t),`Sin contar el sexo (CHA₂DS₂-VA): ${a}`,a>=2?'⚠️ Se recomienda anticoagular':a===1?'Considera anticoagular: decide con el paciente':'No necesita anticoagulante por este puntaje','La guía europea de 2024 decide con el puntaje sin contar el sexo','Mira también HAS-BLED antes de empezar'])}};
const hasbled={id:'hasbled',cat:'Escalas',nombre:'HAS-BLED (riesgo de sangrado)',nota:'Sirve para corregir lo que aumenta el sangrado, no para negar el anticoagulante.',fuente:['Pisters y colaboradores, 2010',pm(20299623)],
 campos:[chk('h','Presión sistólica mayor de 160'),chk('r','Riñón: diálisis, trasplante o creatinina de 2,26 mg/dL o más'),chk('l','Hígado: cirrosis, o bilirrubina y transaminasas muy altas'),chk('s','ACV antes'),chk('b','Sangrado importante antes, o anemia'),chk('i','INR inestable (si toma warfarina)'),chk('e','Más de 65 años'),chk('d','Toma aspirina, clopidogrel o antiinflamatorios'),chk('o','Alcohol: 8 o más bebidas por semana')],
 calc:(v,c)=>{const p=suma(v,c),q=[v.h&&'controla la presión',v.i&&'estabiliza el INR',v.d&&'revisa si puede dejar el antiinflamatorio o el antiagregante',v.o&&'ayúdale a reducir el alcohol'].filter(Boolean).join(', ');return res('HAS-BLED',[`${p} de 9`,p>=3?'⚠️ Riesgo alto de sangrado: controles más seguidos':'Riesgo de sangrado bajo o moderado',...(q?[`Se puede corregir: ${q}`]:[])])}};

/* ---------- niños ---------- */
const westley={id:'westley',cat:'Pediatría',nombre:'Westley (crup)',nota:'Con el niño tranquilo, en brazos de su familia. No revises la garganta si babea o no puede tragar: piensa en epiglotitis y refiere.',fuente:['Manual MSD','https://www.msdmanuals.com/iframe/manual/medical-calculators/westleycroupscore.htm'],
 campos:[sel('e','Estridor',[['0','No tiene'],['1','Al agitarse'],['2','En reposo']]),sel('t','Tiraje',[['0','No tiene'],['1','Leve'],['2','Moderado'],['3','Grave']]),sel('a','Entrada de aire',[['0','Normal'],['1','Disminuida'],['2','Muy disminuida']]),sel('c','Cianosis',[['0','No tiene'],['4','Al agitarse'],['5','En reposo']]),sel('n','Conciencia',[['0','Normal'],['5','Desorientado']])],
 calc:(v,c)=>{if(falta(v,c))return null;const p=suma(v,c);return res('Westley',[`${p} de 17`,p>=12?'⚠️ Falla respiratoria inminente: asegura la vía aérea y refiere ya':p>=8?'⚠️ Crup grave: tratamiento inmediato y referencia':p>=3?'⚠️ Crup moderado: trata, observa varias horas y refiere si no mejora':'Crup leve: trata y explica los signos de alarma','El corticoide se da también en el crup leve'])}};
const T=(id,q,a)=>sel(id,q,a.map((t,i)=>[String(i),t]));
const silverman={id:'silverman',cat:'Pediatría',nombre:'Silverman-Andersen (recién nacido)',nota:'Al revés que el Apgar: más puntos es peor.',fuente:['Silverman y Andersen, 1956',pm(13353856)],
 campos:[T('m','Tórax y abdomen al respirar',['Se mueven juntos','El tórax casi no se mueve','Se mueven al contrario']),T('i','Tiraje entre las costillas',['No tiene','Apenas se ve','Marcado']),T('x','Hundimiento bajo el esternón',['No tiene','Apenas se ve','Marcado']),T('a','Aleteo de la nariz',['No tiene','Leve','Marcado']),T('q','Quejido',['No tiene','Solo con el estetoscopio','Se oye sin estetoscopio'])],
 calc:(v,c)=>{if(falta(v,c))return null;const p=suma(v,c);return res('Silverman-Andersen',[`${p} de 10`,p>=7?'⚠️ Dificultad respiratoria grave: ventilación y referencia inmediata':p>=4?'⚠️ Dificultad moderada: oxígeno y referencia':p>=1?'Dificultad leve: calor, vigila y repite en minutos':'Sin dificultad respiratoria',...(p>=1?['Mide la saturación y la glucosa','Mantenlo abrigado']:[])])}};

/* ---------- corticoides: dosis que equivalen a prednisona 5 mg ---------- */
const CO=[['hc','Hidrocortisona',20],['ct','Cortisona',25],['pn','Prednisona o prednisolona',5],['mp','Metilprednisolona',4],['ta','Triamcinolona',4],['dx','Dexametasona',.75],['bt','Betametasona',.6]];
const cortico={id:'cortico',cat:'Escalas',nombre:'Equivalencia de corticoides',nota:'Por vía oral o venosa. No sirve para cremas, inhaladores ni infiltraciones.',fuente:['Tabla de Epocrates','https://www.epocrates.com/online/tables/2347/Corticosteroid-Equivalents'],
 campos:[sel('d','Corticoide que recibe',CO.map(c=>[c[0],c[1]])),num('mg','Dosis total del día','mg')],
 calc:v=>{const c=CO.find(x=>x[0]===v.d),m=n(v.mg);if(!c||!(m>0))return null;const k=m/c[2],f=x=>es(x,x<10?2:1),pr=k*5;
  return res('Equivalencia de corticoides',[c[0]==='pn'?`${f(m)} mg de prednisona al día`:`Igual a ${f(pr)} mg de prednisona al día`,...CO.filter(x=>x!==c&&x[0]!=='pn').map(x=>`${x[1]}: ${f(k*x[2])} mg`),...(pr>=5?['⚠️ Si lo toma más de 3 semanas, no lo suspendas de golpe']:[]),'Es el efecto antiinflamatorio aproximado: la duración y la retención de sodio son distintas'])}};

C.CALCS.push(news2,choque,cincinnati,alvarado,wellstep,perc,sofa,rass,camicu,bisap,ranson,westley,silverman,chads,hasbled,cortico);
/* el grupo nuevo también reúne las de urgencia que ya estaban en «Adultos» */
const URG=['news2','choque','glasgow','qsofa','cincinnati','alvarado','curb','wells','wellstep','perc','quemados','ofidico','sofa','rass','camicu','bisap','ranson'],gr=U.grupoDe,pu=U.puesto;
U.GRUPOS.splice(1,0,['urg','Urgencias']);U.grupoDe=c=>URG.includes(c.id)?'urg':gr(c);U.puesto=c=>URG.includes(c.id)?URG.indexOf(c.id):pu(c);
Object.assign(U.CORTO,{news2:'NEWS2',choque:'Índice de choque',alvarado:'Alvarado: apendicitis',bisap:'BISAP: pancreatitis',ranson:'Ranson: pancreatitis',sofa:'SOFA',rass:'RASS: sedación',camicu:'CAM-ICU: delirium',wellstep:'Wells: embolia pulmonar',perc:'PERC: embolia',cincinnati:'Cincinnati: ACV',chads:'CHA₂DS₂-VASc',hasbled:'HAS-BLED: sangrado',westley:'Westley: crup',silverman:'Silverman',cortico:'Cambio de corticoide',wells:'Wells: trombosis de pierna'});
Object.assign(U.ICONO_DE,{news2:'pulso',choque:'corazon',alvarado:'lista',bisap:'lista',ranson:'lista',sofa:'lista',rass:'ojo',camicu:'ojo',wellstep:'viento',perc:'viento',cincinnati:'reloj',chads:'corazon',hasbled:'gota',westley:'viento',silverman:'bebe',cortico:'pastilla'});
})();
