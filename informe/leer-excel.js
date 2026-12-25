// Prasy — Lee y escribe archivos de Excel (.xlsx) dentro del navegador. Ningún archivo sale de la computadora.
(function (g) {
  const td = new TextDecoder(), te = new TextEncoder(), ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };
  const txt = (s) => s.replace(/&(?:amp|lt|gt|quot|apos);/g, x => ENT[x]).replace(/&#(x?)([0-9a-f]+);/gi, (_, h, n) => String.fromCodePoint(parseInt(n, h ? 16 : 10))).replace(/_x000D_/g, "");
  async function indice(file) {
    const n = file.size, cola = new DataView(await file.slice(Math.max(0, n - 66000)).arrayBuffer()); let p = -1;
    for (let i = cola.byteLength - 22; i >= 0; i--) if (cola.getUint32(i, true) === 0x06054b50) { p = i; break; }
    if (p < 0) throw Error("no-zip");
    const tam = cola.getUint32(p + 12, true), ini = cola.getUint32(p + 16, true), d = new DataView(await file.slice(ini, ini + tam).arrayBuffer()), out = {};
    for (let i = 0; i + 46 <= d.byteLength && d.getUint32(i, true) === 0x02014b50;) {
      const ln = d.getUint16(i + 28, true), le = d.getUint16(i + 30, true), lc = d.getUint16(i + 32, true);
      out[td.decode(new Uint8Array(d.buffer, i + 46, ln)).replace(/\\/g, "/")] = { m: d.getUint16(i + 10, true), c: d.getUint32(i + 20, true), t: d.getUint32(i + 24, true), o: d.getUint32(i + 42, true) };
      i += 46 + ln + le + lc;
    }
    return out;
  }
  async function flujo(file, e) {
    const h = new DataView(await file.slice(e.o, e.o + 30).arrayBuffer()), a = e.o + 30 + h.getUint16(26, true) + h.getUint16(28, true), b = file.slice(a, a + e.c);
    return e.m === 0 ? b.stream() : b.stream().pipeThrough(new DecompressionStream("deflate-raw"));
  }
  const entero = async (file, e) => new Response(await flujo(file, e)).text();
  const nCol = (s) => { let n = 0; for (let i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; };
  // recorre las filas de la primera hoja que las tenga. fila(celdas[], número) → false para dejar de leer esa hoja
  async function filas(file, fila, avance) {
    const z = await indice(file), hojas = Object.keys(z).filter(k => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort((a, b) => a.match(/\d+(?=\.xml)/)[0] - b.match(/\d+(?=\.xml)/)[0]);
    if (!hojas.length) throw Error("sin-hojas");
    const ss = []; if (z["xl/sharedStrings.xml"]) { const x = await entero(file, z["xl/sharedStrings.xml"]); for (const m of x.matchAll(/<(?:\w+:)?si\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?si>)/g)) ss.push(textos(m[1] || "")); }
    for (const h of hojas) {
      const r = (await flujo(file, z[h])).pipeThrough(new TextDecoderStream()).getReader(); let b = "", leido = 0, sig = true, num = 0, aire = performance.now();
      for (;;) {
        const { done, value } = await r.read(); if (value) { b += value; leido += value.length; }
        const re = /<(?:\w+:)?row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g; let m, fin = 0;
        while (sig && (m = re.exec(b))) { fin = re.lastIndex; const rn = /\br="(\d+)"/.exec(m[1]); num = rn ? +rn[1] : num + 1; if (m[2] && fila(celdas(m[2], ss), num, h) === false) sig = false; }
        b = b.slice(fin); if (done || !sig) break;
        if (performance.now() - aire > 40) { if (avance) avance(Math.min(1, leido / z[h].t)); await new Promise(q => setTimeout(q)); aire = performance.now(); }
      }
      try { await r.cancel(); } catch (e) {}
    }
  }
  const textos = (x) => { let s = ""; for (const m of x.replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, "").matchAll(/<(?:\w+:)?t\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?t>)/g)) s += m[1] || ""; return txt(s); };
  function celdas(x, ss) {
    const out = []; let i = 0;
    for (const m of x.matchAll(/<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g)) {
      const ref = /\br="([A-Z]+)/.exec(m[1]); if (ref) i = nCol(ref[1]); const t = (/\bt="(\w+)"/.exec(m[1]) || [])[1];
      if (m[2]) { if (t === "inlineStr") out[i] = textos(m[2]); else { const v = /<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(m[2]); if (v) out[i] = t === "s" ? ss[+v[1]] || "" : txt(v[1]); } }
      i++;
    }
    return out;
  }
  // ---- escribir ----
  const TC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = TC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const X = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const let_ = (n) => { let s = ""; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  // hojas: [{ nombre, anchos: [n], filas: [[...]] }]; la primera fila va en negrita
  function crear(hojas) {
    const C = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", F = {};
    F["[Content_Types].xml"] = C + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + hojas.map((h, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("") + "</Types>";
    F["_rels/.rels"] = C + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
    F["xl/workbook.xml"] = C + `<workbook ${NS} xmlns:r="${R}"><sheets>${hojas.map((h, i) => `<sheet name="${X(h.nombre)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`;
    F["xl/_rels/workbook.xml.rels"] = C + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${hojas.map((h, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${hojas.length + 1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`;
    F["xl/styles.xml"] = C + `<styleSheet ${NS}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf fontId="1" xfId="0" applyFont="1"/></cellXfs></styleSheet>`;
    hojas.forEach((h, i) => { F[`xl/worksheets/sheet${i + 1}.xml`] = C + `<worksheet ${NS}><cols>${(h.anchos || [30]).map((w, k) => `<col min="${k + 1}" max="${k + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${h.filas.map((f, r) => `<row r="${r + 1}">${f.map((v, k) => { const q = `r="${let_(k)}${r + 1}"${r === 0 || f.negrita ? ' s="1"' : ""}`; return v == null || v === "" ? "" : typeof v === "number" ? `<c ${q}><v>${v}</v></c>` : `<c ${q} t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`; }).join("")}</row>`).join("")}</sheetData></worksheet>`; });
    const partes = [], cent = []; let off = 0;
    for (const [n, s] of Object.entries(F)) {
      const nb = te.encode(n), b = te.encode(s), c = crc(b), l = new DataView(new ArrayBuffer(30)), k = new DataView(new ArrayBuffer(46));
      l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x800, true); l.setUint16(12, 0x21, true); l.setUint32(14, c, true); l.setUint32(18, b.length, true); l.setUint32(22, b.length, true); l.setUint16(26, nb.length, true);
      k.setUint32(0, 0x02014b50, true); k.setUint16(4, 20, true); k.setUint16(6, 20, true); k.setUint16(8, 0x800, true); k.setUint16(14, 0x21, true); k.setUint32(16, c, true); k.setUint32(20, b.length, true); k.setUint32(24, b.length, true); k.setUint16(28, nb.length, true); k.setUint32(42, off, true);
      partes.push(l.buffer, nb, b); cent.push(k.buffer, nb); off += 30 + nb.length + b.length;
    }
    const tc = cent.reduce((a, x) => a + x.byteLength, 0), e = new DataView(new ArrayBuffer(22)), n = Object.keys(F).length; e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, tc, true); e.setUint32(16, off, true);
    return new Blob([...partes, ...cent, e.buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }
  g.PrasyExcel = { filas, crear };
})(globalThis);
