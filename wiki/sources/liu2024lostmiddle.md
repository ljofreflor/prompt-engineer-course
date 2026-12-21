---
type: source
course: 08
sources: [liu2024lostmiddle, references/papers/liu2024lostmiddle/, https://arxiv.org/abs/2307.03172]
updated: 2026-12-16
---

# Fuente — Liu et al. (2024) Lost in the Middle

Raw: `references/papers/liu2024lostmiddle/` · bib `liu2024lostmiddle` · [arXiv:2307.03172](https://arxiv.org/abs/2307.03172).

## Claim útil para clase (1 frase)

Con contextos largos, el desempeño suele ser mejor si la información relevante está al **inicio o al final**; se degrada en el **medio** (curva en U), incluso en modelos “long-context”.

## Takeaways para 08/u01 (y callback u05)

| Idea | Qué enseñar | Qué no meter |
|------|-------------|--------------|
| Uso ≠ capacidad nominal | Ventana de 32k no implica uso uniforme | Replicar todo el paper |
| Primacy / recency | Hechos críticos (monto aprobado) no al centro de un dump | Debatir embeddings posicionales en detalle |
| Multi-doc QA + KV synth | Protocolo: variar posición y medir | Benchmarks NQ enteros en clase |
| Trade-off | Más contexto puede bajar accuracy | Arquitectura RAG completa (curso 10) |

## Definición lista para presentación

- **Lost in the middle** — degradación al usar información en el centro del contexto largo frente a extremos.

## Puente OC / lab

Mismo caso OC: poner “monto aprobado = 180000” al medio vs al final; comparar fallo. Viz: `lost-middle`.

## Enlaces wiki

- Concept: [lost-middle](../concepts/lost-middle.md)
- Enseñar: [teach-08-u01](../synthesis/teach-08-u01.md) bloque 2
