# Guion 08/u03 · Vías de adaptación · Evaluación 1

Corpus: `oc-2041.json` para enseñar; `oc-2042.json` queda reservado y no entra al ajuste. Referente: ficha pública de Generative AI with LLMs (DeepLearning.AI / AWS). El notebook de Coursera no se versiona. Guía: `references/referents/curso-08-practicas.md`.

## Bloque 1 — Qué modifica cada vía (60 min)

Fuente: programa 08 sesión 3 bloque 1; ficha DL.AI (adaptación, no el vídeo).

- Exposición 20 min — La instrucción cambia el comportamiento de esta llamada. El ajuste cambia el modelo. Ninguno de los dos inventa el monto aprobado si el ejemplo de entrenamiento enseñó el subtotal.
- Ejemplo 15 min — Sobre OC-2041, una consigna que define «monto = monto aprobado, no subtotal». Correrla y anotar el campo.
- Trabajo 20 min — Escribir qué fallaría igual si la consigna es buena y el documento de entrenamiento estaba mal etiquetado.
- Cierre 5 min — OC-2042 no se muestra todavía.

## Bloque 2 — Árbol de decisión (60 min)

Fuente: programa, bloque 2.

- Exposición 20 min — Si falta conocimiento vigente, la vía es recuperación, no LoRA. Si falta el formato del campo, el ajuste puede servir.
- Ejemplo 15 min — Caso OC-2041: el documento ya trae el monto aprobado. Lo que falta es no copiar el subtotal. Eso es comportamiento, no un hecho ausente.
- Trabajo 20 min — Cada equipo marca en el árbol: instrucción, recuperación o ajuste, y la alternativa que descarta.
- Cierre 5 min — La decisión se escribe antes de entrenar.

## Bloque 3 — LoRA (60 min)

Fuente: Hu et al. (2022), lectura del programa; lab `labs/08/u03/lora_lab.py`.

- Exposición 20 min — El adaptador de bajo rango no reserva documentos «parecidos» por su cuenta. El equipo tiene que haber apartado OC-2042 antes.
- Ejemplo 15 min — Recorrer el modo demo del lab: qué campo mejora y cuál error persiste.
- Trabajo 20 min — Si hay entorno de entrenamiento, un paso de ajuste solo con OC-2041 y variantes de formato. Si no, completar el análisis del modo demo y dejar el entrenamiento para el trabajo autónomo, como dice el deck.
- Cierre 5 min — Anotar memoria y si el error del subtotal sigue.

## Bloque 4 — Evaluación 1 (60 min)

Fuente: programa, bloque 4. Entregable de la guía.

- Exposición 20 min — La comparación es instrucción contra adaptador, en OC-2042, que no se usó para entrenar.
- Ejemplo 15 min — Tabla por campo: folio, fecha, monto aprobado. Un error que persiste vale más que el promedio.
- Trabajo 20 min — Decidir si la mejora justifica entrenar y mantener el adaptador. Si el fallo era que faltaba el documento vigente, decir qué cambiaría al recuperarlo.
- Cierre 5 min — Sin resultado por campo no hay nota de la evaluación 1.
