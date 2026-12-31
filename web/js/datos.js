/* =========================================================
   DATOS EDITABLES DEL SITIO
   Noticias de la página de inicio. Las especies están en especies.js.
   (Se guardan como JS y no como JSON para que el sitio funcione
   también abriendo los archivos directamente, sin servidor.)
   ========================================================= */

/* Noticias de entomología en Colombia.
   Campos: titulo, resumen, fuente, url, fecha (opcional, "AAAA-MM-DD"), etiqueta */
window.NOTICIAS = [
  {
    titulo: "Dos escarabajos nuevos del género <em>Bolax</em>",
    resumen: "Biólogos colombianos y un investigador panameño describieron dos especies nuevas de <em>Bolax</em> (Scarabaeidae), de menos de dos centímetros, halladas en Huila y en Yarumal, Antioquia. Una de ellas tiene élitros de un vistoso verde azulado.",
    fuente: "Prensa Latina",
    url: "https://www.prensa-latina.cu/2026/11/27/descubren-dos-muevas-especies-de-escarabajos-en-colombia/",
    fecha: "2026-11-27",
    etiqueta: "Nueva especie"
  },
  {
    titulo: "Un chinche zancón de 3 mm, nuevo para la ciencia",
    resumen: "Una investigadora de la Universidad Nacional en Medellín describió <em>Pronotacantha maculata</em> (Berytidae), del bosque seco tropical del Caribe y Antioquia, e incluso su etapa de ninfa. En el mismo estudio se registró por primera vez en Colombia el gorgojo <em>Philonis inermis</em>.",
    fuente: "El Nuevo Siglo",
    url: "https://www.elnuevosiglo.com.co/bienestar/descubren-para-la-ciencia-en-colombia-un-diminuto-chinche",
    fecha: "2026-11-01",
    etiqueta: "Nueva especie"
  },
  {
    titulo: "Colombia ya tiene 738 especies de abejas confirmadas",
    resumen: "El primer inventario anotado de las abejas del país, publicado en PeerJ con participación del Instituto Humboldt, reúne 738 especies, 140 de ellas endémicas. Los autores estiman que faltan unas 300 por registrar o describir.",
    fuente: "Vanguardia",
    url: "https://www.vanguardia.com/santander/ola-verde/2026/11/01/santander-entre-los-departamentos-con-mayor-riqueza-de-abejas-segun-reciente-inventario-nacional/",
    fecha: "2026-11-01",
    etiqueta: "Polinizadores"
  },
  {
    titulo: "Abejas: Una pregunta que llega hasta nuestra mesa",
    resumen: "Más allá de la abeja melífera, especies nativas como <em>Melipona nigrescens</em> o <em>Geotrigona kaba</em> polinizan cultivos. Agrosavia ha estudiado su papel en el aguacate, la fresa, la mora, la naranja y el mango.",
    fuente: "Radio Nacional de Colombia",
    url: "https://www.radionacional.co/actualidad/abejas-nuevas-especies",
    fecha: "2026-10-30",
    etiqueta: "Polinización"
  },
  {
    titulo: "Colombia gana la primera Semana Global de las Mariposas",
    resumen: "Casi 200 participantes registraron 509 especies de mariposas en eButterfly, más que cualquiera de los 17 países participantes, e incluso un registro nuevo para el país: <em>Amphidecta clio</em>. Ciencia ciudadana que cualquier colegio puede practicar.",
    fuente: "ColombiaOne",
    url: "https://colombiaone.com/2026/06/20/colombia-global-butterfly-week-2026/",
    fecha: "2026-06-20",
    etiqueta: "Ciencia ciudadana"
  }
];


/* Proyectos que se muestran en el carrusel del inicio (los detalles están en proyectos.html).
   Campos: titulo, resumen, foto, url, etiqueta */
window.PROYECTOS = [
  {
    titulo: "Hotel para abejas e insectos",
    resumen: "Construye un refugio para abejas solitarias, mariquitas y crisopas con botellas, latas, cajas y cañas que iban a la basura.",
    foto: "img/Hotel para insectos.jpg",
    url: "proyectos.html#hotel-insectos",
    etiqueta: "Proyecto 01 · Material reutilizado"
  },
  {
    titulo: "Un jardín para abejas",
    resumen: "Siembra lavanda, borraja, romero, caléndula y otras plantas que dan néctar y polen a los polinizadores de la ciudad.",
    foto: "img/Salvia bogotensis.jpg",
    url: "proyectos.html#jardin-abejas",
    etiqueta: "Proyecto 02 · Plantas para polinizadores"
  },
  {
    titulo: "Jardín vertical reciclado",
    resumen: "Convierte botellas plásticas en materas y llena una pared de aromáticas, flores y hortalizas.",
    foto: "img/jardin2.jpg",
    url: "proyectos.html#jardin-vertical",
    etiqueta: "Proyecto 03 · Material reciclado"
  },
  {
    titulo: "Una compostera",
    resumen: "Transforma los restos de cocina en abono con ayuda de insectos y otros descomponedores, en caja de madera o en canecas.",
    foto: "img/compostera2.jpg",
    url: "proyectos.html#compostera",
    etiqueta: "Proyecto 04 · Descomponedores"
  },
  {
    titulo: "Un lombricultivo",
    resumen: "Cría lombrices rojas californianas y convierte los restos de cocina en humus y lixiviado para tus plantas.",
    foto: "img/lombricultivo1.jpg",
    url: "proyectos.html#lombricultivo",
    etiqueta: "Proyecto 05 · Lombricultura"
  },
  {
    titulo: "Prensa botánica y herbario",
    resumen: "Construye una prensa casera y arma el herbario del colegio con hojas y flores de podas, caminos y parques.",
    foto: "img/prensa3.jpg",
    url: "proyectos.html#prensa-botanica",
    etiqueta: "Proyecto 06 · Botánica"
  },
  {
    titulo: "Terrario eterno",
    resumen: "Arma un ecosistema en miniatura dentro de un frasco cerrado y observa cómo recicla su propia agua y nutrientes.",
    foto: "img/terrario3.jpg",
    url: "proyectos.html#terrario",
    etiqueta: "Proyecto 07 · Ecosistemas"
  }
];


/* Insecto del mes (inicio): cambia solo el primer día de cada mes.
   Son 24 nombres científicos de especies.js: el primero es enero de un año impar (2027, 2029…)
   y el 13.º, enero de un año par. Al terminar los dos años, la lista vuelve a empezar. */
window.INSECTOS_DEL_MES = [
  "Rhionaeschna marchali", "Bombus atratus", "Bibionidae", "Cycloneda sanguinea", "Ancognatha scarabaeoides", "Vanessa carye", "Agesander ruficornis", "Chrysoperla sp.", "Hemiargus hanno bogotana", "Ascalapha odorata", "Deretrachys juvencus", "Apis mellifera",
  "Catasticta semiramis", "Mesamphiagrion laterale", "Syrphus sp.", "Bogotacris sp.", "Clavipalpus ursinus", "Papilio polyxenes americus", "Heranice sp.", "Pompilidae", "Forficula auricularia", "Dione glycera", "Mimocalla giganteus", "Bombus rubicundus"
];
