/* Curvas de rango-abundancia (Whittaker) con tres modelos de distribución.
   Los ajustes están en hill.js y los datos llegan con el evento "hill:datos" de diversidad.js. */
(function () {
  const raiz = document.getElementById("rango");
  if (!raiz) return;
  const { COLORES, M, W, H, fmt, esc, ticks, ejes, linea, botones, marcar } = Grafica;
  const TRAZO = { barra: "2 4", geometrica: "8 4", lognormal: "" };
  let escala = "log", medida = "rel", ver = "", sitios = [];

  raiz.innerHTML = `
    <div class="rango-controles">
      <div><p class="small raref-rotulo">Escala vertical</p>${botones("escala", "Escala vertical", [["log", "Logarítmica"], ["lin", "Lineal"]], escala)}</div>
      <div><p class="small raref-rotulo">Abundancia</p>${botones("medida", "Medida de abundancia", [["rel", "Relativa"], ["abs", "Individuos"]], medida)}</div>
      <div><label class="small raref-rotulo" for="rango-ver">Mostrar</label><select id="rango-ver"></select></div>
    </div>
    <figure class="raref-figura">
      <svg viewBox="0 0 640 380" role="img" aria-labelledby="rango-titulo" data-svg></svg>
      <figcaption id="rango-titulo" class="small muted">Cada punto es una especie, de la más abundante a la más rara. Toca o pasa el cursor sobre un punto para ver su nombre.</figcaption>
    </figure>
    <div class="raref-leyenda" data-leyenda></div>
    <div class="tabla-wrap" style="margin-top:14px"><table>
      <thead><tr><th>Sitio</th><th>Especie más abundante</th><th class="num">α de Fisher</th><th class="num">AIC barra fraccionada</th><th class="num">AIC serie geométrica</th><th class="num">AIC lognormal</th><th>Modelo que mejor describe</th></tr></thead>
      <tbody data-tabla></tbody>
    </table></div>
    <p class="small muted" data-nota></p>`;
  const $ = k => raiz.querySelector(`[data-${k}]`), lista = raiz.querySelector("#rango-ver");

  function dibujar() {
    marcar(raiz, "escala", escala); marcar(raiz, "medida", medida);
    const S = sitios.filter(s => !ver || s.sitio === ver), log = escala === "log";
    const val = (s, v) => medida === "rel" ? 100 * v / s.N : v;
    const smax = Math.max(...S.map(s => s.x.length)), ymax = Math.max(...S.map(s => val(s, s.x[0])));
    const modelos = ver && S[0] ? S[0].modelos : [];
    const ymin = Math.min(...S.map(s => val(s, s.x[s.x.length - 1])));
    const X = r => M.l + (smax > 1 ? (r - .5) / smax : .5) * W;
    const e0 = Math.floor(Math.log10(ymin)), e1 = Math.ceil(Math.log10(ymax) + 1e-9), tope = log ? Math.max(e1, e0 + 1) : ymax * 1.08;
    const Y = log ? v => M.t + H - (Math.log10(v) - e0) / (tope - e0) * H : v => M.t + H - v / tope * H;
    const ty = log ? Array.from({ length: tope - e0 + 1 }, (_, i) => 10 ** (e0 + i)) : ticks(tope);
    const paso = Math.max(1, Math.ceil(smax / 15)), tx = Array.from({ length: smax }, (_, i) => i + 1).filter(r => (r - 1) % paso === 0);
    const dec = v => v >= 1 || v === 0 ? (v % 1 ? 1 : 0) : Math.ceil(-Math.log10(v));
    const visibles = pts => pts.filter(p => !log || p[1] >= 10 ** e0);
    $("svg").innerHTML = ejes(X, Y,
      { ticks: tx, titulo: "Rango de la especie", texto: v => v },
      { ticks: ty, titulo: medida === "rel" ? "Abundancia relativa (%)" : "Número de individuos", texto: v => fmt(v, dec(v)) }) +
      modelos.map((m, i) => `<path d="${linea(visibles(m.mu.map((v, j) => [j + 1, val(S[0], v)])), X, Y)}" class="raref-linea" style="--c:${COLORES[i + 1]};stroke-dasharray:${TRAZO[m.id]}"/>`).join("") +
      S.map(s => {
        const pts = s.x.map((v, i) => [i + 1, val(s, v)]);
        return `<g style="--c:${ver ? COLORES[0] : s.color}">${ver ? "" : `<path d="${linea(pts, X, Y)}" class="raref-linea"/>`}
          ${pts.map((p, i) => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="5" class="raref-punto"><title>${esc(s.nombres[i])}${ver ? "" : " · " + esc(s.sitio)}: ${fmt(s.x[i], s.x[i] % 1 ? 1 : 0)} (${fmt(100 * s.x[i] / s.N, 1)} %)</title></circle>`).join("")}</g>`;
      }).join("");
    $("leyenda").innerHTML = ver
      ? `<span><i style="background:${COLORES[0]}"></i>${esc(ver)} (datos)</span>` + modelos.map((m, i) => `<span><i style="background:${COLORES[i + 1]}"></i>${m.nombre}</span>`).join("")
      : S.map(s => `<span><i style="background:${s.color}"></i>${esc(s.sitio)}</span>`).join("");
  }

  function tabla() {
    $("tabla").innerHTML = sitios.map(s => {
      const o = [...s.modelos].sort((a, b) => a.aic - b.aic), a = id => s.modelos.find(m => m.id === id);
      const empate = o.length > 1 && o[1].aic - o[0].aic < 2;
      const c = id => { const m = a(id); return `<td class="num">${m ? (m === o[0] ? `<strong>${fmt(m.aic, 1)}</strong>` : fmt(m.aic, 1)) : "—"}</td>`; };
      return `<tr><td><strong>${esc(s.sitio)}</strong></td><td><em>${esc(s.nombres[0])}</em> (${fmt(100 * s.x[0] / s.N, 0)} %)</td><td class="num">${fmt(Hill.fisher(s.x.length, s.N), 2)}</td>
        ${c("barra")}${c("geometrica")}${c("lognormal")}<td>${!o.length ? "Se necesitan 3 especies" : empate ? `${o.filter(m => m.aic - o[0].aic < 2).map(m => m.nombre).join(" o ")} (empate)` : o[0].nombre}</td></tr>`;
    }).join("");
    $("nota").innerHTML = "El <strong>AIC</strong> compara los modelos: El menor describe mejor los datos, y una diferencia menor que 2 se considera un empate. Con pocas especies, casi cualquier modelo se ajusta: No saques conclusiones sobre los procesos ecológicos solo con esta curva.";
  }

  document.addEventListener("hill:datos", ev => {
    sitios = ev.detail.map((r, k) => {
      const o = r.x.map((v, i) => [v, r.especies[i]]).filter(p => p[0] > 0).sort((a, b) => b[0] - a[0]), x = o.map(p => p[0]);
      return { sitio: r.sitio, color: COLORES[k % COLORES.length], x, nombres: o.map(p => p[1]), N: Hill.suma(x), modelos: Hill.modelosRango(x) };
    }).filter(s => s.N > 0);
    if (!sitios.some(s => s.sitio === ver)) ver = "";
    lista.innerHTML = `<option value="">Todos los sitios</option>` + sitios.map(s => `<option value="${esc(s.sitio)}"${s.sitio === ver ? " selected" : ""}>${esc(s.sitio)} con los modelos</option>`).join("");
    dibujar(); tabla();
  });
  lista.addEventListener("change", () => { ver = lista.value; dibujar(); });
  raiz.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.escala) { escala = b.dataset.escala; dibujar(); }
    if (b.dataset.medida) { medida = b.dataset.medida; dibujar(); }
  });
})();
