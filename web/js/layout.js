/* Encabezado y pie compartidos por todas las páginas.
   Para añadir o renombrar una sección, edita solo el arreglo PAGINAS.
   "sub" son las páginas que se despliegan al pasar el cursor (o con el botón ▸). */
(function () {
  const PAGINAS = [
    { href: "/", texto: "Inicio" },   // la raíz del sitio, no index.html (evita una URL duplicada en Google)
    { href: "entomofauna.html", texto: "Entomofauna bogotana" },
    { href: "abejas.html", texto: "Abejas de Colombia", sub: [
      { href: "apidae.html", texto: "Apidae" },
      { href: "halictidae.html", texto: "Halictidae" },
      { href: "megachilidae.html", texto: "Megachilidae" },
      { href: "colletidae.html", texto: "Colletidae" },
      { href: "andrenidae.html", texto: "Andrenidae" }
    ] },
    { href: "clave.html", texto: "Clave dicotómica" },
    { href: "docentes.html", texto: "Para docentes", sub: [
        { href: "herramientas.html", texto: "Herramientas", sub: [
          { href: "herramientas.html#biomasa", texto: "Calculadora de biomasa" },
          { href: "herramientas.html#diversidad", texto: "Índices de diversidad" },
          { href: "herramientas.html#agua", texto: "Calidad del agua" },
          { href: "herramientas.html#redes-troficas", texto: "Redes tróficas" },
          { href: "herramientas.html#filogenia", texto: "Árboles filogenéticos" }
        ] },
        { href: "juegos.html", texto: "Juegos", sub: [
          { href: "juegos.html#primaria", texto: "Primaria" },
          { href: "juegos.html#bachillerato", texto: "Bachillerato" }
        ] },
        { href: "proyectos.html", texto: "Proyectos", sub: [
          { href: "proyectos.html#hotel-insectos", texto: "Hotel para abejas e insectos" },
          { href: "proyectos.html#jardin-abejas", texto: "Un jardín para abejas" },
          { href: "proyectos.html#jardin-vertical", texto: "Jardín vertical reciclado" },
          { href: "proyectos.html#compostera", texto: "Una compostera" },
          { href: "proyectos.html#lombricultivo", texto: "Lombricultivo" },
          { href: "proyectos.html#prensa-botanica", texto: "Prensa botánica y herbario" },
          { href: "proyectos.html#terrario", texto: "Terrario eterno" }
        ] }
    ] },
    { href: "portafolio.html", texto: "Portafolio" },
    { href: "tienda.html", texto: "Tienda", oculta: true }   // oculta por ahora: quita "oculta" para mostrarla
  ];

  // Preferencias de accesibilidad guardadas: se aplican de inmediato (el panel está en accesibilidad.js)
  window.cargarFuenteLegible = function () {
    if (document.getElementById("fuente-legible")) return;
    const l = document.createElement("link");
    l.id = "fuente-legible"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap";
    document.head.append(l);
  };
  try {
    const acc = JSON.parse(localStorage.getItem("accesibilidad")) || {};
    if (acc.letra) document.documentElement.dataset.letra = acc.letra;
    ["contraste", "lectura", "movimiento"].forEach(k => { if (acc[k]) document.documentElement.dataset[k] = "si"; });
    if (acc.lectura) window.cargarFuenteLegible();
  } catch (e) {}

  const VISIBLES = PAGINAS.filter(p => !p.oculta);
  const actual = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const logo = `<img src="img/logo-encabezado.png" alt="" width="44" height="44">`;

  const esActual = p => p.href === actual || (p.href === "/" && actual === "index.html");
  const contieneActual = p => (p.sub || []).some(h => esActual(h) || contieneActual(h));
  let nSub = 0;
  const lista = (paginas, atributos = "") => `<ul${atributos}>${paginas.map(p => {
    const a = `<a href="${p.href}"${esActual(p) ? ' aria-current="page"' : ""}${contieneActual(p) ? ' class="en-ruta"' : ""}>${p.texto}</a>`;
    if (!p.sub) return `<li>${a}</li>`;
    const id = "submenu-" + ++nSub;
    return `<li class="con-sub"><div class="nav-fila">${a}<button type="button" class="sub-btn" aria-expanded="false" aria-controls="${id}" aria-label="Mostrar páginas de ${p.texto}"><span aria-hidden="true">▸</span></button></div>${lista(p.sub, ` id="${id}" class="submenu"`)}</li>`;
  }).join("")}</ul>`;
  const enlaces = lista(VISIBLES);
  // En el pie van las páginas; las secciones internas (con #) y las familias quedan solo en el menú
  const DEL_PIE = VISIBLES.flatMap(p => [p, ...(p.sub || []).filter(h => h.sub)]);

  // Botón de idioma: Abre la página traducida al inglés con Google Translate (o vuelve al español)
  function idioma() {
    const traducida = location.hostname.endsWith(".translate.goog");
    const ruta = location.pathname + location.hash;
    if (traducida) return `<a class="idioma-btn" href="https://lacolmena.site${ruta}" lang="es" hreflang="es" title="Ver en español" aria-label="Ver esta página en español">ES</a>`;
    const url = `https://lacolmena-site.translate.goog${location.pathname}?_x_tr_sl=es&_x_tr_tl=en&_x_tr_hl=en${location.hash}`;
    return `<a class="idioma-btn" href="${url}" lang="en" hreflang="en" title="Read in English (automatic translation)" aria-label="Read this page in English, automatic translation by Google">EN</a>`;
  }

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="marca" href="/">${logo}<div><strong>La Colmena</strong><span>Entomología para todos</span></div></a>
      <div class="buscador-header" id="buscador"></div>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav-principal">Menú</button>
      <nav class="nav" id="nav-principal" aria-label="Principal">${enlaces}</nav>
      <button class="acc-btn" title="Accesibilidad" aria-label="Opciones de accesibilidad" aria-expanded="false" aria-controls="panel-accesibilidad"><svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 8.5c2.7.8 5.3 1.2 8 1.2s5.3-.4 8-1.2M12 9.7v4.3m0 0-3.2 7m3.2-7 3.2 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      ${idioma()}
      <button class="tema-btn" title="Cambiar tema claro/oscuro" aria-label="Cambiar tema claro u oscuro">◐</button>
    </div>
    <div class="franja"></div>`;
  document.body.prepend(header);

  // Enlace para saltar directo al contenido (teclado y lectores de pantalla)
  const main = document.querySelector("main");
  if (main) {
    if (!main.id) main.id = "contenido";
    main.tabIndex = -1;
    const saltar = document.createElement("a");
    saltar.className = "saltar"; saltar.href = "#" + main.id; saltar.textContent = "Saltar al contenido";
    document.body.prepend(saltar);
  }

  // Panel de accesibilidad
  const accJs = document.createElement("script");
  accJs.src = "js/accesibilidad.js"; accJs.defer = true;
  document.head.append(accJs);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>
        <strong style="font-family:var(--font-title);font-size:1.3rem;color:#fff7e3">La Colmena</strong>
        <p>Un recurso didáctico para aprender biología a través de los insectos, hecho en Bogotá por Nicolás Ayala Tovar: Docente, entomólogo y analista de datos.</p>
      </div>
      <div><strong style="color:#fff7e3">Secciones</strong><ul>${DEL_PIE.map(p => `<li><a href="${p.href}">${p.texto}</a></li>`).join("")}</ul></div>
      <div><strong style="color:#fff7e3">En la red</strong><ul>
        <li><a href="https://github.com/NicolasAyalaTovar" target="_blank" rel="noopener">GitHub</a></li>
        <li><a href="https://www.linkedin.com/in/nicolas-ayala-tovar-%F0%9F%90%9D-5289b5133/" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="https://www.researchgate.net/profile/Nicolas-Tovar-8" target="_blank" rel="noopener">ResearchGate</a></li>
        <li><a href="https://www.instagram.com/profesor_aronnax14/" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="mailto:nicolas.ayalat@urosario.edu.co">Correo</a></li>
      </ul></div>
      <div class="legal">
        <span>© ${new Date().getFullYear()} Nicolás Ayala Tovar. Contenido educativo de libre consulta. Las fotografías pertenecen a sus autores (<a href="terminos.html#fotografias">ver términos</a>).</span>
        <nav aria-label="Información legal"><a href="privacidad.html">Política de privacidad</a> · <a href="terminos.html">Términos y condiciones</a> · <a href="accesibilidad.html">Declaración de accesibilidad</a></nav>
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

  // Menú desplegable. En pantallas anchas los submenús salen a la izquierda al pasar el cursor;
  // en celulares se despliegan debajo con el botón ▸.
  const btn = header.querySelector(".menu-btn");
  const nav = header.querySelector(".nav");
  const lateral = matchMedia("(min-width: 900px) and (hover: hover)");
  function submenu(li, abrir) {
    li.classList.toggle("abierto", abrir);
    li.querySelector(".sub-btn").setAttribute("aria-expanded", abrir);
    const ul = li.querySelector(".submenu");
    ul.style.top = "";
    if (!abrir) li.querySelectorAll(".con-sub.abierto").forEach(h => submenu(h, false));
    else {
      [...li.parentElement.children].forEach(h => { if (h !== li && h.classList.contains("abierto")) submenu(h, false); });
      if (lateral.matches) {   // si no cabe hacia abajo, sube lo necesario
        const sobra = ul.getBoundingClientRect().bottom - innerHeight + 10;
        if (sobra > 0) ul.style.top = ul.offsetTop - sobra + "px";
      }
    }
  }
  function menu(abrir) {
    nav.classList.toggle("abierto", abrir);
    btn.setAttribute("aria-expanded", abrir);
    if (!abrir) nav.querySelectorAll(".con-sub.abierto").forEach(li => submenu(li, false));
  }
  btn.addEventListener("click", () => menu(!nav.classList.contains("abierto")));
  nav.querySelectorAll(".con-sub").forEach(li => {
    let t;
    li.addEventListener("mouseenter", () => { clearTimeout(t); if (lateral.matches) submenu(li, true); });
    li.addEventListener("mouseleave", () => { if (lateral.matches) t = setTimeout(() => submenu(li, false), 250); });
    li.querySelector(".sub-btn").addEventListener("click", ev => {
      // Con el mouse, el cursor ya lo abrió: el clic no debe cerrarlo
      submenu(li, (lateral.matches && ev.detail > 0) || !li.classList.contains("abierto"));
    });
  });
  nav.addEventListener("click", ev => { if (ev.target.closest("a")) menu(false); });
  document.addEventListener("click", ev => {
    if (nav.classList.contains("abierto") && !nav.contains(ev.target) && ev.target !== btn) menu(false);
  });
  header.addEventListener("keydown", ev => {
    if (ev.key !== "Escape" || !nav.classList.contains("abierto")) return;
    const li = ev.target.closest(".con-sub.abierto");
    if (li) { submenu(li, false); li.querySelector(".sub-btn").focus(); }
    else { menu(false); btn.focus(); }
  });

  // Si el enlace lleva a una sección que estaba oculta (un juego, una herramienta…), espera a que se muestre
  addEventListener("hashchange", () => setTimeout(() => {
    const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (destino) destino.scrollIntoView();
  }, 60));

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
