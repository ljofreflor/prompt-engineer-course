#!/usr/bin/env python3
"""Evalúa un protocolo pareado de extracción documental con datos sintéticos."""

import argparse
import json
from collections import Counter
from pathlib import Path

FIELDS = ("folio", "fecha", "monto")
PREFERENCES = ("A", "B", "empate")
DEMO = Path(__file__).with_name("demo.json")


def normalize(value):
    return value.strip() if isinstance(value, str) else value


def score_case(gold, prediction):
    format_ok = (
        isinstance(prediction, dict)
        and set(prediction) == set(FIELDS)
        and all(value is None or isinstance(value, str) for value in prediction.values())
    )
    errors = {}
    for field in FIELDS:
        expected = gold[field]
        actual = normalize(prediction[field]) if format_ok else None
        if not format_ok:
            errors[field] = "formato"
        elif actual != expected:
            if expected is None:
                errors[field] = "sin_respaldo"
            elif actual is None:
                errors[field] = "abstencion_incorrecta"
            else:
                errors[field] = "contradiccion"
    return {"formato_valido": format_ok, "aceptado": not errors, "errores": errors}


def agreement(first, second):
    pairs = list(zip(first, second, strict=True))
    counts_first = Counter(first)
    counts_second = Counter(second)
    observed = sum(left == right for left, right in pairs) / len(pairs)
    expected = sum(counts_first[k] * counts_second[k] for k in PREFERENCES) / len(pairs) ** 2
    return {
        "n": len(pairs),
        "acuerdo": observed,
        "kappa": (observed - expected) / (1 - expected) if expected < 1 else None,
    }


def evaluate(data):
    cases = {case["id"]: case for case in data["casos"]}
    if not cases or len(cases) != len(data["casos"]):
        raise ValueError("Se requieren casos con identificadores únicos.")
    if not any("variante_de" not in case for case in cases.values()):
        raise ValueError("Se requiere al menos un caso principal.")

    results = {}
    variants = []
    for case_id, case in cases.items():
        gold = case["esperado"]
        if not isinstance(gold, dict) or set(gold) != set(FIELDS) or any(
            value is not None and not isinstance(value, str) for value in gold.values()
        ):
            raise ValueError(f"Caso {case_id}: referencia inválida.")
        predictions = case["predicciones"]
        scores = {model: score_case(gold, predictions[model]) for model in ("A", "B")}
        if "variante_de" not in case:
            results[case_id] = scores
            continue

        original = cases[case["variante_de"]]
        field = case["campo_control"]
        expected_change = original["esperado"][field] != gold[field]
        effects = {}
        for model, result in scores.items():
            original_output = original["predicciones"][model]
            can_compare = (
                result["formato_valido"]
                and score_case(original["esperado"], original_output)["formato_valido"]
            )
            actual_change = (
                normalize(original_output[field]) != normalize(predictions[model][field])
                if can_compare else None
            )
            effects[model] = {
                "cambio_observado": actual_change,
                "cambio_correcto": actual_change == expected_change,
                "campo_correcto": scores[model]["formato_valido"] and field not in result["errores"],
            }
        variants.append({
            "id": case_id,
            "original": case["variante_de"],
            "campo": field,
            "cambio_esperado": expected_change,
            "candidatos": effects,
        })

    n = len(results)
    summary = {}
    for model in ("A", "B"):
        abstentions = sum(
            gold is None and field not in scores[model]["errores"]
            for case_id, scores in results.items()
            for field, gold in cases[case_id]["esperado"].items()
        )
        possible_abstentions = sum(
            gold is None
            for case_id in results
            for gold in cases[case_id]["esperado"].values()
        )
        summary[model] = {
            "tasa_aceptacion": sum(scores[model]["aceptado"] for scores in results.values()) / n,
            "abstenciones_correctas": abstentions,
            "campos_sin_evidencia": possible_abstentions,
            "errores": dict(Counter(
                error for scores in results.values() for error in scores[model]["errores"].values()
            )),
        }

    ratings = data.get("preferencias", [])
    report = {
        "origen": data["origen"],
        "documentos": n,
        "resumen": summary,
        "diferencia_B_menos_A": sum(
            scores["B"]["aceptado"] - scores["A"]["aceptado"] for scores in results.values()
        ) / n,
        "resultados": results,
        "controles_de_robustez": variants,
    }
    if ratings:
        labels = {
            name: [row[name] for row in ratings]
            for name in ("humano_1", "humano_2", "juez_AB", "juez_BA")
        }
        if any(value not in PREFERENCES for values in labels.values() for value in values):
            raise ValueError("Las preferencias deben identificar a A, B o empate.")
        report["concordancia"] = {
            "entre_humanos": agreement(labels["humano_1"], labels["humano_2"]),
            "juez_AB_con_humano_1": agreement(labels["juez_AB"], labels["humano_1"]),
            "estabilidad_juez_al_invertir_orden": agreement(labels["juez_AB"], labels["juez_BA"]),
        }
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archivo", type=Path, default=DEMO, help="JSON en el formato de demo.json")
    args = parser.parse_args()
    try:
        report = evaluate(json.loads(args.archivo.read_text(encoding="utf-8")))
    except (OSError, KeyError, TypeError, ValueError) as error:
        parser.error(str(error))
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
