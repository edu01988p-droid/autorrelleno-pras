/* Prasy · visita domiciliaria. Todo se calcula y se guarda en este aparato: esta página no envía nada. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],H=D.documentElement,quieto=H.classList.contains('quieto');
const R=window.RIESGOS,PA=window.PARTES,NO=window.NOTAS,TI=window.TIENE,GR=window.GRUPOS,LU=window.LUGAR,LB='prasyVisita',LF='prasyFamilias',DOCE=432e5;
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},poner=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),pl=(n,u,v)=>`${n} ${n===1?u:v}`,num=n=>String(Math.round(n*10)/10).replace('.',',');
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],SEM=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const fecha=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d,12)},iso=f=>`${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,'0')}-${String(f.getDate()).padStart(2,'0')}`,vale=s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&!isNaN(fecha(s));
const larga=f=>`${f.getDate()} de ${MES[f.getMonth()]} de ${f.getFullYear()}`,hoy=()=>{const x=new Date();x.setHours(12,0,0,0);return x};
const vd=$('#vd');

/* ---------- la visita ---------- */
const nueva=()=>({t:Date.now(),cod:'',dor:1,per:[],r:Array(18).fill(null),k:0,v:'familia',plan:{},ac:'',px:'',ok:0});
let V=leer(LB,null);if(!V||!(Date.now()-V.t<DOCE)||!Array.isArray(V.r)||V.r.length!==18||!Array.isArray(V.per)){V=null;poner(LB,null)}
const guardar=()=>{if(V){V.t=Date.now();poner(LB,V)}};
const fams=()=>{const l=leer(LF,[]);return Array.isArray(l)?l.filter(x=>x&&x.c&&vale(x.p)):[]};
const grupoDe=m=>Math.max(1,...m.map(x=>TI[x]?.[1]||1)),grupoFam=()=>Math.max(1,...V.per.map(p=>p.g));
const nombre=p=>p.q+(p.e===''?'':`, ${pl(p.e,p.u==='m'?'mes':'año',p.u==='m'?'meses':'años')}`),anios=p=>p.e===''?null:p.u==='m'?p.e/12:p.e;
const lista=(m,d='Discapacidad ')=>m.filter(x=>TI[x]).map((x,i)=>{const t=(TI[x][1]===4&&x!=='sec'?d+TI[x][0].toLowerCase():TI[x][0]);return i?t[0].toLowerCase()+t.slice(1):t}).join(', ');
const total=()=>V.r.reduce((a,b)=>a+(b||0),0),parte=l=>V.r.reduce((a,b,k)=>a+(R[k].p===l?b||0:0),0);
const nivel=t=>t===0?['Sin riesgo','n0']:t<15?['Riesgo bajo','n1']:t<35?['Riesgo medio','n2']:['Riesgo alto','n3'];
const porCuarto=()=>V.per.length/Math.max(1,V.dor),hacina=()=>porCuarto()>3;

/* ---------- la cámara dentro de la casa ---------- */
const lente=$('#lente'),mundo=$('#mundo'),base=$('.base'),PR=base.getAttribute('width')/base.getAttribute('height');let foco=null;
function encuadra(f=foco,ya=false,l=lente,m=mundo){const w=l.clientWidth,h=l.clientHeight;if(!w||!h)return;const bajo=l===lente&&innerWidth<=1000?22:0,alto=h-bajo,bw=Math.min(w*1.01,alto*PR),bh=bw/PR,z=f?Math.max(f[2]*Math.min(1.25,Math.max(1,alto/bw*.86)),1):1;
 const c=(pos,tam,caja)=>tam<=caja?(caja-tam)/2:Math.min(0,Math.max(caja-tam,caja/2-pos*tam));const x=c((f?f[0]:50)/100,bw*z,w),y=c((f?f[1]:50)/100,bh*z,alto);
 if(ya)m.style.transition='none';m.style.width=bw+'px';m.style.height=bh+'px';m.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${z.toFixed(3)})`;if(ya){m.offsetWidth;m.style.transition=''}}
const camara=f=>{foco=f;encuadra()};
const capas=(on,m=mundo)=>$$('.capa',m).forEach(c=>c.classList.toggle('on',on(+c.dataset.k)));
const lasMias=()=>capas(k=>V&&V.r[k-1]>0);
new ResizeObserver(()=>encuadra(foco,true)).observe(lente);
/* números sobre la casa, solo en el resultado; unos pocos se corren para no taparse */
const MARCA={18:[43,54],13:[58,62],6:[31,39],17:[72,34],15:[33.5,21],1:[41.5,24],3:[43,33],14:[49,37]};
function puntos(v){$('#puntos').innerHTML=v?V.r.map((n,k)=>{if(!n)return'';const[x,y]=MARCA[k+1]||LU[k+1];return`<button type="button" class="pt p${n}" data-r="${k}" style="left:${x}%;top:${y}%" aria-label="${k+1}. ${e(R[k].n)}: ${NO[n].toLowerCase()}. Cambiar">${k+1}</button>`}).join(''):''}
$('#puntos').onclick=x=>{const b=x.target.closest('[data-r]');if(b){V.k=+b.dataset.r;ver('casa')}};

/* ---------- las pantallas ---------- */
const VI={inicio:vInicio,familia:vFamilia,casa:vCasa,fin:vFin};let demo=0;
function ver(v,foca=true){clearInterval(demo);clearTimeout(sigue);vd.dataset.v=v;for(const k in VI)$('#v-'+k).hidden=k!==v;if(V&&v!=='inicio'){V.v=v;guardar()}puntos(v==='fin');if(v!=='inicio')lasMias();VI[v]();encuadra(foco,true);if(foca){scrollTo(0,0);$('#panel').focus({preventScroll:true})}}
D.addEventListener('click',x=>{const b=x.target.closest('[data-ir]');if(b)ver(b.dataset.ir)});

/* inicio: la casa muestra sola de qué se trata */
function vInicio(){foco=null;const m=$('#medias');m.innerHTML=V?`<div class="medias"><p><b>${V.cod?e(V.cod):'Visita sin código'}</b><span>La dejaste a medias. ${V.r.filter(x=>x!=null).length} de 18 riesgos listos.</span></p><button class="btn chico" type="button" data-sigue>Seguir</button><button class="enlace" type="button" data-borra>Borrar</button></div>`:'';
 $('#empieza').textContent=V?'Empezar otra':'Empezar visita';$('#empieza').classList.toggle('suave',!!V);
 const l=fams().sort((a,b)=>a.p<b.p?-1:1),h=iso(hoy());$('#familias').innerHTML=l.length?`<h2 class="sub-h">Mis familias</h2><ul class="fam-l">${l.map(x=>`<li><div><b>${e(x.c)}</b><span>${nivel(+x.t||0)[0]}, ${+x.t||0} de 72. Grupo ${GR[x.g]?.[0]||'I'}</span><em class="${x.p<h?'tarde':''}">${x.p<h?'Se pasó: ':x.p===h?'Hoy: ':'Próxima: '}${larga(fecha(x.p))}</em></div><button class="btn chico suave" type="button" data-vuelve="${e(x.c)}">Visitar</button><button class="enlace" type="button" data-quita="${e(x.c)}" aria-label="Quitar ${e(x.c)} de la lista">Quitar</button></li>`).join('')}</ul>`:'';
 const S=[8,7,11,18,9,17,2,5];let i=0;capas(()=>false);if(quieto){capas(k=>[7,8,9,11].includes(k));return}
 demo=setInterval(()=>{if(D.hidden)return;i=i>=S.length+2?0:i+1;capas(k=>S.slice(0,i>S.length?S.length:i).includes(k)&&i>0)},1100)}
$('#empieza').onclick=()=>{V=nueva();guardar();ver('familia')};
$('#v-inicio').addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;if('sigue'in b.dataset)ver(V.v==='inicio'?'familia':V.v);if('borra'in b.dataset){V=null;poner(LB,null);ver('inicio',false)}
 if(b.dataset.vuelve){V=nueva();V.cod=b.dataset.vuelve;guardar();ver('familia')}if(b.dataset.quita){if(b.textContent==='Quitar'){b.textContent='¿Seguro?';setTimeout(()=>{if(b.isConnected)b.textContent='Quitar'},4000);return}poner(LF,fams().filter(y=>y.c!==b.dataset.quita));ver('inicio',false)}});

/* paso 1: la familia */
const fila=(p,i,q)=>`<li${q?'':` data-p="${i}"`}><${q?'div':'button type="button"'}><b>${e(nombre(p))}</b><span>${p.m.length?e(lista(p.m)):'Sin nada marcado'}</span><em class="g${p.g}">Grupo ${GR[p.g][0]}</em></${q?'div':'button'}></li>`;
function vFamilia(){camara(V.per.length?[60,49,1.75]:null);$('#cod').value=V.cod;$('#dor').textContent=V.dor;$('#mFam').textContent='';$('#gente').innerHTML=V.per.map((p,i)=>fila(p,i)).join('');$('#agrega').classList.toggle('solo',!V.per.length);
 const h=$('#hac');h.className='aviso-h'+(hacina()?' si':'');h.textContent=V.per.length?`${pl(V.per.length,'persona','personas')} y ${V.dor?pl(V.dor,'dormitorio','dormitorios'):'ningún dormitorio aparte'}: ${num(porCuarto())} por dormitorio. ${hacina()?'Hay hacinamiento.':'No hay hacinamiento.'}`:''}
$('#cod').oninput=x=>{V.cod=x.target.value.trim();guardar()};
$$('[data-d]').forEach(b=>b.onclick=()=>{V.dor=Math.min(12,Math.max(0,V.dor+ +b.dataset.d));guardar();vFamilia()});
$('#aCasa').onclick=()=>{if(!V.per.length){$('#mFam').textContent='Agrega al menos una persona.';return}V.k=Math.max(0,V.r.findIndex(x=>x==null));ver('casa')};

/* una persona */
const dP=$('#dPer'),QU=['Madre','Padre','Hija','Hijo','Abuela','Abuelo','Otra persona'],HOM=['Padre','Hijo','Abuelo'];let P=null,quien=-1;
const chip=(k,t,on)=>`<button type="button" class="chip" data-c="${k}" aria-pressed="${on}">${t}</button>`;
function pinP(){$('#quien').innerHTML=QU.map(q=>chip(q,q,P.q===q)).join('');$$('#un button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===P.u));
 const a=P.e===''?null:P.u==='m'?P.e/12:P.e,no=new Set();if(HOM.includes(P.q)||a!=null&&(a<10||a>55))no.add('emb');if(a!=null&&a<10)['tab','alc','dro','sex','ant','vio','sui'].forEach(x=>no.add(x));if(a!=null&&(a<10||a>19))no.add('ant').add('vio');P.m=P.m.filter(x=>!no.has(x));
 const bl=(t,g)=>`<fieldset class="chips-f"><legend>${t}</legend><div class="chips">${Object.keys(TI).filter(k=>TI[k][1]===g&&!no.has(k)).map(k=>chip(k,TI[k][0],P.m.includes(k))).join('')}</div></fieldset>`;
 $('#tiene').innerHTML=bl('Riesgos',2)+bl('Enfermedad crónica',3)+bl('Discapacidad o secuela',4);if(!P.mano)P.g=grupoDe(P.m);$$('#grp button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.g===P.g));$('#grpT').textContent=GR[P.g][1]+(P.mano&&P.g!==grupoDe(P.m)?`. Por lo que marcaste sería el ${GR[grupoDe(P.m)][0]}`:P.m.length?'. Es una propuesta: cámbialo si no corresponde':'')}
function abreP(i){quien=i;P=i<0?{q:'',e:'',u:'a',m:[],g:1,mano:false}:{...V.per[i],m:[...V.per[i].m]};$('#tPer').textContent=i<0?'Agregar persona':'Cambiar datos';$('#quita').hidden=i<0;$('#ed').value=P.e;$('#mPer').textContent='';pinP();dP.showModal();dP.scrollTop=0}
$('#agrega').onclick=()=>abreP(-1);$('#gente').onclick=x=>{const l=x.target.closest('[data-p]');if(l)abreP(+l.dataset.p)};
dP.addEventListener('click',x=>{const c=x.target.closest('[data-c]'),u=x.target.closest('[data-u]'),g=x.target.closest('[data-g]'),y=dP.scrollTop;if(c){const k=c.dataset.c,en=c.closest('#quien')?'quien':'tiene';if(en==='quien')P.q=k;else P.m=P.m.includes(k)?P.m.filter(z=>z!==k):[...P.m,k];pinP();$(`#${en} [data-c="${k}"]`)?.focus({preventScroll:true})}else if(u){P.u=u.dataset.u;pinP()}else if(g){P.g=+g.dataset.g;P.mano=P.g!==grupoDe(P.m);pinP()}dP.scrollTop=y});
$('#ed').oninput=x=>{const v=x.target.value.replace(/\D/g,'').slice(0,3);x.target.value=v;P.e=v===''?'':+v;pinP()};
$('#fPer').onsubmit=x=>{x.preventDefault();const m=$('#mPer');if(!P.q)return m.textContent='Elige quién es.';if(P.e===''||(P.u==='m'?P.e>36:P.e>115))return m.textContent=P.e===''?'Escribe la edad.':'Revisa la edad.';quien<0?V.per.push(P):V.per[quien]=P;guardar();dP.close();vFamilia()};
$('#quita').onclick=()=>{V.per.splice(quien,1);guardar();dP.close();vFamilia()};
$$('[data-cierra]').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',x=>{if(x.target===d)d.close()}));

/* paso 2: los 18 riesgos, uno por uno */
let sigue=0;
function vCasa(){riesgo(V.k,false)}
function pistaDe(n){if(n===18)return V.per.length?`${pl(V.per.length,'persona','personas')} en ${pl(Math.max(1,V.dor),'dormitorio','dormitorios')}: ${num(porCuarto())} por cuarto. ${hacina()?'Hay hacinamiento.':'No hay hacinamiento.'}`:'';
 const l=V.per.map(p=>[p,p.m.filter(x=>TI[x][2]===n)]).filter(x=>x[1].length);return l.length?'Marcaste: '+l.map(([p,m])=>`${nombre(p)} (${m.map(x=>TI[x][0][0].toLowerCase()+TI[x][0].slice(1)).join(', ')})`).join('; '):''}
function riesgo(k,anuncia=true){clearTimeout(sigue);V.k=k;guardar();const r=R[k],n=k+1,p=pistaDe(n);$('#rN').textContent=`${n} de 18. ${PA[r.p][0]}`;$('#rT').textContent=r.n;$('#rM').textContent=r.m;$('#rP').hidden=!p;$('#rP').textContent=p;$('#rAtras').textContent='Atrás';$('#rSig').textContent=k===17?'Ver resultado':'Siguiente';notas();camara(LU[n]);lasMias();if(anuncia)$('#rT').focus({preventScroll:true})}
function notas(){const v=V.r[V.k];$('#notas').innerHTML=NO.map((t,i)=>`<button type="button" role="radio" class="nt p${i}" data-n="${i}" aria-checked="${v===i}" tabindex="${v===i||v==null&&i===0?0:-1}"><b>${i}</b><span>${t}</span></button>`).join('');
 $('#tira').innerHTML=V.r.map((x,i)=>`<button type="button" class="${x==null?'':'p'+x}${i===V.k?' ya':''}" data-r="${i}" aria-label="Riesgo ${i+1}: ${e(R[i].n)}, ${x==null?'sin calificar':NO[x].toLowerCase()}"${i===V.k?' aria-current="step"':''}></button>`).join('')}
const avanza=()=>V.k<17?riesgo(V.k+1):ver('fin');
function pon(n){V.r[V.k]=n;V.ok=0;guardar();notas();lasMias();$(`#notas [data-n="${n}"]`).focus({preventScroll:true});clearTimeout(sigue);sigue=setTimeout(avanza,quieto?260:n?900:380)}
$('#notas').onclick=x=>{const b=x.target.closest('[data-n]');if(b)pon(+b.dataset.n)};
$('#tira').onclick=x=>{const b=x.target.closest('[data-r]');if(b)riesgo(+b.dataset.r)};
$('#rSig').onclick=()=>avanza();$('#rAtras').onclick=()=>V.k?riesgo(V.k-1):ver('familia');
addEventListener('keydown',x=>{if(vd.dataset.v!=='casa'||x.ctrlKey||x.metaKey||x.altKey||D.querySelector('dialog[open]'))return;const v=V.r[V.k]??-1;if(/^[0-4]$/.test(x.key))pon(+x.key);else if(x.target.closest?.('#notas')&&(x.key==='ArrowRight'||x.key==='ArrowLeft')){x.preventDefault();clearTimeout(sigue);const b=$$('#notas button'),i=b.indexOf(D.activeElement);b[(i+(x.key==='ArrowRight'?1:4))%5].focus()}});

/* paso 3: el resultado */
const VEZ={1:12,2:6,3:4,4:3};
function propone(g){const f=hoy();f.setMonth(f.getMonth()+VEZ[g]);if(f.getDay()===6)f.setDate(f.getDate()+2);if(f.getDay()===0)f.setDate(f.getDate()+1);return iso(f)}
function vFin(){camara(null);const t=total(),[nt,cl]=nivel(t),g=grupoFam(),faltan=V.r.map((x,i)=>x==null?i+1:0).filter(Boolean);
 $('#fCod').textContent=(V.cod||'Familia sin código')+', '+larga(hoy());$('#fT').textContent=t;$('#fN').textContent=nt;$('.total').className='total '+cl;const pos=t<1?0:t<15?(t-1)/13*19.4:t<35?19.4+(t-15)/20*27.8:47.2+(t-35)/37*52.8;$('#aguja').style.left=pos+'%';$('#aguja').hidden=!t;
 const f=$('#fFalta');f.hidden=!faltan.length;f.innerHTML=faltan.length?`${faltan.length===1?`Falta calificar el riesgo ${faltan[0]}`:faltan.length>6?`Faltan por calificar ${faltan.length} riesgos`:`Faltan por calificar los riesgos ${faltan.slice(0,-1).join(', ')} y ${faltan.at(-1)}`}. <button type="button" class="enlace" data-r="${faltan[0]-1}">Completar</button>`:'';
 $('#abc').innerHTML=Object.keys(PA).map(l=>{const n=parte(l);return`<li><span>${PA[l][0]}</span><i><b style="transform:scaleX(${n/PA[l][1]})"></b></i><em>${n} de ${PA[l][1]}</em></li>`}).join('');
 $('#fG').textContent=`Grupo ${GR[g][0]}: ${GR[g][1].toLowerCase()}`;$('#fGt').textContent=`El grupo más alto de la familia. El manual del MAIS propone ${pl({1:1,2:2,3:3,4:4}[g],'visita','visitas')} al año.`;$('#fGen').innerHTML=V.per.map((p,i)=>fila(p,i,true)).join('');
 if(!vale(V.px)||V.pg!==g){V.px=propone(g);V.pg=g}$('#prox').value=V.px;$('#prox').min=iso(hoy());cuando();
 const L=V.r.map((n,k)=>[n,k]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);$('#plan').innerHTML=L.length?L.map(([n,k])=>`<div class="idea"><h4><i class="p${n}">${n}</i>${e(R[k].n)}</h4>${R[k].i.map((t,j)=>`<label><input type="checkbox" data-i="${k}-${j}"${V.plan[k+'-'+j]?' checked':''}><span>${e(t)}</span></label>`).join('')}</div>`).join(''):'<p>No marcaste riesgos. Felicita a la familia por lo que ya hace bien.</p>';
 $('#bPlan .nota-p').hidden=!L.length;$('#acu').value=V.ac;$('#casita').innerHTML=casita();$('#comparte').hidden=!navigator.share;$('#mFin').textContent='';$('#mFin').className='msg';$('#guardaF').hidden=!V.cod}
const cuando=()=>{const f=fecha(V.px);$('#proxT').innerHTML=`${SEM[f.getDay()][0].toUpperCase()+SEM[f.getDay()].slice(1)}. <button type="button" class="enlace" id="ics">Agregar a mi calendario</button>`};
$('#prox').onchange=x=>{if(vale(x.target.value)){V.px=x.target.value;guardar();cuando()}else x.target.value=V.px};
$('#fFalta').onclick=x=>{const b=x.target.closest('[data-r]');if(b){V.k=+b.dataset.r;ver('casa')}};
$('#plan').onchange=x=>{const k=x.target.dataset.i;if(!k)return;if(x.target.checked)V.plan[k]=1;else delete V.plan[k];guardar()};
$('#acu').oninput=x=>{V.ac=x.target.value;guardar()};
$('#proxT').onclick=x=>{if(x.target.id!=='ics')return;const f=s=>s.replace(/-/g,''),m=fecha(V.px);m.setDate(m.getDate()+1);
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prasy//Visita//ES','BEGIN:VEVENT',`UID:prasy-visita-${Date.now()}@prasy`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART;VALUE=DATE:${f(V.px)}`,`DTEND;VALUE=DATE:${f(iso(m))}`,`SUMMARY:Visita domiciliaria ${String(V.cod||'').replace(/[,;\\]/g,' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n'),a=D.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='visita.ics';D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};

/* la casita del mapa parlante (manual del MAIS, página 160): verde biomédico, amarillo sanitario, celeste socioeconómico, lila grupos vulnerables. Sin diagnósticos: ese mapa se cuelga en la pared */
function casita(){const hay=l=>V.r.some((n,k)=>n>0&&R[k].p===l),vul=V.per.some(p=>{const a=anios(p);return p.g===4||p.m.includes('emb')||a!=null&&(a<5||a>=65)}),imp=V.per.filter(p=>p.m.some(x=>TI[x][2]===3)).length,T='font-family="Mona Sans,system-ui,sans-serif" fill="#0A2233"';
 const v=(x,y,c,on,t)=>`<rect x="${x}" y="${y}" width="44" height="40" fill="${on?c:'#fff'}" stroke="#0A2233" stroke-width="2"/><text x="${x+22}" y="${y+25}" text-anchor="middle" font-size="14" font-weight="700" ${T}>${t}</text>`;
 return`<svg viewBox="0 0 250 232" role="img" aria-label="Casita: ${pl(V.per.length,'persona','personas')}, ${hacina()?'con':'sin'} hacinamiento, ${pl(imp,'persona','personas')} con enfermedad de impacto. Colores: ${[hay('A')&&'verde',hay('B')&&'amarillo',hay('C')&&'celeste',vul&&'lila'].filter(Boolean).join(', ')||'ninguno'}"><path d="M8 100L125 12l117 88z" fill="#fff" stroke="#0A2233" stroke-width="2.500" stroke-linejoin="round"/><path d="M78 70h94M60 86h130" stroke="#8FA6B5" stroke-width="1.500"/><text x="125" y="62" text-anchor="middle" font-size="14" font-weight="650" ${T}>${e(V.cod||'')}</text><path d="M22 100h206v124H22z" fill="#fff" stroke="#0A2233" stroke-width="2.500"/><rect x="36" y="112" width="82" height="112" rx="9" fill="#fff" stroke="#0A2233" stroke-width="2"/>${[['Personas',V.per.length,127,18],['Hacinamiento',hacina()?'sí':'no',163,13],['De impacto',imp,195,13]].map(([a,b,y,z])=>`<text x="77" y="${y}" text-anchor="middle" font-size="10.500" ${T}>${a}</text><text x="77" y="${y+z}" text-anchor="middle" font-size="${z+1}" font-weight="700" ${T}>${b}</text>`).join('')}${v(132,114,'#00B050',hay('A'),'BM')}${v(176,114,'#FFFF00',hay('B'),'SA')}${v(132,154,'#00B0F0',hay('C'),'SE')}${v(176,154,'#B48AD6',vul,'')}</svg>`}

/* llevarse el resumen */
function resumen(){const L=[],g=grupoFam(),t=total(),x=s=>L.push(s);x(`VISITA DOMICILIARIA, ${larga(hoy())}`);x(`Familia: ${V.cod||'sin código'}. ${pl(V.per.length,'persona','personas')}, ${pl(V.dor,'dormitorio','dormitorios')} (${num(porCuarto())} por dormitorio${hacina()?', hay hacinamiento':''})`);x('');x('INTEGRANTES');V.per.forEach(p=>x(`- ${nombre(p)}: grupo ${GR[p.g][0]}${p.m.length?'. '+lista(p.m):''}`));x(`Grupo de la familia: ${GR[g][0]}, ${GR[g][1].toLowerCase()}`);x('');
 x(`RIESGO FAMILIAR: ${t} de 72, ${nivel(t)[0].toUpperCase()}`);x(Object.keys(PA).map(l=>`${PA[l][0]}: ${parte(l)}`).join('. '));R.forEach((r,k)=>x(`${k+1}. ${r.n}: ${V.r[k]??'sin calificar'}`));
 const pn=[];R.forEach((r,k)=>r.i.forEach((s,j)=>{if(V.plan[k+'-'+j])pn.push(s)}));if(pn.length){x('');x('PLAN');pn.forEach(s=>x('- '+s))}if(V.ac.trim()){x('');x('ACUERDO CON LA FAMILIA');x(V.ac.trim())}x('');x(`PRÓXIMA VISITA: ${larga(fecha(V.px))}`);return L.join('\n')}
const dice=(t,c='bien')=>{const m=$('#mFin');m.className='msg '+c;m.textContent=t};
$('#copia').onclick=async()=>{const t=resumen();let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=D.createElement('textarea');a.value=t;D.body.append(a);a.select();ok=D.execCommand('copy');a.remove()}V.ok=1;guardar();dice(ok?'Copiado. Tiene datos de salud: pégalo solo en la ficha o en el PRAS.':'No se pudo copiar.',ok?'bien':'mal')};
$('#comparte').onclick=async()=>{try{await navigator.share({title:'Visita domiciliaria',text:resumen()});V.ok=1;guardar()}catch{}};
$('#guardaF').onclick=()=>{const c=V.cod;poner(LF,[...fams().filter(x=>x.c!==c),{c,t:total(),g:grupoFam(),p:V.px,u:iso(hoy())}].slice(-400));V.ok=1;guardar();globalThis.PrasyActividades?.anota({t:'visita',f:iso(hoy()),n:V.per.length||null,l:'',d:c?`Familia ${c}`:''});dice('Guardada. Quedan el código, el puntaje, el grupo y la fecha. También se sumó a tus actividades del mes.')};
$('#imprime').onclick=()=>{if(!PrasyPlan.gasta('docs','visita'+JSON.stringify([V.cod,V.r,V.per])))return;const g=grupoFam(),t=total(),pn=[];R.forEach((r,k)=>r.i.forEach((s,j)=>{if(V.plan[k+'-'+j])pn.push(s)}));
 $('#impresa').innerHTML=`<h1>Visita domiciliaria</h1><p>${e(V.cod||'Familia sin código')}, ${larga(hoy())}. ${pl(V.per.length,'persona','personas')}, ${pl(V.dor,'dormitorio','dormitorios')}, ${num(porCuarto())} por dormitorio.</p><div class="im-g"><div><table><thead><tr><th>N.º</th><th>Riesgo</th><th>Puntaje</th></tr></thead><tbody>${Object.keys(PA).map(l=>`<tr class="im-p"><td></td><td>${PA[l][0]}</td><td>${parte(l)}</td></tr>`+R.map((r,k)=>r.p===l?`<tr><td>${k+1}</td><td>${e(r.n)}</td><td>${V.r[k]??''}</td></tr>`:'').join('')).join('')}<tr class="im-p"><td></td><td>Total: ${nivel(t)[0].toLowerCase()}</td><td>${t} de 72</td></tr></tbody></table></div><div>${casita()}<h2>Integrantes</h2><ul>${V.per.map(p=>`<li>${e(nombre(p))}: grupo ${GR[p.g][0]}${p.m.length?'. '+e(lista(p.m)):''}</li>`).join('')}</ul><p><b>Grupo de la familia: ${GR[g][0]}</b></p><h2>Plan</h2>${pn.length?`<ul>${pn.map(s=>`<li>${e(s)}</li>`).join('')}</ul>`:'<p>&nbsp;</p>'}<h2>Acuerdo con la familia</h2><p>${e(V.ac)||'&nbsp;'}</p><h2>Próxima visita</h2><p>${larga(fecha(V.px))}</p></div></div><p class="im-f"><span>Responsable</span><span>Familia</span></p><p class="im-n">Riesgos y rangos de la ficha familiar del MSP, HCU-anexo 1/2008. Hecho con Prasy.</p>`;V.ok=1;guardar();print()};
$('#revisa').onclick=()=>{V.k=0;ver('casa')};
$('#otra').onclick=x=>{const b=x.currentTarget;if(!V.ok&&b.dataset.s!=='1'){b.dataset.s='1';dice('Vas a perder esta visita. Cópiala o guárdala. Para borrarla, toca «Terminar» otra vez.','mal');setTimeout(()=>delete b.dataset.s,6000);return}delete b.dataset.s;V=null;poner(LB,null);ver('inicio')};

/* para la familia: solo lo que se puede hablar delante de todos */
const dF=$('#dFam'),l2=$('#lente2');let mejor=false;
const pinF=()=>{capas(k=>!mejor&&V.r[k-1]>0&&!!R[k-1].f,l2);$('#cambiaF').textContent=mejor?'Ver cómo está hoy':'Ver cómo la queremos';$('#cambiaF').setAttribute('aria-pressed',mejor)};
$('#muestra').onclick=()=>{if(!l2.firstChild){const m=mundo.cloneNode(true);m.removeAttribute('id');m.querySelector('#puntos')?.remove();l2.append(m);new ResizeObserver(()=>encuadra(null,true,l2,m)).observe(l2)}
 const L=V.r.map((n,k)=>n>0&&R[k].f).filter(Boolean),a=V.ac.trim();$('#lFam').innerHTML=(a?`<li class="ac">${e(a)}</li>`:'')+(L.length?L.map(t=>`<li>${e(t)}</li>`).join(''):a?'':'<li>Seguir cuidando la casa como hasta ahora</li>');$('#cambiaF').hidden=!L.length;mejor=false;pinF();dF.showModal();dF.scrollTop=0};
$('#cambiaF').onclick=()=>{mejor=!mejor;pinF()};

ver('inicio',false);
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
