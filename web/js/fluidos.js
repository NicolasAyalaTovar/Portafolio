/* Juego bachillerato 07: Insectos y fluidos (modelos de mecánica de fluidos en los seres vivos).
   Cada reto es un pequeño simulador con un objetivo; al lograrlo se desbloquea la pregunta.
     1. Tensión superficial: El patinador de agua (Gerridae) y el número de Baudoin, Ba = peso / (2 · σ · L).
     2. Flotabilidad: El escarabajo buceador y su burbuja (principio de Arquímedes).
     3. Viscosidad: El número de Reynolds de las alas, Re = ρ · v · L / μ.
     4. Flujo en tubos: La mariposa que sorbe néctar (Hagen-Poiseuille, Q ∝ r⁴ / μ).
   Los modelos están simplificados para el aula. */
(function () {
  const raiz = document.getElementById("fluidos");
  if (!raiz) return;

  const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = (x, d = 2) => x.toLocaleString("es-CO", { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const G = 9.8;

  // Viscosidad de soluciones de sacarosa a 20 °C (mPa·s, veces la del agua) e interpolación logarítmica
  const VISC = [[0, 1.0], [10, 1.33], [20, 1.94], [30, 3.18], [40, 6.15], [50, 15.4], [60, 58.5], [70, 485]];
  function viscosidad(c) {
    for (let i = 1; i < VISC.length; i++) {
      const [c0, m0] = VISC[i - 1], [c1, m1] = VISC[i];
      if (c <= c1) return Math.exp(Math.log(m0) + (Math.log(m1) - Math.log(m0)) * (c - c0) / (c1 - c0));
    }
    return VISC[VISC.length - 1][1];
  }
  const azucarPorSegundo = c => c * (1 + 0.0043 * c) / viscosidad(c);   // concentración por volumen × caudal (∝ 1/μ)
  const MAX_AZUCAR = Math.max(...Array.from({ length: 71 }, (_, c) => azucarPorSegundo(c)));

  // Escala logarítmica para deslizadores
  const logDe = (v, min, max) => Math.round(1000 * Math.log(v / min) / Math.log(max / min));
  const deLog = (p, min, max) => min * Math.pow(max / min, p / 1000);

  const RETOS = [
    { paso: "Reto 1 · El patinador de agua", modelo: "Tensión superficial",
      texto: "Los patinadores (familia Gerridae) caminan sobre los humedales sin hundirse. Las moléculas de la superficie del agua se atraen entre sí y forman una especie de película elástica: La tensión superficial. La pata empuja esa película hacia abajo y la película empuja hacia arriba.",
      objetivo: "Haz que un patinador de al menos 10 mg se sostenga sobre el agua.",
      controles: `
        <label>Masa del insecto: <output data-o="masa"></output> mg<input type="range" data-c="masa" min="2" max="40" step="1" value="10"></label>
        <label>Largo de las patas que tocan el agua: <output data-o="patas"></output> mm<input type="range" data-c="patas" min="10" max="60" step="1" value="40"></label>
        <label class="fluido-check"><input type="checkbox" data-c="cera"> Patas cubiertas de pelos con cera, que repelen el agua</label>
        <label class="fluido-check"><input type="checkbox" data-c="jabon" checked> Agua con jabón</label>`,
      calcular(v) {
        const sigma = v.jabon ? 0.030 : 0.072;             // N/m
        const f = v.cera ? 1 : 0.01;                       // una pata mojada rompe la superficie y casi no recibe empuje
        const fuerza = 2 * sigma * (v.patas / 1000) * f;   // N
        const peso = v.masa * 1e-6 * G;                    // N
        const ba = peso / fuerza, flota = ba < 1;
        // Foto del patinador (130 × 70 unidades): Sus patas tocan la superficie en x ≈ 101 y x ≈ 211
        const hoyuelos = flota ? [101, 211, 150].map(x => `<path d="M${x - 9} 70 q9 5 18 0" class="hoyuelo"/>`).join("") : "";
        const insecto = flota
          ? `<image href="img/juegos/gerridae.png" x="85" y="2" width="130" height="70"/>`
          : `<image href="img/juegos/gerridae.png" x="85" y="58" width="130" height="70" transform="rotate(10 150 93)"/>`;
        return {
          logrado: flota && v.masa >= 10,
          dibujo: `<svg viewBox="0 0 300 120" class="fluido-svg" role="img" aria-label="${flota ? "El patinador se sostiene sobre la superficie del agua" : "El patinador rompe la superficie y se hunde"}">
              <rect x="0" y="0" width="300" height="70" class="cielo"/>
              ${insecto}
              <rect x="0" y="70" width="300" height="50" class="agua"/>${hoyuelos}
            </svg>`,
          lectura: `Peso: <strong>${num(peso * 1000, 3)} mN</strong> · Fuerza máxima de la tensión superficial: <strong>${num(fuerza * 1000, 3)} mN</strong><br>
            Número de Baudoin (peso ÷ fuerza): <strong>${num(ba)}</strong> → ${flota ? "<strong class='fluido-ok'>Menor que 1: Se sostiene</strong>" : "<strong class='fluido-mal'>Mayor que 1: Se hunde</strong>"}`
        };
      },
      pregunta: "¿Por qué el jabón y las patas mojadas hacen que el patinador se hunda?",
      opciones: ["Porque reducen la fuerza que la tensión superficial puede hacer hacia arriba", "Porque el jabón hace que el agua sea más densa", "Porque el insecto se vuelve más pesado", "Porque el jabón aumenta la viscosidad del agua"], correcta: 0,
      por: "La fuerza máxima de la tensión superficial es aproximadamente <strong>2 · σ · L</strong>: La tensión superficial (σ) por el largo de pata que toca el agua (L), por dos lados. El jabón baja σ de 0,072 a cerca de 0,03 N/m, y una pata que se moja rompe la película en vez de apoyarse en ella. Por eso los patinadores tienen las patas cubiertas de miles de pelos diminutos con cera, y por eso el jabón y los detergentes que llegan a los humedales son tan peligrosos para ellos." },

    { paso: "Reto 2 · El escarabajo buceador", modelo: "Flotabilidad",
      texto: "Los escarabajos buceadores (familia Dytiscidae) respiran el aire de una burbuja que guardan bajo sus élitros. Todo cuerpo sumergido recibe un empuje hacia arriba igual al peso del agua que desaloja: Es el principio de Arquímedes. Este escarabajo pesa 990 mg y su cuerpo ocupa 900 mm³.",
      objetivo: "Ajusta el tamaño de la burbuja hasta que el escarabajo quede en equilibrio: Que ni suba ni se hunda.",
      controles: `<label>Volumen de la burbuja de aire: <output data-o="burbuja"></output> mm³<input type="range" data-c="burbuja" min="0" max="200" step="5" value="0"></label>`,
      calcular(v) {
        const masa = 990, volumen = 900 + v.burbuja;      // 1 mm³ de agua pesa 1 mg
        const neta = (volumen - masa) * 1e-6 * G;          // N, positiva hacia arriba
        const densidad = masa / volumen;
        const equilibrio = Math.abs(volumen - masa) <= 10;
        const y = equilibrio ? 70 : neta > 0 ? 30 : 108;
        const flecha = equilibrio ? "" : neta > 0 ? `<path d="M240 ${y + 8} v-26 m-7 8 l7 -8 l7 8" class="flecha"/>` : `<path d="M240 ${y - 8} v26 m-7 -8 l7 8 l7 -8" class="flecha"/>`;
        return {
          logrado: equilibrio,
          dibujo: `<svg viewBox="0 0 300 130" class="fluido-svg" role="img" aria-label="${equilibrio ? "El escarabajo queda suspendido en el agua" : neta > 0 ? "El escarabajo sube hacia la superficie" : "El escarabajo se hunde hacia el fondo"}">
              <rect x="0" y="14" width="300" height="116" class="agua"/>
              <ellipse cx="150" cy="${y}" rx="30" ry="15" class="cuerpo"/>
              <path d="M150 ${y - 15} V${y + 15}" class="linea-elitros"/>
              ${v.burbuja ? `<ellipse cx="${178}" cy="${y + 4}" rx="${4 + v.burbuja / 25}" ry="${3 + v.burbuja / 40}" class="burbuja"/>` : ""}
              ${flecha}
            </svg>`,
          lectura: `Peso: <strong>${num(masa * 1e-6 * G * 1000, 2)} mN</strong> · Empuje del agua: <strong>${num(volumen * 1e-6 * G * 1000, 2)} mN</strong><br>
            Densidad media: <strong>${num(densidad, 3)} g/cm³</strong> (el agua tiene 1) → ${equilibrio ? "<strong class='fluido-ok'>Flotabilidad neutra: Queda suspendido</strong>" : neta > 0 ? "<strong class='fluido-mal'>Más liviano que el agua: Sube</strong>" : "<strong class='fluido-mal'>Más denso que el agua: Se hunde</strong>"}`
        };
      },
      pregunta: "Bajo el agua, el escarabajo gasta el oxígeno y la burbuja se encoge. ¿Qué le pasa?",
      opciones: ["Su densidad media aumenta y tiende a hundirse, hasta que sube a renovar el aire", "Su densidad baja y sube más rápido", "Nada: El empuje no depende del volumen", "Flota mejor porque gana peso"], correcta: 0,
      por: "El empuje es igual al peso del agua desalojada, así que depende del <strong>volumen</strong>. Con la burbuja de unos 90 mm³ el volumen total es 990 mm³ y desaloja 990 mg de agua, igual a su peso: Queda suspendido. Si la burbuja se encoge, el empuje baja y el escarabajo se hunde. En la naturaleza suelen llevar más aire del necesario, así que tienden a subir y deben nadar o sujetarse a las plantas para quedarse abajo. La burbuja también funciona como una branquia física: El oxígeno del agua pasa a ella." },

    { paso: "Reto 3 · Alas en un aire espeso", modelo: "Viscosidad y número de Reynolds",
      texto: "El número de Reynolds compara la inercia del aire con su viscosidad: Re = densidad × velocidad × tamaño ÷ viscosidad. Para un avión es enorme; para un insecto diminuto es tan pequeño que el aire se comporta como la miel para nosotros.",
      objetivo: "Cambia el tamaño y la velocidad del ala hasta que Re sea menor que 10: El mundo de los insectos diminutos.",
      controles: `
        <label>Largo del ala: <output data-o="ala"></output> mm<input type="range" data-c="ala" data-log="0.2,60" min="0" max="1000" step="1" value="${logDe(10, .2, 60)}"></label>
        <label>Velocidad del ala: <output data-o="vel"></output> m/s<input type="range" data-c="vel" data-log="0.05,10" min="0" max="1000" step="1" value="${logDe(3, .05, 10)}"></label>`,
      calcular(v) {
        const re = 1.2 * v.vel * (v.ala / 1000) / 1.8e-5;
        const x = r => 20 + 260 * Math.min(1, Math.max(0, Math.log10(r) / 5));
        const ref = [["Trips", 0.5, 0.25], ["Mosca de la fruta", 2.5, 1], ["Abeja", 10, 3], ["Libélula", 40, 4]];
        const zona = re < 10 ? "Domina la viscosidad: El aire se siente espeso" : re < 1000 ? "Zona intermedia: Viscosidad e inercia importan" : "Domina la inercia: El aire se siente ligero";
        return {
          logrado: re < 10,
          dibujo: `<svg viewBox="0 0 300 96" class="fluido-svg" role="img" aria-label="Escala del número de Reynolds; el ala está en ${num(re, 0)}">
              <rect x="20" y="40" width="52" height="16" class="zona-viscosa"/><rect x="72" y="40" width="104" height="16" class="zona-media"/><rect x="176" y="40" width="104" height="16" class="zona-inercial"/>
              ${[1, 10, 100, 1000, 10000, 100000].map(r => `<text x="${x(r)}" y="72" class="eje">${num(r, 0)}</text>`).join("")}
              ${ref.map(([n, l, s], i) => { const r = 1.2 * s * l / 1000 / 1.8e-5; return `<path d="M${x(r)} 40 v-6" class="ref"/><text x="${x(r)}" y="${i % 2 ? 22 : 30}" class="ref-txt">${n}</text>`; }).join("")}
              <path d="M${x(re)} 36 v24" class="marca"/><circle cx="${x(re)}" cy="48" r="5" class="marca-punto"/>
              <text x="150" y="90" class="eje">Número de Reynolds (escala logarítmica)</text>
            </svg>`,
          lectura: `Número de Reynolds: <strong>${num(re, re < 10 ? 1 : 0)}</strong> → ${re < 10 ? `<strong class='fluido-ok'>${zona}</strong>` : `<strong>${zona}</strong>`}`
        };
      },
      pregunta: "Los trips miden un milímetro y sus alas son una varilla con flecos, como una pluma. ¿Por qué les funcionan?",
      opciones: ["Con un Re tan bajo, el aire viscoso no pasa entre los flecos y el ala empuja casi como una membrana, pero pesa menos", "Porque los flecos les sirven para planear como los aviones", "Porque el aire pasa libremente entre los flecos y no hay rozamiento", "Porque los trips no vuelan; solo saltan"], correcta: 0,
      por: "Con Re cercano a 10 o menos, la <strong>viscosidad</strong> domina: Cada fleco arrastra una capa de aire pegada a él, y esas capas se tocan entre sí, así que el aire casi no se cuela entre los flecos. El ala con flecos empuja casi tanto como una membrana completa, pero es más liviana y más fácil de abrir y cerrar. Un ala de abeja o de libélula, con Re de miles, sí necesita una membrana: Allí manda la inercia, como en las alas de un avión." },

    { paso: "Reto 4 · La mariposa que sorbe néctar", modelo: "Flujo en tubos",
      texto: "La mariposa sorbe el néctar por un tubo largo y delgado, la probóscide. Según la ley de Hagen-Poiseuille, el caudal que pasa por un tubo es proporcional al radio a la cuarta potencia y disminuye cuando el líquido es más viscoso. Un néctar más dulce trae más azúcar en cada gota, pero también es más espeso.",
      objetivo: "Encuentra la concentración de azúcar del néctar que le entrega a la mariposa más azúcar por segundo.",
      controles: `<label>Azúcar en el néctar: <output data-o="azucar"></output> %<input type="range" data-c="azucar" min="5" max="70" step="5" value="55"></label>`,
      calcular(v) {
        const mu = viscosidad(v.azucar), rel = azucarPorSegundo(v.azucar) / MAX_AZUCAR;
        const px = c => 30 + c * 3.7, py = r => 82 - r * 64;
        const curva = Array.from({ length: 66 }, (_, i) => i + 5).map((c, i) => `${i ? "L" : "M"}${px(c).toFixed(1)} ${py(azucarPorSegundo(c) / MAX_AZUCAR).toFixed(1)}`).join(" ");
        return {
          logrado: rel >= 0.95,
          dibujo: `<svg viewBox="0 0 300 110" class="fluido-svg" role="img" aria-label="Curva de azúcar por segundo según la concentración del néctar; con ${v.azucar} % la mariposa obtiene el ${num(rel * 100, 0)} % del máximo">
              <path d="M30 82 H290 M30 82 V14" class="ejes"/>
              <path d="${curva}" class="curva"/>
              <circle cx="${px(v.azucar)}" cy="${py(rel)}" r="6" class="marca-punto"/>
              ${[10, 30, 50, 70].map(c => `<text x="${px(c)}" y="96" class="eje">${c} %</text>`).join("")}
              <text x="160" y="108" class="eje">Azúcar en el néctar</text>
              <text x="34" y="12" class="eje" style="text-anchor:start">Azúcar por segundo</text>
            </svg>`,
          lectura: `Viscosidad del néctar: <strong>${num(mu, 1)} veces</strong> la del agua · Azúcar por segundo: <strong>${num(rel * 100, 0)} %</strong> del máximo${rel >= 0.95 ? " → <strong class='fluido-ok'>¡Casi óptimo!</strong>" : ""}`
        };
      },
      pregunta: "Si el canal de la probóscide tuviera la mitad de su radio, ¿cuánto néctar pasaría por segundo?",
      opciones: ["16 veces menos", "La mitad", "4 veces menos", "Lo mismo"], correcta: 0,
      por: "El caudal es proporcional a <strong>r⁴</strong>: (1/2)⁴ = 1/16. Por eso pequeños cambios en el grosor de un tubo, sea una probóscide, un vaso sanguíneo o un vaso de una planta, cambian muchísimo el flujo. En este modelo, el néctar más conveniente tiene entre 20 y 30 % de azúcar: Más diluido trae poco azúcar, y más concentrado es tan viscoso que sube muy despacio. Las flores que visitan las mariposas suelen ofrecer néctar en ese rango." }
  ];

  let reto, aciertos, respondido, logrado;
  raiz.innerHTML = `
    <span class="etiqueta">Bachillerato · Juego 07 · Insectos y fluidos</span>
    <div class="marcador" data-marcador aria-hidden="true"></div>
    <p class="metodo-paso" data-paso></p>
    <p class="muted metodo-texto" data-texto></p>
    <p class="fluido-objetivo" data-objetivo></p>
    <div class="fluido-sim" data-sim>
      <div class="fluido-controles" data-controles></div>
      <div class="fluido-vista"><div data-dibujo></div><p class="small fluido-lectura" data-lectura aria-live="polite"></p></div>
    </div>
    <p class="pregunta metodo-pregunta" data-pregunta></p>
    <div class="opciones metodo-opciones" data-opciones></div>
    <p class="explicacion" data-explicacion aria-live="polite"></p>
    <button type="button" class="btn oscuro" data-siguiente hidden>Siguiente reto →</button>`;
  const $ = k => raiz.querySelector(`[data-${k}]`);

  function valores() {
    const v = {};
    raiz.querySelectorAll("[data-c]").forEach(el => {
      if (el.type === "checkbox") v[el.dataset.c] = el.checked;
      else if (el.dataset.log) { const [a, b] = el.dataset.log.split(",").map(Number); v[el.dataset.c] = deLog(+el.value, a, b); }
      else v[el.dataset.c] = +el.value;
    });
    return v;
  }

  function actualizar() {
    const r = RETOS[reto], v = valores(), res = r.calcular(v);
    raiz.querySelectorAll("[data-o]").forEach(o => { const x = v[o.dataset.o]; o.textContent = num(x, x < 1 ? 2 : x < 10 ? 1 : 0); });
    $("dibujo").innerHTML = res.dibujo;
    $("lectura").innerHTML = res.lectura;
    if (res.logrado && !logrado) {
      logrado = true;
      $("objetivo").innerHTML = `<strong>¡Objetivo logrado!</strong> ${r.objetivo} Ahora responde la pregunta.`;
      $("objetivo").classList.add("hecho");
      $("opciones").querySelectorAll("button").forEach(b => b.disabled = false);
    }
  }

  function mostrar() {
    const r = RETOS[reto];
    respondido = false; logrado = false;
    $("paso").textContent = `${r.paso} · ${r.modelo}`;
    $("texto").textContent = r.texto;
    $("objetivo").innerHTML = `<strong>Objetivo:</strong> ${r.objetivo}`;
    $("objetivo").classList.remove("hecho");
    $("sim").hidden = false;
    $("controles").innerHTML = r.controles;
    $("pregunta").textContent = r.pregunta;
    $("opciones").innerHTML = mezclar(r.opciones.map((o, i) => [o, i])).map(([o, i]) => `<button type="button" class="btn" data-i="${i}" disabled>${o}</button>`).join("");
    $("explicacion").textContent = ""; $("siguiente").hidden = true;
    actualizar();
  }

  function responder(i) {
    if (respondido) return;
    respondido = true;
    const r = RETOS[reto], ok = i === r.correcta;
    if (ok) aciertos++;
    $("marcador").children[reto].className = ok ? "ok" : "mal";
    $("opciones").querySelectorAll("button").forEach(b => {
      b.disabled = true;
      if (+b.dataset.i === r.correcta) b.classList.add("correcta"); else if (+b.dataset.i === i) b.classList.add("incorrecta");
    });
    $("explicacion").innerHTML = `<strong>${ok ? "¡Correcto!" : "No es así."}</strong> ${r.por}`;
    $("siguiente").hidden = false;
    $("siguiente").textContent = reto < RETOS.length - 1 ? "Siguiente reto →" : "Ver resultado";
  }

  function final() {
    $("paso").textContent = `Resolviste ${aciertos} de ${RETOS.length} retos`;
    $("texto").textContent = ""; $("objetivo").textContent = ""; $("objetivo").classList.remove("hecho");
    $("sim").hidden = true; $("opciones").innerHTML = "";
    $("pregunta").textContent = "Los insectos, maestros de la física de los fluidos";
    $("explicacion").innerHTML = `<ol class="evo-resumen">
        <li><strong>Tensión superficial:</strong> Sostiene a los insectos pequeños y livianos con patas que repelen el agua.</li>
        <li><strong>Flotabilidad:</strong> El empuje depende del volumen desalojado; una burbuja de aire cambia la densidad media.</li>
        <li><strong>Viscosidad:</strong> Para los insectos diminutos, con números de Reynolds bajos, el aire es espeso y un ala de flecos basta.</li>
        <li><strong>Flujo en tubos:</strong> El caudal depende del radio a la cuarta potencia y de la viscosidad del líquido.</li>
      </ol>
      Conoce a los protagonistas en el álbum: Los <a href="entomofauna.html#heliothrips-haemorrhoidalis">trips</a> y las <a href="entomofauna.html#vanessa-carye">mariposas</a>.`;
    $("siguiente").textContent = "Jugar de nuevo";
    window.registrarEvento?.("juego-fluidos-terminado", "Juego terminado: Insectos y fluidos");
  }

  function iniciar() {
    reto = 0; aciertos = 0;
    $("marcador").innerHTML = "<span></span>".repeat(RETOS.length);
    mostrar();
  }

  raiz.addEventListener("input", ev => { if (ev.target.closest("[data-c]") && reto < RETOS.length) actualizar(); });
  raiz.addEventListener("click", ev => {
    const op = ev.target.closest("[data-opciones] button[data-i]");
    if (op && !op.disabled) responder(+op.dataset.i);
  });
  $("siguiente").addEventListener("click", () => {
    if (reto >= RETOS.length) return iniciar();
    reto++;
    if (reto < RETOS.length) mostrar(); else final();
  });
  iniciar();
})();
