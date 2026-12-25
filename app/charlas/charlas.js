/* Prasy · charlas para la sala de espera: los mismos temas de la hoja del paciente, a pantalla completa. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),{T}=globalThis.HojaTemas,{pic,e,fecha}=globalThis.HojaPapel,quieto=D.documentElement.classList.contains('quieto');
let t=T[0],L=[],i=0,luz=null;
const lee=k=>{try{return localStorage.getItem(k)||''}catch{return''}},pon=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const arma=t=>[{c:'tapa',p:t.i,x:t.t},{c:'preg',x:t.q[0]},...t.h.map((x,n)=>({p:x[0],x:x[1],a:t.num?`Paso ${n+1}`:''})),...(t.d?[{x:t.d,l:1}]:[]),{c:/^Tenga/.test(t.vt||'')?'preg':'mal',p:'alerta',x:(t.vt||'Vaya de inmediato al centro de salud si')+'…',solo:1},...t.v.map(x=>({p:x[0],x:x[1],mal:1})),{c:'preg',x:t.q[1]},{rep:1}];
function elige(k,mueve){t=T.find(x=>x.k===k)||T[0];L=arma(t);$('#temas').querySelectorAll('button').forEach(b=>{const si=b.dataset.k===t.k;b.setAttribute('aria-pressed',si);if(si&&mueve)b.scrollIntoView({inline:'center',block:'nearest',behavior:quieto?'auto':'smooth'})});
 $('#titulo').textContent=t.t;$('#aHoja').href='../hoja/#'+t.k;
 $('#guion').innerHTML=L.map((s,n)=>s.c==='tapa'||s.solo?'':`<li class="${s.c==='preg'?'preg':s.mal?'mal':''}"><button type="button" data-n="${n}">${s.rep?pic('gente')+'<span>Repaso: ¿qué significa cada dibujo?</span>':(s.p?pic(s.p):'')+`<span>${e(s.x)}</span>`}</button></li>`).join('');
 try{history.replaceState(null,'','#'+t.k)}catch{}}
function lam(s=1){const x=L[i],c=$('#lam'),d=$('#sala');d.className='sala '+(x.c||'');c.style.setProperty('--s',s);c.className='lam entra'+(x.rep?' rep':x.solo||!x.p||x.c==='tapa'?' solo':'');
 if(x.rep){const l=[...t.h.slice(0,4),...t.v.slice(0,4)];c.innerHTML=`<h2>¿Qué significa cada dibujo?</h2><ul class="repasa">${l.map((y,n)=>`<li><button type="button" data-r="${n}" aria-pressed="false" aria-label="Dibujo ${n+1}">${pic(y[0])}</button></li>`).join('')}</ul>`;c.onclick=ev=>{const b=ev.target.closest('[data-r]');if(!b)return;ev.stopPropagation();const y=l[b.dataset.r],si=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',si);b.innerHTML=si?`<span>${e(y[1])}</span>`:pic(y[0])}}
 else{c.onclick=null;const h=x.c==='tapa'?'h2':'p';c.innerHTML=(x.p?pic(x.p):'')+`<${h}>${x.a?`<small>${x.a}</small>`:''}${e(x.x)}</${h}>`;if(x.l)c.querySelector('p').style.fontSize='clamp(1.6rem,min(4.2vw,7.4vh),4.6rem)'}
 $('#ant').disabled=!i;$('#sig').disabled=i===L.length-1;$('#va').style.transform=`scaleX(${(i+1)/L.length})`}
const va=n=>{const j=Math.max(0,Math.min(L.length-1,i+n));if(j!==i){i=j;lam(n)}};
async function abre(n){i=n;const d=$('#sala');d.showModal();lam();$('#sig').focus({preventScroll:true});try{await d.requestFullscreen()}catch{}try{luz=await navigator.wakeLock.request('screen')}catch{}}
function cierra(){const d=$('#sala');if(D.fullscreenElement)D.exitFullscreen().catch(()=>{});if(d.open)d.close();try{luz&&luz.release()}catch{}luz=null}
$('#sala').addEventListener('close',cierra);D.addEventListener('fullscreenchange',()=>{if(!D.fullscreenElement&&$('#sala').open)cierra()});
$('#sala').addEventListener('click',ev=>{if(ev.target.closest('button'))return;va(ev.clientX<innerWidth*.28?-1:1)});
$('#sig').onclick=()=>va(1);$('#ant').onclick=()=>va(-1);$('#sale').onclick=cierra;$('#empieza').onclick=()=>abre(0);
D.addEventListener('keydown',ev=>{if(!$('#sala').open)return;if(['ArrowRight','ArrowDown','PageDown'].includes(ev.key)||(ev.key===' '&&!ev.target.closest('.repasa'))){ev.preventDefault();va(1)}else if(['ArrowLeft','ArrowUp','PageUp'].includes(ev.key)){ev.preventDefault();va(-1)}});
let tx=null;$('#sala').addEventListener('touchstart',ev=>{tx=ev.touches.length===1?ev.touches[0].clientX:null},{passive:true});$('#sala').addEventListener('touchend',ev=>{if(tx==null)return;const d=ev.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50){ev.preventDefault();va(d<0?1:-1)}});
$('#guion').onclick=ev=>{const b=ev.target.closest('button');if(b)abre(+b.dataset.n)};
$('#temas').innerHTML=T.map(x=>`<button type="button" data-k="${x.k}">${pic(x.i)}<span>${e(x.n)}</span></button>`).join('');$('#temas').onclick=ev=>{const b=ev.target.closest('button');if(b)elige(b.dataset.k,true)};
/* registro */
const dR=$('#dReg');dR.querySelector('.cerrar').onclick=()=>dR.close();dR.addEventListener('click',ev=>{if(ev.target===dR)dR.close()});
$('#registro').onclick=()=>{$('#rFecha').value||=new Date().toLocaleDateString('en-CA');$('#rCentro').value=lee('prasyCentro');dR.showModal()};
$('#rImprime').onclick=()=>{const v=k=>e($(k).value.trim()),c=$('#rCentro').value.trim();pon('prasyCentro',c);$('#reg').innerHTML=`<h1>Registro de actividad educativa</h1><div class="d"><p class="todo"><b>Tema:</b><span>${e(t.t)}</span></p><p><b>Fecha:</b><span>${e(fecha($('#rFecha').value))}</span></p><p><b>Hora:</b><span></span></p><p><b>Lugar:</b><span>${v('#rLugar')}</span></p><p><b>Centro de salud:</b><span>${v('#rCentro')}</span></p><p><b>Responsable:</b><span>${v('#rQuien')}</span></p><p><b>Total de asistentes:</b><span></span></p></div><table><colgroup><col style="width:9mm"><col><col style="width:13mm"><col style="width:13mm"><col style="width:40mm"><col style="width:36mm"></colgroup><thead><tr><th>N.º</th><th>Nombres y apellidos</th><th>Edad</th><th>Sexo</th><th>Comunidad o barrio</th><th>Firma o huella</th></tr></thead><tbody>${Array.from({length:22},(_,n)=>`<tr><td>${n+1}</td>${'<td></td>'.repeat(5)}</tr>`).join('')}</tbody></table><div class="f"><p>Firma y sello del responsable</p><p>Firma del representante de la comunidad</p></div>`;dR.close();window.print()};
elige(location.hash.slice(1),!!location.hash);addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k!==t.k&&T.some(x=>x.k===k))elige(k,true)});
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
