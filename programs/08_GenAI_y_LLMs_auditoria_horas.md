# Auditoría de las 28 horas lectivas · GenAI y LLMs

Curso 08 · MIA UAI · Dictación 2027 · Revisión del 13 de diciembre de 2026.

**Se revisaron 7 jornadas, 28 bloques de 60 minutos y 28 diagramas en las clases.** Los guiones suman 1.680 minutos lectivos. El recuento de diapositivas da 759 minutos estimados y asigna una bonificación fija de taller. Los tiempos reales de exposición, trabajo en equipos y discusión se medirán en ensayos. [Planificación docente](08_GenAI_y_LLMs_planificacion.md) · [Método de estimación](../scripts/hours_fill.py)

La prioridad de preparación es **U4**, por la menor estimación de material, seguida por **U5 y U7**, donde la evidencia depende de corridas y del tamaño de la cohorte. **U6** sirve para ensayar el método completo de evaluación con archivos locales. U3 tiene un riesgo técnico independiente que exige probar el entrenamiento con el modelo previsto.

| Jornada | Estimación automática | Qué existe | Qué bloquea la confirmación de 240 min |
| --- | ---: | --- | --- |
| U1 · 7 jun. | 119 min | Casos piloto, guía y corrida de decodificación guardada | Tablas comparables de tokenización y posición para usar en contingencia |
| U2 · 14 jun. | 111 min | Guía con ejercicios de pérdida, contaminación, preferencias y salidas didácticas | Comparación controlada base/instrucciones y ejemplo separado de presupuesto de razonamiento |
| U3 · 5 jul. | 110 min | Comparador LoRA, predicciones de ejemplo y prueba de un paso en CPU con un modelo pequeño | Ensayar el checkpoint de docencia, la GPU y la salida base/adaptada |
| U4 · 12 jul. | **98 min** | Caso completo de revisión de órdenes, pauta docente y script de costos con tres escenarios | Ensayar la discusión y el ejercicio de sustitución. Actualizar los extractos de fichas cerca de la dictación |
| U5 · 19 jul. | 101 min | Laboratorio con datos simulados y soporte para medir un servidor | Guardar una corrida de inferencia y dos mediciones de cuantización comparables |
| U6 · 26 jul. | 118 min | Casos, evaluador pareado, variantes y preferencias de ejemplo | Ensayar etiquetado y corrección con dos personas y un conjunto reservado del docente |
| U7 · 2 ago. | 102 min | Orden ficticia, transcripción y consignas de difusión y defensa | Probar las dos modalidades, preparar la evidencia de difusión y fijar formato con el número de equipos |

Ejecuté cinco veces cada demostración local. Las medianas fueron **U3 0,039 s**, **U4 0,033 s**, **U5 0,053 s** y **U6 0,032 s**, incluyendo el arranque del comando. Son tiempos del software. La carga lectiva está en predecir, verificar, comparar hipótesis y defender la decisión.

## Cómo asegurar el tiempo de cada bloque

1. Preparar un núcleo de **unos 50 minutos** y una extensión de **hasta 10 minutos** sobre el mismo resultado de aprendizaje, dentro de la hora. Como punto de partida, usar 5 min de predicción, 15 de explicación o demostración, 20 de trabajo y 10 de puesta en común. Para un taller, trasladar tiempo de exposición a ejecución y revisión. Los tiempos detallados del guion sirven para calendarizar el bloque completo.
2. Preparar cada actividad con entrada, consigna, artefacto que entrega el equipo y una pauta de corrección docente. Reservar una variante cuyo resultado obligue a revisar una decisión. Si el grupo termina temprano, ejecutar la variante y debatir su consecuencia. Si necesita más tiempo, dedicar la extensión a comparar errores del ejercicio principal. Cerrar siempre con el artefacto mínimo del cuadro.
3. Preparar un camino con datos y salidas guardadas para cada actividad que depende de un modelo, red o GPU. Ante una falla de ejecución, continuar en el mismo bloque con el análisis de esa evidencia y programar la corrida que quede pendiente. Registrar la procedencia de cada resultado.
4. Usar criterios comunes entre talleres y declarar sus traducciones. Para el informe transversal, registrar folio, fecha de emisión en ISO, monto entero en CLP y `null` cuando falta evidencia. Conservar el fragmento o región de respaldo aparte. Pueden mantenerse los formatos de cada laboratorio si se traducen antes de comparar. La consigna define cuál monto corresponde al campo solicitado, por ejemplo el total aprobado o el total vigente.

## Matriz de los 28 bloques

Cada fila tiene un resultado mínimo y una actividad de reserva. **Disponible** indica que la entrada y consigna base se encuentran en la clase o laboratorio. **Preparar** indica que falta un insumo concreto para el ensayo. **Ensayar** indica que la duración o factibilidad depende del entorno o de personas. Ningún bloque se da por cronometrado todavía.

### U1 · Transformer generativo

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Atención causal | Calcular qué posiciones puede consultar el token final de una secuencia y explicar qué cambia al agregar un término. Entrega de una máscara y su explicación. | Agregar un token futuro y probar qué celdas deben conservarse al extender la máscara. | Disponible en la clase. |
| 2 · Tokens y contexto | Tokenizar folio, fecha y monto con dos configuraciones. Mover el total aprobado en P01 y registrar longitud, posición y valor extraído. | Poner monto del borrador y total aprobado en extremos opuestos. Predecir y explicar el impacto de cambiar solo su posición. | Preparar los conteos y las tres salidas guardadas para el equipo que pierda acceso. |
| 3 · Decodificación | Predecir qué cambia al variar temperatura o top-p. Puntuar las alternativas por formato, valor y respaldo. | Comparar una salida en JSON con monto equivocado y otra con valor correcto en texto. Proponer validadores por separado. | Disponible con el [sondeo y las salidas didácticas](../labs/08/u01/README.md). Ensayar el servidor si se usará en vivo. |
| 4 · Escalamiento | Leer la curva de presupuesto fijo y escoger qué candidato probar primero. Ejecutar o puntuar la línea base P01–P03 y registrar su falla principal. | Cambiar el límite de cómputo o latencia y reformular la recomendación usando el mismo caso. | Disponible. Preparar una hoja compartida con una fila por salida. |

### U2 · Postentrenamiento

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Corpus | Calcular la pérdida de tres tokens y clasificar P01 duplicado, P02 reformateado y familia de P03 compartida. Dibujar la partición de datos. | Decidir si fechas distintas en la misma plantilla deben quedar en la misma partición para medir generalización. | Disponible en la [guía de U2](../labs/08/u02/README.md). |
| 2 · Ajuste por instrucciones | Comparar base e instrucciones de la misma familia con registro de plantillas. Escribir una hipótesis y un control que permita refutarla. | Puntuar de nuevo la salida al darle a ambos modelos la misma plantilla cuando sea viable. Explicar el cambio en la atribución. | Preparar versiones y una corrida comparable. La guía ya trae salidas didácticas para discutir el diseño. |
| 3 · Preferencias | Etiquetar los pares de la guía con criterios de fidelidad y formato. Comparar las etiquetas y escribir qué comportamiento aprendería el modelo. | Construir un par donde la respuesta más extensa sea la única fiel. Revisar una regla que penaliza longitud indiscriminadamente. | Disponible en la clase y la guía. |
| 4 · Razonamiento | Contrastar dos presupuestos dentro de un modelo. Registrar corrección, latencia y contadores disponibles. Cerrar el protocolo de casos piloto para U3. | Proponer qué presupuesto elegir en una cola de revisión urgente y qué medición podría invertir la decisión. | Preparar dos salidas con latencia registrada o una tabla didáctica explícitamente rotulada. |

### U3 · Adaptación

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Tres intervenciones | Diagnosticar un error de formato, uno de información ausente y uno de comportamiento repetido. Proponer intervención y prueba por caso. | Recibir el documento al que le falta el dato y decidir entre recuperar una fuente o abstenerse. Justificar la elección. | Disponible en la clase y los casos U1/U3. |
| 2 · Decisión | Resolver los escenarios de política cambiante y formato estable. Registrar la vía elegida y una alternativa descartada. | Hacer que la política cambie a diario y que esté prohibido enviar datos a terceros. Rehacer la decisión. | Disponible en la clase. |
| 3 · LoRA y QLoRA | Calcular parámetros entrenables para dos rangos y revisar la separación entre las familias de documentos de ajuste y evaluación. | Incluir deliberadamente un ejemplo de la plantilla de prueba en el conjunto de ajuste. Explicar qué métrica queda comprometida y cómo repararlo. | Disponible para análisis. Ensayar instalación, descarga y ejecución corta en GPU. |
| 4 · Taller 1 | Comparar base y adaptador. Entregar resultado por documento, error de regresión y criterio de selección. | Inspeccionar un segundo resultado fuera de la tarea principal y decidir si la regresión invalida el adaptador. | [Práctica reproducible](../labs/08/u03/README.md). Ensayar el checkpoint real y guardar una corrida de respaldo etiquetada. |

### U4 · Modelos abiertos y cerrados

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Apertura | Dos equipos leen las fichas desde roles distintos. Entregan evidencia fechada de acceso, redistribución y condiciones de uso. | Revisar la decisión si además se exige que el proveedor permita mantener una versión fija. | [Caso y fichas ilustrativas disponibles](../labs/08/u04/README.md). Actualizar los extractos reales antes de clase. |
| 2 · Candidatos viables | Cada equipo fija mínimos de calidad, latencia y tratamiento de datos antes de comparar dos resultados documentales. Entrega matriz de admisibilidad. | Proponer revisión humana en documentos sin aprobación y declarar qué evidencia permitiría aceptar esa variante. | Disponibles los tres casos con dos salidas y tiempos ilustrativos, más la pauta de corrección. |
| 3 · Punto de cruce | Cada equipo resuelve un escenario de costo en CLP y comprueba su resultado con el script. Comparar 100.000 documentos/mes, ausencia de cruce y cruce fuera de la capacidad. | Cambiar una sola variable de utilización o tarifa y defender por qué la recomendación se conserva o cambia. | Disponible y ejecutado. Dar a cada equipo un escenario diferente y comparar sus supuestos al cierre. |
| 4 · Sustitución | Simular que una versión deja de estar disponible. Revisar tres documentos y escribir evidencia mínima para aceptar el reemplazo. | Añadir un caso de abstención en el que el sustituto falla. Decidir si se mantiene, se limita o se suspende la sustitución. | Disponibles los resultados ilustrativos del sustituto, la consigna y la pauta del memo. Ensayar entre pares. |

### U5 · Inferencia

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Latencia | Comparar entradas cortas y largas y calcular mediana y rango. Distinguir latencia al primer evento de tiempo al primer token. | Contrastar un servicio rápido al inicio con otro que termina antes. Elegir para una interfaz y para un lote. | El [laboratorio de U5](../labs/08/u05/README.md) funciona con datos simulados. Preparar trazas de las dos longitudes. |
| 2 · Costo | Calcular costo por intento y por respuesta aceptada para un volumen. Declarar precio, rechazos, reintentos y denominador. | Añadir un reintento a los documentos rechazados. Recalcular el costo total por documento único y decidir si conviene. | Disponible en la clase. Preparar una hoja breve para comparar el cálculo con y sin reintentos. |
| 3 · Cuantización | Comparar dos configuraciones de la misma base. Mostrar lo que cambia en memoria, tiempo y campos correctos. | Identificar una regresión sobre montos en texto pequeño o con separadores. Proponer un conjunto dirigido al error. | Preparar dos corridas sobre el mismo hardware, modelo y documentos. El esquema de caché sirve para explicar el mecanismo. |
| 4 · Taller 2 | Comparar documento completo con fragmentos. Entregar tabla de calidad, latencia, costo y una recomendación. | Recuperar el fragmento omitido de un caso y volver a puntuar. Explicar si cambió la recuperación o el modelo. | Disponible y ejecutado con el ejemplo. Ensayar con el servidor que se usará en clase. |

### U6 · Evaluación

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Validez | Releer dos errores de U1 y elegir escenario, métrica y umbral; defender qué omite un ranking público. | Proponer un estrato de documentos donde podría invertirse el resultado agregado y justificarlo. | Disponible con U1 y la clase U6. |
| 2 · Conjunto propio | Dos personas etiquetan en privado, documentan desacuerdos y fijan rúbrica, cobertura y partición. | Cambiar el costo relativo de inventar y abstenerse. Revisar la rúbrica y justificar qué prueba comparativa se necesita. | Disponible para ensayo con el [fixture](../labs/08/u06/demo.json). Preparar casos distintos para piloto y evaluación de la cohorte. |
| 3 · Concordancia | Invertir la presentación de A/B y comparar humano–humano y humano–juez. Entregar cuadro de acuerdo y criterio de escalamiento. | Cambiar deliberadamente la longitud manteniendo el dato. Registrar si la preferencia cambia y proponer un control. | Disponible y ejecutado en el ejemplo; preparar el par adicional. |
| 4 · Taller 3 | Puntuar ambas predicciones en casos reservados. Contrastar reformateo y cambio de monto. Entregar recomendación con error y límite. | Separar los resultados por campo ausente o ambiguo y buscar si se invierte la preferencia entre modelos. | [Laboratorio de U6](../labs/08/u06/README.md) ejecutado con datos sintéticos. Ensayar con dos personas que no conozcan la pauta. |

### U7 · Multimodalidad, riesgos y defensa

| Bloque | Actividad principal y evidencia | Extensión de hasta 10 min | Estado |
| --- | --- | --- | --- |
| 1 · Texto e imagen | Comparar imagen y transcripción de la misma orden. Proyectar ambas evidencias y clasificar error de OCR o asociación espacial. | Ocultar un encabezado de columna. Formular cuándo el sistema debe abstenerse de asociar el monto a la orden vigente. | [Imagen y transcripción disponibles](../labs/08/u07/README.md). Preparar salidas pareadas con el modelo elegido. |
| 2 · Difusión | Seguir el proceso de ruido y reconstrucción. Comparar dos salidas con el mismo modelo y semilla y decidir si el resultado justifica el tiempo extra. | Usar como condición secundaria un presupuesto fijo. Discutir si el mejor resultado visual sigue siendo el adecuado. | Preparar imágenes y tiempos de dos corridas. Como contingencia, usar el diagrama para predecir el efecto de cada paso y comparar criterios de evaluación. |
| 3 · Riesgos | Completar una matriz riesgo, señal, decisión y control para el caso documental. Mostrar una evidencia que invalidaría la recomendación. | Cambiar el costo de revisar una respuesta o la prevalencia de documentos ilegibles. Revisar el umbral de abstención. | Disponible en la clase y el proyecto. Preparar un ejemplo de decisión incorrecta con señales contradictorias. |
| 4 · Defensa | Usar la pauta común para comparar decisiones, evidencia y límites. Reservar hasta 48 min de defensas e intercambio y 12 min de síntesis. | Si hay menos de seis equipos, usar los minutos libres para comparar dos recomendaciones bajo un mismo cambio de volumen o de riesgo. | Ensayar con el número de equipos. Si hay más de seis, acordar mesas paralelas o exposiciones grabadas con preguntas programadas. |

## Protocolo para medir los 28 bloques

1. **Primera prueba con representación de la cohorte.** Hacer un ensayo de U6 B4 con dos participantes, uno conectado a distancia si es posible. Pedirles el entregable completo y registrar el primer intento y la corrección. Luego ensayar U4 B2–B4, las cuatro dependencias técnicas de U3 B3–B4, U5 B3 y U7 B2, y la defensa de U7 con su formato acordado. Completar los demás bloques en orden de dictación.
2. **Audio para medir la exposición.** Grabar el segmento docente sobre las diapositivas y la demo a velocidad de clase, explicando lo que se ve. Anotar marcas de inicio y fin. Registrar el trabajo estudiantil en otra pista, con el reloj real de lectura, ejecución, desacuerdos y explicación. Si el ensayo es solo docente, marcar los minutos de trabajo de equipo como estimados.
3. **Registro por bloque.** Anotar fecha, unidad y bloque, personas y modalidad, minutos efectivos de explicación/demo, práctica, discusión/corrección y extensión aplicada, tiempos de espera técnica por separado, enlaces a evidencia y artefacto logrado. Usar el mismo registro para todos los bloques. La suma lectiva de cada jornada excluye las dos pausas y las interrupciones técnicas.
4. **Corrección.** Un núcleo de menos de 45 min activa una variante más exigente o una práctica nueva con retroalimentación. Un núcleo de más de 55 min activa una reducción de casos o exposición repetida y conserva la salida mínima. Si falla la infraestructura, cronometrar también el camino con archivos guardados. Dar por preparado un bloque cuando se logra el artefacto y el ensayo muestra contenido útil para completar sus 60 minutos con la extensión prevista.

Plantilla de registro para duplicar en cada ensayo.

| Unidad / bloque | Modalidad y participantes | Explicación y demo | Práctica | Discusión y cierre | Extensión realizada | Espera técnica | Total lectivo observado | Evidencia y ajuste |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| | | | | | | | | |
