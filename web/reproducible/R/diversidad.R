# Diversidad de insectos con números de Hill
#
# Reproduce la herramienta de La Colmena: https://lacolmena.site/herramientas.html#diversidad
# Los cálculos principales solo usan R base. Con iNEXT, vegan y ggplot2 instalados se añaden
# intervalos de confianza, el ajuste de radfit() y las figuras:
#   install.packages(c("iNEXT", "vegan", "ggplot2"))
# Licencia: CC BY 4.0, Nicolás Ayala Tovar.

# %% Datos
# Matriz de especies (filas) por muestras (columnas), con el número de individuos.
# SITIO dice a qué sitio pertenece cada columna. Las réplicas se nombran Sitio_1, Sitio_2...

# >>> DATOS
CARPETA <- if (file.exists("../datos/ejemplo_replicas.csv")) "../datos/" else "https://lacolmena.site/reproducible/datos/"
datos <- read.csv(paste0(CARPETA, "ejemplo_replicas.csv"), row.names = 1, check.names = FALSE, fileEncoding = "UTF-8")
SITIO <- sub("_[A-Za-z]*[0-9]+$", "", names(datos))
# <<< DATOS

datos[is.na(datos)] <- 0
# Las muestras sin individuos no aportan información.
SITIO <- SITIO[colSums(datos) > 0]
datos <- datos[, colSums(datos) > 0, drop = FALSE]
# Las réplicas de un mismo sitio se suman para las curvas y los números de Hill del sitio.
nombres <- unique(SITIO)
sitios <- sapply(nombres, function(s) rowSums(datos[, SITIO == s, drop = FALSE]))

# %% Números de Hill observados
hill <- function(x) {
  p <- x[x > 0] / sum(x)
  c(N = sum(x), q0 = length(p), q1 = exp(-sum(p * log(p))), q2 = 1 / sum(p^2))
}
cat("Números de Hill por sitio\n")
print(round(t(apply(sitios, 2, hill)), 4))
if (ncol(datos) > length(nombres)) {
  por_replica <- t(sapply(datos, hill))
  cat("\nMedia entre réplicas\n")
  print(round(apply(por_replica, 2, function(v) tapply(v, factor(SITIO, nombres), mean)), 4))
  cat("\nDesviación estándar entre réplicas\n")
  print(round(apply(por_replica, 2, function(v) tapply(v, factor(SITIO, nombres), sd)), 4))
}

# %% Rarefacción, extrapolación y cobertura
# Chao et al. (2014) para la diversidad; Chao y Jost (2012) para la cobertura.
estadisticos <- function(x) {
  x <- round(x[x > 0])
  n <- sum(x); f1 <- sum(x == 1); f2 <- sum(x == 2)
  f0 <- (n - 1) / n * if (f2 > 0) f1^2 / (2 * f2) else f1 * (f1 - 1) / 2     # Chao1
  A <- if (f1 > 0) (if (f0 > 0) n * f0 / (n * f0 + f1) else 0) else 1
  sxx <- sum(x * (x - 1)); obs <- hill(x)
  # Shannon asintótico (Chao et al., 2013)
  h <- sum(sapply(x, function(v) if (v < n) v / n * sum(1 / (v:(n - 1))) else 0))
  if (f1 > 0 && A > 0) { j <- 1:199999; h <- h + f1 / n * sum(A^j / (n - 1 + j)) }
  list(x = x, n = n, S = length(x), f1 = f1, f0 = f0, A = A, sxx = sxx, q1 = obs[["q1"]],
       asintotica = c(length(x) + f0, max(exp(h), obs[["q1"]]), if (sxx > 0) max(n * (n - 1) / sxx, obs[["q2"]]) else obs[["q2"]]))
}

# Diversidad de orden q esperada con m individuos (m entero)
diversidad <- function(e, q, m) {
  n <- e$n; x <- e$x
  if (m <= 0) return(0)
  if (q == 2) return(1 / (1 / m + (1 - 1 / m) * e$sxx / (n * (n - 1))))
  if (m > n) {
    f <- if (e$f0 > 0) 1 - e$A^(m - n) else 0
    return(if (q == 0) e$S + e$f0 * f else e$q1 + (e$asintotica[2] - e$q1) * f)
  }
  if (q == 0) return(sum(1 - exp(lchoose(n - x, m) - lchoose(n, m))))
  k <- 1:m
  fk <- rowSums(sapply(x, function(v) exp(lchoose(v, k) + lchoose(n - v, m - k) - lchoose(n, m))) |> matrix(nrow = m))
  exp(-sum(k / m * log(k / m) * fk))
}

cobertura <- function(e, m) {
  if (m <= 0) return(0)
  if (m < e$n) return(1 - sum(e$x / e$n * exp(lchoose(e$n - e$x, m) - lchoose(e$n - 1, m))))
  1 - e$f1 / e$n * e$A^(m - e$n + 1)
}

# Individuos con los que se alcanza la cobertura C (puede no ser entero)
m_para_cobertura <- function(e, C) {
  if (C >= cobertura(e, e$n)) {
    if (e$f1 == 0 || e$A <= 0 || e$A >= 1) return(e$n)
    return(e$n + max(0, (log(e$n / e$f1) + log(1 - C)) / log(e$A) - 1))
  }
  cob <- sapply(0:e$n, function(m) cobertura(e, m))
  i <- which(cob >= C)[1]
  i - 2 + (C - cob[i - 1]) / (cob[i] - cob[i - 1])
}

# Como diversidad(), pero interpola en línea recta si m no es entero
diversidad_en <- function(e, q, m) {
  a <- floor(m); r <- m - a
  if (r < 1e-9) diversidad(e, q, a) else (1 - r) * diversidad(e, q, a) + r * diversidad(e, q, a + 1)
}

# Las curvas necesitan al menos dos individuos por sitio.
E <- lapply(as.data.frame(sitios[, colSums(round(sitios)) > 1, drop = FALSE]), estadisticos)

# Comparación con el mismo número de individuos
n <- sapply(E, `[[`, "n")
m <- min(max(n), 2 * min(n))
cat("\nDiversidad con el mismo esfuerzo, m =", m, "\n")
print(round(t(sapply(E, function(e) c(n = e$n, cobertura = cobertura(e, e$n),
  q0 = diversidad(e, 0, m), q1 = diversidad(e, 1, m), q2 = diversidad(e, 2, m)))), 4))

# Comparación con la misma cobertura: la menor que se alcanza al duplicar cada muestra
C <- min(sapply(E, function(e) cobertura(e, 2 * e$n)))
cat("\nDiversidad con la misma cobertura, C =", round(C, 4), "\n")
print(round(t(sapply(E, function(e) { k <- m_para_cobertura(e, C)
  c(m = k, q0 = diversidad_en(e, 0, k), q1 = diversidad_en(e, 1, k), q2 = diversidad_en(e, 2, k)) })), 4))

# %% Partición alfa, beta y gamma
# gamma = alfa * beta (Jost, 2007). Cada columna pesa igual; beta va de 1 (idénticas) a N (sin especies en común).
particion <- function(tabla) {
  P <- sweep(as.matrix(tabla), 2, colSums(tabla), "/"); N <- ncol(P); media <- rowMeans(P)
  H <- function(p) -sum(p[p > 0] * log(p[p > 0]))
  alfa <- c(mean(colSums(P > 0)), exp(mean(apply(P, 2, H))), 1 / mean(colSums(P^2)))
  gamma <- c(sum(media > 0), exp(H(media)), 1 / sum(media^2))
  beta <- gamma / alfa
  data.frame(alfa, beta, gamma, recambio = (beta - 1) / (N - 1), row.names = c("q0", "q1", "q2"))
}
if (ncol(sitios) > 1) { cat("\nPartición entre sitios\n"); print(round(particion(sitios), 4)) }
for (s in nombres) {
  r <- datos[, SITIO == s & colSums(datos) > 0, drop = FALSE]
  if (ncol(r) > 1) { cat("\nPartición entre las réplicas de", s, "\n"); print(round(particion(r), 4)) }
}

# %% Curvas de rango-abundancia
# Ajustes de Poisson, los mismos de vegan::radfit(). El menor AIC indica el modelo que mejor describe los datos.
rango <- function(x) {
  x <- sort(x[x > 0], decreasing = TRUE); S <- length(x); J <- sum(x); r <- seq_len(S)
  aic <- function(mu, k) -2 * sum(x * log(mu) - mu - lgamma(x + 1)) + 2 * k
  barra <- J / S * rev(cumsum(1 / rev(r)))
  geo <- function(a) J * a * (1 - a)^(r - 1)
  a <- optimize(function(a) aic(geo(a), 1), c(1e-6, 1 - 1e-6), tol = 1e-10)$minimum
  ln <- suppressWarnings(fitted(glm(x ~ I(-qnorm(ppoints(S))), family = poisson)))
  fisher <- if (J > S && S > 1) uniroot(function(a) a * log(1 + J / a) - S, c(1e-6, 1e6), tol = 1e-10)$root else NA
  c(`barra fraccionada` = aic(barra, 0), `serie geométrica` = aic(geo(a), 1), lognormal = aic(ln, 2), `alfa de Fisher` = fisher)
}
cat("\nRango-abundancia: AIC de cada modelo y alfa de Fisher\n")
con_datos <- colSums(sitios > 0) >= 3
print(round(t(apply(sitios[, con_datos, drop = FALSE], 2, rango)), 4))

# %% Figuras con R base
op <- par(mfrow = c(1, 2)); colores <- seq_along(E) + 1
curvas <- lapply(E, function(e) { ms <- sort(unique(c(round(seq(1, 2 * e$n, length.out = 41)), e$n)))
  data.frame(m = ms, D = sapply(ms, function(k) diversidad(e, 0, k)), extra = ms > e$n) })
plot(NULL, xlim = c(0, max(2 * n)), ylim = c(0, max(sapply(curvas, function(k) max(k$D))) * 1.05),
     xlab = "Número de individuos", ylab = "Riqueza (q = 0)")
for (i in seq_along(curvas)) {
  k <- curvas[[i]]; lines(k$m[k$m <= n[i]], k$D[k$m <= n[i]], col = colores[i], lwd = 2)
  lines(k$m[k$m >= n[i]], k$D[k$m >= n[i]], col = colores[i], lwd = 2, lty = 2); points(n[i], E[[i]]$S, col = colores[i], pch = 19)
}
legend("bottomright", names(E), col = colores, lwd = 2, bty = "n")
plot(NULL, xlim = c(1, max(colSums(sitios > 0))), ylim = c(100 / max(n), 100), log = "y",
     xlab = "Rango de la especie", ylab = "Abundancia relativa (%)")
for (i in seq_along(E)) { x <- sort(E[[i]]$x, decreasing = TRUE); lines(seq_along(x), 100 * x / sum(x), type = "b", pch = 19, col = colores[i]) }
par(op)

# %% Intervalos de confianza con iNEXT (opcional)
# Bootstrap de 50 remuestreos. También acepta incidencia por réplica, que no asume individuos independientes.
if (requireNamespace("iNEXT", quietly = TRUE)) {
  library(iNEXT)
  set.seed(2027)
  conteos <- lapply(E, `[[`, "x")
  salida <- iNEXT(conteos, q = c(0, 1, 2), datatype = "abundance")
  print(salida$AsyEst)
  print(estimateD(conteos, q = c(0, 1, 2), datatype = "abundance", base = "coverage"))
  if (requireNamespace("ggplot2", quietly = TRUE)) print(ggiNEXT(salida, type = 1, facet.var = "Order.q"))
  if (all(table(SITIO) >= 3)) {
    incidencia <- lapply(setNames(nombres, nombres), function(s) (as.matrix(datos[, SITIO == s]) > 0) * 1)
    print(iNEXT(incidencia, q = 0, datatype = "incidence_raw")$AsyEst)
  }
}

# %% Comprobación con vegan (opcional)
if (requireNamespace("vegan", quietly = TRUE)) {
  print(vegan::renyi(t(sitios), scales = c(0, 1, 2), hill = TRUE))
  print(vegan::fisher.alpha(t(sitios)))
  for (s in nombres[con_datos]) { cat("\n", s, "\n"); print(vegan::radfit(round(sitios[, s]))) }
}
