#!/usr/bin/env python3
"""Entrada al laboratorio sin red. Desde la raíz: make lab-08-u01."""
from __future__ import annotations

import argparse
import csv
from datetime import datetime
import json
import platform
from pathlib import Path

from documentos import CONSIGNA, ORDEN, RAIZ, linea_base, prueba_a, prueba_b
from mecanismos import (CONFIGS, LOGITS, MONTOS, PREFIJO, consultar_orden, controles, escala,
                         frecuencias_oneguin, nucleo, transiciones, trigrama)


def apertura():
    return {
        "oneguin": transiciones("ПРАВИЛ", "АЕЁИОУЫЭЮЯ"),
        "reordenada": transiciones("АИПРВЛ", "АЕЁИОУЫЭЮЯ"),
        "oneguin_1913": frecuencias_oneguin(),
        "orden": transiciones("APROBADA", "AEIOU"),
        "pago": transiciones("APROBADO", "AEIOU"),
        "orden_fuente": ORDEN["texto"],
        "reconstrucciones": [PREFIJO.format(monto=m) for m in MONTOS],
        "trigrama": trigrama(),
        "consulta_oc": [dict(q=q, **consultar_orden(q)) for q in (1, -1, 0)],
    }


def prueba_c():
    return [dict(logits=LOGITS, **nucleo(t, p), simulacion_P01=[
        fila for fila in linea_base(t, p) if fila["caso"] == "P01"
    ]) for t, p in CONFIGS]


# El tipo identifica el alcance incluso cuando se guarda una sola etapa.
ETAPAS = {
    "inicio": ("cálculo con recuentos publicados y muestras de aula", apertura),
    "atencion": ("cálculo exacto · una cabeza didáctica", controles),
    "a": ("cálculo exacto · tokenizadores didácticos y tarifa supuesta", prueba_a),
    "b": ("simulación · lector de extremos y lector completo", prueba_b),
    "c": ("cálculo exacto · distribución y simulación de muestreo", prueba_c),
    "escala": ("cálculo sobre ajuste publicado · estimación, sin entrenar", escala),
    "pilotos": ("simulación · cuatro candidatos, sin LLM", linea_base),
}


def guardar(datos, carpeta):
    """Escribe en un directorio nuevo por corrida. Conserva la evidencia anterior."""
    carpeta = Path(carpeta)
    carpeta.mkdir(parents=True, exist_ok=False)
    informe = {"python": platform.python_version(), "version_lab": "1.2",
               "consigna": CONSIGNA, "etapas": datos}
    (carpeta / "registro.json").write_text(
        json.dumps(informe, ensure_ascii=False, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    if "pilotos" in datos:
        filas = datos["pilotos"]["resultado"]
        with (carpeta / "linea-base.csv").open("w", newline="", encoding="utf-8") as f:
            csv_salida = csv.DictWriter(f, [*filas[0], "prediccion", "causa_rival", "siguiente_prueba"])
            csv_salida.writeheader()
            csv_salida.writerows(filas)
    return carpeta


def resumen(etapa, datos):
    if etapa == "inicio":
        for caso in ("oneguin", "reordenada"):
            print(caso, datos[caso])
        estudio = datos["oneguin_1913"]
        print("Márkov (1913) · 20.000 letras · cálculo a partir de los recuentos publicados")
        print(f"Vocal {estudio['p_vocal']:.2%} · tras C {estudio['p_vocal_tras_c']:.1%} · "
              f"tras V {estudio['p_vocal_tras_v']:.1%}".replace(".", ","))
        print(f"VVV {estudio['vvv']} · V tras VV ≈ {estudio['p_vocal_tras_vv']:.1%} · "
              f"CCC {estudio['ccc']} · C tras CC ≈ {estudio['p_c_tras_cc']:.1%}".replace(".", ","))
        for caso in ("orden", "pago"):
            print(caso, datos[caso])
        print(datos["orden_fuente"])
        print(*datos["reconstrucciones"], sep="\n")
        print("Piezas", datos["trigrama"]["respuestas"])
        print(*datos["trigrama"]["pasos"], sep="\n")
        print("Láminas 41 y 42 · Las tres consultas se guardan en el campo consulta_oc de registro.json.")
    elif etapa == "a":
        for nombre, informe in datos.items():
            print(nombre, "· tarifa CLP por mil tokens", informe["tarifa_clp_por_mil"])
            for m in informe["muestras"]:
                print(m["texto"][:46], "· tokens", m["tokens"], "· error al contar", m["error_conteo"])
                if m["tokens"] < 50:
                    print(m["ids"], m["piezas"])
            print("CLP por mil órdenes (solo entrada)", informe["clp_mil_ordenes"])
            for m in informe["copia"]:
                print(m["idioma"], "· tokens", m["tokens"], "· límite", m["limite"],
                      "· visible", repr(m["visible"]), "· copia", m["monto"],
                      "· sin recorte", m["sin_recorte"])
    elif etapa == "b":
        for fila in datos:
            print(fila["posicion"], fila["regla"], fila["tokens"], fila["monto"],
                  "· acierto", fila["acierto"], "· cita", fila["cita"] or "—")
    elif etapa == "c":
        for fila in datos:
            print({k: v for k, v in fila.items() if k != "simulacion_P01"})
            intentos = fila["simulacion_P01"]
            print("Simulación P01", [(m["semilla"], m["candidato"], m["salida"]) for m in intentos])
            print("Salidas distintas", len({m["salida"] for m in intentos}),
                  "· aciertos de monto", sum(m["ok_monto"] for m in intentos), "/", len(intentos))
    elif etapa == "pilotos":
        for fila in datos:
            print(fila["caso"], fila["repeticion"], fila["salida"],
                  "· esquema", fila["esquema"], "· respaldo", fila["respaldo_monto"])
    else:
        for nombre, resultado in datos.items():
            print(nombre, resultado)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("etapa", nargs="?", choices=[*ETAPAS, "todo", "comprobar"], default="todo")
    parser.add_argument("--salida", type=Path, help="Directorio nuevo para la evidencia")
    parser.add_argument("--regla", choices=["orden", "etiqueta"], default="orden", help="Solo pilotos")
    parser.add_argument("--temperatura", type=float, default=1, help="Solo pilotos")
    parser.add_argument("--top-p", type=float, default=0.8, help="Solo pilotos")
    parser.add_argument("--semilla", type=int, default=0, help="Primera de tres semillas de pilotos")
    parser.add_argument("--voraz", action="store_true", help="Seleccionar el máximo en pilotos")
    args = parser.parse_args()
    if args.etapa == "comprobar":
        # Ensayo de entrada sin adelantar la solución de la fila ni los pilotos.
        from mecanismos import BPE
        ejemplo = "Revisión de tóner · $19.490"
        if BPE.reconstruir(BPE.codificar(ejemplo)) != ejemplo or ORDEN["folio"] != "OC-2041":
            parser.error("Revisa los datos del paquete y el tokenizador.")
        print(f"Python {platform.python_version()} · OC-2041 y recursos locales listos.")
        return
    seleccion = ETAPAS if args.etapa == "todo" else [args.etapa]
    datos = {}
    for etapa in seleccion:
        tipo, ejecutar = ETAPAS[etapa]
        print(f"\n{etapa} · {tipo}")
        if etapa == "pilotos":
            try:
                resultado = linea_base(args.temperatura, args.top_p, args.semilla, args.regla, args.voraz)
            except ValueError as error:
                parser.error(str(error))
        else:
            resultado = ejecutar()
        datos[etapa] = {"tipo": tipo, "resultado": resultado}
        resumen(etapa, resultado)
    destino = args.salida or RAIZ / "sandbox" / datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    try:
        print("\nEvidencia en", guardar(datos, destino))
    except FileExistsError:
        parser.error("La carpeta ya existe. Elige otro nombre para conservar la corrida anterior.")


if __name__ == "__main__":
    main()
