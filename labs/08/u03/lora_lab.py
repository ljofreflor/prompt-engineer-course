#!/usr/bin/env python3
"""Compara la extracción por instrucción con la misma base más un adaptador LoRA."""

from __future__ import annotations

import argparse
import json
import math
import random
import sys
from datetime import datetime
from importlib.metadata import version
from pathlib import Path
from time import perf_counter

HERE = Path(__file__).resolve().parent
RESERVE = HERE / "reserva.json"
FIELDS = ("folio", "fecha", "monto")
SEED = 83
DEFAULT_MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
INSTRUCTION = (
    "Extrae folio, fecha de emisión y monto aprobado de la orden. "
    "Interpreta día/mes/año y devuelve la fecha en AAAA-MM-DD. "
    "Si solo dice Fecha, úsala como emisión. Excluye la fecha de recepción. "
    "El monto es una cadena de dígitos en CLP. Excluye el subtotal y el monto solicitado. "
    "Devuelve solo JSON con las claves folio, fecha, monto y evidencia. "
    "En evidencia usa las mismas tres claves con una cita literal para cada valor. "
    "Cita el folio y conserva la etiqueta de la fecha y de la aprobación. "
    "Si falta un dato verificable, usa null tanto en el valor como en su cita."
)


def document_case(folio, text, date, amount, evidence):
    """La consigna recibe solo texto de la orden. Las etiquetas se usan para corregir."""
    expected = {
        "folio": folio, "fecha": date, "monto": None if amount is None else str(amount),
        "evidencia": evidence,
    }
    if not folio or folio not in text or set(evidence) != set(FIELDS):
        raise ValueError(f"Datos de referencia incompletos en {folio}")
    for field in FIELDS:
        quote = evidence[field]
        if expected[field] is None:
            if quote is not None:
                raise ValueError(f"Sobra una cita en {folio}, {field}")
        elif not quote or quote not in text:
            raise ValueError(f"Falta una cita literal en {folio}, {field}")
    if folio not in evidence["folio"]:
        raise ValueError(f"La cita de folio no respalda {folio}")
    if date is not None:
        day = datetime.strptime(date, "%Y-%m-%d")
        if day.date().isoformat() != date or day.strftime("%d/%m/%Y") not in evidence["fecha"]:
            raise ValueError(f"Revisa la fecha de emisión y la cita de {folio}")
    if amount is not None:
        if type(amount) is not int or amount < 0 or str(amount) not in evidence["monto"].replace(".", ""):
            raise ValueError(f"Revisa el monto aprobado y la cita de {folio}")
    return {
        "id": folio, "group": "documento", "document": text,
        "prompt": INSTRUCTION + "\n\n" + text, "expected": expected,
    }


def training_cases():
    # Añade aquí otra terna de etiquetas para probar una plantilla de tu equipo.
    patterns = [
        ("Orden", "Fecha de emisión", "Monto aprobado"),
        ("Compra", "Emitida el", "Importe autorizado"),
        ("Folio", "Emisión", "Pago aprobado"),
    ]
    cases = []
    for i in range(24):
        name, issued, approved = patterns[i % len(patterns)]
        folio = f"OC-{2300 + i}"
        date = f"2026-05-{i + 1:02d}"
        amount = 32000 + i * 1370
        evidence = {
            "folio": folio, "fecha": f"{issued} {i + 1:02d}/05/2026",
            "monto": f"{approved} ${amount}" if i % 5 else None,
        }
        lines = [f"{name} {folio}", evidence["fecha"], f"Subtotal ${amount + 8100}",
                 evidence["monto"] or "Autorización pendiente"]
        if i % 2:
            lines.reverse()
        cases.append(document_case(
            folio, "\n".join(lines), date, amount if evidence["monto"] else None, evidence,
        ))
    return cases


def practice_cases():
    cases = []
    for number in (2041, 2042, 2043):
        path = HERE.parent / "ordenes" / f"oc-{number}.json"
        row = json.loads(path.read_text(encoding="utf-8"))
        amount = row["monto_aprobado_clp"]
        if number == 2043:
            date = datetime.strptime(row["fecha_emision"], "%d/%m/%Y")
            date_label = "Fecha"
        else:
            date = datetime.fromisoformat(row["fecha_emision"])
            date_label = "Emisión"
        quotes = {
            "folio": row["folio"], "fecha": f"{date_label} {date:%d/%m/%Y}",
            "monto": f"Monto aprobado: ${amount:,}".replace(",", ".") if amount is not None else None,
        }
        cases.append(document_case(
            row["folio"], row["texto"], date.date().isoformat(), amount, quotes,
        ))
    return cases


def evaluation_cases(reserve=None):
    if reserve is None:
        cases = practice_cases()
    else:
        rows = json.loads(Path(reserve).read_text(encoding="utf-8"))
        cases = [
            document_case(row["folio"], row["texto"], row["fecha_emision"],
                          row["monto_aprobado_clp"], row["evidencia"])
            for row in rows
        ]
        known = training_cases() + practice_cases()
        ids = [case["id"] for case in cases]
        if len(set(ids)) != len(ids) or set(ids).intersection(c["id"] for c in known):
            raise ValueError("La reserva repite un folio de ajuste, práctica o prueba")
        if {c["expected"]["monto"] is None for c in cases} != {True, False}:
            raise ValueError("La reserva debe incluir órdenes con y sin aprobación")
    controls = [
        ("¿Cuánto es 7 + 5? Responde solo con el número.", "12"),
        ("Escribe la palabra sur en mayúsculas. Responde con una palabra.", "SUR"),
    ]
    if reserve is not None:
        controls.extend([
            ("¿Cuánto es 19 + 6? Responde solo con el número.", "25"),
            ("¿Cuánto es 32 + 9? Responde solo con el número.", "41"),
            ("Escribe norte en mayúsculas. Responde con una palabra.", "NORTE"),
            ("Escribe oeste en mayúsculas. Responde con una palabra.", "OESTE"),
        ])
    return cases + [
        {"id": f"control-{i:02d}", "group": "control", "prompt": prompt, "expected": target}
        for i, (prompt, target) in enumerate(controls, 1)
    ]


def evaluate(case, output):
    if case["group"] == "control":
        return {"correcto": output.strip() == case["expected"]}
    try:
        parsed = json.loads(output)
        valid_json = True
    except json.JSONDecodeError:
        parsed, valid_json = None, False
    format_ok = (
        isinstance(parsed, dict) and set(parsed) == set(FIELDS) | {"evidencia"}
        and isinstance(parsed["evidencia"], dict) and set(parsed["evidencia"]) == set(FIELDS)
        and all(obj[k] is None or isinstance(obj[k], str)
                for obj in (parsed, parsed["evidencia"]) for k in FIELDS)
    )
    expected = case["expected"]
    fields = {}
    for field in FIELDS:
        value_ok = format_ok and parsed[field] == expected[field]
        quote = parsed["evidencia"][field] if format_ok else None
        required = expected["evidencia"][field]
        supported = (quote is None if required is None else
                     isinstance(quote, str) and required in quote and quote in case["document"])
        fields[field] = {"valor_correcto": value_ok, "con_respaldo": value_ok and supported}
    return {
        "json_valido": valid_json, "formato_valido": format_ok, "por_campo": fields,
        "campos_correctos": sum(f["valor_correcto"] for f in fields.values()),
        "campos_con_respaldo": sum(f["con_respaldo"] for f in fields.values()),
        "abstencion_correcta": fields["monto"]["con_respaldo"] if expected["monto"] is None else None,
        "aceptado": all(f["con_respaldo"] for f in fields.values()),
    }


def demo(cases):
    """La primera respuesta cita el subtotal. El adaptador falla un control de formato."""
    correct = [json.dumps(c["expected"], ensure_ascii=False) for c in cases[:3]]
    wrong = {**cases[0]["expected"], "monto": "225000"}
    wrong["evidencia"] = {**wrong["evidencia"], "monto": "Subtotal $225.000"}
    return {
        "origen": "Simulación con salidas escritas para practicar la rúbrica",
        "base": [json.dumps(wrong, ensure_ascii=False), correct[1], "Pendiente.", "12", "SUR"],
        "lora": [*correct, "12", '{"respuesta":"SUR"}'],
    }


def train(args, cases):
    try:
        import torch
        from peft import LoraConfig, TaskType, get_peft_model
        from transformers import AutoModelForCausalLM, AutoTokenizer, set_seed
    except ImportError as error:
        raise RuntimeError("Instala torch, transformers y peft según README.md") from error

    device = "cuda" if args.device == "auto" and torch.cuda.is_available() else args.device
    if device == "auto":
        device = "cpu"
    if device == "cuda" and not torch.cuda.is_available():
        raise RuntimeError("CUDA no disponible. Usa --device cpu para pruebas costosas o --demo para el análisis")
    set_seed(SEED)
    tokenizer = AutoTokenizer.from_pretrained(args.model, revision=args.revision)
    if not tokenizer.chat_template:
        raise RuntimeError("El checkpoint necesita una plantilla de chat de un modelo de instrucciones")
    dtype = torch.float16 if device == "cuda" else torch.float32
    model = AutoModelForCausalLM.from_pretrained(
        args.model, revision=args.revision, torch_dtype=dtype,
    ).to(device)
    revision = getattr(model.config, "_commit_hash", None) or args.revision

    def prompt_ids(prompt):
        return tokenizer.apply_chat_template(
            [{"role": "user", "content": prompt}], tokenize=True, add_generation_prompt=True, return_dict=False,
        )

    @torch.inference_mode()
    def predict(active_model):
        active_model.eval()
        outputs = []
        for case in cases:
            prompt = torch.tensor([prompt_ids(case["prompt"])], device=device)
            generated = active_model.generate(
                input_ids=prompt,
                attention_mask=torch.ones_like(prompt),
                max_new_tokens=200,
                do_sample=False,
                pad_token_id=tokenizer.eos_token_id,
            )
            outputs.append(tokenizer.decode(generated[0, prompt.shape[1]:], skip_special_tokens=True).strip())
        return outputs

    base = predict(model)
    adapted = get_peft_model(model, LoraConfig(
        task_type=TaskType.CAUSAL_LM, r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"],
    ))
    optimizer = torch.optim.AdamW((p for p in adapted.parameters() if p.requires_grad), lr=2e-4)
    train_cases = training_cases()
    random.Random(SEED).shuffle(train_cases)
    adapted.train()
    if device == "cuda":
        torch.cuda.synchronize()
        torch.cuda.reset_peak_memory_stats()
    start = perf_counter()
    for step in range(args.steps):
        case = train_cases[step % len(train_cases)]
        prefix = prompt_ids(case["prompt"])
        completion = tokenizer.encode(
            json.dumps(case["expected"], ensure_ascii=False, separators=(",", ":")),
            add_special_tokens=False,
        ) + [tokenizer.eos_token_id]
        inputs = torch.tensor([prefix + completion], device=device)
        labels = torch.tensor([[-100] * len(prefix) + completion], device=device)
        loss = adapted(input_ids=inputs, attention_mask=torch.ones_like(inputs), labels=labels).loss
        loss.backward()
        optimizer.step()
        optimizer.zero_grad(set_to_none=True)
        if step % 4 == 0 or step + 1 == args.steps:
            print(f"Paso {step + 1}/{args.steps} · pérdida {loss.item():.3f}", file=sys.stderr)
    if device == "cuda":
        torch.cuda.synchronize()
    elapsed = perf_counter() - start
    peak_mib = torch.cuda.max_memory_allocated() / 1024**2 if device == "cuda" else None
    lora = predict(adapted)
    adapter_dir = args.out.with_suffix("").with_name(args.out.stem + "-adapter")
    adapted.save_pretrained(adapter_dir)
    return {
        "origen": "corrida de entrenamiento",
        "versiones": {lib: version(lib) for lib in ("torch", "transformers", "peft")},
        "hardware": torch.cuda.get_device_name() if device == "cuda" else "cpu",
        "decodificacion": {"do_sample": False, "max_new_tokens": 200},
        "modelo": args.model, "revision": revision, "dispositivo": device, "semilla": SEED,
        "pasos": args.steps, "rango": 8, "alpha": 16, "tasa_aprendizaje": 2e-4,
        "documentos_ajuste": [c["id"] for c in train_cases[:args.steps]],
        "segundos_entrenamiento": elapsed, "memoria_cuda_pico_mib": peak_mib,
        "adaptador": str(adapter_dir),
        "base": base, "lora": lora,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--demo", action="store_true", help="evaluar salidas didácticas sin instalar modelos")
    mode.add_argument("--train", action="store_true", help="cargar una base y entrenar LoRA")
    parser.add_argument("--evaluar", type=Path, nargs="?", const=RESERVE, metavar="ARCHIVO",
                        help="con --train, sustituir la práctica por una reserva de órdenes")
    parser.add_argument("--model", default=DEFAULT_MODEL)
    parser.add_argument("--revision", default="main")
    parser.add_argument("--device", choices=("auto", "cpu", "cuda"), default="auto")
    parser.add_argument("--steps", default=24, type=int)
    parser.add_argument("--tarifa-clp-hora", type=float, help="precio de una hora de cómputo en CLP")
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    if args.evaluar and not args.train:
        parser.error("--evaluar requiere --train. La demostración utiliza solo casos de práctica")
    if args.tarifa_clp_hora is not None and (
        args.demo or not math.isfinite(args.tarifa_clp_hora) or args.tarifa_clp_hora < 0
    ):
        parser.error("La tarifa requiere --train y un precio por hora finito y no negativo")
    if args.steps < 1:
        parser.error("--steps debe ser positivo")
    if args.train and args.out is None:
        parser.error("--train requiere --out para guardar el reporte y el adaptador")
    if args.out and args.evaluar and args.out.resolve() == args.evaluar.resolve():
        parser.error("Elige una salida distinta del archivo de reserva")
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)

    try:
        cases = evaluation_cases(args.evaluar)
        report = demo(cases) if args.demo else train(args, cases)
    except (RuntimeError, OSError, ValueError, KeyError, TypeError) as error:
        parser.exit(2, f"{error}\n")
    report["modo"] = "evaluacion" if args.evaluar else ("simulacion" if args.demo else "prueba")
    report["consigna"] = INSTRUCTION
    if args.train:
        report["tarifa_clp_hora"] = args.tarifa_clp_hora
        report["costo_ajuste_clp"] = (
            None if args.tarifa_clp_hora is None
            else report["segundos_entrenamiento"] * args.tarifa_clp_hora / 3600
        )
    if args.evaluar:
        report["reserva"] = args.evaluar.name
        report["reserva_de_ejemplo"] = args.evaluar.resolve() == RESERVE.resolve()
    predictions = {variant: report.pop(variant) for variant in ("base", "lora")}
    report["resultados"] = [
        {
            "caso": case["id"], "grupo": case["group"], "referencia": case["expected"],
            "entrada": case.get("document", case["prompt"]),
            **{
                variant: {"salida": outputs[index], **evaluate(case, outputs[index])}
                for variant, outputs in predictions.items()
            },
        }
        for index, case in enumerate(cases)
    ]
    result = json.dumps(report, ensure_ascii=False, indent=2)
    if args.out:
        args.out.write_text(result + "\n", encoding="utf-8")
        print(args.out)
    else:
        print(result)


if __name__ == "__main__":
    main()
