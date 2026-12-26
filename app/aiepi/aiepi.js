/* Prasy · AIEPI de 2 meses a menor de 5 años. Reglas de «Cuadros de Procedimientos AIEPI», MSP, actualización 2017 (páginas 5 a 13, 21 a 28). No guarda nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],PL=PrasyPlan;
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return Number.isFinite(n)?n:null},r1=n=>Math.round(n*10)/10,es=n=>String(r1(n)).replace('.',',');
/* lo que se resta a la hemoglobina medida según la altura, página 13 */
const ALT=[0,0,.2,.5,.8,1.3,1.9,2.7,3.5,4.5];
/* x: lo marcado y escrito. Devuelve {fal, L:[{c:'r|a|v', t, q, h:[], s, p}], avisos} */
function clasifica(x){const L=[],av=[],on=k=>!!x[k],m=x.edad,kg=x.peso,pon=(c,t,q,h,s,p)=>{const o={c,t,q,h,s,p};L.push(o);return o};
 const pel=[['nb','no puede beber o tomar el seno'],['vo','vomita todo'],['cv','convulsiones'],['le','letárgico o inconsciente']].filter(a=>on(a[0])).map(a=>a[1]),peligro=pel.length>0;
 const amox=(lo,hi)=>kg?`${Math.round(kg*lo/2)} a ${Math.round(kg*hi/2)} mg cada 12 horas`:`${lo} a ${hi} mg/kg al día, repartidos cada 12 horas`;
 const para=kg?`Paracetamol ${Math.round(kg*10)} a ${Math.round(kg*15)} mg por dosis si pasa de 38,5 °C o molesta, cada 4 a 6 horas, máximo 4 al día`:'Paracetamol 10 a 15 mg/kg por dosis si pasa de 38,5 °C o molesta, cada 4 a 6 horas, máximo 4 al día';
 const zinc=`Zinc ${m<6?'10':'20'} mg una vez al día por 14 días`,REF='Refiere URGENTE al hospital, con las medidas de estabilización y transporte';
 if(peligro)pon('r','Enfermedad muy grave','Tiene signos de peligro: '+pel.join(', '),['Completa rápido la evaluación',...(on('cv')?['Si convulsiona ahora: diazepam intrarrectal, página 23']:[]),REF],0,5);
 /* diarrea: va antes que la tos porque la deshidratación cambia la bronquiolitis */
 let des=0;if(on('diarrea')){const g=[on('le'),on('oj'),on('bm')||on('nb'),x.pli==='2'].filter(Boolean).length,a=[on('irr')||on('le'),on('oj'),on('av')||on('bm')||on('nb'),x.pli==='1'||x.pli==='2'].filter(Boolean).length;des=g>=2?2:a>=2?1:0;
  const plC=kg?`Plan C: lactato de Ringer IV ${Math.round(kg*100)} mL en 3 horas. Primera hora ${Math.round(kg*50)} mL, segunda ${Math.round(kg*25)} mL, tercera ${Math.round(kg*25)} mL`:'Plan C: lactato de Ringer IV 100 mL/kg en 3 horas. Primera hora 50, segunda 25, tercera 25 mL/kg';
  const plB=kg?`Plan B en el centro: ${Math.round(kg*75)} mL de suero oral en 4 horas, a sorbos (de ${Math.round(kg*50)} a ${Math.round(kg*100)} mL)`:'Plan B en el centro: 75 mL/kg de suero oral en 4 horas, a sorbos';
  if(des===2)pon('r','Deshidratación grave','Dos o más signos graves',[plC,'Reevalúa cada hora. Suero oral apenas pueda beber','Sin vía IV: si hay dónde ponerla a menos de 30 minutos, refiere ya. Si no, suero oral por sonda o boca, 20 mL/kg por hora durante 6 horas','Que siga tomando el seno'],0,25);
  else if(des===1)pon('a','Deshidratación','Dos o más signos',[plB,'Si vomita, espera 10 minutos y sigue más despacio','Reevalúa a las 4 horas',zinc],5,24).b=1;
  else pon('v','Sin deshidratación','No hay signos suficientes',[`Plan A en casa: ${m<24?'50 a 100':'100 a 200'} mL después de cada deposición líquida`,'Que siga comiendo y tomando el seno',zinc],5,24);
  const d=num(x.dDia);if(d!=null&&d>14)des?pon('r','Diarrea persistente grave',`${d} días con diarrea y signos de deshidratación`,['Trata primero la deshidratación','Refiere al hospital'],0,7):pon('a','Diarrea persistente',`${d} días con diarrea`,['Vitamina A, si no la recibió en el último mes',zinc,'Explica cómo alimentarlo'],5,7);
  if(on('san')){const q=[['fa','fiebre alta'],['col','cólicos'],['dde','dolor o dificultad al orinar o defecar']].filter(a=>on(a[0])).map(a=>a[1]);q.length?pon('r','Disentería grave','Sangre en las heces y '+q.join(', '),['Trata la deshidratación antes de referir','Una dosis de antibiótico antes de referir, página 21','Refiere al hospital'],0,7):pon('a','Disentería','Sangre en las heces sin signos graves',['Trata la deshidratación','Explica cómo alimentarlo','Antibiótico solo si hay epidemia y lo indica la autoridad sanitaria'],3,7)}}
 /* tos o dificultad para respirar */
 const fr=num(x.fr),sat=num(x.sat),lim=m<12?50:40,rap=fr!=null&&fr>=lim,baja=sat!=null&&sat<90;let neuT=false;
 if(on('tos')){const crup=on('estr');
  if(on('sib')){const q=[on('tir')&&'tiraje',rap&&`${fr} respiraciones por minuto`,m<3&&'menor de 3 meses',on('pre')&&'nació prematuro',on('apn')&&'apnea',on('cia')&&'cianosis',on('nb')&&'no puede beber',des&&'deshidratación',baja&&`saturación ${sat} %`,on('soc')&&'riesgo social'].filter(Boolean);
   if(on('pri')&&on('gri')&&m<24)q.length?pon('r','Bronquiolitis grave',q.join(', '),['Oxígeno si es posible','Líquidos y seno si tolera','Suero fisiológico en la nariz cada 3 a 4 horas si está tapada',REF],0,5):pon('a','Bronquiolitis','Primer episodio con gripe previa, sin signos de gravedad',['Más líquidos y seno','Sin antibiótico, sin salbutamol y sin corticoides: no están indicados'],2,5);
   else{pon(baja?'r':'a',on('pri')?'Sibilancia, primer episodio':'Sibilancia recurrente',baja?`Saturación ${sat} %`:'No cumple para bronquiolitis',[...(baja?['Oxígeno',REF]:[]),'Broncodilatador de acción rápida, página 18',on('pri')?'Vuelve a clasificar una hora después de terminar el ciclo':'Clasifica qué tan fuerte es la crisis y trata según eso, página 18'],0,18)}}
  if(crup)pon(baja||on('cia')?'r':'a','Crup','Estridor agudo',[...(baja||on('cia')?['Oxígeno',REF]:[]),'Evita que llore o se angustie','Clasifica la gravedad y trata, página 20'],0,20);
  if(!on('sib')&&!crup){if(peligro||baja)pon('r','Enfermedad muy grave o neumonía grave',baja?`Saturación ${sat} %`:'Tos con signos de peligro',['Primera dosis de antibiótico, página 23','Oxígeno si es posible',REF],0,6);
   else if(on('tir')||rap){neuT=on('tir');pon('a','Neumonía',[on('tir')&&'Tiraje subcostal',rap&&`${fr} respiraciones por minuto (rápida desde ${lim})`].filter(Boolean).join(', '),[`Amoxicilina ${amox(80,90)}, por ${on('tir')?5:3} días`,'Mira el riesgo social antes de enviarlo a casa',...(on('tir')?['El tiraje se trata en casa solo si no hay ningún signo de peligro']:[])],3,6)}
   else{pon('v','Tos o resfriado','Sin tiraje ni respiración rápida',['Alivia la nariz tapada y la tos con un remedio casero','Sin antibiótico'],5,6);if(fr==null)av.push('Cuenta las respiraciones en un minuto: sin ese número no se descarta neumonía.')}}
  if(num(x.tDia)>21)av.push('Tos de más de 21 días: refiere para valorar asma, tosferina o tuberculosis.')}
 /* fiebre */
 const T=num(x.temp),fie=on('fiebre')||T!=null&&T>=37.5;
 if(fie){const d=num(x.fDia),q=[peligro&&'signos de peligro',on('nuc')&&'rigidez de nuca',on('tox')&&'aspecto tóxico',T!=null&&m<3&&T>=38&&`${es(T)} °C en menor de 3 meses`,T!=null&&m>=3&&m<=6&&T>=39&&`${es(T)} °C entre 3 y 6 meses`].filter(Boolean);let otra=false;
  if(q.length){pon('r',on('zm')&&on('gg')?'Malaria grave':'Enfermedad febril muy grave',q.join(', '),['Primera dosis de antibiótico, página 23',...(on('zm')&&on('gg')?['Antimalárico IM o IV, página 23, y notifica']:[]),...(T>38.5?[para]:[]),REF],0,8);otra=true}
  const ds=['ce','mi','na','er','leu'].filter(on).length,gr=['cho','hem','der','con'].some(on),al=['abd','vom','muc','irl','hep','hto'].some(on);
  if(on('zd')&&d!=null&&d>=1&&d<=7&&!on('cau')&&(ds>=2||gr||al)){otra=true;
   if(gr)pon('r','Dengue grave','Signos de gravedad',['Choque: 20 mL/kg IV en 15 a 30 minutos'+(kg?` (${Math.round(kg*20)} mL)`:'')+'. Si mejora, baja a 10 mL/kg por hora por 1 a 2 horas','Oxígeno. Nada por vía IM ni rectal','Notifica de inmediato',REF+', acompañado por personal de salud'],0,8);
   else if(al)pon('r','Dengue con signos de alarma','Tiene signos de alarma',['Lactato de Ringer o suero fisiológico 10 mL/kg en una hora'+(kg?` (${Math.round(kg*10)} mL)`:'')+'. Repite 1 o 2 veces si siguen los signos y orina menos de 1 mL/kg por hora','Nada por vía IM ni rectal','Notifica de inmediato',REF],0,8);
   else pon('a','Dengue sin signos de alarma, o chikungunya',`${ds} signos en zona de riesgo`,[...(m<12||on('soc')?['Es menor de 1 año o tiene riesgo social: obsérvalo en el día en el centro o refiere']:[]),para,'Sin ibuprofeno, diclofenaco, corticoides ni antibióticos. Nada IM ni rectal','Líquidos orales abundantes y mosquitero','Notifica'],1,8)}
  if(on('zm')&&!q.length){if(on('gg')){otra=true;pon('a','Malaria','Gota gruesa o prueba rápida positiva',['Antimalárico oral completo, página 22',...(T>38.5?[para]:[]),'Notifica'],3,8)}else av.push('Zona de malaria: haz gota gruesa o prueba rápida antes de cerrar el caso.')}
  if(on('eru')){on('cef')&&on('cat')?pon('a','Sospecha de sarampión','Erupción de la cabeza hacia abajo, con tos, catarro u ojos rojos',['Vitamina A, si no la recibió en el último mes',para,'Notifica a epidemiología'],0,9):pon('v','Otra enfermedad eruptiva','No cumple para sarampión',['Busca la causa',para],3,9);otra=true}
  if(!otra)pon('v','Fiebre','No cumple para las anteriores',[para,'Trata la causa'],3,9);
  if(d>7)av.push('Más de 7 días de fiebre: si la tuvo todos los días, refiere para evaluación.');if(on('zd')&&d==null)av.push('Escribe cuántos días lleva con fiebre: el dengue se clasifica entre el día 1 y el 7.')}
 /* oído */
 if(on('oido')){const d=num(x.oDia);if(on('mas'))pon('r','Mastoiditis','Hinchazón dolorosa detrás de la oreja',['Primera dosis de antibiótico, página 23',para,REF],0,10);
  else if(on('sup')&&d!=null&&d>=14)pon('a','Otitis media crónica',`Supura hace ${d} días`,['Enseña a secar el oído','Ciprofloxacina en gotas: 3 gotas, 3 veces al día, 14 días. Si deja de supurar, se puede parar a los 7'],5,10);
  else if(on('sup')||on('dol')){pon('a','Otitis media aguda',on('sup')?'Supuración de menos de 14 días':'Dolor de oído',[`Amoxicilina ${amox(80,90)}, por 5 días`,para,...(on('sup')?['Enseña a secar el oído']:[]),...(m>24&&!on('sup')?['Mayor de 2 años sin supuración y con buen estado: puedes tratar el dolor y dar antibiótico solo si no mejora en 3 días']:[])],5,10);if(on('sup')&&d==null)av.push('Escribe desde hace cuántos días supura: desde 14 es otitis crónica.')}
  else pon('v','No tiene otitis media','Sin dolor ni supuración',['Examina el oído: cera, cuerpo extraño, trauma u otitis externa'],0,10)}
 /* garganta */
 if(on('gar')){const f=T!=null&&T>38;if(m>=36&&f&&on('exu')&&on('gan')&&!on('tos'))pon('a','Faringoamigdalitis estreptocócica','Mayor de 3 años, fiebre, pus, ganglios y sin tos',[`Amoxicilina ${amox(50,50).replace(/^(\d+) a \1 /,'$1 ').replace('50 a 50','50')}, por 6 días`,'El antibiótico previene la fiebre reumática',para],0,10);
  else if(on('exu')||on('gan')||on('roj'))pon('v','Faringoamigdalitis viral','No cumple todo para estreptococo',['Sin antibiótico: explica por qué',para],0,10);else pon('v','No tiene faringoamigdalitis','',['Busca otra causa: duerme con la boca abierta, goteo nasal, úlceras'],0,10)}
 /* nutrición: va al final porque cualquier rojo la complica */
 const pb=m>=6?num(x.pb):null,z=x.z||'';if(on('ede')||pb!=null||z){const sev=on('ede')||z==='-4'||pb!=null&&pb<11.5,mod=z==='-3'||pb!=null&&pb<12.5;
  if(sev){const q=[m<6&&'menor de 6 meses',kg&&kg<4&&'pesa menos de 4 kg',peligro&&'signos de peligro',L.some(l=>l.c==='r')&&!peligro&&'otra clasificación grave',neuT&&'neumonía con tiraje',x.ape==='n'&&'no pasó la prueba de apetito',on('soc')&&'riesgo social'].filter(Boolean);
   if(q.length)pon('r','Desnutrición aguda severa con complicación',q.join(', '),['Notifica','Vitamina A, si no la recibió en el último mes','Primera dosis de antibiótico, página 23',REF],0,11);else{pon('a','Desnutrición aguda severa sin complicación','',['Notifica',`Amoxicilina ${amox(80,90)}, por 5 días`,'Alimento terapéutico listo para usar, página 90','Busca la causa'],7,11);if(x.ape!=='s')av.push('Haz la prueba de apetito: si no la pasa, es severa con complicación y se refiere.')}}
  else if(mod)pon('a','Desnutrición aguda moderada',pb!=null&&pb<12.5?`Perímetro braquial ${es(pb)} cm`:'Peso para la talla entre −2 y −3 DE',['Notifica','Busca la causa y corrige la alimentación','Alimento terapéutico o micronutrientes según la edad'],7,11);
  else if(z==='3'||z==='4')pon('a',z==='4'?'Obesidad':'Sobrepeso','',['Busca la causa','Menos bebidas azucaradas y comida chatarra, más juego activo'],0,11);
  else pon('v','No tiene desnutrición aguda','',['Micronutrientes según la edad'],0,11);
  if(sev&&des)av.push('Con desnutrición severa la hidratación cambia: revisa la página 24 antes de empezar.')}
 /* anemia */
 const hb=num(x.hb),al=ALT[+x.alt||0],h=hb!=null?r1(hb-al):null;if(h!=null||x.pal){const t=h!=null?`Hemoglobina ${es(hb)}${al?`, corregida ${es(h)}`:''} g/dL`:'';const pal=x.pal==='2'?'Palidez intensa':x.pal==='1'?'Palidez leve':'',q=[t,pal].filter(Boolean).join('. ');
  if(x.pal==='2'||h!=null&&h<7)pon('r','Anemia grave',q,[REF],0,13);else if(x.pal==='1'||h!=null&&h<10)pon('a','Anemia moderada',q,['Hierro por 3 meses, página 27','Entrega para 14 días','Consejería de alimentación'],14,13);else if(h!=null&&h<11)pon('a','Anemia leve',q,['Hierro o micronutrientes según la edad, página 27','Consejería de alimentación'],14,13);else pon('v','No tiene anemia',q,['Micronutrientes según la edad'],0,13)}
 /* deshidratación con otra clasificación grave: se refiere */
 const rojo=L.some(l=>l.c==='r');for(const l of L)if(l.b&&rojo)l.h.unshift('Tiene otra clasificación grave: refiere URGENTE, dando sorbos de suero oral en el camino');
 const o={r:0,a:1,v:2};L.sort((a,b)=>o[a.c]-o[b.c]);const s=L.map(l=>l.s).filter(Boolean);
 return{L,av,rojo,sig:rojo?0:s.length?Math.min(...s):0}}
globalThis.PrasyAiepi={clasifica};

const F=$('#fA'),lee=()=>{const x={};for(const i of F.elements){if(!i.name)continue;if(i.type==='checkbox'){if(i.checked)x[i.name]=true}else if(i.value!=='')x[i.name]=i.value}const a=num($('#eA').value)||0,m=num($('#eM').value)||0;x.edad=$('#eA').value===''&&$('#eM').value===''?null:Math.floor(a*12+m);x.peso=num(x.peso);
 /* lo que está dentro de una pregunta cerrada no cuenta */
 for(const f of $$('.sint'))if(!f.querySelector('[data-abre]')?.checked)for(const i of f.querySelectorAll('.den [name]'))delete x[i.name];return x};
const alerta=()=>{for(const f of $$('.sint')){const a=f.querySelector('[data-abre]');f.querySelector('.den').hidden=!a.checked}const p=['nb','vo','cv','le'].some(k=>F.elements[k].checked);$('#pel').hidden=!p;$('#sibD').hidden=!F.elements.sib.checked;$('#sanD').hidden=!F.elements.san.checked;$('#denD').hidden=!F.elements.zd.checked;$('#eruD').hidden=!F.elements.eru.checked;$('#malD').hidden=!F.elements.zm.checked;const m=lee().edad;$('#frL').textContent=m==null?'Rápida: 50 o más hasta los 11 meses, 40 o más desde el año':`A esta edad es rápida desde ${m<12?50:40}`;if(hecho){$('#res').classList.add('viejo');$('#ver').textContent='Actualizar la clasificación'}};
let hecho=false,txt='',marca='';F.oninput=alerta;
const e=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),COL={r:'Grave',a:'Tratar en el centro',v:'Cuidar en casa'};
F.onsubmit=ev=>{ev.preventDefault();const x=lee(),m=$('#mA');m.textContent='';if(x.edad==null){m.textContent='Escribe la edad.';$('#eA').focus();return}
 if(x.edad<2||x.edad>59){m.textContent=x.edad<2?'Este cuadro es desde los 2 meses. Un menor de 2 meses enfermo se evalúa con otro cuadro: ante la duda, refiere.':'Este cuadro es para menores de 5 años.';$('#eA').focus();return}
 if(x.peso!=null&&(x.peso<2||x.peso>35)){m.textContent='Revisa el peso.';F.elements.peso.focus();return}
 for(const[k,a,b,t]of[['temp',34,43,'la temperatura'],['fr',10,150,'las respiraciones'],['sat',50,100,'la saturación'],['hb',2,25,'la hemoglobina'],['pb',6,25,'el perímetro braquial']]){const v=num(x[k]);if(x[k]!=null&&(v==null||v<a||v>b)){m.textContent=`Revisa ${t}.`;F.elements[k].focus();return}}
 const r=clasifica(x);if(!r.L.length){m.textContent='Marca al menos un problema.';return}
 /* con signos de peligro o algo grave no se cobra ni se bloquea */
 if(!r.rojo){marca=marca||'a'+Date.now();if(!PL.gasta('aiepi',marca))return}
 hecho=true;$('#res').classList.remove('viejo');$('#ver').textContent='Ver la clasificación';
 const sig=r.rojo?'Refiere hoy. Primero lo rojo.':r.sig?`Control en ${r.sig===1?'1 o 2 días':r.sig+' días'}${r.L.some(l=>l.s===r.sig&&l.c==='a')?'':', si no mejora'}.`:'Control según lo que clasificaste.';
 $('#res').innerHTML=`<h2 tabindex="-1">${sig}</h2>${r.av.map(a=>`<p class="ojo">${e(a)}</p>`).join('')}<ul>${r.L.map(l=>`<li class="${l.c}"><span>${COL[l.c]}</span><h3>${e(l.t)}</h3>${l.q?`<p>${e(l.q)}</p>`:''}<ul>${l.h.map(h=>`<li>${e(h)}</li>`).join('')}</ul><small>Página ${l.p}</small></li>`).join('')}</ul><div class="vol"><h3>Que regrese de inmediato si</h3><p>Empeora, deja de comer o beber, está muy dormido, tiene fiebre o convulsiones.${x.tos?' Respira rápido o con dificultad.':''}${x.diarrea?' Hay sangre en las heces o bebe poco.':''}${r.L.some(l=>/^Dengue/.test(l.t))?' Dolor abdominal fuerte, vómito que no para, sangrado, la temperatura baja de golpe o no orina en 6 horas.':''}</p></div><div class="saca"><button class="btn suave" type="button" id="cop">Copiar</button></div><p class="msg bien" id="mC" role="status"></p>`;
 txt=[`AIEPI, ${x.edad} meses${x.peso?', '+es(x.peso)+' kg':''}`,...r.L.map(l=>`${l.t.toUpperCase()}${l.q?' ('+l.q+')':''}: ${l.h.join('. ')}.`),...r.av,sig].join('\n');
 $('#cop').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('#mC').textContent='Copiado.'}catch{$('#mC').textContent='El navegador no dejó copiar.'}};$('#res').hidden=false;$('#res h2').focus({preventScroll:true});$('#res').scrollIntoView({block:'start',behavior:D.documentElement.classList.contains('quieto')?'auto':'smooth'})};
$('#otro').onclick=()=>{F.reset();hecho=false;marca='';$('#res').hidden=true;$('#res').innerHTML='';$('#mA').textContent='';$('#ver').textContent='Ver la clasificación';alerta();scrollTo(0,0);$('#eA').focus({preventScroll:true})};
alerta();if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
