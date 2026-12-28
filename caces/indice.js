globalThis.CACES_IND={"med":{"n":"Medicina","v":"34b178bb","c":{"MI":["Medicina Interna",26,754],"PE":["Pediatría",21,453],"GO":["Gineco-Obstetricia",17,247],"CI":["Cirugía",14,157],"SM":["Salud Mental",8,95],"SP":["Salud Pública",8,113],"BI":["Bioética",6,63]}},"enf":{"n":"Enfermería","v":"b6f2437c","c":{"FC":["Fundamentos del cuidado",30,129],"MN":["Mujer, recién nacido, niño y adolescente",24,79],"AA":["Adulto y adulto mayor",20,137],"CO":["Familiar, comunitario e intercultural",17,77],"BA":["Educación, administración, investigación y epidemiología",9,69]}},"odo":{"n":"Odontología","v":"275c1e07","c":{"OP":["Operatoria dental",21,81],"OD":["Odontopediatría",13,71],"CB":["Cirugía",13,48],"RO":["Rehabilitación oral",12,53],"EN":["Endodoncia",9,65],"PD":["Periodoncia",9,53],"PB":["Patología bucal",8,53],"FA":["Farmacología",8,50],"MO":["Medicina interna",7,40]}}};
if(typeof document!=='undefined'){const iniciarAtlas=()=>{if(!globalThis.DIBUJOS)return;
(()=>{
const ink='#123753',teal='#087e80',red='#b73543',sand='#ffe6c1',white='#fff',rose='#ed807a',blue='#1c77af',dark='#362741',skin='#ecac83'
const tag=(n,a,t='')=>'<'+n+' '+a+'>'+t+'</'+n+'>',g=(x,y,s,h)=>tag('g','transform="translate('+x+' '+y+') scale('+s+')"',h),p=(d,f='none',s='none',w=2)=>tag('path','d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"'),l=(d,s=ink,w=2)=>p(d,'none',s,w),c=(x,y,r,f)=>tag('circle','cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'),box=(x,y,w,h,r,f)=>tag('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'),t=(x,y,v,f=ink,s=17,b=600)=>tag('text','x="'+x+'" y="'+y+'" text-anchor="middle" style="font:'+b+' '+s+'px Arial;fill:'+f+'"',v),pop=(h,n)=>tag('g','class="ap" style="--i:'+n+'"',h),arrow=(x,y,a=0)=>tag('g','transform="translate('+x+' '+y+') rotate('+a+')"',l('M-19 0H19M11 -7L19 0L11 7',teal,3)),dots=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const grad=(id,a,b)=>'<radialGradient id="'+id+'" cx="35%" cy="30%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient>'
function ring(r,m){
return c(0,0,65,'#fff')+c(0,0,61,'url(#mus)')+dots(26,j=>tag('g','transform="rotate('+j*360/26+')"',l('M-4 -55Q1 -52 6 -55','#ffcab2',3)))+c(0,0,49,'url(#tissue)')+dots(12,j=>tag('g','transform="rotate('+j*30+')"',p('M-10 -45Q0 '+(-r+5)+' 10 -45','#f9c2af')))+c(0,0,r,ink)+c(-r*.17,-r*.12,r*.73,'#20516b')+(m?pop(p('M-14 7Q-4 -13 2 -6T14 6Q4 20 -14 7','#ffd765'),4):'')}
const lung=p('M-9 -26Q-30 -53 -52 -6T-55 57Q-45 69 -10 47Z M9 -26Q30 -53 52 -6T55 57Q45 69 10 47Z','url(#tissue)','#b35b65')+l('M0 -68V-13L-29 15M0 -13L29 15','#6298ad',15)+dots(8,j=>l('M-7 '+(j*7-65)+'h14','#a4d4df',3))+[-1,1].map(v=>tag('g','transform="scale('+v+' 1)"',l('M12 1L28 18L34 42M23 11L44 9M32 31L47 21M29 20L20 37','#6d94ac',6))).join('')
function bust(flip,hair,shirt,doc){
return tag('g','transform="scale('+flip+' 1)"',p('M-77 67Q-77 11 -27 5L22 8Q61 12 67 67Z',shirt)+p('M-20 -26L-23 10Q-2 34 12 9L14 -26Z',skin)+p('M-35 -31Q-47 -81 0 -80Q35 -80 32 -48L40 -33L33 -30Q34 -3 6 -7Q-28 -8 -35 -31','url(#skin)')+p('M-39 -24Q-58 -87 -12 -87Q18 -96 39 -70Q23 -56 -9 -63L-17 -35L-23 -22Z',hair)+c(-19,-34,8,skin)+c(19,-44,2.9,ink)+l('M13 -52Q18 -55 24 -52M19 -21Q24 -18 31 -22',dark,2)+(doc?l('M-24 7Q-52 54 -22 53Q2 52 -15 17M15 9Q32 19 30 45',ink,4)+c(30,47,10,ink)+c(30,47,6,'#9bd7ce'):''))}
const stomach=p('M-32 -60V-17Q-28 12 -1 -23C44 -72 79 9 39 37Q12 61 -18 37Q-40 17 -50 58L-68 54Q-62 10 -40 12L-50 -60Z','url(#tissue)',red,3)+l('M3 -15Q43 -43 40 4T-10 22M2 -4Q30 -22 27 4T-6 14','#c26161',4)+c(34,22,12,'#bf3e42')+c(34,22,6,sand)
const balance=l('M0 -48V47M-38 48H38M-62 -32H62',ink,7)+c(0,-32,9,'#dfa041')+[-52,52].map(x=>g(x,0,1,l('M-25 16L0 -32L25 16',ink)+p('M-29 15Q0 60 29 15Z',teal))).join('')
const sheet=box(-44,-57,88,116,9,white)+box(-19,-61,38,12,5,teal)+dots(3,j=>g(0,j*24-27,1,l('M-11 0H29','#91b7c9',5)+l('M-32 0l5 5 9 -11',teal,3)))+l('M-26 42Q-11 9 -17 41Q0 29 6 39L24 38',blue)
const pill=tag('g','transform="rotate(35)"',box(-20,-46,40,92,20,white)+p('M-20 0V-26A20 20 0 0 1 20 -26V0Z',rose)+l('M-11 -30V-14',white,4))
const scenarios=['Rechazo informado','Cama disponible','Riesgo de sangrado','Cambio sin consulta','Estudio sin permiso','Barrera cultural','Recursos limitados','Rechazo de terapia','Solicitud de alta','Antes de intervenir','Cuatro principios','Rechazo informado','Consentimiento','Estudio voluntario','Elección del método','Participación forzada','Cambio de terapia','Riesgos omitidos','Barreras de acceso']
function head(){
return p('M-24 60L-23 31Q-46 10 -45 -19Q-46 -64 0 -65Q46 -64 45 -19Q46 10 23 31L24 60','url(#skin)')+p('M-44 -7Q-67 -74 -4 -75Q56 -79 45 -10L30 -46Q11 -31 -27 -40Z',dark)+p('M-22 30Q0 49 22 30Q0 62 -22 30','#bc715a')+l('M-28 -14Q-20 -20 -11 -15M11 -15Q20 -20 28 -14M-26 -7Q-18 -2 -12 -7M12 -7Q18 -2 26 -7M0 -6L-4 6L2 7M-10 21Q0 16 10 21',dark,2.4)+p('M-63 68Q-56 43 -25 44Q0 66 25 44Q56 43 63 68',teal)}
function tooth(n){
let dead=[166,168,171,172,173,174,177,178,180,181,182,183,186,189,190,192,194,195].includes(n),abs=[166,168,171,172,173,174,180,182,189,190,194].includes(n),wear=n<=163,apex=[167,175,184,187].includes(n)
return ([177,178,181,183].includes(n)?c(0,54,22,dark):'')+box(-77,7,154,69,10,'#efc7a1')+dots(26,j=>c((j*29)%145-72,15+j*17%55,2,'#daa17f'))+p('M-75 17Q-52 -5 -25 8H25Q55 -6 75 17V27H-75Z',rose)+([177,178,181,183].includes(n)?c(0,54,22,dark):'')+(abs?c(0,56,24,red)+c(0,58,17,'#ffce70'):apex?c(0,54,22,rose):'')+p('M-32 -6Q-61 -69 -23 -66Q0 -56 23 -66Q61 -69 32 -6Q18 9 8 54Q0 70 -8 54Q-18 9 -32 -6Z','#fffefa','#7896a6',3)+p('M-26 -9Q-41 -58 -19 -51Q0 -42 19 -51Q41 -58 26 -9L3 51H-3Z','#f5ce83')+p('M-17 -32Q0 -17 17 -32Q10 -12 6 -6L1 54H-1L-6 -6Z',dead?'#5b4e50':wear||apex?'#ed9286':'#d53248')+([164,165,168,170,178].includes(n)?p('M-10 -60L-5 -47L6 -31L15 -52L12 -62Z','#86502e'):'')+([153,156,158].includes(n)?box(-55,-74,110,24,0,'#e6f4f4')+l('M-39 -50H39','#966836',4):[154,160,162,163,176].includes(n)?p('M-41 -18L-16 -6L-37 2Z',n===163?'#815439':'#e6f4f4','#986143'):wear?p('M-25 -65Q0 -35 25 -65','#e6f4f4','#cf913e'):apex?l('M-13 -63Q0 -75 13 -63',blue,7):'')+([166,172,174,180,189].includes(n)?l('M9 60Q41 54 39 36T61 9','#fff8b3',5):'')}

DIBUJOS.R.atlas=({n,a,b,title,kind})=>{
let art='',label='',sub='',tip='',is=(...ns)=>ns.includes(n)
function pair(left,right,la,lb,scale=1){
art=g(154,122,scale,left)+pop(arrow(320,120),2)+pop(g(485,122,scale,right),3);label=la;sub=lb}
if(n===2){
art=g(163,142,1,p('M-101 54Q-104 -45 -42 -46Q11 -47 73 54','#d88774')+p('M-88 -25Q-107 -106 -40 -105Q12 -105 4 -51L-22 -20Z',dark)+g(-38,-59,.67,p('M-42 -39Q5 -23 25 -53Q62 -18 28 21Q7 59 -33 14Z',skin)+l('M5 -7Q16 0 20 -8M29 5L24 9M7 13Q14 20 20 15',dark,3))+g(14,3,1,c(0,0,30,'url(#skin)')+l('M-21 -4Q-15 0 -11 -6M-20 10L-13 10',dark)+p('M-29 -13Q-13 -46 16 -29Q36 -21 30 3Q15 -12 -29 -13',teal)+p('M8 24Q34 -6 89 23L108 51H6Z','#90d8cc'))+l('M-70 11Q-37 74 62 37',skin,20))+pop(g(465,122,.92,c(0,0,61,white)+dots(12,j=>tag('g','transform="rotate('+j*30+')"',l('M0 -48V-52',ink,3)))+l('M0 -39V0L17 -29',teal,6)+c(0,0,6,ink)),3)
label='Contacto piel con piel';sub='Lactancia en la primera hora';tip='Recién nacido estable'
}else if(n<=21&&n>2||n>=107&&n<=118||n===125){
let fair=is(4,8,9,21),harm=is(5,107,117,118),both=is(13,110,114,115),secret=n===116
tip=scenarios[n-3]||({107:'Dosis no registrada',108:'Rechazo de quimioterapia',109:'Autorización quirúrgica',111:'Cuidados al final de la vida',112:'Interrumpir el tratamiento',113:'Apoyo social',116:'Imagen identificable',117:'Daño previsible',118:'Registro de dosis',125:'Participación en la encuesta'})[n]||'Principios de bioética'
let words=['Puedo decidir','¿Qué riesgos hay?','¿Qué alternativas hay?']
art=g(94,141,.82,bust(1,dark,teal,false))+g(225,141,.82,bust(-1,'#573c32',white,true))+pop(box(60,46,198,37,16,white)+t(159,70,fair?'¿Cómo se asigna?':harm?'¿Es seguro?':secret?'¿Podrían reconocerme?':both?'¿Qué deberes hay?':words[n%3],ink,16),1)+pop(g(481,124,.96,fair?balance:n===5?stomach:secret?box(-44,-10,88,64,9,teal)+l('M-27 -10V-26A27 27 0 0 1 27 -26V-10',ink,9)+c(0,14,8,white)+l('M0 14V31',white,5):both?balance+g(0,-31,.46,sheet):harm?sheet+g(41,19,.74,pill):sheet+g(38,30,.85,c(0,0,23,teal)+l('M-12 1L-3 10L13 -10',white,5))),3)
label=fair?'Criterios de distribución':harm?'Prevenir un daño':both?'Decidir y procurar el bien':secret?'Proteger la identidad':is(113,19)?'Necesidad de cuidado':'Información comprensible'
sub=({3:'Respetar el rechazo',4:'Prioridad clínica',5:'Evitar agravar la hemorragia',6:'Consultar antes de cambiar',7:'Consentimiento previo',8:'Sin discriminación cultural',9:'Según las necesidades',10:'Respetar la negativa',11:'Solicitud informada',12:'Decisión libre',13:'Evitar daño y actuar con justicia',14:'Aceptar o rechazar',15:'Autorizar la intervención',16:'Derecho a retirarse',17:'Escuchar su preferencia',18:'Libertad para negarse',19:'Mejor control de la enfermedad',20:'Explicar efectos adversos',21:'Compensar barreras de acceso',107:'Evitar duplicar la dosis',108:'Respetar la elección',109:'Consentimiento previo',111:'Respetar el lugar elegido',112:'Respetar la decisión',113:'Facilitar el apoyo',116:'Mantener la confidencialidad',117:'Evitar daño previsible',118:'Documentar y evaluar el alivio',125:'Participación voluntaria'})[n]||'Evitar daño y actuar con justicia'
}else if(n<=33&&n>=22){
let band=is(22,26),cl=is(25,28,29),sud=is(23,24,27)
tip=band?'Cefalea tensional':cl?'Cefalea en racimos':sud?'Cefalea de alarma':'Migraña'
let spot=band?l('M-48 -26Q0 -35 48 -26','#da5557',13):sud?p('M-8 -66L-28 -19H-9L-14 4L22 -43H4L14 -66','#ffbe39',red):c(cl?20:37,cl?-7:-25,32,'url(#pain)')
pair(head()+pop(spot,1),cl?l('M-62 0Q0 -55 62 0Q0 55 -62 0',ink,4)+c(0,0,22,teal)+c(0,0,12,ink)+p('M41 19Q17 55 41 54Q64 54 41 19',blue):sud?l('M-85 44H-46L-42 -45Q-4 -37 86 -27',red,6)+c(-42,-45,7,red):band?arrow(-72,0)+arrow(72,0,180)+c(0,0,43,white)+l('M-34 -4H34',red,10):l('M-92 24H-75L-54 -34L-34 24H-13L5 -34L25 24H45L65 -34L84 24',red,5),band?'Dolor bilateral':sud?'Inicio súbito':cl?'Dolor alrededor del ojo':'Puede afectar un solo lado',band?'Sensación de presión':sud?'Intensidad máxima en segundos':cl?'Lagrimeo del mismo lado':'Dolor pulsátil frecuente')
}else if(n>=34&&n<=48||is(143,144,146,147)){
let slow=is(36,41,46,48,144,146,147)
tip=slow?'Deterioro cognitivo':n===34?'Cambio agudo sobre deterioro previo':'Alteración aguda de la atención'
let nodes=[[-41,-20],[-19,-43],[15,-43],[46,-21],[23,3],[-16,-3],[-45,14],[3,27],[42,26]]
pair(p('M-62 8Q-77 -21 -48 -35Q-45 -62 -14 -54Q16 -76 36 -49Q69 -50 66 -19Q88 13 57 29Q48 51 13 41L24 63H4L-11 36Q-52 51 -62 8','url(#tissue)','#c46969')+l('M-41 -20L-19 -43L15 -43L46 -21L23 3L-16 -3L-45 14L3 27L42 26L23 3L15 -43L-16 -3L-41 -20',white,2)+nodes.map(([x,y],j)=>pop(c(x,y,5,white),j*.4)).join(''),l('M-102 -58V54H108','#8ba9b7')+l(n===144?'M-96 -41H-36V-9H26V21H94':slow?'M-96 -43Q-16 -9 94 42':'M-96 -38L-52 29L-10 -20L36 43L73 -13L98 12',teal,5)+t(0,-55,slow?'Función cognitiva':'Atención',ink,15),n===46?'Cambios de conducta':slow?'Pérdida de capacidades':'Cambio respecto al estado basal',slow?'Evolución prolongada':'Fluctuación en horas o días')
}else if(n===1||n>=49&&n<=89||is(95,96,97,197,198,199,200,201,202,205,206)){
let upper=n===1||is(50,57,58,59,60,63,73,78,84),muc=is(56,64,69,71,72,74,75,77,79,80,81,85,87),foreign=n===66
tip=n===1?'Lesión por inhalación':upper?'Vía aérea superior':muc?'Bronquiolitis':foreign?'Obstrucción por cuerpo extraño':n===70?'Accesos de tos':n===88?'Espiración forzada':n===83?'Anafilaxia':'Obstrucción bronquial'
if(is(70,88))pair(lung,l(n===70?'M-96 23L-80 -23L-65 23L-48 -23L-30 23L-12 -23L7 23L45 23L80 -47':'M-90 43Q-84 -46 -28 -46H95',teal,5),n===70?'Tos repetida':'Volumen expulsado',n===70?'Inspiración ruidosa final':'Capacidad vital forzada')
else if(foreign)pair(lung,ring(38,false)+c(7,6,30,'#d59042')+l('M-5 -9Q11 -4 16 18',sand,4),'Inicio brusco de la tos','Objeto que limita el flujo')
else if(upper||muc)pair(ring(39,false),ring(14,muc||n===57),upper?'Vía aérea permeable':'Bronquiolo abierto',muc?'Edema y secreciones':n===1?'Edema que reduce el paso de aire':n===59?'Edema supraglótico':n===57?'Edema y secreciones':'Estrechamiento subglótico')
else {let rev=is(51,55,61,67,76,82,200,201,206);pair(ring(rev?15:39,false),ring(rev?37:13,false),rev?'Broncoespasmo':'Bronquio abierto',rev?'Tras la broncodilatación':'Menor paso de aire')}
}else if(n>=153&&n<=195){
let chronic=is(166,172,174,180,189),abs=is(168,171,173,182,190,194),load=is(167,175,184,187),dead=is(183,186,192,195),silent=is(177,178,181),wear=n<164,brief=is(179,188,193,176)
tip=wear?'Superficie dental':load?'Sobrecarga oclusal':abs||chronic?'Infección apical':silent?'Lesión periapical':'Respuesta de la pulpa'
let lab=wear?(is(153,156,158)?'Desgaste por contacto':is(154,162)?'Fricción externa':n===160?'Hipótesis de flexión':n===163?'Lesión cervical':'Disolución por ácido'):dead?'Pulpa sin respuesta':load?'Contacto alto':chronic?'Trayecto de drenaje':abs?'Acumulación de pus':silent?'Pérdida de hueso apical':n===176?'Dentina expuesta':'Pulpa inflamada'
let x=n===176?-26:wear?(is(154,160,162,163)?-26:0):0,y=wear?(x?-6:-49):load?-60:abs||chronic||silent?51:n===176?-6:-15
pair(tooth(n)+l('M'+x+' '+y+'L80 '+y+'L103 0',ink,1.7)+c(x,y,5,teal),c(0,0,66,white)+tag('g','clip-path="url(#lens)"',g(-x*2,-y*2,2,tooth(n)))+tag('circle','r="65" stroke="'+teal+'" stroke-width="3" fill="none"'),lab,wear?'Detalle del tejido afectado':chronic?'Salida del exudado':abs?'Inflamación alrededor de la raíz':silent?'Zona radiolúcida en la imagen':load?'Dolor al morder':dead?'Necrosis pulpar':brief?'Dolor breve ante el estímulo':'Dolor persistente')
}
else if(n>=98&&n<=106||n===207){
let hellp=is(99,104),gest=is(100,101,103,105)
tip=hellp?'Síndrome HELLP':gest?'Momento de aparición':'Hipertensión en el embarazo'
pair(p('M-15 -67Q-53 -31 -56 4Q-63 55 -18 63Q35 70 51 30Q69 -13 28 -39L27 -67','url(#tissue)')+c(0,10,43,'#ffe2c8')+g(-7,0,.79,c(-7,-11,22,skin)+l('M-19 13Q-27 55 13 37L28 23L8 18','#c07662',15)+l('M-12 18L12 8',skin,9))+l('M-35 -17Q-49 12 -31 36',red,8),hellp?dots(3,j=>g(j*48-48,-20,1,c(0,0,21,red)+c(0,0,12,rose)))+dots(2,j=>g(j*42-21,24,1,p('M-8 1L-4 -7L5 -5L10 4L-2 10Z','#7654aa'))) +t(0,58,'Plaquetas en violeta',ink,14):gest?box(-68,-51,136,104,10,white)+box(-68,-51,136,24,6,teal)+t(0,26,'20',ink,42):c(0,0,60,white)+l('M-43 6A44 44 0 1 1 43 6',teal,7)+l('M0 0L32 -30',red,5)+c(0,0,6,ink)+t(0,32,'Presión',ink),hellp?'Hemólisis y lesión hepática':gest?'Referencia en semanas':'Presión arterial elevada',hellp?'Trombocitopenia':n===101?'Antes de la semana 20':gest?'Desde la semana 20':'Valorar afectación de órganos')
}else if(n>=90&&n<=94||n>=148&&n<=152){
let alk=is(93,148,150,152),resp=is(91,93,149,151)
tip=resp?'Componente respiratorio':'Componente metabólico'
pair(resp?lung:box(-27,-55,54,113,24,white)+p('M-20 -17H20V29A20 20 0 0 1 -20 29Z',red)+box(-32,-60,64,17,6,teal)+dots(5,i=>c(i%2*16-8,i*11-10,4,rose)),c(0,0,60,white)+t(0,-8,'pH',ink,32)+arrow(0,34,alk?-90:90),resp?(alk?'Eliminación de CO₂':'Retención de CO₂'):(alk?'Bicarbonato elevado':'Bicarbonato bajo'),alk?'Tendencia a la alcalemia':'Tendencia a la acidemia')
}else if(n===196){pair(pill,stomach,'Diclofenaco sistémico','Riesgo de lesión digestiva');tip='Antecedente de úlcera'}
else if(n>=119&&n<=142||is(145,203,204)){
const bed=box(-80,-8,160,41,8,white)+box(-80,8,160,14,3,teal)+l('M-79 -40V44M78 -24V44',ink,6)+c(-52,-21,16,skin)+p('M-33 -6Q-3 -49 60 -18L75 -6Z','#62afa9')
const vial=box(-28,-41,56,96,10,white)+box(-21,-52,42,14,2,blue)+box(-27,-21,54,49,0,'#c7e9ec')+l('M-13 4H13M0 -9V17',teal,7)
const graph=l('M-57 -51V46H64',ink,3)+dots(3,j=>box(j*38-41,14-j*23,24,31+j*23,3,j===2?teal:'#77c8c1'))
const staff=g(0,0,.77,bust(1,dark,white,true)),patient=g(0,0,.77,bust(-1,'#81503d',teal,false))
const group=g(-40,0,.63,patient)+g(30,0,.63,staff)
const bell=p('M-52 30L-39 12Q-43 -44 0 -46Q43 -44 39 12L52 30Z','#e59a27')+c(0,41,10,ink)+l('M-55 -42L-68 -50M55 -42L68 -50M0 -52V-66',red,5)
const thermometer=box(-13,-59,26,100,13,white)+c(0,38,23,white)+c(0,38,15,red)+l('M0 38V-35',red,9)+dots(5,j=>l('M16 '+(16-15*j)+'h10',ink,3))
const bin=box(-42,-38,84,92,9,teal)+box(-50,-47,100,12,2,ink)+l('M-15 -47V-56H15V-47',ink,4)+t(0,23,'!',white,42)
const bag=box(-38,-54,76,92,12,white)+box(-32,-27,64,59,7,'#77cfe5')+l('M0 38V57Q0 69 30 60',teal,4)+dots(4,j=>l('M19 '+(j*15-20)+'h12',ink))
const mouth=p('M-70 -7Q-21 -43 0 -28Q21 -43 70 -7Q-2 88 -70 -7','url(#tissue)')+p('M-57 -4Q0 -11 57 -4Q0 59 -57 -4',dark)+p('M-32 17Q0 -4 32 17Q0 45 -32 17',rose)
const m={
119:['Propofol',vial,lung,'Anestésico intravenoso','Vigilar la respiración'],120:['Insulina',vial,sheet,'Medicamento de alto riesgo','Verificar las unidades'],
121:['Mejora de la atención',group,graph,'Identificar el problema','Medir el efecto del cambio'],
122:['Liderazgo autocrático',staff,group,'El jefe decide','El equipo recibe las tareas'],
123:['Diseño experimental',sheet,group,'Asignar protocolos','Comparar resultados'],
124:['Plan de enseñanza',sheet,staff,'Establecer el objetivo','Elegir cómo enseñar'],
126:['Seguridad del paciente',vial,staff,'Medicamento de alto riesgo','Manejo asistencial'],
127:['Identificación del paciente',patient,sheet,'Datos de la persona','Verificar la identidad'],
128:['Evaluación del cuidado',staff,graph,'Realizar la intervención','Medir la respuesta'],
129:['Pérdida de volumen',bed,bag,'Disminuye el retorno venoso','Reponer el volumen circulante'],
130:['Hipertermia',thermometer,sheet,'Temperatura elevada','Documentar signos y causa'],
131:['Enema evacuante',bag,bed,'Indicación individualizada','Facilitar la evacuación'],
132:['Residuos sanitarios',bin,g(-29,0,.7,bin)+g(39,0,.7,bin),'Punto de generación','Acopio intermedio'],
133:['Ocupación hospitalaria',bed,graph,'Días-cama ocupados','Dividir por los disponibles × 100'],
134:['Diseño del estudio',sheet,graph,'Elegir la escala','Medir la ansiedad'],
135:['Asignación aleatoria',group,g(0,-34,.51,group)+g(0,34,.51,group),'Participantes incluidos','Distribución al azar'],
136:['Seguimiento prospectivo',bed,sheet,'Inicio sin úlceras','Registrar nuevos casos'],
137:['Vigilancia epidemiológica',patient,bell,'Parálisis flácida aguda','Activar la notificación'],
138:['Autocuidado',patient,staff,'Necesidades sin cubrir','Apoyo de enfermería'],
139:['Recuperación funcional',patient,graph,'Tras la cirugía axilar','Carga progresiva'],
140:['Triaje respiratorio',patient,staff,'Detectar tos al ingreso','Priorizar la atención'],
141:['Alerta y acción',bell,sheet,'Evento prioritario','Registro y respuesta'],
142:['Visita domiciliaria',sheet,group,'Comparar metas y resultados','Acordar ajustes'],
145:['Resolución de problemas',l('M-48 36L49 -29',teal,13),c(0,0,39,'#e5a242')+l('M-37 0H37M0 -37V37',white,4),'Uso de una herramienta','Alcanzar la meta'],
203:['Sequedad bucal',mouth,mouth+l('M-24 -12V-53M0 -12V-65M24 -12V-53',blue,4),'Respiración por la boca','Evaporación de humedad'],
204:['Candidiasis oral',mouth,mouth+dots(7,j=>c(j*7-21,j%2?13:19,5,white)),'Menor defensa local','Placas blanquecinas']}
let [name,u,v,s1,s2]=m[n];tip=name;pair(u,v,s1,s2)
}

else if(kind){
tip=title;let cell=c(0,0,59,'#a4dace')+c(-9,8,26,teal)+c(-14,2,10,'#7ad5c5')+dots(7,j=>c(24*Math.cos(j)+9,31*Math.sin(j),4,white))
let blood=box(-103,-37,206,74,34,'#f9b4ad')+box(-103,-27,206,54,27,'#b63a49')+dots(4,j=>c(j*46-69,0,17,rose)+c(j*46-69,0,10,'#ce4752'))+dots(kind==='low'?2:10,j=>pop(c(-83+j*18,j%2?16:-16,4,'#ffe56b'),j*.45))
let nerve=dots(5,j=>l('M-86 '+(j*10-20)+'Q-35 6 0 0L86 '+(j*13-26),'#c58224',3))+dots(4,j=>box(-64+34*j,-11,28,22,11,'#efbb57'))
let eye=c(0,0,62,white)+c(0,0,51,'#f6a17c')+l('M-48 5Q-16 16 -10 -12L12 -39M-13 5L23 15L35 30M-1 -22L36 -5',red,4)+c(-36,7,10,sand)
pair(kind==='drug'?pill:kind==='hands'?sheet:blood,({eye,nerve,air:lung,drug:blood,hands:blood,low:nerve,ins:cell,high:cell})[kind]||cell,a,b,.97)
}else return ''
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" role="img" aria-label="'+tip+' · '+label+' · '+sub+'"><defs>'+grad('tissue','#ffd7bd','#df716e')+grad('skin','#ffdfbd','#dc9169')+grad('mus','#fba88c','#be4353')+grad('pain','#ef381c','#ef381c00')+'<clipPath id="lens"><circle r="64"/></clipPath></defs>'+box(0,0,640,250,20,'#e6f4f4')+box(0,0,640,37,12,ink)+box(0,24,640,13,0,ink)+t(320,25,tip,white,19)+art+box(12,206,286,34,10,white)+box(342,206,286,34,10,white)+t(155,229,label,ink,Math.min(18,490/label.length))+t(485,229,sub,teal,Math.min(18,490/sub.length))+'</svg>'
}
})()



;DIBUJOS.R.atresia=()=>'<svg viewBox="0 0 520 226" role="img" aria-label="Comparación entre esófago continuo y atresia esofágica">'+[0,1].map(n=>{
let x=n*260,s=n?'M84 43V97':'M84 43V161',t=n?'M84 133V161':'M84 139V161'
return '<g transform="translate('+x+' 0)"><rect x="4" y="2" rx="14" width="250" height="220" fill="'+(n?'#fff4ee':'#e2f5f3')+'"/><text x="129" y="26" text-anchor="middle" style="font: bold 15px Arial">'+(n?'Atresia esofágica':'Esófago continuo')+'</text>'+
'<path d="M76 149 C76 173 57 178 50 181 Q37 189 46 202 L58 198 Q55 190 68 188 C85 185 93 208 126 197 C164 185 158 128 124 132 C108 133 96 154 92 142 Z" fill="#eea08c" stroke="#aa594f" stroke-width="2"/>'+
[s,t].map(d=>'<path d="'+d+'" stroke="#aa594f" stroke-width="19" stroke-linecap="round"/><path d="'+d+'" stroke="#f3ad99" stroke-width="15" stroke-linecap="round"/>').join('')+
'<path d="M84 44V'+(n?94:173)+'" stroke="#056da0" fill="none" class="tr" pathLength="1" stroke-width="3.5" style="--i:1;--t:1.1s"/><path transform="translate(84 '+(n?94:173)+')" d="M-5 -8L0 0L5 -8" stroke="#056da0" fill="none" stroke-width="3" class="ap" style="--i:5"/><g style="font:13px Arial;--i:5" class="ap"><path d="M100 55H119" stroke="#497287"/><text x="124" y="59">Líquido</text><text x="124" y="74">amniótico</text><path d="M99 98H119" stroke="#497287"/><text x="124" y="102">'+(n?'Saco ciego':'Paso libre')+'</text><path d="M149 166H164" stroke="#497287"/><text x="168" y="170">Estómago</text></g></g>'}).join('')+'</svg>'

};if(globalThis.DIBUJOS)iniciarAtlas();else document.addEventListener('DOMContentLoaded',iniciarAtlas,{once:true})}
