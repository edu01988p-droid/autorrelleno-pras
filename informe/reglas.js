// Prasy — Reglas de revisión: qué no cuadra en una atención. Solo avisa; decide el profesional.
// Las usan la revisión antes de guardar (revisor.js) y el informe del mes (informe.js).
(function (g) {
  // Códigos que solo corresponden a un sexo (lista de la CIE-10, OMS, volumen 2). Z37 y Z38 no van: el recién nacido puede ser de cualquiera
  const SOLO_H = /^(B260|C6[0-3]|D07[456]|D176|D29|D40|E29|E895|F524|I861|L291|N4\d|N5[01]|Q5[345]|R86|S31[23]|Z125)/;
  const SOLO_M = /^(A34|B373|C5[1-8]|C796|D06|D07[0-3]|D2[5-8]|D39|E28|E894|F525|F53|I863|L292|L705|M80[01]|M81[01]|M830|N[78]\d|N9[0-8]|N99[23]|O\d\d|P546|Q5[0-2]|R87|S314|S37[4-6]|T19[23]|T833|Y76|Z014|Z124|Z30[135]|Z31[12]|Z3[2-69]|Z437|Z875|Z975)/;
  const EMBARAZO = /^(O(?!8[5-9]|9[0-2])\d\d|Z3[3-6]|Z321)/; // embarazo en curso (sin contar puerperio)
  const limpio = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const nombreSexo = (s) => s === "m" ? "un hombre" : "una mujer";

  // Diagnóstico frente al sexo y la edad. p: { sexo: "m"|"f", anios, meses }
  function cie(cod, p) {
    const c = limpio(cod), out = []; if (!/^[A-Z]\d\d/.test(c)) return out;
    const a = p.anios != null ? p.anios : p.meses != null ? Math.floor(p.meses / 12) : null;
    if (p.sexo === "m" && SOLO_M.test(c)) out.push({ n: "mal", r: "sexo", t: `${c} es un diagnóstico de mujer y el paciente es hombre` });
    if (p.sexo === "f" && SOLO_H.test(c)) out.push({ n: "mal", r: "sexo", t: `${c} es un diagnóstico de hombre y la paciente es mujer` });
    if (a == null) return out;
    if (p.sexo !== "m" && (/^O\d\d/.test(c) || /^Z3[4-6]/.test(c)) && (a < 10 || a > 55)) out.push({ n: "mal", r: "edad", t: `${c} es de embarazo y la paciente tiene ${a} años` });
    if (/^P\d\d/.test(c) && a >= 1) out.push({ n: "ojo", r: "edad", t: `${c} es del recién nacido y el paciente tiene ${a} ${a === 1 ? "año" : "años"}` });
    // Control de salud: Z001 hasta los 4 años, Z002 de 5 a 9, Z003 de 10 a 19 y Z000 desde los 20
    const z = { Z000: [20, 200], Z001: [0, 4], Z002: [5, 9], Z003: [10, 19] }[c];
    if (z && (a < z[0] || a > z[1])) out.push({ n: "ojo", r: "edad", t: `${c} no es el control de esta edad (${a} años): corresponde ${a <= 4 ? "Z001" : a <= 9 ? "Z002" : a <= 19 ? "Z003" : "Z000"}` });
    return out;
  }

  const sinTilde = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/\s+/g, " ");
  // Medicamentos que piden mirar dos veces según el paciente. No es una lista completa de contraindicaciones
  const AINE = /IBUPROFENO|DICLOFENACO|NAPROXENO|KETOROLACO|MELOXICAM|INDOMETACINA|PIROXICAM|CELECOXIB/;
  const MED = [
    [AINE, (p) => p.embarazada, "antiinflamatorio en una embarazada"],
    [/ENALAPRIL|CAPTOPRIL|LISINOPRIL|LOSARTAN|VALSARTAN|IRBESARTAN|TELMISARTAN/, (p) => p.embarazada, "antihipertensivo contraindicado en el embarazo"],
    [/DOXICICLINA|TETRACICLINA|MINOCICLINA/, (p) => p.embarazada || (p.anios != null && p.anios < 8), "tetraciclina en embarazo o en menor de 8 años"],
    [/CIPROFLOXACIN|LEVOFLOXACIN|NORFLOXACIN/, (p) => p.embarazada || (p.anios != null && p.anios < 18), "quinolona en embarazo o en menor de 18 años"],
    [/ATORVASTATINA|SIMVASTATINA|ROSUVASTATINA|WARFARINA|METOTREXATO|MISOPROSTOL|VALPRO/, (p) => p.embarazada, "medicamento de riesgo en el embarazo"],
    [/ACIDO ACETILSALICILICO|ASPIRINA/, (p) => p.anios != null && p.anios < 16, "ácido acetilsalicílico en menor de 16 años"],
    [/CODEINA|TRAMADOL/, (p) => p.anios != null && p.anios < 12, "codeína o tramadol en menor de 12 años"],
    [/IBUPROFENO/, (p) => p.meses != null && p.meses < 6, "ibuprofeno en menor de 6 meses"],
    [/LOPERAMIDA|METOCLOPRAMIDA/, (p) => p.meses != null && p.meses < 24, "medicamento no recomendado en menores de 2 años"]
  ];
  const FAMILIAS = [["PENICILIN", /PENICILIN|AMOXICILIN|AMPICILIN|DICLOXACILIN|OXACILIN/], ["AMOXICILIN", /PENICILIN|AMOXICILIN|AMPICILIN|DICLOXACILIN/], ["SULFA", /SULFA|COTRIMOXAZOL|TRIMETOPRIM/], ["COTRIMOXAZOL", /SULFA|COTRIMOXAZOL/],
    ["AINE", AINE], ["ANTIINFLAMATORIO", AINE], ["ASPIRINA", /ACETILSALICILICO|ASPIRINA|IBUPROFENO|DICLOFENACO|NAPROXENO|KETOROLACO/], ["IBUPROFENO", AINE], ["DICLOFENACO", AINE], ["CEFALEXINA", /^CEF| CEF/], ["CEFTRIAXONA", /^CEF| CEF/],
    ["PARACETAMOL", /PARACETAMOL/], ["METRONIDAZOL", /METRONIDAZOL|TINIDAZOL|SECNIDAZOL/], ["DIPIRONA", /METAMIZOL|DIPIRONA/], ["METAMIZOL", /METAMIZOL|DIPIRONA/], ["CLARITROMICINA", /MICINA\b/], ["ERITROMICINA", /AZITROMICINA|CLARITROMICINA|ERITROMICINA/], ["AZITROMICINA", /AZITROMICINA|CLARITROMICINA|ERITROMICINA/]];

  // Alergias que el texto afirma (no las que niega)
  function alergias(texto) {
    const t = sinTilde(texto), out = new Set();
    for (const m of t.matchAll(/ALERGI(?:A|AS|CO|CA)\b([^.;]{0,70})/g)) {
      const antes = t.slice(Math.max(0, m.index - 34), m.index);
      if (/(NIEGA|SIN|NO REFIERE|NO PRESENTA|NO TIENE|NO CONOCE|DESCONOCE)\s*(ANTECEDENTES?\s*(DE|PERSONALES)?\s*)?[A-Z, ]{0,18}$/.test(antes) || /^\S*\s*(NO REFIERE|NIEGA|NINGUNA|NO\b|:\s*N)/.test(m[1])) continue;
      for (const [k] of FAMILIAS) if (m[1].includes(k)) out.add(k);
    }
    return [...out];
  }

  const n1 = (v) => String(Math.round(v * 10) / 10).replace(".", ",");
  // Signos que parecen mal escritos o que hay que mencionar
  function signos(p) {
    const o = [], a = p.anios;
    if (p.temp != null && (p.temp < 33 || p.temp > 43)) o.push({ n: "mal", r: "signo", t: `Temperatura de ${n1(p.temp)} °C: revisa si está bien escrita` });
    if (p.pas != null && p.pad != null && p.pas <= p.pad) o.push({ n: "mal", r: "signo", t: `Presión ${p.pas}/${p.pad}: la sistólica debe ser mayor que la diastólica` });
    if (p.sat != null && (p.sat > 100 || p.sat < 50)) o.push({ n: "mal", r: "signo", t: `Saturación de ${p.sat} %: revisa si está bien escrita` });
    if (p.talla != null && (p.talla < 30 || p.talla > 230)) o.push({ n: "mal", r: "signo", t: `Talla de ${n1(p.talla)} cm: revisa si está bien escrita` });
    if (p.peso && p.talla && p.meses != null && p.meses >= 24) {
      const i = p.peso / (p.talla / 100) ** 2;
      if (i < 10 || i > 60) o.push({ n: "mal", r: "signo", t: `Con ${n1(p.peso)} kg y ${n1(p.talla)} cm el índice de masa corporal sale ${n1(i)}: revisa el peso o la talla` });
    }
    if (a != null && a >= 18 && p.fc != null && (p.fc < 30 || p.fc > 220)) o.push({ n: "mal", r: "signo", t: `Frecuencia cardíaca de ${p.fc}: revisa si está bien escrita` });
    return o;
  }

  // d: { p, motivo, ea, evol, tnf, dx: [códigos], meds: [textos], visto: { motivo, ea, evol, tnf, dx, meds } } → { avisos, porVer }
  // «visto» dice qué secciones ya se abrieron: lo que no se vio no se da por vacío
  function atencion(d) {
    const p = d.p || {}, o = [], v = d.visto || {}, dx = (d.dx || []).map(limpio).filter(Boolean), meds = (d.meds || []).map(sinTilde);
    const textos = [["motivo", d.motivo, "el motivo de consulta"], ["ea", d.ea, "la enfermedad actual"], ["evol", d.evol, "la evolución"], ["tnf", d.tnf, "las indicaciones"]];
    const todo = sinTilde(textos.map(x => x[1] || "").join(" . "));
    // 1) secciones abiertas que quedaron vacías
    for (const [k, t, n] of textos) if (v[k] && k !== "tnf" && !String(t || "").trim()) o.push({ n: "mal", r: "vacio", t: `No veo ${n}` });
    if (v.dx && !dx.length) o.push({ n: "mal", r: "vacio", t: "No veo ningún diagnóstico registrado" });
    // 2) signos
    const falta = [["peso", "peso"], ["talla", "talla"], ["temp", "temperatura"], ["fc", "frecuencia cardíaca"], ["fr", "frecuencia respiratoria"], ["sat", "saturación"]].filter(([k]) => p[k] == null).map(x => x[1]);
    if (p.anios != null && p.anios >= 18 && (p.pas == null || p.pad == null)) falta.push("presión arterial");
    if (p.meses != null && p.signosCargados && falta.length) o.push({ n: "ojo", r: "signo", t: `Sin registrar: ${falta.join(", ")}` });
    o.push(...signos(p));
    // 3) diagnósticos
    for (const c of new Set(dx)) o.push(...cie(c, p));
    const rep = dx.filter((c, i) => dx.indexOf(c) !== i); if (rep.length) o.push({ n: "ojo", r: "dx", t: `Diagnóstico repetido: ${[...new Set(rep)].join(", ")}` });
    if (p.embarazada && p.sg == null) o.push({ n: "ojo", r: "embarazo", t: "Está embarazada y no veo las semanas de gestación" });
    if (p.embarazada && dx.length && !dx.some(c => EMBARAZO.test(c))) o.push({ n: "ojo", r: "embarazo", t: "Está embarazada y ningún diagnóstico lo dice" });
    if (!p.embarazada && p.sexo === "f" && dx.some(c => /^Z3[4-6]/.test(c)) && p.meses != null) o.push({ n: "ojo", r: "embarazo", t: "Hay un diagnóstico de control de embarazo y el PRAS no la muestra embarazada" });
    // 4) lo que dice el texto frente al paciente
    if (p.sexo === "m" && /\b(GESTANTE|EMBARAZADA|PUERPERA|FUM\b|SEXO FEMENINO|GENERO FEMENINO)/.test(todo.replace(/(NIEGA|ESPOSA|PAREJA|MADRE)[^.]{0,40}/g, ""))) o.push({ n: "mal", r: "texto", t: "El texto habla de una mujer y el paciente es hombre" });
    if (p.sexo === "f" && /\b(SEXO MASCULINO|GENERO MASCULINO|PACIENTE MASCULINO)\b/.test(todo)) o.push({ n: "mal", r: "texto", t: "El texto habla de un hombre y la paciente es mujer" });
    if (p.anios != null) {
      const m = todo.match(/\bPACIENTE\b[^.,;]{0,45}?\bDE (\d{1,3}) ANOS\b(?! DE EVOLUCION)/);
      if (m && Math.abs(+m[1] - p.anios) > 0) o.push({ n: "mal", r: "texto", t: `El texto dice ${m[1]} años y el paciente tiene ${p.anios}` });
    }
    if (/\{\{|\}\}|_{3,}|\bX{3,}\b|\[\s*\]/.test(todo)) o.push({ n: "mal", r: "texto", t: "Quedó un espacio de la plantilla sin completar" });
    if (p.temp >= 38 && /\bAFEBRIL\b/.test(todo)) o.push({ n: "mal", r: "texto", t: `El texto dice «afebril» y la temperatura es ${n1(p.temp)} °C` });
    if (p.pas >= 140 || p.pad >= 90) if (p.anios >= 18 && (v.dx || v.evol) && !dx.some(c => /^(I1|R03|O1[0-6])/.test(c)) && !/PRESION ARTERIAL (ELEVADA|ALTA)|HIPERTENS/.test(todo)) o.push({ n: "ojo", r: "texto", t: `Presión ${p.pas}/${p.pad}: no la mencionas ni hay un diagnóstico` });
    if (p.sat != null && p.sat >= 50 && p.sat < 90) o.push({ n: "ojo", r: "signo", t: `Saturación de ${p.sat} %: confirma y mira la altura del lugar` });
    // 5) receta frente al paciente
    const alerg = alergias(todo);
    for (const m of new Set(meds)) {
      const nom = m.split(/ \d| VIA /)[0];
      for (const [re, si, t] of MED) if (re.test(m) && si(p)) o.push({ n: "mal", r: "receta", t: `${nom}: ${t}. Confirma antes de recetar` });
      for (const [k, re] of FAMILIAS) if (alerg.includes(k) && re.test(m)) { o.push({ n: "mal", r: "receta", t: `${nom}: el texto dice que es alérgico (${k.toLowerCase()})` }); break; }
    }
    const aines = [...new Set(meds)].filter(m => AINE.test(m)); if (aines.length > 1) o.push({ n: "ojo", r: "receta", t: "Hay dos antiinflamatorios en la receta" });
    const NOM = { motivo: "Motivo", ea: "Enfermedad actual", dx: "Diagnóstico", evol: "Evolución" };
    const vistos = new Set(), avisos = o.filter(x => !vistos.has(x.t) && vistos.add(x.t)).sort((a, b) => (a.n === "ojo") - (b.n === "ojo"));
    return { avisos, porVer: Object.keys(NOM).filter(k => !v[k]).map(k => NOM[k]) };
  }
  g.PrasyReglas = { cie, signos, atencion, alergias, limpio, EMBARAZO };
})(globalThis);
