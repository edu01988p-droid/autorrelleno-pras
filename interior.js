/* Prasy · páginas interiores: menú, cabecera, paisaje e índice. El inicio de sesión y los pagos están en cuenta.html */
(()=>{
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],nav=$('#nav'),b=$('.menu-b'),quieto=D.documentElement.classList.contains('quieto'),YO=D.currentScript&&D.currentScript.src;
const abre=v=>{nav.classList.toggle('menu',v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Cerrar menú':'Menú')};
b.onclick=()=>abre(!nav.classList.contains('menu'));
D.addEventListener('click',e=>{if(!e.target.closest('#nav')||e.target.closest('#menu a'))abre(false)});
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('menu')){abre(false);b.focus()}});
/* dentro de la app instalada, «Prasy» vuelve a la portada de la app */
if(YO&&(matchMedia('(display-mode:standalone)').matches||navigator.standalone===true))$$('.marca').forEach(a=>a.href=new URL('app/',YO));
/* la cabecera es transparente solo mientras tiene el paisaje detrás; con [data-nav], hasta que ese texto llega a ella */
const esc=$$('.escena'),ref=$$('[data-nav]'),tema=$('meta[name=theme-color]');let pide=0;
const pinta=()=>{pide=0;const e=esc.find(x=>x.offsetParent!==null||x.getClientRects().length),r=ref.find(x=>x.getClientRects().length),v=!!e&&(r?r.getBoundingClientRect().top>nav.offsetHeight*.72:e.getBoundingClientRect().bottom>nav.offsetHeight+(innerWidth<821?6:0));nav.classList.toggle('clara',v);if(tema&&esc.length)tema.content=v?'#14366a':'#ffffff'};
const luego=()=>{if(!pide)pide=requestAnimationFrame(pinta)};
addEventListener('scroll',luego,{passive:true});addEventListener('resize',luego);
new MutationObserver(luego).observe(D.body,{subtree:true,attributes:true,attributeFilter:['class']});pinta();
/* con el ratón, las capas del paisaje se mueven un poco, con peso */
if(esc.length&&!quieto&&matchMedia('(hover:hover) and (pointer:fine)').matches){let x=0,y=0,tx=0,ty=0,va=false;
 const paso=()=>{x+=(tx-x)*.07;y+=(ty-y)*.07;for(const e of esc){if(!e.getClientRects().length)continue;e.children[0].style.translate=`${(-x*7).toFixed(2)}px ${(-y*4).toFixed(2)}px`;e.children[1].style.translate=`${(-x*13).toFixed(2)}px 0`}
  if(Math.abs(tx-x)+Math.abs(ty-y)>.003)requestAnimationFrame(paso);else va=false};
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!va){va=true;requestAnimationFrame(paso)}},{passive:true})}
/* índice de la política: marca la parte que se está leyendo */
const ind=$$('.indice a');if(ind.length&&'IntersectionObserver'in window){const T=ind.map(a=>D.getElementById(a.hash.slice(1)));
 const marca=()=>{let i=0;T.forEach((h,k)=>{if(h.getBoundingClientRect().top<innerHeight*.32)i=k});if(innerHeight+scrollY>=D.documentElement.scrollHeight-4)i=T.length-1;ind.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
 addEventListener('scroll',marca,{passive:true});marca()}
try{const c=$('#topCuenta');if(c&&localStorage.getItem('arWeb'))c.textContent='Mi cuenta'}catch(e){}
})();
