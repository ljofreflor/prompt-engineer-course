# Guion 10/u03 · Contrato de datos

Ejemplo: `labs/10/u03/contrato_ejemplo.md`. Plantilla: `labs/10/u03/contrato_datos.md`. Sigue el caso de cobranza de 10/u01, no las órdenes del curso 08. Fuentes: Paleyes et al. (2022) sobre despliegue; el propio programa de la unidad (esquema, train/serve, etiquetas).

## Bloque 1 — Esquema y linaje (60 min)

Fuente: programa 10/u03, bloque 1.

- Exposición 20 min — El contrato dice quién produce el dato, qué significa cada campo y qué pasa si falta. Sin eso el modelo se entrena de un archivo y se sirve de otro.
- Ejemplo 15 min — Recorrer el ejemplo: `compromiso_7d` es etiqueta y puede ser nulo; el RUT no es un campo.
- Trabajo 20 min — Cada equipo copia la plantilla y completa productor, consumidor y cuatro campos de su caso.
- Cierre 5 min — Un campo sin semántica no entra al contrato.

## Bloque 2 — Train / serve (60 min)

Fuente: programa, bloque 2 (desalineación y fuga).

- Exposición 20 min — El fallo clásico es calcular la feature distinto en entrenamiento y en el lote del lunes, o unir una etiqueta que todavía no existía.
- Ejemplo 15 min — En el ejemplo, el join con el llamado de la misma semana está prohibido. La etiqueta espera 7 días.
- Trabajo 20 min — Marcar en la plantilla si el código de features es el mismo y qué join sería una fuga.
- Cierre 5 min — «Después lo vemos en el notebook» no es una respuesta.

## Bloque 3 — Etiquetas y bucles (60 min)

Fuente: programa, bloque 3.

- Exposición 20 min — Si el sistema solo llama a quien el modelo elige, la etiqueta deja de representar a la cartera. Por eso hay una reserva no intervenida.
- Ejemplo 15 min — El 10% del ejemplo es un supuesto de diseño, no una medición. El proxy «contestó» no sustituye al compromiso de pago.
- Trabajo 20 min — Escribir la latencia de la etiqueta y si habrá reserva. Si no la hay, decir qué comparación se pierde.
- Cierre 5 min — Un proxy se nombra como proxy.

## Bloque 4 — Taller (60 min)

Fuente: plantilla del lab. Entregable: contrato versionado junto al design doc.

- Exposición 20 min — La crítica cruzada busca un campo que el consumidor no podría validar el lunes.
- Ejemplo 15 min — En el ejemplo, la cuarentena de filas inválidas es la degradación. No se rellena el monto con cero.
- Trabajo 20 min — Cerrar el contrato y recibir una objeción escrita de otro equipo.
- Cierre 5 min — Lo que no está en el archivo no es parte del acuerdo.
