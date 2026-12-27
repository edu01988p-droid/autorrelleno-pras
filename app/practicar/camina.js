/* Prasy · persona en 3D que camina. Cuerpo: BodyParts3D (CC BY 4.0), vestido y articulado en web_nueva_fuentes/ilustra/persona.py.
   Unidades: decímetros. X izquierda de la persona, -Y adelante, Z arriba. */
(()=>{'use strict';
const TAU=Math.PI*2,G=Math.PI/180,SU=-.93,lim=(x,a,b)=>x<a?a:x>b?b:x,sua=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* ── matrices 4×4 por columnas ── */
const por=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let f=0;f<4;f++)o[c*4+f]=a[f]*b[c*4]+a[4+f]*b[c*4+1]+a[8+f]*b[c*4+2]+a[12+f]*b[c*4+3];return o};
const giro=(x,y,z)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);/* Ry·Rx·Rz */
 return[c*e+d*b*f,a*f,-d*e+c*b*f,0,-c*f+d*b*e,a*e,d*f+c*b*e,0,d*a,-b,c*a,0,0,0,0,1]};
const en=(p,r,t=[0,0,0])=>{const m=Float32Array.from(r);for(let i=0;i<3;i++)m[12+i]=p[i]+t[i]-(r[i]*p[0]+r[4+i]*p[1]+r[8+i]*p[2]);return m};
const pt=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
/* giro alrededor del propio hueso */
const eje=(a,b,g)=>{let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=Math.hypot(x,y,z),c=Math.cos(g*G),s=Math.sin(g*G),t=1-c;x/=l;y/=l;z/=l;return new Float32Array([t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1])};
/* ── curvas normales del paso (0 = apoya el talón) ── */
const HIP=[30,25,14,4,-5,-10,-3,14,27,32],KNE=[5,17,15,8,5,12,38,62,45,14],ANK=[0,-5,3,7,10,4,-17,-8,0,1];
const cur=(a,p)=>{p=((p%1)+1)%1*10;const i=Math.floor(p),f=p-i,q=j=>a[(i+j+10)%10];return q(0)+.5*f*(q(1)-q(-1)+f*(2*q(-1)-5*q(0)+4*q(1)-q(2)+f*(3*(q(0)-q(1))+q(2)-q(-1))))};
const azar=(n,k)=>{const s=Math.sin(n*127.1+k*311.7)*43758.5453;return(s-Math.floor(s))*2-1};
const N={h:[1,0],k:[1,0],a:[1,0],circ:0,rot:0},B=[24,0,8,0];
/* esqueleto: devuelve matrices, puntos de los pies y cuánto apoya cada uno */
function pose(H,g,t){const J=H.J,M=H.M,o={},ru=g.ru||0,nz=k=>ru*(Math.sin(t*5.1+k)+.8*Math.sin(t*8.7+k*2.3));
 const fas=l=>{if(!g.ap)return t+(l==='L'?.5:0);const u=t-(l==='L'?.38:0),n=Math.floor(u),q=u-n,a=l==='R'?.44:.74;return n+(q<a?q/a*.6:.6+(q-a)/(1-a)*.4)};
 const P={R:fas('R'),L:fas('L')},lado=Math.cos((P.R-.3)*TAU),gir=Math.cos(P.R*TAU),PO={},rit=g.paso==null?1:g.paso;
 const pon=(n,x,y,z,hj,tw)=>{const i=J[n],R=giro(x*G,y*G,z*G),m=en(i.p,hj?por(R,eje(i.p,J[hj].p,tw)):R);M[i.i]=i.d<0?m:por(M[i.d],m)};
 const cae=(g.cae||3)*lado,mec=(g.mece||2.2)*lado*.7+nz(5)*2.6,lat=-(g.lat==null?.2:g.lat)*lado-nz(7)*.12,pel=[(g.pel||3),cae,4*gir*rit];
 /* pelvis provisional; la altura sale de la pierna que apoya */
 let raiz=en(J.pelvis.p,giro(pel[0]*G,pel[1]*G,pel[2]*G),[lat,0,0]);M[J.pelvis.i]=raiz;
 const pier=(l,ex,ad)=>{const q=PO[l],s=l==='L'?1:-1;pon('muslo'+l,-(q.h+ex)-pel[0],ad-cae,s*q.rot);pon('pierna'+l,q.k+2*ex,0,0);pon('pie'+l,-(q.a+ex),0,s*2);
  const m=M[J['pie'+l].i],in_=Math.atan2(-m[6],Math.hypot(m[4],m[5]));/* + = talón arriba */
  const pitch=Math.asin(lim(m[6],-1,1));/* eje Y del pie: +z atrás = punta abajo */
  const dob=q.ap?lim(pitch/G,0,q.dmax):lim(pitch/G*.25,0,8);pon('dedos'+l,-dob,0,0);
  const D=M[J['dedos'+l].i],x=s*.93,pp=[pt(m,[s*.72,-.42,SU]),pt(m,[s*.97,-1.82,SU]),pt(D,[s*1.02,-2.38,SU+.05])];return{pp,z:Math.min(pp[0][2],pp[1][2],pp[2][2]),tob:pt(m,J['pie'+l].p)}};
 for(const l of['R','L']){const m={...N,...(g[l]||{})},p=P[l],q=p-Math.floor(p),vu=q>.58?Math.sin((q-.58)/.42*Math.PI):0,n=Math.floor(p),s=l==='L'?1:-1;let h=cur(HIP,p)*m.h[0]+m.h[1]+nz(l==='R'?0:2)*3.5,k=cur(KNE,p)*m.k[0]+m.k[1],a=cur(ANK,p)*m.a[0]+m.a[1];
  if(m.este){h+=vu*20;k+=vu*24;const c=q>.5?sua(.5,.64,q):1-sua(.0,.16,q);a=a*(1-c)-30*c}
  const w=q<.1?sua(0,.1,q):q<.5?1:1-sua(.5,.6,q),b0=(g.base==null?.42:g.base),ir=i=>b0+ru*.42*azar(i,l==='L'?1:2),av=sua(.6,1,q),bx=ir(n)*(1-av)+ir(n+1)*av+(m.circ+(g.abre||0))*vu;
  PO[l]={h,k:Math.max(1,k),a,rot:-5+(m.rot||0),w,vu,q,ap:q<.62,dmax:42,x:s*bx,ex:0,ad:0,alza:(g.alza==null?.1:g.alza)*vu*(m.roza?0:1)}}
 const sw=PO.R.w+PO.L.w||1;for(const l of'RL')PO[l].w/=sw;
 /* separación de los pies: se busca el ángulo que deja el tobillo en su sitio */
 const ajusta=(l,ex)=>{const q=PO[l];let r;for(let i=0;i<4;i++){r=pier(l,ex,q.ad);const c=pt(M[J['muslo'+l].i],J['muslo'+l].p),e=q.x-r.tob[0],L=Math.max(3,c[2]-r.tob[2]);q.ad=lim(q.ad-Math.atan2(e,L)/G,-28,28);if(Math.abs(e)<.01)break}return r};
 let alt=0;for(const l of'RL'){const q=PO[l];q.r=ajusta(l,0);alt+=q.w*q.r.z}
 /* si un pie quedaría bajo el suelo y el otro en el aire, manda el que apoya */
 const sube=-alt-(g.agacha||0);raiz=en(J.pelvis.p,giro(pel[0]*G,pel[1]*G,pel[2]*G),[lat,0,sube]);M[J.pelvis.i]=raiz;
 for(const l of'RL'){const q=PO[l],mt=q.alza;let ex=0,r=ajusta(l,0);const f=r.z-mt;
  if(f<0||q.w>.04){let a=f<0?0:-Math.min(q.k/2-.5,16),b=f<0?34:0;/* flexiona o estira hasta tocar */
   for(let i=0;i<9;i++){ex=(a+b)/2;r=pier(l,ex,q.ad);if(r.z<mt)a=ex;else b=ex}const c=f<0?1:sua(.04,.3,q.w);ex*=c;r=ajusta(l,ex)}
  q.r=r;q.ex=ex}
 /* tronco, cabeza y brazos */
 const tr=(g.tr||2)+nz(4)*1.8,cab=g.cab||0,lor=g.lor||0;pon('lumbar',tr*.45-pel[0]-lor*.6,-cae-mec*.5,-pel[2]*1.2);pon('torax',tr*.55-lor*.4,-mec*.5,-4*gir*rit*1.1);pon('cuello',(g.mira?-tr*.35:0)+cab*.45,mec*.45,3*gir*rit);pon('cabeza',(g.mira?-tr*.3:0)+cab*.55,mec*.35,2*gir*rit);
 for(const l of['R','L']){const s=l==='L'?1:-1,q=(g.br&&g.br[l])||B,ot=cur(HIP,P[l==='R'?'L':'R'])*((g[l==='R'?'L':'R']||N).h||[1,0])[0],m=g.mano&&g.mano[l],y=q[4]||0;
  pon('brazo'+l,-(q[0]*(ot-10)/24+q[1])+5,s*(8-q[3]),0,'ante'+l,s*(12+y));pon('ante'+l,-(q[2]+Math.max(0,q[0]*(ot-10)/60)),-s*3,0,'mano'+l,s*(34+y*.3));pon('mano'+l,-(m?m[0]:4),0,0,'nud'+l,s*20);pon('nud'+l,-(m?m[1]:16),0,0);pon('fal'+l,-(m?m[2]:22),0,0)}
 o.pies=PO;o.sube=sube;return o}
/* ── dibujo ── */
const VS=`#version 300 es
precision highp float;layout(location=0)in vec3 p;layout(location=1)in vec4 n;layout(location=2)in vec4 j;layout(location=3)in vec4 w;
uniform mat4 H[23];uniform mat4 V,S;out vec3 P,Q,N,NB;out vec4 L;flat out int M;
void main(){mat4 m=H[int(j.x)]*w.x+H[int(j.y)]*w.y+H[int(j.z)]*w.z+H[int(j.w)]*w.w;vec4 q=m*vec4(p,1.);P=q.xyz;Q=p;NB=n.xyz;N=mat3(m)*n.xyz;L=S*q;M=int(n.w*127.+.5);gl_Position=V*q;}`;
const RUI=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const SOM=`uniform highp sampler2DShadow D;float som(vec4 l,float b){vec3 c=l.xyz/l.w*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.)return 1.;c.z-=b;float s=0.;for(int i=-2;i<=2;i++)for(int k=-2;k<=2;k++)s+=texture(D,vec3(c.xy+vec2(i,k)*1.3/1024.,c.z));return s/25.;}`;
const FS=`#version 300 es
precision highp float;in vec3 P,Q,N,NB;in vec4 L;flat in int M;uniform vec3 O,K;uniform float R;out vec4 o;${RUI}${SOM}
float pl(vec3 q){return ru(vec3(q.x*1.5,q.y*1.5,q.z*.8))*.62+ru(vec3(q.x*2.9,q.y*2.9,q.z*2.1)+7.)*.38;}
void main(){vec3 n=normalize(N),v=normalize(O-P),c;float ru_=.6,br=.0,sss=0.,ve=0.;vec3 q=Q;
 if(M==0){c=mix(vec3(.60,.335,.215),vec3(.52,.27,.165),ru(q*3.2)*.8);float f=smoothstep(13.9,14.2,q.z)*smoothstep(-1.2,-1.65,q.y);c=mix(c,vec3(.64,.31,.21),f*.35);
  float lz=q.z-14.49,la=1.-length(vec2(q.x/.25,lz/.085));if(q.y<-1.6)c=mix(c,vec3(.42,.15,.13),clamp(la*2.2,0.,.75));
  float nu=smoothstep(.35,.0,abs(length(q.xz-vec2(sign(q.x)*.8,3.85))-.3))*step(q.y,-1.1)*step(2.5,q.z)*step(q.z,5.);c*=1.-.1*nu;ru_=.5;br=.32;sss=.5;
  float me=1.05+.012*sin(q.z*70.);if(q.z<me+.0){c=vec3(.86,.88,.9)*(.93+.07*sin(q.x*46.+q.y*46.));ru_=.95;br=.03;sss=0.;if(q.z>.82&&q.z<.92)c=vec3(.78,.20,.13);}}
 else if(M==1||M==2){float e=.02,a=pl(q);vec3 g=vec3(pl(q+vec3(e,0,0)),pl(q+vec3(0,e,0)),pl(q+vec3(0,0,e)))-a;g/=e;g-=n*dot(n,g);n=normalize(n-g*(M==1?.13:.11));float t=.96+.04*sin(q.z*120.)*sin((q.x+q.y)*120.);
  if(M==1){c=vec3(.036,.20,.315);float cu=length(vec2(q.x/.98,(q.y+.62)/.98));c=mix(c,vec3(.92,.95,.96),smoothstep(.13,.09,abs(cu-1.02))*step(13.2,q.z));if(abs(q.x)>1.6&&q.z>10.4){}}
  else{c=vec3(.052,.085,.15);float ba=smoothstep(.17,.14,abs(abs(atan(q.y+.72,abs(q.x)-.0))-.0));c=mix(c,vec3(.9,.93,.95),ba*step(q.z,8.55)*.9);if(q.z<5.5)c*=1.35;}
  c*=t;ru_=.88;br=.04;ve=.25;}
 else if(M==3){float su=smoothstep(-.70,-.73,q.z);c=mix(vec3(.80,.83,.86),vec3(.93,.94,.95),su);if(su<.5){float pn=smoothstep(-1.85,-1.95,q.y);c=mix(c,vec3(.70,.74,.78),pn);float co=step(abs(sin(q.y*17.)),.35)*step(-1.62,q.y)*step(q.y,-.95)*step(.75,NB.z);c=mix(c,vec3(.97),co);float tl=smoothstep(-.12,-.2,-q.y-.45)*step(-.55,q.z);c=mix(c,vec3(.78,.20,.13),step(-.62,q.y)*step(-.6,q.z)*step(q.z,.1));}ru_=.55;br=.18;}
 else if(M==4){float s=ru(vec3(q.x*38.,q.y*38.,q.z*5.));c=vec3(.030,.020,.016)*(1.+s*1.3);ru_=.42;br=.35;}
 else if(M==5){c=vec3(.82,.80,.77);ru_=.1;br=.8;}else{c=vec3(.10,.05,.03);float d=length(vec2(abs(q.x)-.3,q.z-15.177));c*=step(.045,d);ru_=.1;br=.9;}
 float s=som(L,.0022),d=max(dot(n,K),0.),wd=sss>0.?max((dot(n,K)+.28)/1.28,0.):d;vec3 h=normalize(K+v);float sp=pow(max(dot(n,h),0.),mix(90.,8.,ru_))*br;
 float ci=n.z*.5+.5,ro=pow(1.-max(dot(n,v),0.),3.);float oc=mix(.55,1.,smoothstep(-.9,1.6,P.z));
 vec3 A=mix(vec3(.13,.15,.20),vec3(.40,.47,.56),ci)*oc;vec3 lu=vec3(1.45,1.36,1.24)*mix(d*s,wd*mix(.35,1.,s),sss);vec3 re=max(dot(n,normalize(vec3(-K.x,-K.y*.4,.25))),0.)*vec3(.20,.27,.36);
 vec3 u=c*(A+lu+re)+sp*s*vec3(1.,.96,.9)*1.2+ro*(vec3(.30,.42,.55)*(.35+ve)+c*.4)*ci;if(sss>0.)u+=c*vec3(.35,.06,.03)*(1.-s)*.25;
 u=u*(2.51*u+.03)/(u*(2.43*u+.59)+.14);o=vec4(pow(u,vec3(1./2.2)),1.);}`;
const VG=`#version 300 es
layout(location=0)in vec2 p;uniform mat4 V,S;out vec3 P;out vec4 L;void main(){P=vec3(p*vec2(16.,16.),0.);L=S*vec4(P,1.);gl_Position=V*vec4(P,1.);}`;
const FG=`#version 300 es
precision highp float;in vec3 P;in vec4 L;uniform float U;uniform vec4 HU[14];uniform float FA;out vec4 o;${RUI}${SOM}
float pie(vec2 q){float a=length((q-vec2(.05,-.62))*vec2(1.9,1.25))-.78,b=length((q-vec2(-.03,.66))*vec2(2.25,1.7))-.72,m=length((q-vec2(.02,.1))*vec2(2.9,1.))-.72;return min(min(a,b),m);}
void main(){vec3 c=vec3(.055,.125,.20);vec2 g=vec2(P.x,P.y-U);vec2 e=abs(fract(g/6.+.5)-.5)*6.;float a=fwidth(g.x)+fwidth(g.y),l=1.-smoothstep(.03,.03+a,min(e.x,e.y));c+=vec3(.05,.10,.145)*l;c*=.95+.1*ru(vec3(g*1.3,0.));
 for(int i=0;i<14;i++){vec4 h=HU[i];if(h.w==0.)continue;vec2 d=vec2(P.x,P.y)-h.xy;float s=sin(h.z),k=cos(h.z);vec2 q=vec2(d.x*k+d.y*s,-d.x*s+d.y*k);q.x*=sign(h.w);float f=1.-smoothstep(-.03,.05,pie(q*vec2(1.18,1.)));float r=.75+.25*step(.0,sin(q.y*26.));c=mix(c,h.w<0.?vec3(1.,.77,.24):vec3(.45,.76,.92),f*r*.8*min(abs(h.w),1.));}
 float s=som(L,.0015);c*=mix(.32,1.,s);float r=length(P.xy*vec2(1.,FA));o=vec4(c,1.)*(1.-smoothstep(5.5,13.,r));}`;
class Cuerpo{
 constructor(b){const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));let a=4+n;const V=h.n;this.nt=h.t*3;this.e=h.e;const P=new Int16Array(b,a,V*3);a+=V*6+(V%2?2:0);const N_=new Int8Array(b,a,V*4);a+=V*4;const I=new Uint8Array(b,a,V*4);a+=V*4;const W=new Uint8Array(b,a,V*4);a+=V*4;const F=new Uint16Array(b,a,h.t*3);
  this.J={};h.j.forEach((q,i)=>this.J[q[0]]={i,d:q[1],p:q.slice(2)});this.M=h.j.map(()=>new Float32Array(16));this.nh=h.j.length;
  const c=this.c=document.createElement('canvas'),g=this.g=c.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g)throw Error('sin webgl2');
  const pr=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(q));g.attachShader(p,q)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0,k=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<k;i++){const x=g.getActiveUniform(p,i).name.replace('[0]','');u[x]=g.getUniformLocation(p,x)}return{p,u}};
  this.pc=pr(VS,FS);this.ps=pr(VS.replace('gl_Position=V*q','gl_Position=S*q'),'#version 300 es\nprecision lowp float;out vec4 o;void main(){o=vec4(1);}');this.pg=pr(VG,FG);
  const va=this.va=g.createVertexArray();g.bindVertexArray(va);const bu=(d,l,t,k,z,nor)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,k,t,nor,z,0)};
  const pf=new Float32Array(V*3);for(let i=0;i<V*3;i++)pf[i]=P[i]/h.e;bu(pf,0,g.FLOAT,3,0,false);bu(N_,1,g.BYTE,4,0,true);bu(I,2,g.UNSIGNED_BYTE,4,0,false);bu(W,3,g.UNSIGNED_BYTE,4,0,true);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,F,g.STATIC_DRAW);
  this.vg=g.createVertexArray();g.bindVertexArray(this.vg);bu(new Float32Array([-1,-1,1,-1,-1,1,1,1]),0,g.FLOAT,2,0,false);g.bindVertexArray(null);
  const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,1024,1024);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE]])g.texParameteri(g.TEXTURE_2D,a,b);this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,t,0);g.bindFramebuffer(g.FRAMEBUFFER,null);
  this.H=new Float32Array(16*this.nh)}
 /* yaw: 0 de frente, 90 lado derecho de la persona */
 pinta(w,h,yaw,sue,hue,al=20.6){const g=this.g,c=this.c;w=Math.max(2,Math.round(w));h=Math.max(2,Math.round(h));if(c.width!==w||c.height!==h){c.width=w;c.height=h}this.M.forEach((m,i)=>this.H.set(m,i*16));
  const mira=(o,a,ar=[0,0,1])=>{let z=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],l=Math.hypot(...z);z=z.map(q=>q/l);let x=[ar[1]*z[2]-ar[2]*z[1],ar[2]*z[0]-ar[0]*z[2],ar[0]*z[1]-ar[1]*z[0]];l=Math.hypot(...x);x=x.map(q=>q/l);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],d=v=>-(v[0]*o[0]+v[1]*o[1]+v[2]*o[2]);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1]};
  const a=yaw*G,at=[0,-.4,7.95],as=w/h,fv=16*G,f=1/Math.tan(fv/2),D=Math.max(al/2,8.2/as)*f*1.02,o=[at[0]-Math.sin(a)*D,at[1]-Math.cos(a)*D,at[2]+D*.15],n=10,F=420,V=por([f/as,0,0,0,0,f,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0],mira(o,at));
  const b=a+.72,K=[-Math.sin(b)*.62,-Math.cos(b)*.62,.80],kl=Math.hypot(...K);K.forEach((q,i)=>K[i]=q/kl);const lo=[at[0]+K[0]*30,at[1]+K[1]*30,8+K[2]*30],S=por([1/11,0,0,0,0,1/11,0,0,0,0,-2/44,0,0,0,-34*2/44+0,1],mira(lo,[0,-.4,8]));S;
  g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,1024,1024);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(this.ps.p);g.uniformMatrix4fv(this.ps.u.H,false,this.H);g.uniformMatrix4fv(this.ps.u.S,false,S);g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.nt,g.UNSIGNED_SHORT,0);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  let p=this.pg;g.useProgram(p.p);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniformMatrix4fv(p.u.V,false,V);g.uniformMatrix4fv(p.u.S,false,S);g.uniform1f(p.u.U,sue%600);g.uniform1f(p.u.FA,1);const q=new Float32Array(56);hue.slice(-14).forEach((h,i)=>{const y=h.y+sue;q.set([h.x,y,h.a,(h.l==='R'?-1:1)*lim((12-Math.abs(y))/3,.001,1)],i*4)});g.uniform4fv(p.u.HU,q);g.bindVertexArray(this.vg);g.depthMask(false);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.depthMask(true);g.disable(g.BLEND);
  p=this.pc;g.useProgram(p.p);g.uniformMatrix4fv(p.u.H,false,this.H);g.uniformMatrix4fv(p.u.V,false,V);g.uniformMatrix4fv(p.u.S,false,S);g.uniform3fv(p.u.O,o);g.uniform3fv(p.u.K,K);g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.nt,g.UNSIGNED_SHORT,0);g.bindVertexArray(null);return c}}
/* una persona caminando: guarda el avance y las huellas */
class Paseo{
 constructor(C){this.C=C;this.g={};this.reinicia()}
 reinicia(t=0){this.t=t;this.sue=0;this.hu=[];this.an=null}
 paso(d){this.t+=d;const o=this.o=pose(this.C,this.g,this.t),a=this.an;let v=0;for(const l of'RL'){const q=o.pies[l];if(a){const p=a[l],i=[0,1].sort((x,y)=>q.r.pp[x][2]-q.r.pp[y][2])[0];v+=q.w*(q.r.pp[i][1]-p.r.pp[i][1]);if(p.q<.24&&q.q>=.24&&q.q<.6){const[e,f]=q.r.pp;this.hu.push({x:(e[0]+f[0])/2,y:(e[1]+f[1])/2-this.sue-v,a:Math.atan2(f[0]-e[0],-(f[1]-e[1]))*1,l});if(this.hu.length>14)this.hu.shift()}}}this.sue+=v;this.v=d?v/d:0;this.an=o.pies;return o}}
window.PrasyCamina={pose,Cuerpo,Paseo,carga:u=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>new Cuerpo(b))};
})();
