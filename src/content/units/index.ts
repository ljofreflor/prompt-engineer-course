export type UnitContent = {
  courseSlug: string;
  unitId: string;
  learningOutcomes: string[];
  blocks: { title: string; minutes: number; body: string }[];
  readings: string[];
  lab?: { title: string; body: string };
};

const units09: UnitContent[] = [
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u01",
    learningOutcomes: [
      "Estructurar un prompt con rol, contexto, tarea, restricciones y formato.",
      "Seleccionar y ordenar ejemplos few-shot según evidencia.",
      "Especificar salida estructurada validable y vía de abstención.",
    ],
    blocks: [
      {
        title: "Componentes de un prompt",
        minutes: 60,
        body: "Rol, contexto, tarea, restricciones, formato y ejemplos. Errores: instrucciones contradictorias, restricciones solo negativas, sobrecarga de contexto.",
      },
      {
        title: "Aprendizaje en contexto",
        minutes: 60,
        body: "Zero/one/few-shot. Distribución y formato de ejemplos suelen importar más que la corrección puntual de las respuestas demostrativas.",
      },
      {
        title: "Salida estructurada",
        minutes: 60,
        body: "Esquemas, validación y reintentos. Abstención explícita para reducir invención cuando la entrada está fuera de alcance.",
      },
      {
        title: "Taller de especificación",
        minutes: 60,
        body: "Construir un prompt con formato estricto y casos de prueba que incluyan entradas fuera de alcance.",
      },
    ],
    readings: [
      "Schulhoff et al. (2024), The Prompt Report — schulhoff2024prompt (§§1 y 2.2)",
      "Brown et al. (2020) — brown2020fewshot (§§1–3)",
    ],
    lab: {
      title: "Lab local — especificación + validación",
      body: "Usá LM Studio (puerto 1234) u Ollama. Pedí JSON con schema fijo; validá con un script; medí tasa de parseo OK en 20 casos sintéticos.",
    },
  },
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u02",
    learningOutcomes: [
      "Medir sensibilidad a variaciones semánticamente neutras del formato.",
      "Versionar prompts y correr pruebas de regresión.",
      "Detectar degradación por cambio de versión del modelo.",
    ],
    blocks: [
      {
        title: "Sensibilidad al formato",
        minutes: 60,
        body: "Evidencia de Sclar et al.: separadores, mayúsculas y orden pueden mover el desempeño tanto como cambiar de modelo.",
      },
      {
        title: "Conjuntos de prueba y variabilidad",
        minutes: 60,
        body: "Casos difíciles, criterios automatizables, repeticiones y tamaño para detectar diferencias relevantes.",
      },
      {
        title: "Versionamiento y regresión",
        minutes: 60,
        body: "Prompt en el repo junto al código. Suites que corren al cambiar prompt o modelo.",
      },
      {
        title: "Optimización sistemática (Taller 1)",
        minutes: 60,
        body: "Evaluación 1: prompt versionado + batería de pruebas + análisis de sensibilidad.",
      },
    ],
    readings: [
      "Sclar et al. (2024) — sclar2024sensitivity",
      "Schulhoff et al. (2024) — schulhoff2024prompt",
    ],
    lab: {
      title: "Lab — prompt como artefacto",
      body: "Guardá el prompt en labs/09/u02/prompts/v1.md. Suite YAML de casos. Script que llama al endpoint local y reporta pass rate + varianza.",
    },
  },
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u03",
    learningOutcomes: [
      "Aplicar CoT, ensamblado y descomposición con criterio de costo/beneficio.",
      "Distinguir razonamiento como técnica vs explicación auditable.",
      "Diseñar verificación programática o en segundo paso.",
    ],
    blocks: [
      {
        title: "Razonamiento explícito",
        minutes: 60,
        body: "Chain-of-thought: cuándo aporta (modelo y tarea) y compromiso de latencia/costo.",
      },
      {
        title: "Ensamblado y descomposición",
        minutes: 60,
        body: "Self-consistency, subtareas encadenadas y exploración de alternativas.",
      },
      {
        title: "Fidelidad del razonamiento",
        minutes: 60,
        body: "La cadena generada no es registro fiel del proceso. No usarla sola como fundamento mostrado al usuario.",
      },
      {
        title: "Verificación",
        minutes: 60,
        body: "Segundo paso, checks programáticos y límites de la autocrítica.",
      },
    ],
    readings: [
      "Wei et al. (2022) — wei2022cot",
      "Wang et al. (2023) — wang2023selfconsistency",
      "Yao et al. (2023), Tree of Thoughts — yao2023tot (complementaria)",
    ],
    lab: {
      title: "Lab — CoT + verificación programática",
      body: "labs/09/u03/run_verify.py: el modelo propone FINAL=<n>; el script valida con eval. No alcanza con “la cadena se ve bien”.",
    },
  },
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u04",
    learningOutcomes: [
      "Describir el ciclo razón–acción–observación.",
      "Especificar tools con esquemas y manejo de errores.",
      "Definir límites de iteraciones, costo y tiempo.",
    ],
    blocks: [
      {
        title: "Anatomía de un agente",
        minutes: 60,
        body: "ReAct: planificación, memoria de trabajo y criterios de terminación.",
      },
      {
        title: "Diseño de herramientas",
        minutes: 60,
        body: "La descripción es una especificación para el modelo. Granularidad, schemas y resultados vacíos.",
      },
      {
        title: "Terminación y control",
        minutes: 60,
        body: "Límites duros. Acciones irreversibles requieren confirmación humana o control programático.",
      },
      {
        title: "Taller 2",
        minutes: 60,
        body: "Agente con ≥3 tools, manejo de errores y tope de iteraciones/costo/tiempo.",
      },
    ],
    readings: [
      "Yao et al. (2023), ReAct — yao2023react",
      "Schick et al. (2023), Toolformer — schick2023toolformer (complementaria)",
    ],
    lab: {
      title: "Lab — agente local",
      body: "Implementá un loop ReAct contra LM Studio. Tools: calculator, file_read (sandbox), web_stub. Hard caps: 8 pasos, timeout 60s.",
    },
  },
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u05",
    learningOutcomes: [
      "Justificar multiagente vs agente único.",
      "Elegir topología y estimar fiabilidad compuesta.",
      "Ubicar checkpoints y degradación.",
    ],
    blocks: [
      {
        title: "Cuándo múltiples agentes",
        minutes: 60,
        body: "Costo, latencia y sobre-ingeniería. A menudo un agente bien diseñado gana.",
      },
      {
        title: "Topologías",
        minutes: 60,
        body: "Supervisor, cadena, pares, revisión cruzada: modo de falla de cada una.",
      },
      {
        title: "Propagación de errores",
        minutes: 60,
        body: "Fiabilidad compuesta ≈ producto de fiabilidades. Checkpoints y reintentos acotados.",
      },
      {
        title: "Taller de topología",
        minutes: 60,
        body: "Diseño de topología del proyecto final con cálculo de fiabilidad esperada.",
      },
    ],
    readings: [
      "Kapoor et al. (2024) — kapoor2024agents",
      "Wu et al. (2023), AutoGen — wu2023autogen (complementaria)",
    ],
  },
  {
    courseSlug: "09-prompt-engineering",
    unitId: "u06",
    learningOutcomes: [
      "Evaluar trayectorias (completitud, costo, pasos, tool errors).",
      "Explicar por qué el modelo no distingue instrucción de contenido.",
      "Proponer controles arquitectónicos fuera del prompt.",
    ],
    blocks: [
      {
        title: "Evaluación de trayectorias",
        minutes: 60,
        body: "Resultado ≠ trayectoria. Criticar success rate sin costo.",
      },
      {
        title: "Evaluación práctica",
        minutes: 60,
        body: "Set de tareas, repeticiones, jueces LLM y validez externa de AgentBench et al.",
      },
      {
        title: "Manipulación de instrucciones",
        minutes: 60,
        body: "Inyección directa e indirecta. Superficies en agentes que leen web/correo/docs.",
      },
      {
        title: "Límites del control y cierre",
        minutes: 60,
        body: "Defensas por prompt no bastan. Privilegio mínimo, validación programática, confirmación humana.",
      },
    ],
    readings: [
      "Greshake et al. (2023) — greshake2023injection",
      "Kapoor et al. (2024) — kapoor2024agents",
      "Zheng et al. (2023) — zheng2023judge",
    ],
  },
];

const units08: UnitContent[] = [
  {
    courseSlug: "08-genai-llms",
    unitId: "u01",
    learningOutcomes: [
      "Explicar la generación autorregresiva y atribuir un comportamiento al prefijo y la atención causal.",
      "Medir cómo la tokenización afecta el costo, el procesamiento del español y el conteo de cifras.",
      "Comprobar cómo cambia el uso de la evidencia según su posición y proponer una entrada mejor.",
      "Justificar temperatura, top-p o elección voraz y explicar los límites de la reproducibilidad.",
      "Interpretar las leyes de escalamiento para elegir entre modelos de distinto tamaño.",
    ],
    blocks: [
      {
        title: "17:00–18:00 · ¿Qué pista perdió el lector?",
        minutes: 60,
        body: "Presenta el problema, vota sobre OC-2041 y cambia la cifra conservando el final de la orden (28 min). Compara un resumen fijo con atención y predice el efecto de la máscara (32 min). La tabla completa, el gradiente y las compuertas quedan en la prelectura. Pausa de 18:00 a 18:15.",
      },
      {
        title: "18:15–19:15 · ¿La pista quedó fuera o pasó inadvertida?",
        minutes: 60,
        body: "Termina el cálculo de Attention Is All You Need a mano y en Python (20 min). En pareja, mide costo y copia con y sin recorte (A, 15 min). Con la orden completa, mueve la aprobación y justifica dónde la pondrías (B, 25 min).",
      },
      {
        title: "19:15–20:15 · ¿Por qué se repite el error?",
        minutes: 60,
        body: "Busca la primera pieza que separa el borrador del monto aprobado. En pareja, compara tres reglas de muestreo y audita la respuesta (C, 40 min). Si quisieras entrenar un modelo mejor, ¿aumentarías tamaño o datos? Contrasta dos planes con la curva de pérdida (20 min). Pausa de 20:15 a 20:30.",
      },
      {
        title: "20:30–21:30 · ¿Qué evidencia basta para usar una cifra?",
        minutes: 60,
        body: "Elige qué tamaño de modelo medir primero (15 min). Regresa a tu predicción inicial y registra tres intentos por piloto en equipo (20 min). Pon a prueba una causa del error con otro equipo (15 min). Resuelve una orden nueva sin ayuda (10 min).",
      },
    ],
    readings: [
      "Vaswani et al. (2017), figura 1, ecuación 1, §3.5 y tabla 1 — vaswani2017attention",
      "Jurafsky y Martin, borrador de agosto de 2026, capítulos 2 y 7 — jurafskymartin2026slp",
      "Liu et al. (2024), figura 1 y §2 — liu2024lostmiddle",
      "Kaplan et al. (2020), figura 1 y §2 — kaplan2020scaling",
      "Hoffmann et al. (2022), figura 3, tabla 2 y apéndice D.2 — hoffmann2022chinchilla",
    ],
    lab: {
      title: "Laboratorio · De la letra a la línea base",
      body: "En labs/08/u01 encontrarás la prelectura, la hoja de trabajo y el cuaderno clase1.ipynb. Descomprime la descarga y sigue LEEME.txt. Con Python 3.10 o posterior puedes trabajar sin red. Conserva el CSV y el JSON de la simulación para la unidad 2. LM Studio es opcional.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u02",
    learningOutcomes: [
      "Describir etapas del pipeline de un modelo de instrucción.",
      "Atribuir comportamientos a pretrain / SFT / alineación.",
      "Reconocer impuesto de alineación y sesgo de longitud.",
    ],
    blocks: [
      {
        title: "Pre-entrenamiento",
        minutes: 60,
        body: "Objetivo auto-supervisado, filtrado de corpus, contaminación de benchmarks.",
      },
      {
        title: "Ajuste por instrucciones",
        minutes: 60,
        body: "De continuación a seguimiento de instrucciones; datos sintéticos y destilación.",
      },
      {
        title: "Alineación por preferencias",
        minutes: 60,
        body: "RLHF vs DPO; constitutional AI; costos de alineación.",
      },
      {
        title: "Razonamiento y taller de atribución",
        minutes: 60,
        body: "Modelos de razonamiento extendido; taller: atribuir comportamientos a etapas.",
      },
    ],
    readings: [
      "Ouyang et al. (2022) — ouyang2022instruct",
      "Brown et al. (2020) §§1–3 — brown2020fewshot",
      "Rafailov et al. (2023) DPO — rafailov2023dpo",
      "Bai et al. (2022), Fig. 1 — bai2022constitutional",
    ],
    lab: {
      title: "Taller de atribución",
      body: "Compara base y ajuste en la misma familia. Separa sintaxis de monto, cambia el orden de las filas y registra permisos de uso y una tarea de control en labs/08/u02/README.md.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u03",
    learningOutcomes: [
      "Elegir entre prompting, RAG y fine-tuning con criterios explícitos.",
      "Preparar datos LoRA y detectar olvido catastrófico.",
    ],
    blocks: [
      {
        title: "Qué modifica cada vía",
        minutes: 60,
        body: "Instrucción vs recuperación vs ajuste: error de fine-tune para hechos.",
      },
      {
        title: "Árbol de decisión",
        minutes: 60,
        body: "Naturaleza de lo que falta, datos, frescura, trazabilidad, presupuesto, control.",
      },
      {
        title: "Fine-tuning eficiente",
        minutes: 60,
        body: "LoRA/QLoRA, volumen mínimo, evaluación post-ajuste.",
      },
      {
        title: "Taller (Eval 1)",
        minutes: 60,
        body: "Ajustar modelo abierto moderado vs misma tarea por instrucción.",
      },
    ],
    readings: [
      "Hu et al. (2022) LoRA — hu2022lora",
      "Lewis et al. (2020) RAG — lewis2020rag",
      "Dettmers et al. (2023) QLoRA — dettmers2023qlora",
      "Gao et al. (2024), §§1–3 — gao2024ragsurvey",
    ],
    lab: {
      title: "Taller 1 · Adaptación con LoRA",
      body: "make lab-08-u03 ensaya con ejemplos resueltos. Para el taller, entrena y compara la base y su adaptador en órdenes nuevas con la misma consigna, según labs/08/u03/README.md.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u04",
    learningOutcomes: [
      "Distinguir grados de apertura y licencias.",
      "Calcular punto de cruce de costo abierto vs cerrado.",
    ],
    blocks: [
      {
        title: "Qué significa abierto",
        minutes: 60,
        body: "Pesos, licencias y restricciones comerciales en Chile.",
      },
      {
        title: "Dimensiones que deciden",
        minutes: 60,
        body: "Costo, latencia, especialización, soberanía, estabilidad de versiones.",
      },
      {
        title: "Ejercicio cuantitativo",
        minutes: 60,
        body: "Punto de cruce por volumen; sensibilidad a supuestos.",
      },
      {
        title: "Dependencia y mitigación",
        minutes: 60,
        body: "Abstracción de proveedor y alternativa evaluada.",
      },
    ],
    readings: ["Bommasani et al. (2021) — bommasani2021foundation"],
    lab: {
      title: "Lab — costo local vs API",
      body: "Aplica los requisitos de labs/08/u04/README.md antes de comparar precios. Usa make lab-08-u04 para estudiar el cruce hipotético. Adjunta mediciones locales y por API en casos equivalentes.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u05",
    learningOutcomes: [
      "Descomponer latencia (TTFT vs TPOT) y estimar costo unitario.",
      "Medir efecto de cuantización sobre calidad.",
    ],
    blocks: [
      {
        title: "Anatomía de la latencia",
        minutes: 60,
        body: "Prefill vs decode; qué importa según la UI.",
      },
      {
        title: "Anatomía del costo",
        minutes: 60,
        body: "Tokens in/out, caché de prefijo, proyección mensual.",
      },
      {
        title: "Optimización",
        minutes: 60,
        body: "Cuantización, batching, tamaño de modelo como variable de diseño.",
      },
      {
        title: "Contexto extenso (Eval 2)",
        minutes: 60,
        body: "Contexto largo vs RAG; medición comparativa.",
      },
    ],
    readings: [
      "Liu et al. (2024) — liu2024lostmiddle",
      "Kwon et al. (2023), Fig. 6 — kwon2023pagedattention",
      "Frantar et al. (2023) GPTQ — frantar2023gptq",
    ],
    lab: {
      title: "Taller 2 · Inferencia comparable",
      body: "make lab-08-u05 compara ejemplos de contexto completo y fragmentos seleccionados. Sigue labs/08/u05/README.md para medir con un modelo y reporta calidad, latencia y costo por respuesta aceptable.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u06",
    learningOutcomes: [
      "Construir un set de evaluación de dominio.",
      "Usar modelo juez con mitigación de sesgos.",
      "Medir concordancia humana y distinguir fidelidad, sensibilidad al formato y abstención.",
    ],
    blocks: [
      {
        title: "Evaluaciones públicas y límites",
        minutes: 60,
        body: "Contaminación, saturación, validez externa.",
      },
      {
        title: "Set propio",
        minutes: 60,
        body: "Tarea, muestreo (incl. difíciles), tamaño y potencia.",
      },
      {
        title: "Jueces y evaluación humana",
        minutes: 60,
        body: "Sesgos de longitud/posición/estilo; concordancia.",
      },
      {
        title: "Propiedades específicas (Eval 3)",
        minutes: 60,
        body: "Fidelidad a fuente, alucinación, sensibilidad al formato.",
      },
    ],
    readings: [
      "Liang et al. (2023), §§1–3 — liang2023helm",
      "Zheng et al. (2023), §§3.3–3.4 — zheng2023judge",
      "Ji et al. (2023), §2 — ji2023hallucination",
      "Lopez-Paz (2026), §6 · prepublicación — lopezpaz2026likelihood",
    ],
    lab: {
      title: "Taller 3 · Evaluación de dominio",
      body: "make lab-08-u06 guarda el informe del ejemplo. make lab-08-transferencia compara las entradas de U5. Usa labs/08/u06/README.md para contrastar dos modelos con casos propios, citas y anotaciones independientes.",
    },
  },
  {
    courseSlug: "08-genai-llms",
    unitId: "u07",
    learningOutcomes: [
      "Evaluar aplicabilidad multimodal y riesgo de memorización.",
      "Distinguir riesgos del modelo vs del sistema.",
      "Explicar el mecanismo de difusión y defender una selección de modelo con resultados reproducibles.",
    ],
    blocks: [
      {
        title: "Modelos multimodales",
        minutes: 60,
        body: "Espacio común; extracción desde documentos.",
      },
      {
        title: "Generación de imagen",
        minutes: 60,
        body: "Difusión, control, costo y procedencia de datos.",
      },
      {
        title: "Riesgos del modelo",
        minutes: 60,
        body: "Extracción de datos de entrenamiento; límites de la instrucción como control.",
      },
      {
        title: "Proyectos y cierre",
        minutes: 60,
        body: "Presentaciones; articulación hacia Prompt Engineering y Diseño de Sistemas.",
      },
    ],
    readings: [
      "Carlini et al. (2021) — carlini2021extracting",
      "Bommasani et al. (2021) — bommasani2021foundation",
      "Ho et al. (2020), §§2–3 — ho2020ddpm",
    ],
    lab: {
      title: "Práctica multimodal y defensa",
      body: "Compara los canales de OC-027 y varía solo los pasos de difusión con labs/08/u07/README.md. Prepara la defensa con labs/08/proyecto.md. Se reservan 48 minutos para los equipos y 12 para la síntesis.",
    },
  },
];

const units10: UnitContent[] = [
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u01",
    learningOutcomes: [
      "Identificar la decisión organizacional y su línea base medible.",
      "Distinguir predicción, decisión y acción en la cadena de valor.",
      "Establecer presupuestos de latencia, costo, disponibilidad y error.",
      "Argumentar cuándo un problema no justifica aprendizaje automático.",
      "Redactar una especificación evaluable por un tercero.",
    ],
    blocks: [
      {
        title: "La decisión y su línea base",
        minutes: 60,
        body: "Identificación de la decisión objetivo, actor decisor y proceso actual. Costo del error. Cuándo no hace falta ML.",
      },
      {
        title: "Predicción, decisión y acción",
        minutes: 60,
        body: "Cadena predicción–decisión–acción–resultado. Capacidad de ejecución y ventana temporal. Criterios de aceptación.",
      },
      {
        title: "Requisitos no funcionales",
        minutes: 60,
        body: "Presupuestos de latencia, costo unitario, disponibilidad, volumen y trazabilidad como restricciones de arquitectura.",
      },
      {
        title: "Taller de especificación",
        minutes: 60,
        body: "Ficha de especificación del caso propio. Crítica cruzada. Producto: sección 1 del documento de diseño.",
      },
    ],
    readings: [
      "Kleinberg et al. (2015) — kleinberg2015prediction",
      "Huyen (2022), caps. 1–2 — huyen2022designing",
      "Paleyes et al. (2022) — paleyes2022challenges (complementaria)",
    ],
    lab: {
      title: "Taller — ficha de especificación",
      body: "Completá la ficha (decisión, línea base, presupuestos NFR). No requiere GPU: el entregable es texto versionado en el repo del design doc.",
    },
  },
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u02",
    learningOutcomes: [
      "Seleccionar el régimen de inferencia a partir de los NFR.",
      "Diseñar topologías compuestas (cascada, ruteo, RAG como patrón).",
      "Especificar degradación elegante y circuit breakers.",
    ],
    blocks: [
      {
        title: "Regímenes de inferencia",
        minutes: 60,
        body: "Batch, online, streaming y precómputo. Derivación desde presupuestos no funcionales.",
      },
      {
        title: "Sistemas compuestos I",
        minutes: 60,
        body: "Cascadas por costo/confianza, ruteo, ensamblados y reglas duras.",
      },
      {
        title: "Recuperación y herramientas",
        minutes: 60,
        body: "RAG como patrón arquitectónico (indexación, chunking, rerank). Delimitación vs curso 09.",
      },
      {
        title: "Diseño para la falla",
        minutes: 60,
        body: "Caché, timeouts, reintentos, rate limits, circuit breakers y comportamiento por defecto.",
      },
    ],
    readings: [
      "Zaharia et al. (2024) — zaharia2024compound",
      "Lewis et al. (2020) — lewis2020rag",
      "Gao et al. (2024) — gao2024ragsurvey",
      "Huyen (2022), caps. 7–8 — huyen2022designing",
    ],
  },
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u03",
    learningOutcomes: [
      "Redactar un contrato de datos (esquema, semántica, frecuencia, completitud, estabilidad).",
      "Identificar y prevenir arquitectónicamente la desalineación entrenamiento–servicio.",
      "Detectar fuga de información temporal o estructural en el entrenamiento.",
      "Diseñar captura de etiquetas (latencia, completitud, proxy).",
      "Anticipar bucles de retroalimentación e especificar cómo medir su efecto.",
    ],
    blocks: [
      {
        title: "Contratos de datos y linaje",
        minutes: 60,
        body: "Esquema, semántica, frecuencia, completitud, estabilidad, validación de entrada y versionado.",
      },
      {
        title: "Desalineación entrenamiento-servicio",
        minutes: 60,
        body: "Features duplicadas, fugas temporales y arquitecturas que unifican el cálculo.",
      },
      {
        title: "Etiquetas, retroalimentación y bucles",
        minutes: 60,
        body: "Etiquetas tardías/proxy, sesgo inducido por el sistema y reserva no intervenida.",
      },
      {
        title: "Taller de contratos",
        minutes: 60,
        body: "Sección de datos del design doc versionada en Git; diagramas Mermaid/draw.io.",
      },
    ],
    readings: [
      "Sambasivan et al. (2021) — sambasivan2021datacascades",
      "Breck et al. (2017) — breck2017mltest",
      "Huyen (2022), caps. 3–4 — huyen2022designing",
    ],
    lab: {
      title: "Taller — contrato de datos",
      body: "Plantilla de contrato en el repo del design doc (sin datos reales). Ver /herramientas/#curso-10.",
    },
  },
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u04",
    learningOutcomes: [
      "Determinar el nivel de automatización según costo del error y supervisión real.",
      "Diseñar presentación de incertidumbre y abstención.",
      "Especificar reversión, apelación y registro.",
    ],
    blocks: [
      {
        title: "Niveles de automatización",
        minutes: 60,
        body: "Continuo de automatización; crítica del humano-en-el-loop nominal; umbrales.",
      },
      {
        title: "Comunicación de la incertidumbre",
        minutes: 60,
        body: "Calibración, intervalos, abstención y efectos sobre la decisión humana.",
      },
      {
        title: "Confianza y explicación",
        minutes: 60,
        body: "Sobreconfianza, aversión al algoritmo y fricción deliberada.",
      },
      {
        title: "Reversión y registro",
        minutes: 60,
        body: "Caminos de corrección/escalamiento y registro técnico-compliance (Actividad 2).",
      },
    ],
    readings: [
      "Parasuraman et al. (2000) — parasuraman2000automation",
      "Buçinca et al. (2021) — bucinca2021trust",
      "Amershi et al. (2019) — amershi2019se4ml",
    ],
  },
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u05",
    learningOutcomes: [
      "Especificar evaluación en tres niveles (componente, sistema, organización).",
      "Diseñar puesta en producción con reversión automática.",
      "Identificar superficie de riesgo y controles proporcionales.",
    ],
    blocks: [
      {
        title: "Tres niveles de evaluación",
        minutes: 60,
        body: "Métricas de componente/sistema/resultado y métricas de vigilancia.",
      },
      {
        title: "Evaluación en línea",
        minutes: 60,
        body: "Sombra, canaria, experimentación controlada y criterios de rollback.",
      },
      {
        title: "Evaluación de sistemas generativos",
        minutes: 60,
        body: "Sets de dominio, jueces LLM y evaluación humana estructurada.",
      },
      {
        title: "Superficie de riesgo",
        minutes: 60,
        body: "OOD, deriva, inyección indirecta y fuga por salida; controles de diseño.",
      },
    ],
    readings: [
      "Huyen (2022), caps. 6 y 9 — huyen2022designing",
      "Greshake et al. (2023) — greshake2023injection",
      "Breck et al. (2017) — breck2017mltest",
    ],
  },
  {
    courseSlug: "10-diseno-sistemas-ia",
    unitId: "u06",
    learningOutcomes: [
      "Redactar un design doc completo y revisable por un tercero.",
      "Exponer riesgos, mitigaciones y plan de evaluación.",
      "Defender decisiones de arquitectura ante revisión crítica.",
    ],
    blocks: [
      {
        title: "Estructura del design doc",
        minutes: 60,
        body: "Contexto, decisión, requisitos, arquitectura, datos, evaluación, operación y riesgos.",
      },
      {
        title: "Claims con evidencia",
        minutes: 60,
        body: "Línea base, delta esperado, experimentos y supuestos no validados.",
      },
      {
        title: "Revisión adversaria",
        minutes: 60,
        body: "Peer review: ambigüedad, Goodhart, rollback y superficie de riesgo.",
      },
      {
        title: "Defensa oral",
        minutes: 60,
        body: "Pitch de 10 minutos: problema → diseño → evidencia → riesgos (Eval final).",
      },
    ],
    readings: [
      "Huyen (2022) — huyen2022designing (caps. design / production)",
      "Amershi et al. (2019) — amershi2019se4ml",
      "Design docs internos del Magíster (plantilla del curso)",
    ],
  },
];

const units11: UnitContent[] = [
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u01",
    learningOutcomes: [
      "Explicar la brecha entre experimento y servicio reproducible.",
      "Definir artefactos versionados (código, datos, modelo, config).",
      "Montar un entorno local reproducible para un servicio mínimo.",
    ],
    blocks: [
      {
        title: "De notebook a servicio",
        minutes: 60,
        body: "Qué se pierde al pasar de exploración a producción: seeds, dependencias, datos y configuración.",
      },
      {
        title: "Artefactos y linaje",
        minutes: 60,
        body: "Versionado de código, datos, pesos y config. Identificadores de corrida y reproducibilidad.",
      },
      {
        title: "Entorno local",
        minutes: 60,
        body: "Contenedor mínimo o entorno fijado. Variables de entorno. Separación de secretos.",
      },
      {
        title: "Taller operativo",
        minutes: 60,
        body: "Empaquetar un endpoint de inferencia local (puede apuntar a LM Studio) con healthcheck y versión declarada.",
      },
    ],
    readings: [
      "Kreuzberger et al. (2023) — kreuzberger2023mlops",
      "Breck et al. (2017) — breck2017mltest",
    ],
    lab: {
      title: "Lab — healthcheck local",
      body: "Levantá un wrapper HTTP mínimo que llame a LM Studio (/v1/models + /v1/chat/completions) y exponga /health con modelo y latencia.",
    },
  },
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u02",
    learningOutcomes: [
      "Empaquetar un servicio de inferencia reproducible.",
      "Definir pipeline CI mínimo (build, test, smoke).",
      "Separar secretos de configuración por ambiente.",
    ],
    blocks: [
      {
        title: "Contenedores como artefacto",
        minutes: 60,
        body: "Imagen con deps fijadas, healthcheck y etiquetas (git sha + semver).",
      },
      {
        title: "CI y gates",
        minutes: 60,
        body: "Lint/unit, smoke /health, regresión de contrato OpenAI-compatible.",
      },
      {
        title: "Config por ambiente",
        minutes: 60,
        body: "BASE_URL por env, secretos fuera de git, rollback de imagen.",
      },
      {
        title: "Taller de smoke",
        minutes: 60,
        body: "Reusar labs/11/u01/health_wrapper.py como gate local o de CI.",
      },
    ],
    readings: [
      "Kreuzberger et al. (2023) — kreuzberger2023mlops",
      "Beyer et al. (2016), SRE — beyer2016sre (caps. release; OA sre.google)",
    ],
    lab: {
      title: "Lab — smoke CI local",
      body: "Correr health_wrapper.py; fallar si status≠ok o chat>umbral (p.ej. 5s).",
    },
  },
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u03",
    learningOutcomes: [
      "Seleccionar patrón de servicio según NFR.",
      "Configurar autoscaling y mitigar cold start.",
      "Implementar despliegue progresivo con rollback automático.",
    ],
    blocks: [
      {
        title: "Patrones de servicio",
        minutes: 60,
        body: "Batch, online, stream, edge; dimensionamiento, batching y cold start.",
      },
      {
        title: "Estrategias de despliegue",
        minutes: 60,
        body: "Sombra, canaria, azul-verde; criterios de promoción y reversión.",
      },
      {
        title: "Orquestación",
        minutes: 60,
        body: "Pipelines multi-paso, reintentos y conceptos de orquestación de contenedores.",
      },
      {
        title: "Laboratorio de serving",
        minutes: 60,
        body: "Despliegue con autoscaling + canaria; contingencia Docker + LM Studio (labs/11/u01).",
      },
    ],
    readings: [
      "Huyen (2022), caps. 7 y 9 — huyen2022designing",
      "Kreuzberger et al. (2023) — kreuzberger2023mlops",
      "Burns et al. — burns2022kubernetes (complementaria)",
    ],
    lab: {
      title: "Lab — contenedor del healthcheck",
      body: "docker build -t mia-health labs/11/u01 && docker run --rm mia-health (LM Studio en el host).",
    },
  },
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u04",
    learningOutcomes: [
      "Instrumentar observabilidad de servicio y de modelo.",
      "Aplicar pruebas de deriva con control de falsas alarmas.",
      "Definir SLOs, alertas y procedimientos de respuesta.",
    ],
    blocks: [
      {
        title: "Dos capas de observabilidad",
        minutes: 60,
        body: "Servicio vs modelo; falla silenciosa; muestreo de predicciones.",
      },
      {
        title: "Deriva",
        minutes: 60,
        body: "Tipología, pruebas, ventana/frecuencia y falsas alarmas.",
      },
      {
        title: "Etiqueta tardía o ausente",
        minutes: 60,
        body: "Proxies, muestreo manual y monitoreo por subgrupo.",
      },
      {
        title: "SLOs y runbooks",
        minutes: 60,
        body: "Presupuestos de error, alertas accionables y manual de operación (Eval 2).",
      },
    ],
    readings: [
      "Gama et al. (2014) — gama2014conceptdrift",
      "Beyer et al. (2016), caps. 4 y 6 — beyer2016sre",
    ],
  },
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u05",
    learningOutcomes: [
      "Comparar managed vs self-host con criterios NFR explícitos.",
      "Diseñar una capa de abstracción mínima sobre el proveedor.",
      "Estimar lock-in y un plan de salida.",
    ],
    blocks: [
      {
        title: "Mapa de plataformas",
        minutes: 60,
        body: "Notebooks, training, serving, observabilidad y secretos gestionados.",
      },
      {
        title: "Make vs buy",
        minutes: 60,
        body: "Costo total, residencia de datos, velocidad del equipo y control.",
      },
      {
        title: "Contratos portables",
        minutes: 60,
        body: "OpenAI-compatible / OpenAPI, imágenes versionadas y config por ambiente.",
      },
      {
        title: "Taller de justificación",
        minutes: 60,
        body: "Caso con PII: tabla managed vs local+CI vs híbrido y plan de salida 90 días.",
      },
    ],
    readings: [
      "Kreuzberger et al. (2023) — kreuzberger2023mlops",
      "Documentación de programas académicos cloud (verificar al dictado)",
    ],
  },
  {
    courseSlug: "11-aiops-cloud",
    unitId: "u06",
    learningOutcomes: [
      "Definir presupuesto de tokens/costo y alertas accionables.",
      "Montar evaluación continua de salidas generativas.",
      "Operar incidentes de calidad con degradación controlada.",
    ],
    blocks: [
      {
        title: "Economía del token",
        minutes: 60,
        body: "In/out, caché, reintentos, presupuesto diario y kill-switch.",
      },
      {
        title: "Calidad continua",
        minutes: 60,
        body: "Golden set, muestreo de tráfico, abstención y deriva de prompts.",
      },
      {
        title: "Guardrails",
        minutes: 60,
        body: "Validación de salida, límites de herramienta y human-in-the-loop.",
      },
      {
        title: "Runbook GenAI",
        minutes: 60,
        body: "Síntomas de costo/calidad, pin de prompt/modelo, canaria atrás y postmortem.",
      },
    ],
    readings: [
      "Huyen (2022) — huyen2022designing (serving / monitoreo)",
      "Kapoor et al. (2024) — kapoor2024agents",
      "Greshake et al. (2023) — greshake2023injection",
    ],
  },
];

const byKey = new Map(
  [...units09, ...units08, ...units10, ...units11].map(
    (u) => [`${u.courseSlug}/${u.unitId}`, u] as const,
  ),
);

export function getUnitContent(courseSlug: string, unitId: string) {
  return byKey.get(`${courseSlug}/${unitId}`);
}
