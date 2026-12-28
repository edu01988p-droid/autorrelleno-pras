/* Tablas, secuencias y árboles de decisión, dibujados como la hoja de respuestas del examen: cada fila, paso o rama lleva su burbuja, y lo que decide la pregunta va relleno a lápiz y subrayado.
   Uso: cuadroMIR(elemento, cuadro, [filas que se marcan, desde 1]). Se adapta solo al ancho que tenga. */
(function(g){
const LAPIZ="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Cg fill='none' stroke='%23323a37' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath stroke-width='2.7' opacity='.93' d='M4.5 13.5 12.6 4.6 5 18.6 19 4.4 6.6 22.6 23.8 6.6 9.4 25 26.2 10.4 13.2 26.4 26 15.6 18.6 25.2 24.8 20.4'/%3E%3Cpath stroke-width='1.3' opacity='.6' d='M3.6 16.4 15.4 3.2M7.6 24 25.4 8.4M15.6 26.8 26.8 13.4'/%3E%3C/g%3E%3C/svg%3E\")";
const CSS=`.cua{container-type:inline-size;margin:0 0 6px;max-width:700px;font-size:16px;line-height:1.42;color:#142b26}
.cua *{box-sizing:border-box}
.cua .bur{position:relative;flex:none;width:19px;height:19px;border:1.5px solid #17694e;border-radius:50%;background:#fff;display:inline-grid;place-items:center;font-size:12px;font-weight:600;line-height:1;color:#17694e}
.cua .x>.bur::after,.cua .x>.pri>.bur::after{content:"";position:absolute;inset:-4px;background:${LAPIZ} center/100% 100% no-repeat}
.cua .fil.x .sub,.cua li.x .sub,.cua .ram.x>.hoj .sub{background:linear-gradient(#ffe28a,#ffe28a) 0 58%/100% 74% no-repeat;-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 3px;margin:0 -3px;border-radius:2px}
.cua .tab{display:grid;width:100%}
.cua .fil{display:grid;grid-template-columns:var(--c);column-gap:20px;padding:10px 12px}
.cua .cab{position:relative;padding:0 12px 7px;border-bottom:3px solid #17694e;color:#17694e;font-weight:600;font-size:15px;align-items:end}
.cua .cab .pri{padding-left:30px}
.cua .fil:nth-child(even):not(.cab){background:#edf5f1}
.cua .pri{display:flex;gap:11px;font-weight:600;min-width:0}.cua .pri>div{min-width:0;overflow-wrap:anywhere}.cua .cab .pri{display:block}
.cua .fil:not(.cab) .bur{margin-top:2px}
.cua .cel{min-width:0;overflow-wrap:break-word}
.cua .pas,.cua .arb{margin:0;padding:3px 0 0;list-style:none;white-space:normal}
.cua .pas li{position:relative;display:grid;grid-template-columns:28px 1fr;gap:13px;padding:0 12px 17px 0}
.cua .pas li:last-child{padding-bottom:4px}
.cua .pas li:not(:last-child)::before{content:"";position:absolute;left:13px;top:28px;bottom:0;border-left:1.5px solid #17694e}
.cua .pas .bur{width:28px;height:28px;font-size:15px}
.cua .pas .x>.bur{color:#fff;background:#414a47;border-color:#414a47;z-index:0}.cua .pas .x>.bur::after{z-index:-1;inset:-5px}
.cua .pas b{display:block;padding-top:2px}
.cua .preg{font-weight:600;font-size:17px;margin:0 0 9px}
.cua .ram{position:relative;padding:0 0 13px 30px}
.cua .ram:last-child{padding-bottom:2px}
.cua .ram>.bur{position:absolute;left:0;top:2px}
.cua .ram:not(:last-child)::before{content:"";position:absolute;left:8.75px;top:21px;bottom:-2px;border-left:1.5px solid #b5cfc5}
.cua .eti{color:#17694e;font-weight:600}.cua .x>.eti{color:#142b26}
.cua .hoj{margin:1px 0 0}.cua .ram>.preg{margin:3px 0 9px}
.cua .ide{margin:9px 0 0;padding:10px 12px 2px;border-top:3px solid #17694e;font-size:17px}.cua .ide b{color:#17694e}
.cua .pas+.ide,.cua .arb+.ide{margin-top:12px}
@container (max-width:560px){.cua .fil{column-gap:14px;padding:10px 8px 11px}.cua .cab{padding:0 8px 6px}
.cua .c3 .fil{grid-template-columns:1fr 1fr;row-gap:4px}.cua .c3 .pri{grid-column:1/-1}.cua .c2 .fil{grid-template-columns:1fr;row-gap:3px}.cua .c2 .cab .cel{display:none}.cua .c2 .cab .pri{padding-left:0}.cua .c2 .fil:not(.cab) .cel{padding-left:30px}.cua .c3 .cab .pri{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%)}
.cua .c4 .cab{display:none}.cua .c4 .fil{grid-template-columns:1fr;row-gap:5px}.cua .c4 .fil:first-of-type{border-top:3px solid #17694e}.cua .c4 .cel{display:grid;grid-template-columns:104px 1fr;gap:12px;padding-left:3px}.cua .c4 .cel::before{content:attr(data-h);color:#17694e;font-weight:600;font-size:14.5px}.cua .c4 .cel>div{min-width:0}
.cua .c3 .fil:not(.cab) .cel,.cua .c4 .cel{font-size:15.5px}}
@media print{.cua .fil,.cua li,.cua .ram{break-inside:avoid}.cua *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
const N=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;p&&p.appendChild(e);return e};
const B=(p,x)=>{const e=N('span','bur',x==null?null:x,p);e.setAttribute('aria-hidden','true');return e},S=(x,p,c)=>N('span','sub',x,c?N(c,'',null,p):p);
g.cuadroMIR=function(el,A,mar){mar=mar||[];if(!document.getElementById('cua-css')){const s=N('style','',CSS,document.head);s.id='cua-css'}
 el.innerHTML='';const c=N('div','cua',null,el),M=i=>mar.includes(i),R=(e,r)=>(e.setAttribute('role',r),e),dice=(e,i)=>{if(M(i))e.setAttribute('aria-current','true')};
 if(A.tipo=='tabla'){const n=A.cab.length,t=R(N('div','tab c'+n,null,c),'table');t.setAttribute('aria-label',A.titulo);
  const largo=k=>Math.max(...A.filas.map(r=>String(r[k]||'').length),A.cab[k].length*1.2),w=A.cab.map((_,k)=>Math.min(3,Math.max(1,Math.sqrt(largo(k)/14))));t.style.setProperty('--c',w.map((z,k)=>'minmax(0,'+(k?z:Math.max(z,1.25)).toFixed(2)+'fr)').join(' '));
  const h=R(N('div','fil cab',null,t),'row');A.cab.forEach((z,k)=>R(N('div',k?'cel':'pri',z,h),'columnheader'));
  A.filas.forEach((r,i)=>{const f=R(N('div','fil'+(M(i+1)?' x':''),null,t),'row');dice(f,i+1);r.forEach((z,k)=>{const e=R(N('div',k?'cel':'pri',null,f),k?'cell':'rowheader');if(k)e.dataset.h=A.cab[k];else B(e);S(z,e,'div')})})}
 else if(A.tipo=='pasos'){const o=N('ol','pas',null,c);A.pasos.forEach((z,i)=>{const l=N('li',M(i+1)?'x':'',null,o);dice(l,i+1);B(l,i+1);const d=N('div','',null,l);S(z[0],d,'b');if(z[1])N('span','',z[1],d)})}
 else{let n=0;const a=N('div','arb',null,c),T=o=>o.r.map(([e,h])=>{if(typeof h=='string'){n++;return{e,h,x:M(n)}}const k=T(h);return{e,p:h.p,r:k,x:k.some(z=>z.x)}});
  const D=(p,q,r,d)=>{N('p','preg',p,d);r.forEach(z=>{const m=N('div','ram'+(z.x?' x':''),null,d);B(m);N('span','eti',z.e,m);if(z.r)D(z.p,q,z.r,m);else S(z.h,m,'p').parentNode.className='hoj'})};
  D(A.arbol.p,0,T(A.arbol),a)}
 if(A.idea){const i=N('p','ide',null,c);N('b','','Para recordar: ',i);i.appendChild(document.createTextNode(A.idea))}
 return c}
})(typeof window!='undefined'?window:this);
