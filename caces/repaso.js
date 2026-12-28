/* Prasy · repaso inteligente de lo que fallaste. Funciones puras: caces.js las llama y guarda.
   p.b[id]=[días que aguanta, día en que vuelve, veces que la falló, último día que la vio]; p.fx = cuántas ya quedaron fijas.
   Al fallar vuelve mañana. Al acertar cuando toca, cada vez tarda más: 1, 3, 7, 16, 35 días. Si aguanta 45 o más, sale de la lista.
   Si hay fecha de examen en tu plan, nada queda para después del examen. */
(g=>{'use strict';
const FIJA=45,LOTE=20,disp=i=>{let h=7;for(const c of i)h=(h*31+c.charCodeAt(0))%997;return h/997-.5};
const cita=(i,s,dia,ex)=>{let n=Math.max(1,Math.round(s+(s>=5?disp(i)*s*.24:0))),d=dia+n;if(ex&&ex-1>dia&&d>ex-1)d=ex-1;return d};
const R={LOTE,
 /* anota la respuesta de hoy. Devuelve cuándo vuelve, 0 si ya quedó fija o null si no está en el repaso */
 nota(p,i,bien,dia,ex){const B=p.b??={},b=B[i];
  if(!bien){const s=b?Math.max(1,Math.floor(b[0]*.4)):1;B[i]=[s,dia+1,(b?.[2]||0)+1,dia];return dia+1}
  if(!b)return null;const pasa=dia-b[3];if(pasa<=0)return b[1];                       // acertarla el mismo día no prueba que la recuerdes
  const f=Math.max(1.6,2.7-.25*(b[2]-1)),lleno=Math.max(b[0]*f,b[0]+1,dia>=b[1]?pasa*1.5:0),s=dia>=b[1]?lleno:b[0]+(lleno-b[0])*Math.min(1,pasa/Math.max(1,b[1]-b[3]));
  if(s>=FIJA){delete B[i];p.fx=(p.fx||0)+1;return 0}B[i]=[Math.round(s*10)/10,cita(i,s,dia,ex),b[2],dia];return B[i][1]},
 /* las que falló antes de que existiera el repaso entran de a 20 por día; las que ya no están en el banco salen */
 pon(p,ids,dia,hay){const B=p.b??={};if(hay){for(const i in B)if(!hay(i))delete B[i];ids=ids.filter(hay)}let n=Object.values(B).filter(b=>b[1]<=dia).length;for(const i of ids)if(!B[i]){B[i]=[1,dia+Math.floor(n/LOTE),1,dia-1];n++}},
 /* las de hoy, primero las que más riesgo tienen de olvidarse */
 tocan(p,dia){const B=p.b||{};return Object.keys(B).filter(i=>B[i][1]<=dia).sort((a,b)=>(dia-B[b][1])/B[b][0]-(dia-B[a][1])/B[a][0]||B[b][2]-B[a][2])},
 agenda(p,dia,n=14){const o=Array(n).fill(0);for(const b of Object.values(p.b||{})){const k=Math.max(0,b[1]-dia);if(k<n)o[k]++}return o},
 etapas(p){const o=[0,0,0,p.fx||0];for(const b of Object.values(p.b||{}))o[b[0]<3?0:b[0]<14?1:2]++;return o}};
g.PrasyRepaso=R})(globalThis);
