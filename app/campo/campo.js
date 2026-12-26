/* Prasy · trabajo de campo: base, pestañas y agenda. Todo queda en este aparato; no se piden datos de pacientes. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],K='prasyCampo',A=globalThis.PrasyActividades,{pic,e}=globalThis.HojaPapel;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},mas=(f,n)=>{const d=de(f);d.setDate(d.getDate()+n);return iso(d)};
const hoy=()=>iso(new Date()),pl=(n,u,v)=>`${n} ${n===1?u:v}`,esF=x=>/^\d{4}-\d\d-\d\d$/.test(x||''),nomMes=m=>`${MES[+m.slice(5)-1]} de ${m.slice(0,4)}`,corre=(m,n)=>iso(new Date(+m.slice(0,4),+m.slice(5)-1+n,1,12)).slice(0,7),may=t=>t.charAt(0).toUpperCase()+t.slice(1);
const texto=k=>{try{return localStorage.getItem(k)||''}catch{return''}},ponT=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const lee=()=>{try{const x=JSON.parse(localStorage.getItem(K)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return{}}},guarda=(k,v)=>{const x=lee();x[k]=v;try{localStorage.setItem(K,JSON.stringify(x));return true}catch{return false}};
/* semana epidemiológica: de domingo a sábado; pertenece al año de su miércoles */
const semana=f=>{const d=de(f),a=new Date(d);a.setDate(d.getDate()-d.getDay());const w=new Date(a);w.setDate(a.getDate()+3);const b=new Date(a);b.setDate(a.getDate()+6);return{n:Math.floor(Math.round((w-new Date(w.getFullYear(),0,1,12))/864e5)/7)+1,a:iso(a),b:iso(b)}};
const cor=f=>`${+f.slice(8)} de ${MES[+f.slice(5,7)-1]}`;
let av=null;const di=(t,des)=>{$('#msg').textContent=t;av=des||null;$('#desh').hidden=!des;$('#aviso').hidden=!t};
$('#desh').onclick=()=>{const f=av;di('');if(f)f()};
/* hoja lista para imprimir y su vista previa a escala */
const papel=(h,t)=>{const p=$('#papelC');p.innerHTML=h;const v=D.title;D.title=t;window.print();D.title=v};
const previa=c=>{const i=D.createElement('div');i.className='pre-i';c.append(i);const mide=()=>{const w=c.clientWidth;if(!w)return;const k=w/i.offsetWidth;i.style.transform=`scale(${k})`;c.style.height=i.offsetHeight*k+'px'};new ResizeObserver(mide).observe(c);return h=>{i.innerHTML=h;mide()}};
const cab=(t,s)=>`<header><div><h1>${t}</h1><p>${s}</p></div><p><b>Centro de salud:</b> ${e(texto('prasyCentro'))||'<i></i>'}</p><p><b>Responsable:</b> ${e(texto('prasyQuien'))||'<i></i>'}</p></header>`;
const baja=(b,n)=>{const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
const MOD={};globalThis.CA={D,$,$$,A,pic,e,MES,DS,dos,iso,de,mas,hoy,pl,esF,nomMes,corre,may,texto,ponT,lee,guarda,semana,cor,di,papel,previa,cab,baja,MOD};
const va=()=>{let k=location.hash.slice(1);if(!MOD[k])k=PrasyPlan.activo()?'agenda':'conteo';$$('#pes [role=tab]').forEach(b=>{const s=b.dataset.k===k;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;if(s)b.scrollIntoView({block:'nearest',inline:'nearest'})});$$('main>section').forEach(s=>s.hidden=s.id!=='p-'+k);di('');MOD[k]()};
$('#pes').onclick=ev=>{const b=ev.target.closest('[data-k]');if(b){history.replaceState(null,'','#'+b.dataset.k);va()}};
$('#pes').onkeydown=ev=>{const n={ArrowRight:1,ArrowLeft:-1}[ev.key];if(!n)return;const l=$$('#pes [role=tab]'),i=l.indexOf(D.activeElement);if(i<0)return;ev.preventDefault();const b=l[(i+n+l.length)%l.length];b.click();b.focus()};
addEventListener('hashchange',va);
/* el nombre del centro se escribe una vez y sirve para todas las hojas */
$$('[data-t]').forEach(i=>{i.value=texto(i.dataset.t);i.oninput=()=>{ponT(i.dataset.t,i.value.trim());$$(`[data-t="${i.dataset.t}"]`).forEach(j=>{if(j!==i)j.value=i.value});D.dispatchEvent(new Event('centro'))}});

/* ---------- agenda ---------- */
const TIPOS=[...A.TIPOS.slice(0,-1),['turno','Turno o guardia','reloj'],['informe','Entrega de informe','sobre'],['curso','Capacitación','habla'],A.TIPOS[A.TIPOS.length-1]],NOM=Object.fromEntries(TIPOS.map(t=>[t[0],t[1]])),IC=Object.fromEntries(TIPOS.map(t=>[t[0],t[2]])),HECHO=new Set(A.TIPOS.map(t=>t[0]));
const lista=()=>{const l=lee().ag;return Array.isArray(l)?l.filter(x=>x&&x.id&&esF(x.f)&&NOM[x.t]).sort((a,b)=>(a.f+(a.h||'99'))<(b.f+(b.h||'99'))?-1:1):[]},ponL=l=>guarda('ag',l.slice(-1500)),nuevo=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let mes=hoy().slice(0,7),dia='',ed=null;
const cuando=f=>{const h=hoy();return f===h?'Hoy':f===mas(h,1)?'Mañana':may(DS[de(f).getDay()])+' '+cor(f)};
const fila=x=>`<li class="${x.ok?'ok':''}"><label class="tic"><input type="checkbox" data-ok="${e(x.id)}" ${x.ok?'checked':''}><span class="oculto">Hecho: ${e(x.d||NOM[x.t])}</span></label><button type="button" data-id="${e(x.id)}">${pic(IC[x.t])}<span><strong>${e(x.d||NOM[x.t])}</strong>${[x.h,x.d?NOM[x.t]:'',e(x.l||'')].filter(Boolean).join(' · ')}${x.q?`<small>Llevar: ${e(x.q)}</small>`:''}</span></button></li>`;
function pinta(){const l=lista(),h=hoy(),s=semana(h);$('#se').textContent=`Hoy es semana epidemiológica ${s.n}: del ${cor(s.a)} al ${cor(s.b)}.`;
 $('#mes').textContent=may(nomMes(mes));if(!dia.startsWith(mes))dia='';const n0=(de(mes+'-01').getDay()+6)%7,N=new Date(+mes.slice(0,4),+mes.slice(5),0).getDate();
 $('#dias').innerHTML='<i></i>'.repeat(n0)+Array.from({length:N},(_,i)=>{const f=`${mes}-${dos(i+1)}`,c=l.filter(x=>x.f===f),k=c.length;return`<button type="button" data-d="${f}" class="${k?c.every(x=>x.ok)?'todo':'hay':''}${f===h?' hoy':''}" aria-pressed="${f===dia}" aria-label="${DS[de(f).getDay()]} ${i+1}: ${k?pl(k,'actividad','actividades'):'libre'}">${i+1}${k>1?`<em>${k}</em>`:''}</button>`}).join('');
 let g=[];if(dia)g=[[cuando(dia),l.filter(x=>x.f===dia)]];else{const p=l.filter(x=>x.f<h&&!x.ok&&x.f>=mas(h,-60));if(p.length)g.push(['Quedaron pendientes',p]);const v=l.filter(x=>x.f>=h).slice(0,40);for(const x of v){const c=cuando(x.f),u=g[g.length-1];u&&u[0]===c?u[1].push(x):g.push([c,[x]])}}
 $('#agT').textContent=dia?'Ese día':'Lo que viene';$('#agTodo').hidden=!dia;
 $('#agL').innerHTML=g.length&&g.some(x=>x[1].length)?g.map(([t,x])=>`<h3${t==='Quedaron pendientes'?' class="pen"':''}>${t}</h3><ul>${x.map(y=>fila(y)).join('')}</ul>`).join(''):`<p class="nada">${dia?'Ese día está libre.':'No tienes nada anotado. Empieza con tu próxima visita, la charla de la escuela o el día en que entregas el informe.'}</p>`;
 $('#ics').disabled=!l.some(x=>x.f>=h&&!x.ok)}
$('#ant').onclick=()=>{mes=corre(mes,-1);pinta()};$('#sig').onclick=()=>{mes=corre(mes,1);pinta()};$('#agTodo').onclick=()=>{dia='';pinta()};
$('#dias').onclick=ev=>{const b=ev.target.closest('[data-d]');if(!b)return;const f=b.dataset.d;dia=dia===f?'':f;pinta();$(`[data-d="${f}"]`).focus({preventScroll:true})};
$('#agL').onchange=ev=>{const id=ev.target.dataset.ok;if(!id)return;const l=lista(),x=l.find(y=>y.id===id),ok=ev.target.checked;if(!x)return;x.ok=ok?1:0;ponL(l);let t=ok?'Hecha.':'Vuelve a estar pendiente.';
 if(ok&&HECHO.has(x.t)&&x.f<=hoy()&&A.anota({t:x.t,f:x.f,n:null,l:x.l||'',d:x.d||''}))t='Hecha. También quedó en Actividades del mes; allí puedes poner cuántas personas fueron.';pinta();di(t);const b=$(`[data-ok="${id}"]`);if(b)b.focus({preventScroll:true})};
const dA=$('#dAg');dA.querySelector('.cerrar').onclick=()=>dA.close();dA.addEventListener('click',ev=>{if(ev.target===dA)dA.close()});$('#gT').innerHTML=TIPOS.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('');
const PI={charla:['Lavado de manos','Rotafolio, jabón'],visita:['Familias del barrio Central','Tensiómetro, balanza, fichas'],escuela:['Salud bucal en cuarto de básica','Cepillos, maqueta'],comunidad:['Comité local de salud','Acta, sala situacional'],club:['Adultos mayores','Tensiómetro, registro'],vacuna:['Refuerzo contra la influenza','Termo, paquetes fríos'],casos:['Tos de más de 15 días','Frascos, mascarillas'],minga:['Eliminar criaderos de mosquitos','Fundas, guantes'],equipo:['Sala situacional','Datos del mes'],turno:['Guardia de fin de semana',''],informe:['Informe mensual',''],curso:['Actualización de vacunas',''],otra:['¿Qué vas a hacer?','']};
const pista=()=>{const p=PI[$('#gT').value];$('#gD').placeholder=p[0];$('#gQ').placeholder=p[1]};$('#gT').onchange=pista;$('#gR').onchange=()=>$('#gVc').hidden=$('#gR').value==='0';
function abre(x){ed=x.id?x:null;$('#tAg').textContent=ed?'Cambiar':'Anotar en la agenda';$('#gT').value=x.t||'visita';$('#gD').value=x.d||'';$('#gF').value=x.f||dia||hoy();$('#gH').value=x.h||'';$('#gL').value=x.l||'';$('#gQ').value=x.q||'';$('#gR').value='0';$('#gRc').hidden=!!ed;$('#gVc').hidden=true;$('#mAg').textContent='';$('#gX').hidden=!ed;$('#gXs').hidden=!ed||!ed.s||!lista().some(y=>y.s===ed.s&&y.f>ed.f);pista();dA.showModal()}
$('#agN').onclick=()=>abre({});$('#agL').onclick=ev=>{const b=ev.target.closest('[data-id]'),x=b&&lista().find(y=>y.id===b.dataset.id);if(x)abre(x)};
$('#fAg').onsubmit=ev=>{ev.preventDefault();const f=$('#gF').value;if(!esF(f)){$('#mAg').textContent='Pon la fecha.';return}const b={t:$('#gT').value,d:$('#gD').value.trim(),h:$('#gH').value,l:$('#gL').value.trim(),q:$('#gQ').value.trim()};let l=lista(),n=1;
 if(ed)l=l.map(x=>x.id===ed.id?{...x,...b,f}:x);else{const r=$('#gR').value,s=r==='0'?'':nuevo();n=r==='0'?1:Math.max(2,Math.min(52,parseInt($('#gV').value,10)||4));for(let i=0;i<n;i++){let g=f;if(r==='m'){const o=de(f),u=new Date(o.getFullYear(),o.getMonth()+i+1,0,12).getDate();g=iso(new Date(o.getFullYear(),o.getMonth()+i,Math.min(o.getDate(),u),12))}else if(i)g=mas(f,i*+r);l.push({id:nuevo()+i,...b,f:g,...(s?{s}:{})})}}
 if(!ponL(l)){$('#mAg').textContent='Este navegador no deja guardar. Abre la página en Chrome o Safari.';return}mes=f.slice(0,7);if(dia&&dia!==f)dia='';dA.close();pinta();di(ed?'Cambio guardado.':n>1?`Anotadas ${n} fechas.`:'Anotada.')};
const quita=c=>{const a=lista();ponL(a.filter(x=>!c(x)));dA.close();pinta();di('Borrado.',()=>{ponL(a);pinta()})};$('#gX').onclick=()=>quita(x=>x.id===ed.id);$('#gXs').onclick=()=>quita(x=>x.s===ed.s&&x.f>=ed.f);
/* archivo de calendario con avisos: la página no puede avisar, el calendario del celular sí */
const ics=l=>{const q=t=>String(t).replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n'),pli=t=>{const o=[];let c='',n=0;for(const x of t){const b=new TextEncoder().encode(x).length;if(n+b>73){o.push(c);c=' ';n=1}c+=x;n+=b}o.push(c);return o.join('\r\n')},z=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Agenda//ES',...l.flatMap(x=>{const f=x.f.replace(/-/g,'');let i;if(x.h){const[a,b]=x.h.split(':').map(Number),m=Math.min(23*60+59,a*60+b+60);i=[`DTSTART:${f}T${dos(a)}${dos(b)}00`,`DTEND:${f}T${dos(Math.floor(m/60))}${dos(m%60)}00`]}else i=[`DTSTART;VALUE=DATE:${f}`,`DTEND;VALUE=DATE:${mas(x.f,1).replace(/-/g,'')}`];
  const al=t=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${q(x.d||NOM[x.t])}`,`TRIGGER:${t}`,'END:VALARM'];return['BEGIN:VEVENT',`UID:${x.id}@prasy`,`DTSTAMP:${z}`,...i,`SUMMARY:${q(x.d?`${NOM[x.t]}: ${x.d}`:NOM[x.t])}`,...(x.l?[`LOCATION:${q(x.l)}`]:[]),...(x.q?[`DESCRIPTION:${q('Llevar: '+x.q)}`]:[]),...(x.h?[...al('-P1D'),...al('-PT1H')]:al('-PT6H')),'END:VEVENT']}),'END:VCALENDAR'].map(pli).join('\r\n')+'\r\n'};
$('#ics').onclick=()=>{const l=lista().filter(x=>x.f>=hoy()&&!x.ok);baja(new Blob([ics(l)],{type:'text/calendar'}),'Agenda Prasy.ics');di(`Descargado con ${pl(l.length,'fecha','fechas')}. Ábrelo y tu calendario te avisará.`)};
$('#agI').onclick=()=>{history.replaceState(null,'','#hojas');CA.cual='crono';CA.mesH=mes;va()};
Object.assign(CA,{lista,NOM,ics,va,ponL});MOD.agenda=pinta;
PrasyPlan.cierra('agenda',$('#p-agenda'),()=>{const l=lista();if(!l.length)return null;const b=D.createElement('button');b.type='button';b.className='enlace';b.textContent=`Descargar ${pl(l.length,'fecha que ya tenías anotada','fechas que ya tenías anotadas')}`;b.onclick=()=>baja(new Blob([ics(l)],{type:'text/calendar'}),'Agenda Prasy.ics');return b});
addEventListener('pageshow',ev=>{if(ev.persisted)va()});if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
