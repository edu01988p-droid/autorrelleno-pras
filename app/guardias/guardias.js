/* Prasy · guardias: pinta tus turnos, suma tus horas y mira la semana epidemiológica. Todo queda en este aparato. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),K='prasyGuardias',PL=PrasyPlan;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
/* clave: nombre, rótulo corto, horas, a cuántas horas de la entrada empieza */
const T={g24:['Guardia de 24 horas','24 h',24,0],dia:['Turno de día','Día',12,0],noc:['Turno de noche','Noc',12,12],jor:['Jornada de 8 horas','8 h',8,0],lla:['De llamada','Llam',0,0],lib:['Libre o vacaciones','Libre',0,0]};
const dos=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${dos(d.getMonth()+1)}-${dos(d.getDate())}`,de=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},mas=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x},pl=(n,u,v)=>`${n} ${n===1?u:v}`;
let G={d:{},h:'08:00'};try{const x=JSON.parse(localStorage.getItem(K)||'null');if(x&&x.d&&typeof x.d==='object')G={d:x.d,h:/^\d\d:\d\d$/.test(x.h)?x.h:'08:00'}}catch{}
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(G))}catch{di('Este navegador no deja guardar. Abre la página en Chrome o Safari.')}};
const hoy=()=>iso(new Date()),di=t=>{$('#msg').textContent=t};let mes=hoy().slice(0,7),pin='g24';
/* semana epidemiológica: va de domingo a sábado y pertenece al año de su miércoles */
const se=dom=>{const m=mas(dom,3),e=new Date(m.getFullYear(),0,1,12);return Math.floor(Math.round((m-e)/864e5)/7)+1};
const nomMes=m=>`${MES[+m.slice(5)-1]} de ${m.slice(0,4)}`,corre=n=>{mes=iso(new Date(+mes.slice(0,4),+mes.slice(5)-1+n,1,12)).slice(0,7);pinta()};
const semanas=()=>{const u=new Date(+mes.slice(0,4),+mes.slice(5)-1,1,12),fin=new Date(+mes.slice(0,4),+mes.slice(5),0,12),r=[];for(let d=mas(u,-u.getDay());d<=fin;d=mas(d,7))r.push(d);return r};
const delMes=()=>Object.keys(G.d).filter(f=>f.startsWith(mes)&&T[G.d[f]]).sort(),turno=f=>['g24','dia','noc','jor','lla'].includes(G.d[f]);
function entra(f){const[h,m]=G.h.split(':').map(Number),d=de(f);d.setHours(h+T[G.d[f]][3],m,0,0);return d}
function totales(){const l=delMes(),c=k=>l.filter(f=>G.d[f]===k).length;return[['Horas del mes',l.reduce((a,f)=>a+T[G.d[f]][2],0)+' h'],...Object.keys(T).filter(c).map(k=>[T[k][0],pl(c(k),'día','días')]),['Guardias en sábado o domingo',l.filter(f=>['g24','dia','noc'].includes(G.d[f])&&[0,6].includes(de(f).getDay())).length]]}
function pinta(){$('#mes').textContent=nomMes(mes);
 $('#pin').innerHTML=Object.entries(T).map(([k,t])=>`<button type="button" class="c-${k}" data-k="${k}" aria-pressed="${k===pin}">${t[0]}</button>`).join('');
 $('#cal').innerHTML='<span class="se">SE</span>'+['D','L','M','M','J','V','S'].map(x=>`<span aria-hidden="true">${x}</span>`).join('')+semanas().map(s=>`<span class="se" title="Semana epidemiológica">${se(s)}</span>`+Array.from({length:7},(_,i)=>{const d=mas(s,i),f=iso(d);if(!f.startsWith(mes))return'<i></i>';const k=T[G.d[f]]?G.d[f]:'',c=[k&&'c-'+k,f===hoy()&&'hoy'].filter(Boolean).join(' ');return`<button type="button" data-f="${f}"${k?` class="${c}"`:f===hoy()?' class="hoy" style="--c:var(--claro);--t:var(--tinta)"':''} aria-label="${DS[i]} ${d.getDate()}: ${k?T[k][0]:'sin turno'}"><span>${d.getDate()}</span><small>${k?T[k][1]:''}</small></button>`}).join('')).join('');
 const p=Object.keys(G.d).filter(turno).sort().find(f=>{const e=entra(f);return e>new Date()}),b=$('#proxB'),t=$('#proxT');
 if(p){const n=Math.round((de(p)-de(hoy()))/864e5);b.textContent=n===0?'Hoy':n===1?'Mañana':`En ${n} días`;const e=entra(p),x=de(iso(e));t.textContent=`${T[G.d[p]][0]}, ${DS[x.getDay()]} ${x.getDate()} de ${MES[x.getMonth()]} a las ${dos(e.getHours())}:${dos(e.getMinutes())}.`}else{b.textContent='Sin turnos';t.textContent='Elige un turno y toca los días para anotarlo.'}
 $('#tot').innerHTML=totales().map(([a,c])=>`<div><dt>${a}</dt><dd>${c}</dd></div>`).join('');for(const s of['#imprime','#ics','#excel','#copia','#limpia'])$(s).disabled=!delMes().length}
$('#pin').onclick=ev=>{const b=ev.target.closest('[data-k]');if(!b)return;pin=b.dataset.k;pinta();$(`#pin [data-k=${pin}]`).focus({preventScroll:true})};
$('#cal').onclick=ev=>{const b=ev.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;if(G.d[f]===pin)delete G.d[f];else G.d[f]=pin;guarda();di('');pinta();$(`[data-f="${f}"]`).focus({preventScroll:true})};
$('#ant').onclick=()=>corre(-1);$('#sig').onclick=()=>corre(1);
$('#hora').value=G.h;$('#hora').onchange=ev=>{if(ev.target.value){G.h=ev.target.value;guarda();pinta()}};
/* repite desde el último turno de ese tipo, sin tapar lo ya anotado */
$('#repite').onclick=()=>{const n=+$('#cada').value,l=delMes().filter(f=>G.d[f]===pin),nm=T[pin][0].toLowerCase();if(!l.length)return di(`Primero marca un día con «${T[pin][0]}».`);let c=0,s=0;for(let d=mas(de(l.at(-1)),n);iso(d).startsWith(mes);d=mas(d,n)){const f=iso(d);if(G.d[f])s++;else{G.d[f]=pin;c++}}guarda();pinta();di(c?`Agregué ${pl(c,'día','días')} de ${nm}.${s?` Dejé igual ${s} que ya ${s===1?'tenía':'tenían'} otro turno.`:''}`:'No quedan días libres este mes con ese intervalo.')};
let antes=null;$('#limpia').onclick=()=>{antes={...G.d};for(const f of delMes())delete G.d[f];guarda();pinta();di('Mes borrado.');$('#vuelve').hidden=false};$('#vuelve').onclick=()=>{if(antes)G.d=antes;antes=null;$('#vuelve').hidden=true;guarda();pinta();di('Recuperado.')};
const frase=f=>`${DS[de(f).getDay()]} ${de(f).getDate()}: ${T[G.d[f]][0]}`;
$('#copia').onclick=async()=>{try{await navigator.clipboard.writeText([`Mis turnos de ${nomMes(mes)}`,...delMes().map(frase),`Total: ${totales()[0][1]}`].join('\n'));di('Copiado. Pégalo en WhatsApp o donde quieras.')}catch{di('El navegador no dejó copiar.')}};
const baja=(b,n)=>{const a=D.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
/* con Premium: los botones llevan data-prem y premium.js los atiende antes */
$('#ics').onclick=()=>{const u=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),dia=d=>iso(d).replace(/-/g,''),l=delMes(),x=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Guardias//ES'];
 for(const f of l){const t=T[G.d[f]],e=entra(f);x.push('BEGIN:VEVENT',`UID:prasy-guardia-${f}@prasy`,`DTSTAMP:${u(new Date())}`,...(t[2]?[`DTSTART:${u(e)}`,`DTEND:${u(new Date(+e+t[2]*36e5))}`]:[`DTSTART;VALUE=DATE:${dia(de(f))}`,`DTEND;VALUE=DATE:${dia(mas(de(f),1))}`]),`SUMMARY:${t[0]}`,...(t[2]?['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${t[0]}`,'TRIGGER:-PT12H','END:VALARM']:[]),'END:VEVENT')}
 x.push('END:VCALENDAR');baja(new Blob([x.join('\r\n')],{type:'text/calendar'}),`Turnos de ${nomMes(mes)}.ics`);di('Descargado. Ábrelo y tu calendario te avisará 12 horas antes.')};
$('#excel').onclick=()=>{const n=a=>Object.assign(a,{negrita:1});baja(PrasyExcel.crear([{nombre:'Turnos',anchos:[14,14,30,10,10],filas:[[`Turnos de ${nomMes(mes)}`],n(['Fecha','Día','Turno','Entrada','Horas']),...delMes().map(f=>{const e=entra(f),t=T[G.d[f]];return[f.split('-').reverse().join('/'),DS[de(f).getDay()],t[0],t[2]?`${dos(e.getHours())}:${dos(e.getMinutes())}`:'',t[2]||'']}),n(['Total','','','',delMes().reduce((a,f)=>a+T[G.d[f]][2],0)])]}]),`Turnos de ${nomMes(mes)}.xlsx`);di('Excel descargado.')};
$('#imprime').onclick=()=>{$('#informe').innerHTML=`<h1>Turnos de ${nomMes(mes)}</h1><table class="cg"><thead><tr><th>SE</th>${DS.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${semanas().map(s=>`<tr><td>${se(s)}</td>${Array.from({length:7},(_,i)=>{const d=mas(s,i),f=iso(d);return`<td>${f.startsWith(mes)?`<b>${d.getDate()}</b><br>${T[G.d[f]]?T[G.d[f]][0]:''}`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table><h2>Totales</h2><table class="r"><tbody>${totales().map(([a,c])=>`<tr><td>${a}</td><td>${c}</td></tr>`).join('')}</tbody></table>`;const t=D.title;D.title=`Turnos de ${nomMes(mes)}`;window.print();D.title=t;$('#informe').innerHTML=''};
pinta();addEventListener('pageshow',ev=>{if(ev.persisted)pinta()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
