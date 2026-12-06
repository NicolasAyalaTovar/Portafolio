/* Panel de accesibilidad de La Colmena.
   - Tamaño de letra (4 niveles), alto contraste, letra más legible (Atkinson Hyperlegible)
     y detener animaciones. Las preferencias se guardan en este navegador.
   - «Escuchar esta página»: lee en voz alta el contenido con la voz del navegador
     (Web Speech API), resaltando lo que va leyendo. Si hay texto seleccionado, lee solo eso.
   Las preferencias guardadas se aplican desde layout.js apenas carga la página. */
(function () {
  const raiz = document.documentElement;
  const btn = document.querySelector(".acc-btn");
  if (!btn) return;
  const CLAVE = "accesibilidad";
  const ESCALAS = ["100 %", "115 %", "130 %", "150 %"];
  const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } };
  const guardar = p => { try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) {} };
  let pref = leer();

  const panel = document.createElement("div");
  panel.className = "acc-panel";
  panel.id = "panel-accesibilidad";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Opciones de accesibilidad");
  panel.innerHTML = `
    <h2>Accesibilidad</h2>
    <div class="acc-grupo">
      <span class="acc-etq" id="acc-etq-letra">Tamaño de la letra</span>
      <div class="acc-letra" role="group" aria-labelledby="acc-etq-letra">
        <button type="button" data-letra="-1" aria-label="Letra más pequeña">A−</button>
        <output data-nivel aria-live="polite">100 %</output>
        <button type="button" data-letra="1" aria-label="Letra más grande">A+</button>
      </div>
    </div>
    <div class="acc-grupo acc-opciones">
      <button type="button" class="acc-opcion" data-opcion="contraste" aria-pressed="false"><span class="acc-check" aria-hidden="true"></span>Alto contraste</button>
      <button type="button" class="acc-opcion" data-opcion="lectura" aria-pressed="false"><span class="acc-check" aria-hidden="true"></span>Letra más legible</button>
      <button type="button" class="acc-opcion" data-opcion="movimiento" aria-pressed="false"><span class="acc-check" aria-hidden="true"></span>Detener animaciones</button>
    </div>
    <div class="acc-grupo acc-voz">
      <span class="acc-etq">Escuchar esta página</span>
      <div class="acc-voz-botones">
        <button type="button" class="btn chico" data-voz="leer">▶ Escuchar</button>
        <button type="button" class="btn chico oscuro" data-voz="pausa" disabled>⏸ Pausar</button>
        <button type="button" class="btn chico oscuro" data-voz="parar" disabled>⏹ Detener</button>
      </div>
      <label class="acc-vel">Velocidad
        <select data-velocidad><option value="0.8">Lenta</option><option value="1" selected>Normal</option><option value="1.2">Rápida</option></select>
      </label>
      <p class="acc-ayuda" data-voz-estado>Consejo: Selecciona un texto antes de tocar «Escuchar» para oír solo esa parte.</p>
    </div>
    <button type="button" class="acc-reset" data-reset>Restablecer todo</button>`;
  btn.closest(".wrap").append(panel);
  const $ = s => panel.querySelector(s);

  // ---------- Preferencias visuales ----------
  function aplicar() {
    const n = pref.letra || 0;
    if (n) raiz.dataset.letra = n; else delete raiz.dataset.letra;
    ["contraste", "lectura", "movimiento"].forEach(k => {
      if (pref[k]) raiz.dataset[k] = "si"; else delete raiz.dataset[k];
      const b = panel.querySelector(`[data-opcion="${k}"]`); if (b) b.setAttribute("aria-pressed", !!pref[k]);
    });
    if (pref.lectura) window.cargarFuenteLegible?.();
    $("[data-nivel]").textContent = ESCALAS[n];
    panel.querySelector('[data-letra="-1"]').disabled = n === 0;
    panel.querySelector('[data-letra="1"]').disabled = n === ESCALAS.length - 1;
    guardar(pref);
  }

  panel.addEventListener("click", ev => {
    const l = ev.target.closest(".acc-letra button");   // ojo: <html> también tiene data-letra
    if (l) { pref.letra = Math.max(0, Math.min(ESCALAS.length - 1, (pref.letra || 0) + +l.dataset.letra)); aplicar(); window.registrarEvento?.("accesibilidad-letra-" + pref.letra, "Accesibilidad: Letra " + ESCALAS[pref.letra]); }
    const o = ev.target.closest("[data-opcion]");
    if (o) { const k = o.dataset.opcion; pref[k] = !pref[k]; aplicar(); if (pref[k]) window.registrarEvento?.("accesibilidad-" + k, "Accesibilidad: " + o.textContent.trim()); }
    if (ev.target.closest("[data-reset]")) { pref = {}; parar(); aplicar(); }
    const v = ev.target.closest("[data-voz]")?.dataset.voz;
    if (v === "leer") empezar();
    if (v === "pausa") pausar();
    if (v === "parar") parar();
  });

  // ---------- Abrir y cerrar el panel ----------
  function abrir(si) {
    panel.hidden = !si; btn.setAttribute("aria-expanded", si);
    if (si) panel.querySelector("button").focus();
  }
  btn.addEventListener("click", ev => { ev.stopPropagation(); abrir(panel.hidden); });
  document.addEventListener("click", ev => { if (!panel.hidden && !panel.contains(ev.target) && !btn.contains(ev.target)) abrir(false); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !panel.hidden) { abrir(false); btn.focus(); } });

  // ---------- Escuchar la página (Web Speech API) ----------
  const voz = window.speechSynthesis;
  if (!voz || !window.SpeechSynthesisUtterance) {
    panel.querySelectorAll("[data-voz]").forEach(b => b.disabled = true);
    $("[data-voz-estado]").textContent = "Tu navegador no permite leer en voz alta.";
  }
  let cola = [], indice = 0, activo = false, pausado = false, marcado = null;

  function elegirVoz() {
    const voces = voz.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith("es"));
    return voces.find(v => /es[-_]co/i.test(v.lang)) || voces.find(v => /es[-_](mx|us|419)/i.test(v.lang)) || voces[0] || null;
  }
  // Fragmentos de 220 caracteres como máximo: algunos navegadores cortan los textos largos
  function trocear(t) {
    const frases = t.match(/[^.!?¿¡]+[.!?]*\s*/g) || [t], partes = []; let actual = "";
    frases.forEach(f => { if ((actual + f).length > 220 && actual) { partes.push(actual); actual = ""; } actual += f; });
    if (actual.trim()) partes.push(actual);
    return partes;
  }
  function textoDe(el) {
    const copia = el.cloneNode(true);
    copia.querySelectorAll("[aria-hidden='true'], .sr-only, script, style, svg").forEach(x => x.remove());
    return copia.textContent.replace(/\s+/g, " ").trim();
  }
  function armarCola() {
    const sel = window.getSelection && String(window.getSelection()).trim();
    if (sel) return trocear(sel).map(t => ({ t, el: null }));
    const main = document.querySelector("main"); if (!main) return [];
    const bloques = [...main.querySelectorAll("h1, h2, h3, h4, p, li, figcaption, .cifra, blockquote")]
      .filter(el => el.offsetParent !== null && !el.closest("nav, .selector-barra, .acc-panel, [hidden]") && !el.parentElement.closest("li, p"));
    return bloques.flatMap(el => { const t = textoDe(el); return t ? trocear(t).map(x => ({ t: x, el })) : []; });
  }
  function resaltar(el) {
    if (marcado) marcado.classList.remove("acc-leyendo");
    marcado = el;
    if (el) { el.classList.add("acc-leyendo"); el.scrollIntoView({ block: "center", behavior: raiz.dataset.movimiento ? "auto" : "smooth" }); }
  }
  function siguiente() {
    if (!activo) return;
    if (indice >= cola.length) return parar();
    const { t, el } = cola[indice++];
    const u = new SpeechSynthesisUtterance(t);
    const v = elegirVoz(); if (v) u.voice = v;
    u.lang = v ? v.lang : "es-CO";
    u.rate = +$("[data-velocidad]").value;
    u.onend = siguiente; u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") siguiente(); };
    if (el && el !== marcado) resaltar(el);
    voz.speak(u);
  }
  function estadoBotones() {
    panel.querySelector('[data-voz="leer"]').textContent = pausado ? "▶ Continuar" : "▶ Escuchar";
    panel.querySelector('[data-voz="pausa"]').disabled = !activo || pausado;
    panel.querySelector('[data-voz="parar"]').disabled = !activo;
  }
  function empezar() {
    if (pausado) { voz.resume(); pausado = false; estadoBotones(); return; }
    voz.cancel();
    cola = armarCola(); indice = 0;
    if (!cola.length) return;
    activo = true; pausado = false; estadoBotones();
    $("[data-voz-estado]").textContent = "Leyendo… Puedes cerrar este panel y seguir escuchando.";
    window.registrarEvento?.("accesibilidad-escuchar", "Accesibilidad: Escuchar la página");
    siguiente();
  }
  function pausar() { if (activo) { voz.pause(); pausado = true; estadoBotones(); } }
  function parar() {
    activo = false; pausado = false;
    if (voz) voz.cancel();
    resaltar(null); estadoBotones();
    $("[data-voz-estado]").textContent = "Consejo: Selecciona un texto antes de tocar «Escuchar» para oír solo esa parte.";
  }
  if (voz) { voz.onvoiceschanged = () => {}; addEventListener("pagehide", () => voz.cancel()); }

  aplicar();
})();
