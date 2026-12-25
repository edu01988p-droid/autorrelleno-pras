/* Prasy · las calculadoras de la extensión, para el celular. Lo arma web_nueva_fuentes/app/arma_calc.mjs */
(()=>{
(function (g) {
const P = (t, c, o = {}) => ({ t, c, ...o });
const FARMACOS = {
paracetamol: { n: "Paracetamol", mgkg: 15, rango: [10, 15], med: 12, frec: 6, max_dia: 75, max_dosis: 1000, dias: 3, pres: [P("Jarabe 160 mg/5 ml (MSP)", 32, { busca: "PARACETAMOL - LIQUIDO ORAL - 160", vol: 60 }), P("Gotas 100 mg/ml (MSP)", 100, { busca: "PARACETAMOL - LIQUIDO ORAL - 100", vol: 15 }), P("Supositorio 100 mg (MSP)", 100, { u: "supositorio(s)", busca: "PARACETAMOL - SOLIDO RECTAL - 100", via: "RECTAL" }), P("Jarabe 120 mg/5 ml (comercial)", 24)] },
ibuprofeno: { n: "Ibuprofeno (mayores de 6 meses)", mgkg: 10, rango: [5, 10], med: 7, frec: 8, max_dia: 40, max_dosis: 400, minMeses: 6, dias: 3, pres: [P("Suspensión 200 mg/5 ml (MSP)", 40, { busca: "IBUPROFENO - LIQUIDO ORAL - 200", vol: 100 }), P("Suspensión 100 mg/5 ml (comercial)", 20)] },
amoxicilina: { n: "Amoxicilina (dosis estándar)", mgkgdia: 50, frec: 12, max_dosis: 1000, dias: 10, pres: [P("Suspensión 250 mg/5 ml (MSP)", 50, { busca: "AMOXICILINA - LIQUIDO ORAL - 250", vol: 100 }), P("Suspensión 500 mg/5 ml (comercial)", 100)] },
amoxi_alta: { n: "Amoxicilina dosis alta (OMA / neumonía)", mgkgdia: 90, rango: [80, 90], med: 85, frec: 12, max_dosis: 2000, dias: 10, pres: [P("Suspensión 250 mg/5 ml (MSP)", 50, { busca: "AMOXICILINA - LIQUIDO ORAL - 250", vol: 100 }), P("Suspensión 500 mg/5 ml (comercial)", 100)] },
amoxiclav: { n: "Amoxicilina + ácido clavulánico", mgkgdia: 40, rango: [20, 40], frec: 8, max_dosis: 500, dias: 7, pres: [P("Suspensión (250 + 62,5 mg)/5 ml (MSP)", 50, { busca: "AMOXICILINA + ACIDO CLAVULANICO - SOLIDO ORAL (POLVO) - 250", vol: 100 }), P("Suspensión (125 + 31,25 mg)/5 ml", 25)], nota: "Dosis calculada por amoxicilina. Suspensión 4:1 (250 + 62,5 o 125 + 31,25): 20–40 mg/kg/día cada 8 h, para no pasar de 10 mg/kg/día de clavulánico. La 7:1 (400 + 57 mg/5 ml) es otro esquema: 25–45 mg/kg/día cada 12 h" },
cotrimoxazol: { n: "Cotrimoxazol (sulfametoxazol + trimetoprima)", mgkgdia: 8, rango: [8, 10], med: 9, frec: 12, max_dosis: 160, minMeses: 2, dias: 7, pres: [P("Suspensión (200 + 40 mg)/5 ml (MSP)", 8, { busca: "COTRIMOXAZOL - LIQUIDO ORAL", vol: 100 })], nota: "Dosis calculada por trimetoprima" },
azitromicina: { n: "Azitromicina (3 días)", mgkgdia: 10, nota: "Faringoamigdalitis: 20 mg/kg/día por 3 días", frec: 24, max_dosis: 500, dias: 3, pres: [P("Suspensión 200 mg/5 ml", 40, { busca: "AZITROMICINA - SOLIDO ORAL (POLVO) - 200", vol: 15 })] },
claritromicina: { n: "Claritromicina", mgkgdia: 15, frec: 12, max_dosis: 500, dias: 7, pres: [P("Suspensión 250 mg/5 ml", 50, { busca: "CLARITROMICINA - SOLIDO ORAL (POLVO) - 250", vol: 60 }), P("Suspensión 125 mg/5 ml", 25, { busca: "CLARITROMICINA - SOLIDO ORAL (POLVO) - 125", vol: 60 })] },
cefalexina: { n: "Cefalexina", mgkgdia: 50, rango: [25, 100], frec: 6, max_dosis: 1000, dias: 7, pres: [P("Suspensión 250 mg/5 ml", 50, { busca: "CEFALEXINA - SOLIDO ORAL (POLVO) - 250", vol: 100 })] },
penicilina: { n: "Penicilina benzatínica (faringoamigdalitis)", fija: (e, p) => p < 27 ? 600000 : 1200000, porPeso: true, uni: "UI", pres: [P("Frasco 1.200.000 UI (MSP)", 1200000, { u: "frasco(s)", busca: "BENCILPENICILINA BENZATINICA (PENICILINA G BENZATINICA) - SOLIDO PARENTERAL - 1200000", via: "PARENTERAL (INTRAMUSCULAR)", medida: "Unidades Internacionales", mitad: true })], nota: "Dosis única intramuscular: < 27 kg 600.000 UI; ≥ 27 kg 1.200.000 UI. Sífilis: 50.000 UI/kg (máx. 2.400.000)" },
metronidazol: { n: "Metronidazol", mgkgdia: 30, rango: [15, 50], nota: "Giardiasis: 15 · amebiasis: 40–50 mg/kg/día", frec: 8, max_dosis: 500, dias: 7, pres: [P("Suspensión 250 mg/5 ml (MSP)", 50, { busca: "METRONIDAZOL - LIQUIDO ORAL - 250", vol: 100 })] },
ondansetron: { n: "Ondansetrón (vómitos, mayores de 6 meses)", mgkg: 0.15, rango: [0.1, 0.15], med: 0.12, unica: true, max_dosis: 4, minMeses: 6, pres: [P("Tableta 4 mg (MSP)", 4, { u: "tableta(s)", busca: "ONDANSETRON - SOLIDO ORAL - 4", mitad: true }), P("Ampolla 2 mg/ml (MSP, IV/IM)", 2, { busca: "ONDANSETRON - LIQUIDO PARENTERAL - 2", via: "PARENTERAL (INTRAVENOSO/INTRAMUSCULAR)" }), P("Solución oral 4 mg/5 ml (comercial)", 0.8)], nota: "En gastroenteritis: dosis única antes de iniciar la rehidratación oral" },
salbutamol: { n: "Salbutamol jarabe", mgkg: 0.15, rango: [0.05, 0.15], med: 0.1, frec: 8, max_dosis: 4, dias: 5, pres: [P("Jarabe 2 mg/5 ml", 0.4, { busca: "SALBUTAMOL - LIQUIDO ORAL - 2", vol: 120 })] },
loratadina: { n: "Loratadina (mayores de 2 años)", fija: (e, p) => e < 24 ? null : (p && p >= 30) || e >= 144 ? 10 : 5, frec: 24, dias: 5, pres: [P("Jarabe 5 mg/5 ml (MSP)", 1, { busca: "LORATADINA - LIQUIDO ORAL - 5", vol: 60 })], nota: "5 mg/día si pesa < 30 kg; 10 mg/día si ≥ 30 kg", minTxt: "No indicada en menores de 2 años" },
difenhidramina: { n: "Difenhidramina (mayores de 2 años)", mgkgdia: 5, frec: 6, max_dosis: 50, minMeses: 24, dias: 3, pres: [P("Jarabe 12,5 mg/5 ml (MSP)", 2.5, { busca: "DIFENHIDRAMINA - LIQUIDO ORAL - 12", vol: 100 })] },
clotrimazol: { n: "Clotrimazol crema 1 % (tópico)", texto: ["Aplicar una capa fina en la zona afectada cada 12 horas", "Continuar 1–2 semanas después de que desaparezcan las lesiones (total 2–4 semanas)", "En dermatitis del pañal: limpiar y secar bien antes de cada aplicación"], frec: 12, dias: 14,
rxFija: { dosis: 1, medida: "Unidades", via: "TÓPICO" }, pres: [P("Crema 1 % (MSP)", 1, { busca: "CLOTRIMAZOL - SEMISOLIDO CUTANEO - 1", cantFija: 1, via: "TÓPICO" })] },
hierro: { n: "Hierro elemental (tratamiento)", mgkgdia: 3, nota: "MSP: 3 mg/kg/día, máximo 50 mg al día, por 3 meses", frec: 24, max_dosis: 50, dias: 90, pres: [P("Gotas 25 mg/ml de hierro elemental", 25, { busca: "SULFATO FERROSO - LIQUIDO ORAL - 25", vol: 30 })] },
albendazol: { n: "Albendazol (dosis única)", fija: (e) => e < 12 ? null : e < 24 ? 200 : 400, pres: [P("Suspensión 100 mg/5 ml, frasco de 20 ml (MSP)", 20, { busca: "ALBENDAZOL - LIQUIDO ORAL - 100", vol: 20 }), P("Tableta 400 mg (MSP)", 400, { u: "tableta(s)", busca: "ALBENDAZOL - SOLIDO ORAL - 400", mitad: true })], minTxt: "No indicado en menores de 1 año" },
zinc: { n: "Zinc (diarrea, 10–14 días)", fija: (e) => e < 6 ? 10 : 20, frec: 24, dias: 14, pres: [P("Jarabe 20 mg/5 ml (MSP)", 4, { busca: "ZINC - LIQUIDO ORAL - 20", vol: 100 })] },
vitamina_a: { n: "Vitamina A (suplemento, 6 a 59 meses)", fija: (e) => e < 6 || e >= 60 ? null : e < 12 ? 100000 : 200000, uni: "UI", pres: [P("Cápsula blanda 50.000 UI (MSP)", 50000, { u: "cápsula(s)", busca: "RETINOL (VITAMINA A) - SOLIDO ORAL (CAPSULA BLANDA) - 50000 UI", medida: "Unidades Internacionales", porUnidad: true })],
nota: "6–11 meses: 100.000 UI una vez · 12–59 meses: 200.000 UI cada 6 meses", minTxt: "Solo para niños de 6 a 59 meses" }
};
g.PrasyFarmacos = FARMACOS;
})(globalThis);
(()=>{
const $=()=>null,calcular=()=>{};
const n = (v) => { const x = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(x) ? x : NaN; };
const r1 = (x) => (Math.round(x * 10) / 10).toLocaleString("es-EC");
const r0 = (x) => Math.round(x).toLocaleString("es-EC");
const hoyISO = () => new Date().toISOString().slice(0, 10);
const fecha = (d) => d.toLocaleDateString("es-EC", { day: "2-digit", month: "2-digit", year: "numeric" });
const dias = (a, b) => Math.round((b - a) / 864e5);
const D = (s) => { if (!s) return null; const d = new Date(s + "T12:00:00"); return isNaN(d) ? null : d; };
const sem = (d) => `${Math.floor(d / 7)} semanas ${d % 7} días`;
const sel = (id, etq, ops) => ({ id, etq, tipo: "sel", ops });
const num = (id, etq, unidad) => ({ id, etq, tipo: "num", unidad });
const fec = (id, etq, def) => ({ id, etq, tipo: "fecha", def });
const chk = (id, etq, pts = 1) => ({ id, etq, tipo: "chk", pts });
const puntos = (v, campos) => campos.filter(c => c.tipo === "chk" && v[c.id]).reduce((s, c) => s + c.pts, 0) + campos.filter(c => c.tipo === "sel").reduce((s, c) => s + (n(v[c.id]) || 0), 0);
const res = (titulo, lineas, copiar) => ({ titulo, lineas, copiar: copiar || `${titulo}. ${lineas.join(". ")}` });
const imcDe = (p) => p && p.peso && p.talla ? p.peso / ((p.talla / 100) ** 2) : null;
const RIESGO_OBS = [["ALTO", 8], ["MEDIANO", 4], ["BAJO", 0]];
const ESTADO = [["BUEN", "Bueno"], ["REGULAR", "Regular"], ["MAL", "Malo"]];
const SEXO = [["", "—"], ["m", "Hombre"], ["f", "Mujer"]];
const dec = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-EC");
const zLMS = (x, [L, M, S], peso) => {
let z = L ? (Math.pow(x / M, L) - 1) / (L * S) : Math.log(x / M) / S;
if (peso && Math.abs(z) > 3) { // ajuste OMS para indicadores de peso fuera de ±3 DE
const sd = (k) => M * Math.pow(1 + L * S * k, 1 / L);
z = z > 3 ? 3 + (x - sd(3)) / (sd(3) - sd(2)) : -3 + (x - sd(-3)) / (sd(-2) - sd(-3));
}
return z;
};
const lmsEdad = (tabla, mes) => { if (!tabla) return null; const i = Math.floor(mes), f = mes - i; if (i < 0 || i >= tabla.length) return null; const a = tabla[i], b = tabla[Math.min(i + 1, tabla.length - 1)]; return a.map((v, k) => v + (b[k] - v) * f); };
const lmsTalla = (t, cm) => { if (!t) return null; const x = (cm - t.ini) / t.paso, i = Math.floor(x), f = x - i; if (i < 0 || i >= t.v.length) return null; const a = t.v[i], b = t.v[Math.min(i + 1, t.v.length - 1)]; return a.map((v, k) => v + (b[k] - v) * f); };
function antropometria(sexo, meses, peso, talla) {
const T = globalThis.OMS_LMS; if (!T || !sexo || meses == null || !peso || !talla) return null;
const s = sexo === "m" ? "m" : "f", imc = peso / ((talla / 100) ** 2), r = { imc };
const pe = meses <= 120 && lmsEdad(T["pe" + s], meses); if (pe) r.pe = zLMS(peso, pe, true);
const te = lmsEdad(T["te" + s], meses); if (te) r.te = zLMS(talla, te);
const ie = lmsEdad(T["ie" + s], meses); if (ie) r.ie = zLMS(imc, ie, true);
if (meses < 60) { const pt = meses < 24 ? lmsTalla(T["pl" + s], talla) : lmsTalla(T["ph" + s], talla); if (pt) r.pt = zLMS(peso, pt, true); }
const dx = [];
if (meses < 60) { const z = r.pt != null ? r.pt : r.ie;
if (z != null) dx.push(z > 3 ? "OBESIDAD" : z > 2 ? "SOBREPESO" : z > 1 ? "RIESGO DE SOBREPESO" : z >= -2 ? "NORMAL" : z >= -3 ? "DESNUTRICIÓN AGUDA MODERADA" : "DESNUTRICIÓN AGUDA SEVERA");
if (r.pe != null && r.pe < -2) dx.push(r.pe < -3 ? "BAJO PESO SEVERO PARA LA EDAD" : "BAJO PESO PARA LA EDAD");
} else if (r.ie != null) dx.push(r.ie > 2 ? "OBESIDAD" : r.ie > 1 ? "SOBREPESO" : r.ie >= -2 ? "NORMAL" : r.ie >= -3 ? "DELGADEZ" : "DELGADEZ SEVERA");
const te1 = r.te != null ? Math.round(r.te * 10) / 10 : null;
if (te1 != null && te1 <= -2) { dx.push(te1 <= -3 ? "TALLA BAJA SEVERA (DESNUTRICIÓN CRÓNICA)" : "TALLA BAJA (DESNUTRICIÓN CRÓNICA)"); r.tallaBaja = te1 <= -3 ? "severa" : "moderada"; }
r.dx = dx.length ? dx : null;
return r;
}
const zTxt = (z) => Math.abs(z) < 0.05 ? "0" : (z > 0 ? "+" : "") + dec(z, 1);
const tempTxt = (t) => t < 35 ? "HIPOTÉRMICO" : t < 37.5 ? "AFEBRIL" : t < 38 ? "CON FEBRÍCULA" : "FEBRIL";
const FEM = { ACTIVO: "ACTIVA", REACTIVO: "REACTIVA", HIDRATADO: "HIDRATADA", ORIENTADO: "ORIENTADA", "HIPOTÉRMICO": "HIPOTÉRMICA", HIPERTENSO: "HIPERTENSA", HIPOTENSO: "HIPOTENSA", NORMOTENSO: "NORMOTENSA" };
const generoTxt = (w, f) => f ? w.replace(/[A-ZÁÉÍÓÚÑ]+/g, x => FEM[x] || x) : w;
function scoreMamaPuntos(t, tas, tad, fc, fr, sat, o2 = 0, nc = 0, gu = 0) {
const P = { TEMPERATURA: t < 35 ? 3 : t < 36 ? 1 : t < 37.5 ? 0 : t < 38.3 ? 1 : t < 39 ? 2 : 3,
"PRESIÓN SISTÓLICA": tas <= 70 ? 3 : tas <= 79 ? 2 : tas <= 89 ? 1 : tas <= 139 ? 0 : tas <= 149 ? 1 : tas <= 159 ? 2 : 3,
"PRESIÓN DIASTÓLICA": tad <= 49 ? 1 : tad <= 89 ? 0 : tad <= 99 ? 1 : tad <= 109 ? 2 : 3,
"FRECUENCIA CARDÍACA": fc <= 40 ? 3 : fc <= 49 ? 2 : fc <= 99 ? 0 : fc <= 109 ? 1 : fc <= 129 ? 2 : 3,
"FRECUENCIA RESPIRATORIA": fr <= 10 ? 3 : fr <= 20 ? 0 : fr <= 24 ? 1 : fr <= 29 ? 2 : 3,
"SATURACIÓN DE OXÍGENO": sat <= 88 ? 3 : sat <= 90 ? 2 : sat <= 93 ? 1 : 0, OXIGENOTERAPIA: o2, "NIVEL DE CONSCIENCIA": nc, "GASTO URINARIO": gu };
const tot = Object.values(P).reduce((a, b) => a + b, 0), tres = Object.values(P).some(x => x === 3);
const det = Object.entries(P).filter(([, x]) => x).map(([k, x]) => `${k} ${x}`).join(", ");
const niv = tot >= 5 || tres ? "RIESGO ALTO" : tot >= 2 ? "RIESGO MODERADO" : tot === 1 ? "RIESGO BAJO" : "SIN ALTERACIÓN";
return { tot, det, niv };
}
const rangoFC = (m) => m < 12 ? [100, 160] : m < 24 ? [90, 150] : m < 72 ? [80, 140] : m < 144 ? [70, 120] : [60, 100];
const limFR = (m) => m < 2 ? 60 : m < 12 ? 50 : m < 60 ? 40 : m < 144 ? 30 : 20;
const edadTxt = (m) => { const a = Math.floor(m / 12), mm = Math.floor(m % 12); const d = Math.round(m * 30.44); return a < 1 ? (mm ? `${mm} ${mm === 1 ? "MES" : "MESES"}` : d >= 1 ? `${d} ${d === 1 ? "DÍA" : "DÍAS"}` : "MENOS DE 1 MES") : a < 5 && mm ? `${a} ${a === 1 ? "AÑO" : "AÑOS"} ${mm} ${mm === 1 ? "MES" : "MESES"}` : `${a} ${a === 1 ? "AÑO" : "AÑOS"}`; };
const mesesDe = (fn) => { const d = D(fn); if (!d) return null; const h = new Date(); return (h.getFullYear() - d.getFullYear()) * 12 + (h.getMonth() - d.getMonth()) + (h.getDate() - d.getDate()) / 30.44; };
const NOTA_SV = "Verifica los valores con los registrados y corrige el texto antes de guardarlo.";
function svRes(titulo, texto, lineas, faltan, chips) {
const r = res(titulo, lineas.length ? lineas : ["Texto listo para el examen general"], texto);
r.texto = texto; r.faltan = faltan; r.ef = true; r.chips = chips || []; return r;
}
const chipDx = (dx) => !dx ? null : { t: "Nutrición: " + dx.join(" · ").toLowerCase(), c: dx.every(x => x === "NORMAL") ? "ok" : dx.some(x => /SEVER|AGUDA|OBESIDAD/.test(x)) ? "mal" : "ojo" };
const FARMACOS = globalThis.PrasyFarmacos;
const unidades = (mg, pr) => pr.mitad ? Math.max(0.5, Math.round(mg / pr.c * 2) / 2) : Math.max(1, Math.round(mg / pr.c));
const GOTAS_ML = 20; // 1 ml = 20 gotas
const gotas = (mg, pr) => /^gotas/i.test(pr.t) ? Math.round(mg / pr.c * GOTAS_ML) : null;
const lejos = (mg, pr) => !!pr.u && !pr.porUnidad && !pr.cantFija && Math.abs(unidades(mg, pr) * pr.c - mg) > 0.25 * mg;
const cant = (mg, pr, uni = "mg", suf = "") => { if (!pr.u) { const g = gotas(mg, pr); return (g != null ? `${(Math.round(mg / pr.c * 100) / 100).toLocaleString("es-EC")} ml = ${g} gotas` : `${r1(mg / pr.c)} ml`) + suf; } const k = unidades(mg, pr);
return `≈ ${r1(k)} ${pr.u} (${r0(k * pr.c)} ${uni})${suf}${lejos(mg, pr) ? ` ⚠️ ${k * pr.c > mg ? "más" : "menos"} que la dosis calculada: mejor otra presentación` : ""}`; };
const rangoTxt = (F) => [...new Set(F.rango)].map(x => x.toLocaleString("es-EC")).join("–");
function campoDosis(f) {
const s = f.querySelector('[data-id="f"]'), el = f.querySelector('[data-id="mgk"]'); if (!s || !el) return;
const poner = () => { const F = FARMACOS[s.value], w = el.closest("label"); if (!F || !w) return;
const def = F.med || F.mgkg || F.mgkgdia; w.style.display = def ? "" : "none"; el.value = ""; valores.mgk = "";
if (!def) return; el.placeholder = def.toLocaleString("es-EC"); el.style.width = "110px"; // cuadrito pequeño
w.querySelector("span").textContent = `Dosis habitual: ${def.toLocaleString("es-EC")} mg/kg/${F.mgkg ? "toma" : "día"}${F.rango ? ` (rango ${rangoTxt(F)})` : ""}`; };
s.addEventListener("change", () => { poner(); calcular(); }); poner();
}
function datosRx(key, F, mg) {
const tomas = F.fija || F.unica ? (F.frec || 0) ? 24 / F.frec : 1 : 24 / F.frec;
const frec = F.unica || (F.fija && !F.frec) ? "En Este Momento" : `Cada ${F.frec} Horas`;
const dias = F.dias || 1;
const opciones = F.pres.filter(pr => pr.busca).map(pr => {
let c, dosis = Math.round(mg * 10) / 10;
if (pr.cantFija) c = pr.cantFija;
else if (pr.porUnidad) { c = unidades(mg, pr); dosis = pr.c; }
else if (pr.u) { const k = unidades(mg, pr); c = Math.ceil(k * tomas * dias); dosis = Math.round(k * pr.c * 10) / 10; }
else c = Math.max(1, Math.ceil((mg / pr.c) * tomas * dias / (pr.vol || 100)));
if (F.rxFija) dosis = F.rxFija.dosis;
return { t: pr.t, busca: pr.busca, cant: c, dosis, gotas: gotas(mg, pr), via: pr.via || "ORAL", medida: pr.medida || (F.rxFija && F.rxFija.medida) || "Miligramo", lejos: lejos(mg, pr) };
}).sort((a, b) => a.lejos - b.lejos); // la que da la dosis calculada va primero
return opciones.length ? { key, nombre: F.n.replace(/\s*\(.*$/, ""), frec, dias, opciones } : null;
}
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
const UNICAS = /vacuna|bcg|hb \(|vitamina a|hemoglobina|tamizaje|vdrl|torch|eco obst|urocultivo/i;
const corto = (t) => t.replace(/ \((primeras|máximo|si no|2 dosis|desde)[^)]*\)/g, "");
const lis = (l) => l.map(x => "• " + x);
const CALCS = [
{ id: "pq_nino", cat: "Paquete priorizado", nombre: "Niños: ¿qué le toca a esta edad?", destacada: true, libre: true,
campos: [fec("fn", "Fecha de nacimiento (opcional)"), sel("ver", "O elige la edad", [["", "— Según la fecha de nacimiento —"], ...PQ_NINO.map((x, i) => [String(i), x.e])])],
calc: v => { let i; v._m = null;
if (v.ver !== "" && v.ver != null) i = Number(v.ver);
else { const a = D(v.fn); if (!a) return null; const b = new Date(); let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--;
if (m > 24) return res("Paquete priorizado · niños", [`Edad: ${m} meses`, "El paquete priorizado llega hasta los 24 meses. Desde los 2 años: control anual, influenza 1 dosis anual y vitamina A según la norma."]);
i = PQ_NINO.reduce((k, x, j) => x.m <= m ? j : k, 1); if (m < 1) i = 1; v._m = m; }
const x = PQ_NINO[i], sig = PQ_NINO[i + 1];
const antes = PQ_NINO.slice(1, i).flatMap(y => y.l.filter(t => UNICAS.test(t)).map(t => `${t} (${y.e})`));
const lin = [...(v._m != null ? [`Edad: ${v._m} meses`] : []), `<b>Le corresponde · ${x.e}:</b>`, ...lis(x.l)];
if (antes.length) lin.push("<b>Verifique que ya tenga:</b>", ...lis(antes));
if (sig) lin.push(`<b>Próximo:</b> ${sig.e} → ${sig.l.filter(t => !/^Control|^Consejer/.test(t)).join(", ") || "control de niño sano"}`);
return res("Paquete priorizado · niños", lin, `PAQUETE PRIORIZADO (${x.e.toUpperCase()}): ${x.l.join(", ").toUpperCase()}`); } },
{ id: "pq_emb", cat: "Paquete priorizado", nombre: "Embarazadas y posparto: ¿qué le toca?", destacada: true, libre: true,
campos: [fec("fum", "FUM (opcional)"), num("sg", "O semanas de gestación"), sel("et", "O elige la etapa", [["", "— Según FUM o semanas —"], ...PQ_EMB.map(x => [x.k, x.e])])],
calc: v => { let k = v.et || "", s = n(v.sg);
if (!k) { if (isNaN(s)) { const f = D(v.fum); if (!f) return null; s = Math.floor(dias(f, new Date()) / 7); } if (s < 0 || s > 43) return null; k = s < 12 ? "1" : s <= 24 ? "2" : "3"; }
const idx = PQ_EMB.findIndex(x => x.k === k), x = PQ_EMB[idx];
const ya = new Set(x.l), antes = [];
if (k !== "pp") for (const y of PQ_EMB.slice(0, idx)) for (const t of y.l) if (UNICAS.test(t) && !ya.has(t)) { ya.add(t); antes.push(`${t} (${y.e.split(" (")[0].toLowerCase()})`); }
const lin = [...(isNaN(s) || v.et ? [] : [`Edad gestacional: ${s} semanas`]), `<b>Le corresponde · ${x.e}:</b>`, ...lis(x.l)];
if (antes.length) lin.push("<b>Verifique que ya tenga:</b>", ...lis(antes));
return res("Paquete priorizado · embarazo", lin, `PAQUETE PRIORIZADO (${x.e.toUpperCase()}): ${x.l.join(", ").toUpperCase()}`); } },
{ id: "vac_nino", cat: "Vacunas", nombre: "Esquema de vacunación · niños (0 a 15 años)", destacada: true, libre: true,
campos: [fec("fn", "Fecha de nacimiento (opcional)")],
calc: v => { const a = D(v.fn);
if (!a) return res("Esquema Nacional de Vacunación · niños", VAC_NINO.flatMap(x => [`<b>${x.e}</b>`, ...lis(x.v)]).concat(["Grupos de riesgo: HB, FA, dT y SR · Viajeros: FA y SR", "Fuente: MSP, Calendario de vacunación regular en el ciclo de vida 2026"]),
"ESQUEMA NACIONAL DE VACUNACIÓN: " + VAC_NINO.map(x => `${x.e.toUpperCase()}: ${x.v.map(t => t.split(" · ")[0]).join(", ").toUpperCase()}`).join(". "));
const b = new Date(); let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(); if (b.getDate() < a.getDate()) m--; if (m < 0) return null;
const pasadas = VAC_NINO.filter(x => x.m <= m), prox = VAC_NINO.find(x => x.m > m), ahora = pasadas[pasadas.length - 1];
const lin = [`Edad: ${m >= 24 ? Math.floor(m / 12) + " años " + (m % 12) + " meses" : m + " meses"}`];
if (ahora && m - ahora.m <= 2) lin.push(`<b>👉 Le toca ahora (${ahora.e}):</b>`, ...lis(ahora.v));
const prev = pasadas.filter(x => x !== ahora || m - ahora.m > 2);
if (prev.length) lin.push("<b>✅ Debería tener ya:</b>", ...prev.flatMap(x => x.v.map(t => `• ${corto(t)} — ${x.e}`)));
const al = []; if (m >= 4) al.push("Rotavirus 1.ª dosis: si le falta, ya no se aplica (máximo 3 meses 29 días)"); if (m >= 8) al.push("Rotavirus 2.ª dosis: si le falta, ya no se aplica (máximo 7 meses 29 días)"); if (m >= 12) al.push("Neumococo y BCG: si le faltan, ya pasó la edad máxima (11 meses 29 días)");
if (al.length) lin.push("<b>⚠️ Edades máximas:</b>", ...lis(al));
if (prox) lin.push(`<b>⏭ Próximas (${prox.e}):</b> ${prox.v.map(t => t.split(" · ")[0] + " " + (t.split(" · ")[1] || "").split(" (")[0]).join(", ")}`);
return res("Esquema de vacunación · niños", lin, `VACUNAS SEGÚN EDAD (${m} MESES): ${(ahora && m - ahora.m <= 2 ? ahora.v : []).map(corto).join(", ").toUpperCase() || "REVISAR CARNÉ"}`); } },
{ id: "vac_emb", cat: "Vacunas", nombre: "Vacunas en el embarazo", destacada: true, libre: true,
campos: [fec("fum", "FUM (opcional)"), num("sg", "O semanas de gestación")],
calc: v => { let s = n(v.sg);
if (isNaN(s)) { const f = D(v.fum); if (f) s = Math.floor(dias(f, new Date()) / 7); }
if (isNaN(s)) return res("Vacunas en el embarazo", [...VAC_EMB.map(x => `• ${x.t}: ${x.d}`), "Fuente: MSP, Calendario de vacunación regular 2026"], "VACUNAS EN EL EMBARAZO: " + VAC_EMB.map(x => x.t).join(", ").toUpperCase());
if (s < 0 || s > 43) return null;
const ya = VAC_EMB.filter(x => s >= x.desde && (!x.hasta || s <= x.hasta)), luego = VAC_EMB.filter(x => s < x.desde), paso = VAC_EMB.filter(x => x.hasta && s > x.hasta);
const lin = [`Edad gestacional: ${s} semanas`, "<b>👉 Le corresponde / revisar:</b>", ...ya.map(x => `• ${x.t}: ${x.d}`)];
if (luego.length) lin.push("<b>⏭ Más adelante:</b>", ...luego.map(x => `• ${x.t}: ${x.hasta ? `entre las semanas ${x.desde} y ${x.hasta}` : `desde la semana ${x.desde}`}`));
if (paso.length) lin.push(...paso.map(x => `⚠️ ${x.t}: ya pasó la ventana (semanas ${x.desde} a ${x.hasta})`));
return res("Vacunas en el embarazo", lin, `VACUNAS EN EL EMBARAZO (${s} SEMANAS): ${ya.map(x => x.t.split(" (")[0]).join(", ").toUpperCase()}`); } },
{ id: "eg_fum", cat: "Obstetricia", nombre: "Edad gestacional y FPP por FUM", campos: [fec("fum", "Fecha de última menstruación"), fec("ref", "Fecha de referencia", "hoy")],
calc: v => { const f = D(v.fum), h = D(v.ref) || new Date(); if (!f) return null; const d = dias(f, h); if (d < 0 || d > 310) return res("Revisa la FUM", ["La fecha no da una edad gestacional válida"]);
const fpp = new Date(f); fpp.setDate(fpp.getDate() + 280); return res("Edad gestacional", [`EG: ${sem(d)}`, `FPP: ${fecha(fpp)}`, `Trimestre: ${d < 98 ? "1.º" : d < 196 ? "2.º" : "3.º"}`], `EG POR FUM: ${sem(d).toUpperCase()}. FPP: ${fecha(fpp)}`); } },
{ id: "eg_eco", cat: "Obstetricia", nombre: "Edad gestacional por ecografía", campos: [fec("feco", "Fecha de la ecografía"), num("s", "EG en la eco · semanas"), num("d", "EG en la eco · días"), fec("ref", "Fecha de referencia", "hoy")],
calc: v => { const f = D(v.feco), h = D(v.ref) || new Date(), s = n(v.s), dd = n(v.d) || 0; if (!f || isNaN(s)) return null;
const d = s * 7 + dd + dias(f, h), fpp = new Date(f); fpp.setDate(fpp.getDate() + (280 - (s * 7 + dd)));
return res("Edad gestacional por eco", [`EG hoy: ${sem(d)}`, `FPP: ${fecha(fpp)}`], `EG POR ECOGRAFÍA: ${sem(d).toUpperCase()}. FPP: ${fecha(fpp)}`); } },
{ id: "ganancia", cat: "Obstetricia", nombre: "IMC pregestacional y ganancia de peso", campos: [num("p", "Peso pregestacional", "kg"), num("t", "Talla", "cm")],
calc: v => { const p = n(v.p), t = n(v.t) / 100; if (!p || !t) return null; const i = p / (t * t);
const [c, g] = i < 18.5 ? ["Bajo peso", "12,5 – 18 kg"] : i < 25 ? ["Normal", "11,5 – 16 kg"] : i < 30 ? ["Sobrepeso", "7 – 11,5 kg"] : ["Obesidad", "5 – 9 kg"];
return res("IMC pregestacional", [`IMC: ${r1(i)} kg/m² (${c})`, `Ganancia recomendada en el embarazo (IOM): ${g}`]); } },
{ id: "score_mama", cat: "Obstetricia", nombre: "Score MAMÁ 2025 (MSP)", destacada: true,
campos: [num("t", "Temperatura axilar", "°C"), num("tas", "Presión sistólica", "mmHg"), num("tad", "Presión diastólica", "mmHg"), num("fc", "Frecuencia cardíaca", "lpm"), num("fr", "Frecuencia respiratoria", "rpm"), num("sat", "Saturación de O₂", "%"),
sel("o2", "Oxigenoterapia", [["0", "Aire ambiente"], ["2", "Catéter nasal"], ["3", "Mascarilla o superior"]]),
sel("nc", "Nivel de consciencia", [["0", "Alerta"], ["1", "Responde a la voz"], ["2", "Responde al dolor"], ["3", "No responde"]]),
sel("gu", "Gasto urinario", [["0", "Normal o no cuantificable (ambulatoria / sin sonda)"], ["2", "≤ 30 ml/h"], ["3", "≤ 10 ml/h"]])],
calc: v => { const t = n(v.t), tas = n(v.tas), tad = n(v.tad), fc = n(v.fc), fr = n(v.fr), sat = n(v.sat);
if ([t, tas, tad, fc, fr, sat].some(isNaN)) return null;
const P = {
"T": t < 35 ? 3 : t < 36 ? 1 : t < 37.5 ? 0 : t < 38.3 ? 1 : t < 39 ? 2 : 3,
"TAS": tas <= 70 ? 3 : tas <= 79 ? 2 : tas <= 89 ? 1 : tas <= 139 ? 0 : tas <= 149 ? 1 : tas <= 159 ? 2 : 3,
"TAD": tad <= 49 ? 1 : tad <= 89 ? 0 : tad <= 99 ? 1 : tad <= 109 ? 2 : 3,
"FC": fc <= 40 ? 3 : fc <= 49 ? 2 : fc <= 99 ? 0 : fc <= 109 ? 1 : fc <= 129 ? 2 : 3,
"FR": fr <= 10 ? 3 : fr <= 20 ? 0 : fr <= 24 ? 1 : fr <= 29 ? 2 : 3,
"SpO2": sat <= 88 ? 3 : sat <= 90 ? 2 : sat <= 93 ? 1 : 0,
"O2": n(v.o2) || 0, "Consciencia": n(v.nc) || 0, "Gasto urinario": n(v.gu) || 0 };
const tot = Object.values(P).reduce((a, b) => a + b, 0), tres = Object.values(P).some(x => x === 3);
const det = Object.entries(P).filter(([, x]) => x).map(([k, x]) => `${k} ${x}`).join(" · ") || "todos en 0";
const [niv, acc] = tot >= 5 || tres ? ["ALTO (≥ 5 o un parámetro con 3)", "Repetir Score cada 30 min · diagnóstico presuntivo · activar la clave obstétrica que corresponda (roja, azul o amarilla) · referir con formulario 053 acompañada por profesional · activar cadena de llamadas"]
: tot >= 2 ? ["MODERADO (2–4)", "Repetir Score cada 60 min · diagnóstico presuntivo · activar la clave obstétrica que corresponda · referir con formulario 053 acompañada por profesional · activar cadena de llamadas"]
: tot === 1 ? ["BAJO (1)", "Repetir Score cada 4 h · evaluar signos vitales, factores de riesgo y bienestar fetal · si revierte, alta con cita de control; si no, referir"]
: ["SIN ALTERACIÓN (0)", "Evaluar factores de riesgo, bienestar materno-fetal y signos de alarma"];
return res("Score MAMÁ", [`Puntaje total: ${tot}`, `Puntaje por parámetro: ${det}`, `Riesgo: ${niv}`, `Conducta (primer nivel): ${acc}`, "Según el Protocolo Score MAMÁ y Claves Obstétricas 2025 del MSP"],
`SCORE MAMÁ: ${tot} PUNTOS (${det.toUpperCase()}). ${niv.split(" (")[0]}`); } },
{ id: "preeclampsia", cat: "Obstetricia", nombre: "Riesgo de preeclampsia (MSP)", destacada: true,
campos: [ { id: "_a", etq: "FACTORES DE RIESGO ALTO (basta 1)", tipo: "tit" }, chk("a1", "Antecedente personal de preeclampsia"), chk("a2", "Enfermedad renal crónica"),
chk("a3", "Enfermedad autoinmune: lupus eritematoso, trombofilias, síndrome antifosfolipídico"), chk("a4", "Diabetes mellitus tipo 1 o 2"), chk("a5", "Hipertensión arterial crónica"),
{ id: "_m", etq: "FACTORES DE RIESGO MODERADO (2 o más)", tipo: "tit" }, { ...chk("m1", "Primigesta"), auto: () => null }, { ...chk("m2", "IMC mayor a 25"), auto: (p) => p.peso && p.talla ? p.peso / ((p.talla / 100) ** 2) > 25 : null },
{ ...chk("m3", "Edad de 40 años o más"), auto: (p) => p.anios != null ? p.anios >= 40 : null }, { ...chk("m4", "Adolescente"), auto: (p) => p.anios != null ? p.anios >= 10 && p.anios <= 19 : null },
chk("m5", "Embarazo múltiple"), chk("m6", "Intervalo intergenésico mayor a 10 años"), chk("m7", "Antecedente familiar de preeclampsia"), chk("m8", "Infección de vías urinarias"), chk("m9", "Enfermedad periodontal")],
calc: v => { const alto = ["a1", "a2", "a3", "a4", "a5"].filter(k => v[k]).length, mod = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9"].filter(k => v[k]).length;
if (!alto && !mod) return res("Riesgo de preeclampsia", ["Sin factores marcados: riesgo bajo"], "RIESGO DE PREECLAMPSIA: BAJO");
const ind = alto >= 1 || mod >= 2;
return res("Riesgo de preeclampsia", [ind ? "RIESGO ALTO de preeclampsia" : "1 factor moderado: vigilar", `Factores de riesgo alto: ${alto} · moderado: ${mod}`, ind ? "Indicada profilaxis con ácido acetilsalicílico en dosis baja cada noche desde las 12 semanas hasta las 36, según la guía del MSP" : "Vigilar presión arterial y proteinuria en cada control",
ind ? "Considerar además calcio si la ingesta es baja" : ""].filter(Boolean),
`RIESGO DE PREECLAMPSIA: ${ind ? "ALTO" : "MODERADO"} (FACTORES DE RIESGO ALTO ${alto}, MODERADO ${mod})${ind ? ". INDICADA PROFILAXIS CON ÁCIDO ACETILSALICÍLICO" : ""}`); } },
{ id: "riesgo_obs", cat: "Obstetricia", nombre: "Escala de riesgo obstétrico (MSP)", destacada: true,
campos: [
{ id: "_ant", etq: "ANTECEDENTES", tipo: "tit" },
{ ...chk("an1", "Gestante de 14 años o menos", 3), auto: (p) => p.anios != null ? p.anios <= 14 : null }, { ...chk("an2", "Gestante de 15 a 19 años", 1), auto: (p) => p.anios != null ? p.anios >= 15 && p.anios <= 19 : null },
{ ...chk("an3", "Gestante de 35 a 39 años", 1), auto: (p) => p.anios != null ? p.anios >= 35 && p.anios <= 39 : null }, { ...chk("an4", "Gestante de 40 años o más", 2), auto: (p) => p.anios != null ? p.anios >= 40 : null },
chk("an5", "Primípara tardía (40 años o más)", 2), chk("an6", "Gran multípara (4 gestas o más)", 1), chk("an7", "Infertilidad", 1), chk("an8", "Aborto", 1), chk("an9", "Aborto habitual (2 o más)", 2),
chk("an10", "Embarazo ectópico / molar", 1), chk("an11", "Mortinato", 2), chk("an12", "Óbito fetal", 2), chk("an13", "Hijo con malformaciones congénitas mayores", 2), chk("an14", "Hijo con bajo peso al nacer (< 2500 g)", 3),
chk("an15", "Hijo con macrosomía (> 4000 g)", 3), chk("an16", "Periodo intergenésico menor de 18 meses", 2), chk("an17", "Periodo intergenésico mayor de 5 años", 1), chk("an18", "Embarazo producto de violencia sexual", 3),
chk("an19", "Antecedente de preeclampsia / eclampsia", 3), chk("an20", "Madre o hermana con preeclampsia", 2), chk("an21", "Cicatriz uterina previa con embarazo > 32 semanas (miomectomía, rotura uterina, cesárea)", 2),
chk("an22", "Cicatriz uterina previa: 3 o más cesáreas con embarazo > 28 semanas", 3), chk("an23", "Ningún control prenatal con embarazo mayor a 20 semanas", 2),
{ id: "_soc", etq: "FACTORES SOCIOECONÓMICOS", tipo: "tit" },
chk("so1", "Sin instrucción", 1), chk("so2", "Alcoholismo, tabaco y drogas", 3), chk("so3", "Violencia doméstica de género, disfunción familiar, movilidad humana", 1), chk("so4", "Gestante callejizada, indigente o vive sola", 1),
{ id: "_nut", etq: "FACTORES NUTRICIONALES", tipo: "tit" },
{ ...chk("nu1", "Desnutrición materna (IMC < 18)", 3), auto: (p) => imcDe(p) != null ? imcDe(p) < 18 : null }, { ...chk("nu2", "Obesidad (IMC > 30)", 3), auto: (p) => imcDe(p) != null ? imcDe(p) > 30 : null },
{ ...chk("nu3", "Sobrepeso (IMC de 25,1 a 29,9)", 1), auto: (p) => imcDe(p) != null ? imcDe(p) >= 25.1 && imcDe(p) <= 30 : null }, { ...chk("nu4", "Glicemia basal mayor a 92 mg/dl", 2), auto: (p) => p.glucosa ? p.glucosa > 92 : null },
{ id: "_pel", etq: "PATOLOGÍA PÉLVICO GENITAL", tipo: "tit" },
chk("pe1", "Patología cervical (LIEAG / NIC II o III, ca in situ)", 3), chk("pe2", "Condilomatosis vulvovaginal", 2), chk("pe3", "Malformación urogenital", 2), chk("pe4", "Infecciones vaginales a repetición (3 o más episodios) en el embarazo", 2),
{ id: "_obs", etq: "PATOLOGÍA OBSTÉTRICA ACTUAL", tipo: "tit" },
{ ...chk("ob1", "Embarazo prolongado (> 41 semanas)", 3), auto: (p) => p.sg != null ? p.sg >= 41 && (p.sg > 41 || (p.sd || 0) > 0) : null }, chk("ob2", "Embarazo + DIU", 2), chk("ob3", "Rh negativa no sensibilizada", 1), chk("ob4", "Rh negativa sensibilizada (isoinmunizada)", 3),
chk("ob5", "ITS (sífilis, hepatitis)", 2), chk("ob6", "VIH", 3), chk("ob7", "TORCH IgM positivo", 3), chk("ob8", "Infección de tracto urinario a repetición", 2),
{ ...chk("ob9", "Anemia: Hb < 10 (corregida)", 2), auto: (p) => p.hb ? p.hb < 10 && p.hb >= 7 : null }, { ...chk("ob10", "Anemia: Hb < 7 (corregida)", 3), auto: (p) => p.hb ? p.hb < 7 : null },
{ ...chk("ob11", "Trastorno hipertensivo", 3), auto: (p) => p.pas && p.pad ? p.pas >= 140 || p.pad >= 90 : null }, chk("ob12", "Colestasia intrahepática", 3), chk("ob13", "Hemorragia de la primera mitad del embarazo", 2), chk("ob14", "Hemorragia de la segunda mitad del embarazo", 3),
chk("ob15", "Amenaza de parto prematuro", 3), chk("ob16", "Embarazo múltiple", 3), chk("ob17", "Presentación anómala en embarazo mayor a 36 semanas", 3), chk("ob18", "Polihidramnios / oligohidramnios", 2),
chk("ob19", "Gestación con malformaciones fetales mayores", 3), chk("ob20", "Diabetes", 3), chk("ob21", "Cardiopatías", 3), chk("ob22", "Enfermedades neuropsiquiátricas", 3), chk("ob23", "Insuficiencia renal crónica", 3),
chk("ob24", "Hipotiroidismo sin tratamiento", 2), chk("ob25", "Lupus eritematoso sistémico", 3), chk("ob26", "Síndrome antifosfolipídico", 3), chk("ob27", "Trombocitopenia < 100000 plaquetas", 3),
chk("ob28", "Tuberculosis materna activa", 2), chk("ob29", "Cáncer", 3), chk("ob30", "Otras patologías relevantes", 3)],
calc: (v, c) => {
const G = { ant: ["an", 3, "antecedentes"], soc: ["so", 3, "factores socioeconómicos"], nut: ["nu", 3, "factores nutricionales"], pel: ["pe", 3, "patología pélvico genital"], obs: ["ob", 2, "patología obstétrica actual"] };
let tot = 0; const det = [], extra = [];
for (const [, [pre, minimo, nom]] of Object.entries(G)) {
const m = c.filter(k => k.tipo === "chk" && k.id.startsWith(pre) && v[k.id]);
tot += m.reduce((s, k) => s + k.pts, 0); m.forEach(k => det.push(`${k.etq} (${k.pts})`));
if (m.length >= minimo) { tot += 3; extra.push(`${minimo === 2 ? "Dos" : "Tres"} o más factores en ${nom} (3)`); }
}
if (!det.length) return res("Escala de riesgo obstétrico", ["0 puntos", "Sin factores marcados"], "ESCALA DE RIESGO OBSTÉTRICO: 0 PUNTOS");
const [niv] = RIESGO_OBS.find(([, desde]) => tot >= desde) || ["—"];
return res("Escala de riesgo obstétrico", [`${tot} puntos · riesgo ${niv.toLowerCase()}`, ...det.map(x => "• " + x), ...extra.map(x => "• " + x), "Escala de riesgo obstétrico, Coordinación Zonal 6 de Salud"],
`ESCALA DE RIESGO OBSTÉTRICO: ${tot} PUNTOS, RIESGO ${niv}. FACTORES: ${[...det, ...extra].join("; ").toUpperCase()}`);
} },
{ id: "bishop", cat: "Obstetricia", nombre: "Índice de Bishop", campos: [sel("dil", "Dilatación", [["0", "Cerrado"], ["1", "1–2 cm"], ["2", "3–4 cm"], ["3", "≥ 5 cm"]]), sel("bor", "Borramiento", [["0", "0–30 %"], ["1", "40–50 %"], ["2", "60–70 %"], ["3", "≥ 80 %"]]),
sel("est", "Estación", [["0", "−3"], ["1", "−2"], ["2", "−1 / 0"], ["3", "+1 / +2"]]), sel("con", "Consistencia", [["0", "Firme"], ["1", "Media"], ["2", "Blanda"]]), sel("pos", "Posición", [["0", "Posterior"], ["1", "Media"], ["2", "Anterior"]])],
calc: (v, c) => { const p = puntos(v, c); return res("Bishop", [`Puntaje: ${p}/13`, p >= 8 ? "Cuello favorable para inducción" : "Cuello desfavorable (< 8)"]); } },
{ id: "dosis", cat: "Pediatría", nombre: "Dosis pediátrica por peso", destacada: true,
campos: [sel("f", "Medicamento", Object.entries(FARMACOS).map(([k, x]) => [k, x.n])), num("peso", "Peso", "kg"), num("edad", "Edad", "meses"), num("mgk", "Dosis mg/kg")],
calc: v => { const F = FARMACOS[v.f], p = n(v.peso), e = n(v.edad); if (!F) return null;
const nota = F.nota ? ["ℹ️ " + F.nota] : [], uni = F.uni || "mg";
if (F.texto) { const o = res(F.n, [...F.texto, ...nota], `${F.n.toUpperCase()}: ${F.texto[0].toUpperCase()}`); o.rx = datosRx(v.f, F, 1); return o; }
if (F.fija) { if (F.porPeso ? !p : isNaN(e)) return res(F.n, [F.porPeso ? "Escribe el peso" : "Escribe la edad en meses"]); const mg = F.fija(e, p); if (mg == null) return res(F.n, [F.minTxt || "No indicado a esta edad"]);
const ml = F.pres.map(pr => `${pr.t}: ${cant(mg, pr, uni)}`); const cada = F.frec ? " cada " + F.frec + " h" : " (dosis única)";
const o = res(F.n, [`Dosis: ${mg.toLocaleString("es-EC")} ${uni}${cada}`, ...ml, ...nota], `${F.n.toUpperCase()}: ${mg.toLocaleString("es-EC")} ${uni.toUpperCase()}${cada.toUpperCase()}`); if (uni === "mg") o.mg = mg; o.rx = datosRx(v.f, F, mg); return o; }
if (!p) return null;
if (F.minMeses && !isNaN(e) && e < F.minMeses) return res(F.n, [F.minMeses < 12 ? `No indicado en menores de ${F.minMeses} meses` : `No indicado en menores de ${F.minMeses / 12} años`]);
const escrita = n(v.mgk), mgk = escrita > 0 ? escrita : F.med || F.mgkg || F.mgkgdia; // si no escribes nada, el punto intermedio del rango
let porDosis = F.mgkg ? mgk * p : mgk * p / (24 / F.frec);
const base = `Calculado con ${mgk.toLocaleString("es-EC")} mg/kg/${F.mgkg ? "toma" : "día"}`;
if (F.rango && (mgk < F.rango[0] || mgk > F.rango[1])) nota.unshift(`⚠️ ${mgk.toLocaleString("es-EC")} mg/kg está fuera del rango habitual (${rangoTxt(F)})`);
let tope = ""; if (F.max_dosis && porDosis > F.max_dosis) { porDosis = F.max_dosis; tope = " (dosis máxima)"; }
porDosis = Math.round(porDosis * 10) / 10;
if (F.unica) { const o = res(F.n, [`Dosis única: ${r1(porDosis)} mg${tope}`, base, ...F.pres.map(pr => `${pr.t}: ${cant(porDosis, pr)}`), ...nota], `${F.n.toUpperCase()}: ${r1(porDosis)} MG DOSIS ÚNICA`); o.mg = porDosis; o.rx = datosRx(v.f, F, porDosis); return o; }
const dia = porDosis * (24 / F.frec);
const lin = [`Dosis: ${r1(porDosis)} mg cada ${F.frec} h${tope}`, `Total al día: ${r0(dia)} mg`, base];
if (F.max_dia && dia > F.max_dia * p) lin.push(`⚠️ Supera ${F.max_dia} mg/kg/día`);
F.pres.forEach(pr => lin.push(`${pr.t}: ${cant(porDosis, pr, "mg", " por toma")}`));
lin.push(...nota);
const o = res(F.n, lin, `${F.n.toUpperCase()}: ${r1(porDosis)} MG CADA ${F.frec} HORAS`); o.mg = porDosis; o.rx = datosRx(v.f, F, porDosis); return o; } },
{ id: "dosisml", cat: "Pediatría", nombre: "Todas las dosis en ml", destacada: true, campos: [num("peso", "Peso", "kg"), num("edad", "Edad", "meses")],
calc: v => { const p = n(v.peso), e = n(v.edad); if (!p) return null; const D1 = CALCS.find(x => x.id === "dosis"), l = [];
for (const [k, F] of Object.entries(FARMACOS)) {
if (F.texto) continue; const nom = F.n.replace(/\s*\((?!dosis|OMA).*$/, ""); let r = null; try { r = D1.calc({ f: k, mgk: "", peso: String(v.peso), edad: String(v.edad || "") }); } catch (x) {}
if (!r || !r.rx) { if (F.minMeses && !isNaN(e) && e < F.minMeses) l.push({ k, nom, d: "No a esta edad", no: true }); continue; }
const uni = F.uni || "mg", mg = r.mg != null ? r.mg : F.fija ? F.fija(e, p) : null; if (mg == null) continue; const pr = F.pres.find(x => x.busca && !lejos(mg, x)) || F.pres[0];
l.push({ k, nom, d: `${cant(mg, pr, uni).replace(/^≈ /, "").replace(/ \([\d.,]+ (mg|UI)\)$/, "").replace(/^([\d.,]+)( .*?)\(s\)/, (m, q, t) => q + t + (n(q) > 1 ? "s" : ""))} ${F.unica || !F.frec ? "una vez" : `cada ${F.frec} h`}`, pr: pr.t.replace(/ \(MSP\)$/, "") });
}
const kg = String(v.peso).replace(".", ","), o = res(`Dosis para ${kg} kg`, l.map(x => `${x.nom}: ${x.d}${x.pr ? ` (${x.pr})` : ""}`)); o.tabla = l; o.nota = (isNaN(e) ? "Escribe la edad para ver los que dependen de ella. " : "") + "Es la dosis habitual: ajústala al diagnóstico."; return o; } },
{ id: "edad", cat: "Pediatría", nombre: "Edad exacta (años, meses y días)", campos: [fec("fn", "Fecha de nacimiento"), fec("ref", "Fecha de referencia", "hoy")],
calc: v => { const a = D(v.fn), b = D(v.ref) || new Date(); if (!a || b < a) return null;
let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); } if (m < 0) { y--; m += 12; }
const tm = y * 12 + m; return res("Edad", [`${y} años, ${m} meses y ${d} días`, `Total: ${tm} meses (${dias(a, b)} días)`], `EDAD: ${y} AÑOS ${m} MESES ${d} DÍAS`); } },
{ id: "corregida", cat: "Pediatría", nombre: "Edad corregida (prematuro)", campos: [fec("fn", "Fecha de nacimiento"), num("eg", "EG al nacer", "semanas"), fec("ref", "Fecha de referencia", "hoy")],
calc: v => { const a = D(v.fn), b = D(v.ref) || new Date(), eg = n(v.eg); if (!a || !eg) return null; const cron = dias(a, b), corr = cron - Math.max(0, (40 - eg) * 7);
return res("Edad corregida", [`Cronológica: ${r1(cron / 30.44)} meses`, `Corregida: ${r1(Math.max(0, corr) / 30.44)} meses`, "Usar edad corregida hasta los 2 años"]); } },
{ id: "holliday", cat: "Pediatría", nombre: "Líquidos de mantenimiento (Holliday-Segar)", campos: [num("p", "Peso", "kg")],
calc: v => { const p = n(v.p); if (!p) return null; const ml = p <= 10 ? 100 * p : p <= 20 ? 1000 + 50 * (p - 10) : 1500 + 20 * (p - 20);
const h = p <= 10 ? 4 * p : p <= 20 ? 40 + 2 * (p - 10) : 60 + (p - 20); return res("Holliday-Segar", [`${r0(ml)} ml/día`, `${r1(h)} ml/h (regla 4-2-1)`]); } },
{ id: "planb", cat: "Pediatría", nombre: "Rehidratación oral Plan B", campos: [num("p", "Peso", "kg")],
calc: v => { const p = n(v.p); if (!p) return null; return res("Plan B (deshidratación)", [`Suero oral: ${r0(75 * p)} ml en 4 horas`, `≈ ${r0(75 * p / 4)} ml por hora`, "Reevaluar a las 4 horas"]); } },
{ id: "apgar", cat: "Pediatría", nombre: "Apgar", campos: ["Frecuencia cardíaca|Ausente|< 100|≥ 100", "Esfuerzo respiratorio|Ausente|Lento, irregular|Llanto fuerte", "Tono muscular|Flácido|Flexión leve|Movimiento activo", "Irritabilidad refleja|Sin respuesta|Mueca|Llanto, tos", "Color|Azul, pálido|Acrocianosis|Rosado"].map((t, i) => { const [e, ...o] = t.split("|"); return sel("a" + i, e, o.map((x, k) => [String(k), x])); }),
calc: (v, c) => { const p = puntos(v, c); return res("Apgar", [`Puntaje: ${p}/10`, p >= 7 ? "Normal" : p >= 4 ? "Depresión moderada" : "Depresión severa"]); } },
{ id: "sc", cat: "Pediatría", nombre: "Superficie corporal (Mosteller)", campos: [num("p", "Peso", "kg"), num("t", "Talla", "cm")],
calc: v => { const p = n(v.p), t = n(v.t); if (!p || !t) return null; return res("Superficie corporal", [`${(Math.sqrt(p * t / 3600)).toFixed(2)} m²`]); } },
{ id: "diana", cat: "Pediatría", nombre: "Talla diana (genética)", campos: [sel("s", "Sexo", [["m", "Niño"], ["f", "Niña"]]), num("pa", "Talla del padre", "cm"), num("ma", "Talla de la madre", "cm")],
calc: v => { const a = n(v.pa), b = n(v.ma); if (!a || !b) return null; const t = (a + b + (v.s === "f" ? -13 : 13)) / 2; return res("Talla diana", [`${r1(t)} cm`, `Rango: ${r1(t - 8.5)} – ${r1(t + 8.5)} cm`]); } },
{ id: "imc", cat: "Adultos", nombre: "IMC y clasificación", campos: [num("p", "Peso", "kg"), num("t", "Talla", "cm")],
calc: v => { const p = n(v.p), t = n(v.t) / 100; if (!p || !t) return null; const i = p / (t * t);
const c = i < 18.5 ? "Bajo peso" : i < 25 ? "Normal" : i < 30 ? "Sobrepeso" : i < 35 ? "Obesidad grado I" : i < 40 ? "Obesidad grado II" : "Obesidad grado III";
return res("IMC", [`${r1(i)} kg/m²`, c, `Peso saludable para su talla: ${r1(18.5 * t * t)} – ${r1(24.9 * t * t)} kg`], `IMC: ${r1(i)} KG/M2 (${c.toUpperCase()})`); } },
{ id: "pa", cat: "Adultos", nombre: "Clasificación de presión arterial", campos: [num("s", "Sistólica", "mmHg"), num("d", "Diastólica", "mmHg")],
calc: v => { const s = n(v.s), d = n(v.d); if (!s || !d) return null;
const aha = s >= 180 || d >= 120 ? "Crisis hipertensiva" : s >= 140 || d >= 90 ? "HTA estadio 2" : s >= 130 || d >= 80 ? "HTA estadio 1" : s >= 120 ? "Elevada" : "Normal";
const esc = s >= 180 || d >= 110 ? "HTA grado 3" : s >= 160 || d >= 100 ? "HTA grado 2" : s >= 140 || d >= 90 ? "HTA grado 1" : s >= 130 || d >= 85 ? "Normal alta" : s >= 120 || d >= 80 ? "Normal" : "Óptima";
return res("Presión arterial", [`${s}/${d} mmHg`, `ACC/AHA 2017: ${aha}`, `ESC/ESH: ${esc}`, `PAM: ${r0((s + 2 * d) / 3)} mmHg`]); } },
{ id: "tfg", cat: "Adultos", nombre: "Filtrado glomerular (CKD-EPI 2021)", campos: [num("cr", "Creatinina", "mg/dl"), num("e", "Edad", "años"), sel("s", "Sexo", [["m", "Hombre"], ["f", "Mujer"]])],
calc: v => { const cr = n(v.cr), e = n(v.e); if (!cr || !e) return null; const f = v.s === "f", k = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302;
const g = 142 * Math.pow(Math.min(cr / k, 1), a) * Math.pow(Math.max(cr / k, 1), -1.2) * Math.pow(0.9938, e) * (f ? 1.012 : 1);
const est = g >= 90 ? "G1" : g >= 60 ? "G2" : g >= 45 ? "G3a" : g >= 30 ? "G3b" : g >= 15 ? "G4" : "G5";
return res("TFG CKD-EPI 2021", [`${r0(g)} ml/min/1,73 m²`, `Estadio ${est}`], `TFG (CKD-EPI 2021): ${r0(g)} ML/MIN/1,73M2, ESTADIO ${est}`); } },
{ id: "cg", cat: "Adultos", nombre: "Aclaramiento de creatinina (Cockcroft-Gault)", campos: [num("cr", "Creatinina", "mg/dl"), num("e", "Edad", "años"), num("p", "Peso", "kg"), sel("s", "Sexo", [["m", "Hombre"], ["f", "Mujer"]])],
calc: v => { const cr = n(v.cr), e = n(v.e), p = n(v.p); if (!cr || !e || !p) return null; const c = (140 - e) * p / (72 * cr) * (v.s === "f" ? 0.85 : 1); return res("Cockcroft-Gault", [`${r0(c)} ml/min`, "Útil para ajustar dosis de medicamentos"]); } },
{ id: "a1c", cat: "Adultos", nombre: "HbA1c → glucosa promedio", campos: [num("a", "HbA1c", "%")],
calc: v => { const a = n(v.a); if (!a) return null; const g = 28.7 * a - 46.7; return res("Glucosa promedio estimada", [`${r0(g)} mg/dl (${r1(g / 18)} mmol/l)`, a < 5.7 ? "Normal" : a < 6.5 ? "Prediabetes" : a < 7 ? "Diabetes en meta (< 7 %)" : "Diabetes fuera de meta"]); } },
{ id: "findrisc", cat: "Adultos", nombre: "FINDRISC (riesgo de diabetes)", nota: "Edad, IMC y cintura se toman del PRAS; marca tú el resto.", campos: [{ ...sel("e", "Edad", [["0", "< 45"], ["2", "45–54"], ["3", "55–64"], ["4", "≥ 65"]]), auto: (p) => p.anios == null ? null : p.anios < 45 ? "0" : p.anios < 55 ? "2" : p.anios < 65 ? "3" : "4" },
{ ...sel("i", "IMC", [["0", "< 25"], ["1", "25–30"], ["3", "> 30"]]), auto: (p) => { const i = imcDe(p); return i == null ? null : i < 25 ? "0" : i <= 30 ? "1" : "3"; } },
{ ...sel("c", "Cintura (H / M)", [["0", "< 94 / < 80 cm"], ["3", "94–102 / 80–88 cm"], ["4", "> 102 / > 88 cm"]]), auto: (p) => { if (!p.pab || !p.sexo) return null; const [a, b] = p.sexo === "m" ? [94, 102] : [80, 88]; return p.pab < a ? "0" : p.pab <= b ? "3" : "4"; } }, sel("a", "Actividad física 30 min/día", [["0", "Sí"], ["2", "No"]]), sel("f", "Frutas y verduras a diario", [["0", "Sí"], ["1", "No"]]),
sel("h", "Medicación para la presión", [["0", "No"], ["2", "Sí"]]), sel("g", "Glucosa alta alguna vez", [["0", "No"], ["5", "Sí"]]), sel("fa", "Familiar con diabetes", [["0", "No"], ["3", "Abuelos, tíos o primos"], ["5", "Padres, hermanos o hijos"]])],
calc: (v, c) => { const p = puntos(v, c); const r = p < 7 ? "Bajo (1 %)" : p < 12 ? "Ligeramente elevado (4 %)" : p < 15 ? "Moderado (17 %)" : p < 21 ? "Alto (33 %)" : "Muy alto (50 %)";
return res("FINDRISC", [`Puntaje: ${p}`, `Riesgo de diabetes a 10 años: ${r}`]); } },
{ id: "glasgow", cat: "Escalas", nombre: "Glasgow", campos: [sel("o", "Apertura ocular", [["4", "Espontánea"], ["3", "A la voz"], ["2", "Al dolor"], ["1", "Ninguna"]]), sel("v", "Respuesta verbal", [["5", "Orientada"], ["4", "Confusa"], ["3", "Palabras inapropiadas"], ["2", "Sonidos"], ["1", "Ninguna"]]),
sel("m", "Respuesta motora", [["6", "Obedece"], ["5", "Localiza"], ["4", "Retira"], ["3", "Flexión anormal"], ["2", "Extensión"], ["1", "Ninguna"]])],
calc: (v, c) => { const p = puntos(v, c); return res("Glasgow", [`${p}/15 (O${v.o || 0} V${v.v || 0} M${v.m || 0})`, p >= 13 ? "Leve" : p >= 9 ? "Moderado" : "Grave"], `GLASGOW ${p}/15`); } },
{ id: "centor", cat: "Escalas", nombre: "Centor / McIsaac (faringitis)", campos: [chk("f", "Fiebre > 38 °C"), chk("t", "Ausencia de tos"), chk("a", "Adenopatías cervicales anteriores dolorosas"), chk("e", "Exudado o hipertrofia amigdalar"), sel("ed", "Edad", [["1", "3–14 años"], ["0", "15–44 años"], ["-1", "≥ 45 años"]])],
calc: (v, c) => { const p = puntos(v, c); return res("McIsaac", [`Puntaje: ${p}`, p <= 1 ? "Bajo riesgo de estreptococo: sin antibiótico" : p <= 3 ? "Riesgo intermedio: prueba rápida o cultivo" : "Alto riesgo: considerar antibiótico"]); } },
{ id: "curb", cat: "Escalas", nombre: "CURB-65 (neumonía)", campos: [chk("c", "Confusión"), chk("u", "Urea > 42 mg/dl (BUN > 19)"), chk("r", "FR ≥ 30"), chk("b", "PAS < 90 o PAD ≤ 60"), chk("e", "Edad ≥ 65")],
calc: (v, c) => { const p = puntos(v, c); return res("CURB-65", [`Puntaje: ${p}`, p <= 1 ? "Riesgo bajo: manejo ambulatorio" : p === 2 ? "Riesgo intermedio: valorar hospitalización" : "Riesgo alto: hospitalizar (UCI si 4–5)"]); } },
{ id: "qsofa", cat: "Escalas", nombre: "qSOFA (sepsis)", campos: [chk("r", "FR ≥ 22"), chk("m", "Alteración del estado mental"), chk("p", "PAS ≤ 100")],
calc: (v, c) => { const p = puntos(v, c); return res("qSOFA", [`Puntaje: ${p}/3`, p >= 2 ? "Alto riesgo: referir / evaluar sepsis" : "Bajo riesgo"]); } },
{ id: "wells", cat: "Escalas", nombre: "Wells (TVP)", campos: [chk("a", "Cáncer activo"), chk("b", "Parálisis o yeso reciente en miembro inferior"), chk("c", "Encamado > 3 días o cirugía < 12 semanas"), chk("d", "Dolor en trayecto venoso profundo"),
chk("e", "Pierna entera edematosa"), chk("f", "Pantorrilla > 3 cm más que la otra"), chk("g", "Edema con fóvea en la pierna sintomática"), chk("h", "Venas superficiales colaterales"), chk("i", "TVP previa"), chk("j", "Diagnóstico alternativo igual o más probable", -2)],
calc: (v, c) => { const p = puntos(v, c); return res("Wells TVP", [`Puntaje: ${p}`, p >= 2 ? "TVP probable: eco Doppler / referir" : "TVP improbable: dímero D"]); } },
{ id: "ml_admin", cat: "Enfermería", nombre: "Volumen a administrar (regla de tres)", campos: [num("dosis", "Dosis indicada", "mg"), num("mg", "Presentación: mg", "mg"), num("ml", "… en", "ml")],
calc: v => { const d = n(v.dosis), a = n(v.mg), b = n(v.ml); if (!d || !a || !b) return null; return res("Volumen a administrar", [`${r1(d * b / a)} ml`, `Concentración: ${r1(a / b)} mg/ml`]); } },
{ id: "infusion", cat: "Enfermería", nombre: "Infusión continua (mcg/kg/min → ml/h)", campos: [num("dosis", "Dosis", "mcg/kg/min"), num("peso", "Peso", "kg"), num("mg", "Medicamento en la mezcla", "mg"), num("vol", "Volumen de la mezcla", "ml")],
calc: v => { const d = n(v.dosis), p = n(v.peso), mg = n(v.mg), vol = n(v.vol); if (!d || !p || !mg || !vol) return null; const conc = mg * 1000 / vol; return res("Infusión", [`${r1(d * p * 60 / conc)} ml/h`, `Concentración: ${r1(conc)} mcg/ml`]); } },
{ id: "balance", cat: "Enfermería", nombre: "Balance hídrico", campos: [num("vo", "Ingresos vía oral", "ml"), num("iv", "Ingresos IV", "ml"), num("or", "Diuresis", "ml"), num("otros", "Otros egresos (vómito, drenajes, heces)", "ml"), num("peso", "Peso (para pérdidas insensibles)", "kg"), num("h", "Horas del balance", "h")],
calc: v => { const ing = (n(v.vo) || 0) + (n(v.iv) || 0), p = n(v.peso), h = n(v.h) || 24; const pi = p ? 0.5 * p * h : 0; const eg = (n(v.or) || 0) + (n(v.otros) || 0) + pi; if (!ing && !eg) return null;
const b = ing - eg; return res("Balance hídrico", [`Ingresos: ${r0(ing)} ml`, `Egresos: ${r0(eg)} ml${pi ? ` (incluye ${r0(pi)} ml de pérdidas insensibles)` : ""}`, `Balance: ${b >= 0 ? "+" : ""}${r0(b)} ml (${b >= 0 ? "positivo" : "negativo"})`]); } },
{ id: "diuresis", cat: "Enfermería", nombre: "Diuresis horaria", campos: [num("ml", "Diuresis", "ml"), num("h", "En", "horas"), num("p", "Peso", "kg")],
calc: v => { const ml = n(v.ml), h = n(v.h), p = n(v.p); if (!ml || !h || !p) return null; const d = ml / h / p; return res("Diuresis", [`${r1(d)} ml/kg/h`, d < 0.5 ? "Oliguria en adulto (< 0,5 ml/kg/h)" : d < 1 ? "Normal en adulto; baja en niño (< 1 ml/kg/h)" : "Normal"]); } },
{ id: "fio2", cat: "Enfermería", nombre: "FiO2 por cánula nasal", campos: [num("l", "Oxígeno", "litros/min")],
calc: v => { const l = n(v.l); if (isNaN(l)) return null; return res("FiO2 aproximada", [`${r0(Math.min(21 + 4 * l, 44))} %`, l > 6 ? "⚠️ Más de 6 L/min por cánula no aumenta la FiO2: usar mascarilla" : "Cánula nasal: 1 a 6 L/min"]); } },
{ id: "braden", cat: "Enfermería", nombre: "Escala de Braden (úlceras por presión)", campos: [sel("a", "Percepción sensorial", [["1", "Completamente limitada"], ["2", "Muy limitada"], ["3", "Ligeramente limitada"], ["4", "Sin limitaciones"]]),
sel("b", "Humedad", [["1", "Constantemente húmeda"], ["2", "A menudo húmeda"], ["3", "Ocasionalmente húmeda"], ["4", "Raramente húmeda"]]), sel("c", "Actividad", [["1", "Encamado"], ["2", "En silla"], ["3", "Deambula ocasionalmente"], ["4", "Deambula frecuentemente"]]),
sel("d", "Movilidad", [["1", "Completamente inmóvil"], ["2", "Muy limitada"], ["3", "Ligeramente limitada"], ["4", "Sin limitaciones"]]), sel("e", "Nutrición", [["1", "Muy pobre"], ["2", "Probablemente inadecuada"], ["3", "Adecuada"], ["4", "Excelente"]]),
sel("f", "Fricción y deslizamiento", [["1", "Es un problema"], ["2", "Problema potencial"], ["3", "Sin problema aparente"]])],
calc: (v, c) => { const p = puntos(v, c); return res("Braden", [`Puntaje: ${p}/23`, p <= 12 ? "Riesgo alto" : p <= 14 ? "Riesgo moderado" : p <= 18 ? "Riesgo bajo" : "Sin riesgo"]); } },
{ id: "downton", cat: "Enfermería", nombre: "Escala de Downton (riesgo de caídas)", nota: "Cada medicamento y cada déficit suman 1 punto.", campos: [chk("a", "Caídas previas"),
{ id: "_med", etq: "MEDICAMENTOS (1 PUNTO CADA UNO)", tipo: "tit" }, chk("m1", "Tranquilizantes o sedantes"), chk("m2", "Diuréticos"), chk("m3", "Hipotensores (no diuréticos)"), chk("m4", "Antiparkinsonianos"), chk("m5", "Antidepresivos"), chk("m6", "Otros medicamentos"),
{ id: "_def", etq: "DÉFICITS SENSORIALES (1 PUNTO CADA UNO)", tipo: "tit" }, chk("s1", "Alteraciones visuales"), chk("s2", "Alteraciones auditivas"), chk("s3", "Extremidades (ictus, neuropatía…)"),
{ id: "_men", etq: "ESTADO MENTAL Y DEAMBULACIÓN", tipo: "tit" }, chk("d", "Estado mental confuso"), sel("e", "Deambulación", [["0", "Normal"], ["1", "Segura con ayuda"], ["1i", "Insegura, con o sin ayuda"], ["1m", "Imposible"]])],
calc: (v, c) => { const p = puntos(v, c); return res("Downton", [`Puntaje: ${p}`, p >= 3 ? "Alto riesgo de caídas (3 o más)" : "Bajo riesgo"], `ESCALA DE DOWNTON: ${p} ${p === 1 ? "PUNTO" : "PUNTOS"}, ${p >= 3 ? "ALTO" : "BAJO"} RIESGO DE CAÍDAS`); } },
{ id: "eva", cat: "Enfermería", nombre: "Dolor (escala numérica EVA)", campos: [sel("d", "Intensidad referida", [...Array(11)].map((_, i) => [String(i), String(i)]))],
calc: v => { const d = n(v.d); if (isNaN(d)) return null; return res("Dolor", [`EVA ${d}/10`, d === 0 ? "Sin dolor" : d <= 3 ? "Leve" : d <= 6 ? "Moderado" : "Severo"], `DOLOR EVA ${d}/10`); } },
{ id: "anestesia", cat: "Odontología", nombre: "Dosis máxima de anestésico local", campos: [sel("a", "Anestésico", [["lido_epi", "Lidocaína 2 % con epinefrina"], ["lido", "Lidocaína 2 % sin vasoconstrictor"], ["mepi", "Mepivacaína 3 % sin vasoconstrictor"], ["mepi2", "Mepivacaína 2 % con vasoconstrictor"], ["arti", "Articaína 4 % con epinefrina"], ["prilo", "Prilocaína 3 % con felipresina"]]), num("p", "Peso", "kg")],
calc: v => { const A = { lido_epi: [7, 500, 20], lido: [4.4, 300, 20], mepi: [6.6, 400, 30], mepi2: [6.6, 400, 20], arti: [7, 500, 40], prilo: [8, 600, 30] }[v.a], p = n(v.p); if (!A || !p) return null;
const mg = Math.min(A[0] * p, A[1]), carp = mg / (A[2] * 1.8); return res("Anestésico local", [`Dosis máxima: ${r0(mg)} mg (${A[0]} mg/kg, tope ${A[1]} mg)`, `≈ ${(Math.floor(carp * 10) / 10).toLocaleString("es-EC")} cartuchos de 1,8 ml`, "Usar la menor dosis eficaz; reducir en niños, adultos mayores y cardiópatas"]); } },
{ id: "cpod", cat: "Odontología", nombre: "Índice CPO-D / ceo-d", campos: [sel("t", "Dentición", [["p", "Permanente (CPO-D)"], ["t", "Temporal (ceo-d)"]]), num("c", "Cariados"), num("pe", "Perdidos / extracción indicada"), num("o", "Obturados")],
calc: v => { const c = n(v.c) || 0, pe = n(v.pe) || 0, o = n(v.o) || 0, t = c + pe + o; const cl = t <= 1.1 ? "Muy bajo" : t <= 2.6 ? "Bajo" : t <= 4.4 ? "Moderado" : t <= 6.5 ? "Alto" : "Muy alto";
return res(v.t === "t" ? "ceo-d" : "CPO-D", [`Índice: ${t}`, `Nivel (OMS): ${cl}`], `${v.t === "t" ? "CEO-D" : "CPO-D"}: ${t} (C ${c}, P ${pe}, O ${o})`); } },
{ id: "ihos", cat: "Odontología", nombre: "Índice de higiene oral simplificado (IHO-S)", campos: [num("p", "Suma de placa blanda (6 dientes, 0–3 c/u)"), num("c", "Suma de cálculo (6 dientes, 0–3 c/u)"), num("d", "Dientes evaluados")],
calc: v => { const d = n(v.d) || 6, p = n(v.p), c = n(v.c) || 0; if (isNaN(p)) return null; const idb = p / d, ics = c / d, t = idb + ics;
return res("IHO-S", [`Placa (IDB): ${idb.toFixed(1)} · Cálculo (ICS): ${ics.toFixed(1)}`, `IHO-S: ${t.toFixed(1)} → ${t <= 1.2 ? "Bueno" : t <= 3 ? "Regular" : "Malo"}`], `IHO-S: ${t.toFixed(1)}`); } },
{ id: "oleary", cat: "Odontología", nombre: "Índice de placa de O'Leary", campos: [num("s", "Superficies con placa"), num("d", "Dientes presentes")],
calc: v => { const s = n(v.s), d = n(v.d); if (isNaN(s) || !d) return null; const i = s / (d * 4) * 100; return res("O'Leary", [`${r1(i)} %`, i <= 20 ? "Aceptable (≤ 20 %)" : "Higiene deficiente: reforzar técnica de cepillado"], `ÍNDICE DE O'LEARY: ${r1(i)} %`); } },
{ id: "goteo", cat: "Enfermería", nombre: "Goteo de suero", campos: [num("v", "Volumen", "ml"), num("h", "Tiempo", "horas"), sel("f", "Equipo", [["20", "Macrogotero (20 gotas/ml)"], ["60", "Microgotero (60 microgotas/ml)"]])],
calc: v => { const vol = n(v.v), h = n(v.h), f = n(v.f) || 20; if (!vol || !h) return null; return res("Goteo", [`${r0(vol * f / (h * 60))} ${f === 60 ? "microgotas" : "gotas"}/min`, `${r1(vol / h)} ml/h`]); } },
{ id: "glu", cat: "Utilidades", nombre: "Glucosa: mg/dl ↔ mmol/l", campos: [num("mg", "Glucosa", "mg/dl"), num("mm", "o en", "mmol/l")],
calc: v => { const a = n(v.mg), b = n(v.mm); if (a) return res("Conversión", [`${a} mg/dl = ${r1(a / 18)} mmol/l`]); if (b) return res("Conversión", [`${b} mmol/l = ${r0(b * 18)} mg/dl`]); return null; } },
{ id: "temp", cat: "Utilidades", nombre: "Peso ideal y peso ajustado", campos: [num("t", "Talla", "cm"), num("p", "Peso real", "kg"), sel("s", "Sexo", [["m", "Hombre"], ["f", "Mujer"]])],
calc: v => { const t = n(v.t), p = n(v.p); if (!t) return null; const pi = (v.s === "f" ? 45.5 : 50) + 0.91 * (t - 152.4); const l = [`Peso ideal (Devine): ${r1(pi)} kg`]; if (p) l.push(`Peso ajustado: ${r1(pi + 0.4 * (p - pi))} kg`); return res("Peso ideal", l); } }
];
const GRUPOS = [["frec", "★ Favoritas"], ["nino", "Niños"], ["emb", "Embarazo"], ["adu", "Adultos"], ["enf", "Enfermería"], ["odo", "Odonto"]];
const FRECUENTES = ["dosis", "rcv", "pq_nino", "vac_nino", "eg_fum", "pq_emb", "score_mama", "imc", "pa"];
const PRIMERO = ["rcv", "imc", "pa", "findrisc", "anemia", "tfg", "phq9", "gad7", "barthel", "lawton", "minicog", "yesavage", "a1c", "temp", "centor",
"dosis", "dosisml", "pq_nino", "vac_nino", "aiepi_diarrea", "aiepi_tos", "planb", "edad", "tetanos", "rabia", "goteo", "ml_admin", "eva"];
const ULTIMO = ["glu", "cg", "curb", "qsofa", "glasgow", "wells", "quemados", "ofidico", "sc", "diana", "corregida", "apgar", "fio2", "balance", "infusion"];
const puesto = (c) => { const i = PRIMERO.indexOf(c.id), j = ULTIMO.indexOf(c.id); return i >= 0 ? i : j >= 0 ? 200 + j : 100; };
const leerFav = () => { try { const f = JSON.parse(localStorage.getItem("calcFav") || "null"); return Array.isArray(f) ? f : null; } catch (e) { return null; } };
const guardarFav = (f) => { try { localStorage.setItem("calcFav", JSON.stringify(f)); } catch (e) {} };
const favoritas = () => leerFav() || FRECUENTES.slice();
const grupoDe = (c) => c.cat === "Signos vitales" ? "sv" : /_emb$/.test(c.id) || c.cat === "Obstetricia" ? "emb" : /_nino$/.test(c.id) || c.cat === "Pediatría" ? "nino" : c.cat === "Enfermería" ? "enf" : c.cat === "Odontología" ? "odo" : "adu";
const TONO = { sv: ["#DCFCE7", "#16A34A"], nino: ["#E0F2FE", "#0284C7"], emb: ["#FCE7F3", "#DB2777"], adu: ["#E0E7FF", "#4F46E5"], enf: ["#CCFBF1", "#0D9488"], odo: ["#FEF3C7", "#D97706"] };
const ICO = {
pastilla: '<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z"/><path d="M7 10l7 7"/>',
jeringa: '<path d="M18 2l4 4M16 4l4 4M18 6l-9.5 9.5-4 1 1-4L15 3M8 12l4 4M2 22l3.5-3.5"/>',
calendario: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>',
estrella: '<path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>',
corazon: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
pulso: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
balanza: '<rect x="3.5" y="4" width="17" height="16" rx="4"/><path d="M8 11a4 4 0 0 1 8 0M12 11l2.2-2.2"/>',
gota: '<path d="M12 3.5s6 6.8 6 10.8a6 6 0 0 1-12 0c0-4 6-10.8 6-10.8z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
lista: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3.5h6v3H9zM8.8 12.2l1.9 1.9 3.6-3.6M9 17.5h6"/>',
diente: '<path d="M8 3.5c-2.6 0-4.4 2.1-3.9 5 .4 2.6 1.4 3.6 1.8 7.4.3 2.6.9 4.6 2.2 4.6 1.4 0 1.6-2.6 2-4.2.3-1.1.8-1.8 1.9-1.8s1.6.7 1.9 1.8c.4 1.6.6 4.2 2 4.2 1.3 0 1.9-2 2.2-4.6.4-3.8 1.4-4.8 1.8-7.4.5-2.9-1.3-5-3.9-5-1.6 0-2.4.9-4 .9s-2.4-.9-4-.9z"/>',
bebe: '<circle cx="12" cy="11" r="6.5"/><path d="M9.6 10h.01M14.4 10h.01M10 13.4a2.8 2.8 0 0 0 4 0M12 4.5c-.2 1.3.6 2.2 1.8 2.1"/>',
ojo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
viento: '<path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8M3 12.5h14.5a2.8 2.8 0 1 1-2.8 2.8M3 16.5h6.5"/>',
matraz: '<path d="M9 3.5h6M10 3.5v6l-5 8.6A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-2.9L14 9.5v-6M7.5 15h9"/>',
regla: '<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10 8v4M13.5 8v3M17 8v4"/>',
termometro: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 11v5"/>',
reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
};
const ICONO_DE = { sv_emb: "corazon", sv_nino: "bebe", sv_adulto: "pulso", dosis: "pastilla", dosisml: "pastilla", pq_nino: "estrella", pq_emb: "estrella", vac_nino: "jeringa", vac_emb: "jeringa", eg_fum: "calendario", eg_eco: "calendario", edad: "calendario", corregida: "calendario",
ganancia: "balanza", imc: "balanza", sc: "balanza", temp: "balanza", score_mama: "corazon", preeclampsia: "pulso", pa: "pulso", riesgo_obs: "lista", bishop: "lista", findrisc: "lista", centor: "lista", curb: "lista", qsofa: "lista", wells: "lista",
braden: "lista", downton: "lista", apgar: "bebe", holliday: "gota", planb: "gota", balance: "gota", diuresis: "gota", goteo: "gota", ml_admin: "jeringa", infusion: "reloj", fio2: "viento", diana: "regla",
tfg: "matraz", cg: "matraz", a1c: "matraz", glu: "matraz", glasgow: "ojo", eva: "termometro", anestesia: "jeringa", cpod: "diente", ihos: "diente", oleary: "diente" };
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[k] || ICO.lista}</svg>`;
const CORTO = { sv_emb: "Examen general · Gestante", sv_nino: "Examen general · Niño(a)", sv_adulto: "Examen general · Adulto", pq_nino: "Qué le toca a esta edad", pq_emb: "Qué le toca en el embarazo", vac_nino: "Esquema de vacunación", vac_emb: "Vacunas en el embarazo",
eg_fum: "Edad gestacional (FUM)", eg_eco: "Edad gestacional (eco)", ganancia: "Ganancia de peso", score_mama: "Score MAMÁ 2025", preeclampsia: "Riesgo de preeclampsia", riesgo_obs: "Riesgo obstétrico", bishop: "Bishop",
dosis: "Dosis por peso", edad: "Edad exacta", corregida: "Edad corregida", holliday: "Líquidos (Holliday)", planb: "Plan B (SRO)", sc: "Superficie corporal", diana: "Talla diana",
imc: "IMC", pa: "Presión arterial", tfg: "Filtrado glomerular", cg: "Cockcroft-Gault", a1c: "HbA1c → glucosa", findrisc: "FINDRISC", centor: "Centor / McIsaac", curb: "CURB-65", wells: "Wells (TVP)", qsofa: "qSOFA",
ml_admin: "Volumen a administrar", infusion: "Infusión (ml/h)", balance: "Balance hídrico", diuresis: "Diuresis horaria", fio2: "FiO₂ cánula", braden: "Braden", downton: "Downton", eva: "Dolor (EVA)", goteo: "Goteo de suero",
anestesia: "Dosis de anestésico", cpod: "CPO-D / ceo-d", ihos: "IHO-S", oleary: "O'Leary", glu: "Glucosa mg/dl ↔ mmol/l", temp: "Peso ideal" };
globalThis.Calculadoras={CALCS,_ui:{svg,ICONO_DE,TONO,CORTO,grupoDe,GRUPOS,FRECUENTES,puesto},FARMACOS,rangoTxt};
})();
(() => {
const C = globalThis.Calculadoras; if (!C || !C.CALCS) return;
const n = (v) => { const x = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(x) ? x : NaN; };
const r1 = (x) => (Math.round(x * 10) / 10).toLocaleString("es-EC");
const sel = (id, etq, ops) => ({ id, etq, tipo: "sel", ops });
const num = (id, etq, unidad) => ({ id, etq, tipo: "num", unidad });
const chk = (id, etq) => ({ id, etq, tipo: "chk", pts: 1 });
const res = (titulo, lineas) => ({ titulo, lineas, copiar: `${titulo.toUpperCase()}: ${lineas.join(". ").toUpperCase()}` });
const marcados = (v, ids) => ids.filter(i => v[i]).length;
const preg = (id, etq, ops) => sel(id, etq, [["", "—"], ...ops.map(([p, t]) => [String(p), t])]);
const suma = (v, campos) => { const q = campos.filter(k => k.tipo === "sel"); if (q.some(k => v[k.id] === "" || v[k.id] == null)) return null; return q.reduce((s, k) => s + n(v[k.id]), 0); };
const FRECUENCIA = [[0, "Nunca"], [1, "Varios días"], [2, "Más de la mitad de los días"], [3, "Casi todos los días"]];
const SINO = (siPunto) => [[siPunto ? 1 : 0, "Sí"], [siPunto ? 0 : 1, "No"]];
const escala = (id, cat, nombre, items, opciones, leer, nota) => ({ id, cat, nombre, nota, campos: items.map((t, i) => preg("p" + i, t, opciones)),
calc: (v, c) => { const t = suma(v, c); return t == null ? null : leer(t, v); } });
const nuevas = [
{ id: "anemia", cat: "Laboratorio", nombre: "Anemia (hemoglobina ajustada por altitud)", nota: "OMS 2024. El PRAS puede usar otra fórmula de corrección.",
campos: [num("hb", "Hemoglobina", "g/dL"), num("alt", "Altitud", "msnm"), sel("g", "Grupo", [["", "—"], ["n1", "Niño de 6 a 23 meses"], ["n2", "Niño de 24 a 59 meses"], ["n3", "Niño de 5 a 11 años"], ["n4", "Adolescente de 12 a 14 años"], ["m", "Mujer de 15 años o más (no gestante)"], ["h", "Hombre de 15 años o más"], ["g1", "Gestante 1.er trimestre"], ["g2", "Gestante 2.º trimestre"], ["g3", "Gestante 3.er trimestre"]])],
calc: v => { const hb = n(v.hb), alt = n(v.alt); if (isNaN(hb) || isNaN(alt) || !v.g) return null;
const ajuste = (0.0056384 * alt + 0.0000003 * alt * alt) / 10, corr = hb - ajuste;
const corte = { n1: 10.5, n2: 11, n3: 11.5, n4: 12, m: 12, h: 13, g1: 11, g2: 10.5, g3: 11 }[v.g];
return res("Hemoglobina", [`Corregida: ${r1(corr)} g/dL (ajuste −${r1(ajuste)})`, Math.round(corr * 10) / 10 < corte ? `ANEMIA (punto de corte ${r1(corte)} g/dL)` : `Sin anemia (punto de corte ${r1(corte)} g/dL)`]); } },
{ id: "aiepi_diarrea", cat: "Pediatría", nombre: "AIEPI: deshidratación por diarrea", nota: "Menores de 5 años. Marca solo lo que observas.",
campos: [chk("letargo", "Letárgico o inconsciente"), chk("inquieto", "Intranquilo o irritable"), chk("ojos", "Ojos hundidos"), chk("nobebe", "No puede beber o bebe mal"), chk("sed", "Bebe ávidamente, con sed"), chk("pliegue2", "Pliegue cutáneo: vuelve muy lentamente (2 s o más)"), chk("pliegue1", "Pliegue cutáneo: vuelve lentamente"), chk("sangre", "Sangre en las heces")],
calc: v => { const grave = marcados(v, ["letargo", "ojos", "nobebe", "pliegue2"]), algun = marcados(v, ["inquieto", "ojos", "sed", "pliegue1"]) + (v.pliegue2 && !v.pliegue1 ? 1 : 0);
const l = grave >= 2 ? ["DESHIDRATACIÓN GRAVE", "Plan C: líquidos IV y referir de urgencia"] : algun >= 2 ? ["ALGÚN GRADO DE DESHIDRATACIÓN", "Plan B: SRO 75 ml/kg en 4 horas en el establecimiento y reevaluar"] : ["SIN DESHIDRATACIÓN (según los signos marcados)", "Plan A: más líquidos, SRO tras cada deposición, seguir alimentando"];
if (v.sangre) l.push("Sangre en heces: tratar como disentería");
return res("Diarrea (AIEPI)", l); } },
{ id: "aiepi_tos", cat: "Pediatría", nombre: "AIEPI: tos o dificultad para respirar", nota: "De 2 a 59 meses. Cuenta la respiración un minuto completo.",
campos: [num("edad", "Edad", "meses"), num("fr", "Frecuencia respiratoria", "rpm"), chk("beber", "No puede beber o mamar"), chk("vomita", "Vomita todo"), chk("conv", "Convulsiones"), chk("letargo", "Letárgico o inconsciente"), chk("estridor", "Estridor en reposo"), chk("tiraje", "Tiraje subcostal"), chk("sib", "Sibilancias")],
calc: v => { const e = n(v.edad), fr = n(v.fr); if (isNaN(e) || isNaN(fr)) return null;
if (e < 2) return res("Tos (AIEPI)", ["Menor de 2 meses: usa la evaluación del lactante menor y refiere ante cualquier signo de alarma"]);
if (e >= 60) return res("Tos (AIEPI)", ["Esta clasificación es para menores de 5 años"]);
const lim = e < 12 ? 50 : 40, peligro = marcados(v, ["beber", "vomita", "conv", "letargo", "estridor"]);
const l = peligro ? ["NEUMONÍA GRAVE O ENFERMEDAD MUY GRAVE", "Primera dosis de antibiótico y referir de urgencia"]
: v.tiraje ? ["NEUMONÍA CON TIRAJE", "Valora referir según la norma AIEPI vigente"]
: fr >= lim ? [`NEUMONÍA (respiración rápida: ${lim} o más)`, "Antibiótico oral, signos de alarma y control en 48 horas"]
: [`SIN NEUMONÍA: tos o resfriado (límite ${lim} rpm)`, "Cuidados en casa y signos de alarma"];
if (v.sib) l.push("Con sibilancias: valorar broncodilatador y reevaluar");
return res("Tos o dificultad para respirar", l); } },
{ id: "tetanos", cat: "Enfermería", nombre: "Heridas: profilaxis del tétanos",
campos: [sel("her", "Herida", [["", "—"], ["l", "Limpia y pequeña"], ["s", "Sucia, profunda, por mordedura o quemadura"]]), sel("dos", "Dosis previas de vacuna antitetánica", [["", "—"], ["0", "Menos de 3 o no sabe"], ["3", "3 o más"]]), sel("ult", "Última dosis hace", [["", "—"], ["a", "Menos de 5 años"], ["b", "De 5 a 10 años"], ["c", "Más de 10 años"]])],
calc: v => { if (!v.her || !v.dos || (v.dos === "3" && !v.ult)) return null; const sucia = v.her === "s", pocas = v.dos === "0";
const vac = pocas || v.ult === "c" || (sucia && v.ult === "b"), ig = pocas && sucia;
return res("Tétanos", [vac ? "Vacuna antitetánica (dT): SÍ" + (pocas ? ", y completar el esquema" : "") : "Vacuna antitetánica: no necesita", ig ? "Inmunoglobulina antitetánica: SÍ" : "Inmunoglobulina antitetánica: no", "Lavar y limpiar la herida"]); } },
{ id: "rabia", cat: "Enfermería", nombre: "Mordeduras: exposición a rabia", nota: "Categorías OMS. El esquema de dosis es el de la norma vigente del MSP.",
campos: [sel("cat", "Tipo de exposición", [["", "—"], ["1", "Tocar o alimentar al animal; lamido en piel intacta"], ["2", "Mordisco o arañazo superficial sin sangrado"], ["3", "Mordedura o arañazo con sangrado, lamido en mucosa o herida, o murciélago"]]), num("peso", "Peso", "kg")],
calc: v => { if (!v.cat) return null; const p = n(v.peso);
const l = v.cat === "1" ? ["CATEGORÍA I: no requiere profilaxis", "Lavar la zona"] : v.cat === "2" ? ["CATEGORÍA II: lavar 15 minutos con agua y jabón", "Vacuna antirrábica: SÍ", "Inmunoglobulina: no"]
: ["CATEGORÍA III: lavar 15 minutos con agua y jabón", "Vacuna antirrábica: SÍ", "Inmunoglobulina: SÍ" + (p > 0 ? `, humana ${r1(20 * p)} UI (20 UI/kg) o equina ${r1(40 * p)} UI (40 UI/kg)` : " (escribe el peso)")];
if (v.cat !== "1") l.push("Notificar y observar al animal 10 días si es posible");
return res("Exposición a rabia", l); } },
{ id: "ofidico", cat: "Urgencias", nombre: "Mordedura de serpiente: gravedad", nota: "Los frascos de suero se indican según el protocolo del MSP y el fabricante.",
campos: [chk("local", "Dolor y edema en la zona de la mordedura"), chk("extenso", "El edema pasa de una articulación o compromete más de la mitad del miembro"), chk("necrosis", "Ampollas o necrosis"), chk("sangra", "Sangrado (encías, orina, heridas) o sangre que no coagula"), chk("sist", "Hipotensión, choque, oliguria o sangrado grave"), chk("neuro", "Caída de párpados, visión doble, dificultad para tragar o respirar")],
calc: v => { const g = v.sist || v.neuro ? "GRAVE" : v.extenso || v.necrosis || v.sangra ? "MODERADO" : v.local ? "LEVE" : null;
if (!g) return null;
return res("Accidente ofídico", [`Gravedad: ${g}`, "Referir de urgencia a un establecimiento con suero antiofídico", "Inmovilizar el miembro; no torniquete, no cortar, no succionar, no hielo", ...(v.neuro ? ["Signos neurológicos: posible coral, vigilar la respiración"] : [])]); } },
{ id: "quemados", cat: "Urgencias", nombre: "Quemaduras: líquidos (Parkland)", nota: "Cuenta solo quemaduras de 2.º y 3.er grado. La palma del paciente es cerca del 1 %.",
campos: [num("peso", "Peso", "kg"), num("sc", "Superficie quemada", "%")],
calc: v => { const p = n(v.peso), s = n(v.sc); if (!(p > 0) || !(s > 0) || s > 100) return null; const t = 4 * p * s;
return res("Quemaduras (Parkland)", [`Lactato de Ringer: ${Math.round(t).toLocaleString("es-EC")} ml en 24 horas`, `Primeras 8 h desde la quemadura: ${Math.round(t / 16).toLocaleString("es-EC")} ml/h`, `Siguientes 16 h: ${Math.round(t / 32).toLocaleString("es-EC")} ml/h`, "Ajustar según la diuresis; en niños pequeños sumar el mantenimiento", ...(s >= (p < 30 ? 10 : 20) ? ["Quemadura extensa: referir"] : [])]); } },
escala("phq9", "Salud mental", "PHQ-9 (depresión)", ["Poco interés o placer en hacer cosas", "Decaído, deprimido o sin esperanzas", "Problemas para dormir o duerme demasiado", "Cansado o con poca energía", "Poco apetito o come en exceso", "Se siente mal consigo mismo o un fracaso", "Dificultad para concentrarse", "Se mueve o habla muy lento, o muy inquieto", "Pensamientos de que estaría mejor muerto o de hacerse daño"], FRECUENCIA,
(t, v) => res("PHQ-9", [`${t}/27 puntos: ${t >= 20 ? "depresión grave" : t >= 15 ? "moderadamente grave" : t >= 10 ? "moderada" : t >= 5 ? "leve" : "mínima"}`, ...(n(v.p8) > 0 ? ["⚠️ RIESGO SUICIDA: valorar ahora, no dejar solo y referir"] : [])]), "En las últimas 2 semanas, ¿con qué frecuencia le ha molestado…?"),
escala("gad7", "Salud mental", "GAD-7 (ansiedad)", ["Nervioso, ansioso o con los nervios de punta", "No poder dejar de preocuparse", "Preocuparse demasiado por distintas cosas", "Dificultad para relajarse", "Tan inquieto que no puede estar sentado", "Molestarse o irritarse con facilidad", "Miedo a que pase algo terrible"], FRECUENCIA,
(t) => res("GAD-7", [`${t}/21 puntos: ansiedad ${t >= 15 ? "grave" : t >= 10 ? "moderada" : t >= 5 ? "leve" : "mínima"}`]), "En las últimas 2 semanas, ¿con qué frecuencia le ha molestado…?"),
{ id: "barthel", cat: "Adulto mayor", nombre: "Barthel (actividades básicas)",
campos: [["Comer", [[10, "Independiente"], [5, "Necesita ayuda"], [0, "Dependiente"]]], ["Bañarse", [[5, "Independiente"], [0, "Dependiente"]]], ["Asearse", [[5, "Independiente"], [0, "Dependiente"]]], ["Vestirse", [[10, "Independiente"], [5, "Necesita ayuda"], [0, "Dependiente"]]],
["Control de heces", [[10, "Continente"], [5, "Accidente ocasional"], [0, "Incontinente"]]], ["Control de orina", [[10, "Continente"], [5, "Accidente ocasional"], [0, "Incontinente"]]], ["Usar el baño", [[10, "Independiente"], [5, "Necesita ayuda"], [0, "Dependiente"]]],
["Pasar de la cama a la silla", [[15, "Independiente"], [10, "Mínima ayuda"], [5, "Gran ayuda"], [0, "Dependiente"]]], ["Caminar", [[15, "Independiente"], [10, "Con ayuda de una persona"], [5, "Independiente en silla de ruedas"], [0, "Inmóvil"]]], ["Subir escaleras", [[10, "Independiente"], [5, "Necesita ayuda"], [0, "Incapaz"]]]].map(([t, o], i) => preg("p" + i, t, o)),
calc: (v, c) => { const t = suma(v, c); if (t == null) return null; return res("Barthel", [`${t}/100 puntos: ${t === 100 ? "independiente" : t >= 60 ? "dependencia leve" : t >= 40 ? "dependencia moderada" : t >= 20 ? "dependencia grave" : "dependencia total"}`]); } },
escala("lawton", "Adulto mayor", "Lawton (actividades instrumentales)", ["Usa el teléfono", "Hace las compras", "Prepara la comida", "Cuida la casa", "Lava la ropa", "Usa transporte", "Toma sus medicamentos", "Maneja el dinero"], [[1, "Lo hace solo"], [0, "Necesita ayuda o no lo hace"]],
(t) => res("Lawton", [`${t}/8 puntos: ${t === 8 ? "independiente" : "con dependencia para actividades instrumentales"}`])),
{ id: "minicog", cat: "Adulto mayor", nombre: "Mini-Cog (memoria)", nota: "Diga 3 palabras, pida dibujar un reloj y luego que repita las palabras.",
campos: [preg("pal", "Palabras que recordó", [[0, "0"], [1, "1"], [2, "2"], [3, "3"]]), preg("rel", "Dibujo del reloj", [[2, "Normal"], [0, "Anormal o no lo hace"]])],
calc: (v, c) => { const t = suma(v, c); if (t == null) return null; return res("Mini-Cog", [`${t}/5 puntos: ${t <= 2 ? "posible deterioro cognitivo, ampliar la valoración" : "tamizaje negativo"}`]); } },
{ id: "yesavage", cat: "Adulto mayor", nombre: "Yesavage 15 (ánimo)", nota: "Pregunte cómo se sintió la última semana.",
campos: [["¿Está satisfecho con su vida?", 0], ["¿Ha abandonado actividades e intereses?", 1], ["¿Siente que su vida está vacía?", 1], ["¿Se aburre con frecuencia?", 1], ["¿Está de buen ánimo la mayor parte del tiempo?", 0], ["¿Teme que le pase algo malo?", 1], ["¿Se siente feliz la mayor parte del tiempo?", 0], ["¿Se siente a menudo sin ayuda?", 1],
["¿Prefiere quedarse en casa que salir?", 1], ["¿Cree tener más problemas de memoria que los demás?", 1], ["¿Cree que es maravilloso estar vivo?", 0], ["¿Se siente inútil como está ahora?", 1], ["¿Se siente lleno de energía?", 0], ["¿Siente que su situación es desesperada?", 1], ["¿Cree que los demás están mejor que usted?", 1]].map(([t, si], i) => preg("p" + i, t, SINO(!!si))),
calc: (v, c) => { const t = suma(v, c); if (t == null) return null; return res("Yesavage", [`${t}/15 puntos: ${t >= 10 ? "depresión establecida" : t >= 5 ? "probable depresión" : "normal"}`]); } }
];
const RCV_SIN = "1111111122222222333334444 1112222222223333334444555 2222223333333444445556666 3333333444445555666677788 44444455556666777788999AA 55566667777888999AAABBCCD 777888999AAABBBCCCDDEEFFG 223333334444555566777889A 3333444455556667778999AAB 4444555566667788899AABBCD 555666677788899AABBCCDDEF 66777788999AABBBCDDEEFFGH 888999AABBBCCDDEEFGGHHIJK AABBBCCDDEEEFGGGHIIJJKLMM 1112212223223343344544567 1222222333333454455656679 223333334444556556786789A 3334444556556786789A89ABD 44556566787789A89ABCBCDEG 667787889A9AABCBCDEFEFGHJ 899ABAABCDCDEFGEGHIJIJKMN 2233433445445675679A78ACE 333453456755689679AC9ACEG 34456556786789B89ACEBCEGI 456676778A89ABCABDEGDEGIL 67789889ACABCDFCEFHJGHJLN 899ABABCDECDEGHFGIKLJKMOQ ABCDEDEFGHFGIJKJKLNPMOQRT".split(" ");
const RCV_LAB = "1111111122222222223333344 1112222222222333334444455 2222222333333444445555566 2333333344444555556666778 344444455555667677787889A 555666667777888899AAAABBC 777788889999AABBBCCDCDEEF 2223333344344554556766789 333343444545566567787889A 3444545556566787789A89ABC 455565667777889899ABABCDE 5667777889899ABABBCDCDEFG 77889899ABABBCDCDDEFEFGHI 99AABBBCCDCDEEFFFGHIHIJKL 1112212223223343344544566 1222322333333454455655678 223333334544556556786789A 3344544556556786789A89ABD 44566566786789A89ABDABCEG 667887889A89ACDACDEGDEGHJ 889AB9ABCEBCEFHEFGIKGIKMO 22334334454456756789789AC 3334534556556786789B89BCE 34456456786679A88ABDABDEH 456676678A789BC9ACDFCDFHJ 66789789AC9ABDFBDEGIEGIKN 789AC9ABDEBDEGIEFHJLHJLNQ ABCDFCDEGIEGHJLHJLNPLNPRU".split(" ");
const RCV_A = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const SN = [["", "—"], ["s", "Sí"], ["n", "No"]];
nuevas.push({ id: "rcv", cat: "Adultos", nombre: "Riesgo cardiovascular (OPS / HEARTS)", nota: "Tablas OMS 2019, región andina (Ecuador). Riesgo a 10 años, de 40 a 75 años.",
campos: [sel("ecv", "¿Tiene enfermedad cardiovascular? (infarto, ACV, enfermedad arterial periférica)", SN), sel("erc", "¿Tiene enfermedad renal crónica?", SN), sel("dm", "¿Tiene diabetes mellitus?", SN),
sel("sexo", "Sexo", [["", "—"], ["m", "Masculino"], ["f", "Femenino"]]), sel("fuma", "¿Fuma?", SN), num("edad", "Edad", "años"), num("pas", "Presión sistólica", "mmHg"), num("peso", "Peso", "kg"), num("talla", "Talla", "cm"), num("col", "Colesterol total (si lo conoce)", "mg/dL")],
calc: v => {
const meta = "Meta de presión sistólica menor de 130 mmHg";
if (v.ecv === "s") return res("Riesgo cardiovascular", ["PACIENTE DE MUY ALTO RIESGO (enfermedad cardiovascular establecida)", meta, "Aplicar la vía clínica HEARTS / MSP y referir a especialista"]);
if (v.erc === "s" || v.dm === "s") return res("Riesgo cardiovascular", [`PACIENTE DE ALTO RIESGO (${v.dm === "s" ? "diabetes mellitus" : "enfermedad renal crónica"})`, meta, "Aplicar la vía clínica HEARTS / MSP"]);
if (v.ecv !== "n" || v.erc !== "n" || v.dm !== "n") return null;
const edad = n(v.edad), pas = n(v.pas), peso = n(v.peso), talla = n(v.talla), col = n(v.col);
const imc = peso > 0 && talla > 0 ? peso / ((talla / 100) ** 2) : NaN, lab = col > 0;
if (!v.sexo || !v.fuma || isNaN(edad) || isNaN(pas) || (!lab && isNaN(imc))) return null;
if (edad < 40 || edad > 75) return res("Riesgo cardiovascular", ["La tabla es para personas de 40 a 75 años"]);
if (pas < 90 || pas > 200) return res("Riesgo cardiovascular", ["Revisa la presión sistólica: la calculadora admite de 90 a 200 mmHg"]);
const tramo = (x, cortes) => cortes.filter(c => x >= c).length;
const fila = ((v.sexo === "m" ? 2 : 0) + (v.fuma === "s" ? 1 : 0)) * 7 + tramo(edad, [45, 50, 55, 60, 65, 70]);
const columna = tramo(pas, [120, 140, 160, 180]) * 5 + (lab ? tramo(col, [155, 193, 232, 270]) : tramo(imc, [20, 25, 30, 35]));
const r = RCV_A.indexOf((lab ? RCV_LAB : RCV_SIN)[fila][columna]);
const nivel = r >= 30 ? "CRÍTICO" : r >= 20 ? "MUY ALTO" : r >= 10 ? "ALTO" : r >= 5 ? "MODERADO" : "BAJO";
return res("Riesgo cardiovascular", [`Riesgo a 10 años: ${r} % (${nivel})`, lab ? "Calculado con colesterol" : `Calculado sin laboratorio, IMC ${r1(imc)}`, ...(r >= 10 ? [meta] : [])]);
} });
C.CALCS.push(...nuevas);
const U = C._ui || {};
Object.assign(U.CORTO || {}, { rcv: "Riesgo cardiovascular", anemia: "Anemia (altitud)", aiepi_diarrea: "AIEPI: diarrea", aiepi_tos: "AIEPI: tos / neumonía", tetanos: "Tétanos (heridas)", rabia: "Rabia (mordeduras)", ofidico: "Mordedura de serpiente", quemados: "Quemaduras", phq9: "PHQ-9 depresión", gad7: "GAD-7 ansiedad", barthel: "Barthel", lawton: "Lawton", minicog: "Mini-Cog", yesavage: "Yesavage" });
Object.assign(U.ICONO_DE || {}, { rcv: "corazon", anemia: "matraz", aiepi_diarrea: "gota", aiepi_tos: "viento", tetanos: "jeringa", rabia: "jeringa", ofidico: "lista", quemados: "gota", phq9: "lista", gad7: "lista", barthel: "lista", lawton: "lista", minicog: "lista", yesavage: "lista" });
})();
})();
