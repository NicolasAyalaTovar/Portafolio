# La Colmena — Entomología para todos

Dominio: **lacolmena.site**

Sitio web didáctico de Nicolás Ayala Tovar. HTML, CSS y JavaScript puros: sin dependencias ni compilación.

## Páginas
| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: noticias, insecto del mes (lista `INSECTOS_DEL_MES` en `js/datos.js`) y recursos para docentes |
| `entomofauna.html` | Fichas de insectos de Bogotá con fotografía (fotos en `img/`, ruta en `js/datos.js`) |
| `apidae.html` y sus tribus | `abejas-de-las-orquideas.html`, `abejas-recolectoras-de-aceite.html`, `abejas-sin-aguijon.html`, `abejorros.html`, `abeja-melifera.html` y `abejas-carpinteras.html` (fotos en `img/tribus/`) |
| `docentes.html` | Página para docentes: reúne herramientas, juegos y proyectos |
| `herramientas.html` | Calculadora de biomasa (versión web de `R/Biomass calculator`) y números de Hill (q0, q1, q2) |
| `clave.html` | Clave dicotómica interactiva de órdenes (`js/clave.js`: `PASOS` y `ORDENES`), con glosario y raíces (`js/glosario.js`: `GLOSARIO` y `RAICES`) |
| `proyectos.html` | Proyectos (hotel para abejas e insectos, con tres fotos `img/Hotel para insectos*.jpg`) |
| `juegos.html` | Juego "¿Es un insecto?" y próximos juegos |
| `portafolio.html` | Perfil y proyectos |
| `tienda.html` | Productos de la colmena (próximamente) |
| `privacidad.html`, `terminos.html` | Páginas legales (vacías; solo enlazadas desde el pie de página) |

## Cómo editar
- **Noticias:** `js/datos.js` (arreglo `NOTICIAS`).
- **Especies y leyenda:** `js/especies.js`. Deja la foto en `img/` y añade un bloque con su ruta en `foto`.
- **Buscador (en el encabezado de todas las páginas):** `js/buscador.js`, lo crea `layout.js` (las especies y productos se agregan solos; las demás entradas en `PAGINAS_BUSCABLES`).
- **Juegos por nivel:** paneles `#primaria`, `#bachillerato` y `#pregrado` en `juegos.html`.
- **Collage del inicio:** lista `ELEGIDAS` en `index.html`.
- **Productos:** `js/productos.js`. Los que tengan `masVendido: true` aparecen en el inicio.
- **SEO:** `robots.txt` y `sitemap.xml` (actualiza `lastmod` cuando cambies una página).
- **Menú y pie de página:** `js/layout.js` (arreglo `PAGINAS`).
- **Colores y formas:** variables al inicio de `css/styles.css` (`--miel`, `--abeja`, `--hex-btn`…).
- **Preguntas del juego:** `js/juego.js` (arreglo `PREGUNTAS`).
- **Juego del ciclo de vida:** `js/ciclo.js` (arreglo `ETAPAS`, en orden correcto).
- **La ruta del polen:** `js/polen.js` (`TIPOS` de flor, `SITIOS` del jardín y `POR_TIPO`). Fondo: `img/Fondo juego 3.jpg`.
- **Detective del humedal:** `js/humedal.js` (`FAMILIAS` con puntajes BMWP/Col y `CASOS`).
- **Íconos propios de los órdenes:** PNG cuadrado con fondo transparente en `img/emojis/Orden.png` y el campo `icono` en `LEYENDA.ordenes` (`js/especies.js`). Sin `icono` se usa el emoji.
- **Rarefacción y extrapolación:** `js/rarefaccion.js` (Chao et al., 2014; por individuos o por cobertura). Usa los datos de `js/diversidad.js` a través del evento `hill:datos`.
- **Números de Hill, cobertura, partición y modelos de rango-abundancia:** los cálculos están en `js/hill.js` y los ejes y colores de las gráficas en `js/grafica.js`. `js/rango.js` dibuja las curvas de rango-abundancia.
- **Ecuaciones de biomasa:** `js/biomasa.js` tiene una copia de `reproducible/datos/ecuaciones_biomasa.csv`. Si cambias una, cambia la otra.
- **Plantillas y cuadernos en R y Python:** carpeta `reproducible/`. La web descarga los scripts y pone los datos de cada persona entre `# >>> DATOS` y `# <<< DATOS`. Después de cambiar un script, ejecuta `python reproducible/cuadernos/generar.py`.
- **Enlaces a GBIF:** `GBIF` en `js/especies.js` (nombre científico y su clave en GBIF). Los de las páginas de familias están en cada HTML.
- **Calidad del agua:** `js/agua.js` (`PARAMS` con pesos y curvas del ICA-NSF; `BMWP` con los puntajes de Roldán, 2003).
- **El laboratorio de las polillas:** `js/evolucion.js` (`RETOS` de selección y el reto de deriva genética).
- **La red trófica del humedal:** `js/redes.js` (`NODOS`, `ENLACES` y `RETOS` con sus efectos paso a paso).
- **Científicos de hormigas:** `js/metodo.js` (`RETOS` del método científico y `VARIABLES` del experimento).
- **Redes tróficas y árboles filogenéticos:** `js/red-trofica.js` y `js/filogenia.js`; las dos descargan el diagrama con `js/exportar-svg.js` (el SVG usa colores escritos directamente para que la imagen salga igual).
- **Estadísticas (GoatCounter):** el contador está en `js/layout.js`. Para contar una acción nueva usa `window.registrarEvento?.("nombre-del-evento", "Descripción")`; aparece en el panel de GoatCounter como evento.
- **Vistas previas al compartir:** cada página tiene metadatos Open Graph con una imagen de `img/compartir/` (1200 × 630).
- **¿De qué orden soy?:** `js/orden.js` (usa las fotos de `ESPECIES`; `RASGOS` explica cada orden).
- **Carrusel de herramientas, juegos y proyectos:** `js/selector.js`. Cada juego o proyecto es un `.selector-panel` con `id` y atributos `data-sel-titulo`, `data-sel-resumen`, `data-sel-etiqueta` y `data-sel-foto` (opcional). La dirección `juegos.html#orden` o `proyectos.html#jardin-abejas` abre ese panel.
- **Plantas del jardín para abejas:** arreglo `PLANTAS` en `js/plantas.js`.
- **Proyectos del inicio:** arreglo `PROYECTOS` en `js/datos.js` (carrusel).
- **Tienda oculta:** en `js/layout.js` la página tiene `oculta: true`; en `js/buscador.js`, `TIENDA_VISIBLE`. Para mostrarla de nuevo, cambia ambos y vuelve a añadirla al sitemap.
- **Referencias:** sección `<section class="referencias">` con `<ul class="lista-referencias">` al final de cada página (formato APA, orden alfabético).
- **Carga de datos (pegar / subir .csv):** componente común en `js/importar.js`; cada herramienta define sus columnas y su ejemplo (`js/biomasa.js`, `js/diversidad.js`).

## Verlo en tu computador
```bash
python -m http.server 8765 --directory web
```
Luego abre http://localhost:8765

## Publicarlo gratis
Sube la carpeta `web/` a un repositorio de GitHub y activa **GitHub Pages** (Settings → Pages), o arrástrala a Netlify.
