"""Variante optativa. Mide la extracción en LM Studio local, no en la ruta base."""
import argparse
from collections import Counter
from datetime import datetime
from http.client import HTTPConnection
import json
import os

from documentos import BPE, CONSIGNA, PILOTOS, RAIZ, evaluar, variantes
from laboratorio import guardar
from mecanismos import CONFIGS


def consulta(modelo, texto, t, p):
    cuerpo = dict(model=modelo, temperature=t, top_p=p, max_tokens=160,
                  messages=[{"role": "user", "content": CONSIGNA + texto}])
    cliente = HTTPConnection("127.0.0.1", 1234, timeout=120)
    try:
        cliente.request("POST", "/v1/chat/completions", json.dumps(cuerpo).encode(),
                        {"Content-Type": "application/json"})
        respuesta = cliente.getresponse()
        if respuesta.status != 200:
            raise ValueError(f"El servidor local respondió HTTP {respuesta.status}")
        datos = json.loads(respuesta.read())
    finally:
        cliente.close()
    # Solo se evalúa el contenido final. Una salida vacía también es un dato.
    contenido = datos["choices"][0]["message"].get("content") or ""
    return contenido, datos.get("model"), datos.get("usage", {}).get("prompt_tokens")


def medir(modelo, version, n, t, p):
    filas = []
    for caso, ficha in PILOTOS.items():
        for i in range(n):
            salida, efectivo, longitud = consulta(modelo, ficha["texto"], t, p)
            filas.append(dict(tipo="medición de modelo local", modelo=modelo, version=version,
                              modelo_reportado=efectivo, caso=caso, repeticion=i+1,
                              T_solicitada=t, top_p_solicitado=p, max_tokens=160,
                              tokens_motor=longitud, documento=ficha["texto"], salida=salida,
                              **evaluar(salida, ficha["texto"], ficha["esperado"])))
    return filas


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--modelo", default=os.getenv("OPENAI_MODEL"))
    parser.add_argument("--version", required=True, help="Pesos, cuantización y versión del motor")
    parser.add_argument("--repeticiones", type=int, default=3)
    parser.add_argument("--config", type=int, choices=(1, 2, 3), default=1)
    parser.add_argument("--etapa", choices=["b", "c", "pilotos"], required=True)
    args = parser.parse_args()
    if not args.modelo or args.repeticiones < 3:
        parser.error("Indica --modelo y al menos tres repeticiones.")
    try:
        for t, p in (CONFIGS if args.etapa == "c" else [CONFIGS[args.config-1]]):
            filas = []
            if args.etapa == "b":
                for posicion, _, texto, ids in variantes():
                    for r in range(args.repeticiones):
                        salida, motor, longitud = consulta(args.modelo, texto, t, p)
                        filas.append(dict(tipo="medición de modelo local", modelo=args.modelo,
                                          version=args.version, modelo_reportado=motor,
                                          T_solicitada=t, top_p_solicitado=p, max_tokens=160,
                                          posicion=posicion, repeticion=r+1, texto=texto, salida=salida,
                                          tokens_motor=longitud, ids_control=ids, control=BPE.nombre,
                                          **evaluar(salida, texto, PILOTOS["P01"]["esperado"])))
                longitudes = {f["tokens_motor"] for f in filas}
                print("Longitudes del motor", longitudes, "· Multiconjunto comprobado solo en BPE local.")
                if len(longitudes) != 1 or None in longitudes:
                    print("Longitud sin controlar en el motor. Tratar la comparación como exploratoria.")
            else:
                filas = medir(args.modelo, args.version, args.repeticiones, t, p)
            datos = {args.etapa: {"tipo": "medición de modelo local", "resultado": filas}}
            carpeta = RAIZ / "sandbox" / datetime.now().strftime("lm-%Y%m%d-%H%M%S-%f")
            guardar(datos, carpeta)
            print(f"T={t}, p={p} · {carpeta}")
            for grupo in dict.fromkeys(f.get("posicion", f.get("caso")) for f in filas):
                sub = [f for f in filas if f.get("posicion", f.get("caso")) == grupo]
                print(grupo, "aciertos de monto", sum(f["ok_monto"] for f in sub), "/", len(sub),
                      "con respaldo", sum(f["respaldo_monto"] for f in sub),
                      "salidas distintas", len(Counter(f["salida"] for f in sub)))
    except (OSError, ValueError, KeyError, IndexError) as error:
        parser.exit(1, f"No se completó la medición ({error}). Usa la ruta local sin servidor.\n")


if __name__ == "__main__":
    main()
