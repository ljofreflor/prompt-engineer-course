# Guion 08/u07 · Multimodalidad y defensa

Corpus: `oc-2041`. La imagen conserva columnas; la transcripción por filas conserva los caracteres y pierde qué número es el aprobado. Referente: Hugging Face Cookbook, RAG documental multimodal (https://huggingface.co/learn/cookbook/en/multimodal_rag_using_document_retrieval_and_vlms). Guía: `references/referents/curso-08-practicas.md`. Lab: `labs/08/u07/README.md`.

## Bloque 1 — Dos modalidades (60 min)

Fuente: programa 08 sesión 7; cookbook HF (la idea de documento e imagen, no el notebook copiado).

- Exposición 20 min — Un modelo de visión y un modelo de texto no ven el mismo objeto. La transcripción lineal puede poner el subtotal al lado del rótulo «aprobado».
- Ejemplo 15 min — Leer el texto de OC-2041 en el orden de las líneas y luego en el orden en que un OCR de columnas lo mezclaría.
- Trabajo 20 min — Marcar en el texto qué número está visualmente en la columna autorizada.
- Cierre 5 min — Perder las columnas es el riesgo, no «usar OCR».

## Bloque 2 — Riesgos del modelo (60 min)

Fuente: programa, eje de memorización y alucinación. No es el riesgo del sistema del curso 10.

- Exposición 20 min — Pedir el monto cuando no está (OC-2043) y recibirlo igual es alucinación. Ajustar con órdenes reales de la empresa sería otro riesgo: memorización.
- Ejemplo 15 min — OC-2043 en texto. La respuesta correcta es abstenerse.
- Trabajo 20 min — Escribir qué resultado haría derivar a una persona.
- Cierre 5 min — La instrucción «no inventes» no es un control.

## Bloque 3 — Comparación de canales (60 min)

Fuente: cookbook HF; guía docente u07.

- Exposición 20 min — Sesiones independientes: una con la imagen de la orden, otra con la transcripción. No se le cuenta al modelo cuál canal es.
- Ejemplo 15 min — Pedir el monto aprobado y el respaldo (línea o zona). Comparar con 180000.
- Trabajo 20 min — Tabla campo por campo: folio, fecha, monto, y de dónde lo sacó cada canal.
- Cierre 5 min — Si ambos dicen 225000, la visión no salvó el hilo.

## Bloque 4 — Defensa (60 min)

Fuente: programa, cierre del curso. Entregable de la guía.

- Exposición 20 min — La defensa recomienda cuándo usar visión, cuándo basta el texto y cuándo derivar. El criterio es el error de OC-2041, seguido desde u01.
- Ejemplo 15 min — Un caso: columnas rotas → visión o persona. Texto lineal bien rotulado → texto. Monto ausente → persona, no el subtotal.
- Trabajo 20 min — Cada equipo escribe la recomendación en una página, con el campo que falló y la evidencia.
- Cierre 5 min — Sin el paquete de órdenes el relato no cierra.
