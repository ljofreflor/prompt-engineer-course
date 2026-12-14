import type { Slide } from "../../../lib/slides";

const vision = {
  key: "bommasani2021foundation",
  label: "Bommasani et al. (2021)",
  locator: "§2.2",
  url: "https://arxiv.org/html/2108.07258#S2.SS2",
};
const diffusion = {
  key: "ho2020ddpm",
  label: "Ho et al. (2020)",
  locator: "§§2–3, Algs. 1–2",
  url: "https://arxiv.org/html/2006.11239#S3",
};
const memorization = {
  key: "carlini2021extracting",
  label: "Carlini et al. (2021)",
  locator: "§5, estudio sobre GPT-2",
  url: "https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting",
};

export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 08 · Unidad 7",
    title: "El canal cambia la evidencia; la defensa nombra el límite medido",
    subtitle: "Multimodalidad, difusión, riesgos del modelo y cierre · prelectura OC",
  },
  {
    type: "prose",
    kicker: "Tesis",
    title: "Una modalidad distinta no es la misma prueba",
    paragraphs: [
      "La imagen conserva columnas y alineación; el OCR puede conservar caracteres y perder la tabla. La defensa del curso elige canal, control y abstención con mediciones propias.",
      "Esta unidad cierra el modelo como artefacto. Los riesgos de sistema se nombran para no confundirlos con memorización o alucinación en los pesos.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar debes defender canal, riesgo y selección con evidencia",
    items: [
      "Comparar imagen y texto en la misma orden y registrar qué canal acierta el monto aprobado.",
      "Describir difusión directa e inversa y nombrar costo, pasos y licencia.",
      "Evaluar memorización y extracción al ajustar con datos internos sensibles.",
      "Distinguir riesgos del modelo y del sistema, y defender una selección reproducible.",
    ],
  },
  {
    type: "prose",
    kicker: "Hilo",
    title: "Mismo folio, dos canales: el curso vuelve a cobrar el monto aprobado",
    paragraphs: [
      "Corpus: labs/08/ordenes/. El lab usa labs/08/u07/orden-visual.png y orden-transcripcion.txt. La transcripción conserva caracteres; la imagen conserva la relación entre columnas.",
      "Subtotal 225000, monto aprobado 180000: si la defensa solo enseña subtotales, no cierra el hilo que arrancó en la unidad 1.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "Cada afirmación de la defensa lleva medición y límite falsable",
    items: [
      "Problema, alternativa descartada, al menos dos candidatos y condición en la que la recomendación deja de valer.",
      "Un fallo que activaría abstención o revisión humana.",
      "Configuración y resultados accesibles para reproducir.",
    ],
  },
  {
    type: "prose",
    kicker: "Arco",
    title: "Cuatro bloques, mismo ritmo: apuesta, tensión, mecanismo y lab",
    paragraphs: [
      "Bloque 1: OCR versus imagen. Bloque 2: ruido, pasos y licencia. Bloque 3: Carlini, alucinación y límites de la instrucción. Bloque 4: defensa del hilo y puente a 09–11.",
      "Guion vivo: labs/hours/guiones/08-genai-llms-u07.md.",
    ],
  },

  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Modelos multimodales",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Tienes el mismo PDF en PNG y en TXT: ¿son la misma evidencia?",
    items: [
      "orden-visual.png — layout, columnas, sello. orden-transcripcion.txt — caracteres sin tabla.",
      "La tarea sigue siendo folio, fecha y monto aprobado con evidencia. No «lo que suena razonable».",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Apuesta sin mirar el modelo: ¿qué canal salva el monto vigente?",
    paragraphs: [
      "Imagina una columna «autorizada» y otra «no solicitada» en la misma fila. El OCR puede leer una sola línea continua.",
      "Si pierdes la columna, el modelo puede copiar el ítem no pedido — el mismo fallo canónico en otro disfraz.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "OCR, codificador visual e integración no intercambian canales",
    items: [
      "OCR — reconocimiento de caracteres desde imagen; puede perder alineación, columnas y orden de lectura.",
      "Codificador visual — regiones de imagen convertidas en vectores que el modelo de lenguaje puede atender.",
      "Integración multimodal — mapear modalidades a un espacio común atendible; Bommasani §2.2 no implica que texto recupere la columna que la imagen muestra.",
    ],
    sources: [vision],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Dos entradas al mismo folio no comparten la misma geometría",
    viz: "multimodal-surface",
    caption: "Canal visual: página completa. Canal texto: transcripción OCR. Comparar en conversaciones independientes, misma instrucción.",
    sources: [vision],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "La extracción documental es el caso que más paga en producción",
    paragraphs: [
      "Fortalezas: layout simple, texto impreso, campos salientes. Límites: tablas rotas, sellos, handwriting, dos montos vecinos.",
      "Material de verificación en el lab: folio OC-027, fecha 2027-07-19, monto 48100 CLP — distinto del hilo OC-2041 en JSON, mismo tipo de error posicional.",
    ],
    sources: [vision],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Si tratas el TXT como «el documento», el LLM culpa al modelo equivocado",
    paragraphs: [
      "Primero clasificas error de canal (caracteres, orden, columna). Después evalúas extracción.",
      "Dos conversaciones, un canal por vez: mezclar imagen y transcripción en un hilo contamina la comparación.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "El OCR junta la línea autorizada con el ítem no pedido. ¿Qué pruebas primero?",
    paragraphs: [
      "A) LoRA sobre el folio. B) El canal imagen con la misma instrucción. C) Un orquestador de agentes.",
      "Elige. La respuesta sigue.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el fallo puede ser evidencia espacial, no pesos",
    paragraphs: [
      "A memorizaría un caso. C es otro curso. B aísla si la estructura de la página recupera el monto vigente.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Mide folio, fecha y monto por canal antes de hablar de difusión",
    lines: [
      "# labs/08/u07/README.md",
      "# insumos orden-visual.png y orden-transcripcion.txt",
      "# corpus labs/08/ordenes/",
      "# Guion: labs/hours/guiones/08-genai-llms-u07.md. Sin proveedor: evalúa a mano y declara qué quedó pendiente"
    ],
  },

  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — Generación de imagen y difusión",
  },
  {
    type: "prose",
    kicker: "Setup",
    title: "Este bloque no lee órdenes: compra píxeles con pasos y tiempo",
    paragraphs: [
      "Generar una imagen «parecida» a una OC no es extraer el monto aprobado. Entra al curso para leer mecanismo, licencia y procedencia.",
      "Variable del bloque: cuántos pasos de denoising compran detalle a costa de latencia y costo.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Misma semilla, 10 pasos versus 25: ¿qué ganaste por el tiempo?",
    paragraphs: [
      "Antes de mirar la salida, anota dos criterios visuales pactados — legibilidad de texto y un detalle acordado.",
      "Si cambias prompt y pasos a la vez, no sabrás qué movió la aguja.",
    ],
    sources: [diffusion],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Directo empuja señal a ruido; inverso lo deshace en muchos pasos",
    items: [
      "Proceso directo — ruido gaussiano añadido en pasos; cada t deja menos señal visible en x_t.",
      "Denoising — el modelo predice ε en una muestra ruidosa; inferencia parte de ruido puro e itera el paso inverso.",
      "Condicionamiento por texto guía la salida; el DDPM de Ho et al. ilustra el núcleo sin ese condicionamiento.",
    ],
    sources: [diffusion],
  },
  {
    type: "equation",
    kicker: "Punch",
    title: "En el paso t queda una mezcla explícita de señal y ruido",
    latex: String.raw`x_t=\sqrt{\bar{\alpha}_t}\,x_0+\sqrt{1-\bar{\alpha}_t}\,\varepsilon,\qquad \varepsilon\sim\mathcal{N}(0,I)`,
    explanation: "x_0 es la imagen limpia. ᾱ_t controla cuánta señal queda. Más pasos de inversión cuestan; no sustituyen leer una tabla.",
    sources: [diffusion],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "Del ruido a la imagen hay una escalera de pasos",
    viz: "uai08-diffusion",
    caption: "Ilustración didáctica del muestreo inverso. No es una corrida real de producto.",
    sources: [diffusion],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Ho et al. fijan entrenamiento y muestreo en los Algs. 1–2",
    paragraphs: [
      "Entrenar: muestrear t, construir x_t, predecir ε. Inferir: iterar el paso inverso desde ruido. El número de pasos es hiperparámetro de inferencia.",
      "La ficha del modelo de imagen se lee como en la unidad 4: licencia, términos del proveedor, documentación de datos.",
    ],
    sources: [diffusion],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Sin ficha de procedencia, «se ve bien» no es una defensa comercial",
    paragraphs: [
      "La ausencia de evidencia sobre datos de entrenamiento es un hallazgo que limita el uso — no un pie de foto opcional.",
      "Si no hay entorno de generación, usa la viz para el mecanismo y marca los casilleros empíricos como pendientes.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Subes de 10 a 25 pasos y cambias el prompt. ¿Atribuyes la calidad a los pasos?",
    paragraphs: [
      "A) Sí, más pasos siempre ganan. B) No: cambiaste dos factores. C) Sí, si el logo es nítido.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el laboratorio pide un solo knob a la vez",
    paragraphs: [
      "A no es medición. C es gusto. El README fija modelo, resolución, texto y semilla.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Llena tabla de pasos, semilla, latencia y criterios visuales",
    lines: [
      "# labs/08/u07/README.md. Guion: labs/hours/guiones/08-genai-llms-u07.md",
      "# Dos corridas comparables",
      "# anota qué compraste con el tiempo extra"
    ],
  },

  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Riesgos propios del modelo",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "LoRA con órdenes reales puede guardar el monto — no solo el formato",
    items: [
      "Apuesta: el adaptador aprende plantilla y también identificadores si el ejemplo fue único.",
      "Tensión: «solo monto aprobado» y la salida trae 225000; el subtotal sigue en contexto o en pesos.",
    ],
    sources: [memorization],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Escribe una guardrail en una línea — luego imagina que el modelo la ignora",
    paragraphs: [
      "Sin señal verificable por campo, la prosa coherente sigue siendo peligrosa.",
      "¿Canal, alucinación o patrón memorizado? El bloque obliga a nombrar el riesgo del modelo primero.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Memorización y alucinación son fallos distintos del artefacto",
    items: [
      "Memorización — conservar información específica de ejemplos de entrenamiento; la extracción literal es forma observable.",
      "Alucinación — salida no fiel a la fuente o no verificable; determinantes incluyen evidencia ausente, posición y entrenamiento.",
      "Instrucción robusta — no la ofrece el programa: una consigna de rechazo no impide copiar subtotal ni devolver un secreto memorizado.",
    ],
    sources: [memorization],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "El modelo puede fallar antes de que el sistema reaccione",
    viz: "risk-layers",
    caption: "Memorización y alucinación viven en el artefacto. Abstención, revisión humana y registro viven en el sistema — este curso mide el primero.",
    sources: [memorization],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "Las guardrails de prompt no sustituyen medición ni abstención",
    viz: "guardrails",
    caption: "Capas de instrucción y filtro sobre la misma política frágil. Sin señal verificable, la salida coherente sigue siendo peligrosa.",
    sources: [memorization],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Carlini et al. extrajeron texto de GPT-2 que estaba en pocos documentos",
    paragraphs: [
      "§5 muestra secuencias recuperadas presentes en el corpus. No certifica tu adaptador de la unidad 3; demuestra que la extracción es riesgo medible.",
      "Corpus del curso labs/08/ordenes/ es sintético. Con datos internos: minimizar, acotar acceso; no demostrar extracción en sala con documentos reales.",
    ],
    sources: [memorization],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Cuando falta evidencia, abstienes o escalas — no repites la consigna más fuerte",
    paragraphs: [
      "Por cada riesgo escribe señal verificable, revisor y condición de abstención. Eso ya roza Diseño de Sistemas; aquí lo declaras con nombre.",
      "El fallo 225000 vuelve: puede ser canal, alucinación o patrón enseñado — no se resuelve con «sé breve».",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "El modelo copia 225000 pese a la consigna. ¿Qué no concluyes?",
    paragraphs: [
      "A) Que la instrucción no controló el campo. B) Que hace falta evidencia o un patrón enseñado. C) Que la consigna ya es control robusto.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "C es la que no concluyes: el programa niega control robusto por instrucción",
    paragraphs: [
      "A y B son diagnósticos de unidades 1–3 y de este bloque. C contradice la tesis del curso sobre alineación y extracción.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Prepara la defensa: un hallazgo que movió la recomendación",
    lines: [
      "# labs/08/u07/README.md",
      "# plantilla labs/capstone/DESIGN.md. Guion: labs/hours/guiones/08-genai-llms-u07.md",
      "# Incluye un fallo que activaría abstención o revisión humana — sin datos personales reales"
    ],
  },

  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Defensa, proyectos y cierre",
  },
  {
    type: "prose",
    kicker: "Setup",
    title: "El tribunal no compra «se ve bien»: compra una medición que puede invertirse",
    paragraphs: [
      "Demo impresiona; defensa cierra. Mínimo narrativo: vía (u03), acceso (u04), inferencia (u05), conjunto (u06), canal (u07).",
      "OC-2041, reservada 2042 y abstención 2043 tienen que aparecer con criterio, no como anécdota.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Tienes dos minutos: ¿muestras el ranking público o el monto aprobado medido?",
    paragraphs: [
      "Una tabla MMLU no predice si copias 225000. El error que el curso siguió es campo con evidencia — no fluidez del chat.",
      "La pregunta incómoda: ¿qué número haría cambiar tu recomendación?",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Defender es evidencia reproducible, no preferencia de slide",
    items: [
      "Defensa — decisión de selección y adaptación con resultados verificables y protocolo congelado.",
      "Límite de uso — condición (calidad, latencia, costo, canal, soberanía) bajo la cual la recomendación deja de valer; debe poder falsarse.",
    ],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Cada afirmación lleva claim, medición y techo de validez",
    viz: "claim-evidence",
    caption: "Problema, alternativa descartada, candidatos comparados y la condición que invalida la recomendación.",
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "La plantilla de defensa no es decoración de portada",
    viz: "uai08-defense",
    caption: "Mismo esqueleto que claim-evidence, aplicado al hilo OC del curso.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "09 especifica, 10 diseña el sistema, 11 opera — aquí solo se nombra el puente",
    paragraphs: [
      "Curso 09: prompt ⊂ contexto, herramientas y eval harness. Curso 10: arquitectura, revisión humana, contratos.",
      "Curso 11: despliegue, observabilidad y costo en producción. Ética retoma exposición de datos. No se dictan esos objetos en esta sesión.",
    ],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "El subtotal nunca fue el monto aprobado — ni en token, ni en canal, ni en slide",
    paragraphs: [
      "Si solo muestras extracciones fáciles, el jurado no puede falsar tu elección de modelo o de vía.",
      "Un hallazgo que movió la recomendación y la medición que la invertiría: sin eso, es muestra, no defensa.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Qué pieza no puede faltar en la defensa del hilo OC?",
    paragraphs: [
      "A) Un ranking público como única prueba. B) Monto aprobado versus subtotal, medido en al menos dos candidatos. C) Un diagrama de Kubernetes.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: ese es el error que el curso persiguió siete unidades",
    paragraphs: [
      "A lo desmontó la unidad 6. C es el curso 11. B cierra u01–u07 con el contrato del corpus.",
    ],
  },
  {
    type: "prose",
    kicker: "Entregable",
    title: "La cohorte entrega DESIGN.md lleno — no el scaffold vacío",
    paragraphs: [
      "labs/capstone/DESIGN.md: alternativa descartada, dos candidatos, límite de uso y acceso para reproducir.",
      "Ensayo cruzado: una pregunta que pruebe el límite declarado con una medición hecha o un «no se midió» honesto.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Presentación del proyecto y síntesis del magíster parcial",
    lines: [
      "# labs/08/u07/README.md. Guion: labs/hours/guiones/08-genai-llms-u07.md",
      "# Cuatro preguntas del curso, una defensa: comportamiento, vía, compromiso de modelo, prueba de dominio"
    ],
  },

  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Tres papers, tres capacidades que la defensa debe poder nombrar",
    items: [
      "Bommasani et al. — cómo entra la evidencia visual al espacio del lenguaje.",
      "Ho et al. — qué ocurre al añadir ruido y al generar imagen.",
      "Carlini et al. — qué se observó en GPT-2 y qué habría que medir en el caso propio.",
    ],
    sources: [vision, diffusion, memorization],
  },
  {
    type: "prose",
    kicker: "Síntesis",
    title: "La recomendación termina donde termina la evidencia",
    paragraphs: [
      "Siete unidades para responder cuatro preguntas sin captura de chat ni ranking ajeno al dominio.",
      "Elegir canal, control y abstención con el mismo hilo OC — y saber qué enseña el curso 09 en adelante.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "El modelo como artefacto: midió, limitó, defendió",
    subtitle: "Multimodalidad · difusión · riesgo · puente a Prompt Engineering y Diseño de Sistemas",
  },
];