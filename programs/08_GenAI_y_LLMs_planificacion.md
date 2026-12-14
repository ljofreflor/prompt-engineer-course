# Planificación docente · Generative AI y Large Language Models

Magíster en Inteligencia Artificial UAI · Curso 08 · Cohorte MIA 2026, dictación 2027.

**Campus Errázuriz · Modalidad híbrida · Lunes de 17:00 a 21:30, hora de Santiago · 28 horas lectivas y 92 horas autónomas.** Las fechas, el horario, el campus y la modalidad corresponden al calendario enviado por Coordinación de Procesos Académicos de la UAI. La distribución de pausas, actividades y trabajo autónomo es una propuesta docente. [Programa de la asignatura](../src/data/programs/08-genai-llms.json)

## Calendario y entregas

| Fecha de 2027 | Unidad | Evidencia que cierra la jornada |
| --- | --- | --- |
| 7 de junio | U1 · Transformer generativo | Línea base de extracción y registro de errores |
| 14 de junio | U2 · Postentrenamiento | Protocolo de comparación y casos piloto etiquetados |
| 5 de julio | U3 · Adaptación | Taller evaluado 1 · Comparación entre instrucciones y LoRA |
| 12 de julio | U4 · Modelos abiertos y cerrados | Recomendación preliminar con costo total y supuestos |
| 19 de julio | U5 · Inferencia | Taller evaluado 2 · Comparación de calidad, costo y latencia |
| 26 de julio | U6 · Evaluación | Taller evaluado 3 · Resultados en casos reservados y análisis de errores |
| 2 de agosto | U7 · Multimodalidad y riesgos | Proyecto final · Informe reproducible y defensa |

Cada jornada tiene cuatro horas lectivas. Las pausas propuestas son de **18:00 a 18:15** y de **20:15 a 20:30**. En los cuadros, los minutos entre paréntesis indican cuánto dedicar a cada actividad dentro del bloque.

La [auditoría de horas lectivas](08_GenAI_y_LLMs_auditoria_horas.md) documenta la actividad principal, la extensión de hasta 10 minutos y la preparación pendiente de cada bloque. Los ensayos registran tiempos efectivos de exposición, práctica y corrección por separado.

### Caso común y dinámica de la clase híbrida

Los equipos extraen **folio, fecha y monto** desde documentos sintéticos en español. Cada campo extraído lleva un fragmento de respaldo. Si el campo falta o es ilegible, el resultado registra «no verificable». Se usan documentos limpios, plantillas nuevas, campos ausentes y casos con varias fechas o montos. Las etiquetas de los casos piloto se comparten desde U1. El conjunto reservado para verificar el proyecto se mantiene separado de los datos usados para ajustar modelos, instrucciones o criterios de decisión.

El docente prepara un cuaderno y una hoja de trabajo por sesión. Los equipos presenciales y remotos trabajan en la misma hoja. Cada equipo rota los roles de ejecución, registro y revisión. El ayudante, si está disponible, monitorea el chat y asiste con el entorno. Las salidas guardadas sirven para analizar resultados si falla el acceso en vivo. Los talleres que evaluarán una implementación, como LoRA en U3, requieren además un entorno probado o una ventana posterior de ejecución.

## Lunes 7 de junio · U1. Arquitectura y comportamiento del transformer generativo

**Resultado observable.** Explicar una falla de extracción a partir del comportamiento observado y reproducir una línea base con entradas y configuración registradas.

**Antes de clase.** Diagnóstico breve de probabilidad condicional, Python y lectura de JSON. Leer el capítulo de transformers de Jurafsky y Martin y revisar el diagrama de atención de Vaswani et al. Preparar el cuaderno y una salida guardada del [experimento de decodificación](../labs/08/u01/run_decode_probe.py).

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Presentar el problema de extracción y pedir una predicción sobre un ejemplo (10). Explicar generación autorregresiva, atención causal y el papel del decodificador (25). Construir en grupos una máscara causal para una secuencia corta y revisar el costo de la atención (25). |
| 18:15–19:15 | Contar tokens en un folio, una fecha y un párrafo en español con dos tokenizadores (15). Explicar ventana de contexto y caché de claves y valores (20). Mover la misma evidencia al inicio, centro y final de un documento, y comparar resultados (25). |
| 19:15–20:15 | Introducir temperatura, muestreo por núcleo y salida estructurada (20). Variar un parámetro a la vez y repetir la extracción sobre los mismos casos (25). Validar JSON y comprobar por separado la fidelidad de sus campos (15). |
| 20:30–21:30 | Interpretar una curva de escalamiento y discutir el presupuesto de parámetros, datos y cómputo (20). Ejecutar la línea base de cada equipo sobre los casos piloto (25). Compartir una falla y especificar la evidencia necesaria para explicarla (15). |

**Entrega formativa.** Tabla con documento, modelo, configuración, salida, campo erróneo y evidencia. Comprobación de salida. Cada estudiante explica por qué una salida válida en JSON puede contener un monto incorrecto.

## Lunes 14 de junio · U2. El proceso de postentrenamiento

**Resultado observable.** Distinguir los objetivos de preentrenamiento, ajuste por instrucciones y alineación, y formular una hipótesis sobre el origen de una diferencia observada.

**Antes de clase.** Leer Ouyang et al. y el extracto de Brown et al. indicado en el programa. Preparar dos modelos comparables de la misma familia, ejemplos de sus plantillas y salidas de respaldo.

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Recuperar un error de U1 (10). Derivar la pérdida de predicción del siguiente token sobre un ejemplo corto (25). Identificar casos donde duplicados del corpus contaminarían la evaluación y proponer cómo detectarlos (25). |
| 18:15–19:15 | Explicar ajuste supervisado por instrucciones, datos sintéticos y destilación (20). Comparar un modelo base con uno ajustado por instrucciones de la misma familia en ejemplos equivalentes, registrando sus plantillas (25). Anotar qué variables podrían explicar las diferencias (15). |
| 19:15–20:15 | Recorrer un par de respuestas preferidas y rechazadas para explicar recompensa, RLHF y DPO (25). Etiquetar pares que difieren en longitud, exactitud o complacencia (25). Discutir qué aprendería el modelo de esas etiquetas (10). |
| 20:30–21:30 | Comparar salidas de configuraciones con distinto presupuesto de razonamiento y revisar calidad, latencia y costo donde sea medible (20). Hacer el taller de atribución con hipótesis y explicaciones alternativas (20). Etiquetar casos piloto con criterios comunes y cerrar el protocolo del proyecto (20). |

**Entrega formativa.** Ficha con objetivo, casos piloto etiquetados, criterios de aceptación y una hipótesis comprobable. **Entre el 14 de junio y el 5 de julio**, completar el conjunto de práctica y preparar los datos de ajuste separados de los casos de evaluación. El docente revisa una muestra antes de U3.

## Lunes 5 de julio · U3. Vías de adaptación y criterio de decisión

**Resultado observable.** Justificar una vía de adaptación y medir la diferencia entre un modelo con una instrucción de referencia y la misma base con un adaptador LoRA.

**Antes de clase.** Leer las secciones asignadas de Hu et al. y Lewis et al. Probar la infraestructura, el modelo base, el cuaderno y el tiempo de entrenamiento. Preparar un adaptador ya entrenado y resultados guardados para el análisis de contingencia.

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Recuperar un caso difícil del conjunto piloto (10). Explicar qué cambian la instrucción, la recuperación y el ajuste de pesos (20). Probar tres soluciones sobre fallas de formato, falta de evidencia y comportamiento repetido (30). |
| 18:15–19:15 | Construir el árbol de decisión con frescura, trazabilidad, datos, costo y control (20). Resolver dos escenarios, incluida una política documental que cambia mensualmente (25). Cada equipo justifica su elección y deja por escrito una alternativa descartada (15). |
| 19:15–20:15 | Mostrar la actualización de bajo rango de LoRA y el papel de la cuantización en QLoRA (25). Revisar formato, separación de datos y configuración experimental (20). Ejecutar una comprobación corta del cuaderno y estimar el tiempo de entrenamiento (15). |
| 20:30–21:30 | **Taller 1.** Entrenar o iniciar el ajuste LoRA con el entorno probado (20). Comparar la versión base y la adaptada usando la misma instrucción, los mismos casos y la misma regla de corrección (25). Interpretar un cambio de calidad y una posible regresión, y guardar la configuración (15). |

**Entrega evaluada.** Cuaderno, identificación de la base y el adaptador, separación de datos, resultados por caso y recomendación. Si el entrenamiento supera el tiempo previsto, guardar el estado y completar la corrida en la ventana autónoma del taller. Si falla la infraestructura, analizar los resultados de respaldo durante la sesión y completar la implementación cuando se restablezca el acceso.

## Lunes 12 de julio · U4. Modelos abiertos y cerrados

**Resultado observable.** Elegir dos candidatos viables y justificar cuándo cambia la decisión de aprovisionamiento al variar volumen, costo o control del dato.

**Antes de clase.** Leer Bommasani et al. en las secciones del programa. Preparar una ficha por modelo con licencia, forma de acceso, versión, tratamiento de datos y fuente de precios fechada. Preparar una hoja en moneda común para comparar el costo total.

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Distinguir pesos, código, datos y licencia (20). Leer dos fichas de modelos y extraer restricciones verificables de uso (25). Discutir cómo cambian los candidatos admisibles ante un requisito de control del dato (15). |
| 18:15–19:15 | Definir componentes de costo fijo y variable, capacidad ociosa y costos de API (20). Completar una matriz de calidad mínima, latencia, licencia y control (25). Contrastar dos modelos sobre documentos equivalentes (15). |
| 19:15–20:15 | Demostrar el cálculo del punto de cruce en una moneda común (20). Probar escenarios de volumen, utilización y precio usando la hoja de cálculo (25). Revisar un escenario en el que no hay cruce dentro del rango viable (15). |
| 20:30–21:30 | Simular un cambio de modelo o condiciones del proveedor (15). Proponer un candidato alternativo y una prueba de equivalencia sobre el mismo conjunto (25). Presentar un memo breve y revisar entre pares el supuesto que más mueve la decisión (20). |

**Entrega formativa.** Matriz de dos candidatos, costos y fuentes, análisis de sensibilidad y plan de sustitución. El [caso de U4](../labs/08/u04/README.md#caso-para-ensayar-la-jornada--revisión-de-órdenes) incluye fichas ilustrativas, salidas, criterios de corrección y escenarios de costo mensual en CLP.

## Lunes 19 de julio · U5. Inferencia, costo, latencia y contexto

**Resultado observable.** Medir dos configuraciones con el mismo protocolo y recomendar una que cumpla los umbrales del caso.

**Antes de clase.** Leer Kwon et al. y Liu et al. Preparar un cuaderno con medición de latencia, conteo de tokens y resultados guardados. Registrar versión, hardware o proveedor, configuración, repeticiones y condición de caché.

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Explicar prellenado, generación, tiempo al primer token y tiempo por token generado (20). Medirlos con entradas cortas y largas en configuraciones comparables (25). Interpretar qué cambia para una interfaz interactiva y qué cambia para un lote (15). |
| 18:15–19:15 | Calcular el costo de entrada, salida y reutilización de contexto según la configuración (20). Estimar costo por documento procesado, costo por respuesta aceptable y proyección mensual (25). Revisar el denominador y anotar los supuestos que alteran el resultado (15). |
| 19:15–20:15 | Introducir cuantización, procesamiento por lotes y tamaño del modelo (20). Comparar dos niveles de cuantización de la misma familia, con mediciones de memoria, tiempo y calidad (25). Identificar qué mejora y a qué costo para el caso (15). |
| 20:30–21:30 | **Taller 2.** Comparar documento completo con fragmentos recuperados sobre las mismas entradas (30). Completar la tabla de calidad, latencia y costo (20). Defender una configuración y una condición en que cambiaría la selección (10). |

**Entrega evaluada.** Protocolo, resultados por documento y recomendación. Reportar tamaño de la muestra y dispersión. Con pocas repeticiones, presentar mediana y rango y explicar la incertidumbre de la latencia de cola.

## Lunes 26 de julio · U6. Evaluación de modelos generativos

**Resultado observable.** Comparar dos candidatos en casos reservados y determinar qué evidencia respalda la recomendación, incluida la concordancia entre evaluación automática y humana.

**Antes de clase.** Leer los extractos de Zheng et al. y Liang et al. Usar el §6 de *Against All Likelihood* como lectura para el experimento de estabilidad. Preparar casos piloto y reservados con criterios por campo, respuestas de ambos candidatos y una interfaz para registrar evaluaciones independientes. [Lopez-Paz, §6](https://arxiv.org/html/2611.09385v2#S6)

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Revisar dos errores de la línea base (10). Analizar qué miden los rankings públicos y cómo los afectan contaminación, saturación y distancia del dominio (25). Proponer dos tipos de caso que una puntuación agregada ocultaría en el proyecto (25). |
| 18:15–19:15 | Revisar cobertura, separación de casos y tamaño muestral según la diferencia que se desea detectar (20). Etiquetar por separado una muestra piloto y comparar el acuerdo inicial (20). Resolver desacuerdos, documentar cambios a la rúbrica y fijarla antes de abrir los casos reservados (20). |
| 19:15–20:15 | Explicar evaluación exacta por campo, revisión humana y jueces LLM, con sesgos de orden y longitud (20). Comparar el juez con anotaciones humanas e invertir el orden de algunas respuestas (25). Decidir qué se puede automatizar y qué se deriva a revisión humana (15). |
| 20:30–21:30 | **Taller 3.** Correr ambos modelos sobre los mismos casos reservados y medir diferencias por documento (25). Reformatear una entrada conservando los datos y cambiar el monto en otra como control (20). Separar estabilidad de corrección e interpretar errores y abstenciones (15). |

**Entrega evaluada.** Conjunto versionado, rúbrica, resultados por caso y análisis de errores. Declarar límites por tamaño muestral y, cuando corresponda, acompañar la diferencia pareada con un intervalo de incertidumbre. Para el proyecto final, conservar el conjunto fiel al protocolo. Si se cambia la configuración tras revisar sus errores, usar nuevos casos reservados para la estimación final.

## Lunes 2 de agosto · U7. Multimodalidad, riesgos del modelo e integración

**Resultado observable.** Explicar cuándo aporta valor la entrada visual y defender una selección de modelo con evidencia reproducible, riesgos y límites de uso.

**Antes de clase.** Leer los extractos de Carlini et al. y Bommasani et al. del programa. Preparar pares de texto e imagen del mismo documento, ejemplos de difusión y las evidencias de los equipos para la defensa.

| Hora | Actividad |
| --- | --- |
| 17:00–18:00 | Explicar cómo se integran texto e imagen (20). Comparar texto extraído frente a imagen del mismo documento en un mismo modelo multimodal cuando sea posible (25). Clasificar fallas de OCR, comprensión de estructura visual y extracción de campos (15). |
| 18:15–19:15 | Explicar las etapas de difusión con un ejemplo visual (25). Comparar configuraciones de generación de imagen con registros de latencia y costo (20). Discutir la procedencia de datos y licencias relevantes a partir de la ficha del modelo (15). |
| 19:15–20:15 | Relacionar memorización, alucinación y límites de la instrucción con errores observables (20). Construir un mapa de riesgos del caso y fijar una condición de abstención y escalamiento (25). Ensayar en pares una respuesta sobre qué evidencia invalidaría la recomendación (15). |
| 20:30–21:30 | **Defensa y cierre.** Reservar 48 minutos para las defensas y 12 para síntesis y articulación con los cursos siguientes. Con hasta seis equipos, asignar 5 minutos de exposición y 3 de preguntas por equipo. Con más equipos, confirmar mesas paralelas con evaluadores suficientes o combinar una exposición breve grabada con preguntas programadas para todos los grupos. |

**Entrega final.** Informe con problema, vía de adaptación implementada y alternativa descartada, comparación de al menos dos candidatos, evaluación de dominio, latencia, costo unitario, recomendación y límites. Adjuntar datos o referencias a su versión, configuración, resultados y pasos para reproducirlos. Reutilizar la sección de selección de modelo de la [plantilla del proyecto transversal](../labs/capstone/DESIGN.md).

## Trabajo autónomo por jornada

El trabajo autónomo incluye la preparación y el seguimiento de cada unidad. Las horas de taller en esta tabla corresponden al trabajo fuera del aula, como completar corridas, documentar decisiones y preparar la entrega. La práctica agrupa ejercicios guiados distintos del taller y el proyecto.

| Unidad | Lectura | Práctica | Taller evaluado | Proyecto | Preparación individual | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| U1 | 2 | 3 | 0 | 4 | 2 | 11 |
| U2 | 3 | 3 | 0 | 5 | 2 | 13 |
| U3 | 2 | 3 | 5 | 4 | 1 | 15 |
| U4 | 2 | 3 | 0 | 6 | 1 | 12 |
| U5 | 2 | 3 | 5 | 3 | 1 | 14 |
| U6 | 2 | 3 | 5 | 4 | 1 | 15 |
| U7 | 1 | 1 | 0 | 8 | 2 | 12 |
| **Total** | **14** | **19** | **15** | **34** | **10** | **92** |

## Evaluación y preparación de la dictación

- **Ponderaciones del programa.** Tres talleres 30 % en conjunto, evaluación escrita individual 25 %, proyecto grupal 40 % y participación 5 %. La coordinación debe confirmar la fecha de la evaluación escrita, su relación con el examen del programa y el reparto entre talleres para incorporarlos al calendario.
- **Participación híbrida.** Registrar contribuciones observables de ambos grupos, como una anotación justificada, un resultado reproducido o una revisión de pares. Precisar el criterio de calificación antes de la primera sesión.
- **Prueba técnica.** Preparar el conjunto sintético, los cuadernos de U3, U5 y U6, resultados de contingencia y la hoja de costos de U4. La planificación describe estos materiales por preparar. Ensayar U3 con la GPU y la cuota de la cohorte y U6 desde sala y a distancia. Confirmar acceso a la API, disponibilidad del ayudante y tamaño de la cohorte antes de fijar el formato de defensa.
