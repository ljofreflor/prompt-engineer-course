---
type: concept
course: 08
sources: [kaplan2020scaling, hoffmann2022chinchilla, programa-08 u01 bloque 4]
updated: 2026-12-16
---

# Concepto — Escalamiento (leyes + compute-óptimo)

**Definición (clase):** relación empírica entre tamaño del modelo, datos de entrenamiento y cómputo, y la pérdida/desempeño; “compute-óptimo” es la asignación de ese presupuesto.

## Mecanismo / consecuencias

- **Kaplan (2020):** power laws; con \(C\) fijo, priorizar modelos grandes y parar antes de convergencia.
- **Hoffmann / Chinchilla (2022):** bajo el mismo \(C\), escalar **parámetros y tokens a la par**; muchos modelos grandes estaban subentrenados.
- Consecuencia de campo: aparecen modelos más pequeños competentes si el train es adecuado; no confundir isoFLOP de train con TCO de inferencia (u05).

## En el curso

- 08/u01 bloque 4.
- Sources: [kaplan2020scaling](../sources/kaplan2020scaling.md), [hoffmann2022chinchilla](../sources/hoffmann2022chinchilla.md).

## Ver también

- [teach-08-u01.md](../synthesis/teach-08-u01.md) · [entities/08-u01.md](../entities/08-u01.md)
