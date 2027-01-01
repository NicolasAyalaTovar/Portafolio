/* Calculadora de biomasa: b = n × a × l^b
   Por defecto usa la ecuación general de Rogers et al. (1976): a = 0.0305, b = 2.62.
   Las mismas fórmulas están en reproducible/R/biomasa.R y reproducible/python/biomasa.py. */
(function () {
  const $ = id => document.getElementById(id);
  const fmt = (x, d = 2) => Number.isFinite(x)
    ? x.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Ecuaciones ----------
  // Es el mismo contenido de reproducible/datos/ecuaciones_biomasa.csv: si cambias uno, cambia el otro.
  // n: individuos de la regresión; see: error estándar residual en ln; ee_*: errores de los coeficientes; l_*: rango en mm
  const CSV = `fuente,grupo,a,b,n,see,ee_lna,ee_b,l_min,l_max
rogers,Insecta,0.0305,2.62,,,,,,
gruner,Insecta,0.0291,2.355,439,0.618,0.081,0.057,0.90,17.60
gruner,Coleoptera,0.0339,2.384,123,0.636,0.158,0.108,1.45,17.60
gruner,Diptera,0.0153,2.573,19,0.560,0.396,0.262,1.75,8.60
gruner,Heteroptera,0.0411,1.934,55,0.405,0.178,0.123,2.10,9.55
gruner,Homoptera,0.0155,2.835,64,0.397,0.163,0.117,1.60,8.80
gruner,Hymenoptera,0.0139,2.383,22,0.389,0.226,0.160,1.20,7.50
gruner,Lepidoptera,0.0179,2.318,9,0.274,0.446,0.254,3.35,8.85
gruner,Lepidoptera (larva),0.0271,1.769,14,0.595,0.846,0.348,4.25,16.65
gruner,Orthoptera,0.0180,2.720,20,0.395,0.370,0.191,2.65,10.35
gruner,Blattodea,0.0313,2.358,18,0.255,0.212,0.128,2.55,11.20
gruner,Neuroptera,0.0070,2.739,8,0.259,0.677,0.349,5.10,6.95
sabo,Insecta,0.032,2.63,363,,,,,
sabo,Coleoptera,0.04,2.64,119,,,,,
sabo,Diptera,0.04,2.26,91,,,,,
sabo,Homoptera,0.005,3.33,23,,,,,
sabo,Hymenoptera,0.56,1.56,54,,,,,
sabo,Orthoptera,0.03,2.55,42,,,,,
sabo,Odonata,0.14,2.27,45,,,,,
sabo,Ephemeroptera,0.014,2.49,45,,,,,
sabo,Plecoptera,0.26,1.69,45,,,,,
sabo,Trichoptera,0.01,2.90,19,,,,,
sample,Insecta,0.027,2.494,,,,,,
sample,Coleoptera,0.039,2.492,,,,,,
sample,Diptera,0.041,2.213,,,,,,
sample,Heteroptera,0.008,3.075,,,,,,
sample,Hymenoptera,0.014,2.696,,,,,,
sample,Lepidoptera,0.006,3.122,,,,,,
sample,Lepidoptera (larva),0.003,2.959,,,,,,`;
  const [cab, ...resto] = CSV.split("\n").map(f => f.split(","));
  const EC = resto.map(f => Object.fromEntries(cab.map((k, i) => [k, i < 2 ? f[i] : f[i] === "" ? null : +f[i]])));
  const FUENTES = {
    rogers: { corto: "Rogers et al. (1976)", nombre: "Rogers et al. (1976): una sola ecuación general" },
    gruner: { corto: "Gruner (2003)", nombre: "Gruner (2003): por orden, Hawái, con intervalo del 95 %", lugar: "Hawái" },
    sabo: { corto: "Sabo et al. (2002)", nombre: "Sabo et al. (2002): por orden, California", lugar: "California" },
    sample: { corto: "Sample et al. (1993)", nombre: "Sample et al. (1993): por orden, Virginia Occidental", lugar: "Virginia Occidental" },
    propia: { corto: "Ecuación propia", nombre: "Mi propia ecuación (escribir a y b)" }
  };
  const ORDENES = [["", "Sin orden"], ["Coleoptera", "Coleoptera"], ["Diptera", "Diptera"], ["Heteroptera", "Hemiptera: Heteroptera (chinches)"],
    ["Homoptera", "Hemiptera: otros (pulgones, chicharritas)"], ["Hymenoptera", "Hymenoptera"], ["Lepidoptera", "Lepidoptera (adulto)"],
    ["Lepidoptera (larva)", "Lepidoptera (larva)"], ["Orthoptera", "Orthoptera"], ["Odonata", "Odonata"], ["Blattodea", "Blattodea"], ["Neuroptera", "Neuroptera"],
    ["Ephemeroptera", "Ephemeroptera"], ["Plecoptera", "Plecoptera"], ["Trichoptera", "Trichoptera"], ["Otro", "Otro orden"]];
  // t de Student (0.975) para los grados de libertad (n − 2) de las regresiones de Gruner (2003)
  const T975 = { 437: 1.965407, 121: 1.979764, 62: 1.998972, 53: 2.005746, 20: 2.085963, 18: 2.100922, 17: 2.109816, 16: 2.119905, 12: 2.178813, 7: 2.364624, 6: 2.446912 };

  let fuente = "rogers", propia = [0.0305, 2.62];
  function coeficientes(f, orden) {
    if (f === "propia") return { grupo: "Insecta", a: propia[0], b: propia[1] };
    const t = EC.filter(e => e.fuente === f);
    return t.find(e => e.grupo === orden) || t.find(e => e.grupo === "Insecta");
  }
  /* Biomasa de n individuos de longitud l, con su intervalo de predicción del 95 % cuando la fuente publicó los errores */
  function estimar(d, f = fuente) {
    const n = +d.n, l = +d.l, e = coeficientes(f, d.orden), masa = n * (e.a * Math.pow(l, e.b));
    const r = { e, masa, bajo: null, alto: null, fuera: e.l_min != null && (l < e.l_min || l > e.l_max) };
    if (e.see != null && l > 0) {
      const xm = Math.sqrt(Math.max(0, (e.ee_lna ** 2 - e.see ** 2 / e.n) / e.ee_b ** 2));
      const error = T975[e.n - 2] * Math.sqrt(e.see ** 2 * (1 + 1 / e.n) + e.ee_b ** 2 * (Math.log(l) - xm) ** 2);
      r.bajo = masa * Math.exp(-error); r.alto = masa * Math.exp(error);
    }
    return r;
  }
  const suma = v => v.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const total = f => suma(datos.map(d => estimar(d, f).masa));

  // ---------- Datos ----------
  const EJEMPLO = [
    { especie: "Bombus atratus", n: 10, l: 18.5, orden: "Hymenoptera" },
    { especie: "Apis mellifera", n: 15, l: 12, orden: "Hymenoptera" },
    { especie: "Cycloneda sanguinea", n: 8, l: 4.8, orden: "Coleoptera" },
    { especie: "Leptophobia aripa", n: 20, l: 21, orden: "Lepidoptera" },
    { especie: "Musca domestica", n: 12, l: 6.5, orden: "Diptera" }
  ];
  let datos = EJEMPLO.map(d => ({ ...d })), exporta = null;
  const tbody = $("filas");
  const opciones = o => ORDENES.map(([v, t]) => `<option value="${v}"${v === o ? " selected" : ""}>${t}</option>`).join("");

  // ---------- Elección de la ecuación y cálculo rápido ----------
  $("ecuacion").innerHTML = Object.entries(FUENTES).map(([k, f]) => `<option value="${k}">${f.nombre}</option>`).join("");
  $("o1").innerHTML = opciones("");
  function rapido() {
    const d = { n: parseFloat($("n1").value), l: parseFloat($("l1").value), orden: $("o1").value }, r = estimar(d);
    const ok = d.n >= 0 && d.l >= 0;
    $("r1").textContent = ok ? fmt(r.masa) + " mg" : "—";
    $("r1-ic").textContent = ok && r.bajo != null ? `Intervalo del 95 %: ${fmt(r.bajo)} a ${fmt(r.alto)} mg` : "";
    $("formula-biomasa").innerHTML = `b = n × (${String(r.e.a)} × l<sup>${String(r.e.b)}</sup>)`;
    $("formula-nota").textContent = fuente === "propia" ? "Coeficientes escritos por ti." :
      `Coeficientes de ${FUENTES[fuente].corto} para ${r.e.grupo === "Insecta" ? "insectos en general" : r.e.grupo}.`;
  }
  ["n1", "l1", "o1"].forEach(i => $(i).addEventListener("input", rapido));
  function cambiarEcuacion() {
    fuente = $("ecuacion").value; $("propia").hidden = fuente !== "propia";
    const a = parseFloat($("coef-a").value), b = parseFloat($("coef-b").value);
    propia = [a, b]; rapido(); recalcular();
  }
  ["ecuacion", "coef-a", "coef-b"].forEach(i => $(i).addEventListener("input", cambiarEcuacion));

  // ---------- Tabla de varias especies ----------
  function pintar() {
    tbody.innerHTML = datos.map((d, i) => `
      <tr data-i="${i}">
        <td><input type="text" data-k="especie" value="${esc(d.especie)}" aria-label="Especie"></td>
        <td class="num"><input type="number" data-k="n" min="0" step="1" value="${d.n}" aria-label="Abundancia"></td>
        <td class="num"><input type="number" data-k="l" min="0" step="0.1" value="${d.l}" aria-label="Longitud en mm"></td>
        <td><select data-k="orden" aria-label="Orden">${opciones(d.orden)}</select></td>
        <td class="num"><span data-b></span><small class="ic" data-ic></small><div class="barra" data-bar></div></td>
        <td><button class="quitar" data-quitar title="Quitar fila" aria-label="Quitar fila">×</button></td>
      </tr>`).join("");
    recalcular();
  }

  function recalcular() {
    const rs = datos.map(d => estimar(d)), bs = rs.map(r => r.masa), tot = suma(bs);
    const max = Math.max(...bs.filter(Number.isFinite), 0);
    tbody.querySelectorAll("tr").forEach((tr, i) => {
      const r = rs[i];
      tr.querySelector("[data-b]").textContent = fmt(r.masa);
      tr.querySelector("[data-ic]").textContent = r.bajo != null && Number.isFinite(r.bajo) ? `${fmt(r.bajo)} a ${fmt(r.alto)}` : "";
      const bar = tr.querySelector("[data-bar]");
      bar.style.width = (max && Number.isFinite(r.masa) ? r.masa / max * 100 : 0) + "%";
      bar.title = fmt(tot ? r.masa / tot * 100 : 0, 1) + " % del total";
    });
    $("totN").textContent = suma(datos.map(d => +d.n)).toLocaleString("es-CO");
    const conIC = rs.length && rs.every(r => r.bajo != null);
    $("totB").innerHTML = fmt(tot) + (conIC ? `<small class="ic">${fmt(suma(rs.map(r => r.bajo)))} a ${fmt(suma(rs.map(r => r.alto)))}</small>` : "");
    $("nota-ic").hidden = !rs.some(r => r.bajo != null);
    avisos(rs); comparar(); exporta?.actualizar();
  }

  /* Advertencias sobre los supuestos que no se cumplen con los datos cargados */
  function avisos(rs) {
    const A = [], lista = v => [...new Set(v)].slice(0, 4).map(esc).join(", ") + (new Set(v).size > 4 ? "…" : "");
    const malas = datos.filter(d => !(+d.n >= 0) || !(+d.l > 0) || d.n === "" || d.l === "");
    if (malas.length) A.push(`<strong>Datos incompletos.</strong> Revisa la abundancia y la longitud de: ${lista(malas.map(d => d.especie || "fila sin nombre"))}.`);
    const ord = [...new Set(datos.map(d => d.orden).filter(o => o && o !== "Otro"))], sin = datos.filter(d => !d.orden);
    if ((fuente === "rogers" || fuente === "propia") && ord.length > 1)
      A.push(`<strong>Mezclas ${ord.length} órdenes con una sola ecuación.</strong> A igual longitud, un escarabajo y una mosca no pesan lo mismo. Mira en la comparación cuánto cambia el total con ecuaciones por orden.`);
    if (fuente !== "rogers" && fuente !== "propia") {
      if (sin.length) A.push(`<strong>Especies sin orden.</strong> Se calcularon con la ecuación general de ${FUENTES[fuente].corto}: ${lista(sin.map(d => d.especie))}.`);
      const gen = datos.filter((d, i) => d.orden && rs[i].e.grupo === "Insecta");
      if (gen.length) A.push(`<strong>Sin ecuación para su orden.</strong> ${FUENTES[fuente].corto} no publicó una para ${lista(gen.map(d => d.orden === "Otro" ? d.especie : d.orden))}, así que se usó la general.`);
      const fuera = datos.filter((d, i) => rs[i].fuera);
      if (fuera.length) A.push(`<strong>Longitud fuera del rango medido.</strong> La regresión no incluyó insectos de ese tamaño: ${[...new Set(fuera.map(d => { const e = estimar(d).e; return `${esc(d.especie)} (${e.grupo}: ${fmt(e.l_min, 1)} a ${fmt(e.l_max, 1)} mm)`; }))].slice(0, 4).join(", ")}${fuera.length > 4 ? "…" : ""}. El valor es una extrapolación.`);
      if (fuente === "sabo" && ord.includes("Hymenoptera")) A.push("<strong>Coeficiente poco preciso.</strong> En Hymenoptera, el error estándar de <em>a</em> (0,64) es mayor que el propio valor (0,56).");
    }
    const caja = $("avisos-biomasa");
    caja.hidden = !A.length;
    caja.innerHTML = A.length ? `<p><strong>⚠ Antes de usar este resultado</strong></p><ul>${A.map(a => `<li>${a}</li>`).join("")}</ul>` : "";
  }

  /* El mismo conjunto de datos con las demás ecuaciones */
  function comparar() {
    const fs = ["rogers", "gruner", "sabo", "sample"].concat(fuente === "propia" ? ["propia"] : []);
    const t = fs.map(f => total(f)), max = Math.max(...t.filter(Number.isFinite), 0), base = total(fuente);
    $("comparar-ecuaciones").innerHTML = fs.map((f, i) => `<tr${f === fuente ? ' class="actual"' : ""}>
      <td>${FUENTES[f].corto}${f === fuente ? '<span class="sr-only"> (elegida)</span>' : ""}</td>
      <td class="num">${fmt(t[i])}<div class="barra" style="width:${max ? t[i] / max * 100 : 0}%"></div></td>
      <td class="num">${base ? "× " + fmt(t[i] / base) : "—"}</td></tr>`).join("");
    const min = Math.min(...t.filter(v => v > 0));
    $("comparar-nota").textContent = max > 0 && Number.isFinite(min) ? `Entre la estimación más baja y la más alta hay una diferencia de ${fmt(max / min, 1)} veces.` : "";
  }

  tbody.addEventListener("input", ev => {
    const k = ev.target.dataset.k; if (!k) return;
    const i = +ev.target.closest("tr").dataset.i;
    datos[i][k] = k === "especie" || k === "orden" ? ev.target.value : parseFloat(ev.target.value);
    recalcular();
  });
  tbody.addEventListener("click", ev => {
    if (!ev.target.hasAttribute("data-quitar")) return;
    datos.splice(+ev.target.closest("tr").dataset.i, 1); pintar();
  });
  $("agregar").onclick = () => { datos.push({ especie: "Especie" + (datos.length + 1), n: 1, l: 1, orden: "" }); pintar(); };
  $("ejemplo").onclick = () => { datos = EJEMPLO.map(d => ({ ...d })); pintar(); };

  // ---------- Importar: pegar datos o subir .csv ----------
  const llano = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  function leerOrden(s) {
    const t = llano(s); if (!t) return "";
    if (t.startsWith("lepidoptera") && t.includes("larva")) return "Lepidoptera (larva)";
    return (ORDENES.find(([v]) => v && llano(v) === t) || ["Otro"])[0];
  }
  Importador.crear($("importar-biomasa"), {
    id: "bio",
    guia: $("guia-biomasa"),   // la guía de formato va debajo de "¿Cómo funciona?"
    archivo: "ejemplo_biomasa.csv",
    columnas: [
      { nombre: "especie", desc: "nombre de la especie o morfoespecie." },
      { nombre: "n", desc: "abundancia: Número de individuos (entero ≥ 0)." },
      { nombre: "l", desc: "longitud corporal promedio en <strong>milímetros</strong>, sin antenas ni ovipositor." },
      { nombre: "orden", desc: "opcional. Se usa con las ecuaciones por orden. En Hemiptera escribe <code>Heteroptera</code> (chinches) u <code>Homoptera</code> (pulgones, chicharritas y afines)." }
    ],
    ejemplo: [["especie", "n", "l", "orden"], ...EJEMPLO.map(d => [d.especie, String(d.n), d.l.toFixed(1), d.orden])],
    alLeer({ filas }) {
      const N = Importador.numero;
      const nuevos = [], malas = [];
      filas.forEach((f, i) => {
        const d = { especie: f[0], n: N(f[1]), l: N(f[2]), orden: leerOrden(f[3]) };
        if (f.length >= 3 && d.especie && d.n >= 0 && d.l >= 0) nuevos.push(d); else malas.push(i + 2);
      });
      if (!nuevos.length) throw new Error("No encontré filas válidas. Se necesitan tres columnas: Especie, n y l. La cuarta, orden, es opcional.");
      datos = nuevos; pintar();
      const hemi = filas.some(f => llano(f[3]) === "hemiptera");
      return `${nuevos.length} especies cargadas` +
        (malas.length
          ? `. Se ${malas.length === 1 ? "omitió 1 fila" : `omitieron ${malas.length} filas`} con datos incompletos (fila ${malas.slice(0, 5).join(", ")}${malas.length > 5 ? "…" : ""}).`
          : ".") + (hemi ? " En Hemiptera, elige en la tabla si es una chinche (Heteroptera) o no: Sus ecuaciones son distintas." : "");
    }
  });

  // ---------- Exportar ----------
  const { R, Py } = Reproducible, red = v => v == null || !Number.isFinite(v) ? "" : v.toFixed(4);
  const val = k => datos.map(d => d[k]);
  exporta = Reproducible.crear($("exportar-biomasa"), {
    id: "biomasa", titulo: "Calculadora de biomasa de insectos", url: "https://lacolmena.site/herramientas.html#biomasa",
    csv: () => [["especie", "n", "l_mm", "orden", "ecuacion", "grupo_usado", "a", "b", "biomasa_mg", "ic95_inf", "ic95_sup", "fuera_de_rango"],
      ...datos.map(d => { const r = estimar(d); return [d.especie, d.n, d.l, d.orden, FUENTES[fuente].corto, r.e.grupo, r.e.a, r.e.b, red(r.masa), red(r.bajo), red(r.alto), r.fuera ? "sí" : "no"]; })],
    json: () => ({
      parametros: { ecuacion: FUENTES[fuente].corto, modelo: "biomasa_mg = n * a * l_mm^b", ...(fuente === "propia" ? { a: propia[0], b: propia[1] } : {}) },
      resultados: datos.map(d => { const r = estimar(d); return { ...d, grupo_usado: r.e.grupo, a: r.e.a, b: r.e.b, biomasa_mg: r.masa, ic95: r.bajo == null ? null : [r.bajo, r.alto], fuera_de_rango: r.fuera }; }),
      total_mg: total(fuente), total_mg_por_ecuacion: Object.fromEntries(["rogers", "gruner", "sabo", "sample"].map(f => [f, total(f)]))
    }),
    r: () => `datos <- data.frame(\n  especie = ${R.textos(val("especie"))},\n  n = ${R.numeros(val("n"))},\n  l = ${R.numeros(val("l"))},\n  orden = ${R.textos(val("orden"))}\n)\n` +
      `ecuaciones <- read.csv(text = "${CSV}")\nFUENTE <- "${fuente}"\nPROPIA <- ${R.numeros(propia)}`,
    python: () => `import io\ndatos = pd.DataFrame({\n    "especie": ${Py.textos(val("especie"))},\n    "n": ${Py.numeros(val("n"))},\n    "l": ${Py.numeros(val("l"))},\n    "orden": ${Py.textos(val("orden"))},\n})\n` +
      `ecuaciones = pd.read_csv(io.StringIO("""${CSV}"""))\nFUENTE = "${fuente}"\nPROPIA = (${Py.numeros(propia).slice(1, -1)})`
  });
  $("descargar").onclick = () => $("exportar-biomasa").querySelector('[data-bajar="csv"]').click();

  rapido(); pintar();
})();
