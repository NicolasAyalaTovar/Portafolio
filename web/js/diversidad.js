/* Números de Hill por sitio, réplicas y partición alfa, beta y gamma. La matemática está en hill.js.
   Datos: matriz de especies (filas) × muestras (columnas) con abundancias.
   Las columnas Sitio_1, Sitio_2… se leen como réplicas del mismo sitio.

   Envía el evento "hill:datos" con [{ sitio, x: [abundancias], especies: [nombres] }, …];
   lo escuchan rarefaccion.js y rango.js. */
(function () {
  const $ = id => document.getElementById(id);
  const fmt = (x, d = 2) => Number.isFinite(x)
    ? x.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const Q = ["⁰D", "¹D", "²D"];

  // Es el mismo contenido de reproducible/datos/ejemplo_replicas.csv
  const EJEMPLO = `especie,Humedal_1,Humedal_2,Humedal_3,Parque_1,Parque_2,Parque_3,Potrero_1,Potrero_2,Potrero_3
Bombus atratus,5,3,4,2,5,3,1,0,1
Apis mellifera,2,5,3,14,18,13,22,17,21
Cycloneda sanguinea,4,2,3,1,4,3,0,0,0
Leptophobia aripa,3,6,2,4,0,2,0,1,0
Colias dimera,4,1,3,0,0,0,2,0,3
Rhionaeschna marchali,2,5,3,0,0,0,0,0,0
Harmonia axyridis,0,0,0,6,2,4,1,2,0
Vanessa carye,1,0,1,0,1,0,0,1,0
Agesander ruficornis,0,1,0,0,0,0,1,0,1
Musca domestica,1,0,0,2,1,1,4,2,3`;

  // muestras: [{ nombre, sitio, x }]; sitios: las mismas, con las réplicas sumadas
  let especies = [], muestras = [], sitios = [], exporta = null;

  /* "Humedal_1", "Humedal_R2" → "Humedal" */
  const base = n => n.replace(/_[A-Za-z]*\d+$/, "");

  function agrupar(conReplicas) {
    muestras.forEach(m => m.sitio = conReplicas ? base(m.nombre) : m.nombre);
    const mapa = new Map();
    muestras.forEach(m => {
      if (!mapa.has(m.sitio)) mapa.set(m.sitio, { sitio: m.sitio, x: especies.map(() => 0), reps: [] });
      const s = mapa.get(m.sitio); s.reps.push(m); m.x.forEach((v, i) => s.x[i] += v);
    });
    sitios = [...mapa.values()].map(s => ({ ...s, ...Hill.numeros(s.x) }));
    pintar();
    document.dispatchEvent(new CustomEvent("hill:datos", { detail: sitios.map(s => ({ sitio: s.sitio, x: s.x, especies })) }));
    exporta?.actualizar();
  }

  const media = v => Hill.suma(v) / v.length;
  const de = v => { const m = media(v); return Math.sqrt(Hill.suma(v.map(a => (a - m) ** 2)) / (v.length - 1)); };
  const usables = s => s.reps.filter(r => Hill.suma(r.x) > 0);
  const replicados = () => sitios.filter(s => usables(s).length > 1);

  function pintar() {
    const max = Math.max(...sitios.map(r => r.q0), 1);
    const barra = (v, cls) => `<div class="barra ${cls}" style="width:${Number.isFinite(v) ? v / max * 100 : 0}%"></div>`;
    $("hill-filas").innerHTML = sitios.map(r => `
      <tr>
        <td><strong>${esc(r.sitio)}</strong></td>
        <td class="num">${r.N.toLocaleString("es-CO")}</td>
        <td class="num"><div class="celda-hill">${r.q0}${barra(r.q0, "q0")}</div></td>
        <td class="num"><div class="celda-hill">${fmt(r.q1)}${barra(r.q1, "q1")}</div></td>
        <td class="num"><div class="celda-hill">${fmt(r.q2)}${barra(r.q2, "q2")}</div></td>
        <td class="num">${fmt(r.H, 3)}</td>
        <td class="num">${fmt(r.simpson, 3)}</td>
      </tr>`).join("");

    // Réplicas: media ± desviación estándar
    const rep = replicados();
    $("hill-replicas").hidden = !rep.length;
    $("hill-replicas-filas").innerHTML = rep.map(s => {
      const h = usables(s).map(r => Hill.numeros(r.x));
      const c = k => { const v = h.map(a => a[k]); return `${fmt(media(v))} ± ${fmt(de(v))}`; };
      return `<tr><td><strong>${esc(s.sitio)}</strong></td><td class="num">${h.length}</td><td class="num">${c("N")}</td><td class="num">${c("q0")}</td><td class="num">${c("q1")}</td><td class="num">${c("q2")}</td></tr>`;
    }).join("");

    // Partición
    const P = [];
    const entre = Hill.particion(sitios.map(s => s.x));
    if (entre) P.push({ nivel: "Entre sitios", p: entre });
    rep.forEach(s => P.push({ nivel: `Entre las réplicas de ${s.sitio}`, p: Hill.particion(s.reps.map(r => r.x)) }));
    $("particion-filas").innerHTML = P.length ? P.map(({ nivel, p }) => p.map((f, i) => `<tr${i ? "" : ' class="inicio-grupo"'}>
      ${i ? "" : `<th scope="rowgroup" rowspan="3">${esc(nivel)}<small>${f.N} ${nivel === "Entre sitios" ? "sitios" : "réplicas"}</small></th>`}
      <td>${Q[f.q]}</td><td class="num">${fmt(f.alfa)}</td><td class="num">${fmt(f.beta)}</td><td class="num">${fmt(f.gamma)}</td>
      <td class="num">${fmt(f.recambio * 100, 1)} %</td></tr>`).join("")).join("")
      : `<tr><td colspan="6">Para separar alfa, beta y gamma hacen falta al menos dos sitios o dos réplicas con individuos.</td></tr>`;
    if (entre) {
      const b = entre[1];
      $("particion-lectura").innerHTML = `Con q = 1, en promedio cada sitio tiene <strong>${fmt(b.alfa, 1)}</strong> especies efectivas y el conjunto tiene <strong>${fmt(b.gamma, 1)}</strong>. La beta, <strong>${fmt(b.beta)}</strong>, equivale a ese número de comunidades totalmente distintas, de ${b.N} posibles.`;
    } else $("particion-lectura").textContent = "";
    avisos();
  }

  function avisos() {
    const A = [], todo = muestras.flatMap(m => m.x);
    if (Math.max(...todo) <= 1) A.push("<strong>Parecen datos de presencia y ausencia.</strong> Con 0 y 1 solo tiene sentido la riqueza (q = 0). Las curvas y los demás índices necesitan conteos de individuos.");
    if (todo.some(v => v % 1)) A.push("<strong>Hay valores con decimales.</strong> Las curvas de rarefacción necesitan individuos enteros, así que allí se redondean.");
    const vacias = muestras.filter(m => !Hill.suma(m.x)).map(m => esc(m.nombre));
    if (vacias.length) A.push(`<strong>Muestras sin individuos:</strong> ${vacias.join(", ")}. No entran en los promedios ni en la partición.`);
    const dup = especies.filter((e, i) => especies.indexOf(e) !== i);
    if (dup.length) A.push(`<strong>Especies repetidas:</strong> ${[...new Set(dup)].slice(0, 4).map(esc).join(", ")}. Cada fila se cuenta como una especie distinta: Suma esas filas antes de cargar los datos.`);
    const n = replicados().map(s => usables(s).length);
    if (n.length && Math.max(...n) !== Math.min(...sitios.map(s => usables(s).length))) A.push("<strong>El número de réplicas no es igual en todos los sitios.</strong> Compara los sitios con las curvas, no con los valores observados.");
    $("hill-avisos").hidden = !A.length;
    $("hill-avisos").innerHTML = A.length ? `<ul>${A.map(a => `<li>${a}</li>`).join("")}</ul>` : "";
  }

  /* Recibe { encabezado, filas } y calcula los números de Hill por sitio. */
  function calcular({ encabezado, filas }) {
    const nCol = Math.max(...filas.map(f => f.length));
    if (nCol < 2) throw new Error("Se necesitan al menos dos columnas: La especie y uno o más sitios con abundancias.");
    let nombres = [];
    for (let j = 1; j < nCol; j++) nombres.push((encabezado && encabezado[j]) || `Sitio ${j}`);
    // Columnas con el mismo nombre: son réplicas de ese sitio y se numeran
    const veces = {}; nombres.forEach(n => veces[n] = (veces[n] || 0) + 1);
    const cuenta = {}; nombres = nombres.map(n => veces[n] > 1 ? `${n}_${cuenta[n] = (cuenta[n] || 0) + 1}` : n);

    const problemas = [], columnas = nombres.map(() => []);
    filas.forEach((f, i) => {
      for (let j = 1; j < nCol; j++) {
        const celda = (f[j] ?? "").trim();
        const v = celda === "" ? 0 : Importador.numero(celda);
        if (!Number.isFinite(v) || v < 0) { problemas.push(`fila ${i + (encabezado ? 2 : 1)}, columna “${nombres[j - 1]}”: “${celda}”`); continue; }
        columnas[j - 1].push(v);
      }
    });
    if (problemas.length) {
      throw new Error(`Hay valores que no son abundancias válidas (deben ser números ≥ 0): ${problemas.slice(0, 3).join("; ")}${problemas.length > 3 ? "…" : ""}`);
    }
    if (!Hill.suma(columnas.flat())) throw new Error("Todas las abundancias son 0. Carga una tabla con al menos un individuo.");

    especies = filas.map((f, i) => f[0] || `Especie ${i + 1}`);
    muestras = nombres.map((n, j) => ({ nombre: n, x: columnas[j] }));
    // Hay réplicas si varias columnas comparten nombre y quedan al menos dos sitios
    const bases = new Set(nombres.map(base)), posibles = bases.size < nombres.length;
    const auto = posibles && (bases.size > 1 || Object.values(veces).some(v => v > 1));
    $("hill-opcion").hidden = !posibles; $("hill-agrupar").checked = auto;
    agrupar(auto);
    const resumen = `${filas.length} especies × ${sitios.length} ${sitios.length === 1 ? "sitio" : "sitios"}${auto ? ` (${muestras.length} muestras)` : ""}`;
    $("hill-resumen").textContent = "Matriz analizada: " + resumen + ".";
    return resumen + " analizados.";
  }
  $("hill-agrupar").addEventListener("change", ev => agrupar(ev.target.checked));

  Importador.crear($("importar-hill"), {
    id: "hill",
    archivo: "ejemplo_replicas.csv",
    columnas: [
      { nombre: "especie", desc: "primera columna: Nombre de la especie o morfoespecie (una por fila)." },
      { nombre: "Humedal, Parque, …", desc: "una columna por sitio, con el <strong>número de individuos</strong> de cada especie." },
      { nombre: "Humedal_1, Humedal_2, …", desc: "si tienes réplicas, una columna por réplica: El nombre del sitio, un guion bajo y un número. También sirve repetir el nombre del sitio en cada columna." }
    ],
    notas: 'Si una especie no se registró en una muestra, escribe 0 o deja la celda vacía. Hay otro <a href="reproducible/datos/ejemplo_diversidad.csv" download>ejemplo sin réplicas</a>.',
    ejemplo: EJEMPLO.split("\n").map(f => f.split(",")),
    alLeer: calcular
  });

  // ---------- Exportar ----------
  const { R, Py, txt } = Reproducible;
  const COMP = () => {   // las mismas comparaciones de las curvas
    const E = sitios.map(s => ({ sitio: s.sitio, e: Hill.estadisticos(s.x) })).filter(s => s.e.n > 1);
    if (!E.length) return null;
    const { m, C } = Hill.comparacion(E.map(s => s.e));
    return { m, C, E };
  };
  function tabla() {
    const f = [["analisis", "sitio", "q", "medida", "valor"]], n = v => Number.isFinite(v) ? String(+v.toFixed(6)) : "";
    sitios.forEach(s => { f.push(["observado", s.sitio, "", "individuos", n(s.N)]); [0, 1, 2].forEach(q => f.push(["observado", s.sitio, q, "diversidad", n(s["q" + q])])); });
    replicados().forEach(s => { const h = usables(s).map(r => Hill.numeros(r.x));
      [0, 1, 2].forEach(q => { const v = h.map(a => a["q" + q]); f.push(["replicas", s.sitio, q, "media", n(media(v))], ["replicas", s.sitio, q, "desviacion_estandar", n(de(v))]); }); });
    const c = COMP();
    if (c) {
      c.E.forEach(({ sitio, e }) => { f.push(["mismo_esfuerzo", sitio, "", "m", c.m]); [0, 1, 2].forEach(q => f.push(["mismo_esfuerzo", sitio, q, "diversidad", n(Hill.D(e, q, c.m))])); });
      c.E.forEach(({ sitio, e }) => { f.push(["misma_cobertura", sitio, "", "cobertura", n(c.C)], ["misma_cobertura", sitio, "", "m", n(Hill.mParaCobertura(e, c.C))]); [0, 1, 2].forEach(q => f.push(["misma_cobertura", sitio, q, "diversidad", n(Hill.Dcob(e, q, c.C))])); });
    }
    const part = (donde, p) => p && p.forEach(r => ["alfa", "beta", "gamma", "recambio"].forEach(k => f.push(["particion", donde, r.q, k, n(r[k])])));
    part("entre sitios", Hill.particion(sitios.map(s => s.x)));
    replicados().forEach(s => part("réplicas de " + s.sitio, Hill.particion(s.reps.map(r => r.x))));
    sitios.forEach(s => { Hill.modelosRango(s.x).forEach(m => f.push(["rango_abundancia", s.sitio, "", "AIC " + m.nombre.toLowerCase(), n(m.aic)])); f.push(["rango_abundancia", s.sitio, "", "alfa de Fisher", n(Hill.fisher(s.q0, s.N))]); });
    return f;
  }
  exporta = Reproducible.crear($("exportar-diversidad"), {
    id: "diversidad", titulo: "Índices de diversidad: Números de Hill", url: "https://lacolmena.site/herramientas.html#diversidad",
    csv: tabla,
    json: () => {
      const [cab, ...filas] = tabla();
      return { datos: { especies, muestras: muestras.map(m => ({ nombre: m.nombre, sitio: m.sitio, abundancias: m.x })) },
        resultados: filas.map(r => Object.fromEntries(cab.map((k, i) => [k, k === "valor" || k === "q" ? (r[i] === "" ? null : +r[i]) : r[i]]))) };
    },
    r: () => `datos <- data.frame(\n${muestras.map(m => `  ${txt(m.nombre)} = ${R.numeros(m.x)}`).join(",\n")},\n  check.names = FALSE\n)\n` +
      `row.names(datos) <- make.unique(${R.textos(especies)})\nSITIO <- ${R.textos(muestras.map(m => m.sitio))}`,
    python: () => `datos = pd.DataFrame({\n${muestras.map(m => `    ${txt(m.nombre)}: ${Py.numeros(m.x)},`).join("\n")}\n}, index=${Py.textos(especies)})\n` +
      `SITIO = {${muestras.map(m => `${txt(m.nombre)}: ${txt(m.sitio)}`).join(", ")}}`
  });
  $("hill-descargar").onclick = () => $("exportar-diversidad").querySelector('[data-bajar="csv"]').click();

  // Mostrar el ejemplo al cargar la página
  calcular(Importador.leer(EJEMPLO));
  $("hill-resumen").textContent += " Son datos de ejemplo.";
})();
