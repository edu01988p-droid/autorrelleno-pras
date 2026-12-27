/* La app sin internet: portada y herramientas de consulta. Siempre manda la red; lo guardado se usa si no hay señal o tarda.
   El mapa y las guías tienen su propio obrero en su carpeta. */
const CAJA='app-34',BASE=new URL('./',location.href);
const PAG=['./','emergencias/','medicamentos/','laboratorio/','cie10/','internado-rural/','documentos/','vive/','gases/','preinternado/','sutura/','oficios/','dichos/','despues/','finanzas/','practicar/','campo/','ficha-familiar/','membrete/','calculadoras/','crecer/','controles/','hoja/','formularios/','notificar/','charlas/','rural/','primer-mes/','visita/','actividades/','guardias/','botiquin/','programas/','algoritmos/','tecnicas/','metodos/','odontograma/','aiepi/','vacunas/','contador/','seguimiento/','turno/','dia/','llenar/','biblioteca/'];
const HORAS=['alba','manana','dia','tarde','ocaso','noche'];
const FIJOS=['../manifest.webmanifest','../img/prasy.svg','../fuentes/mona-sans.woff2','../mapa/puntos.webp','simuladores/img/pecho.webp','atlas/portada.webp','icono-180.png','icono-192.png',
  ...HORAS.flatMap(h=>[`../img/andes/vm-${h}.webp`,`../img/andes/lm-${h}.webp`])];
const llave=u=>{u=new URL(u,BASE);return u.origin+u.pathname.replace(/index\.html$/,'')};
async function guardar(){
  const caja=await caches.open(CAJA),otros=new Set(FIJOS.map(u=>new URL(u,BASE).href));
  const pags=await Promise.all(PAG.map(async p=>{const r=await fetch(new URL(p,BASE),{cache:'no-cache'});if(!r.ok)throw 0;const d=new URL(p,BASE),t=await r.clone().text();
    for(const m of t.matchAll(/(?:src|href|data-guarda)="([^"#]+\.(?:js|css|svg|woff2|webp|xlsx)(?:\?[^"]*)?)"/g)){const u=new URL(m[1],d);if(u.origin===location.origin)otros.add(u.href)}
    return[p,r]}));
  /* modo oscuro */const n=(await(await fetch(new URL('../noche.js',BASE),{cache:'no-cache'})).text()).match(/const H=(\[[^\]]*\])/);if(n)for(const f of[...JSON.parse(n[1]).filter(f=>/^(app\/|estilo|buscar|premium)/.test(f)).map(f=>f.replace(/\//g,'_').replace('.html','.css')),'propio.css'])otros.add(new URL('../noche/'+f,BASE).href);
  /* de a pocos: en una señal débil, cuarenta pedidos juntos se estorban */
  const cola=[...otros];await Promise.all(Array.from({length:6},async()=>{while(cola.length){const u=cola.pop(),r=await fetch(u);if(!r.ok)throw 0;await caja.put(llave(u),r)}}));
  for(const[p,r]of pags)await caja.put(llave(p),r)}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('app-')&&k!==CAJA)await caches.delete(k);await self.clients.claim();
  const caja=await caches.open(CAJA);if(await caja.match(llave('./')))await guardar().catch(()=>{})})()));
self.addEventListener('message',e=>{if(e.data==='guardar')e.waitUntil(guardar().then(()=>e.ports[0].postMessage(true),()=>e.ports[0].postMessage(false)))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
  if(q.mode==='navigate'&&!PAG.some(p=>llave(p)===llave(u)))return;
  e.respondWith((async()=>{const caja=await caches.open(CAJA),k=llave(u),viejo=await caja.match(k),guardado=!!viejo||!!await caja.match(llave('./'));
    const nuevo=fetch(q).then(r=>{if(r.ok&&r.type==='basic'&&(viejo||guardado&&/\.(js|css|webp|png|svg)$/.test(k)))e.waitUntil(caja.put(k,r.clone()));return r});
    if(!viejo)return nuevo;
    nuevo.catch(()=>{});
    return Promise.race([nuevo.then(r=>r.status>=500?viejo:r,()=>viejo),new Promise(s=>setTimeout(()=>s(viejo),6000))])})())});
