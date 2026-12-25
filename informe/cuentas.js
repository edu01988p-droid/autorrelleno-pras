// Prasy — Del reporte de atenciones del PRAS (una fila por atención) a las cuentas del mes. Todo ocurre en memoria.
(function (g) {
  const sin = (t) => String(t == null ? "" : t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
  const num = (v) => { const x = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(x) ? x : null; };
  function fecha(a, b) { // número de Excel, «d/m/a …» o «a-m-d …»
    for (const v of [b, a]) { const s = String(v == null ? "" : v).trim(); let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s); if (m) return new Date(+m[1], +m[2] - 1, +m[3]); m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s); if (m && +m[2] <= 12) return new Date(+m[3], +m[2] - 1, +m[1]); }
    for (const v of [a, b]) { const n = num(v); if (n && n > 30000 && n < 80000 && /^\s*\d+([.,]\d+)?\s*$/.test(String(v))) { const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); } }
    return null;
  }
  const GRUPOS = [["Menos de 1 mes", m => m < 1], ["1 a 11 meses", m => m < 12], ["1 a 4 años", m => m < 60], ["5 a 9 años", m => m < 120], ["10 a 14 años", m => m < 180], ["15 a 19 años", m => m < 240], ["20 a 39 años", m => m < 480], ["40 a 64 años", m => m < 780], ["65 años y más", () => true]];
  async function leer(files, avance) {
    const R = [], vistos = new Set(); let repetidas = 0;
    for (let k = 0; k < files.length; k++) {
      let col = null, hoja = null;
      await PrasyExcel.filas(files[k], (c, n, h) => {
        if (hoja !== h) { hoja = h; col = null; }
        if (!col) { const C = {}; c.forEach((v, i) => { const t = sin(v); if (t && !(t in C)) C[t] = i; }); if ("ATEMED_ID" in C || ("CIE10_1" in C && "PROF_NOMBRECOMPLETO" in C)) col = C; else if (n > 25) return false; return; }
        const v = (x) => { const i = col[x]; return i == null || c[i] == null ? "" : String(c[i]).trim(); };
        const id = v("ATEMED_ID"); if (!id && !v("CIE10_1")) return; if (id) { if (vistos.has(id)) { repetidas++; return; } vistos.add(id); }
        const dx = [], i0 = col.CIE10_1, juntas = i0 != null && col.CIE10_2 > i0 && col.CIE10_2 - i0 <= 6;
        // las cuatro columnas de cada diagnóstico se leen en orden: así también salen bien los reportes con filas corridas (comas dentro del nombre)
        for (let i = i0, x = null; juntas && i < c.length && dx.length < 8; i++) {
          const q = String(c[i] == null ? "" : c[i]).trim(), m = /^([A-Z]\d{2}[0-9X]{0,2})\s*-\s*(.*)$/i.exec(q); if (!q || q === "-") continue;
          if (m) { x = { c: m[1].toUpperCase(), d: m[2].trim(), tipo: "", cron: "", cond: "" }; dx.push(x); } else if (!x) continue;
          else if (/^(morbilidad|prevenci[oó]n)$/i.test(q)) x.tipo = q; else if (/^(primera|subsecuente)$/i.test(q)) x.cron = q; else if (/^(presuntivo|definitivo)/i.test(q)) x.cond = q; else if (!x.tipo && !x.cron) x.d += ", " + q;
        }
        if (!juntas) for (let i = 1; i <= 7; i++) { const m = /^\s*([A-Z]\d{2}[0-9X]{0,2})\s*-?\s*(.*)$/i.exec(v("CIE10_" + i)); if (m) dx.push({ c: m[1].toUpperCase(), d: m[2].trim(), tipo: v("TIPO_ATENCION_" + i), cron: v("CRONOLOGIA_" + i), cond: v("CONDICION_DIAGNOSTICO_" + i) }); }
        const a = num(v("PCTE_ANIOS")), am = num(v("PCTE_ANIOS_EN_MESES")), mm = num(v("PCTE_MESES")), s = sin(v("PCTE_SEXO")), meses = a == null ? null : a * 12 + (mm != null && mm < 12 ? mm : am != null && am < 12 ? am : 0);
        R.push({ fila: n, arch: files[k].name || "", id, quien: v("PCTE_IDE"), f: fecha(v("ATEMED_FEC_INI"), v("ATEMED_FECHAHORA_INICIO")), prof: v("PROF_NOMBRECOMPLETO"), esp: v("PROF_ESP_ATE"), unidad: v("ENT_NOM"),
          sexo: /^(H|MASC)/.test(s) ? "m" : /^(M|FEM)/.test(s) ? "f" : null, anios: a, meses, est: v("ATEMED_EST"), tipo: v("ATEMED_TIP_ATE"), lugar: v("ATEMED_LUG_ATE"), seg: v("PCTE_SEG"), etn: v("PCTE_AUTID_ETN"), grp: v("GRP_PRI").split(/[;|]/).map(x => x.trim()).filter(x => x && !/^no aplica$/i.test(x)), dx });
      }, (x) => avance && avance((k + x) / files.length));
    }
    if (!R.length) throw Error("sin-atenciones");
    return { R, repetidas };
  }
  const cuenta = (l, f) => { const o = new Map(); for (const x of l) for (const k of [].concat(f(x))) if (k) o.set(k, (o.get(k) || 0) + 1); return [...o].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(b[0], "es")); };
  const clave = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function revisar(L) {
    const o = [], dia = new Map(), C = g.PrasyReglas;
    const pon = (r, q, t) => o.push({ fila: r.fila, arch: r.arch, id: r.id, f: r.f, q, t });
    for (const r of L) {
      if (!r.dx.length && /medic|odonto|obstet|psicol|pediat|ginec/i.test(r.esp)) pon(r, "Sin diagnóstico", "No tiene ningún código CIE-10");
      if (r.est && !/finaliz/i.test(r.est)) pon(r, "Sin finalizar", `Está como «${r.est}»`);
      for (const d of r.dx) {
        for (const x of C.cie(d.c, r)) if (!/^Z00/.test(d.c) || /medic|pediat/i.test(r.esp)) pon(r, x.r === "sexo" ? "Diagnóstico y sexo" : "Diagnóstico y edad", x.t);
        if (/^Z00[0-3]/.test(d.c) && /morb/i.test(d.tipo)) pon(r, "Prevención o morbilidad", `${d.c} es un control y está como morbilidad`);
        if (/^[A-T]\d/.test(d.c) && /prev/i.test(d.tipo)) pon(r, "Prevención o morbilidad", `${d.c} es una enfermedad y está como prevención`);
      }
      const rep = r.dx.map(d => d.c).filter((c, i, a) => a.indexOf(c) !== i); if (rep.length) pon(r, "Diagnóstico repetido", `${[...new Set(rep)].join(", ")} está dos veces en la misma atención`);
      const emb = r.grp.some(x => /embaraz/i.test(x)); if (emb && r.sexo === "m") pon(r, "Grupo prioritario", "Es hombre y está en el grupo de embarazadas");
      else if (emb && r.dx.length && /medic|obstet/i.test(r.esp) && !r.dx.some(d => C.EMBARAZO.test(d.c))) pon(r, "Grupo prioritario", "Está en el grupo de embarazadas y ningún diagnóstico lo dice");
      if (r.quien && r.f) { const k = [r.quien, clave(r.f), r.prof].join("|"); if (dia.has(k)) pon(r, "Dos veces el mismo día", `El mismo paciente ya está en la fila ${dia.get(k).fila} con la misma fecha y profesional`); else dia.set(k, r); }
    }
    return o;
  }
  function resumen(L) {
    const conF = L.filter(r => r.f), pd = new Map(); for (const r of conF) { const k = clave(r.f); pd.set(k, (pd.get(k) || 0) + 1); }
    const ks = [...pd.keys()].sort(), dias = []; if (ks.length) { const a = conF.reduce((m, r) => r.f < m ? r.f : m, conF[0].f), b = conF.reduce((m, r) => r.f > m ? r.f : m, conF[0].f); for (let d = new Date(a); d <= b && dias.length < 400; d.setDate(d.getDate() + 1)) dias.push({ d: new Date(d), n: pd.get(clave(d)) || 0 }); }
    const edad = GRUPOS.map(([n]) => ({ n, h: 0, m: 0 })); let sinEdad = 0; for (const r of L) { if (r.meses == null || !r.sexo) { sinEdad++; continue; } const i = GRUPOS.findIndex(x => x[1](r.meses)); edad[i][r.sexo === "m" ? "h" : "m"]++; }
    const pr = L.map(r => r.dx[0]).filter(Boolean), dxN = new Map(); for (const r of L) for (const d of r.dx) if (!dxN.has(d.c)) dxN.set(d.c, d.d);
    const porDx = (re) => cuenta(L, r => [...new Set(r.dx.filter(d => re.test(d.tipo)).map(d => d.c))]).map(([c, n]) => ({ c, d: dxN.get(c), n }));
    return { total: L.length, personas: new Set(L.map(r => r.quien).filter(Boolean)).size, dias, trabajados: ks.length, promedio: ks.length ? conF.length / ks.length : 0, edad, sinEdad, h: L.filter(r => r.sexo === "m").length, m: L.filter(r => r.sexo === "f").length,
      cron: cuenta(pr, d => d.cron), tipo: cuenta(pr, d => d.tipo), lugar: cuenta(L, r => r.lugar || r.tipo), intra: cuenta(L, r => r.tipo), seg: cuenta(L, r => r.seg), etn: cuenta(L, r => r.etn), grp: cuenta(L, r => r.grp), prof: cuenta(L, r => r.prof), esp: cuenta(L, r => r.esp), unidad: cuenta(L, r => r.unidad), morb: porDx(/morb/i), prev: porDx(/prev/i), todos: porDx(/./), revisar: revisar(L) };
  }
  // Mes inventado para ver cómo funciona
  function ejemplo() {
    let s = 7; const az = () => (s = (s * 16807) % 2147483647) / 2147483647, uno = (l) => l[Math.floor(az() * l.length)], R = []; let n = 2;
    const M = [["J00X", "RINOFARINGITIS AGUDA", 0, 90], ["A09X", "DIARREA Y GASTROENTERITIS DE PRESUNTO ORIGEN INFECCIOSO", 0, 80], ["I10X", "HIPERTENSION ESENCIAL", 40, 90], ["N390", "INFECCION DE VIAS URINARIAS", 15, 80], ["B829", "PARASITOSIS INTESTINAL", 2, 40], ["M545", "LUMBAGO NO ESPECIFICADO", 20, 85], ["J029", "FARINGITIS AGUDA", 3, 60], ["K297", "GASTRITIS", 18, 80], ["E119", "DIABETES MELLITUS TIPO 2", 40, 85], ["L309", "DERMATITIS", 1, 70]];
    for (let d = 1; d <= 30; d++) { const f = new Date(2026, 10, d); if (f.getDay() % 6 === 0) continue; const q = 9 + Math.floor(az() * 12);
      for (let i = 0; i < q; i++) { const prev = az() < .42, a = prev ? uno([0, 1, 2, 3, 6, 8, 12, 16, 24, 31, 38, 52, 67]) : 0, x = uno(M), ed = prev ? a : x[2] + Math.floor(az() * (x[3] - x[2])), sx = az() < .58 ? "f" : "m", c = ed <= 4 ? ["Z001", "CONTROL DE SALUD DE RUTINA DEL NINO"] : ed <= 9 ? ["Z002", "EXAMEN DURANTE EL CRECIMIENTO RAPIDO"] : ed <= 19 ? ["Z003", "EXAMEN DEL ESTADO DE DESARROLLO DEL ADOLESCENTE"] : ["Z000", "EXAMEN MEDICO GENERAL"];
        const e = sx === "f" && ed > 17 && ed < 40 && az() < .22; const dx = [{ c: e ? "Z348" : prev ? c[0] : x[0], d: e ? "SUPERVISION DE OTROS EMBARAZOS NORMALES" : prev ? c[1] : x[1], tipo: prev || e ? "Prevención" : "Morbilidad", cron: az() < .45 ? "Primera" : "Subsecuente", cond: "" }];
        const ext = az() < .24; R.push({ fila: n++, arch: "", id: "E" + n, quien: "p" + Math.floor(az() * 240), f, prof: d % 2 ? "Profesional de ejemplo 1" : "Profesional de ejemplo 2", esp: "Medicina Rural", unidad: "Centro de salud de ejemplo", sexo: sx, anios: ed, meses: ed * 12, est: "Finalizada", tipo: ext ? "Extramural" : "Intramural", lugar: ext ? uno(["Domicilio", "Comunidad", "Centros Educativos"]) : "Establecimiento de Salud", seg: uno(["No aporta", "No aporta", "IESS Seguro General", "IESS Seguro Campesino"]), etn: uno(["Mestizo/a", "Mestizo/a", "Indígena"]), grp: e ? ["Embarazadas"] : ed >= 65 ? ["Adultos/as mayores"] : ed < 5 ? ["Niños/as"] : [], dx }); } }
    R[12].sexo = "f"; R[12].dx = [{ c: "N40X", d: "HIPERPLASIA DE LA PROSTATA", tipo: "Morbilidad", cron: "Primera" }]; R[40].anios = 34; R[40].meses = 408; R[40].dx = [{ c: "Z001", d: "CONTROL DE SALUD DE RUTINA DEL NINO", tipo: "Prevención", cron: "Subsecuente" }]; R[77].dx = [];
    return { R, repetidas: 0 };
  }
  g.PrasyCuentas = { leer, resumen, ejemplo, clave };
})(globalThis);
