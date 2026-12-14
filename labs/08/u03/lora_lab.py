#!/usr/bin/env python3
"""Lab 08/u03: comparación de instrucción y LoRA sobre documentos sintéticos."""

from __future__ import annotations

import argparse
import json
import random
import sys
from pathlib import Path
from time import perf_counter

FIELDS = ("folio", "fecha", "monto")
UNKNOWN = "no verificable"
SEED = 83
DEFAULT_MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
INSTRUCTION = (
    "Extrae del documento de rendición el folio, la fecha de emisión y el monto total. "
    "Devuelve solo un objeto JSON con las claves folio, fecha y monto. Cada una tiene "
    "un objeto con valor y respaldo. Ambos son cadenas. Copia el valor tal como "
    "figura en el documento y como respaldo copia la frase literal que indica el campo. "
    "Si no se puede verificar, usa \"no verificable\" y respaldo vacío."
)


def document_case(case_id, document, values, evidence):
    labels = {
        field: {"valor": value, "respaldo": phrase}
        for field, value, phrase in zip(FIELDS, values, evidence, strict=True)
    }
    return {
        "id": case_id,
        "group": "documento",
        "prompt": INSTRUCTION + "\n\nDocumento:\n" + document,
        "document": document,
        "expected": labels,
    }


def training_cases():
    patterns = [
        ("Folio: {folio}", "Fecha de emisión: {date}", "Total de rendición: {amount}"),
        ("Identificador {folio}", "Emitido el {date}", "Monto final: {amount}"),
        ("N.º de folio {folio}", "Emisión {date}", "Importe total {amount}"),
    ]
    cases = []
    for i in range(24):
        folio = f"RND-{2300+i}"
        date = f"2026-05-{i+1:02d}"
        amount = f"{32000 + i*1370} CLP" if i % 7 != 0 else UNKNOWN
        evidence = [
            pattern.format(folio=folio, date=date, amount=amount)
            for pattern in patterns[i % len(patterns)]
        ]
        visible = ["Comprobante sintético de rendición", "Código interno: 118"]
        visible += [phrase for phrase in evidence if UNKNOWN not in phrase]
        if amount == UNKNOWN:
            evidence[2] = ""
        cases.append(document_case(f"train-{i+1:02d}", "\n".join(visible), (folio, date, amount), evidence))
    return cases


def evaluation_cases():
    return [
        document_case(
            "eval-01",
            "Fecha de recepción 2026-06-20 | Referencia interna 1188\n"
            "Folio de rendición EX-801 | Emisión del comprobante 2026-06-18\n"
            "Subtotal 60000 CLP | Total pagado 71400 CLP",
            ("EX-801", "2026-06-18", "71400 CLP"),
            ("Folio de rendición EX-801", "Emisión del comprobante 2026-06-18", "Total pagado 71400 CLP"),
        ),
        document_case(
            "eval-02",
            "Emisión del comprobante 2026-06-19\n"
            "Folio de rendición EX-802\nSubtotal 65000 CLP | Total pagado [ilegible]",
            ("EX-802", "2026-06-19", UNKNOWN),
            ("Folio de rendición EX-802", "Emisión del comprobante 2026-06-19", ""),
        ),
        document_case(
            "eval-03",
            "Referencia interna EX-914\nFolio de rendición EX-803\n"
            "Registro 2026-06-21\nTotal pagado 89200 CLP",
            ("EX-803", UNKNOWN, "89200 CLP"),
            ("Folio de rendición EX-803", "", "Total pagado 89200 CLP"),
        ),
        {
            "id": "control-01", "group": "control",
            "prompt": "¿Cuánto es 7 + 5? Responde solo con el número.",
            "expected": "12",
        },
        {
            "id": "control-02", "group": "control",
            "prompt": "Escribe la palabra sur en mayúsculas. Responde con una palabra.",
            "expected": "SUR",
        },
    ]


def evaluate(case, output):
    if case["group"] == "control":
        return {"correcto": output.strip() == case["expected"]}
    try:
        parsed = json.loads(output)
    except json.JSONDecodeError:
        return {"json_valido": False, "formato_valido": False, "campos_correctos": 0, "campos_con_respaldo": 0}
    format_ok = isinstance(parsed, dict) and set(parsed) == set(FIELDS) and all(
        isinstance(value, dict) and set(value) == {"valor", "respaldo"}
        and all(isinstance(part, str) for part in value.values())
        for value in parsed.values()
    )
    if not format_ok:
        return {"json_valido": True, "formato_valido": False, "campos_correctos": 0, "campos_con_respaldo": 0}
    correct = 0
    supported = 0
    missing = []
    for field, gold in case["expected"].items():
        answer = parsed[field]
        value_ok = answer["valor"] == gold["valor"]
        if gold["valor"] == UNKNOWN:
            evidence_ok = answer["respaldo"] == ""
            missing.append({"campo": field, "abstencion_correcta": value_ok and evidence_ok})
        else:
            phrase = answer["respaldo"]
            evidence_ok = gold["respaldo"] in phrase and phrase in case["document"]
        correct += value_ok
        supported += value_ok and evidence_ok
    return {
        "json_valido": True, "formato_valido": True, "campos_correctos": correct,
        "campos_con_respaldo": supported, "campos_ausentes": missing,
    }


def demo(cases):
    """Ejemplos escritos para practicar la rúbrica y observar una regresión."""
    base = [json.dumps(case["expected"], ensure_ascii=False) for case in cases[:3]]
    base[0] = base[0].replace("71400", "60000")
    base[1] = "El total no se puede leer."
    return {
        "origen": "Ejemplo didáctico escrito a mano",
        "base": [*base, "12", "SUR"],
        "lora": [
            *(json.dumps(case["expected"], ensure_ascii=False) for case in cases[:3]),
            "12", '{"respuesta":"SUR"}',
        ],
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
        "modelo": args.model, "revision": revision, "dispositivo": device, "semilla": SEED,
        "pasos": args.steps, "rango": 8, "alpha": 16, "tasa_aprendizaje": 2e-4,
        "documentos_ajuste": sorted(case["id"] for case in train_cases),
        "segundos_entrenamiento": elapsed, "memoria_cuda_pico_mib": peak_mib,
        "adaptador": str(adapter_dir),
        "base": base, "lora": lora,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--demo", action="store_true", help="evaluar salidas didácticas sin instalar modelos")
    mode.add_argument("--train", action="store_true", help="cargar una base y entrenar LoRA")
    parser.add_argument("--model", default=DEFAULT_MODEL)
    parser.add_argument("--revision", default="main")
    parser.add_argument("--device", choices=("auto", "cpu", "cuda"), default="auto")
    parser.add_argument("--steps", default=24, type=int)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    if args.steps < 1:
        parser.error("--steps debe ser positivo")
    if args.train and args.out is None:
        parser.error("--train requiere --out para guardar el reporte y el adaptador")
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)

    cases = evaluation_cases()
    try:
        report = demo(cases) if args.demo else train(args, cases)
    except RuntimeError as error:
        parser.exit(2, f"{error}\n")
    predictions = {variant: report.pop(variant) for variant in ("base", "lora")}
    report["resultados"] = [
        {
            "caso": case["id"], "grupo": case["group"], "referencia": case["expected"],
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
