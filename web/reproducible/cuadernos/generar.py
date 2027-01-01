"""Arma los cuadernos de esta carpeta a partir de ../python/*.py y ../R/*.R.

Los scripts son la única fuente: edítalos allí y ejecuta  python generar.py
Cada bloque "# %% Título" se convierte en un título, sus comentarios iniciales en texto y el resto en código.
"""
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
TITULOS = {"biomasa": "Biomasa de insectos", "diversidad": "Diversidad de insectos con números de Hill"}
COLAB = "https://colab.research.google.com/github/NicolasAyalaTovar/Portafolio/blob/main/web/reproducible/cuadernos/"


def bloques(texto):
    """Separa el encabezado y la lista de (título, explicación, código)."""
    encabezado, *resto = re.split(r"^# %% ", texto, flags=re.M)
    salida = []
    for b in resto:
        titulo, _, cuerpo = b.partition("\n")
        lineas = cuerpo.strip("\n").split("\n")
        k = 0
        while k < len(lineas) and lineas[k].startswith("# ") and not lineas[k].startswith("# >>>"):
            k += 1
        explicacion = " ".join(x[2:].strip() for x in lineas[:k])
        codigo = "\n".join(x for x in lineas[k:] if not re.match(r"# (>>>|<<<) DATOS", x)).strip("\n")
        salida.append((titulo.strip(), explicacion, codigo))
    return encabezado, salida


def introduccion(nombre, lenguaje):
    return (f"Este cuaderno repite en {lenguaje} los cálculos de la herramienta de "
            f"[La Colmena](https://lacolmena.site/herramientas.html#{nombre}) con los datos de ejemplo. "
            "Para usar los tuyos, cambia el primer bloque de código.\n\n"
            "Licencia: CC BY 4.0, Nicolás Ayala Tovar.")


def celda(tipo, texto):
    c = {"cell_type": tipo, "metadata": {}, "source": texto.splitlines(keepends=True)}
    return {**c, "execution_count": None, "outputs": []} if tipo == "code" else c


for nombre, titulo in TITULOS.items():
    _, partes = bloques((AQUI / f"../python/{nombre}.py").read_text(encoding="utf-8"))
    celdas = [celda("markdown", f"# {titulo}\n\n[![Abrir en Colab](https://colab.research.google.com/assets/colab-badge.svg)]"
                                f"({COLAB}{nombre}.ipynb)\n\n{introduccion(nombre, 'Python')}")]
    for t, e, c in partes:
        celdas += [celda("markdown", f"## {t}" + (f"\n\n{e}" if e else "")), celda("code", c)]
    for i, c in enumerate(celdas):
        c["id"] = f"{nombre}-{i}"
    cuaderno = {"cells": celdas, "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
                                              "language_info": {"name": "python"}}, "nbformat": 4, "nbformat_minor": 5}
    (AQUI / f"{nombre}.ipynb").write_text(json.dumps(cuaderno, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")

    _, partes = bloques((AQUI / f"../R/{nombre}.R").read_text(encoding="utf-8"))
    rmd = [f'---\ntitle: "{titulo}"\nauthor: "Nicolás Ayala Tovar, La Colmena"\nlang: es\noutput:\n  html_document:\n    toc: true\n---\n',
           introduccion(nombre, "R") + "\n"]
    for t, e, c in partes:
        rmd.append(f"## {t}\n\n" + (f"{e}\n\n" if e else "") + f"```{{r, warning=FALSE, message=FALSE}}\n{c}\n```\n")
    (AQUI / f"{nombre}.Rmd").write_text("\n".join(rmd), encoding="utf-8", newline="\n")
