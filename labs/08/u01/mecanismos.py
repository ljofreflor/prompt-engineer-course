"""Mecanismos de 08/U1. Solo Python estándar. Los números pequeños son de aula."""
from __future__ import annotations

from collections import Counter
from itertools import accumulate
from math import exp, fsum, isclose, isfinite, log, sqrt
import re

# Corpus sintético, independiente de los documentos que se puntúan. Sin tokens especiales.
CORPUS = """Se aprobaron $180.000 para las resmas. El monto aprobado fue $180.000.
La compra de tóner fue autorizada. Se aprobaron $225.000. El subtotal fue $225.000.
El monto aprobado fue $180.000. Total aprobado $225.000. La orden fue aprobada.
El pago fue aprobado. La fecha de emisión y el folio de la orden constan en el documento."""
PREFIJO = ("Se aprobaron {monto} para las resmas y, tras revisar el tóner, "
           "el subtotal y el IVA, el monto aprobado fue ")
MONTOS = ("$180.000", "$225.000")


def fusionar(ids, par, nuevo):
    """Sustituye pares contiguos sin solapar, de izquierda a derecha."""
    resultado = []
    i = 0
    while i < len(ids):
        if tuple(ids[i:i + 2]) == par:
            resultado.append(nuevo)
            i += 2
        else:
            resultado.append(ids[i])
            i += 1
    return resultado


class Tokenizador:
    """BPE sobre bytes. Cada fusión añade un ID. Cero fusiones da el control UTF-8."""
    def __init__(self, n):
        self.vocab = [bytes([i]) for i in range(256)]
        self.fusiones = []
        partes = self.partir(CORPUS)
        for _ in range(n):
            pares = Counter(par for p in partes for par in zip(p, p[1:]))
            if not pares:
                break
            # Empates reproducibles por orden numérico de los IDs.
            a, b = min(pares, key=lambda par: (-pares[par], par))
            nuevo = len(self.vocab)
            self.fusiones.append((a, b))
            self.vocab.append(self.vocab[a] + self.vocab[b])
            partes = [fusionar(p, (a, b), nuevo) for p in partes]
        self.nombre = f"UAI-bytes-{len(self.fusiones)}-v1"

    @staticmethod
    def partir(texto):
        # Separa palabras, grupos de hasta tres dígitos y otros caracteres.
        partes = re.findall(r"[^\W\d_]+|\d{1,3}|.", texto, re.DOTALL)
        return [list(p.encode("utf-8")) for p in partes]

    def codificar(self, texto):
        resultado = []
        for parte in self.partir(texto):
            for nuevo, par in enumerate(self.fusiones, 256):
                if len(parte) < 2:
                    break
                parte = fusionar(parte, par, nuevo)
            resultado.extend(parte)
        return resultado

    def piezas(self, ids):
        # Un byte aislado de una tilde puede ser UTF-8 incompleto. Se muestra en hex.
        return [self.vocab[i].decode("utf-8", errors="backslashreplace") for i in ids]

    def reconstruir(self, ids):
        return b"".join(self.vocab[i] for i in ids).decode("utf-8")


BYTE, BPE = Tokenizador(0), Tokenizador(64)


def transiciones(palabra, vocales):
    clases = "".join("V" if c in vocales else "C" for c in palabra)
    pares = Counter(a + b for a, b in zip(clases, clases[1:]))
    return dict(clases=clases, pares=dict(pares),
                cv=pares["CV"], con_sucesora=pares["CV"] + pares["CC"],
                vv=pares["VV"], vocales_con_sucesora=pares["VV"] + pares["VC"])


def frecuencias_oneguin():
    """Cálculo con los recuentos de Márkov (1913), traducción de 2006, pp. 594, 596 y 597."""
    letras, vocales, vv, cc = 20_000, 8_638, 1_104, 3_827
    # El fragmento comienza y termina en C. Cada V tiene antecesora y sucesora.
    cv = vocales - vv
    return dict(letras=letras, vocales=vocales, vv=vv, cc=cc, cv=cv, vc=cv,
                p_vocal=vocales / letras, p_vocal_tras_c=cv / (cv + cc),
                p_vocal_tras_v=vv / vocales,
                vvv=115, ccc=505, p_vocal_tras_vv=115 / vv, p_c_tras_cc=505 / cc)


def trigrama():
    """Tabla fija de aula. Antes y después del signo $, conserva el contexto de dos IDs."""
    continuaciones = [MONTOS[0], MONTOS[0], MONTOS[1]]
    muestras = [BPE.codificar("fue " + importe) for importe in continuaciones]
    prefijos = [BPE.codificar(PREFIJO.format(monto=m)) for m in MONTOS]
    pasos = []
    for extra in ("", "$"):
        historias = [p + BPE.codificar(extra) for p in prefijos]
        sufijo = historias[0][-2:]
        assert historias[0] != historias[1] and historias[1][-2:] == sufijo
        conteos = Counter(m[i] for m in muestras for i in range(2, len(m)) if m[i-2:i] == sufijo)
        assert sum(conteos.values()) == len(muestras)
        pasos.append(dict(sufijo=BPE.piezas(sufijo), ids=sufijo,
                          conteos={BPE.piezas([i])[0]: n for i, n in conteos.items()},
                          probabilidades={BPE.piezas([i])[0]: n / len(muestras) for i, n in conteos.items()}))
    return dict(corpus=continuaciones, prefijos_ids=prefijos, pasos=pasos,
                respuestas=[BPE.piezas(BPE.codificar(m)) for m in MONTOS])


def softmax(puntajes):
    """Restar el máximo mantiene los cocientes y evita desbordar la exponencial."""
    mayor = max(puntajes)
    masas = [exp(x - mayor) for x in puntajes]
    return [m / fsum(masas) for m in masas]


# OC-2041: subtotal, aprobación y la respuesta que ya está escrita al entrenar.
CLAVES = (0.0, log(2), 9.0)
VALORES = (4, 10, 100)


def atencion(fila=2, claves=CLAVES, valores=VALORES, causal=True, posicion=False, q=1):
    """Una cabeza con una coordenada por vector. La primera fila es la 1."""
    if not 1 <= fila <= len(claves) or len(claves) != len(valores):
        raise ValueError("Revisa la fila y los pares clave-valor")
    dk = 1
    puntajes = []
    for j, k in enumerate(claves, start=1):
        # Control de posición sintético. Esta bonificación no reproduce la señal de Vaswani.
        extra = log(2) if posicion and j == 2 else 0.0
        mascara = -float("inf") if causal and j > fila else 0.0
        puntajes.append(q * k / sqrt(dk) + extra + mascara)
    pesos = softmax(puntajes)
    salida = fsum(p * v for p, v in zip(pesos, valores))
    return dict(pesos=pesos, salida=salida)


def consultar_orden(q):
    """Láminas 41 y 42. Cada pista aporta una señal interna, no una cantidad en CLP."""
    return atencion(claves=CLAVES[:2], valores=VALORES[:2], q=q)


def controles():
    permuta = dict(claves=(CLAVES[1], CLAVES[0], CLAVES[2]), valores=(VALORES[1], VALORES[0], VALORES[2]))
    return {
        "referencia": atencion(),
        "solo_valor_futuro": atencion(valores=(*VALORES[:2], 1000)),
        "solo_sin_mascara": atencion(causal=False),
        "consulta_subtotal": atencion(q=-1),
        "permutada": atencion(**permuta),
        "con_posicion": atencion(posicion=True),
        "con_posicion_permutada": atencion(posicion=True, **permuta),
        "fila_1": atencion(fila=1),
        "fila_1_permutada": atencion(fila=1, **permuta),
    }


LOGITS = tuple(log(p) for p in (0.60, 0.25, 0.10, 0.05))
CONFIGS = ((1, 0.80), (2, 0.80), (1, 0.90))


def nucleo(temperatura, p, logits=LOGITS):
    """Aplica temperatura antes del corte. Empates a favor del primer índice."""
    if not isfinite(temperatura) or temperatura <= 0 or not 0 < p <= 1:
        raise ValueError("Usa T positiva y 0 < p ≤ 1. La vía voraz se calcula aparte.")
    probs = softmax([(z - max(logits)) / temperatura for z in logits])
    orden = sorted(range(len(probs)), key=probs.__getitem__, reverse=True)
    acumuladas = list(accumulate(probs[i] for i in orden))
    k = next(i + 1 for i, masa in enumerate(acumuladas)
             if masa >= p or isclose(masa, p, abs_tol=1e-15, rel_tol=0))
    final = [probs[i] / acumuladas[k-1] if i in orden[:k] else 0 for i in range(len(probs))]
    return dict(T=temperatura, p=p, probabilidades=probs, orden=orden,
                acumuladas=acumuladas, seleccion=orden[:k], final=final, voraz=orden[0])


def plan(n, d):
    """Estimación, no entrenamiento. Hoffmann et al. (2022), apéndice D.2, ec. 10."""
    return dict(parametros=n, tokens=d, flop=6*n*d,
                perdida_estimada_nats=1.69 + 406.4 / n**0.34 + 410.7 / d**0.28)


def escala():
    return {
        "planes": [plan(10**9, 20*10**9), plan(2*10**9, 10*10**9)],
        "curva": [plan(n, 2*10**19 / n) for n in range(500_000_000, 4_000_000_001, 250_000_000)],
        "multiplicadores_N_D_si_C_x4": {"Kaplan": [4**0.73, 4**0.27], "IsoFLOP": [4**0.49, 4**0.51]},
    }
