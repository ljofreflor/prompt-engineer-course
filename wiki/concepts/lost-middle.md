---
type: concept
course: 08
sources: [liu2024lostmiddle, programa-08 u01 bloque 2, u05 bloque 4]
updated: 2026-12-16
---

# Concepto — Lost in the middle

**Definición (clase):** con contextos largos, los modelos suelen usar mejor la información al **inicio y al final** del prompt que la del medio; la «ventana» nominal no implica uso uniforme.

## Mecanismo / consecuencias

- Diseñar entradas: hechos críticos (monto aprobado, cláusula) no deben enterrarse en el centro de un dump.
- Contexto extenso ≠ sustituto gratis de recuperación; trade-off de costo y degradación (u05).
- Viz: `lost-middle`.

## En el curso

- 08/u01 bloque 2; callback en evaluación/inferencia.
- Caso OC: poner el campo decisivo en posiciones «frías» y medir fallo.

## Sources

- [liu2024lostmiddle](../sources/liu2024lostmiddle.md) · [teach-08-u01](../synthesis/teach-08-u01.md)

## Ver también

- [token.md](token.md) · [atencion-causal.md](atencion-causal.md) · [entities/08-u01.md](../entities/08-u01.md)
