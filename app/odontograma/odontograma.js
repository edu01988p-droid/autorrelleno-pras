/* Prasy · odontograma con los símbolos del formulario 033 del MSP. No guarda nada: vive mientras la página está abierta. */
(()=>{'use strict';
const D=document,$=s=>D.querySelector(s),PL=PrasyPlan,el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* id, nombre, color, qué toca (c cara, d diente), cuenta (C, P, O), ayuda */
const H=[['car','Caries','r','c','C','Toca la cara del diente con caries.'],['obt','Obturación','a','c','O','Toca la cara que ya está obturada.'],
['ses','Necesita sellante','r','d','','Solo en dientes definitivos.'],['sel','Tiene sellante','a','d','','Solo en dientes definitivos.'],
['ext','Extracción indicada','r','d','X','X roja sobre el diente.'],['per','Perdido por caries','a','d','P','X azul sobre el diente.'],['otr','Perdido por otra causa','a','d','','X azul dentro de un círculo.'],
['enr','Necesita endodoncia','r','d','C','Triángulo rojo. En el CPO-D cuenta como cariado.'],['enh','Tiene endodoncia','a','d','O','Triángulo azul. En el CPO-D cuenta como obturado.'],['cor','Corona','a','d','O','En el CPO-D cuenta como obturado.'],['bor','Borrar','','d','','Limpia el diente.']];
const HE=Object.fromEntries(H.map(h=>[h[0],h])),F=[['18','17','16','15','14','13','12','11'],['21','22','23','24','25','26','27','28'],['55','54','53','52','51'],['61','62','63','64','65'],['85','84','83','82','81'],['71','72','73','74','75'],['48','47','46','45','44','43','42','41'],['31','32','33','34','35','36','37','38']];
const NO={1:'incisivo central',2:'incisivo lateral',3:'canino',4:'primer premolar',5:'segundo premolar',6:'primer molar',7:'segundo molar',8:'tercer molar'},NT={1:'incisivo central',2:'incisivo lateral',3:'canino',4:'primer molar',5:'segundo molar'};
const tem=d=>d[0]>'4',arr=d=>'1256'.includes(d[0]),der=d=>'1458'.includes(d[0]),nom=d=>`${d}, ${tem(d)?NT[d[1]]+' temporal':NO[d[1]]}, ${arr(d)?'arriba':'abajo'} a la ${der(d)?'derecha':'izquierda'}`;
/* caras: v vestibular, l lingual o palatina, m mesial, d distal, o oclusal o borde */
const CAR={v:'vestibular',l:'lingual',m:'mesial',d:'distal',o:'oclusal'},caras=d=>{const a=arr(d),r=der(d),fr=d[1]<'4';return{t:a?'v':'l',b:a?'l':'v',i:r?'d':'m',e:r?'m':'d',o:'o',n:x=>x==='o'&&fr?'incisal':x==='l'&&a?'palatina':CAR[x]}};
let S={},h='car',hist=[];
/* silueta: raíces según el diente */
function silueta(d){const n=+d[1],t=tem(d),mol=t?n>3:n>5,pre=!t&&(n===4||n===5),w=mol?17:pre?12:n===3?12:n===1&&arr(d)?14:n===2&&arr(d)?11:arr(d)?12:9,al=t?.82:1,c=24,y=48,R=(x0,x1,p)=>`L${x1} ${y-14}C${x1} ${y-24} ${p+2} ${y-38*al} ${p} ${y-42*al}C${p-2} ${y-38*al} ${x0} ${y-24} ${x0} ${y-14}`;
 const L=c-w,X=c+w;let raiz;if(mol)raiz=arr(d)?R(L+1,L+10,L+3)+R(c-5,c+5,c)+R(X-10,X-1,X-3):R(L+1,c-2,L+4)+R(c+2,X-1,X-4);else raiz=R(L+2,X-2,c+(der(d)?-1.5:1.5));
 let g='';raiz.split('L').filter(Boolean).forEach(q=>g+=`<path class="rz" d="M${q.replace(/^(\S+) (\S+)/,'$1 $2')}Z"/>`);const bo=mol?`Q${L+1} ${y+4} ${L+5} ${y+3}Q${c} ${y-1} ${X-5} ${y+3}Q${X-1} ${y+4} ${X} ${y-5}`:n===3||pre?`Q${L+2} ${y+1} ${c} ${y+6}Q${X-2} ${y+1} ${X} ${y-5}`:`Q${L} ${y+4} ${L+3} ${y+4}H${X-3}Q${X} ${y+4} ${X} ${y-5}`;
 return g+`<path class="co" d="M${L+2} ${y-15}Q${L-1} ${y-9} ${L} ${y-5}${bo}Q${X+1} ${y-9} ${X-2} ${y-15}Q${c} ${y-19} ${L+2} ${y-15}Z"/>`}
function caja(d){const c=caras(d);if(tem(d))return[['t',c.t,'M10.600 10.600A19 19 0 0 1 37.400 10.600L30.400 17.600A9 9 0 0 0 17.600 17.600Z'],['e',c.e,'M37.400 10.600A19 19 0 0 1 37.400 37.400L30.400 30.400A9 9 0 0 0 30.400 17.600Z'],['b',c.b,'M37.400 37.400A19 19 0 0 1 10.600 37.400L17.600 30.400A9 9 0 0 0 30.400 30.400Z'],['i',c.i,'M10.600 37.400A19 19 0 0 1 10.600 10.600L17.600 17.600A9 9 0 0 0 17.600 30.400Z'],['o',c.o,'M24 15a9 9 0 1 0 .01 0Z']];
 return[['t',c.t,'M5 5H43L32 16H16Z'],['e',c.e,'M43 5V43L32 32V16Z'],['b',c.b,'M43 43H5L16 32H32Z'],['i',c.i,'M5 43V5L16 16V32Z'],['o',c.o,'M16 16H32V32H16Z']]}
const pz={};
function diente(d){const g=el('div','di'+(tem(d)?' te':'')+(arr(d)?'':' ab')),c=caras(d),nu=el('button','nu',d);nu.type='button';nu.setAttribute('aria-label',nom(d));nu.onclick=()=>HE[h][3]==='c'?grande(d):aplica(d,null);
 const s=`<svg class="si" viewBox="0 0 48 56" aria-hidden="true"><g${arr(d)?'':' transform="translate(0 56) scale(1 -1)"'}>${silueta(d)}</g></svg>`,k=`<svg class="ca" viewBox="0 0 48 48" role="group" aria-label="Caras del ${d}">${caja(d).map(([,x,p])=>`<path class="f" data-k="${x}" d="${p}" role="button" tabindex="-1" aria-label="${d} ${c.n(x)}"/>`).join('')}<g class="mk"></g></svg>`;
 const w=el('div','cu');w.innerHTML=arr(d)?s+k:k+s;arr(d)?g.append(nu,w):g.append(w,nu);w.onclick=e=>{if(HE[h][3]==='c'&&innerWidth<=700)return grande(d);const f=e.target.closest('.f');aplica(d,f?.dataset.k||null)};pz[d]=g;return g}
F.forEach((q,i)=>{const r=el('div','cd c'+i);q.forEach(d=>r.append(diente(d)));$('#boca').append(r)});
function aplica(d,k){const T=HE[h],x=S[d]||{c:{},m:{}};if(T[3]==='c'&&!k){di(`${nom(d)}. Toca una de sus caras para marcar ${T[1].toLowerCase()}.`);return}if((h==='ses'||h==='sel')&&tem(d)){di('El sellante se registra solo en dientes definitivos.');return}
 hist.push(JSON.stringify(S));if(hist.length>60)hist.shift();const n=JSON.parse(JSON.stringify(x));
 if(h==='bor'){if(k&&n.c[k])delete n.c[k];else{n.c={};n.m={}}}else if(T[3]==='c'){for(const q of['per','otr'])delete n.m[q];n.c[k]===h?delete n.c[k]:n.c[k]=h}
 else{const on=!n.m[h];if(h==='per'||h==='otr'){n.c={};n.m={}}else{delete n.m.per;delete n.m.otr;if(h==='ses'||h==='sel'){delete n.m.ses;delete n.m.sel}if(h==='enr'||h==='enh'){delete n.m.enr;delete n.m.enh}}on?n.m[h]=1:delete n.m[h]}
 if(Object.keys(n.c).length||Object.keys(n.m).length)S[d]=n;else delete S[d];di(`${nom(d)}: ${dice(d)||'sin marcas'}.`);pinta(d)}
/* el diente en grande: para el dedo y para el teclado */
function grande(d){const z=$('#gr'),c=caras(d),s=$('#grs');$('#grt').textContent=nom(d);$('#grq').textContent=`Toca las caras con ${HE[h][1].toLowerCase()}.`;const L=caja(d);s.innerHTML=L.map(([,x,p])=>`<path class="f" data-k="${x}" data-v="${S[d]?.c[x]||''}" d="${p}"/>`).join('');const pon=k=>{aplica(d,k);s.querySelectorAll('.f').forEach(f=>f.dataset.v=S[d]?.c[f.dataset.k]||'');$('#grb').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',!!S[d]?.c[b.dataset.k]))};s.onclick=e=>{const f=e.target.closest('.f');if(f)pon(f.dataset.k)};$('#grb').replaceChildren(...L.map(([,x])=>{const b=el('button','',c.n(x)[0].toUpperCase()+c.n(x).slice(1));b.type='button';b.dataset.k=x;b.setAttribute('aria-pressed',!!S[d]?.c[x]);b.onclick=()=>pon(x);return b}));z.showModal()}
const di=t=>$('#di').textContent=t;
const dice=d=>{const x=S[d];if(!x)return'';const c=caras(d),P=[];for(const q of['car','obt']){const L=Object.keys(x.c).filter(k=>x.c[k]===q);if(L.length)P.push(`${HE[q][1].toLowerCase()} ${L.map(c.n).join(', ')}`)}for(const m in x.m)P.push(HE[m][1].toLowerCase());return P.join('; ')};
const cuenta=d=>{const x=S[d];if(!x)return'';const c=Object.values(x.c);if(x.m.per)return'P';if(x.m.otr)return'';if(x.m.ext)return tem(d)?'P':'C';if(c.includes('car')||x.m.enr)return'C';if(c.includes('obt')||x.m.enh||x.m.cor)return'O';return''};
const MK={ses:'<path class="r" d="M24 12v24M13.600 18l20.800 12M34.400 18 13.600 30"/>',sel:'<path class="a" d="M24 12v24M13.600 18l20.800 12M34.400 18 13.600 30"/>',ext:'<path class="r" d="M5 5 43 43M43 5 5 43"/>',per:'<path class="a" d="M5 5 43 43M43 5 5 43"/>',otr:'<circle class="a" cx="24" cy="24" r="20"/><path class="a" d="m14 14 20 20M34 14 14 34"/>',enr:'<path class="r" d="M24 9 39 36H9Z"/>',enh:'<path class="a" d="M24 9 39 36H9Z"/>',cor:'<circle class="a" cx="24" cy="24" r="20"/>'};
function pinta(d){const x=S[d],g=pz[d];g.querySelectorAll('.f').forEach(f=>f.dataset.v=x?.c[f.dataset.k]||'');g.querySelector('.mk').innerHTML=x?Object.keys(x.m).map(m=>MK[m]).join(''):'';g.dataset.e=x?.m.per||x?.m.otr?'no':cuenta(d);g.querySelector('.nu').setAttribute('aria-label',nom(d)+(x?': '+dice(d):''));indices()}
function suma(t){const r={C:0,P:0,O:0};for(const d in S)if(tem(d)===t){const q=cuenta(d);if(q)r[q]++}r.t=r.C+r.P+r.O;return r}
const nivel=t=>t<=1.1?'Muy bajo':t<=2.6?'Bajo':t<=4.4?'Moderado':t<=6.5?'Alto':'Muy alto';
function indices(){for(const[t,i,l]of[[false,'#cpo',['Cariados','Perdidos','Obturados']],[true,'#ceo',['Cariados','Extracción indicada o perdidos','Obturados']]]){const r=suma(t),z=$(i);z.querySelector('strong').textContent=r.t;z.querySelector('em').textContent=r.t?nivel(r.t):'Sin marcas';z.querySelector('ul').replaceChildren(...['C','P','O'].map((k,j)=>{const x=el('li');x.append(el('b','',r[k]),l[j]);return x}))}
 const L=Object.keys(S).sort(),u=$('#lista');u.replaceChildren(...L.map(d=>{const l=el('li');l.append(el('b','',d),el('span','',dice(d)));return l}));$('#vacio').hidden=!!L.length;$('#des').disabled=!hist.length;$('#nue').disabled=!L.length}
/* herramientas */
const IC={car:'<path class="fr" d="M5 5H43L32 16H16Z"/><path d="M5 5H43V43H5ZM16 16H32V32H16Z"/>',obt:'<path class="fa" d="M16 16H32V32H16Z"/><path d="M5 5H43V43H5ZM16 16H32V32H16Z"/>',bor:'<path d="m10 30 18-18 12 12-16 16h-8zM20 20l12 12"/>'};
const tool=()=>{$('#tool').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===h));di(HE[h][5]);$('#boca').dataset.h=HE[h][3]};
H.forEach(([i,n])=>{const b=el('button');b.type='button';b.dataset.h=i;b.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[i]||MK[i]}</svg>`;b.append(n);b.onclick=()=>{h=i;tool()};$('#tool').append(b)});
$('#den').onchange=e=>{$('#boca').dataset.v=e.target.value};$('#boca').dataset.v='t';
const rehace=()=>{Object.keys(pz).forEach(d=>{const x=S[d],g=pz[d];if(x||g.dataset.e||g.querySelector('.mk').innerHTML||g.querySelector('.f:not([data-v=""])'))pinta(d)});indices()};
$('#des').onclick=()=>{if(hist.length){S=JSON.parse(hist.pop());rehace();di('Se deshizo la última marca.')}};$('#nue').onclick=()=>{hist.push(JSON.stringify(S));S={};rehace();di('Odontograma vacío. Con «Deshacer» lo recuperas.')};
const texto=()=>{const a=suma(false),b=suma(true),L=Object.keys(S).sort();return[`CPO-D: ${a.t} (C ${a.C}, P ${a.P}, O ${a.O})`,...(b.t?[`ceo-d: ${b.t} (c ${b.C}, e ${b.P}, o ${b.O})`]:[]),...L.map(d=>`${d}: ${dice(d)}`)].join('\n')};
$('#cop').onclick=async()=>{if(!PL.activo())return PL.abre('odontograma');try{await navigator.clipboard.writeText(texto());di('Resumen copiado.')}catch{di('No se pudo copiar. Selecciona la lista y cópiala.')}};$('#imp').onclick=()=>PL.activo()?print():PL.abre('odontograma');
addEventListener('beforeunload',e=>{if(Object.keys(S).length)e.preventDefault()});
$('#gr .cerrar').onclick=$('#grl').onclick=()=>$('#gr').close();$('#gr').onclick=e=>{if(e.target===$('#gr'))$('#gr').close()};
tool();indices();
})();
