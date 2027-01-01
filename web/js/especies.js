/* =========================================================
   ENTOMOFAUNA BOGOTANA — fichas tipo álbum
   Para añadir una especie: deja su foto en img/ y copia un bloque { ... }.
   El número de la ficha se asigna según la posición en el arreglo.
   ========================================================= */

/* Leyenda: códigos que se usan en cada ficha */
window.LEYENDA = {
  ordenes: {
    Hymenoptera:  { emoji: "🐝", comun: "abejas, avispas y hormigas" },
    Lepidoptera:  { emoji: "🦋", comun: "mariposas y polillas" },
    Coleoptera:   { emoji: "🪲", comun: "escarabajos" },
    Orthoptera:   { emoji: "🦗", comun: "saltamontes y grillos" },
    Hemiptera:    { emoji: "🐛", icono: "img/emojis/Hemiptera.png", comun: "chinches, pulgones, chicharritas y escamas" },
    Thysanoptera: { emoji: "🐛", icono: "img/emojis/Thysanoptera.png", comun: "trips" },
    Neuroptera:   { emoji: "🐛", icono: "img/emojis/Neuroptera.png", comun: "crisopas" },
    Diptera:      { emoji: "🪰", comun: "moscas y zancudos" },
    Odonata:      { emoji: "🐛", icono: "img/emojis/Odonata.png", comun: "libélulas y caballitos del diablo" },
    Siphonaptera: { emoji: "🐛", icono: "img/emojis/Siphonaptera.png", comun: "pulgas" },
    Phthiraptera: { emoji: "🐛", icono: "img/emojis/Phthiraptera.png", comun: "piojos" },
    Blattodea:    { emoji: "🪳", icono: "img/emojis/Blattodea.png", comun: "cucarachas y termitas" },
    Dermaptera:   { emoji: "🐛", icono: "img/emojis/Dermaptera.png", comun: "tijeretas" },
    Zygentoma:    { emoji: "🐛", icono: "img/emojis/Zygentoma.png", comun: "pececillos de plata" }
  },
  habitats: {
    parques:   { emoji: "🌳", nombre: "Parques y jardines" },
    humedales: { emoji: "💧", nombre: "Humedales" },
    cerros:    { emoji: "⛰️", nombre: "Cerros orientales" },
    cultivos:  { emoji: "🌾", nombre: "Cultivos y potreros" },
    viviendas: { emoji: "🏠", nombre: "Viviendas" }
  },
  dietas: {
    herbivoro:   { emoji: "🌿", nombre: "Herbívoro", desc: "se alimenta de plantas, néctar o polen" },
    depredador:  { emoji: "🎯", nombre: "Depredador", desc: "caza otros animales" },
    parasito:    { emoji: "🩸", nombre: "Parásito", desc: "vive a costa de otro animal, por ejemplo chupando su sangre" },
    detritivoro: { emoji: "🍂", nombre: "Detritívoro", desc: "come materia orgánica en descomposición" },
    omnivoro:    { emoji: "🍽️", nombre: "Omnívoro", desc: "come plantas y animales" }
  },
  /* Estado de conservación: estimación didáctica (la mayoría de insectos no tiene evaluación oficial de la UICN) */
  conservacion: {
    LC: { color: "#1f7a3a", nombre: "Preocupación menor", desc: "común o con poblaciones estables" },
    VU: { color: "#b35a00", nombre: "Vulnerable", desc: "sus poblaciones están disminuyendo" },
    EN: { color: "#d62828", nombre: "En peligro", desc: "en riesgo alto de desaparecer" },
    DD: { color: "#6b6b6b", nombre: "Datos insuficientes", desc: "no hay suficiente información para evaluarla" }
  },
  desarrollo: {
    holo:  { simbolo: "Ho", nombre: "Holometábolo", desc: "metamorfosis completa: Huevo, larva, pupa y adulto" },
    hemi:  { simbolo: "He", nombre: "Hemimetábolo", desc: "metamorfosis incompleta: Huevo, ninfa y adulto" },
    ameta: { simbolo: "Am", nombre: "Ametábolo", desc: "sin metamorfosis: Las crías son adultos en miniatura" }
  }
};

/* Símbolo de un orden: su ícono propio (img/emojis/Orden.png) si existe; si no, el emoji.
   Para añadir un ícono: guarda un PNG cuadrado con fondo transparente y escribe icono: "img/emojis/Orden.png". */
/* Página de cada familia (la usan el álbum y el insecto del mes) */
window.PAGINAS_FAMILIA = { Apidae: "apidae.html", Formicidae: "hormigas-de-bogota.html", Tenthredinidae: "avispas-sierra-de-bogota.html",
  Vespidae: "avispas-papeleras-de-bogota.html", Pompilidae: "avispas-caza-aranas-de-bogota.html", Blattidae: "cucarachas-de-bogota.html",
  Pieridae: "mariposas-blancas-y-amarillas-de-bogota.html", Papilionidae: "mariposa-cola-de-golondrina-de-bogota.html", Nymphalidae: "ninfalidos-de-bogota.html",
  Lycaenidae: "mariposas-azulitas-de-bogota.html", Erebidae: "mariposa-bruja-de-bogota.html", Geometridae: "polillas-medidoras-de-bogota.html",
  Scarabaeidae: "cucarrones-y-chizas-de-bogota.html", Curculionidae: "gorgojos-de-bogota.html", Chrysomelidae: "escarabajos-de-las-hojas-de-bogota.html", Coccinellidae: "mariquitas-de-bogota.html", Melyridae: "escarabajo-de-las-flores-de-bogota.html", Cerambycidae: "escarabajos-longicornios-de-bogota.html", Carabidae: "escarabajos-de-tierra-de-bogota.html", Staphylinidae: "estafilinidos-de-bogota.html", Histeridae: "escarabajos-payaso-de-bogota.html", Nitidulidae: "escarabajos-de-la-savia-de-bogota.html", Tenebrionidae: "escarabajos-oscuros-de-bogota.html",
  Acrididae: "saltamontes-de-bogota.html", Tettigoniidae: "esperanzas-de-bogota.html", Thripidae: "trips-de-bogota.html", Chrysopidae: "crisopas-de-bogota.html", Aeshnidae: "libelulas-de-bogota.html", Coenagrionidae: "caballitos-del-diablo-de-bogota.html",
  Aphididae: "pulgones-de-bogota.html", Cicadellidae: "chicharritas-de-bogota.html", Cercopidae: "salivazos-de-bogota.html", Membracidae: "membracidos-de-bogota.html", Coccidae: "escamas-de-bogota.html", Tingidae: "chinches-de-encaje-de-bogota.html", Miridae: "chinches-miridas-de-bogota.html", Coreidae: "chinches-patonas-de-bogota.html", Pulicidae: "pulgas-de-bogota.html", Pediculidae: "piojos-de-bogota.html",
  Muscidae: "mosca-domestica-de-bogota.html", Psychodidae: "moscas-de-la-humedad-de-bogota.html", Culicidae: "zancudos-de-bogota.html", Syrphidae: "moscas-de-las-flores-de-bogota.html", Bibionidae: "moscas-de-marzo-de-bogota.html", Anisopodidae: "moscas-de-las-ventanas-de-bogota.html", Cecidomyiidae: "mosquitas-de-las-agallas-de-bogota.html", Dolichopodidae: "moscas-de-patas-largas-de-bogota.html", Chloropidae: "moscas-de-los-pastos-de-bogota.html", Drosophilidae: "moscas-de-la-fruta-de-bogota.html", Sepsidae: "moscas-hormiga-de-bogota.html", Calliphoridae: "moscardones-de-bogota.html", Forficulidae: "tijeretas-de-bogota.html", Lepismatidae: "pececillos-de-plata-de-bogota.html" };

window.simboloOrden = function (o) {
  const d = window.LEYENDA.ordenes[o] || {};
  return d.icono ? `<img class="emoji-img" src="${encodeURI(d.icono)}" alt="" decoding="async">` : (d.emoji || "🐛");
};

/* Campos: nombre, cientifico, familia, orden, foto, habitats[], dieta[], dietaNota (opcional),
   desarrollo (holo | hemi | ameta), conservacion (LC | VU | EN | DD), descripcion */
window.ESPECIES = [
  // ---------- Hymenoptera ----------
  { nombre: "Abejorro común", cientifico: "Bombus atratus", familia: "Apidae", orden: "Hymenoptera",
    foto: "img/Bombus atratus.jpeg", habitats: ["parques", "humedales", "cerros", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Abejorro nativo, grande y peludo, uno de los polinizadores más importantes de Bogotá. Hace vibrar sus músculos de vuelo para calentarse y volar en las mañanas frías de la sabana." },
  { nombre: "Abejorro rojizo de montaña", cientifico: "Bombus rubicundus", familia: "Apidae", orden: "Hymenoptera",
    foto: "img/Bombus rubicundus.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "VU",
    descripcion: "Abejorro andino de bosques altoandinos y páramos; su nombre hace referencia a los tonos rojizos de su pelaje. Poliniza plantas nativas de los cerros orientales de Bogotá." },
  { nombre: "Abeja melífera", cientifico: "Apis mellifera", familia: "Apidae", orden: "Hymenoptera",
    foto: "img/Apis melifera.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Abeja introducida que vive en colonias con reina, obreras y zánganos. Produce miel, polen, propóleo y cera, y es clave para la polinización de cultivos." },
  { nombre: "Avispa sierra del sauce", cientifico: "Euura respondens", familia: "Tenthredinidae", orden: "Hymenoptera",
    foto: "img/Euura respondens.jpg", habitats: ["humedales", "parques"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Sus larvas, parecidas a orugas, se comen las hojas de los sauces.",
    descripcion: "Pariente de las abejas y avispas, pero sin aguijón. La hembra usa su ovipositor en forma de sierra para poner los huevos dentro de las hojas del sauce." },
  { nombre: "Hormiga cabezona", cientifico: "Pheidole sp.", familia: "Formicidae", orden: "Hymenoptera",
    foto: "img/Pheidole sp.jpg", habitats: ["parques", "cerros", "viviendas"], dieta: ["omnivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Hormiga pequeña con dos tipos de obreras: Unas menores que buscan comida y unas soldado de cabeza enorme que trituran semillas y defienden el nido. Es de las primeras en llegar a un cebo." },
  { nombre: "Hormiga de los andenes", cientifico: "Linepithema sp.", familia: "Formicidae", orden: "Hymenoptera",
    foto: "img/Linepithema sp.jpg", habitats: ["parques", "viviendas"], dieta: ["omnivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Le encantan los dulces, incluida la mielecilla que producen pulgones y escamas.",
    descripcion: "Hormiga café, delgada y rápida, que forma filas largas por muros y andenes. Cuando se aplasta suelta un olor parecido al de la mantequilla rancia." },
  { nombre: "Hormiga diminuta amarilla", cientifico: "Brachymyrmex sp.", familia: "Formicidae", orden: "Hymenoptera",
    foto: "img/Brachymyrmex sp.jpg", habitats: ["parques", "viviendas"], dieta: ["omnivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Una de las hormigas más pequeñas de la ciudad, de apenas dos milímetros. Anida en el suelo, bajo piedras y en grietas, y entra a las casas buscando migas dulces." },

  { nombre: "Avispa papelera", cientifico: "Vespidae", familia: "Vespidae", orden: "Hymenoptera",
    foto: "img/Vespidae.jpg", habitats: ["parques", "cerros", "viviendas"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Los adultos toman néctar; a sus larvas las alimentan con orugas y otros insectos que cazan.",
    descripcion: "Avispas sociales, como Polistes y Mischocyttarus, que construyen nidos de papel con fibras de madera masticadas. Son grandes controladoras de orugas en jardines y cultivos, y solo pican si alguien amenaza su nido." },
  { nombre: "Avispa caza arañas", cientifico: "Pompilidae", familia: "Pompilidae", orden: "Hymenoptera",
    foto: "img/Pompilidae.jpg", habitats: ["parques", "cerros"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Los adultos toman néctar; las larvas se comen la araña que les dejó su madre.",
    descripcion: "Avispas solitarias de patas largas que caminan rápido agitando las alas y las antenas. La hembra caza una araña, la paraliza con su aguijón y la entierra en un nido con un huevo encima." },

  // ---------- Lepidoptera ----------
  { nombre: "Mariposa blanca de la col", cientifico: "Leptophobia aripa", familia: "Pieridae", orden: "Lepidoptera",
    foto: "img/Leptophobia aripa.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Una de las mariposas más comunes de Bogotá. Sus orugas se alimentan de coles, brócoli y otras crucíferas de las huertas urbanas." },
  { nombre: "Mariposa ajedrezada de montaña", cientifico: "Catasticta semiramis", familia: "Pieridae", orden: "Lepidoptera",
    foto: "img/Catasticta semiramis.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Mariposa de alas oscuras con manchas claras que vuela en los bosques altoandinos de los cerros. Sus orugas comen muérdagos, plantas que crecen sobre las ramas de los árboles." },
  { nombre: "Blanca andina", cientifico: "Tatochila xanthodice", familia: "Pieridae", orden: "Lepidoptera",
    foto: "img/Tatochila xanthodice.jpg", habitats: ["cerros", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariposa blanca de alta montaña con las venas de las alas marcadas en oscuro. Vuela en zonas abiertas, páramos y potreros alrededor de Bogotá." },
  { nombre: "Mariposa amarilla andina", cientifico: "Colias dimera", familia: "Pieridae", orden: "Lepidoptera",
    foto: "img/Colias dimera.jpeg", habitats: ["cerros", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariposa amarillo-anaranjada de vuelo bajo, típica de potreros y pastizales andinos. Se asolea con las alas cerradas para calentarse antes de volar." },
  { nombre: "Amarillita enana", cientifico: "Nathalis plauta", familia: "Pieridae", orden: "Lepidoptera",
    foto: "img/Nathalis plauta.jpg", habitats: ["cerros", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Pequeña mariposa amarilla con manchas negras, de las más diminutas de su familia en los Andes. Frecuente en zonas abiertas y bordes de camino de la sabana de Bogotá." },
  { nombre: "Cola de golondrina negra", cientifico: "Papilio polyxenes americus", familia: "Papilionidae", orden: "Lepidoptera",
    foto: "img/Papilio polyxenes americus.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Gran mariposa negra con bandas amarillas y “colas” en las alas traseras. Sus orugas comen cilantro, perejil, hinojo y zanahoria, por eso aparece en huertas y jardines." },
  { nombre: "Dama pintada andina", cientifico: "Vanessa carye", familia: "Nymphalidae", orden: "Lepidoptera",
    foto: "img/Vanessa carye.jpeg", habitats: ["parques", "cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariposa anaranjada con manchas negras y blancas, de vuelo rápido. Sus orugas se alimentan de malvas y otras plantas comunes en parques y lotes de Bogotá." },
  { nombre: "Mariposa de la curuba", cientifico: "Dione glycera", familia: "Nymphalidae", orden: "Lepidoptera",
    foto: "img/Dione grycera.jpg", habitats: ["parques", "cultivos", "cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariposa anaranjada con manchas plateadas en el reverso de las alas. Sus orugas se alimentan de pasifloras como la curuba y la granadilla." },
  { nombre: "Satírida de montaña", cientifico: "Lymanopoda samius", familia: "Nymphalidae", orden: "Lepidoptera",
    foto: "img/Lymanopoda samius.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Mariposa de tonos oscuros que vuela en los bosques altoandinos de los cerros orientales. Sus orugas se alimentan de gramíneas como el chusque." },
  { nombre: "Satírida naranja andina", cientifico: "Lasiophila circe", familia: "Nymphalidae", orden: "Lepidoptera",
    foto: "img/Lasiophilia cierce.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Mariposa de colores pardos y anaranjados de los bosques nublados andinos. Es típica de los senderos de los cerros orientales de Bogotá." },
  { nombre: "Satírida café de páramo", cientifico: "Pedaliodes sp.", familia: "Nymphalidae", orden: "Lepidoptera",
    foto: "img/Pedaliodes sp.jpeg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Mariposa café de vuelo bajo, frecuente en los bordes de bosque y en el páramo. Sus orugas se alimentan del chusque, un bambú andino." },
  { nombre: "Azulita bogotana", cientifico: "Hemiargus hanno bogotana", familia: "Lycaenidae", orden: "Lepidoptera",
    foto: "img/Hemiargus hanno bogotana.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Pequeña mariposa de alas azuladas que vuela cerca del suelo en prados y jardines. Sus orugas se alimentan de flores de leguminosas como el trébol." },
  { nombre: "Mariposa bruja negra", cientifico: "Ascalapha odorata", familia: "Erebidae", orden: "Lepidoptera",
    foto: "img/Ascalapha odorata.jpg", habitats: ["viviendas", "parques"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Gran polilla nocturna de alas oscuras que a veces entra a las casas. Rodeada de mitos, es inofensiva: Sus orugas comen hojas de leguminosas." },
  { nombre: "Polilla diurna andina", cientifico: "Drymoea veliterna", familia: "Geometridae", orden: "Lepidoptera",
    foto: "img/Drymoea veliterna.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "DD",
    descripcion: "Polilla de colores vistosos que vuela de día en los bosques y páramos andinos. Sus orugas son “medidoras”: Avanzan arqueando el cuerpo como si midieran el camino." },

  // ---------- Coleoptera ----------
  { nombre: "Cucarrón de mayo", cientifico: "Ancognatha scarabaeoides", familia: "Scarabaeidae", orden: "Coleoptera",
    foto: "img/Ancognatha scarabaeoides.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajo que aparece en masa con las lluvias y es atraído por las luces de la ciudad. Sus larvas viven bajo el suelo alimentándose de raíces." },
  { nombre: "Chiza", cientifico: "Clavipalpus ursinus", familia: "Scarabaeidae", orden: "Coleoptera",
    foto: "img/Clavipalpus ursinus.jpg", habitats: ["cultivos", "parques"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Su larva blanca en forma de “C” se alimenta de raíces de pastos y cultivos de la sabana. Es, a la vez, alimento de aves y pequeños mamíferos." },
  { nombre: "Gorgojo", cientifico: "Compsus sp.", familia: "Curculionidae", orden: "Coleoptera",
    foto: "img/Compsus sp.jpg", habitats: ["cultivos", "cerros"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajo de hocico alargado y cuerpo cubierto de escamas. Los adultos comen hojas y las larvas se alimentan de raíces en el suelo." },
  { nombre: "Escarabajos de las hojas", cientifico: "Chrysomelidae", familia: "Chrysomelidae", orden: "Coleoptera",
    foto: "img/Chrysomelidae.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Una de las familias de escarabajos más diversas, muchas veces de colores metálicos o brillantes. Adultos y larvas comen hojas, por eso se ven agujeros en las plantas donde viven." },
  { nombre: "Mariquita roja", cientifico: "Cycloneda sanguinea", familia: "Coccinellidae", orden: "Coleoptera",
    foto: "img/Cycloneda sanguinea.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariquita nativa, roja y sin puntos. Larvas y adultos devoran pulgones: Es una aliada natural de jardines y huertas." },
  { nombre: "Mariquita grande andina", cientifico: "Neda norrisi", familia: "Coccinellidae", orden: "Coleoptera",
    foto: "img/Neda norrisi.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Una de las mariquitas más grandes de la sabana de Bogotá. Nativa de los Andes, controla pulgones en jardines, parques y huertas." },
  { nombre: "Mariquita arlequín", cientifico: "Harmonia axyridis", familia: "Coccinellidae", orden: "Coleoptera",
    foto: "img/Harmonia axyridis.jpg", habitats: ["parques", "cultivos", "viviendas"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mariquita asiática introducida en Colombia, de colores y puntos muy variables. Es una especie invasora que compite con las mariquitas nativas." },
  { nombre: "Mariquita comedora de hojas", cientifico: "Epilachna flavofasciata", familia: "Coccinellidae", orden: "Coleoptera",
    foto: "img/Epilachna flavofasciata.jpg", habitats: ["cultivos", "parques"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Una mariquita diferente: En lugar de cazar pulgones, raspa y come hojas. Tiene el cuerpo cubierto de pelitos finos, a diferencia de las mariquitas brillantes que cazan." },
  { nombre: "Escarabajo de las flores", cientifico: "Astylus aulicus", familia: "Melyridae", orden: "Coleoptera",
    foto: "img/Astylus aulicus.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "VU",
    dietaNota: "Los adultos comen polen; las larvas viven en el suelo.",
    descripcion: "Escarabajo alargado y de colores vivos que se ve dentro de las flores comiendo polen. Al pasar de flor en flor ayuda a polinizarlas." },
  { nombre: "Escarabajo longicornio", cientifico: "Deretrachys juvencus", familia: "Cerambycidae", orden: "Coleoptera",
    foto: "img/Deretrachys juvencus.jpg", habitats: ["cerros", "parques"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "EN",
    dietaNota: "Sus larvas hacen túneles dentro de la madera.",
    descripcion: "Escarabajo de antenas muy largas, a veces más que su cuerpo. Sus larvas viven dentro de troncos y ramas, y ayudan a convertir la madera muerta en suelo." },

  { nombre: "Escarabajo de tierra", cientifico: "Carabidae", familia: "Carabidae", orden: "Coleoptera",
    foto: "img/Carabidae.jpeg", habitats: ["parques", "cerros", "cultivos"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajos corredores, casi siempre oscuros y brillantes, que cazan de noche entre la hojarasca y bajo las piedras. Comen babosas, larvas y otros insectos, por eso son aliados de las huertas." },
  { nombre: "Estafilínidos", cientifico: "Staphylinidae", familia: "Staphylinidae", orden: "Coleoptera",
    foto: "img/Staphylinidae.jpg", habitats: ["parques", "humedales", "cultivos"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajos de élitros tan cortos que dejan el abdomen al descubierto; cuando se sienten amenazados lo levantan como un escorpión. Con más de 60 000 especies descritas, es una de las familias más diversas del reino animal." },
  { nombre: "Escarabajo payaso", cientifico: "Histeridae", familia: "Histeridae", orden: "Coleoptera",
    foto: "img/Histeridae.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajos pequeños, negros, muy brillantes y compactos, con élitros cortos que dejan ver la punta del abdomen. Viven en estiércol, carroña y madera en descomposición, donde cazan larvas de moscas." },
  { nombre: "Escarabajo de la savia", cientifico: "Nitidulidae", familia: "Nitidulidae", orden: "Coleoptera",
    foto: "img/Nitidulidae.jpg", habitats: ["parques", "cultivos", "viviendas"], dieta: ["herbivoro", "detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajos diminutos que se alimentan de frutas maduras, savia fermentada, flores y hongos. Algunas especies se vuelven plaga de las frutas y los granos almacenados." },
  { nombre: "Escarabajo oscuro", cientifico: "Tenebrionidae", familia: "Tenebrionidae", orden: "Coleoptera",
    foto: "img/Tenebrionidae.jpg", habitats: ["parques", "cultivos", "viviendas"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Escarabajos negros y lentos que comen materia vegetal en descomposición. Su larva más famosa es el gusano de la harina (Tenebrio molitor), que se cría como alimento para aves y reptiles." },

  // ---------- Orthoptera ----------
  { nombre: "Saltamontes bogotano", cientifico: "Bogotacris sp.", familia: "Acrididae", orden: "Orthoptera",
    foto: "img/Bogotacris sp.jpg", habitats: ["cerros", "cultivos"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Saltamontes de alta montaña cuyo nombre honra a Bogotá. Vive en pastizales y matorrales de los alrededores de la ciudad." },
  { nombre: "Saltamontes de antenas rojas", cientifico: "Agesander ruficornis", familia: "Acrididae", orden: "Orthoptera",
    foto: "img/Agesander ruficornis.jpg", habitats: ["cerros"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Saltamontes de colores llamativos con antenas rojas, como indica su nombre (ruficornis). Habita en la vegetación de los bosques andinos." },
  { nombre: "Esperanzas", cientifico: "Tettigoniidae", familia: "Tettigoniidae", orden: "Orthoptera",
    foto: "img/Tettigoniidae.jpg", habitats: ["parques", "cerros"], dieta: ["herbivoro", "omnivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Parientes de los grillos con antenas larguísimas. Muchas son verdes y parecen hojas para camuflarse. Los machos cantan de noche frotando sus alas." },

  // ---------- Hemiptera ----------
  { nombre: "Pulgones", cientifico: "Aphididae", familia: "Aphididae", orden: "Hemiptera",
    foto: "img/Aphididae.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    dietaNota: "Chupan la savia de las plantas y expulsan melaza, un líquido dulce que atrae hormigas.",
    descripcion: "Pequeños insectos de cuerpo blando que forman colonias en tallos y hojas. Muchas hembras tienen crías sin necesidad de machos (partenogénesis), por eso se multiplican tan rápido." },
  { nombre: "Chicharritas", cientifico: "Cicadellidae", familia: "Cicadellidae", orden: "Hemiptera",
    foto: "img/Cicadellidae.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Insectos pequeños y alargados que saltan con gran agilidad cuando se les toca. Chupan la savia de pastos, arbustos y cultivos." },
  { nombre: "Salivazos", cientifico: "Cercopidae", familia: "Cercopidae", orden: "Hemiptera",
    foto: "img/Cercopidae.jpg", habitats: ["parques", "cultivos", "cerros"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "VU",
    dietaNota: "Chupan la savia que sube por los tallos (xilema).",
    descripcion: "Las ninfas viven escondidas dentro de una espuma blanca que fabrican con su propio líquido, como saliva en los tallos. Los adultos, de colores vivos, saltan como pequeñas ranas." },
  { nombre: "Membrácido anaranjado", cientifico: "Heranice sp.", familia: "Membracidae", orden: "Hemiptera",
    foto: "img/Heranice sp.jpg", habitats: ["parques", "cerros"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "DD",
    descripcion: "Membrácido de alas anaranjadas con venas oscuras. Los membrácidos se alimentan de savia y son famosos por las formas sorprendentes de su pronoto." },
  { nombre: "Espinita amarilla", cientifico: "Aconophora elongatiformis", familia: "Membracidae", orden: "Hemiptera",
    foto: "img/Aconophora elongatiformis.jpeg", habitats: ["parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "También llamada “periquito”, tiene el pronoto prolongado en forma de espina. Vive en grupos sobre árboles del arbolado urbano, como el flor amarillo, de cuya savia se alimenta." },
  { nombre: "Escama de cera", cientifico: "Ceroplastes mosquerai", familia: "Coccidae", orden: "Hemiptera",
    foto: "img/Ceroplastes mosquerai.jpg", habitats: ["parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Las hembras viven fijas en ramas y hojas, protegidas por una gruesa capa de cera. Chupan la savia de los árboles urbanos y pueden debilitarlos cuando sus poblaciones crecen." },
  { nombre: "Chinche de encaje", cientifico: "Corythucha sp.", familia: "Tingidae", orden: "Hemiptera",
    foto: "img/Corythucha sp.jpg", habitats: ["parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Diminuta chinche con alas y pronoto transparentes que parecen un encaje. Vive en el envés de las hojas de los árboles, que se ven decoloradas por su alimentación." },
  { nombre: "Chinche del aguacate", cientifico: "Monalonion velezangeli", familia: "Miridae", orden: "Hemiptera",
    foto: "img/Monalonion velezangeli.jpg", habitats: ["cultivos", "parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Chinche de cuerpo delgado y colores llamativos. Se alimenta de brotes y frutos de plantas como el aguacate, y también ataca árboles urbanos como el falso pimiento." },
  { nombre: "Chinche patona", cientifico: "Pachylis sp.", familia: "Coreidae", orden: "Hemiptera",
    foto: "img/Pachylis sp.jpg", habitats: ["cerros", "parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "EN",
    descripcion: "Chinche grande y negra con líneas amarillas y rojas que advierten a sus depredadores que sabe mal. Chupa la savia de tallos y frutos, y suele verse sobre leguminosas." },

  // ---------- Thysanoptera ----------
  { nombre: "Trips de los invernaderos", cientifico: "Heliothrips haemorrhoidalis", familia: "Thripidae", orden: "Thysanoptera",
    foto: "img/Heliothrips haemorrhoidalis.jpg", habitats: ["cultivos", "parques"], dieta: ["herbivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Insecto de apenas 1 a 2 mm con alas en forma de pluma. Raspa las hojas y chupa su contenido, dejándolas plateadas; es común en invernaderos y jardines." },

  // ---------- Neuroptera ----------
  { nombre: "Crisopa", cientifico: "Chrysoperla sp.", familia: "Chrysopidae", orden: "Neuroptera",
    foto: "img/Chrysoperla sp.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador", "herbivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Las larvas, llamadas “leones de los pulgones”, devoran pulgones; los adultos comen néctar, polen y melaza.",
    descripcion: "Insecto verde de alas transparentes y ojos dorados. Pone sus huevos sobre finos tallitos para protegerlos, y es muy usado en control biológico." },

  // ---------- Odonata ----------
  { nombre: "Libélula de los humedales", cientifico: "Rhionaeschna marchali", familia: "Aeshnidae", orden: "Odonata",
    foto: "img/Rhionaeschna marchali.jpg", habitats: ["humedales"], dieta: ["depredador"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Gran libélula cazadora de los humedales bogotanos. Sus ninfas viven bajo el agua y necesitan agua limpia: Son bioindicadores de la salud del humedal." },
  { nombre: "Caballito del diablo andino", cientifico: "Mesamphiagrion laterale", familia: "Coenagrionidae", orden: "Odonata",
    foto: "img/Mesamphiagrion laterale.jpg", habitats: ["humedales"], dieta: ["depredador"], desarrollo: "hemi", conservacion: "VU",
    descripcion: "Pequeño odonato de cuerpo delgado que pliega las alas sobre el abdomen al posarse. Abunda en la vegetación de las orillas de los humedales de Bogotá." },

  // ---------- Diptera ----------
  { nombre: "Mosca doméstica", cientifico: "Musca domestica", familia: "Muscidae", orden: "Diptera",
    foto: "img/Musca domestica.jpg", habitats: ["viviendas", "cultivos"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Sus larvas se desarrollan en materia orgánica en descomposición.",
    descripcion: "La mosca más conocida, presente donde hay personas. Ayuda a descomponer residuos orgánicos, pero también puede transportar microorganismos." },
  { nombre: "Mosca de la humedad", cientifico: "Psychodidae", familia: "Psychodidae", orden: "Diptera",
    foto: "img/Psychodidae.jpg", habitats: ["viviendas"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Sus larvas viven en desagües y lugares húmedos, comiendo materia orgánica.",
    descripcion: "Pequeña mosca peluda con alas en forma de corazón que se ve en baños y cocinas. Es inofensiva e indica que hay humedad o desagües con residuos." },
  { nombre: "Zancudo común", cientifico: "Culex sp.", familia: "Culicidae", orden: "Diptera",
    foto: "img/Culex sp.jpg", habitats: ["humedales", "viviendas"], dieta: ["parasito"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Solo las hembras pican: Necesitan sangre para producir sus huevos. Los machos toman néctar.",
    descripcion: "El zancudo de las noches bogotanas. Sus larvas viven en aguas quietas, desde charcos hasta canales y humedales." },
  { nombre: "Mosca de las flores", cientifico: "Syrphus sp.", familia: "Syrphidae", orden: "Diptera",
    foto: "img/Syrphus sp.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador", "herbivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Las larvas cazan pulgones; los adultos se alimentan de néctar y polen.",
    descripcion: "Mosca con rayas amarillas y negras que imita a una avispa, pero no pica. Se queda suspendida en el aire frente a las flores." },
  { nombre: "Mosca de las flores rayada", cientifico: "Allograpta sp.", familia: "Syrphidae", orden: "Diptera",
    foto: "img/Allograpta sp.jpg", habitats: ["parques", "cultivos"], dieta: ["depredador", "herbivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Las larvas cazan pulgones; los adultos se alimentan de néctar y polen.",
    descripcion: "Pequeño sírfido de abdomen alargado con bandas amarillas. Poliniza flores de jardín y sus larvas controlan plagas de forma natural." },
  { nombre: "Sírfido avispa", cientifico: "Mimocalla giganteus", familia: "Syrphidae", orden: "Diptera",
    foto: "img/Mimocalla giganteus.jpeg", habitats: ["parques", "cerros"], dieta: ["depredador", "herbivoro"], desarrollo: "holo", conservacion: "DD",
    dietaNota: "Las larvas cazan pequeños insectos; los adultos se alimentan de néctar y polen.",
    descripcion: "Mosca de las flores de abdomen largo y cintura estrecha, con manchas oscuras en las alas: Imita a una avispa para que sus depredadores la eviten." },
  { nombre: "Sírfido oscuro", cientifico: "Platycheirus sp.", familia: "Syrphidae", orden: "Diptera",
    foto: "img/Platycheirus sp.jpg", habitats: ["parques", "humedales"], dieta: ["depredador", "herbivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Las larvas cazan pulgones; los adultos se alimentan de néctar y polen.",
    descripcion: "Mosca de las flores de colores oscuros, frecuente en pastos y flores pequeñas. Un polinizador discreto de los ecosistemas andinos." },
  { nombre: "Sírfido de humedal", cientifico: "Lejops sp.", familia: "Syrphidae", orden: "Diptera",
    foto: "img/Lejops ps.jpg", habitats: ["humedales"], dieta: ["detritivoro", "herbivoro"], desarrollo: "holo", conservacion: "DD",
    dietaNota: "Las larvas viven en el agua comiendo materia orgánica; los adultos visitan flores.",
    descripcion: "Mosca de las flores asociada a la vegetación acuática de los humedales. Sus larvas acuáticas respiran por un tubo, como un esnórquel." },

  { nombre: "Mosca de marzo", cientifico: "Bibionidae", familia: "Bibionidae", orden: "Diptera",
    foto: "img/Bibionidae.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro", "detritivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Las larvas viven en el suelo y comen raíces y materia orgánica; los adultos visitan flores.",
    descripcion: "Moscas negras, peludas y de vuelo torpe que aparecen en grandes números en ciertas épocas del año. Los machos tienen ojos enormes que les cubren casi toda la cabeza." },
  { nombre: "Mosca de las ventanas", cientifico: "Sylvicola sp.", familia: "Anisopodidae", orden: "Diptera",
    foto: "img/Sylvicola sp.jpg", habitats: ["viviendas", "parques"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mosquita de alas manchadas que suele posarse en ventanas y paredes. Sus larvas se crían en materia orgánica húmeda en descomposición, como el compost, las frutas podridas o los desagües." },
  { nombre: "Mosquitas de las agallas", cientifico: "Cecidomyiidae", familia: "Cecidomyiidae", orden: "Diptera",
    foto: "img/Cecidomyiidae.jpg", habitats: ["parques", "cultivos"], dieta: ["herbivoro", "depredador"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Muchas larvas viven dentro de las plantas; otras, como las de Aphidoletes, comen pulgones.",
    descripcion: "Mosquitas diminutas y frágiles, de patas y antenas largas. Las larvas de muchas especies hacen que la planta forme agallas: Abultamientos donde viven protegidas mientras comen." },
  { nombre: "Mosca de patas largas", cientifico: "Dolichopodidae", familia: "Dolichopodidae", orden: "Diptera",
    foto: "img/Dolichopodidae.jpg", habitats: ["parques", "humedales"], dieta: ["depredador"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Moscas pequeñas de color verde metálico y patas largas que cazan insectos diminutos sobre las hojas. Los machos cortejan a las hembras con danzas en las que agitan las patas y las alas." },
  { nombre: "Mosca de los pastos", cientifico: "Chloropidae", familia: "Chloropidae", orden: "Diptera",
    foto: "img/Chloropidae.jpeg", habitats: ["parques", "cultivos"], dieta: ["herbivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Moscas muy pequeñas, a menudo amarillas con negro y de ojos rojizos. Las larvas de muchas especies se desarrollan dentro de los tallos de pastos y cereales." },
  { nombre: "Mosca de la fruta", cientifico: "Drosophilidae", familia: "Drosophilidae", orden: "Diptera",
    foto: "img/Drosophilidae.jpg", habitats: ["viviendas", "parques"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Come las levaduras que crecen en la fruta que se fermenta.",
    descripcion: "Mosquita de ojos rojos que aparece junto a las frutas maduras. Drosophila melanogaster es uno de los organismos más estudiados de la ciencia: Con ella se descubrió cómo se heredan los genes." },
  { nombre: "Mosca hormiga", cientifico: "Sepsidae", familia: "Sepsidae", orden: "Diptera",
    foto: "img/Sepsidae.jpg", habitats: ["parques", "cultivos"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Moscas negras y brillantes con aspecto de hormiga que agitan las alas mientras caminan. Sus larvas se desarrollan en el estiércol y ayudan a descomponerlo." },
  { nombre: "Moscardón azul", cientifico: "Calliphora vicina", familia: "Calliphoridae", orden: "Diptera",
    foto: "img/Calliphora vicina.jpg", habitats: ["viviendas", "parques"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mosca grande de abdomen azul metálico que zumba fuerte al volar. Pone sus huevos en animales muertos, y por eso la entomología forense la usa para calcular desde hace cuánto murió un animal o una persona." },
  { nombre: "Mosca verde", cientifico: "Lucilia sericata", familia: "Calliphoridae", orden: "Diptera",
    foto: "img/Lucilia sericata.jpg", habitats: ["parques", "viviendas"], dieta: ["detritivoro"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Mosca de color verde metálico que se cría en la carroña. Sus larvas, criadas en laboratorio, se usan en medicina para limpiar heridas que no sanan, porque solo comen el tejido muerto." },

  // ---------- Siphonaptera ----------
  { nombre: "Pulga del perro", cientifico: "Ctenocephalides canis", familia: "Pulicidae", orden: "Siphonaptera",
    foto: "img/Ctenocephalides canis.jpg", habitats: ["viviendas"], dieta: ["parasito"], desarrollo: "holo", conservacion: "LC",
    descripcion: "Insecto sin alas, aplanado de lado y gran saltador. Los adultos se alimentan de la sangre de perros y otros mamíferos." },
  { nombre: "Pulga humana", cientifico: "Pulex irritans", familia: "Pulicidae", orden: "Siphonaptera",
    foto: "img/Pulex irritans.webp", habitats: ["viviendas"], dieta: ["parasito"], desarrollo: "holo", conservacion: "LC",
    dietaNota: "Los adultos chupan sangre; las larvas comen restos orgánicos en grietas y alfombras.",
    descripcion: "Pulga que pica a personas y a muchos otros mamíferos. Puede saltar unas cien veces la longitud de su cuerpo." },

  // ---------- Phthiraptera ----------
  { nombre: "Piojo humano", cientifico: "Pediculus humanus", familia: "Pediculidae", orden: "Phthiraptera",
    foto: "img/Pediculus humanus.jpeg", habitats: ["viviendas"], dieta: ["parasito"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Insecto sin alas que pasa toda su vida sobre las personas. Pega sus huevos, las liendres, al cabello. No salta ni vuela: Se contagia por contacto directo." },

  // ---------- Blattodea ----------
  { nombre: "Cucaracha americana", cientifico: "Periplaneta americana", familia: "Blattidae", orden: "Blattodea",
    foto: "img/Periplaneta americana.jpg", habitats: ["viviendas"], dieta: ["omnivoro", "detritivoro"], desarrollo: "hemi", conservacion: "LC",
    dietaNota: "Come casi de todo: Restos de comida, papel, pegantes y materia en descomposición.",
    descripcion: "La cucaracha más grande de las casas: Mide unos 4 cm, es café rojiza y tiene un borde claro en el escudo que cubre su cabeza. Es originaria de África y viajó en barcos por todo el mundo; hoy vive en alcantarillas, sótanos y cocinas." },

  // ---------- Dermaptera ----------
  { nombre: "Tijereta", cientifico: "Forficula auricularia", familia: "Forficulidae", orden: "Dermaptera",
    foto: "img/Forficula auricularia.jpg", habitats: ["parques", "cultivos", "viviendas"], dieta: ["omnivoro"], desarrollo: "hemi", conservacion: "LC",
    descripcion: "Reconocible por las pinzas al final del abdomen. Es nocturna, se esconde en lugares húmedos y la hembra cuida de sus huevos y crías." },

  // ---------- Zygentoma ----------
  { nombre: "Pececillo de plata", cientifico: "Lepisma saccharina", familia: "Lepismatidae", orden: "Zygentoma",
    foto: "img/Lepisma saccharina.jpg", habitats: ["viviendas"], dieta: ["detritivoro"], desarrollo: "ameta", conservacion: "LC",
    dietaNota: "Come almidones: Papel, pegantes, harinas y restos orgánicos.",
    descripcion: "Insecto sin alas, cubierto de escamas plateadas, de un linaje muy antiguo. No tiene metamorfosis: Las crías son adultos en miniatura." }
];

/* Registros en GBIF: clave del taxón en la taxonomía de GBIF (especie, género, familia u orden).
   Las tribus no existen como taxón en GBIF, así que se enlazan los géneros de cada una.
   Para añadir un nombre, busca su clave en https://api.gbif.org/v1/species/match?name=Nombre */
window.GBIF = {"Aconophora elongatiformis": 2023728, "Acrididae": 9394, "Aeshnidae": 4209, "Agesander ruficornis": 1703199, "Allograpta sp.": 1540899, "Ancognatha scarabaeoides": 1073404, "Andrenidae": 7901, "Anisopodidae": 7271, "Aphididae": 3042, "Apidae": 4334, "Apis mellifera": 1341976, "Ascalapha odorata": 1775796, "Astylus aulicus": 3264022, "Bibionidae": 7281, "Blattidae": 5107, "Blattodea": 800, "Bogotacris sp.": 1707125, "Bombus atratus": 9984381, "Bombus rubicundus": 1340413, "Brachymyrmex sp.": 1317285, "Calliphora vicina": 1502577, "Calliphoridae": 3335, "Carabidae": 3792, "Catasticta semiramis": 1920107, "Cecidomyiidae": 3338, "Cerambycidae": 5602, "Cercopidae": 3763, "Ceroplastes mosquerai": 2092378, "Chloropidae": 3344, "Chrysomelidae": 7780, "Chrysoperla sp.": 2105310, "Chrysopidae": 9265, "Cicadellidae": 9647, "Clavipalpus ursinus": 9804400, "Coccidae": 6963, "Coccinellidae": 7782, "Coenagrionidae": 8577, "Coleoptera": 1470, "Colias dimera": 5137593, "Colletidae": 7905, "Compsus sp.": 1206526, "Coreidae": 9649, "Corythucha sp.": 2020629, "Ctenocephalides canis": 1419468, "Culex sp.": 1497010, "Culicidae": 3346, "Curculionidae": 4239, "Cycloneda sanguinea": 1043105, "Deretrachys juvencus": 1099598, "Dermaptera": 1224, "Dione glycera": 5129257, "Diptera": 811, "Dolichopodidae": 7305, "Drosophilidae": 5547, "Drymoea veliterna": 1960075, "Epilachna flavofasciata": 1043619, "Erebidae": 4532185, "Euura respondens": 4491342, "Forficula auricularia": 1419845, "Forficulidae": 7861, "Formicidae": 4342, "Geometridae": 6950, "Halictidae": 7908, "Harmonia axyridis": 4989904, "Heliothrips haemorrhoidalis": 1420795, "Hemiargus hanno bogotana": 6240958, "Hemiptera": 809, "Heranice sp.": 2022275, "Histeridae": 4733, "Hymenoptera": 1457, "Lasiophila circe": 1909223, "Lejops sp.": 1538399, "Lepidoptera": 797, "Lepisma saccharina": 1421091, "Lepismatidae": 6993, "Leptophobia aripa": 1920426, "Linepithema sp.": 1316904, "Lucilia sericata": 5063973, "Lycaenidae": 5473, "Lymanopoda samius": 1917905, "Megachilidae": 7911, "Melyridae": 7838, "Membracidae": 7889, "Mesamphiagrion laterale": 6243109, "Mimocalla giganteus": 11134691, "Miridae": 4319, "Monalonion velezangeli": 7782284, "Musca domestica": 1524843, "Muscidae": 5564, "Nathalis plauta": 1920191, "Neda norrisi": 6993432, "Neuroptera": 1501, "Nitidulidae": 7840, "Nymphalidae": 7017, "Odonata": 789, "Orthoptera": 1458, "Pachylis sp.": 2050050, "Papilio polyxenes americus": 1937816, "Papilionidae": 9417, "Pedaliodes sp.": 1898687, "Pediculidae": 7930, "Pediculus humanus": 4987991, "Periplaneta americana": 2000152, "Pheidole sp.": 1321654, "Phthiraptera": 7612838, "Pieridae": 5481, "Platycheirus sp.": 1542996, "Pompilidae": 7913, "Psychodidae": 9164, "Pulex irritans": 1419547, "Pulicidae": 8853, "Rhionaeschna marchali": 1424971, "Scarabaeidae": 5840, "Sepsidae": 3523, "Siphonaptera": 1366, "Staphylinidae": 7854, "Sylvicola sp.": 1501452, "Syrphidae": 6920, "Syrphus sp.": 1444606, "Tatochila xanthodice": 1920606, "Tenebrionidae": 7857, "Tenthredinidae": 7918, "Tettigoniidae": 3991, "Thripidae": 4387, "Thysanoptera": 1228, "Tingidae": 7899, "Vanessa carye": 9396180, "Vespidae": 4490, "Zygentoma": 1004, "Euglossini": [1340556, 1339327, 1339261, 1339674, 1342042], "Centridini": [1342796, 1340165], "Bombini": [1340278], "Apini": [1334757], "Xylocopini": [1342048], "Meliponini": [7541754, 1340042, 1345654, 1345534, 1345577, 1339701, 1339479, 1339449, 1344750, 1341981, 1340159, 1339249, 1343208, 1342662, 1344795, 1345291, 1345648, 1345263, 4669869, 1342017, 4669784]};
/* Nombres que en GBIF aparecen de otra forma (se muestran al pasar el cursor) */
window.GBIF_NOTAS = {
  "Bombus atratus": "En GBIF figura como Bombus pauloensis",
  "Euura respondens": "En GBIF figura como Nematus respondens",
  "Papilio polyxenes americus": "Registros de Papilio polyxenes",
  "Drymoea veliterna": "En GBIF figura como Melanoptilon veliterna",
  "Clavipalpus ursinus": "En GBIF figura como Paulosawaya ursina",
  "Epilachna flavofasciata": "Registros del género Epilachna",
  "Astylus aulicus": "Registros del género Astylus",
  "Lepisma saccharina": "En GBIF figura como Lepisma saccharinum",
  "Phthiraptera": "GBIF incluye a los piojos en el orden Psocodea"
};
window.urlGBIF = nombre => GBIF[nombre]
  ? "https://www.gbif.org/occurrence/search?country=CO&" + [].concat(GBIF[nombre]).map(k => "taxon_key=" + k).join("&") : "";
window.enlaceGBIF = (nombre, texto = "Registros en GBIF") => GBIF[nombre]
  ? `<a class="gbif" href="${urlGBIF(nombre)}" target="_blank" rel="noopener" title="${GBIF_NOTAS[nombre] || "Registros de " + nombre + " en Colombia"}">${texto}<span class="sr-only"> de ${nombre} en Colombia (abre otra página)</span></a>` : "";
