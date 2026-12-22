"""Pruebas de segmentación y aprendizaje con Python estándar, sin llamadas a un modelo."""
import json
from math import exp, log
from pathlib import Path

MUESTRA = json.loads(Path(__file__).with_name("casa.json").read_text(encoding="utf-8"))


def g(*fragmentos):
    """Conserva orden y espacios, ignora fronteras entre fragmentos de texto."""
    return "".join(fragmentos)


def canonica(*fragmentos):
    """Consulta solo las cadenas medidas en casa.json. No imita el algoritmo BPE."""
    texto = g(*fragmentos)
    for muestra in MUESTRA["ejemplos"]:
        if texto == muestra["texto"]:
            return muestra["ids"]
    raise ValueError(f"Texto fuera de la muestra: {texto!r}")


def paso(pesos, objetivo=0):
    """Dos logits iguales a la fila consultada. Descenso de gradiente con tasa 1."""
    a, b = pesos
    p = 1 / (1 + exp(b - a))
    gradiente = (p - (objetivo == 0), 1 - p - (objetivo == 1))
    return tuple(x - dx for x, dx in zip(pesos, gradiente))


def aprendizaje(n=3):
    fila = (0.0, 0.0)
    historial = []
    for i in range(n + 1):
        p = 1 / (1 + exp(fila[1] - fila[0]))
        historial.append(dict(paso=i, fila=fila, p_azul=p, perdida=-log(p)))
        fila = paso(fila)
    return historial


def comparar():
    # Solo los IDs están medidos. Son vectores inventados para un contraejemplo.
    tabla = {"c": (1, 0), "asa": (0, 1), "ca": (2, 0), "sa": (1, 1)}
    casos = []
    for partes in [("c", "asa"), ("ca", "sa")]:
        a, b = partes
        casos.append(dict(partes=partes, texto=g(a, b),
                          ids_separados=canonica(a) + canonica(b),
                          ids_juntos=canonica(a, b),
                          suma_de_aula=[x + y for x, y in zip(tabla[a], tabla[b])]))
    return casos


def verificar_tokenizador():
    """Opción con tiktoken instalado y el vocabulario disponible localmente o por red."""
    import tiktoken
    enc = tiktoken.get_encoding(MUESTRA["codificacion"])
    for ejemplo in MUESTRA["ejemplos"]:
        ids = enc.encode(ejemplo["texto"])
        piezas = [enc.decode_single_token_bytes(i).decode("utf-8") for i in ids]
        if ids != ejemplo["ids"] or piezas != ejemplo["piezas"]:
            raise ValueError(f"Ha cambiado la codificación de {ejemplo['texto']!r}")
    for caso in comparar():
        if enc.decode(caso["ids_separados"]) != caso["texto"]:
            raise ValueError("Reconstrucción distinta")
    print(tiktoken.__version__, enc.name, "· muestra verificada")


if __name__ == "__main__":
    for ejemplo in MUESTRA["ejemplos"]:
        print(repr(ejemplo["texto"]), ejemplo["piezas"], ejemplo["ids"])
    for caso in comparar():
        print(caso)
    for paso_fila in aprendizaje():
        print(paso_fila)
