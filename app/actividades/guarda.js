/* Prasy · actividades del mes: lo que se guarda en este aparato. Lo usan esta página, las charlas y la visita. No envía nada. */
(()=>{'use strict';
const K='prasyActividades',M='prasyMetas',dia=/^\d{4}-\d\d-\d\d$/;
const TIPOS=[['charla','Charla educativa','habla'],['visita','Visita domiciliaria','casa'],['escuela','Escuela o colegio','nino'],['comunidad','Reunión con la comunidad','gente'],['club','Club o grupo de apoyo','camina'],['vacuna','Jornada de vacunación','jeringa'],['casos','Búsqueda de casos','muestra'],['minga','Minga o feria de salud','mosquito'],['equipo','Reunión del equipo','centro'],['otra','Otra actividad','calendario']];
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const lista=()=>{const l=lee(K,[]);return Array.isArray(l)?l.filter(x=>x&&x.id&&dia.test(x.f)&&TIPOS.some(t=>t[0]===x.t)):[]};
const nuevo=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* la más nueva primero; tope para no llenar la memoria del celular */
const guarda=x=>{const l=lista().filter(y=>y.id!==x.id);l.push({...x,id:x.id||nuevo()});l.sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:0);return pon(K,l.slice(0,3000))};
/* desde otra página: no repite la misma actividad del mismo día */
const anota=x=>lista().some(y=>y.t===x.t&&y.f===x.f&&y.d===x.d)?false:guarda(x);
globalThis.PrasyActividades={TIPOS,lista,guarda,anota,quita:id=>pon(K,lista().filter(x=>x.id!==id)),metas:()=>{const m=lee(M,{});return m&&typeof m==='object'?m:{}},ponMetas:m=>pon(M,m)};
})();
