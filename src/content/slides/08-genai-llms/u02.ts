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
        subtitle: "Preentrenamiento, SFT y preferencias · prelectura",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "Continuar texto, seguir la consigna y preferir una respuesta no son el mismo objetivo",
        paragraphs: [
          "El modelo base predice el token siguiente del corpus. El ajuste por instrucciones enseña a obedecer una consigna. Las preferencias ordenan dos salidas. Confundir esas señales explica formatos bonitos con montos falsos.",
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
      type: "equation",
      kicker: "Punch",
      title: "La pérdida sube cuando el token correcto del corpus era improbable",
      latex: String.raw`\mathcal{L}(\theta)=-\frac{1}{T}\sum_{t=1}^{T}\log p_\theta(x_t\mid x_{<t})`,
      explanation: "Si el corpus escribió «225000» tras «subtotal», el modelo base gana pérdida baja al repetirlo. La consigna de extracción no entra en esta suma.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es el objetivo autosupervisado del corpus",
        paragraphs: [
          "Trade-off: predecir el siguiente token escala con texto crudo; no enseña a abstenerse ni a preferir el monto aprobado sobre el subtotal impreso.",
          "Pregunta guía: ¿esta salida es continuación plausible o extracción bajo la rúbrica del curso?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El preentrenamiento predice el token siguiente del propio texto",
        items: [
          "Aprendizaje autosupervisado — el objetivo sale del corpus; en un modelo causal, cada posición predice x_t dado x_<t.",
          "No hay etiqueta «monto aprobado». Hay solo lo que el texto hace probable.",
        ],
        sources: [brown],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Few-shot en contexto orienta sin cambiar pesos",
        items: [
          "Few-shot — ejemplos en la entrada que condicionan el formato o el estilo sin actualizar parámetros.",
          "La demostración puede empujar a copiar el subtotal si ese patrón aparece en los ejemplos.",
        ],
        sources: [brown],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La contaminación mezcla evaluación y entrenamiento",
        items: [
          "Contaminación — ítems de prueba, plantillas o variantes cercanas entran al corpus o al ajuste.",
          "Un «acierto» puede ser memorización, no generalización al folio nuevo.",
        ],
        sources: [contamination],
      },

  {
        type: "equation",
        kicker: "Teoría",
        title: "La pérdida penaliza tokens correctos a los que el modelo asignó poca masa",
        latex: String.raw`\mathcal{L}(\theta)=-\frac{1}{T}\sum_{t=1}^{T}\log p_\theta(x_t\mid x_{<t})`,
        explanation: "Si el token correcto era improbable bajo θ, esa posición sube la pérdida. T cuenta posiciones objetivo. Un modelo base puede asignar alta p al dígito del subtotal visible.",
        sources: [brown],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Un solo ejemplo genera muchas predicciones locales",
        viz: "uai08-next-token-loss",
        caption: "Segmentación didáctica. La última posición suele concentrar más pérdida cuando el token correcto era sorprendente.",
        sources: [brown],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Alta pérdida significa que el token correcto era improbable",
        paragraphs: [
          "La suma no premia «seguir la consigna». Premia asignar masa a lo que el corpus realmente escribió.",
          "Si el corpus suele continuar montos visibles, el modelo base favorece 225000 aunque la consigna pida monto aprobado.",
        ],
        sources: [brown],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Continuar el subtotal es coherente con el preentrenamiento",
        paragraphs: [
          "OC-2041 imprime 225000. Una continuación fluida de «El total es» puede completar ese número.",
          "Eso no demuestra extracción. Demuestra que el token era probable bajo el objetivo autosupervisado.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Brown et al. midieron solapamiento y subconjuntos limpios",
        paragraphs: [
          "El paper reporta coincidencias entre datos de entrenamiento y de evaluación, y resultados en particiones más limpias.",
          "Una búsqueda literal no atrapa reformateos. Por eso el curso separa por folio y por plantilla antes de comparar modelos.",
        ],
        sources: [contamination],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué invalida una comparación «limpia» entre dos modelos base?",
        paragraphs: [
          "A) Usar temperatura distinta. B) Que la plantilla de prueba apareció en el corpus de uno de ellos. C) Que el modelo es open-weight.",
          "Elige. La respuesta sigue.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: contaminación asimétrica falsea el ranking",
        paragraphs: [
          "A afecta variabilidad, pero no define contaminación. C es apertura del artefacto, no validez de la prueba.",
          "B es correcta: si un modelo vio la plantilla y el otro no, el «acierto» no es comparable.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Un modelo base repite 225000 en OC-2041. ¿Qué hipótesis es la más económica?",
        paragraphs: [
          "A) Falló el orquestador de agentes. B) Continuación autosupervisada del subtotal visible. C) Falta un canary en producción.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el corpus premia continuar lo impreso",
        paragraphs: [
          "A y C son de otros cursos. Aquí el mecanismo es el objetivo de siguiente token sobre texto donde el subtotal es literalmente visible.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Marca qué solapamiento escaparía a una búsqueda exacta",
        paragraphs: [
          "Compara copia exacta, misma orden reformateada y folio nuevo de la misma plantilla. Solo el tercero mide generalización si la plantilla no filtró al corpus.",
          "Propón deduplicación y partición por fuente antes de medir.",
        ],
        sources: [contamination],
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
        kicker: "Encuadre",
        title: "La variable de este bloque es la demostración instrucción–respuesta",
        paragraphs: [
          "Trade-off: SFT enseña formato y obediencia con pocos pares; si la etiqueta es el subtotal, el modelo aprende a fallar con mejor JSON.",
          "Pregunta guía: ¿la demostración enseña el monto aprobado o el número más visible?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "SFT penaliza desviarse de la respuesta demostrada",
        items: [
          "SFT — ajuste supervisado con pares instrucción–respuesta; la pérdida empuja hacia la demostración.",
          "Cambia el comportamiento inmediato sin garantizar conocimiento factual nuevo.",
        ],
        sources: [ouyang, posttraining],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Los datos sintéticos solo valen si se verifican contra el documento",
        items: [
          "Datos sintéticos — ejemplos generados por un sistema para entrenar o destilar.",
          "Sin verificación humana o programática del monto, se propaga el error del maestro.",
        ],
        sources: [ouyang, posttraining],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La destilación copia comportamiento, no verdad",
        items: [
          "Destilación — el estudiante imita salidas o señales del maestro.",
          "Si el maestro etiqueta 225000, el estudiante hereda el fallo con formato más limpio.",
        ],
        sources: [ouyang, posttraining],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El SFT se inserta entre el modelo base y las preferencias",
        viz: "posttrain-pipeline",
        caption: "Pipeline didáctico. Preentrenamiento → SFT → alineación por preferencias. Cada flecha cambia la señal de entrenamiento.",
        sources: [ouyang],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "InstructGPT ganó preferencia humana con menos parámetros",
        paragraphs: [
          "Ouyang et al., Fig. 1: evaluadores prefirieron un modelo PPO-ptx de 1,3B sobre GPT-3 de 175B en sus prompts.",
          "Ese resultado mide utilidad percibida en chat, no exactitud de montos en órdenes sintéticas en español.",
        ],
        sources: [{ ...ouyang, locator: "Fig. 1, §4.1", url: "https://arxiv.org/html/2203.02155#S4.SS1" }],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "La Fig. 2 separa demostraciones, rankings y PPO",
        paragraphs: [
          "Demostraciones alimentan SFT. Rankings entrenan recompensa. PPO optimiza la política con ancla a una referencia.",
          "Para OC-2041 la tabla del curso es exactitud por campo base vs instruct, no la preferencia global del paper.",
        ],
        sources: [{ ...ouyang, locator: "Fig. 2, §3", url: "https://arxiv.org/html/2203.02155#S3" }],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Una demostración buena enseña abstención cuando falta el campo",
        paragraphs: [
          "Incluye un ejemplo con monto ausente y salida null. Incluye OC-2041 con dos montos y evidencia solo del aprobado.",
          "Sin ese par, el modelo puede «completar» con el subtotal porque es el número más saliente.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Evaluar con la misma plantilla que entró al SFT infla la métrica",
        paragraphs: [
          "Si el folio o la plantilla de prueba apareció en el ajuste, midiendo «mejora» puedes estar midiendo memorización de la demostración.",
          "Reserva documentos por folio. Congela el protocolo antes de mirar el conjunto reservado.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El instruct parsea JSON y escribe 225000. ¿Qué falló con más probabilidad?",
        paragraphs: [
          "A) La licencia del modelo abierto. B) La demostración o la etiqueta enseñaron el subtotal. C) Falta un Service Mesh.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el SFT amplifica la etiqueta que recibió",
        paragraphs: [
          "A es aprovisionamiento (unidad 4). C es infraestructura. B: formato correcto no implica campo correcto si la demostración estaba mal.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué control separa «mejor formato» de «mejor monto»?",
        paragraphs: [
          "A) Medir solo si el JSON parsea. B) Tabla por campo (folio, fecha, monto) con la misma decodificación. C) Contar likes en una arena pública.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la métrica tiene que nombrar el campo",
        paragraphs: [
          "A no detecta el subtotal. C no es el dominio del curso. B es el entregable mínimo de la comparación base vs instruct.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Escribe dos demostraciones que el SFT no debería contradecir",
        paragraphs: [
          "Demostración 1: OC-2041 → monto 180000 con cita a la línea de resmas. Demostración 2: campo ausente → null.",
          "No uses el subtotal como «respuesta aceptable» en ningún ejemplo de entrenamiento.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es el ranking entre dos salidas",
        paragraphs: [
          "Trade-off: las preferencias empujan tono y longitud; pueden degradar tareas de control (impuesto de alineación) o premiar respuestas largas aunque el monto sea falso.",
          "Pregunta guía: ¿tu etiqueta premia evidencia o premia verbosidad?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Una preferencia ordena dos respuestas; no certifica verdad",
        items: [
          "Preferencia — orden relativo A ≻ B para la misma entrada.",
          "Ambas pueden estar factualmente mal. El ranking solo dice cuál se prefirió.",
        ],
        sources: [ouyang],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "RLHF con PPO encadena recompensa y política",
        items: [
          "Modelo de recompensa — aprende de rankings humanos o sintéticos.",
          "PPO — optimiza la política con un término de KL hacia una política de referencia.",
        ],
        sources: [ouyang],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "DPO ajusta logits con el par elegido versus rechazado",
        items: [
          "DPO — aumenta la probabilidad relativa de la respuesta preferida frente a la rechazada respecto de una referencia.",
          "Un par que prefiere el subtotal «porque es más corto» enseña el error equivocado.",
        ],
        sources: [rafailov],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Demostraciones fijan un objetivo; los rankings eligen entre candidatos",
        viz: "sft-align",
        caption: "SFT apunta a una respuesta. Preferencias comparan dos. Confundir ambos mezcla señales.",
        sources: [ouyang, rafailov],
      },

  {
        type: "prose",
        kicker: "Comparación",
        title: "PPO pasa por recompensa explícita; DPO la evita",
        paragraphs: [
          "InstructGPT: rankings → recompensa → PPO. DPO: pérdida directa sobre el par preferido/rechazado.",
          "En ambos casos la calidad del par decide qué se refuerza. La rúbrica del curso debe etiquetar el par.",
        ],
        sources: [ouyang, rafailov],
      },

  {
        type: "prose",
        kicker: "Alternativa",
        title: "Principios escritos pueden criticar sin un ranking masivo",
        paragraphs: [
          "Bai et al. usan una constitución de principios para revisar borradores.",
          "Para extracción, «monto aprobado + evidencia + abstención» cumple un rol parecido al elegir el par correcto.",
        ],
        sources: [bai],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "El impuesto de alineación es una degradación medible en otra tarea",
        paragraphs: [
          "Tras preferencias, una tarea de control —por ejemplo aritmética simple o un campo distinto— puede empeorar.",
          "Sin conjunto de control, no puedes distinguir mejora de extracción de sobreajuste al tono complaciente.",
        ],
        sources: [{ ...ouyang, locator: "§4.2", url: "https://arxiv.org/html/2203.02155#S4.SS2" }],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Preferir la respuesta más larga premia el sesgo de longitud",
        paragraphs: [
          "Un JSON breve con 180000 correcto puede perder frente a un párrafo largo con 225000 si el etiquetador premia extensión.",
          "La etiqueta debe citar la rúbrica de campo, no la longitud.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Etiquetas A (JSON corto, 180000) frente a B (texto largo, 225000). ¿Qué debes preferir?",
        paragraphs: [
          "A) B, porque es más completa. B) A, porque cumple monto y evidencia. C) Empate: ambas son «abiertas».",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B del diagnóstico: gana el campo correcto, no la longitud",
        paragraphs: [
          "Preferir B entrenaría el fallo canónico. La rúbrica del curso elige A.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué mide un impuesto de alineación en este taller?",
        paragraphs: [
          "A) El precio del token en la API. B) Caída en una tarea de control tras el ajuste de preferencias. C) El tamaño del adaptador LoRA.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: degradación medible fuera de la tarea de preferencia",
        paragraphs: [
          "A es costo de inferencia (unidad 5). C es adaptación (unidad 3). B es el control que pide el programa.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Construye un par DPO que enseña abstención, no el subtotal",
        paragraphs: [
          "Entrada: orden con monto aprobado ausente. Preferida: null con justificación. Rechazada: copiar el subtotal.",
          "Sin ese par, DPO puede reforzar completar siempre un número.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué control aísla la etapa culpable",
        paragraphs: [
          "Trade-off: razonar más gasta tokens y latencia; no sustituye verificar el monto. La atribución exige misma plantilla, mismos documentos y un solo cambio entre corridas.",
          "Pregunta guía: ¿qué evidencia descartaría tu hipótesis favorita?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El razonamiento extendido compra pasos intermedios, no garantía",
        items: [
          "Razonamiento extendido — más tokens de inferencia antes de la respuesta final visible.",
          "Una cadena larga puede seguir copiando el subtotal con prosa confiada.",
        ],
        sources: [posttraining],
      },

  {
        type: "prose",
        kicker: "Medición",
        title: "Registra acierto por campo, latencia y tokens visibles",
        paragraphs: [
          "Si el motor expone tokens de razonamiento, sepáralos de la respuesta final. Si no, deja constancia y usa latencia y costo observables.",
          "La hipótesis debe nombrar qué cambió: formato, obediencia o fidelidad al monto 180000.",
        ],
        sources: [posttraining],
      },

  {
        type: "viz",
        kicker: "Diseño",
        title: "Aísla un solo factor entre base e instruct",
        viz: "uai08-attribution",
        caption: "Misma familia, mismos documentos, misma decodificación. Lo que resta acota la atribución a la etapa de entrenamiento.",
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Tabla mínima: monto, evidencia citada, JSON parseable",
        paragraphs: [
          "Filas: base y instruct. Columnas: folio, fecha, monto, abstención correcta. Documentos: OC-2041 y al menos un caso con campo ausente.",
          "Sin esa tabla, «se ve mejor» no es atribución.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Una explicación alternativa debe ser falseable con un control",
        paragraphs: [
          "Alternativas típicas: posición de la evidencia (unidad 1), temperatura, plantilla distinta, contaminación de la demo.",
          "Escribe qué corrida adicional descartaría cada alternativa antes de concluir «fue el SFT».",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Atribuir sin control es narrativa, no evidencia",
        paragraphs: [
          "Cambiar modelo, prompt y temperatura a la vez hace imposible saber qué etapa explica el síntoma.",
          "El taller exige un protocolo congelado antes de mirar el conjunto reservado.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Base falla formato; instruct formatea bien pero pone 225000. ¿Qué etapa miras primero?",
        paragraphs: [
          "A) Solo preentrenamiento. B) Etiquetas/demostraciones de SFT o pares de preferencia. C) El clúster de Kubernetes.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el formato mejoró; el campo sigue enseñado mal",
        paragraphs: [
          "El salto de formato apunta a SFT/preferencias. El monto incorrecto apunta a la etiqueta. A no explica el salto de formato. C es otro curso.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué entrega cierra el taller de atribución?",
        paragraphs: [
          "A) Un screenshot del chat. B) Ficha con hipótesis, controles, tabla por campo y qué falta medir. C) Un diagrama de red.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: evidencia reproducible, no una captura",
        paragraphs: [
          "El README del lab y el guion piden protocolo y resultados. A y C no atribuyen etapas.",
        ],
      },

  {
        type: "prose",
        kicker: "Entregable",
        title: "Congela el protocolo antes de ajustar otra vez",
        paragraphs: [
          "Casos piloto, criterios de aceptación, versiones, configuración, tabla base vs instruct, hipótesis y control que la falsearía.",
          "Lab: labs/08/u02/README.md. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u02.md.",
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
