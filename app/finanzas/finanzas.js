/* Prasy · tu dinero en la rural: sueldo neto, los 12 meses, gastos y ahorro. Todo queda en este aparato */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),PL=PrasyPlan,K='prasyFin',mueve=D.documentElement.classList.contains('mueve')&&!D.documentElement.classList.contains('quieto');
const APO=.1145,SBU=500,M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const G=[['casa','Arriendo'],['comida','Comida'],['viaje','Pasajes y gasolina'],['luz','Luz, agua e internet'],['deuda','Deudas'],['familia','Lo que envías a tu familia'],['otros','Otros']];
let E={rmu:986,reg:'s',dec:'mes',ini:0,ley:true,g:{},tengo:0,pago:0,vac:0};try{E={...E,...JSON.parse(localStorage.getItem(K)||'{}')}}catch{}if(!E.g||typeof E.g!=='object')E.g={};
const el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},r2=x=>Math.round(x*100)/100,$$=x=>(x<0?'−':'')+'$'+Math.abs(r2(x)).toLocaleString('es-EC',{minimumFractionDigits:Math.abs(x)%1>.004?2:0,maximumFractionDigits:2}),num=v=>{const s=String(v).replace(/[^\d.,]/g,'').replace(',','.');return Math.min(20000,Math.max(0,parseFloat(s)||0))};
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(E))}catch{}};
/* los 12 meses. El décimo tercero cuenta lo ganado de diciembre a noviembre; el cuarto, los meses de tu región */
function anio(){const ap=E.ley?1-APO:1,neto=E.rmu*(1-APO),R=[];let a13=0,a14=0,cer=0;const c14=E.reg==='c'?3:7,i14=E.reg==='c'?2:7;
 for(let k=0;k<12;k++){const m=(E.ini+k)%12,x={m,k,sueldo:neto,d13:0,d14:0,nota:[]};
  if(E.dec==='mes'){x.d13=E.rmu/12*ap;x.d14=SBU/12*ap}else{if(m===i14){cer=a14;a14=0}
   if(m===11&&a13){x.d13=a13*ap;a13=0;x.nota.push('Llega el décimo tercero, hasta el 20. Cuenta lo ganado hasta noviembre.')}if(m===c14&&cer){x.d14=cer*ap;cer=0;x.nota.push('Llega el décimo cuarto, hasta el 15. Cuenta tus meses hasta '+(i14===2?'febrero.':'julio.'))}
   a13+=E.rmu/12;a14+=SBU/12;if(k===11){x.d13+=a13*ap;x.d14+=(a14+cer)*ap;if(a13+a14>1)x.nota.push('Al salir te liquidan la parte que falta de los décimos.')}}
  if(k===0)x.nota.push('El primer pago puede demorar: lleva dinero para ese tiempo.');if(k===10)x.nota.push('Cumples once meses: ya puedes tomar vacaciones.');
  x.entra=x.sueldo+x.d13+x.d14;R.push(x)}return R}
const gasto=()=>G.reduce((s,[k])=>s+(+E.g[k]||0),0);let sel=0;
function plan(R){const g=gasto();let q=E.tengo;const deb=[];R.forEach((x,k)=>{if(k<E.pago)deb.push(x.entra);let e=k<E.pago?0:x.entra;if(k===E.pago)e+=deb.reduce((a,b)=>a+b,0);x.recibe=e;q+=e-g;x.saldo=q});return R}
/* gráfico: columnas de lo que entra; la línea es lo que te queda guardado */
function dibuja(){const pre=PL.activo(),R=plan(anio()),g=gasto(),W=900,H=360,x0=14,an=(W-28)/12,base=292,mx=Math.max(...R.map(x=>pre?x.recibe:x.entra),g,1)*1.120,y=v=>base-v/mx*236;let h=`<defs><linearGradient id="oro" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFD368"/><stop offset="1" stop-color="#FFC53D"/></linearGradient></defs>`;
 R.forEach((x,k)=>{const X=x0+k*an+an*.14,w=an*.72,t=pre?x.recibe:x.entra,dz=(pre&&k<E.pago)?0:x.d13+x.d14,s=t-dz,yt=y(t),yz=y(s);h+=`<g class="co" data-k="${k}" style="--k:${k}"${k===sel?' data-s="1"':''}><rect class="fo" x="${x0+k*an+2}" y="18" width="${an-4}" height="${H-30}" rx="16"/><g class="ba"${t<1?' hidden visibility="hidden"':''}><path d="M${X} ${base}V${y(s)+ (dz>1?0:12)}${dz>1?`H${X+w}`:`q0 -12 12 -12H${X+w-12}q12 0 12 12`}V${base}z" fill="#5BB6EC"/>${dz>1?`<path d="M${X} ${yz-3}V${yt+Math.min(12,(yz-yt)/2)}q0 ${-Math.min(12,(yz-yt)/2)} ${Math.min(12,(yz-yt)/2)} ${-Math.min(12,(yz-yt)/2)}H${X+w-Math.min(12,(yz-yt)/2)}q${Math.min(12,(yz-yt)/2)} 0 ${Math.min(12,(yz-yt)/2)} ${Math.min(12,(yz-yt)/2)}V${yz-3}z" fill="url(#oro)"/>`:''}</g><text x="${x0+k*an+an/2}" y="${base+30}" text-anchor="middle">${M[x.m].slice(0,3)}</text></g>`});
 if(pre&&g>0)h+=`<path d="M${x0} ${y(g)}H${W-x0}" stroke="#FF8A75" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>`;$('#gra').innerHTML=h;setTimeout(()=>$('#gra').classList.add('ya'),1100);$('#leG').hidden=!(pre&&g>0);
 const x=R[sel],z=$('#mes');z.replaceChildren(el('h3','',M[x.m][0].toUpperCase()+M[x.m].slice(1)));const u=el('dl');const f=(a,b,c)=>{const d=el('div',c||'');d.append(el('dt','',a),el('dd','',b));u.append(d)};f('Sueldo, ya con el IESS',$$(x.sueldo));if(x.d13>0)f('Décimo tercero',$$(x.d13),'or');if(x.d14>0)f('Décimo cuarto',$$(x.d14),'or');f('Entra',$$(pre?x.recibe:x.entra),'to');if(pre&&g>0){f('Sale',$$(g));f(x.saldo<0?'Te falta':'Te queda guardado',$$(Math.abs(x.saldo)),x.saldo<0?'ro':'to')}z.append(u);if(pre&&sel<E.pago)x.nota.unshift('Este mes todavía no cobras. Se te suma cuando llega el primer pago.');x.nota.forEach(t=>z.append(el('p','',t)));
 $('#neto').textContent=$$(E.rmu*(1-APO));$('#dapo').textContent=$$(E.rmu*APO);$('#total').textContent=$$(R.reduce((s,x)=>s+x.entra,0));
 /* resumen del ahorro */
 if(pre){const fin=R[11].saldo,min=Math.min(...R.map(x=>x.saldo)),km=R.findIndex(x=>x.saldo===min),s=$('#res');s.className='re '+(min<0?'mal':fin>0&&g>0?'bien':'');s.textContent=!g?'Escribe tus gastos y mira cuánto te queda.':min<0?`En ${M[R[km].m]} te faltarían ${$$(-min)}. Lleva ese dinero al empezar o baja algún gasto.`:`Al terminar tu año tendrías ${$$(fin)}. Tu mes más justo es ${M[R[km].m]}, con ${$$(min)}.`;$('#gt').textContent=$$(g)}
 const v=Math.min(30,E.vac),val=E.rmu/30*(30-v);$('#vq').textContent=v===30?'Tomaste todas tus vacaciones.':`Te quedan ${30-v} ${30-v===1?'día':'días'}. Si sales sin tomarlos, se liquidan: cerca de ${$$(val)}.`;$('#vac').style.setProperty('--v',v/30)}
$('#gra').onclick=e=>{const c=e.target.closest('.co');if(c){sel=+c.dataset.k;dibuja()}};$('#ma').onclick=()=>{sel=(sel+11)%12;dibuja()};$('#ms').onclick=()=>{sel=(sel+1)%12;dibuja()};
/* controles */
const marca=()=>{D.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',String(E[b.dataset.c])===b.dataset.v));if(D.activeElement!==$('#rmu'))$('#rmu').value=String(E.rmu).replace('.',',')};
D.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c,v=b.dataset.v;E[c]=c==='rmu'||c==='ini'?+v:v;if(c==='ini')sel=0;guarda();marca();dibuja()});
$('#rmu').oninput=()=>{E.rmu=num($('#rmu').value);guarda();marca();dibuja()};$('#ley').checked=E.ley;$('#ley').onchange=()=>{E.ley=$('#ley').checked;guarda();dibuja()};
$('#gas').append(...G.map(([k,n])=>{const l=el('label','campo'),i=el('input');i.inputMode='decimal';i.placeholder='0';i.value=E.g[k]||'';i.oninput=()=>{E.g[k]=num(i.value);guarda();dibuja()};l.append(el('span','',n),i);return l}));
$('#ten').value=E.tengo||'';$('#ten').oninput=()=>{E.tengo=num($('#ten').value);guarda();dibuja()};$('#pag').value=E.pago;$('#pag').onchange=()=>{E.pago=+$('#pag').value;guarda();dibuja()};
$('#vac').value=E.vac;$('#vac').oninput=()=>{E.vac=+$('#vac').value;guarda();dibuja()};
$('#imp').onclick=()=>print();$('#bor').onclick=()=>{E.g={};E.tengo=0;E.pago=0;guarda();$('#gas').querySelectorAll('input').forEach(i=>i.value='');$('#ten').value='';$('#pag').value=0;dibuja()};
const cand=()=>{const a=PL.activo();$('#pre').hidden=!a;$('#mu').replaceChildren(...(a?[]:[PL.muro('finanzas')]));dibuja()};let ac=PL.activo();PL.alCambiar(()=>{if(ac!==PL.activo()){ac=PL.activo();cand()}});marca();cand();
})();
