/* Prasy · simulador para el examen de habilitación del CACES. Todo queda en este navegador. */
(()=>{
const $=s=>document.querySelector(s),CLAVE='prasyCaces',MIN=160,TANDA=10,IND=CACES_IND,quieto=document.documentElement.classList.contains('quieto');
let D={};try{D=JSON.parse(localStorage.getItem(CLAVE)||'{}')||{}}catch{}
if(D.f||D.h)D={med:{v:{},h:D.h||[],e:null}};                       // formato de la primera versión
if(!IND[D.k])D.k='med';
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch{}};
/* cuántas preguntas respondes cada día: con eso «Tu Prasy» lleva la racha */
const suma=n=>{if(!(n>0))return;const r=D.r&&typeof D.r==='object'?D.r:D.r={},h=hoy();r[h]=(r[h]||0)+n;for(const d in r)if(+d<h-120)delete r[d]};
const P=()=>{const p=D[D.k]&&typeof D[D.k]==='object'?D[D.k]:D[D.k]={};p.v??={};p.h??=[];p.e??=null;return p};   // v: última respuesta (1 bien, 0 mal), h: simulacros, e: simulacro en curso
const C=()=>IND[D.k].c,comp=i=>i.split(/[-\d]/)[0].toUpperCase(),viva=e=>e&&(!e.fin||e.fin>Date.now());
for(const k in IND){const p=D[k];if(!p||typeof p!=='object')continue;const x=i=>String(i).includes('-');for(const m of['v','g','t'])for(const i in p[m]||{})if(x(i))delete p[m][i];if(p.e?.p?.some(y=>x(y.i)))p.e=null}   // limpia lo guardado de preguntas que ya no están
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nodo=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const con=(p,...h)=>{p.append(...h);return p};
const pedidos={};                                                    // el banco de cada carrera se baja una sola vez
const banco=(k=D.k)=>pedidos[k]??=new Promise((si,no)=>{const s=nodo('script');s.src=`${k}.js?v=${IND[k].v}`;s.onload=()=>{const b=CACES[k];b.m=new Map(b.q.map(q=>[q.i,q]));b.revision=b.q.filter(dudosa);b.q=b.q.filter(q=>!dudosa(q));si(b)};s.onerror=()=>{delete pedidos[k];s.remove();no()};document.head.append(s)});
let B=null,S=null,t=0;                                               // S: sesión {tipo:'ex'|'pr', c:componente, p:[{i,o,r,m}], n, fin}
const con_=f=>async()=>{const k=D.k;let b;try{b=await banco()}catch{$('#sinred').hidden=false;return}if(k===D.k){B=b;f()}};
const nueva=(qs,tipo,c,min=MIN)=>({tipo,c,n:0,fin:tipo==='ex'&&min?Date.now()+min*6e4:0,p:qs.map(q=>({i:q.i,o:mezcla(q.o.map((_,k)=>k)),r:-1,m:0}))});
const ve=x=>{for(const k of['ini','arm','exa','res','tar','fmz'])$('#'+k).hidden=k!==x;document.body.classList.toggle('en-sesion',x==='exa'||x==='tar');scrollTo(0,0)};
/* D.m: cuándo quiere ver la explicación. 'm' al responder, 'f' al final. Sin elegir: al responder, salvo el simulacro completo */
const prac=(qs,c)=>{const s=nueva(qs,D.m==='f'?'ex':'pr',c,0);if(D.m==='f')s.q=1;return s};   // q: práctica con respuestas al final, no reemplaza al simulacro a medias
const enRevision=new Set(["bi57", "bi58", "bi64", "ci195", "go193", "go302", "go363", "go378", "mi608", "mo30", "op205", "pd26", "pd51", "pd87", "pe678"]);const falladas=()=>Object.keys(P().v).filter(i=>P().v[i]===0&&!enRevision.has(i));
/* repaso inteligente (repaso.js): cada pregunta fallada vuelve cuando está por olvidarse, y nunca después del examen de tu plan */
const RP=PrasyRepaso,DIA=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)},examen=()=>{try{const f=JSON.parse(localStorage.getItem('prasyPlanE')||'null')?.f;return/^\d{4}-\d\d-\d\d$/.test(f||'')?Math.floor(Date.parse(f+'T00:00:00Z')/864e5):0}catch{return 0}};
const anota=(i,ok)=>RP.nota(P(),i,ok,DIA(),examen());
/* tanda de práctica: primero las que no ha visto, luego las falladas y al final las que ya acertó */
const tanda=c=>{const v=P().v,g=[[],[],[]];for(const q of mezcla(B.q))if(!c||q.c===c)g[v[q.i]===undefined?0:v[q.i]===0?1:2].push(q);return mezcla(g.flat().slice(0,TANDA))};

function inicio(){clearInterval(t);S=null;ve('ini');const p=P();$('#sinred').hidden=true;
 for(const b of $('#car').children)b.setAttribute('aria-pressed',b.dataset.k===D.k);
 const e=viva(p.e)?p.e:null;if(p.e&&!e){con_(()=>{if(!p.e)return;S=p.e;if(S.p.every(x=>B.m.has(x.i)))termina(true);else{p.e=null;guarda()}})()}pinArma();
 const a=PL.tiene('caces');$('#bPra').textContent=a?'Practicar 10 preguntas':e?.b?'Seguir mi simulador breve':'Simulador breve de 20 preguntas';
 for(const[s,k]of[['#bExa',e?'':'simulacro'],['#bRep','caces'],['#bTar','caces']]){const b=$(s);if(k&&!a)b.dataset.prem=k;else delete b.dataset.prem}
 $('#bExa').hidden=!a&&!!e?.b;$('#bExa').textContent=e?`Seguir mi simulacro (${e.p.filter(x=>x.r>=0).length} de ${e.p.length})`:'Hacer un simulacro completo';
 repaso();
 $('#hist').hidden=!p.h.length;$('#hist').textContent=p.h.length?`Tu último simulacro: ${p.h.at(-1)} de 100${p.h.length>1?`. El mejor: ${Math.max(...p.h)}`:''}.`:'';
 if($('#mC').dataset.k!==D.k){$('#mC').dataset.k=D.k;$('#mC').replaceChildren(new Option('Todos los temas',''),...Object.entries(C()).filter(([,x])=>x[2]).map(([k,[m]])=>new Option(m,k)))}panel();
 const n={};for(const i in p.v)if(p.v[i])n[comp(i)]=(n[comp(i)]||0)+1;
 reparto(n);especial();pinCu();PL.pinta()}
/* lo que toca hoy y lo que viene en dos semanas */
function repaso(){const p=P(),h=DIA();RP.pon(p,falladas(),h,B&&S===null&&B.m?.size&&pedidos[D.k]&&CACES[D.k]===B?i=>B.m.has(i):null);const n=RP.tocan(p,h).length,A=RP.agenda(p,h),E=RP.etapas(p),tot=E[0]+E[1]+E[2],s=$('#rep');s.hidden=!tot&&!E[3];if(s.hidden)return;
 const ex=examen(),max=Math.max(4,...A),prox=A.findIndex((x,i)=>i&&x);$('#rpT').textContent=n?`Hoy te ${n===1?'toca 1':'tocan '+n}`:tot?'Hoy no te toca ninguna':'Ya las sabes todas';
 $('#rpP').textContent=n?'Son las que fallaste y están por olvidársete. Si aciertas, tardan más en volver.':tot?`La próxima vuelve ${prox>0?cuando(prox):'en más de dos semanas'}. Puedes adelantar, aunque recuerdas mejor si esperas.`:'Cuando falles una pregunta, vuelve aquí sola el día que la necesitas.';
 const b=$('#bRep');b.hidden=!tot;b.textContent=n?`Repasar ${n===1?'la de hoy':n>RP.LOTE?`las primeras ${RP.LOTE}`:'las '+n+' de hoy'}`:'Adelantar';b.className=n?'b p':'b';
 $('#rpB').replaceChildren(...A.map((x,k)=>{const d=new Date(Date.now()+k*864e5),l=con(nodo('li',null,(k?'':'hoy')+(ex===h+k?' ex':'')),nodo('b',x||''),nodo('i'),nodo('span',k?'DLMMJVS'[d.getDay()]:'Hoy'));l.style.setProperty('--v',x/max);l.style.setProperty('--i',k);l.title=`${k?d.toLocaleDateString('es-EC',{weekday:'long',day:'numeric',month:'long'}):'Hoy'}: ${x} ${x===1?'pregunta':'preguntas'}`+(ex===h+k?'. Día de tu examen':'');return l}));
 $('#rpE').replaceChildren(...['Recién falladas','Ya las recuerdas días','Ya las recuerdas semanas','Fijas'].map((t,k)=>con(nodo('li'),nodo('b',E[k]),nodo('span',t))))}
/* las 100 preguntas: cada parte con su color, su dibujo en 3D y sus temas */
const FIG={med:{MI:'corazon',PE:'lactante',GO:'utero',CI:'digestivo',SM:'cerebro',SP:'virus',BI:'cuerpo'},enf:{FC:'glucometro',MN:'gestacion',AA:'pulmon',CO:'p_refri',BA:'cuerpo'},odo:{OP:'c_muela_c2',OD:'c_arcada_supk',CB:'p_mandi_tercer',RO:'c_arcada_sup',EN:'c_muela_endo',PD:'c_muela_perio',PB:'p_trige',FA:'bacteria',MO:'corazon'}};let RE='';
function reparto(n){const c=C(),ks=Object.keys(c).filter(k=>c[k][2]);if(!c[RE]?.[2])RE=ks[0];
 const v=$('#scV');if(v.dataset.k!==D.k){v.dataset.k=D.k;v.replaceChildren();v.classList.toggle('llena',D.k==='enf');const m=nodo('video'),x={med:'lam/corazon',enf:'lam/x-tec-tec_carga'}[D.k]||'lam/boca';Object.assign(m,{muted:true,loop:true,playsInline:true,poster:x+'.webp',src:x+'.mp4'});m.setAttribute('muted','');if(!quieto)m.play().catch(()=>{});v.append(m)}
 $('#scC').replaceChildren(...ks.flatMap(k=>Array.from({length:c[k][1]},()=>{const i=nodo('i');i.dataset.k=k;i.style.setProperty('--c',TINTE[ks.indexOf(k)]);return i})));
 $('#comps').replaceChildren(...ks.map((k,j)=>{const[m,p,h]=c[k],b=con(nodo('button'),nodo('b',m),nodo('span',p)),i=nodo('i');b.type='button';b.dataset.k=k;b.style.setProperty('--c',TINTE[j]);b.style.setProperty('--w',Math.min(1,(n[k]||0)/h));b.title=n[k]?`${Math.min(n[k],h)} de ${h} dominadas`:`${h} preguntas`;b.append(i);b.onclick=()=>{RE=k;detalle(n)};return b}));detalle(n)}
function detalle(n){const c=C()[RE],h=c[2],d=$('#scD'),im=nodo('img'),t=con(nodo('div'),nodo('h3',c[0]),nodo('p',`${c[1]} de cada 100 preguntas del examen. ${n[RE]?`Dominas ${Math.min(n[RE],h)} de ${mil(h)}.`:`Aquí tienes ${mil(h)} para practicar.`}`)),b=nodo('button','Practicar esta parte','b p'),u=nodo('div',null,'sc-te');b.type='button';if(!PL.tiene('caces'))b.dataset.prem='caces';const k=RE;b.onclick=con_(()=>empieza(prac(tanda(k),k)));
 im.src='lam/'+(FIG[D.k]?.[RE]||'cuerpo')+'.webp';im.alt='';im.className='la';(globalThis.CACES_TEMAS?.[D.k]?.[RE]||[]).forEach(([m],i)=>{const a=nodo('a',m);a.href=`#tema-${D.k}-${RE}-${i}`;u.append(a)});if(c[3]){const l=nodo('div',null,'sc-n');l.append(...[1,2,3].filter(x=>c[3][x-1]).map(x=>{const y=con(nodo('button'),barr(x),nodo('span',c[3][x-1]===1?NIV[x]:NIV[x]+'s'),nodo('b',mil(c[3][x-1])));y.type='button';if(!PL.tiene('caces'))y.dataset.prem='armar';y.onclick=()=>abreArma('',null,{solo:k,d:[x]});return y}));t.append(l)}t.append(u,b);d.replaceChildren(im,t);
 for(const x of $('#comps').children)x.setAttribute('aria-pressed',x.dataset.k===RE);for(const x of $('#scC').children)x.classList.toggle('on',x.dataset.k===RE);PL.pinta?.()}
function pinCu(){const m=D.m||'m';for(const b of $('#cu').children)b.setAttribute('aria-pressed',b.dataset.v===m);$('#cuN').textContent=m==='f'?'Respondes todo y ves las explicaciones al entregar.':'Respondes y enseguida ves por qué sí y por qué no.'+(D.m?'':' El simulacro completo las deja para el final, como el examen.')}
for(const b of $('#cu').children)b.onclick=()=>{D.m=b.dataset.v;guarda();pinCu()};

/* el plan gratis: un simulador breve de 20 preguntas al día. Lo demás es Premium */
const PL=PrasyPlan;
function empieza(s){if((s.tipo==='pr'||s.q)&&!s.z&&!PL.tiene('caces'))return PL.abre('caces');S=s;clearInterval(t);if((s.tipo==='ex'&&!s.q)||s.z){P().e=s;guarda();if(s.fin)t=setInterval(reloj,1000)}ve('exa');$('#reloj').textContent='';$('#exa').classList.toggle('practica',s.tipo!=='ex');
 $('#mapaP').replaceChildren(...s.p.map((_,k)=>{const b=nodo('button',k+1);b.type='button';b.onclick=()=>{S.n=k;pinta(true)};return b}));reloj();pinta();pausa()}
/* pausa: guarda lo que queda y tapa la pregunta */
function pausa(si){const s=S;if(!s)return;if(si&&s.fin){s.pa=Math.max(1e3,s.fin-Date.now());s.fin=0;clearInterval(t);guarda()}else if(si===false&&s.pa){s.fin=Date.now()+s.pa;delete s.pa;guarda();clearInterval(t);t=setInterval(reloj,1000);reloj()}
 const p=!!s.pa;$('#exa').classList.toggle('pausada',p);$('#pausa').hidden=!p;$('#bPau').hidden=!s.fin;if(p){const r=s.p.filter(y=>y.r>=0).length;$('#pausa p').textContent=`Llevas ${r} de ${s.p.length} y te quedan ${dur(Math.max(1,Math.ceil(s.pa/6e4)))}. El reloj no corre mientras tanto.`;$('#reloj').textContent='';$('#pausa h2').focus({preventScroll:true})}}
$('#bPau').onclick=()=>pausa(true);$('#bCon').onclick=()=>{pausa(false);$('#pt').focus({preventScroll:true})};
function reloj(){if(!S||!S.fin)return;const q=S.fin-Date.now();if(q<=0)return termina(true);const m=Math.ceil(q/6e4),r=$('#reloj');r.textContent=m>1?`Quedan ${m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}`:'Queda menos de 1 minuto';r.classList.toggle('poco',m<=10)}

/* explicación completa: por qué sí, dibujos, por qué no las otras y qué recordar */
function figuras(q,mc){const c=nodo('div',null,'figs'),pon=()=>{let l=null,ya=false;try{const e=globalThis.PrasyLamina?.elige(q);ya=!!(mc&&e&&PrasyMeca.repite.has(e[1]));l=ya?null:globalThis.PrasyLamina?.(q)}catch{}const g=q.d.filter(d=>!(l||ya)||!PrasyLamina.sobra(d)).map(d=>{try{return dibujo(d)}catch{return null}}).filter(Boolean);if(l)g.unshift(l);g.length?c.replaceChildren(...g):c.remove()};globalThis.dibujo?pon():addEventListener('load',pon,{once:true});return c}
/* apoyo visual: [animación de la fisiopatología, láminas y dibujos]. La animación nueva acompaña a las figuras; la antigua (fisio.js) las reemplaza */
function apoyo(q){const m=globalThis.PrasyMeca?.(q.i),a=m||!globalThis.PrasyLamina?.elige(q)&&globalThis.prasyFisio?.(q.i)||null;return[a,(m||!a)&&(q.d.length||globalThis.PrasyLamina?.elige(q))?figuras(q,!!m):null]}
/* lo que se ve gratis: las imágenes y animaciones de 3 preguntas al día. La marca va en la pregunta, así volver a mirarla no gasta otra */
const LLANO=new Set('compara pasos cadena lista linea barras rangos tabla2 cuenta escala curvas principios intervalo personas genograma'.split(' '));
function apoyoDe(q,x){const m=globalThis.PrasyMeca?.de[q.i],l=globalThis.PrasyLamina?.elige(q),v=m||l||globalThis.PrasyMeca&&q.d.some(d=>!LLANO.has(d[0]));
 if(!v||PL.tiene('visual')||x.vi)return apoyo(q);if(PL.quedan('visual')){x.vi=1;PL.suma('visual');guarda();return apoyo(q)}
 const c=nodo('section',null,'cie'),i=nodo('div',null,'cie-i'),s=nodo('div',null,'cie-t'),b=nodo('button','Ver el plan CACES');i.setAttribute('aria-hidden','true');const u=m?`lam/m-${m}.webp`:l?`lam/${PrasyLamina.lista[l[1]].f||l[1]}.webp`:'lam/corazon.webp';i.append(Object.assign(new Image(),{src:u,alt:'',decoding:'async'}));
 b.type='button';b.className='b p';b.onclick=()=>PL.abre('visual');s.append(nodo('h3',m?PrasyMeca.lista[m].t:l?PrasyLamina.lista[l[1]].t:'Imagen de esta explicación'),nodo('p',`${m?'Esta animación':'Esta imagen'} se abre con el plan CACES. Gratis ves las de 3 preguntas al día.`),b);c.append(i,s);
 const g=q.d.filter(d=>LLANO.has(d[0]));const h=nodo('div',null,'figs');for(const d of g)try{const e=dibujo(d);if(e)h.append(e)}catch{}return[c,h.firstChild?h:null]}
/* el porqué de la correcta ya está dentro de la explicación completa: no se escribe dos veces */
const rec=q=>q.m?con(nodo('p',null,'rec'),nodo('b','Para recordar'),q.m):'';
/* la pregunta puede llegar antes que su explicación: se dice, y no quedan huecos */
const pelada=q=>!q.e&&!q.z&&!q.w.some(Boolean),espera=()=>con(nodo('p',null,'esp'),nodo('b','Explicación en camino. '),'La respuesta correcta ya está marcada. El porqué lo estamos escribiendo.');
function repite(q){const w=q.w[0].replace(/\.$/,'').toLowerCase();return!!q.e?.some(x=>x.toLowerCase().includes(w))}
function dudosa(q){return q?.f?.startsWith('REVISAR ')}
function fuentes(q){
 const list=nodo('div',null,'tema');
 if(!q.f)return list;
 list.append(nodo('b','Para consultar'));
 for(const ref of q.f.replace(/^REVISAR /,'').split(' ;; ')){
  const [nombre,url]=ref.split('|');
  const item=nodo('div');
  item.append(url?.startsWith('https://')?enlace(nombre,url):nombre);
  list.append(item)
 }
 return list
}
function evidencia(q){
 const box=nodo('div');
 box.append(nodo('p',q.q,'tQ'));
 const op=nodo('ul',null,'otras');
 q.o.forEach((o,j)=>op.append(con(nodo('li'),nodo('b',(j?'':'Clave original · ')+o),nodo('span',q.w[j]))));
 box.append(op,rec(q),fuentes(q));
 return box
}
const VIS='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="',cap=s=>s[0].toUpperCase()+s.slice(1);
const apunte=q=>globalThis.PrasyApuntes?[PrasyApuntes.caja(q,D.k,'')]:[];
/* cuándo vuelve esta pregunta. Si la acertó por suerte, lo dice y vuelve mañana */
function vuelta(q,x){if(x.u===undefined||S?.tipo!=='pr')return null;const n=x.u===0?-1:x.u===null?null:x.u-DIA(),e=nodo('em',n===null?'':n<0?'Ya quedó fija: sale de tu repaso.':`Vuelve a tu repaso ${cuando(n)}.`,'vu');if(x.r===0&&!x.a){const b=nodo('button','La adiviné');b.type='button';b.title='Cuenta como fallada y vuelve mañana';b.onclick=()=>{const p=P();if(x.b)p.b[x.i]=x.b;else delete p.b?.[x.i];if(x.u===0)p.fx=Math.max(0,(p.fx||1)-1);p.v[x.i]=0;x.a=1;x.u=anota(x.i,false);guarda();e.textContent='Anotado: vuelve a tu repaso mañana.'};e.append(' ',b)}return e.childNodes.length?e:null}
/* repaso del tema: donde la pregunta solo marca la correcta, se explica el tema con una pregunta propia (tema.js) */
function repasoTema(q,x){const k=globalThis.CACES_TEMA?.[q.i],p=k&&B?.m.get(k);if(!p||q.e&&q.d.length)return null;const s=nodo('section',null,'rt'),[an,fi]=apoyoDe(p,x),d=nodo('dl',null,'pq');s.append(nodo('h3','Repaso del tema: '+p.t),nodo('p','Esta explicación la escribió Prasy para otra pregunta del mismo tema.','rt-n'));
 if(an||fi)s.append(an||fi);if(p.z)d.append(llega(p));for(const y of p.e||[]){const m=y.match(/^([^:.]{3,34}): (.+)$/);d.append(con(nodo('div'),...(m?[nodo('dt',m[1]),nodo('dd',cap(m[2]))]:[nodo('dd',y)])))}if(p.z||p.e)s.append(d);if(an&&fi)s.append(fi);s.append(con(nodo('p',null,'rec'),nodo('b','Para recordar'),p.m));return s}
/* el razonamiento: de los datos del caso a la respuesta */
const llega=q=>con(nodo('div',null,'zz'),nodo('dt','Cómo se llega'),nodo('dd',q.z));
function panelExp(q,x){const ok=x.r===0,v=nodo('div',null,'vd '+(ok?'bi':'ma'));v.innerHTML=VIS+(ok?'m14 25 7 7 14-16':'m17 17 14 14M31 17 17 31')+'"/></svg>';v.append(con(nodo('p'),nodo('b',ok?'¡Correcto!':'No es esa'),nodo('span',ok?q.o[0]:`Es la ${'ABCDE'[x.o.indexOf(0)]}: ${q.o[0]}`)));const L=[v],[an,fi]=apoyoDe(q,x),vu=vuelta(q,x);if(vu)v.lastChild.append(vu);
 if(an)L.push(an);else if(fi)L.push(fi);
 if(q.e||q.z){const k=nodo('dl',null,'pq');if(q.z)k.append(llega(q));for(const y of q.e||[]){const m=y.match(/^([^:.]{3,34}): (.+)$/);k.append(con(nodo('div'),...(m?[nodo('dt',m[1]),nodo('dd',cap(m[2]))]:[nodo('dd',y)])))}L.push(k)}
 if(an&&fi)L.push(fi);
 if(pelada(q))L.push(espera());const rt=repasoTema(q,x);if(!rt||q.e)L.push(rec(q));if(rt)L.push(rt);if(q.f)L.push(fuentes(q));
 L.push(con(nodo('p',null,'tema'),`Tema del examen: ${q.t.split(' · Banco ')[0]}. Pregunta ${q.i.toUpperCase()}. `,enlace('¿Ves un error? Escríbenos','https://www.instagram.com/prasyec')),...apunte(q));return L}
function explica(q,x,letras){
 if(letras&&!dudosa(q))return panelExp(q,x);
 if(dudosa(q))return [nodo('p','Clave en revisión. Compara las opciones con la fuente.','ver'),evidencia(q)];
const L=[],le=o=>letras?'ABCDE'[x.o.indexOf(o)]+'. ':'',ver=nodo('p',null,'ver');
 if(q.e){                                                              // explicación completa: tarjeta con la respuesta, el porqué paso a paso y su dibujo
  L.push(x.r===0?con(ver,nodo('b','Correcto.','ok')):x.r>0?con(ver,nodo('b','No es esa.','mal'),' ',q.w[x.r]):ver);if(x.r<0)ver.append(nodo('b','No la respondiste.','mal'));
  const k=con(nodo('div',null,'compl'),con(nodo('p',null,'compl-t'),nodo('span','La respuesta correcta es'),nodo('b',le(0)+q.o[0])),repite(q)?'':nodo('p',q.w[0]));if(q.z)k.append(con(nodo('p'),nodo('b','Cómo se llega. '),q.z));
  for(const y of q.e){const m=y.match(/^([^:.]{3,34}): (.+)$/);k.append(m?con(nodo('p'),nodo('b',m[1]+'. '),m[2][0].toUpperCase()+m[2].slice(1)):nodo('p',y))}L.push(k)}
 else if(x.r===0)L.push(con(ver,nodo('b','Correcto.','ok'),' ',q.w[0]));
 else{if(x.r>0)L.push(con(ver,nodo('b','No es esa.','mal'),' ',q.w[x.r]));L.push(con(nodo('p',null,'ver'),nodo('b',`Es ${letras?'la '+le(0):''}${q.o[0]}.`,'ok'),' ',q.w[0]))}
 L.push(...apoyoDe(q,x).filter(Boolean));
 const u=nodo('ul',null,'otras');for(const o of x.o)if(o&&o!==x.r)u.append(con(nodo('li'),nodo('b',le(o)+q.o[o]),nodo('span',q.w[o])));
 if(pelada(q))L.push(espera());else L.push(nodo('h3',x.r>0?'Por qué tampoco las otras':'Por qué no las otras'),u);L.push(rec(q));
 {const rt=repasoTema(q,x);if(rt)L.push(rt)}if(q.f)L.push(fuentes(q));
 L.push(con(nodo('p',null,'tema'),`Tema del examen: ${q.t.split(' · Banco ')[0]}. Pregunta ${q.i.toUpperCase()}. `,enlace('¿Ves un error? Escríbenos','https://www.instagram.com/prasyec')),...apunte(q));return L}
const enlace=(x,h)=>{const a=nodo('a',x);a.href=h;a.target='_blank';a.rel='noopener';return a};

function pinta(foco){const s=S,x=s.p[s.n],q=B.m.get(x.i),pr=s.tipo==='pr',hecha=x.r>=0;
 $('#cuenta').textContent=`Pregunta ${s.n+1} de ${s.p.length}`;$('#pc').textContent=C()[q.c][0];$('#pn').textContent=NIV[nv(q)];$('#pn').className='nv n'+nv(q);$('#pt').textContent=q.q;
 $('#av').style.transform=`scaleX(${s.p.filter(y=>y.r>=0).length/s.p.length})`;
 $('#ops').replaceChildren(...x.o.map((o,k)=>{const b=con(nodo('button'),nodo('i','ABCDE'[k]),nodo('span',q.o[o]));b.type='button';b.setAttribute('aria-pressed',x.r===o);b.style.setProperty('--i',k);
  if(pr&&hecha){b.disabled=true;b.className=o===0?'si':o===x.r?'no':'ot';if(!o||o===x.r)b.append(nodo('em',o?'Tu respuesta':'Correcta'));if(q.w[o]&&!dudosa(q)&&!(o===0&&repite(q)))b.append(nodo('small',q.w[o]))}
  b.onclick=()=>responde(o);return b}));
 $('#exp').replaceChildren(...(pr&&hecha?explica(q,x,true):[]));$('#exa').classList.toggle('con-exp',pr&&hecha);$('#dicho').textContent=pr&&hecha?(x.r?`No es esa. Es ${q.o[0]}.`:'Correcto.'):'';
 $('#bAnt').disabled=!s.n;const ult=s.n===s.p.length-1,falta=s.p.some(y=>y.r<0);
 $('#bSig').textContent=ult?(pr&&!s.z?(falta?'Ir a la que falta':'Ver mi resultado'):'Entregar'):'Siguiente';
 $('#bMar').hidden=pr&&!s.z;$('#bMar').setAttribute('aria-pressed',!!x.m);$('#bMar').lastChild.textContent=x.m?'Quitar la marca':'Marcar para revisar';$('#bFin').hidden=pr&&!s.z?!s.p.some(y=>y.r>=0)||(ult&&!falta):ult;
 [...$('#mapaP').children].forEach((b,k)=>{const y=s.p[k];b.className=(y.r>=0?(pr?(y.r?'no':'si'):'ya'):'')+(y.m?' mar':'');k===s.n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.setAttribute('aria-label',`Pregunta ${k+1}${y.r>=0?(pr?(y.r?', fallada':', correcta'):', respondida'):''}${y.m?', marcada':''}`)});
 $('#avisoE').hidden=true;if(foco){$('#pt').focus({preventScroll:true});scrollTo(0,0)}}
function responde(o){const x=S.p[S.n],pr=S.tipo==='pr',k=[...$('#ops').children].indexOf(document.activeElement);if(pr&&x.r>=0)return;x.r=!pr&&x.r===o?-1:o;
 if(pr){P().v[x.i]=o?0:1;x.b=P().b?.[x.i]?[...P().b[x.i]]:null;x.u=anota(x.i,!o);suma(1)}guarda();pinta();
 if(pr){$('#bSig').focus({preventScroll:true});const y=$('#exp').getBoundingClientRect().top;scrollBy({top:innerWidth<1080?y-12:0,behavior:quieto?'auto':'smooth'});if(innerWidth>=1080)scrollTo({top:0,behavior:quieto?'auto':'smooth'})}
 else if(k>=0)$('#ops').children[k].focus({preventScroll:true})}
function sigue(){const s=S,u=s.p.length-1;if(s.n<u){s.n++;guarda();return pinta(true)}
 const falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'&&!s.z){if(falta){s.n=s.p.findIndex(y=>y.r<0);return pinta(true)}return termina()}
 if(falta&&$('#avisoE').hidden){$('#bEnt').textContent='Entregar así';$('#bVol').textContent='Ir a la que falta';$('#avisoE').hidden=false;$('#avisoE p').textContent=`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`;return $('#bEnt').focus()}termina()}
/* terminar antes de la última: el simulacro pide confirmar; la práctica se queda con las que respondió */
function fin(){const s=S,falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'&&!s.z){s.p=s.p.filter(y=>y.r>=0);s.n=0;return termina()}
 $('#avisoE').hidden=false;$('#avisoE p').textContent=falta?`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`:'Respondiste todas. ¿Quieres terminar ahora?';$('#bEnt').textContent=falta?'Terminar así':'Terminar';$('#bVol').textContent=falta?'Seguir respondiendo':'Seguir revisando';$('#bEnt').focus({preventScroll:true});$('#avisoE').scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'})}
function aro(p,m){const c=p>=70?'var(--bien)':p>=50?'#C77700':'var(--mal)',r=$('#re');r.innerHTML=`<svg viewBox="0 0 220 220" role="img" aria-label="${p} por ciento de aciertos"><circle cx="110" cy="110" r="92"/><circle class="v" cx="110" cy="110" r="92" pathLength="100" style="stroke:${c};--p:${100-p}"/>${m?'<path d="M110 4v28" transform="rotate(252 110 110)"/>':''}</svg><p><b>${p}<small> %</small></b>${m?'<span>La marca es el 70 %</span>':''}</p>`}
/* cómo le fue por nivel, y los temas de esta vuelta por donde conviene empezar */
function pinNiv(s){const g={},m={};for(const x of s.p){const q=B.m.get(x.i),a=g[nv(q)]??=[0,0],b=m[q.c+tk(q)]??=[q.c,tk(q),0,0];a[1]++;b[3]++;if(!x.r){a[0]++;b[2]++}}
 const r=$('#rn'),ks=Object.keys(g),T=Object.values(m).filter(x=>x[2]<x[3]).sort((a,b)=>(b[3]-b[2])-(a[3]-a[2])||a[2]/a[3]-b[2]/b[3]).slice(0,3);r.hidden=s.p.length<5;if(r.hidden)return;
 const a=con(nodo('div'),nodo('h3','Por nivel'),con(nodo('ul',null,'rn-n'),...ks.map(k=>{const i=con(nodo('li'),barr(+k),nodo('b',NIV[k]),nodo('span',`${g[k][0]} de ${g[k][1]}`)),y=nodo('u');y.style.setProperty('--w',g[k][0]/g[k][1]);i.append(y);return i})));
 r.replaceChildren(a);if(T.length&&PL.tiene('caces'))r.append(con(nodo('div'),nodo('h3','Empieza por aquí'),con(nodo('ul',null,'rn-t'),...T.map(([c,i,b,n])=>{const y=con(nodo('button'),nodo('b',tNom(c,i)),nodo('span',`${C()[c][0]}: ${b} de ${n}`));y.type='button';y.onclick=()=>abreArma('',null,{solo:c,t:i});return con(nodo('li'),y)}))))}
function termina(tiempo){clearInterval(t);const s=S,p=P(),ex=s.tipo==='ex',bien=s.p.filter(x=>x.r===0).length,n=s.p.length,por=Math.round(bien/n*100);
 if((ex&&!s.q)||s.z)p.e=null;if(s.z)p.s=[...p.s||[],[hoy(),bien,n]].slice(-20);if(ex){suma(s.p.filter(x=>x.r>=0).length);if(!s.z&&!s.q)p.h=[...p.h,por].slice(-20);s.p.forEach(x=>{p.v[x.i]=x.r===0?1:0;anota(x.i,x.r===0)})}else if(s.z)s.p.forEach(x=>p.v[x.i]=x.r===0?1:0);guarda();ve('res');
 $('#rt').textContent=ex?`${bien} de ${n}${n===100?'':`: ${por} %`}`:`Acertaste ${bien} de ${n}`;const mal=s.p.filter(x=>x.r);
 $('#rf').textContent=(tiempo?'Se acabó el tiempo. ':'')+(ex&&!s.q?(por>=70?'Llegaste al 70 % que pide el examen. Repasa lo que fallaste y vuelve a intentarlo otro día.':`Te ${70-por===1?'faltó 1 punto':'faltaron '+(70-por)+' puntos'} para el 70 % que pide el examen. Empieza por el componente más bajo.`):(mal.length?'Las que fallaste vuelven solas a tu repaso, desde mañana.':'Todo correcto.'));
 aro(por,ex&&!s.q);const g={};for(const x of s.p){const k=comp(x.i);(g[k]??=[0,0])[1]++;if(!x.r)g[k][0]++}
 $('#rc').replaceChildren(...(Object.keys(g).length<2?[]:Object.keys(C()).filter(k=>g[k]).map(k=>{const i=nodo('i');i.style.setProperty('--w',g[k][0]/g[k][1]);return con(nodo('div'),nodo('span',C()[k][0]),nodo('b',`${g[k][0]} de ${g[k][1]}`),i)})));
 pinNiv(s);
 $('#bMas').hidden=ex&&!s.q;$('#bMas').textContent=`Seguir con otras ${Math.min(TANDA,s.c?C()[s.c][2]:TANDA)}`;$('#bMas').onclick=()=>empieza(prac(tanda(s.c),s.c));if(s.z){$('#bMas').hidden=false;$('#bMas').textContent=s.b?'Practicar por temas':'Armar otro simulacro';$('#bMas').onclick=()=>s.b?PL.tiene('caces')?inicio():PL.abre('caces'):abreArma()}$('#bMas').className=s.z&&mal.length&&ex?'b':'b p';
 $('#bFal').hidden=!mal.length;$('#bFal').className=ex?'b p':'b';$('#bFal').textContent=mal.length===1?'Practicar la que fallé':'Practicar las que fallé';$('#bFal').onclick=()=>empieza(prac(mal.map(x=>B.m.get(x.i)),s.c));
 $('#rl').textContent='Revisa tus respuestas';
 $('#rv').replaceChildren(...[...mal,...s.p.filter(x=>x.r===0)].map(x=>{const q=B.m.get(x.i),a=nodo('article'),d=nodo('details'),y=nodo('div',null,'exp');
  a.className=x.r===0?'si':x.r>0?'no':'nr';a.append(con(nodo('p',null,'comp'),C()[q.c][0],nodo('em',NIV[nv(q)],'nv n'+nv(q))),nodo('h4',q.q),con(nodo('p',null,'co'),nodo('b','Correcta: '),q.o[0]),...(x.r===0?[]:[nodo('p',x.r>0?'Marcaste: '+q.o[x.r]:'Sin responder','tuya')]),con(d,nodo('summary','Ver la explicación'),y));
  d.ontoggle=()=>{if(d.open&&!y.firstChild)y.append(...explica(q,x))};return a}));$('#rt').focus({preventScroll:true})}

/* ---------- tarjetas: t[id]=[escalón de 1 a 5, día en que vuelve] ---------- */
const PASOS=[1,3,7,16,35],MAZO=15,NUEVAS=10,hoy=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)},cuando=n=>n<1?'hoy':n===1?'mañana':`en ${n} días`;
const T=()=>P().t??={};let Z=null;                                   // Z: {c, p:[id], n, r:[cuántas de cada], v:Set repetidas, ant}
const tocan=c=>{const h=hoy(),t=T();return Object.keys(t).filter(i=>t[i][1]<=h&&(!c||comp(i)===c)).sort((a,b)=>t[a][1]-t[b][1])};
/* primero las que tocan hoy; luego nuevas, empezando por las que falló al practicar */
const mazo=c=>{const t=T(),v=P().v,a=tocan(c).filter(i=>B.m.has(i)&&!dudosa(B.m.get(i))).slice(0,MAZO),g=[[],[]];for(const q of mezcla(B.q))if(!t[q.i]&&(!c||q.c===c))g[v[q.i]===0?0:1].push(q.i);return a.concat(g.flat().slice(0,Math.min(NUEVAS,MAZO-a.length)))};
function panel(){const t=T(),s=$('#mC'),c=s.value,n=[0,0,0,0,0];for(const i in t)if(!c||comp(i)===c)n[t[i][0]-1]++;const tot=n.reduce((a,b)=>a+b,0),d=tocan(c).length,may=Math.max(1,...n);
 $('#mT').textContent=d?`Hoy te ${d===1?'toca 1 tarjeta':`tocan ${d} tarjetas`}.`:tot?'Hoy no te toca ninguna. Puedes adelantar con nuevas.':'Piensa la respuesta antes de darle la vuelta. Cada vez que la sabes, sube un escalón y tarda más en volver.';
 $('#esc').replaceChildren(...PASOS.map((x,k)=>{const l=con(nodo('li'),nodo('b',n[k]),nodo('span',x===1?'1 día':x+' días'));l.style.setProperty('--k',k);l.style.setProperty('--w',n[k]/may);l.title=`${n[k]} tarjetas vuelven cada ${x===1?'día':x+' días'}`;return l}));
 $('#bTar').textContent=d?`Repasar ${Math.min(d,MAZO)===1?'la de hoy':'las '+Math.min(d,MAZO)+' de hoy'}`:tot?`Ver ${NUEVAS} nuevas`:'Empezar con 10'}
function abreMazo(){if(!PL.tiene('caces'))return PL.abre('caces');const c=$('#mC').value,p=mazo(c);if(!p.length)return;Z={c,p,n:0,r:[0,0,0],v:new Set(),ini:p.length,ant:null,cara:0};ve('tar');carta()}
const vuelve=(i,k)=>{const L=(T()[i]||[0])[0],n=k===0?1:k===1?Math.max(1,Math.min(2,L-1)):Z.v.has(i)?1:Math.min(5,Math.max(2,L+1));return n};
function carta(){const i=Z.p[Z.n],q=B.m.get(i),k=$('#carta');Z.cara=0;$('#tCu').textContent=`${Z.n+1} de ${Z.p.length}`;$('#tAv').style.transform=`scaleX(${Z.n/Z.p.length})`;$('#tDes').hidden=!Z.ant;
 k.dataset.q=Math.min(2,Z.p.length-Z.n-1);const h=nodo('h2',q.q);h.tabIndex=-1;h.id='tP';
 const pi=nodo('button','Ver las opciones','enl'),ul=nodo('ul',null,'tOp');pi.type='button';pi.setAttribute('aria-expanded','false');ul.hidden=true;ul.append(...mezcla(q.o).map(o=>nodo('li',o)));pi.onclick=()=>{ul.hidden=!ul.hidden;pi.setAttribute('aria-expanded',!ul.hidden);pi.textContent=ul.hidden?'Ver las opciones':'Ocultar las opciones'};
 k.className='carta';k.replaceChildren(nodo('p',C()[q.c][0]+(Z.v.has(i)?' · otra vez':''),'comp'),h,pi,ul);$('#tVer').hidden=false;$('#tCal').hidden=true;scrollTo(0,0);h.focus({preventScroll:true})}
function voltea(){if(!Z||Z.cara)return;Z.cara=1;const i=Z.p[Z.n],q=B.m.get(i),k=$('#carta'),pon=()=>{const d=nodo('details'),u=nodo('ul',null,'otras'),r=nodo('p',q.o[0],'tR');r.tabIndex=-1;for(let o=1;o<q.o.length;o++)u.append(con(nodo('li'),nodo('b',q.o[o]),nodo('span',q.w[o])));d.append(nodo('summary',pelada(q)?'Las otras opciones':'Por qué no las otras'),u);
  k.className='carta atras';k.replaceChildren(nodo('p',q.q,'tQ'),r,pelada(q)?espera():nodo('p',q.w[0],'tW'),...(q.z?[con(nodo('dl',null,'pq'),llega(q))]:[]),...apoyo(q).filter(Boolean),rec(q),d,fuentes(q),nodo('p',`Tema del examen: ${q.t.split(' · Banco ')[0]}. Pregunta ${q.i.toUpperCase()}.`,'tema'));scrollTo(0,0);r.focus({preventScroll:true})};
 $('#tVer').hidden=true;$('#tCal').hidden=false;[...$('#tCal').children].forEach((b,x)=>b.lastChild.textContent=x===0?'otra vez hoy':cuando(PASOS[vuelve(i,x)-1]));
 if(quieto||!k.animate)return pon();k.animate([{transform:'perspective(1400px) rotateY(0)'},{transform:'perspective(1400px) rotateY(88deg)'}],{duration:130,easing:'ease-in'}).onfinish=()=>{pon();k.animate([{transform:'perspective(1400px) rotateY(-88deg)'},{transform:'perspective(1400px) rotateY(0)'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'})}}
function califica(x){if(!Z||!Z.cara)return;const i=Z.p[Z.n],t=T(),rep=Z.v.has(i);Z.ant={n:Z.n,p:[...Z.p],r:[...Z.r],v:new Set(Z.v),t:t[i]&&[...t[i]],i};const n=vuelve(i,x);t[i]=[n,hoy()+PASOS[n-1]];if(!rep){Z.r[x]++;suma(1)}if(x===0){Z.v.add(i);Z.p.push(i)}
 guarda();Z.n++;Z.n<Z.p.length?carta():finMazo()}
function desh(){const a=Z.ant;if(!a)return;const t=T();if(a.t)t[a.i]=a.t;else delete t[a.i];guarda();Object.assign(Z,{n:a.n,p:a.p,r:a.r,v:a.v,ant:null});carta()}
function finMazo(){const[a,b,c]=Z.r,s=Z.c,h=hoy(),t=T(),m={};for(const i of new Set(Z.p)){const d=t[i][1]-h;m[d]=(m[d]||0)+1}Z=null;ve('fmz');
 $('#fT').textContent=`Sabías ${c} de ${a+b+c}`;$('#fD').replaceChildren(...[['La sabía',c,'bi'],['Casi',b,'ca'],['No la sabía',a,'ma']].map(([n,v,k])=>{const l=con(nodo('li',null,k),nodo('b',v),nodo('span',n));return l}));
 $('#fV').textContent='Vuelven '+Object.keys(m).map(Number).sort((x,y)=>x-y).map(d=>`${m[d]} ${cuando(d)}`).join(', ').replace(/, ([^,]*)$/,' y $1')+'.';
 const q=mazo(s).length;$('#fO').hidden=!q;$('#fO').textContent=`Seguir con otras ${q}`;$('#fT').focus({preventScroll:true})}
$('#bTar').onclick=con_(abreMazo);$('#fO').onclick=con_(abreMazo);$('#fI').onclick=()=>inicio();$('#tSal').onclick=()=>{Z=null;inicio()};$('#tVer').onclick=voltea;$('#tDes').onclick=desh;[...$('#tCal').children].forEach((b,x)=>b.onclick=()=>califica(x));$('#mC').onchange=panel;
addEventListener('keydown',e=>{if(!Z||e.ctrlKey||e.metaKey||e.altKey)return;if(!Z.cara&&e.key===' '&&!/BUTTON|SUMMARY|A/.test(document.activeElement.tagName)){e.preventDefault();voltea()}else if(Z.cara&&'123'.includes(e.key))califica(+e.key-1)});

/* ---------- armar un simulacro a medida ---------- */
const sinT=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const NIV=['','Simple','Media','Compleja'],NIVD=['','Un dato que debes saber','Un caso y una decisión','Varios datos que unir'],PESO=[0,3,5,2],nv=q=>q.n||2,OTROS=99,tk=q=>q.k??OTROS;
/* c: categorías quitadas, s: temas elegidos por categoría (sin clave = todos), d: niveles, b: búsqueda, e: especialidad, q: cuáles, n: cuántas, t: ritmo (c como el CACES, r rápido, u minutos m, '' sin reloj), r: respuestas al final o al momento */
const base=()=>({c:new Set(),s:{},d:new Set([1,2,3]),b:'',e:'',q:'t',n:25,t:'c',m:30,r:'f'}),A=base();let Ak='',eA=0,Aa=new Set,Al='';
const totP=()=>Object.values(C()).reduce((a,x)=>a+x[2],0),tNom=(c,i)=>i===OTROS?'Otros temas':globalThis.CACES_TEMAS?.[D.k]?.[c]?.[i]?.[0]||'Otros temas';
function pinArma(){$('#aTot').textContent=mil(totP());$('#aDes').textContent='Elige categorías, nivel, cantidad y tiempo. Guarda el tuyo para repetirlo.';
 $('#aIde').replaceChildren(...({med:['Embarazo','Dengue','Diabetes','Neumonía','Vacunas'],enf:['Signos vitales','Heridas','Vacunas','Insulina','Lactancia'],odo:['Caries','Conducto','Anestesia','Periodontitis','Extracción']})[D.k].map(x=>{const b=nodo('button',x);b.type='button';b.onclick=()=>abreArma(x);return b}))}
/* pre: lo que ya viene elegido desde otra parte, por ejemplo {solo:'MI',d:[3]} */
const abreArma=(b,es,pre)=>!PL.tiene('caces')?PL.abre('armar'):con_(()=>{if(Ak!==D.k||es||pre){Ak=D.k;Object.assign(A,base());Al='';Aa.clear()}const G=porEsp();A.e=G.some(x=>x[0]===es)?es:'';A.b=b??'';if(pre?.solo){Object.keys(C()).forEach(k=>k!==pre.solo&&A.c.add(k));if(pre.t!=null)A.s[pre.solo]=new Set([pre.t]);Aa.add(pre.solo)}if(pre?.d)A.d=new Set(pre.d);
 $('#aEs').hidden=!G.length;$('#aEs select').replaceChildren(new Option('Todas las especialidades',''),...G.map(([k,q])=>new Option(`${PrasyEspecial.N[k]} (${q.length})`,k)));if(D.m)A.r=D.m;$('#aB').value=A.b;$('#aB').placeholder='Busca una palabra: '+{med:'dengue, asma, sutura',enf:'insulina, sonda, vacuna',odo:'pulpitis, corona, fluoruro'}[D.k];ve('arm');listos();pinta_();$('#aT').focus({preventScroll:true})})();
function hay(){const w=sinT(A.b).split(/\s+/).filter(x=>x.length>1),p=P(),g=p.g||{};return B.q.filter(q=>(!w.length||w.every(x=>(q.s??=sinT([q.t,q.q,...q.o,...q.w,q.m].join(' '))).includes(x)))&&(!A.e||PrasyEspecial.de(q,D.k)===A.e)&&(A.q==='t'||(A.q==='n'?p.v[q.i]===undefined:A.q==='f'?p.v[q.i]===0:g[q.i])))}
const enCat=q=>!A.c.has(q.c)&&(!A.s[q.c]||A.s[q.c].has(tk(q))),enNiv=q=>A.d.has(nv(q));
/* reparto como en el examen: cada componente pesa lo que pesa en el CACES; lo que no alcanza se completa con los otros. Primero las que no ha visto, mezclando los tres niveles */
function elige(L,n){const v=P().v,g={},o=i=>v[i]===undefined?0:v[i]===0?1:2,r=new Map,z={};for(const q of mezcla(L)){(g[q.c]??=[]).push(q);const x=q.c+o(q.i)+nv(q);z[x]=(z[x]||0)+1;r.set(q,(z[x]-.5)/PESO[nv(q)])}const k=Object.keys(g),t=k.reduce((a,c)=>a+C()[c][1],0),m={};n=Math.min(n,L.length);
 for(const c of k){g[c].sort((a,b)=>o(a.i)-o(b.i)||r.get(a)-r.get(b));m[c]=Math.min(g[c].length,Math.floor(n*C()[c][1]/t))}
 for(let f=n-k.reduce((a,c)=>a+m[c],0);f>0;f--){const c=k.filter(c=>m[c]<g[c].length).sort((a,b)=>(n*C()[b][1]/t-m[b])-(n*C()[a][1]/t-m[a]))[0];m[c]++}
 return{m,q:()=>mezcla(k.flatMap(c=>g[c].slice(0,m[c]))),v:()=>{const y=[0,0,0,0];for(const c of k)for(const q of g[c].slice(0,m[c]))y[nv(q)]++;return y}}}
/* los temas donde más falla: al menos 3 respondidas y menos del 70 % bien */
function flojos(){const v=P().v,g={};for(const i in v){const q=B?.m.get(i);if(!q)continue;const x=g[q.c+tk(q)]??=[q.c,tk(q),0,0];x[3]++;if(v[i])x[2]++}return Object.values(g).filter(x=>x[3]>2&&x[2]/x[3]<.7).sort((a,b)=>a[2]/a[3]-b[2]/b[3]).slice(0,6)}
const LIS=[['examen','Igual al examen','100 preguntas en 2 h 40 min',()=>({n:100,t:'c',r:'f'})],['flojo','Donde más fallo','Tus temas más bajos',()=>{const f=flojos();if(!f.length)return null;const s={},c=new Set(Object.keys(C()));for(const[k,i]of f){(s[k]??=new Set).add(i);c.delete(k)}return{c,s,n:25,t:'',r:'m'}}],['dificil','Casos complejos','20 con varios datos que unir',()=>({d:new Set([3]),n:20,t:'c',r:'f'})],['turno','Pausa del turno','10 con respuesta al momento',()=>({n:10,t:'',r:'m'})],['base','Lo básico','30 simples, 1 minuto cada una',()=>({d:new Set([1]),n:30,t:'r',r:'f'})]];
const aplica=(k,x)=>{Object.assign(A,base(),x);Al=k;Aa=new Set(Object.keys(A.s));$('#aB').value=A.b;listos();pinta_()};
const deG=g=>({c:new Set(g.c),s:Object.fromEntries(Object.entries(g.s||{}).map(([k,l])=>[k,new Set(l)])),d:new Set(g.d),b:g.b||'',e:g.e||'',q:g.q||'t',n:g.n,t:g.t,m:g.m||30,r:g.r}),aG=n=>({nm:n,c:[...A.c],s:Object.fromEntries(Object.entries(A.s).map(([k,l])=>[k,[...l]])),d:[...A.d],b:A.b,e:A.e,q:A.q,n:A.n,t:A.t,m:A.m,r:A.r});
function listos(){const p=P(),L=LIS.map(([k,a,b,f])=>{const x=f(),l=con(nodo('button'),nodo('b',a),nodo('span',x?b:'Se activa cuando respondas algunas'));l.type='button';l.disabled=!x;l.setAttribute('aria-pressed',Al===k);l.onclick=()=>aplica(k,x);return l});
 (p.pl||[]).forEach((g,i)=>{const d=nodo('div',null,'mio'),l=con(nodo('button'),nodo('b',g.nm),nodo('span',`${g.n} preguntas${g.t===''||g.r==='m'?' sin reloj':''}`)),x=nodo('button');l.type=x.type='button';l.setAttribute('aria-pressed',Al==='g'+i);l.onclick=()=>aplica('g'+i,deG(g));x.className='qui';x.setAttribute('aria-label','Quitar '+g.nm);x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>';
  x.onclick=()=>{const q=p.pl.splice(i,1)[0];Al='';guarda();listos();const m=$('#aGm'),u=nodo('button','Deshacer','enl');u.type='button';u.onclick=()=>{p.pl.splice(i,0,q);guarda();listos();m.hidden=true};m.replaceChildren(`Quitaste «${q.nm}». `,u);m.hidden=false};L.push(con(d,l,x))});$('#aL').replaceChildren(...L)}
let H=null;
/* por especialidad: se ordenan solas con especial.js; solo salen las que ya tienen para armar una tanda */
const porEsp=()=>{const g=new Map(Object.keys(PrasyEspecial.N).map(k=>[k,[]]));for(const q of B?.q||[]){const k=PrasyEspecial.de(q,D.k);g.get(k)?.push(q)}return[...g].filter(([,q])=>q.length>=7)};
const cambia=k=>{D.k=k;guarda();inicio();banco().then(x=>{if(D.k===k){B=x;if(!$('#ini').hidden)especial()}}).catch(()=>{})};
const IM={etica:'lam/x-amb-sala-m.webp'};
function especial(){const L=B&&CACES[D.k]===B?porEsp():[],v=P().v;$('#espe').hidden=!L.length;$('#esG').replaceChildren(...L.map(([k,q])=>{const b=nodo('button'),i=nodo('img'),t=nodo('span'),r=nodo('i'),s=q.filter(x=>v[x.i]===1).length;b.type='button';b.dataset.e=k;if(!PL.tiene('caces'))b.dataset.prem='armar';i.src=IM[k]||`lam/x-esp-${k}.webp?v=1`;if(IM[k])i.className='fo';i.alt='';i.loading='lazy';i.decoding='async';r.style.setProperty('--w',s/q.length);con(t,nodo('b',PrasyEspecial.N[k]),nodo('small',s?`${s} de ${q.length} dominadas`:`${q.length} preguntas`));con(b,i,t,r);b.onclick=()=>abreArma('',k);return b}));PL.pinta?.()}
const barr=n=>{const s=nodo('i',null,'br b'+n);s.setAttribute('aria-hidden','true');return s},dur=m=>m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):m+' min';
const minutos=n=>A.r==='m'||A.t===''?0:A.t==='c'?Math.max(1,Math.round(n*1.6)):A.t==='r'?n:Math.max(1,Math.min(300,A.m||1));
function pinta_(){const L=hay(),Ln=L.filter(enNiv),Lc=L.filter(enCat),V=Ln.filter(enCat),n={},ns={},d=[0,0,0,0],ks=Object.keys(C());for(const q of Ln){n[q.c]=(n[q.c]||0)+1;const s=ns[q.c]??={};s[tk(q)]=(s[tk(q)]||0)+1}for(const q of Lc)d[nv(q)]++;
 H=elige(V,A.n);const tot=Math.min(A.n,V.length),min=minutos(tot);
 for(const[id,v]of[['aQ',A.q],['aN',String(A.n)],['aR',A.r],['aTt',A.t]])for(const b of $('#'+id).children)b.setAttribute('aria-pressed',b.dataset.v===v);
 if(document.activeElement!==$('#aNu'))$('#aNu').value=A.n;if(document.activeElement!==$('#aMu'))$('#aMu').value=A.m;$('#aMi').hidden=A.t!=='u'||A.r==='m';$('#aTi').disabled=A.r==='m';$('#aRn').textContent=A.r==='m'?'Va sin reloj, para leer con calma.':'Como en el examen.';
 const foc=document.activeElement?.dataset?.f;
 $('#aC').replaceChildren(...ks.map((k,j)=>{const on=!A.c.has(k)&&!!n[k],el=A.s[k],T=(globalThis.CACES_TEMAS?.[D.k]?.[k]||[]).map((_,i)=>i).concat(OTROS).filter(i=>ns[k]?.[i]||el?.has(i)),ab=Aa.has(k),r=nodo('div',null,'ct'+(on?' on':'')),b=con(nodo('button',null,'ct-b'),nodo('b',C()[k][0]),con(nodo('span'),el&&on?String([...el].reduce((a,i)=>a+(ns[k]?.[i]||0),0)):mil(n[k]||0),el&&on?nodo('i',` de ${mil(n[k])}`):'')),m=con(nodo('button',null,'ct-m'),el&&on?con(nodo('span',`${el.size} de ${T.length}`),nodo('i',' temas')):nodo('span','Temas'));
  r.style.setProperty('--c',TINTE[j]);b.type=m.type='button';b.dataset.f='c'+k;m.dataset.f='m'+k;b.setAttribute('aria-pressed',on);b.disabled=!n[k];r.hidden=!!A.e&&!n[k];b.onclick=()=>{A.c.has(k)?A.c.delete(k):A.c.add(k);if(A.c.has(k))delete A.s[k];Al='';pinta_()};
  m.innerHTML+='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';m.disabled=!n[k]||T.length<2;m.setAttribute('aria-expanded',ab);m.setAttribute('aria-label',`Temas de ${C()[k][0]}`);m.onclick=()=>{ab?Aa.delete(k):Aa.add(k);pinta_()};con(r,b,m);
  if(ab&&n[k]){const u=nodo('div',null,'ct-t');u.append(...T.map(i=>{const c=con(nodo('button'),nodo('span',tNom(k,i)),nodo('small',ns[k]?.[i]||0)),s=on&&(!el||el.has(i));c.type='button';c.dataset.f=`t${k}${i}`;c.setAttribute('aria-pressed',s);
   /* el primer toque deja solo ese tema; los siguientes suman o quitan */
   c.onclick=()=>{const w=A.c.has(k)||!A.s[k]?new Set([i]):new Set(A.s[k]);if(!A.c.has(k)&&A.s[k])w.has(i)?w.delete(i):w.add(i);A.c.delete(k);if(!w.size||w.size===T.length)delete A.s[k];else A.s[k]=w;Al='';pinta_()};return c}));r.append(u)}return r}));
 $('#aD').replaceChildren(...[1,2,3].map(x=>{const b=con(nodo('button'),barr(x),nodo('b',NIV[x]),nodo('small',NIVD[x]),nodo('span',mil(d[x])));b.type='button';b.dataset.f='d'+x;b.disabled=!d[x];b.setAttribute('aria-pressed',A.d.has(x)&&!!d[x]);b.onclick=()=>{if(A.d.has(x)){if(A.d.size===1)A.d=new Set([1,2,3]);else A.d.delete(x)}else A.d.add(x);Al='';pinta_()};return b}));
 const nin=ks.every(k=>A.c.has(k));$('#aTo').textContent=nin?'Elegir todas':'Quitar todas';$('#aTo').onclick=()=>{A.s={};if(nin)A.c.clear();else ks.forEach(k=>A.c.add(k));Al='';pinta_()};
 if(foc)document.querySelector(`#armF [data-f="${foc}"]`)?.focus({preventScroll:true});
 const hoja=[];ks.forEach((k,j)=>{for(let x=0;x<(H.m[k]||0);x++){const i=nodo('i');i.style.background=TINTE[j];hoja.push(i)}});$('#aH').replaceChildren(...hoja);$('#aH').dataset.n=tot>100?200:A.n;
 const y=H.v();$('#aV').replaceChildren(...[1,2,3].filter(x=>y[x]).map(x=>{const l=con(nodo('li'),barr(x),nodo('b',y[x]),nodo('span',y[x]===1?NIV[x].toLowerCase():NIV[x].toLowerCase()+'s'));return l}));
 $('#aT').textContent=A.e?PrasyEspecial.N[A.e]:'Arma tu simulacro';$('#aEs select').value=A.e;
 $('#aX').textContent=tot===1?'1 pregunta':`${tot} preguntas`;$('#aY').textContent=!tot?(A.b?'Ninguna pregunta trata ese tema con lo que elegiste. Prueba con otra palabra.':'Ninguna cumple lo que elegiste. Agrega una categoría o un nivel.'):(min?`${dur(min)}, ${A.t==='c'?'el mismo ritmo del CACES':`${String((min/tot).toFixed(1)).replace('.',',').replace(',0','')} min por pregunta`}. Ves las respuestas al final.`:'Sin reloj. '+(A.r==='m'?'Ves la respuesta al contestar.':'Ves las respuestas al final.'))+(V.length>tot?` Salen de ${mil(V.length)}.`:'');
 $('#aGo').disabled=!tot;$('#aGu').hidden=!tot||!$('#aGf').hidden||(P().pl||[]).length>=8;const e=viva(P().e)?P().e:null;$('#aE').hidden=!e;if(e)$('#aE span').textContent=`Tienes uno a medias: ${e.p.filter(x=>x.r>=0).length} de ${e.p.length}. Si empiezas otro, ese se borra.`;for(const b of $('#aL').querySelectorAll('[aria-pressed=true]'))if(!Al)b.setAttribute('aria-pressed','false')}
const TINTE=['#12609C','#E2573B','#0B8F63','#F2A900','#7A4FB5','#1BA3B8','#C2417C','#6B7F2A','#8A5A3C'];
for(const[id,k,f]of[['aQ','q',x=>x],['aN','n',Number],['aR','r',x=>x],['aTt','t',x=>x]])for(const b of $('#'+id).children)b.onclick=()=>{A[k]=f(b.dataset.v);Al='';pinta_()};
$('#aEs select').onchange=e=>{A.e=e.target.value;A.c.clear();A.s={};Al='';pinta_()};$('#aB').oninput=e=>{A.b=e.target.value;Al='';clearTimeout(eA);eA=setTimeout(pinta_,140)};
for(const[id,k,x]of[['#aNu','n',200],['#aMu','m',300]]){$(id).oninput=e=>{const v=Math.floor(+e.target.value);if(v>0){A[k]=Math.min(x,v);Al='';clearTimeout(eA);eA=setTimeout(pinta_,140)}};$(id).onblur=e=>{e.target.value=A[k]}}
$('#armF').onsubmit=e=>{e.preventDefault();clearTimeout(eA);pinta_();document.activeElement?.blur()};$('#aSal').onclick=()=>inicio();$('#aSe').onclick=()=>$('#bExa').click();
$('#aGu').onclick=()=>{$('#aGf').hidden=false;$('#aGu').hidden=true;$('#aGm').hidden=true;$('#aGn').focus()};
$('#aGf').onsubmit=e=>{e.preventDefault();const n=$('#aGn').value.trim();if(!n)return $('#aGn').focus();const p=P();(p.pl??=[]).push(aG(n));Al='g'+(p.pl.length-1);guarda();$('#aGn').value='';$('#aGf').hidden=true;listos();pinta_();const m=$('#aGm');m.textContent=`Guardado. «${n}» queda arriba para la próxima.`;m.hidden=false;$('#aGo').focus({preventScroll:true})};
$('#aGo').onclick=()=>{clearTimeout(eA);pinta_();const q=H.q();if(!q.length)return;const ex=A.r!=='m',s=nueva(q,ex?'ex':'pr',null,minutos(q.length));s.z=1;empieza(s)};
$('#aForm').onsubmit=e=>{e.preventDefault();abreArma($('#aIn').value.trim())};

for(const b of $('#car').children)b.onclick=()=>cambia(b.dataset.k);
$('#car').hidden=$('#car').children.length<2;
/* breve: 20 preguntas con el reparto del examen y sin reloj. Si quedó a medias se retoma y no gasta otro */
const breve=k=>{const p=P(),v=viva(p.e)&&p.e.p.every(x=>B.m.has(x.i))?p.e:null;if(v)return empieza(v);if(!PL.quedan('breve'))return PL.abre('breve');const s=nueva(elige(k?B.q.filter(q=>q.c===k):B.q,20).q(),D.m==='f'?'ex':'pr',k||null,0);s.z=1;s.b=1;PL.suma('breve');empieza(s)};
$('#bPra').onclick=con_(()=>PL.tiene('caces')?empieza(prac(tanda())):breve());
$('#bExa').onclick=con_(()=>{const p=P();if(viva(p.e)&&(PL.tiene('caces')||!p.e.b)&&p.e.p.every(x=>B.m.has(x.i)))return empieza(p.e);if(!PL.tiene('caces'))return PL.abre('simulacro');const qs=elige(B.q,Object.values(C()).reduce((a,x)=>a+x[1],0)).q(),s=nueva(qs,'ex');if(D.m==='m'){s.tipo='pr';s.z=1}empieza(s)});
$('#bRep').onclick=con_(()=>{const p=P(),h=DIA();RP.pon(p,falladas(),h,i=>B.m.has(i));let f=RP.tocan(p,h);if(!f.length)f=Object.keys(p.b).sort((a,b)=>p.b[a][1]-p.b[b][1]).slice(0,TANDA);f=mezcla(f.slice(0,RP.LOTE));if(f.length)empieza(nueva(f.map(i=>B.m.get(i)),'pr',null,0));else inicio()});
$('#bRed').onclick=()=>{$('#sinred').hidden=true;banco().catch(()=>$('#sinred').hidden=false)};
$('#bSalir').onclick=()=>{guarda();inicio()};$('#bOtra').onclick=inicio;$('#bAnt').onclick=()=>{if(S.n){S.n--;pinta(true)}};$('#bSig').onclick=sigue;
$('#bMar').onclick=()=>{const x=S.p[S.n];x.m=x.m?0:1;const g=P().g??={};if(x.m)g[x.i]=1;else delete g[x.i];guarda();pinta()};$('#bEnt').onclick=()=>termina();$('#bVol').onclick=()=>{const f=S.p.findIndex(y=>y.r<0);if(f>=0&&S.p[S.n].r>=0)S.n=f;pinta(true)};$('#bFin').onclick=fin;
addEventListener('keydown',e=>{if($('#exa').hidden||S?.pa||/TEXTAREA|INPUT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;const k='abcde'.indexOf(e.key.toLowerCase());if(k>=0&&e.key.length===1){const b=$('#ops').children[k];if(b&&!b.disabled)b.click()}else if(e.key==='ArrowRight'&&S.n<S.p.length-1)sigue();else if(e.key==='ArrowLeft')$('#bAnt').click()});
inicio();let eraP=PL.tiene('caces');PL.alCambiar(()=>{const a=PL.tiene('caces');if(a!==eraP){eraP=a;if(!$('#ini').hidden)inicio()}});banco().then(b=>{B??=b;if(!$('#ini').hidden){repaso();especial()}}).catch(()=>{});
/* enlaces del plan de estudio: abren directo lo que toca ese día */
const irA=()=>{let h=location.hash.slice(1);
 /* carrera directa: #med, #enf, #odo · tema del resumen: #tema-med-MI-2 */
 const car=c=>{if(IND[c]&&c!==D.k)cambia(c)};if(IND[h]){history.replaceState(null,'','./');return car(h)}
 const ap=h.match(/^apunte-(med|enf|odo)-(\w+)$/);if(ap){car(ap[1]);history.replaceState(null,'','./');return con_(()=>{const q=B.m.get(ap[2]);if(q)empieza(nueva([q],'pr',q.c,0))})()}
 const te=h.match(/^tema-(med|enf|odo)-([A-Z]{2})-(\d+)$/);if(te){car(te[1]);const s=nodo('script');s.src=`resumenes/${te[1]}.js?v=${IND[te[1]].v}`;s.onload=()=>con_(()=>{if(!PL.tiene('caces'))return breve(te[2]);const L=RESU[te[1]]?.[te[2]]?.[te[3]]?.[2]||[],v=P().v,q=mezcla(L.filter(i=>B.m.has(i))).sort((a,b)=>(v[a]??-1)-(v[b]??-1)).slice(0,TANDA*2).map(i=>B.m.get(i));if(q.length)empieza(prac(q))})();document.head.append(s);return history.replaceState(null,'','./')}
 const fs=h.match(/^fisio-(med|enf|odo)-([a-z]+)$/);if(fs&&PrasyMeca.lista[fs[2]]){car(fs[1]);con_(()=>{const q=mezcla(PrasyMeca.lista[fs[2]].n.split(' ').filter(i=>B.m.has(i))).map(i=>B.m.get(i));if(!PL.tiene('caces'))return PL.abre('caces');if(q.length)empieza(prac(q))})();return history.replaceState(null,'','./')}   // desde Fisiopatología en 3D
 const es=h.match(/^especialidad-(?:(med|enf)-)?([a-z]+)$/);if(es){if(es[1])car(es[1]);history.replaceState(null,'','./');return setTimeout(()=>abreArma('',es[2]),300)}   // desde la página de cada especialidad
 const k=h.replace('practica-','');if(h){history.replaceState(null,'','./');if(h!==k&&C()[k])con_(()=>PL.tiene('caces')?empieza(prac(tanda(k),k)):breve(k))();else if(h==='simulacro')$('#bExa').click();else if(h==='tarjetas')setTimeout(()=>$('#bTar').click(),600);else if(h==='fallos')$('#bRep').click();else if(h==='armar')setTimeout(()=>abreArma(),300)}};irA();addEventListener('hashchange',()=>{if(location.hash.length>1)irA()})
})();
