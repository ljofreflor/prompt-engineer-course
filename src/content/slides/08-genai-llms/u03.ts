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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué artefacto cambia",
        paragraphs: [
          "Trade-off: la instrucción es barata y reversible; no memoriza un formato nuevo. RAG trae evidencia vigente; no enseña a abstenerse. LoRA fija un patrón en los pesos; cuesta datos, evaluación y mantenimiento.",
          "Pregunta guía: ¿el monto aprobado falta en el contexto, en la consigna o en el comportamiento del modelo?",
        ],
      },

  {
        type: "bullets",
        kicker: "Caso",
        title: "OC-2041 y OC-2042 copian el mismo contraste con otros números",
        items: [
          "OC-2041: resmas 180000 · tóner no pedido 45000 · subtotal 225000 · aprobado 180000.",
          "OC-2042: cajas 70000 · flete no autorizado 26000 · subtotal 96000 · aprobado 70000.",
          "El fallo canónico es copiar el subtotal. La Eval 1 mide si el adaptador generaliza al folio nuevo.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La instrucción cambia el contexto, no los pesos",
        items: [
          "Instrucción — consigna, ejemplos y formato en el prompt; se itera sin entrenar y se revierte al cambiar la plantilla.",
          "Fija comportamiento inmediato. No incorpora un hecho que no esté en la entrada ni en los pesos ya aprendidos.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "RAG inserta evidencia externa sin alterar el modelo",
        items: [
          "RAG — recuperación más generación: fragmentos seleccionados entran al contexto antes de responder.",
          "Incorpora conocimiento vigente y trazable. No cambia el comportamiento ni los pesos. El diseño del índice pertenece a otro curso.",
        ],
        sources: [lewis, gao],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El ajuste fino altera el modelo; LoRA lo hace con pocos parámetros",
        items: [
          "Ajuste fino — actualiza parámetros con ejemplos etiquetados; sirve a formato, estilo o comportamiento sistemático.",
          "Adaptador LoRA — matrices pequeñas entrenables sobre una base congelada. No es la vía para inyectar un hecho puntual.",
        ],
        sources: [hu],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Cada vía toca un lugar distinto del artefacto",
        viz: "adapt-routes",
        caption: "Instrucción → contexto. RAG → evidencia en el prefijo. LoRA → pesos. Combinarlas es el caso habitual, no un lujo.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Lewis conecta un recuperador de pasajes con un generador",
        paragraphs: [
          "La Fig. 1 de Lewis et al. (2020) muestra pasajes de Wikipedia que condicionan la generación. El paper evalúa preguntas abiertas, no órdenes de compra.",
          "En clase el recuperador puede ser un corte manual del texto de la orden. Así se aísla el efecto de ver el monto aprobado, sin juzgar un índice.",
        ],
        sources: [lewis],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Sin el pasaje correcto, el generador no puede citar el monto",
        paragraphs: [
          "Si el fragmento de OC-2041 omite la línea de resmas y deja el subtotal, el modelo ve 225000. Eso no es un fallo de LoRA: es evidencia ausente.",
          "Gao et al. (§§1–3) organizan variantes de recuperación. Hoy basta controlar qué fragmento entra. El ranking de pasajes se retoma en Diseño de Sistemas.",
        ],
        sources: [lewis, gao],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Ajustar para memorizar un folio enseña el número, no la regla",
        paragraphs: [
          "Si el dato cambia cada mes (política de rendición, lista de ítems autorizados), el adaptador envejece. Una fuente versionada o un fragmento recuperado envejecen menos.",
          "Si lo que falta es copiar siempre el campo «monto aprobado» y abstenerse cuando falta, el SFT/LoRA puede enseñar ese patrón con ejemplos verificados.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Fine-tune para un hecho es el error más frecuente de esta unidad",
        paragraphs: [
          "Un equipo ve que el modelo no conoce el proveedor de OC-2041 y propone LoRA. El proveedor no es un comportamiento: es un dato. RAG o el documento en contexto lo traen sin tocar pesos.",
          "LoRA sobre hechos puntuales memoriza folios y olvida la regla. La Eval 1 lo detecta si OC-2042 queda fuera del entrenamiento.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El modelo ignora «monto aprobado» aunque la consigna lo nombra. ¿Qué pruebas primero?",
        paragraphs: [
          "A) Entrenar LoRA con diez folios. B) Añadir un ejemplo en la instrucción y medir. C) Desplegar un orquestador de agentes.",
          "Elige. La respuesta sigue.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la instrucción es la intervención más barata y reversible",
        paragraphs: [
          "A gasta datos y evaluación antes de saber si el contexto bastaba. C es de otro curso. B: si con un ejemplo el monto pasa a 180000, no hacía falta tocar pesos.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El PDF tiene el monto; el modelo no lo ve. ¿Qué vía corresponde?",
        paragraphs: [
          "A) LoRA para «aprender» el número. B) Hacer entrar el fragmento al contexto (corte o recuperación). C) Subir la temperatura.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: si el dato no está en el prefijo, no hay nada que adaptar",
        paragraphs: [
          "A memorizaría un folio. C cambia el muestreo, no la evidencia. B es RAG o colocación: la vía que incorpora conocimiento sin alterar el modelo.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Clasifica tres fallos de la misma orden en regla, evidencia o patrón",
        paragraphs: [
          "Fecha con formato incorrecto, monto que no llega al contexto, y confusión repetida entre folio interno y folio impreso en plantillas nuevas.",
          "Escribe qué vía cambiaría cada salida y una prueba que te haría cambiar de idea.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es la naturaleza de lo que falta",
        paragraphs: [
          "Trade-off: un árbol explícito evita el default «hagamos LoRA». Exige nombrar datos, frescura, trazabilidad, presupuesto y control. Combinar vías es el caso habitual.",
          "Pregunta guía: si la política de montos cambia el mes que viene, ¿qué parte de tu solución queda obsoleta?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El criterio primero es qué falta, no qué técnica está de moda",
        items: [
          "Naturaleza de lo que falta — conocimiento (un hecho), comportamiento (una regla) o formato (un esquema de salida).",
          "Hecho → evidencia en contexto. Comportamiento o formato repetible → instrucción o, si persiste, ajuste.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Frescura y trazabilidad deciden si el peso puede guardar el dato",
        items: [
          "Frescura — cada cuánto cambia la fuente. Un adaptador no se reentrena cada mes por una circular.",
          "Trazabilidad — poder citar el fragmento que respalda el monto. RAG conserva la cita; LoRA no.",
        ],
        sources: [gao],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Presupuesto y control limitan cuándo vale mantener un adaptador",
        items: [
          "Presupuesto — tokens de inferencia, horas de ajuste, evaluación retenida y costo de reentrenar.",
          "Control — poder versionar pesos, revertir el adaptador y reproducir la corrida. Sin eso, LoRA no es operable.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El árbol pregunta primero si el modelo ya ve la evidencia",
        viz: "uai08-adaptation-decision",
        caption: "Esquema didáctico. Si falta el fragmento, no se entrena. Si falta la regla y el contexto ya es correcto, se prueba instrucción y después LoRA.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Gao et al. separan indexación, fragmentación y reordenamiento",
        paragraphs: [
          "La encuesta (§§1–3) muestra que «RAG» nombra una familia, no un único sistema. Segmentar mal un PDF parte la línea del monto aprobado.",
          "Este curso no diseña el índice. Usa fragmentos dados para decidir si la vía de recuperación es la adecuada frente a instrucción o LoRA.",
        ],
        sources: [gao],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Política mensual versus layout anual exigen vías distintas",
        paragraphs: [
          "Si la lista de ítems autorizados cambia cada mes, una instrucción estática y un adaptador envejecen. Conviene una fuente versionada en el contexto.",
          "Si solo cambia el layout del PDF una vez al año, ejemplos de ajuste por plantilla pueden bastar, con folios reservados fuera del entrenamiento.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "La combinación habitual es instrucción más evidencia, y LoRA si el patrón persiste",
        paragraphs: [
          "Instrucción para el contrato JSON y la abstención. Fragmento para el monto vigente. LoRA solo si, con ambos, el modelo sigue fallando plantillas nuevas.",
          "Declarar la vía descartada es parte de la decisión: «no LoRA porque el dato es mensual» es un argumento, no una omisión.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Elegir LoRA porque «es más serio» no es un criterio",
        paragraphs: [
          "El árbol no ordena técnicas por prestigio. Un adaptador sobre diez ejemplos ruidosos puede empeorar el monto y degradar una tarea de control.",
          "Si no puedes nombrar el tipo de fallo, no elijas vía. Primero el diagnóstico, después el artefacto que cambia.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "La circular de montos autorizados cambia cada mes. ¿Qué no haces?",
        paragraphs: [
          "A) Versionar la circular y poner el fragmento vigente en contexto. B) Reentrenar LoRA cada mes con los folios del mes. C) Fijar la consigna de abstención.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: reentrenar por un hecho mensual no escala ni deja traza",
        paragraphs: [
          "A conserva frescura y cita. C es la regla de salida. B convierte un dato perecible en pesos y pierde el folio que lo justificaba.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué criterio te haría pasar de instrucción a LoRA en extracción de OC?",
        paragraphs: [
          "A) Que un paper reciente use LoRA. B) Que, con consigna clara y evidencia en el prefijo, falle de forma sistemática en plantillas nuevas. C) Que el JSON a veces no parsea.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: LoRA es para un patrón que el contexto no logra fijar",
        paragraphs: [
          "A no es un criterio del caso. C se arregla antes con instrucción y validación de esquema. B nombra el síntoma que el árbol reserva al adaptador.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Redacta la decisión: qué va a la fuente y qué al adaptador",
        paragraphs: [
          "Política de rendición mensual. Layout del PDF anual. Tarea: folio, fecha, monto aprobado. Escribe vía elegida, vía descartada y la prueba que invertiría la elección.",
          "Evidencia mínima: tipo de fallo, criterio decisivo y un documento con el que puntuarías.",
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
      type: "equation",
      kicker: "Punch",
      title: "El delta entrenable es un producto de bajo rango, no una matriz completa",
      latex: String.raw`W^\prime=W+\frac{\alpha}{r}BA,\qquad B\in\mathbb{R}^{d\times r},\quad A\in\mathbb{R}^{r\times k}`,
      explanation:
        "En 1024×1024, r=8 entrena 16 384 parámetros frente a más de un millón del ajuste completo. La ecuación cuenta grados de libertad, no verdad del monto.",
      sources: [hu],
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
        kicker: "Encuadre",
        title: "La variable de este bloque es cuántos parámetros se entrenan",
        paragraphs: [
          "Trade-off: LoRA baja memoria y tiempo frente al ajuste completo; el rango r limita la capacidad. Un adaptador pequeño puede aprender a copiar el subtotal si esa es la etiqueta.",
          "Pregunta guía: ¿tus ejemplos enseñan el monto aprobado o el número más visible?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "LoRA congela W y entrena dos factores de rango r",
        items: [
          "LoRA — adaptación de bajo rango: W queda congelada; el aprendizaje ocurre en B y A de rango r.",
          "A mayor r, más capacidad y más parámetros entrenables por capa adaptada. El laboratorio usa proyecciones de consulta y valor.",
        ],
        sources: [hu],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El rango r es capacidad, no una garantía de verdad",
        items: [
          "Rango r — dimensión interna de las matrices A y B. r=8 en 1024×1024 entrena 16 384 parámetros frente a más de un millón del ajuste completo.",
          "Subir r no corrige etiquetas malas. Solo da más grados de libertad para copiarlas.",
        ],
        sources: [hu],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "QLoRA guarda la base en 4 bits y entrena el adaptador",
        items: [
          "QLoRA — pesos congelados en NF4 de 4 bits, descomprimidos para el cálculo; los adaptadores se entrenan en mayor precisión.",
          "Ahorra memoria de la base. No sustituye evaluación retenida ni una tarea de control.",
        ],
        sources: [dettmers],
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "El adaptador suma un producto de bajo rango a la matriz congelada",
        latex: String.raw`W^\prime=W+\frac{\alpha}{r}BA,\qquad B\in\mathbb{R}^{d\times r},\quad A\in\mathbb{R}^{r\times k}`,
        explanation: "El ajuste completo aprendería d·k parámetros en esta proyección. LoRA aprende r·(d+k). α escala la actualización. La ecuación cuenta parámetros entrenables, no exactitud del monto.",
        sources: [hu],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "La base no se mueve; el delta cabe en dos matrices delgadas",
        viz: "lora-adapters",
        caption: "Esquema didáctico de la factorización. El ahorro real depende de cuántas capas se adaptan y de si el adaptador se fusiona en inferencia.",
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Hu et al. miden calidad y un pase de inferencia, no extracción en español",
        paragraphs: [
          "En GPT-2 Medium, secuencias de 128 tokens y lote 1, reportan 19,8 ms con ajuste completo o LoRA fusionado y 23,9 ms con un adaptador liviano no fusionado.",
          "Ese milisegundo es de esa GPU y ese pase. En el taller la comparación principal es calidad de extracción antes y después, más memoria y tiempo de entrenamiento.",
        ],
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Dettmers et al. muestran que 4 bits puede bastar si se mide calidad",
        paragraphs: [
          "QLoRA compara memoria y calidad en configuraciones concretas. El artículo no certifica tu modelo de 0,5B sobre órdenes sintéticas.",
          "Si cuantizas la base, mides las tres cosas: calidad por campo, memoria pico y tiempo. No se declara victoria por el ahorro solo.",
        ],
        sources: [dettmers],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Los datos de ajuste tienen que enseñar abstención y el campo correcto",
        paragraphs: [
          "Incluye OC-2041 con evidencia de las resmas y un caso tipo OC-2043 con monto ausente → null. Separa por folio y por plantilla.",
          "Volumen mínimo: el lab usa 24 documentos distintos de la evaluación. Calidad: si la etiqueta es 225000, LoRA aprenderá a fallar con mejor JSON.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Olvido catastrófico es bajar en una tarea que no entrenaste",
        paragraphs: [
          "Olvido catastrófico — degradación de capacidades generales o de una tarea de control tras el ajuste. Se detecta midiendo la control antes y después, con la misma decodificación.",
          "Mitigación: bajar la tasa de aprendizaje, bajar r, mezclar ejemplos de la control, o no adaptar esas capas. Sin la control, no hay evidencia de olvido.",
        ],
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El adaptador parsea JSON y escribe 225000. ¿Qué falló?",
        paragraphs: [
          "A) El rango r era demasiado bajo para «saber» el monto. B) La etiqueta o la demostración enseñaron el subtotal. C) Falta un Service Mesh.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: LoRA amplifica la señal que recibió",
        paragraphs: [
          "A confunde capacidad con verdad. C es infraestructura. B: formato correcto no implica campo correcto si el ejemplo premiaba el número visible.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Tras LoRA baja una tarea de control que no estaba en el ajuste. ¿Qué haces?",
        paragraphs: [
          "A) Declarar éxito porque el JSON mejoró. B) Registrar la regresión y revisar r, tasa y mezcla de ejemplos. C) Subir temperatura en la control.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la control es el detector de olvido, no un adorno",
        paragraphs: [
          "A ignora el programa. C no restaura capacidades. B es el protocolo del lab: una caída orienta qué hiperparámetro o qué dato tocar.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Cuenta parámetros: 1024×1024 con r=8 frente al ajuste completo",
        paragraphs: [
          "Completo: 1 048 576. LoRA: 8×(1024+1024)=16 384. Escribe qué no garantiza ese ahorro: ni el monto 180000 ni la ausencia de olvido.",
          "Si subes a r=64, recalcula y di si eso autoriza entrenar con OC-2042. (No: el folio reservado no entra aunque r crezca.)",
        ],
        sources: [hu],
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
        kicker: "Encuadre",
        title: "La variable de este bloque es un solo cambio: el adaptador",
        paragraphs: [
          "Trade-off: entrenar da un artefacto comparable; exige congelar instrucción, documentos de eval y decodificación. Si cambias tres cosas a la vez, no hay Eval 1.",
          "Pregunta guía: ¿el adaptador gana el monto en OC-2042 o solo el JSON en los folios de entrenamiento?",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "La comparación pareada congela todo salvo el adaptador",
        viz: "uai08-lora-experiment",
        caption: "Misma instrucción, mismas entradas, misma decodificación. Se puntúan documentos nuevos y una tarea de control.",
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Evaluación retenida es el folio que no vio el ajuste",
        items: [
          "Conjunto retenido — documentos, plantillas o fuentes que no entran al entrenamiento. En este curso: OC-2042.",
          "Tarea de control — ítem que no se ajustó; sirve para detectar olvido, no para inflar la métrica de la tarea objetivo.",
        ],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "La Eval 1 no mide si LoRA «es mejor»: mide si gana a la instrucción",
        paragraphs: [
          "Línea base: el mismo modelo instruct, sin adaptador, con la consigna del contrato. Tratamiento: esa base más LoRA.",
          "Si el adaptador no gana monto aprobado en el retenido, no se mantiene. Una mejora de parseo no paga el costo de versionar pesos.",
        ],
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "La tabla mínima nombra folio, campo y si la control bajó",
        paragraphs: [
          "Filas: instrucción sola y LoRA. Columnas: JSON válido, folio, fecha, monto, abstención, control. Documentos: retenido más un caso ausente.",
          "Sin esa tabla, «se ve mejor» no es la Evaluación 1 del programa.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Una regresión en la control obliga a revisar r, tasa o ejemplos",
        paragraphs: [
          "El README pide encontrar una regresión en dos tareas de control e investigar. Eso no es fracaso del taller: es el resultado que enseña el compromiso.",
          "Si la control cae y OC-2042 no mejora el monto, el adaptador no se recomienda. Se documenta y se vuelve a la instrucción.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Entrenar con OC-2042 convierte la Eval 1 en memorización",
        paragraphs: [
          "Si el folio reservado o su plantilla filtró al ajuste, el acierto no mide generalización. El protocolo se congela antes de mirar el retenido.",
          "Tampoco se cambia la temperatura solo en el brazo LoRA. Un solo factor: presencia del adaptador.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "LoRA acierta OC-2041 y falla OC-2042 con 96000. ¿Qué interpretas?",
        paragraphs: [
          "A) El adaptador memorizó el folio de entrenamiento. B) Hay que subir r hasta que acierte el reservado. C) El problema es la latencia del clúster.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A: el retenido existe para detectar ese patrón",
        paragraphs: [
          "96000 es el subtotal de OC-2042. B no autoriza mirar el test para tunear. C es otro curso. A: no generalizó la regla monto aprobado versus subtotal.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué entrega cierra la Evaluación 1?",
        paragraphs: [
          "A) Un screenshot del chat. B) Reporte con r, semilla, partición, tabla por campo, control y decisión de mantener o no el adaptador. C) Un diagrama de red.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: evidencia reproducible, no una captura",
        paragraphs: [
          "El README pide reporte identificable, un error a investigar, un costo observado y una decisión. A y C no comparan vías.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Veinte minutos de ajuste, veinticinco de comparación, quince de decisión",
        paragraphs: [
          "Inicia LoRA o el demo. Compara base y adaptador con la misma instrucción. Interpreta una mejora y una posible regresión.",
          "Lab: labs/08/u03/lora_lab.py. Corpus: labs/08/ordenes/ (OC-2042 reservada). Guion: labs/hours/guiones/08-genai-llms-u03.md.",
        ],
      },

  {
        type: "bullets",
        kicker: "Entregable",
        title: "La decisión nombra si el adaptador gana al prompt en el retenido",
        items: [
          "Modelo, adaptador, rango r, semilla, revisión de la base y partición train/eval.",
          "Por folio: JSON, monto aprobado, abstención, control. Decisión: mantener, no mantener, o reiterar con otros ejemplos.",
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
        title: "Tres vías, un criterio: qué falló primero",
        paragraphs: [
          "Instrucción para la regla inmediata. Recuperación para el hecho vigente. LoRA para el patrón que el contexto no fija. El subtotal copiado puede nacer de cualquiera de las tres si se elige mal.",
          "La siguiente unidad decide dónde opera el modelo que ya adaptaste: abierto, cerrado, costo y soberanía del dato.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "Sin tabla retenida, LoRA no gana a la instrucción",
        subtitle: "Siguiente · grados de apertura, cruce de costo y soberanía",
      },
];
