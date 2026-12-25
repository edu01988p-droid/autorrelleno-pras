/* Prasy · dibujos de anatomía para el simulador. Cada uno: x = variante, r = {punto: rótulo}. La derecha del paciente queda a la izquierda. */
(()=>{
const {R,K,i,svg,tx,tr,foco,rot}=DIBUJOS;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,el=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const ln=(d,s,w=2,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,g=(k,h,s='')=>`<g class="${k}" style="${s}">${h}</g>`,ap=(h,q=1)=>g('ap',h,i(q)),flu=(d,s=K.san,w=3)=>ln(d,s,w,'class="flu"'),esp=h=>`<g transform="matrix(-1 0 0 1 230 0)">${h}</g>`;
const fle=(x,y,X,Y,s=K.tin,w=3,q=.7)=>{const a=Math.atan2(Y-y,X-x),z=t=>`${(X-9*Math.cos(a+t)).toFixed(1)} ${(Y-9*Math.sin(a+t)).toFixed(1)}`;return ap(ln(`M${x} ${y}L${X} ${Y}M${z(.55)}L${X} ${Y}L${z(-.55)}`,s,w),q)};
const gotas=(x,y,c=K.san,n=4,dx=0,dy=34,r=3.6)=>Array.from({length:n},(_,k)=>ci(x+(k%3-1)*5,y,r,c,`class="got" style="--i:${8+k*3.2};--dx:${dx}px;--dy:${dy}px"`)).join('');
const bichos=(L,c='#4E7A2E')=>L.map(([x,y,a=20])=>`<rect class="par" x="${x-5}" y="${y-2}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('');
const pon=(P,r,o)=>rot(Object.entries(r||{}).map(([k,t])=>{const q=P[k];if(!q)throw Error('No existe el punto «'+k+'»');return[q[0],q[1],t]}),o);
const dos=(a,b,A,B,h=214)=>`<g>${a}</g><g transform="translate(184 0)">${b}</g>`+tx(82,h-22,A,{a:'middle',c:'r',n:19})+tx(266,h-22,B,{a:'middle',c:'r',n:19});
Object.assign(DIBUJOS,{p,ci,el,ln,g,ap,flu,esp,fle,gotas,bichos,pon,dos});


R.corazon=({x='',r})=>{const V='#6E9FCC',A='#D8493C',fa=x==='fa',ic=x==='ic',P={ad:[76,116],vd:[92,178],ai:[152,108],vi:[166,172],ao:[166,40],vcs:[74,44],mitral:[150,133],tricuspide:[82,148],aortica:[127,86],tabique:[118,170],pericardio:[202,150],pared:[199,140],coagulo:[162,104],pulmonar:[190,64]};
 let h=p('M66 20H84V98H66Z',V)+p('M100 92C100 66 122 56 142 58L200 54V72L146 78C128 78 118 82 116 94Z',V)+p('M112 92C104 46 126 22 154 24C180 28 186 52 182 74H165C168 56 164 42 151 42C134 42 126 62 130 90Z',A);
 const M=p('M58 84C36 100 32 138 48 166C66 196 106 218 134 224C174 206 206 168 206 124C206 90 184 70 156 74C134 66 84 64 58 84Z',K.musc),au=p('M64 93C50 105 46 126 56 141C72 146 92 142 101 131C103 113 99 97 89 91C81 86 71 88 64 93Z',V)+p('M118 91C112 101 112 116 118 128C138 134 164 133 181 124C188 108 180 92 162 88C148 84 128 85 118 91Z',A);
 const ve=p('M60 153C74 180 104 202 126 210C124 188 116 165 105 147C92 152 76 156 60 153Z',V)+p(ic?'M119 138C122 166 128 196 136 216C176 196 202 162 200 128C178 142 146 144 119 138Z':'M121 139C129 164 137 190 141 208C166 190 187 160 189 132C173 141 144 143 121 139Z',A);
 h+=ic?g('res',M+au+ve):g(fa?'':'lat',M+ve+(fa?'':au))+(fa?g('vib',au):'');
 h+=ln('M58 147L80 156M104 141L84 156M120 134L148 146M186 128L154 146','#FFF3E4',3.4);
 if(x==='vd')h+=ap(g('par',p('M52 150C64 184 104 210 133 219C128 188 118 162 105 141C90 148 70 154 52 150Z','#3B2440','opacity=".8"')))+flu('M75 14V60',V,5)+fle(75,64,75,86,'#fff',3);
 if(fa)h+=ap(ci(162,108,8,'#5A1018')+ci(171,113,6,'#5A1018'))+`<g class="mv" style="--i:10;--dx:12px;--dy:86px;--t:2.4s">${ci(150,32,5.5,'#5A1018')}</g>`+fle(150,24,150,4,'#5A1018');
 if(ic)h+=flu('M150 150C150 128 152 116 156 104',K.mar,4)+fle(158,100,196,66,K.mar);
 if(x==='pericardio')h+=ap(ln('M50 80C22 100 22 146 40 176C60 208 104 230 136 236C184 216 218 174 218 124C218 84 190 60 156 64',"#E0A92E",7,'class="par"'));
 if(x==='taponamiento')h=p('M44 74C12 98 12 150 32 182C54 216 100 238 138 242C192 222 228 178 226 124C224 76 192 50 156 58C120 46 72 50 44 74Z','#A33A34','class="par"')+h;
 return svg(ic||x?244:236,h+pon(P,r))};

R.torax=({x='',r})=>{const D='M101 60C78 56 56 86 47 130C42 158 43 178 49 188C66 180 88 182 105 192C110 156 110 100 101 60Z',Z='M129 60C152 56 174 86 183 130C188 158 187 178 181 188C168 181 152 181 137 190C131 176 119 160 124 136C128 112 130 92 129 60Z',te=x==='tension',LU='#F2A9A2';
 const P={traquea:te?[122,40]:[115,36],pd:[72,120],pi:[164,120],base:[74,172],vertice:[84,84],corazon:te?[150,140]:[132,140],pleura:[54,150],aguja:[26,150],diafragma:[70,192],colapsado:[97,118],hilio:[104,96],costilla:[50,120]};
 let h=p('M16 236C16 176 14 116 32 80C52 64 84 60 96 48V14H134V48C146 60 178 64 198 80C216 116 214 176 214 236Z',K.piel)+[92,116,140,164].map(y=>ln(`M42 ${y+12}C60 ${y-6} 90 ${y-8} 112 ${y}C140 ${y-8} 170 ${y-6} 188 ${y+12}`,'#FBE9D3',5)).join('');
 const tq=te?'M115 14C116 36 124 50 128 68':'M115 14V68',br=te?'M128 68C116 78 110 86 104 100M128 68C136 78 146 84 154 92':'M115 68C108 78 98 84 88 90M115 68C122 78 134 84 144 92';
 const cor=p('M112 108C104 130 110 164 128 178C148 172 158 150 151 126C143 108 124 98 112 108Z',K.musc,'class="lat"');
 if(te)h+=p(D,'#D9EEF9')+g('res',p(Z,LU),'transform-origin:0 50%')+g('cie',p('M103 84C90 86 85 104 87 122C90 140 98 146 105 140C109 120 108 98 103 84Z','#D9857F'),'--e:2;transform-origin:100% 50%;--i:5')+g('mv',cor,'--dx:-18px;--i:6;transform:translate(18px,0)');
 else h+=g('res',p(D,LU)+p(Z,LU))+cor;
 h+=ln(tq,'#8DB6CE',13)+ln(tq,'#E6F3FA',6,'stroke-dasharray="3 5"')+ln(br,'#8DB6CE',7)+ln('M38 198C62 183 92 185 110 198C132 185 168 184 192 197','#B8574C',4);
 if(te)h+=fle(100,150,72,166,K.mar)+fle(92,96,72,84,K.mar)+fle(118,206,150,206,K.mal)+ap(ln('M8 150H52','#5B6B76',4)+`<rect x="-10" y="143" width="22" height="14" rx="3" fill="#fff" stroke="#5B6B76" stroke-width="2"/>`,3)+Array.from({length:4},(_,k)=>ci(56,150,3,'#5EA7D3',`class="got" style="--i:${22+k*3};--dx:-70px;--dy:-10px"`)).join('');
 if(x==='neumonia')h+=ap(g('par',p('M50 142C46 164 46 180 49 188C66 180 88 182 105 192C107 176 108 160 108 146C88 152 66 150 50 142Z','#E2B04A')))+bichos([[66,166,10],[82,160,70],[92,174,130],[72,178,40]]);
 if(x==='tb')h+=ap(ci(84,88,15,'#8E3B36')+ci(84,88,9,'#2A1512'))+[[70,104],[94,106],[78,112],[64,92]].map(q=>ap(ci(...q,4,'#C27A3E'),.3)).join('');
 if(x==='derrame'||x==='hemo')h+=g('su',p('M46 142C60 158 88 154 109 142C110 166 107 184 105 192C88 182 66 180 49 188C44 174 43 158 46 142Z',x==='hemo'?'#A31F1F':'#E9CF7E'),'--i:3');
 if(x==='edema')h+=ap(g('par',el(84,122,22,34,'#fff','opacity=".75"')+el(154,122,20,34,'#fff','opacity=".75"')));
 if(x==='tep')h+=ap(ln('M118 96C104 92 92 98 82 108','#4A7FB5',8)+ci(88,102,7,'#5A1018'))+ap(g('par',p('M80 112L46 134C42 158 44 176 49 188L66 182Z','#6B5A86','opacity=".75"')));
 if(x==='movil')h+=[[52,112],[48,134]].map(([a,b])=>ap(ln(`M${a} ${b}l7 -10m8 14l8 -9`,K.mal,4))).join('')+fle(26,122,44,122,K.mal);
 if(x==='abierto')h+=ap(ci(50,136,9,'#7A1414'))+fle(14,136,40,136,K.mar);
 return svg(236,h+pon(P,r))};

R.bronquio=({x='asma',a,b,t})=>{const co=(q)=>ci(82,86,66,'#EBD9CF')+ci(82,86,58,K.musc)+ci(82,86,46,K.pul)+(q?ci(82,86,54,'#A9473C')+`<g class="cie" style="--e:2.6;--i:4">${ci(82,86,37,'#E98F86')}</g>`+`<g class="cie" style="--e:2.5;--i:4">${p('M82 72C92 70 98 80 95 88C97 98 86 102 80 98C70 102 64 92 69 85C66 76 74 70 82 72Z',K.aire)}</g>`+ap(p('M74 90C80 86 88 92 86 97C80 102 72 98 74 90Z','#C9C46A'),5):ci(82,86,38,K.aire,'class="res"'));
 const T=t||{asma:['Músculo contraído: salbutamol e ipratropio','Mucosa hinchada: corticoide'],epoc:['Paredes engrosadas y moco','La obstrucción no se revierte del todo'],bronquiolitis:['Hinchazón y moco tapan un tubo muy pequeño','El broncodilatador casi no ayuda']}[x];
 return svg(206+T.length*22,dos(co(0),co(1),a||'Bronquio normal',b||{asma:'En la crisis',epoc:'Con EPOC',bronquiolitis:'Con bronquiolitis'}[x],206)+T.map((q,k)=>tx(180,218+k*22,q,{a:'middle',p:1.4})).join(''))};

R.alveolo=({x='surfactante',a,b})=>{const bo=(o,c)=>[[60,58],[104,58],[46,98],[118,98],[82,116],[82,80]].map(([X,Y])=>ci(X,Y,o?16:25,c,`stroke="${o?'#B8574C':'#E7908A'}" stroke-width="5" class="${o?'cie':'res'}" style="--e:1.5;--i:4"`)).join('')+ln('M82 4V40','#8DB6CE',13);
 const E=x==='edema',B=x==='surfactante'?bo(1,'#F0C9C3'):bo(0,K.aire)+[[60,58],[104,58],[46,98],[118,98],[82,116],[82,80]].map(([X,Y])=>`<g class="su" style="--i:5">${p(`M${X-22} ${Y+2}A22.6 22.6 0 0 0 ${X+22} ${Y+2}Z`,E?'#F3B6B0':'#E2B04A')}</g>`).join('');
 return svg(196,dos(bo(0,K.aire)+(x==='surfactante'?ap([[60,58],[104,58],[46,98],[118,98],[82,116],[82,80]].map(([X,Y])=>ci(X,Y,20,'none',`stroke="${K.ner}" stroke-width="3" stroke-dasharray="5 4"`)).join(''),3):''),B,a||(x==='surfactante'?'Con surfactante quedan abiertos':'Llenos de aire'),b||{surfactante:'Sin surfactante se cierran',edema:'Con líquido por la congestión',neumonia:'Con pus por la infección'}[x],188))};

R.embarazo=({x='normal',r})=>{const pr=x==='previa',P={placenta:pr?[92,190]:[168,66],cuello:[115,214],utero:[196,96],bebe:pr?[112,144]:[112,166],sangre:[115,232],liquido:[170,140],cordon:[92,60],desprende:[180,88],vasos:[92,190]};
 let h=p('M115 10C174 10 206 60 204 116C202 162 174 190 144 208L136 240H94L86 208C56 190 28 162 26 116C24 60 56 10 115 10Z',K.ute,x==='dppni'||x==='pretermino'?'class="lat"':'')+p('M115 24C164 24 190 66 188 116C186 154 162 178 134 194L126 206H104L96 194C68 178 44 154 42 116C40 66 66 24 115 24Z','#CFE6F5');
 h+=p(x==='pretermino'||x==='rpm'?'M103 204H127L131 240H99Z':'M111 204H119L121 240H109Z','#A8505A');
 const be=p('M102 140C76 128 66 94 84 68C98 52 128 50 144 66C160 84 160 112 142 134C134 142 124 148 118 144Z',K.piel2)+p('M88 84C104 92 114 112 108 132C98 128 84 112 84 96Z',K.piel)+ln('M136 78C122 84 112 100 116 118M142 104C130 106 122 116 122 126','#CF9670',8)+ci(112,166,28,K.piel)+ln('M100 170q4 3 8 0M118 172q4 3 8 0','#8A5A3C',2);
 h+=pr?`<g transform="translate(0 -22)">${be}</g>`:be;
 h+=ln(pr?'M130 84C176 90 176 150 150 172':'M130 88C100 70 112 42 136 46','#C98AA0',5);
 h+=pr?p('M58 166C74 188 92 199 104 206H126C140 199 156 186 172 166C162 156 150 162 140 170C126 180 104 180 90 170C80 162 68 156 58 166Z',K.pla):esp(p('M44 96C44 58 70 27 110 25C114 36 110 42 101 44C77 50 61 70 57 98C53 103 45 102 44 96Z',K.pla));
 if(pr)h+=gotas(115,212);
 if(x==='dppni')h+=ap(g('par',esp(p('M40 104C36 58 68 20 112 20C90 28 62 46 53 100C50 106 42 108 40 104Z','#4A0A10'))),2)+gotas(115,212,'#5A1018',3);
 if(x==='pretermino')h+=fle(214,60,196,74,K.mal)+fle(16,60,34,74,K.mal)+fle(115,2,115,18,K.mal);
 if(x==='rpm')h+=gotas(115,214,'#5EA7D3',5);
 return svg(248,h+pon(P,r))};

R.posparto=({a='Blando: los vasos quedan abiertos',b='Contraído: el músculo cierra los vasos'})=>{const v=[[52,70],[82,58],[112,70],[60,100],[104,100]],A=p('M82 14C132 14 150 60 142 104C136 134 112 146 104 160H60C52 146 28 134 22 104C14 60 32 14 82 14Z','#EFA7AB')+v.map(([x,y])=>ci(x,y,8,K.san)+ci(x,y,4,'#7A1414')).join('')+gotas(82,120,K.san,6,0,56,5),B=`<g class="cie" style="--e:1.35;--i:6">${p('M82 44C116 44 128 72 120 100C114 118 100 126 98 140H66C64 126 50 118 44 100C36 72 48 44 82 44Z','#C9626B')+v.map(([x,y])=>ci(82+(x-82)*.62,88+(y-84)*.62,3,'#7A1414')).join('')}</g>`+ap(ln('M50 60l12 10M114 60l-12 10M44 98l14 -4M120 98l-14 -4',K.tin,3),5);
 return svg(250,dos(A,B,a,b,212)+fle(160,92,200,92,K.mar,4)+tx(178,132,'Masaje|y oxitocina',{a:'middle',c:'p',p:0}))};

R.utero=({x='',r})=>{const P={trompa:[178,52],ovario:[188,94],endometrio:[115,84],cuello:[115,176],cuerpo:[146,100],vagina:[115,204],mioma:[92,102],masa:[178,52]};
 const tub=ln('M142 66C160 42 188 44 202 72',K.ute,10)+ln('M202 72l8 8M202 72l2 12M202 72l-6 10',K.ute,4)+ln('M150 92L172 94','#D9A3A0',4)+el(188,96,18,13,'#F1D3AE');
 let h=tub+esp(tub)+p('M96 176H134L142 226H88Z','#F0B4B2')+p('M82 64C74 78 81 110 98 138L100 178C102 188 128 188 130 178L132 138C149 110 156 78 148 64C134 52 96 52 82 64Z',K.ute)+p('M94 72C104 68 126 68 136 72L118 130L117 184H113L112 130Z','#A8505A');
 if(x==='ectopico')h+=ap(g('lat',ci(176,52,17,'#C0505A')+ci(176,52,9,'#F6D9C6')))+gotas(180,66,K.san,6,6,60)+ap(p('M150 196C168 186 196 188 210 198C214 214 196 224 176 222C158 220 144 208 150 196Z','#8E1B1B','opacity=".85" class="par"'),2);
 if(x==='endometrio')h+=ap(g('par',p('M96 74C110 66 132 68 136 76C132 92 126 100 122 112C112 116 108 98 100 92Z','#5F1A22')))+gotas(115,188,K.san,4);
 if(x==='cuello')h+=ap(el(115,180,17,8,'#7A1E3A','class="par"'));
 if(x==='mioma')h+=ap(ci(92,104,15,'#D9C2B2')+ci(136,86,11,'#D9C2B2'));
 if(x==='diu')h+=ap(ln('M98 78H132M115 78V122','#C27B2E',5)+ln('M115 122C116 150 113 190 117 214','#5B6B76',1.6));
 if(x==='sop')h+=[[178,92],[186,88],[196,92],[200,99],[193,104],[183,104],[176,99]].map(q=>ap(ci(...q,3.6,'#7FB3D5'),.25)).join('');
 return svg(232,h+pon(P,r))};
})();
