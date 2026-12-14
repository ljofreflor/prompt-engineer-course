#!/usr/bin/env python3
"""Lab 08/u04: costo mensual local y de API con supuestos ilustrativos."""

from __future__ import annotations

import argparse
import json
import math
import os


def env_number(name: str, default: float) -> float:
    value = float(os.environ.get(name, default))
    if not math.isfinite(value) or value < 0:
        raise ValueError(f"{name} debe ser finito y mayor o igual a cero")
    return value


def estimate() -> dict:
    days = env_number("DAYS_PER_MONTH", 30)
    requests_per_day = env_number("REQ_PER_DAY", 10000)
    tokens_in = env_number("TOKENS_IN", 800)
    tokens_out = env_number("TOKENS_OUT", 200)
    clp_per_usd = env_number("CLP_PER_USD", 1000)
    api_in_per_million = env_number("API_IN_USD_PER_1M", 0.5)
    api_out_per_million = env_number("API_OUT_USD_PER_1M", 1)
    latency = env_number("LOCAL_LATENCY_S", 2)
    runtime_watts = env_number("LOCAL_GPU_WATT", 150)
    idle_watts = env_number("LOCAL_IDLE_WATT", 30)
    hours_per_day = env_number("LOCAL_HOURS_PER_DAY", 8)
    electricity = env_number("KWH_PRICE_CLP", 150)
    fixed_nonnelectric = env_number("LOCAL_FIXED_CLP_MONTH", 38920)
    local_extra = env_number("LOCAL_EXTRA_CLP_PER_DOC", 0.19)
    if days == 0 or clp_per_usd == 0 or latency == 0:
        raise ValueError("DAYS_PER_MONTH, CLP_PER_USD y LOCAL_LATENCY_S deben ser positivos")
    if idle_watts > runtime_watts or hours_per_day > 24:
        raise ValueError("Potencia ociosa superior a la activa u horas reservadas superiores a 24")

    reserved_hours = days * hours_per_day
    volume = requests_per_day * days
    capacity = reserved_hours * 3600 / latency
    idle_clp_month = reserved_hours * idle_watts / 1000 * electricity
    fixed = fixed_nonnelectric + idle_clp_month
    incremental_clp = latency / 3600 * (runtime_watts - idle_watts) / 1000 * electricity
    local_per_doc = incremental_clp + local_extra
    api_per_doc = (tokens_in * api_in_per_million + tokens_out * api_out_per_million)
    api_per_doc = api_per_doc * clp_per_usd / 1_000_000

    slope_difference = api_per_doc - local_per_doc
    crossing = None
    if slope_difference > 0 and not math.isclose(slope_difference, 0, abs_tol=1e-12):
        crossing = fixed / slope_difference
        crossing_fits = crossing <= capacity or math.isclose(crossing, capacity)
        crossing_status = "viable" if crossing_fits else "fuera de capacidad"
    elif math.isclose(slope_difference, 0, abs_tol=1e-12) and fixed == 0:
        crossing_status = "costos idénticos"
    else:
        crossing_status = "sin cruce positivo"

    volume_fits = volume <= capacity or math.isclose(volume, capacity)
    return {
        "moneda": "CLP",
        "periodo": "mes",
        "tipo": "supuestos ilustrativos",
        "documentos_mes": volume,
        "supuestos": {
            "dias": days,
            "clp_por_usd": clp_per_usd,
            "tokens_entrada": tokens_in,
            "tokens_salida": tokens_out,
            "api_usd_por_millon_entrada": api_in_per_million,
            "api_usd_por_millon_salida": api_out_per_million,
            "local_horas_dia": hours_per_day,
            "local_segundos_por_doc": latency,
            "local_watts_activo": runtime_watts,
            "local_watts_ocioso": idle_watts,
            "clp_por_kwh": electricity,
        },
        "local": {
            "capacidad_documentos_mes": capacity,
            "cabe_en_capacidad": volume_fits,
            "fijo_clp_mes": fixed,
            "energia_ociosa_clp_mes": idle_clp_month,
            "energia_incremental_clp_doc": incremental_clp,
            "marginal_clp_doc": local_per_doc,
            "total_clp_mes": fixed + volume * local_per_doc if volume_fits else None,
        },
        "api": {"marginal_clp_doc": api_per_doc, "total_clp_mes": volume * api_per_doc},
        "cruce_documentos_mes": crossing,
        "cruce_estado": crossing_status,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="emitir datos para una planilla")
    args = parser.parse_args()
    try:
        result = estimate()
    except ValueError as error:
        parser.error(str(error))

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return

    print("Lab 08/u04 · escenario ilustrativo en CLP por mes")
    print(f"Volumen: {result['documentos_mes']:,.0f} documentos por mes")
    local = result["local"]
    print(f"Local: fijo {local['fijo_clp_mes']:,.0f} CLP, marginal {local['marginal_clp_doc']:.4f} CLP/doc")
    print(f"Capacidad local: {local['capacidad_documentos_mes']:,.0f} documentos por mes")
    if local["cabe_en_capacidad"]:
        print(f"Total local: {local['total_clp_mes']:,.0f} CLP por mes")
    else:
        print("Total local: volumen fuera de capacidad")
    api = result["api"]
    print(f"Total API: {api['total_clp_mes']:,.0f} CLP por mes ({api['marginal_clp_doc']:.4f} CLP/doc)")
    status = result["cruce_estado"]
    if result["cruce_documentos_mes"] is not None:
        print(f"Cruce: {result['cruce_documentos_mes']:,.0f} documentos por mes ({status})")
    else:
        print(f"Cruce: {status}")


if __name__ == "__main__":
    main()
