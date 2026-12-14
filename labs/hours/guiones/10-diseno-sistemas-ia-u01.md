# Guion 10/u01 · De la decisión al sistema

Outline: `references/referents/10-u01-spec-outline.md`. Este caso no es la orden de compra del curso 08. Ejemplo resuelto: `labs/10/u01/ficha_ejemplo.md`. Plantilla: `labs/10/u01/ficha_especificacion.md`.

## Bloque 1 — La decisión y su línea base (60 min)

Fuente: Kleinberg et al. (2015); Huyen (2022), caps. 1–2.

- Exposición 20 min — El sistema mejora una decisión que ya existe. Sin línea base no hay éxito. A veces la respuesta es no usar un modelo.
- Ejemplo 15 min — Recorrer la ficha de cobranza municipal: la decisión es qué cuentas entran a gestión esta semana, y la línea base es la tasa de recupero del proceso actual.
- Trabajo 20 min — Sin modelo, el equipo nombra la decisión, el actor y la línea base de su caso. Escribe qué resultado los haría abstenerse de proponer aprendizaje automático.
- Cierre 5 min — Si no hay acción ni métrica, la ficha se detiene aquí.

## Bloque 2 — Predicción, decisión y acción (60 min)

Fuente: Kleinberg (política de predicción); viz `decision-chain`.

- Exposición 20 min — Predecir la probabilidad de pago no cobra la cuenta. La acción y la ventana temporal acotan la arquitectura.
- Ejemplo 15 min — En la ficha ejemplo, la predicción habilita una llamada, no un castigo automático. La ventana es de un día hábil.
- Trabajo 20 min — Completar en la plantilla qué se predice, qué acción habilita y la ventana.
- Cierre 5 min — Una predicción correcta sin acción no pasa la crítica cruzada.

## Bloque 3 — Requisitos no funcionales (60 min)

Fuente: Paleyes et al. (2022); CS329Z (costo y latencia). Ecuación de la diapositiva de costo del error.

- Exposición 20 min — Latencia, costo unitario, disponibilidad y volumen admiten o matan una arquitectura. El costo del error no es un adjetivo.
- Ejemplo 15 min — En la ficha, un falso positivo (llamar a quien iba a pagar) y un falso negativo (no llamar a quien no paga) tienen pesos distintos. Se declaran como supuesto, no como dato inventado.
- Trabajo 20 min — Llenar la tabla de presupuestos con unidad y fuente. Donde no hay número, escribir «desconocido» y el plan de medición.
- Cierre 5 min — Un umbral sin unidad no es un presupuesto.

## Bloque 4 — Taller de especificación (60 min)

Fuente: Huyen caps. 1–2 (la especificación evaluable). Entregable: sección 1 del design doc.

- Exposición 20 min — La ficha tiene que poder leerla alguien que no estuvo en la sala. El ejemplo resuelto es el modelo; la plantilla es la entrega.
- Ejemplo 15 min — Crítica en voz alta de un campo débil del ejemplo: el valor de la línea base está marcado como plan de medición, no como cifra falsa.
- Trabajo 20 min — Cada equipo cierra su ficha y se la pasa a otro. El otro marca una afirmación que no podría verificar.
- Cierre 5 min — Lo que no quedó en la ficha no entra al design doc.
