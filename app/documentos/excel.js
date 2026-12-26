/* Prasy · llena los Excel oficiales del Ministerio dentro del navegador. Nada sale del aparato.
   Las plantillas son un zip sin comprimir: se cambia solo la hoja 1 y se vuelve a armar. */
(()=>{'use strict';
const TD=new TextDecoder(),TE=new TextEncoder(),H1='xl/worksheets/sheet1.xml';
const T=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function lee(buf){const b=new Uint8Array(buf),v=new DataView(buf);let f=b.length-22;while(f>=0&&v.getUint32(f,true)!==0x06054b50)f--;if(f<0)throw Error('zip');let n=v.getUint16(f+10,true),p=v.getUint32(f+16,true);const o=[];
 while(n--){const t=v.getUint32(p+24,true),ln=v.getUint16(p+28,true),lx=v.getUint16(p+30,true),lc=v.getUint16(p+32,true),l=v.getUint32(p+42,true);if(v.getUint16(p+10,true)!==0)throw Error('comprimido');const d=l+30+v.getUint16(l+26,true)+v.getUint16(l+28,true);o.push([TD.decode(b.subarray(p+46,p+46+ln)),b.slice(d,d+t)]);p+=46+ln+lx+lc}return o}
function arma(L){const P=[],C=[];let o=0,cn=0;for(const[n,d]of L){const N=TE.encode(n),c=crc(d),h=new DataView(new ArrayBuffer(30)),k=new DataView(new ArrayBuffer(46));
 h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,N.length,true);
 k.setUint32(0,0x02014b50,true);k.setUint16(4,20,true);k.setUint16(6,20,true);k.setUint16(8,0x800,true);k.setUint16(14,33,true);k.setUint32(16,c,true);k.setUint32(20,d.length,true);k.setUint32(24,d.length,true);k.setUint16(28,N.length,true);k.setUint32(42,o,true);
 P.push(h.buffer,N,d);C.push(k.buffer,N);o+=30+N.length+d.length;cn+=46+N.length}
 const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,L.length,true);e.setUint16(10,L.length,true);e.setUint32(12,cn,true);e.setUint32(16,o,true);return new Blob([...P,...C,e.buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const X=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const num=c=>[...c].reduce((a,l)=>a*26+l.charCodeAt(0)-64,0);
/* fecha aaaa-mm-dd → número de Excel */
const serie=f=>Math.round((Date.UTC(+f.slice(0,4),+f.slice(5,7)-1,+f.slice(8,10))-Date.UTC(1899,11,30))/864e5);
function pon(x,ref,val){const cel=s=>typeof val==='number'?`<c r="${ref}"${s}><v>${val}</v></c>`:`<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${X(val)}</t></is></c>`;
 const m=x.match(new RegExp(`<c r="${ref}"([^>]*?)(/>|>[\\s\\S]*?</c>)`));if(m){const s=(m[1].match(/ s="\d+"/)||[''])[0];return x.slice(0,m.index)+cel(s)+x.slice(m.index+m[0].length)}
 const[,c,r]=ref.match(/([A-Z]+)(\d+)/),f=x.match(new RegExp(`<row r="${r}"[^>]*>([\\s\\S]*?)</row>`));if(!f)throw Error('fila '+ref);let i=f.index+f[0].length-6;for(const k of f[0].matchAll(/<c r="([A-Z]+)\d+"/g))if(num(k[1])>num(c)){i=f.index+k.index;break}return x.slice(0,i)+cel('')+x.slice(i)}
window.EXCEL={serie,async llena(url,C){const r=await fetch(url);if(!r.ok)throw Error(r.status);const L=lee(await r.arrayBuffer()),h=L.find(e=>e[0]===H1);let x=TD.decode(h[1]);for(const k in C)if(C[k]!==''&&C[k]!=null)x=pon(x,k,C[k]);h[1]=TE.encode(x);return arma(L)}};
})();
