# Guion 08/u05 · Inferencia, costo, latencia y contexto · Evaluación 2

Corpus: `oc-2041.json`. El monto aprobado está en la última frase; el subtotal, antes. Referente: recorrido askFSDL (https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/). Lab: `labs/08/u05/measure_inference.py`. Guía: `references/referents/curso-08-practicas.md`.

## Bloque 1 — Latencia (60 min)

Fuente: programa 08 sesión 5 bloque 1; Kwon et al. en la lectura, no reescrito.

- Exposición 20 min — Tiempo al primer token y tiempo entre tokens no miden lo mismo. En extracción importa el total, porque la respuesta es corta y el documento es la entrada.
- Ejemplo 15 min — Medir OC-2041 completo. Anotar TTFT y tiempo total.
- Trabajo 20 min — Repetir una vez y quedarse con el mismo guion de medición, no con el mejor intento.
- Cierre 5 min — Un número sin la longitud de entrada no se compara.

## Bloque 2 — Costo (60 min)

Fuente: programa, bloque 2.

- Exposición 20 min — La entrada se paga aunque la respuesta sea «180000». Mandar las tres órdenes enteras no es gratis.
- Ejemplo 15 min — Contar tokens de OC-2041 completo y de un recorte que solo trae la línea autorizada y el monto aprobado.
- Trabajo 20 min — Costo por llamada con las tarifas que declara el lab, no con un precio recordado.
- Cierre 5 min — Entrada y salida van en columnas distintas.

## Bloque 3 — Cuantización y tamaño (60 min)

Fuente: programa, bloque 3.

- Exposición 20 min — Un modelo más chico puede acertar el monto y fallar el folio, o al revés. El tamaño no es un ranking.
- Ejemplo 15 min — Si hay dos modelos locales, la misma orden en ambos. Si no, declarar el único modelo y qué no se pudo comparar.
- Trabajo 20 min — Tabla de calidad del monto aprobado, no del subtotal.
- Cierre 5 min — La cuantización solo se afirma si se midió.

## Bloque 4 — Evaluación 2 (60 min)

Fuente: askFSDL (documento entero contra fragmentos). Programa, bloque 4.

- Exposición 20 min — El contexto largo manda el documento. La recuperación manda un recorte. Si el recorte trae el subtotal y no el monto aprobado, el modelo no puede acertar.
- Ejemplo 15 min — Tres posiciones: monto al principio, al medio y al final del texto de OC-2041. Más un recorte que omite la frase «Monto aprobado».
- Trabajo 20 min — Entregar latencia, tokens y costo por respuesta aceptable. Ante un monto incorrecto, mostrar si la evidencia iba en el fragmento.
- Cierre 5 min — Diagnosticar el fallo antes de cambiar el modelo.
