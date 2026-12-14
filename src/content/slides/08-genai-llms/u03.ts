import type { Slide } from "../../../lib/slides";

const lewis = {
  key: "lewis2020rag",
  label: "Lewis et al. (2020)",
  locator: "Fig. 1 y §§2–3",
  url: "https://arxiv.org/html/2005.11401",
};
const gao = {
  key: "gao2024ragsurvey",
  label: "Gao et al. (2024)",
  locator: "§§1–3",
  url: "https://arxiv.org/abs/2312.10997",
};
const hu = {
  key: "hu2022lora",
  label: "Hu et al. (2022)",
  locator: "§§4.1–4.2 y Tabla 1",
  url: "https://arxiv.org/html/2106.09685",
};
const dettmers = {
  key: "dettmers2023qlora",
  label: "Dettmers et al. (2023)",
  locator: "§§3–4",
  url: "https://arxiv.org/html/2305.14314",
};

export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 08 · Unidad 3",
    title: "Instrucción, recuperación y LoRA no corrigen el mismo fallo",
    subtitle: "Vías de adaptación y criterio de decisión · prelectura",
  },
  {
    type: "prose",
    kicker: "Tesis",
    title: "Elegir la vía es diagnosticar qué falta: regla, evidencia o patrón",
    paragraphs: [
      "La instrucción cambia el contexto inmediato. La recuperación incorpora un fragmento sin tocar pesos. LoRA altera el modelo para un comportamiento repetible. No hay un orden de sofisticación: hay un diagnóstico.",
      "Esta unidad estudia el modelo como artefacto. RAG entra solo como vía de adaptación, no como arquitectura de sistemas.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar debes justificar la vía frente a las otras dos",
    items: [
      "Determinar si falta regla, evidencia o repetición y elegir instrucción, RAG o LoRA.",
      "Reconocer cuándo el ajuste fino es la vía inadecuada para inyectar un hecho.",
      "Preparar datos LoRA con evaluación retenida e implementar un adaptador de bajo rango.",
      "Comparar calidad, memoria y tiempo contra la misma tarea resuelta por instrucción.",
    ],
  },
  {
    type: "prose",
    kicker: "Hilo",
    title: "Eval 1 reserva OC-2042; el taller no la usa para entrenar",
    paragraphs: [
      "Corpus: labs/08/ordenes/. OC-2041 enseña el contraste subtotal 225000 / monto aprobado 180000. OC-2042 repite el contraste (96000 / 70000) y queda fuera del ajuste.",
      "OC-2043 exige abstención: no hay monto aprobado. Entrenar con el folio reservado invalida la Eval 1.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "JSON válido con el subtotal sigue siendo un fallo",
    items: [
      "La tarea pide folio, fecha y monto aprobado, cada uno con evidencia en el texto.",
      "Si el campo no es verificable, la salida es null, no una suposición.",
      "Una mejora de formato sin ganar el monto no justifica mantener el adaptador.",
    ],
  },
  {
    type: "prose",
    kicker: "Arco",
    title: "Cuatro bloques: Setup, tensión, punch, callback — y un diagnóstico",
    paragraphs: [
      "Bloque 1: qué toca cada vía. Bloque 2: árbol de decisión. Bloque 3: LoRA y QLoRA. Bloque 4: Eval 1 — instrucción frente a adaptador en documentos retenidos.",
      "Guion vivo: labs/hours/guiones/08-genai-llms-u03.md.",
    ],
  },

  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Qué modifica cada vía",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "El modelo devuelve 225000; el contrato pide 180000 — y hay tres botones",
    items: [
      "OC-2041: resmas 180000, tóner 45000, subtotal 225000, aprobado 180000.",
      "Instrucción, fragmento en contexto o adaptador LoRA: cada uno promete arreglarlo.",
      "La pregunta no es cuál suena más «pro», sino qué artefacto estaba mal.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Imagina la reunión: «No conoce el proveedor — hagamos fine-tune»",
    paragraphs: [
      "El proveedor está en el PDF. El fallo canónico es copiar el subtotal, no olvidar un nombre.",
      "Si eliges la vía equivocada, puedes gastar una semana entrenando para memorizar un folio que la Eval 1 ni siquiera vio.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Tres vías, tres lugares del artefacto — ninguna es «la más avanzada»",
    items: [
      "Instrucción — consigna, ejemplos y esquema en el prompt; reversible sin tocar pesos.",
      "RAG — fragmentos recuperados entran al prefijo; trae hechos vigentes, no cambia comportamiento.",
      "Ajuste fino / LoRA — actualiza pesos (o un delta pequeño) para formato, estilo o reglas repetibles.",
    ],
    sources: [lewis, hu],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La instrucción toca el contexto; RAG el prefijo; LoRA los pesos",
    viz: "adapt-routes",
    caption:
      "Combinar vías es el caso habitual. El error frecuente es LoRA cuando solo faltaba evidencia en el prefijo.",
  },
  {
    type: "viz",
    kicker: "Teoría",
    title: "Lewis acopla recuperador y generador: el pasaje condiciona la respuesta",
    viz: "rag-pipeline",
    caption:
      "Fig. 1 de Lewis et al. (2020). En clase el «recuperador» puede ser un corte manual de la orden — así se aísla ver el monto sin diseñar un índice.",
    sources: [lewis],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Si el fragmento omite la línea de resmas, ningún adaptador inventa 180000",
    paragraphs: [
      "Eso no es un fallo de LoRA: es evidencia ausente. RAG o colocar el texto correcto en contexto es la vía.",
      "Fine-tune para un hecho puntual memoriza folios; OC-2042 existe para atrapar exactamente ese atajo.",
    ],
    sources: [lewis, gao],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "El PDF tiene el monto; el modelo no lo ve en el prefijo. ¿Qué pruebas primero?",
    paragraphs: [
      "A) LoRA con diez folios. B) Hacer entrar el fragmento correcto al contexto. C) Subir la temperatura.",
      "Elige antes de pasar.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: sin evidencia en el prefijo no hay nada que los pesos «recuerden» bien",
    paragraphs: [
      "A gasta datos antes de saber si el contexto bastaba. C mezcla decodificación con recuperación. B es RAG o colocación: conocimiento sin alterar el modelo.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Registra la línea base por instrucción sobre OC-2041 — sin entrenar aún",
    lines: [
      "$ make lab-08-u03",
      "# labs/08/u03/lora_lab.py --demo",
      "# corpus labs/08/ordenes/oc-2041.json. No uses OC-2042 en el ajuste",
      "# Métrica: JSON parseable, monto aprobado, evidencia, abstención. Guion: labs/hours/guiones/08-genai-llms-u03.md"
    ],
  },

  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — El árbol de decisión",
  },
  {
    type: "prose",
    kicker: "Setup",
    title: "Antes del nombre de la técnica, nombra el tipo de hueco",
    paragraphs: [
      "¿Falta un hecho, una regla de salida o un patrón que se repite en plantillas nuevas?",
      "Hecho que cambia cada mes y trazable → evidencia versionada. Regla en el prompt → instrucción. Patrón persistente con contexto ya correcto → LoRA.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "La circular de montos cambia el primer día de cada mes",
    paragraphs: [
      "Tu jefe pide LoRA «para que quede en el modelo». Reentrenar cada mes convierte un dato perecible en pesos sin cita al folio.",
      "El árbol existe para decir «no» con argumento, no para rankear técnicas por prestigio.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Frescura, trazabilidad y presupuesto cortan el default «entrenemos»",
    items: [
      "Frescura — cada cuánto cambia la fuente; un adaptador no sustituye una circular mensual.",
      "Trazabilidad — poder citar el fragmento del monto; RAG conserva la cita, LoRA no.",
      "Presupuesto y control — tokens, horas de ajuste, evaluación retenida y poder revertir pesos.",
    ],
    sources: [gao],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Si el modelo no ve el fragmento, entrenar es saltarse el primer nodo",
    viz: "uai08-adaptation-decision",
    caption:
      "Esquema didáctico. Evidencia en prefijo → prueba instrucción → LoRA solo si el patrón persiste. Declarar la vía descartada cuenta.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Gao et al. recuerdan que «RAG» es familia — segmentar mal parte el monto",
    paragraphs: [
      "La encuesta (§§1–3) separa indexación, fragmentación y reordenamiento. Una línea partida puede dejar solo el subtotal visible.",
      "Este curso no diseña el índice: usa fragmentos dados para decidir si recuperación basta frente a instrucción o LoRA.",
    ],
    sources: [gao],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "La combinación habitual es consigna + fragmento vigente + LoRA solo si sobra fallo",
    paragraphs: [
      "Instrucción para contrato JSON y abstención. Fragmento para el monto del mes. Adaptador solo si, con ambos, falla la plantilla nueva.",
      "«No LoRA porque el dato es mensual» es decisión completa, no omisión.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Política mensual de ítems autorizados. ¿Qué no haces?",
    paragraphs: [
      "A) Versionar la circular en el contexto. B) Reentrenar LoRA cada mes con los folios del mes. C) Fijar la consigna de abstención cuando falte campo.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: reentrenar por un hecho mensual no escala ni deja traza al folio",
    paragraphs: [
      "A conserva frescura y cita. C es regla de salida. B premia el número visible del mes en los pesos y envejece al día siguiente.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "En el demo, etiqueta cada error: consigna, evidencia o patrón",
    lines: [
      "$ make lab-08-u03",
      "# labs/08/u03/lora_lab.py --demo. Anota si el fallo se arreglaría sin tocar pesos",
      "# Guion: labs/hours/guiones/08-genai-llms-u03.md"
    ],
  },

  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Ajuste fino eficiente en parámetros",
  },
  {
    type: "prose",
    kicker: "Setup",
    title: "LoRA entra cuando el contexto ya es correcto y el fallo se repite igual",
    paragraphs: [
      "No para inyectar el proveedor de marzo. Sí para dejar de copiar el subtotal en plantillas nuevas, con ejemplos que enseñan monto aprobado y null.",
      "Pregunta guía: ¿tus etiquetas premian 180000 o el número más grande del PDF?",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "El adaptador devuelve JSON perfecto con 225000 — aplausos en la demo, fallo en producción",
    paragraphs: [
      "Formato correcto no es campo correcto. LoRA amplifica la señal que recibió en los datos.",
      "Subir el rango r no corrige una etiqueta que enseñó el subtotal.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "LoRA congela W; QLoRA comprime la base y entrena el delta",
    items: [
      "LoRA — matrices B y A de rango r sobre capas congeladas; a mayor r, más capacidad y más parámetros.",
      "QLoRA — base en 4 bits (NF4), adaptadores en mayor precisión; ahorra memoria, no sustituye eval retenida.",
      "Olvido catastrófico — caída en una tarea de control no incluida en el ajuste; se mide antes y después.",
    ],
    sources: [hu, dettmers],
  },
  {
    type: "equation",
    kicker: "Punch",
    title: "El delta entrenable es un producto de bajo rango, no una matriz completa",
    latex: String.raw`W^\prime=W+\frac{\alpha}{r}BA,\qquad B\in\mathbb{R}^{d\times r},\quad A\in\mathbb{R}^{r\times k}`,
    explanation:
      "En 1024×1024, r=8 entrena 16 384 parámetros frente a más de un millón del ajuste completo. La ecuación cuenta grados de libertad, no verdad del monto.",
    sources: [hu],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La base no se mueve; el comportamiento nuevo vive en dos matrices delgadas",
    viz: "lora-adapters",
    caption:
      "Esquema didáctico Hu et al. El laboratorio adapta proyecciones de consulta y valor sobre Qwen2.5-0.5B-Instruct.",
    sources: [hu],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Hu y Dettmers miden parámetros y memoria — tú mides monto y control",
    paragraphs: [
      "Hu et al. reportan milisegundos de inferencia en una GPU concreta; el taller prioriza monto aprobado en retenido y regresión en tareas de control.",
      "QLoRA compara 4 bits y calidad en configuraciones del paper; si cuantizas, registras calidad, memoria pico y tiempo — no solo el ahorro.",
    ],
    sources: [hu, dettmers],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Veinticuatro documentos distintos de la eval — y OC-2043 enseña null, no adivinar",
    paragraphs: [
      "Mezcla plantillas, separa por folio, incluye abstención. Si la etiqueta dice 225000, LoRA aprenderá a fallar con mejor ortografía.",
      "OC-2042 sigue fuera del ajuste aunque subas r a 64.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Tras LoRA baja una tarea de control que no estaba en el ajuste. ¿Qué haces?",
    paragraphs: [
      "A) Declarar éxito porque el JSON mejoró. B) Registrar la regresión y revisar r, tasa y mezcla de ejemplos. C) Subir temperatura solo en la control.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: la control es el detector de olvido — no un adorno del README",
    paragraphs: [
      "A ignora el programa. C no restaura capacidades. B es el protocolo: la caída orienta hiperparámetro o dato.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "--train adapta; --demo no exige GPU en sala",
    lines: [
      "$ make lab-08-u03",
      "# labs/08/u03/README.md y labs/08/u03/lora_lab.py. Corpus de ajuste distinto de OC-2042",
      "# Guion: labs/hours/guiones/08-genai-llms-u03.md"
    ],
  },

  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Taller (Evaluación 1)",
  },
  {
    type: "prose",
    kicker: "Setup",
    title: "Eval 1 congela un solo factor: ¿está el adaptador o no?",
    paragraphs: [
      "Misma instrucción, mismas entradas, misma decodificación. Cambias la presencia de LoRA y nada más.",
      "Si entrenas con OC-2042, la comparación deja de medir generalización.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "LoRA acierta todos los folios del entrenamiento y escribe 96000 en el retenido",
    paragraphs: [
      "96000 es el subtotal de OC-2042, no el monto aprobado 70000. Subir r mirando el test invalida el protocolo.",
      "La pregunta no es «¿LoRA es mejor?» sino «¿gana a la instrucción en el folio que no vio el ajuste?»",
    ],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Dos brazos, una tabla: instrucción sola frente a base más adaptador",
    viz: "uai08-lora-experiment",
    caption:
      "Puntúa JSON, folio, fecha, monto aprobado, abstención y tarea de control. Mejor parseo sin mejor monto → no mantener el adaptador.",
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Retenido y control hacen que la Eval 1 sea evidencia, no vibes",
    items: [
      "Conjunto retenido — documentos que no entraron al entrenamiento; aquí OC-2042 y su plantilla.",
      "Tarea de control — ítem no ajustado; detecta olvido, no infla la métrica de extracción.",
    ],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "La línea base es el mismo instruct sin adaptador — el tratamiento suma LoRA",
    paragraphs: [
      "Si el adaptador no gana monto aprobado en el retenido, no se mantiene por estética del JSON.",
      "El entregable es tabla por campo y decisión explícita: mantener, descartar o reiterar con otros ejemplos.",
    ],
    sources: [hu],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Antes de entrenar, completa la frase: «Falta …; por eso …; descarto … porque …»",
    paragraphs: [
      "Sin esa frase no hay Eval 1 — hay un checkpoint entrenado por inercia.",
      "La unidad 4 después pregunta dónde corre el artefacto y con qué licencia.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Instrucción sola acierta el monto; LoRA solo mejora el parseo. ¿Mantienes el adaptador?",
    paragraphs: [
      "A) Sí, porque LoRA «se ve más serio». B) No: no gana el campo que el contrato puntúa. C) Sí, si r=64.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el adaptador se justifica en el retenido, no en el brillo del JSON",
    paragraphs: [
      "A y C no son criterios del árbol. El README pide decidir con la tabla por folio y registrar costo observado.",
    ],
  },
  {
    type: "terminal",
    kicker: "Eval 1",
    title: "Veinte minutos de ajuste, veinticinco de comparación, quince de decisión",
    lines: [
      "$ make lab-08-u03",
      "$ python labs/08/u03/lora_lab.py",
      "# corpus labs/08/ordenes/ — OC-2042 reservada",
      "# compara base vs adaptador: mejora y regresión",
      "# entregable: modelo, r, semilla, partición, tabla por campo",
    ],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "RAG y LoRA anclan las dos vías que no son instrucción",
    items: [
      "Lewis et al. (2020) — recuperador más generador; Fig. 1.",
      "Hu et al. (2022) — factorización de bajo rango y costo de parámetros.",
    ],
    sources: [lewis, hu],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "QLoRA y el panorama de recuperación no sustituyen el diagnóstico",
    items: [
      "Dettmers et al. (2023) — pesos en 4 bits, adaptadores entrenables.",
      "Gao et al. (2024), §§1–3 — variantes de RAG; el índice no se diseña aquí.",
    ],
    sources: [dettmers, gao],
  },
  {
    type: "prose",
    kicker: "Síntesis",
    title: "Tres vías, un criterio: qué falló primero en el artefacto",
    paragraphs: [
      "Instrucción para la regla inmediata. Recuperación para el hecho vigente. LoRA para el patrón que el contexto no fija.",
      "El subtotal copiado puede nacer de elegir mal la vía — no de «mala suerte» del modelo.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin tabla retenida, LoRA no gana a la instrucción",
    subtitle: "Siguiente · grados de apertura, cruce de costo y soberanía",
  },
];