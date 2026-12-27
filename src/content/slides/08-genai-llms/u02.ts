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
        title: "¿Qué cambió entre la base y la versión ajustada?",
        items: [
          "Distingue preentrenamiento, ajuste supervisado por instrucciones (SFT) y preferencias.",
          "Comprueba si la prueba apareció en los datos y si la licencia permite reutilizarlos.",
          "Mide una posible pérdida de capacidad y controla el sesgo por longitud.",
          "Compara dos versiones de una misma familia con la misma decodificación.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "Una misma orden permite comparar dos versiones",
        paragraphs: [
          "Un modelo base aprende a continuar texto. La variante ajustada por instrucciones se entrena además con ejemplos de respuestas esperadas.",
          "En OC-2041, registra por separado si devuelve JSON, qué cifra elige y qué línea cita. ¿Qué podría cambiar aunque ambas versiones se equivoquen de monto?",
        ],
      },

  {
        type: "prose",
        kicker: "Arco",
        title: "De la predicción a la prueba de una hipótesis",
        paragraphs: [
          "Primero veremos qué continuación favorece el texto. Después cambiaremos las demostraciones y las preferencias.",
          "Al final pondrás a prueba una explicación rival. Guarda las dos salidas de cada documento para poder repetir la comparación.",
        ],
      },

  { type: "section", title: "Bloque 1", subtitle: "60 min — Preentrenamiento y corpus" },

  {
      type: "bullets",
      kicker: "Setup",
      title: "¿Qué puede aprender el modelo al continuar texto?",
      items: [
        "El subtotal de OC-2041 es $225.000 y la aprobación es de $180.000. ¿Cuál completaría «El subtotal es…»?",
        "El objetivo de preentrenamiento premia predecir lo escrito. Una respuesta aislada no revela qué consignas aparecieron en el corpus.",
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
      title: "La misma cifra puede ser correcta para otra pregunta",
      paragraphs: [
        "Pide primero el subtotal y después el monto aprobado. Si ambas salidas dicen $225.000, ¿cuál se puede aceptar?",
        "Registra el error. Para investigarlo necesitarás controlar la entrada y revisar si la prueba ya figuraba en el entrenamiento.",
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
        title: "Cada token aporta a la pérdida",
        viz: "uai08-next-token-loss",
        caption: "Compara las tres probabilidades. ¿Qué posición penaliza más al modelo y por qué?",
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
        title: "Copiar el subtotal admite varias explicaciones",
        paragraphs: [
          "Completar «El subtotal es» con $225.000 es correcto para OC-2041. Usar ese importe como aprobación cambia lo que se afirma.",
          "¿Sigue el modelo el rótulo, la posición o la cifra? Conserva el documento y prueba una intervención a la vez.",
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
        title: "¿Qué indicio apunta a contaminación de la prueba?",
        paragraphs: [
          "A) Un modelo entrenó con las soluciones de prueba. B) Ambos usan la misma plantilla de salida. C) La temperatura varía entre corridas.",
          "Elige y propón una partición que permita comprobarlo.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · Las soluciones ya estaban en los datos",
        paragraphs: [
          "Ver la solución durante el entrenamiento puede inflar el resultado. La temperatura cambia la comparación por otra vía.",
          "Separa documentos por fuente, elimina duplicados y repite con casos inéditos.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo probar si el modelo sigue el rótulo «subtotal»?",
        paragraphs: [
          "A) Pedir JSON en vez de prosa. B) Repetir la orden sin cambios. C) Intercambiar las cifras entre rótulos.",
          "En OC-2041 el subtotal es $225.000. Predice qué ocurriría si solo cambias las cifras de lugar.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · El rótulo y la cifra se separan",
        paragraphs: [
          "Si sigue el subtotal, ahora devolverá $180.000. Si repite la cifra original, seguirá en $225.000.",
          "Para distinguir el rótulo de la posición, cambia el orden de las filas en otra prueba.",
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
        title: "Una demostración también puede enseñar un error",
        paragraphs: [
          "El ajuste supervisado aumenta la probabilidad de las respuestas de ejemplo. Si se premia el subtotal como aprobación, hay riesgo de reforzar ese error.",
          "Revisa el valor y la cita de cada demostración. ¿Qué cambiarías antes de ajustar?",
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
        title: "¿Puedes reutilizar las respuestas del maestro?",
        items: [
          "La destilación entrena a un modelo para imitar señales de otro. Una etiqueta equivocada puede propagarse.",
          "Comprueba la cifra y anota origen, versión, fecha y cláusula que permite o restringe usar las salidas para entrenar. Si falta, deja la autorización pendiente.",
        ],
        sources: [ouyang, posttraining],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "¿Qué cambia tras el ajuste?",
        viz: "posttrain-pipeline",
        caption: "Sigue el cambio de señal. El texto da paso a las demostraciones y luego a las preferencias.",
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
        title: "¿Qué demuestra un JSON válido con el subtotal?",
        paragraphs: [
          "A) El ajuste usó una etiqueta falsa. B) La plantilla de chat causó el error. C) El formato pasa y el campo falla.",
          "Indica qué dato pedirías antes de atribuirlo al ajuste.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · La sintaxis se comprueba por separado",
        paragraphs: [
          "El analizador acepta el JSON. La orden autoriza $180.000 y la salida dice $225.000. Varias causas son compatibles.",
          "Revisa las etiquetas y compara versiones con la plantilla fija.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo separar una mejora de formato de una de monto?",
        paragraphs: [
          "A) Contar solo respuestas válidas. B) Puntuar sintaxis y monto por documento. C) Medir solo donde ambas salidas son JSON.",
          "Elige un denominador y explica qué harías con la prosa.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Cada orden conserva dos resultados",
        paragraphs: [
          "Registra si se puede leer el JSON y si el monto declarado coincide con la fuente. Marca las cifras ambiguas según una regla previa.",
          "Filtrar solo los JSON válidos puede borrar los casos cuyo formato cambió.",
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
        title: "¿Una demostración o un par?",
        viz: "sft-align",
        caption: "Una demostración propone una salida. Una preferencia compara dos. ¿Qué aprende cada modelo?",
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
        title: "Una mejora puede coincidir con pérdidas en otra tarea",
        paragraphs: [
          "El impuesto de alineación es una caída de capacidad tras el ajuste por preferencias. Para buscarla, mide fechas en un conjunto de control antes y después.",
          "Conserva versiones, casos, plantilla y puntuación por documento. Si cambian varias etapas a la vez, limita la conclusión a la diferencia observada.",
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
        title: "La respuesta larga gana más votos. ¿Qué aísla la longitud?",
        paragraphs: [
          "A) Variar extensión manteniendo monto y respaldo. B) Añadir citas solo a la larga. C) Cambiar monto y extensión juntos.",
          "Diseña el par y explica cómo controlarías la posición.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · El mismo dato admite dos extensiones",
        paragraphs: [
          "Ambas versiones deben citar la misma línea y devolver $180.000. Alterna el orden y conserva el formato exigido.",
          "Si cambia la preferencia al añadir palabras redundantes, investiga el sesgo.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué indicaría una pérdida de capacidad tras alinear?",
        paragraphs: [
          "A) Más palabras en el mismo caso. B) Menos aciertos en una tarea de control fija. C) Menor preferencia por una respuesta sin respaldo.",
          "Indica la comparación necesaria para medir la caída.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · El control compara antes y después",
        paragraphs: [
          "Si el mismo conjunto de fechas baja de 18 a 14 aciertos sobre 20, hay cuatro aciertos menos en ese control. Mantén instrucciones y decodificación.",
          "Repite con más datos antes de generalizar o atribuir la caída a una etapa.",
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
        title: "¿Qué resultado descartaría tu explicación?",
        paragraphs: [
          "Cambiar el presupuesto de razonamiento puede afectar el tiempo y la respuesta. Mantén constantes los documentos y la plantilla.",
          "Predice qué pasará si cambias una sola condición. Contrasta esa predicción con otra causa posible.",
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
        title: "Aísla una sola diferencia",
        viz: "uai08-attribution",
        caption: "Fija familia, casos y decodificación. Si cambia la plantilla, ¿qué otra explicación queda abierta?",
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
        title: "Dos explicaciones predicen montos diferentes",
        paragraphs: [
          "Recorte de aula de OC-2041. Primera línea «Subtotal $225.000». Segunda línea «Monto aprobado $180.000». Ambas versiones copian el subtotal.",
          "Una hipótesis es copiar la primera cifra. Otra es seguir el rótulo «subtotal». Escribe una predicción para cada hipótesis al invertir las líneas.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Ambas versiones copian $225.000. ¿Qué distingue dos causas?",
        paragraphs: [
          "A) Permutar filas conservando cada rótulo con su cifra. B) Cambiar modelo y consigna. C) Pedir JSON sin mover las filas.",
          "La base escribe prosa y la ajustada entrega JSON. ¿Qué mejoró? Contrasta copiar la primera cifra con seguir «subtotal».",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · Las hipótesis predicen cifras diferentes",
        paragraphs: [
          "Con la aprobación primero y el subtotal después, copiar la primera cifra da $180.000. Seguir «subtotal» mantiene $225.000.",
          "Mejoró el formato. La intervención permite separar las explicaciones del error de monto.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué conservarías para intentar refutar la explicación?",
        paragraphs: [
          "A) Solo la respuesta ganadora y su costo. B) Solo el promedio del modelo ajustado. C) Ambas salidas, versiones, casos y un control previsto.",
          "Nombra un resultado que te haría retirar tu hipótesis.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · El registro permite repetir la comparación",
        paragraphs: [
          "Si al fijar la plantilla desaparece la diferencia, revisa la atribución al cambio de pesos. Guarda lo que falló y las condiciones de cada corrida.",
          "Una media oculta qué casos cambiaron y una sola salida impide reconstruir el contraste.",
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
