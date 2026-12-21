---
type: source
course: 08
sources: [kaplan2020scaling, references/papers/kaplan2020scaling/, https://arxiv.org/abs/2001.08361]
updated: 2026-12-16
---

# Fuente — Kaplan et al. (2020) Scaling Laws for Neural Language Models

Raw: `references/papers/kaplan2020scaling/` · bib `kaplan2020scaling` · [arXiv:2001.08361](https://arxiv.org/abs/2001.08361).

## Claim útil para clase (1 frase)

La pérdida sigue **leyes de potencia** suaves en tamaño de modelo \(N\), datos \(D\) y cómputo \(C\); con presupuesto fijo, Kaplan recomienda modelos **muy grandes** y parar **antes** de convergencia (más \(N\), relativamente menos tokens).

## Takeaways para 08/u01 bloque 4

| Idea | Qué enseñar | Qué no meter |
|------|-------------|--------------|
| Escala > forma | Ancho/profundidad importan poco vs \(N,D,C\) | Encajar todos los exponentes en una lámina |
| Power laws | Tendencias suaves en muchos órdenes de magnitud | Prometer pérdida →0 |
| Compute-óptimo (Kaplan) | Priorizar crecer \(N\); datos crecen más lento | Tratarlo como verdad eterna (ver Hoffmann) |

## Definición lista para presentación

- **Ley de escalamiento** — relación empírica predecible entre escala (\(N\), \(D\), \(C\)) y pérdida / desempeño.

## Contraste (obligatorio en clase)

Hoffmann/Chinchilla revisa la asignación: escalar **parámetros y tokens a la par**. Ver [hoffmann2022chinchilla](hoffmann2022chinchilla.md).

## Enlaces wiki

- Concept: [escalamiento](../concepts/escalamiento.md)
- Enseñar: [teach-08-u01](../synthesis/teach-08-u01.md) bloque 4
