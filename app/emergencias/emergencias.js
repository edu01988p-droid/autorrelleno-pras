/* Prasy · emergencias: pasos con hora, dosis por peso y avisos. No guarda ni envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),E=window.PrasyEmergencias,B=D.body;
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const p2=n=>String(n).padStart(2,'0'),mm=s=>p2(Math.floor(s/60))+':'+p2(Math.floor(s%60)),hora=t=>{const d=new Date(t);return p2(d.getHours())+':'+p2(d.getMinutes())};
const dentro=s=>'Avisar en '+(s<60?s+' s':Math.round(s/60)+' min');
let A=null,ini=0,fin=0,reg=[],avisos=new Map(),met=0,au=null,vela=null;

/* ---------- lista ---------- */
{const g=new Map();for(const e of E)(g.get(e.g)||g.set(e.g,[]).get(e.g)).push(e);
 for(const[k,l]of g){$('#lista').append(el('h2','',k));for(const e of l){const a=el('a','',e.n);a.href=e.ir||'#'+e.id;a.dataset.id=e.id;$('#lista').append(a)}}}

/* ---------- paciente ---------- */
const num=s=>{const v=parseFloat($(s).value.trim().replace(',','.'));return isFinite(v)?v:0};
function pac(){const k=num('#kg'),a=num('#ed'),m=a*+$('#eu').value,q=num('#scq'),mal=k&&(k<.4||k>300)?'Revisa el peso.':m>1440?'Revisa la edad.':q>100?'Revisa el porcentaje.':'';
 $('#mp').textContent=mal||(k||m?'':'Escribe los datos y verás la dosis exacta.');$('#mp').classList.toggle('mal',!!mal);return mal?[0,0,0]:[k,m,q]}
function dosis(){if(!A)return;const[k,m,q]=pac();A.p.forEach((p,i)=>{const o=$('#pasos').children[i].querySelector('.do');if(!o)return;const v=p.d&&p.d(k,m,q);o.textContent=v||p.b||'';o.classList.toggle('sin',!v)})}
for(const s of['#kg','#ed','#scq'])$(s).oninput=dosis;$('#eu').onchange=dosis;

/* ---------- ficha ---------- */
function abre(id,foco){const e=E.find(x=>x.id===id&&x.p),ancho=matchMedia('(min-width:901px)').matches;
 if(!e&&!ancho){B.className='sinf';A=null;D.title='Emergencias · Prasy';$('#lista').querySelectorAll('[aria-current]').forEach(a=>a.removeAttribute('aria-current'));return}
 const n=e||E[0];B.className='con';if(A===n)return;
 if(ini&&A)reinicia();A=n;D.title=n.n+' · Emergencias · Prasy';
 for(const a of $('#lista').querySelectorAll('a'))a.dataset.id===n.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 $('#n').textContent=n.n;$('#c').textContent=n.c;$('#v').textContent=n.v;$('#x').replaceChildren(...n.x.map(t=>el('li','',t)));
 $('#f').replaceChildren(...n.f.map(([t,u])=>{const l=el('li'),a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener';l.append(a);return l}));
 $('#cq').hidden=!n.scq;const usa=n.p.some(p=>p.d&&p.d.length);$('#pac').hidden=!usa;$('#met').hidden=!n.metro;
 $('#pasos').replaceChildren(...n.p.map((p,i)=>{const l=el('li'),b=el('button','mk',i+1),t=el('div');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Hecho: '+p.t);b.onclick=()=>marca(i);
  t.append(el('h3','',p.t));if(p.d||p.b)t.append(el('strong','do'));if(p.s)t.append(el('p','de',p.s));t.append(el('p','hr'));l.append(b,t);
  if(p.r){const r=el('button','rl',dentro(p.r));r.type='button';r.setAttribute('aria-label',`Avisarme en ${p.r<60?p.r+' segundos':Math.round(p.r/60)+' minutos'}: ${p.t}`);r.onclick=()=>aviso(i);l.append(r)}return l}));
 dosis();if(foco){scrollTo(0,0);$('#ficha').focus({preventScroll:true})}}
$('#lista').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!a.hash||a.getAttribute('href')[0]!=='#')return;e.preventDefault();if(ini&&A&&a.dataset.id!==A.id&&!confirma(a))return;history.pushState(null,'',a.hash);abre(a.dataset.id,true)};
/* con el reloj andando, el primer toque avisa y el segundo cambia */
let pide=null;function confirma(a){if(pide===a){pide=null;return true}pide=a;di('El reloj está andando. Toca otra vez para cambiar.');setTimeout(()=>pide=null,5000);return false}
$('#volver').onclick=()=>{if(ini&&!confirma($('#volver')))return;reinicia();history.pushState(null,'','./');abre('');scrollTo(0,0)};
addEventListener('popstate',()=>abre(location.hash.slice(1),true));addEventListener('hashchange',()=>abre(location.hash.slice(1),true));

/* ---------- reloj ---------- */
function di(t,ms=5000){const a=$('#av');a.replaceChildren(...(t?[el('span','',t)]:[]));clearTimeout(di.t);if(t)di.t=setTimeout(()=>a.replaceChildren(),ms)}
async function despierto(){try{vela=await navigator.wakeLock?.request('screen')}catch{}}
D.addEventListener('visibilitychange',()=>{if(ini&&!fin&&D.visibilityState==='visible')despierto()});
function audio(){try{au=au||new(window.AudioContext||window.webkitAudioContext)();if(au.state==='suspended')au.resume()}catch{}}
function pip(f,t,d,v=.3){if(!au)return;const o=au.createOscillator(),g=au.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(au.destination);o.start(t);o.stop(t+d)}
function empieza(){if(ini)return;audio();ini=Date.now();reg=[[ini,'Inicio']];despierto();$('#ini').textContent='Terminar';$('#cop').hidden=false}
$('#ini').onclick=()=>{if(!ini)return empieza();if(!fin){fin=Date.now();reg.push([fin,'Fin']);avisos.clear();ritmo(false);pinta();vela?.release?.();$('#ini').hidden=$('#met').hidden=true;$('#rei').hidden=false}};
function reinicia(){ini=fin=0;reg=[];avisos.clear();ritmo(false);vela?.release?.();vela=null;$('#ini').textContent='Empezar';$('#ini').hidden=false;$('#cop').hidden=$('#rei').hidden=true;$('#met').hidden=!A?.metro;$('#cop').textContent='Copiar horas';
 [...$('#pasos').children].forEach(l=>{l.classList.remove('hecho');l.querySelector('.mk').setAttribute('aria-pressed','false');l.querySelector('.hr').textContent=''});di('');pinta()}
$('#rei').onclick=reinicia;
function marca(i){const l=$('#pasos').children[i],s=!l.classList.contains('hecho');if(fin)return;empieza();l.classList.toggle('hecho',s);l.querySelector('.mk').setAttribute('aria-pressed',s);
 if(s){const t=Date.now(),o=l.querySelector('.do');reg.push([t,A.p[i].t+(o&&!o.classList.contains('sin')&&o.textContent?': '+o.textContent:''),i]);l.querySelector('.hr').textContent=`Hecho a las ${hora(t)}, minuto ${Math.floor((t-ini)/6e4)}`;if(A.p[i].r&&!avisos.has(i))aviso(i)}
 else{reg=reg.filter(x=>x[2]!==i);l.querySelector('.hr').textContent='';avisos.delete(i);pinta()}}
function aviso(i){if(fin)return;empieza();const v=avisos.get(i);if(v&&!v.ya){avisos.delete(i);return pinta()}if(v&&v.ya)reg.push([Date.now(),'Repetido: '+A.p[i].t]);avisos.set(i,{f:Date.now()+A.p[i].r*1000,ya:false});pinta()}
function pinta(){if(!A)return;$('#tt').textContent=ini?mm(((fin||Date.now())-ini)/1000):'00:00';
 A.p.forEach((p,i)=>{if(!p.r)return;const b=$('#pasos').children[i].querySelector('.rl'),v=avisos.get(i);let t=dentro(p.r),c='rl';
  if(v){const q=(v.f-Date.now())/1000;if(q<=0){if(!v.ya){v.ya=true;di(`Ya toca: ${p.t}`,12000);navigator.vibrate?.([300,120,300]);if(au){const h=au.currentTime;pip(880,h,.22);pip(880,h+.3,.22);pip(1175,h+.6,.4)}}t='Ya toca';c+=' ya'}else{t=mm(Math.ceil(q));c+=' va'}}
  if(b.textContent!==t)b.textContent=t;if(b.className!==c)b.className=c})}
setInterval(()=>{if(ini&&!fin)pinta()},250);

/* ritmo de las compresiones: se programa con el reloj del audio para que no se atrase */
let prox=0;function ritmo(s){clearInterval(met);met=0;$('#met').setAttribute('aria-pressed',!!s);if(!s)return;audio();if(!au)return;prox=au.currentTime+.05;met=setInterval(()=>{if(prox<au.currentTime)prox=au.currentTime+.05;while(prox<au.currentTime+.9){pip(1000,prox,.06,.25);prox+=60/A.metro}},300)}
$('#met').onclick=()=>{empieza();ritmo(!met)};

$('#cop').onclick=async()=>{const t=A.n+'\n'+reg.slice().sort((a,b)=>a[0]-b[0]).map(([h,x])=>`${hora(h)}  ${x}`).join('\n');let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const a=el('textarea');a.value=t;B.append(a);a.select();try{ok=D.execCommand('copy')}catch{}a.remove()}$('#cop').textContent=ok?'Copiado':'No se pudo';setTimeout(()=>$('#cop').textContent='Copiar horas',2500)};
addEventListener('beforeunload',e=>{if(ini&&!fin)e.preventDefault()});
abre(location.hash.slice(1));
})();
