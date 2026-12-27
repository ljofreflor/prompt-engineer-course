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


def score_case(gold, prediction, source=None, coverage=None, require_evidence=False):
    """Admite las tres claves de U6 y la extensión exacta con evidencia de U5."""
    has_evidence = isinstance(prediction, dict) and "evidencia" in prediction
    evidence = prediction.get("evidencia") if has_evidence else None
    valid_values = (
        isinstance(prediction, dict)
        and set(prediction) == set(FIELDS) | ({"evidencia"} if has_evidence else set())
        and all(prediction[k] is None or isinstance(prediction[k], str) for k in FIELDS)
    )
    valid_evidence = (
        isinstance(evidence, dict) and set(evidence) == set(FIELDS)
        and all(v is None or isinstance(v, str) for v in evidence.values())
    )
    format_ok = valid_values and (valid_evidence or not (has_evidence or require_evidence))
    errors, value_ok, citation_ok = {}, {}, {}
    missing, appropriate = [], []
    for field in FIELDS:
        expected = gold[field]
        if coverage is not None and coverage[field] is False:
            missing.append(field)
        actual = prediction[field] if valid_values else None
        # U5 exige igualdad literal. U6 normaliza espacios del esquema de tres claves.
        if not has_evidence:
            actual = normalize(actual)
        value_ok[field] = actual == expected if valid_values else None
        if valid_evidence:
            quote = evidence[field]
            citation_ok[field] = (
                quote is None if actual is None
                else isinstance(quote, str) and actual in quote
                and (source is None or quote in source)
            )
        if not format_ok:
            errors[field] = "formato"
        elif field in missing and actual is None and citation_ok.get(field, True):
            # Falló el sistema completo aunque el modelo se abstuviera correctamente.
            errors[field] = "recuperacion"
            appropriate.append(field)
        elif actual != expected:
            if expected is None:
                errors[field] = "sin_respaldo"
            elif actual is None:
                errors[field] = "abstencion_incorrecta"
            else:
                errors[field] = "contradiccion"
        elif not citation_ok.get(field, True):
            errors[field] = "evidencia"
        elif field in missing:
            errors[field] = "recuperacion"
    return {
        "formato_valido": format_ok, "aceptado": not errors, "errores": errors,
        "valor_correcto": value_ok, "evidencia": evidence,
        "cita_coincide": citation_ok, "entrada": source,
        "faltas_de_recuperacion": missing, "abstenciones_ante_omision": appropriate,
    }


def from_u05(report, repeat=1):
    """Un par por documento. Se elige la repetición antes de conocer el resultado."""
    if repeat < 1:
        raise ValueError("La repetición comienza en 1.")
    variants = {"A": "documento-completo", "B": "fragmentos"}
    rows = {}
    for row in report["attempts"]:
        if row["repeat"] != repeat:
            continue
        key = (row["case"], row["variant"])
        if key in rows:
            raise ValueError(f"Intento duplicado {key}.")
        if row.get("error"):
            raise ValueError(f"Fallo de ejecución en {key}. Revisa la corrida original.")
        rows[key] = row
    cases = []
    for doc in report["documents"]:
        case = {
            "id": doc["id"], "texto": "\n".join(doc["fragments"]),
            "esperado": doc["expected"], "exige_evidencia": True,
            "predicciones": {}, "entradas": {}, "coberturas": {}, "originales": {},
        }
        for model, variant in variants.items():
            key = (doc["id"], variant)
            if key not in rows:
                raise ValueError(f"Falta el intento {key} en la repetición {repeat}.")
            row = rows.pop(key)
            indices = doc["retrieved"] if model == "B" else range(len(doc["fragments"]))
            source = "\n".join(doc["fragments"][i] for i in indices)
            coverage = {k: None if i is None else i in indices for k, i in doc["support"].items()}
            if source != row["context"] or coverage != row["coverage"]:
                raise ValueError(f"El contexto o la cobertura de {key} difiere del protocolo.")
            try:
                prediction = json.loads(row["output"])
            except json.JSONDecodeError:
                prediction = row["output"]  # conservar la respuesta inválida como error de formato
            case["originales"][model] = row["output"]
            case["predicciones"][model] = prediction
            case["entradas"][model] = source
            case["coberturas"][model] = coverage
        cases.append(case)
    if rows:
        raise ValueError("Hay intentos que no corresponden al conjunto declarado.")
    return {
        "origen": report["source"], "casos": cases,
        "protocolo": {"condiciones": variants, "repeticion": repeat,
                      "modelo": report["model"], **report["protocol"]},
    }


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
        scores = {}
        for model in ("A", "B"):
            scores[model] = score_case(
                gold, predictions[model], case.get("entradas", {}).get(model, case.get("texto")),
                case.get("coberturas", {}).get(model), case.get("exige_evidencia", False),
            )
            scores[model]["salida_original"] = case.get("originales", {}).get(model, predictions[model])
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
            "aceptados": sum(scores[model]["aceptado"] for scores in results.values()),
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
        "protocolo": data.get("protocolo"),
        "pares_discordantes": sum(
            pair["A"]["aceptado"] != pair["B"]["aceptado"] for pair in results.values()
        ),
        "resumen": summary,
        "diferencia_B_menos_A": sum(
            scores["B"]["aceptado"] - scores["A"]["aceptado"] for scores in results.values()
        ) / n,
        "resultados": results,
        "controles_de_robustez": variants,
    }
    if ratings:
        for row in ratings:
            citation = row["fragmento"]
            if (row["id"] not in cases or row["campo"] not in FIELDS
                    or not isinstance(citation, str) or not citation.strip()
                    or citation not in cases[row["id"]]["texto"]):
                raise ValueError("Cada preferencia debe identificar un documento, campo y cita literal.")
        report["preferencias"] = ratings
        labels = {
            name: [row[name] for row in ratings]
            for name in ("humano_1", "humano_2", "juez_AB", "juez_BA")
        }
        if any(value not in PREFERENCES for values in labels.values() for value in values):
            raise ValueError("Las preferencias deben identificar a A, B o empate.")
        report["concordancia"] = {
            "entre_humanos": agreement(labels["humano_1"], labels["humano_2"]),
            "juez_AB_con_humano_1": agreement(labels["juez_AB"], labels["humano_1"]),
            "juez_BA_con_humano_1": agreement(labels["juez_BA"], labels["humano_1"]),
            "juez_AB_con_humano_2": agreement(labels["juez_AB"], labels["humano_2"]),
            "juez_BA_con_humano_2": agreement(labels["juez_BA"], labels["humano_2"]),
            "estabilidad_juez_al_invertir_orden": agreement(labels["juez_AB"], labels["juez_BA"]),
        }
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    inputs = parser.add_mutually_exclusive_group()
    inputs.add_argument("--archivo", type=Path, help="JSON de casos en el formato de demo.json")
    inputs.add_argument("--u05", type=Path, help="Informe de measure_inference.py de U5")
    parser.add_argument("--repeticion", type=int, help="Par de U5 preseleccionado (por defecto 1)")
    parser.add_argument("--salida", type=Path, help="Guarda una copia del informe")
    args = parser.parse_args()
    if args.repeticion is not None and not args.u05:
        parser.error("--repeticion requiere --u05.")
    source = args.u05 or args.archivo or DEMO
    if args.salida and args.salida.resolve() == source.resolve():
        parser.error("Usa un archivo distinto para el informe.")
    try:
        data = json.loads(source.read_text(encoding="utf-8"))
        if args.u05:
            data = from_u05(data, 1 if args.repeticion is None else args.repeticion)
        rendered = json.dumps(evaluate(data), ensure_ascii=False, indent=2)
        if args.salida:
            args.salida.parent.mkdir(parents=True, exist_ok=True)
            args.salida.write_text(rendered + "\n", encoding="utf-8")
    except (OSError, IndexError, KeyError, TypeError, ValueError) as error:
        parser.error(str(error))
    print(rendered)


if __name__ == "__main__":
    main()
