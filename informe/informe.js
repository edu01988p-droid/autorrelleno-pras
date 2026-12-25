// Prasy — Informe del mes: pantalla. Lee el Excel del PRAS en el navegador; no lo envía ni lo guarda.
(() => {
  const $ = (s) => document.querySelector(s), esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => n.toLocaleString("es-EC", { useGrouping: true, maximumFractionDigits: 1 }).replace(/^(\d)(\d{3})$/, "$1$2"), MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], DS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const pct = (a, b) => b ? Math.round(a * 100 / b) + " %" : "0 %", fe = (d) => d ? `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` : "sin fecha", bien = (t) => { t = String(t || "").toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };
  let datos = null, r = null, L = [], ej = false, titulo = "", queVer = "todos";
  const di = (t, mal) => { const e = $("#estado"); e.textContent = t; e.className = "estado" + (mal ? " mal" : ""); };
  const ERR = { "no-zip": "Ese archivo no es un Excel .xlsx. Si es .xls o .csv, ábrelo en Excel y guárdalo como «Libro de Excel (.xlsx)».", "sin-hojas": "Ese Excel no tiene hojas que pueda leer.", "sin-atenciones": "No encuentro atenciones en ese archivo. Usa el reporte de atenciones que se baja del PRAS, sin cambiar los títulos de las columnas." };
  async function abrir(files) {
    files = [...files]; if (!files.length) return; di("Leyendo el archivo…"); $("#suelta").classList.add("lee");
    try { datos = await PrasyCuentas.leer(files, x => di(`Leyendo el archivo… ${Math.round(x * 100)} %`)); ej = false; empezar(); di(""); }
    catch (e) { di(ERR[e.message] || "No pude leer ese archivo. Prueba bajándolo otra vez del PRAS.", true); }
    $("#suelta").classList.remove("lee"); $("#archivo").value = "";
  }
  function empezar() {
    const o = (id, l, todos) => { $(id).innerHTML = `<option value="">${todos}</option>` + l.map(([n, k]) => `<option value="${esc(n)}">${esc(n)} (${num(k)})</option>`).join(""); $(id).closest("label").hidden = l.length < 2; };
    const t = PrasyCuentas.resumen(datos.R); o("#fProf", t.prof, "Todos"); o("#fEsp", t.esp, "Todas"); o("#fUni", t.unidad, "Todos"); $("#resultado").hidden = false; $("#inicio").classList.add("chica"); filtrar(); $("#resultado").scrollIntoView({ block: "start", behavior: document.documentElement.classList.contains("mueve") ? "smooth" : "auto" }); $("#titular").focus({ preventScroll: true });
  }
  function filtrar() { const [a, b, c] = ["#fProf", "#fEsp", "#fUni"].map(i => $(i).value); L = datos.R.filter(x => (!a || x.prof === a) && (!b || x.esp === b) && (!c || x.unidad === c)); r = PrasyCuentas.resumen(L); pintar(); }
  // barras de una sola tinta; el número va escrito, así que también sirve de tabla
  const barras = (l, tot, n = 8) => { const m = Math.max(1, ...l.map(x => x[1])), v = l.slice(0, n), q = l.slice(n).reduce((a, x) => a + x[1], 0); return `<ul class="barras">${v.map(([k, c]) => `<li><span class="k">${esc(k)}</span><span class="v">${num(c)}<small>${pct(c, tot)}</small></span><i style="--w:${(c / m).toFixed(4)}"></i></li>`).join("")}${q ? `<li class="mas"><span class="k">Otros ${l.length - n}</span><span class="v">${num(q)}</span></li>` : ""}</ul>`; };
  const dxs = (l) => l.length ? `<ol class="dxs">${l.slice(0, 10).map(x => `<li><b>${esc(x.c)}</b><span>${esc(PrasyTexto(x.d))}</span><em>${num(x.n)}</em></li>`).join("")}</ol>` : '<p class="nada">No hay ninguno.</p>';
  const PrasyTexto = (d) => bien(globalThis.prasyTildes ? prasyTildes(d) : d);
  function pintar() {
    const d0 = r.dias[0], d1 = r.dias[r.dias.length - 1], unMes = d0 && d0.d.getMonth() === d1.d.getMonth() && d0.d.getFullYear() === d1.d.getFullYear();
    titulo = !d0 ? "Informe de atenciones" : unMes ? `${bien(MES[d0.d.getMonth()])} de ${d0.d.getFullYear()}` : `Del ${fe(d0.d)} al ${fe(d1.d)}`;
    $("#titular").innerHTML = `${esc(titulo)}: ${num(r.total)} ${r.total === 1 ? "atención" : "atenciones"}`;
    $("#frase").textContent = `${num(r.personas)} personas distintas en ${num(r.trabajados)} días con atención, ${num(r.promedio)} por día en promedio.` + (datos.repetidas ? ` El PRAS repetía ${num(datos.repetidas)} filas; aquí cuentan una sola vez.` : "");
    $("#esEjemplo").hidden = !ej;
    // por día
    const m = Math.max(1, ...r.dias.map(x => x.n)), pocos = r.dias.length <= 62; $("#cajaDias").hidden = !d0;
    $("#dias").className = "dias" + (r.dias.length > 31 ? " juntos" : ""); $("#dias").innerHTML = r.dias.map((x, i) => `<button type="button" data-i="${i}" ${x.d.getDay() % 6 === 0 ? 'class="finde"' : ""} aria-label="${DS[x.d.getDay()]} ${fe(x.d)}: ${x.n} atenciones"><i style="--h:${(x.n / m).toFixed(4)}"></i>${pocos && (r.dias.length <= 31 || x.d.getDate() % 5 === 0 || x.d.getDate() === 1) ? `<span>${x.d.getDate()}</span>` : ""}</button>`).join(""); verDia(r.dias.reduce((a, x, i) => x.n > r.dias[a].n ? i : a, 0), true);
    // edad y sexo
    const me = Math.max(1, ...r.edad.flatMap(x => [x.h, x.m])); $("#edad").innerHTML = `<thead><tr><th scope="col">Edad</th><th scope="col">Mujeres<small>${num(r.m)}</small></th><th scope="col">Hombres<small>${num(r.h)}</small></th><th scope="col">Total</th></tr></thead><tbody>${r.edad.map(x => `<tr><th scope="row">${x.n}</th>${["m", "h"].map(k => `<td class="b"><i style="--w:${(x[k] / me).toFixed(4)}"></i><span>${num(x[k])}</span></td>`).join("")}<td>${num(x.h + x.m)}</td></tr>`).join("")}</tbody>`;
    const b = (id, l, n) => { $(id).innerHTML = barras(l, l.reduce((a, x) => a + x[1], 0), n); $(id).closest("section").hidden = !l.length; };
    b("#cron", r.cron); b("#tipo", r.tipo); b("#lugar", r.lugar); b("#grp", r.grp); b("#seg", r.seg, 6); b("#etn", r.etn, 6); $("#morb").innerHTML = dxs(r.morb); $("#prev").innerHTML = dxs(r.prev);
    // notificación
    const nt = new Map(); for (const x of L) for (const c of new Set(x.dx.map(y => y.c))) { const n = PrasyNotifica.ver(c); if (n) { const k = n.n + "|" + n.tipo; (nt.get(k) || nt.set(k, { ...n, q: 0 }).get(k)).q++; } }
    const N = [...nt.values()].sort((a, z) => (a.tipo === "s") - (z.tipo === "s") || z.q - a.q); $("#notif").closest("section").hidden = !N.length; $("#notif").innerHTML = N.map(x => `<li class="${x.tipo}"><b>${esc(x.n)}</b><em>${num(x.q)}</em><span>${esc(x.t)}</span></li>`).join("");
    revisar();
  }
  function verDia(i, q) { const x = r.dias[i]; if (!x) return; $("#dias").querySelectorAll("[data-i]").forEach((b, k) => b.classList.toggle("on", k === i)); $("#diaVer").textContent = `${bien(DS[x.d.getDay()])} ${x.d.getDate()} de ${MES[x.d.getMonth()]}: ${num(x.n)} ${x.n === 1 ? "atención" : "atenciones"}${q ? ", el día con más" : ""}`; }
  function revisar() {
    const R = r.revisar, C = new Map(); for (const x of R) C.set(x.q, (C.get(x.q) || 0) + 1); if (queVer !== "todos" && !C.has(queVer)) queVer = "todos";
    $("#revTit").textContent = R.length ? `${num(R.length)} ${R.length === 1 ? "cosa" : "cosas"} para revisar` : "Nada que revisar"; $("#revSub").textContent = R.length ? "Prasy solo avisa. El número es la fila de tu Excel, para que la encuentres rápido." : "No encontré datos que no cuadren.";
    $("#revTipos").innerHTML = R.length ? [["todos", R.length], ...C].map(([k, n]) => `<button type="button" data-q="${esc(k)}" aria-pressed="${k === queVer}">${k === "todos" ? "Todo" : esc(k)} <b>${num(n)}</b></button>`).join("") : "";
    const v = R.filter(x => queVer === "todos" || x.q === queVer), varios = new Set(R.map(x => x.arch)).size > 1; $("#revLista").innerHTML = v.slice(0, 60).map(x => `<li><b>Fila ${x.fila}</b><span>${esc(x.t)}</span><em>${fe(x.f)}${varios ? "<br>" + esc(x.arch) : ""}</em></li>`).join(""); $("#revMas").textContent = v.length > 60 ? `Aquí ves 60. Las ${num(v.length)} están en el Excel que descargas.` : "";
  }
  const nombreArch = () => `Informe ${titulo.toLowerCase()}`.replace(/[\/\\:*?"<>|]/g, "-") + (ej ? " (ejemplo)" : "");
  function excel() {
    const tot = (l) => l.reduce((a, x) => a + x[1], 0), sec = (t, l) => [Object.assign([t, "Atenciones", "Porcentaje"], { negrita: 1 }), ...l.map(([k, n]) => [k, n, pct(n, tot(l))]), []];
    const blob = PrasyExcel.crear([
      { nombre: "Resumen", anchos: [58, 14, 14], filas: [[titulo], ["Atenciones", r.total], ["Personas distintas", r.personas], ["Días con atención", r.trabajados], ["Promedio por día", Math.round(r.promedio * 10) / 10], ["Filas repetidas que no se contaron", datos.repetidas], [], ...sec("Primera o subsecuente (primer diagnóstico)", r.cron), ...sec("Prevención o morbilidad (primer diagnóstico)", r.tipo), ...sec("Lugar de atención", r.lugar), ...sec("Grupos prioritarios", r.grp), ...sec("Seguro", r.seg), ...sec("Autoidentificación étnica", r.etn), ...sec("Especialidad", r.esp), ...sec("Profesional", r.prof)] },
      { nombre: "Edad y sexo", anchos: [24, 12, 12, 12], filas: [["Edad", "Mujeres", "Hombres", "Total"], ...r.edad.map(x => [x.n, x.m, x.h, x.m + x.h]), Object.assign(["Total", r.m, r.h, r.edad.reduce((a, x) => a + x.h + x.m, 0)], { negrita: 1 })] },
      { nombre: "Por día", anchos: [16, 16, 14], filas: [["Fecha", "Día", "Atenciones"], ...r.dias.map(x => [fe(x.d), DS[x.d.getDay()], x.n])] },
      { nombre: "Diagnósticos", anchos: [12, 80, 14, 14], filas: [["CIE-10", "Diagnóstico", "Tipo", "Atenciones"], ...r.morb.map(x => [x.c, x.d, "Morbilidad", x.n]), ...r.prev.map(x => [x.c, x.d, "Prevención", x.n])] },
      { nombre: "Para revisar", anchos: [10, 14, 28, 80, 40], filas: [["Fila", "Fecha", "Qué es", "Detalle", "Archivo"], ...r.revisar.map(x => [x.fila, fe(x.f), x.q, x.t, x.arch])] }]);
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombreArch() + ".xlsx"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  const texto = () => { const l = (t, x, n = 9) => x.length ? `${t}: ${x.slice(0, n).map(([k, c]) => `${k} ${num(c)}`).join("; ")}.` : ""; return [`${titulo}: ${num(r.total)} atenciones a ${num(r.personas)} personas en ${num(r.trabajados)} días (${num(r.promedio)} por día).`, `Mujeres ${num(r.m)}; hombres ${num(r.h)}.`, l("Por edad", r.edad.map(x => [x.n, x.h + x.m])), l("Primera o subsecuente", r.cron), l("Tipo", r.tipo), l("Lugar", r.lugar), l("Grupos prioritarios", r.grp), r.morb.length ? "Morbilidad más frecuente: " + r.morb.slice(0, 10).map(x => `${x.c} ${PrasyTexto(x.d)} (${num(x.n)})`).join("; ") + "." : ""].filter(Boolean).join("\n"); };
  const Z = $("#suelta"); $("#archivo").onchange = (e) => abrir(e.target.files);
  for (const ev of ["dragover", "dragenter"]) addEventListener(ev, e => { e.preventDefault(); Z.classList.add("encima"); }); for (const ev of ["dragleave", "drop"]) addEventListener(ev, e => { e.preventDefault(); if (ev === "drop" || !e.relatedTarget) Z.classList.remove("encima"); }); addEventListener("drop", e => abrir(e.dataTransfer.files));
  $("#verEjemplo").onclick = () => { datos = PrasyCuentas.ejemplo(); ej = true; di(""); empezar(); };
  for (const i of ["#fProf", "#fEsp", "#fUni"]) $(i).onchange = filtrar;
  $("#dias").addEventListener("pointerover", e => { const b = e.target.closest("[data-i]"); if (b) verDia(+b.dataset.i); }); $("#dias").addEventListener("focusin", e => { const b = e.target.closest("[data-i]"); if (b) verDia(+b.dataset.i); }); $("#dias").addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) verDia(+b.dataset.i); });
  $("#revTipos").onclick = (e) => { const b = e.target.closest("[data-q]"); if (b) { queVer = b.dataset.q; revisar(); $(`#revTipos [data-q="${CSS.escape(queVer)}"]`).focus(); } };
  $("#bExcel").onclick = excel; $("#bImprimir").onclick = () => { const t = document.title; document.title = nombreArch(); print(); document.title = t; }; $("#bCopiar").onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(texto()); b.textContent = "Copiado"; } catch (x) { b.textContent = "No se pudo copiar"; } setTimeout(() => b.textContent = "Copiar el texto", 1800); };
})();
