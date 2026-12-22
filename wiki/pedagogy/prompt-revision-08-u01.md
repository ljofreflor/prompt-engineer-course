# Prompt evolutivo de revisión pedagógica — Curso 08, Unidad 1

Estado: hallazgos de discusión, pendientes de implementación. Fecha: 2026-12-21.
Fuente de verdad: programa oficial, planificación docente, diapositivas y guion de la clase. No modificar materiales de clase hasta aprobar la pasada.

**[Ir a la revisión curricular de las siete unidades](#revisión-curricular)** · Actualización del 22/12/2026 con [12 cursos](#comparación-de-los-12-cursos) de 11 universidades y [84 cruces documentados](../../references/referents/curso-08-comparacion-universitaria.csv). Se conservan las observaciones originales del día 21.

## Instrucciones acumulativas para próximas pasadas
1. Comenzar la primera clase presentando y motivando el curso completo: propósito, objetivos, siete unidades, metodología, evaluación, productos y relación con cursos previos. Verificar que esté en las diapositivas proyectadas, no solo en la página de la unidad.
2. Mantener trazabilidad entre cada objetivo oficial, prerrequisitos, explicación, actividad, evidencia de aprendizaje y criterio de logro. No introducir un concepto técnico sustantivo antes de definirlo o comprobarlo como prerrequisito.
3. Revisar secuencia conceptual y cambios de nivel de abstracción; cada transición debe responder «por qué necesitamos ahora este concepto». Evitar cambios simultáneos de objeto, tarea y criterio sin puente.
4. Dar a la historia un papel motivador y proporcionado: antecedente → limitación concreta → necesidad de la siguiente técnica. No dedicar media hora a Márkov; preservar su alto impacto histórico sin convertirlo en el centro de la clase.
5. Precisar que el ejemplo de Márkov trata dependencias entre letras o categorías vocal/consonante. No atribuir las limitaciones de n-gramas de conteo a todos los procesos markovianos, ni exigir estacionariedad para toda formulación markoviana.
6. Al pasar de caracteres a tokens, definir carácter, tokenizador, token y predicción autorregresiva; distinguir el mecanismo probabilístico de generación del criterio de corrección de una tarea documental.
7. Revisar específicamente el salto de lámina 7 a 8 (predicción de letras → aprobación de orden de compra). Construir puente explícito antes de Finanzas; no mover el caso sin evaluar alternativas. La definición de token está hoy en lámina 10, después del caso de lámina 8.
8. Presentar límites de modelos de lenguaje de orden finito: horizonte contextual restringido; crecimiento de contextos potenciales |V|^(n-1); dispersión de conteos; escasa generalización entre contextos en modelos de tablas. Matizar supuestos de estabilidad/distribución; no tratarlos como defectos universales de Márkov.
9. Explicar las soluciones históricas con sus límites: suavizado/backoff en n-gramas; representaciones distribuidas para compartir fuerza estadística; recurrencia y LSTM para dependencias largas; atención y transformer para otras rutas de acceso y paralelismo. No narrar progreso como solución total.
10. Acompañar cada afirmación histórica o técnica relevante de fuente primaria verificable y conservar referencias en bibliografía del repositorio, con citas en el material.
11. Auditar 90 láminas por tres pasadas: (a) estructura, motivación, progresión y transiciones; (b) rigor, definiciones y ejemplos; (c) tiempos, ejercicios, carga cognitiva y evaluación. No confundir número de láminas con duración real.
12. Registrar hallazgos y decisiones abiertas antes de editar; preservar elementos efectivos y no reescribir indiscriminadamente.

## Decisiones abiertas
- Abrir con definición general de modelo de lenguaje o construirla desde el experimento de Márkov.
- Duración de presentación del curso y diagnóstico de prerrequisitos.
- Puente exacto y posición del caso Finanzas, conservando su valor como caso transversal.

## Referencias para fundamentar
- Markov (1913), experimento sobre letras de *Eugenio Oneguin* (ver bibliografía actual).
- Kneser & Ney (1995), *Improved Backing-Off for M-gram Language Modeling*.
- Bengio et al. (2003), *A Neural Probabilistic Language Model*, https://www.jmlr.org/papers/v3/bengio03a.html.
- Hochreiter & Schmidhuber (1997), *Long Short-Term Memory*, https://doi.org/10.1162/neco.1997.9.8.1735.
- Vaswani et al. (2017), *Attention Is All You Need*.

## Protocolo de cada pasada
Detectar → localizar láminas y evidencia → formular diagnóstico → contrastar programa y bibliografía → proponer corrección mínima → comprobar secuencia y tiempos → registrar decisión. Actualizar este prompt antes de cualquier nueva pasada.

## Hallazgos del barrido, láminas 16 y 17 (2026-12-21)
- **Lámina 16 — «¿Cómo explicaríamos que se copió el subtotal?»**: título descontextualizado. Recuperar explícitamente la orden OC-2041, los montos (aprobado $180.000; subtotal $225.000; total $267.750) y mostrar la salida equivocada antes de pedir explicaciones. Distinguir error hipotético de observación experimental real. No exigir recordar información que no está visible.
- **Lámina 17 — «¿Qué guardarías si solo pudieras leer una vez?»**: motivación implícita y analogía ambigua. Identificar quién procesa la secuencia, qué información debe conservar y con qué propósito. Definir el problema de memoria de secuencias antes de introducir la RNN y su estado oculto. Evitar insinuar que la recurrencia obliga a olvidar o que «leer una vez» es una restricción universal. Una RNN actualiza un estado vectorial a cada paso; su capacidad y aprendizaje de dependencias largas requieren discusión separada.
- **Regla nueva del prompt**: títulos interrogativos y analogías deben ser autosuficientes respecto del problema planteado; si dependen de un caso anterior, reponer el contexto mínimo. Distinguir explícitamente demostración hipotética, simulación y resultado medido. No presentar una metáfora como definición técnica.
- **Estado**: hallazgos registrados; no se han modificado las diapositivas. Continuar barrido una lámina a la vez y esperar la discusión antes de avanzar.

## Hallazgos adicionales del barrido, láminas 18–19 y títulos (2026-12-21)
- **Lámina 18** «La misma lectura puede conservar o borrar la pista»: revisar autosuficiencia del título y anclarlo explícitamente al estado recurrente y su actualización; conservar la analogía solo como apoyo.
- **Lámina 19** «¿Cómo se protege una pista al llegar otra cifra?»: título demasiado enigmático. Propuesta de título informativo: «LSTM: mecanismos para conservar y actualizar información»; conservar «¿Cómo se protege una pista cuando aparece otra cifra?» como subtítulo motivador. Revisar exactitud técnica de la explicación de compuertas.
- **Regla transversal para las 90 láminas**: el título principal identifica el concepto, resultado o problema técnico de forma autosuficiente; la metáfora, provocación o pregunta puede ir en subtítulo. Alternar títulos de definición, resultado, problema y conclusión según función; evitar cadenas de acertijos sin anclaje conceptual. No eliminar frases creativas útiles, reubicarlas.
- **Método de revisión oral**: leer una lámina por vez, dejar tiempo al docente para comentar, no avanzar hasta que lo indique. Guardar hallazgos acumulativamente en este documento, distinguiendo observación, propuesta y decisión aprobada.

## Hallazgos del barrido, láminas 20–24: atención y secuencia causal (2026-12-21)
- **Lámina 20**: titular «LSTM: cómo funcionan las compuertas de memoria»; conservar «Guardar, actualizar y mostrar son decisiones distintas» como subtítulo. Distinguir estado de celda y salida, idealmente con ecuación.
- **Lámina 21**: evitar autores como sustitutos del concepto en títulos. «Encoder-decoder recurrente: vector de contexto fijo»; Cho et al. (2014) como cita al pie. No confundir esta variante histórica con todos los encoder-decoder.
- **Lámina 22**: explicar con diagrama que el decodificador reutiliza el mismo vector de contexto fijo, aunque su estado interno cambia. «La segunda palabra recibe el mismo resumen» puede quedar como descripción del ejemplo.
- **Láminas 23–24**: definir atención antes de usarla: para cada paso de decodificación, calcular pesos sobre representaciones de entrada y construir un vector de contexto ponderado. Propuesta: «Atención: selección dinámica de información de entrada» y «Atención: una combinación distinta para cada paso de salida». Conservar preguntas enigmáticas como subtítulos, no títulos principales.
- **Precisión temporal obligatoria**: el contexto de atención para predecir la palabra siguiente NO está condicionado por esa palabra futura. Se calcula usando el estado disponible y lo ya generado; después se predice la palabra, que solo puede influir en pasos posteriores. No introducir fuga de información futura en diagramas ni animaciones.
- **Diagrama de flujo propuesto para la lámina 24**: (1) encoder representa la entrada h_i; (2) estado previo del decodificador y salida anterior disponibles; (3) calcular puntuaciones y pesos de atención α_{t,i}; (4) contexto c_t = Σ_i α_{t,i} h_i; (5) actualizar estado/obtener distribución predictiva; (6) generar siguiente token; (7) retroalimentar token al paso t+1. Precisar que el orden interno de actualización y atención depende de la variante arquitectónica; usar una variante explícita y coherente.
- **Interactividad JavaScript propuesta**: animación paso a paso de traducción, resaltando pesos sobre palabras de entrada y contexto resultante, con controles avanzar/retroceder; distinguir pesos didácticos de pesos reales calculados. Si se usa implementación real, mostrar cálculo de scores, softmax y combinación ponderada. Preferir visualización dinámica para procesos dinámicos, sin sustituir definición matemática.
- **Cautela interpretativa**: pesos de atención no constituyen por sí solos una explicación causal de la predicción.
- **Bibliografía a incorporar**: Bahdanau, Cho & Bengio (2015), *Neural Machine Translation by Jointly Learning to Align and Translate* (arXiv:1409.0473); Luong, Pham & Manning (2015), *Effective Approaches to Attention-based Neural Machine Translation* (arXiv:1508.04025). Verificar citas y agregar a bibliografía del repositorio al implementar.
- **Estado**: propuestas de revisión documentadas, diapositivas sin modificar; continuar el barrido oral de una lámina a la vez.

## Benchmark externo de programas y diseño de cuatro horas (2026-12-21)
**Solicitud docente:** contrastar sistemáticamente el curso nuevo con programas reales de terceros; usar experiencia comparada como referencia, no copiar literalmente materiales protegidos. Verificar alineación con programa oficial, objetivos, público, carga de cuatro horas y práctica; distinguir curiosidades de investigación del contenido curricular.

### Fuentes iniciales verificadas
- DeepLearning.AI / OpenAI, *ChatGPT Prompt Engineering for Developers* (Isa Fulford, Andrew Ng), https://www.deeplearning.ai/courses/chatgpt-prompt-eng — curso breve ~1 h 30 min, 9 lecciones, 7 ejemplos de código; guías, iteración, resumen, inferencia, transformación, expansión, chatbot. Enseñanza práctica con notebooks.
- Vanderbilt University / Jules White, *Prompt Engineering for ChatGPT*, https://www.coursera.org/learn/prompt-engineering — 6 módulos, ejemplos de motivación, patrones de prompt, persona, refinamiento de preguntas, few-shot y tareas aplicadas. Dedicación total mayor que una sesión de cuatro horas.
- Vanderbilt, especialización de tres cursos, https://www.coursera.org/specializations/prompt-engineering — tareas prácticas progresivas de escritura, extracción, planificación y automatización.
- Coursera, *Prompt Engineering for ChatGPT* (curso de cuatro horas), https://www.coursera.org/learn/chatgpt-prompt-engineering — referencia adicional de formato compacto: estructura de prompts, encadenamiento y flujos de trabajo. Verificar instructor, alcance y calidad antes de darle el mismo peso que a programas universitarios.

### Hallazgos preliminares (no equivalencia curricular demostrada)
- Los programas comparables priorizan práctica guiada, iteración, patrones y tareas concretas; dedican menos protagonismo explícito a una historia extensa de arquitecturas.
- No inferir que faltan contenidos solo porque hay cuatro horas: la duración debe incluir demostraciones, ejercicios, discusión, feedback, descansos y evaluación.
- El bloque histórico/transformer (aprox. láminas 1–43 en la secuencia auditada) requiere justificar su peso frente a objetivos de ingeniería de prompts. No recortar sin comprobar programa oficial.
- Propuesta de **presupuesto provisional de 240 minutos** para una sesión, sujeto a objetivos oficiales: apertura/diagnóstico 20; conceptos técnicos necesarios 40; demostración guiada 35; taller de prompts e iteración 65; casos de uso y evaluación de resultados 50; cierre/retroalimentación 30. No aplicar automáticamente a todas las unidades.
- Matriz obligatoria por unidad: objetivo oficial | contenido actual | referencia externa comparable | tiempo estimado | actividad verificable | brecha/exceso | decisión y justificación.
- Mantener inventario bibliográfico de programas, fecha de consulta, enlaces, duración, prerrequisitos, ejercicios, evaluación y licencia de reutilización; no reproducir diapositivas o materiales de terceros sin permiso/licencia.
- Separar claramente **auditoría curricular** de curiosidades surgidas en conversación (Sparse GPT, series temporales, cripto, EMD), que no deben incorporarse al curso por inercia.
- Estado: benchmarking inicial documentado; falta cotejo exhaustivo contra programa oficial y cronograma de cada una de las siete unidades. No se modificaron diapositivas.

## Diseño docente presencial integral: siete sesiones de cuatro horas (2026-12-21)
- **Escala real:** siete clases presenciales de 240 minutos, 28 horas totales. El docente considera que su reputación profesional depende de poder presentar, argumentar, mantener interés y responder preguntas con solvencia. No evaluar únicamente corrección técnica o cantidad de diapositivas.
- **Unidad de diseño:** cada sesión y el curso completo. Elaborar matriz de progresión entre las siete unidades: prerrequisitos, objetivos oficiales, habilidades demostrables, ejemplos recurrentes, práctica, evaluación, transferencia y puente a la sesión siguiente.
- **Por sesión:** cronograma realista de 240 minutos con apertura, recuperación de lo anterior, explicación, demostración, práctica individual/grupal, discusión, pausas, verificación de aprendizaje y cierre. No imponer una distribución fija a todas las clases; adecuarla a objetivos y audiencia.
- **Guion docente separado de diapositivas:** propósito de cada lámina, explicación oral, ejemplo, transición, preguntas previsibles y respuestas, dificultades comunes, duración y plan alternativo ante demoras o fallas técnicas.
- **Ensayo presencial:** realizar ensayo cronometrado, idealmente con preguntas simuladas, validando ritmo, cambios de actividad, interacción, herramientas y duración. Revisar sobrecarga cognitiva, bloques demasiado teóricos y tiempo muerto.
- **Identidad visual:** preservar dibujos propios y estilo artístico del curso, sin sacrificar claridad de títulos, conceptos y ejemplos. Benchmark de cursos externos como comparación, no como molde ni material para copiar.
- **Criterio de aprobación:** contenido correcto + narrativa convincente + actividades funcionales + viabilidad temporal + continuidad entre sesiones. No modificar aún diapositivas: mantener como requisitos del prompt evolutivo para revisión posterior.

## Corpus comparativo de 10–15 programas externos (2026-12-21)
- **Acuerdo docente:** recopilar entre diez y quince documentos públicos de cursos que enseñen objetivos comparables al programa oficial de siete sesiones presenciales de cuatro horas; usarlos como base para digerir, contrastar y reestructurar, no como materiales para copiar literalmente.
- **Cobertura:** cursos universitarios, talleres de prompt engineering, introducción aplicada a LLM, evaluación de resultados, automatización y laboratorios; diversidad de duración, profundidad, público y enfoque.
- **Por documento:** URL y entidad responsable, fecha, objetivos, temario, orden, prerrequisitos, duración, proporción teoría/práctica, ejercicios, evaluación, recursos, licencia, evidencia y pertinencia respecto a cada unidad oficial.
- **Método:** selección y deduplicación → matriz de comparación por objetivo oficial → identificación de consensos, divergencias, vacíos y sobrecargas → propuesta de reestructuración con tiempos y guion docente → revisión humana antes de editar diapositivas.
- **Criterio de suficiencia:** 10–15 fuentes diversas y sustantivas, no quince páginas promocionales. Priorizar sílabos, planes de clase, notebooks y repositorios con actividades.
- **Actualización del 22/12/2026.** Véase la [comparación de los 12 cursos](#comparación-de-los-12-cursos). Las fuentes iniciales se conservan arriba.

## Benchmark audiovisual de docencia: YouTube y clases grabadas (2026-12-21)
- **Acuerdo:** complementar los 10–15 programas/documentos con clases grabadas sobre GenAI, LLM y prompt engineering; evaluar tanto qué enseñan como cómo lo enseñan.
- **Selección:** priorizar clases completas, seminarios universitarios y tutoriales técnicos con demostraciones, no solo videos promocionales o virales. Registrar autor, institución, URL, fecha, duración, público, nivel, licencia y pertinencia curricular.
- **Matriz audiovisual:** minuto/segmento | concepto | motivación inicial | ejemplo o visualización | transición | actividad/pregunta | ritmo | error o confusión potencial | utilidad para unidad del programa.
- **Observación didáctica:** detectar cómo definen términos antes de usarlos, explican atención y generación, dosifican matemáticas, enlazan teoría y práctica, usan preguntas, humor e imágenes, y recuperan la atención en clases largas.
- **Uso en agentes:** el editor puede inspirarse en estrategias verificadas; el alumno sintético debe criticar la comprensión sin conocer láminas futuras. No copiar guiones, imágenes ni segmentos protegidos; citar y respetar licencias.
- **Validación:** distinguir evaluación de video editado frente a clase presencial real; medir tiempo de demostraciones, participación y pausas. Conservar el sello artístico de los pollitos y la narrativa propia.
- **Estado:** criterio incorporado; inventario de videos y análisis con marcas de tiempo aún pendiente. No modificar diapositivas antes de aprobación docente.

## Rúbrica medible de debilidades pedagógicas (2026-12-21)
**Objetivo:** construir métricas por diapositiva, bloque y sesión presencial, para que el alumno sintético entregue críticas justificadas y el editor corrija problemas verificables, no solo preferencias estilísticas.
- Escala provisional 0–4 por dimensión, con anclajes observables: 0 = falla grave o ausencia; 1 = confuso; 2 = parcialmente suficiente; 3 = claro y adecuado; 4 = excelente con evidencia de comprensión. No atribuir precisión estadística a puntajes subjetivos.
- Dimensiones: (C) claridad y autosuficiencia conceptual; (P) prerrequisitos y progresión; (M) motivación y conexión con objetivo; (R) rigor técnico y citas; (V) utilidad de recursos visuales y accesibilidad; (A) actividad, interacción y evaluación; (T) factibilidad temporal y ritmo; (N) narrativa y transición.
- Cada juicio debe incluir: diapositiva exacta, evidencia observable, concepto no definido o transición ausente, gravedad, recomendación mínima y confianza del evaluador. Separar fallas críticas (errores técnicos, fuga de futuro, prerrequisitos ausentes) de mejoras opcionales.
- Reportes: mapa de calor de puntajes por diapositiva/dimensión; lista priorizada de problemas; agregados por bloque y unidad, porcentaje de láminas bajo umbral; tiempo planificado frente a tiempo ensayado; cobertura de objetivos y actividades.
- Evitar que promedio alto esconda una falla crítica. Calibrar con docentes humanos y, cuando sea posible, estudiantes reales; repetir evaluación con distintas simulaciones de estudiante y medir desacuerdos.
- Medir mejora antes/después con misma rúbrica, más pruebas de comprensión y ensayo cronometrado. Un alumno sintético no prueba aprendizaje real ni garantiza calidad de aula.
- Conservar títulos informativos, frases enigmáticas como subtítulos cuando aporten, y estética artística de pollitos. No penalizar originalidad por no parecerse a cursos externos.
- Estado: propuesta de rúbrica documentada; puntuaciones de las 90 láminas aún no calculadas ni validadas.

## Revisión curricular

**Curso 08 · Magíster en Inteligencia Artificial UAI · Consulta del 22 de diciembre de 2026**

La pregunta que organiza la comparación es qué evidencia debe producir un equipo para defender la elección de un modelo que extraiga **folio, fecha y monto** de documentos en español. Si falta un dato, el equipo debe poder justificar «no verificable». Esta tarea de la [planificación docente](../../programs/08_GenAI_y_LLMs_planificacion.md) permite comparar técnicas muy distintas con el mismo criterio de éxito.

### Alcance y método

- Tomé como referencia los 11 objetivos específicos y los 36 resultados de las siete unidades del [programa oficial](../../programs/08_GenAI_y_LLMs.docx), en el orden de su [versión estructurada](../../src/data/programs/08-genai-llms.json). Distingo lo prescrito, lo planificado para 2027 y lo que propongo revisar. Una actividad planificada aún requiere comprobación en aula.
- Cada curso cuenta una vez por código y edición. Consulté calendarios, consignas y políticas de evaluación de los equipos docentes. Una lectura aislada, un título promocional o una mención a «IA» no acreditan una competencia. Las referencias previas a Vanderbilt y DeepLearning.AI quedan como contexto de enseñanza de prompts.
- La restricción local es **7 × 240 minutos lectivos**, con dos pausas de 15 minutos aparte por jornada y 92 horas autónomas en total. Los porcentajes de calificación indican qué se evalúa. Para estimar el tiempo práctico hacen falta minutos por actividad.
- Los enlaces permiten comprobar el hallazgo en el original. En ausencia de licencia explícita para un recurso, la propuesta es enlazarlo y construir un ejercicio propio con datos sintéticos. Las decisiones quedan para revisión docente.

### Cuatro contrastes para orientar la revisión

| Evidencia externa | Consecuencia para el curso 08 |
| --- | --- |
| [Stanford CS336, primavera de 2025](https://cs336.stanford.edu/spring2025/) pide implementar un tokenizador y un Transformer en la tarea 1. Reserva el ajuste de una ley de escala para la tarea 3. | **U1.** Separar dos evidencias. El estudiante primero explica una salida token a token y después interpreta una curva de pérdida con presupuesto fijo. Implementar el modelo entero consumiría el tiempo de ambas actividades. |
| [National Taiwan University, primavera de 2024](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) distingue el ajuste de un LLM (HW5), el aprendizaje de preferencias (HW6) y el ajuste de Stable Diffusion (HW10). | **U2 → U3 → U7.** Distinguir explicar por qué cambió una respuesta, intervenir sobre pesos y controlar una imagen. Solo la segunda requiere que el grupo entrene un adaptador en el curso 08. |
| [Carnegie Mellon 11-868, primavera de 2024](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) reúne cuantización y ajuste eficiente la semana del 11 de marzo. El [proyecto](https://llmsystem.github.io/llmsystem2024spring/docs/Projects/) exige explicitar carga de trabajo e infraestructura. | **U3 → U4 → U5.** Registrar desde el taller 1 el modelo, la precisión y el equipo. En U4 estimar el costo para un volumen declarado y en U5 volver a calcularlo con latencias medidas. |
| [Princeton COS 597G, otoño de 2022](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) permite entrenar o evaluar mediante prompts. El proyecto pesa 40 % e incluye propuesta y artículo final. | **U6 → U7.** El proyecto UAI también pesa 40 %. Pedir que cada equipo explicite antes de ver la prueba reservada qué resultado lo llevaría a cambiar su recomendación. Recuperar ese compromiso en la defensa. |

### Comparación de los 12 cursos

Cada letra enlaza a la fuente del cruce. **P** indica que hay un ejercicio, una consigna o una opción de proyecto explícita para al menos una habilidad de la unidad. **T** indica un tema de clase o del programa sin una práctica específica identificada. **—** indica evidencia insuficiente en las fuentes consultadas. Una sola letra representa el nivel más alto documentado, aunque haya varias actividades. En C04 las dos P corresponden a opciones de proyecto alternativas.

Las columnas siguen el programa UAI. **U1** arquitectura y comportamiento · **U2** entrenamiento · **U3** adaptación · **U4** acceso y elección de proveedor · **U5** inferencia · **U6** evaluación · **U7** multimodalidad, riesgos e integración.

| Referente | U1 | U2 | U3 | U4 | U5 | U6 | U7 |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| C01 · Stanford CS336 | [P](https://cs336.stanford.edu/spring2025/) | [P](https://cs336.stanford.edu/spring2025/) | — | — | [T](https://cs336.stanford.edu/spring2025/) | [T](https://cs336.stanford.edu/spring2025/) | — |
| C02 · National Taiwan University | [T](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) | [P](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) | [P](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) | — | [T](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) | [T](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) | [P](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) |
| C03 · Carnegie Mellon | [T](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) | [T](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) | [T](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) | — | [T](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) | — | [T](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) |
| C04 · Princeton | [T](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) | [T](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) | [P](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) | — | — | [P](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) | [T](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) |
| C05 · University of Pennsylvania | [P](https://llm-class.github.io/homeworks.html) | [T](https://llm-class.github.io/syllabus.html) | [P](https://llm-class.github.io/homeworks.html) | — | [P](https://llm-class.github.io/homeworks.html) | [P](https://llm-class.github.io/homeworks.html) | [T](https://llm-class.github.io/syllabus.html) |
| C06 · ETH Zürich | [P](https://rycolab.io/classes/llm-s24/) | [T](https://rycolab.io/classes/llm-s24/) | [P](https://rycolab.io/classes/llm-s24/) | — | — | — | [T](https://rycolab.io/classes/llm-s24/) |
| C07 · CUHK, Shenzhen | [T](https://llm-course.github.io/) | [T](https://llm-course.github.io/) | [P](https://llm-course.github.io/) | — | [T](https://llm-course.github.io/) | [P](https://llm-course.github.io/) | [T](https://llm-course.github.io/) |
| C08 · UC Berkeley | — | — | [T](https://rdi.berkeley.edu/llm-agents/f24) | [T](https://rdi.berkeley.edu/llm-agents/assets/percyliang.pdf) | — | [T](https://rdi.berkeley.edu/llm-agents/f24) | [T](https://rdi.berkeley.edu/llm-agents/f24) |
| C09 · Stanford CS324 | [T](https://stanford-cs324.github.io/winter2022/calendar/) | [P](https://stanford-cs324.github.io/winter2022/) | [T](https://stanford-cs324.github.io/winter2022/calendar/) | [T](https://stanford-cs324.github.io/winter2022/lectures/introduction/) | [T](https://stanford-cs324.github.io/winter2022/lectures/environment/) | [P](https://stanford-cs324.github.io/winter2022/) | [T](https://stanford-cs324.github.io/winter2022/calendar/) |
| C10 · UMass Amherst | [P](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) | [T](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) | [T](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) | — | — | [T](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) | [T](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) |
| C11 · MIT | — | — | — | — | — | — | [P](https://diffusion.csail.mit.edu/2025/index.html) |
| C12 · KAIST | [T](https://generative-models.kaist.ac.kr/) | — | — | — | — | — | [P](https://generative-models.kaist.ac.kr/creativegen/) |
| **Con tema o práctica · 10 cursos** | 9 | 9 | 9 | 2 | 6 | 8 | 9 |
| **Con tema o práctica · 12 cursos** | 10 | 9 | 9 | 2 | 6 | 8 | 11 |
| **Con práctica · 12 cursos** | 4 | 3 | 5 | 0 | 1 | 4 | 3 |

**[Consultar los 84 cruces en CSV](../../references/referents/curso-08-comparacion-universitaria.csv)**. Cada fila identifica edición, fuente, unidad y localizador del tema o tarea. Por ejemplo, C01 usa el ajuste supervisado para enseñar alineamiento, por lo que se cuenta en U2. Para U3 se buscó evidencia de adaptación a una tarea. En U5 se exige una conexión explícita con el uso de recursos, la velocidad o el servicio de inferencia. En U4 se buscó una comparación de regímenes de acceso. Usar una API, por sí solo, resulta insuficiente.

Las primeras diez filas son cursos centrados en LLM o con foco explícito en ellos. MIT y KAIST permiten estudiar generación visual con mayor profundidad. La primera fila de totales usa únicamente C01–C10. La segunda incorpora C11–C12, incluida una coincidencia puntual de KAIST con la autorregresión de U1. Estas frecuencias describen **esta selección intencional**. Una coincidencia temática no demuestra dominio de todos los resultados de una unidad ni eficacia docente.

### Fichas de los cursos y condiciones de uso

| ID e institución | Curso, edición y fuente primaria | Entrada y duración publicada | Secuencia, actividades y evaluación |
| --- | --- | --- | --- |
| C01 · Stanford | [CS336 · Language Modeling from Scratch](https://cs336.stanford.edu/spring2025/), primavera 2025 | Python, PyTorch, aprendizaje automático, sistemas y matemáticas. Dos clases de 80 min por semana. | Implementar → perfilar → escalar → filtrar datos → alinear. Cinco tareas de programación, con entregas individuales y ponderación s/d. |
| C02 · National Taiwan University | [Introduction to Generative AI](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php), primavera 2024 | Iniciación sin requisitos previos. Viernes de 120 min, Colab. Consignas en chino e inglés. | Aplicaciones → entrenamiento → Transformer → pruebas → imágenes. [Diez tareas de 10 puntos](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0223/0223_course.pdf) y crédito extra. |
| C03 · Carnegie Mellon | [11-868 · Large Language Model Systems](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/), primavera 2024 | Recomienda aprendizaje profundo o PLN avanzado. Dos clases de 80 min por semana. [Modalidad y notas](https://llmsystem.github.io/llmsystem2024spring/docs/Logistics/). | GPU → Transformer → servicio → memoria. Lectura de código y artículos. Cuatro tareas 40 %, [proyecto](https://llmsystem.github.io/llmsystem2024spring/docs/Projects/) 40 %, exposición 10 % y participación 10 %. |
| C04 · Princeton | [COS 597G · Understanding Large Language Models](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/), otoño 2022 | Posgrado avanzado. Aprendizaje automático y PLN. Dos clases de 80 min por semana, exposiciones estudiantiles de 60 min. | BERT, T5 y GPT-3 → adaptación → riesgos → nuevas arquitecturas. Participación 25 %, exposición 30 %, retroalimentación 5 % y proyecto 40 %. |
| C05 · University of Pennsylvania | [CIS 7000 · Large Language Models](https://llm-class.github.io/syllabus.html), otoño 2024 | Matemáticas de aprendizaje automático y experiencia entrenando y depurando modelos. Dos clases de 90 min por semana más ayudantías ocasionales. | [Calendario](https://llm-class.github.io/schedule.html) de 16 semanas. Atención → entrenamiento → adaptación → inferencia → aplicaciones. [Cuatro tareas](https://llm-class.github.io/homeworks.html) 65 %, proyecto 30 % y participación 5 %. |
| C06 · ETH Zürich | [Large Language Models](https://rycolab.io/classes/llm-s24/), primavera 2024 | Introducción autocontenida desde probabilidad. Requisitos formales s/d. Horario semanal de 3 h de clase y 2 h de tutoría. | Estados finitos → recurrencia → Transformer → adaptación → privacidad. Una tarea teórica y otra práctica en dos partes, 50 % en conjunto. Examen final 50 %. |
| C07 · CUHK, Shenzhen | [CSC 6203 · Large Language Models](https://llm-course.github.io/), otoño 2024 | GitHub y Python con PyTorch. Aprendizaje automático recomendado. Septiembre a diciembre, viernes. La portada indica 170 min y la sección de logística, 180. | Uso → arquitectura → entrenamiento → eficiencia → aplicaciones. Dos tareas 40 %, proyecto 55 % (presentación y reporte) y participación 5 %. |
| C08 · UC Berkeley | [CS 194/294-196 · Large Language Model Agents](https://rdi.berkeley.edu/llm-agents/f24), otoño 2024 | Recomienda aprendizaje automático y profundo. Lunes de 120 min. Versión universitaria de 1 a 4 créditos. | Razonamiento → herramientas → aplicaciones → seguridad. Lecturas semanales. Un crédito requiere artículo. Con dos o más hay laboratorio y proyecto, cuya implementación depende de los créditos. |
| C09 · Stanford | [CS324 · Large Language Models](https://stanford-cs324.github.io/winter2022/), invierno 2022 | Requisitos formales s/d. Dos sesiones semanales de 90 min, cada una con 45 de exposición y 45 de discusión. | [Calendario](https://stanford-cs324.github.io/winter2022/calendar/) de comportamiento → datos → modelado → adaptación. Reseñas y discusión 20 %. Dos proyectos, 40 % cada uno. |
| C10 · UMass Amherst | [CS 685 · Advanced Natural Language Processing](https://people.cs.umass.edu/~miyyer/cs685/), primavera 2024 | PLN avanzado con foco explícito en LLM. Requisitos formales s/d. Dos clases de 75 min por semana. | [Secuencia](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) de modelos neuronales → atención → adaptación → evaluación → seguridad. [Calificación](https://people.cs.umass.edu/~miyyer/cs685/grading.html) de ejercicios 30 %, controles 5 %, prueba 25 % y proyecto 40 %. |
| C11 · MIT | [6.S184 · Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/2025/index.html), IAP 2025 | Álgebra lineal, análisis real, probabilidad, Python y PyTorch. Seis clases y tres laboratorios, minutos s/d. | Muestreo → entrenamiento → generación condicional → aplicaciones. Cuadernos Colab con soluciones. Ponderación s/d. La página declara CC BY-NC-SA. |
| C12 · KAIST | [AIC313/CS378 · Introduction to Generative Models](https://generative-models.kaist.ac.kr/), otoño 2026 | Aprendizaje automático y profundo, implementación de redes. Dos clases semanales de 75 min. | Autorregresión y modelos de difusión. [FastGen](https://generative-models.kaist.ac.kr/fastgen/) 15 % y [CreativeGen](https://generative-models.kaist.ac.kr/creativegen/) 20 %. Exámenes 50 % y participación con controles 15 %. |

**Límites de comparación.** Las ediciones van de 2022 a 2026. Los calendarios registran lo previsto y algunos distinguen varias modalidades de inscripción. «s/d» significa que el dato no se pudo determinar en las fuentes enlazadas. Reporto minutos semanales, sesiones o laboratorios según lo publicado. CS324 permite calcular 50 % de discusión en su clase típica y ETH programa cinco horas semanales, dos de ellas de tutoría. Ni la discusión ni la tutoría equivalen necesariamente a programar. No estimé una proporción de práctica a partir de porcentajes de nota.

**Reutilización.** Para C11, respetar atribución, uso no comercial y compartir igual, y verificar la aplicabilidad antes de adaptar materiales para una actividad arancelada. Para C01–C10 y C12 no verifiqué una licencia general de reutilización de todo el curso. Las reglas de cada repositorio o recurso pueden diferir. En C05 se restringe compartir soluciones y en C12 la consigna exige documentar la procedencia de los datos. Conservar enlaces y producir ejemplos originales para la UAI.
