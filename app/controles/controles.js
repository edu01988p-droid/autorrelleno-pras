/* Prasy · qué toca en cada control. Lo que marcas vive solo en esta pantalla: no se guarda ni se envía. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),{NINOS,EMB,OTROS,CIE}=globalThis.Controles,{PQ_NINO,VAC_NINO,VAC_EMB}=globalThis.Esquema,quieto=D.documentElement.classList.contains('quieto');
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const GR=[['nino','Niños','bebe'],['emb','Embarazo','gestante'],['ado','Adolescente','joven'],['adu','Adulto','hombre'],['may','Adulto mayor','mayor'],['cro','Presión y diabetes','adulto']];
let g='nino',i=6,hechas=new Set();
const libre=k=>!globalThis.PrasyPlan||PrasyPlan.tema('controles',k);   // en la extensión no hay candado
const lista=()=>g==='nino'?NINOS:g==='emb'?EMB:OTROS[g];
/* vacunas y paquete del MSP que corresponden a esa edad */
const limpia=t=>{const x=t.replace(' · ',': ').replace(/ \((primeras 24 h; si no, )/,' (primeras 24 horas; si no, ');return x.charAt(0).toUpperCase()+x.slice(1)};
function arma(x){const s=[];
 if(g==='nino'){const v=VAC_NINO.find(y=>y.m===x.m),vac=v?v.v.map(limpia):[],antes=[...VAC_NINO].reverse().find(y=>y.m<x.m);if(antes)vac.push(`Mira el carné: que tenga las de ${antes.e.toLowerCase()==='recién nacido'?'recién nacido':'los '+antes.e}`);if(x.m===72)vac.push('A los 9 años: VPH, dosis única');
  const p=PQ_NINO.find(y=>y.m===x.m),pide=[...(x.pide||[]),...(p?p.l.filter(t=>!/^Control|^\d.*vacuna|^Vacuna|Consejer|^Primer control|^Apego|^Lactancia|refuerzo|dosis/i.test(t)):[])];
  s.push(['Vacunas','vac',vac],['Mide y revisa','',x.mira],['Pide o entrega','',pide],['Ya debería hacer','hit',x.hitos],['Habla con la familia','',x.habla])}
 else if(g==='emb'){const S=x.s,vac=S?VAC_EMB.filter(y=>S[1]>=y.desde&&(!y.hasta||S[0]<=y.hasta)).map(y=>`${y.t}: ${y.d.charAt(0).toLowerCase()+y.d.slice(1)}`):['Las que le falten de su esquema'];
  s.push(['Mide y revisa','',x.mira],['Vacunas','vac',vac],['Pide o revisa','',x.pide],['Entrega','',x.da],['Habla con ella','',x.habla])}
 else s.push(['Mide y revisa','',x.mira],['Vacunas','vac',x.vac],['Pide','',x.pide],['Habla con la persona','',x.habla]);
 return s.filter(y=>y[2]&&y[2].length)}
function pinta(entra){const L=lista();i=Math.min(i,L.length-1);const x=L[i];
 $('#grupos').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));
 const r=$('#riel');r.hidden=L.length<2;r.replaceChildren(...L.map((y,k)=>{const b=el('button',0,y.c);b.type='button';b.setAttribute('aria-pressed',k===i);b.onclick=()=>{i=k;hechas.clear();pinta(true)};return b}));
 const a=r.querySelector('[aria-pressed=true]');if(a)r.scrollTo({left:a.offsetLeft-r.offsetWidth/2+a.offsetWidth/2,behavior:entra&&!quieto?'smooth':'auto'});
 $('#porFecha').hidden=g!=='nino';$('#porSem').hidden=g!=='emb';
 $('#titulo').textContent=x.t;globalThis.Explora?.(g==='nino'?x:null);$('#prox').textContent=x.prox;
 const f=$('#fam');f.src='../../probar/img/'+(g==='nino'?x.m<24?'bebe':i%2?'nina':'nino':GR.find(y=>y[0]===g)[2])+'.webp';
 const c=$('#listas');c.className='listas'+(entra?' cambia':'');c.replaceChildren(...arma(x).map(([t,cl,l],n)=>{const s=el('section','caja '+cl),u=el('ul');s.append(el('h3',0,t),u);l.forEach((z,k)=>{const[tx,ir]=z.split('|'),id=n+'.'+k,li=el('li'),w=el('label'),q=el('input');q.type='checkbox';q.onchange=()=>{q.checked?hechas.add(id):hechas.delete(id);cuenta()};w.append(q,el('span',0,tx));li.append(w);if(ir){const e=el('a','abre',ir.includes('crecer')?'Curva':'Calcular');e.href=ir;e.setAttribute('aria-label',(ir.includes('crecer')?'Abrir la curva: ':'Calcular: ')+tx);li.append(e)}u.append(li)});return s}));
 const h=$('#cies');h.replaceChildren(...x.cie.map(k=>{const b=el('button');b.type='button';b.append(el('b',0,k),el('span',0,CIE[k]));b.setAttribute('aria-label','Copiar '+k+', '+CIE[k]);b.onclick=async()=>{const s=b.lastChild;try{await navigator.clipboard.writeText(k);s.textContent='Copiado'}catch{s.textContent='No se pudo copiar'}setTimeout(()=>s.textContent=CIE[k],1500)};return b}));
 $('#notaC').textContent=x.nota||'';const gu=$('#guia');gu.hidden=!x.guia&&g!=='emb';gu.href=x.guia||'../../guias/#prenatal';cuenta();
 try{history.replaceState(null,'','#'+g+(L.length>1?'-'+i:''))}catch{}}
function cuenta(){const T=$('#listas').querySelectorAll('input').length,n=T-hechas.size,e=$('#van');e.textContent=n===T?`${T} cosas por revisar`:n?`Te ${n===1?'falta 1':'faltan '+n}`:'Todo revisado';e.classList.toggle('ok',!n);$('#barra').style.transform=`scaleX(${T?hechas.size/T:0})`}
$('#grupos').append(...GR.map(([k,t,f])=>{const b=el('button'),m=el('img');b.type='button';b.dataset.g=k;m.src=`../../probar/img/${f}.webp`;m.alt='';m.width=m.height=200;b.append(m,el('span',0,t));b.onclick=()=>{if(g===k)return;if(!libre(k))return PrasyPlan.abre('controles');g=k;i=k==='nino'?6:0;hechas.clear();pinta(true);b.scrollIntoView({inline:'center',block:'nearest',behavior:quieto?'auto':'smooth'})};return b}));
/* con la fecha de nacimiento o las semanas, elige el control solo */
$('#fn').max=new Date().toLocaleDateString('en-CA');
$('#fn').onchange=e=>{const m=/^(\d+)-(\d+)-(\d+)$/.exec(e.target.value),av=$('#aviso');av.textContent='';if(!m)return;const a=new Date(+m[1],m[2]-1,+m[3]),h=new Date();let n=(h.getFullYear()-a.getFullYear())*12+h.getMonth()-a.getMonth()-(h.getDate()<a.getDate()?1:0);if(a>h){av.textContent='Esa fecha está en el futuro.';return}
 if(n>=120&&!libre('adu'))return PrasyPlan.abre('controles');
 if(n>=240){g=n>=780?'may':'adu';i=0;av.textContent=`Tiene ${Math.floor(n/12)} años: te muestro el control del ${n>=780?'adulto mayor':'adulto'}.`}else if(n>=120){g='ado';i=0;av.textContent=`Tiene ${Math.floor(n/12)} años: te muestro el control del adolescente.`}
 else{g='nino';i=NINOS.reduce((k,x,j)=>x.m<=n?j:k,0);const x=NINOS[i],q=n<1?Math.round((h-a)/864e5)+' días':n<24?n+(n===1?' mes':' meses'):Math.floor(n/12)+' años'+(n%12?` y ${n%12} ${n%12===1?'mes':'meses'}`:'');av.textContent=`Tiene ${q.replace(/^1 días/,'1 día')}. Te muestro el ${x.t.charAt(0).toLowerCase()+x.t.slice(1)}.`}
 hechas.clear();pinta(true)};
$('#sg').oninput=e=>{const n=parseInt(e.target.value,10),av=$('#aviso');av.textContent='';if(!(n>=1))return;if(n>42){av.textContent='Revisa las semanas: hasta 42.';return}const k=EMB.findIndex(x=>x.s&&n<=x.s[1]);if(k>=0&&k!==i){i=k;hechas.clear();pinta(true)}};
$('#limpia').onclick=()=>{hechas.clear();pinta()};
const m=/^#(nino|emb|ado|adu|may|cro)(?:-(\d+))?$/.exec(location.hash);if(m){if(libre(m[1])){g=m[1];i=+(m[2]||0)}else PrasyPlan.abre('controles')}
pinta();globalThis.PrasyPlan?.marca('controles',$('#grupos').children,b=>b.dataset.g);
if('serviceWorker'in navigator)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
