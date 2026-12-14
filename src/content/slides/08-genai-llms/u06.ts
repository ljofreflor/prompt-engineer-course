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
      "Un modelo puede liderar una evaluación generalista y seguir copiando el subtotal en una orden que no vio en entrenamiento.",
      "En esta unidad dos candidatos extraen folio, fecha y monto bajo la misma rúbrica. Deben abstenerse cuando el dato no está. Se evalúa el modelo, no se despliega infra.",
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
      "El demo labs/08/u06/demo.json incluye el mismo fallo (caso d3) y preferencias para practicar kappa y el sesgo de orden del juez.",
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
    type: "bullets",
    kicker: "Definición",
    title: "Benchmark, escenario y validez externa nombran qué se midió",
    items: [
      "Benchmark — protocolo estandarizado que compara modelos con tareas e instrumentos fijos.",
      "Escenario — tarea, entradas y contexto de uso; la métrica resume un aspecto del desempeño.",
      "Validez externa — hasta dónde generaliza la evidencia cuando cambian dominio o población.",
    ],
    sources: [helm],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "HELM separa escenario, adaptación y métrica antes del número",
    paragraphs: [
      "Contaminación mezcla entrenamiento y prueba: el modelo reconoce un ejemplo visto, no lee un documento nuevo.",
      "Saturación agrupa puntajes cerca del máximo y ya no separa candidatos útiles para tu proceso.",
    ],
    sources: [helm],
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
    type: "viz",
    kicker: "Evidencia",
    title: "El dominio propio no es una fila más del promedio",
    viz: "eval-domain",
    caption: "La decisión del curso se toma sobre el conjunto de órdenes, no sobre un promedio de tareas ajenas.",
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
    kicker: "Diagnóstico",
    title: "Un modelo lidera MMLU y copia 225000 en OC-2041. ¿Qué concluyes?",
    paragraphs: [
      "A) MMLU garantiza extracción documental. B) La validez externa no cubre este escenario. C) Hay que subir la temperatura.",
      "Elige. La respuesta sigue.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el escenario de la tabla no es el de la orden",
    paragraphs: [
      "A es el salto prohibido. C no repara validez. B es el vocabulario de HELM aplicado al hilo del curso.",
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
    type: "bullets",
    kicker: "Definición",
    title: "Piloto, reservado y estrato fijan qué cuenta como prueba",
    items: [
      "Caso piloto — etiqueta conocida para corregir rúbrica y procedimiento antes del veredicto.",
      "Caso reservado — no entró al ajuste del prompt ni del modelo; solo se usa con protocolo congelado.",
      "Estrato — subconjunto con una trampa relevante: monto ausente, subtotal distractor o fecha ambigua.",
    ],
    sources: [helm],
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "Cada documento aporta una sola diferencia pareada",
    latex: String.raw`\widehat{\Delta}=\frac{1}{n}\sum_{i=1}^{n}\bigl(s_B(i)-s_A(i)\bigr)`,
    explanation:
      "s vale 1 si la extracción pasa la rúbrica y 0 si no. La unidad de análisis es el documento. evaluate.py aparta variantes de formato de la tasa principal.",
    sources: [helm],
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
    kicker: "Diagnóstico",
    title: "Ajustas el prompt después de ver el reservado. ¿Qué haces con esos casos?",
    paragraphs: [
      "A) Los dejas como prueba. B) Pasan a piloto o se reemplazan por reserva nueva. C) Los duplicas para subir n.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: lo usado para ajustar ya no es prueba",
    paragraphs: [
      "A contamina. C infla. El README pide conjunto nuevo si vuelves a ajustar con los errores observados.",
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
    type: "bullets",
    kicker: "Definición",
    title: "Regla determinista y modelo juez resuelven cosas distintas",
    items: [
      "Regla determinista — compara campos verificables contra etiqueta o texto fuente; 180000 no es preferencia.",
      "Modelo juez — asigna veredicto con rúbrica; hereda sesgo de posición, longitud y estilo.",
    ],
    sources: [judge],
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "Kappa resta el acuerdo que daría el azar",
    latex: String.raw`\kappa=\frac{p_o-p_e}{1-p_e}`,
    explanation:
      "p_o es acuerdo observado entre etiquetadores; p_e el esperado por frecuencias marginales. κ = 0 no dice «desacuerdo total»: dice que no superas el azar.",
    sources: [judge],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Longitud, estilo y posición empujan al juez sin tocar el monto",
    viz: "judge-bias",
    caption: "Un JSON corto y correcto puede perder contra prosa larga si el juez premia verbosidad.",
    sources: [judge],
  },
  {
    type: "viz",
    kicker: "Evidencia",
    title: "Varias muestras del juez no sustituyen el swap A/B",
    viz: "self-consistency",
    caption: "La consistencia interna no corrige sesgo de posición: hace falta juez_AB y juez_BA más regla sobre campos con FINAL=n.",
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
    title: "B: el swap existe para detectar ese patrón",
    paragraphs: [
      "A esconde el sesgo. C invierte la auditoría. El demo está escrito para practicar exactamente este caso.",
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
    type: "bullets",
    kicker: "Definición",
    title: "Fidelidad, alucinación y abstención son columnas distintas",
    items: [
      "Fidelidad — cada valor afirmado está respaldado por la fuente disponible.",
      "Alucinación intrínseca — contradice la fuente; extrínseca — agrega lo que la fuente no respalda.",
      "Abstención — null cuando el campo no es verificable; en OC-2043 no se copia el subtotal.",
    ],
    sources: [hallucination],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Ji et al. separan contradicción y contenido sin respaldo",
    paragraphs: [
      "Copiar 225000 cuando el documento dice 180000 es intrínseco. Inventar un folio ausente es extrínseco.",
      "Ambos fallan el contrato; la mitigación no es la misma — por eso evaluate.py los reporta aparte.",
    ],
    sources: [hallucination],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Reformatear no debería mover el monto correcto",
    viz: "uai08-eval-invariance",
    caption: "En la variante estable solo cambia el maquetado. En la adversa cambia el monto en la fuente. La predicción sigue al texto.",
    sources: [invariance],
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
    title: "B: evidencia de dominio, no una tabla ajena",
    paragraphs: [
      "El README pide recomendación de cuatro líneas y una limitación del conjunto. A y C no evalúan el modelo en el caso.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Corre la comparación pareada y una variante de formato",
    lines: [
      "$ make lab-08-u06",
      "# labs/08/u06/evaluate.py — make lab-08-u06. Salida: labs/08/runs/u06-eval-report.json. Corpus: labs/08/ordenes/",
      "# Reformatea un documento sin cambiar datos",
      "# en otra variante cambia el monto y verifica que la predicción siga al texto. Guion: labs/hours/guiones/08-genai-llms-u06.md"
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
      "Lopez-Paz — hipótesis de estabilidad que el taller puede refutar con una variante.",
    ],
    sources: [helm, judge, hallucination, invariance],
  },
  {
    type: "prose",
    kicker: "Síntesis",
    title: "HELM nombra el protocolo; el conjunto propio paga la orden",
    paragraphs: [
      "Capas públicas filtran candidatos. La suite congelada decide. El juez se audita con swap y kappa. La fidelidad cierra el campo.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin conjunto congelado, el ranking público no decide",
    subtitle: "Siguiente · multimodalidad, riesgos del modelo y defensa",
  },
];