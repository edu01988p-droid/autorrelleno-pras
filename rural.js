/* Prasy · sección del Mapa Rural en la portada: el Ecuador en pastel con sus 2.103 centros de salud.
   El zoom (pellizco, Ctrl + rueda o los botones) mueve solo el mapa; la rueda y un dedo siguen moviendo la página. */
(function(){
'use strict';
const D=document,$=(s,e=D)=>e.querySelector(s),$$=(s,e=D)=>[...e.querySelectorAll(s)],caja=$('#ruMapa'),cv=$('canvas',caja),g=cv.getContext('2d'),pun=$('#ruPunto'),q=$('#plaza'),ul=$('#plazas'),bMas=$('[data-z="1"]',caja),bMenos=$('[data-z="-1"]',caja),bTodo=$('[data-z="0"]',caja),chips=$$('[data-cli]',caja),VERS=(D.currentScript&&D.currentScript.src.split('?')[1])||'';
const quieto=D.documentElement.classList.contains('quieto'),raton=matchMedia('(hover:hover) and (pointer:fine)').matches,lim=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const llano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),ec=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const guion=u=>new Promise((s,n)=>{const x=D.createElement('script');x.src=u;x.onload=s;x.onerror=n;D.head.append(x)});
const AN=1160,AL=1000,KM=16,COL=['#1F6FC4','#4F8A10','#D9660B'],TIN={c:'#FFF4E3',s:'#EFF1FE',o:'#ECF8EA',g:'#FFF4E3'},CAR=['Medicina','Enfermería','Odontología','Obstetricia'];
/* mismo encuadre que estrellas.js: el continente a un lado y Galápagos cerca */
const pr=(lo,la)=>lo<-85?[140.45865*lo+12887.0687,-140.40252*la+165.3932]:[152.67194*lo+12633.298,-152.67091*la+229.0095];
let P=null,CL=null,N=0,w=0,h=0,d=1,b=1,ox=0,oy=0,tierra=null,reg=null,lineas=null,nom=[],L=null,V={k:1,x:0,y:0},T={k:1,x:0,y:0},fi=null,cli='',sel=-1,nace=quieto?9:0,rAF=0,ta=0,ve=true,fAnt=null;

function lee(){const s=atob(ESTRELLAS.d);N=s.length/4;P=new Float32Array(N*2);CL=new Uint8Array(N);for(let i=0;i<N;i++){const v=(s.charCodeAt(i*4)|s.charCodeAt(i*4+1)<<8|s.charCodeAt(i*4+2)<<16|s.charCodeAt(i*4+3)<<24)>>>0,k=v>>>26&3;P[i*2]=(v&8191)/8191*AN;P[i*2+1]=(v>>>13&8191)/8191*AL;CL[i]=k===3?0:k}
 tierra=new Path2D(ESTRELLAS.c);
 const A=PROVS.a.map(o=>{const r=[];let x=0,y=0;for(let i=0;i<o.length;i+=2)r.push(pr((x+=o[i])/1000,(y+=o[i+1])/1000));return r});
 reg={o:new Path2D(),s:new Path2D(),c:new Path2D()};lineas=new Path2D();
 PROVS.p.forEach(p=>{if(p[1]==='g')return;p[2].forEach(a=>{const r=a.flatMap(k=>(k>=0?A[k]:[...A[~k]].reverse()).slice(0,-1));r.forEach((v,i)=>i?reg[p[1]].lineTo(v[0],v[1]):reg[p[1]].moveTo(v[0],v[1]));reg[p[1]].closePath()})});
 A.forEach((r,i)=>{if(PROVS.i[i])r.forEach((v,j)=>j?lineas.lineTo(v[0],v[1]):lineas.moveTo(v[0],v[1]))});
 nom=PROVS.p.map(p=>{const[x,y]=pr(p[4],p[3]);return{n:p[0]==='Santo Domingo de los Tsáchilas'?'Santo Domingo':p[0],x,y}});
 const O=['Manabí','Pichincha','Guayas','Orellana','Pastaza','Morona Santiago','Esmeraldas','Loja','Azuay','Sucumbíos','Galápagos','Napo','Chimborazo'];nom.sort((p,r)=>(O.indexOf(p.n)+99)%99-(O.indexOf(r.n)+99)%99)}

function mide(){const W=caja.clientWidth,H=caja.clientHeight;if(!W||W===w&&H===h&&d===Math.min(2,devicePixelRatio||1))return;w=W;h=H;d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;const m=Math.min(w,h)*.035;b=Math.min((w-2*m)/AN,(h-2*m)/AL);ox=(w-AN*b)/2;oy=(h-AL*b)/2;T=tope(T);V={...T};mueve()}
/* al acercar, el país no se puede perder de vista */
const tope=t=>{const k=lim(t.k,1,KM);if(k<=1.001)return{k:1,x:0,y:0};const s=b*k,f=(v,o,L,W)=>{const a=W*.62-(o+L*s),z=W*.38-o;return lim(v,Math.min(a,z),Math.max(a,z))};return{k,x:f(t.x,ox,AN,w),y:f(t.y,oy,AL,h)}};
const X=x=>ox+x*b*V.k+V.x,Y=y=>oy+y*b*V.k+V.y;
function acerca(f,x=w/2,y=h/2){const k=lim(T.k*f,1,KM),r=k/T.k;T=tope({k,x:(x-ox)-((x-ox)-T.x)*r,y:(y-oy)-((y-oy)-T.y)*r});mueve()}
function encuadra(I,kM=9){if(!I.length)return todo();let a=1e9,c=1e9,e=-1e9,f=-1e9;I.forEach(i=>{a=Math.min(a,P[i*2]);e=Math.max(e,P[i*2]);c=Math.min(c,P[i*2+1]);f=Math.max(f,P[i*2+1])});const k=lim(Math.min(w*.62/Math.max(1,(e-a)*b),h*.62/Math.max(1,(f-c)*b)),1,kM);T=tope({k,x:w/2-ox-(a+e)/2*b*k,y:h/2-oy-(c+f)/2*b*k});mueve()}
const todo=()=>{T={k:1,x:0,y:0};mueve()};
function mueve(){bMenos.disabled=T.k<=1.001;bTodo.hidden=T.k<=1.001&&!cli&&!q.value;bMas.disabled=T.k>=KM-.01;if(!rAF&&P){ta=0;rAF=requestAnimationFrame(pinta)}}

function pinta(t){rAF=0;const dt=ta?Math.min(.05,(t-ta)/1000):.016;ta=t;let sigue=false;
 {const f=quieto?1:1-Math.exp(-dt*11);const dk=T.k/V.k;if(Math.abs(dk-1)>.0006||Math.abs(T.x-V.x)+Math.abs(T.y-V.y)>.25){const k0=V.k;V.k=k0*Math.pow(dk,f);const u=Math.abs(T.k-k0)>1e-6?(V.k-k0)/(T.k-k0):f;V.x+=(T.x-V.x)*u;V.y+=(T.y-V.y)*u;sigue=true}else V={...T}}
 if(nace<1.7){nace+=dt;sigue=true}
 const s=b*V.k;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
 g.save();g.setTransform(d*s,0,0,d*s,d*(ox+V.x),d*(oy+V.y));g.fillStyle=TIN.c;g.fill(tierra);g.save();g.clip(tierra);g.lineJoin='round';
 for(const[r,f]of[['o',16],['s',12],['o',0],['c',0]]){g.fillStyle=g.strokeStyle=TIN[r];g.fill(reg[r]);if(f){g.lineWidth=f;g.stroke(reg[r])}}
 g.strokeStyle='#A8CFBF';g.lineWidth=1.1/s;g.stroke(lineas);g.restore();g.strokeStyle='#5FA48C';g.lineWidth=1.5/s;g.stroke(tierra);g.restore();
 /* puntos: crecen con el zoom; al entrar aparecen de Quito hacia afuera */
 const r0=lim(w/520,.8,1.5)*1.15*Math.pow(V.k,.52),f=fi||(cli!==''?i=>CL[i]===+cli:null);
 for(const paso of f?[0,1]:[1])for(let j=0;j<3;j++){g.fillStyle=COL[j];g.globalAlpha=paso?1:.2;g.beginPath();for(let i=0;i<N;i++){if(CL[i]!==j||f&&!!f(i)!==!!paso)continue;const x=X(P[i*2]),y=Y(P[i*2+1]);if(x<-9||y<-9||x>w+9||y>h+9)continue;let r=paso&&fi?r0*1.7:r0;if(nace<1.7){const z=lim((nace-Math.hypot(P[i*2]-640,P[i*2+1]-250)/760)/.42);if(z<=0)continue;r*=z<.7?z/.7*1.35:1.35-.35*(z-.7)/.3}g.moveTo(x+r,y);g.arc(x,y,r,0,6.2832)}g.fill()}g.globalAlpha=1;
 /* nombres: provincias siempre que no se pisen; de cerca, los centros */
 const U=[],cabe=(x,y,a,c)=>{if(x<4||y<4||x+a>w-4||y+c>h-4)return false;for(const u of U)if(x<u[0]+u[2]&&x+a>u[0]&&y<u[1]+u[3]&&y+c>u[1])return false;U.push([x-3,y-1,a+6,c+2]);return true};g.textBaseline='middle';g.lineJoin='round';
 if(w>430||V.k>1.5){const tz=lim(w/62,11.5,14)*Math.pow(V.k,.12);g.font=`640 ${tz.toFixed(1)}px "Mona Sans",sans-serif`;g.textAlign='center';g.globalAlpha=lim((nace-.5)*2)*lim((9-V.k)/2);if(g.globalAlpha>0)for(const p of nom){const a=g.measureText(p.n).width,x=X(p.x),y=Y(p.y)+(p.n==='Galápagos'?46*s:0);if(!cabe(x-a/2,y-tz*.6,a,tz*1.2))continue;g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=4;g.strokeText(p.n,x,y);g.fillStyle='#29594A';g.fillText(p.n,x,y)}g.globalAlpha=1}
 if(L&&V.k>5){g.font='600 12.5px "Mona Sans",sans-serif';g.textAlign='left';let m=0;for(let i=0;i<N&&m<34;i++){if(f&&!f(i))continue;const x=X(P[i*2])+r0+5,y=Y(P[i*2+1]);if(x<0||y<0||x>w||y>h)continue;const a=g.measureText(L[i].n).width;if(!cabe(x,y-8,a,16))continue;m++;g.strokeStyle='rgba(255,255,255,.94)';g.lineWidth=3.6;g.strokeText(L[i].n,x,y);g.fillStyle='#123B2E';g.fillText(L[i].n,x,y)}}
 if(sel>=0){const x=X(P[sel*2]),y=Y(P[sel*2+1]);g.fillStyle='#fff';g.beginPath();g.arc(x,y,r0+6,0,6.2832);g.fill();g.fillStyle=COL[CL[sel]];g.beginPath();g.arc(x,y,r0+3,0,6.2832);g.fill();rotulo(x,y)}
 if(sigue&&ve)rAF=requestAnimationFrame(pinta);else ta=0}
function rotulo(x,y){const a=pun.offsetWidth,c=pun.offsetHeight;pun.style.transform=`translate(${lim(x-a/2,6,Math.max(6,w-a-6)).toFixed(0)}px,${(y<c+26?y+18:y-c-16).toFixed(0)}px)`;pun.style.opacity=x<-4||y<-4||x>w+4||y>h+4?0:1}
function marca(i){if(i===sel)return;sel=i;if(i<0||!L){pun.hidden=true;sel=-1;mueve();return}const c=L[i];pun.innerHTML=ec(c.n)+`<small>${ec(c.l)}</small>`+(c.p?`<small>Oferta 2027 · ${ec(c.p)}</small>`:'');pun.hidden=false;mueve()}

/* datos de cada centro: se piden al acercarse al mapa o al buscador */
let pide=null;const trae=()=>pide||(pide=Promise.resolve(window.CENTROS||guion('mapa/centros.js')).then(()=>window.EXTRA||guion('mapa/extra.js')).then(()=>{L=CENTROS.map((c,i)=>{const x=(window.EXTRA||{})[c[0]];return{cod:c[0],n:c[1],l:[c[3],c[2]].filter(Boolean).join(', '),p:x?x.slice(4).map((v,j)=>v?CAR[j]+' '+v:'').filter(Boolean).join(' · '):'',i,k:llano([c[1],c[3],c[4],c[2],c[0]].join(' '))}});mueve()}).catch(e=>{pide=null;throw e}));
const lugar=e=>{const r=caja.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function cerca(x,y,m){let n=-1;m*=m;const f=fi||(cli!==''?i=>CL[i]===+cli:null);for(let i=0;i<N;i++){if(f&&!f(i))continue;const dx=X(P[i*2])-x,dy=Y(P[i*2+1])-y,q=dx*dx+dy*dy;if(q<m){m=q;n=i}}return n}

/* solo el mapa: pellizco del panel táctil (llega como rueda con Ctrl), Safari y dos dedos */
caja.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const[x,y]=lugar(e);trae().catch(()=>{});acerca(Math.exp(-lim(e.deltaY*(e.deltaMode?16:1),-26,26)*.0125),x,y)},{passive:false});
let gs=1;caja.addEventListener('gesturestart',e=>{e.preventDefault();gs=1},{passive:false});caja.addEventListener('gesturechange',e=>{e.preventDefault();if(dos)return;const[x,y]=lugar(e);acerca(e.scale/gs,x,y);gs=e.scale},{passive:false});
let dos=null;const par=e=>{const r=caja.getBoundingClientRect(),[a,c]=e.touches;return{x:(a.clientX+c.clientX)/2-r.left,y:(a.clientY+c.clientY)/2-r.top,r:Math.hypot(a.clientX-c.clientX,a.clientY-c.clientY)}};
caja.addEventListener('touchstart',e=>{if(e.touches.length===2){e.preventDefault();dos=par(e);trae().catch(()=>{})}},{passive:false});
caja.addEventListener('touchmove',e=>{if(!dos||e.touches.length!==2)return;e.preventDefault();const n=par(e),k=lim(T.k*n.r/dos.r,1,KM),r=k/T.k;T=tope({k,x:(n.x-ox)-((dos.x-ox)-T.x)*r,y:(n.y-oy)-((dos.y-oy)-T.y)*r});V={...T};dos=n;mueve()},{passive:false});
caja.addEventListener('touchend',e=>{if(e.touches.length<2&&dos){dos=null;fin2=Date.now()}});let fin2=0;
[bMas,bMenos,bTodo].forEach(z=>z.addEventListener('click',()=>{trae().catch(()=>{});if(z===bTodo){clearTimeout(tb);q.value='';r=[];cli='';fi=null;chips.forEach(c=>c.setAttribute('aria-pressed','false'));cierra();marca(-1);todo()}else acerca(z===bMas?1.9:1/1.9)}));
/* con el mouse: arrastrar cuando está cerca, pasar por encima para ver el nombre y clic para abrir el centro */
let ar=null,mov=false;cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;mov=false;ar={x:e.clientX,y:e.clientY};if(T.k>1){cv.setPointerCapture(e.pointerId);cv.classList.add('lleva')}});
cv.addEventListener('pointermove',e=>{if(ar){const dx=e.clientX-ar.x,dy=e.clientY-ar.y;if(!mov&&Math.hypot(dx,dy)<4)return;mov=true;if(T.k>1){T=tope({k:T.k,x:T.x+dx,y:T.y+dy});V={...T};ar={x:e.clientX,y:e.clientY};mueve()}return}if(e.pointerType!=='mouse'||!L)return;const[x,y]=lugar(e),i=cerca(x,y,14);marca(i);cv.style.cursor=i<0?(T.k>1?'grab':''):'pointer'});
const suelta=()=>{ar=null;cv.classList.remove('lleva')};cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!ar&&!fi)marca(-1)});
cv.addEventListener('pointerenter',()=>trae().catch(()=>{}));
cv.addEventListener('click',e=>{if(mov){mov=false;return}if(Date.now()-fin2<350)return;const[x,y]=lugar(e);trae().then(()=>{const i=cerca(x,y,raton?14:24);if(i<0){marca(-1);return}if(raton||i===sel)location.href='mapa/#p='+L[i].cod;else marca(i)}).catch(()=>{})});
cv.addEventListener('dblclick',e=>{const[x,y]=lugar(e);acerca(2.2,x,y)});
chips.forEach(c=>c.addEventListener('click',()=>{cli=cli===c.dataset.cli?'':c.dataset.cli;chips.forEach(z=>z.setAttribute('aria-pressed',z.dataset.cli===cli));marca(-1);mueve()}));

/* ---------- buscar tu plaza: el mapa vuela a lo que se escribe ---------- */
let r=[],a=-1,tb=0;const cierra=()=>{ul.hidden=true;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant');a=-1};
function lista(){const v=llano(q.value.trim()).split(/\s+/).filter(Boolean);clearTimeout(tb);q.removeAttribute('aria-activedescendant');if(!v.length||!L){r=[];fi=null;marca(-1);if(!v.length)todo();mueve();return cierra()}
 r=L.filter(c=>v.every(z=>c.k.includes(z)));const S=new Set(r.map(c=>c.i)),n0=llano(q.value.trim());fi=S.size?i=>S.has(i):null;tb=setTimeout(()=>S.size&&encuadra([...S]),220);r.sort((x,y)=>(llano(y.n).startsWith(n0)-llano(x.n).startsWith(n0))||x.n.length-y.n.length);const mas=r.length;r=r.slice(0,5);a=-1;
 ul.innerHTML=r.length?r.map((c,i)=>`<li role="option" id="pz${i}" aria-selected="false"><a href="mapa/#p=${ec(c.cod)}" tabindex="-1">${ec(c.n)}<small>${ec(c.l)}</small></a></li>`).join('')+(mas>5?`<li class="nada">${(mas-5).toLocaleString('es-EC')} más. Escribe el cantón para afinar.</li>`:''):'<li class="nada">No hay un centro con ese nombre. Prueba con el cantón.</li>';ul.hidden=false;q.setAttribute('aria-expanded','true');marca(mas===1?r[0].i:-1)}
const senala=n=>{const l=$$('[role=option]',ul);if(!l.length)return;a=(n+l.length)%l.length;l.forEach((x,i)=>x.setAttribute('aria-selected',i===a));q.setAttribute('aria-activedescendant','pz'+a);l[a].scrollIntoView({block:'nearest'});marca(r[a].i);clearTimeout(tb);encuadra([r[a].i],6)};
q.addEventListener('focus',()=>{trae().then(()=>q.value&&lista()).catch(()=>{})});q.addEventListener('input',()=>{trae().then(lista).catch(()=>{})});
q.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(ul.hidden&&q.value)lista();if(ul.hidden)return;e.preventDefault();senala(a+(e.key==='ArrowDown'?1:-1)+(a<0&&e.key==='ArrowUp'?1:0))}else if(e.key==='Escape')cierra()});
$('#busca').addEventListener('submit',e=>{e.preventDefault();const term=q.value.trim();trae().then(()=>{if(q.value.trim()!==term)return;const selected=a;lista();const c=r[selected<0?0:selected];if(c)location.href='mapa/#p='+encodeURIComponent(c.cod);else if(!term)location.href='mapa/';else q.focus()}).catch(()=>location.href='mapa/')});
q.addEventListener('blur',()=>setTimeout(()=>{if(!ul.contains(D.activeElement))cierra()},180));
D.addEventListener('pointerdown',e=>{if(!e.target.closest('#busca'))cierra()});

Promise.all([window.ESTRELLAS||guion('estrellas.js?'+VERS),window.PROVS||guion('mapa/provincias.js?'+VERS)]).then(()=>{lee();caja.classList.add('vivo');mide();new ResizeObserver(mide).observe(caja);if(D.fonts)D.fonts.ready.then(mueve);
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;ve=v;if(v)mueve()},{threshold:.18}).observe(caja);if(q.value||D.activeElement===q)trae().then(lista).catch(()=>{})}).catch(()=>{});
window.__rural={estado:()=>({V:{...V},T:{...T},sel,n:N,nace}),punto:i=>[X(P[i*2]),Y(P[i*2+1])]};
})();
