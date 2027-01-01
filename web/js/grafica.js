/* Piezas comunes de las gráficas de la herramienta de diversidad (rarefaccion.js y rango.js) */
window.Grafica = (function () {
  const COLORES = ["#c27c00", "#3f7d3a", "#b3401b", "#2f6fae", "#7b4fa0", "#1d8a8a", "#8a6d1d", "#a0396b"];
  const ANCHO = 640, ALTO = 380, M = { l: 56, r: 16, t: 14, b: 46 };
  const W = ANCHO - M.l - M.r, H = ALTO - M.t - M.b;
  const fmt = (v, d = 1) => Number.isFinite(v) ? v.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function ticks(max, n = 5) {
    const paso0 = max / n, mag = Math.pow(10, Math.floor(Math.log10(paso0 || 1)));
    const paso = [1, 2, 2.5, 5, 10].map(f => f * mag).find(p => p >= paso0) || mag;
    const t = []; for (let v = 0; v <= max + 1e-9; v += paso) t.push(+v.toFixed(6)); return t;
  }

  /* Ejes con cuadrícula. X e Y convierten un valor en píxeles; x e y: { ticks, titulo, texto } */
  function ejes(X, Y, x, y) {
    return `<g class="raref-ejes">
      ${y.ticks.map(v => `<line x1="${M.l}" x2="${M.l + W}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="raref-grid"/><text x="${M.l - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${y.texto(v)}</text>`).join("")}
      ${x.ticks.map(v => `<text x="${X(v).toFixed(1)}" y="${M.t + H + 18}" text-anchor="middle">${x.texto(v)}</text>`).join("")}
      <line x1="${M.l}" x2="${M.l + W}" y1="${M.t + H}" y2="${M.t + H}" class="raref-eje"/>
      <line x1="${M.l}" x2="${M.l}" y1="${M.t}" y2="${M.t + H}" class="raref-eje"/>
      <text x="${M.l + W / 2}" y="${ALTO - 6}" text-anchor="middle" class="raref-titulo-eje">${x.titulo}</text>
      <text transform="translate(14 ${M.t + H / 2}) rotate(-90)" text-anchor="middle" class="raref-titulo-eje">${y.titulo}</text>
    </g>`;
  }
  const linea = (pts, X, Y) => pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("");

  /* Grupo de botones que se comportan como una sola elección */
  function botones(atributo, etiqueta, opciones, actual) {
    return `<div class="raref-q" role="group" aria-label="${etiqueta}">${opciones.map(([v, t]) =>
      `<button type="button" class="btn chico${v === actual ? "" : " oscuro"}" data-${atributo}="${v}" aria-pressed="${v === actual}">${t}</button>`).join("")}</div>`;
  }
  function marcar(raiz, atributo, actual) {
    raiz.querySelectorAll(`[data-${atributo}]`).forEach(b => {
      const on = b.getAttribute("data-" + atributo) === String(actual);
      b.setAttribute("aria-pressed", on); b.classList.toggle("oscuro", !on);
    });
  }
  return { COLORES, ANCHO, ALTO, M, W, H, fmt, esc, ticks, ejes, linea, botones, marcar };
})();
