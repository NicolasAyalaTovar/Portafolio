"""Biomasa de insectos a partir de la abundancia y la longitud corporal.

Reproduce la calculadora de La Colmena: https://lacolmena.site/herramientas.html#biomasa
Necesita pandas, numpy, scipy y matplotlib. Licencia: CC BY 4.0, Nicolás Ayala Tovar.

    biomasa = n × a × l^b        (n: individuos, l: longitud en mm, biomasa en mg de peso seco)
"""
# %% Datos
# Una fila por especie: especie, n (individuos), l (longitud en mm) y orden.
# FUENTE: "rogers", "gruner", "sabo", "sample" o "propia" (en ese caso se usa PROPIA = a, b).
import os
import numpy as np
import pandas as pd
from scipy import stats

# >>> DATOS
CARPETA = "../datos/" if os.path.exists("../datos/ejemplo_biomasa.csv") else "https://lacolmena.site/reproducible/datos/"
datos = pd.read_csv(CARPETA + "ejemplo_biomasa.csv")
ecuaciones = pd.read_csv(CARPETA + "ecuaciones_biomasa.csv")
FUENTE = "gruner"
PROPIA = (0.0305, 2.62)
# <<< DATOS

# %% Funciones
# Si la fuente no tiene ecuación para un orden, se usa su ecuación general ("Insecta").
# El intervalo de predicción del 95 % solo existe para Gruner (2003), que publicó los errores.
def coeficientes(fuente, orden):
    if fuente == "propia":
        return pd.Series({"grupo": "Insecta", "a": PROPIA[0], "b": PROPIA[1]})
    t = ecuaciones[ecuaciones["fuente"] == fuente].set_index("grupo", drop=False)
    return t.loc[orden if orden in t.index else "Insecta"]

def estimar(n, l, orden, fuente):
    e = coeficientes(fuente, orden)
    masa = n * e["a"] * l ** e["b"]
    bajo = alto = np.nan
    if pd.notna(e.get("see")) and l > 0:
        gl = e["n"] - 2
        x_media = np.sqrt(max(0, (e["ee_lna"] ** 2 - e["see"] ** 2 / e["n"]) / e["ee_b"] ** 2))
        error = np.sqrt(e["see"] ** 2 * (1 + 1 / e["n"]) + e["ee_b"] ** 2 * (np.log(l) - x_media) ** 2)
        t = stats.t.ppf(0.975, gl)
        bajo, alto = masa * np.exp(-t * error), masa * np.exp(t * error)
    fuera = pd.notna(e.get("l_min")) and not (e["l_min"] <= l <= e["l_max"])
    return pd.Series({"grupo_usado": e["grupo"], "a": e["a"], "b": e["b"], "biomasa_mg": masa,
                      "ic95_inf": bajo, "ic95_sup": alto, "fuera_de_rango": fuera})

def calcular(datos, fuente):
    orden = datos["orden"].fillna("") if "orden" in datos else pd.Series("", index=datos.index)
    filas = [estimar(n, l, o, fuente) for n, l, o in zip(datos["n"], datos["l"], orden)]
    return pd.concat([datos.reset_index(drop=True), pd.DataFrame(filas)], axis=1)

# %% Resultados por especie
# Los límites del total suman los de cada especie: suponen que todos los errores van en la misma dirección.
resultado = calcular(datos, FUENTE)
print(resultado.round(4).to_string(index=False))
total = resultado[["biomasa_mg", "ic95_inf", "ic95_sup"]].sum(min_count=1)
print("\nTotal (mg):", total.round(4).to_dict())

# %% ¿Cuánto cambia el total con otra ecuación?
comparacion = pd.Series({f: calcular(datos, f)["biomasa_mg"].sum() for f in ["rogers", "gruner", "sabo", "sample"]})
print("\nTotal según cada fuente (mg):")
print(comparacion.round(4).to_string())

# %% Figura
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(7, 0.5 * len(resultado) + 1.5))
ax.barh(resultado["especie"], resultado["biomasa_mg"], color="#f2a900")
con_ic = resultado["ic95_inf"].notna()
ax.hlines(resultado["especie"][con_ic], resultado["ic95_inf"][con_ic], resultado["ic95_sup"][con_ic], color="#1d1712")
ax.invert_yaxis()
ax.set_xlabel("Biomasa (mg de peso seco)")
fig.tight_layout()
fig.savefig("biomasa.png", dpi=200)
resultado.to_csv("biomasa_resultados.csv", index=False)
