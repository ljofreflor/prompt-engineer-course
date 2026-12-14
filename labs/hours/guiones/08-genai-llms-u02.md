# Guion 08/u02 · Post-entrenamiento

Corpus: `labs/08/ordenes/oc-2041.json`. Referente: Hugging Face LLM Course, capítulo 11 (https://huggingface.co/learn/llm-course/chapter11/1). Guía: `references/referents/curso-08-practicas.md`.

## Bloque 1 — Pre-entrenamiento (60 min)

Fuente: HF LLM Course cap. 11; programa 08 sesión 2 bloque 1.

- Exposición 20 min — El modelo base continúa texto. No tiene obligación de devolver folio, fecha y monto en campos separados.
- Ejemplo 15 min — Misma orden OC-2041, sin plantilla de chat, pidiendo «el monto». Anotar si devuelve 225000 o 180000, y si respeta un formato.
- Trabajo 20 min — Cada estudiante guarda esa salida como columna «base».
- Cierre 5 min — Un acierto de formato aquí sería sorprendente; no se atribuye todavía a alineación.

## Bloque 2 — Instrucciones (60 min)

Fuente: HF cap. 11 (SFT). Programa, bloque 2.

- Exposición 20 min — El ajuste por instrucciones enseña a seguir la consigna. No demuestra, por sí solo, que el modelo «entienda» el monto aprobado.
- Ejemplo 15 min — La misma orden y la misma consigna, ahora en la variante de instrucciones de la misma familia, misma temperatura.
- Trabajo 20 min — Tabla de dos columnas: ¿formato válido? ¿monto = 180000?
- Cierre 5 min — Las dos preguntas se anotan por separado.

## Bloque 3 — Preferencias (60 min)

Fuente: programa 08, bloque 3 (Ouyang / Rafailov en lecturas). HF cap. 11 nombra la etapa de alineación.

- Exposición 20 min — La preferencia humana puede premiar respuestas largas y complacientes. En una extracción, lo correcto es corto y a veces abstenerse.
- Ejemplo 15 min — Comparar la longitud de la respuesta base y la de instrucciones sobre OC-2041. Si la segunda explica de más y cita el subtotal «por si acaso», eso es una hipótesis de alineación, no una prueba.
- Trabajo 20 min — Escribir la hipótesis en una frase y un control que la distinguiría de la plantilla de chat: repetir la variante de instrucciones sin la plantilla, o la base con la plantilla.
- Cierre 5 min — La comparación no identifica la etapa de forma causal. El entregable lo dice.

## Bloque 4 — Taller de atribución (60 min)

Fuente: programa 08, bloque 4. Entregable de la guía docente.

- Exposición 20 min — Recorrer la pareja de respuestas ya guardada. Atribuir formato a instrucciones y el número equivocado al documento, no a la etapa.
- Ejemplo 15 min — Si ambas variantes dicen 225000, el fallo sobrevivió al post-entrenamiento: es el hilo de OC-2041.
- Trabajo 20 min — Entregar las dos respuestas, la hipótesis y el control adicional.
- Cierre 5 min — Lo que no se corrió no se atribuye.
