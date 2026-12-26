/* Prasy · laboratorio: busca el examen, lee el valor y dice qué hacer. No guarda ni envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),M=PrasyLab,B=D.body,PC=matchMedia('(min-width:901px)');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const lim=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const EST=['Normal','Para control','Atiende pronto','Actúa ahora'];
/* acepta 7,2 · 7.2 · 95.000 · 95 000 */
const leer=t=>{t=t.trim().replace(/\s/g,'');if(/^\d{1,3}([.,]\d{3})+$/.test(t)&&!/^0/.test(t))t=t.replace(/[.,]/g,'');return /^\d+([.,]\d+)?$/.test(t)?parseFloat(t.replace(',','.')):NaN};
const num=x=>(Math.round(x*100)/100).toLocaleString('es-EC');
let A=null,V={};
const L=M.map(d=>{const a=el('a','',d.n);a.href='#'+d.id;return{d,a,t:' '+lim(d.n+' '+d.g+' '+d.o).replace(/[^a-z0-9]+/g,' ')}});
{const g=new Map();for(const x of L)(g.get(x.d.g)||g.set(x.d.g,[]).get(x.d.g)).push(x);for(const[k,l]of g){const s=el('div');s.append(el('h2','',k),...l.map(x=>x.a));$('#lista').append(s)}}
function busca(){const q=lim($('#bus').value).split(/\s+/).filter(Boolean);let v=0;for(const x of L){const ok=q.every(w=>x.t.includes(' '+w));x.a.hidden=!ok;v+=ok}for(const s of $('#lista').children)s.hidden=![...s.querySelectorAll('a')].some(a=>!a.hidden);$('#nada').textContent=v?'':'No está en la lista. Prueba con otra palabra.'}
$('#bus').oninput=busca;$('#bus').onkeydown=e=>{if(e.key==='Enter')L.find(x=>!x.a.hidden)?.a.click()};
function carta([s,t,d,h]){const c=el('section','rs e'+s);c.append(el('span','est',EST[s]),el('h3','',t));if(d)c.append(el('p','',d));if(h&&h.length){const u=el('ul');u.append(...h.map(x=>el('li','',x)));c.append(u)}return c}
function barra(T,x){const b=el('div','bar'),i=T.findIndex(t=>x<t[0]),lo=i?T[i-1][0]:0,hi=i===T.length-1?Math.max(x*1.1,lo*1.6):T[i][0];T.forEach((t,k)=>{const s=el('i','e'+t[1]);if(k<T.length-1)s.append(el('small','',num(Math.round(t[0]*10)/10)));b.append(s)});const m=el('b');m.style.left=((i+Math.min(.96,Math.max(.04,(x-lo)/(hi-lo))))/T.length*100)+'%';b.append(m);b.setAttribute('aria-hidden','true');return b}
/* regla que se desliza: muestra cada nivel sin saber todavía el valor */
let RG=null;
function regla(d){RG=null;const k=(d.c||[])[0];if(!d.t||d.x||!k||k.k!=='v'||(d.c||[]).length>1)return null;const w=el('div','rg'),tb=el('div','rg-t'),q=el('div','rg-q'),b=el('div','rg-b'),i=el('input');tb.innerHTML='<svg viewBox="0 0 60 190" aria-hidden="true"><defs><clipPath id="rgc"><path d="M12 26h36v124a18 18 0 0 1-36 0z"/></clipPath></defs><path d="M12 26h36v124a18 18 0 0 1-36 0z" fill="#fff" opacity=".16"/><g clip-path="url(#rgc)"><g class="rg-l"><path d="M-30 30Q-15 22 0 30T30 30T60 30T90 30V220H-30Z"/></g></g><path d="M12 26h36v124a18 18 0 0 1-36 0z" fill="none" stroke="#DCEAF3" stroke-width="3"/><path d="M19 36v104" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/><rect x="6" y="6" width="48" height="24" rx="6" fill="#FFC53D"/><path d="M14 12v12M22 12v12M30 12v12M38 12v12M46 12v12" stroke="#C98A14" stroke-width="2.500" stroke-linecap="round"/></svg>';
 i.type='range';i.min=0;i.max=1000;i.step=1;i.value=0;i.setAttribute('aria-label','Deslizar para ver cada nivel de '+d.n);q.append(el('p','rg-p','Desliza para ver cada nivel'),b,i);w.append(tb,q);RG={w,b,i,k,tb,p:q.firstChild,lim(T,n){const lo=n?T[n-1][0]:0,hi=n===T.length-1?lo*1.6||T[n][0]:T[n][0];return[Math.max(lo,k.min),Math.min(hi,k.max)]},T:null};
 i.oninput=()=>{const T=RG.T,p=Math.min(.9999,i.value/1000)*T.length,n=Math.floor(p),[lo,hi]=RG.lim(T,n);let x=lo+(p-n)*(hi-lo);const e=x>=10000?1000:x>=1000?100:x>=100?1:x>=10?.1:.01;x=Math.min(Math.max(Math.round(x/e)*e,k.min),k.max);if(n<T.length-1&&x>=T[n][0])x-=e;const s=String(Math.round(x*100)/100).replace('.',',');V.v=s;$('#cu .num input').value=s;RG.mano=1;calcula();RG.mano=0};return w}
function mueveRegla(v){if(!RG)return;let T;try{T=A.t({...v,v:v.v??0})}catch{return}RG.T=T;const x=v.v,b=RG.b;b.replaceChildren(...T.map((t,k)=>{const s=el('i','e'+t[1]);if(k<T.length-1)s.append(el('small','',num(Math.round(t[0]*10)/10)));return s}));RG.w.classList.toggle('hay',x!=null);let h=.3,e=-1;if(x!=null){let n=T.findIndex(t=>x<t[0]);if(n<0)n=T.length-1;const[lo,hi]=RG.lim(T,n),p=(n+Math.min(.98,Math.max(.02,(x-lo)/((hi-lo)||1))))/T.length;if(!RG.mano)RG.i.value=p*1000;h=.12+p*.8;e=T[n][1];RG.i.setAttribute('aria-valuetext',num(x)+' '+(RG.k.u||'')+', '+T[n][2]);RG.w.style.setProperty('--p',p);[...b.children].forEach((s,k)=>s.classList.toggle('on',k===n))}RG.p.textContent=x!=null?num(x)+' '+(RG.k.u||''):'Desliza para ver cada nivel';RG.tb.style.setProperty('--h',h);RG.tb.dataset.e=e}
function calcula(){const d=A,o=$('#res'),v={...V};let falta=0,mal='';
 for(const c of d.c||[]){const t=(V[c.k]||'').trim();if(!t){v[c.k]=null;if(!c.op)falta++;continue}const x=leer(t);if(!(x>=c.min&&x<=c.max)){mal=`Revisa ${c.l}: debe estar entre ${num(c.min)} y ${num(c.max)}.`;v[c.k]=null}else v[c.k]=x}
 if(!mal&&!falta&&d.v)mal=d.v(v);
 mueveRegla(v);
 if(mal){o.replaceChildren(el('p','mal',mal));return}
 if(falta){o.replaceChildren();return}
 if(d.r){const R=d.r(v).sort((a,b)=>b[0]-a[0]);o.replaceChildren(...R.map(carta));if(!R.length&&d.b)o.replaceChildren();return}
 const x=d.x?d.x(v):v.v,T=d.t(v),i=T.findIndex(t=>x<t[0]),t=T[i<0?T.length-1:i],r=[];if(d.xt)r.push(el('p','xt',`${d.xt}: ${num(x)} ${d.u}`));if(!RG)r.push(barra(T,x));r.push(carta(t.slice(1)));o.replaceChildren(...r)}
function pinta(d){A=d;V={};$('#n').textContent=d.n;const c=$('#cu'),f=el('div','camps'),libre=PrasyPlan.tema('lab',d.id);c.replaceChildren();$('.fuentes').hidden=!libre;if(!libre)return c.append(PrasyPlan.muro('lab'));
 for(const s of d.s||[]){V[s.k]=s.o[0][0];const l=el('label','campo'),e=el('select');l.append(el('span','',s.l),e);for(const[k,t]of s.o){const o=el('option','',t);o.value=k;e.append(o)}e.onchange=()=>{V[s.k]=e.value;calcula()};f.append(l)}
 for(const k of d.c||[]){const l=el('label','campo num'),i=el('input');l.append(el('span','',k.l+(k.u?`, ${k.u}`:'')+(k.op?' (opcional)':'')),i);i.inputMode='decimal';i.autocomplete='off';i.maxLength=9;i.placeholder='Ej.: '+k.p.replace('.',',');i.oninput=()=>{V[k.k]=i.value;calcula()};f.append(l)}
 if(f.children.length)c.append(f);
 if(d.b){const s=el('fieldset','marcas');s.append(el('legend','',d.m));for(const[k,t]of d.b){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=()=>{V[k]=!V[k];b.setAttribute('aria-pressed',V[k]);calcula()};s.append(b)}c.append(s)}
 const rg=regla(d);if(rg)c.append(rg);
 const r=el('div','');r.id='res';r.setAttribute('aria-live','polite');c.append(r);
 if(d.q)c.append(el('p','ojo',d.q));if(d.e){const n=el('p','irs');n.append(...d.e.map(([t,u])=>{const a=el('a','',t);a.href=u;return a}));c.append(n)}
 $('#f').replaceChildren(...d.f.map(([t,u])=>{const l=el('li'),a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener';l.append(a);return l}));calcula()}
function abre(foco){const id=decodeURIComponent(location.hash.slice(1)),d=M.find(x=>x.id===id);for(const x of L)x.d===(d||(PC.matches&&M[0]))?x.a.setAttribute('aria-current','page'):x.a.removeAttribute('aria-current');
 if(!d&&!PC.matches){B.className='sinf';D.title='Laboratorio · Prasy';return}B.className='con';pinta(d||M[0]);D.title=(d?d.n+' · ':'')+'Laboratorio · Prasy';if(foco){scrollTo(0,0);$('#ficha').focus({preventScroll:true})}}
$('#lista').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.hash);abre(true)};
$('#volver').onclick=()=>{history.pushState(null,'','./');abre();scrollTo(0,0)};
addEventListener('popstate',()=>abre(true));addEventListener('hashchange',()=>abre(true));PC.addEventListener('change',()=>abre());abre();PrasyPlan.marca('lab',L.map(x=>x.a),a=>a.hash.slice(1));let era=PrasyPlan.activo();PrasyPlan.alCambiar(a=>{if(a!==era){era=a;abre()}});
})();
