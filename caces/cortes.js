/* Prasy · muela, piel y arcada con cortes en 3D propios. Mismo formato que antes: primero se ve lo sano y encima aparece la lesión.
   Se hacen con web_nueva_fuentes/ilustra/cortes_todos.sh y saca5.py. */
(()=>{
const {R,K,i,svg,tx,tr,ap,ln,p,g,ci,pon}=DIBUJOS,AQUI=(d=>d?new URL('./lam/',d.src).href:'lam/')(globalThis.document?.currentScript);
const HAY=new Set('c1 c2 c3 c3+pulpitis raiz+interprox mancha interprox obt obt+base sellante pulpotomia absceso necrosis necrosis+absceso+fistula pulpitis endo gingivitis perio perio+furca poste+corona abfraccion'.split(' ')),PIEL=new Set(['erisipela','celulitis','sarna','u1','id']);
const antes={diente:R.diente,piel:R.piel,arcada:R.arcada};let N=0;
const im=(k,x,y,w,h,o='')=>`<image href="${AQUI}c_${k.replaceAll('+','_')}.webp?v=2" x="${x}" y="${y}" width="${w}" height="${h}" ${o}/>`;
const apar=(s,k)=>`<g class="ap" style="${i(k)}">${s}</g>`;
/* muela por dentro */
R.diente=({x='',r})=>{if(x==='necrosis+absceso')x='absceso';const T=x.split('+').filter(Boolean),SOB=['frio','fractura','fisura'],b=T.filter(t=>!SOB.includes(t)),igual=[...HAY].find(h=>h.split('+').length===b.length&&b.every(t=>h.split('+').includes(t)));
 if(b.length&&!igual)return antes.diente({x,r});const X=new Set(T);
 const P={esmalte:[72,46],dentina:[72,82],pulpa:[115,76],encia:[34,108],hueso:X.has('perio')?[192,166]:[30,176],cemento:[73,140],ligamento:[163,156],conducto:[91,160],apice:[88,212],surco:[115,36],furca:X.has('furca')?[115,164]:[115,146],caries:X.has('interprox')?[164,75]:[115,40],bolsa:[172,126],sarro:[173,98],absceso:[88,212],cuello:[163,100],munon:[115,64],mta:[115,90],poste:[91,120],corona:[72,40]};
 let h=im('muela_sana',0,0,230,240)+(b.length?apar(im('muela_'+igual,0,0,230,240),1.4):'');
 const borde=X.has('obt')?'M99 30Q115 26 131 30L126 50Q115 54 104 50Z':X.has('mancha')?'M104 32Q115 27 126 32L121 40Q115 43 109 40Z':X.has('sellante')?'M92 32C100 26 106 32 115 32C124 32 130 26 138 32C130 42 124 40 115 41C106 40 100 42 92 32Z':'';
 if(borde)h+=ap(p(borde,X.has('mancha')?'#fff':'none',`stroke="${K.mar}" stroke-width="2.2" stroke-linejoin="round"`),.6);
 if(X.has('fractura'))h+=ap(tr('M60 74L84 62L98 76L118 60L140 74L172 56',{s:K.mal,w:4}),1);
 if(X.has('fisura'))h+=ap(tr('M120 34L114 60L122 84L115 112L118 134',{s:K.mal,w:3.4}),1);
 if(X.has('frio'))h+=ap(`<rect x="10" y="26" width="42" height="14" rx="7" fill="#BFE3F5" stroke="#4A9CC7" stroke-width="2"/>`);
 return svg(242,h+pon(P,r))};
/* capas de la piel */
R.piel=({x='',r})=>{const AG={im:[90,86,180,150],sc:[45,100,134,118],iv:[25,184,98,152,6],id:[13,112,42,74,6]};if(x&&!PIEL.has(x)&&!AG[x])return antes.piel({x,r});
 const P={epidermis:[190,42],dermis:[196,80],grasa:[196,136],musculo:[196,186],hueso:[60,212],lesion:x==='id'?[117,30]:x==='sarna'?[96,45]:[104,48],fondo:[104,120],aguja:[70,70],bulto:[70,70]};
 const ag=([a,X,Y,L,t])=>{const q=a*Math.PI/180,dx=Math.cos(q),dy=Math.sin(q),bx=X-dx*L,by=Y-dy*L,n=v=>v.toFixed(1),l=d=>`M${n(bx-dx*d)} ${n(by-dy*d)}`;
  return`<g class="mv" style="${i(3)};--dx:${(-dx*34).toFixed(0)}px;--dy:${(-dy*34).toFixed(0)}px;--t:1.4s">${ln(`M${n(bx)} ${n(by)}L${X} ${Y}`,'#4E5D68',3.6)+ln(`M${n(bx)} ${n(by)}L${n(X-1)} ${Y}`,'#D3DEE6',1.4)}${ln(l(38)+`L${n(bx)} ${n(by)}`,'#7E9DB2',16,'stroke-linecap="butt"')+ln(l(37)+`L${n(bx-dx*2)} ${n(by-dy*2)}`,'#DCEAF3',12,'stroke-linecap="butt"')+ln(l(30)+`L${n(bx-dx*5)} ${n(by-dy*5)}`,'#7FC0EA',7,'stroke-linecap="butt"')}</g>`+ap(ci(X,Y,t||9,K.mar,'class="par"'),9)};
 return svg(226,im('piel_sana',0,-26,230,250)+(PIEL.has(x)?apar(im('piel_'+x,0,-26,230,250),x==='id'?8:1.4):'')+(AG[x]?ag(AG[x]):'')+pon(P,r)).replace('viewBox="0 0 360 226"',AG[x]&&x!=='id'?'viewBox="0 -26 360 252"':'viewBox="0 0 360 226"')};
/* arcada: f = faltan, m = resaltadas, k = dientes de leche */
R.arcada=({a='sup',f=[],m=[],k,n})=>{const W=k?[20,16,19,23,27]:[a==='sup'?22:15,17,18,18,18,26,25,21],C=a==='sup'?[1,2]:[4,3],q=k?4:0,T=[],id='ar'+(++N);for(let j=W.length;j>0;j--)T.push([(C[0]+q)*10+j,W[j-1]]);for(let j=1;j<=W.length;j++)T.push([(C[1]+q)*10+j,W[j-1]]);
 const rx=k?92:112,ry=k?128:158,cy=k?150:182,H=k?178:214,fl=a==='inf',M=400,pt=u=>{const z=Math.PI*(1-u),c=Math.cos(z);return[180+rx*Math.sign(c)*Math.abs(c)**.86,cy-ry*Math.max(Math.sin(z),0)**.92]};let L=[0],o0=pt(0);
 for(let j=1;j<=M;j++){const c=pt(j/M);L.push(L[j-1]+Math.hypot(c[0]-o0[0],c[1]-o0[1]));o0=c}
 const e=L[M]/(W.reduce((s,w)=>s+w,0)*2),ba=`arcada_${a}${k?'k':''}`;let s=0,cl='',z1='',z2='';
 for(const[d,w]of T){const c=(s+w/2)*e;s+=w;const j=L.findIndex(v=>v>=c),u=pt(j/M),v=pt(Math.min(1,j/M+.01)),o=pt(Math.max(0,j/M-.01)),an=Math.atan2(v[1]-o[1],v[0]-o[0])*180/Math.PI*(fl?-1:1),z=d%10,A=w*e*.93,B=z>5||k&&z>3?A*.95:z>2?25:19,y=fl?H-u[1]+8:u[1],fa=f.includes(d),ma=m.includes(d);
  const re=(e,o)=>`<rect x="${(u[0]-A/2-e).toFixed(1)}" y="${(y-B/2-e).toFixed(1)}" width="${(A+2*e).toFixed(1)}" height="${(B+2*e).toFixed(1)}" rx="${8+e}" transform="rotate(${an.toFixed(1)} ${u[0].toFixed(1)} ${y.toFixed(1)})" ${o}/>`;
  if(fa)cl+=re(2.5,'');if(ma)z1+=re(1,`fill="${K.ner}" fill-opacity=".5" stroke="${K.tin}" stroke-width="2.4"`);
  
  z2+=`<text x="${u[0].toFixed(1)}" y="${(y+4.4).toFixed(1)}" text-anchor="middle" style="font-size:12px;font-weight:${ma||fa?760:600};paint-order:stroke;stroke:${fa?'#7A2A2E':'#fff'};stroke-width:3px;${fa?'fill:#fff':''}">${d}</text>`}
 const g0=[0,-8,360,H+22];
 return svg(H+8,(cl?`<defs><clipPath id="${id}">${cl}</clipPath></defs>`:'')+im(ba,...g0)+(cl?apar(im(ba+'0',...g0,`clip-path="url(#${id})"`),1.4):'')+(z1?apar(z1,2.2):'')+z2+tx(180,fl?56:H-62,n||(a==='sup'?'Superior':'Inferior'),{a:'middle',c:'r',n:16})+(f.length?tx(180,(fl?75:H-43)+17*Math.max(0,DIBUJOS.parte(n||'',16).length-1),'Hueco: falta el diente',{a:'middle',c:'p',n:18}):''))};
})();
