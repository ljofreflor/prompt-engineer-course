#!/usr/bin/env python3
"""Compara documento completo y fragmentos sobre órdenes sintéticas."""

from __future__ import annotations

import argparse
import json
import os
import statistics
import time
from decimal import Decimal
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen


CASES = Path(__file__).with_name("cases.json")
VARIANTS = ("documento-completo", "fragmentos")
PROMPT = (
    "Extrae folio, fecha de emisión ISO AAAA-MM-DD y monto total vigente en CLP "
    "como cadena de dígitos. Devuelve un objeto JSON con exactamente folio, fecha, "
    "monto y evidencia. Usa null cuando el dato no sea verificable. En evidencia "
    "incluye otro objeto con las mismas tres claves y el fragmento literal "
    "mínimo para cada campo, o null si el campo no es verificable. "
    "Excluye cotizaciones y versiones preliminares."
)


def context_for(case: dict, variant: str) -> str:
    fragments = case["fragments"]
    if variant == "fragmentos":
        return "\n".join(fragments[index] for index in case["retrieved"])
    return "\n".join(fragments)


def coverage(case, variant):
    """La rúbrica identifica el fragmento pertinente antes de consultar al modelo."""
    visible = case["retrieved"] if variant == "fragmentos" else range(len(case["fragments"]))
    return {
        field: None if index is None else index in visible
        for field, index in case["support"].items()
    }


def replay(case: dict, variant: str) -> dict:
    """Genera observaciones de ejemplo. Las cifras son simuladas."""
    expected = case["expected"]
    parts = case["fragments"]
    visible = coverage(case, variant)
    result = {**expected, "evidencia": {}}
    for field, value in expected.items():
        evidence = parts[case["support"][field]] if visible[field] else None
        result["evidencia"][field] = evidence
        if evidence is None:
            result[field] = None
    full = variant == "documento-completo"
    return {
        "output": json.dumps(result),
        "first_event_ms": 410 if full else 300,
        "last_event_ms": 1190 if full else 920,
        "output_events": 24,
        "input_tokens": 210 if full else 145,
        "output_tokens": 78 if full else 62,
    }


def stream(args: argparse.Namespace, source: str) -> dict:
    payload = {
        "model": args.model,
        "messages": [{"role": "user", "content": f"{PROMPT}\n\n{source}"}],
        "temperature": 0,
        "max_tokens": 320,
        "stream": True,
    }
    if not args.without_stream_usage:
        payload["stream_options"] = {"include_usage": True}
    request = Request(
        args.base_url.rstrip("/") + "/chat/completions",
        data=json.dumps(payload).encode(),
        headers={
            "Content-Type": "application/json",
            "Authorization": "Bearer " + os.environ.get("OPENAI_API_KEY", "lm-studio"),
        },
    )
    start = time.perf_counter()
    chunks = []
    timestamps = []
    usage = {}
    with urlopen(request, timeout=120) as response:
        for line in response:
            if not line.startswith(b"data:"):
                continue
            data = line[5:].strip()
            if data == b"[DONE]":
                break
            event = json.loads(data)
            usage = event.get("usage") or usage
            for choice in event.get("choices", []):
                content = choice.get("delta", {}).get("content")
                if content:
                    chunks.append(content)
                    timestamps.append(round((time.perf_counter() - start) * 1000, 2))
    return {
        "output": "".join(chunks),
        "first_event_ms": timestamps[0] if timestamps else None,
        "last_event_ms": timestamps[-1] if timestamps else None,
        "output_events": len(timestamps),
        "input_tokens": usage.get("prompt_tokens"),
        "output_tokens": usage.get("completion_tokens"),
    }


def score(output: str, source: str, expected: dict) -> dict[str, bool]:
    try:
        answer = json.loads(output)
    except json.JSONDecodeError:
        answer = {}
    if not isinstance(answer, dict):
        answer = {}
    evidence = answer.get("evidencia")
    if (
        answer.keys() != expected.keys() | {"evidencia"}
        or not isinstance(evidence, dict)
        or evidence.keys() != expected.keys()
    ):
        return dict.fromkeys(expected, False)
    return {
        field: answer[field] == value
        and (
            evidence[field] is None
            if value is None
            else isinstance(evidence[field], str)
            and value in evidence[field]
            and evidence[field] in source
        )
        for field, value in expected.items()
    }


def attempt_cost(measurement: dict, input_rate: Decimal | None, output_rate: Decimal | None):
    input_tokens, output_tokens = measurement.get("input_tokens"), measurement.get("output_tokens")
    if input_rate is None or output_rate is None or input_tokens is None or output_tokens is None:
        return None
    return (input_tokens * input_rate + output_tokens * output_rate) / 1_000_000


def summarize(rows: list[dict], repetitions: int) -> dict:
    acceptance = sum(row["acceptable"] for row in rows)
    first_event = [row["first_event_ms"] for row in rows if row.get("first_event_ms") is not None]
    last_event = [row["last_event_ms"] for row in rows if row.get("last_event_ms") is not None]
    observed_costs = [Decimal(row["cost"]) for row in rows if row["cost"] is not None]
    cost = sum(observed_costs) if len(observed_costs) == len(rows) else None
    return {
        "documents": len(rows) // repetitions,
        "repetitions_per_document": repetitions,
        "attempts": len(rows),
        "accepted_attempts": acceptance,
        "first_event_ms_median": statistics.median(first_event) if first_event else None,
        "first_event_ms_range": [min(first_event), max(first_event)] if first_event else None,
        "last_event_ms_median": statistics.median(last_event) if last_event else None,
        "last_event_ms_range": [min(last_event), max(last_event)] if last_event else None,
        "total_cost": str(cost) if cost is not None else None,
        "cost_per_attempt": str(cost / len(rows)) if cost is not None else None,
        "cost_per_acceptable_attempt": str(cost / acceptance) if cost is not None and acceptance else None,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", help="ID exacto de un modelo. Sin modelo, usa datos simulados.")
    parser.add_argument("--output", type=Path, help="Guarda una copia del informe JSON.")
    parser.add_argument("--cases", type=Path, default=CASES, help="Órdenes sintéticas en formato cases.json.")
    parser.add_argument("--base-url", default=os.environ.get("OPENAI_BASE_URL", "http://localhost:1234/v1"))
    parser.add_argument("--without-stream-usage", action="store_true", help="Para servidores sin stream_options.")
    parser.add_argument("--repeats", type=int, default=3)
    parser.add_argument("--input-rate", type=Decimal, help="Tarifa de entrada por millón.")
    parser.add_argument("--output-rate", type=Decimal, help="Tarifa de salida por millón.")
    parser.add_argument("--currency", default="USD")
    parser.add_argument("--rate-source", help="Fuente y fecha de las tarifas aplicadas.")
    parser.add_argument("--hardware", help="Equipo o proveedor y versión del entorno.")
    parser.add_argument("--cache", default="no controlada", help="Condición de caché documentada.")
    args = parser.parse_args()
    if args.model is not None and not args.model.strip():
        parser.error("Para medir, indica un ID real. Para simular, omite --model.")
    if args.output and args.output.resolve() == args.cases.resolve():
        parser.error("El informe debe ir en un archivo distinto de los casos.")
    if args.repeats < 1:
        parser.error("--repeats debe ser al menos 1")
    rate_values = [rate for rate in (args.input_rate, args.output_rate) if rate is not None]
    if rate_values and (len(rate_values) != 2 or not all(rate.is_finite() and rate >= 0 for rate in rate_values)):
        parser.error("Indica ambas tarifas numéricas finitas y no negativas.")
    if rate_values and not args.rate_source:
        parser.error("Registra --rate-source con fuente y fecha de las tarifas.")
    if not args.model and not rate_values:
        args.input_rate, args.output_rate = Decimal("2"), Decimal("8")
        args.rate_source = "Tarifas ficticias del ejercicio"
        args.currency = "USD"

    cases = json.loads(args.cases.read_text(encoding="utf-8"))
    if not cases or len({case["id"] for case in cases}) != len(cases):
        parser.error("Se requieren órdenes con identificadores únicos.")
    for case in cases:
        for field, value in case["expected"].items():
            index = case["support"][field]
            if (value is None) != (index is None) or (
                index is not None and (index not in range(len(case["fragments"]))
                                       or value not in case["fragments"][index])
            ):
                parser.error(f"Revisa la referencia de {field} en {case['id']}.")
    rows = []
    for repeat in range(args.repeats):
        variants = VARIANTS if repeat % 2 == 0 else VARIANTS[::-1]
        for case in cases:
            for variant in variants:
                source = context_for(case, variant)
                try:
                    measured = stream(args, source) if args.model else replay(case, variant)
                except (URLError, OSError, ValueError) as exc:
                    measured = {"output": "", "error": str(exc)}
                fields = score(measured["output"], source, case["expected"])
                cost = attempt_cost(measured, args.input_rate, args.output_rate)
                rows.append({
                    "case": case["id"],
                    "variant": variant,
                    "repeat": repeat + 1,
                    "context": source,
                    "coverage": coverage(case, variant),
                    **measured,
                    "field_ok": fields,
                    "acceptable": all(fields.values()),
                    "cost": str(cost) if cost is not None else None,
                })

    result = {
        "source": "stream del proveedor" if args.model else "simulación didáctica",
        "model": args.model,
        "protocol": {"instruction": PROMPT, "temperature": 0, "max_tokens": 320},
        "documents": cases,
        "hardware": args.hardware,
        "cache_condition": args.cache,
        "currency": args.currency,
        "rates_per_million": {
            "input": str(args.input_rate) if args.input_rate is not None else None,
            "output": str(args.output_rate) if args.output_rate is not None else None,
            "source": args.rate_source,
        },
        "summary": {
            variant: summarize([row for row in rows if row["variant"] == variant], args.repeats)
            for variant in VARIANTS
        },
        "attempts": rows,
    }
    rendered = json.dumps(result, ensure_ascii=False, indent=2)
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(rendered + "\n", encoding="utf-8")
    print(rendered)
    return int(any("error" in row for row in rows))


if __name__ == "__main__":
    raise SystemExit(main())
