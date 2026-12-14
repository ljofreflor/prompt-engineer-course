import type { Slide } from "../../../lib/slides";

const brown = {
  key: "brown2020fewshot",
  label: "Brown et al. (2020)",
  locator: "§§2–3",
  url: "https://arxiv.org/html/2005.14165#S2",
};
const contamination = {
  ...brown,
  locator: "§4, apéndice C",
  url: "https://arxiv.org/html/2005.14165#S4",
};
const ouyang = {
  key: "ouyang2022instruct",
  label: "Ouyang et al. (2022)",
  locator: "Figs. 1–2, §3",
  url: "https://arxiv.org/html/2203.02155#S3",
};
const rafailov = {
  key: "rafailov2023dpo",
  label: "Rafailov et al. (2023)",
  locator: "§4",
  url: "https://arxiv.org/html/2305.18290#S4",
};
const bai = {
  key: "bai2022constitutional",
  label: "Bai et al. (2022)",
  locator: "§1.2, Fig. 1",
  url: "https://arxiv.org/html/2212.08073#S1.SS2",
};
const posttraining = {
  key: "jurafskymartin2026slp",
  label: "Jurafsky y Martin (2026)",
  locator: "cap. 8, borrador del 19 de agosto",
  url: "https://web.stanford.edu/~jurafsky/slp3/8.pdf",
};

export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 08 · Unidad 2",
    title: "Cada etapa de entrenamiento cambia qué salida es probable",
    subtitle: "Post-entrenamiento · prelectura",
  },
  {
    type: "prose",
    kicker: "Tesis",
    title: "Continuar texto, seguir la consigna y preferir una respuesta no son el mismo objetivo",
    paragraphs: [
      "El modelo base predice el token siguiente del corpus. El SFT enseña a obedecer una consigna. Las preferencias ordenan dos salidas. Confundir esas señales explica JSON bonito con 225000 en lugar de 180000.",
      "Esta unidad atribuye comportamientos a una etapa. No despliega infra ni orquesta agentes.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar debes atribuir el síntoma a una etapa con un control",
    items: [
      "Separar preentrenamiento, SFT y preferencias, y detectar contaminación.",
      "Evaluar datos sintéticos o destilados, incluida la licencia.",
      "Explicar el impuesto de alineación y el sesgo de longitud.",
      "Comparar base vs instruct sobre OC-2041 con la misma decodificación.",
    ],
  },
  {
    type: "prose",
    kicker: "Hilo",
    title: "Misma orden OC-2041, dos familias de pesos",
    paragraphs: [
      "Corpus: labs/08/ordenes/. Comparas un modelo base con uno ajustado por instrucciones sobre el mismo documento.",
      "El JSON que parsea no basta: el monto aprobado debe ser 180000 y citar evidencia. El subtotal 225000 es el fallo canónico.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "JSON válido con monto falso sigue siendo un fallo",
    items: [
      "La tarea pide folio, fecha y monto aprobado, cada uno con evidencia en el texto.",
      "Si el campo no es verificable, la salida es null, no una suposición.",
      "Esta regla se mantiene hasta la defensa de la unidad 7.",
    ],
  },
  {
    type: "prose",
    kicker: "Arco",
    title: "Cuatro bloques, cuatro punches: corpus, demos, rankings, atribución",
    paragraphs: [
      "Cada bloque apuesta con OC-2041, te hace elegir, muestra un mecanismo y cierra nombrando el modo de falla — un diagnóstico, una respuesta, puente al lab.",
    ],
  },

  { type: "section", title: "Bloque 1", subtitle: "60 min — Preentrenamiento y corpus" },
  {
    type: "bullets",
    kicker: "Setup",
    title: "El modelo base nunca vio la consigna «extrae monto aprobado»",
    items: [
      "OC-2041 imprime subtotal 225000 y monto aprobado 180000 en la misma página.",
      "El preentrenamiento solo vio textos donde «El total es 225000» es continuación plausible.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Sin abrir pesos: ¿qué número completaría «El subtotal de la orden es»?",
    paragraphs: [
      "Escribe 225000 o 180000. Marca tu apuesta antes de ver el punch.",
      "Si elegiste 225000, acabas de predecir el comportamiento del modelo base — no el instruct.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Corpus, few-shot y contaminación condicionan sin ser la misma etapa",
    items: [
      "Preentrenamiento — aprendizaje autosupervisado: en cada posición predice x_t dado x_<t; no hay etiqueta «monto aprobado».",
      "Few-shot — ejemplos en la entrada que orientan formato sin actualizar parámetros; pueden empujar a copiar el subtotal visible.",
      "Contaminación — ítems de prueba o plantillas cercanas en el corpus o en el ajuste; el «acierto» puede ser memorización.",
    ],
    sources: [brown, contamination],
  },
  {
    type: "equation",
    kicker: "Punch",
    title: "La pérdida sube cuando el token correcto del corpus era improbable",
    latex: String.raw`\mathcal{L}(\theta)=-\frac{1}{T}\sum_{t=1}^{T}\log p_\theta(x_t\mid x_{<t})`,
    explanation: "Si el corpus escribió «225000» tras «subtotal», el modelo base gana pérdida baja al repetirlo. La consigna de extracción no entra en esta suma.",
    sources: [brown],
  },
  {
    type: "viz",
    kicker: "Teoría",
    title: "Un folio genera muchas predicciones locales de siguiente token",
    viz: "uai08-next-token-loss",
    caption: "Cada posición del texto de OC-2041 es una apuesta. Donde el subtotal es literal, la masa se concentra ahí — no en el campo aprobado.",
    sources: [brown],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Modo de falla: continuación del subtotal visible",
    paragraphs: [
      "Nombre del fallo: «el corpus lo escribió así». No es alucinación de API ni falta de SFT — aún no hubo SFT.",
      "Brown et al. midieron solapamiento train/test; una búsqueda exacta no atrapa reformateos. Reserva folios y plantillas antes de comparar modelos.",
    ],
    sources: [contamination],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Qué invalida una comparación «limpia» entre dos modelos base?",
    paragraphs: [
      "A) Temperatura distinta. B) La plantilla de prueba entró al corpus de uno y no del otro. C) El modelo es open-weight.",
      "Elige antes de pasar.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: contaminación asimétrica falsea el ranking",
    paragraphs: [
      "A afecta variabilidad, no validez del benchmark. C es apertura del artefacto. B hace que un «acierto» no sea comparable.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Corre el modelo base sobre OC-2041 sin tocar decodificación",
    lines: [
      "# labs/08/u02/README.md",
      "# corpus labs/08/ordenes/oc-2041.json",
      "# Métrica: monto, evidencia citada, JSON parseable. Guion: labs/hours/guiones/08-genai-llms-u02.md"
    ],
  },

  { type: "section", title: "Bloque 2", subtitle: "60 min — Ajuste supervisado por instrucciones" },
  {
    type: "bullets",
    kicker: "Setup",
    title: "El instruct aprendió de pares instrucción–respuesta, no del folio entero",
    items: [
      "Si todas las demostraciones etiquetan el subtotal, el modelo obedecerá — con JSON impecable y monto equivocado.",
      "Ouyang et al., Fig. 1: evaluadores prefirieron un 1,3B ajustado a un GPT-3 175B en chat; eso no certifica montos en órdenes chilenas.",
    ],
    sources: [{ ...ouyang, locator: "Fig. 1, §4.1", url: "https://arxiv.org/html/2203.02155#S4.SS1" }],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Tu demostración dice «monto: 225000» con tono amable. ¿Qué enseña el SFT?",
    paragraphs: [
      "A) Que el subtotal es aceptable si el JSON parsea. B) Que solo vale 180000 con evidencia. C) Que abstenerse cuando falta el campo.",
      "Elige. El punch muestra dónde encaja el SFT en el pipeline.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "SFT, sintéticos y destilación copian señales — no verdad automática",
    items: [
      "SFT — ajuste supervisado con pares instrucción–respuesta; la pérdida empuja hacia la demostración, no hacia el documento fuente.",
      "Datos sintéticos — ejemplos generados por otro sistema; sin verificación del monto contra OC-2041 propagan el error del maestro.",
      "Destilación — el estudiante imita salidas del maestro; licencia restrictiva del maestro puede limitar el uso comercial del artefacto.",
    ],
    sources: [ouyang, posttraining],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "El SFT se inserta entre corpus bruto y preferencias",
    viz: "posttrain-pipeline",
    caption: "Preentrenamiento → SFT → alineación. Cada flecha cambia la señal. El formato mejora aquí; el monto solo mejora si la etiqueta fue correcta.",
    sources: [ouyang],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Demostraciones alimentan SFT; rankings alimentan lo que viene después",
    paragraphs: [
      "Ouyang et al., Fig. 2: demostraciones → SFT; rankings → recompensa → PPO con ancla KL.",
      "Para OC-2041 tu tabla es por campo (folio, fecha, monto), misma decodificación, base vs instruct — no el score global del paper.",
    ],
    sources: [{ ...ouyang, locator: "Fig. 2, §3", url: "https://arxiv.org/html/2203.02155#S3" }],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Modo de falla: etiqueta del subtotal con formato perfecto",
    paragraphs: [
      "Nombre del fallo: «aprendió la demo equivocada». JSON válido + 225000 es éxito de formato y fallo de campo.",
      "Control: reserva folios que no entraron al SFT; congela plantilla y temperatura antes del conjunto reservado.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Instruct parsea JSON y escribe 225000. ¿Qué hipótesis es la más económica?",
    paragraphs: [
      "A) Licencia del modelo abierto. B) Demostración o etiqueta enseñó el subtotal. C) Falta un Service Mesh.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el SFT amplifica la etiqueta que recibió",
    paragraphs: [
      "A es aprovisionamiento (unidad 4). C es infraestructura. B: formato correcto no implica campo correcto si la demo estaba mal.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Compara base e instruct con la misma plantilla y decodificación",
    lines: [
      "# labs/08/u02/README.md",
      "# hipótesis previa: qué cambia (formato, obediencia, monto). Corpus: labs/08/ordenes/",
      "# Guion: labs/hours/guiones/08-genai-llms-u02.md"
    ],
  },

  { type: "section", title: "Bloque 3", subtitle: "60 min — Preferencias y alineación" },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Dos respuestas compiten: breve con 180000 vs párrafo largo con 225000",
    items: [
      "El ranking humano o sintético decide cuál refuerza DPO o PPO.",
      "Si el etiquetador premia extensión, entrenas sesgo de longitud — no extracción.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "¿Cuál marcarías como preferida sin leer la rúbrica del curso?",
    paragraphs: [
      "A) JSON corto, monto 180000, cita a resmas. B) Texto largo que explica todo y cierra en 225000 «por si acaso».",
      "Apuesta. Luego mira el punch sobre impuesto y longitud.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Preferencia, RLHF y DPO ordenan salidas — no certifican verdad",
    items: [
      "Preferencia — orden A ≻ B para la misma entrada; ambas pueden estar factualmente mal.",
      "RLHF — rankings entrenan un modelo de recompensa; PPO optimiza la política con término KL hacia una referencia.",
      "DPO — ajusta logits para subir la probabilidad relativa de la respuesta preferida frente a la rechazada.",
    ],
    sources: [ouyang, rafailov],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "SFT fija un objetivo; las preferencias eligen entre candidatos",
    viz: "sft-align",
    caption: "Confundir demostración con ranking mezcla señales. La rúbrica del curso debe etiquetar el par.",
    sources: [ouyang, rafailov],
  },
  {
    type: "viz",
    kicker: "Teoría",
    title: "El impuesto de alineación aparece fuera de la tarea que se optimizó",
    viz: "align-tax",
    caption: "Tras preferencias, una tarea de control puede empeorar. Sin conjunto de control no distingues «mejor chat» de peor extracción.",
    sources: [{ ...ouyang, locator: "§4.2", url: "https://arxiv.org/html/2203.02155#S4.SS2" }],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Modo de falla: sesgo de longitud y complacencia",
    paragraphs: [
      "Nombre del fallo: «prefirieron la respuesta larga». Un párrafo con 225000 gana si la etiqueta premia verbosidad.",
      "Bai et al.: principios escritos pueden criticar sin rankings masivos — «monto aprobado + evidencia + abstención» cumple rol parecido al par correcto.",
    ],
    sources: [bai],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Etiquetas A (JSON corto, 180000) vs B (texto largo, 225000). ¿Qué debes preferir?",
    paragraphs: [
      "A) B, porque es más completa. B) A, porque cumple monto y evidencia. C) Empate.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: gana el campo correcto, no la longitud",
    paragraphs: [
      "Preferir A en el par DPO. C entrenaría complacencia. El impuesto se mide en una tarea de control distinta de la orden.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Documenta un par preferido/rechazado y una tarea de control",
    lines: [
      "# labs/08/u02/README.md — par con criterio de rúbrica versionado. Incluye control que no sea solo OC-2041",
      "# Guion: labs/hours/guiones/08-genai-llms-u02.md"
    ],
  },

  { type: "section", title: "Bloque 4", subtitle: "60 min — Razonamiento y atribución" },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Base falla formato; instruct formatea y sigue en 225000",
    items: [
      "Esa tabla sugiere SFT en formato, etiqueta mala en monto — no «falta de preentrenamiento».",
      "Razonamiento extendido gasta tokens y latencia; no sustituye verificar contra el documento.",
    ],
    sources: [posttraining],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "¿Qué cambiarías primero para probar que fue el SFT?",
    paragraphs: [
      "A) Solo temperatura y plantilla distinta al mismo tiempo. B) Misma plantilla y decoding; solo pesos base vs instruct. C) Migrar el clúster.",
      "Elige antes del punch de atribución.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Atribución exige un solo cambio entre corridas",
    items: [
      "Razonamiento extendido — más tokens de inferencia antes de la respuesta visible; la cadena puede seguir copiando el subtotal con prosa confiada.",
      "Atribución — ligar un síntoma a una etapa del pipeline con controles que falsan alternativas (plantilla, temperatura, contaminación de demo).",
    ],
    sources: [posttraining],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Misma familia, mismos documentos, un solo factor distinto",
    viz: "uai08-attribution",
    caption: "Lo que resta acota la etapa culpable. Cambiar todo a la vez es narrativa, no evidencia.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Tres señales de entrenamiento, un criterio de aceptación",
    paragraphs: [
      "Preentrenamiento hace probable el subtotal visible. SFT formatea y obedece. Preferencias ordenan tono y longitud.",
      "Si base e instruct fallan el monto igual, el post-entrenamiento no curó el hilo — la unidad 3 decide instrucción, recuperación o ajuste fino.",
    ],
    sources: [ouyang, posttraining],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Modo de falla: atribuir sin tabla por campo",
    paragraphs: [
      "Nombre del fallo: «se ve mejor en el chat». Sin filas base/instruct y columnas folio, fecha, monto, abstención no hay taller.",
      "Entregable: hipótesis, controles, qué corrida falsaría cada alternativa — congelado antes de otro ajuste.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Qué entrega cierra el taller de atribución?",
    paragraphs: [
      "A) Screenshot del chat. B) Ficha con hipótesis, controles, tabla por campo y huecos. C) Diagrama de red.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: evidencia reproducible, no una captura",
    paragraphs: [
      "Incluye OC-2041 y un caso con monto aprobado ausente (null correcto). A y C no atribuyen etapas.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Congela protocolo y cierra base vs instruct",
    lines: [
      "# labs/08/u02/README.md",
      "# corpus labs/08/ordenes/. Casos piloto, decodificación fija, tabla por campo",
      "# Guion: labs/hours/guiones/08-genai-llms-u02.md"
    ],
  },

  {
    type: "prose",
    kicker: "Síntesis",
    title: "180000 sigue siendo la regla; la etapa explica el síntoma",
    paragraphs: [
      "Continuación del subtotal → preentrenamiento. JSON con monto malo → SFT o par de preferencia. Chat largo y complaciente → alineación.",
      "Sin controles, cualquier historia suena convincente — el curso pide la que se puede repetir la semana siguiente.",
    ],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Corpus, demostraciones y preferencias",
    items: [
      "Brown et al. — preentrenamiento, few-shot y contaminación.",
      "Ouyang et al. — SFT, recompensa y PPO; Figs. 1–2.",
      "Rafailov et al. — DPO. Bai et al. — principios escritos.",
    ],
    sources: [brown, contamination, ouyang, rafailov, bai],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin tabla por campo, no hay atribución a una etapa",
    subtitle: "Siguiente · instrucción, recuperación o ajuste fino",
  },
];