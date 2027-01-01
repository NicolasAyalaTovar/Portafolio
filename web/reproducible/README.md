# Plantillas reproducibles de La Colmena

Scripts y cuadernos en R y Python que repiten los cálculos de las herramientas de [La Colmena](https://lacolmena.site/herramientas.html): biomasa y diversidad de insectos. Sirven para revisar cada paso, usar tus propios datos y citar el análisis en un trabajo.

| Herramienta | R | Python | Cuadernos |
|---|---|---|---|
| [Biomasa](https://lacolmena.site/herramientas.html#biomasa) | [biomasa.R](R/biomasa.R) | [biomasa.py](python/biomasa.py) | [Jupyter](cuadernos/biomasa.ipynb) · [Colab](https://colab.research.google.com/github/NicolasAyalaTovar/Portafolio/blob/main/web/reproducible/cuadernos/biomasa.ipynb) · [R Markdown](cuadernos/biomasa.Rmd) |
| [Diversidad](https://lacolmena.site/herramientas.html#diversidad) | [diversidad.R](R/diversidad.R) | [diversidad.py](python/diversidad.py) | [Jupyter](cuadernos/diversidad.ipynb) · [Colab](https://colab.research.google.com/github/NicolasAyalaTovar/Portafolio/blob/main/web/reproducible/cuadernos/diversidad.ipynb) · [R Markdown](cuadernos/diversidad.Rmd) |

## Qué calcula cada plantilla

**Biomasa**
- Biomasa = n × a × l^b, con la longitud en milímetros y el resultado en miligramos de peso seco.
- Ecuaciones de Rogers et al. (1976), Gruner (2003), Sabo et al. (2002) y Sample et al. (1993), o coeficientes propios.
- Intervalo de predicción del 95 % con Gruner (2003), y comparación del total entre ecuaciones.

**Diversidad**
- Números de Hill (q = 0, 1, 2) por sitio, con media y desviación estándar entre réplicas.
- Rarefacción y extrapolación por número de individuos y por cobertura de la muestra (Chao et al., 2014; Chao y Jost, 2012).
- Partición alfa, beta y gamma (Jost, 2007).
- Curvas de rango-abundancia con los modelos de barra fraccionada, serie geométrica y lognormal, y alfa de Fisher.

## Cómo usarlas

1. Descarga esta carpeta o abre un cuaderno en Colab.
2. Cambia los datos del primer bloque por los tuyos. También puedes cargar tus datos en la herramienta web y copiar el código: Ya sale con ellos.
3. Ejecuta todo.

**R:** los cálculos usan solo R base. Estos paquetes son opcionales y añaden resúmenes, figuras, intervalos de confianza y comprobaciones:

```r
install.packages(c("dplyr", "ggplot2", "iNEXT", "vegan", "rmarkdown"))
```

**Python:**

```bash
pip install -r requirements.txt
```

## Formato de los datos

- **Biomasa:** una fila por especie con `especie`, `n`, `l` (mm) y `orden`. Ejemplo: [ejemplo_biomasa.csv](datos/ejemplo_biomasa.csv).
- **Diversidad:** una fila por especie y una columna por muestra. Las réplicas se nombran `Sitio_1`, `Sitio_2`. Ejemplos: [con réplicas](datos/ejemplo_replicas.csv) y [sin réplicas](datos/ejemplo_diversidad.csv).

Los datos de ejemplo son inventados. Los coeficientes están en [ecuaciones_biomasa.csv](datos/ecuaciones_biomasa.csv).

## Cuadernos

Se generan a partir de los scripts. Si cambias un script, ejecuta `python cuadernos/generar.py`.

## Cómo citar

Ayala Tovar, N. (2027). *La Colmena: Plantillas reproducibles de biomasa y diversidad de insectos* (versión 2027.1) [Código]. https://github.com/NicolasAyalaTovar/Portafolio/tree/main/web/reproducible

Cita también el artículo de la ecuación o del método que uses. Licencia: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es).

## Referencias

- Chao, A., Gotelli, N. J., Hsieh, T. C., Sander, E. L., Ma, K. H., Colwell, R. K., & Ellison, A. M. (2014). Rarefaction and extrapolation with Hill numbers. *Ecological Monographs, 84*(1), 45–67.
- Chao, A., & Jost, L. (2012). Coverage-based rarefaction and extrapolation. *Ecology, 93*(12), 2533–2547.
- Gruner, D. S. (2003). Regressions of length and width to predict arthropod biomass in the Hawaiian Islands. *Pacific Science, 57*(3), 325–336.
- Jost, L. (2007). Partitioning diversity into independent alpha and beta components. *Ecology, 88*(10), 2427–2439.
- Rogers, L. E., Hinds, W. T., & Buschbom, R. L. (1976). A general weight vs. length relationship for insects. *Annals of the Entomological Society of America, 69*(2), 387–389.
- Sabo, J. L., Bastow, J. L., & Power, M. E. (2002). Length-mass relationships for adult aquatic and terrestrial invertebrates in a California watershed. *Journal of the North American Benthological Society, 21*(2), 336–343.
- Sample, B. E., Cooper, R. J., Greer, R. D., & Whitmore, R. C. (1993). Estimation of insect biomass by length and width. *American Midland Naturalist, 129*(2), 234–240.
