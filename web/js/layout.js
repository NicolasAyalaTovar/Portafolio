/* Encabezado y pie compartidos por todas las páginas.
   Para añadir o renombrar una sección, edita solo el arreglo PAGINAS. */
(function () {
  const PAGINAS = [
    { href: "index.html", texto: "Inicio" },
    { href: "entomofauna.html", texto: "Entomofauna bogotana" },
    { href: "abejas.html", texto: "Abejas de Colombia" },
    { href: "herramientas.html", texto: "Herramientas" },
    { href: "clave.html", texto: "Clave dicotómica" },
    { href: "juegos.html", texto: "Juegos" },
    { href: "proyectos.html", texto: "Proyectos" },
    { href: "portafolio.html", texto: "Portafolio" },
    { href: "tienda.html", texto: "Tienda", oculta: true }   // oculta por ahora: quita "oculta" para mostrarla
  ];

  const VISIBLES = PAGINAS.filter(p => !p.oculta);
  const actual = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const logo = `<img src="img/logo-encabezado.png" alt="" width="44" height="44">`;

  const enlaces = VISIBLES.map(p =>
    `<a href="${p.href}"${p.href === actual ? ' aria-current="page"' : ""}>${p.texto}</a>`
  ).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="marca" href="index.html">${logo}<div><strong>La Colmena</strong><span>Entomología para todos</span></div></a>
      <div class="buscador-header" id="buscador"></div>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav-principal">Menú</button>
      <nav class="nav" id="nav-principal" aria-label="Principal">${enlaces}</nav>
      <button class="tema-btn" title="Cambiar tema claro/oscuro" aria-label="Cambiar tema claro u oscuro">◐</button>
    </div>
    <div class="franja"></div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>
        <strong style="font-family:var(--font-title);font-size:1.3rem;color:#fff7e3">La Colmena</strong>
        <p>Un recurso didáctico para aprender biología a través de los insectos, hecho en Bogotá por Nicolás Ayala Tovar: docente, entomólogo y analista de datos.</p>
      </div>
      <div><strong style="color:#fff7e3">Secciones</strong><ul>${VISIBLES.map(p => `<li><a href="${p.href}">${p.texto}</a></li>`).join("")}</ul></div>
      <div><strong style="color:#fff7e3">En la red</strong><ul>
        <li><a href="https://github.com/NicolasAyalaTovar" target="_blank" rel="noopener">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/nicolas-ayala-tovar-%F0%9F%90%9D-5289b5133/" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="https://www.researchgate.net/profile/Nicolas-Tovar-8" target="_blank" rel="noopener">ResearchGate</a></li>
        <li><a href="https://www.instagram.com/profesor_aronnax14/" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="mailto:nicolas.ayalat@urosario.edu.co">Correo</a></li>
      </ul></div>
      <div class="legal">
        <span>© ${new Date().getFullYear()} Nicolás Ayala Tovar. Contenido educativo de libre consulta.</span>
        <nav aria-label="Información legal"><a href="privacidad.html">Política de privacidad</a> · <a href="terminos.html">Términos y condiciones</a></nav>
      </div>
    </div>`;
  document.body.append(footer);

  // Buscador del encabezado: carga los datos que la página no haya cargado ya
  addEventListener("DOMContentLoaded", () => {
    const falta = [["ESPECIES", "especies.js"], ["PRODUCTOS", "productos.js"], ["Buscador", "buscador.js"]]
      .filter(([g]) => !window[g]).map(([, f]) => f);
    const cargar = f => new Promise(ok => {
      const sc = document.createElement("script"); sc.src = "js/" + f; sc.onload = sc.onerror = ok; document.head.append(sc);
    });
    falta.reduce((p, f) => p.then(() => cargar(f)), Promise.resolve())
      .then(() => window.Buscador && Buscador.crear(header.querySelector("#buscador")));
  });

  // Estadísticas de visitas con GoatCounter: sin cookies ni datos personales.
  // Solo cuenta en el sitio publicado, no al probar en el computador (localhost).
  if (location.hostname.endsWith("lacolmena.site")) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.dataset.goatcounter = "https://lacolmenaoficial.goatcounter.com/count";
    document.head.append(gc);
  }

  // Eventos para GoatCounter (juegos terminados, descargas, resultados de la clave…).
  // En el panel aparecen como «eventos», separados de las visitas a páginas.
  // Sin conexión o en localhost, simplemente no hace nada.
  window.registrarEvento = function (nombre, titulo) {
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: nombre, title: titulo || nombre, event: true });
    } catch (e) {}
  };

  // Menú desplegable
  const btn = header.querySelector(".menu-btn");
  const nav = header.querySelector(".nav");
  btn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    btn.setAttribute("aria-expanded", abierto);
  });
  document.addEventListener("click", ev => {
    if (nav.classList.contains("abierto") && !nav.contains(ev.target) && ev.target !== btn) {
      nav.classList.remove("abierto"); btn.setAttribute("aria-expanded", false);
    }
  });

  // Tema claro / oscuro (se recuerda en este navegador)
  const raiz = document.documentElement;
  try { const t = localStorage.getItem("tema"); if (t) raiz.dataset.theme = t; } catch (e) {}
  header.querySelector(".tema-btn").addEventListener("click", () => {
    const oscuroAhora = raiz.dataset.theme
      ? raiz.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    raiz.dataset.theme = oscuroAhora ? "light" : "dark";
    try { localStorage.setItem("tema", raiz.dataset.theme); } catch (e) {}
  });
})();
