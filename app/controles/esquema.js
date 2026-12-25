/* Prasy · esquema de vacunación 2026 y paquete priorizado del MSP, los mismos de la extensión. Lo arma web_nueva_fuentes/app/arma_calc.mjs */
(()=>{
const PQ_NINO = [
{ m: -1, e: "Nacimiento", l: ["Apego precoz", "Lactancia materna en la primera hora", "Pinzamiento y corte oportuno del cordón umbilical"] },
{ m: 0, e: "0 – 1 mes", l: ["Primer control de niño sano (3 a 5 días de nacido)", "Vacuna BCG (primeras 24 horas; hasta 11 meses 29 días si no se aplicó)", "Vacuna HB (primeras 24 horas)", "Tamizaje metabólico (4 a 28 días)", "Tamizaje auditivo (a partir de las 24 horas de nacido)"] },
{ m: 2, e: "2 meses", l: ["Control de niño sano", "1.ª dosis vacuna hexavalente (reemplaza a pentavalente + fIPV)", "1.ª dosis vacuna neumococo", "1.ª dosis vacuna rotavirus (máximo hasta 3 meses 29 días)", "Consejería lactancia materna exclusiva"] },
{ m: 3, e: "3 meses", l: ["Control de niño sano", "Consejería lactancia materna exclusiva"] },
{ m: 4, e: "4 meses", l: ["Control de niño sano", "2.ª dosis vacuna hexavalente", "2.ª dosis vacuna neumococo", "2.ª dosis vacuna rotavirus (máximo hasta 7 meses 29 días)", "Consejería lactancia materna exclusiva"] },
{ m: 5, e: "5 meses", l: ["Control de niño sano", "Consejería lactancia materna exclusiva"] },
{ m: 6, e: "6 meses", l: ["Control de niño sano", "3.ª dosis vacuna hexavalente", "3.ª dosis vacuna poliomielitis (bOPV)", "3.ª dosis vacuna neumococo (máximo hasta 11 meses 29 días)", "Consejería lactancia materna y alimentación complementaria", "Suplementación de micronutrientes en polvo", "1.ª suplementación de vitamina A", "1.ª valoración de hemoglobina", "Vacuna influenza estacional pediátrica (dos dosis entre 6 y 11 meses con intervalo de 1 mes) y COVID-19 en campañas"] },
{ m: 7, e: "7 meses", l: ["Control de niño sano", "Consejería lactancia materna y alimentación complementaria", "Consejería suplementación de micronutrientes en polvo"] },
{ m: 8, e: "8 meses", l: ["Control de niño sano", "Consejería lactancia materna y alimentación complementaria", "Consejería suplementación de micronutrientes en polvo"] },
{ m: 10, e: "10 meses", l: ["Control de niño sano", "Consejería lactancia materna y alimentación complementaria", "Consejería suplementación de micronutrientes en polvo"] },
{ m: 12, e: "12 meses", l: ["Control de niño sano", "1.ª dosis vacuna SRP", "1.ª dosis vacuna fiebre amarilla", "Vacuna influenza estacional (a partir del año, 1 dosis anual)", "2.ª suplementación de vitamina A", "2.ª valoración de hemoglobina", "Consejería lactancia materna y alimentación complementaria"] },
{ m: 15, e: "15 meses", l: ["Control de niño sano", "Dosis única vacuna varicela", "Consejería lactancia materna y alimentación complementaria"] },
{ m: 18, e: "18 meses", l: ["Control de niño sano", "1.er refuerzo vacuna hexavalente", "1.er refuerzo vacuna poliomielitis (bOPV)", "2.ª dosis vacuna SRP", "3.ª suplementación de vitamina A", "3.ª valoración de hemoglobina", "Consejería lactancia materna y alimentación complementaria"] },
{ m: 21, e: "21 meses", l: ["Control de niño sano", "Consejería lactancia materna y alimentación complementaria"] },
{ m: 24, e: "24 meses", l: ["Control de niño sano", "4.ª suplementación de vitamina A", "4.ª valoración de hemoglobina", "Consejería lactancia materna y alimentación complementaria", "Vacuna influenza estacional (1 dosis anual)"] }
];
const PQ_EMB = [
{ k: "1", e: "Primer trimestre (hasta 12 semanas)", l: ["Primer control prenatal", "Tamizaje VIH", "Examen VDRL", "Primer eco obstétrico", "Consejería", "Prescripción de hierro más ácido fólico", "Vacunas DT e influenza de acuerdo a historial", "EMO – urocultivo", "Valoración de hemoglobina", "Pruebas TORCH", "Planificación del parto y transporte"] },
{ k: "2", e: "Segundo trimestre (12 – 24 semanas)", l: ["Al menos dos controles prenatales", "Segundo eco obstétrico (semanas 18 a 24)", "Tamizaje VIH", "Prescripción de hierro más ácido fólico", "EMO – urocultivo (una vez después de la semana 20)", "Proteinuria (desde la semana 20)", "Sesiones de educación prenatal (desde la semana 20)", "Consejería", "Vacunas DT e influenza de acuerdo a historial", "Vacuna Tdap (1 dosis desde la semana 20; esquema 2026)"] },
{ k: "3", e: "Tercer trimestre (desde 25 semanas)", l: ["Al menos dos controles prenatales", "Tercer eco obstétrico (semanas 30 a 36)", "Tamizaje VIH", "Prescripción de hierro más ácido fólico", "Proteinuria", "Valoración de hemoglobina", "Sesiones de educación prenatal", "Consejería", "Vacunas DT e influenza de acuerdo a historial", "Vacuna Tdap si aún no la recibió", "Vacuna VSR (1 dosis entre las semanas 28 y 36)"] },
{ k: "pp", e: "Posparto", l: ["Controles posparto (mínimo 3)", "Prescripción de hierro más ácido fólico (hasta 3 meses)", "Consejería"] }
];
const VAC_NINO = [
{ m: 0, e: "Recién nacido", v: ["BCG · dosis única (primeras 24 h; si no, hasta los 11 meses 29 días)", "Hepatitis B · dosis neonatal (primeras 24 h)"] },
{ m: 2, e: "2 meses", v: ["Hexavalente celular · 1.ª dosis", "Neumococo conjugada · 1.ª dosis", "Rotavirus · 1.ª dosis (máximo hasta 3 meses 29 días)"] },
{ m: 4, e: "4 meses", v: ["Hexavalente celular · 2.ª dosis", "Neumococo conjugada · 2.ª dosis", "Rotavirus · 2.ª dosis (máximo hasta 7 meses 29 días)"] },
{ m: 6, e: "6 meses", v: ["Hexavalente celular · 3.ª dosis", "bOPV oral (polio) · 3.ª dosis", "Neumococo conjugada · 3.ª dosis (máximo hasta 11 meses 29 días)", "Influenza estacional · desde los 6 meses en campaña anual (2 dosis con 1 mes de intervalo si es la primera vez, entre 6 y 11 meses)", "COVID-19 · desde los 6 meses en campaña anual"] },
{ m: 12, e: "12 meses", v: ["SRP (sarampión, rubéola, parotiditis) · 1.ª dosis", "Fiebre amarilla · dosis única", "Influenza estacional · 1 dosis anual"] },
{ m: 15, e: "15 meses", v: ["Varicela · 1.ª dosis"] },
{ m: 18, e: "18 meses", v: ["Hexavalente celular · 1.er refuerzo", "bOPV oral (polio) · 1.er refuerzo", "SRP · 2.ª dosis"] },
{ m: 60, e: "5 años", v: ["DPT · 2.º refuerzo", "bOPV oral (polio) · 2.º refuerzo", "Varicela · 2.ª dosis"] },
{ m: 108, e: "9 años", v: ["VPH (virus del papiloma humano) · dosis única"] },
{ m: 180, e: "15 años", v: ["dT (difteria y tétanos) · 1 dosis"] }
];
const VAC_EMB = [
{ desde: 0, t: "dT (difteria y tétanos)", d: "Revisar antecedente vacunal: iniciar, completar o finalizar el esquema de 5 dosis según corresponda" },
{ desde: 0, t: "Hepatitis B", d: "Revisar antecedente vacunal: esquema de 3 dosis (0, 1 y 6 meses) según corresponda" },
{ desde: 0, t: "Influenza estacional", d: "Incluida en la vacunación prenatal; en cualquier trimestre durante la campaña anual" },
{ desde: 0, t: "COVID-19", d: "Según la campaña vigente y el antecedente vacunal" },
{ desde: 20, t: "Tdap (tétanos, difteria y tos ferina acelular)", d: "1 dosis en cada embarazo, desde la semana 20 hasta el parto (idealmente entre las semanas 27 y 36)" },
{ desde: 28, hasta: 36, t: "Virus sincitial respiratorio (VSR)", d: "1 dosis en cada embarazo, entre las semanas 28 y 36 de gestación" }
];
globalThis.Esquema={PQ_NINO,PQ_EMB,VAC_NINO,VAC_EMB};
})();
