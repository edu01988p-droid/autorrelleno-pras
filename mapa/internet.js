/* Mapa Rural · lo que han publicado otras páginas sobre los centros. Son resúmenes con palabras propias, con su medio, fecha y enlace.
   No son reseñas de Prasy ni llevan nota. a = de un centro (unicódigo), c = de un cantón (provincia|cantón), p = de todo el país.
   Para agregar: abrir la página, leerla completa y resumir solo lo que dice. Sin nombres de personas. */
window.INTERNET=(()=>{
const M='El Mercurio',X='Expreso',P='Primicias',B='https://';
const N={
 zapotillo1:{m:P,f:'2021-03-04',u:B+'primicias.ec/noticias/sociedad/medicos-rurales-esperan-recibir-vacuna-nuevo-lote',x:'En una comunidad de menos de mil habitantes no había agua, y la luz y el internet fallaban. El centro no tenía dónde dormir: arrendaron en Alamor, a hora y media en moto, mitad asfalto y mitad lastre. La mayor parte del trabajo eran visitas a las casas.'},
 wampuik:{m:M,f:'2025-04-28',u:B+'elmercurio.com.ec/amazonia/2025/04/28/salud-taisha-ninos-mueren',x:'Atiende a unas 1.500 personas de cerca de 10 comunidades. Rotan dos médicos, dos enfermeras y dos odontólogos. La casa es de madera y está deteriorada, falta una camilla adecuada, la luz viene de paneles solares y no hay agua potable. Hay comunidades a 4 o 6 horas a pie.'},
 taisha1:{m:M,f:'2025-04-28',u:B+'elmercurio.com.ec/?p=1188970',x:'No hay vuelos fijos. Una avioneta suele costar entre 180 y 220 dólares, y a veces más. A Mashuim son 25 minutos por aire o de 4 a 5 días a pie. El Ministerio paga la ambulancia aérea de ida; el regreso, no.'},
 taisha2:{m:M,f:'2026-04-22',u:B+'elmercurio.com.ec/?p=1253412',x:'Se llega en avioneta. El personal vive en casas precarias, con pocos servicios básicos e insumos.'},
 marianita:{m:'El Diario',f:'2026-12-11',u:B+'www.eldiario.ec/manta/salud-rural-en-manta-entre-las-carencias-denunciadas-por-ciudadanos-y-la-operatividad-defendida-por-el-msp-11122026',x:'Hay dos versiones. Los vecinos dicen que faltan médicos. Las autoridades de salud dicen que el centro funciona con normalidad.'},
 puna:{m:X,f:'2025-08-18',u:B+'www.expreso.ec/guayaquil/puna-el-drama-de-enfermarse-en-una-isla-con-atencion-medica-deficiente-video-253765.html',x:'Atiende hasta las 16:30 y los casos graves salen en lancha a Guayaquil. Los vecinos cuentan que hay pocas medicinas. Se ven mucho los parásitos y la sarna, y el agua llega a costar hasta 5 dólares.'},
 barra:{m:X,f:'2021-06-11',u:B+'www.expreso.ec/guayaquil/medicos-rurales-implementos-recursos-necesarios-106276.html',x:'Los rurales de ese año contaban que las comunidades quedan lejos, en zonas de riesgo, y que no tenían transporte, medicinas suficientes ni bono.'},
 tumbaco:{m:P,f:'2026-03-10',u:B+'www.primicias.ec/sociedad/centros-salud-crisis-atencion-desabastecimiento-medicinas-hospitales-msp-ecuador-117669/',x:'Los pacientes cuentan que esperan mucho y que a veces les piden comprar insumos.'},
 cotopaxi:{m:'El Comercio',f:'2013',u:B+'www.elcomercio.com/tendencias/salud/ruraleando-medicina-narrada-medico.html',x:'Una médica contó su año rural en un blog: el trabajo de todos los días, lo que aprendió de la gente y lo bueno que se llevó.'},
 sueldo:{m:X,f:'2026-01-14',u:B+'www.expreso.ec/actualidad/politica/medicos-rurales-denuncian-precariedad-pese-que-msp-incorpora-5-313-profesionales-271054.html',x:'Rurales de varias provincias contaron que el sueldo ronda los 870 dólares y que hubo bonos y décimos atrasados. Algunos puestos no tienen dónde dormir ni suficientes medicinas, y el transporte lo paga cada uno.'},
 segur:{m:X,f:'2025-04-28',u:B+'www.expreso.ec/actualidad/ano-medicina-rural-enfrenta-recien-graduados-ecuador-violento-240482.html',x:'Habla de extorsiones y asaltos a rurales en la Costa, sobre todo en Los Ríos y Esmeraldas. Antes de elegir, pregunta en el distrito y a quien ya estuvo ahí.'},
 bono:{m:X,f:'2021-12-15',u:B+'www.expreso.ec/actualidad/medicos-rurales-hambre-117553.html',x:'Ese año se rebajaron bonos y hubo meses sin pago en Carchi. Un vuelo a la Amazonía costaba unos 200 dólares.'},
 covid:{m:P,f:'2020-09-18',u:B+'www.primicias.ec/noticias/sociedad/medicos-rurales-salarios-atrasos-covid/',x:'En la pandemia hubo sueldos atrasados. El bono por lugar era de 10 a 20 % y cada médico tenía 500 pacientes o más.'}};
return{N,
 a:{'001504':['wampuik'],'001300':['marianita'],'000904':['puna'],'002836':['puna'],'000905':['puna'],'001404':['barra'],'001706':['tumbaco'],'001704':['tumbaco'],'000348':['cotopaxi']},
 c:{'Morona Santiago|Taisha':['taisha1','taisha2','wampuik'],'Loja|Zapotillo':['zapotillo1']},
 p:['sueldo','segur','bono','covid']}})();
