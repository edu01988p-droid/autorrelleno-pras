/* Prasy · dibujos de odontología para el simulador. */
(()=>{
const {R,K,i,svg,tx,tr,rot,foco,parte,p,ci,el,ln,g,ap,flu,fle,gotas,pon}=DIBUJOS;
const ESM='#F7F4EA',DEN='#F0D79C',PUL='#D9574C',CEM='#D9BE86',HUE='#EBDDC0',ENC='#E88F95',B2='#C9B48A',NEG='#4A3326';

/* corte de una muela. x puede llevar varias marcas unidas con «+» */
R.diente=({x='',r})=>{const X=new Set(x.split('+')),P={esmalte:[72,46],dentina:[72,82],pulpa:[115,70],encia:[34,104],hueso:/perio/.test(x)?[192,166]:[30,176],cemento:[73,140],ligamento:[163,150],conducto:[92,160],apice:[88,212],surco:[115,33],furca:X.has('furca')?[115,164]:[115,146],caries:[X.has('interprox')?166:115,X.has('interprox')?74:36],bolsa:[170,122],sarro:[172,94],absceso:[88,222],cuello:[168,94],munon:[115,60],mta:[115,90],poste:[92,130],corona:[72,40]};
 const rec=X.has('perio'),D='M66 92C58 62 62 44 78 41C94 39 100 48 115 46C130 48 136 39 152 41C168 44 172 62 164 92C167 122 160 172 147 208C141 216 134 210 134 200C134 172 128 146 115 138C102 146 96 172 96 200C96 210 89 216 83 208C70 172 63 122 66 92Z';
 const U='M88 72C88 60 97 62 103 69C110 73 120 73 127 69C133 62 142 60 142 72C144 90 142 102 138 112C140 142 142 172 141 204L138 204C136 172 130 134 122 120C118 117 112 117 108 120C100 134 94 172 92 204L89 204C88 172 90 142 92 112C88 102 86 90 88 72Z',ne=X.has('necrosis')||X.has('absceso'),en=X.has('endo')||X.has('poste');
 let h=p(rec?'M4 116C24 112 46 110 60 116C62 160 68 200 80 222H98C100 190 104 164 115 158C126 164 130 190 132 222H150C160 208 164 190 166 176C186 172 206 150 226 140V240H4Z':'M4 116C24 112 46 110 60 116C62 160 68 200 80 222H98C100 190 104 158 115 152C126 158 130 190 132 222H150C162 200 168 160 170 116C184 110 206 112 226 116V240H4Z',HUE,`stroke="${B2}" stroke-width="2"`)+p('M4 236H226V240H4Z',B2);
 h+=ln('M62 118C64 168 72 202 84 214M168 118C166 168 158 202 146 214',X.has('pulpitis')||X.has('absceso')?K.mal:'#D98880',3.4,'stroke-dasharray="4 4"');
 h+=p(D,DEN)+ln('M66 96C64 126 71 172 83 208C89 216 96 210 96 200M164 96C166 126 159 172 147 208C141 216 134 210 134 200',CEM,4);
 h+=p('M62 92C53 58 56 32 74 25C88 20 98 34 115 33C132 34 142 20 156 25C174 32 177 58 168 92C166 96 163 94 164 90C170 62 166 46 152 43C138 41 130 50 115 48C100 50 92 41 78 43C64 46 60 62 66 90C67 94 64 96 62 92Z',ESM,'stroke="#C8C1A8" stroke-width="2"');
 h+=p(U,ne?'#6B5148':X.has('pulpitis')?'#B3261A':en?'#F3E3BF':PUL,X.has('pulpitis')?'class="lat"':'');
 h+=ap(p('M4 112C26 100 44 90 60 92C64 96 65 108 62 118C44 112 24 114 4 118Z',ENC)+p(rec?'M226 128C206 118 186 104 174 108C176 128 172 150 168 176C186 172 206 150 226 142Z':'M226 112C204 100 186 90 170 92C166 96 165 108 168 118C186 112 206 114 226 118Z',X.has('gingivitis')||rec?'#C9444A':ENC),.4);
 if(X.has('sellante'))h+=ap(p('M92 32C100 26 106 32 115 32C124 32 130 26 138 32C130 42 124 40 115 41C106 40 100 42 92 32Z','#9ED0EC'),1);
 if(X.has('mancha'))h+=ap(p('M106 32Q115 28 124 32L120 38Q115 41 110 38Z','#FFFFFF','stroke="#B9A77C" stroke-width="1.6"'));
 if(X.has('c1'))h+=ap(p('M107 33Q115 30 123 33L117 43Q115 46 113 43Z',NEG));
 if(X.has('c2'))h+=ap(p('M105 32Q115 29 125 32L120 44C128 50 126 58 115 60C104 58 102 50 110 44Z',NEG));
 if(X.has('c3'))h+=ap(p('M100 31Q115 26 130 31L124 44C136 52 132 68 115 74C98 68 94 52 106 44Z',NEG));
 if(X.has('interprox'))h+=ap(p('M170 66C166 68 160 74 152 74C156 82 164 84 170 80Z',NEG));
 if(X.has('raiz'))h+=ap(p('M164 100C156 102 152 110 156 118C162 118 166 114 166 108Z',NEG));
 if(X.has('obt'))h+=ap(p('M100 31Q115 27 130 31L125 50Q115 54 105 50Z',x.includes('amalgama')?'#8A99A3':'#F3EBD3','stroke="#8F8466" stroke-width="1.8"'),1.4);
 if(X.has('base'))h+=ap(p('M104 51Q115 55 126 51L123 61Q115 64 107 61Z','#BFE0D2','stroke="#6FA890" stroke-width="1.5"'));
 if(X.has('endo'))h+=ap(ln('M92 104C90 140 90 172 90 200M138 104C140 140 140 172 140 200','#E8806A',6),1.4)+ap(p('M90 68Q115 78 140 68L138 104Q115 112 92 104Z','#E8806A'))+(X.has('obt')?'':ap(p('M102 31Q115 27 128 31L132 66Q115 74 98 66Z','#F3EBD3','stroke="#8F8466" stroke-width="1.8"')));
 if(X.has('pulpotomia'))h+=ap(p('M89 66Q115 78 141 66L139 104Q115 112 91 104Z','#BFE0D2','stroke="#6FA890" stroke-width="1.5"'),1.4)+ap(p('M100 31Q115 27 130 31L136 62Q115 72 94 62Z','#F3EBD3','stroke="#8F8466" stroke-width="1.8"'));
 if(X.has('poste'))h+=ap(ln('M92 160C90 176 90 188 90 200','#E8806A',6))+ap(ln('M92 70C91 100 90 130 91 154','#8A99A3',7));
 if(X.has('corona'))h+=ap(p('M60 92C50 56 54 28 74 22C88 17 98 30 115 29C132 30 142 17 156 22C176 28 180 56 170 92C152 96 146 60 136 56Q115 62 94 56C84 60 78 96 60 92Z','#DDE6EC','stroke="#7E95A5" stroke-width="2.4"'),1.6);
 if(X.has('absceso'))h+=g('res',ap(ci(88,216,17,'#E9C95A',`stroke="${K.mal}" stroke-width="3"`),1.4))+bich([[82,212,20],[92,220,-30],[90,208,70]]);
 if(X.has('fistula'))h+=ap(flu('M76 212C54 196 40 160 32 124','#C9A227',5),1)+ap(ci(31,116,8,K.mal)+ci(31,116,3,'#E9C95A'),.6);
 if(rec)h+=ap(p('M168 88C176 88 180 96 178 108C174 118 168 122 166 116Z','#B9A06A','stroke="#7A6436" stroke-width="1.5"'))+bich([[174,128,70],[172,142,100],[177,118,60]]);
 if(X.has('furca'))h+=ap(p('M98 194C100 168 106 146 115 140C124 146 130 168 132 194Q115 204 98 194Z','#C9444A'))+bich([[106,184,40],[124,180,-30],[115,190,90]]);
 if(X.has('gingivitis'))h+=ap(ln('M58 90C54 82 54 74 55 66M172 90C176 82 176 74 175 66','#C9B48A',5))+gotas(176,104,K.san,3,8,26,3);
 if(X.has('fractura'))h+=ap(tr('M60 74L84 62L98 76L118 60L140 74L172 56',{s:K.mal,w:4}),1);
 if(X.has('fisura'))h+=ap(tr('M120 34L114 60L122 84L115 112L118 134',{s:K.mal,w:3.4}),1);
 if(X.has('abfraccion'))h+=ap(p('M171 82L154 92L170 100Z','#fff',`stroke="${K.mal}" stroke-width="2.4"`));
 if(X.has('frio'))h+=ap(`<rect x="18" y="26" width="34" height="13" rx="6" fill="#BFE3F5" stroke="#4A9CC7" stroke-width="2"/>`)+fle(40,33,58,40,'#4A9CC7',3);
 return svg(242,h+pon(P,r))};
const bich=L=>DIBUJOS.bichos(L);

/* sondaje: s = profundidad al sondaje, m = margen (recesión positiva), en mm */
R.sondaje=({s=6,m=2,t})=>{const Y0=74,mm=11,mg=Y0+m*mm,fo=mg+s*mm,h=Math.max(fo+44,214),q=v=>String(v).replace('.',',');return svg(h,p(`M108 ${fo+14}C126 ${fo+6} 150 ${fo+4} 182 ${fo+10}V${h}H108Z`,HUE,`stroke="${B2}" stroke-width="2"`)
  +p(`M124 ${mg}C136 ${mg-5} 152 ${mg+6} 182 ${mg+22}V${fo+12}C150 ${fo+6} 126 ${fo+8} 110 ${fo+16}V${fo}C118 ${fo-4} 121 ${mg+18} 124 ${mg}Z`,s>3?'#C9444A':ENC)
  +p(`M44 ${h}C40 150 40 110 46 ${Y0}C36 40 48 8 78 6C108 8 120 40 110 ${Y0}C116 110 116 150 112 ${h}Z`,DEN,`stroke="${CEM}" stroke-width="3"`)+p(`M46 ${Y0}C36 40 48 8 78 6C108 8 120 40 110 ${Y0}Q78 ${Y0+12} 46 ${Y0}Z`,ESM,'stroke="#C8C1A8" stroke-width="2"')
  +ap(tr(`M34 ${Y0}H196`,{s:K.mar,w:2.4}))+ap(ln(`M196 ${Y0}V${fo}M190 ${Y0}H202M190 ${fo}H202`,K.ner,5))+ap(ln(`M158 ${mg}V${fo}M152 ${mg}H164M152 ${fo}H164`,K.tin,3))
  +g('mv',ln(`M119 ${fo}V${Math.max(26,mg-46)}L140 ${Math.max(8,mg-68)}`,'#7E95A5',5)+Array.from({length:s},(_,k)=>ln(`M115 ${fo-(k+1)*mm}H123`,K.tin,(k+1)%3?1.4:2.8)).join(''),`--dy:-${s*mm}px;${i(1)}`)
  +rot([[40,Y0,'Límite entre esmalte y cemento',K.mar]].concat(m>0?[[124,mg,`Recesión: ${q(m)} mm`]]:[]).concat([[158,(mg+fo)/2,`Sondaje: ${q(s)} mm`],[196,(Y0+fo)/2+(m>0?26:2),t||`Pérdida de inserción: ${q(Math.max(0,s+m))}\u00a0mm`,'#C98A00']]),{n:14,x:241}))};

/* arcada vista desde el lado que mastica. a = sup | inf; f = faltan; m = resaltadas; k = temporales */
R.arcada=({a='sup',f=[],m=[],k,n})=>{const W=k?[20,16,19,23,27]:[a==='sup'?22:15,17,18,18,18,26,25,21],N=W.length,C=a==='sup'?[1,2]:[4,3],q=k?4:0,T=[];for(let j=N;j>0;j--)T.push([(C[0]+q)*10+j,W[j-1]]);for(let j=1;j<=N;j++)T.push([(C[1]+q)*10+j,W[j-1]]);
 const rx=k?92:112,ry=k?128:158,cx=180,cy=k?150:182,pt=u=>{const z=Math.PI*(1-u);return[cx+rx*Math.sign(Math.cos(z))*Math.abs(Math.cos(z))**.86,cy-ry*Math.sin(z)**.92]};let L=[0],q0=pt(0);const M=400;for(let j=1;j<=M;j++){const c=pt(j/M);L.push(L[j-1]+Math.hypot(c[0]-q0[0],c[1]-q0[1]));q0=c}
 const tot=W.reduce((s,w)=>s+w,0)*2,e=L[M]/tot;let s=0;const H=k?178:214,fl=a==='inf';
 const D=T.map(([id,w])=>{const c=(s+w/2)*e;s+=w;let j=L.findIndex(v=>v>=c);const u=pt(j/M),v=pt(Math.min(1,j/M+.01)),o=pt(Math.max(0,j/M-.01)),an=Math.atan2(v[1]-o[1],v[0]-o[0])*180/Math.PI,z=id%10,A=w*e*.93,B=z>5||k&&z>3?A*.95:z>3?25:z===3?25:19,y=fl?H-u[1]+8:u[1],ro=fl?-an:an,fa=f.includes(id),ma=m.includes(id);
  return`<g transform="translate(${u[0].toFixed(1)} ${y.toFixed(1)})">${ap(`<rect x="${(-A/2).toFixed(1)}" y="${(-B/2).toFixed(1)}" width="${A.toFixed(1)}" height="${B.toFixed(1)}" rx="${z>3?7:8}" transform="rotate(${ro.toFixed(1)})" fill="${fa?'none':ma?K.ner:'#fff'}" stroke="${fa?'#9DB1BE':ma?K.tin:'#A9BAC5'}" stroke-width="${ma?2.6:1.8}" ${fa?'stroke-dasharray="4 4"':''}/>`,.12)}<text y="4.6" text-anchor="middle" style="font-size:12.5px;font-weight:${ma?700:560};${fa?'fill:#8CA0AE':''}">${id}</text></g>`}).join('');
 return svg(H+8,D+tx(180,fl?56:H-62,n||(a==='sup'?'Superior':'Inferior'),{a:'middle',c:'r',n:16})+(f.length?tx(180,(fl?75:H-43)+17*Math.max(1,parte(n||'',16).length),'Línea de puntos: falta',{a:'middle',c:'p',n:16}):''))};

/* mandíbula de lado y nervio dentario inferior. x: luxacion, condilo, angulo, cuerpo, tercer */
R.mandibula=({x='',r})=>{const P={espina:[72,104],mentoniano:[186,158],nervio:[112,150],condilo:[40,40],coronoides:[96,48],angulo:[52,164],cuerpo:[134,172],tercer:[106,112],aguja:[120,66],fosa:[42,24],lingual:[128,128],labio:[214,128],menton:[204,184]};
 const lu=x==='luxacion',fr={condilo:'M28 66L60 58',angulo:'M34 150L92 126',cuerpo:'M150 122L142 196',sinfisis:'M190 116L200 192'}[x];
 const M='M26 44C24 30 40 24 50 32C58 40 54 54 60 66C72 74 82 66 86 50C92 36 108 42 108 58C106 82 98 98 102 116L198 118C214 122 216 146 212 166C210 186 200 196 184 196C150 200 100 194 68 184C42 176 34 156 32 128C32 98 30 72 26 44Z',T=[[112,18],[131,18],[149,14],[164,13],[178,12],[191,11]];
 let h=p('M4 26C16 14 28 10 38 12C52 12 60 20 66 32C74 36 84 28 98 28V8H4Z',HUE,`stroke="${B2}" stroke-width="2"`);
 const c=p(M,'#F2E6CC',`stroke="${B2}" stroke-width="2.6"`)+T.map(([X,w],k)=>x==='tercer'&&!k?'':p(`M${X-w/2} 118C${X-w/2-2} 104 ${X-w/2} 97 ${X} 98C${X+w/2} 97 ${X+w/2+2} 104 ${X+w/2} 118Z`,'#fff','stroke="#C8C1A8" stroke-width="1.8"')).join('')+(x==='tercer'?ap(`<g transform="translate(101 122) rotate(58)">${p('M-11 10C-13 -4 -10 -11 0 -10C10 -11 13 -4 11 10L6 30H-6Z','#fff',`stroke="${K.mal}" stroke-width="2.4"`)}</g>`):'');
 h+=lu?`<g class="mv" style="--dx:-26px;--dy:-10px;${i(1)}"><g transform="translate(26 10)">${c}</g></g>`:c;
 if(!lu)h+=ap(flu('M96 14C84 44 74 74 72 104C78 134 110 156 146 160C164 162 176 160 186 158',K.ner,5),1)+ap(ln('M186 158C200 150 208 140 214 126M186 158C196 164 206 166 214 164',K.ner,3.4),.6);
 if(x==='aguja')h+=ap(ln('M210 40L82 98',MT,4)+ln('M210 40L166 60','#9DB1BE',13),1);
 if(fr)h+=tr(fr,{s:K.mal,w:4.5});
 return svg(214,h+pon(lu?Object.fromEntries(Object.entries(P).map(([k,v])=>[k,k==='fosa'?v:[v[0]+26,v[1]+10]])):P,r))};
const MT='#7E95A5';

/* cara y territorios del trigémino. x = v1 | v2 | v3 */
R.trigemino=({x='',r})=>{const P={ganglio:[92,104],v1:[150,58],v2:[158,112],v3:[140,168],infraorbitario:[164,108],mentoniano:[168,176],supraorbitario:[166,72],mejilla:[142,126],labio:[180,142]},o=k=>x===k?'#F2B8AE':'none';
 return svg(230,p('M56 226C58 206 52 190 42 172C20 138 18 84 44 48C72 12 128 6 160 30C178 44 184 62 184 78C184 86 188 94 196 106C200 112 196 116 188 118C190 126 192 130 188 134C192 138 192 142 187 146C190 154 190 164 184 176C172 192 148 196 132 196C128 206 128 216 130 226Z',K.piel)+ap(p('M96 20C128 8 170 20 182 66C184 86 176 92 160 88C132 84 108 74 92 62C84 44 84 30 96 20Z',o('v1'))+p('M94 72C118 86 150 92 184 88C194 104 198 112 188 118L189 134C164 140 134 128 104 112Z',o('v2'))+p('M96 116C130 132 160 142 188 142C190 160 188 182 172 190C140 198 100 186 84 160C74 142 78 124 96 116Z',o('v3')),1)+el(160,84,9,5,'#fff')+ci(162,84,3.4,K.tin)+ln('M176 138C182 140 186 140 189 139','#A8544A',3)+p('M66 92C58 84 46 90 48 106C50 122 60 128 68 120Z',K.piel2)
 +ap(ci(92,104,7,K.ner),1)+[['v1','M92 104C104 76 128 64 166 72'],['v2','M92 104C116 100 140 100 164 108'],['v3','M92 104C100 134 124 160 168 176']].map(([k,d])=>ap(x===k?flu(d,K.mal,5):ln(d,K.ner,4),.6)).join('')+pon(P,r))};
})();
