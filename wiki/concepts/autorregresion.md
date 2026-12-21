---
type: concept
course: 08
sources: [vaswani2017attention, jurafskymartin2026slp, programa-08 u01 bloque 1]
updated: 2026-12-16
---

# Concepto — Generación autorregresiva

**Definición (clase):** el modelo predice el siguiente token condicionando solo en el prefijo ya generado (y el prompt); la secuencia se construye token a token.

## Mecanismo / consecuencias

- Cada paso muestrea (o argmax) de una distribución sobre el vocabulario; errores tempranos se **propagan**.
- Explica sensibilidad al orden del contexto y a la longitud: el prefijo es el único «estado» explícito.
- Distinto de un clasificador encoder que ve la secuencia completa de una vez.

## En el curso

- 08/u01 bloque 1; atribución de comportamientos («sigue inventando» tras un primer token malo).
- Viz típica: `autoregressive`.

## Sources

- [vaswani2017attention](../sources/vaswani2017attention.md) · [teach-08-u01](../synthesis/teach-08-u01.md)

## Ver también

- [atencion-causal.md](atencion-causal.md) · [temperatura.md](temperatura.md) · [token.md](token.md)
