/* Conversión de texto a braille español (grado 1, signografía integral) para descargar.
   - .brf (Braille Ready Format): el formato que leen las impresoras braille. Cada celda se
     escribe con el carácter ASCII que le corresponde en la tabla «North American ASCII Braille»,
     de modo que la impresora estampa los puntos correctos. Páginas de 40 celdas × 25 líneas.
   - .txt con braille Unicode (⠁⠃⠉…): para ver en pantalla o usar con una línea braille.
   Uso: un botón con data-braille="#id-del-texto" y data-archivo="nombre".
   Nota: es una transcripción automática; conviene que la revise un transcriptor braille. */
(function () {
  const COLS = 40, FILAS = 25;

  // Puntos de cada carácter en braille español (ONCE / Comisión Braille Española)
  const P = {
    a: "1", b: "12", c: "14", d: "145", e: "15", f: "124", g: "1245", h: "125", i: "24", j: "245",
    k: "13", l: "123", m: "134", n: "1345", o: "135", p: "1234", q: "12345", r: "1235", s: "234", t: "2345",
    u: "136", v: "1236", w: "2456", x: "1346", y: "13456", z: "1356",
    "á": "12356", "é": "2346", "í": "34", "ó": "346", "ú": "23456", "ü": "1256", "ñ": "12456",
    ".": "3", ",": "2", ";": "23", ":": "25", "¿": "26", "?": "26", "¡": "235", "!": "235",
    '"': "236", "«": "236", "»": "236", "“": "236", "”": "236", "(": "126", ")": "345",
    "-": "36", "–": "36", "—": "36", "'": "3", " ": ""
  };
  const MAYUSCULA = "46", NUMERO = "3456";
  const DIGITO = { "1": "1", "2": "12", "3": "14", "4": "145", "5": "15", "6": "124", "7": "1245", "8": "125", "9": "24", "0": "245" };

  // Tabla ASCII Braille (puntos → carácter que usa el archivo .brf)
  const ASCII = {
    "": " ", "1": "A", "12": "B", "14": "C", "145": "D", "15": "E", "124": "F", "1245": "G", "125": "H", "24": "I", "245": "J",
    "13": "K", "123": "L", "134": "M", "1345": "N", "135": "O", "1234": "P", "12345": "Q", "1235": "R", "234": "S", "2345": "T",
    "136": "U", "1236": "V", "2456": "W", "1346": "X", "13456": "Y", "1356": "Z",
    "2346": "!", "5": '"', "3456": "#", "1246": "$", "146": "%", "12346": "&", "3": "'", "12356": "(", "23456": ")",
    "16": "*", "346": "+", "6": ",", "36": "-", "46": ".", "34": "/", "356": "0", "2": "1", "23": "2", "25": "3",
    "256": "4", "26": "5", "235": "6", "2356": "7", "236": "8", "35": "9", "156": ":", "56": ";", "126": "<",
    "123456": "=", "345": ">", "1456": "?", "4": "@", "246": "[", "1256": "\\", "12456": "]", "45": "^", "456": "_"
  };
  const unicode = p => String.fromCharCode(0x2800 + [...p].reduce((s, d) => s | (1 << (+d - 1)), 0));

  // Texto → lista de palabras, cada una como lista de celdas (puntos)
  function aCeldas(texto) {
    texto = texto.normalize("NFC").replace(/\s+/g, " ").trim();
    return texto.split(" ").map(palabra => {
      const celdas = []; let enNumero = false;
      for (const ch of palabra) {
        if (/[0-9]/.test(ch)) { if (!enNumero) { celdas.push(NUMERO); enNumero = true; } celdas.push(DIGITO[ch]); continue; }
        if (enNumero && (ch === "," || ch === ".")) { celdas.push(ch === "," ? "2" : "3"); continue; }   // coma decimal y punto de miles
        enNumero = false;
        const min = ch.toLowerCase();
        if (ch !== min && P[min]) celdas.push(MAYUSCULA);
        if (P[min] !== undefined) celdas.push(P[min]);
        // Otros símbolos se omiten para no estampar celdas sin sentido
      }
      return celdas;
    }).filter(p => p.length);
  }

  // Ajuste de líneas (sin partir palabras, salvo las más largas que una línea) y paginación
  function paginar(parrafos) {
    const lineas = [];
    parrafos.forEach((par, k) => {
      let linea = [];
      aCeldas(par).forEach(pal => {
        while (pal.length > COLS) { if (linea.length) { lineas.push(linea); linea = []; } lineas.push(pal.slice(0, COLS - 1).concat(["36"])); pal = pal.slice(COLS - 1); }
        const extra = linea.length ? 1 : 0;
        if (linea.length + extra + pal.length > COLS) { lineas.push(linea); linea = []; }
        if (linea.length) linea.push("");
        linea = linea.concat(pal);
      });
      if (linea.length) lineas.push(linea);
      if (k < parrafos.length - 1) lineas.push([]);   // línea en blanco entre párrafos
    });
    const paginas = [];
    for (let i = 0; i < lineas.length; i += FILAS) paginas.push(lineas.slice(i, i + FILAS));
    return paginas;
  }

  function generar(parrafos) {
    const paginas = paginar(parrafos);
    const brf = paginas.map(pg => pg.map(l => l.map(c => ASCII[c] ?? " ").join("")).join("\r\n")).join("\r\n\f");
    const txt = paginas.map(pg => pg.map(l => l.map(unicode).join("")).join("\n")).join("\n\n");
    return { brf, txt, paginas: paginas.length };
  }

  function descargar(nombre, contenido, tipo) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([contenido], { type: tipo }));
    a.download = nombre; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  // Botones de la página
  document.querySelectorAll("[data-braille]").forEach(btn => {
    const fuente = document.querySelector(btn.dataset.braille); if (!fuente) return;
    const parrafos = [...fuente.querySelectorAll("h2, h3, p, li")].map(el => el.textContent.trim()).filter(Boolean);
    const r = generar(parrafos);
    const vista = document.querySelector(btn.dataset.vista || "#braille-vista");
    if (vista) vista.textContent = r.txt.split("\n").slice(0, 8).join("\n");
    const info = document.querySelector(btn.dataset.info || "#braille-info");
    if (info) info.textContent = `${r.paginas} ${r.paginas === 1 ? "página" : "páginas"} braille de ${COLS} celdas × ${FILAS} líneas.`;
    btn.addEventListener("click", () => {
      const formato = btn.dataset.formato || "brf";
      if (formato === "txt") descargar(`${btn.dataset.archivo}.txt`, r.txt, "text/plain;charset=utf-8");
      else descargar(`${btn.dataset.archivo}.brf`, r.brf, "text/plain;charset=us-ascii");
      window.registrarEvento?.(`descarga-braille-${formato}-${btn.dataset.archivo}`, `Descarga braille (${formato}): ${btn.dataset.archivo}`);
    });
  });
  window.Braille = { generar, aCeldas };
})();
