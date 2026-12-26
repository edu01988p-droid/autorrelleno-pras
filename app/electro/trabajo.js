importScripts('lector.js?v=1');let N=null,im=null,e=null,tinta=null;
const red=async()=>{if(N)return N;const r=await fetch('red.bin?v=1');if(!r.ok)throw Error('red');return N=LEE.red(await r.arrayBuffer())};
onmessage=async({data:m})=>{try{
 if(m.que==='foto'){im=m.im;e=tinta=null;postMessage({que:'esq',q:LEE.esquinas(im).q});red().catch(()=>{});return}
 if(m.que==='lee'){const J=await red();if(m.q||!e){e=LEE.endereza(im,m.q);tinta=null}
  const r=LEE.lee(e,{...m.o,tinta});tinta=r.tinta;const p=LEE.piensa(J,r.der,r.tira);
  const s={que:'listo',P:p.P,u:J.u,ac:J.ac,pr:p.pr,qrs:p.qrs,qt:p.qt,st:p.st,stm:LEE.stm(r),eje:LEE.eje(r),ritmo:r.ritmo,rej:r.rej,filas:r.filas,sep:r.sep,lim:r.lim,tz:r.tz,cal:r.cal,seg:r.seg,w:e.width,h:e.height,der:r.der,tira:r.tira,lat:r.lat};
  if(m.q)s.foto=new ImageData(new Uint8ClampedArray(e.data),e.width,e.height);postMessage(s)}
}catch(x){postMessage({que:'mal',t:String(x&&x.message||x)})}};
