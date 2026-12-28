/* Prasy · une la pantalla nueva del simulador con el control de planes que ya está publicado. Cuando la web entera se actualice, no hace nada. */
(()=>{'use strict';const P=globalThis.PrasyPlan;if(!P||P.tiene)return;const de=f=>(...a)=>a[0]==='visual'?undefined:f(...a);
globalThis.PrasyPlan=Object.assign(Object.create(P),P,{tiene:id=>id==='visual'||P.activo(),quedan:id=>id==='visual'?Infinity:P.quedan(id),suma:de(P.suma),abre:de(P.abre)})})();
