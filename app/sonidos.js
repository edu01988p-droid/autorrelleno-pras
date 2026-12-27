/* Prasy · sonidos del cuerpo. Se calculan aquí: ningún sonido es una grabación.
   Los ruidos son golpes que vibran y se apagan; los soplos, turbulencia sin los agudos que un estetoscopio no deja pasar. */
(()=>{'use strict';
const SR=22050,TAU=Math.PI*2;let sem=7;
const rnd=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
let par=true;try{par=localStorage.getItem('prasyOido')!=='a'}catch{}
const nuevo=s=>new Float32Array(Math.round(s*SR));
/* biquad: paso alto o paso bajo, en el mismo arreglo */
function filtra(b,tipo,f,q=.707){const w=TAU*Math.min(f,SR*.45)/SR,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al,k=tipo==='a'?(1+c)/2/a0:(1-c)/2/a0,B1=tipo==='a'?-2*k:2*k,A1=-2*c/a0,A2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<b.length;i++){const x=b[i],y=k*x+B1*x1+k*x2-A1*y1-A2*y2;x2=x1;x1=x;y2=y1;y1=y;b[i]=y}}
const suma=(b,t,z,a)=>{const n=b.length,i0=Math.round(t*SR);for(let i=0;i<z.length;i++)b[((i0+i)%n+n)%n]+=z[i]*a};
/* un ruido del corazón: varias vibraciones que empiezan casi juntas y bajan de tono al apagarse. [retraso, tono inicial, tono final, duración, fuerza] */
const R={1:[[0,64,46,.052,1],[.004,98,70,.044,.85],[.011,142,104,.032,.55],[.023,196,150,.022,.3],[.027,80,60,.046,.5]],
 2:[[0,92,68,.036,1],[.003,140,108,.028,.75],[.006,212,168,.018,.42],[.024,116,88,.026,.42]],
 3:[[0,46,35,.05,1],[.005,74,56,.038,.5]],4:[[0,50,38,.044,1],[.005,80,60,.034,.45]],
 ch:[[0,230,190,.01,1],[.001,390,320,.007,.6]]};
function latido(b,t,cual,a=1){const k=par&&cual!=='ch'?(cual>2?2.5:1.9):1,N=Math.round(.34*SR),z=new Float32Array(N);let m=0;
 for(const[r,f0,f1,d,g]of R[cual]){let fa=0;for(let i=Math.round(r*SR);i<N;i++){const x=Math.max(0,i/SR-r),f=(f1+(f0-f1)*Math.exp(-x/.03))*k;fa+=TAU*f/SR;const at=1-Math.exp(-x/.005);z[i]+=Math.sin(fa)*at*at*Math.exp(-Math.pow(x/d,1.25))*g}}
 for(const x of z)m=Math.max(m,Math.abs(x));suma(b,t,z,a/m)}
/* turbulencia entre lo y hi, con bordes empinados; a es su fuerza media. rug la hace áspera */
function soplo(b,t0,t1,lo,hi,a,env,rug=0,k=1){const pre=1200,N=Math.max(1,Math.round((t1-t0)*SR)),z=new Float32Array(N+pre),l=new Float32Array(N+pre),e2=x=>{let s=0;for(let i=pre;i<x.length;i++)s+=x[i]*x[i];return Math.sqrt(s/N)||1};
 if(par){lo*=k;hi*=k}
 for(let i=0;i<z.length;i++){z[i]=rnd()*2-1;l[i]=rnd()*2-1}
 filtra(z,'a',lo);filtra(z,'a',lo*.8);filtra(z,'b',hi,.54);filtra(z,'b',hi,1.31);filtra(z,'b',hi*1.25);
 const g=1/e2(z);let h=0;if(rug){filtra(l,'b',34);filtra(l,'a',9);h=rug/e2(l)}
 const y=z.subarray(pre);for(let i=0;i<N;i++)y[i]*=g*env(i/N)*Math.max(.15,1+h*l[pre+i]);suma(b,t0,y,a)}
const rombo=x=>Math.pow(Math.sin(Math.PI*x),1.15),llano=x=>Math.min(1,x*12,(1-x)*12),baja=x=>Math.min(1,x*22)*Math.pow(1-x,1.3),campana=x=>Math.sin(Math.PI*x);
/* soplos: t primer ruido, d segundo ruido, f latido siguiente */
const SOPLO={
 ea:(b,t,d)=>soplo(b,t+.05,d-.015,95,270,.24,rombo,.3,1.35),
 im:(b,t,d)=>soplo(b,t+.012,d+.015,150,390,.17,llano,.06,1.2),
 em:(b,t,d,f)=>soplo(b,d+.11,f-.01,42,118,.21,x=>(.4+.6*(1-x))*Math.min(1,x*9)*(x>.72?1+(x-.72)*3.4:1)*Math.min(1,(1-x)*16),.35,2.3),
 ia:(b,t,d,f)=>soplo(b,d+.015,d+(f-d)*.82,190,460,.15,baja,.04,1.1),
 civ:(b,t,d)=>soplo(b,t+.004,d+.01,110,330,.23,llano,.24,1.3),
 du:(b,t,d,f)=>soplo(b,t+.05,f+.04,100,330,.2,x=>{const p=.42;return Math.min(1,x*8,(1-x)*8)*(x<p?.3+.7*x/p:1-.7*(x-p)/(1-p))},.3,1.3)};
/* salida con un tope suave: nunca satura el parlante */
function salida(ac,vol=1){const g=ac.createGain(),c=ac.createDynamicsCompressor();c.threshold.value=-5;c.knee.value=5;c.ratio.value=14;c.attack.value=.002;c.release.value=.09;const f=ac.createGain();f.gain.value=.86;g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(vol,ac.currentTime+.05);g.connect(c);c.connect(f);f.connect(ac.destination);return g}
const calla=(ac,g)=>{const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.012);setTimeout(()=>g.disconnect(),120)};
const oye=new Set;
/* con qué se escucha: el parlante de un celular o una laptop no reproduce lo más grave */
function conQue(){const d=document,c=d.createElement('div');c.className='conque';c.setAttribute('role','group');c.setAttribute('aria-label','Con qué escuchas');for(const[v,t]of[[true,'Parlante'],[false,'Audífonos']]){const b=d.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',par===v);b.onclick=()=>{if(par===v)return;par=v;try{localStorage.setItem('prasyOido',v?'p':'a')}catch{}for(const x of d.querySelectorAll('.conque'))[...x.children].forEach((q,i)=>q.setAttribute('aria-pressed',par===!i));for(const f of oye)f()};c.append(b)}return c}
globalThis.PrasySon={SR,TAU,nuevo,rnd,siembra:n=>sem=n,filtra,suma,latido,soplo,SOPLO,rombo,llano,baja,campana,salida,calla,conQue,cambia:f=>oye.add(f),get parlante(){return par},set parlante(v){par=v}};
})();
