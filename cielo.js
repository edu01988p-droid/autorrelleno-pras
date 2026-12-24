/* Paisaje vivo de la portada. Las imágenes son un valle andino modelado en 3D y visto a seis horas distintas;
   aquí se mezclan entre sí y, con su mapa de profundidad, la cámara se mueve dentro del paisaje.
   Encima hay estrellas que al final forman el logo y el nombre de Prasy. Sin librerías. */
(function(){
'use strict';
const HORAS=['alba','manana','dia','tarde','ocaso','noche'];
/* color de la bruma y cuánta hay a cada hora */
const BRU={alba:[1,.84,.62,.55],manana:[.93,.95,.96,.42],dia:[.88,.95,.98,.16],tarde:[1,.88,.68,.30],ocaso:[1,.62,.42,.42],noche:[.10,.17,.33,.55]};
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;
uniform sampler2D A,B,D;uniform vec2 R,ES,OF,P;uniform float K,Z,SU,T,N,LUZ;uniform vec4 BR,OS,OI;uniform vec2 OY;uniform vec3 OE;uniform vec2 SOL;uniform float OC;
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
float pr(vec2 u){return texture2D(D,clamp(u,.002,.998)).r;}
vec3 luz(vec2 u){vec2 q=vec2(clamp(u.x,.002,.998),clamp(u.y,.002,.994));return mix(texture2D(A,q).rgb,texture2D(B,q).rgb,K);}
void main(){
  vec2 p=gl_FragCoord.xy/R;p.y+=SU;
  vec2 u0=(p-vec2(.5,0.))*ES+vec2(.5,0.)+OF,u=u0,fo=vec2(.5,.40);
  /* lo cercano se mueve más que lo lejano */
  for(int i=0;i<5;i++){float c=1.-pr(u);c*=c;u=fo+(u0-fo)/(1.+Z*(.40+.60*c))-P*(.12+.85*c);}
  float d=pr(u),cie=smoothstep(.90,.985,d);vec3 c=luz(u);
  if(cie>0.){ /* las nubes avanzan sin fin: dos fases que se relevan */
    float f1=fract(T*.016),f2=fract(T*.016+.5);vec2 v=vec2(-.022,.0015)*(.35+u.y);vec2 a=u+v*(f1-.5),b=u+v*(f2-.5);
    vec3 n=mix(luz(a),luz(b),abs(f1*2.-1.));float ok=cie*smoothstep(.90,.98,min(pr(a),pr(b)));c=mix(c,n,ok);}
  /* bruma del valle, viva */
  float q=n2(vec2(u.x*3.4-T*.030,u.y*10.+T*.012))*.55+n2(vec2(u.x*8.+T*.024,u.y*21.-T*.010))*.30+n2(vec2(u.x*19.-T*.05,u.y*44.))*.15;
  float m=smoothstep(.42,.80,q)*smoothstep(.22,.46,d)*(1.-cie)*smoothstep(.47,.30,u.y)*smoothstep(.05,.18,u.y);
  c=mix(c,BR.rgb,m*BR.a);
  /* de noche, las luces de los pueblos titilan */
  if(N>0.){vec3 z=texture2D(B,clamp(u,.002,.998)).rgb;float w=smoothstep(.10,.30,z.r-z.b)*N*(1.-cie);c*=1.+w*(.25+.55*sin(T*2.4+h2(floor(u*vec2(340.,210.)))*44.));}
  /* por encima de la imagen, cielo liso; de noche, con la franja tenue de la Vía Láctea */
  vec3 ce=luz(vec2(.5,.99));ce=mix(ce,vec3(.012,.031,.090),N);c=mix(c,ce,smoothstep(.84,1.04,u.y));
  if(N>0.&&cie>0.){vec2 v=vec2(p.x*R.x/R.y,p.y);float e=v.y-.42-v.x*.52,f;vec2 w=mat2(.8,-.6,.6,.8)*v,g=mat2(.6,.8,-.8,.6)*v;f=n2(w*2.1+4.)*.44+n2(g*4.4)*.28+n2(w*9.+9.)*.18+n2(g*21.)*.10;float b=exp(-e*e*8.)*smoothstep(.26,.82,f)*smoothstep(.45,.75,u.y);
    c+=N*cie*b*(vec3(.050,.085,.190)+vec3(.10,.055,.10)*smoothstep(.35,.85,n2(g*2.3+20.)*.7+n2(w*5.7)*.3));c+=N*cie*vec3(.55,.62,.75)*b*step(.9965,h2(floor(gl_FragCoord.xy/1.6)))*1.1;}
  /* detrás del título el cielo se oscurece sin perder sus nubes */
  if(OS.a>0.)c*=mix(vec3(1.),OS.rgb,OS.a*smoothstep(OY.x,OY.y,gl_FragCoord.y/R.y));
  /* la sombra detrás de los tres pasos: de lado en pantallas anchas, desde arriba en las verticales */
  if(OI.a>0.){float w=OC>0.?smoothstep(OC*1.25-.25,OC*1.25,gl_FragCoord.y/R.y):1.;float e=clamp(((OE.x>.5?gl_FragCoord.y/R.y:gl_FragCoord.x/R.x)-OE.y)/(OE.z-OE.y),0.,1.);c*=mix(vec3(1.),OI.rgb,OI.a*w*e*e*(3.-2.*e));}
  /* al cargar, la luz se abre desde el sol */
  if(LUZ<1.){float r=length((u-SOL)*vec2(1.25,1.));float k=smoothstep(r-.42,r+.05,LUZ*1.75);float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(.030,.066,.150)+g*vec3(.13,.20,.40),c,k);}
  c+=(h2(gl_FragCoord.xy+fract(T)*61.)-.5)/150.;
  gl_FragColor=vec4(c,1.);}`;
/* estrellas -> la marca */
const VE=`attribute vec2 s,m;attribute vec3 r;uniform vec2 MB,MS;uniform float M,SU,T,DP,VI,AP,SO;varying vec4 co;varying float ma;
void main(){float t=clamp((M-r.x*.42)/.58,0.,1.);t=r.z>2.5?0.:t*t*(3.-2.*t);
  vec2 a=vec2(s.x,s.y-SU*.55),b=MB+vec2(m.x,-m.y)*MS;vec2 e=b-a;vec2 p=mix(a,b,t)+vec2(-e.y,e.x)*sin(t*3.1416)*(.10+.20*r.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
  float ti=.62+.38*sin(T*(1.+2.6*r.y)+r.x*50.);float z=mix(.9+2.3*pow(r.y,6.),AP*(1.65+.6*r.y),t);gl_PointSize=z*DP+1.2;
  vec3 cl=r.z<.5?vec3(.94,.98,1.):r.z<1.5?vec3(.30,.80,.98):vec3(1.,.78,.26);
  co=vec4(mix(mix(vec3(.80,.89,1.),vec3(1.,.93,.82),step(.7,r.x)),cl,t),VI*(r.z>2.5?1.:1.-SO)*mix(ti*(.35+.65*r.y),.86+.14*ti,t));ma=1.-t;}`;
const FE=`precision highp float;varying vec4 co;varying float ma;uniform sampler2D D;uniform vec2 R,ES,OF;uniform float SU;
void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.22,d);vec2 p=gl_FragCoord.xy/R;p.y+=SU;vec2 u=(p-vec2(.5,0.))*ES+vec2(.5,0.)+OF;
  float v=u.y>.99?1.:smoothstep(.90,.99,texture2D(D,clamp(u,.002,.998)).r);gl_FragColor=vec4(co.rgb,co.a*a*mix(1.,v,ma));}`;

window.Cielo=function(cv,o){
 const g=cv.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:!o.forzar});
 if(!g)return null;
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},
  prog=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(p));return null}
   const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=g.getActiveUniform(p,i).name;u[k]=g.getUniformLocation(p,k)}return{p,u}};
 const f=prog(V,F);if(!f)return null;
 const qb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,qb);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const la=g.getAttribLocation(f.p,'a');
 const tex={},base=o.base+(o.movil?'vm-':'v-'),IA=o.movil?900/1530:1.6;let est=null;
 const sube=(k,i,vuelta)=>{const t=g.createTexture(),v0=tex[k];g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,!vuelta);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);tex[k]=t;if(v0)g.deleteTexture(v0)};
 const pedidas={};
 const listo=(k,i,v)=>{if(yo.vivo){sube(k,i,v);yo.sucio=true}if(i.close)i.close()};
 const normal=(k,u)=>new Promise((si,no)=>{const i=new Image();i.decoding='async';i.onload=()=>{(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{listo(k,i);si()})};i.onerror=()=>no(new Error(k));i.src=u});
 /* las horas siguientes se decodifican aparte para no frenar el desplazamiento */
 const aparte=(k,u)=>fetch(u).then(r=>{if(!r.ok)throw new Error(k);return r.blob()}).then(b=>createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'})).then(i=>listo(k,i,true));
 /* pantallas grandes: la versión de más resolución; la primera hora entra con la ligera y se cambia sola */
 const red=navigator.connection,lenta=!!red&&(red.saveData||/2g|3g/.test(red.effectiveType||'')),gran=k=>base.replace(/-$/,'g-')+k+'.webp',puede=()=>yo.grande&&!lenta&&window.createImageBitmap&&window.fetch;
 const pide=k=>{if(pedidas[k])return pedidas[k];const ya=k!=='prof'&&Object.keys(tex).length>1&&window.createImageBitmap&&window.fetch,u=k==='prof'?o.base+(o.movil?'prof-m':'prof')+'.webp':ya&&puede()?gran(k):base+k+'.webp';
  const p=pedidas[k]=(ya?aparte(k,u).catch(()=>normal(k,base+k+'.webp')):normal(k,u));if(!ya&&k!=='prof')p.then(()=>setTimeout(()=>{if(yo.vivo&&puede())aparte(k,gran(k)).catch(()=>{})},2700)).catch(()=>{});p.catch(()=>{delete pedidas[k]});return p};
 const yo={vivo:true,sucio:true,pide,tiene:k=>!!tex[k],
  mide(){const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(devicePixelRatio||1,o.movil?1.6:1.5)*(yo.escala||1),W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}g.viewport(0,0,W,H);yo.dp=k;yo.grande=o.movil?W>1000:W>2050;
   const a=W/H,z=1/1.045;yo.es=a>IA?[z,IA/a*z]:[a/IA*z,z];yo.of=[0,a>IA?Math.max(0,(1-IA/a)*(o.movil?.2:.12)):0];yo.sucio=true},
  /* hora: [cuál, cuánto falta para la siguiente] */
  pinta({hora=[0,0],px=0,py=0,z=0,su=0,t=0,luz=1,mapa=null,os=null,oy=[0,1],oi=0,oc=0}){
   if(!yo.vivo||!tex.prof)return false;const[i,k]=hora;let a=HORAS[i],b=HORAS[Math.min(5,i+1)];if(!tex[a]&&!tex[b]){a=b=HORAS.find(x=>tex[x]);if(!a)return false}if(!tex[a])a=b;if(!tex[b])b=a;
   const u=f.u;g.disable(g.BLEND);g.useProgram(f.p);g.bindBuffer(g.ARRAY_BUFFER,qb);g.enableVertexAttribArray(la);g.vertexAttribPointer(la,2,g.FLOAT,false,0,0);
   [tex[a],tex[b],tex.prof].forEach((x,j)=>{g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,x)});g.uniform1i(u.A,0);g.uniform1i(u.B,1);g.uniform1i(u.D,2);
   g.uniform2f(u.R,cv.width,cv.height);g.uniform2fv(u.ES,yo.es);g.uniform2fv(u.OF,yo.of);g.uniform2f(u.P,px*.016,py*.010);g.uniform1f(u.K,k);g.uniform1f(u.Z,z);g.uniform1f(u.SU,su);g.uniform1f(u.T,t%3600);g.uniform1f(u.N,b==="noche"?(i===5?1:k):0);g.uniform1f(u.LUZ,luz);if(os)g.uniform4f(u.OS,...os);else g.uniform4f(u.OS,1,1,1,0);g.uniform2f(u.OY,...oy);g.uniform4f(u.OI,.20,.27,.46,oi);g.uniform1f(u.OC,oc);if(o.movil)g.uniform3f(u.OE,1,.36,.84);else g.uniform3f(u.OE,0,.66,.06);
   const x=BRU[a],y=BRU[b];g.uniform4f(u.BR,...x.map((v,j)=>v+(y[j]-v)*k));g.uniform2f(u.SOL,o.movil?.45:.473,o.movil?.445:.44);g.drawArrays(g.TRIANGLES,0,3);
   if(mapa&&mapa.vi>0&&est){const e=est,w=e.u;g.disableVertexAttribArray(la);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE);g.useProgram(e.p);g.bindBuffer(g.ARRAY_BUFFER,e.b);e.l.forEach(([q,n,d])=>{g.enableVertexAttribArray(q);g.vertexAttribPointer(q,n,g.FLOAT,false,28,d)});
    g.uniform1i(w.D,2);g.uniform2f(w.R,cv.width,cv.height);g.uniform2fv(w.ES,yo.es);g.uniform2fv(w.OF,yo.of);g.uniform1f(w.SU,su);g.uniform1f(w.M,mapa.m);g.uniform1f(w.T,t%3600);g.uniform1f(w.DP,yo.dp);g.uniform1f(w.VI,mapa.vi);g.uniform1f(w.SO,mapa.so||0);g.uniform1f(w.AP,mapa.ap||1.3);g.uniform2f(w.MB,mapa.x,1-mapa.y);g.uniform2f(w.MS,mapa.w,mapa.h);
    g.drawArrays(g.POINTS,0,e.n);e.l.forEach(([q])=>g.disableVertexAttribArray(q))}
   return true},
  estrellas({p,c}){if(est)return;const q=prog(VE,FE);if(!q)return;const n=c.length,f=new Float32Array(n*7);let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
   for(let i=0;i<n;i++)f.set([az(),.40+az()*.92,p[i*2],p[i*2+1],az(),az(),c[i]],i*7);
   const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,f,g.STATIC_DRAW);est={...q,b,n,l:[['s',2,0],['m',2,8],['r',3,16]].map(([k,c,d])=>[g.getAttribLocation(q.p,k),c,d])};yo.sucio=true}};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();yo.vivo=false;o.perdido&&o.perdido()});
 yo.mide();return yo};
window.Cielo.HORAS=HORAS;
})();
