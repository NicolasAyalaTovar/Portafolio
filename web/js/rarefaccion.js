/* Curvas de rarefacción y extrapolación con números de Hill, por número de individuos o por cobertura.
   Es la propuesta de Chao et al. (2014) que implementa el paquete iNEXT de R, sin intervalos de confianza.
   La matemática está en hill.js y los datos llegan con el evento "hill:datos" de diversidad.js. */
(function () {
  const raiz = document.getElementById("rarefaccion");
  if (!raiz) return;
  const { COLORES, M, W, H, fmt, esc, ticks, ejes, linea, botones, marcar } = Grafica;
  const NOMBRES = { 0: "⁰D · riqueza", 1: "¹D · exp(Shannon)", 2: "²D · 1/Simpson" }, Q = ["⁰D", "¹D", "²D"];
  let q = 0, eje = "m", sitios = [];

  raiz.innerHTML = `
    <p class="small raref-rotulo">Orden de la diversidad</p>
    ${botones("q", "Orden q de la curva", [0, 1, 2].map(k => [k, NOMBRES[k]]), q)}
    <p class="small raref-rotulo">Eje horizontal</p>
    ${botones("eje", "Eje horizontal de la curva", [["m", "Individuos"], ["cob", "Cobertura"]], eje)}
    <figure class="raref-figura">
      <svg viewBox="0 0 640 380" role="img" aria-labelledby="raref-titulo" data-svg></svg>
      <figcaption id="raref-titulo" class="small muted">Línea continua: Rarefacción (interpolación). Línea punteada: Extrapolación hasta el doble de la muestra. Punto: Muestra observada.</figcaption>
    </figure>
    <div class="raref-leyenda" data-leyenda></div>
    <h3 style="margin-top:22px">Comparación con el mismo esfuerzo</h3>
    <div class="tabla-wrap"><table>
      <thead><tr><th>Sitio</th><th class="num">Individuos (n)</th><th class="num">Cobertura</th>${Q.map(t => `<th class="num">${t} a m</th>`).join("")}${Q.map(t => `<th class="num">${t} asintótica</th>`).join("")}</tr></thead>
      <tbody data-tabla></tbody>
    </table></div>
    <p class="small muted" data-nota></p>
    <h3 style="margin-top:22px">Comparación con la misma cobertura</h3>
    <div class="tabla-wrap"><table>
      <thead><tr><th>Sitio</th><th class="num">Individuos necesarios</th><th>Método</th>${Q.map(t => `<th class="num">${t}</th>`).join("")}</tr></thead>
      <tbody data-cobertura></tbody>
    </table></div>
    <p class="small muted" data-nota-cob></p>
    <div class="acciones-tabla"><button type="button" class="btn chico oscuro" data-descargar>Descargar curvas</button></div>`;
  const $ = k => raiz.querySelector(`[data-${k}]`);

  // Puntos de cada curva: unos 40 tamaños entre 1 y 2n, incluido n → [m, diversidad, cobertura]
  function curva(e, qq) {
    e.curvas ||= {};
    if (e.curvas[qq]) return e.curvas[qq];
    const fin = 2 * e.n, pasos = 40, ms = new Set([1, 2, 3, 4, 6, 8, e.n, fin].filter(m => m <= fin));
    for (let i = 1; i < pasos; i++) ms.add(Math.max(1, Math.round(fin * i / pasos)));
    return e.curvas[qq] = [...ms].sort((a, b) => a - b).map(m => [m, Hill.D(e, qq, m), Hill.cobertura(e, m)]);
  }

  function dibujar() {
    marcar(raiz, "q", q); marcar(raiz, "eje", eje);
    const porCob = eje === "cob";
    const series = sitios.map((s, i) => ({ ...s, color: COLORES[i % COLORES.length], pts: curva(s.e, q).map(p => [porCob ? p[2] * 100 : p[0], p[1], p[0]]) }));
    const xmax = porCob ? 100 : Math.max(...series.map(s => 2 * s.e.n), 1);
    const ymax = Math.max(...series.flatMap(s => s.pts.map(p => p[1])), 1) * 1.08;
    const X = v => M.l + v / xmax * W, Y = v => M.t + H - v / ymax * H;
    $("svg").innerHTML = ejes(X, Y,
      { ticks: ticks(xmax), titulo: porCob ? "Cobertura de la muestra (%)" : "Número de individuos", texto: v => fmt(v, 0) },
      { ticks: ticks(ymax), titulo: NOMBRES[q], texto: v => fmt(v, v % 1 ? 1 : 0) }) +
      series.map(s => {
        const inter = s.pts.filter(p => p[2] <= s.e.n), extra = s.pts.filter(p => p[2] >= s.e.n);
        const obs = s.pts.find(p => p[2] === s.e.n), fin = s.pts[s.pts.length - 1];
        return `<g style="--c:${s.color}">
          <path d="${linea(inter, X, Y)}" class="raref-linea"/><path d="${linea(extra, X, Y)}" class="raref-linea extra"/>
          ${porCob ? "" : `<text x="${(X(fin[0]) - 4).toFixed(1)}" y="${(Y(fin[1]) - 7).toFixed(1)}" text-anchor="end" class="raref-etq">${esc(s.sitio)}</text>`}
          <circle cx="${X(obs[0]).toFixed(1)}" cy="${Y(obs[1]).toFixed(1)}" r="5.5" class="raref-punto"><title>${esc(s.sitio)}: n = ${s.e.n}, cobertura ${fmt(s.e.cobertura * 100, 1)} %, ${Q[q]} = ${fmt(obs[1], 2)}</title></circle>
        </g>`;
      }).join("");
    $("leyenda").innerHTML = series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.sitio)}</span>`).join("");
  }

  function tablas() {
    const { m, C } = Hill.comparacion(sitios.map(s => s.e)), ent = v => v.toLocaleString("es-CO");
    $("tabla").innerHTML = sitios.map(({ sitio, e }) => `<tr>
      <td><strong>${esc(sitio)}</strong></td><td class="num">${ent(e.n)}</td><td class="num">${fmt(e.cobertura * 100, 1)} %</td>
      ${[0, 1, 2].map(k => `<td class="num">${fmt(Hill.D(e, k, m), 2)}</td>`).join("")}
      <td class="num">${fmt(e.S0, 1)}</td><td class="num">${fmt(e.D1, 1)}</td><td class="num">${fmt(e.D2, 1)}</td></tr>`).join("");
    $("nota").innerHTML = `Aquí <strong>m = ${ent(m)} individuos</strong>: El tamaño de la muestra mayor, sin pasar del doble de la más pequeña. ` +
      `La <strong>cobertura</strong> estima qué proporción de los individuos de la comunidad pertenece a especies ya registradas: Cerca del 100 % indica un muestreo casi completo.`;
    $("cobertura").innerHTML = sitios.map(({ sitio, e }) => { const k = Hill.mParaCobertura(e, C);
      return `<tr><td><strong>${esc(sitio)}</strong></td><td class="num">${fmt(k, 0)}</td><td>${Math.abs(k - e.n) < .5 ? "Observado" : k < e.n ? "Rarefacción" : "Extrapolación"}</td>
      ${[0, 1, 2].map(r => `<td class="num">${fmt(Hill.Dcob(e, r, C), 2)}</td>`).join("")}</tr>`; }).join("");
    $("nota-cob").innerHTML = `Todos los sitios se llevan a una cobertura del <strong>${fmt(C * 100, 1)} %</strong>, la menor que se alcanza al duplicar cada muestra. ` +
      `Comparar así es más justo que con el mismo número de individuos cuando un sitio tiene muchas más especies que otro (Chao y Jost, 2012).`;
  }

  document.addEventListener("hill:datos", ev => {
    sitios = ev.detail.map(r => ({ sitio: r.sitio, e: Hill.estadisticos(r.x) })).filter(s => s.e.n > 1);
    if (!sitios.length) { ["svg", "tabla", "cobertura", "leyenda", "nota", "nota-cob"].forEach(k => $(k).innerHTML = ""); return; }
    dibujar(); tablas();
  });
  raiz.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.q) { q = +b.dataset.q; dibujar(); }
    if (b.dataset.eje) { eje = b.dataset.eje; dibujar(); }
  });
  $("descargar").addEventListener("click", () => {
    const filas = [["sitio", "q", "m", "cobertura", "metodo", "diversidad"]];
    sitios.forEach(s => [0, 1, 2].forEach(qq => curva(s.e, qq).forEach(([m, v, c]) =>
      filas.push([s.sitio, qq, m, c.toFixed(4), m < s.e.n ? "rarefaccion" : m === s.e.n ? "observado" : "extrapolacion", v.toFixed(4)]))));
    Importador.descargar("rarefaccion_extrapolacion.csv", Importador.aCSV(filas));
  });
})();
