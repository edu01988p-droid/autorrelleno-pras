/* Prasy · paso a prasyec.com. En la dirección vieja: si la nueva ya responde, lleva a la persona a la misma página con lo que tenía guardado.
   En la nueva: lo guarda una sola vez, solo si viene de la vieja y sin pisar nada. La sesión no viaja: se entra de nuevo. */
(()=>{'use strict';
const VIEJA='https://edu01988p-droid.github.io',CARP='/autorrelleno-pras/',NUEVA='https://prasyec.com/',L=location,va=k=>/^(prasy|calcFav$)/.test(k)&&!/^prasy(Prem|Mudanza|V$)/.test(k);
if(L.origin===VIEJA&&L.pathname.startsWith(CARP)){
  const r=L.pathname.slice(CARP.length);
  /* entrar con la cuenta y volver a la extensión siguen donde empezaron */
  if(/^(cuenta|admin)/.test(r)||/access_token|error_description/.test(L.hash))return;
  fetch(NUEVA+'mudanza.js',{cache:'no-store',credentials:'omit'}).then(x=>x.ok?x.text():'').then(t=>{if(!t.includes('paso a prasyec.com'))return;
    const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(va(k))o[k]=localStorage.getItem(k)}}catch{}
    let h=Object.keys(o).length?'#mudanza='+encodeURIComponent(JSON.stringify(o))+'&'+L.hash.slice(1):L.hash;if(h.length>15e5)return;
    L.replace(NUEVA+r+L.search+h)}).catch(()=>{});
}else if(L.hash.startsWith('#mudanza=')){
  const m=L.hash.slice(9),i=m.indexOf('&'),d=i<0?m:m.slice(0,i),q=i<0?'':m.slice(i+1);
  try{if(document.referrer.startsWith(VIEJA+'/')&&!localStorage.getItem('prasyMudanza')){const o=JSON.parse(decodeURIComponent(d));
    for(const k of Object.keys(o))if(va(k)&&typeof o[k]==='string'&&localStorage.getItem(k)===null)localStorage.setItem(k,o[k]);localStorage.setItem('prasyMudanza','1')}}catch{}
  history.replaceState(null,'',L.pathname+L.search+(q?'#'+q:''))}
})();
