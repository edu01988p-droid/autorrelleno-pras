/* Prasy · simulador para el examen de habilitación del CACES. Todo queda en este navegador. */
(()=>{
const $=s=>document.querySelector(s),CLAVE='prasyCaces',MIN=160,TANDA=10,IND=CACES_IND,quieto=document.documentElement.classList.contains('quieto');
let D={};try{D=JSON.parse(localStorage.getItem(CLAVE)||'{}')||{}}catch{}
if(D.f||D.h)D={med:{v:{},h:D.h||[],e:null}};                       // formato de la primera versión
if(!IND[D.k])D.k='med';
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch{}};
const P=()=>{const p=D[D.k]&&typeof D[D.k]==='object'?D[D.k]:D[D.k]={};p.v??={};p.h??=[];p.e??=null;return p};   // v: última respuesta (1 bien, 0 mal), h: simulacros, e: simulacro en curso
const C=()=>IND[D.k].c,comp=i=>i.replace(/\d+$/,'').toUpperCase();
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nodo=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const con=(p,...h)=>{p.append(...h);return p};
const pedidos={};                                                    // el banco de cada carrera se baja una sola vez
const banco=(k=D.k)=>pedidos[k]??=new Promise((si,no)=>{const s=nodo('script');s.src=`${k}.js?v=${IND[k].v}`;s.onload=()=>{const b=CACES[k];b.m=new Map(b.q.map(q=>[q.i,q]));si(b)};s.onerror=()=>{delete pedidos[k];s.remove();no()};document.head.append(s)});
let B=null,S=null,t=0;                                               // S: sesión {tipo:'ex'|'pr', c:componente, p:[{i,o,r,m}], n, fin}
const con_=f=>async()=>{const k=D.k;let b;try{b=await banco()}catch{$('#sinred').hidden=false;return}if(k===D.k){B=b;f()}};
const nueva=(qs,tipo,c)=>({tipo,c,n:0,fin:tipo==='ex'?Date.now()+MIN*6e4:0,p:qs.map(q=>({i:q.i,o:mezcla([0,1,2,3]),r:-1,m:0}))});
const ve=x=>{for(const k of['ini','exa','res'])$('#'+k).hidden=k!==x;document.body.classList.toggle('en-sesion',x==='exa');scrollTo(0,0)};
const falladas=()=>Object.keys(P().v).filter(i=>P().v[i]===0);
/* tanda de práctica: primero las que no ha visto, luego las falladas y al final las que ya acertó */
const tanda=c=>{const v=P().v,g=[[],[],[]];for(const q of mezcla(B.q))if(!c||q.c===c)g[v[q.i]===undefined?0:v[q.i]===0?1:2].push(q);return mezcla(g.flat().slice(0,TANDA))};

function inicio(){clearInterval(t);S=null;ve('ini');const p=P();$('#sinred').hidden=true;
 for(const b of $('#car').children)b.setAttribute('aria-pressed',b.dataset.k===D.k);
 const e=p.e&&p.e.fin>Date.now()?p.e:null;if(p.e&&!e){con_(()=>{if(!p.e)return;S=p.e;if(S.p.every(x=>B.m.has(x.i)))termina(true);else{p.e=null;guarda()}})()}
 $('#bExa').textContent=e?`Seguir mi simulacro (${e.p.filter(x=>x.r>=0).length} de ${e.p.length})`:'Hacer un simulacro completo';
 const f=falladas().length;$('#bRep').hidden=!f;$('#bRep').textContent=f===1?'Repasar la que fallé':`Repasar las ${f} que fallé`;
 $('#hist').hidden=!p.h.length;$('#hist').textContent=p.h.length?`Tu último simulacro: ${p.h.at(-1)} de 100${p.h.length>1?`. El mejor: ${Math.max(...p.h)}`:''}.`:'';
 const n={};for(const i in p.v)if(p.v[i])n[comp(i)]=(n[comp(i)]||0)+1;
 $('#comps').replaceChildren(...Object.entries(C()).filter(([,x])=>x[2]).map(([k,[m,,h]])=>{const b=con(nodo('button'),nodo('b',m),nodo('span',n[k]?`${Math.min(n[k],h)} de ${h} dominadas`:`${h} preguntas`)),i=nodo('i');i.style.setProperty('--w',Math.min(1,(n[k]||0)/h));b.type='button';b.append(i);b.onclick=con_(()=>empieza(nueva(tanda(k),'pr',k)));return b}))}

function empieza(s){S=s;if(s.tipo==='ex'){P().e=s;guarda();clearInterval(t);t=setInterval(reloj,1000)}ve('exa');$('#reloj').textContent='';$('#exa').classList.toggle('practica',s.tipo!=='ex');
 $('#mapaP').replaceChildren(...s.p.map((_,k)=>{const b=nodo('button',k+1);b.type='button';b.onclick=()=>{S.n=k;pinta(true)};return b}));reloj();pinta()}
function reloj(){if(!S||S.tipo!=='ex')return;const q=S.fin-Date.now();if(q<=0)return termina(true);const m=Math.ceil(q/6e4),r=$('#reloj');r.textContent=m>1?`Quedan ${m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}`:'Queda menos de 1 minuto';r.classList.toggle('poco',m<=10)}

/* explicación completa: por qué sí, dibujos, por qué no las otras y qué recordar */
function figuras(q){const c=nodo('div',null,'figs'),pon=()=>{const g=q.d.map(d=>{try{return dibujo(d)}catch{return null}}).filter(Boolean);g.length?c.replaceChildren(...g):c.remove()};globalThis.dibujo?pon():addEventListener('load',pon,{once:true});return c}
function explica(q,x,letras){const L=[],le=o=>letras?'ABCD'[x.o.indexOf(o)]+'. ':'',ver=nodo('p',null,'ver');
 if(x.r===0)L.push(con(ver,nodo('b','Correcto.','ok'),' ',q.w[0]));
 else{if(x.r>0)L.push(con(ver,nodo('b','No es esa.','mal'),' ',q.w[x.r]));L.push(con(nodo('p',null,'ver'),nodo('b',`Es ${letras?'la '+le(0):''}${q.o[0]}.`,'ok'),' ',q.w[0]))}
 if(q.d.length)L.push(figuras(q));
 const u=nodo('ul',null,'otras');for(const o of x.o)if(o&&o!==x.r)u.append(con(nodo('li'),nodo('b',le(o)+q.o[o]),nodo('span',q.w[o])));
 L.push(nodo('h3',x.r>0?'Por qué tampoco las otras':'Por qué no las otras'),u,con(nodo('p',null,'rec'),nodo('b','Para recordar'),q.m));
 L.push(con(nodo('p',null,'tema'),`Tema del examen: ${q.t}. Pregunta ${q.i.toUpperCase()}. `,enlace('¿Ves un error? Escríbenos','https://www.instagram.com/prasy.auto')));return L}
const enlace=(x,h)=>{const a=nodo('a',x);a.href=h;a.target='_blank';a.rel='noopener';return a};

function pinta(foco){const s=S,x=s.p[s.n],q=B.m.get(x.i),pr=s.tipo==='pr',hecha=x.r>=0;
 $('#cuenta').textContent=`Pregunta ${s.n+1} de ${s.p.length}`;$('#pc').textContent=C()[q.c][0];$('#pt').textContent=q.q;
 $('#av').style.transform=`scaleX(${s.p.filter(y=>y.r>=0).length/s.p.length})`;
 $('#ops').replaceChildren(...x.o.map((o,k)=>{const b=con(nodo('button'),nodo('i','ABCD'[k]),nodo('span',q.o[o]));b.type='button';b.setAttribute('aria-pressed',x.r===o);
  if(pr&&hecha){b.disabled=true;if(o===0){b.className='si';b.append(nodo('em','Correcta'))}else if(o===x.r){b.className='no';b.append(nodo('em','Tu respuesta'))}}
  b.onclick=()=>responde(o);return b}));
 $('#exp').replaceChildren(...(pr&&hecha?explica(q,x,true):[]));$('#dicho').textContent=pr&&hecha?(x.r?`No es esa. Es ${q.o[0]}.`:'Correcto.'):'';
 $('#bAnt').disabled=!s.n;const ult=s.n===s.p.length-1,falta=s.p.some(y=>y.r<0);
 $('#bSig').textContent=ult?(pr?(falta?'Ir a la que falta':'Ver mi resultado'):'Entregar'):'Siguiente';
 $('#bMar').hidden=pr;$('#bMar').setAttribute('aria-pressed',!!x.m);$('#bMar').textContent=x.m?'Quitar la marca':'Marcar para revisar';
 [...$('#mapaP').children].forEach((b,k)=>{const y=s.p[k];b.className=(y.r>=0?(pr?(y.r?'no':'si'):'ya'):'')+(y.m?' mar':'');k===s.n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.setAttribute('aria-label',`Pregunta ${k+1}${y.r>=0?(pr?(y.r?', fallada':', correcta'):', respondida'):''}${y.m?', marcada':''}`)});
 $('#avisoE').hidden=true;if(foco){$('#pt').focus({preventScroll:true});scrollTo(0,0)}}
function responde(o){const x=S.p[S.n],pr=S.tipo==='pr',k=[...$('#ops').children].indexOf(document.activeElement);if(pr&&x.r>=0)return;x.r=!pr&&x.r===o?-1:o;
 if(pr)P().v[x.i]=o?0:1;guarda();pinta();
 if(pr){$('#bSig').focus({preventScroll:true});const y=$('#exp').getBoundingClientRect().top,m=innerHeight*.52;if(y>m)scrollBy({top:y-m,behavior:quieto?'auto':'smooth'})}
 else if(k>=0)$('#ops').children[k].focus({preventScroll:true})}
function sigue(){const s=S,u=s.p.length-1;if(s.n<u){s.n++;guarda();return pinta(true)}
 const falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'){if(falta){s.n=s.p.findIndex(y=>y.r<0);return pinta(true)}return termina()}
 if(falta&&$('#avisoE').hidden){$('#avisoE').hidden=false;$('#avisoE p').textContent=`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`;return $('#bEnt').focus()}termina()}
function termina(tiempo){clearInterval(t);const s=S,p=P(),ex=s.tipo==='ex',bien=s.p.filter(x=>x.r===0).length,n=s.p.length,por=Math.round(bien/n*100);
 if(ex){p.e=null;p.h=[...p.h,por].slice(-20);s.p.forEach(x=>p.v[x.i]=x.r===0?1:0)}guarda();ve('res');
 $('#rt').textContent=ex?`${bien} de ${n}`:`Acertaste ${bien} de ${n}`;const mal=s.p.filter(x=>x.r);
 $('#rf').textContent=(tiempo?'Se acabó el tiempo. ':'')+(ex?(por>=70?'Llegaste al 70 % que pide el examen. Repasa lo que fallaste y vuelve a intentarlo otro día.':`Te ${70-por===1?'faltó 1 punto':'faltaron '+(70-por)+' puntos'} para el 70 % que pide el examen. Empieza por el componente más bajo.`):(mal.length?'Las que fallaste quedaron guardadas para repasarlas.':'Todo correcto.'));
 const g={};for(const x of s.p){const k=comp(x.i);(g[k]??=[0,0])[1]++;if(!x.r)g[k][0]++}
 $('#rc').replaceChildren(...(Object.keys(g).length<2?[]:Object.keys(C()).filter(k=>g[k]).map(k=>{const i=nodo('i');i.style.setProperty('--w',g[k][0]/g[k][1]);return con(nodo('div'),nodo('span',C()[k][0]),nodo('b',`${g[k][0]} de ${g[k][1]}`),i)})));
 $('#bMas').hidden=ex;$('#bMas').textContent=`Seguir con otras ${Math.min(TANDA,s.c?C()[s.c][2]:TANDA)}`;$('#bMas').onclick=()=>empieza(nueva(tanda(s.c),'pr',s.c));
 $('#bFal').hidden=!mal.length;$('#bFal').className=ex?'b p':'b';$('#bFal').textContent=mal.length===1?'Practicar la que fallé':'Practicar las que fallé';$('#bFal').onclick=()=>empieza(nueva(mal.map(x=>B.m.get(x.i)),'pr',s.c));
 $('#rl').textContent=mal.length?(mal.length===1?'La que fallaste':`Las ${mal.length} que fallaste`):'';
 $('#rv').replaceChildren(...mal.map(x=>{const q=B.m.get(x.i),a=nodo('article'),d=nodo('details'),y=nodo('div',null,'exp');
  a.append(nodo('p',C()[q.c][0],'comp'),nodo('h4',q.q),con(nodo('p'),nodo('b','Correcta: '),q.o[0]),nodo('p',x.r>0?'Tú marcaste: '+q.o[x.r]:'Sin responder','tuya'),con(d,nodo('summary','Ver la explicación'),y));
  d.ontoggle=()=>{if(d.open&&!y.firstChild)y.append(...explica(q,x))};return a}));$('#rt').focus({preventScroll:true})}

for(const b of $('#car').children)b.onclick=()=>{D.k=b.dataset.k;guarda();inicio();banco().catch(()=>{})};
$('#car').hidden=$('#car').children.length<2;
$('#bPra').onclick=con_(()=>empieza(nueva(tanda(),'pr')));
$('#bExa').onclick=con_(()=>{const p=P();if(p.e&&p.e.fin>Date.now()&&p.e.p.every(x=>B.m.has(x.i)))return empieza(p.e);const qs=[];for(const k in C())qs.push(...mezcla(B.q.filter(q=>q.c===k)).slice(0,C()[k][1]));empieza(nueva(mezcla(qs),'ex'))});
$('#bRep').onclick=con_(()=>{const f=falladas().filter(i=>B.m.has(i));if(f.length)empieza(nueva(mezcla(f).slice(0,TANDA*2).map(i=>B.m.get(i)),'pr'))});
$('#bRed').onclick=()=>{$('#sinred').hidden=true;banco().catch(()=>$('#sinred').hidden=false)};
$('#bSalir').onclick=()=>{guarda();inicio()};$('#bOtra').onclick=inicio;$('#bAnt').onclick=()=>{if(S.n){S.n--;pinta(true)}};$('#bSig').onclick=sigue;
$('#bMar').onclick=()=>{const x=S.p[S.n];x.m=x.m?0:1;guarda();pinta()};$('#bEnt').onclick=()=>termina();$('#bVol').onclick=()=>{S.n=S.p.findIndex(y=>y.r<0);pinta(true)};
addEventListener('keydown',e=>{if($('#exa').hidden||e.ctrlKey||e.metaKey||e.altKey)return;const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&e.key.length===1){const b=$('#ops').children[k];if(b&&!b.disabled)b.click()}else if(e.key==='ArrowRight'&&S.n<S.p.length-1)sigue();else if(e.key==='ArrowLeft')$('#bAnt').click()});
inicio();banco().then(b=>B??=b).catch(()=>{});
})();
