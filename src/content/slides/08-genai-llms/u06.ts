import type { Slide, SlideSource } from "../../../lib/slides";

const helm: SlideSource = {
  key: "liang2023helm",
  label: "Liang et al. (2023)",
  locator: "§2 y Fig. 5",
  url: "https://arxiv.org/html/2211.09110#S2",
};
const judge: SlideSource = {
  key: "zheng2023judge",
  label: "Zheng et al. (2023)",
  locator: "§§3.3–3.4 y Tabla 2",
  url: "https://arxiv.org/html/2306.05685#S3.SS3",
};
const hallucination: SlideSource = {
  key: "ji2023hallucination",
  label: "Ji et al. (2023)",
  locator: "§2",
  url: "https://arxiv.org/abs/2202.03629",
};
const invariance: SlideSource = {
  key: "lopezpaz2026likelihood",
  label: "Lopez-Paz (2026)",
  locator: "§6 · prepublicación",
  url: "https://arxiv.org/html/2611.09385v2#S6",
};

export const slides: Slide[] = [
  {
        type: "title",
        kicker: "Curso 08 · Unidad 6",
        title: "El liderazgo en una tabla no predice el monto de una orden",
        subtitle: "Evaluación de dominio, jueces y fidelidad · prelectura",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "La decisión depende de la prueba propia, no del ranking público",
        paragraphs: [
          "Un modelo puede liderar una evaluación generalista y seguir confundiendo el subtotal con el monto aprobado en una orden que no vio en entrenamiento.",
          "En esta unidad dos candidatos extraen folio, fecha y monto bajo la misma rúbrica. Deben abstenerse cuando el dato no está. Esta unidad evalúa el modelo, no despliega infra.",
        ],
      },

  {
        type: "bullets",
        kicker: "Al finalizar",
        title: "Al terminar debes decidir con un conjunto congelado y una rúbrica",
        items: [
          "Interpretar evaluaciones públicas y explicar por qué no bastan para el dominio.",
          "Construir un conjunto propio con criterios de corrección y tamaño justificado.",
          "Usar un modelo juez reconociendo sesgos y midiendo concordancia humana.",
          "Evaluar fidelidad a la fuente, alucinación y sensibilidad al formato de la entrada.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "Eval 3 pide conjunto, rúbrica y un desacuerdo explicado",
        paragraphs: [
          "Corpus: labs/08/ordenes/. El error clásico es devolver 225000 cuando el monto aprobado es 180000. OC-2043 exige abstención.",
          "El demo de labs/08/u06/demo.json incluye el mismo fallo (caso d3) y preferencias para practicar kappa y el sesgo de orden del juez.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "La etiqueta null es un acierto cuando el campo no está",
        items: [
          "Fecha en ISO, monto entero en CLP, folio literal, null si no hay evidencia.",
          "Inventar un monto ilegible o copiar el subtotal son errores distintos y se reportan aparte.",
          "El protocolo se congela antes de mirar el conjunto reservado.",
        ],
      },

  {
        type: "prose",
        kicker: "Arco",
        title: "Cuatro bloques: setup, tensión, punch y callback en cada uno",
        paragraphs: [
          "Rankings públicos → conjunto propio → jueces auditados → fidelidad y Eval 3. Un diagnóstico por bloque. Guion: labs/hours/guiones/08-genai-llms-u06.md.",
        ],
      },

  { type: "section", title: "Bloque 1", subtitle: "60 min — Evaluaciones públicas y sus límites" },

  {
      type: "bullets",
      kicker: "Setup",
      title: "Dos instruct empatan en MMLU: uno copia 225000 en OC-2041",
      items: [
        "La tabla dice empate técnico o victoria por décimas en tareas generales.",
        "Solo 180000 pasa la rúbrica del curso. El subtotal 225000 es el punch que las tablas casi nunca miden.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿Elegirías al líder del ranking sin abrir una orden en español?",
      paragraphs: [
        "Muchos equipos sí — y después pagan el reintento, el rechazo contable o la auditoría.",
        "La pregunta no es si el modelo «es inteligente». Es si el protocolo público incluye plantilla, idioma y trampa del subtotal.",
      ],
    },

  {
      type: "viz",
      kicker: "Punch",
      title: "Las evaluaciones públicas operan en capas distintas de tu tarea",
      viz: "eval-levels",
      caption: "Agregados, arenas y benchmarks generales no sustituyen la fila «orden OC en español con subtotal distractor».",
      sources: [helm],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "El líder de la arena puede preferir prosa larga y perder el monto",
      paragraphs: [
        "Las arenas miden preferencia de chat, no fidelidad al campo «monto aprobado». Usa la tabla como filtro grosero, no como veredicto.",
        "El escenario OC se escribe aquí — con d3 del demo: 15000 subtotal versus 17850 total.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es qué mide el protocolo público",
        paragraphs: [
          "Trade-off: un ranking comparable ahorra trabajo; no sustituye la tarea de folio, fecha y monto con subtotal engañoso. Contaminación, saturación y distancia de dominio ocultan diferencias útiles.",
          "Pregunta guía: ¿el escenario de esa tabla es el de tus órdenes en español?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Un benchmark es un protocolo, no una nota",
        items: [
          "Benchmark — protocolo estandarizado que compara modelos sobre tareas e instrumentos definidos.",
          "Comparar números sin leer el protocolo es comparar escenarios distintos.",
        ],
        sources: [helm],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Escenario y métrica nombran qué se midió",
        items: [
          "Escenario — combinación de tarea, entradas y contexto de uso.",
          "Métrica — regla que resume un aspecto del desempeño, como exactitud por campo o costo por documento aceptado.",
        ],
        sources: [helm],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Validez externa dice hasta dónde se puede generalizar",
        items: [
          "Validez externa — alcance de la evidencia cuando cambian la población, el dominio o la tarea.",
          "Un buen puntaje en preguntas de opción múltiple no garantiza leer una orden de compra en español.",
        ],
        sources: [helm],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "HELM separa escenario, adaptación y métrica",
        viz: "uai08-helm",
        caption: "Adaptación didáctica del marco HELM a la extracción de folio, fecha y monto. Cambiar el formato del prompt puede mover el resultado sin que el modelo mejore.",
        sources: [helm],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El dominio propio no es una fila más de la tabla pública",
        viz: "eval-domain",
        caption: "La decisión del curso se toma sobre el conjunto de órdenes, no sobre un promedio de tareas ajenas.",
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "La contaminación mezcla entrenamiento y prueba",
        paragraphs: [
          "Contaminación — los datos de prueba alcanzan el entrenamiento o el ajuste. El modelo no responde a un documento nuevo; reconoce un ejemplo visto.",
          "En extracción documental, un conjunto que filtró al corpus de instrucciones infla la exactitud sin decir nada sobre órdenes nuevas.",
        ],
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Saturación y distancia de dominio ocultan el error que importa",
        paragraphs: [
          "Saturación — las puntuaciones se agrupan cerca del máximo y ya no separan candidatos útiles.",
          "Distancia del dominio — la tarea de la tabla no es folio, fecha y monto con subtotal engañoso. El líder del ranking puede fallar el mínimo del curso.",
        ],
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "El promedio esconde el error que paga la orden",
        paragraphs: [
          "Dos errores de la línea base de la unidad 1: JSON inválido versus monto incorrecto. El segundo mueve dinero; el primero se ve en el parseo.",
          "Un ranking generalista casi nunca incluye plantillas en español con subtotal distractor. Ese escenario se escribe aquí.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Elegir el líder de una arena para extraer OC-2041 es un salto indebido",
        paragraphs: [
          "La arena mide preferencia de chat, no fidelidad al monto aprobado. Preferir prosa larga puede empeorar la extracción.",
          "Se puede usar la tabla como filtro grosero de candidatos. No como veredicto de dominio.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Un modelo lidera MMLU y copia 225000 en OC-2041. ¿Qué concluye?",
        paragraphs: [
          "A) Que MMLU garantiza extracción documental. B) Que la validez externa no cubre este escenario. C) Que hay que subir la temperatura.",
          "Elige. La respuesta sigue.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el escenario de la tabla no es el de la orden",
        paragraphs: [
          "A es el salto que el bloque prohibe. C no repara validez. B es el vocabulario de HELM aplicado al hilo del curso.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué invalida una comparación «limpia» entre dos instruct?",
        paragraphs: [
          "A) Usar la misma plantilla. B) Que la plantilla de prueba apareció en el ajuste de uno de ellos. C) Que ambos son open-weight.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: contaminación asimétrica falsea el ranking",
        paragraphs: [
          "A es un control. C es apertura (unidad 4). B: el «acierto» no es comparable.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Antes de evaluate.py, escribe escenario, métrica primaria y umbral",
        lines: [
          "$ make lab-08-u06",
          "# labs/08/u06/README.md. Propón dos tipos de documento que un ranking generalista casi nunca incluye",
          "# Guion: labs/hours/guiones/08-genai-llms-u06.md"
        ],
      },

  { type: "section", title: "Bloque 2", subtitle: "60 min — Construcción de un conjunto propio" },

  {
      type: "prose",
      kicker: "Setup",
      title: "Solo tienes seis PDF y el comité pide «significancia»",
      paragraphs: [
        "demo.json trae seis documentos principales, dos controles y cuatro pares. Tamaño chico, lectura honesta.",
        "El objetivo no es un p-valor: es ver en qué folio cambia la elección entre A y B.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿Congelas la rúbrica antes de mirar los errores del modelo?",
      paragraphs: [
        "Si ajustas el prompt con el reservado delante, ya no es reservado — es piloto nuevo.",
        "Si cuentas d1 y d1-formato como dos éxitos independientes, inflas n sin nueva evidencia.",
      ],
    },

  {
      type: "viz",
      kicker: "Punch",
      title: "Un conjunto congelado es la línea base que no negocias cada semana",
      viz: "regression-suite",
      caption: "Cambiar modelo o prompt sin suite fija convierte cada deploy en otra historia. Aquí el caso es folio, fecha y monto con la misma rúbrica.",
      sources: [helm],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "d3 del demo es el hilo: A elige el subtotal, B el total",
      paragraphs: [
        "d2 pide abstención ante monto ilegible. d4 mezcla emisión con recepción. Es el conjunto propio en miniatura.",
        "Dos etiquetadores anotan el piloto y guardan el desacuerdo antes de discutir.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es qué casos entran y cuáles se reservan",
        paragraphs: [
          "Trade-off: un conjunto chico se etiqueta bien y detecta poco; uno grande sin rúbrica congela ruido. Primero se escribe qué diferencia cambiaría la elección.",
          "Pregunta guía: ¿cuántos documentos distintos harían falta para ver el error que te importa?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Piloto y reservado evitan ajustar sobre la prueba",
        items: [
          "Caso piloto — ejemplo con etiqueta conocida para corregir la rúbrica y el procedimiento.",
          "Caso reservado — documento que no entró al ajuste. Solo se usa después de congelar el protocolo.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Estrato y pareado mantienen la comparación justa",
        items: [
          "Estrato — subconjunto con una característica relevante: plantilla nueva, fecha ambigua o monto ausente.",
          "Comparación pareada — ambos modelos responden cada documento bajo las mismas reglas de decodificación.",
        ],
        sources: [helm],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Se pilotea, se congela y recién se compara",
        viz: "uai08-eval-split",
        caption: "Las variantes de un mismo documento comparten grupo. No se cuentan como observaciones independientes si solo cambió el formato.",
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "Cada documento aporta una sola diferencia pareada",
        latex: String.raw`\widehat{\Delta}=\frac{1}{n}\sum_{i=1}^{n}\bigl(s_B(i)-s_A(i)\bigr)`,
        explanation: "s vale 1 si la extracción pasa la rúbrica y 0 si no. La unidad de análisis es el documento, no el campo suelto. Mezclar documentos distintos en el promedio esconde en qué folio falló cada modelo.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "El tamaño depende de la diferencia que cambiaría la elección",
        paragraphs: [
          "Con el piloto se estima cuántos documentos podrían dar veredictos distintos. Si la incertidumbre del piloto es mayor que esa diferencia, el conjunto crece.",
          "Las variantes de la misma plantilla se reportan agrupadas. evaluate.py excluye las variantes de la tasa principal para que un documento no pese más que otro.",
        ],
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "El demo tiene seis documentos principales, dos controles y cuatro pares",
        paragraphs: [
          "d3 es el fallo del hilo: A copia el subtotal, B el total. d2 pide abstención ante monto ilegible. d4 confunde emisión con recepción.",
          "El tamaño permite una lectura descriptiva, no un veredicto estadístico. El README lo declara.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Dos etiquetadores etiquetan el piloto antes de hablar",
        paragraphs: [
          "Guardan los desacuerdos antes de discutirlos. Definen cómo normalizar folios, fechas y montos. Usan null cuando el campo no se puede verificar.",
          "Versionan la rúbrica. El protocolo congelado es el que va al reservado y al script.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Contar d1 y d1-formato como dos éxitos independientes infla n",
        paragraphs: [
          "d1-formato es una variante de control, no un documento nuevo. El script las aparta de la tasa principal.",
          "Si reetiquetas después de ver los errores del modelo, esos documentos ya no son reservados.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué unidad de análisis usa Δ sombrero?",
        paragraphs: [
          "A) El token. B) El documento. C) El promedio de una arena pública.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: cada orden cuenta una vez",
        paragraphs: [
          "A no es el contrato del curso. C no es el dominio. Mezclar campos sueltos esconde el folio que falló.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Ajustas el prompt después de ver el reservado. ¿Qué haces con esos casos?",
        paragraphs: [
          "A) Los dejas como prueba. B) Pasan a piloto o se reemplazan por una reserva nueva. C) Los duplicas para subir n.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: lo que se usó para ajustar ya no es prueba",
        paragraphs: [
          "A contamina. C infla. El README pide un conjunto nuevo si vuelves a ajustar con los errores observados.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Etiqueta dos casos piloto en forma independiente y guarda el desacuerdo",
        paragraphs: [
          "Incluye un monto ilegible y un subtotal distractor. Escribe cómo tratar fechas 03/05/2026 y campos ausentes.",
          "Esa rúbrica versionada es la que corre evaluate.py.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Congela demo.json antes de comparar candidatos",
        lines: [
          "$ make lab-08-u06",
          "# labs/08/u06/evaluate.py y labs/08/u06/demo.json. Corpus: labs/08/ordenes/. Etiqueta dos pilotos en forma independiente",
          "# Guion: labs/hours/guiones/08-genai-llms-u06.md"
        ],
      },

  { type: "section", title: "Bloque 3", subtitle: "60 min — Modelos jueces y evaluación humana" },

  {
      type: "bullets",
      kicker: "Setup",
      title: "Dos salidas JSON: una corta y correcta, otra larga y complaciente",
      items: [
        "A devuelve folio OC-2041 y monto 180000 en JSON compacto de una línea.",
        "B explica en párrafos por qué «debería» ser 225000. El comité quiere «la mejor respuesta».",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿Inviertes A y B y miras si cambia el ganador?",
      paragraphs: [
        "Si no, no sabes si ganó el modelo o el lado izquierdo del juez.",
        "Zheng et al. Tabla 2: el orden mueve el veredicto aunque el contenido sea el mismo.",
      ],
      sources: [judge],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "juez_AB elige A y juez_BA elige B — revisión humana, no promedio",
      paragraphs: [
        "Si el juez contradice la regla en un campo numérico, gana el documento, no el juez.",
        "En demo.json, humano_1 y humano_2 pueden discrepar: ese par va a Eval 3 con cita al fragmento.",
      ],
      sources: [judge],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es quién emite el veredicto y con qué sesgo",
        paragraphs: [
          "Trade-off: el juez escala; hereda sesgos de posición, longitud y estilo. La regla determinista no escala a prosa libre; es la fuente de verdad cuando hay FINAL=n.",
          "Pregunta guía: ¿el veredicto cambia si inviertes A y B?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La regla determinista compara contra el documento",
        items: [
          "Regla determinista — compara campos verificables contra etiquetas normalizadas o contra el texto fuente.",
          "En el lab, la verificación de formato o de monto puede correr sin un modelo. Esa salida es la fuente de verdad cuando hay coincidencia exacta.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El juez automático hereda sesgos de posición y de longitud",
        items: [
          "Modelo juez — modelo que asigna un veredicto con una rúbrica explícita.",
          "Sesgo de posición — el orden de las respuestas A y B cambia el veredicto aunque el contenido sea el mismo.",
        ],
        sources: [judge],
      },

  {
        type: "viz",
        kicker: "Evidencia",
        title: "Presentar A/B y B/A no es redundante",
        viz: "uai08-judge-order",
        caption: "Recreación didáctica de la tabla 2 de Zheng et al. Cambiar el orden puede cambiar el ganador. Hay que mapear izquierda/derecha a A y B antes de comparar.",
        sources: [judge],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Longitud, estilo y posición empujan al juez sin tocar el monto",
        viz: "judge-bias",
        caption: "Un JSON corto y correcto puede perder contra una prosa larga y complaciente si el juez premia verbosidad.",
        sources: [judge],
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "Kappa resta el acuerdo que daría el azar",
        latex: String.raw`\kappa=\frac{p_o-p_e}{1-p_e}`,
        explanation: "p_o es el acuerdo observado entre dos etiquetadores. p_e es el acuerdo esperado si cada uno etiqueta al azar según sus frecuencias. Si p_e es 1, reporta solo p_o.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Zheng et al. miden el sesgo de posición y proponen mitigações",
        paragraphs: [
          "Correr el mismo par con A a la izquierda y con B a la izquierda. Los veredictos que solo cambian por orden van a revisión humana.",
          "El demo incluye un par donde juez_AB elige A y juez_BA elige B: desacuerdo de orden, no de contenido.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Un desacuerdo humano se explica con el fragmento, no con el gusto",
        paragraphs: [
          "En las preferencias del demo, un par tiene humano_1 = A y humano_2 = empate. Ese caso va a la entrega de Eval 3 con cita al documento.",
          "Reporta acuerdo global y por tipo de error: monto, fecha, abstención. Un kappa alto en fechas y bajo en montos no se promedia en silencio.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Auditar al juez es compararlo con humanos independientes",
        paragraphs: [
          "Conserva empates y desacuerdos. No fuerces un ganador para «cerrar» la tabla.",
          "Si el juez contradice la regla determinista en un campo con FINAL=n, gana el documento, no el juez.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Un solo orden A/B convierte el sesgo de posición en ranking",
        paragraphs: [
          "Sin el swap, no sabes si ganó el modelo o el lado izquierdo. Zheng et al. lo muestran en la tabla 2.",
          "Tampoco se usa el juez para reemplazar la rúbrica de monto: 180000 no es una preferencia.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "juez_AB elige A y juez_BA elige B. ¿Qué haces?",
        paragraphs: [
          "A) Promedias y declaras empate técnico sin mirar. B) Marcas sesgo de posición y mandas el par a revisión humana. C) Descartas al humano.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el swap existe para detectar ese patrón",
        paragraphs: [
          "A esconde el sesgo. C invierte la auditoría. El demo está escrito para practicar exactamente este caso.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "p_o = 0,8 y p_e = 0,8. ¿Qué reportas?",
        paragraphs: [
          "A) κ = 1. B) κ = 0, y el acuerdo se explica por las frecuencias. C) κ indefinido, así que inventas 0,5.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el acuerdo observado iguala al esperado por azar",
        paragraphs: [
          "A confundiría p_o con kappa. C no aplica: p_e no es 1. Kappa cero no es «no hubo acuerdo»; es que el acuerdo no supera el azar.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "evaluate.py imprime concordancia y el JSON de la comparación",
        lines: [
          "$ make lab-08-u06",
          "# labs/08/u06/evaluate.py — make lab-08-u06. Salida: labs/08/runs/u06-eval-report.json",
          "# Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u06.md"
        ],
      },

  { type: "section", title: "Bloque 4", subtitle: "60 min — Fidelidad y robustez (Evaluación 3)" },

  {
      type: "prose",
      kicker: "Setup",
      title: "OC-2043 no trae monto aprobado — solo subtotal 54000",
      paragraphs: [
        "El modelo devuelve 54000 con confianza. El JSON parsea. La contabilidad no perdona.",
        "Eval 3 cierra con protocolo congelado, tasas por documento y un desacuerdo humano citado.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿Es lo mismo reformatear la tabla que cambiar el número en la fuente?",
      paragraphs: [
        "d1-formato mueve maquetado; d1-monto cambia el valor en el texto. La predicción debería seguir a la fuente, no al CSS.",
        "Confundir estabilidad con permiso para inventar es el error que mezcla Eval 3 con «se ve bien en pantalla».",
      ],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "Sin conjunto congelado, el ranking público no decide — esta evidencia sí",
      paragraphs: [
        "Mismo fallo que en la unidad 1: subtotal versus total. La recomendación nombra qué faltaría para cambiar de candidato.",
        "La unidad 7 añade el canal visual y pide defender con esta prueba.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es si el valor está respaldado en la fuente",
        paragraphs: [
          "Trade-off: un JSON válido puede contradecir el documento o añadir un monto que no está. Reformatear no debería mover el valor si la evidencia no cambia.",
          "Pregunta guía: ¿el error es contradicción, invención o sensibilidad al maquetado?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Fidelidad exige respaldo en el documento",
        items: [
          "Fidelidad — cada valor afirmado está respaldado por la fuente disponible.",
          "Alucinación intrínseca — la salida contradice la fuente. Extrínseca — agrega contenido que la fuente no respalda.",
        ],
        sources: [hallucination],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Estabilidad y abstención son criterios distintos",
        items: [
          "Estabilidad — el valor normalizado se conserva cuando el formato cambia pero la evidencia no.",
          "Abstención — el modelo declara que un campo no se puede verificar. En OC-2043 el monto ausente exige abstención, no copiar el subtotal.",
        ],
        sources: [invariance],
      },

  {
        type: "viz",
        kicker: "Hipótesis",
        title: "Reformatear no debería mover el monto correcto",
        viz: "uai08-eval-invariance",
        caption: "En la variante estable, solo cambia el maquetado. En la variante adversa, el monto en la fuente cambia. La predicción debería seguir a la fuente, no al formato.",
        sources: [invariance],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Ji et al. separan contradicción y contenido sin respaldo",
        paragraphs: [
          "Copiar 225000 cuando el documento dice monto aprobado 180000 es intrínseco: contradice la fuente. Inventar un folio que no está es extrínseco.",
          "Ambos fallan el contrato. Se reportan en columnas distintas porque la mitigación no es la misma.",
        ],
        sources: [hallucination],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "d1-formato mueve el maquetado; d1-monto cambia el número en la fuente",
        paragraphs: [
          "A falla d1-formato (41000 en vez de 41500) y d1-monto (se queda en 41500). B sigue a la fuente en ambos.",
          "Eso es el control de estabilidad y el de seguimiento al texto. El taller pide una variante de cada tipo.",
        ],
        sources: [invariance],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Una diferencia pareada pequeña puede ser decisiva para el proceso",
        paragraphs: [
          "En seis documentos, un candidato acepta tres y otro cinco. La diferencia es descriptiva, no un p-valor.",
          "Un error inventa un monto ilegible. Otro confunde emisión con recepción. La pregunta es cuál error es más costoso para quien paga la orden.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Usar el juez para puntuar el monto cuando hay etiqueta numérica",
        paragraphs: [
          "180000 no es una preferencia. La regla determinista cierra el campo. El juez, si se usa, se reserva a prosa o a empates de estilo, con swap y auditoría humana.",
          "Eval 3 entrega protocolo, resultados por documento y un desacuerdo entre etiquetadores con cita al fragmento.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "OC-2043 no trae monto aprobado y el modelo escribe 54000. ¿Qué tipo de error es?",
        paragraphs: [
          "A) Abstención correcta. B) Copiar el subtotal: falla de abstención / fidelidad. C) Un éxito de HELM.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: 54000 es el subtotal; la salida correcta era null",
        paragraphs: [
          "A sería el contrato. C no aplica. El hilo del curso cierra aquí igual que en la unidad 1.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué entrega cierra la Evaluación 3?",
        paragraphs: [
          "A) El ranking de una arena. B) Protocolo congelado, JSON de evaluate.py, tasas y un desacuerdo humano citado. C) Un Dockerfile.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: evidencia de dominio, no una tabla ajena",
        paragraphs: [
          "El README pide recomendación de cuatro líneas y una limitación del conjunto. A y C no evalúan el modelo en el caso.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Corre la comparación pareada y una variante de formato",
        paragraphs: [
          "Lab: labs/08/u06/evaluate.py — make lab-08-u06. Salida: labs/08/runs/u06-eval-report.json. Corpus: labs/08/ordenes/.",
          "Guion: labs/hours/guiones/08-genai-llms-u06.md. Reformatea un documento sin cambiar datos; en otra variante cambia el monto y verifica que la predicción siga al texto.",
        ],
      },

  {
        type: "bullets",
        kicker: "Lecturas",
        title: "Cuatro textos, cuatro preguntas",
        items: [
          "Liang et al. — escenario, adaptación y métrica.",
          "Zheng et al. — sesgo de posición del juez y su mitigación.",
          "Ji et al. — contradicción frente a contenido sin respaldo.",
          "Lopez-Paz — una hipótesis de estabilidad que el taller puede refutar con una variante.",
        ],
        sources: [helm, judge, hallucination, invariance],
      },

  {
        type: "prose",
        kicker: "Síntesis",
        title: "Sin conjunto congelado, el ranking público no decide",
        paragraphs: [
          "HELM enseña a nombrar escenario y métrica. El conjunto propio puntúa el hilo OC. El juez se audita. La fidelidad cierra el campo.",
          "La unidad 7 añade el canal visual y pide defender, con esta evidencia, una selección de modelo.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "Sin conjunto congelado, el ranking público no decide",
        subtitle: "Siguiente · multimodalidad, riesgos del modelo y defensa",
      },
];
