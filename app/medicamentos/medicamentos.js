/* Prasy · medicamentos: búsqueda, filtros y dosis por peso. No guarda ni envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),M=window.PrasyMedicamentos,B=D.body,PC=matchMedia('(min-width:901px)');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const lim=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const num=(x)=>(x<1?Math.round(x*100)/100:x<20?Math.round(x*10)/10:Math.round(x)).toLocaleString('es-EC');
const fil={e:false,l:false,k:false};let A=null,peso='';
const sirve=(d,f)=>d.ir?false:f==='k'?!!(d.w||/\d|Igual|igual/.test(d.k))&&!/^No |^No aplica|^La fuente/.test(d.k):d[f][0]===0||d[f][0]===1;
const L=M.map(d=>{const a=el('a','',d.n);a.href='#'+d.id;a.dataset.id=d.id;return{d,a,n:lim(d.n+' '+(d.o||'')),t:' '+lim([d.g,d.u].join(' ')).replace(/[^a-z0-9]+/g,' ')}});
{const g=new Map();for(const x of L)(g.get(x.d.g)||g.set(x.d.g,[]).get(x.d.g)).push(x);for(const[k,l]of g){const s=el('div');s.append(el('h2','',k),...l.map(x=>x.a));$('#lista').append(s)}}
function busca(){const q=lim($('#bus').value).split(/\s+/).filter(Boolean),fs=Object.keys(fil).filter(f=>fil[f]);
 /* si el nombre coincide, basta con el nombre: buscar en el texto traería demasiados */
 const pn=q.length&&L.some(x=>q.every(w=>(' '+x.n).includes(' '+w)));let v=0;
 for(const x of L){const ok=(!q.length||q.every(w=>pn?(' '+x.n).includes(' '+w):(' '+x.n).includes(' '+w)||x.t.includes(' '+w)))&&fs.every(f=>sirve(x.d,f));x.a.hidden=!ok;v+=ok;x.a.querySelector('small')?.remove();if(ok&&fs.some(f=>f!=='k'&&x.d[f][0]===1))x.a.append(el('small','','con cuidado'))}
 for(const s of $('#lista').children)s.hidden=![...s.querySelectorAll('a')].some(a=>!a.hidden);
 $('#nada').textContent=v?'':'No está en la lista. Prueba con el nombre genérico o con el problema.'}
$('#bus').oninput=busca;$('#bus').onkeydown=e=>{if(e.key==='Enter'){const x=L.find(x=>!x.a.hidden);if(x)x.a.click()}};
for(const b of D.querySelectorAll('.fil button'))b.onclick=()=>{const f=b.dataset.f;fil[f]=!fil[f];b.setAttribute('aria-pressed',fil[f]);busca()};

function dosis(o){const d=A,k=parseFloat(peso.trim().replace(',','.'));o.className='';o.replaceChildren();if(!peso.trim())return;
 if(!(k>=1&&k<=150)){o.className='mal';o.textContent='Revisa el peso.';return}
 if(d.kg&&k<d.kg){o.className='mal';o.textContent=`No se da con menos de ${d.kg} kilos.`;return}
 const r=x=>Math.min(d.x||1e9,k*x),a=r(d.w[0]),b=r(d.w[1]);o.append((num(a)===num(b)?num(a):num(a)+' a '+num(b))+' mg',el('small','',d.h))}
const edad=m=>m<1?'':m===1?'1 mes':m<2?'6 semanas':m<24?m+' meses':m/12+' años';
function pinta(d){A=d;$('#n').textContent=d.n;$('#u').textContent=d.u;const c=$('#cu');c.replaceChildren();
 if(d.ir){const p=el('p','','En una urgencia necesitas los pasos en orden y la dosis de tu paciente:');p.style.marginTop='22px';const n=el('div','irs');for(const[t,u]of d.ir){const a=el('a','',t);a.href=u;n.append(a)}c.append(p,n);$('.fuentes').hidden=true;return}
 $('.fuentes').hidden=false;
 const s=(t,x,k)=>{const e=el('section',k);e.append(el('h3','',t),el('p','',x));return e};
 const dos=el('div','dos'),ni=s('Niños',d.k,'nin');
 if(d.w){const q=el('div','cal'),l=el('label','campo'),i=el('input'),o=el('output');l.append(el('span','','Peso en kilos'),i);i.inputMode='decimal';i.maxLength=5;i.autocomplete='off';i.placeholder='14';i.value=peso;i.oninput=()=>{peso=i.value;dosis(o)};q.append(l,o);ni.append(q);if(d.m){const e=el('p','',`Desde ${edad(d.m)}.`);e.style.marginTop='10px';ni.append(e)}dosis(o)}
 dos.append(s('Adultos',d.a),ni);
 const par=el('div','par'),T={0:'Sí',1:'Con cuidado',2:'No'};for(const[t,v]of[['Embarazo',d.e],['Lactancia',d.l]]){const e=el('section','s'+v[0]);e.append(el('b','',T[v[0]]?t+': '+T[v[0]].toLowerCase():t),el('p','',v[1]));par.append(e)}
 const tx=el('div','txt');if(d.c)tx.append(s('No lo uses si hay',d.c,'no'));tx.append(s('Ten en cuenta',d.q));c.append(dos,par,tx);
 $('#f').replaceChildren(...d.f.map(([t,u])=>{const l=el('li'),a=el('a','',t);a.href=u;if(u[0]!=='.'){a.target='_blank';a.rel='noopener'}l.append(a);return l}))}
function abre(foco){const id=decodeURIComponent(location.hash.slice(1)),d=M.find(x=>x.id===id);
 for(const x of L)x.d===(d||(PC.matches&&M[0]))?x.a.setAttribute('aria-current','page'):x.a.removeAttribute('aria-current');
 if(!d&&!PC.matches){B.className='sinf';D.title='Medicamentos · Prasy';return}
 B.className='con';pinta(d||M[0]);D.title=(d?d.n+' · ':'')+'Medicamentos · Prasy';if(foco){scrollTo(0,0);$('#ficha').focus({preventScroll:true})}}
$('#lista').onclick=e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.hash);abre(true)};
$('#volver').onclick=()=>{history.pushState(null,'','./');abre();scrollTo(0,0)};
addEventListener('popstate',()=>abre(true));addEventListener('hashchange',()=>abre(true));PC.addEventListener('change',()=>abre());
abre();
})();
