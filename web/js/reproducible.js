/* =========================================================
   Exportación reproducible: resultados en CSV y JSON, cita y código equivalente en R y Python.

   El código sale de las plantillas de reproducible/: se descarga el archivo y se cambia
   lo que hay entre "# >>> DATOS" y "# <<< DATOS" por los datos que la persona cargó.

   Uso:
     Reproducible.crear(elemento, {
       id: "biomasa",                       // prefijo único y nombre de los archivos
       titulo: "Calculadora de biomasa de insectos",
       url: "https://lacolmena.site/herramientas.html#biomasa",
       csv: () => [["especie", …], …],      // tabla con los resultados
       json: () => ({ … }),                 // datos, parámetros y resultados
       r: () => "datos <- …",               // bloque de datos en R
       python: () => "datos = …"            // bloque de datos en Python
     });
   ========================================================= */
window.Reproducible = (function () {
  const VERSION = "2027.1";
  const AUTOR = "Ayala Tovar, N.", ANIO = "2027";
  const CARPETA = "https://github.com/NicolasAyalaTovar/Portafolio/tree/main/web/reproducible";
  const COLAB = "https://colab.research.google.com/github/NicolasAyalaTovar/Portafolio/blob/main/web/reproducible/cuadernos/";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hoy = () => new Date().toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  const iso = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(v => String(v).padStart(2, "0")).join("-"); };

  const citaHTML = c => `${AUTOR} (${ANIO}). <em>${esc(c.titulo)}</em> (Versión ${VERSION}) [Aplicación web]. La Colmena. Recuperado el ${hoy()}, de ${c.url}`;
  const citaTexto = c => citaHTML(c).replace(/<\/?em>/g, "").replace(/&amp;/g, "&");
  const bibtex = c => `@misc{lacolmena_${c.id}_${ANIO},
  author       = {Ayala Tovar, Nicolás},
  title        = {{${c.titulo}}},
  year         = {${ANIO}},
  version      = {${VERSION}},
  howpublished = {La Colmena. Aplicación web},
  url          = {${c.url}},
  urldate      = {${iso()}}
}`;

  function guardar(nombre, texto, tipo) {
    window.registrarEvento?.("descarga-" + nombre.replace(/\W+/g, "-"), "Descarga: " + nombre);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([texto], { type: tipo + ";charset=utf-8" }));
    a.download = nombre; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const plantillas = {};
  const LENG = { r: { ruta: "R", ext: "R", nombre: "R" }, python: { ruta: "python", ext: "py", nombre: "Python" } };
  async function codigo(c, lengua) {
    const L = LENG[lengua], url = `reproducible/${L.ruta}/${c.id}.${L.ext}`;
    if (!plantillas[url]) {
      const r = await fetch(url);
      if (!r.ok) throw new Error("No se pudo cargar la plantilla.");
      plantillas[url] = (await r.text()).replace(/\r\n/g, "\n");
    }
    const bloque = `# >>> DATOS\n# Datos cargados en La Colmena el ${iso()}\n${c[lengua]()}\n# <<< DATOS`;
    return plantillas[url].replace(/# >>> DATOS[\s\S]*?# <<< DATOS/, () => bloque);
  }

  function crear(raiz, c) {
    const P = [["r", "Código en R"], ["python", "Código en Python"], ["cita", "Cómo citar"]];
    raiz.innerHTML = `
      <details class="ref-desplegable">
      <summary><h3>Exportación reproducible</h3></summary>
      <p class="muted">Llévate los resultados con su cita y con el código que los vuelve a calcular. El código ya incluye los datos que tienes cargados.</p>
      <div class="exportar-enlaces">
        <button type="button" class="enlace-discreto" data-bajar="csv">Resultados .csv</button>
        <button type="button" class="enlace-discreto" data-bajar="json">Todo en .json</button>
        <div class="exportar-pestanas" role="tablist" aria-label="Cita y código">
        ${P.map(([k, t]) => `<button type="button" class="enlace-discreto" role="tab" id="${c.id}-rt-${k}" aria-controls="${c.id}-rp-${k}" aria-selected="${k === "cita"}" tabindex="${k === "cita" ? 0 : -1}" data-p="${k}">${t}</button>`).join("")}
        </div>
      </div>
      <div class="panel" role="tabpanel" id="${c.id}-rp-cita" aria-labelledby="${c.id}-rt-cita">
        <p class="repro-cita" data-apa></p>
        <pre class="repro-codigo" data-bib tabindex="0" aria-label="Cita en formato BibTeX"></pre>
        <div class="exportar-enlaces">
          <button type="button" class="enlace-discreto" data-copiar="apa">Copiar cita APA</button>
          <button type="button" class="enlace-discreto" data-copiar="bib">Copiar BibTeX</button>
        </div>
        <p class="small muted">Cita también el artículo del método que usaste. Están en las <a href="#titulo-referencias">referencias</a>.</p>
      </div>
      ${["r", "python"].map(k => `<div class="panel" role="tabpanel" id="${c.id}-rp-${k}" aria-labelledby="${c.id}-rt-${k}" hidden>
        <pre class="repro-codigo" data-cod="${k}" tabindex="0" aria-label="Código en ${LENG[k].nombre}"></pre>
        <div class="exportar-enlaces">
          <button type="button" class="enlace-discreto" data-bajar="${k}">Descargar .${LENG[k].ext}</button>
          <button type="button" class="enlace-discreto" data-copiar="${k}">Copiar código</button>
        </div>
      </div>`).join("")}
      <p class="estado small" role="status" data-estado></p>
      <p class="small muted">Las plantillas, los datos de ejemplo y los cuadernos de R y Python están en <a href="${CARPETA}" target="_blank" rel="noopener">el GitHub de La Colmena</a>. También puedes abrir <a href="${COLAB}${c.id}.ipynb" target="_blank" rel="noopener">el cuaderno de Python en Google Colab</a> y ejecutarlo sin instalar nada, o descargar <a href="reproducible/cuadernos/${c.id}.Rmd" download>el cuaderno de R Markdown</a>.</p>
      </details>`;
    const $ = s => raiz.querySelector(s), estado = $("[data-estado]");
    const avisar = (t, ok = true) => { estado.textContent = t; estado.className = "estado small " + (ok ? "ok" : "error"); };
    $("[data-apa]").innerHTML = citaHTML(c);
    $("[data-bib]").textContent = bibtex(c);

    async function abrir(k, enfocar) {
      raiz.querySelectorAll("[data-p]").forEach(b => {
        const on = b.dataset.p === k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
        if (on && enfocar) b.focus();
      });
      if (k !== "cita") await pintar(k);
    }
    async function pintar(k) {
      const pre = $(`[data-cod="${k}"]`);
      try { pre.textContent = await codigo(c, k); }
      catch (e) { pre.textContent = ""; avisar("No se pudo cargar el código. Revisa tu conexión e inténtalo de nuevo.", false); }
    }
    const visible = () => raiz.querySelector('[data-p][aria-selected="true"]').dataset.p;

    raiz.addEventListener("keydown", ev => {
      const b = ev.target.closest("[data-p]"), d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
      if (!b || !d) return;
      ev.preventDefault(); abrir(P[(P.findIndex(p => p[0] === b.dataset.p) + d + P.length) % P.length][0], true);
    });
    raiz.addEventListener("click", async ev => {
      const b = ev.target.closest("button"); if (!b) return;
      const { p, bajar, copiar } = b.dataset;
      if (p) return abrir(p);
      try {
        if (bajar === "csv") Importador.descargar(`${c.id}_resultados.csv`, Importador.aCSV(c.csv()));
        if (bajar === "json") guardar(`${c.id}_resultados.json`, JSON.stringify({
          herramienta: c.titulo, version: VERSION, url: c.url, fecha: iso(), licencia: "CC BY 4.0", cita: citaTexto(c), ...c.json() }, null, 2), "application/json");
        if (bajar === "r" || bajar === "python") guardar(`${c.id}_lacolmena.${LENG[bajar].ext}`, await codigo(c, bajar), "text/plain");
        if (copiar) {
          const t = copiar === "apa" ? citaTexto(c) : copiar === "bib" ? bibtex(c) : await codigo(c, copiar);
          await navigator.clipboard.writeText(t); avisar("✔ Copiado.");
        }
      } catch (e) { avisar(copiar ? "No se pudo copiar. Selecciona el texto y cópialo con el teclado." : "No se pudo preparar el archivo. Inténtalo de nuevo.", false); }
    });
    // Cuando cambian los datos, el código visible se actualiza
    return { actualizar: () => { const k = visible(); if (k !== "cita") pintar(k); } };
  }

  /* Textos para escribir vectores en R y Python a partir de listas de JavaScript */
  const txt = v => JSON.stringify(String(v));
  const numR = v => v === null || !Number.isFinite(+v) ? "NA" : String(+v);
  const numPy = v => v === null || !Number.isFinite(+v) ? 'float("nan")' : String(+v);
  return { crear, VERSION, txt,
    R: { textos: v => `c(${v.map(txt).join(", ")})`, numeros: v => `c(${v.map(numR).join(", ")})` },
    Py: { textos: v => `[${v.map(txt).join(", ")}]`, numeros: v => `[${v.map(numPy).join(", ")}]` } };
})();
