# Curso 08 · Otros cursos que siguen un camino parecido, clase por clase

Para el docente. Cada clase del [programa](../../src/data/programs/08-genai-llms.json) se cruza con las clases y tareas de otros cursos que tratan lo mismo. B1 a B4 son los cuatro bloques de 60 minutos.

## En resumen

- **Clases 1, 2 y 6:** CME 295 de Stanford sigue casi el mismo camino. Conviene mirar cómo reparte el tiempo.
- **Clases 3 y 5:** hay un buen referente para parte de la clase, Shakeri en la 3 y Oslo en la 5.
- **Clase 7:** hay referentes para cada tema por separado, pero ningún curso los junta.
- **Clase 4:** hay material sobre qué es abierto, y casi nada sobre cómo decidir un proveedor.
- **Lo propio de este programa** es decidir con números y evidencia: el costo del español, el presupuesto mensual y la salida de un proveedor.

## Cursos citados

| Curso | Clases del 08 |
|---|---|
| [Stanford CME 295, otoño de 2026](https://cme295.stanford.edu/syllabus/) | 1, 2, 3, 5, 6 y 7 |
| [Stanford CS336, primavera de 2026](https://cs336.stanford.edu/) | 1, 2, 5, 6 y 7 |
| [Stanford CS324, invierno de 2022](https://stanford-cs324.github.io/winter2022/lectures/) | 1, 2, 4 y 7 |
| [NTU, Hung-yi Lee, otoño de 2025 (en chino)](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php) | 1, 2, 3, 5, 6 y 7 |
| [NTU, Hung-yi Lee, primavera de 2024 (en chino)](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) | 1, 2 y 6 |
| [ETH Zürich, Large Language Models, primavera de 2024](https://rycolab.io/classes/llm-s24/) | 1, 3 y 7 |
| [U. de Chile, CC6205 (en español)](https://github.com/dccuchile/CC6205) | 1, 3 y 6 |
| [Lena Voita, NLP Course For You](https://lena-voita.github.io/nlp_course.html) | 1 |
| [Karpathy, Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) | 1 |
| [U. de Virginia, DS 6050, Heman Shakeri](https://shakeri-lab.github.io/dl-course-site/) | 3 |
| [Penn CIS 7000, otoño de 2024](https://llm-class.github.io/schedule.html) | 3 y 5 |
| [Berkeley CS 294-196, otoño de 2024](https://rdi.berkeley.edu/llm-agents/f24) | 4 |
| [Full Stack LLM Bootcamp, 2023](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/) | 4 y 6 |
| [U. de Oslo, IN5640, otoño de 2026](https://www.uio.no/studier/emner/matnat/ifi/IN5640/) | 5 |
| [MIT 6.S184, 2025](https://diffusion.csail.mit.edu/2025/index.html) | 7 |
| [KAIST, Introduction to Generative Models, otoño de 2026](https://generative-models.kaist.ac.kr/) | 7 |

## Clase 1 · Arquitectura y comportamiento del transformer generativo

- **B1** · Del modelo de lenguaje al transformer generativo
- **B2** · Tokenización y ventana de contexto
- **B3** · Generación y control de la salida
- **B4** · Escalamiento

**Camino más parecido.** CME 295. Sus clases 1 y 2 van de los tokens a la atención y de ahí al muestreo, casi como los bloques 1 a 3.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1, B2 | [CME 295 · clase 1](https://www.youtube.com/watch?v=114i2Kz-LZA) | Tokens, word2vec, RNN, LSTM, atención y Transformer |
| B2, B3 | [CME 295 · clase 2](https://www.youtube.com/watch?v=GaIeu3npx04) | Largo del contexto, temperatura y muestreo |
| B1, B3 | [Voita · Language Modeling](https://lena-voita.github.io/nlp_course/language_modeling.html) | De Márkov y los n-gramas a las redes, con temperatura, top-k y top-p |
| B1 | [Voita · Seq2seq y atención](https://lena-voita.github.io/nlp_course/seq2seq_and_attention.html) | El resumen fijo como el problema que resuelve la atención |
| B1, B3 | [ETH · LLM 2024](https://rycolab.io/classes/llm-s24/) | Contexto finito, recurrencia, Transformer y generación |
| B1, B2 | [Karpathy · Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) | De pares de letras a un GPT y su tokenizador |
| B1 | [U. de Chile · modelos probabilísticos](https://github.com/dccuchile/CC6205/blob/master/slides_v2/NLP_PLM.pdf) y [Transformers](https://github.com/dccuchile/CC6205/blob/master/slides_v2/NLP_Transformers.pdf) | El mismo camino, repartido en varias semanas |
| B2 | [CS336 · tarea 1](https://github.com/stanford-cs336/assignment1-basics) | Implementar un tokenizador y un Transformer |
| B2 | [NTU 2025 · clase 2](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Agent.pdf) | Preparar el contexto frente a cambiar los parámetros (p. 3) y pérdida de lo que queda al medio (p. 50) |
| B2 | [NTU 2024 · clase 12](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) | Posición y largo del contexto, pp. 21–23 |
| B4 | [CS336 · clase 9](https://github.com/stanford-cs336/lectures/blob/main/lecture_09.pdf), [clase 11](https://github.com/stanford-cs336/lectures/blob/main/lecture_11.pdf) y [tarea 3](https://github.com/stanford-cs336/assignment3-scaling) | Ajustar una ley de escalamiento |
| B4 | [CS324 · Scaling laws](https://stanford-cs324.github.io/winter2022/lectures/scaling-laws/) | Apuntes para leer |

**Sin equivalente encontrado.** El costo del español, la salida estructurada y la reproducibilidad.

## Clase 2 · El pipeline de post-entrenamiento

- **B1** · Pre-entrenamiento
- **B2** · Ajuste por instrucciones
- **B3** · Alineación por preferencias
- **B4** · Razonamiento y taller de atribución

**Camino más parecido.** CME 295, clases 3 y 4. Siguen el mismo orden: preentrenar, ajustar con instrucciones, alinear y razonar.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1 a B4 | [CME 295 · clase 3](https://www.youtube.com/watch?v=S3bCDcJhz4s) | Preentrenamiento, instrucciones, preferencias y razonamiento |
| B3, B4 | [CME 295 · clase 4](https://www.youtube.com/watch?v=3Vaj0Oka_t4) | Recompensa, RLHF, sus límites y razonamiento |
| B1 | [CS336 · clase 13](https://cs336.stanford.edu/lectures/?trace=lecture_13), [clase 14](https://cs336.stanford.edu/lectures/?trace=lecture_14) y [tarea 4](https://github.com/stanford-cs336/assignment4-data) | Filtrar y deduplicar un corpus |
| B1 | [CS324 · Data](https://stanford-cs324.github.io/winter2022/lectures/data/) | De dónde salen los datos |
| B1 | [NTU 2024 · clase 12](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) | Contaminación de las pruebas, p. 32 |
| B2, B3 | [CS336 · clase 15](https://github.com/stanford-cs336/lectures/blob/main/lecture_15.pdf) | Ajuste por instrucciones y preferencias |
| B4 | [CS336 · clase 16](https://github.com/stanford-cs336/lectures/blob/main/lecture_16.pdf) y [tarea 5](https://github.com/stanford-cs336/assignment5-alignment) | Entrenar para razonar |
| B2 | [NTU 2025 · clase 7](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/LLMtraining.pdf) | Las etapas de aprendizaje de un modelo |
| Cierre de U1 | [NTU 2025 · clase 4](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Evaluation.pdf) | Por qué un modelo no dice «no lo sé», pp. 17–19. Responde la pregunta con que termina la clase 1 |

**Sin equivalente encontrado.** El taller de atribuir un comportamiento a una etapa.

## Clase 3 · Vías de adaptación y criterio de decisión

- **B1** · Qué modifica cada vía
- **B2** · El árbol de decisión
- **B3** · Ajuste fino eficiente en parámetros
- **B4** · Taller (Evaluación 1)

**Camino más parecido.** Shakeri (Universidad de Virginia), lección 11.1. Compara instrucciones, recuperación y ajuste, y cierra con un marco para decidir.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1, B2 | [Shakeri · lección 11.1](https://shakeri-lab.github.io/dl-course-site/11.1-%20ICL-PromptEng-RAG.pdf) | Tabla que compara las tres vías en actualización, transparencia, costo y mantenimiento (pp. 26 y 40) |
| B3 | [Shakeri · lección 11.1](https://shakeri-lab.github.io/dl-course-site/11.1-%20ICL-PromptEng-RAG.pdf) | Olvido catastrófico y otros cinco motivos para dudar del ajuste fino (pp. 32–37) |
| B1 | [U. de Chile · RAG](https://github.com/dccuchile/CC6205/blob/master/slides_v2/rag.pdf) | Recuperación como vía de adaptación |
| B1 | [NTU 2025 · tarea 2](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php) | Construir un RAG básico |
| B3 | [CME 295 · clase 3](https://www.youtube.com/watch?v=S3bCDcJhz4s) | LoRA y ajuste eficiente |
| B1, B3 | [ETH · 9 a 30 de abril](https://rycolab.io/classes/llm-s24/) | Ajuste eficiente, instrucciones y recuperación |
| B3, B4 | [NTU 2025 · tareas 7 y 8](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php) | Ajustar un modelo y medir qué olvida |
| B4 | [Penn · tarea 2](https://llm-class.github.io/homeworks.html) | Adaptar modelos preentrenados |

**Sin equivalente encontrado.** Construir el árbol de decisión y aplicarlo a casos. Shakeri entrega los criterios en una tabla, no como árbol.

## Clase 4 · Modelos abiertos y cerrados

- **B1** · Qué significa abierto
- **B2** · Comparación en las dimensiones que deciden
- **B3** · Ejercicio cuantitativo
- **B4** · Dependencia y mitigación

**Camino más parecido.** Ningún curso sigue este camino completo. El más cercano es el bootcamp Full Stack, con una sola charla de 2023.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1, B2 | [Full Stack · LLMOps](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/) | Elegir modelo base: calidad, control de los datos y licencias |
| B1 | [Berkeley CS 294-196 · 18 de noviembre de 2024](https://rdi.berkeley.edu/llm-agents/assets/percyliang.pdf) | Tres niveles de acceso: API, pesos abiertos y código abierto (pp. 6–11) |
| B1 | [CS324 · Introduction](https://stanford-cs324.github.io/winter2022/lectures/introduction/) | Apartado Access: de publicar BERT a cerrar GPT-3 |
| B3 | [Análisis de costo y beneficio, 2025](https://arxiv.org/abs/2509.18101) | Artículo, no curso. Punto de equilibrio entre servidor propio y servicio comercial |

**Sin equivalente encontrado.** El despliegue en Chile, el cambio de versiones y la salida de un proveedor. Es la clase con menos referentes y la más propia del programa.

## Clase 5 · Inferencia: costo, latencia y contexto

- **B1** · Anatomía de la latencia
- **B2** · Anatomía del costo
- **B3** · Mecanismos de optimización
- **B4** · Contexto extenso (Evaluación 2)

**Camino más parecido.** Universidad de Oslo, IN5640. Una clase de 2026 dedicada a inferencia, que sigue los bloques 1 y 3.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1, B3 | [Oslo IN5640 · inferencia](https://www.uio.no/studier/emner/matnat/ifi/IN5640/h26/slides/slides08.pdf) | Primer token, latencia frente a volumen, caché KV y cuantización |
| B1, B3 | [CS336 · clase 10](https://cs336.stanford.edu/lectures/?trace=lecture_10) | Primer token, agrupación continua y cuantización. Oslo se basa en este curso |
| B1, B3 | [CME 295 · clase 5](https://www.youtube.com/watch?v=25KIyaeI_Fg) | Caché KV, decodificación especulativa y optimizaciones |
| B3 | [Penn · tarea 3](https://llm-class.github.io/homeworks.html) | Comprimir pesos para reducir memoria |
| B4 | [NTU 2025 · clase 2](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Agent.pdf) | Posición (p. 50), y elegir o comprimir lo que entra al contexto (pp. 55–70) |
| B4 | [CME 295 · clase 6](https://www.youtube.com/watch?v=nU2a2lm6vDE) | RAG y compactación del contexto |

**Sin equivalente encontrado.** El costo mensual de una operación (B2). Los cursos miden velocidad, no presupuesto.

## Clase 6 · Evaluación de modelos generativos

- **B1** · Evaluaciones públicas y sus límites
- **B2** · Construcción de un conjunto propio
- **B3** · Modelos jueces y evaluación humana
- **B4** · Propiedades específicas (Evaluación 3)

**Camino más parecido.** CME 295, clase 7. Cubre pruebas públicas, jueces y sesgos en una sola clase.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1, B3 | [CME 295 · clase 7](https://www.youtube.com/watch?v=uoSynlTDyMs) | Pruebas públicas y sus trampas, modelos jueces y sus sesgos |
| B1, B3 | [CS336 · clase 12](https://cs336.stanford.edu/lectures/?trace=lecture_12) | Tablas públicas, HELM y arenas, y jueces que prefieren respuestas largas |
| B3 | [NTU 2025 · clase 4](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Evaluation.pdf) | Modelo como juez y sus sesgos (pp. 29–41) |
| B4 | [NTU 2025 · clase 4](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Evaluation.pdf) | El formato de la instrucción cambia el resultado (pp. 61–66) |
| B4 | [U. de Chile · RAG](https://github.com/dccuchile/CC6205/blob/master/slides_v2/rag.pdf) | Fidelidad al contexto recuperado como dimensión de calidad (p. 43) |
| B2 | [Full Stack · LLMOps](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/) | Armar el conjunto propio de a poco, con los casos difíciles |
| B3 | [NTU 2024 · clase 12](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) | Sesgos del juez, p. 14 |

**Sin equivalente encontrado.** Cuántos casos hacen falta para detectar una diferencia, y la concordancia entre evaluadores humanos.

## Clase 7 · Multimodalidad, riesgos e integración

- **B1** · Modelos multimodales
- **B2** · Generación de imagen y sus decisiones
- **B3** · Riesgos propios del modelo
- **B4** · Presentación de proyectos y cierre

**Camino más parecido.** Ninguno junta los tres temas. ETH es el más cercano en riesgos y NTU en imagen.

| Bloque | Referente | Qué aporta |
|---|---|---|
| B1 | [CME 295 · clase 9](https://www.youtube.com/watch?v=gx4J9WvG1cY) | Multimodalidad y Vision Transformer |
| B1 | [CS336 · clase 17](https://cs336.stanford.edu/lectures/?trace=lecture_17) | CLIP y modelos que combinan imagen y texto |
| B2 | [NTU 2025 · clase 9 y tarea 9](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php) | Generar imágenes y personalizar un modelo de difusión |
| B2 | [MIT 6.S184](https://diffusion.csail.mit.edu/2025/index.html) | Difusión a fondo, con laboratorios |
| B2 | [KAIST · CreativeGen](https://generative-models.kaist.ac.kr/creativegen/) | Crear contenido visual, declarar los datos y comprobar sus licencias |
| B3 | [ETH · mayo](https://rycolab.io/classes/llm-s24/) | Inyección de instrucciones, memorización y privacidad |
| B3 | [CS324 · Security](https://stanford-cs324.github.io/winter2022/lectures/security/) | Lista de lecturas, con el artículo sobre extraer datos de entrenamiento. Las láminas no son públicas |
| B3 | [NTU 2025 · clase 4](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall-course-data/Evaluation.pdf) | Por qué evaluar mal favorece la alucinación (pp. 17–19) |
| B3 | [NTU 2025 · tarea 4](https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php) | Defender un modelo de instrucciones maliciosas |

**Sin equivalente encontrado.** Extraer datos de documentos escaneados como caso central. El bloque 4 es de proyectos y no se compara.

## Alcance de la revisión

Se leyeron programas, calendarios y láminas, no las clases completas en video. De las clases en video de CME 295 se revisó el temario publicado. «Sin equivalente encontrado» vale para estos cursos y no prueba que el tema no exista en otros. Los datos de Berkeley, KAIST y MIT vienen de la [comparación de 12 programas](curso-08-comparacion-universitaria.csv). Consulta del 28 de diciembre de 2026.
