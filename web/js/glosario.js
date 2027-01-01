/* =========================================================
   Glosario de morfología y diccionario de raíces griegas y latinas (clave.html)

   GLOSARIO: { t: término, r: región, d: definición, m: expresión para reconocerlo en los textos
               de la clave (opcional), a: tipo de antena para el dibujo (opcional) }
   RAICES:   [raíz, forma griega, lengua, significado, dónde aparece, términos del glosario relacionados]
   Para añadir un término basta con agregar una línea.
   ========================================================= */
window.GLOSARIO = [
  // Cuerpo
  { t: "Exoesqueleto", r: "Cuerpo", d: "Cubierta externa y rígida que sostiene y protege al insecto. Para crecer, el insecto tiene que cambiarla: Eso es la muda.", m: /mudando de piel/i },
  { t: "Esclerito", r: "Cuerpo", d: "Cada una de las placas duras que forman el exoesqueleto. Entre placa y placa hay zonas blandas que permiten el movimiento." },
  { t: "Tergo", r: "Cuerpo", d: "Parte de arriba (dorsal) de un segmento. En el tórax se llama noto." },
  { t: "Esterno", r: "Cuerpo", d: "Parte de abajo (ventral) de un segmento." },
  { t: "Pleura", r: "Cuerpo", d: "Parte lateral de un segmento, entre el tergo y el esterno." },
  { t: "Escama", r: "Cuerpo", d: "Pelo modificado en forma de lámina. Cubre las alas de las mariposas y el cuerpo de los pececillos de plata.", m: /escamas/i },
  { t: "Espiráculo", r: "Cuerpo", d: "Cada uno de los orificios por donde entra el aire, a los lados del tórax y del abdomen." },
  { t: "Tímpano", r: "Cuerpo", d: "Membrana delgada que vibra con el sonido. Según el insecto, está en el abdomen, las patas o el tórax.", m: /tímpanos?/i },
  // Cabeza
  { t: "Ojo compuesto", r: "Cabeza", d: "Ojo formado por muchas unidades llamadas omatidios, cada una con su propia faceta. Hay uno a cada lado de la cabeza.", m: /ojos (?:compuestos|enormes)/i },
  { t: "Omatidio", r: "Cabeza", d: "Cada unidad de un ojo compuesto. Su número va de unos pocos a cerca de 30 000, según el insecto." },
  { t: "Ocelo", r: "Cabeza", d: "Ojo sencillo, pequeño y brillante. Suele haber dos o tres entre los ojos compuestos." },
  { t: "Vértex", r: "Cabeza", d: "Parte más alta de la cabeza, detrás de la frente." },
  { t: "Frente", r: "Cabeza", d: "Cara anterior de la cabeza, debajo del vértex." },
  { t: "Clípeo", r: "Cabeza", d: "Placa situada entre la frente y la boca." },
  { t: "Gena", r: "Cabeza", d: "Lado de la cabeza, debajo del ojo compuesto: La «mejilla» del insecto." },
  { t: "Hipognata", r: "Cabeza", d: "Cabeza vertical, con la boca hacia abajo, como en los saltamontes." },
  { t: "Prognata", r: "Cabeza", d: "Cabeza horizontal, con la boca hacia adelante, como en los escarabajos de tierra." },
  { t: "Opistognata", r: "Cabeza", d: "Cabeza con la boca dirigida hacia atrás, entre las patas, como en las chicharritas." },
  // Antenas
  { t: "Antena", r: "Antenas", d: "Órgano sensorial par de la cabeza. Tiene tres partes: Escapo, pedicelo y flagelo.", m: /antenas?/i },
  { t: "Escapo", r: "Antenas", d: "Primer segmento de la antena, el que la une a la cabeza." },
  { t: "Pedicelo", r: "Antenas", d: "Segundo segmento de la antena. Contiene el órgano de Johnston, que detecta vibraciones y movimiento." },
  { t: "Flagelo", r: "Antenas", d: "Resto de la antena, después del pedicelo. Está dividido en artejos parecidos entre sí." },
  { t: "Filiforme", r: "Antenas", a: "filiforme", d: "Antena en forma de hilo, con artejos del mismo grosor.", m: /filiformes?/i },
  { t: "Setácea", r: "Antenas", a: "setacea", d: "Antena en forma de cerda, que se adelgaza hacia la punta.", m: /en forma de cerda/i },
  { t: "Aserrada", r: "Antenas", a: "aserrada", d: "Antena con artejos triangulares, como los dientes de una sierra." },
  { t: "Moniliforme", r: "Antenas", a: "moniliforme", d: "Antena con artejos redondos, como las cuentas de un collar." },
  { t: "Pectinada", r: "Antenas", a: "pectinada", d: "Antena con una prolongación larga en cada artejo, como un peine." },
  { t: "Plumosa", r: "Antenas", a: "plumosa", d: "Antena con pelos largos a los lados, como una pluma.", m: /plumosas/i },
  { t: "Estilada", r: "Antenas", a: "estilada", d: "Antena corta, con una punta dura en el último artejo." },
  { t: "Aristada", r: "Antenas", a: "aristada", d: "Antena corta, con un artejo grande del que sale una cerda. Es la de la mosca doméstica." },
  { t: "Lamelada", r: "Antenas", a: "lamelada", d: "Antena que termina en láminas que se abren como un abanico. Es la de los cucarrones." },
  { t: "Capitada", r: "Antenas", a: "capitada", d: "Antena que termina de golpe en una bola." },
  { t: "Clavada", r: "Antenas", a: "clavada", d: "Antena que se engruesa poco a poco hacia la punta, como una maza. Es la de las mariposas diurnas.", m: /en maza/i },
  { t: "Acodada", r: "Antenas", a: "acodada", d: "Antena con el escapo largo y el resto doblado en ángulo, como un codo. Es la de las hormigas. También se llama geniculada.", m: /antenas dobladas como un codo/i },
  // Boca
  { t: "Piezas bucales", r: "Boca", d: "Conjunto de estructuras que rodean la boca. Según la dieta, sirven para masticar, lamer, chupar o perforar.", m: /piezas bucales|boca (?:masticadora|perforadora)/i },
  { t: "Mandíbula", r: "Boca", d: "Cada una de las dos piezas duras que cortan o trituran. Se mueven hacia los lados, no de arriba abajo.", m: /mandíbulas?/i },
  { t: "Maxila", r: "Boca", d: "Cada una de las dos piezas que van detrás de las mandíbulas y ayudan a sujetar el alimento." },
  { t: "Labio", r: "Boca", d: "Pieza que cierra la boca por detrás. En las chinches forma la funda del pico.", m: /labio/i },
  { t: "Palpo", r: "Boca", d: "Apéndice pequeño de las maxilas y del labio, con el que el insecto toca y prueba el alimento." },
  { t: "Rostro", r: "Boca", d: "Pico articulado de Hemiptera. Es el labio alargado, que guarda los estiletes. También se llama rostro la prolongación de la cabeza de los gorgojos.", m: /pico(?: articulado)?/i },
  { t: "Estilete", r: "Boca", d: "Pieza bucal larga y fina, como una aguja, que perfora tejidos.", m: /estiletes?/i },
  { t: "Espiritrompa", r: "Boca", d: "Tubo para chupar néctar que se enrolla en espiral bajo la cabeza. Es propio de mariposas y polillas.", m: /espiritrompa|trompa enrollada/i },
  // Tórax
  { t: "Tórax", r: "Tórax", d: "Región del medio, entre la cabeza y el abdomen. Lleva las patas y las alas.", m: /tórax/i },
  { t: "Protórax", r: "Tórax", d: "Primer segmento del tórax. Lleva el primer par de patas y nunca lleva alas.", m: /protórax/i },
  { t: "Mesotórax", r: "Tórax", d: "Segundo segmento del tórax. Lleva el segundo par de patas y las alas delanteras.", m: /mesotórax/i },
  { t: "Metatórax", r: "Tórax", d: "Tercer segmento del tórax. Lleva el tercer par de patas y las alas traseras." },
  { t: "Pterotórax", r: "Tórax", d: "Mesotórax y metatórax unidos en un solo bloque, que contiene los músculos del vuelo." },
  { t: "Pronoto", r: "Tórax", d: "Placa que cubre el protórax por encima. En las cucarachas es un escudo que tapa casi toda la cabeza.", m: /pronoto|escudo grande/i },
  { t: "Escutelo", r: "Tórax", d: "Placa pequeña, muchas veces triangular, entre las bases de las alas. Se ve bien en las chinches.", m: /escutelo/i },
  { t: "Propodeo", r: "Tórax", d: "Primer segmento del abdomen de avispas, abejas y hormigas, que está unido al tórax.", m: /propodeo/i },
  // Patas
  { t: "Coxa", r: "Patas", d: "Primer segmento de la pata, el que la une al cuerpo." },
  { t: "Trocánter", r: "Patas", d: "Segmento pequeño entre la coxa y el fémur." },
  { t: "Fémur", r: "Patas", d: "Segmento más grueso de la pata. En los insectos que saltan contiene los músculos del salto.", m: /fémur/i },
  { t: "Tibia", r: "Patas", d: "Segmento largo y delgado que sigue al fémur. Muchas veces tiene espinas.", m: /tibia/i },
  { t: "Tarso", r: "Patas", d: "El «pie» del insecto. Puede estar dividido en hasta cinco piezas, los tarsómeros." },
  { t: "Pretarso", r: "Patas", d: "Punta de la pata, donde están las uñas.", m: /patas con garras|sola uña/i },
  { t: "Pata saltadora", r: "Patas", d: "Pata trasera larga, con el fémur grueso, como la de saltamontes y pulgas.", m: /patas traseras (?:largas(?: y gruesas)? para saltar|(?:son )?saltadoras)/i },
  { t: "Pata prensora", r: "Patas", d: "Pata delantera que se cierra para atrapar presas, como la de las mantis." },
  { t: "Pata fosorial", r: "Patas", d: "Pata ancha y fuerte para cavar, como la de los grillos topo." },
  { t: "Pata nadadora", r: "Patas", d: "Pata aplanada o con flecos de pelos que funciona como un remo, como la de los escarabajos acuáticos." },
  // Alas
  { t: "Ala membranosa", r: "Alas", d: "Ala delgada y flexible, casi siempre transparente, como la de abejas y libélulas.", m: /(?:alas )?membranos[ao]s?/i },
  { t: "Vena", r: "Alas", d: "Cada uno de los tubos que refuerzan el ala. Su dibujo, la venación, ayuda a identificar familias.", m: /venas|venación/i },
  { t: "Celda", r: "Alas", d: "Espacio del ala rodeado por venas.", m: /celda/i },
  { t: "Élitro", r: "Alas", d: "Ala delantera dura de los escarabajos. No sirve para volar: Protege las alas traseras y el abdomen.", m: /élitros?/i },
  { t: "Hemélitro", r: "Alas", d: "Ala delantera de las chinches, dura en la base y membranosa en la punta.", m: /hemélitros?/i },
  { t: "Tegmina", r: "Alas", d: "Ala delantera alargada, con textura de cuero, como la de saltamontes y cucarachas.", m: /tegminas?|como de cuero/i },
  { t: "Halterio", r: "Alas", d: "Ala trasera reducida a un bastoncillo que vibra y da equilibrio en el vuelo. También se llama balancín. Es propio de moscas y zancudos.", m: /halterios?|balancines/i },
  { t: "Hámulo", r: "Alas", d: "Cada uno de los ganchitos que unen las alas traseras a las delanteras en abejas y avispas.", m: /hamuli/i },
  { t: "Pterostigma", r: "Alas", d: "Mancha gruesa y oscura cerca de la punta del ala, muy visible en las libélulas.", m: /pterostigma/i },
  // Abdomen
  { t: "Abdomen", r: "Abdomen", d: "Última región del cuerpo. Tiene hasta 11 segmentos, aunque se suelen ver menos, y contiene los órganos de la digestión y la reproducción.", m: /abdomen/i },
  { t: "Cerco", r: "Abdomen", d: "Cada uno de los dos apéndices al final del abdomen. En las tijeretas son pinzas.", m: /cercos?|pinzas al final del abdomen|filamentos/i },
  { t: "Ovipositor", r: "Abdomen", d: "Órgano con el que la hembra pone los huevos. En algunas esperanzas tiene forma de sable.", m: /ovipositor/i },
  { t: "Aguijón", r: "Abdomen", d: "Ovipositor transformado para inyectar veneno. Por eso solo lo tienen las hembras de abejas, avispas y algunas hormigas.", m: /aguijón/i },
  { t: "Pecíolo", r: "Abdomen", d: "Cintura estrecha entre el tórax y el abdomen de avispas y hormigas.", m: /pecíolo|cintura (?:muy )?estrecha/i },
  // Desarrollo
  { t: "Metamorfosis completa", r: "Desarrollo", d: "Pasa por huevo, larva, pupa y adulto. El insecto se llama holometábolo.", m: /metamorfosis completa/i },
  { t: "Metamorfosis incompleta", r: "Desarrollo", d: "Pasa por huevo, ninfa y adulto, sin pupa. El insecto se llama hemimetábolo.", m: /metamorfosis incompleta/i },
  { t: "Ametábolo", r: "Desarrollo", d: "Insecto sin metamorfosis: La cría se parece al adulto y solo crece, como los pececillos de plata.", m: /no tienen metamorfosis/i },
  { t: "Larva", r: "Desarrollo", d: "Etapa joven de la metamorfosis completa. Es muy distinta del adulto: Una oruga, por ejemplo.", m: /larvas?/i },
  { t: "Ninfa", r: "Desarrollo", d: "Etapa joven de la metamorfosis incompleta. Se parece al adulto, pero sin alas completas. Las de las libélulas viven en el agua y son muy distintas.", m: /ninfas/i },
  { t: "Pupa", r: "Desarrollo", d: "Etapa en la que la larva se transforma en adulto. No se alimenta.", m: /pupa/i },
  { t: "Ooteca", r: "Desarrollo", d: "Cápsula que protege un grupo de huevos, como la de las cucarachas.", m: /ooteca/i }
];

window.RAICES = [
  ["a-, an-", "ἀ-", "Griego", "sin, que no tiene", "Siphon<em>a</em>ptera, Phthir<em>a</em>ptera, <em>a</em>metábolo", ["Ametábolo"]],
  ["antenna", "", "Latín", "vara que sostiene la vela de un barco", "antena", ["Antena"]],
  ["blatta", "", "Latín", "cucaracha", "Blattodea", []],
  ["clypeus", "", "Latín", "escudo", "clípeo", ["Clípeo"]],
  ["derma", "δέρμα", "Griego", "piel, cuero", "Dermaptera", []],
  ["di-", "δι-", "Griego", "dos", "Diptera", ["Halterio"]],
  ["elytron", "ἔλυτρον", "Griego", "cubierta, funda", "élitro, hemélitro", ["Élitro", "Hemélitro"]],
  ["entomon", "ἔντομον", "Griego", "insecto; literalmente «cortado en partes», por su cuerpo segmentado", "Zygentoma, entomología", []],
  ["flagellum", "", "Latín", "látigo pequeño", "flagelo", ["Flagelo"]],
  ["gnathos", "γνάθος", "Griego", "mandíbula", "hipognata, prognata, opistognata", ["Hipognata", "Prognata", "Opistognata"]],
  ["halter", "ἁλτήρ", "Griego", "pesa que usaban los atletas para saltar", "halterio", ["Halterio"]],
  ["hamulus", "", "Latín", "gancho pequeño", "hámulo", ["Hámulo"]],
  ["hemi-", "ἡμι-", "Griego", "mitad", "Hemiptera, hemélitro, hemimetábolo", ["Hemélitro", "Metamorfosis incompleta"]],
  ["hexa-", "ἕξ", "Griego", "seis", "hexápodo", []],
  ["holos", "ὅλος", "Griego", "entero, completo", "holometábolo", ["Metamorfosis completa"]],
  ["hymen", "ὑμήν", "Griego", "membrana", "Hymenoptera", ["Ala membranosa"]],
  ["insectum", "", "Latín", "«cortado en partes»; traducción latina de <em>entomon</em>", "insecto", []],
  ["kerkos", "κέρκος", "Griego", "cola", "cerco", ["Cerco"]],
  ["koleos", "κολεός", "Griego", "estuche, vaina", "Coleoptera", ["Élitro"]],
  ["larva", "", "Latín", "fantasma, máscara: Esconde la forma del adulto", "larva", ["Larva"]],
  ["lepis", "λεπίς", "Griego", "escama", "Lepidoptera", ["Escama"]],
  ["logos", "λόγος", "Griego", "estudio, tratado", "entomología", []],
  ["metabole", "μεταβολή", "Griego", "cambio", "ametábolo, hemimetábolo, holometábolo", ["Ametábolo", "Metamorfosis incompleta", "Metamorfosis completa"]],
  ["neuron", "νεῦρον", "Griego", "nervio; aquí, las venas de las alas", "Neuroptera", ["Vena"]],
  ["nymphe", "νύμφη", "Griego", "novia, mujer joven", "ninfa", ["Ninfa"]],
  ["odous, odontos", "ὀδούς", "Griego", "diente, por sus fuertes mandíbulas", "Odonata", ["Mandíbula"]],
  ["orthos", "ὀρθός", "Griego", "recto", "Orthoptera", ["Tegmina"]],
  ["phtheir", "φθείρ", "Griego", "piojo", "Phthiraptera", []],
  ["pous, podos", "πούς", "Griego", "pie", "hexápodo", []],
  ["pteron", "πτερόν", "Griego", "ala", "casi todos los órdenes (-ptera), pterotórax, pterostigma", ["Pterotórax", "Pterostigma"]],
  ["pupa", "", "Latín", "muñeca", "pupa", ["Pupa"]],
  ["rostrum", "", "Latín", "pico, hocico", "rostro", ["Rostro"]],
  ["scutellum", "", "Latín", "escudo pequeño", "escutelo", ["Escutelo"]],
  ["siphon", "σίφων", "Griego", "tubo, por su boca para chupar", "Siphonaptera", []],
  ["spiraculum", "", "Latín", "respiradero", "espiráculo", ["Espiráculo"]],
  ["stigma", "στίγμα", "Griego", "marca, mancha", "pterostigma", ["Pterostigma"]],
  ["tarsos", "ταρσός", "Griego", "planta del pie", "tarso", ["Tarso"]],
  ["tegmen", "", "Latín", "cubierta", "tegmina", ["Tegmina"]],
  ["thorax", "θώραξ", "Griego", "coraza, pecho", "tórax, protórax", ["Tórax", "Protórax"]],
  ["thysanos", "θύσανος", "Griego", "fleco", "Thysanoptera", []],
  ["zygon", "ζυγόν", "Griego", "yugo, unión", "Zygentoma", []]
];

(function () {
  const llano = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const busca = t => GLOSARIO.find(g => g.t === t);

  /* Términos del glosario que aparecen en un texto, en orden de aparición y sin repetir */
  window.terminosEn = texto => GLOSARIO.filter(g => g.m && g.m.test(texto))
    .sort((a, b) => texto.search(a.m) - texto.search(b.m));

  /* Convierte en botón la primera aparición de cada término. Respeta las etiquetas HTML del texto. */
  window.enlazarTerminos = function (html) {
    const halla = [];
    GLOSARIO.filter(g => g.m).forEach(g => {
      const re = new RegExp(g.m.source, "gi"); let x;
      while ((x = re.exec(html))) {
        const i = x.index, f = i + x[0].length, antes = html[i - 1] || " ", despues = html[f] || " ";
        const dentro = html.lastIndexOf("<", i) > html.lastIndexOf(">", i);
        if (dentro || /[\p{L}]/u.test(antes) || /[\p{L}]/u.test(despues)) continue;
        halla.push({ i, f, t: g.t }); break;
      }
    });
    // si dos términos se enciman, queda el más largo
    halla.sort((a, b) => (b.f - b.i) - (a.f - a.i));
    const libres = []; halla.forEach(h => { if (!libres.some(l => h.i < l.f && l.i < h.f)) libres.push(h); });
    return libres.sort((a, b) => b.i - a.i).reduce((s, h) =>
      `${s.slice(0, h.i)}<button type="button" class="termino" data-termino="${h.t}">${s.slice(h.i, h.f)}</button>${s.slice(h.f)}`, html);
  };
  window.definicion = t => { const g = busca(t); return g ? `${g.a ? dibujoAntena(g.a) : ""}<p><strong>${g.t}.</strong> ${g.d}</p>` : ""; };

  // ---------- Dibujos de los tipos de antena ----------
  function dibujoAntena(tipo) {
    const n = 9, x = i => 30 + i * 9.5, art = (i, rx, ry) => `<ellipse cx="${x(i)}" cy="20" rx="${rx}" ry="${ry}"/>`;
    const serie = f => Array.from({ length: n }, (_, i) => f(i)).join("");
    const base = `<ellipse cx="9" cy="20" rx="8" ry="5"/><circle cx="21" cy="20" r="3.4"/>`;
    const hilo = `<path d="M22 20H${x(n - 1)}" class="t"/>`;
    const D = {
      filiforme: () => base + serie(i => art(i, 4.3, 2.6)),
      setacea: () => base + serie(i => art(i, 4.4, 3.6 - i * .36)),
      aserrada: () => base + serie(i => `<path d="M${x(i) - 5} 23V18L${x(i) + 5} 12V23Z"/>`),
      moniliforme: () => base + serie(i => art(i, 4.2, 4.2)),
      pectinada: () => base + hilo + serie(i => `<path d="M${x(i)} 20L${x(i) + 5} 5" class="t g"/>`),
      plumosa: () => base + hilo + serie(i => `<path d="M${x(i) + 6} 7L${x(i)} 20L${x(i) + 6} 33" class="t"/>`),
      estilada: () => base + `<ellipse cx="36" cy="20" rx="11" ry="7"/><path d="M47 20L66 20" class="t g"/>`,
      aristada: () => base + `<ellipse cx="40" cy="24" rx="17" ry="8"/><path d="M38 17Q52 4 78 5M50 9L52 3M58 7L60 1M67 5L70 0" class="t"/>`,
      lamelada: () => base + [0, 1, 2, 3, 4].map(i => art(i, 4.3, 2.6)).join("") + `<g><ellipse cx="88" cy="12" rx="14" ry="3.4" transform="rotate(-32 76 18)"/><ellipse cx="89" cy="19" rx="14" ry="3.4" transform="rotate(-6 76 18)"/><ellipse cx="88" cy="26" rx="14" ry="3.4" transform="rotate(22 76 20)"/></g>`,
      capitada: () => base + serie(i => i < n - 2 ? art(i, 4.3, 1.9) : i === n - 2 ? `<circle cx="${x(i) + 2}" cy="20" r="7.5"/>` : ""),
      clavada: () => base + serie(i => art(i, 4.6, 1.8 + Math.max(0, i - 3) * .95)),
      acodada: () => `<path d="M6 34L44 9" class="t gg"/>` + Array.from({ length: 8 }, (_, i) => `<circle cx="${51 + i * 7}" cy="${13 + i * 2.4}" r="3.5"/>`).join("")
    };
    return `<svg class="dibujo-antena" viewBox="0 0 120 40" aria-hidden="true">${D[tipo]()}</svg>`;
  }

  // ---------- Sección de la página ----------
  const raiz = document.getElementById("palabras");
  if (!raiz) return;
  const REGIONES = [...new Set(GLOSARIO.map(g => g.r))];
  const $ = s => raiz.querySelector(s);
  let region = "";

  // Esquema: [término, x e y del punto, x e y del rótulo, alineación]
  const PARTES = [
    ["Antena", 150, 32, 92, 24, "end"], ["Mandíbula", 210, 54, 210, 28, "middle"], ["Ojo compuesto", 236, 78, 284, 52, "start"], ["Ocelo", 210, 72, 284, 78, "start"],
    ["Pronoto", 200, 122, 92, 92, "end"], ["Coxa", 180, 176, 92, 128, "end"], ["Fémur", 132, 196, 74, 164, "end"], ["Tibia", 92, 240, 56, 210, "end"], ["Tarso", 86, 296, 60, 318, "end"],
    ["Vena", 330, 128, 372, 92, "start"], ["Celda", 348, 158, 418, 166, "start"], ["Ala membranosa", 318, 240, 318, 300, "middle"],
    ["Tergo", 214, 262, 290, 340, "start"], ["Abdomen", 222, 336, 290, 372, "start"], ["Cerco", 224, 397, 284, 408, "start"]
  ];
  const pata = (d, e) => `<path d="${d}" class="pata"/>${e}`;
  const esquema = `<svg viewBox="-20 0 500 420" role="group" aria-label="Esquema de un insecto visto desde arriba. Cada rótulo abre su definición">
    <g class="ala"><path d="M238 150C290 92 400 92 448 128C440 168 330 190 240 176Z"/><path d="M238 182C300 186 390 206 404 238C380 282 280 268 236 204Z"/></g>
    <g class="venas"><path d="M240 156C300 118 390 110 446 128M240 164C310 142 380 136 440 142M240 172C310 166 370 160 420 156M318 128L322 166M372 116L378 158M238 190C300 204 360 220 402 238M238 196C290 222 330 246 372 262M316 210L306 246"/></g>
    <path d="M196 62C186 40 168 30 138 34M224 62C234 40 252 30 282 34" class="antena"/>
    <g class="patas"><path d="M186 132L140 112L104 132L92 150M234 132L270 112"/><path d="M182 168L128 198L88 238L84 300"/><path d="M184 192L140 262L128 330L112 372"/></g>
    <path d="M202 56L196 46M218 56L224 46" class="patas fina"/>
    <path d="M202 386L192 410M218 386L230 410" class="patas fina"/>
    <ellipse cx="210" cy="294" rx="38" ry="96" class="cuerpo"/><path d="M181 234H239M175 260H245M172 288H248M174 316H246M180 344H240M192 370H228" class="lineas"/>
    <rect x="176" y="146" width="68" height="62" rx="18" class="cuerpo"/><path d="M178 178H242" class="lineas"/>
    <rect x="170" y="100" width="80" height="48" rx="20" class="cuerpo fuerte"/>
    <ellipse cx="210" cy="78" rx="34" ry="24" class="cuerpo"/><ellipse cx="182" cy="76" rx="9" ry="13" class="ojo"/><ellipse cx="238" cy="76" rx="9" ry="13" class="ojo"/><g class="ojo"><circle cx="204" cy="70" r="2.5"/><circle cx="216" cy="70" r="2.5"/><circle cx="210" cy="76" r="2.5"/></g>
    ${PARTES.map(([t, x, y, tx, ty, al]) => `<g class="parte" role="button" tabindex="0" data-ver="${t}" aria-label="${t}">
      <path d="M${x} ${y}L${tx} ${al === "middle" ? ty + (ty < y ? 5 : -13) : ty - 4}"/><circle cx="${x}" cy="${y}" r="4"/>
      <text x="${tx + (al === "end" ? -5 : al === "start" ? 5 : 0)}" y="${ty}" text-anchor="${al}">${t}</text></g>`).join("")}
  </svg>`;

  raiz.innerHTML = `
    <div class="pestanas" role="tablist" aria-label="Glosario y diccionario">
      <button type="button" class="pestana" role="tab" id="tab-glosario" aria-controls="glosario" aria-selected="true">Glosario de morfología</button>
      <button type="button" class="pestana" role="tab" id="tab-raices" aria-controls="titulo-diccionario" aria-selected="false" tabindex="-1">Raíces griegas y latinas</button>
    </div>
    <div class="glosario-buscar">
      <label for="glosario-texto" class="sr-only">Buscar una palabra</label>
      <input type="search" id="glosario-texto" placeholder="Busca una palabra: Élitro, pico, ala…" autocomplete="off">
      <p class="small muted" role="status" data-cuenta></p>
    </div>
    <div id="glosario" role="tabpanel" aria-labelledby="tab-glosario" class="glosario">
      <figure class="glosario-esquema">${esquema}<figcaption class="small muted">Toca un rótulo para ver su definición. Por claridad, las alas se dibujan solo a la derecha y las patas a la izquierda.</figcaption></figure>
      <div class="glosario-lado">
        <div class="glosario-filtros" role="group" aria-label="Filtrar por región del cuerpo">
          ${["", ...REGIONES].map(r => `<button type="button" data-region="${r}" aria-pressed="${!r}">${r || "Todas"}</button>`).join("")}
        </div>
        <dl class="glosario-lista" data-lista tabindex="0" aria-label="Términos"></dl>
      </div>
    </div>
    <div id="titulo-diccionario" role="tabpanel" aria-labelledby="tab-raices" hidden>
      <p class="muted">Casi todos los órdenes terminan en <em>-ptera</em>, «alas»: Sus nombres describen cómo son las alas de cada grupo. Conocer estas raíces ayuda a recordarlos, y también explica muchas palabras del glosario.</p>
      <div class="tabla-wrap"><table class="diccionario tabla-texto">
        <thead><tr><th>Raíz</th><th>Lengua</th><th>Significado</th><th>Aparece en</th><th>En el glosario</th></tr></thead><tbody data-raices></tbody>
      </table></div>
    </div>`;
  const texto = $("#glosario-texto"), tabs = [...raiz.querySelectorAll("[role=tab]")];
  const enRaices = () => tabs[1].getAttribute("aria-selected") === "true";

  function pintar() {
    const q = llano(texto.value.trim());
    const G = GLOSARIO.filter(g => (!region || g.r === region) && (!q || llano(g.t + " " + g.d).includes(q)))
      .sort((a, b) => q ? llano(b.t).startsWith(q) - llano(a.t).startsWith(q) : 0);
    $("[data-lista]").innerHTML = G.map(g => {
      const r = RAICES.filter(x => x[5].includes(g.t));
      return `<div data-id="${g.t}"><dt>${g.t} <span class="small">${g.r}</span></dt><dd>${g.a ? dibujoAntena(g.a) : ""}<span>${g.d}${r.length ? ` <span class="muted small">Del ${r.map(x => `${x[2].toLowerCase()} <em>${x[0]}</em>`).join(" y ")}.</span>` : ""}</span></dd></div>`;
    }).join("") || `<div><dd>No encontré esa palabra. Prueba con otra o quita el filtro.</dd></div>`;
    const R = RAICES.filter(r => !q || llano(r.slice(0, 5).join(" ") + " " + r[5].join(" ")).includes(q));
    $("[data-raices]").innerHTML = R.map(r => `<tr><td><strong>${r[0]}</strong>${r[1] ? ` <span class="griego" lang="grc">${r[1]}</span>` : ""}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td>
      <td>${r[5].map(t => `<button type="button" class="termino" data-ver="${t}">${t}</button>`).join(", ") || "—"}</td></tr>`).join("") || `<tr><td colspan="5">No encontré esa raíz.</td></tr>`;
    $("[data-cuenta]").textContent = enRaices() ? `${R.length} ${R.length === 1 ? "raíz" : "raíces"}` : `${G.length} ${G.length === 1 ? "término" : "términos"}`;
    raiz.querySelectorAll("[data-region]").forEach(b => b.setAttribute("aria-pressed", b.dataset.region === region));
  }
  function pestana(i, enfocar) {
    tabs.forEach((b, j) => { b.setAttribute("aria-selected", i === j); b.tabIndex = i === j ? 0 : -1; document.getElementById(b.getAttribute("aria-controls")).hidden = i !== j; });
    if (enfocar) tabs[i].focus(); pintar();
  }
  /* Muestra un término en la lista, resaltado */
  function ver(t) {
    region = ""; texto.value = ""; pestana(0);
    const d = [...raiz.querySelectorAll("[data-id]")].find(x => x.dataset.id === t), L = $("[data-lista]"); if (!d) return;
    d.classList.add("resaltado"); L.scrollTop = d.offsetTop - L.offsetTop - 12;
    if (innerWidth < 900) d.scrollIntoView({ block: "center" });
  }
  window.verTermino = t => { ver(t); raiz.scrollIntoView(); };

  tabs.forEach((b, i) => b.addEventListener("click", () => pestana(i)));
  raiz.addEventListener("keydown", ev => {
    if (ev.target.matches("[role=tab]") && /^Arrow(Left|Right)$/.test(ev.key)) { ev.preventDefault(); pestana(enRaices() ? 0 : 1, true); }
    if (ev.target.matches("g[data-ver]") && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); ver(ev.target.dataset.ver); }
  });
  raiz.addEventListener("click", ev => {
    const v = ev.target.closest("[data-ver]"), f = ev.target.closest("[data-region]");
    if (v) ver(v.dataset.ver);
    if (f) { region = f.dataset.region; pintar(); $("[data-lista]").scrollTop = 0; }
  });
  texto.addEventListener("input", pintar);
  const desdeHash = () => {
    const i = location.hash === "#titulo-diccionario" ? 1 : location.hash === "#glosario" ? 0 : -1;
    if (i >= 0) { pestana(i); raiz.closest("section").scrollIntoView(); }
  };
  pintar(); desdeHash(); addEventListener("hashchange", desdeHash);
})();
