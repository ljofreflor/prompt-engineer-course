# Guion 08/u06 · Evaluación · Evaluación 3

Corpus: `oc-2041` (subtotal vs aprobado), `oc-2042` (el mismo contraste) y `oc-2043` (monto ausente). El fixture corto de la corrida es `labs/08/u06/demo.json`: el caso `d3` comete el mismo error. Referente: Stanford HELM (https://github.com/stanford-crfm/helm). Guía: `references/referents/curso-08-practicas.md`.

## Bloque 1 — Tablas públicas (60 min)

Fuente: Liang et al. (HELM), lectura del programa; repositorio HELM.

- Exposición 20 min — Un marco holístico define escenario y métricas. Una tabla general no dice si el modelo distingue subtotal y monto aprobado.
- Ejemplo 15 min — Leer el escenario de `demo.json`: tres campos, fecha ISO, monto sin separador, ausencia como null.
- Trabajo 20 min — Escribir en una frase por qué un leaderboard no sustituye ese escenario.
- Cierre 5 min — El escenario se fija antes de mirar salidas.

## Bloque 2 — Conjunto propio (60 min)

Fuente: programa, bloque 2. HELM: el escenario incluye los casos difíciles.

- Exposición 20 min — El conjunto reserva subtotales, fechas ambiguas y campos ausentes. OC-2043 no tiene monto aprobado: copiar 54000 es fallo.
- Ejemplo 15 min — Dos personas etiquetan OC-2041 y OC-2043 sin verse. Comparan folio, fecha y monto.
- Trabajo 20 min — Escribir cómo se resuelve un desacuerdo: gana el campo que está en el documento, no el promedio.
- Cierre 5 min — Las etiquetas se congelan antes de evaluar al modelo.

## Bloque 3 — Jueces y concordancia (60 min)

Fuente: programa, bloque 3. El informe de `evaluate.py` trae acuerdo entre humanos y estabilidad al invertir el orden.

- Exposición 20 min — Un juez que prefiere la respuesta larga puede premiar al que explica el subtotal. Por eso el orden A/B se invierte.
- Ejemplo 15 min — Correr `make lab-08-u06` y leer `concordancia` en el JSON.
- Trabajo 20 min — Señalar un desacuerdo del demo y la línea del documento que lo decide.
- Cierre 5 min — Kappa sin el caso no se interpreta.

## Bloque 4 — Evaluación 3 (60 min)

Fuente: programa, bloque 4. Entregable de la guía.

- Exposición 20 min — La tasa de aceptación separa formato y monto. `d3` muestra al candidato que se queda en el subtotal.
- Ejemplo 15 min — Recorrer `resumen` y `controles_de_robustez` del JSON guardado en `labs/08/runs/`.
- Trabajo 20 min — Entregar el conjunto (aunque sea el demo más las tres órdenes), la rúbrica y un desacuerdo explicado con evidencia del documento.
- Cierre 5 min — Si se reentrena con estos errores, el conjunto deja de servir: hace falta otro.
