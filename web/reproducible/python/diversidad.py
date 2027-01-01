"""Diversidad de insectos con números de Hill.

Reproduce la herramienta de La Colmena: https://lacolmena.site/herramientas.html#diversidad
Necesita pandas, numpy y matplotlib. Licencia: CC BY 4.0, Nicolás Ayala Tovar.

Calcula números de Hill, rarefacción y extrapolación por tamaño y por cobertura,
partición alfa, beta y gamma, y curvas de rango-abundancia con tres modelos.
"""
# %% Datos
# Matriz de especies (filas) por muestras (columnas), con el número de individuos.
# SITIO dice a qué sitio pertenece cada columna. Las réplicas se nombran Sitio_1, Sitio_2...
import os
import re
from math import lgamma, log, exp
import numpy as np
import pandas as pd

# >>> DATOS
CARPETA = "../datos/" if os.path.exists("../datos/ejemplo_replicas.csv") else "https://lacolmena.site/reproducible/datos/"
datos = pd.read_csv(CARPETA + "ejemplo_replicas.csv", index_col=0).fillna(0)
SITIO = {c: re.sub(r"_[A-Za-z]*\d+$", "", c) for c in datos.columns}
# <<< DATOS

# Las muestras sin individuos no aportan información.
datos = datos.loc[:, datos.sum() > 0]
# Las réplicas de un mismo sitio se suman para las curvas y los números de Hill del sitio.
sitios = datos.T.groupby(pd.Series(SITIO), sort=False).sum().T

# %% Números de Hill observados
def hill(x):
    p = np.asarray([v for v in x if v > 0], float)
    p = p / p.sum()
    return pd.Series({"N": sum(x), "q0": len(p), "q1": np.exp(-(p * np.log(p)).sum()), "q2": 1 / (p ** 2).sum()})

print("Números de Hill por sitio")
print(sitios.apply(hill).T.round(4).to_string())
if datos.shape[1] > sitios.shape[1]:
    por_replica = datos.apply(hill).T
    print("\nMedia y desviación estándar entre réplicas")
    print(por_replica.groupby(pd.Series(SITIO), sort=False).agg(["mean", "std"]).round(4).to_string())

# %% Rarefacción, extrapolación y cobertura
# Chao et al. (2014) para la diversidad; Chao y Jost (2012) para la cobertura.
def lchoose(n, k):
    return lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1) if 0 <= k <= n else -np.inf

class Sitio:
    def __init__(self, abundancias):
        self.x = [int(round(v)) for v in abundancias if round(v) > 0]
        self.n, self.S = sum(self.x), len(self.x)
        n, f1, f2 = self.n, self.x.count(1), self.x.count(2)
        self.f1 = f1
        self.f0 = (n - 1) / n * (f1 ** 2 / (2 * f2) if f2 else f1 * (f1 - 1) / 2)     # Chao1
        self.A = (n * self.f0 / (n * self.f0 + f1) if self.f0 else 0) if f1 else 1
        self.sxx = sum(v * (v - 1) for v in self.x)
        _, _, self.q1, self.q2 = hill(self.x)
        # Shannon asintótico (Chao et al., 2013)
        h = sum(v / n * sum(1 / j for j in range(v, n)) for v in self.x)
        if f1 and self.A:
            j = np.arange(1, 200000)
            h += f1 / n * (self.A ** j / (n - 1 + j)).sum()
        self.asintotica = {0: self.S + self.f0, 1: max(exp(h), self.q1),
                           2: max(n * (n - 1) / self.sxx, self.q2) if self.sxx else self.q2}

    def diversidad(self, q, m):
        """Diversidad de orden q esperada con m individuos (m entero)."""
        n, x = self.n, self.x
        if m <= 0:
            return 0.0
        if q == 2:
            return 1 / (1 / m + (1 - 1 / m) * self.sxx / (n * (n - 1)))
        if m > n:
            f = 1 - self.A ** (m - n) if self.f0 else 0
            return self.S + self.f0 * f if q == 0 else self.q1 + (self.asintotica[1] - self.q1) * f
        lc = lchoose(n, m)
        if q == 0:
            return sum(1 - exp(lchoose(n - v, m) - lc) for v in x)
        h = 0
        for k in range(1, m + 1):
            fk = sum(exp(lchoose(v, k) + lchoose(n - v, m - k) - lc) for v in x if k <= v)
            h -= k / m * log(k / m) * fk
        return exp(h)

    def cobertura(self, m):
        n = self.n
        if m <= 0:
            return 0.0
        if m < n:
            lc = lchoose(n - 1, m)
            return 1 - sum(v / n * exp(lchoose(n - v, m) - lc) for v in self.x)
        return 1 - self.f1 / n * self.A ** (m - n + 1)

    def m_para_cobertura(self, C):
        """Individuos con los que se alcanza la cobertura C (puede no ser entero)."""
        n = self.n
        if C >= self.cobertura(n):
            if not self.f1 or not 0 < self.A < 1:
                return n
            return n + max(0, (log(n / self.f1) + log(1 - C)) / log(self.A) - 1)
        m = next(m for m in range(1, n + 1) if self.cobertura(m) >= C)
        a, b = self.cobertura(m - 1), self.cobertura(m)
        return m - 1 + (C - a) / (b - a)

    def diversidad_en(self, q, m):
        """Como diversidad(), pero interpola en línea recta si m no es entero."""
        a = int(m)
        r = m - a
        return self.diversidad(q, a) if r < 1e-9 else (1 - r) * self.diversidad(q, a) + r * self.diversidad(q, a + 1)

# Las curvas necesitan al menos dos individuos por sitio.
S = {s: Sitio(sitios[s]) for s in sitios if round(sitios[s]).sum() > 1}

# Comparación con el mismo número de individuos
m = min(max(s.n for s in S.values()), 2 * min(s.n for s in S.values()))
print(f"\nDiversidad con el mismo esfuerzo, m = {m}")
print(pd.DataFrame({k: {"n": s.n, "cobertura": s.cobertura(s.n), **{f"q{q}": s.diversidad(q, m) for q in (0, 1, 2)}}
                    for k, s in S.items()}).T.round(4).to_string())

# Comparación con la misma cobertura: la menor que se alcanza al duplicar cada muestra
C = min(s.cobertura(2 * s.n) for s in S.values())
print(f"\nDiversidad con la misma cobertura, C = {C:.4f}")
print(pd.DataFrame({k: {"m": s.m_para_cobertura(C), **{f"q{q}": s.diversidad_en(q, s.m_para_cobertura(C)) for q in (0, 1, 2)}}
                    for k, s in S.items()}).T.round(4).to_string())

# %% Partición alfa, beta y gamma
# gamma = alfa × beta (Jost, 2007). Cada columna pesa igual; beta va de 1 (idénticas) a N (sin especies en común).
def particion(tabla):
    P = (tabla / tabla.sum()).to_numpy()
    N = P.shape[1]
    H = lambda p: -(p[p > 0] * np.log(p[p > 0])).sum()
    media = P.mean(axis=1)
    alfa = [(P > 0).sum(axis=0).mean(), np.exp(np.mean([H(p) for p in P.T])), 1 / (P ** 2).sum(axis=0).mean()]
    gamma = [(media > 0).sum(), np.exp(H(media)), 1 / (media ** 2).sum()]
    t = pd.DataFrame({"alfa": alfa, "gamma": gamma}, index=["q0", "q1", "q2"])
    t["beta"] = t["gamma"] / t["alfa"]
    t["recambio"] = (t["beta"] - 1) / (N - 1)
    return t[["alfa", "beta", "gamma", "recambio"]]

if sitios.shape[1] > 1:
    print("\nPartición entre sitios")
    print(particion(sitios).round(4).to_string())
for s in sitios:
    columnas = [c for c in datos if SITIO[c] == s and datos[c].sum() > 0]
    if len(columnas) > 1:
        print(f"\nPartición entre las réplicas de {s}")
        print(particion(datos[columnas]).round(4).to_string())

# %% Curvas de rango-abundancia
# Ajustes de Poisson, los mismos de vegan::radfit en R. El menor AIC indica el modelo que mejor describe los datos.
from scipy.optimize import brentq, minimize_scalar
from scipy.stats import norm, poisson

def rango(x):
    x = np.sort(np.asarray([v for v in x if v > 0], float))[::-1]
    s, j, r = len(x), x.sum(), np.arange(1, len(x) + 1)
    aic = lambda mu, k: -2 * (x * np.log(mu) - mu - np.array([lgamma(v + 1) for v in x])).sum() + 2 * k
    barra = j / s * np.cumsum(1 / r[::-1])[::-1]
    geo = lambda a: j * a * (1 - a) ** (r - 1)
    alfa = minimize_scalar(lambda a: aic(geo(a), 1), bounds=(1e-6, 1 - 1e-6), method="bounded", options={"xatol": 1e-10}).x
    c = 3 / 8 if s <= 10 else 1 / 2
    Z = np.column_stack([np.ones(s), -norm.ppf((r - c) / (s + 1 - 2 * c))])
    eta = np.log(x + 0.1)
    for _ in range(100):                       # regresión de Poisson
        mu = np.exp(eta)
        beta = np.linalg.solve(Z.T @ (mu[:, None] * Z), Z.T @ (mu * (eta + (x - mu) / mu)))
        eta = Z @ beta
    modelos = {"barra fraccionada": barra, "serie geométrica": geo(alfa), "lognormal": np.exp(eta)}
    fisher = brentq(lambda a: a * np.log(1 + j / a) - s, 1e-6, 1e6) if j > s > 1 else np.nan
    return x, modelos, {"barra fraccionada": aic(barra, 0), "serie geométrica": aic(geo(alfa), 1),
                        "lognormal": aic(np.exp(eta), 2)}, fisher

print("\nRango-abundancia: AIC de cada modelo y alfa de Fisher")
print(pd.DataFrame({s: {**rango(sitios[s])[2], "alfa de Fisher": rango(sitios[s])[3]} for s in sitios
                    if (sitios[s] > 0).sum() >= 3}).T.round(4).to_string())

# %% Figuras
import matplotlib.pyplot as plt

fig, ejes = plt.subplots(1, 3, figsize=(15, 4.5))
for s, e in S.items():
    ms = sorted({int(round(v)) for v in np.linspace(1, 2 * e.n, 41)} | {e.n})
    y, cob = [e.diversidad(0, v) for v in ms], [e.cobertura(v) for v in ms]
    k = ms.index(e.n)
    for eje, xs in ((ejes[0], ms), (ejes[1], cob)):
        linea, = eje.plot(xs[:k + 1], y[:k + 1], label=s)
        eje.plot(xs[k:], y[k:], "--", color=linea.get_color())
        eje.plot(xs[k], y[k], "o", color=linea.get_color())
    x = np.sort(sitios[s][sitios[s] > 0])[::-1]
    ejes[2].plot(range(1, len(x) + 1), 100 * x / x.sum(), "o-", label=s)
ejes[0].set(xlabel="Número de individuos", ylabel="Riqueza (q = 0)")
ejes[1].set(xlabel="Cobertura de la muestra", ylabel="Riqueza (q = 0)")
ejes[2].set(xlabel="Rango de la especie", ylabel="Abundancia relativa (%)", yscale="log")
ejes[0].legend()
fig.tight_layout()
fig.savefig("diversidad.png", dpi=200)
