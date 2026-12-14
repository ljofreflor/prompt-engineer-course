# Curso 08 · Referentes y ejercicios por unidad

Guía docente para el [programa en Word](../../programs/08_GenAI_y_LLMs.docx). El hilo conductor es extraer folio, fecha y monto de órdenes sintéticas en español. Los ejercicios siguientes adaptan ideas de las fuentes y aprovechan materiales que ya están en el repositorio.

### U1 · Arquitectura y comportamiento del transformer

Mostrar el prefijo «El total aprobado es» y pedir que anticipen dos continuaciones. Avanzar un paso en el bucle de generación y señalar qué cambió en la entrada. En LM Studio, comparar el conteo de tokens de dos versiones equivalentes de la orden y guardar las salidas con dos temperaturas. Entregar una traza anotada y explicar por separado una diferencia de segmentación y otra de muestreo. [Clases 7 y 8 de Karpathy](https://github.com/karpathy/nn-zero-to-hero) · [Práctica UAI](../../labs/08/u01/README.md)

### U2 · Post-entrenamiento

Comparar un modelo base y su variante de instrucciones de la misma familia con idénticas órdenes, consigna y configuración. Registrar por separado si siguen el formato y si aciertan el monto. Entregar una pareja de respuestas, una hipótesis sobre el efecto del ajuste supervisado y un control adicional que permitiría distinguirlo del efecto de la plantilla de chat. La comparación por sí sola no identifica causalmente una etapa. [Hugging Face LLM Course, capítulo 11](https://huggingface.co/learn/llm-course/chapter11/1) · [Práctica UAI](../../labs/08/u02/README.md)

### U3 · Vías de adaptación · Evaluación 1

Entrenar un adaptador LoRA para extracción de campos y enfrentar el modelo adaptado a la línea base por instrucción. Reservar documentos completos para prueba antes del ajuste. Entregar resultados por campo, un error que persiste y la decisión sobre si la ganancia justifica entrenar. Si el problema es que falta el documento vigente, explicar qué cambiaría al incorporarlo mediante recuperación. [DeepLearning.AI y AWS, Generative AI with LLMs](https://www.coursera.org/learn/generative-ai-with-llms) · [Práctica UAI](../../labs/08/u03/README.md)

### U4 · Modelos abiertos y cerrados

Usar el ciclo de operación de una aplicación como referencia para una decisión de compra. Comparar un modelo local con una API sobre las mismas órdenes. Fijar antes los mínimos de calidad, privacidad y latencia. Entregar una recomendación para dos volúmenes mensuales, con costo fijo, costo variable y volumen de cruce cuando exista. Identificar el supuesto que invertiría la decisión. [Full Stack Deep Learning, LLMOps](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/) · [Práctica UAI](../../labs/08/u04/README.md)

### U5 · Inferencia, latencia y contexto · Evaluación 2

Inspirarse en el recorrido de askFSDL para comparar, en el mismo modelo, la orden completa con fragmentos recuperados. Repetir con el monto al comienzo, al medio y al final. Medir tiempo al primer token, tiempo total, tokens y exactitud. Entregar costo por respuesta aceptable y diagnosticar un fallo inspeccionando si el monto estaba entre los fragmentos enviados. [Full Stack Deep Learning, recorrido de askFSDL](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/) · [Práctica UAI](../../labs/08/u05/README.md)

### U6 · Evaluación de modelos generativos · Evaluación 3

Tomar de HELM la definición explícita de escenario y métricas. Construir un conjunto reservado con montos ausentes, subtotales y fechas alternativas. Dos personas etiquetan primero los mismos casos y acuerdan cómo resolver diferencias. Comparar las salidas con etiquetas y evidencia. Invertir el orden A/B para comprobar sensibilidad del juez. Entregar el conjunto, las reglas de aceptación y un desacuerdo explicado. [Marco y código de Stanford HELM](https://github.com/stanford-crfm/helm) · [Práctica UAI](../../labs/08/u06/README.md)

### U7 · Multimodalidad, riesgos e integración

Mostrar al mismo modelo multimodal la imagen de una orden y su transcripción por filas, en sesiones independientes. La transcripción conserva los caracteres y pierde las relaciones entre columnas. Pedir el monto aprobado y el respaldo. Entregar una comparación campo por campo y defender qué canal usar, cuándo derivar a revisión humana y cómo detectar una regresión. [Hugging Face Cookbook, recuperación documental multimodal](https://huggingface.co/learn/cookbook/en/multimodal_rag_using_document_retrieval_and_vlms) · [Imagen, transcripción y práctica UAI](../../labs/08/u07/README.md)
