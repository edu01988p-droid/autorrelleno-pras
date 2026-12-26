/* Prasy · contador: respiraciones, pulso, goteo y contracciones, tocando la pantalla. No guarda nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],M=['resp','pulso','goteo','contra'];let k='resp';
const vib=n=>{try{navigator.vibrate?.(n)}catch{}},vivo=()=>performance.now();
let luz=null;const despierta=async si=>{try{if(si)luz=await navigator.wakeLock?.request('screen');else{await luz?.release();luz=null}}catch{}};
const va=()=>{let h=location.hash.slice(1);k=M.includes(h)?h:'resp';for(const b of $$('#pes [role=tab]')){const s=b.dataset.k===k;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1}for(const m of M)$('#p-'+m).hidden=m!==k;if(k!=='goteo')para()};
$('#pes').onclick=e=>{const b=e.target.closest('[data-k]');if(b){history.replaceState(null,'','#'+b.dataset.k);va()}};
$('#pes').onkeydown=e=>{const n={ArrowRight:1,ArrowLeft:-1}[e.key];if(!n)return;e.preventDefault();const l=$$('#pes [role=tab]'),b=l[(l.indexOf(D.activeElement)+n+l.length)%l.length];b.click();b.focus()};addEventListener('hashchange',va);
/* respiraciones: un minuto entero, como pide AIEPI. El primer toque arranca el reloj */
let R=null,tR=0;const LIM={a:[60,'menor de 2 meses'],b:[50,'de 2 a 11 meses'],c:[40,'de 1 a 4 años']};
const rPinta=()=>{const q=R?Math.max(0,60-(vivo()-R.t)/1000):60;$('#rN').textContent=R?R.n:'0';$('#rS').textContent=R?`${Math.ceil(q)} s`:'Toca con la primera respiración';$('#rB').style.setProperty('--g',R?1-q/60:0);if(R&&q<=0)rFin()};
const rFin=()=>{clearInterval(tR);const n=R.n,d=$('#rE').value,l=LIM[d];R=null;vib([200,100,200]);despierta(false);$('#rB').disabled=true;setTimeout(()=>$('#rB').disabled=false,1200);$('#rB').style.setProperty('--g',0);$('#rS').textContent='Toca para contar otra vez';
 $('#rR').className='sale '+(l&&n>=l[0]?'mal':'');$('#rR').innerHTML=`<b>${n} por minuto</b>${l?(n>=l[0]?`Es respiración rápida: ${l[1]}, desde ${l[0]}.${d==='a'?' Vuelve a contar para confirmar.':''}`:`No es rápida: ${l[1]}, rápida desde ${l[0]}.`):''}`;$('#rN').textContent=n};
$('#rB').onclick=()=>{if(!R){R={t:vivo(),n:1};$('#rR').textContent='';despierta(true);clearInterval(tR);tR=setInterval(rPinta,200)}else R.n++;vib(12);rPinta()};$('#rX').onclick=()=>{clearInterval(tR);R=null;despierta(false);$('#rR').textContent='';rPinta()};
/* pulso: promedio de los últimos toques; una pausa de 3 segundos empieza de nuevo */
let U=[];$('#uB').onclick=()=>{const t=vivo();if(U.length&&t-U.at(-1)>3000)U=[];U.push(t);if(U.length>16)U.shift();vib(12);const n=U.length;$('#uN').textContent=n<4?'…':Math.round(6e4*(n-1)/(U.at(-1)-U[0]));$('#uS').textContent=n<4?`Sigue tocando, ${n} de 4`:n<12?'Sigue para afinar':'latidos por minuto'};$('#uX').onclick=()=>{U=[];$('#uN').textContent='0';$('#uS').textContent='Toca con cada latido'};
/* goteo: mL × gotas por mL entre minutos. La gota cae al ritmo para comparar con la cámara */
let G=0,an=0,sig=0;const num=v=>parseFloat(String(v).replace(',','.'));
const gota=()=>{const g=$('#gt');g.classList.remove('cae');void g.getBoundingClientRect();g.classList.add('cae')};
const para=()=>{cancelAnimationFrame(an);an=0;$('#gB').textContent='Ver el ritmo';despierta(false)};
const calc=()=>{const v=num($('#gV').value),h=num($('#gH').value),f=+$('#gF').value;G=v>0&&v<=5000&&h>0&&h<=48?v*f/(h*60):0;const r=Math.round(G);$('#gR').innerHTML=G?`<b>${r<1?'Menos de 1':r} ${f===60?(r===1?'microgota':'microgotas'):(r===1?'gota':'gotas')} por minuto</b>${r>=1?`Son ${Math.round(r/4)} en 15 segundos. `:''}Pasan ${Math.round(v/h*10)/10} mL por hora.`.replace(/(\d)\.(\d)/g,'$1,$2'):'';$('#gB').disabled=!G||G>400;if(an)para()};
for(const i of['#gV','#gH','#gF'])$(i).oninput=calc;
const paso=t=>{if(!an)return;if(t>=sig){gota();sig=Math.max(sig+6e4/G,t)}an=requestAnimationFrame(paso)};
$('#gB').onclick=()=>{if(an)return para();$('#gB').textContent='Parar';despierta(true);sig=vivo();an=requestAnimationFrame(paso)};
/* contracciones: empieza y termina. Cuenta las de los últimos 10 minutos */
let C=[],tC=0;const seg=n=>n<60?`${Math.round(n)} s`:`${Math.floor(n/60)} min ${Math.round(n%60)} s`;
const cPinta=()=>{const u=C.at(-1),en=u&&!u.f,a=vivo();$('#cN').textContent=en?seg((a-u.i)/1000):C.length?seg((a-u.i)/1000):'0 s';$('#cS').textContent=en?'Toca cuando termine':C.length?'desde que empezó la última. Toca al empezar otra':'Toca cuando empiece';$('#cB').classList.toggle('en',!!en);
 const f=C.filter(c=>c.f),z=C.filter(c=>a-c.i<=6e5),obs=C.length?(a-C[0].i)/6e4:0;$('#cR').innerHTML=C.length?`<b>${z.length} en ${obs>=10?'los últimos 10 minutos':`${Math.max(1,Math.floor(obs))} min de observación`}</b>${f.length?`Duran ${seg(f.reduce((s,c)=>s+c.f-c.i,0)/f.length/1000)} en promedio.`:''}${obs<10?' Observa 10 minutos completos.':''}`:'';$('#cL').innerHTML=[...f].reverse().slice(0,8).map(c=>{const j=C.indexOf(c);return`<li><b>${seg((c.f-c.i)/1000)}</b>${j?`${seg((c.i-C[j-1].i)/1000)} después de la anterior`:'La primera'}</li>`}).join('')};
$('#cB').onclick=()=>{const u=C.at(-1),t=vivo();if(u&&!u.f){if(t-u.i<1500)return;u.f=t}else{C.push({i:t,f:0});despierta(true)}vib(20);if(!tC)tC=setInterval(cPinta,500);cPinta()};$('#cX').onclick=()=>{C=[];clearInterval(tC);tC=0;despierta(false);cPinta()};
va();rPinta();calc();cPinta();if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
