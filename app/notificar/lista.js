/* Prasy · qué se notifica, cuándo y con qué formulario.
   Base: Norma técnica del SIVE, Registro Oficial, tercer suplemento 107, 21-ago-2025, Anexo 1. Donde se dice, la lista del Manual SIVE-Alerta Acción 2021.
   nombre | código | I = en 24 horas, S = cada semana | cómo se cierra: L laboratorio, N nexo, C clínico | ficha 1 o 0 | patrón CIE-10 sin punto | otras palabras | nota */
(()=>{'use strict';
const G=[['Prevenibles por vacuna',`
Difteria|A36.0 a A36.9|I|LN|1|A36||
Hepatitis B|B16.0 a B16.9|I|L|1|B16|vhb|
Meningitis meningocócica|A39.0|I|LN|1|A39|meningococo|
Parotiditis|B26.0 a B26.9|I|C|1|B26|paperas|
Poliomielitis aguda|A80.0 a A80.9|I|L|1|A80|polio|
Rubéola|B06.0 a B06.9|I|L|1|B06|exantema|
Síndrome de rubéola congénita|P35.0|I|L|1|P350|recien nacido|
Sarampión|B05.0 a B05.9|I|L|1|B05|exantema|
Tétanos|A35|I|C|1|A35||
Tétanos neonatal|A33|I|C|1|A33|recien nacido|
Tosferina|A37.0 a A37.9|I|L|1|A37|tos ferina coqueluche pertussis|
Mpox (viruela símica)|B04|I|L|1|B04|viruela del mono|
Varicela|B01.0 a B01.9|S|C|0|B01||`],
['Transmitidas por insectos',`
Dengue sin signos de alarma|A97.0 (A90 en la norma)|S|LN|0|A90,A970,A979|clasico|
Dengue con signos de alarma|A97.1 (A90 en la norma)|I|L|1|A971||
Dengue grave|A97.2 (A91 en la norma)|I|L|1|A91,A972|hemorragico choque|
Malaria por Plasmodium vivax|B51.0 a B51.9|I|L|1|B51|paludismo|
Malaria por Plasmodium falciparum|B50.0 a B50.9|I|L|1|B50|paludismo|
Leishmaniasis cutánea|B55.1|I|CL|0|B551,B559|leishmania ulcera|La norma de 2025 no pide la ficha. La lista de 2021 sí.
Leishmaniasis mucocutánea|B55.2|I|L|1|B552|leishmania|
Leishmaniasis visceral|B55.0|I|L|1|B550|leishmania kala azar|
Chagas agudo|B57.0 y B57.1|I|L|1|B570,B571|trypanosoma chinchorro|
Chagas crónico|B57.2 a B57.5|I|L|1|B57|trypanosoma chinchorro|
Chikungunya|A92.0|I|L|1|A920||
Zika|U06.9 (A92.5 en la lista de 2021)|I|L|1|U06,A925||
Fiebre amarilla|A95.0 a A95.9|I|L|1|A95||
Fiebre de Oropuche|A93.0|I|L|1|A930|oropouche|
Fiebre Mayaro|A92.8|I|L|1|A928||
Oncocercosis|B73|I|L|1|B73||`],
['Agua y alimentos',`
Cólera|A00.0, A00.1 y A00.9|I|L|1|A00||
Hepatitis A|B15.0 a B15.9|S|LN|1|B15|vha|
Hepatitis E y otras virales gastrointestinales|B17.2 y B17.8|S|LN|1|B172,B178||
Salmonella no tifoidea|A02.0 a A02.9|S|LN|1|A02|salmonelosis|
Shigelosis|A03.0 a A03.9|S|LN|1|A03|shigella disenteria|
Diarrea por Escherichia coli|A04.0 a A04.4|S|LN|1|A040,A041,A042,A043,A044|coli|
Rotavirus, adenovirus y giardiasis|A08.0, A08.2 y A07.1|S|LN|1|A080,A082,A071|giardia diarrea|
Diarrea aguda inespecífica y parasitosis entéricas|Sin código en la norma|S|LN|1||diarrea parasitos gastroenteritis|La norma avisa que las enfermedades por alimentos se incluyen de a poco. Pregunta en tu distrito si ya la cuentan.
Fiebre tifoidea y paratifoidea|A01.0 a A01.4|S|LN|0|A01|tifoidea|Semanal en la lista de 2021. En los hospitales centinela va en 24 horas, con EPI 1 individual y ficha.
Intoxicación alimentaria bacteriana|A05.0 a A05.9|S|LN|0|A05|estafilococo botulismo clostridium|Semanal en la lista de 2021. En los hospitales centinela va en 24 horas, con EPI 1 individual y ficha.`],
['De animales',`
Mordedura o contacto con riesgo de rabia|Z20.3 (W54 y W55 en la lista de 2021)|I|C|1|Z203,W54,W55|perro gato murcielago mordida|
Rabia humana|A82.0 y A82.1|I|CL|1|A82||
Leptospirosis|A27.0 a A27.9|I|L|1|A27||
Brucelosis|A23.0 a A23.9|I|LN|1|A23||
Hantavirus|A98.5 y B33.4|I|L|1|A985,B334||
Meningitis eosinofílica|B83.2|I|L|1|B832|caracol angiostrongylus|
Peste|A20.0 a A20.9|I|L|1|A20||`],
['Tóxicos y venenos',`
Intoxicación por plaguicidas|T60.0 a T60.9|I|CL|1|T60|organofosforado veneno raticida paraquat|
Alcohol metílico|T51.1|I|CL|1|T511|metanol licor adulterado|
Mordedura de serpiente|T63.0|I|CL|1|T630|ofidico vibora equis|
Picadura de araña venenosa|T63.3|I|CL|1|T633||
Contacto con otros animales venenosos|T63|I|C|1|T63|alacran escorpion avispa|
Otros efectos tóxicos|T61 a T65|I|CL|1|T61,T62,T64,T65,T52,T53,T54,T55,T56,T57,T58,T59|metales solventes gas|`],
['Respiratorias',`
Neumonía|J12 a J18 y J20 a J22|S|C|0|J12,J13,J14,J15,J16,J17,J18,J20,J21,J22|bronquitis bronquiolitis respiratoria inferior|
Tuberculosis pulmonar|A15.0, A15.1 y A16.0|I|L|1|A15,A16|tb bacilo koch tos|
Influenza grave inusitada|J09 a J11|I|L|1|J09,J10|gripe h1n1 irag|
COVID-19|U07.1 y U07.2|I|L|1|U07|coronavirus sars|Así consta en la lista de 2021. La norma de 2025 la pasa a la vigilancia centinela de los hospitales.
SARS|U04.9|I|L|1|U04||`],
['Otras infecciones',`
VIH y sida|B20 a B24|I|L|1|B20,B21,B22,B23,B24|vih|
Hepatitis C|B17.1|I|L|1|B171|vhc|
Lepra|A30.0 a A30.9|I|L|1|A30|hansen|
Mano, pie y boca|B08.4|S|C|0|B084|coxsackie|Consta en la lista de 2021, no en la norma de 2025. Pregunta en tu distrito si la siguen contando.`],
['Síndromes: notifica la sospecha',`
Fiebre con erupción no vesicular|R21|I|L|1||exantema sarampion rubeola rash|Se notifica cuando hay fiebre y erupción, sin esperar el resultado.
Parálisis flácida aguda|U54|I|L|1|G610|polio guillain barre debilidad|Se busca en menores de 15 años, para descartar polio.
Síndrome febril hemorrágico o ictérico agudo|U51|I|L|1|U51,A99|ictericia sangrado|
Síndrome meningoencefálico|G04.9|I|L|1|G049,G039,G009|meningitis encefalitis|
Diarrea aguda con deshidratación grave|U50|I|L|1||colera|
Infección respiratoria aguda grave inusitada|J09 a J22 y U04|I|L|1||irag|`],
['Muertes',`
Muerte materna|Capítulo O|I|C|1||embarazo parto puerperio|Avisa de inmediato. La historia clínica queda en custodia en 4 horas como máximo y el registro va en las primeras 24.
Muerte neonatal|Capítulo P|I|C|1||recien nacido|Avisa de inmediato. La historia clínica queda en custodia en 4 horas como máximo y el registro va en las primeras 24.
Muerte infantil|Menores de un año|I|C|1||lactante|`],
['Eventos internacionales',`
Ántrax|A22.0 a A22.9|I|L|1|A22|carbunco|
Ébola|A98.4|I|L|1|A984||
Viruela|B03|I|L|1|B03||
Fiebre de Lassa|A96.2|I|L|1|A962||
Encefalitis del Nilo Occidental|A92.3|I|L|1|A923||
Encefalitis equina venezolana|A92.2|I|L|1|A922||
Encefalitis equina del este|A83.2|I|L|1|A832||
Cualquier evento raro o inesperado|Sin código|I|L|1||brote inusitado desconocido|`]];
const q=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const L=G.flatMap(([g,t],i)=>t.trim().split('\n').map(l=>{const[n,c,u,r,f,p,s,x]=l.split('|');return{g:i,n,c,u,r,f:f==='1',p:p?p.split(','):[],b:q(`${n} ${s} ${c}`),x:x||''}}));
/* el patrón más largo gana: A971 antes que A97 */
const cie=c=>{c=String(c||'').replace(/[.\s]/g,'').toUpperCase();let m=null,w=0;if(c.length>2)for(const x of L)for(const p of x.p)if(c.startsWith(p)&&p.length>w){m=x;w=p.length}return m};
/* Semana epidemiológica: domingo a sábado; la primera es la que tiene al menos cuatro días de enero */
const uno=a=>{const e=new Date(Date.UTC(a,0,1)),d=e.getUTCDay();return e.getTime()+(d<=3?-d:7-d)*864e5};
const semana=iso=>{const t=Date.parse(iso+'T00:00:00Z');if(isNaN(t))return null;let a=+iso.slice(0,4);if(t>=uno(a+1))a++;else if(t<uno(a))a--;const n=Math.floor((t-uno(a))/6048e5)+1,i=uno(a)+(n-1)*6048e5;return{n,a,de:new Date(i).toISOString().slice(0,10),al:new Date(i+5184e5).toISOString().slice(0,10)}};
globalThis.PrasyNoti={G:G.map(x=>x[0]),L,cie,semana,q,R:{L:'laboratorio',N:'nexo epidemiológico',C:'clínica'}};
})();
