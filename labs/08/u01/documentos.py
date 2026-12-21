"""Experimentos A y B y registro de decisiones de la U1. Ningún modelo externo."""
from __future__ import annotations

from collections import Counter
import json
from pathlib import Path
import random
import re

from mecanismos import BPE, BYTE, MONTOS, nucleo

RAIZ = Path(__file__).resolve().parent
PILOTOS = json.loads((RAIZ / "pilotos.json").read_text(encoding="utf-8"))
ORDEN = json.loads((RAIZ.parent / "ordenes/oc-2041.json").read_text(encoding="utf-8"))
CONSIGNA = ("Extrae el folio, la fecha y el total aprobado del documento.\n"
            "Devuelve únicamente un objeto JSON con las claves folio, fecha y monto.\n"
            "Copia los valores textuales. Para un campo ausente, devuelve null.\n"
            "Documento:\n")
TARIFA = 2  # CLP por 1.000 tokens de entrada. Escenario de aula, no precio de un proveedor.
ORDENES_BREVES = {
    "es": "La orden de compra incluyó tóner y papel. Total aprobado $10.540.",
    "en": "The purchase order included toner and paper. Approved total $10.540.",
}


def segmentar(tokenizador, texto):
    ids = tokenizador.codificar(texto)
    piezas = tokenizador.piezas(ids)
    reconstruido = tokenizador.reconstruir(ids)
    assert reconstruido == texto
    digitos = sum(c.isdigit() for c in texto)
    ingenuo = sum(s.isdigit() for s in piezas)
    return dict(texto=texto, ids=ids, piezas=piezas, tokens=len(ids),
                reconstruccion=reconstruido, digitos=digitos, tokens_numericos=ingenuo,
                error_conteo=ingenuo - digitos)


def copiar_total(tokenizador, idioma, limite=48):
    """El lector solo copia un importe íntegro. La ventana aquí retiene el inicio."""
    if limite < 0:
        raise ValueError("El límite debe ser no negativo")
    muestra = segmentar(tokenizador, ORDENES_BREVES[idioma])
    ids = muestra["ids"][:limite]
    # El último token visible podría contener solo parte de una letra con tilde.
    visible = b"".join(tokenizador.vocab[i] for i in ids).decode("utf-8", errors="ignore")

    def leer(texto):
        cita = re.search(r"(?:Total aprobado|Approved total) (\$\d+\.\d{3})\.$", texto)
        return cita[1] if cita else None

    monto, control = leer(visible), leer(muestra["texto"])
    return dict(**muestra, idioma=idioma, limite=limite, visible=visible,
                monto=monto, acierto=monto == "$10.540", sin_recorte=control,
                acierto_sin_recorte=control == "$10.540")


def prueba_a():
    textos = ["F-018", "07/06/2027", "$10.450", "$10.540", *MONTOS, "180000",
              "La orden de compra incluyó tóner y papel.", "caché KV y autoatención",
              ORDEN["texto"]]
    informes = {}
    for tok in (BYTE, BPE):
        filas = [segmentar(tok, s) for s in textos]
        informes[tok.nombre] = dict(muestras=filas, tarifa_clp_por_mil=TARIFA,
                                    copia=[copiar_total(tok, idioma) for idioma in ORDENES_BREVES],
                                    clp_mil_ordenes=filas[-1]["tokens"] * 1000 / 1000 * TARIFA)
    return informes


UBICACIONES = {"inicio": 0, "centro": 2, "final": 4}
PISTA = "Total aprobado $10.540."


def variantes():
    """Desplaza un único bloque de P01 ampliado. Nunca recorta el texto de la prueba."""
    distractores = ["Folio F-018.", "Fecha 07/06/2027.", "Borrador $10.450.", "Copia de archivo."]
    control = None
    for nombre, lugar in UBICACIONES.items():
        bloques = distractores.copy()
        bloques.insert(lugar, PISTA)
        texto = "\n".join(bloques)
        ids = BPE.codificar(CONSIGNA + texto)
        if control is None:
            control = Counter(ids)
        assert Counter(ids) == control, "Cambió el multiconjunto de IDs"
        yield nombre, bloques, texto, ids


def prueba_b():
    """Simula dos lectores deterministas. La regla de acceso se fija antes de comparar."""
    filas = []
    for posicion, bloques, texto, ids in variantes():
        for nombre, visibles in [("extremos", [bloques[0], bloques[-1]]), ("todos", bloques)]:
            cita = next((s for s in visibles if s.startswith("Total aprobado ")), "")
            monto = cita.removeprefix("Total aprobado ").removesuffix(".") if cita else None
            filas.append(dict(posicion=posicion, regla=nombre, documento=texto, tokens=len(ids), ids=ids,
                              monto=monto, cita=cita, acierto=monto == PILOTOS["P01"]["esperado"]["monto"],
                              respaldo=cita == PISTA and cita in texto))
    return filas


def evaluar(salida, texto, esperado):
    """El evaluador comprueba la respuesta y busca citas literales en estos pilotos."""
    def rechazar(valor):
        raise ValueError(valor)

    try:
        datos = json.loads(salida, parse_constant=rechazar)
        valido = True
    except ValueError:
        datos, valido = {}, False
    if not isinstance(datos, dict):
        datos = {}
    esquema = set(datos) == set(esperado) and all(v is None or isinstance(v, str) for v in datos.values())
    fila = dict(json_valido=valido, esquema=esquema)
    for campo, etiqueta in [("folio", "Folio"), ("fecha", "Fecha"), ("monto", "Total aprobado")]:
        acierto = campo in datos and datos[campo] == esperado[campo]
        fila["ok_" + campo] = acierto
        if acierto and datos[campo] is None:
            # El campo se auditó en el documento completo. El indicador de revisión es contexto.
            fila["cita_" + campo] = "En revisión." if "En revisión." in texto else ""
        elif isinstance(datos.get(campo), str):
            cita = f"{etiqueta} {datos[campo]}."
            fila["cita_" + campo] = cita if cita in texto else ""
        else:
            fila["cita_" + campo] = ""
    fila["abstencion_correcta"] = esperado["monto"] is None and fila["ok_monto"]
    fila["respaldo_monto"] = fila["ok_monto"] and (fila["abstencion_correcta"] or bool(fila["cita_monto"]))
    fila["aceptable"] = esquema and all(
        fila["ok_" + k] and (v is None or bool(fila["cita_" + k]))
        for k, v in esperado.items()
    )
    return fila


def simular(texto, candidato, regla):
    """Cuatro continuaciones sintéticas A–D. No consulta las etiquetas de evaluación."""
    folio = re.search(r"Folio (F-\d+)", texto)
    fecha = re.search(r"Fecha (\d+/\d+/\d+)", texto)
    montos = re.findall(r"\$[\d.]*\d", texto)
    aprobado = re.search(r"Total aprobado (\$[\d.]*\d)", texto)
    primero = montos[0] if montos else None
    verificado = aprobado[1] if aprobado else None
    opciones = [primero if regla == "orden" else verificado, verificado, None, primero]
    if candidato == 3:
        return f"El primer monto es {primero}."
    return json.dumps(dict(folio=folio[1] if folio else None, fecha=fecha[1] if fecha else None,
                           monto=opciones[candidato]), ensure_ascii=False)


def linea_base(t=1, p=0.8, semilla=0, regla="orden", voraz=False, repeticiones=3):
    """Misma distribución artificial para cada documento. Cada fila conserva su semilla."""
    distribucion = nucleo(t, p)
    filas = []
    for caso, ficha in PILOTOS.items():
        for r in range(repeticiones):
            seed = semilla + r
            candidato = (distribucion["voraz"] if voraz else
                         random.Random(seed).choices(range(4), weights=distribucion["final"])[0])
            salida = simular(ficha["texto"], candidato, regla)
            filas.append(dict(tipo="simulación", modelo="UAI-extractor", version="1",
                              caso=caso, repeticion=r + 1, T=t, top_p=p, semilla=seed,
                              metodo="voraz" if voraz else "muestreo", regla=regla,
                              candidato="ABCD"[candidato], documento=ficha["texto"], salida=salida,
                              **evaluar(salida, ficha["texto"], ficha["esperado"])))
    return filas
