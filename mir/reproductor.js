/* Reproductor de animaciones paso a paso. Uso: animacionMIR(elemento, animacion) */
(function(g){
const NS='http://www.w3.org/2000/svg',AN=420;
const C={verde:['#17694e','#e6f0ec'],rojo:['#a8231b','#fbe9e7'],azul:['#1f5c99','#e4eef8'],ambar:['#8a5a00','#fff0c4'],violeta:['#6a3d8f','#f1e8f7'],gris:['#5a6b66','#eef2f0'],tinta:['#142b26','#ffffff']};
const CSS=`.anm{margin:0 0 16px;max-width:600px}.anm-l{border:1px solid #b5cfc5;border-radius:4px;background:#fff}.anm svg{display:block;width:100%;height:auto;font-family:inherit}
.anm .e{opacity:0;visibility:hidden;transition:opacity .4s cubic-bezier(.23,1,.32,1),visibility 0s linear .4s}.anm .e.v{opacity:1;visibility:visible;transition:opacity .4s cubic-bezier(.23,1,.32,1),visibility 0s}.anm .e.v.t{opacity:.28}
.anm .m,.anm .n{transition:transform .8s cubic-bezier(.77,0,.175,1)}.anm .m{transform-box:fill-box;transform-origin:center}.anm .n{transform-box:fill-box;transform-origin:bottom}
.anm .c{transition:stroke .4s ease,fill .4s ease}.anm .d{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.4s cubic-bezier(.77,0,.175,1)}.anm .e.v .d{stroke-dashoffset:0}
.anm-t{min-height:4.7em;margin:0;padding:10px 12px;border-top:1px solid #b5cfc5;font-size:16px;line-height:1.45}.anm-b{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:0 12px 12px}
.anm-b button{font:inherit;font-size:15px;font-weight:600;padding:7px 12px;border:1.5px solid #17694e;border-radius:4px;background:#fff;color:#17694e;cursor:pointer}.anm-b button.p{background:#17694e;color:#fff;min-width:108px}.anm-b button:disabled{opacity:.45;cursor:default}.anm-b span{font-size:15px;color:#4c665f;margin-left:auto}
@media(prefers-reduced-motion:reduce){.anm .m,.anm .n,.anm .d{transition:none}}`;
const mk=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const lin=(p,s)=>{if(typeof p=='string')return p;let d=`M${p[0]}`;if(!s||p.length<3){for(let i=1;i<p.length;i++)d+=`L${p[i]}`;return d}
 for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${b[0]+(c[0]-a[0])/6},${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6},${c[1]-(e[1]-b[1])/6} ${c}`}return d};
const tex=(p,t,x,y,o)=>{const s=o.s||14,L=String(t).split('\n'),e=mk('text',{x,y:y-(L.length-1)*s*.6+s*.35,'text-anchor':o.a||'middle','font-size':s,'font-weight':o.b?700:500,fill:o.f||C.tinta[0]},p);
 L.forEach((l,i)=>{const z=mk('tspan',{x,dy:i?s*1.2:0},e);z.textContent=l});return e};
let N=0;
function crea(el,A,op){op=op||{};if(!document.getElementById('anm-css')){const s=document.createElement('style');s.id='anm-css';s.textContent=CSS;document.head.appendChild(s)}
 const red=g.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,uid='a'+(++N)+'-';
 el.innerHTML='';const f=document.createElement('figure');f.className='anm';f.innerHTML='<div class="anm-l"></div>';const l=f.firstChild;el.appendChild(f);
 const v=mk('svg',{viewBox:`0 0 ${AN} ${A.h}`,role:'img','aria-label':A.titulo},l),df=mk('defs',{},v);
 for(const c in C){mk('path',{d:'M0 0L9 4.5L0 9z',fill:C[c][0]},mk('marker',{id:uid+c,viewBox:'0 0 9 9',refX:8,refY:4.5,markerWidth:9,markerHeight:9,orient:'auto',markerUnits:'userSpaceOnUse'},df));
  mk('path',{d:'M4 0V12',stroke:C[c][0],'stroke-width':3},mk('marker',{id:uid+'x'+c,viewBox:'0 0 8 12',refX:4,refY:6,markerWidth:8,markerHeight:12,orient:'auto',markerUnits:'userSpaceOnUse'},df))}
 const E={};
 A.el.forEach(o=>{const c=C[o.c||'verde'],G=mk('g',{class:'e'},v),M=mk('g',{class:'m'},G),r={o,G,M,p:[]};E[o.id]=r;const P=(n,a,k)=>{const e=mk(n,a,M);r.p.push([e,k]);e.classList.add('c');return e};
  if(o.k=='caja'){P('rect',{x:o.x,y:o.y,width:o.w,height:o.h,rx:o.r==null?6:o.r,fill:c[1],stroke:c[0],'stroke-width':1.5},'fs');if(o.t)tex(M,o.t,o.x+o.w/2,o.y+o.h/2,o)}
  else if(o.k=='circ'){P('circle',{cx:o.x,cy:o.y,r:o.r,fill:c[1],stroke:c[0],'stroke-width':1.5},'fs');if(o.t)tex(M,o.t,o.x,o.y,o)}
  else if(o.k=='txt'){const e=tex(M,o.t,o.x,o.y,{...o,f:c[0]});r.p.push([e,'t']);e.classList.add('c')}
  else if(o.k=='forma')P('path',{d:o.d,fill:o.f?c[1]:'none',stroke:c[0],'stroke-width':o.g||2,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':o.q?'5 5':null},o.f?'fs':'s');
  else if(o.k=='flecha'){const e=P('path',{d:lin(o.p,o.s),fill:'none',stroke:c[0],'stroke-width':o.g||2,'stroke-dasharray':o.q?'5 4':null,'marker-end':`url(#${uid}${o.no?'x':''}${o.c||'verde'})`},'s');r.fl=1}
  else if(o.k=='curva'){const e=P('path',{d:lin(o.p,o.s!==0),fill:'none',stroke:c[0],'stroke-width':o.g||2.5,'stroke-linecap':'round',pathLength:1},'s');e.classList.add('d')}
  else if(o.k=='vaso'){const d=lin(o.p,o.s!==0);P('path',{d,fill:'none',stroke:c[0],'stroke-width':o.w+3},'s');P('path',{d,fill:'none',stroke:c[1],'stroke-width':o.w},'s2')}
  else if(o.k=='flujo'){const d=lin(o.p,o.s!==0),n=o.n||5,T=o.v||4;for(let i=0;i<n;i++){const e=P('circle',{r:o.r||4,fill:c[0]},'f');mk('animateMotion',{dur:T+'s',repeatCount:'indefinite',begin:(-i*T/n)+'s',path:d},e)}}
  else if(o.k=='ejes'){mk('path',{d:`M${o.x} ${o.y}V${o.y+o.h}H${o.x+o.w}`,fill:'none',stroke:C.gris[0],'stroke-width':1.5},M);if(o.tx)tex(M,o.tx,o.x+o.w/2,o.y+o.h+13,{s:12,f:C.gris[0]});if(o.ty){const e=tex(M,o.ty,0,0,{s:12,f:C.gris[0]});e.setAttribute('transform',`translate(${o.x-11} ${o.y+o.h/2}) rotate(-90)`)}}
  else if(o.k=='barra'){mk('rect',{x:o.x,y:o.y,width:o.w,height:o.h,fill:'#fff',stroke:C.gris[0],'stroke-width':1.2},M);const e=mk('rect',{x:o.x,y:o.y,width:o.w,height:o.h,fill:c[0],class:'n c'},M);r.p.push([e,'f']);r.n=e;if(o.t)tex(M,o.t,o.x+o.w/2,o.y+o.h+8+(String(o.t).split('\n').length)*7,{s:o.s||12})}
 });
 const cap=document.createElement('p');cap.className='anm-t';cap.setAttribute('aria-live','polite');l.appendChild(cap);const b=document.createElement('div');b.className='anm-b';l.appendChild(b);
 const bt=(t,k)=>{const e=document.createElement('button');e.type='button';e.textContent=t;if(k)e.className=k;b.appendChild(e);return e},pl=bt('Reproducir','p'),an=bt('Paso anterior'),si=bt('Paso siguiente'),cu=document.createElement('span');b.appendChild(cu);
 let k=0,tm=0,on=false;const n=A.pasos.length;
 const estado=j=>{const V={},S={};for(let i=0;i<=j;i++){const p=A.pasos[i];(p.ver||[]).forEach(x=>V[x]=1);(p.quita||[]).forEach(x=>delete V[x]);for(const x in p.cambia||{})S[x]={...S[x],...p.cambia[x]}}return[V,S]};
 function pon(j){k=j;const p=A.pasos[j],[V,S]=estado(j),F=p.foco;
  for(const id in E){const r=E[id],s=S[id]||{},o=r.o;r.G.classList.toggle('v',!!V[id]);r.G.classList.toggle('t',!!F&&!F.includes(id));
   r.M.style.transform=s.dx||s.dy||s.e||s.ex||s.ey?`translate(${s.dx||0}px,${s.dy||0}px) scale(${s.ex||s.e||1},${s.ey||s.e||1})`:'';
   const cn=s.c||o.c||'verde',c=C[cn];r.p.forEach(([e,q])=>{if(q=='fs'){e.setAttribute('fill',c[1]);e.setAttribute('stroke',c[0])}else if(q=='s'){e.setAttribute('stroke',c[0]);if(r.fl)e.setAttribute('marker-end',`url(#${uid}${o.no?'x':''}${cn})`)}else if(q=='s2')e.setAttribute('stroke',c[1]);else e.setAttribute('fill',c[0])});
   if(r.n)r.n.style.transform=`scaleY(${s.v==null?(o.v==null?.5:o.v):s.v})`}
  cap.textContent=p.t;cu.textContent=`Paso ${j+1} de ${n}`;an.disabled=j==0;si.disabled=j==n-1}
 const para=()=>{on=false;clearTimeout(tm);pl.textContent=k==n-1?'Repetir':'Reproducir'},tic=()=>{clearTimeout(tm);if(!f.isConnected)return;if(k>=n-1){para();return}tm=setTimeout(()=>{pon(k+1);tic()},Math.max(3500,1200+A.pasos[k].t.length*52))};
 pl.onclick=()=>{if(on){para();return}on=true;pl.textContent='Pausar';if(!red)v.unpauseAnimations();if(k==n-1)pon(0);tic()};
 an.onclick=()=>{pon(Math.max(0,k-1));para();if(!red)v.unpauseAnimations()};si.onclick=()=>{pon(Math.min(n-1,k+1));para();if(!red)v.unpauseAnimations()};
 pon(op.paso||0);if(red||!op.vivo){v.pauseAnimations();v.setCurrentTime(1)}
 return{ir:pon,svg:v,E,n}}
g.animacionMIR=crea})(typeof window!='undefined'?window:this);
