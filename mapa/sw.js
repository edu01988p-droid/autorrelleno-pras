/* Mapa Rural sin internet. Siempre manda la red: lo guardado solo se usa si no hay señal o tarda demasiado.
   No guarda contactos, reseñas, calles del mapa ni nada de otras direcciones. */
const CAJA='mapa-rural-1',BASE=new URL('./',location.href);
const FIJOS=['./','viajes.js','alrededor.js','../img/prasy.svg','../fuentes/mona-sans.woff2'];
const llave=u=>{u=new URL(u,BASE);return u.origin+u.pathname.replace(/index\.html$/,'')};
async function guardar(){
  const caja=await caches.open(CAJA),pag=await fetch('./',{cache:'no-cache'});if(!pag.ok)throw 0;
  const t=await pag.clone().text(),l=[...t.matchAll(/(?:src|href)="([^"#]+\.(?:js|css|svg|woff2)(?:\?[^"]*)?)"/g)].map(m=>m[1]);
  await caja.put(llave('./'),pag);
  await Promise.all([...new Set([...FIJOS.slice(1),...l])].map(async u=>{const d=new URL(u,BASE);if(d.origin!==location.origin)return;const r=await fetch(d);if(!r.ok)throw 0;await caja.put(llave(d),r)}))}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mapa-rural-')&&k!==CAJA)await caches.delete(k);await self.clients.claim();
  /* versión nueva: quien ya tenía el mapa guardado recibe también los archivos que antes no existían */
  const caja=await caches.open(CAJA);if(await caja.match(llave('./')))await guardar().catch(()=>{})})()));
self.addEventListener('message',e=>{if(e.data==='guardar')e.waitUntil(guardar().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
  if(q.mode==='navigate'&&llave(u)!==llave('./'))return;
  e.respondWith((async()=>{const caja=await caches.open(CAJA),k=llave(u),viejo=await caja.match(k),guardado=!!viejo||!!await caja.match(llave('./'));
    const nuevo=fetch(q).then(r=>{if(r.ok&&r.type==='basic'&&(viejo||guardado&&/\.(js|css)$/.test(k)))e.waitUntil(caja.put(k,r.clone()));return r});
    if(!viejo)return nuevo;
    nuevo.catch(()=>{});
    return Promise.race([nuevo.then(r=>r.status>=500?viejo:r,()=>viejo),new Promise(s=>setTimeout(()=>s(viejo),6000))])})())});
