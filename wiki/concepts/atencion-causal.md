---
type: concept
course: 08
sources: [vaswani2017attention, programa-08 u01 bloque 1]
updated: 2026-12-16
---

# Concepto — Atención causal (decoder-only)

**Definición (clase):** en transformers de sólo decodificador, cada posición atiende a sí misma y a posiciones **anteriores**, nunca al futuro; es la máscara que hace posible el entrenamiento y la generación autorregresiva.

## Mecanismo / consecuencias

- Costo de atención densa crece ~cuadrático con la longitud de la secuencia.
- KV-cache reutiliza claves/valores ya calculados en la fase de generación.
- Diferencia con modelos encoder (bidireccionales) vistos en NLP clásico.

## En el curso

- 08/u01 bloque 1; puente a latencia TTFT/TPOT en u05.
- Ecuación/atención: detalle en papers; clase muestra máscara + costo.

## Sources

- [vaswani2017attention](../sources/vaswani2017attention.md) · [teach-08-u01](../synthesis/teach-08-u01.md)

## Ver también

- [autorregresion.md](autorregresion.md) · [lost-middle.md](lost-middle.md)
