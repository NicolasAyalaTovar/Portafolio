# Biomasa de insectos a partir de la abundancia y la longitud corporal
#
# Reproduce la calculadora de La Colmena: https://lacolmena.site/herramientas.html#biomasa
# Los cálculos solo usan R base. dplyr y ggplot2 son opcionales, para el resumen por orden y la figura.
# Licencia: CC BY 4.0, Nicolás Ayala Tovar.
#
#   biomasa = n * a * l^b      (n: individuos, l: longitud en mm, biomasa en mg de peso seco)

# %% Datos
# Una fila por especie: especie, n (individuos), l (longitud en mm) y orden.
# FUENTE: "rogers", "gruner", "sabo", "sample" o "propia" (en ese caso se usa PROPIA = a, b).

# >>> DATOS
CARPETA <- if (file.exists("../datos/ejemplo_biomasa.csv")) "../datos/" else "https://lacolmena.site/reproducible/datos/"
datos <- read.csv(paste0(CARPETA, "ejemplo_biomasa.csv"), fileEncoding = "UTF-8")
ecuaciones <- read.csv(paste0(CARPETA, "ecuaciones_biomasa.csv"), fileEncoding = "UTF-8")
FUENTE <- "gruner"
PROPIA <- c(0.0305, 2.62)
# <<< DATOS

# %% Funciones
# Si la fuente no tiene ecuación para un orden, se usa su ecuación general ("Insecta").
# El intervalo de predicción del 95 % solo existe para Gruner (2003), que publicó los errores.
coeficientes <- function(fuente, orden) {
  if (fuente == "propia")
    return(data.frame(grupo = "Insecta", a = PROPIA[1], b = PROPIA[2], n = NA, see = NA,
                      ee_lna = NA, ee_b = NA, l_min = NA, l_max = NA))
  t <- ecuaciones[ecuaciones$fuente == fuente, ]
  if (orden %in% t$grupo) t[t$grupo == orden, ] else t[t$grupo == "Insecta", ]
}

estimar <- function(n, l, orden, fuente) {
  e <- coeficientes(fuente, orden)
  masa <- n * e$a * l^e$b
  bajo <- alto <- NA_real_
  if (!is.na(e$see) && l > 0) {
    x_media <- sqrt(max(0, (e$ee_lna^2 - e$see^2 / e$n) / e$ee_b^2))
    error <- sqrt(e$see^2 * (1 + 1 / e$n) + e$ee_b^2 * (log(l) - x_media)^2)
    t <- qt(0.975, e$n - 2)
    bajo <- masa * exp(-t * error)
    alto <- masa * exp(t * error)
  }
  data.frame(grupo_usado = e$grupo, a = e$a, b = e$b, biomasa_mg = masa, ic95_inf = bajo, ic95_sup = alto,
             fuera_de_rango = !is.na(e$l_min) && (l < e$l_min || l > e$l_max))
}

calcular <- function(datos, fuente) {
  orden <- if ("orden" %in% names(datos)) ifelse(is.na(datos$orden), "", datos$orden) else rep("", nrow(datos))
  cbind(datos, do.call(rbind, Map(estimar, datos$n, datos$l, orden, fuente)), row.names = NULL)
}

# %% Resultados por especie
# Los límites del total suman los de cada especie: suponen que todos los errores van en la misma dirección.
resultado <- calcular(datos, FUENTE)
print(resultado, digits = 6)
total <- colSums(resultado[, c("biomasa_mg", "ic95_inf", "ic95_sup")])
print(total, digits = 8)

# %% ¿Cuánto cambia el total con otra ecuación?
fuentes <- c("rogers", "gruner", "sabo", "sample")
comparacion <- sapply(fuentes, function(f) sum(calcular(datos, f)$biomasa_mg))
print(comparacion, digits = 8)

# %% Biomasa por orden con dplyr (opcional)
if (requireNamespace("dplyr", quietly = TRUE)) {
  library(dplyr)
  por_orden <- resultado |>
    group_by(orden) |>
    summarise(especies = n_distinct(especie), individuos = sum(n), biomasa_mg = sum(biomasa_mg)) |>
    arrange(desc(biomasa_mg))
  print(por_orden)
}

# %% Figura
if (requireNamespace("ggplot2", quietly = TRUE)) {
  library(ggplot2)
  figura <- ggplot(resultado, aes(biomasa_mg, reorder(especie, biomasa_mg))) +
    geom_col(fill = "#f2a900") +
    geom_linerange(aes(xmin = ic95_inf, xmax = ic95_sup), na.rm = TRUE) +
    labs(x = "Biomasa (mg de peso seco)", y = NULL) +
    theme_minimal()
  print(figura)
  ggsave("biomasa.png", figura, width = 7, height = 4, dpi = 200)
}
write.csv(resultado, "biomasa_resultados.csv", row.names = FALSE)
