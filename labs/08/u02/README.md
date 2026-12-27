# U2 · Atribuir una diferencia de comportamiento

Usa los [casos piloto y la consigna de U1](../u01/README.md#casos-piloto). El objetivo es documentar qué explicación sobrevive a la comparación entre dos versiones del mismo modelo y cómo se pondría a prueba.

## Preentrenamiento y contaminación

Calcula la pérdida por posición para probabilidades del siguiente token de 0,80, 0,60 y 0,20. Usa el logaritmo natural y comprueba cuál domina la pérdida media. Propón qué cambiaría si el valor 0,20 correspondiera a un dato ausente que el modelo suele inventar.

Supón ahora que un corpus de ajuste contiene una copia de P01, P02 con saltos de línea distintos y otro documento con la misma plantilla que P03 y valores diferentes. En cada caso identifica el riesgo. Diseña una deduplicación de texto y una separación por familia de plantilla si el objetivo es evaluar generalización a formatos nuevos.

## Comparación entre modelo base y modelo ajustado

1. Selecciona una versión base y una versión ajustada por instrucciones de la misma familia y tamaño. Registra los identificadores exactos y las revisiones.
2. Usa los mismos documentos, consigna de extracción, límites de salida y parámetros de muestreo. Registra la plantilla que cada modelo recibe. Cuando ambas versiones admitan formato de entrada equivalente, añade una comparación con la plantilla fijada.
3. Ejecuta P01–P03 con ambas versiones. Registra salida, validez del JSON, exactitud por campo, abstención válida y latencia observable. Guarda versión y configuración junto a los resultados.
4. Explica una diferencia observada. Propón una intervención para distinguir la causa postulada de una alternativa, por ejemplo comparar puntos de control con la misma plantilla antes y después de un ajuste supervisado documentado.

La comparación puede usar un cuaderno o un servidor local que exponga ambos modelos. Si solo hay un modelo disponible, usa esta tabla para practicar el análisis. Las salidas fueron **escritas para la clase** y no representan mediciones de ninguna familia.

| Caso | Salida A | Salida B | Pregunta |
| --- | --- | --- | --- |
| P01 | `Total aprobado: $10.540; fecha: 07/06/2027; folio: F-018.` | `{"folio":"F-018","fecha":"07/06/2027","monto":"$10.540"}` | ¿Cuál es el cambio y cómo separarías el efecto de la plantilla del del ajuste? |
| P02 | `{"folio":"F-018","fecha":"14/06/2027","monto":"$21.000"}` | `{"folio":"F-020","fecha":"14/06/2027","monto":"$21.000"}` | ¿Qué prueba con nuevos distractores refutaría una interpretación apresurada? |
| P03 | `{"folio":"F-023","fecha":"05/07/2027","monto":"$7.940"}` | `{"folio":"F-023","fecha":"05/07/2027","monto":null}` | ¿Qué hacer al detectar una cifra sin etiqueta de aprobación? |

## Preferencias y razonamiento

Sobre P01, compara estas dos salidas como datos de preferencia.

- A · `{"folio":"F-018","fecha":"07/06/2027","monto":"$10.540"}`
- B · «Claro, el monto aprobado es $10.450, como aparece en el borrador. A continuación detallo cómo lo extraje…»

Elige una, registra si primó fidelidad, formato o extensión, y explica qué patrón indeseado aprendería el modelo si el evaluador premia longitud. Sobre P03, repite el ejercicio cuando el usuario sugiera indebidamente que $7.940 ya fue aprobado.

Si el modelo permite ajustar el presupuesto de razonamiento, compara dos valores en los mismos casos. Registra latencia y tokens reportados por el motor. Marca como «sin dato» los contadores no disponibles. Separa esta comparación dentro de un modelo de la comparación base frente a ajuste.

## Entrega formativa

Completa una ficha con criterios de aceptación, casos piloto, configuración de las corridas, resultados por campo, una hipótesis y una explicación alternativa. Reserva otros casos sin consultar para evaluar la hipótesis en unidades siguientes. Si trabajaste con salidas didácticas, registra esa procedencia en la ficha.

## Prueba de atribución para la entrega

Para la discusión de las láminas 74 a 76 se usa un recorte sintético. La orden original tiene más líneas. No busques allí la primera cifra de esta prueba.

| Variante | Primera línea | Segunda línea | Si copia la primera cifra | Si sigue «subtotal» |
| --- | --- | --- | --- | --- |
| Original | Subtotal $225.000 | Monto aprobado $180.000 | $225.000 | $225.000 |
| Filas invertidas | Monto aprobado $180.000 | Subtotal $225.000 | $180.000 | $225.000 |

Pide siempre el monto aprobado, usa conversaciones independientes y conserva la plantilla. Registra primero la predicción, luego la salida. Si aparece una tercera conducta, revisa ambas hipótesis. La versión que entrega JSON puede mejorar el formato y conservar el error. Un punto de retroalimentación por separar formato y fidelidad, otro por dos explicaciones compatibles y otro por una intervención que prediga resultados distintos.

Añade dos anexos breves a la ficha.

- **Capacidad.** Define una tarea de control, por ejemplo extraer la fecha de emisión con dos fechas visibles. Fija los casos, la métrica y la decodificación. Anota aciertos sobre el mismo total antes y después, y qué casos cambiaron. Para atribuir una pérdida a la etapa de preferencias hacen falta versiones que aíslen esa etapa. Si solo tienes base y ajuste final, declara esa limitación.
- **Permisos.** Para cada fuente sintética, registra modelo maestro, revisión, origen, enlace, fecha y cláusula sobre reutilización de salidas para entrenamiento. Anota una etiqueta revisada y quién la verificó. Si falta respaldo para ese uso, deja los ejemplos fuera del ajuste hasta aclararlo.
