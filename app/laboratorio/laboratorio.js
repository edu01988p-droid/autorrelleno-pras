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
function calcula(){const d=A,o=$('#res'),v={...V};let falta=0,mal='';
 for(const c of d.c||[]){const t=(V[c.k]||'').trim();if(!t){v[c.k]=null;if(!c.op)falta++;continue}const x=leer(t);if(!(x>=c.min&&x<=c.max)){mal=`Revisa ${c.l}: debe estar entre ${num(c.min)} y ${num(c.max)}.`;v[c.k]=null}else v[c.k]=x}
 if(!mal&&!falta&&d.v)mal=d.v(v);
 if(mal){o.replaceChildren(el('p','mal',mal));return}
 if(falta){o.replaceChildren();return}
 if(d.r){const R=d.r(v).sort((a,b)=>b[0]-a[0]);o.replaceChildren(...R.map(carta));if(!R.length&&d.b)o.replaceChildren();return}
 const x=d.x?d.x(v):v.v,T=d.t(v),i=T.findIndex(t=>x<t[0]),t=T[i<0?T.length-1:i],r=[];if(d.xt)r.push(el('p','xt',`${d.xt}: ${num(x)} ${d.u}`));r.push(barra(T,x),carta(t.slice(1)));o.replaceChildren(...r)}
function pinta(d){A=d;V={};$('#n').textContent=d.n;const c=$('#cu'),f=el('div','camps'),libre=PrasyPlan.tema('lab',d.id);c.replaceChildren();$('.fuentes').hidden=!libre;if(!libre)return c.append(PrasyPlan.muro('lab'));
 for(const s of d.s||[]){V[s.k]=s.o[0][0];const l=el('label','campo'),e=el('select');l.append(el('span','',s.l),e);for(const[k,t]of s.o){const o=el('option','',t);o.value=k;e.append(o)}e.onchange=()=>{V[s.k]=e.value;calcula()};f.append(l)}
 for(const k of d.c||[]){const l=el('label','campo num'),i=el('input');l.append(el('span','',k.l+(k.u?`, ${k.u}`:'')+(k.op?' (opcional)':'')),i);i.inputMode='decimal';i.autocomplete='off';i.maxLength=9;i.placeholder='Ej.: '+k.p.replace('.',',');i.oninput=()=>{V[k.k]=i.value;calcula()};f.append(l)}
 if(f.children.length)c.append(f);
 if(d.b){const s=el('fieldset','marcas');s.append(el('legend','',d.m));for(const[k,t]of d.b){const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed','false');b.onclick=()=>{V[k]=!V[k];b.setAttribute('aria-pressed',V[k]);calcula()};s.append(b)}c.append(s)}
 const r=el('div','');r.id='res';r.setAttribute('aria-live','polite');c.append(r);
 if(d.q)c.append(el('p','ojo',d.q));if(d.e){const n=el('p','irs');n.append(...d.e.map(([t,u])=>{const a=el('a','',t);a.href=u;return a}));c.append(n)}
 $('#f').replaceChildren(...d.f.map(([t,u])=>{const l=el('li'),a=el('a','',t);a.href=u;a.target='_blank';a.rel='noopener';l.append(a);return l}));calcula()}
function abre(foco){const id=decodeURIComponent(location.hash.slice(1)),d=M.find(x=>x.id===id);for(const x of L)x.d===(d||(PC.matches&&M[0]))?x.a.setAttribute('aria-current','page'):x.a.removeAttribute('aria-current');
 if(!d&&!PC.matches){B.className='sinf';D.title='Laboratorio · Prasy';return}B.className='con';pinta(d||M[0]);D.title=(d?d.n+' · ':'')+'Laboratorio · Prasy';if(foco){scrollTo(0,0);$('#ficha').focus({preventScroll:true})}}
$('#lista').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.hash);abre(true)};
$('#volver').onclick=()=>{history.pushState(null,'','./');abre();scrollTo(0,0)};
addEventListener('popstate',()=>abre(true));addEventListener('hashchange',()=>abre(true));PC.addEventListener('change',()=>abre());abre();PrasyPlan.marca('lab',L.map(x=>x.a),a=>a.hash.slice(1));let era=PrasyPlan.activo();PrasyPlan.alCambiar(a=>{if(a!==era){era=a;abre()}});
})();
