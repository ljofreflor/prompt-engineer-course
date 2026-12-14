# Guion 08/u01 · Arquitectura y comportamiento del transformer

Corpus: `labs/08/ordenes/oc-2041.json`. Prefijo de trabajo: «El total aprobado es». Guía: `references/referents/curso-08-practicas.md`. Referente: Karpathy, nn-zero-to-hero, clases 7 y 8 (https://github.com/karpathy/nn-zero-to-hero).

## Bloque 1 — Autorregresión (60 min)

Fuente: Karpathy clases 7–8; programa 08, sesión 1 bloque 1.

- Exposición 20 min — El modelo no elige la frase completa: predice el siguiente token condicionado a todo lo anterior. Mostrar el prefijo «El total aprobado es» y pedir dos continuaciones antes de correr nada.
- Ejemplo 15 min — Avanzar un token sobre OC-2041. La entrada del paso siguiente incluye el token recién emitido. Si el primer token fue el subtotal, el resto de la frase se condiciona a ese error.
- Trabajo 20 min — Cada estudiante anota dos continuaciones y marca qué token cambió la entrada del paso 2.
- Cierre 5 min — Una frase: la traza distingue el paso de generación del muestreo, que viene en el bloque 3.

## Bloque 2 — Tokenización (60 min)

Fuente: programa 08, sesión 1 bloque 2. El referente de Karpathy muestra que el modelo no ve palabras.

- Exposición 20 min — Subpalabras: «aprobado», el monto con punto de miles y el mismo monto sin separador no cuestan lo mismo. En español el efecto es de factura, no solo de lingüística.
- Ejemplo 15 min — Contar tokens de dos escrituras de OC-2041: «$180.000» y «180000». Anotar la diferencia.
- Trabajo 20 min — Repetir el conteo con el subtotal 225000 escrito de las dos formas. Registrar cuál segmentación empuja al modelo hacia el número equivocado.
- Cierre 5 min — La diferencia de segmentación no es un efecto de temperatura.

## Bloque 3 — Muestreo (60 min)

Fuente: Karpathy (temperatura en el lazo de generación); lab `labs/08/u01/run_decode_probe.py`.

- Exposición 20 min — Temperatura y núcleo cambian la distribución del siguiente token. No cambian el vocabulario ni la tokenización.
- Ejemplo 15 min — Misma orden OC-2041, dos temperaturas en LM Studio. Guardar las salidas.
- Trabajo 20 min — Entregar la traza anotada: una diferencia que es tokenización y otra que es muestreo.
- Cierre 5 min — Si las dos salidas cambian el folio, eso no se explica por la temperatura.

## Bloque 4 — Escalamiento (60 min)

Fuente: programa 08, sesión 1 bloque 4 (Kaplan / Hoffmann, citados en la lectura, no reescritos).

- Exposición 20 min — La ley de escalamiento reparte cómputo entre parámetros y datos. Explica por qué un modelo chico puede bastar para extraer un monto.
- Ejemplo 15 min — Sobre OC-2041, preguntar qué fallaría igual en un modelo más grande: seguir el subtotal si el prefijo ya lo dijo.
- Trabajo 20 min — Cada estudiante escribe qué parte del error de OC-2041 no se cura con más parámetros.
- Cierre 5 min — El entregable de la unidad es la traza, no un ranking de modelos.
