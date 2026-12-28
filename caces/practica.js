(()=>{
'use strict';
const $=s=>document.querySelector('#px-'+s), launch=$('open'), entry=$('entry');
if(!launch||!entry)return;
const modal=document.createElement('dialog');
modal.id='px-study';modal.className='cac';modal.setAttribute('aria-labelledby','px-title');
modal.innerHTML=`<div class="px-top"><strong id="px-title">Práctica sin nota</strong><button type="button" id="px-close">Cerrar ×</button></div>
<div class="px-body"><p class="px-info">Material de estudio en revisión clínica. La clave es provisional y no afecta tu progreso.</p>
<div class="px-tools"><select id="px-course" aria-label="Carrera"><option value="med">Medicina</option><option value="enf">Enfermería</option><option value="odo">Odontología</option></select>
<select id="px-type" aria-label="Recursos"><option value="0">Todos los casos</option><option value="1">Con imagen</option><option value="2">Con video</option><option value="3">Con esquema</option></select>
<select id="px-bank" aria-label="Grupo de preguntas"><option value="1">Tanda de 3.000</option><option value="2">Práctica anterior</option><option value="0">Ambas tandas</option></select><input type="search" id="px-search" placeholder="Buscar tema o código" aria-label="Buscar tema, caso o código"></div>
<p id="px-position" role="status"></p><div id="px-card"></div>
</div><div class="px-foot"><button type="button" id="px-back">Anterior</button><button type="button" id="px-next">Siguiente →</button></div>`;
document.body.append(modal);
const course=$('course'),type=$('type'),search=$('search'),card=$('card'),prev=$('back'),next=$('next');
let cases=[],pos=0,data,loading=false;
const create=(tag,txt,cls)=>{let a=document.createElement(tag);a.textContent=txt||'';if(cls)a.className=cls;return a};
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function show(){
 card.replaceChildren();prev.disabled=pos===0;next.disabled=pos>=cases.length-1;
 const q=cases[pos];$('position').textContent=q?((pos+1)+' de '+cases.length+'  ·  '+q.tema+'  ·  '+q.i.toUpperCase()):'Sin coincidencias. Cambia el filtro o la búsqueda.';
 if(!q)return;
 const note=create("div",null,"px-note"); if(q.caso)note.append(create("p",q.caso));if(q.reto)note.append(create("small",q.reto)); const title=create('h2',q.q),opts=create('div',null,'px-opts'),result=create('section',null,'px-result');
 result.hidden=true;result.tabIndex=-1;title.tabIndex=-1;
 card.append(note,title,opts,result);
 let order=[0,1,2,3];for(let i=3;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 const buttons=order.map((x,j)=>{
  const b=create('button');b.type='button';b.append(create('b','ABCD'[j]),create('span',q.o[x]));opts.append(b);
  b.onclick=()=>{
   buttons.forEach((v,k)=>{v.disabled=true;if(!order[k])v.classList.add('px-key')});
   b.classList.add('px-choice');b.setAttribute('aria-pressed','true');
   result.hidden=false;
   result.append(create('small','CLAVE PROVISIONAL · '+q.i.toUpperCase()),create('h3',q.o[0]),create('p',q.w[0]));
   if(x)result.append(create('p','Tu elección · '+q.w[x]));
   for(const s of q.e)result.append(create('p',s));
   const figs=create('div',null,'figs');
   for(const d of q.d){try{const el=globalThis.dibujo(d);if(!el)throw Error();figs.append(el)}catch{figs.append(create('p','No se pudo abrir este esquema. Recarga la página.'))}}
   result.append(figs);
   for(const f of q.media){
    const movie=f.endsWith('.mp4'),a=create(movie?'video':'img',null,'px-resource');
    if(movie){a.controls=true;a.playsInline=true;a.preload='metadata';a.setAttribute('aria-label',q.t)}else{a.alt=q.t}
    a.onerror=()=>a.replaceWith(create('p','Recurso no disponible.'));
    a.src=globalThis.PxMedia?.[f]||f;result.append(a)
   }
   result.append(create('p',q.m,'px-rem'));if(q.z)result.append(create('p',q.z));
   const more=create('details');more.append(create('summary','Explicaciones de las opciones'));
   order.forEach(i=>more.append(create('b',q.o[i]),create('p',q.w[i])));result.append(more);
   if(q.f){const [label,url]=q.f.split('|');if(/^https:\/\//.test(url)){const a=create('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';result.append(a)}}
   if(q.ref)result.append(create('small','Referencia del banco · '+q.ref));result.focus({preventScroll:true});result.scrollIntoView({block:"start"});
  };return b
 });
}
function filter(){
 const needle=fold(search.value.trim());cases=data[course.value].filter(q=>($('bank').value==='0'||($('bank').value==='1')===!!q.ref)&&(!Number(type.value)||(type.value==='1'&&q.media.some(f=>!f.endsWith('mp4')))||(type.value==='2'&&q.media.some(f=>f.endsWith('mp4')))||(type.value==='3'&&q.d.length))&&fold([q.i,q.tema,q.q,q.t,q.caso].join(' ')).includes(needle));pos=0;show();
}
function open(){
 if(!globalThis.PrasyPlan?.tiene('caces')){if(globalThis.PrasyPlan)PrasyPlan.abre('caces');else launch.textContent='Recarga para comprobar tu acceso';return}
 if(!data){
  if(loading)return;loading=true;launch.textContent='Abriendo…';
  const s=create('script');s.src='practica-datos.js?v=3000a';
  s.onload=()=>{loading=false;data=globalThis.PrasYCasos;if(!data){launch.textContent='Reintentar';return}launch.textContent='Explorar casos';open()};
  s.onerror=()=>{loading=false;launch.textContent='Reintentar carga';s.remove()};document.head.append(s);return
 }
 course.value=document.querySelector('#car [aria-pressed="true"]')?.dataset.k||'med';type.value='0';search.value='';filter();modal.showModal();modal.scrollTop=0;
}
launch.onclick=open;entry.hidden=false;
$('close').onclick=()=>modal.close();modal.onclose=()=>{card.replaceChildren();launch.focus()};
$('bank').onchange=course.onchange=type.onchange=search.oninput=filter;
function move(x){if(!cases[pos+x])return;pos+=x;show();card.querySelector('h2').focus({preventScroll:true});modal.scrollTop=0}
prev.onclick=()=>move(-1);next.onclick=()=>move(1);
})();
