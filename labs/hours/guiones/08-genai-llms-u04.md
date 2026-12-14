# Guion 08/u04 · Abierto y cerrado

Corpus: las tres órdenes de `labs/08/ordenes/`. Referente: Full Stack Deep Learning, LLMOps (https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/). Lab: `labs/08/u04/estimate_cost.py`. Guía: `references/referents/curso-08-practicas.md`.

## Bloque 1 — Qué significa abierto (60 min)

Fuente: programa 08 sesión 4 bloque 1; FSDL LLMOps (operación, no el vídeo).

- Exposición 20 min — Pesos públicos con licencia permisiva no son lo mismo que pesos con restricción de uso. Para una extracción de órdenes en Chile importa si el dato puede salir del equipo.
- Ejemplo 15 min — OC-2041 no es un dato real, pero el ejercicio se trata como si el monto aprobado fuera interno: no se pega en un chat público.
- Trabajo 20 min — Cada equipo anota el grado de apertura del modelo local que tiene en LM Studio y una restricción que le importaría.
- Cierre 5 min — La etiqueta «open» no cierra la decisión.

## Bloque 2 — Dimensiones que deciden (60 min)

Fuente: programa, bloque 2; FSDL LLMOps.

- Exposición 20 min — Calidad, privacidad y latencia se fijan antes de mirar el precio. El mínimo de calidad de este curso es el monto aprobado de OC-2041, no el subtotal.
- Ejemplo 15 min — Misma orden en local y, si hay clave de práctica, en una API. Si no hay clave, usar la planilla del lab con los dos lados y declararlo.
- Trabajo 20 min — Tabla: ¿acertó 180000? ¿el texto salió de la máquina? ¿en cuántos segundos?
- Cierre 5 min — Un lado que acierta el subtotal no pasa el mínimo.

## Bloque 3 — Punto de cruce (60 min)

Fuente: programa, bloque 3; `estimate_cost.py`.

- Exposición 20 min — A poco volumen la API suele costar menos. A volumen alto y estable, el fijo local puede cruzar. El número es perecible.
- Ejemplo 15 min — Correr el lab con dos `REQ_PER_DAY` distintos, mismas órdenes (una llamada por documento).
- Trabajo 20 min — Marcar el volumen de cruce y el supuesto (precio, utilización, vatios) que invertiría la recomendación.
- Cierre 5 min — Sin ese supuesto la recomendación no se entrega.

## Bloque 4 — Dependencia (60 min)

Fuente: programa, bloque 4. Entregable de la guía.

- Exposición 20 min — La mitigación es una segunda vía ya medida, no una frase sobre vendor lock-in.
- Ejemplo 15 min — Si el local falla OC-2042 y la API no, la alternativa no está «mantenida»: hay que decirlo.
- Trabajo 20 min — Redactar la decisión para los dos volúmenes y el supuesto que la cambia.
- Cierre 5 min — El JSON del lab se guarda con la recomendación.
