/* Prasy · curva de crecimiento. El cálculo es el de la extensión (oms.js). Nada se guarda ni sale del aparato. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],{T,lmsEdad,lmsTalla,antropometria}=globalThis.Crecer,SVG='http://www.w3.org/2000/svg';
const num=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:NaN},dec=(x,d=1)=>(Math.round(x*10**d)/10**d).toLocaleString('es-EC',{maximumFractionDigits:d});
const fecha=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');if(!m)return null;const d=new Date(+m[1],m[2]-1,+m[3],12);return isNaN(d)?null:d},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},s=(t,a,x)=>{const e=D.createElementNS(SVG,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const deZ=([L,M,S],z)=>L?M*Math.pow(1+L*S*z,1/L):M*Math.exp(S*z);
const meses=(a,b)=>(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth()+(b.getDate()-a.getDate())/30.44;
const pl=(n,u,v)=>`${n} ${n===1?u:v}`;
const edad=m=>{const a=Math.floor(m/12+1e-6),r=Math.floor(m-a*12+1e-6);if(m<1)return pl(Math.max(0,Math.round(m*30.44)),'día','días');if(a<1)return pl(r,'mes','meses');return pl(a,'año','años')+(a<5&&r?` y ${pl(r,'mes','meses')}`:'')};
let cur='pe',R=null;

/* ---------- los controles que se van anotando ---------- */
function fila(d={}){const w=el('div','fila-m'),c=(t,i)=>{const l=el('label','campo');l.append(el('span',0,t),i);return l},f=el('input'),p=el('input'),t=el('input');
 f.type='date';f.dataset.k='f';f.value=d.f||iso(new Date());f.max=iso(new Date());for(const[i,k,x]of[[p,'p',d.p],[t,'t',d.t]]){i.inputMode='decimal';i.maxLength=6;i.autocomplete='off';i.dataset.k=k;i.value=x??''}
 w.append(c('Control',f),c('Peso (kg)',p),c('Talla (cm)',t));
 if($('#med').children.length){f.value=d.f||'';const q=el('button','quita');q.type='button';q.setAttribute('aria-label','Quitar este control');q.onclick=()=>{w.remove();calcula()};w.append(q)}
 $('#med').append(w);return w}
$('#otro').onclick=()=>{fila().querySelector('input').focus();calcula()};

const NOM={pe:'Peso',te:'Talla',pt:'Peso para la talla',ie:'Índice de masa corporal'};
function calcula(){const sx=$('[name=sexo]:checked')?.value,fn=fecha($('#fn').value),eg=num($('#eg').value),err=$('#err');err.textContent='';let L=[];
 if(fn&&fn>new Date())err.textContent='La fecha de nacimiento está en el futuro.';
 if(sx&&fn)for(const w of $$('.fila-m')){const f=fecha(w.querySelector('[data-k=f]').value),p=num(w.querySelector('[data-k=p]').value),t=num(w.querySelector('[data-k=t]').value);if(!f||isNaN(p)&&isNaN(t))continue;
  let m=meses(fn,f);if(m<-.01){err.textContent='Hay un control antes de la fecha de nacimiento.';continue}m=Math.max(0,m);if(m>=229){err.textContent='Las tablas de la OMS llegan hasta los 19 años.';continue}
  const real=m;let corr=false;if(eg>=22&&eg<37&&m<24){m=Math.max(0,m-(40-eg)*7/30.44);corr=true}
  if(p>0&&(p<.8||p>200)||t>0&&(t<30||t>220)){err.textContent='Revisa el peso o la talla: hay un número que no cuadra.';continue}
  L.push({f,m,real,corr,p:p>0?p:null,t:t>0?t:null,z:puntajes(sx,m,p,t)})}
 L.sort((a,b)=>a.f-b.f);R=L.length?{sx,L,u:L.at(-1)}:null;
 if(R&&Math.abs(R.u.z.pe)>6||R&&Math.abs(R.u.z.te)>6)err.textContent='Sale un valor extremo. Revisa la fecha, el peso y la talla.';
 pinta()}
/* si falta el peso o la talla, igual sale la curva que se pueda */
function puntajes(sx,m,p,t){const a=p>0&&t>0?antropometria(sx,m,p,t):null;if(a)return a;const r={},zl=globalThis.Crecer.zLMS;if(p>0&&m<=120){const x=lmsEdad(T['pe'+sx],m);if(x)r.pe=zl(p,x,true)}if(t>0){const x=lmsEdad(T['te'+sx],m);if(x)r.te=zl(t,x)}return r}

/* ---------- la gráfica ---------- */
const opciones=()=>{const m=R?R.u.m:0;return m<60?['pe','te','pt']:m<=120?['ie','te','pe']:['ie','te']};
function rango(k){const sx=R?R.sx:'f';if(k==='pt'){const m=R?R.u.m:0,t=T[(m<24?'pl':'ph')+sx],ys=R?R.L.filter(x=>x.t&&(x.m<24)===(m<24)).map(x=>x.t):[],fin=t.ini+t.paso*(t.v.length-1),c=ys.length?ys.at(-1):70;let a=Math.max(t.ini,Math.floor((Math.min(...ys,c)-9)/5)*5),b=Math.min(fin,Math.ceil((c+9)/5)*5);return{a,b,l:x=>lmsTalla(t,x),x:r=>r.t,y:r=>r.p,uni:'cm',ux:v=>v,paso:5,filtra:r=>(r.m<24)===(m<24)}}
 const m=R?R.u.m:0,tb=T[k+sx],max=tb.length-1;let a=0,b=m<=11.5?12:m<=24?24:m<=60?60:Math.min(max,m<=120?132:max);if(m>60)a=60;if(k==='pe'&&b>120)b=120;
 return{a,b,l:x=>lmsEdad(tb,x),x:r=>r.m,y:r=>k==='pe'?r.p:k==='te'?r.t:r.p&&r.t?r.p/(r.t/100)**2:null,uni:'meses',ux:v=>b<=24?v:v/12,paso:b<=12?1:b<=24?3:12,filtra:r=>r.m>=a-.01}}
/* las franjas: qué valores Z separan bien, ojo y mal en cada curva */
const cortes=(k,m)=>k==='te'?{b:[-2,3]}:k==='pe'?{b:[-2,2],o:[-3,3]}:m<60?{b:[-2,1],o:[-3,3]}:{b:[-2,1],o:[-3,2]};
function graf(caja,k,familia,hoja){const W=hoja?690:caja.clientWidth||340,A=hoja?470:caja.clientHeight||360,mi=familia?10:38,md=familia?(hoja?112:k==='te'?70:92):34,ar=12,ab=34,g=rango(k),P=R?R.L.filter(r=>g.filtra(r)&&g.y(r)!=null&&g.x(r)<=g.b):[];
 const N=60,xs=Array.from({length:N+1},(_,i)=>g.a+(g.b-g.a)*i/N),l=xs.map(g.l),c=z=>l.map(v=>deZ(v,z));const lo=c(-3),hi=c(3),ys=P.map(g.y);let y0=Math.min(...lo,...ys),y1=Math.max(...hi,...ys);const h=(y1-y0)*.05;y0=Math.max(0,y0-h);y1+=h;
 const X=v=>mi+(v-g.a)/(g.b-g.a)*(W-mi-md),Y=v=>A-ab-(v-y0)/(y1-y0)*(A-ab-ar),linea=v=>v.map((y,i)=>(i?'L':'M')+X(xs[i]).toFixed(1)+' '+Y(y).toFixed(1)).join(''),franja=(a,b)=>linea(a)+[...b].reverse().map((y,i)=>'L'+X(xs[N-i]).toFixed(1)+' '+Y(y).toFixed(1)).join('')+'Z';
 const v=s('svg',{viewBox:`0 0 ${W} ${A}`,role:'img','aria-label':describe(k)}),id='r'+caja.id,df=s('defs',{}),cp=s('clipPath',{id});cp.append(s('rect',{x:mi,y:ar,width:W-mi-md,height:A-ab-ar,rx:14}));df.append(cp);v.append(df);
 const G=s('g',{'clip-path':`url(#${id})`}),q=cortes(k,R?R.u.m:0),abajo=xs.map(()=>y0),arriba=xs.map(()=>y1),css=n=>getComputedStyle(D.documentElement).getPropertyValue(n).trim();v.append(G);
 const Z=(a,b,f)=>G.append(s('path',{d:franja(a,b),fill:css(f)}));
 if(q.o){Z(abajo,c(q.o[0]),'--zm');Z(c(q.o[0]),c(q.b[0]),'--zo');Z(c(q.b[0]),c(q.b[1]),'--zb');Z(c(q.b[1]),c(q.o[1]),'--zo');Z(c(q.o[1]),arriba,'--zm')}else{Z(abajo,c(-3),'--zm');Z(c(-3),c(-2),'--zo');Z(c(-2),arriba,'--zb')}
 /* rejilla y ejes */
 const pasoY=[.5,1,2,5,10,20,50].find(p=>(y1-y0)/p<=(A<340?5:7))||50;for(let y=Math.ceil(y0/pasoY)*pasoY;y<=y1;y+=pasoY){if(!familia)G.append(s('line',{class:'rej',x1:mi,x2:W-md,y1:Y(y),y2:Y(y)}));if(!familia&&Y(y)>ar+8)v.append(s('text',{x:mi-7,y:Y(y)+4.5,'text-anchor':'end'},dec(y)))}
 let px=g.paso;while((W-mi-md)/((g.b-g.a)/px)<(px>=12?30:24))px*=2;for(let x=Math.ceil(g.a/px)*px;x<=g.b+.01;x+=px){if(!familia)G.append(s('line',{class:'rej',y1:ar,y2:A-ab,x1:X(x),x2:X(x)}));v.append(s('text',{x:X(x),y:A-ab+18,'text-anchor':'middle'},dec(g.ux(x))))}
 v.append(s('text',{x:W-md,y:A-1,'text-anchor':'end'},k==='pt'?'Talla en cm':g.b<=24?'Meses de edad':'Años de edad'));
 if(!familia)for(const[z,cl]of[[-3,'t'],[-2,'d'],[0,'c'],[2,'d'],[3,'t']]){const y=c(z);G.append(s('path',{class:'lz '+cl,d:linea(y)}));v.append(s('text',{class:'l',x:W-md+6,y:Y(y[N])+4.5},z>0?'+'+z:z<0?'−'+-z:'0'))}
 else{const y=c(0);G.append(s('path',{class:'lz c',d:linea(y),'stroke-dasharray':'2 7','stroke-linecap':'round'}));const ze=(zz,t)=>v.append(s('text',{class:'zt',x:W-md+8,y:Y(deZ(l[N],zz))+5},t));
  const sube={pe:'Pesa más',te:'Más alto',pt:'Pesa más',ie:'Pesa más'}[k],baja={pe:'Pesa menos',te:'Más bajo',pt:'Pesa menos',ie:'Pesa menos'}[k],fem=R&&R.sx==='f'&&k==='te';if(k!=='te')ze(k==='pe'?2.5:(q.b[1]+q.o[1])/2,sube);ze(k==='te'?0:(q.b[0]+q.b[1])/2,'Va bien');ze(-2.5,fem?'Más baja':baja)}
 if(P.length>1)G.append(s('path',{class:'nino',pathLength:1,d:P.map((r,i)=>(i?'L':'M')+X(g.x(r)).toFixed(1)+' '+Y(g.y(r)).toFixed(1)).join('')}));
 P.forEach((r,i)=>{const o=s('circle',{class:'pn',cx:X(g.x(r)),cy:Y(g.y(r)),r:familia&&i===P.length-1?11:6.5});o.style.setProperty('--i',i);v.append(o)});
 /* al pasar el dedo: lo esperado a esa edad y lo que midió */
 const mira=s('line',{class:'mira',y1:ar,y2:A-ab});v.append(mira);const gl=el('div','globo');caja.replaceChildren(v,gl);caja.classList.add('pinta');
 if(familia)return;const un=k==='te'?'cm':k==='ie'?'':'kg';
 const ve=e=>{const b=caja.getBoundingClientRect(),x=Math.max(g.a,Math.min(g.b,g.a+(e.clientX-b.left-mi)/(W-mi-md)*(g.b-g.a))),cerca=P.map(r=>[Math.abs(X(g.x(r))-X(x)),r]).sort((a,b)=>a[0]-b[0])[0],r=cerca&&cerca[0]<18?cerca[1]:null,x2=r?g.x(r):x,L2=g.l(x2);if(!L2)return;mira.setAttribute('x1',X(x2));mira.setAttribute('x2',X(x2));
  gl.replaceChildren(el('b',0,(k==='pt'?`Talla ${dec(x2)} cm`:edad(x2))+(r?`: ${dec(g.y(r),2)} ${un}`:'')),D.createTextNode(`De −2 a +2: ${dec(deZ(L2,-2))} a ${dec(deZ(L2,2))} ${un}`));
  const w=gl.offsetWidth,X0=X(x2);gl.style.transform=`translate(${Math.max(0,Math.min(W-w,X0-w/2))}px,${ar+6}px)`;caja.classList.add('toca')};
 caja.onpointermove=ve;caja.onpointerdown=ve;caja.onpointerleave=()=>caja.classList.remove('toca')}
const describe=k=>R?`${NOM[k]}: ${R.L.length===1?'un control':R.L.length+' controles'} en la curva de la OMS`:`Curva de la OMS: ${NOM[k]}`;

/* ---------- los resultados ---------- */
const z1=z=>Math.round(z*10)/10,ztx=z=>{const v=z1(z);return v===0?'0':(v>0?'+':'−')+dec(Math.abs(v))};
/* mismas palabras y mismos cortes que la extensión */
function lee(k,z,m){const v=k==='te'?z1(z):z;if(k==='te')return v<=-3?['Talla baja severa','mal']:v<=-2?['Talla baja','ojo']:v>3?['Talla muy alta: vuelve a medir','ojo']:['Normal',''];
 if(k==='pe')return v<-3?['Bajo peso severo','mal']:v<-2?['Bajo peso','ojo']:v>2?[m<60?'Peso alto: mira el peso para la talla':'Peso alto: mira el IMC','ojo']:['Normal',''];
 if(m<60)return v>3?['Obesidad','mal']:v>2?['Sobrepeso','ojo']:v>1?['Riesgo de sobrepeso','ojo']:v>=-2?['Normal','']:v>=-3?['Desnutrición aguda moderada','ojo']:['Desnutrición aguda severa','mal'];
 return v>2?['Obesidad','mal']:v>1?['Sobrepeso','ojo']:v>=-2?['Normal','']:v>=-3?['Delgadez','ojo']:['Delgadez severa','mal']}
function pinta(){const op=opciones();if(!op.includes(cur))cur=op[0];pest($('#pest'),op,NOM,()=>pinta());graf($('#graf'),cur);
 const u=$('#zs'),z=R?.u.z,m=R?.u.m;u.replaceChildren();$('#acc').hidden=!z||Object.values(z).some(v=>typeof v==='number'&&v!==z.imc&&Math.abs(v)>8);$('#priv').hidden=false;if(!z)return;
 for(const k of op){if(z[k]==null)continue;const[t,c]=lee(k,z[k],m),li=el('li',c);li.append(el('span',0,{pe:'Peso para la edad',te:'Talla para la edad',pt:'Peso para la talla',ie:'IMC para la edad'}[k]),el('b',0,'Z '+ztx(z[k])),el('em',0,t));u.append(li)}
 const li=el('li','edad');li.style.background='var(--claro)';li.append(el('span',0,R.u.corr?'Edad corregida':'Edad en este control'),el('b',0,edad(m)));if(R.u.corr)li.append(el('em',0,'Cumplidos: '+edad(R.u.real)));else if(z.imc)li.append(el('em',0,'IMC '+dec(z.imc)));u.append(li)}
function pest(n,op,N,f){n.replaceChildren(...op.map(k=>{const b=el('button',0,N[k]);b.type='button';b.setAttribute('aria-pressed',k===cur);b.onclick=()=>{cur=k;f();n.querySelector('[aria-pressed=true]').focus({preventScroll:true})};return b}))}
$('#copia').onclick=async e=>{const{u}=R,z=u.z,b=e.currentTarget,t=[`EDAD${u.corr?' CORREGIDA':''}: ${edad(u.m)}`,u.p&&`PESO: ${dec(u.p,2)} KG`,u.t&&`TALLA: ${dec(u.t)} CM`,z.imc&&`IMC: ${dec(z.imc)}`,...opciones().filter(k=>z[k]!=null).map(k=>`${{pe:'P/E',te:'T/E',pt:'P/T',ie:'IMC/E'}[k]}: ${ztx(z[k])} DE (${lee(k,z[k],u.m)[0].split(':')[0]})`)].filter(Boolean).join('. ').toUpperCase();
 try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{b.textContent='No se pudo copiar'}setTimeout(()=>b.textContent='Copiar resultado',1800)};

/* ---------- la pantalla para la familia ---------- */
const FN={pe:'Peso',te:'Estatura',pt:'Peso y estatura',ie:'Peso y estatura'},dF=$('#dFam'),MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function familia(){const{sx,u}=R,m=u.m,op=opciones().filter(k=>u.z[k]!=null),f=sx==='f',o=f?'a':'o';if(!op.includes(cur))cur=op[0];
 $('#fCara').src='../../probar/img/'+(m<24?'bebe':m<120?(f?'nina':'nino'):f?'joven':'muchacho')+'.webp';$('#fT').textContent='Así va creciendo';$('#fE').textContent='Tiene '+edad(u.real);
 pest($('#pest2'),op,FN,familia);graf($('#graf2'),cur,true);
 const z=u.z[cur],[t,c]=lee(cur,z,m),g=rango(cur),L2=g.l(g.x(u)),gr=$('#fGr');gr.className='gr '+c;
 const D1={te:{'':'Su estatura va bien para su edad.',ojo:t.startsWith('Talla muy')?'Es más alt'+o+' que la mayoría. Vamos a medir otra vez.':`Está más baj${o} de lo que esperamos a su edad.`,mal:`Está mucho más baj${o} de lo que esperamos a su edad.`},
  pe:{'':'Su peso va bien para su edad.',ojo:z<0?'Pesa menos de lo que esperamos a su edad.':'Pesa más de lo que esperamos a su edad.',mal:'Pesa mucho menos de lo que esperamos a su edad.'},
  pt:{'':'Su peso va bien para su estatura.',ojo:z<0?`Está delgad${o} para su estatura.`:t.startsWith('Riesgo')?'Está empezando a subir de peso más de lo esperado.':'Pesa más de lo que esperamos para su estatura.',mal:z<0?`Está muy delgad${o}. Necesita atención ahora.`:'Pesa mucho más de lo que esperamos para su estatura.'}};D1.ie=D1.pt;
 gr.textContent=D1[cur][c];const a=deZ(L2,-2),b=deZ(L2,2),un=cur==='te'?'centímetros':'kilos',quien=(m<12?'bebés':m>=120?'adolescentes':f?'niñas':'niños')+(cur==='pt'?' de su estatura':' de su edad');
 $('#fEsp').textContent=cur==='ie'?`Hoy pesa ${dec(u.p,2)} kilos y mide ${dec(u.t)} centímetros.`:`Hoy ${cur==='te'?'mide':'pesa'} ${dec(g.y(u),2)} ${un}. Casi ${f&&m>=12?'todas las':'todos los'} ${quien} ${cur==='te'?'miden':'pesan'} entre ${dec(a)} y ${dec(b)} ${un}.`;
 prox()}
function prox(){const d=fecha($('#prox').value),p=$('#proxT');p.textContent=d?`Próximo control: ${DIA[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}.`:''}
$('#prox').oninput=prox;$('#prox').min=iso(new Date());
$('#fam').onclick=()=>{dF.showModal();D.documentElement.style.overflow='hidden';familia()};$('#fX').onclick=()=>dF.close();dF.onclose=()=>{D.documentElement.style.overflow='';pinta();$('#fam').focus({preventScroll:true})};$('#imp').onclick=()=>print();
addEventListener('beforeprint',()=>{if(dF.open)graf($('#graf2'),cur,true,true)});addEventListener('afterprint',()=>{if(dF.open)graf($('#graf2'),cur,true)});

/* ---------- ejemplo ---------- */
$('#ej').onclick=()=>{const h=new Date(),f=n=>{const d=new Date(h);d.setMonth(d.getMonth()-n);return iso(d)};$('[name=sexo][value=f]').checked=true;$('#fn').value=f(14);$('#eg').value='';$('#med').replaceChildren();
 fila({f:f(0),p:'8,6',t:'73,5'});for(const[n,p,t]of[[2,'8,3','72'],[5,'7,9','69,2'],[8,'7,1','64,8'],[10,'6','61,4'],[12,'4,8','56,3']])fila({f:f(n),p,t});calcula()};
$('#datos').addEventListener('input',calcula);$('#datos').onsubmit=e=>{e.preventDefault();D.activeElement?.blur()};$('#fn').max=iso(new Date());
let an=0;new ResizeObserver(()=>{const w=innerWidth;if(w!==an){an=w;dF.open?familia():graf($('#graf'),cur)}}).observe(D.body);
fila();pinta();
/* la extensión entrega aquí los datos de la atención abierta */
globalThis.CrecerUI={pon(d){const r=$(`[name=sexo][value=${d.sx==='m'?'m':'f'}]`);r.checked=d.sx==='m'||d.sx==='f';$('#fn').value=d.fn||'';$('#eg').value=d.eg||'';$('#med').replaceChildren();for(const x of d.med?.length?d.med:[{}])fila(x);calcula()}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
