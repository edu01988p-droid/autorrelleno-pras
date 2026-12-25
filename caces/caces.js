/* Prasy · simulador para el examen de habilitación de Medicina. Todo queda en este navegador. */
(()=>{
const $=s=>document.querySelector(s),B=CACES.q,C=CACES.comp,CLAVE='prasyCaces',MIN=160;
const id=q=>{let h=5381;for(const c of q[1])h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const porId=new Map(B.map(q=>[id(q),q]));
let D={f:[],h:[],e:null};try{D={...D,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch{}
D.f=D.f.filter(x=>porId.has(x));if(D.e&&!D.e.p?.every(x=>porId.has(x.i)))D.e=null;
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch{}};
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nodo=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
let S=null,t=0;              // S = sesión: {tipo:'ex'|'pr', p:[{i,o,r,m}], n, fin}
const nueva=(qs,tipo)=>({tipo,n:0,fin:tipo==='ex'?Date.now()+MIN*6e4:0,p:qs.map(q=>({i:id(q),o:mezcla([0,1,2,3]),r:-1,m:0}))});
const ve=x=>{for(const k of['ini','exa','res'])$('#'+k).hidden=k!==x;scrollTo(0,0)};

function inicio(){clearInterval(t);S=null;ve('ini');
 const e=D.e&&D.e.fin>Date.now()?D.e:null;if(D.e&&!e){S=D.e;return termina(true)}
 $('#bExa').textContent=e?`Seguir mi simulacro (${e.p.filter(x=>x.r>=0).length} de ${e.p.length})`:'Hacer un simulacro completo';
 $('#bRep').hidden=!D.f.length;$('#bRep').textContent=`Repasar ${D.f.length===1?'mi fallada':'mis '+D.f.length+' falladas'}`;
 const h=$('#hist');h.hidden=!D.h.length;h.textContent=D.h.length?`Tu último simulacro: ${D.h.at(-1)} de 100${D.h.length>1?`. El mejor: ${Math.max(...D.h)}`:''}.`:'';
 $('#comps').replaceChildren(...Object.entries(C).map(([k,[n,p]])=>{const b=nodo('button');b.type='button';b.append(nodo('b',n),nodo('span',`${p} preguntas`));b.onclick=()=>empieza(nueva(mezcla(B.filter(q=>q[0]===k)),'pr'));return b}))}

function empieza(s){S=s;if(s.tipo==='ex'){D.e=s;guarda();clearInterval(t);t=setInterval(reloj,1000)}ve('exa');$('#reloj').textContent='';$('#exa').classList.toggle('practica',s.tipo!=='ex');
 $('#mapaP').replaceChildren(...s.p.map((_,k)=>{const b=nodo('button',k+1);b.type='button';b.onclick=()=>{S.n=k;pinta(true)};return b}));reloj();pinta()}
function reloj(){if(!S||S.tipo!=='ex')return;const q=S.fin-Date.now();if(q<=0)return termina(true);const m=Math.ceil(q/6e4),r=$('#reloj');r.textContent=m>1?`Quedan ${m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}`:'Queda menos de 1 minuto';r.classList.toggle('poco',m<=10)}

function pinta(foco){const s=S,x=s.p[s.n],q=porId.get(x.i),pr=s.tipo==='pr',hecha=x.r>=0;
 $('#cuenta').textContent=`Pregunta ${s.n+1} de ${s.p.length}`;$('#pc').textContent=C[q[0]][0];$('#pt').textContent=q[1];
 $('#av').style.transform=`scaleX(${s.p.filter(y=>y.r>=0).length/s.p.length})`;
 $('#ops').replaceChildren(...x.o.map((o,k)=>{const b=nodo('button');b.type='button';b.append(nodo('i','ABCD'[k]),nodo('span',q[2][o]));b.setAttribute('aria-pressed',x.r===o);
  if(pr&&hecha){b.disabled=true;if(o===0){b.className='si';b.append(nodo('em','Correcta'))}else if(o===x.r){b.className='no';b.append(nodo('em','Tu respuesta'))}}
  b.onclick=()=>responde(o);return b}));
 $('#exp').replaceChildren(...(pr&&hecha?[nodo('b',x.r===0?'Correcto.':'No es esa.'),' ',q[3]]:[]));
 $('#bAnt').disabled=!s.n;const ult=s.n===s.p.length-1,falta=s.p.some(y=>y.r<0);
 $('#bSig').textContent=ult?(pr?(falta?'Ir a la que falta':'Ver mi resultado'):'Entregar'):'Siguiente';$('#bSig').disabled=false;
 $('#bMar').hidden=pr;$('#bMar').setAttribute('aria-pressed',!!x.m);$('#bMar').textContent=x.m?'Quitar la marca':'Marcar para revisar';
 [...$('#mapaP').children].forEach((b,k)=>{const y=s.p[k];b.className=(y.r>=0?(pr?(y.r?'no':'si'):'ya'):'')+(y.m?' mar':'');k===s.n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.setAttribute('aria-label',`Pregunta ${k+1}${y.r>=0?(pr?(y.r?', fallada':', correcta'):', respondida'):''}${y.m?', marcada':''}`)});
 $('#avisoE').hidden=true;if(foco){$('#pt').focus({preventScroll:true});if($('#pt').getBoundingClientRect().top<80)scrollTo(0,0)}}
function responde(o){const x=S.p[S.n],pr=S.tipo==='pr',k=[...$('#ops').children].indexOf(document.activeElement);if(pr&&x.r>=0)return;x.r=!pr&&x.r===o?-1:o;
 if(pr){const f=new Set(D.f);o?f.add(x.i):f.delete(x.i);D.f=[...f]}guarda();pinta();if(pr)$('#bSig').focus({preventScroll:true});else if(k>=0)$('#ops').children[k].focus({preventScroll:true})}
function sigue(){const s=S,u=s.p.length-1;if(s.n<u){s.n++;guarda();return pinta(true)}
 const falta=s.p.filter(y=>y.r<0).length;if(s.tipo==='pr'){if(falta){s.n=s.p.findIndex(y=>y.r<0);return pinta(true)}return termina()}
 if(falta&&$('#avisoE').hidden){$('#avisoE').hidden=false;$('#avisoE p').textContent=`Te ${falta===1?'falta 1 pregunta':'faltan '+falta+' preguntas'} sin responder. Cuentan como falladas.`;return $('#bEnt').focus()}termina()}
function termina(tiempo){clearInterval(t);const s=S,ex=s.tipo==='ex',bien=s.p.filter(x=>x.r===0).length,n=s.p.length,por=Math.round(bien/n*100);
 if(ex){D.e=null;D.h=[...D.h,por].slice(-20);const f=new Set(D.f);s.p.forEach(x=>x.r?f.add(x.i):f.delete(x.i));D.f=[...f]}guarda();ve('res');
 $('#rt').textContent=ex?`${bien} de ${n}`:`Acertaste ${bien} de ${n}`;
 $('#rf').textContent=(tiempo?'Se acabó el tiempo. ':'')+(ex?(por>=70?'Pasaste la meta de 70 que usamos para practicar. Repasa lo que fallaste y vuelve a intentarlo otro día.':`Te ${70-por===1?'faltó 1 punto':'faltaron '+(70-por)+' puntos'} para la meta de 70 que usamos para practicar. Empieza por el componente más bajo.`):(bien===n?'Todo correcto.':'Las que fallaste quedaron guardadas para repasarlas.'));
 const g={};for(const x of s.p){const k=porId.get(x.i)[0];(g[k]??=[0,0])[1]++;if(!x.r)g[k][0]++}
 $('#rc').replaceChildren(...(Object.keys(g).length<2?[]:Object.keys(C).filter(k=>g[k]).map(k=>{const d=nodo('div'),i=nodo('i');i.style.setProperty('--w',g[k][0]/g[k][1]);d.append(nodo('span',C[k][0]),nodo('b',`${g[k][0]} de ${g[k][1]}`),i);return d})));
 const mal=s.p.filter(x=>x.r);$('#bFal').hidden=!mal.length;$('#bFal').onclick=()=>empieza(nueva(mal.map(x=>porId.get(x.i)),'pr'));
 $('#rl').textContent=mal.length?(mal.length===1?'La que fallaste':`Las ${mal.length} que fallaste`):'';
 $('#rv').replaceChildren(...mal.map(x=>{const q=porId.get(x.i),a=nodo('article');a.append(nodo('p',C[q[0]][0],'comp'),nodo('h4',q[1]));const p=nodo('p');p.append(nodo('b','Correcta: '),q[2][0]);a.append(p);const y=nodo('p',null,'tuya');y.textContent=x.r>0?'Tú marcaste: '+q[2][x.r]:'Sin responder';a.append(y,nodo('p',q[3],'por'));return a}));$('#rt').focus({preventScroll:true})}

$('#bExa').onclick=()=>{if(D.e&&D.e.fin>Date.now())return empieza(D.e);const qs=[];for(const k in C)qs.push(...mezcla(B.filter(q=>q[0]===k)).slice(0,C[k][1]));empieza(nueva(mezcla(qs),'ex'))};
$('#bRep').onclick=()=>empieza(nueva(mezcla(D.f.map(x=>porId.get(x))),'pr'));
$('#bSalir').onclick=()=>{guarda();inicio()};$('#bOtra').onclick=inicio;$('#bAnt').onclick=()=>{if(S.n){S.n--;pinta(true)}};$('#bSig').onclick=sigue;
$('#bMar').onclick=()=>{const x=S.p[S.n];x.m=x.m?0:1;guarda();pinta()};$('#bEnt').onclick=()=>termina();$('#bVol').onclick=()=>{S.n=S.p.findIndex(y=>y.r<0);pinta(true)};
addEventListener('keydown',e=>{if($('#exa').hidden||e.ctrlKey||e.metaKey||e.altKey)return;const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&e.key.length===1){const b=$('#ops').children[k];if(b&&!b.disabled)b.click()}else if(e.key==='ArrowRight'&&S.n<S.p.length-1)sigue();else if(e.key==='ArrowLeft')$('#bAnt').click()});
inicio();
})();
