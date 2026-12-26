/* Prasy · lector de electros: endereza la foto, mide la cuadrícula, separa la tinta y sigue el trazo.
   Todo corre en el teléfono. La foto no sale de aquí. */
(function(G){'use strict';
const L={};const lim=(x,a,b)=>x<a?a:x>b?b:x;
/* matriz que lleva el rectángulo (0..w,0..h) a las cuatro esquinas de la foto */
L.matriz=(q,w,h)=>{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1;
 const g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D;return[(x1-x0+g*x1)/w,(x3-x0+k*x3)/h,x0,(y1-y0+g*y1)/w,(y3-y0+k*y3)/h,y0,g/w,k/h]};
L.endereza=(im,q,W)=>{const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),an=(d(q[0],q[1])+d(q[3],q[2]))/2,al=(d(q[0],q[3])+d(q[1],q[2]))/2;W=W||1800;const H=Math.max(60,Math.min(2600,Math.round(W*al/an))),m=L.matriz(q,W,H),o=new Uint8ClampedArray(W*H*4),s=im.data,w=im.width,h=im.height;
 /* si la foto es más grande que la salida, promedia para no perder el trazo fino */
 const n=an/W>1.5?2:1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let r=0,g=0,b=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=x+(i+.5)/n,Y=y+(j+.5)/n,z=m[6]*X+m[7]*Y+1;let u=(m[0]*X+m[1]*Y+m[2])/z-.5,v=(m[3]*X+m[4]*Y+m[5])/z-.5;u=lim(u,0,w-1.001);v=lim(v,0,h-1.001);const a=u|0,c=v|0,f=u-a,e=v-c,p=(c*w+a)*4,A=(1-f)*(1-e),B=f*(1-e),C=(1-f)*e,D=f*e;r+=s[p]*A+s[p+4]*B+s[p+w*4]*C+s[p+w*4+4]*D;g+=s[p+1]*A+s[p+5]*B+s[p+w*4+1]*C+s[p+w*4+5]*D;b+=s[p+2]*A+s[p+6]*B+s[p+w*4+2]*C+s[p+w*4+6]*D}
  const t=(y*W+x)*4,N=n*n;o[t]=r/N;o[t+1]=g/N;o[t+2]=b/N;o[t+3]=255}
 return{width:W,height:H,data:o}};
/* cuánto se oscurece cada punto respecto al papel de su alrededor; canal 'max' apaga la cuadrícula de color, 'min' la resalta */
const oscuro=(im,min)=>{const w=im.width,h=im.height,s=im.data,c=new Float32Array(w*h);for(let i=0,p=0;i<c.length;i++,p+=4)c[i]=min?Math.min(s[p],s[p+1],s[p+2]):Math.max(s[p],s[p+1],s[p+2]);
 const B=16,bw=Math.ceil(w/B),bh=Math.ceil(h/B);let f=new Float32Array(bw*bh);const H=new Uint16Array(256);
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){H.fill(0);let n=0;for(let j=y*B;j<Math.min(h,y*B+B);j++)for(let i=x*B;i<Math.min(w,x*B+B);i++){H[c[j*w+i]|0]++;n++}let k=255,a=0;for(;k>0&&(a+=H[k])<n*.12;k--);f[y*bw+x]=k}
 for(let v=0;v<3;v++){const g=new Float32Array(f.length);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let a=0,n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<bw&&Y<bh){a+=f[Y*bw+X];n++}}g[y*bw+x]=a/n}f=g}
 const o=new Float32Array(w*h);for(let y=0;y<h;y++){const v=lim((y+.5)/B-.5,0,bh-1.001),b=v|0,e=v-b;for(let x=0;x<w;x++){const u=lim((x+.5)/B-.5,0,bw-1.001),a=u|0,q=u-a,p=b*bw+a,z=(f[p]*(1-q)+f[p+1]*q)*(1-e)+(bh>1?(f[p+bw]*(1-q)+f[p+bw+1]*q)*e:0);o[y*w+x]=lim(1-c[y*w+x]/Math.max(20,z),0,1)}}return o};
const cuantil=(a,q)=>{const H=new Uint32Array(1024);let n=0;for(let i=0;i<a.length;i+=3){H[Math.min(1023,a[i]*1023|0)]++;n++}let k=0,s=0;for(;k<1023&&(s+=H[k])<n*q;k++);return k/1023};
/* lo oscuro que es una línea gruesa de cuadrícula: así un papel de cuadros grises no se confunde con trazo */
const lineas=(d,w,h)=>{const B=22,G=[];for(let y=0;y+B<=h;y+=B){const v=new Float32Array(w);for(let j=0;j<B;j++)for(let x=0;x<w;x++)v[x]+=d[(y+j)*w+x]/B;const o=Array.from(v).sort((a,b)=>a-b);G.push(o[w*.965|0])}return mediana(G)};
L.tinta=im=>{const w=im.width,h=im.height,d=oscuro(im,false),g=Math.max(cuantil(d,.9)*1.05,lineas(d,w,h)*1.15+.02),t=Math.max(g+.1,cuantil(d,.992)),o=new Float32Array(d.length);for(let i=0;i<d.length;i++)o[i]=lim((d[i]-g)/(t-g),0,1);return o};
/* período de la cuadrícula (px por cuadro grande de 5 mm) en cada sentido */
L.rejilla=(im,anc)=>{const w=im.width,h=im.height,d=oscuro(im,true),q=cuantil(d,.93);for(let i=0;i<d.length;i++)if(d[i]>q)d[i]=q;
 const eje=(n,m,at,pri,sg)=>{const M=Math.min(n>>1,Math.ceil(pri*3.3)),A=new Float64Array(M+2),B=26;let ban=0;
  for(let b=0;b+B<=m;b+=B){const v=new Float64Array(n);for(let j=0;j<B;j++)for(let i=0;i<n;i++)v[i]+=at(i,b+j);const R=Math.round(pri*.9),S=new Float64Array(n+1);for(let i=0;i<n;i++)S[i+1]=S[i]+v[i];let e=0;const u=new Float64Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-R),c=Math.min(n,i+R+1);u[i]=v[i]-(S[c]-S[a])/(c-a);e+=u[i]*u[i]}if(e<1e-9)continue;ban++;for(let l=0;l<=M;l++){let s=0;for(let i=0;i<n-l;i++)s+=u[i]*u[i+l];A[l]+=s/e*n/(n-l)}}
  for(let l=0;l<=M;l++)A[l]/=ban||1;const a=x=>{const i=x|0;return i>=M?0:A[i]+(A[i+1]-A[i])*(x-i)};let me=null;
  for(let p=pri/2.2;p<pri*2.2;p*=1.0025){const K=Math.min(3,Math.floor(M/p));let g=0,o=0,f=0,z=0,n5=0,n1=0;for(let k=1;k<=K;k++){g+=a(k*p);n5++}for(let k=0;k<K;k++)for(let i=1;i<5;i++){o+=a(k*p+p*i/5);n1++}for(let k=0;k<K*5;k++)z+=a(p*(k+.5)/5);g/=n5;o/=n1;z/=K*5;const s=(g-o)+.6*(Math.min(g,o)-z)-sg*Math.pow(Math.log(p/pri),2);if(!me||s>me.s)me={p,s,g,o,z}}return me};
 const x=eje(w,h,(i,j)=>d[j*w+i],anc,.22),y=eje(h,w,(i,j)=>d[i*w+j],x.p,.9);const c=lim(Math.min(x.g-x.z,1)*1.6,0,1);
 return{px:x.p/5,py:Math.abs(Math.log(y.p/x.p))<.22?y.p/5:x.p/5,conf:c}};
/* dónde pasa la línea de base de cada fila */
L.filas=(s,w,h,n,mm)=>{const r=Math.max(1,Math.round(1.1*mm)),c=new Float32Array(h),x0=Math.round(w*.04),x1=Math.round(w*.96),st=2;const A=new Uint8Array(h);
 for(let x=x0;x<x1;x+=st){A.fill(0);for(let y=0;y<h;y++)if(s[y*w+x]>.45)A[y]=1;let u=-99;const F=new Uint8Array(h);for(let y=0;y<h;y++){if(A[y])u=y;if(y-u<=r)F[y]=1}u=1e9;for(let y=h-1;y>=0;y--){if(A[y])u=y;if(u-y<=r)F[y]=1}for(let y=0;y<h;y++)c[y]+=F[y]}
 for(let y=0;y<h;y++)c[y]/=(x1-x0)/st;let me={s:-1};
 for(let sp=h/(n+1.6);sp<=h/(n-.35);sp+=2){if(n===1)sp=h*.4;const v=Math.round(sp*.16);for(let o=Math.round(sp*.25);o+sp*(n-1)<h-sp*.18;o+=2){let S=0;const P=[];for(let k=0;k<n;k++){const m=o+k*sp;let b=-1,bi=m;for(let y=Math.max(0,m-v|0);y<=Math.min(h-1,m+v);y++){const q=c[y]-.12*Math.abs(y-m)/v;if(q>b){b=q;bi=y}}S+=Math.min(b,.97);P.push(bi)}if(S>me.s)me={s:S,P,sp}}if(n===1)break}
 return{y:me.P,sep:n>1?me.sp:Math.min(h*.8,45*mm),ok:me.s/n}};
/* sigue el trazo por toda la fila: camino más oscuro y continuo; subir por tinta es barato, por papel es caro */
L.sigue=(s,w,h,yc,sep,mm)=>{const R=Math.round(Math.max(sep*1.05,14*mm)),a=Math.max(0,Math.round(yc-R)),b=Math.min(h-1,Math.round(yc+R)),n=b-a+1,k=7/mm,C=new Float32Array(n),N=new Float32Array(n),D=new Int16Array(n),de=new Int16Array(w*n);
 for(let y=0;y<n;y++)C[y]=-.004*k*Math.abs(y+a-yc)*2;
 for(let x=0;x<w;x++){for(let y=0;y<n;y++){N[y]=C[y];D[y]=y}
  for(let y=1;y<n;y++){const q=s[(y+a)*w+x],c=N[y-1]-(.2-.185*q)*k;if(c>N[y]){N[y]=c;D[y]=D[y-1]}}
  for(let y=n-2;y>=0;y--){const q=s[(y+a)*w+x],c=N[y+1]-(.2-.185*q)*k;if(c>N[y]){N[y]=c;D[y]=D[y+1]}}
  for(let y=0;y<n;y++){C[y]=N[y]+s[(y+a)*w+x]-Math.min(.45,.55*((y+a-yc)/sep)**2);de[x*n+y]=D[y]}}
 let y=0;for(let i=1;i<n;i++)if(C[i]>C[y])y=i;const P=new Float32Array(w),T=new Float32Array(w),a1=new Float32Array(w),b1=new Float32Array(w);
 for(let x=w-1;x>=0;x--){let u=y+a,v=u;const V=s[u*w+x];T[x]=V;if(V>.3){while(u>a&&s[(u-1)*w+x]>.4)u--;while(v<b&&s[(v+1)*w+x]>.4)v++}a1[x]=u;b1[x]=v;P[x]=(u+v)/2;y=de[x*n+y]}
 const g=Array.from(b1.map((q,i)=>q-a1[i])).filter((q,i)=>T[i]>.3).sort((p,q)=>p-q),hw=(g[g.length*.35|0]||2)/2,O=new Float32Array(w);
 for(let x=0;x<w;x++){const l=b1[x]-a1[x];if(l>4*hw+1){const p=P[Math.max(0,x-1)],q=P[Math.min(w-1,x+1)],p2=P[Math.max(0,x-3)],q2=P[Math.min(w-1,x+3)],c=P[x];O[x]=(c<=p&&c<=q&&(p2>c+hw||q2>c+hw))?a1[x]+hw:(c>=p&&c>=q&&(p2<c-hw||q2<c-hw))?b1[x]-hw:c}else O[x]=P[x]}
 return{y:O,t:T}};
/* desde y hasta dónde hay trazo de verdad; se salta la señal de calibración del principio */
L.limites=(tz,w,mm,s,h)=>{const bo=Math.round(1.2*mm);const v=Math.round(4*mm),p=new Float32Array(w+1);for(let x=0;x<w;x++){let c=0;for(const t of tz)c+=t.t[x]>.35;p[x+1]=p[x]+(x>=bo&&x<w-bo&&c>=tz.length*.6?1:0)}let a=0,b=w-1;while(a<w-v&&(p[a+v]-p[a])<v*.85)a++;while(b>v&&(p[b+1]-p[b+1-v])<v*.85)b--;
 /* la señal de calibración es una meseta a 10 mm sobre la línea de base */
 for(const lado of[1,-1]){const F=[];for(const t of tz){const me=mediana(t.y.slice(a,b));let r=0,fin=-1;for(let i=-9*mm;i<15*mm;i++){const x=lado>0?a+i|0:b-i|0;if(x<0||x>=w)continue;let q=0;for(let y=Math.max(0,me-11.5*mm|0);y<Math.max(0,me-8.5*mm);y++)if(s[y*w+x]>.45)q++;if(q>0&&q<2.2*mm){r++;if(r>2.6*mm)fin=x}else r=0}if(fin>=0)F.push(fin)}if(F.length>=Math.max(1,tz.length*.5)){const x=mediana(F);if(lado>0)a=Math.max(a,Math.round(x+1.6*mm));else b=Math.min(b,Math.round(x-1.6*mm))}}
 return[a,b]};
const mediana=a=>{const b=Array.from(a).sort((p,q)=>p-q);return b.length?b[b.length>>1]:0};L.mediana=mediana;
/* trozo de trazo → milivoltios a 100 muestras por segundo */
L.senal=(t,x0,x1,px,py,vel,gan,hz)=>{hz=hz||100;const n=Math.floor((x1-x0)/px/vel*hz),A=new Float32Array(n),Z=new Float32Array(n),o=new Float32Array(n),r=px*vel/hz;for(let i=0;i<n;i++){const u=x0+i*r,v=u+r;let s=0,c=0,mi=1e9,ma=-1e9;for(let x=Math.floor(u);x<=Math.min(t.y.length-1,Math.ceil(v)-1);x++){const y=t.y[Math.max(0,x)];s+=y;c++;if(y<mi)mi=y;if(y>ma)ma=y}o[i]=s/c;A[i]=mi;Z[i]=ma}
 {const c=o.slice();for(let i=1;i<n-1;i++)if(Z[i]-A[i]>.7*py){if(c[i]<c[i-1]&&c[i]<c[i+1])o[i]=A[i];else if(c[i]>c[i-1]&&c[i]>c[i+1])o[i]=Z[i]}}
 const b=mediana(o);for(let i=0;i<n;i++)o[i]=(b-o[i])/py/gan;return o};
L.FOR={'3x4+1':{n:4,c:4,d:[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']],t:1},'3x4':{n:3,c:4,d:[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']],t:0},'6x2':{n:6,c:2,d:[['I','V1'],['II','V2'],['III','V3'],['aVR','V4'],['aVL','V5'],['aVF','V6']],t:0},'6x2+1':{n:7,c:2,d:[['I','V1'],['II','V2'],['III','V3'],['aVR','V4'],['aVL','V5'],['aVF','V6']],t:1},'12x1':{n:12,c:1,d:'I II III aVR aVL aVF V1 V2 V3 V4 V5 V6'.split(' ').map(x=>[x]),t:0},'1':{n:1,c:1,d:[],t:1}};
L.DER='I II III aVR aVL aVF V1 V2 V3 V4 V5 V6'.split(' ');
/* latidos: energía de la pendiente sumada en todas las filas, que comparten el mismo reloj */
L.latidos=(S,hz)=>{hz=hz||100;const n=Math.min(...S.map(s=>s.length)),e=new Float32Array(n);for(const s of S){const d=new Float32Array(n);let m=0;for(let i=2;i<n-2;i++){d[i]=Math.abs(2*(s[i+2]-s[i-2])+s[i+1]-s[i-1])}const o=Array.from(d).sort((a,b)=>a-b);m=o[n*.985|0]||1;for(let i=0;i<n;i++)e[i]+=Math.min(1.3,d[i]/m)/S.length}
 const v=Math.round(.05*hz),g=new Float32Array(n);let a=0;for(let i=0;i<n+v;i++){if(i<n)a+=e[i];if(i>=2*v+1)a-=e[i-2*v-1];if(i>=v)g[i-v]=a/(2*v+1)}
 const P=[];const o=Array.from(g).sort((x,y)=>x-y),u=o[n*.5|0]+(o[n*.975|0]-o[n*.5|0])*.42,rf=Math.round(.24*hz);for(let i=1;i<n-1;i++)if(g[i]>u&&g[i]>=g[i-1]&&g[i]>g[i+1]){if(P.length&&i-P[P.length-1]<rf){if(g[i]>g[P[P.length-1]])P[P.length-1]=i}else P.push(i)}
 return P};
L.ritmo=(P,hz)=>{hz=hz||100;const R=[];for(let i=1;i<P.length;i++)R.push((P[i]-P[i-1])/hz);if(!R.length)return null;const m=mediana(R),me=R.reduce((a,b)=>a+b,0)/R.length;const irr=R.filter(r=>Math.abs(r-m)>m*.13).length/R.length,pa=Math.max(...R),hu=irr<=.12&&R.length>3&&pa>1.7*m,B=hu?R.filter(r=>r<=1.7*m):R;/* ritmo parejo con un hueco: la frecuencia sale de los demás latidos y el hueco se avisa */return{fc:60*B.length/B.reduce((a,b)=>a+b,0),rr:R,m,hueco:hu?pa:0,irr,sd:Math.sqrt(R.reduce((a,r)=>a+(r-me)**2,0)/R.length)/me}};
/* red neuronal: mismas cuentas que en el entrenamiento */
L.red=buf=>{const dv=new DataView(buf),n=dv.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n)));let p=4+n;const T={};for(const[k,d,e]of J.p){const c=d.reduce((a,b)=>a*b,1),q=new Int8Array(buf,p,c),f=new Float32Array(c),m=c/d[0];for(let i=0;i<c;i++)f[i]=q[i]*e[i/m|0];T[k]={d,f};p+=c}J.T=T;return J};
const conv=(x,c,n,W,B,b,k,s)=>{const m=Math.ceil(n/s),o=new Float32Array(b*m),P=k>>1;for(let q=0;q<b;q++)for(let i=0;i<m;i++){let a=B[q];const u=i*s-P;for(let j=0;j<c;j++){const w=(q*c+j)*k,f=j*n;for(let t=Math.max(0,-u);t<k&&u+t<n;t++)a+=W[w+t]*x[f+u+t]}o[q*m+i]=a}return[o,m]};
const rama=(T,pre,N,x,c,n)=>{for(let i=0;i<N;i++){const A=T[pre+i+'.c.w'],B=T[pre+i+'.c2.w'],b=A.d[0],s=i===N-1?1:2;let[h,m]=conv(x,c,n,A.f,T[pre+i+'.c.b'].f,b,A.d[2],s);for(let j=0;j<h.length;j++)if(h[j]<0)h[j]=0;const[g]=conv(h,b,m,B.f,T[pre+i+'.c2.b'].f,b,B.d[2],1);for(let j=0;j<h.length;j++)h[j]=Math.max(0,h[j]+g[j]);x=h;c=b;n=m}const o=[];for(let j=0;j<c;j++){let s=0;for(let i=0;i<n;i++)s+=x[j*n+i];o.push(s/n)}for(let j=0;j<c;j++){let s=-1e9;for(let i=0;i<n;i++)s=Math.max(s,x[j*n+i]);o.push(s)}return o};
const den=(x,W,B)=>{const b=W.d[0],a=W.d[1],o=new Float32Array(b);for(let i=0;i<b;i++){let s=B.f[i];for(let j=0;j<a;j++)s+=W.f[i*a+j]*x[j];o[i]=s}return o};
L.piensa=(J,der,tira)=>{const x=new Float32Array(3000),t=new Float32Array(1000),m=new Float32Array(13);L.DER.forEach((d,i)=>{const s=der[d];if(!s||s.length<180)return;m[i]=1;const b=mediana(s);for(let j=0;j<250;j++)x[i*250+j]=lim((j<s.length?s[j]:b)-b,-4,4)});if(tira&&tira.length>600){m[12]=1;const b=mediana(tira);for(let j=0;j<1000;j++)t[j]=lim((j<tira.length?tira[j]:b)-b,-4,4)}
 const h=Float32Array.from([...rama(J.T,'a.',4,x,12,250),...rama(J.T,'b.',5,t,1,1000),...m]),f=den(h,J.T['f.w'],J.T['f.b']).map(v=>Math.max(0,v)),o=den(f,J.T['o.w'],J.T['o.b']),P={},n=J.cl.length;J.cl.forEach((c,i)=>P[c]=1/(1+Math.exp(-o[i])));const M=J.mu.map((u,i)=>u+J.es[i]*o[n+i]);return{P,pr:M[0],qrs:M[1],qt:M[2],st:Object.fromEntries(L.DER.map((d,i)=>[d,m[i]?M[3+i]:null])),hay:m}};
/* de la foto a las señales */
L.lee=(im,o)=>{const F=L.FOR[o.f],w=im.width,h=im.height,s=o.tinta||L.tinta(im),anc=w*.93/(F.c===1&&F.n===1?(o.anc||40):50)*(o.vel===50?.5:1),g=o.rej||L.rejilla(im,anc),f=o.filas?{y:o.filas,sep:o.sep}:L.filas(s,w,h,F.n,g.py),tz=f.y.map(y=>L.sigue(s,w,h,y,f.sep,g.py)),x=o.lim||L.limites(tz,w,g.px,s,h);
 const vel=o.vel||25,gan=o.gan||10;if(!o.lim&&F.n>1){const N=Math.round(10*vel*g.px);if(x[1]-x[0]>N*1.03){let me=-1,m0=x[0],c=0;const v=i=>{let q=0;for(const t of tz)q+=t.t[i]>.35;return q};for(let i=x[0];i<x[0]+N;i++)c+=v(i);for(let i=x[0];;i++){if(c>me){me=c;m0=i}if(i+N>=x[1])break;c+=v(i+N)-v(i)}x[0]=m0;x[1]=m0+N}}const der={};const an=(x[1]-x[0])/F.c,b=.06*vel*g.px;F.d.forEach((r,i)=>r.forEach((d,j)=>{der[d]=L.senal(tz[i],x[0]+j*an+b,x[0]+(j+1)*an-b,g.px,g.py,vel,gan)}));
 const tod=tz.map(t=>L.senal(t,x[0],x[1],g.px,g.py,vel,gan));let ti=F.t&&(o.tira||'II')==='II'?tod[F.n-1]:F.c===1&&der.II?tod[1]:null;
 const P=L.latidos(tod),cal=tz.map(t=>{let c=0,n=0;for(let i=x[0];i<x[1];i++){c+=t.t[i]>.35;n++}return c/n});
 return{col:F.c,tinta:s,rej:g,filas:f.y,sep:f.sep,lim:x,tz:tz.map(t=>t.y),der,tira:ti,todas:tod,lat:P,ritmo:L.ritmo(P),cal,seg:(x[1]-x[0])/g.px/vel}};
/* esquinas del papel: la mancha clara más grande; si no convence, un margen chico */
L.esquinas=im=>{const w=im.width,h=im.height,s=im.data,B=Math.max(4,Math.round(Math.max(w,h)/160)),W=w/B|0,H=h/B|0,c=new Float32Array(W*H),d=.025,fin=[[w*d,h*d],[w*(1-d),h*d],[w*(1-d),h*(1-d)],[w*d,h*(1-d)]];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=0,n=0;for(let j=0;j<B;j+=2)for(let i=0;i<B;i+=2){const p=((y*B+j)*w+x*B+i)*4;a+=Math.max(s[p],s[p+1],s[p+2]);n++}c[y*W+x]=a/n}
 const Z=new Float32Array(256);for(const v of c)Z[Math.min(255,v|0)]++;let me=0,u=128,T=c.length,S=0;for(let i=0;i<256;i++)S+=i*Z[i];let a=0,b=0;for(let i=0;i<256;i++){a+=Z[i];b+=i*Z[i];if(!a||a===T)continue;const q=a*(T-a)*((b/a)-(S-b)/(T-a))**2;if(q>me){me=q;u=i}}
 const v=new Uint8Array(W*H),K=[(H>>1)*W+(W>>1)];let n=0;const E=[[1e9],[-1e9],[-1e9],[1e9]];if(c[K[0]]<=u)return{q:fin,ok:false};v[K[0]]=1;
 while(K.length){const k=K.pop(),x=k%W,y=k/W|0;n++;const m=x+y,z=x-y;if(m<E[0][0])E[0]=[m,x,y];if(z>E[1][0])E[1]=[z,x+1,y];if(m>E[2][0])E[2]=[m,x+1,y+1];if(z<E[3][0])E[3]=[z,x,y+1];for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const q=Y*W+X;if(!v[q]&&c[q]>u){v[q]=1;K.push(q)}}}
 const q=E.map(e=>[e[1]*B,e[2]*B]);let ar=0;q.forEach((p,i)=>{const r=q[(i+1)%4];ar+=p[0]*r[1]-r[0]*p[1]});ar=Math.abs(ar/2)/(w*h);return ar>.3&&n*B*B>ar*w*h*.86&&ar<.985?{q,ok:true}:{q:fin,ok:false}};
const DP=(s,r)=>{const o=[];for(const p of r)if(p>=6&&p<s.length-10){let a=0;for(let i=-4;i<=5;i++)a+=s[p+i];let b=[];for(let i=-14;i<-7;i++)if(p+i>=0)b.push(s[p+i]);const m=b.length?mediana(b):0;o.push(a/10-m)}return o.length?mediana(o):null};
const suyos=(r,d)=>{const F=Object.values(L.FOR).find(f=>f.d.length&&f.d.some(x=>x.includes(d))&&f.d[0].length===r.col),n=r.col,c=F.d.find(x=>x.includes(d)).indexOf(d),t=r.todas[0].length/n;return r.lat.map(p=>p-Math.round(c*t+6)).filter(p=>p>-1&&p<r.der[d].length)};
/* eje del QRS con las áreas netas de I y aVF */
L.eje=r=>{if(!r.der.I||!r.der.aVF)return null;const a=DP(r.der.I,suyos(r,'I')),b=DP(r.der.aVF,suyos(r,'aVF'));if(a==null||b==null||Math.hypot(a,b)<.03)return null;return Math.round(Math.atan2(b*1.155,a)*180/Math.PI)};
/* ST medido sobre el trazo: 60 ms después del final del QRS, respecto al segmento antes del QRS */
L.stm=r=>{const o={};for(const d of L.DER){if(!r.der[d])continue;const s=r.der[d],v=[];for(const p of suyos(r,d))if(p>=12&&p<s.length-14){const b=mediana(s.slice(p-9,p-5));v.push(mediana(s.slice(p+9,p+13))-b)}o[d]=v.length?mediana(v):null}return o};
G.LEE=L;if(typeof module!=='undefined')module.exports=L})(typeof self!=='undefined'?self:globalThis);
