/* Juego bachillerato 06: El laboratorio de las moscas de la fruta (genética mendeliana).
   Modelo: Drosophila melanogaster, con dos genes en cromosomas distintos (se heredan de forma independiente):
     alas:   V (normales) domina sobre v (vestigiales)   · gen vestigial, cromosoma 2
     cuerpo: E (gris)     domina sobre e (ébano)          · gen ebony, cromosoma 3
   Retos: 1.ª ley (uniformidad) · 2.ª ley (segregación, con cuadro de Punnett) ·
          cruce de prueba · 3.ª ley (transmisión independiente) · probabilidad. */
(function () {
  const raiz = document.getElementById("mendel");
  if (!raiz) return;

  const azar = () => Math.random() < .5;
  const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ordenar = (a, b) => (a === a.toUpperCase() ? a + b : b + a);   // VV, Vv, vv (el dominante primero)

  // Dibujo de una mosca: color del cuerpo y tipo de alas
  function mosca(gris, normales, etiqueta) {
    const cuerpo = gris ? "#b9a98f" : "#2b2622", franjas = gris ? "#7d6c55" : "#111";
    const alas = normales
      ? `<ellipse cx="-13" cy="-4" rx="15" ry="6" transform="rotate(-25 -13 -4)" fill="#dfe9f3" stroke="#8aa1b5" stroke-width="1" opacity=".9"/>
         <ellipse cx="13" cy="-4" rx="15" ry="6" transform="rotate(25 13 -4)" fill="#dfe9f3" stroke="#8aa1b5" stroke-width="1" opacity=".9"/>`
      : `<path d="M-4 -6 q-6 -3 -8 2 q4 2 8 0z M4 -6 q6 -3 8 2 q-4 2 -8 0z" fill="#dfe9f3" stroke="#8aa1b5" stroke-width="1"/>`;
    return `<figure class="mosca"><svg viewBox="-30 -24 60 52" role="img" aria-label="${etiqueta}">
      ${alas}
      <ellipse cx="0" cy="6" rx="7" ry="12" fill="${cuerpo}"/>
      <path d="M-6 6h12M-6 10h12M-5 14h10" stroke="${franjas}" stroke-width="1.6"/>
      <circle cx="0" cy="-9" r="5.5" fill="${cuerpo}"/>
      <circle cx="-4" cy="-11" r="2.6" fill="#c0261b"/><circle cx="4" cy="-11" r="2.6" fill="#c0261b"/>
    </svg><figcaption>${etiqueta}</figcaption></figure>`;
  }
  const fenoAlas = g => g.includes("V") ? "alas normales" : "alas vestigiales";
  const fenoCuerpo = g => g.includes("E") ? "cuerpo gris" : "cuerpo ébano";

  function barras(datos) {   // datos: [[etiqueta, n]]
    const max = Math.max(...datos.map(d => d[1]), 1), total = datos.reduce((s, d) => s + d[1], 0);
    return `<div class="metodo-barras mendel-barras">${datos.map(([e, n]) => `<div><span>${e}</span><i style="width:${n / max * 100}%"></i><b>${n}</b></div>`).join("")}</div>
      <p class="small muted">Total: ${total} moscas.</p>`;
  }

  const RETOS = [
    { paso: "Reto 1 · La primera ley", ley: "Ley de la uniformidad",
      texto: "Cruzas una mosca de raza pura con alas normales (VV) con una de raza pura con alas vestigiales (vv).",
      extra: () => `<div class="mendel-padres">${mosca(true, true, "Madre VV · alas normales")}<span class="mendel-x">×</span>${mosca(true, false, "Padre vv · alas vestigiales")}</div>`,
      pregunta: "¿Cómo serán sus crías, la primera generación (F1)?",
      opciones: ["Todas con alas normales", "Todas con alas vestigiales", "La mitad de cada tipo", "Todas con alas a medio formar"], correcta: 0,
      resultado: () => `<p class="small"><strong>Resultado del cruce:</strong></p><div class="mendel-crias">${Array.from({ length: 8 }, () => mosca(true, true, "Vv")).join("")}</div>`,
      por: "Cada cría recibe un alelo V de la madre y un alelo v del padre: Todas son <strong>Vv</strong>. Como V es <strong>dominante</strong>, todas tienen alas normales. Es la <strong>primera ley de Mendel</strong>: Al cruzar dos razas puras distintas, toda la primera generación es igual." },
    { paso: "Reto 2 · La segunda ley", ley: "Ley de la segregación", punnett: true,
      texto: "Ahora cruzas entre sí dos moscas de la F1 (Vv × Vv). Completa el cuadro de Punnett: Toca cada casilla hasta que muestre el genotipo correcto.",
      pregunta: "Después de criar 200 moscas, ¿en qué proporción aparecen las alas normales y las vestigiales?",
      opciones: ["3 normales : 1 vestigial", "1 normal : 1 vestigial", "1 VV : 2 Vv : 1 vv normales", "Todas normales"], correcta: 0,
      resultado: () => { let n = 0, v = 0; for (let i = 0; i < 200; i++) { (azar() || azar()) ? n++ : v++; } return `<p class="small"><strong>Criaste 200 moscas de la F2:</strong></p>` + barras([["Alas normales", n], ["Alas vestigiales", v]]); },
      por: "Cada padre <strong>separa sus dos alelos</strong> al formar los gametos: La mitad lleva V y la mitad v. Al unirse al azar salen 1 VV : 2 Vv : 1 vv, y como VV y Vv se ven iguales, la proporción de fenotipos es <strong>3 : 1</strong>. Es la <strong>segunda ley de Mendel</strong>. Fíjate en que tus números no dan exactamente 150 y 50: El azar hace que se acerquen, pero rara vez coinciden." },
    { paso: "Reto 3 · El cruce de prueba", ley: "Cruce de prueba",
      texto: "Tienes una mosca de alas normales, pero no sabes si es VV o Vv. La cruzas con una de alas vestigiales (vv), que solo puede dar alelos v.",
      extra: () => `<div class="mendel-padres">${mosca(true, true, "¿VV o Vv?")}<span class="mendel-x">×</span>${mosca(true, false, "vv")}</div>`,
      antes: () => { let n = 0, v = 0; for (let i = 0; i < 100; i++) azar() ? n++ : v++; return `<p class="small"><strong>Sus 100 crías:</strong></p>` + barras([["Alas normales", n], ["Alas vestigiales", v]]); },
      pregunta: "Según las crías, ¿cuál es el genotipo de la mosca misteriosa?",
      opciones: ["Vv (heterocigota)", "VV (homocigota dominante)", "vv (homocigota recesiva)"], correcta: 0,
      por: "Si fuera VV, todas las crías tendrían alas normales. Como aparecieron crías con alas vestigiales, más o menos la mitad, la mosca tenía que llevar un alelo v escondido: Es <strong>Vv</strong>. El <strong>cruce de prueba</strong> con un individuo recesivo revela los alelos que no se ven." },
    { paso: "Reto 4 · La tercera ley", ley: "Ley de la transmisión independiente", dihibrido: true,
      texto: "Ahora miras dos rasgos a la vez. Cruzas dos moscas EeVv: Cuerpo gris (E) o ébano (e), y alas normales (V) o vestigiales (v). Los dos genes están en cromosomas distintos.",
      pregunta: "En las crías, ¿qué proporción de fenotipos esperas?",
      opciones: ["9 : 3 : 3 : 1", "3 : 1", "1 : 1 : 1 : 1", "9 : 7"], correcta: 0,
      resultado: () => {
        const c = { gn: 0, gv: 0, en: 0, ev: 0 };
        for (let i = 0; i < 320; i++) { const E = azar() || azar(), V = azar() || azar(); c[(E ? "g" : "e") + (V ? "n" : "v")]++; }
        return `<p class="small"><strong>Criaste 320 moscas:</strong></p>` + barras([["Gris, alas normales", c.gn], ["Gris, alas vestigiales", c.gv], ["Ébano, alas normales", c.en], ["Ébano, alas vestigiales", c.ev]]);
      },
      por: "Cada gen se reparte en los gametos <strong>sin depender del otro</strong>: Hay cuatro tipos de gametos (EV, Ev, eV, ev) en igual proporción. Combinando 3 : 1 para el cuerpo y 3 : 1 para las alas resulta <strong>9 : 3 : 3 : 1</strong>. Es la <strong>tercera ley de Mendel</strong>. Solo se cumple si los genes están en cromosomas distintos; si están muy cerca en el mismo cromosoma, tienden a heredarse juntos." },
    { paso: "Reto 5 · Piensa como genetista", ley: "Probabilidad",
      texto: "Cruzas una mosca EeVv con una de cuerpo ébano y alas vestigiales (eevv).",
      extra: () => `<div class="mendel-padres">${mosca(true, true, "EeVv")}<span class="mendel-x">×</span>${mosca(false, false, "eevv")}</div>`,
      pregunta: "¿Qué probabilidad hay de que una cría tenga cuerpo ébano y alas vestigiales?",
      opciones: ["1/4", "1/16", "1/2", "3/4"], correcta: 0,
      por: "La madre EeVv da cuatro tipos de gametos por igual (EV, Ev, eV, ev) y el padre solo da ev. La cría es ébano y vestigial solo si recibe ev de la madre: <strong>1 de 4</strong>. También se calcula multiplicando: 1/2 de ser ee × 1/2 de ser vv = 1/4." }
  ];

  let reto, aciertos, respondido, punnettListo;
  raiz.innerHTML = `
    <span class="etiqueta">Bachillerato · Juego 06 · El laboratorio de las moscas de la fruta</span>
    <div class="marcador" data-marcador aria-hidden="true"></div>
    <p class="metodo-paso" data-paso></p>
    <p class="muted metodo-texto" data-texto></p>
    <div data-extra></div>
    <div data-punnett></div>
    <p class="pregunta metodo-pregunta" data-pregunta></p>
    <div class="opciones metodo-opciones" data-opciones></div>
    <div data-resultado aria-live="polite"></div>
    <p class="explicacion" data-explicacion aria-live="polite"></p>
    <button type="button" class="btn oscuro" data-siguiente hidden>Siguiente reto →</button>`;
  const $ = k => raiz.querySelector(`[data-${k}]`);

  // ---------- Cuadro de Punnett interactivo (reto 2) ----------
  const CICLO = ["?", "VV", "Vv", "vv"];
  function pintarPunnett() {
    const g = ["V", "v"];
    $("punnett").innerHTML = `
      <table class="punnett" aria-label="Cuadro de Punnett del cruce Vv por Vv">
        <thead><tr><th><span class="sr-only">Gametos</span></th>${g.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead>
        <tbody>${g.map((a, i) => `<tr><th scope="row">${a}</th>${g.map((b, j) => `<td><button type="button" class="punnett-celda" data-r="${ordenar(a, b)}" data-v="0" aria-label="Casilla ${a} con ${b}: sin completar">?</button></td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      <div class="acciones-tabla"><button type="button" class="btn chico" data-comprobar>Comprobar el cuadro</button></div>
      <p class="small" data-punnett-msg aria-live="polite"></p>`;
  }

  // ---------- Cuadro 4 × 4 del dihíbrido (reto 4) ----------
  function cuadroDihibrido() {
    const gam = ["EV", "Ev", "eV", "ev"];
    const geno = (a, b) => ordenar(a[0], b[0]) + ordenar(a[1], b[1]);
    const clase = g => (g.includes("E") ? "g" : "e") + (g.includes("V") ? "n" : "v");
    const nombre = { gn: "Gris · normales", gv: "Gris · vestigiales", en: "Ébano · normales", ev: "Ébano · vestigiales" };
    return `<table class="punnett punnett-4" aria-label="Cuadro de Punnett del cruce EeVv por EeVv">
      <thead><tr><th><span class="sr-only">Gametos</span></th>${gam.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead>
      <tbody>${gam.map(a => `<tr><th scope="row">${a}</th>${gam.map(b => { const g = geno(a, b), c = clase(g); return `<td class="fen-${c}"><span>${g}</span><small>${nombre[c]}</small></td>`; }).join("")}</tr>`).join("")}</tbody>
    </table>`;
  }

  function mostrar() {
    const r = RETOS[reto];
    respondido = false; punnettListo = !r.punnett;
    $("paso").textContent = `${r.paso} · ${r.ley}`;
    $("texto").textContent = r.texto;
    $("extra").innerHTML = (r.extra ? r.extra() : "") + (r.antes ? r.antes() : "") + (r.dihibrido ? `<div class="mendel-padres">${mosca(true, true, "EeVv")}<span class="mendel-x">×</span>${mosca(true, true, "EeVv")}</div>` + cuadroDihibrido() : "");
    $("punnett").innerHTML = "";
    if (r.punnett) pintarPunnett();
    $("pregunta").textContent = r.pregunta;
    $("opciones").innerHTML = mezclar(r.opciones.map((o, i) => [o, i])).map(([o, i]) => `<button type="button" class="btn" data-i="${i}"${punnettListo ? "" : " disabled"}>${o}</button>`).join("");
    $("resultado").innerHTML = ""; $("explicacion").textContent = ""; $("siguiente").hidden = true;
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
    if (r.resultado) $("resultado").innerHTML = r.resultado();
    $("explicacion").innerHTML = `<strong>${ok ? "¡Correcto!" : "No es así."}</strong> ${r.por}`;
    $("siguiente").hidden = false;
    $("siguiente").textContent = reto < RETOS.length - 1 ? "Siguiente reto →" : "Ver resultado";
  }

  function final() {
    $("paso").textContent = `Resolviste ${aciertos} de ${RETOS.length} retos`;
    ["texto", "extra", "punnett", "opciones", "resultado"].forEach(k => $(k).innerHTML = "");
    $("pregunta").textContent = "Las leyes de Mendel en una mosca";
    $("explicacion").innerHTML = `<ol class="evo-resumen">
        <li><strong>Primera ley, de la uniformidad:</strong> Al cruzar dos razas puras distintas, toda la primera generación es igual.</li>
        <li><strong>Segunda ley, de la segregación:</strong> Los dos alelos de un gen se separan al formar los gametos; en la segunda generación reaparece el rasgo recesivo en proporción 3 : 1.</li>
        <li><strong>Tercera ley, de la transmisión independiente:</strong> Genes de cromosomas distintos se heredan por separado; con dos rasgos aparece la proporción 9 : 3 : 3 : 1.</li>
      </ol>
      Gregor Mendel descubrió estas leyes con arvejas a mediados del siglo XIX. A comienzos del siglo XX, Thomas Hunt Morgan y su equipo las confirmaron con la mosca de la fruta, que se reproduce en pocos días y en un frasco. Conócela en su <a href="entomofauna.html#drosophilidae">lámina del álbum</a>.`;
    $("siguiente").textContent = "Jugar de nuevo";
    window.registrarEvento?.("juego-moscas-mendel-terminado", "Juego terminado: El laboratorio de las moscas de la fruta");
  }

  function iniciar() {
    reto = 0; aciertos = 0;
    $("marcador").innerHTML = "<span></span>".repeat(RETOS.length);
    mostrar();
  }

  raiz.addEventListener("click", ev => {
    const celda = ev.target.closest(".punnett-celda");
    if (celda && !punnettListo) {
      const v = (+celda.dataset.v + 1) % CICLO.length || 1;
      celda.dataset.v = v; celda.textContent = CICLO[v];
      celda.classList.remove("bien", "mal");
      celda.setAttribute("aria-label", celda.getAttribute("aria-label").replace(/: .*$/, ": " + CICLO[v]));
    }
    if (ev.target.closest("[data-comprobar]") && !punnettListo) {
      const celdas = [...raiz.querySelectorAll(".punnett-celda")];
      let bien = 0;
      celdas.forEach(c => { const ok = CICLO[+c.dataset.v] === c.dataset.r; c.classList.toggle("bien", ok); c.classList.toggle("mal", !ok); if (ok) bien++; });
      if (bien === celdas.length) {
        punnettListo = true;
        celdas.forEach(c => c.disabled = true);
        $("punnett-msg").innerHTML = "<strong>¡Cuadro correcto!</strong> 1 VV : 2 Vv : 1 vv. Ahora responde la pregunta.";
        $("opciones").querySelectorAll("button").forEach(b => b.disabled = false);
      } else $("punnett-msg").textContent = `Tienes ${bien} de 4 casillas bien. Recuerda: Cada casilla une el gameto de su fila con el de su columna.`;
    }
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
