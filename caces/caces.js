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
const nueva=(qs,tipo,c,min=MIN)=>({tipo,c,n:0,fin:tipo==='ex'&&min?Date.now()+min*6e4:0,p:qs.map(q=>({i:q.i,o:mezcla([0,1,2,3]),r:-1,m:0}))});
const ve=x=>{for(const k of['ini','arm','exa','res','tar','fmz'])$('#'+k).hidden=k!==x;document.body.classList.toggle('en-sesion',x==='exa'||x==='tar');scrollTo(0,0)};
/* D.m: cuándo quiere ver la explicación. 'm' al responder, 'f' al final. Sin elegir: al responder, salvo el simulacro completo */
const prac=(qs,c)=>{const s=nueva(qs,D.m==='f'?'ex':'pr',c,0);if(D.m==='f')s.q=1;return s};   // q: práctica con respuestas al final, no reemplaza al simulacro a medias
const enRevision=new Set(["bi57", "bi58", "bi64", "ci195", "go193", "go302", "go363", "go378", "mi608", "mo30", "op07", "op205", "pd26", "pd51", "pd87", "pe678"]);const falladas=()=>Object.keys(P().v).filter(i=>P().v[i]===0&&!enRevision.has(i));
/* tanda de práctica: primero las que no ha visto, luego las falladas y al final las que ya acertó */
const tanda=c=>{const v=P().v,g=[[],[],[]];for(const q of mezcla(B.q))if(!c||q.c===c)g[v[q.i]===undefined?0:v[q.i]===0?1:2].push(q);return mezcla(g.flat().slice(0,TANDA))};

function inicio(){clearInterval(t);S=null;ve('ini');const p=P();$('#sinred').hidden=true;
 for(const b of $('#car').children)b.setAttribute('aria-pressed',b.dataset.k===D.k);
 const e=viva(p.e)?p.e:null;if(p.e&&!e){con_(()=>{if(!p.e)return;S=p.e;if(S.p.every(x=>B.m.has(x.i)))termina(true);else{p.e=null;guarda()}})()}pinArma();
 const a=PL.activo();$('#bPra').textContent=a?'Practicar 10 preguntas':e?.b?'Seguir mi simulador breve':'Simulador breve de 20 preguntas';
 for(const[s,k]of[['#bExa',e?'':'simulacro'],['#bRep','caces'],['#bTar','caces']]){const b=$(s);if(k&&!a)b.dataset.prem=k;else delete b.dataset.prem}
 $('#bExa').hidden=!a&&!!e?.b;$('#bExa').textContent=e?`Seguir mi simulacro (${e.p.filter(x=>x.r>=0).length} de ${e.p.length})`:'Hacer un simulacro completo';
 const f=falladas().length;$('#bRep').hidden=!f;$('#bRep').textContent=f===1?'Repasar la que fallé':`Repasar las ${f} que fallé`;
 $('#hist').hidden=!p.h.length;$('#hist').textContent=p.h.length?`Tu último simulacro: ${p.h.at(-1)} de 100${p.h.length>1?`. El mejor: ${Math.max(...p.h)}`:''}.`:'';
 if($('#mC').dataset.k!==D.k){$('#mC').dataset.k=D.k;$('#mC').replaceChildren(new Option('Todos los temas',''),...Object.entries(C()).filter(([,x])=>x[2]).map(([k,[m]])=>new Option(m,k)))}panel();
 const n={};for(const i in p.v)if(p.v[i])n[comp(i)]=(n[comp(i)]||0)+1;
 $('#comps').replaceChildren(...Object.entries(C()).filter(([,x])=>x[2]).map(([k,[m,,h]])=>{const b=con(nodo('button'),nodo('b',m),nodo('span',n[k]?`${Math.min(n[k],h)} de ${h} dominadas`:`${h} preguntas`)),i=nodo('i');i.style.setProperty('--w',Math.min(1,(n[k]||0)/h));b.type='button';if(!PL.activo())b.dataset.prem='caces';b.append(i);b.onclick=con_(()=>empieza(prac(tanda(k),k)));return b}));pinCu();PL.pinta()}
function pinCu(){const m=D.m||'m';for(const b of $('#cu').children)b.setAttribute('aria-pressed',b.dataset.v===m);$('#cuN').textContent=m==='f'?'Respondes todo y ves las explicaciones al entregar.':'Respondes y enseguida ves por qué sí y por qué no.'+(D.m?'':' El simulacro completo las deja para el final, como el examen.')}
for(const b of $('#cu').children)b.onclick=()=>{D.m=b.dataset.v;guarda();pinCu()};

/* el plan gratis: un simulador breve de 20 preguntas al día. Lo demás es Premium */
const PL=PrasyPlan;
function empieza(s){if((s.tipo==='pr'||s.q)&&!s.z&&!PL.activo())return PL.abre('caces');S=s;clearInterval(t);if((s.tipo==='ex'&&!s.q)||s.z){P().e=s;guarda();if(s.fin)t=setInterval(reloj,1000)}ve('exa');$('#reloj').textContent='';$('#exa').classList.toggle('practica',s.tipo!=='ex');
 $('#mapaP').replaceChildren(...s.p.map((_,k)=>{const b=nodo('button',k+1);b.type='button';b.onclick=()=>{S.n=k;pinta(true)};return b}));reloj();pinta()}
function reloj(){if(!S||!S.fin)return;const q=S.fin-Date.now();if(q<=0)return termina(true);const m=Math.ceil(q/6e4),r=$('#reloj');r.textContent=m>1?`Quedan ${m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}`:'Queda menos de 1 minuto';r.classList.toggle('poco',m<=10)}

/* explicación completa: por qué sí, dibujos, por qué no las otras y qué recordar */
function figuras(q){const c=nodo('div',null,'figs'),pon=()=>{let l=null;try{l=globalThis.PrasyLamina?.(q)}catch{}const g=q.d.filter(d=>!l||!PrasyLamina.sobra(d)).map(d=>{try{return dibujo(d)}catch{return null}}).filter(Boolean);if(l)g.unshift(l);g.length?c.replaceChildren(...g):c.remove()};globalThis.dibujo?pon():addEventListener('load',pon,{once:true});return c}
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
 box.append(op,con(nodo('p',null,'rec'),nodo('b','Para recordar'),q.m),fuentes(q));
 return box
}
function explica(q,x,letras){
 if(dudosa(q))return [nodo('p','Clave en revisión. Compara las opciones con la fuente.','ver'),evidencia(q)];
const L=[],le=o=>letras?'ABCDE'[x.o.indexOf(o)]+'. ':'',ver=nodo('p',null,'ver');
 if(q.e){                                                              // explicación completa: tarjeta con la respuesta, el porqué paso a paso y su dibujo
  L.push(x.r===0?con(ver,nodo('b','Correcto.','ok')):x.r>0?con(ver,nodo('b','No es esa.','mal'),' ',q.w[x.r]):ver);if(x.r<0)ver.append(nodo('b','No la respondiste.','mal'));
  const k=con(nodo('div',null,'compl'),con(nodo('p',null,'compl-t'),nodo('span','La respuesta correcta es'),nodo('b',le(0)+q.o[0])),nodo('p',q.w[0]));
  for(const y of q.e){const m=y.match(/^([^:.]{3,34}): (.+)$/);k.append(m?con(nodo('p'),nodo('b',m[1]+'. '),m[2][0].toUpperCase()+m[2].slice(1)):nodo('p',y))}L.push(k)}
 else if(x.r===0)L.push(con(ver,nodo('b','Correcto.','ok'),' ',q.w[0]));
 else{if(x.r>0)L.push(con(ver,nodo('b','No es esa.','mal'),' ',q.w[x.r]));L.push(con(nodo('p',null,'ver'),nodo('b',`Es ${letras?'la '+le(0):''}${q.o[0]}.`,'ok'),' ',q.w[0]))}
 const anim=globalThis.prasyFisio?.(q.i);if(anim)L.push(anim);else if(q.d.length||globalThis.PrasyLamina?.elige(q))L.push(figuras(q));
 const u=nodo('ul',null,'otras');for(const o of x.o)if(o&&o!==x.r)u.append(con(nodo('li'),nodo('b',le(o)+q.o[o]),nodo('span',q.w[o])));
 L.push(nodo('h3',x.r>0?'Por qué tampoco las otras':'Por qué no las otras'),u,con(nodo('p',null,'rec'),nodo('b','Para recordar'),q.m));
 if(q.f)L.push(fuentes(q));
 L.push(con(nodo('p',null,'tema'),`Tema del examen: ${q.t.split(' · Banco ')[0]}. Pregunta ${q.i.toUpperCase()}. `,enlace('¿Ves un error? Escríbenos','https://www.instagram.com/prasy.auto')));return L}
const enlace=(x,h)=>{const a=nodo('a',x);a.href=h;a.target='_blank';a.rel='noopener';return a};

function pinta(foco){const s=S,x=s.p[s.n],q=B.m.get(x.i),pr=s.tipo==='pr',hecha=x.r>=0;
 $('#cuenta').textContent=`Pregunta ${s.n+1} de ${s.p.length}`;$('#pc').textContent=C()[q.c][0];$('#pt').textContent=q.q;
 $('#av').style.transform=`scaleX(${s.p.filter(y=>y.r>=0).length/s.p.length})`;
 $('#ops').replaceChildren(...x.o.map((o,k)=>{const b=con(nodo('button'),nodo('i','ABCDE'[k]),nodo('span',q.o[o]));b.type='button';b.setAttribute('aria-pressed',x.r===o);
  if(pr&&hecha){b.disabled=true;if(o===0){b.className='si';b.append(nodo('em','Correcta'))}else if(o===x.r){b.className='no';b.append(nodo('em','Tu respuesta'))}}
  b.onclick=()=>responde(o);return b}));
 $('#exp').replaceChildren(...(pr&&hecha?explica(q,x,true):[]));$('#dicho').textContent=pr&&hecha?(x.r?`No es esa. Es ${q.o[0]}.`:'Correcto.'):'';
 $('#bAnt').disabled=!s.n;const ult=s.n===s.p.length-1,falta=s.p.some(y=>y.r<0);
 $('#bSig').textContent=ult?(pr&&!s.z?(falta?'Ir a la que falta':'Ver mi resultado'):'Entregar'):'Siguiente';
 $('#bMar').hidden=pr&&!s.z;$('#bMar').setAttribute('aria-pressed',!!x.m);$('#bMar').textContent=x.m?'Quitar la marca':'Marcar para revisar';$('#bFin').hidden=pr&&!s.z?!s.p.some(y=>y.r>=0)||(ult&&!falta):ult;
 [...$('#mapaP').children].forEach((b,k)=>{const y=s.p[k];b.className=(y.r>=0?(pr?(y.r?'no':'si'):'ya'):'')+(y.m?' mar':'');k===s.n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.setAttribute('aria-label',`Pregunta ${k+1}${y.r>=0?(pr?(y.r?', fallada':', correcta'):', respondida'):''}${y.m?', marcada':''}`)});
 $('#avisoE').hidden=true;if(foco){$('#pt').focus({preventScroll:true});scrollTo(0,0)}}
function responde(o){const x=S.p[S.n],pr=S.tipo==='pr',k=[...$('#ops').children].indexOf(document.activeElement);if(pr&&x.r>=0)return;x.r=!pr&&x.r===o?-1:o;
 if(pr){P().v[x.i]=o?0:1;suma(1)}guarda();pinta();
 if(pr){$('#bSig').focus({preventScroll:true});const y=$('#exp').getBoundingClientRect().top,m=innerHeight*.52;if(y>m)scrollBy({top:y-m,behavior:quieto?'auto':'smooth'})}
 else if(k>=0)$('#ops').children[k].focus({preventScroll:true})}
function sigue(){const s=S,u=s.p.length-1;if(s.n<u){s.n++;guarda();return pinta(true)}
 const falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'&&!s.z){if(falta){s.n=s.p.findIndex(y=>y.r<0);return pinta(true)}return termina()}
 if(falta&&$('#avisoE').hidden){$('#bEnt').textContent='Entregar así';$('#bVol').textContent='Ir a la que falta';$('#avisoE').hidden=false;$('#avisoE p').textContent=`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`;return $('#bEnt').focus()}termina()}
/* terminar antes de la última: el simulacro pide confirmar; la práctica se queda con las que respondió */
function fin(){const s=S,falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'&&!s.z){s.p=s.p.filter(y=>y.r>=0);s.n=0;return termina()}
 $('#avisoE').hidden=false;$('#avisoE p').textContent=falta?`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`:'Respondiste todas. ¿Quieres terminar ahora?';$('#bEnt').textContent=falta?'Terminar así':'Terminar';$('#bVol').textContent=falta?'Seguir respondiendo':'Seguir revisando';$('#bEnt').focus({preventScroll:true});$('#avisoE').scrollIntoView({block:'center',behavior:quieto?'auto':'smooth'})}
function termina(tiempo){clearInterval(t);const s=S,p=P(),ex=s.tipo==='ex',bien=s.p.filter(x=>x.r===0).length,n=s.p.length,por=Math.round(bien/n*100);
 if((ex&&!s.q)||s.z)p.e=null;if(s.z)p.s=[...p.s||[],[hoy(),bien,n]].slice(-20);if(ex){suma(s.p.filter(x=>x.r>=0).length);if(!s.z&&!s.q)p.h=[...p.h,por].slice(-20);s.p.forEach(x=>p.v[x.i]=x.r===0?1:0)}else if(s.z)s.p.forEach(x=>p.v[x.i]=x.r===0?1:0);guarda();ve('res');
 $('#rt').textContent=ex?`${bien} de ${n}${n===100?'':`: ${por} %`}`:`Acertaste ${bien} de ${n}`;const mal=s.p.filter(x=>x.r);
 $('#rf').textContent=(tiempo?'Se acabó el tiempo. ':'')+(ex&&!s.q?(por>=70?'Llegaste al 70 % que pide el examen. Repasa lo que fallaste y vuelve a intentarlo otro día.':`Te ${70-por===1?'faltó 1 punto':'faltaron '+(70-por)+' puntos'} para el 70 % que pide el examen. Empieza por el componente más bajo.`):(mal.length?'Las que fallaste quedaron guardadas para repasarlas.':'Todo correcto.'));
 const g={};for(const x of s.p){const k=comp(x.i);(g[k]??=[0,0])[1]++;if(!x.r)g[k][0]++}
 $('#rc').replaceChildren(...(Object.keys(g).length<2?[]:Object.keys(C()).filter(k=>g[k]).map(k=>{const i=nodo('i');i.style.setProperty('--w',g[k][0]/g[k][1]);return con(nodo('div'),nodo('span',C()[k][0]),nodo('b',`${g[k][0]} de ${g[k][1]}`),i)})));
 $('#bMas').hidden=ex&&!s.q;$('#bMas').textContent=`Seguir con otras ${Math.min(TANDA,s.c?C()[s.c][2]:TANDA)}`;$('#bMas').onclick=()=>empieza(prac(tanda(s.c),s.c));if(s.z){$('#bMas').hidden=false;$('#bMas').textContent=s.b?'Practicar por temas':'Armar otro simulacro';$('#bMas').onclick=()=>s.b?PL.activo()?inicio():PL.abre('caces'):abreArma()}$('#bMas').className=s.z&&mal.length&&ex?'b':'b p';
 $('#bFal').hidden=!mal.length;$('#bFal').className=ex?'b p':'b';$('#bFal').textContent=mal.length===1?'Practicar la que fallé':'Practicar las que fallé';$('#bFal').onclick=()=>empieza(prac(mal.map(x=>B.m.get(x.i)),s.c));
 $('#rl').textContent='Revisa tus respuestas';
 $('#rv').replaceChildren(...[...mal,...s.p.filter(x=>x.r===0)].map(x=>{const q=B.m.get(x.i),a=nodo('article'),d=nodo('details'),y=nodo('div',null,'exp');
  a.append(nodo('p',C()[q.c][0],'comp'),nodo('h4',q.q),con(nodo('p'),nodo('b','Correcta: '),q.o[0]),nodo('p',x.r===0?'Acertaste':x.r>0?'Tú marcaste: '+q.o[x.r]:'Sin responder',x.r===0?'ok':'tuya'),con(d,nodo('summary','Ver la explicación'),y));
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
function abreMazo(){if(!PL.activo())return PL.abre('caces');const c=$('#mC').value,p=mazo(c);if(!p.length)return;Z={c,p,n:0,r:[0,0,0],v:new Set(),ini:p.length,ant:null,cara:0};ve('tar');carta()}
const vuelve=(i,k)=>{const L=(T()[i]||[0])[0],n=k===0?1:k===1?Math.max(1,Math.min(2,L-1)):Z.v.has(i)?1:Math.min(5,Math.max(2,L+1));return n};
function carta(){const i=Z.p[Z.n],q=B.m.get(i),k=$('#carta');Z.cara=0;$('#tCu').textContent=`${Z.n+1} de ${Z.p.length}`;$('#tAv').style.transform=`scaleX(${Z.n/Z.p.length})`;$('#tDes').hidden=!Z.ant;
 k.dataset.q=Math.min(2,Z.p.length-Z.n-1);const h=nodo('h2',q.q);h.tabIndex=-1;h.id='tP';
 const pi=nodo('button','Ver las opciones','enl'),ul=nodo('ul',null,'tOp');pi.type='button';pi.setAttribute('aria-expanded','false');ul.hidden=true;ul.append(...mezcla(q.o).map(o=>nodo('li',o)));pi.onclick=()=>{ul.hidden=!ul.hidden;pi.setAttribute('aria-expanded',!ul.hidden);pi.textContent=ul.hidden?'Ver las opciones':'Ocultar las opciones'};
 k.className='carta';k.replaceChildren(nodo('p',C()[q.c][0]+(Z.v.has(i)?' · otra vez':''),'comp'),h,pi,ul);$('#tVer').hidden=false;$('#tCal').hidden=true;scrollTo(0,0);h.focus({preventScroll:true})}
function voltea(){if(!Z||Z.cara)return;Z.cara=1;const i=Z.p[Z.n],q=B.m.get(i),k=$('#carta'),pon=()=>{const d=nodo('details'),u=nodo('ul',null,'otras'),r=nodo('p',q.o[0],'tR');r.tabIndex=-1;for(const o of[1,2,3])u.append(con(nodo('li'),nodo('b',q.o[o]),nodo('span',q.w[o])));d.append(nodo('summary','Por qué no las otras'),u);
  k.className='carta atras';k.replaceChildren(nodo('p',q.q,'tQ'),r,nodo('p',q.w[0],'tW'),...([globalThis.prasyFisio?.(q.i) ?? (q.d.length?figuras(q):null)].filter(Boolean)),con(nodo('p',null,'rec'),nodo('b','Para recordar'),q.m),d,fuentes(q),nodo('p',`Tema del examen: ${q.t.split(' · Banco ')[0]}. Pregunta ${q.i.toUpperCase()}.`,'tema'));scrollTo(0,0);r.focus({preventScroll:true})};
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
const A={c:new Set(),b:'',q:'t',n:25,r:'f',l:true};let Ak='',eA=0;     // c: componentes quitados, b: búsqueda, q: cuáles, n: cuántas, r: respuestas al final o al momento, l: reloj
const totP=()=>Object.values(C()).reduce((a,x)=>a+x[2],0);
function pinArma(){$('#aTot').textContent=mil(totP());$('#aDes').textContent='Escritas para el temario del CACES. Elige cuándo ver las respuestas.';
 $('#aIde').replaceChildren(...({med:['Embarazo','Dengue','Diabetes','Neumonía','Vacunas'],enf:['Signos vitales','Heridas','Vacunas','Insulina','Lactancia'],odo:['Caries','Conducto','Anestesia','Periodontitis','Extracción']})[D.k].map(x=>{const b=nodo('button',x);b.type='button';b.onclick=()=>abreArma(x);return b}))}
const abreArma=b=>!PL.activo()?PL.abre('armar'):con_(()=>{if(Ak!==D.k){Ak=D.k;A.c.clear()}A.b=b??'';if(D.m)A.r=D.m;$('#aB').value=A.b;ve('arm');pinta_();$('#aT').focus({preventScroll:true})})();
function hay(){const w=sinT(A.b).split(/\s+/).filter(x=>x.length>1),p=P(),g=p.g||{};return B.q.filter(q=>(!w.length||w.every(x=>(q.s??=sinT([q.t,q.q,...q.o,...q.w,q.m].join(' '))).includes(x)))&&(A.q==='t'||(A.q==='n'?p.v[q.i]===undefined:A.q==='f'?p.v[q.i]===0:g[q.i])))}
/* reparto como en el examen: cada componente pesa lo que pesa en el CACES; lo que no alcanza se completa con los otros. Primero las que no ha visto */
function elige(L,n){const v=P().v,g={},o=i=>v[i]===undefined?0:v[i]===0?1:2;for(const q of mezcla(L))(g[q.c]??=[]).push(q);const k=Object.keys(g),t=k.reduce((a,c)=>a+C()[c][1],0),m={};n=Math.min(n,L.length);
 for(const c of k){g[c].sort((a,b)=>o(a.i)-o(b.i));m[c]=Math.min(g[c].length,Math.floor(n*C()[c][1]/t))}
 for(let f=n-k.reduce((a,c)=>a+m[c],0);f>0;f--){const c=k.filter(c=>m[c]<g[c].length).sort((a,b)=>(n*C()[b][1]/t-m[b])-(n*C()[a][1]/t-m[a]))[0];m[c]++}
 return{m,q:()=>mezcla(k.flatMap(c=>g[c].slice(0,m[c])))}}
let H=null;
function pinta_(){const L=hay(),n={};for(const q of L)n[q.c]=(n[q.c]||0)+1;const V=L.filter(q=>!A.c.has(q.c));H=elige(V,A.n);const tot=Math.min(A.n,V.length),min=Math.round(tot*1.6),ks=Object.keys(C());
 for(const[id,v]of[['aQ',A.q],['aN',String(A.n)],['aR',A.r]])for(const b of $('#'+id).children)b.setAttribute('aria-pressed',b.dataset.v===v);
 $('#aC').replaceChildren(...ks.map((k,j)=>{const b=con(nodo('button'),nodo('b',C()[k][0]),nodo('span',mil(n[k]||0)));b.type='button';b.style.setProperty('--c',TINTE[j]);b.setAttribute('aria-pressed',!A.c.has(k));b.disabled=!n[k];b.onclick=()=>{A.c.has(k)?A.c.delete(k):A.c.add(k);pinta_();$('#aC').children[j].focus()};return b}));
 $('#aRl').disabled=A.r==='m';$('#aRl').checked=A.l&&A.r!=='m';
 const hoja=[];ks.forEach((k,j)=>{for(let x=0;x<(H.m[k]||0);x++){const i=nodo('i');i.style.background=TINTE[j];hoja.push(i)}});$('#aH').replaceChildren(...hoja);$('#aH').dataset.n=A.n;
 $('#aX').textContent=tot===1?'1 pregunta':`${tot} preguntas`;$('#aY').textContent=!tot?(A.b?'Ninguna pregunta trata ese tema con lo que elegiste. Prueba con otra palabra.':'Ninguna cumple lo que elegiste.'):(A.r==='m'?'Sin reloj. Ves la respuesta al contestar.':(A.l?`${min>=60?Math.floor(min/60)+' h '+(min%60?min%60+' min':''):min+' min'}, el mismo ritmo del CACES. `:'Sin reloj. ')+'Ves las respuestas al final.')+(V.length>tot?` Salen de ${mil(V.length)}.`:'');
 $('#aGo').disabled=!tot;const e=viva(P().e)?P().e:null;$('#aE').hidden=!e;if(e)$('#aE span').textContent=`Tienes uno a medias: ${e.p.filter(x=>x.r>=0).length} de ${e.p.length}. Si empiezas otro, ese se borra.`}
const TINTE=['#12609C','#E2573B','#0B8F63','#F2A900','#7A4FB5','#1BA3B8','#C2417C','#6B7F2A','#8A5A3C'];
for(const[id,k,f]of[['aQ','q',x=>x],['aN','n',Number],['aR','r',x=>x]])for(const b of $('#'+id).children)b.onclick=()=>{A[k]=f(b.dataset.v);pinta_()};
$('#aRl').onchange=e=>{A.l=e.target.checked;pinta_()};$('#aB').oninput=e=>{A.b=e.target.value;clearTimeout(eA);eA=setTimeout(pinta_,140)};
$('#armF').onsubmit=e=>{e.preventDefault();clearTimeout(eA);pinta_();$('#aB').blur()};$('#aSal').onclick=()=>inicio();$('#aSe').onclick=()=>$('#bExa').click();
$('#aGo').onclick=()=>{clearTimeout(eA);pinta_();const q=H.q();if(!q.length)return;const ex=A.r!=='m',s=nueva(q,ex?'ex':'pr',null,ex&&A.l?Math.max(1,Math.round(q.length*1.6)):0);s.z=1;empieza(s)};
$('#aForm').onsubmit=e=>{e.preventDefault();abreArma($('#aIn').value.trim())};

for(const b of $('#car').children)b.onclick=()=>{D.k=b.dataset.k;guarda();inicio();banco().catch(()=>{})};
$('#car').hidden=$('#car').children.length<2;
/* breve: 20 preguntas con el reparto del examen y sin reloj. Si quedó a medias se retoma y no gasta otro */
const breve=k=>{const p=P(),v=viva(p.e)&&p.e.p.every(x=>B.m.has(x.i))?p.e:null;if(v)return empieza(v);if(!PL.quedan('breve'))return PL.abre('breve');const s=nueva(elige(k?B.q.filter(q=>q.c===k):B.q,20).q(),D.m==='f'?'ex':'pr',k||null,0);s.z=1;s.b=1;PL.suma('breve');empieza(s)};
$('#bPra').onclick=con_(()=>PL.activo()?empieza(prac(tanda())):breve());
$('#bExa').onclick=con_(()=>{const p=P();if(viva(p.e)&&(PL.activo()||!p.e.b)&&p.e.p.every(x=>B.m.has(x.i)))return empieza(p.e);if(!PL.activo())return PL.abre('simulacro');const qs=[];for(const k in C())qs.push(...mezcla(B.q.filter(q=>q.c===k)).slice(0,C()[k][1]));const s=nueva(mezcla(qs),'ex');if(D.m==='m'){s.tipo='pr';s.z=1}empieza(s)});
$('#bRep').onclick=con_(()=>{const f=falladas().filter(i=>B.m.has(i));if(f.length)empieza(prac(mezcla(f).slice(0,TANDA*2).map(i=>B.m.get(i))))});
$('#bRed').onclick=()=>{$('#sinred').hidden=true;banco().catch(()=>$('#sinred').hidden=false)};
$('#bSalir').onclick=()=>{guarda();inicio()};$('#bOtra').onclick=inicio;$('#bAnt').onclick=()=>{if(S.n){S.n--;pinta(true)}};$('#bSig').onclick=sigue;
$('#bMar').onclick=()=>{const x=S.p[S.n];x.m=x.m?0:1;const g=P().g??={};if(x.m)g[x.i]=1;else delete g[x.i];guarda();pinta()};$('#bEnt').onclick=()=>termina();$('#bVol').onclick=()=>{const f=S.p.findIndex(y=>y.r<0);if(f>=0&&S.p[S.n].r>=0)S.n=f;pinta(true)};$('#bFin').onclick=fin;
addEventListener('keydown',e=>{if($('#exa').hidden||e.ctrlKey||e.metaKey||e.altKey)return;const k='abcde'.indexOf(e.key.toLowerCase());if(k>=0&&e.key.length===1){const b=$('#ops').children[k];if(b&&!b.disabled)b.click()}else if(e.key==='ArrowRight'&&S.n<S.p.length-1)sigue();else if(e.key==='ArrowLeft')$('#bAnt').click()});
inicio();let eraP=PL.activo();PL.alCambiar(a=>{if(a!==eraP){eraP=a;if(!$('#ini').hidden)inicio()}});banco().then(b=>B??=b).catch(()=>{});
/* enlaces del plan de estudio: abren directo lo que toca ese día */
const irA=()=>{let h=location.hash.slice(1);
 /* carrera directa: #med, #enf, #odo · tema del resumen: #tema-med-MI-2 */
 const car=c=>{if(IND[c]&&c!==D.k){D.k=c;guarda();inicio();banco().catch(()=>{})}};if(IND[h]){history.replaceState(null,'','./');return car(h)}
 const te=h.match(/^tema-(med|enf|odo)-([A-Z]{2})-(\d+)$/);if(te){car(te[1]);const s=nodo('script');s.src=`resumenes/${te[1]}.js?v=${IND[te[1]].v}`;s.onload=()=>con_(()=>{if(!PL.activo())return breve(te[2]);const L=RESU[te[1]]?.[te[2]]?.[te[3]]?.[2]||[],v=P().v,q=mezcla(L.filter(i=>B.m.has(i))).sort((a,b)=>(v[a]??-1)-(v[b]??-1)).slice(0,TANDA*2).map(i=>B.m.get(i));if(q.length)empieza(prac(q))})();document.head.append(s);return history.replaceState(null,'','./')}
 const k=h.replace('practica-','');if(h){history.replaceState(null,'','./');if(h!==k&&C()[k])con_(()=>PL.activo()?empieza(prac(tanda(k),k)):breve(k))();else if(h==='simulacro')$('#bExa').click();else if(h==='tarjetas')setTimeout(()=>$('#bTar').click(),600);else if(h==='fallos')$('#bRep').click();else if(h==='armar')setTimeout(()=>abreArma(),300)}};irA();addEventListener('hashchange',()=>{if(location.hash.length>1)irA()})
})();
