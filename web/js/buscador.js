/* =========================================================
   Buscador del sitio (funciona sin servidor)
   Busca en especies, herramientas, juegos, proyectos, publicaciones
   y productos. Para añadir una entrada fija, edita PAGINAS_BUSCABLES.
   Lo crea layout.js en el encabezado de todas las páginas.
   ========================================================= */
window.Buscador = (function () {
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const PAGINAS_BUSCABLES = [
    { titulo: "Entomofauna bogotana", detalle: "Álbum de insectos de Bogotá", url: "entomofauna.html", tipo: "Página", extra: "especies fichas laminas album" },
    { titulo: "Para docentes", detalle: "Página · herramientas, juegos y proyectos para el aula", url: "docentes.html", tipo: "Página", extra: "docente profesor maestro clase aula colegio recursos ensenar herramientas juegos proyectos" },
    { titulo: "Calculadora de biomasa", detalle: "Herramienta · cuatro ecuaciones por longitud", url: "herramientas.html#biomasa", tipo: "Herramienta", extra: "peso longitud abundancia" },
    { titulo: "Rarefacción y extrapolación", detalle: "Herramienta · curvas de números de Hill (iNEXT)", url: "herramientas.html#rarefaccion-extrapolacion", tipo: "Herramienta", extra: "rarefaccion extrapolacion inext chao1 cobertura esfuerzo de muestreo" },
    { titulo: "Constructor de redes tróficas", detalle: "Herramienta · dibuja y descarga redes tróficas", url: "herramientas.html#redes-troficas", tipo: "Herramienta", extra: "red trofica cadena alimenticia productores consumidores descomponedores diagrama png jpg" },
    { titulo: "Árboles filogenéticos", detalle: "Herramienta · cladogramas con caracteres morfológicos", url: "herramientas.html#filogenia", tipo: "Herramienta", extra: "arbol filogenetico cladograma parsimonia sinapomorfia caracteres morfologicos matriz filogenia" },
    { titulo: "Calidad del agua", detalle: "Herramienta · ICA-NSF y BMWP/Col", url: "herramientas.html#agua", tipo: "Herramienta", extra: "agua ph oxigeno nitratos fosfatos turbidez bioindicadores macroinvertebrados bmwp ica quebrada rio humedal" },
    { titulo: "Índices de diversidad (números de Hill)", detalle: "Herramienta · riqueza, Shannon, Simpson", url: "herramientas.html#diversidad", tipo: "Herramienta", extra: "q0 q1 q2 diversidad hill shannon simpson riqueza" },
    { titulo: "Glosario de morfología de insectos", detalle: "Clave dicotómica · partes del cuerpo, antenas, patas y alas", url: "clave.html#glosario", tipo: "Página", extra: "elitro hemelitro tegmina halterio pronoto escutelo cercos ovipositor espiritrompa rostro antena filiforme terminos partes del cuerpo" },
    { titulo: "Diccionario de raíces griegas y latinas", detalle: "Clave dicotómica · de dónde vienen los nombres", url: "clave.html#titulo-diccionario", tipo: "Página", extra: "etimologia griego latin pteron ala" },
    { titulo: "Curvas de rango-abundancia", detalle: "Herramienta · modelos y alfa de Fisher", url: "herramientas.html#rango-abundancia", tipo: "Herramienta", extra: "rango abundancia whittaker serie geometrica lognormal barra fraccionada fisher equitatividad" },
    { titulo: "Diversidad alfa, beta y gamma", detalle: "Herramienta · partición con números de Hill", url: "herramientas.html#particion", tipo: "Herramienta", extra: "alfa beta gamma recambio particion replicas jost" },
    { titulo: "Plantillas y cuadernos en R y Python", detalle: "GitHub · biomasa y diversidad", url: "https://github.com/NicolasAyalaTovar/Portafolio/tree/main/web/reproducible", tipo: "Recurso", extra: "r python script codigo cuaderno jupyter colab rmarkdown inext vegan reproducible" },
    { titulo: "Clave dicotómica de órdenes", detalle: "Herramienta · identifica el orden de un insecto", url: "clave.html", tipo: "Herramienta", extra: "identificar identificacion ordenes llave" },
    { titulo: "Arma el ciclo de vida", detalle: "Juego · nivel primaria · metamorfosis de la mariposa", url: "juegos.html#ciclo", tipo: "Juego", extra: "huevo oruga larva pupa crisalida mariposa metamorfosis holometabolo" },
    { titulo: "La ruta del polen", detalle: "Juego · nivel primaria · polinización", url: "juegos.html#polen", tipo: "Juego", extra: "abeja flores polinizacion polen nectar constancia floral" },
    { titulo: "¿Es un insecto?", detalle: "Juego · nivel primaria", url: "juegos.html#juego", tipo: "Juego", extra: "niños ninos patas arañas" },
    { titulo: "Juegos para bachillerato", detalle: "Juegos · nivel bachillerato", url: "juegos.html#bachillerato", tipo: "Juego" },
    { titulo: "Detective del humedal", detalle: "Juego · nivel bachillerato · bioindicadores", url: "juegos.html#humedal", tipo: "Juego", extra: "humedal bioindicadores calidad agua macroinvertebrados" },
    { titulo: "La red trófica del humedal", detalle: "Juego · nivel bachillerato · ecosistemas", url: "juegos.html#redes", tipo: "Juego", extra: "red trofica cadena alimenticia cascada trofica eutrofizacion piramide energia ecosistema humedal" },
    { titulo: "El laboratorio de las polillas", detalle: "Juego · nivel bachillerato · evolución", url: "juegos.html#evolucion", tipo: "Juego", extra: "evolucion seleccion natural direccional estabilizadora disruptiva deriva genetica polilla biston" },
    { titulo: "¿De qué orden soy?", detalle: "Juego · nivel bachillerato · órdenes de insectos", url: "juegos.html#orden", tipo: "Juego", extra: "orden identificar coleoptera hymenoptera lepidoptera diptera hemiptera" },
    { titulo: "Declaración de accesibilidad", detalle: "Página · herramientas de accesibilidad y cómo reportar problemas", url: "accesibilidad.html", tipo: "Página", extra: "accesibilidad discapacidad lector de pantalla ciegos baja vision contraste letra grande escuchar voz inclusion" },
    { titulo: "Avispas sierra de Bogotá", detalle: "Página · Tenthredinidae: Especies, fotos y preguntas frecuentes", url: "avispas-sierra-de-bogota.html", tipo: "Página", extra: "avispa sierra tenthredinidae euura sauce larva oruga sinfitos symphyta" },
    { titulo: "Avispas papeleras de Bogotá", detalle: "Página · Vespidae: Especies, fotos y preguntas frecuentes", url: "avispas-papeleras-de-bogota.html", tipo: "Página", extra: "avispa avispas papelera vespidae polistes mischocyttarus nido picadura picar panal" },
    { titulo: "Avispas caza arañas de Bogotá", detalle: "Página · Pompilidae: Especies, fotos y preguntas frecuentes", url: "avispas-caza-aranas-de-bogota.html", tipo: "Página", extra: "avispa caza aranas pompilidae pepsis tarantula halcon arana picadura" },
    { titulo: "Insectos y fluidos", detalle: "Juego · nivel bachillerato · mecánica de fluidos", url: "juegos.html#fluidos", tipo: "Juego", extra: "fluidos tension superficial flotabilidad arquimedes viscosidad reynolds poiseuille patinador escarabajo buceador trips mariposa nectar fisica" },
    { titulo: "Cucarachas de Bogotá", detalle: "Página · Blattidae: La cucaracha americana, mitos y prevención", url: "cucarachas-de-bogota.html", tipo: "Página", extra: "cucaracha cucarachas periplaneta americana blattodea blattidae plaga casa vuelan enfermedades termitas comejen" },
    { titulo: "Mariposas blancas y amarillas de Bogotá", detalle: "Página · Pieridae: Especies, fotos y preguntas frecuentes", url: "mariposas-blancas-y-amarillas-de-bogota.html", tipo: "Página", extra: "mariposa mariposas blanca blancas amarilla amarillas pieridae leptophobia catasticta tatochila colias nathalis col repollo huerta" },
    { titulo: "Mariposa cola de golondrina de Bogotá", detalle: "Página · Papilionidae: Especies, fotos y preguntas frecuentes", url: "mariposa-cola-de-golondrina-de-bogota.html", tipo: "Página", extra: "mariposa cola de golondrina papilionidae papilio polyxenes oruga cilantro perejil hinojo osmeterio" },
    { titulo: "Ninfálidos de Bogotá", detalle: "Página · Nymphalidae: Especies, fotos y preguntas frecuentes", url: "ninfalidos-de-bogota.html", tipo: "Página", extra: "mariposa mariposas ninfalidos nymphalidae vanessa dama pintada dione curuba satirida pedaliodes lymanopoda lasiophila paramo" },
    { titulo: "Azulitas de Bogotá", detalle: "Página · Lycaenidae: Especies, fotos y preguntas frecuentes", url: "mariposas-azulitas-de-bogota.html", tipo: "Página", extra: "mariposa azulita azulitas lycaenidae hemiargus hanno licenidos hormigas trebol azul" },
    { titulo: "La mariposa bruja de Bogotá", detalle: "Página · Erebidae: Especies, fotos y preguntas frecuentes", url: "mariposa-bruja-de-bogota.html", tipo: "Página", extra: "mariposa bruja negra polilla ascalapha odorata erebidae mala suerte muerte mito casa nocturna" },
    { titulo: "Polillas medidoras de Bogotá", detalle: "Página · Geometridae: Especies, fotos y preguntas frecuentes", url: "polillas-medidoras-de-bogota.html", tipo: "Página", extra: "polilla polillas medidora medidoras geometridae drymoea oruga camuflaje diurna cerros paramo" },
    { titulo: "Cucarrones y chizas de Bogotá", detalle: "Página · Scarabaeidae: Especies, fotos y preguntas frecuentes", url: "cucarrones-y-chizas-de-bogota.html", tipo: "Página", extra: "cucarron cucarrones mayo chiza chizas mojojoy escarabajo scarabaeidae ancognatha clavipalpus pelotero luz lluvia" },
    { titulo: "Gorgojos de Bogotá", detalle: "Página · Curculionidae: Especies, fotos y preguntas frecuentes", url: "gorgojos-de-bogota.html", tipo: "Página", extra: "gorgojo gorgojos curculionidae compsus pico arroz maiz harina despensa broca cafe picudo" },
    { titulo: "Escarabajos de las hojas de Bogotá", detalle: "Página · Chrysomelidae: Especies, fotos y preguntas frecuentes", url: "escarabajos-de-las-hojas-de-bogota.html", tipo: "Página", extra: "escarabajo escarabajos hojas chrysomelidae crisomelido pulguilla tortuga agujeros plantas diabrotica huerta" },
    { titulo: "Mariquitas de Bogotá", detalle: "Página · Coccinellidae: Especies, fotos y preguntas frecuentes", url: "mariquitas-de-bogota.html", tipo: "Página", extra: "mariquita mariquitas coccinellidae cucarachita san antonio cycloneda neda harmonia arlequin epilachna pulgones larva puntos" },
    { titulo: "Escarabajo de las flores de Bogotá", detalle: "Página · Melyridae: Especies, fotos y preguntas frecuentes", url: "escarabajo-de-las-flores-de-bogota.html", tipo: "Página", extra: "escarabajo flores melyridae astylus polen polinizador polinizacion" },
    { titulo: "Escarabajos longicornios de Bogotá", detalle: "Página · Cerambycidae: Especies, fotos y preguntas frecuentes", url: "escarabajos-longicornios-de-bogota.html", tipo: "Página", extra: "escarabajo longicornio longicornios cerambycidae cerambicido deretrachys antenas madera tronco larva chillan" },
    { titulo: "Escarabajos de tierra de Bogotá", detalle: "Página · Carabidae: Especies, fotos y preguntas frecuentes", url: "escarabajos-de-tierra-de-bogota.html", tipo: "Página", extra: "escarabajo tierra carabidae carabido corredor bombardero babosas huerta bioindicador noche" },
    { titulo: "Estafilínidos de Bogotá", detalle: "Página · Staphylinidae: Especies, fotos y preguntas frecuentes", url: "estafilinidos-de-bogota.html", tipo: "Página", extra: "estafilinido estafilinidos staphylinidae escarabajo escorpion elitros cortos paederus hojarasca" },
    { titulo: "Escarabajos payaso de Bogotá", detalle: "Página · Histeridae: Especies, fotos y preguntas frecuentes", url: "escarabajos-payaso-de-bogota.html", tipo: "Página", extra: "escarabajo payaso histeridae histerido estiercol carroña forense moscas larvas brillante negro" },
    { titulo: "Escarabajos de la savia de Bogotá", detalle: "Página · Nitidulidae: Especies, fotos y preguntas frecuentes", url: "escarabajos-de-la-savia-de-bogota.html", tipo: "Página", extra: "escarabajo savia nitidulidae nitidulido fruta madura bichitos cocina guanabana chirimoya colmena" },
    { titulo: "Escarabajos oscuros de Bogotá", detalle: "Página · Tenebrionidae: Especies, fotos y preguntas frecuentes", url: "escarabajos-oscuros-de-bogota.html", tipo: "Página", extra: "escarabajo oscuro tenebrionidae tenebrio molitor gusano harina icopor plastico larva alimento" },
    { titulo: "Saltamontes de Bogotá", detalle: "Página · Acrididae: Especies, fotos y preguntas frecuentes", url: "saltamontes-de-bogota.html", tipo: "Página", extra: "saltamontes chapulin langosta acrididae bogotacris agesander ortoptero salto canto grillo" },
    { titulo: "Esperanzas de Bogotá", detalle: "Página · Tettigoniidae: Especies, fotos y preguntas frecuentes", url: "esperanzas-de-bogota.html", tipo: "Página", extra: "esperanza esperanzas tettigoniidae saltamontes antenas largas chicharra grillo verde camuflaje hoja" },
    { titulo: "Trips de Bogotá", detalle: "Página · Thripidae: Especies, fotos y preguntas frecuentes", url: "trips-de-bogota.html", tipo: "Página", extra: "trips thrips thripidae thysanoptera heliothrips frankliniella flores invernadero plaga alas flecos plateado" },
    { titulo: "Crisopas de Bogotá", detalle: "Página · Chrysopidae: Especies, fotos y preguntas frecuentes", url: "crisopas-de-bogota.html", tipo: "Página", extra: "crisopa crisopas chrysopidae chrysoperla neuroptera leon pulgones control biologico ojos dorados huevos tallo" },
    { titulo: "Libélulas de Bogotá", detalle: "Página · Aeshnidae: Especies, fotos y preguntas frecuentes", url: "libelulas-de-bogota.html", tipo: "Página", extra: "libelula libelulas aeshnidae rhionaeschna odonata humedal ninfa caballito diablo bioindicador cazadora" },
    { titulo: "Caballitos del diablo de Bogotá", detalle: "Página · Coenagrionidae: Especies, fotos y preguntas frecuentes", url: "caballitos-del-diablo-de-bogota.html", tipo: "Página", extra: "caballito diablo caballitos coenagrionidae mesamphiagrion zygoptera odonata humedal ninfa libelula damisela" },
    { titulo: "Pulgones de Bogotá", detalle: "Página · Aphididae: Especies, fotos y preguntas frecuentes", url: "pulgones-de-bogota.html", tipo: "Página", extra: "pulgon pulgones afido aphididae melaza hormigas plaga rosas huerta partenogenesis" },
    { titulo: "Chicharritas de Bogotá", detalle: "Página · Cicadellidae: Especies, fotos y preguntas frecuentes", url: "chicharritas-de-bogota.html", tipo: "Página", extra: "chicharrita chicharritas saltahojas cicadellidae salta hojas vibraciones plaga maiz" },
    { titulo: "Salivazos de Bogotá", detalle: "Página · Cercopidae: Especies, fotos y preguntas frecuentes", url: "salivazos-de-bogota.html", tipo: "Página", extra: "salivazo salivazos cercopidae espuma saliva tallo mion pastos saltador" },
    { titulo: "Membrácidos de Bogotá", detalle: "Página · Membracidae: Especies, fotos y preguntas frecuentes", url: "membracidos-de-bogota.html", tipo: "Página", extra: "membracido membracidos membracidae periquito espinita aconophora heranice casco pronoto flor amarillo" },
    { titulo: "Escamas de Bogotá", detalle: "Página · Coccidae: Especies, fotos y preguntas frecuentes", url: "escamas-de-bogota.html", tipo: "Página", extra: "escama escamas cochinilla coccidae ceroplastes cera ramas plaga arboles fumagina" },
    { titulo: "Chinches de encaje de Bogotá", detalle: "Página · Tingidae: Especies, fotos y preguntas frecuentes", url: "chinches-de-encaje-de-bogota.html", tipo: "Página", extra: "chinche encaje tingidae corythucha hojas palidas moteadas enves arbol" },
    { titulo: "Chinches míridas de Bogotá", detalle: "Página · Miridae: Especies, fotos y preguntas frecuentes", url: "chinches-miridas-de-bogota.html", tipo: "Página", extra: "chinche mirida miridas miridae monalonion aguacate plaga control biologico depredadora" },
    { titulo: "Chinches patonas de Bogotá", detalle: "Página · Coreidae: Especies, fotos y preguntas frecuentes", url: "chinches-patonas-de-bogota.html", tipo: "Página", extra: "chinche patona patonas coreidae pachylis olor hedionda patas hoja aposematismo" },
    { titulo: "Pulgas de Bogotá", detalle: "Página · Pulicidae: Especies, fotos y preguntas frecuentes", url: "pulgas-de-bogota.html", tipo: "Página", extra: "pulga pulgas pulicidae siphonaptera ctenocephalides pulex perro gato mascota picadura salto resilina" },
    { titulo: "Piojos de Bogotá", detalle: "Página · Pediculidae: Especies, fotos y preguntas frecuentes", url: "piojos-de-bogota.html", tipo: "Página", extra: "piojo piojos liendre liendres pediculidae pediculus phthiraptera cabeza lendrera contagio niños colegio" },
    { titulo: "Mosca doméstica de Bogotá", detalle: "Página · Muscidae: Especies, fotos y preguntas frecuentes", url: "mosca-domestica-de-bogota.html", tipo: "Página", extra: "mosca domestica moscas muscidae musca basura cocina comida patas cresa gusano" },
    { titulo: "Moscas de la humedad de Bogotá", detalle: "Página · Psychodidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-la-humedad-de-bogota.html", tipo: "Página", extra: "mosca humedad moscas mosquita baño desague psychodidae polilla corazon flebotomo" },
    { titulo: "Zancudos de Bogotá", detalle: "Página · Culicidae: Especies, fotos y preguntas frecuentes", url: "zancudos-de-bogota.html", tipo: "Página", extra: "zancudo zancudos mosquito culicidae culex aedes dengue picadura larva maromero agua" },
    { titulo: "Moscas de las flores de Bogotá", detalle: "Página · Syrphidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-las-flores-de-bogota.html", tipo: "Página", extra: "mosca flores sirfido sirfidos syrphidae syrphus allograpta polinizador avispa imita pulgones" },
    { titulo: "Moscas de marzo de Bogotá", detalle: "Página · Bibionidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-marzo-de-bogota.html", tipo: "Página", extra: "mosca marzo moscas negras bibionidae bibio plecia pareja masa pasto" },
    { titulo: "Moscas de las ventanas de Bogotá", detalle: "Página · Anisopodidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-las-ventanas-de-bogota.html", tipo: "Página", extra: "mosca ventanas mosquita anisopodidae sylvicola alas manchadas compost zancudo" },
    { titulo: "Mosquitas de las agallas de Bogotá", detalle: "Página · Cecidomyiidae: Especies, fotos y preguntas frecuentes", url: "mosquitas-de-las-agallas-de-bogota.html", tipo: "Página", extra: "mosquita agallas agalla cecidomyiidae cecidomido aphidoletes planta bulto control biologico" },
    { titulo: "Moscas de patas largas de Bogotá", detalle: "Página · Dolichopodidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-patas-largas-de-bogota.html", tipo: "Página", extra: "mosca patas largas dolichopodidae verde metalico cazadora hojas danza" },
    { titulo: "Moscas de los pastos de Bogotá", detalle: "Página · Chloropidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-los-pastos-de-bogota.html", tipo: "Página", extra: "mosca pastos mosquita chloropidae ojos rojos cereales tallos potrero" },
    { titulo: "Moscas de la fruta de Bogotá", detalle: "Página · Drosophilidae: Especies, fotos y preguntas frecuentes", url: "moscas-de-la-fruta-de-bogota.html", tipo: "Página", extra: "mosca fruta moscas mosquita vinagre drosophilidae drosophila melanogaster genetica mendel banano" },
    { titulo: "Moscas hormiga de Bogotá", detalle: "Página · Sepsidae: Especies, fotos y preguntas frecuentes", url: "moscas-hormiga-de-bogota.html", tipo: "Página", extra: "mosca hormiga sepsidae sepsis estiercol alas agitan negra brillante" },
    { titulo: "Moscardones de Bogotá", detalle: "Página · Calliphoridae: Especies, fotos y preguntas frecuentes", url: "moscardones-de-bogota.html", tipo: "Página", extra: "moscardon moscardones mosca azul verde calliphoridae calliphora lucilia forense larvas heridas carroña" },
    { titulo: "Tijeretas de Bogotá", detalle: "Página · Forficulidae: Especies, fotos y preguntas frecuentes", url: "tijeretas-de-bogota.html", tipo: "Página", extra: "tijereta tijeretas forficulidae forficula dermaptera pinzas oido mito jardin" },
    { titulo: "Pececillos de plata de Bogotá", detalle: "Página · Lepismatidae: Especies, fotos y preguntas frecuentes", url: "pececillos-de-plata-de-bogota.html", tipo: "Página", extra: "pececillo plata pescadito lepisma saccharina lepismatidae zygentoma papel libros humedad" },
    { titulo: "Hormigas de Bogotá", detalle: "Página · Formicidae: Especies, fotos y preguntas frecuentes", url: "hormigas-de-bogota.html", tipo: "Página", extra: "hormigas formicidae pheidole linepithema brachymyrmex casa cocina plaga picar" },
    { titulo: "Colletidae: Las abejas de celofán", detalle: "Página · abejas que impermeabilizan su nido · braille", url: "colletidae.html", tipo: "Página", extra: "colletidae colletes hylaeus celofan braille" },
    { titulo: "Andrenidae: Las abejas mineras", detalle: "Página · abejas que anidan bajo tierra · braille", url: "andrenidae.html", tipo: "Página", extra: "andrenidae oxaea andinopanurgus mineras braille" },
    { titulo: "Halictidae: Las abejas del sudor", detalle: "Página · abejas metálicas que anidan en el suelo · braille", url: "halictidae.html", tipo: "Página", extra: "halictidae abejas sudor augochlora augochloropsis megalopta lasioglossum braille" },
    { titulo: "Megachilidae: Cortadoras de hojas", detalle: "Página · abejas cortadoras y albañiles · braille", url: "megachilidae.html", tipo: "Página", extra: "megachilidae megachile osmia cortadoras hojas albañiles escopa braille" },
    { titulo: "Las moscas de Mendel", detalle: "Juego · nivel bachillerato · genética mendeliana", url: "juegos.html#mendel", tipo: "Juego", extra: "mendel genetica leyes herencia alelos dominante recesivo punnett drosophila mosca fruta" },
    { titulo: "Terrario eterno", detalle: "Proyecto · ecosistema cerrado en un frasco", url: "proyectos.html#terrario", tipo: "Proyecto", extra: "terrario ecosistema cerrado frasco ciclo agua plantas musgo" },
    { titulo: "Abejas de las orquídeas", detalle: "Página · tribu Euglossini, familia Apidae", url: "abejas-de-las-orquideas.html", tipo: "Página", extra: "euglossini euglossa eulaema eufriesea exaerete orquideas perfume verde metalica abejas" },
    { titulo: "Recolectoras de aceite", detalle: "Página · tribu Centridini, familia Apidae", url: "abejas-recolectoras-de-aceite.html", tipo: "Página", extra: "centridini centris epicharis aceite malpigiaceas acerola solitarias abejas" },
    { titulo: "Abejas sin aguijón", detalle: "Página · tribu Meliponini, familia Apidae", url: "abejas-sin-aguijon.html", tipo: "Página", extra: "meliponini melipona angelita tetragonisca trigona scaptotrigona meliponicultura miel nativas virgencita abejas" },
    { titulo: "Abejorros", detalle: "Página · tribu Bombini, familia Apidae", url: "abejorros.html", tipo: "Página", extra: "bombini bombus atratus pauloensis abejorro paramo zumbido tomate abejas" },
    { titulo: "Abeja melífera", detalle: "Página · tribu Apini, familia Apidae", url: "abeja-melifera.html", tipo: "Página", extra: "apini apis mellifera miel colmena apicultura enjambre africanizadas zangano reina obrera abejas" },
    { titulo: "Abejas carpinteras", detalle: "Página · tribu Xylocopini, familia Apidae", url: "abejas-carpinteras.html", tipo: "Página", extra: "xylocopini xylocopa carpintera abejorro negro madera maracuya guadua abejas" },
    { titulo: "Apidae: La familia más diversa", detalle: "Página · abejorros, sin aguijón, orquídeas · descarga en braille", url: "apidae.html", tipo: "Página", extra: "apidae abejorros bombus melipona euglossa centris xylocopa apis braille ciegos" },
    { titulo: "Prensa botánica y herbario", detalle: "Proyecto · herbario escolar", url: "proyectos.html#prensa-botanica", tipo: "Proyecto", extra: "herbario prensa botanica plantas secas hojas flores podas etiqueta" },
    { titulo: "Abejas de Colombia", detalle: "Página · 738 especies, familias e importancia", url: "abejas.html", tipo: "Página", extra: "abejas abejorros polinizadores apidae halictidae megachilidae colletidae andrenidae euglossa melipona endemicas" },
    { titulo: "Un lombricultivo", detalle: "Proyecto · lombriz roja californiana y humus", url: "proyectos.html#lombricultivo", tipo: "Proyecto", extra: "lombricultura lombrices eisenia humus lixiviado abono compost residuos" },
    { titulo: "Jardín vertical reciclado", detalle: "Proyecto · botellas plásticas", url: "proyectos.html#jardin-vertical", tipo: "Proyecto", extra: "jardin vertical botellas reciclaje materas plantas pared huerta" },
    { titulo: "Una compostera", detalle: "Proyecto · compost en caja de madera o canecas", url: "proyectos.html#compostera", tipo: "Proyecto", extra: "compost compostera abono descomponedores lombriz mosca soldado residuos organicos canecas" },
    { titulo: "Científicos de hormigas", detalle: "Juego · nivel bachillerato · método científico", url: "juegos.html#metodo", tipo: "Juego", extra: "metodo cientifico hipotesis variables control replicas experimento hormigas" },
    { titulo: "Un jardín para abejas", detalle: "Proyecto · plantas que atraen polinizadores", url: "proyectos.html#jardin-abejas", tipo: "Proyecto", extra: "plantas flores jardin lavanda salvia borraja falso boldo manzanilla romero tomillo calendula polinizadores" },
    { titulo: "Hotel para abejas e insectos", detalle: "Proyecto con materiales reutilizables", url: "proyectos.html#hotel-insectos", tipo: "Proyecto", extra: "reciclaje reutilizar escuela colegio polinizadores" },
    { titulo: "Portafolio de Nicolás Ayala Tovar", detalle: "Publicaciones y proyectos", url: "portafolio.html", tipo: "Página", extra: "docente entomologo investigador contacto" },
    { titulo: "Nuevo registro de Glenus vestitus (Staphylinidae)", detalle: "Publicación · Acta Biológica Colombiana", url: "portafolio.html#titulo-publicaciones", tipo: "Publicación" },
    { titulo: "Ojos alienígenas en la Tierra", detalle: "Publicación · visión de los insectos y astrobiología", url: "portafolio.html#titulo-publicaciones", tipo: "Publicación" },
    { titulo: "Dos mundos un mismo escarabajo", detalle: "Divulgación · Oriolus", url: "portafolio.html#titulo-divulgacion", tipo: "Publicación" },
    { titulo: "Origami en la naturaleza", detalle: "Divulgación · escarabajos errantes · Oriolus", url: "portafolio.html#titulo-divulgacion", tipo: "Publicación" },
    // { titulo: "Tienda", detalle: "Productos de la colmena", url: "tienda.html", tipo: "Página", extra: "comprar miel" }  (tienda oculta por ahora)
  ];

  function indice() {
    const items = [...PAGINAS_BUSCABLES];
    (window.ESPECIES || []).forEach(e => items.push({
      titulo: e.nombre, detalle: `${e.cientifico} · ${e.orden}`, url: "entomofauna.html#" + slug(e.cientifico), tipo: "Especie",
      extra: [e.cientifico, e.familia, e.orden, (window.LEYENDA?.ordenes[e.orden]?.comun) || ""].join(" ")
    }));
    const TIENDA_VISIBLE = false;   // cambia a true cuando la tienda vuelva al menú
    if (TIENDA_VISIBLE) (window.PRODUCTOS || []).forEach(p => items.push({ titulo: p.nombre, detalle: "Tienda", url: "tienda.html", tipo: "Producto", extra: p.descripcion }));
    // Se guarda el texto con espacios al inicio de cada palabra para buscar solo desde el comienzo de las palabras
    const palabrasDe = t => " " + norm(t).replace(/[^a-z0-9]+/g, " ");
    return items.map(it => ({ ...it, _t: palabrasDe(it.titulo), _todo: palabrasDe([it.titulo, it.detalle, it.extra].join(" ")) }));
  }

  function buscar(items, consulta) {
    const palabras = norm(consulta).replace(/[^a-z0-9]+/g, " ").split(" ").filter(Boolean).map(p => " " + p);
    if (!palabras.length) return [];
    return items
      .filter(it => palabras.every(p => it._todo.includes(p)))
      .map(it => ({ it, pts: palabras.reduce((s, p) => s + (it._t.startsWith(p) ? 3 : it._t.includes(p) ? 2 : 1), 0) }))
      .sort((a, b) => b.pts - a.pts)
      .slice(0, 8)
      .map(r => r.it);
  }

  function crear(raiz) {
    const items = indice();
    raiz.classList.add("buscador");
    raiz.innerHTML = `
      <form role="search" onsubmit="return false">
        <label for="q" class="sr-only">Buscar en La Colmena</label>
        <input id="q" type="search" autocomplete="off" placeholder="Buscar en La Colmena…"
               role="combobox" aria-expanded="false" aria-controls="q-resultados" aria-autocomplete="list">
      </form>
      <ul class="buscador-resultados" id="q-resultados" role="listbox" hidden></ul>`;
    const input = raiz.querySelector("input"), lista = raiz.querySelector("ul");
    let activo = -1;

    function pintar() {
      const res = buscar(items, input.value);
      activo = -1;
      if (!input.value.trim()) { lista.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
      lista.innerHTML = res.length
        ? res.map((r, i) => `<li role="option" id="q-op-${i}"><a href="${r.url}"><span class="buscador-tipo">${r.tipo}</span><strong>${esc(r.titulo)}</strong><span class="small muted">${esc(r.detalle)}</span></a></li>`).join("")
        : `<li class="buscador-vacio">No encontramos resultados para “${esc(input.value)}”.</li>`;
      lista.hidden = false; input.setAttribute("aria-expanded", "true");
    }
    function mover(d) {
      const ops = lista.querySelectorAll("[role=option]"); if (!ops.length) return;
      activo = (activo + d + ops.length) % ops.length;
      ops.forEach((o, i) => o.classList.toggle("activo", i === activo));
      input.setAttribute("aria-activedescendant", ops[activo].id);
    }
    input.addEventListener("input", pintar);
    input.addEventListener("keydown", ev => {
      if (ev.key === "ArrowDown") { ev.preventDefault(); mover(1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); mover(-1); }
      else if (ev.key === "Enter") {
        const op = lista.querySelectorAll("[role=option] a")[activo < 0 ? 0 : activo];
        if (op) location.href = op.href;
      } else if (ev.key === "Escape") { input.value = ""; pintar(); }
    });
    document.addEventListener("click", ev => { if (!raiz.contains(ev.target)) { lista.hidden = true; input.setAttribute("aria-expanded", "false"); } });
    input.addEventListener("focus", () => { if (input.value.trim()) pintar(); });
  }

  return { crear };
})();
