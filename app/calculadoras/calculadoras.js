/* Prasy · calculadoras en el celular. Todo se calcula aquí mismo: no se guarda ni se envía ningún dato del paciente. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),H=D.documentElement,C=globalThis.Calculadoras,U=C._ui,L=C.CALCS,FA=C.FARMACOS;
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const sinT=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''),nom=c=>U.CORTO[c.id]||c.nombre;
const num=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:NaN};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const PC=matchMedia('(min-width:901px)');
let grupo=leer('prasyCalcG','frec'),act=null,val={},contado=false,tocado=false;if(!U.GRUPOS.some(g=>g[0]===grupo))grupo='frec';
const favs=()=>{const f=leer('prasyCalcFav',null);return Array.isArray(f)?f.filter(i=>L.some(c=>c.id===i)):U.FRECUENTES.slice()};

/* ---------- el mismo límite de la extensión: 5 cálculos al día gratis; con Premium, sin límite ---------- */
const TOPE=5,hoy=()=>new Date().toLocaleDateString('en-CA'),usos=()=>{const u=leer('prasyCalcU',null);return u&&u.d===hoy()?u.n:0};
const premium=()=>{const p=leer('prasyPrem',null);return !!p&&(p.s===true||new Date(p.h)>new Date())};
const gasta=()=>{if(premium())return true;const u=usos();if(u>=TOPE)return false;poner('prasyCalcU',{d:hoy(),n:u+1});cupo();return true};
function cupo(){const e=$('#cupo');e.replaceChildren();if(premium()){e.textContent='Premium activo: calculadoras sin límite.';return}
 const q=Math.max(0,TOPE-usos());e.append(`Hoy te ${q===1?'queda 1 cálculo':`quedan ${q} cálculos`} gratis. Vacunas y «qué le toca» no tienen límite. `);const a=el('a',0,leer('arWeb',null)?'Ver Premium':'¿Tienes Premium? Entra con tu cuenta');a.href='../../cuenta.html';e.append(a)}
async function revisaPremium(){const s=leer('arWeb',null);if(!s){if(leer('prasyPrem',null)){try{localStorage.removeItem('prasyPrem')}catch{}cupo()}return}
 if(!navigator.onLine)return;const K={apikey:'sb_publishable_nANdvYJ9tKUXiJP82235LA_zgfOBOKC','Content-Type':'application/json'},B='https://vvmyvaxudplwkcdzphll.supabase.co';
 try{let t=s.access_token;if(Date.now()/1000>(s.expires_at||0)-60){const r=await fetch(B+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:K,body:JSON.stringify({refresh_token:s.refresh_token})});if(!r.ok)return;const d=await r.json();d.expires_at??=Math.floor(Date.now()/1000)+ +(d.expires_in||3600);poner('arWeb',d);t=d.access_token}
  const r=await fetch(B+'/rest/v1/rpc/estado_cuenta',{method:'POST',headers:{...K,Authorization:'Bearer '+t},body:JSON.stringify({p_dispositivo:'web'})});if(!r.ok)return;const p=await r.json();
  poner('prasyPrem',{s:!!(p.permanente||p.es_admin),h:p.premium_hasta||0});cupo()}catch{}}

/* ---------- la lista ---------- */
function lista(){const q=sinT($('#q').value.trim()),g=$('#grupos'),caja=$('#cajas');
 g.replaceChildren(...U.GRUPOS.map(([k,t])=>{const b=el('button',0,t.replace('★ ',''));b.type='button';b.setAttribute('aria-pressed',!q&&k===grupo);b.onclick=()=>{grupo=k;$('#q').value='';poner('prasyCalcG',k);lista();const x=g.querySelector('[aria-pressed=true]');x.focus({preventScroll:true});g.scrollTo({left:x.offsetLeft-g.offsetWidth/2+x.offsetWidth/2,behavior:H.classList.contains('quieto')?'auto':'smooth'})};return b}));
 const F=favs(),its=(q?L.filter(c=>sinT(c.nombre+' '+nom(c)+' '+c.cat).includes(q)):grupo==='frec'?F.map(i=>L.find(c=>c.id===i)):L.filter(c=>U.grupoDe(c)===grupo).sort((a,b)=>U.puesto(a)-U.puesto(b)));
 caja.replaceChildren(...its.map(c=>{const li=el('li'),a=el('a');a.href='#'+c.id;a.style.setProperty('--k',`var(--${U.grupoDe(c)})`);a.innerHTML=U.svg(U.ICONO_DE[c.id]);a.firstChild.setAttribute('aria-hidden','true');a.append(el('span',0,nom(c)));if(act&&c.id===act.id&&PC.matches)a.setAttribute('aria-current','true');li.append(a);return li}));
 if(!its.length)caja.append(el('li','nada',q?'No hay ninguna con ese nombre. Prueba con otra palabra.':'Marca una con la estrella y aparecerá aquí.'))}
$('#q').oninput=lista;

/* ---------- una calculadora ---------- */
const largo=o=>o.reduce((s,[,t])=>s+t.length,0);
function campo(k){
 if(k.tipo==='tit'){const t=k.etq.replace(/\(.*\)/,m=>m.toLowerCase());return el('h3',0,t.charAt(0)+t.slice(1).toLowerCase())}
 if(k.tipo==='chk'){const w=el('label','si'),i=el('input');i.type='checkbox';i.dataset.id=k.id;i.onchange=()=>{val[k.id]=i.checked;calcula()};val[k.id]=false;w.append(i,el('span',0,k.etq));if(k.pts!==1)w.append(el('em',0,(k.pts>0?'+':'')+String(k.pts).replace('.',',')));return w}
 if(k.tipo==='sel'){const vacia=k.ops[0][0]==='',o=vacia?k.ops.slice(1):k.ops;val[k.id]=k.ops[0][0];
  if(o.length<=5&&Math.max(...o.map(x=>x[1].length))<=44&&largo(o)<=130||o.length===11&&largo(o)<=14){const f=el('fieldset'),d=el('div','ops');f.append(el('legend',0,k.etq),d);for(const[v,t]of o){const l=el('label'),i=el('input');i.type='radio';i.name='c_'+k.id;i.value=v;i.dataset.id=k.id;i.checked=!vacia&&v===k.ops[0][0];i.onchange=()=>{val[k.id]=v;calcula()};l.append(i,el('span',0,t));d.append(l)}return f}
  const w=el('label','campo'),s=el('select');s.dataset.id=k.id;for(const[v,t]of k.ops)s.add(new Option(v===''&&t==='—'?'Elige':t.replace(/^— | —$/g,''),v));s.onchange=()=>{val[k.id]=s.value;if(k.id==='f'&&act.id==='dosis')dosis();calcula()};w.append(el('span',0,k.etq),s);return w}
 const w=el('label','campo mitad'),i=el('input');i.dataset.id=k.id;i.autocomplete='off';
 if(k.tipo==='fecha'){i.type='date';if(k.def==='hoy')i.value=hoy()}else{i.type='text';i.inputMode='decimal';i.maxLength=9}
 val[k.id]=i.value;i.oninput=i.onchange=()=>{val[k.id]=i.value;calcula()};w.append(el('span',0,k.etq+(k.unidad?` (${k.unidad})`:'')),i);return w}
/* la dosis habitual y su rango cambian con el medicamento; la edad solo se pide cuando la dosis depende de ella o hay edad mínima */
function dosis(){const F=FA[val.f],f=$('.f'),m=f.querySelector('[data-id=mgk]'),e=f.querySelector('[data-id=edad]'),p=f.querySelector('[data-id=peso]');if(!F)return;const h=F.med||F.mgkg||F.mgkgdia,n=x=>x.toLocaleString('es-EC');
 m.value='';val.mgk='';m.closest('label').hidden=!h;if(h){m.placeholder=n(h);m.previousSibling.textContent=`mg/kg/${F.mgkg?'toma':'día'}${F.rango?` (${C.rangoTxt(F).replace('–',' a ')})`:''}`}
 e.closest('label').hidden=!(F.fija&&!F.porPeso||F.minMeses);p.closest('label').hidden=!!F.texto||!!F.fija&&!F.porPeso;empareja()}
function empareja(){const f=$('.f');let run=[];const fin=()=>{run.forEach(x=>x.classList.remove('sola'));if(run.length%2)run.at(-1).style.gridColumn='1/-1';run=[]};for(const x of f.children){if(x.hidden)continue;if(x.classList.contains('mitad')){x.style.gridColumn='';run.push(x)}else fin()}fin()}
function abre(id,datos){const c=L.find(x=>x.id===id),v=$('#calc');if(!c){act=null;H.classList.remove('una');lista();return}
 act=c;val={};contado=tocado=false;H.classList.add('una');v.style.setProperty('--k',`var(--${U.grupoDe(c)})`);v.replaceChildren();
 const at=el('a','atras','Calculadoras');at.href='./';at.onclick=e=>{if(history.state?.p){e.preventDefault();history.back()}else{e.preventDefault();location.hash='';ruta()}};
 const cab=el('div','cab'),ic=el('span','ic'),h=el('h2',0,c.nombre),fv=el('button','fav');ic.innerHTML=U.svg(U.ICONO_DE[c.id]);ic.firstChild.setAttribute('aria-hidden','true');
 fv.type='button';fv.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.500 2.600 5.300 5.900.8-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.300-4.100 5.900-.8z"/></svg>';
 const pf=()=>{const on=favs().includes(c.id);fv.setAttribute('aria-pressed',on);fv.setAttribute('aria-label',on?'Quitar de favoritas':'Agregar a favoritas')};pf();fv.onclick=()=>{const f=favs(),i=f.indexOf(c.id);i<0?f.push(c.id):f.splice(i,1);poner('prasyCalcFav',f);pf();lista()};
 cab.append(ic,h,fv);v.append(at,cab);
 if(!c.libre&&!premium()&&usos()>=TOPE){const t=el('div','tope');t.append(el('h3',0,'Usaste tus 5 cálculos de hoy'),el('p',0,'Mañana tienes otros 5. Con Premium no hay límite, aquí y en la extensión.'));const p=el('p'),a=el('a','btn','Ver Premium');a.href='../../#planes';p.append(a);t.append(p);v.append(t);fin(c);return}
 if(c.nota&&!/PRAS/.test(c.nota))v.append(el('p','nota-c',c.nota));
 const f=el('form','f cambia');f.noValidate=true;for(const e of['input','change'])f.addEventListener(e,()=>{if(!tocado){tocado=true;calcula()}});f.onsubmit=e=>{e.preventDefault();D.activeElement?.blur()};f.append(...c.campos.map(campo));v.append(f);
 const r=el('div','r vacio');r.id='r';r.setAttribute('role','status');v.append(r,el('p','avisa','Es un apoyo: confirma con la guía del MSP y tu criterio. Los datos no se guardan.'));if(c.fuente){const p=el('p','fte','Fuente: '),a=el('a',0,c.fuente[0]);a.href=c.fuente[1];a.target='_blank';a.rel='noopener';p.append(a);v.append(p)}
 const bj=el('button','baja');bj.type='button';bj.id='baja';bj.onclick=()=>r.scrollIntoView({block:'center',behavior:H.classList.contains('quieto')?'auto':'smooth'});v.append(bj);
 if(c.id==='dosis')dosis();else empareja();
 if(datos)for(const[k,x]of Object.entries(datos)){const i=f.querySelector(`[data-id="${k}"]`);if(i&&x){tocado=true;i.value=x;val[k]=x;if(k==='f')dosis()}}
 mira.disconnect();mira.observe(r);calcula();fin(c)}
function fin(c){D.title=nom(c)+' · Calculadoras de Prasy';lista();if(!PC.matches)scrollTo(0,0)}
let visto=true;const mira=new IntersectionObserver(l=>{visto=l.at(-1).isIntersecting;barra()},{rootMargin:'0px 0px -60px'});
function barra(){const b=$('#baja'),r=$('#r');if(b)b.classList.toggle('ve',!visto&&!!r&&!r.classList.contains('vacio')&&!!b.textContent)}
const limpio=t=>t.replace(/👉|✅|⏭|ℹ️|📋/gu,'').replace(/([\d.,]+) (\p{L}+)\(s\)/gu,(m,n,p)=>`${n} ${p}${num(n)>1?/[aeiouy]$/.test(p)?'s':'es':''}`).replace(/ (más|menos) que la dosis calculada/,'. Es $1 que la dosis calculada').replace(/\s+/g,' ').trim();
function linea(t){const ojo=/⚠️/.test(t),x=limpio(t.replace(/⚠️/g,'')),tit=/^<b>[^<]*<\/b>$/.test(x),li=el('li',tit?'t':ojo?'ojo':'');li.innerHTML=(tit?x.replace(/:<\/b>$/,'</b>'):x).replace(/^• /,'');return li}
function calcula(){const c=act,r=$('#r');if(!c||!r)return;let o=null;if(tocado||c.libre)try{o=c.calc(val,c.campos)}catch{o=null}
 if(!o){r.className='r vacio';r.textContent=c.campos.some(k=>k.tipo==='sel'&&k.ops[0][0]===''&&k.ops.length<6)&&c.campos.length>4?'Responde todas las preguntas para ver el resultado.':'Completa los datos y aquí sale el resultado.';if(c.campos.every(k=>k.tipo==='chk'||k.tipo==='tit')){r.textContent='Marca lo que tenga. ';const b=el('button','btn chico copia','No tiene ninguno');b.type='button';b.onclick=()=>{tocado=true;calcula();r.tabIndex=-1;r.focus({preventScroll:true})};r.append(b)}$('#baja').textContent='';barra();return}
 const listo=!/^Escribe/.test(o.lineas[0]||'');
 if(listo&&!contado&&!c.libre){if(!gasta()){r.className='r';r.textContent='Usaste tus 5 cálculos de hoy.';return}contado=true}
 r.className='r';r.replaceChildren(el('h3',0,o.titulo));
 if(o.tabla){const u=el('ul','todas');for(const x of o.tabla){const li=el('li'),b=el('button',x.no?'no':'');b.type='button';b.append(el('b',0,x.nom),el('span',0,x.d));if(x.pr)b.append(el('small',0,x.pr));if(x.no)b.disabled=true;else b.onclick=()=>{const d={f:x.k,peso:val.peso,edad:val.edad};pasa=d;location.hash='dosis'};li.append(b);u.append(li)}r.append(u,el('p','avisa',o.nota));$('#baja').textContent='Ver las dosis para '+String(val.peso)+' kg';barra();return}
 const[p,...mas]=o.lineas,m=el('p','m'+(/⚠️/.test(p)?' ojo':''));m.innerHTML=limpio(p.replace(/⚠️/g,''));
 const largas=/^(<b>|•)/.test(p)||/^Edad( gestacional)?: /.test(p)&&/<b>/.test(mas[0]||'');
 if(!largas||/^Edad/.test(p))r.append(m);if((largas&&!/^Edad/.test(p)?o.lineas:mas).length){const u=el('ul');u.append(...(largas&&!/^Edad/.test(p)?o.lineas:mas).map(linea));r.append(u)}
 if(listo){const b=el('button','btn chico copia','Copiar');b.type='button';b.onclick=async()=>{try{await navigator.clipboard.writeText(o.copiar.replace(/<\/?b>/g,''));b.textContent='Copiado'}catch{b.textContent='No se pudo copiar'}setTimeout(()=>b.textContent='Copiar',1800)};r.append(b)}
 $('#baja').textContent=largas?'Ver el resultado':D.createRange().createContextualFragment(p).textContent.replace(/⚠️ ?/g,'').slice(0,80);barra()}

/* ---------- cada calculadora tiene su dirección: el botón «atrás» del celular vuelve a la lista ---------- */
let pasa=null;
function ruta(){const id=decodeURIComponent(location.hash.slice(1));if(id){const d=pasa;pasa=null;abre(id,d)}else if(PC.matches){abre(favs()[0]||'dosis')}else{act=null;H.classList.remove('una');D.title='Calculadoras clínicas en tu celular, sin internet · Prasy';lista()}}
addEventListener('hashchange',()=>{if(location.hash.length>1)history.replaceState({p:1},'');ruta()});PC.addEventListener('change',()=>{if(!act)ruta();else lista()});
cupo();ruta();revisaPremium();
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
