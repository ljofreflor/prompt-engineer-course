# Prompt evolutivo de revisión pedagógica — Curso 08, U1 a U7

## Segunda pasada · 27 de diciembre de 2026

El [diagnóstico completo del curso](https://github.com/ljofreflor/prompt-engineer-course/issues/2) corresponde a la versión `c33c14c`. Los puntajes y la matriz histórica de abajo permiten reconstruir las decisiones de diseño. Para dictar las clases, usar los [siete guiones actualizados](../../labs/hours/guiones/), los [talleres](../../labs/08/) y la [pauta de defensa](../../labs/08/proyecto.md). El programa y la planificación oficiales conservan su vigencia.

Para la próxima revisión, leer cada título sin el cuerpo de la lámina. Anotar qué pregunta puede contestar un alumno en ese punto, qué concepto aún falta y qué observación cambiaría su respuesta. Antes de mostrar la solución, pedir una predicción individual y una justificación. Anotar el caso, la lámina y la confusión concreta. Mantener la ilustración o interacción que permite comprobar la respuesta.

- **U1.** Ensayar la ruta de aula de 28 láminas en la primera hora. Hacer que una pareja explique de dónde sale la consulta antes de revelar la palabra siguiente.
- **U2 a U4.** Pedir un ejemplo que distinga dos explicaciones, separar una reserva para medir la adaptación y descartar opciones inadmisibles antes de comparar costos.
- **U5 y U6.** Ejecutar `make lab-08-transferencia`. Para cada error, reconstruir qué recibió el modelo, qué dijo y qué evidencia quedó registrada. Identificar qué resultados se simularon.
- **U7.** Separar las dos órdenes, dar tiempo a difusión y reservar 48 minutos para la defensa y 12 para la síntesis. Recoger una objeción que cambie o acote la decisión.

Ejecutar `make test-08` para detectar pérdidas de material y fallos de los talleres. En sala, registrar tiempos efectivos, legibilidad a distancia, navegación por teclado y participación remota. Las pruebas automáticas no miden comprensión. Dejar pendiente todo resultado que exija un modelo real hasta disponer de las ejecuciones.

**[Ir a la revisión curricular de las siete unidades](#revisión-curricular)** · Actualización del 22/12/2026 con [12 cursos](#comparación-de-los-12-cursos) de 11 universidades, [decisiones recomendadas](#decisiones-para-las-siete-unidades) y [36 resultados de aprendizaje](#matriz-de-los-36-resultados). Se conservan las observaciones originales del día 21.

## Cambios de la primera pasada · 22 de diciembre de 2026

El [guion de 99 láminas](../../labs/hours/guiones/08-genai-llms-u01.md) distribuye las cuatro horas en bloques de 60 minutos. Las dos pausas van aparte. La [matriz docente](../synthesis/teach-08-u01.md) conserva los cinco resultados, actividades, evidencias y criterios oficiales.

| Dificultad observada | Intervención proyectada | Comprobación del alumno |
| --- | --- | --- |
| Faltaban el curso completo y una transición hacia Finanzas. | 1–2 presentan las siete unidades y la evaluación. 3–9 distinguen clases de letras, letras y tokens. 10–12 trasladan la búsqueda de una pista al pago. | Compara las pruebas para completar una frase y para respaldar un monto. |
| La tabla de 1913 se podía leer como tabla de transiciones. | 5 reconstruye el primer recuadro de la p. 593. 6 separa los tríos VVV y CCC de la p. 597. | Explica qué suma da 42 y qué división da 10,4 %. |
| La palabra «casa», los IDs y los vectores parecían intercambiables. | 13–15 muestran cortes e IDs. 16–25 recuperan el horizonte de la tabla y la memoria. 26–29 muestran una actualización y contrastan word2vec con el uso de contexto. | Compara ambas segmentaciones en el [laboratorio](../../labs/08/u01/representaciones.py) e identifica los números inventados. |
| El diagrama completo ocultaba de dónde llega la información. | 30–34 comparan notas fijas y consultas. 35 traduce en seis pasos. 36 sigue las flechas en pre-norm. 37–45 vuelven al modelo causal y la orden. | Conserva el prefijo «approved» y sustituye «orden» por «solicitud». Identifica la primera subcapa del decodificador que podría distinguirlas. |

El cronograma es una estimación. En el primer ensayo conviene cronometrar el paso de las láminas 26–36 y comprobar si los estudiantes distinguen el peso de atención de la probabilidad de salida antes de pasar a OC-2041. La [guía autónoma](../../labs/08/u01/prelectura.md) contiene el cálculo extendido, la comparación con la figura de 2017 y los artículos sobre composición de subpalabras.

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

## Preguntas de la revisión inicial del 21 de diciembre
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
- **Actualización del 22/12/2026.** La [matriz curricular](#matriz-de-los-36-resultados) contrasta las siete unidades y sus tiempos con el programa oficial. Las recomendaciones de este apartado del día 21 quedan como antecedentes.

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

**Conclusión.** Mantener las siete unidades. Usar los pilotos de U1 y U2 para acordar cómo se decidirá entre dos modelos. Conservar la prueba reservada para U6. El cambio prioritario es poder seguir la misma respuesta desde el taller de inferencia hasta la evaluación sin perder su respaldo documental.

[Decisiones recomendadas](#decisiones-para-las-siete-unidades) · [Prueba de continuidad entre U5 y U6](#una-prueba-concreta-de-continuidad-entre-talleres) · [Matriz de los 36 resultados](#matriz-de-los-36-resultados) · [Fichas de los cursos](#fichas-de-los-cursos-y-condiciones-de-uso)

La pregunta que organiza la comparación es qué evidencia debe producir un equipo para defender la elección de un modelo que extraiga **folio, fecha y monto** de documentos en español. Si falta un dato, el equipo debe poder justificar «no verificable». Esta tarea de la [planificación docente](../../programs/08_GenAI_y_LLMs_planificacion.md) permite comparar técnicas muy distintas con el mismo criterio de éxito.

### Alcance y método

- Tomé como referencia los 11 objetivos específicos y los 36 resultados de las siete unidades del [programa oficial](../../programs/08_GenAI_y_LLMs.docx), en el orden de su [versión estructurada](../../src/data/programs/08-genai-llms.json). Distingo lo prescrito, lo planificado para 2027 y lo que propongo revisar. Una actividad planificada aún requiere comprobación en aula.
- Cada curso cuenta una vez por código y edición. Consulté calendarios, consignas y políticas de evaluación de los equipos docentes. Una lectura aislada, un título promocional o una mención a «IA» no acreditan una competencia. Las referencias previas a Vanderbilt y DeepLearning.AI quedan como contexto de enseñanza de prompts.
- La restricción local es **7 × 240 minutos lectivos**, con dos pausas de 15 minutos aparte por jornada y 92 horas autónomas en total. Los porcentajes de calificación indican qué se evalúa. Para estimar el tiempo práctico hacen falta minutos por actividad.
- Los enlaces permiten comprobar el hallazgo en el original. PLN significa procesamiento del lenguaje natural. RAG designa la generación aumentada con recuperación. LoRA es un método de adaptación de bajo rango. En ausencia de licencia explícita para un recurso, la propuesta es enlazarlo y construir un ejercicio propio con datos sintéticos. Las decisiones quedan para revisión docente.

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

Los primeros diez cursos se centran en LLM o declaran un foco explícito en ellos. Stanford aporta dos cursos distintos, CS336 de construcción y CS324 de evaluación y análisis. El corpus cubre América del Norte, Europa y Asia. La falta de universidades latinoamericanas limita la comparación institucional y regulatoria. MIT y KAIST permiten estudiar generación visual con mayor profundidad. La primera fila de totales usa únicamente C01–C10. La segunda incorpora C11–C12, incluida una coincidencia puntual de KAIST con la autorregresión de U1. Estas frecuencias describen **esta selección intencional**. Una coincidencia temática no demuestra dominio de todos los resultados de una unidad ni eficacia docente.

### Fichas de los cursos y condiciones de uso

| ID e institución | Curso, edición y fuente primaria | Entrada y duración publicada | Secuencia, actividades y evaluación |
| --- | --- | --- | --- |
| C01 · Stanford | [CS336 · Language Modeling from Scratch](https://cs336.stanford.edu/spring2025/), primavera 2025 | Python, PyTorch, aprendizaje automático, sistemas y matemáticas. Dos clases de 80 min por semana. | Implementar → perfilar → escalar → filtrar datos → alinear. Cinco tareas de programación, con entregas individuales y ponderación s/d. |
| C02 · National Taiwan University | [Introduction to Generative AI](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php), primavera 2024 | Iniciación sin requisitos previos. Una clase de 120 min los viernes y ejercicios en Colab. Consignas en chino e inglés. | Aplicaciones → entrenamiento → Transformer → pruebas → imágenes. [Diez tareas de 10 puntos](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0223/0223_course.pdf) y crédito extra. |
| C03 · Carnegie Mellon | [11-868 · Large Language Model Systems](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/), primavera 2024 | Recomienda aprendizaje profundo o PLN avanzado. Dos clases de 80 min por semana. [Modalidad y notas](https://llmsystem.github.io/llmsystem2024spring/docs/Logistics/). | GPU → Transformer → servicio → memoria. Lectura de código y artículos. Cuatro tareas 40 %, [proyecto](https://llmsystem.github.io/llmsystem2024spring/docs/Projects/) 40 %, exposición 10 % y participación 10 %. |
| C04 · Princeton | [COS 597G · Understanding Large Language Models](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/), otoño 2022 | Posgrado avanzado. Aprendizaje automático y PLN. Dos clases de 80 min por semana, exposiciones estudiantiles de 60 min. | BERT, T5 y GPT-3 → adaptación → riesgos → nuevas arquitecturas. Participación 25 %, exposición 30 %, retroalimentación 5 % y proyecto 40 %. |
| C05 · University of Pennsylvania | [CIS 7000 · Large Language Models](https://llm-class.github.io/syllabus.html), otoño 2024 | Matemáticas de aprendizaje automático y experiencia entrenando y depurando modelos. Dos clases de 90 min por semana más ayudantías ocasionales. | [Calendario](https://llm-class.github.io/schedule.html) de 16 semanas. Atención → entrenamiento → adaptación → inferencia → aplicaciones. [Cuatro tareas](https://llm-class.github.io/homeworks.html) 65 %, proyecto 30 % y participación 5 %. |
| C06 · ETH Zürich | [Large Language Models](https://rycolab.io/classes/llm-s24/), primavera 2024 | Introducción autocontenida desde probabilidad. Requisitos formales s/d. Horario semanal de 3 h de clase y 2 h de tutoría. | Estados finitos → recurrencia → Transformer → adaptación → privacidad. Una tarea teórica y otra práctica en dos partes, 50 % en conjunto. Examen final 50 %. |
| C07 · CUHK, Shenzhen | [CSC 6203 · Large Language Models](https://llm-course.github.io/), otoño 2024 | GitHub y Python con PyTorch. Aprendizaje automático recomendado. Septiembre a diciembre, viernes. La portada indica 170 min y la sección de logística, 180. | Uso → arquitectura → entrenamiento → eficiencia → aplicaciones. Dos tareas 40 %, proyecto 55 % (presentación y reporte) y participación 5 %. |
| C08 · UC Berkeley | [CS 194/294-196 · Large Language Model Agents](https://rdi.berkeley.edu/llm-agents/f24), otoño 2024 | Recomienda aprendizaje automático y profundo. Una sesión de 120 min los lunes. Versión universitaria de 1 a 4 créditos. | Razonamiento → herramientas → aplicaciones → seguridad. Lecturas semanales. Un crédito requiere artículo. Con dos o más hay laboratorio y proyecto, cuya implementación depende de los créditos. |
| C09 · Stanford | [CS324 · Large Language Models](https://stanford-cs324.github.io/winter2022/), invierno 2022 | Requisitos formales s/d. Dos sesiones semanales de 90 min, cada una con 45 de exposición y 45 de discusión. | [Calendario](https://stanford-cs324.github.io/winter2022/calendar/) de comportamiento → datos → modelado → adaptación. Reseñas y discusión 20 %. Dos proyectos, 40 % cada uno. |
| C10 · UMass Amherst | [CS 685 · Advanced Natural Language Processing](https://people.cs.umass.edu/~miyyer/cs685/), primavera 2024 | PLN avanzado con foco explícito en LLM. Requisitos formales s/d. Dos clases de 75 min por semana. | [Secuencia](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) de modelos neuronales → atención → adaptación → evaluación → seguridad. [Calificación](https://people.cs.umass.edu/~miyyer/cs685/grading.html) de ejercicios 30 %, controles 5 %, prueba 25 % y proyecto 40 %. |
| C11 · MIT | [6.S184 · Introduction to Flow Matching and Diffusion Models](https://diffusion.csail.mit.edu/2025/index.html), IAP 2025 | Álgebra lineal, análisis real, probabilidad, Python y PyTorch. Seis clases y tres laboratorios, minutos s/d. | Muestreo → entrenamiento → generación condicional → aplicaciones. Cuadernos Colab con soluciones. Ponderación s/d. La página declara CC BY-NC-SA. |
| C12 · KAIST | [AIC313/CS378 · Introduction to Generative Models](https://generative-models.kaist.ac.kr/), otoño 2026 | Aprendizaje automático y profundo, implementación de redes. Dos clases semanales de 75 min. | Autorregresión y modelos de difusión. [FastGen](https://generative-models.kaist.ac.kr/fastgen/) 15 % y [CreativeGen](https://generative-models.kaist.ac.kr/creativegen/) 20 %. Exámenes 50 % y participación con controles 15 %. |

**Límites de comparación.** Las ediciones van de 2022 a 2026. Los calendarios registran lo previsto y algunos distinguen varias modalidades de inscripción. «s/d» significa que el dato no se pudo determinar en las fuentes enlazadas. Reporto minutos semanales, sesiones o laboratorios según lo publicado. CS324 permite calcular 50 % de discusión en su clase típica y ETH programa cinco horas semanales, dos de ellas de tutoría. Ni la discusión ni la tutoría equivalen necesariamente a programar. No estimé una proporción de práctica a partir de porcentajes de nota.

**Reutilización.** Para C11, respetar atribución, uso no comercial y compartir igual, y verificar la aplicabilidad antes de adaptar materiales para una actividad arancelada. Para C01–C10 y C12 no verifiqué una licencia general de reutilización de todo el curso. Las reglas de cada repositorio o recurso pueden diferir. En C05 se restringe compartir soluciones y en C12 la consigna exige documentar la procedencia de los datos. Conservar enlaces y producir ejemplos originales para la UAI.

### Decisiones para las siete unidades

**Recomiendo mantener las siete unidades y hacer que la evaluación empiece en la primera.** En U6, los equipos pondrían a prueba su recomendación provisional sobre documentos que aún no habían visto. Para lograrlo, necesitan decidir antes cómo puntuar una respuesta, qué datos permiten ajustar el sistema y qué información queda reservada.

| Prioridad propuesta | Qué muestran los cursos | Decisión para la UAI y comprobación |
| --- | --- | --- |
| 1 · Comparar resultados entre talleres | Penn empieza con HW0 de comparación de salidas antes de implementar el Transformer. Stanford CS324 sitúa la evaluación antes de construir un modelo. | Acordar una ficha común en U1, ensayarla en U2 y conservarla hasta U7. El mismo documento debería recibir el mismo juicio sobre sus valores al pasar de un taller al siguiente. |
| 2 · Hacer visible el proceso completo | Nueve de los diez cursos con foco en LLM tratan algún componente de U1, nueve de U2 y nueve de U3. ETH empieza por fundamentos y NTU por aplicaciones. | Abrir U1 con la decisión final y trabajar hacia atrás desde un error concreto. La historia explica el mecanismo. El laboratorio comprueba si esa explicación permite anticipar un fallo nuevo. |
| 3 · Conservar la decisión de compra | En el corpus, solo [Berkeley, pp. 6–11](https://rdi.berkeley.edu/llm-agents/assets/percyliang.pdf#page=6) y [Stanford CS324, apartado Access](https://stanford-cs324.github.io/winter2022/lectures/introduction/) permiten comparar directamente formas de acceso. El tratamiento de [licencias en CS324](https://stanford-cs324.github.io/winter2022/lectures/legality/) se refiere al contexto estadounidense. | Mantener U4 completa. Pedir evidencia contractual aplicable al caso chileno, una alternativa viable y un recálculo del costo después de U5. |
| 4 · Proteger la medición propia | Seis cursos tocan eficiencia de inferencia. El HW3 de Penn establece una práctica de compresión. Ninguna de las consignas identificadas exige simultáneamente todos los controles de U5. | Separar las tres comparaciones de U5. Variar precisión, tamaño o fuente de contexto de a una variable. Distinguir resultados demostrativos y mediciones propias. |
| 5 · Resguardar la defensa | Once cursos coinciden con al menos un componente de U7. MIT y KAIST profundizan en imágenes. Berkeley enfatiza sistemas y riesgos. | Mantener separados lectura de imágenes, generación visual y riesgos. Proteger los 48 min de defensa y los 12 de síntesis. No inferir que once cursos reúnen todas esas competencias. |

#### Una prueba concreta de continuidad entre talleres

En [U1](../../labs/08/u01/README.md) se copian literales y se usa `null` ante ausencia. [U3](../../labs/08/u03/README.md) pide evidencia por campo y «no verificable». [U5](../../labs/08/u05/measure_inference.py) normaliza fecha y monto y exige la clave `evidencia`. [U6](../../labs/08/u06/evaluate.py) espera exactamente tres claves. Las instrucciones específicas de cada actividad son comprensibles por separado. Al comparar los talleres aparece un riesgo de medir conversiones de formato como si fueran errores del modelo.

**Comprobación local con las tres órdenes sintéticas de U5 y documento completo.** La función de simulación produjo tres respuestas aceptadas por U5. Al enviarlas directamente a U6, las tres fallaron por formato. Al pasar solo los tres valores a U6, las tres fueron aceptadas. Este resultado mide compatibilidad entre evaluadores. No estima la precisión de un LLM.

<details>
<summary>Reproducir la comprobación desde la raíz del repositorio con Python 3.10 o posterior</summary>

```python
from importlib import import_module
import json

u5 = import_module("labs.08.u05.measure_inference")
u6 = import_module("labs.08.u06.evaluate")
for caso in json.loads(u5.CASES.read_text(encoding="utf-8")):
    fuente = u5.context_for(caso, "documento-completo")
    salida = u5.replay(caso, "documento-completo")["output"]
    original = json.loads(salida)
    valores = {campo: original[campo] for campo in u6.FIELDS}
    referencia = caso["expected"]
    pasa_u5 = all(u5.score(salida, fuente, referencia).values())
    directo = u6.score_case(referencia, original)
    adaptado = u6.score_case(referencia, valores)
    print(caso["id"], pasa_u5, directo["errores"], adaptado["aceptado"])
    assert pasa_u5 and set(directo["errores"].values()) == {"formato"}
    assert adaptado["aceptado"]
```

</details>

**Propuesta para el proyecto.** Conservar el original y la cita por campo. En una vista de evaluación aparte, usar folio textual, fecha ISO, monto en pesos chilenos como cadena de dígitos y `null` si el campo es indeterminable. Guardar el motivo de abstención y el identificador de documento, modelo y corrida. Calificar por separado el formato exigido en cada tarea, la corrección del valor normalizado y la fidelidad de la cita. Una fecha de recepción bien copiada sigue siendo incorrecta si se pidió la de emisión.

#### Dos decisiones que los alumnos pueden comprobar

- **U1.** La [tarea 2 de UMass, archivo ZIP con PDF](https://people.cs.umass.edu/~miyyer/cs685/data/hw2.zip) pide contar, para cada carácter, cuántas veces apareció antes, con un tope de dos. Sobre «CASA», el alumnado puede anotar 0, 0, 0, 1. Ahora cambia la primera A por O. La evidencia útil para la última A desaparece aunque su vecino inmediato siga siendo S. Es una clasificación sobre una entrada conocida. Para pasar a generación, tapar la última letra y preguntar qué continuaciones admite el prefijo. El nuevo problema requiere predecir un símbolo a partir de lo ya visto. Hacer explícita la diferencia entre contar, anticipar y comprobar una respuesta.
- **U4 → U5.** En el [caso ilustrativo de compras](../../labs/08/u04/README.md), operar A cuesta 40.000 CLP mensuales más 0,20 CLP por documento. La API B cuesta 0,60 CLP por documento. El cruce está en 100.000 documentos. Con 120.000, A cuesta 64.000 CLP y B cuesta 72.000 CLP. Con 80.000, B sería 8.000 CLP más barata, pero en A2 devuelve un monto pendiente y vulnera la abstención exigida. Pedir qué cambio de control permitiría reconsiderarla y cuánto costaría. Usar en U5 mediciones de los mismos candidatos o declarar el alcance de una simulación de sensibilidad.

#### Qué cambia respecto de los hallazgos del 21 de diciembre

Propongo retirar de U1 la asignación preliminar de 65 minutos para un taller de prompts. Los cinco resultados oficiales de U1 piden explicar y medir comportamiento. El contraste entre tres vías de adaptación pertenece a U3. Se mantienen las prácticas breves desde el primer bloque y los 240 minutos lectivos previstos por jornada.

La [secuencia histórica de U1](../synthesis/teach-08-u01.md) se justifica cuando cada antecedente resuelve una pregunta. Márkov (1913) estudia dependencia entre categorías de letras. Shannon (1948 y 1951) permite distinguir generar secuencias y anticipar símbolos. El estado recurrente y la memoria de largo y corto plazo (LSTM, 1997) abren la pregunta por la información que se conserva. El [modelo de codificador y decodificador de Cho et al., 2014](https://aclanthology.org/D14-1179/) resume la entrada en un vector fijo. [Bahdanau et al., prepublicación de 2014](https://arxiv.org/abs/1409.0473) construyen un contexto que cambia en cada paso usando información ya disponible. [Vaswani et al., 2017](../sources/vaswani2017attention.md) muestran una arquitectura basada en atención. Cerrar con una máscara causal sobre la orden de compra y pedir que justifiquen qué posiciones pueden influir en la siguiente predicción.

La apertura propuesta sustituye ocho minutos del tramo inicial del [guion vigente](../../labs/hours/guiones/08-genai-llms-u01.md). El docente muestra el documento y la decisión que habrá que defender, recupera un prerrequisito, recorre las siete entregas y presenta la evaluación. Las derivaciones históricas que excedan ese presupuesto quedan como lectura autónoma. Se mantiene la pregunta que las motiva en clase.

### Matriz de los 36 resultados

[U1](#u1-arquitectura-y-comportamiento) · [U2](#u2-postentrenamiento) · [U3](#u3-adaptación) · [U4](#u4-aprovisionamiento) · [U5](#u5-inferencia) · [U6](#u6-evaluación) · [U7](#u7-multimodalidad-y-riesgos)

[Descargar la matriz por resultado, con el texto oficial y los minutos por bloque](../../references/referents/curso-08-resultados-aprendizaje.csv). Los códigos R siguen el orden de los resultados en cada unidad del programa. Cada C enlaza a la fuente pertinente de la [tabla de referentes](#comparación-de-los-12-cursos). Los códigos OE designan sus 11 objetivos específicos, en orden. Agruparlos por resultado es una propuesta de trazabilidad docente. En U7, la generación de imagen se justifica directamente por el resultado de unidad R2. Su relación con la defensa técnica de OE11 es de aplicación.

**Cómo leer los tiempos.** Los minutos son una propuesta para ensayar, sin duplicar actividades que sirven a dos resultados. Los bloques B1, B2, B3 y B4 tienen 60 minutos cada uno. Cada celda indica el bloque y los minutos asignados. Las filas se ordenan por resultado oficial y la ejecución sigue el orden de los bloques. Las pausas de 18:00 a 18:15 y de 20:15 a 20:30 van aparte. La [planificación](../../programs/08_GenAI_y_LLMs_planificacion.md) y el [mapa de U2 a U7](../synthesis/mapa-08-u02-u07.md) permiten verificar el punto de partida. Las comparaciones parciales delimitan lo que aporta el curso externo.

#### U1 Arquitectura y comportamiento

**¿Por qué un modelo que completa bien una frase puede copiar el monto equivocado?** 7 de junio de 2027 · [Laboratorio U1](../../labs/08/u01/README.md) · 11 h autónomas.

**Punto de partida.** Probabilidad condicional, lectura de JSON y diagnóstico de Python.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Generación autorregresiva y atención | El guion dedica 20 min a letras y al caso, y 60 a antecedentes y atención. | [C05](https://llm-class.github.io/schedule.html) pasa de recurrencia a atención. [C10](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) cuenta ocurrencias previas. | B1 · 60 + B2 · 20 | Abrir con 8 min de propósito, evaluación y entrega final. Usar 12 min para Márkov y la orden. En los 60 siguientes, trazar una máscara y justificar una continuación. | Recuperar la orientación hoy remitida a lectura previa. Preservar 5 min para Márkov. Distinguir tres tareas al pasar de la letra al documento. Clasificar la letra, elegir el siguiente token y verificar el monto. |
| **R2** · Tokenización, español y números | Dos tokenizadores, copia con recorte y tarifa didáctica. | [C06](https://rycolab.io/classes/llm-s24/) ejercita segmentación. [C01](https://cs336.stanford.edu/spring2025/) implementa el tokenizador. | B2 · 20 | Anotar piezas, dígitos y costo del mismo folio bajo dos tokenizadores. Repetir la copia sin recorte. | Mantener el par español e inglés y separar pérdida por recorte de error de copia. Una pareja de frases no mide desempeño lingüístico general. |
| **R3** · Posición dentro del contexto | P01 con evidencia al inicio, medio y final. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf#page=21) varía posición y longitud en la clase 12. | B2 · 20 | Fijar longitud y pregunta, mover solo la aprobación y registrar valor y cita en las tres posiciones. | Distinguir texto ausente de texto presente que el modelo no utiliza. Identificar cuándo se usó un lector simulado. |
| **R4** · Decodificación y reproducibilidad | Temperatura, muestreo por núcleo y JSON. | [C06](https://rycolab.io/classes/llm-s24/) separa ejercicios de generación y decodificación. | B3 · 40 | Variar un parámetro y contar en tres intentos las salidas distintas, los JSON válidos y los montos exactos. | Exigir una elección justificada. Tres respuestas idénticas pueden repetir el mismo subtotal. |
| **R5** · Escalamiento y elección de tamaño | Curva, restricción de cómputo y laboratorio integrador. | [C01](https://cs336.stanford.edu/spring2025/) ajusta una ley de escala en su tarea 3. | B3 · 20 + B4 · 60 | Destinar 35 min a interpretar dos puntos de una curva bajo presupuesto y 45 a integrar los cinco resultados en pilotos. | Conservar el cierre. Pedir qué prueba faltaría para recomendar el modelo mayor. La pérdida de entrenamiento no garantiza extracción fiel. |

**Evidencia de salida.** Guardar la línea base de OC-2041 y los pilotos. En U2 se formularán hipótesis sobre el origen de un error.

#### U2 Postentrenamiento

**¿Qué pudo cambiar entre un modelo base y uno que sigue instrucciones?** 14 de junio de 2027 · [Laboratorio U2](../../labs/08/u02/README.md) · 13 h autónomas.

**Punto de partida.** Pilotos, pérdida de predicción y una pareja de versiones comparables.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Etapas y función de cada una | Pérdida del siguiente token, ajuste supervisado, preferencias y razonamiento. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) organiza las etapas en clases 6–8. [C01](https://cs336.stanford.edu/spring2025/) ejercita el ajuste supervisado y el aprendizaje por refuerzo en la tarea 5. | B1 · 35 + B4 · 20 | Diagramar entrada, objetivo y conducta esperable por etapa. Contrastar dos presupuestos de razonamiento. | Separar cómputo de inferencia y aprendizaje de pesos. Evitar atribuir una diferencia de latencia a la alineación. |
| **R2** · Atribuir una conducta | Misma familia, plantillas registradas y taller de atribución. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) separa ajuste y preferencias. Sin prueba causal equivalente identificada. | B2 · 40 + B4 · 40 | Comparar dos versiones, anotar una hipótesis rival y definir qué observación la refutaría. Reservar los últimos 20 min para el protocolo piloto. | Si cambian plantilla y pesos, registrar incertidumbre. La diferencia observada por sí sola identifica una asociación. |
| **R3** · Capacidad y alineación | Etiquetado de pares por longitud, exactitud y complacencia. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php) HW6 y [C10](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) semana 6, preferencias y DPO. | B3 · 60 | Votar primero por respuesta preferida y luego por monto correcto. Identificar un desacuerdo y su consecuencia para el entrenamiento. | Evitar equiparar preferencia con veracidad. Mantener una medida de capacidad junto al seguimiento de la instrucción. |
| **R4** · Datos sintéticos, destilación y licencia | El segundo bloque agrupa estos temas con el ajuste supervisado. | [C01](https://cs336.stanford.edu/spring2025/) enseña filtrado. Sin ejercicio comparable de licencia de destilación verificado. | B2 · 20 | Leer una condición de uso y decidir si autoriza entrenar un alumno con salidas del modelo docente. Adjuntar el pasaje o declarar la duda. | Hacer visible la decisión de uso antes de generar datos. El origen sintético por sí solo no concede permisos. |
| **R5** · Contaminación de las pruebas | Duplicados, cambios de formato y plantillas compartidas en P01–P03. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf#page=32) clase 12, p. 32. [C01](https://cs336.stanford.edu/spring2025/) tarea 4 de deduplicación. | B1 · 25 | Clasificar tres pares, declarar qué se excluiría y explicar por qué cambiaría el resultado publicado. | Registrar la separación por familia antes de entrenar. Diferenciar un duplicado de una plantilla parecida. |

**Evidencia de salida.** Fijar una primera regla de aceptación. Antes de U3, separar datos de ajuste, desarrollo y prueba por familias documentales.

#### U3 Adaptación

**¿Hace falta cambiar la instrucción, aportar evidencia o entrenar pesos?** 5 de julio de 2027 · [Laboratorio U3](../../labs/08/u03/README.md) · 15 h autónomas.

**Punto de partida.** Datos de ajuste revisados y separados, modelo base y cuaderno probado.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Elegir entre tres vías | Prueba sobre formato, evidencia faltante y conducta repetida. | [C06](https://rycolab.io/classes/llm-s24/) enseña las tres vías en tutorías 8–10. | B1 · 40 + B2 · 20 | Completar un árbol con vigencia, datos, trazabilidad, control y costo. Aplicarlo a tres errores. | Exigir que el equipo indique qué cambia en cada vía y por qué resolvería el fallo observado. |
| **R2** · Descartar el ajuste fino | Política documental que cambia mensualmente. | [C04](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) admite rutas alternativas. Sin consigna equivalente de descarte. | B2 · 25 | Rechazar o defender el ajuste ante una norma que cambia cada mes. Indicar qué fuente se debe recuperar. | Puntuar una negativa bien fundada. Memorizar la versión de hoy dificulta actualizar y citar la de mañana. |
| **R3** · Preparar datos de ajuste | El ejemplo usa 24 documentos y plantillas separadas. | [C05](https://llm-class.github.io/homeworks.html) HW2 practica adaptación. [C01](https://cs336.stanford.edu/spring2025/) enseña filtrado de corpus en U2, una analogía parcial. | B3 · 20 | Auditar dos ejemplos y una exclusión. Justificar formato, cantidad, cobertura y ausencia de cruce con evaluación. | Pedir una justificación del volumen propio. Los 24 ejemplos permiten ensayar el procedimiento. |
| **R4** · Implementar y medir LoRA | Actualización de bajo rango, comprobación del entorno y entrenamiento. | [C03](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) presenta LoRA y QLoRA. [C05](https://llm-class.github.io/homeworks.html) HW2 trabaja adaptación eficiente. | B3 · 40 + B4 · 45 | Registrar versión base, adaptador, memoria máxima, tiempo y calidad con las mismas entradas y decodificación. | Distinguir iniciar la corrida de terminarla. Si excede el bloque, cerrar la medición en las horas autónomas del taller. |
| **R5** · Detectar regresiones generales | El laboratorio ya incluye dos controles generales. | [C05](https://llm-class.github.io/homeworks.html) practica ajuste, sin evidencia de estos controles específicos. | B4 · 15 | Comparar aritmética y cambio de mayúsculas antes y después. Si aparece deterioro, proponer una mitigación y una nueva prueba. | Mantener los controles como alarma temprana. Dos ejemplos no estiman la pérdida general de capacidad. |
| **R6** · Combinar vías | Escenarios y justificación escrita de la alternativa descartada. | [C06](https://rycolab.io/classes/llm-s24/) trata recuperación y ajuste en sesiones distintas. | B1 · 20 + B2 · 15 | Diseñar una solución con fuente actualizable y formato estable. Retirar un componente y predecir qué error debería reaparecer. | Explicitar el caso híbrido antes del taller. Esto evita una falsa elección excluyente entre recuperación y ajuste. |

**Evidencia de salida.** Taller 1. Entregar el adaptador, los controles y una alternativa descartada. U4 examina si el candidato se puede operar.

#### U4 Aprovisionamiento

**¿Cuándo puede la organización operar el modelo elegido y cuándo conviene contratar una API?** 12 de julio de 2027 · [Laboratorio U4](../../labs/08/u04/README.md) · 12 h autónomas.

**Punto de partida.** Dos candidatos, volumen, restricciones del dato y umbral de calidad.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Grados de apertura y licencia | Dos fichas, pesos, código, datos y licencia. | [C08](https://rdi.berkeley.edu/llm-agents/assets/percyliang.pdf) distingue tres niveles de acceso. [C09](https://stanford-cs324.github.io/winter2022/lectures/introduction/) contrapone BERT y GPT-3 en 2022. | B1 · 60 | Citar cláusula, versión y fecha para uso comercial, modificación y redistribución. Marcar lo no resuelto. | Preservar el bloque. Descargar pesos no acredita todas las libertades de uso. |
| **R2** · Comparar aprovisionamiento | Matriz de calidad, latencia, control, costo y datos. | [C09](https://stanford-cs324.github.io/winter2022/lectures/introduction/) trabaja el acceso. La decisión contractual chilena es una extensión local. | B2 · 60 | Aplicar primero criterios de admisibilidad. Documentar retención, jurisdicción, estabilidad de versión y quién opera el servicio. | Impedir que una ventaja de precio compense una condición obligatoria incumplida. Elevar dudas jurídicas al responsable correspondiente. |
| **R3** · Punto de cruce y sensibilidad | Costos fijos y marginales, tres escenarios y caso sin cruce viable. | Sin equivalente directo verificado. [C09](https://stanford-cs324.github.io/winter2022/lectures/environment/) relaciona operación con volumen, en otro contexto. | B3 · 60 | Resolver el caso de 120.000 órdenes, variar precio y utilización y localizar un escenario donde cambia el ganador financiero. | Conservar el cálculo incluso con un candidato inadmisible. Distinguir la simulación financiera de la recomendación operativa. |
| **R4** · Dependencia y mitigación | Simulación de cambio de versión y prueba de equivalencia. | [C08](https://rdi.berkeley.edu/llm-agents/assets/percyliang.pdf) permite discutir acceso. Sin prueba equivalente de migración identificada. | B4 · 60 | Entregar un plan de salida con interfaz común, candidato alternativo, conjunto de regresión, umbral y responsable. | Pedir una prueba ejecutable de sustitución. Nombrar otro proveedor deja la continuidad sin verificar. |

**Evidencia de salida.** Entregar recomendación provisional y condición de cambio. En U5 se revisan los supuestos a la luz de las mediciones disponibles.

#### U5 Inferencia

**¿Qué cambia al reemplazar los supuestos por mediciones de la aplicación?** 19 de julio de 2027 · [Laboratorio U5](../../labs/08/u05/README.md) · 14 h autónomas.

**Punto de partida.** Mismos documentos, hardware identificado, tarifas fechadas y criterio de aceptación.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Componentes de la latencia | Prellenado, primer token y tiempo por token. El cliente registra eventos. | [C03](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) trata servicio y memoria. [C01](https://cs336.stanford.edu/spring2025/) estudia inferencia. | B1 · 60 | Medir entradas cortas y largas. Elegir el indicador apropiado para chat y procesamiento por lotes. | Un evento puede agrupar tokens. Si el servidor carece de tiempos por token, reportar latencia al primer evento y duración observada. |
| **R2** · Costo por operación y volumen | Entrada, salida, reintentos y costo por respuesta aceptable. | [C09](https://stanford-cs324.github.io/winter2022/lectures/environment/) modela consumo por consultas. La tarificación separada es local. | B2 · 60 | Calcular costos por intento, por documento aceptado y por mes, declarando tarifas, unidades y reintentos. | Volver a la recomendación de U4. Usar el mismo denominador en ambos candidatos y declarar datos faltantes. |
| **R3** · Cuantización con medida propia | Dos precisiones de la misma familia y mediciones de memoria, tiempo y calidad. | [C05](https://llm-class.github.io/homeworks.html) HW3 comprime pesos. [C03](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) estudia GPTQ. | B3 · 45 | Fijar revisión y hardware, cambiar solo la precisión y registrar tres métricas y repeticiones. | Exigir corrida propia. La simulación permite depurar el protocolo, pero no acredita este resultado. |
| **R4** · Justificar tamaño | Discusión del tamaño junto a cuantización y lotes. | [C01](https://cs336.stanford.edu/spring2025/) trabaja escala en U1 y [C03](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) eficiencia en U5. Cobertura parcial. | B3 · 15 | Leer dos mediciones de tamaños diferentes a igual precisión y elegir el menor que cumpla los umbrales, o descartar ambos. | Separar cambio de tamaño y de precisión. Preparar la segunda medición antes de la sesión si el equipo tarda en cargar. |
| **R5** · Contexto extenso o recuperación | Documento completo y fragmentos recuperados sobre los mismos casos. | [C03](https://llmsystem.github.io/llmsystem2024spring/docs/Syllabus/) trata contexto largo y recuperación en semanas sucesivas. | B4 · 60 | Comparar respaldo, costo y latencia. Revisar el ejemplo donde el fragmento omite el total vigente. | Etiquetar pérdida en recuperación y error de generación por separado. Llevar ambos tipos de falla al diseño de U6. |

**Evidencia de salida.** Taller 2. Entregar calidad, latencia, costo, memoria y decisión provisional. U6 contrasta la decisión en casos reservados.

#### U6 Evaluación

**¿La ventaja observada se mantiene al cambiar de documento, formato o evaluador?** 26 de julio de 2027 · [Laboratorio U6](../../labs/08/u06/README.md) · 15 h autónomas.

**Punto de partida.** Protocolo piloto de U2, predicciones comparables y conjunto reservado sin abrir.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Límites de las tablas públicas | Contaminación, saturación y distancia del dominio. | [C09](https://stanford-cs324.github.io/winter2022/) evalúa antes de entrenar. [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) analiza límites de los benchmarks. | B1 · 60 | Contrastar una puntuación agregada con dos fallos críticos del proyecto y explicar qué casos faltan. | Conservar el contraste. Una mejor media pública puede ocultar un aumento de montos inventados. |
| **R2** · Muestra de dominio | Cobertura, tamaño, variabilidad y umbral de aceptación. | [C07](https://llm-course.github.io/) exige protocolo y resultados. [C04](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) permite evaluar una tarea elegida. | B2 · 20 | Justificar familias, casos difíciles y tamaño en función de la diferencia de interés. Revisar la separación de la prueba. | Iniciar el diseño en U2. Los seis ejemplos principales del laboratorio solo permiten una lectura descriptiva. |
| **R3** · Modelo juez y sesgos | Inversión del orden, longitud y comparación con personas. | [C02](https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring-course-data/0510/0510_evaluation.pdf) clase 12, p. 14. [C10](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) semana 8 sobre evaluación. | B3 · 60 | Invertir los candidatos A y B y restaurar sus identidades al puntuar. Comparar con humanos y declarar cuándo derivar la decisión. | Usar coincidencia exacta para campos objetivos. Pedir al juez un juicio delimitado, por ejemplo si una cita justifica la elección del total. |
| **R4** · Concordancia humana | Etiquetado independiente, discusión y cierre de rúbrica. | [C07](https://llm-course.github.io/) pide análisis cualitativo. Sin práctica equivalente de concordancia verificada. | B2 · 40 | Calcular acuerdo observado y kappa cuando esté definido antes de conciliar. Registrar un desacuerdo y la regla que lo resuelve. | Separar concordancia y exactitud. Conservar las etiquetas individuales y congelar la regla antes de abrir la prueba. |
| **R5** · Fidelidad y alucinación | Comparación pareada de valores. U5 conserva los fragmentos de respaldo. | [C05](https://llm-class.github.io/schedule.html) semana 10 aborda alucinaciones y recuperación. [C10](https://people.cs.umass.edu/~miyyer/cs685/schedule.html) incluye lectura sobre precisión factual. | B4 · 25 | Cotejar cada campo con la cita y el documento. Marcar valor sin apoyo, fuente equivocada, omisión en recuperación o abstención justificada. | Conservar las citas en un registro enlazado al identificador. El evaluador de tres campos no verifica por sí mismo que se haya usado la fuente correcta. |
| **R6** · Sensibilidad al formato | Variante de formato y control que modifica el monto. | [C04](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) trata calibración. Sin ejercicio idéntico verificado. | B4 · 35 | Reformatear sin alterar hechos y luego cambiar un monto. Comprobar estabilidad en el primer par y respuesta al cambio en el segundo. | Mantener ambos controles fuera de la tasa principal. Una salida constante puede ser estable y errónea. |

**Evidencia de salida.** Taller 3. Entregar rúbrica, resultados pareados y análisis. U7 exige defender qué evidencia podría invalidar la selección.

#### U7 Multimodalidad y riesgos

**¿Qué cambia al añadir imágenes y qué evidencia permite defender la decisión?** 2 de agosto de 2027 · [Laboratorio U7](../../labs/08/u07/README.md) · 12 h autónomas.

**Punto de partida.** Resultados reservados, documento en dos modalidades y limitaciones conocidas.

| Resultado oficial resumido | Contenido actual | Referencia comparable | Minutos | Actividad verificable | Brecha o riesgo y decisión propuesta |
| --- | --- | --- | --- | --- | --- |
| **R1** · Integración multimodal | Comparación entre transcripción e imagen de una orden. | [C07](https://llm-course.github.io/) clase 7 y [C08](https://rdi.berkeley.edu/llm-agents/f24) asistente multimodal. | B1 · 60 | Explicar cómo se incorporan representaciones visuales al modelo. Comparar ambas entradas y aislar lectura, estructura y extracción. | Mantener modelo e instrucciones cuando sea posible. Registrar toda diferencia adicional y su efecto en la atribución. |
| **R2** · Difusión, control, costo y licencia | Misma semilla y texto con dos números de pasos. | [C11](https://diffusion.csail.mit.edu/2025/index.html) laboratorio 3 y [C12](https://generative-models.kaist.ac.kr/creativegen/) CreativeGen. | B2 · 60 | Explicar el proceso de eliminación de ruido, cambiar solo los pasos y reportar legibilidad, costo, tiempo y procedencia. | Acotar la transferencia de MIT y KAIST a una comparación controlada. Usar otro ejemplo para interpretar documentos y distinguir ambas tareas. |
| **R3** · Memorización y exposición | Discusión de riesgos de datos sensibles y ajuste. | [C06](https://rycolab.io/classes/llm-s24/) aborda memorización y privacidad. [C09](https://stanford-cs324.github.io/winter2022/calendar/) seguridad de datos. | B3 · 20 | Clasificar un incidente sintético según exposición en entrenamiento, recuperación o entrada. Exigir evidencia que distinga las hipótesis. | Evitar atribuir toda repetición a memorización. Pedir una medida preventiva y una limitación de la prueba. |
| **R4** · Riesgo del modelo y del sistema | Mapa de riesgos, abstención y revisión por personas. | [C08](https://rdi.berkeley.edu/llm-agents/f24) cubre sistemas compuestos y privacidad. | B3 · 25 | Separar una cifra inventada, un recorte de OCR y un pago ejecutado sin aprobación. Asignar control, responsable y señal de alerta. | Atribuir cada riesgo al componente adecuado. Una instrucción de prudencia no sustituye la validación del sistema. |
| **R5** · Defender una selección | Ensayo en parejas, 48 min de defensas y 12 de síntesis. | [C04](https://www.cs.princeton.edu/courses/archive/fall22/cos597G/) presenta proyecto y [C07](https://llm-course.github.io/) exige evidencia cuantitativa y cualitativa. | B3 · 15 + B4 · 60 | Ensayar 15 min y defender dos candidatos, una decisión, un límite y un resultado que la cambiaría. Dejar 12 min para síntesis. | Con seis equipos caben 5 min de exposición y 3 de preguntas por grupo. Para más equipos activar la modalidad paralela o grabada propuesta en la planificación. |

**Evidencia de salida.** Informe reproducible, alternativa descartada y defensa. La propuesta conserva las ponderaciones y la duración del programa.

### Trazabilidad de los objetivos y la evaluación

| Objetivo específico del programa (redacción abreviada) | Resultados a observar en la propuesta |
| --- | --- |
| **OE1** · Explicar la arquitectura del transformer generativo y los mecanismos que determinan su comportamiento, entre ellos la atención, la generación autorregresiva, la tokenización y la ventana de contexto. | U1.R1, U1.R2, U1.R3, U1.R4 |
| **OE2** · Describir el pipeline de entrenamiento completo de un modelo de instrucción y atribuir comportamientos observados a etapas específicas de ese pipeline. | U2.R1, U2.R2, U2.R3, U2.R4, U2.R5 |
| **OE3** · Interpretar las leyes de escalamiento y su papel en la relación entre tamaño del modelo, volumen de datos y cómputo disponible. | U1.R5, U5.R4 |
| **OE4** · Seleccionar entre prompting, recuperación aumentada y ajuste fino a partir de criterios explícitos de naturaleza del conocimiento requerido, volumen de datos disponibles, costo y control. | U3.R1, U3.R2, U3.R3, U3.R6, U5.R5 |
| **OE5** · Implementar ajuste fino eficiente en parámetros y cuantización, y evaluar su efecto sobre calidad, memoria y latencia. | U3.R3, U3.R4, U3.R5, U5.R3 |
| **OE6** · Comparar modelos de pesos abiertos y de acceso cerrado en términos de costo, control, soberanía del dato y dependencia de proveedor. | U4.R1, U4.R2, U4.R3, U4.R4 |
| **OE7** · Analizar las variables técnicas que determinan el costo y la latencia de la inferencia, y estimar el costo unitario de una operación. | U4.R3, U5.R1, U5.R2, U5.R3, U5.R4, U5.R5 |
| **OE8** · Construir un conjunto de evaluación específico de un dominio y aplicarlo para decidir entre alternativas de modelo. | U6.R1, U6.R2, U6.R4, U6.R5, U6.R6 |
| **OE9** · Emplear modelos jueces reconociendo sus sesgos documentados y las condiciones bajo las cuales su resultado es confiable. | U6.R3, U6.R4 |
| **OE10** · Identificar los modos de falla característicos de los modelos generativos, entre ellos alucinación, sensibilidad al formato de entrada, memorización del conjunto de entrenamiento y degradación en contextos extensos. | U1.R3, U5.R5, U6.R5, U6.R6, U7.R3, U7.R4 |
| **OE11** · Justificar una decisión de selección y adaptación de modelo ante una audiencia técnica, con evidencia propia. | U7.R1, U7.R2, U7.R4, U7.R5 |

**Evaluación vigente.** Los talleres de U3, U5 y U6 suman 30 %, la evaluación escrita individual pesa 25 %, el proyecto grupal 40 % y la participación 5 %. El programa y la planificación dejan por confirmar con coordinación la fecha de la prueba escrita, su relación con el examen y el reparto entre talleres. No asigno nuevas ponderaciones ni inserto una prueba adicional en las 28 horas.

**Comprobación individual propuesta.** Para la evaluación escrita, entregar una orden inédita y dos salidas con costos distintos. Una transcribe el subtotal en JSON válido. La otra se abstiene porque solo recibió un fragmento. Pedir al alumno que identifique qué evidencia le falta, distinga un error de selección de uno de recuperación, diseñe una comparación controlada y explique cuándo cambiaría su recomendación. La corrección debe valorar tanto el argumento como la decisión.

**Alcance de esta revisión.** Se contrastaron contenidos y consignas públicas, el programa, la planificación y los laboratorios. Se ensayó la compatibilidad U5–U6 con datos sintéticos. Siguen pendientes el cronometraje en aula, la revisión audiovisual por segmentos y la aprobación docente de los cambios. Las diapositivas, los laboratorios y los instrumentos oficiales se mantienen sin cambios.
