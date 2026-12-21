---
type: source
course: 08
sources: [hoffmann2022chinchilla, references/papers/hoffmann2022chinchilla/, https://arxiv.org/abs/2203.15556]
updated: 2026-12-16
---

# Fuente — Hoffmann et al. (2022) Training Compute-Optimal LLMs (Chinchilla)

Raw: `references/papers/hoffmann2022chinchilla/` · bib `hoffmann2022chinchilla` · [arXiv:2203.15556](https://arxiv.org/abs/2203.15556).

## Claim útil para clase (1 frase)

Bajo un presupuesto de cómputo fijo, el entrenamiento compute-óptimo escala **tamaño del modelo y número de tokens de entrenamiento en proporciones iguales**; muchos LLMs grandes estaban **subentrenados** en datos.

## Takeaways para 08/u01 bloque 4

| Idea | Qué enseñar | Qué no meter |
|------|-------------|--------------|
| Vs Kaplan | 10× cómputo → ~igual factor en \(N\) y tokens (no 5.5× / 1.8×) | Rehacer las 400 corridas |
| Chinchilla 70B | Mismo cómputo que Gopher 280B, 4× más datos → mejor en evaluación | Batalla de leaderboards |
| Consecuencia de campo | Modelos más pequeños bien entrenados pueden ser competentes; importa el **dato** | TCO de inferencia (u05) |

## Definición lista para presentación

- **Compute-óptimo (Chinchilla)** — para un FLOP budget dado, elegir \(N\) y tokens de train que minimizan pérdida; empíricamente, escalarlos a la par.

## Puente OC / manager

“Más parámetros” no es la única palanca; un modelo mediano bien alimentado puede bastar — puente a u04/u05 sin descarrilar.

## Enlaces wiki

- Concept: [escalamiento](../concepts/escalamiento.md)
- Contraste: [kaplan2020scaling](kaplan2020scaling.md)
- Enseñar: [teach-08-u01](../synthesis/teach-08-u01.md) bloque 4
