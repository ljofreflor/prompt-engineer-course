---
type: concept
course: 08
sources: [programa-08 u01 bloque 3, decode-controls viz]
updated: 2026-12-16
---

# Concepto — Temperatura (y muestreo)

**Definición (clase):** la temperatura reescala los logits antes del softmax; valores altos aplanan la distribución (más diversidad/riesgo); bajos la concentran (más «determinista» aparente).

## Mecanismo / consecuencias

- Nucleus / top-k recortan la cola; interactúan con temperatura.
- **Reproducibilidad no está garantizada** solo con temperature=0 (implementación, empates, batching).
- Para evaluación y labs: fijar seed cuando exista, declarar decode params, repetir runs.

## En el curso

- 08/u01 bloque 3; viz `decode-controls`.
- Lab: mismo prompt, variar temperatura, registrar variabilidad.

## Sources

- [teach-08-u01](../synthesis/teach-08-u01.md) (bloque 3; sin paper único del syllabus)

## Ver también

- [autorregresion.md](autorregresion.md) · [entities/08-u01.md](../entities/08-u01.md)
