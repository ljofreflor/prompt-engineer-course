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
        subtitle: "Multimodalidad, difusión, riesgos del modelo y cierre · prelectura",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "Una modalidad cambia qué evidencia llega al modelo",
        paragraphs: [
          "La imagen conserva columnas, alineación y signos que el OCR puede perder. Una transcripción que mantiene caracteres y pierde columnas puede mezclar líneas autorizadas y no autorizadas.",
          "La defensa del curso elige canal, control y abstención con mediciones propias. Esta unidad estudia el modelo; los riesgos de sistema se nombran para no confundirlos.",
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
          "Distinguir riesgos del modelo y del sistema, y defender una selección con resultados reproducibles.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "El corpus de órdenes cierra el curso: mismo folio, dos canales",
        paragraphs: [
          "Corpus: labs/08/ordenes/. El lab de visión usa labs/08/u07/orden-visual.png y orden-transcripcion.txt. La transcripción conserva caracteres y pierde la relación entre columnas.",
          "El monto aprobado sigue siendo la regla. Si la defensa solo muestra subtotales correctos, no cierra el hilo.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "Cada afirmación de la defensa lleva medición y límite de uso",
        items: [
          "Problema, alternativa descartada, al menos dos candidatos y condición en la que la recomendación deja de valer.",
          "Un fallo que activaría abstención o revisión humana.",
          "Acceso a configuración y resultados para reproducir.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué conserva cada canal",
        paragraphs: [
          "Trade-off: el OCR es barato y pierde tabla. La imagen conserva estructura y cuesta un modelo que acepte visión, más tokens visuales. No son la misma evidencia aunque el folio sea el mismo.",
          "Pregunta guía: ¿el error viene de caracteres, de columnas o de la extracción?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "OCR devuelve texto, no la tabla",
        items: [
          "OCR — reconocimiento de caracteres desde la imagen. Puede perder alineación, columnas y orden de lectura.",
          "Una fila autorizada y otra no autorizada en columnas distintas puede leerse como una sola línea en el texto.",
        ],
        sources: [vision],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El codificador visual une regiones con tokens",
        items: [
          "Codificador visual — transforma regiones de la imagen en vectores que el modelo de lenguaje puede atender.",
          "La comparación pregunta qué conserva cada entrada y qué error evita en el mismo folio.",
        ],
        sources: [vision],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Espacio común no significa que imagen y texto sean intercambiables",
        items: [
          "Integración multimodal — mapear modalidades distintas a una representación que el decodificador puede atender.",
          "Bommasani et al. §2.2 describen esa unión. No implica que el OCR recupere la columna que la imagen sí muestra.",
        ],
        sources: [vision],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Imagen y transcripción son dos entradas",
        viz: "multimodal-surface",
        caption: "El canal visual ve la página. El canal texto usa la transcripción OCR. No son la misma evidencia aunque el folio sea el mismo.",
        sources: [vision],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "La extracción desde documentos es el caso de mayor demanda del bloque",
        paragraphs: [
          "No se pide generar la orden: se pide leerla. Capacidades actuales: layout simple, texto impreso, campos salientes. Límites: tablas rotas, sellos, handwriting, dos montos vecinos.",
          "El lab fija folio OC-027, fecha 2027-07-19 y monto 48100 CLP como verificación del material visual, distinto del hilo OC-2041 en JSON.",
        ],
        sources: [vision],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "La transcripción del lab pierde la relación entre las dos columnas",
        paragraphs: [
          "Labs/08/u07/orden-transcripcion.txt conserva caracteres. orden-visual.png conserva la estructura espacial. Se envía primero un canal y luego el otro, en conversaciones independientes, con la misma instrucción.",
          "Antes de ejecutar, anota qué información esperas que cada canal conserve. Después clasifica errores de caracteres, orden de lectura, asociación de columna y extracción.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Se mide folio, fecha, monto y evidencia por canal",
        paragraphs: [
          "Modelo, instrucción y regla de evaluación se mantienen cuando el sistema admite ambas entradas. Si hace falta cambiar de modelo, se registra y se limita la interpretación.",
          "El monto aprobado o vigente es el campo crítico. Un OCR que mezcla líneas autorizadas y no autorizadas produce el mismo fallo canónico del curso.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Tratar la transcripción como «el documento» oculta el error de columna",
        paragraphs: [
          "Si el texto concatena «autorizada» y el tóner no pedido, el modelo de lenguaje no «ve» la tabla: ve una línea. Culpar solo al LLM es un diagnóstico incompleto.",
          "Primero se clasifica el canal. Después la extracción.",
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
        title: "La opción B: el fallo puede ser de evidencia espacial, no de pesos",
        paragraphs: [
          "A memorizaría un caso. C es otro curso. B aísla si la estructura de la página recupera el monto vigente.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El modelo multimodal admite imagen y texto. ¿Cómo comparas canales?",
        paragraphs: [
          "A) En la misma conversación, para ahorrar contexto. B) En conversaciones independientes, misma instrucción. C) Con temperaturas distintas.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: un solo hilo mezcla evidencia y no aísla el canal",
        paragraphs: [
          "A contamina. C añade un factor. El README del lab pide conversaciones independientes.",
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
      type: "equation",
      kicker: "Punch",
      title: "En el paso t queda una mezcla explícita de señal y ruido",
      latex: String.raw`x_t=\sqrt{\bar{\alpha}_t}\,x_0+\sqrt{1-\bar{\alpha}_t}\,\varepsilon,\qquad \varepsilon\sim\mathcal{N}(0,I)`,
      explanation: "x_0 es la imagen limpia. ᾱ_t controla cuánta señal queda. Más pasos de inversión cuestan; no sustituyen leer una tabla.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es cuántos pasos compran detalle",
        paragraphs: [
          "Trade-off: más pasos suelen mejorar detalle y suben tiempo y costo. Esto es generación de imagen, no extracción de órdenes. Entra al curso para leer mecanismo, licencia y procedencia de datos.",
          "Pregunta guía: ¿qué ganaste por el tiempo adicional, con la misma semilla?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La difusión directa va de la imagen al ruido",
        items: [
          "Proceso directo — se añade ruido gaussiano en pasos a una imagen del entrenamiento. Cada paso deja menos señal visible.",
          "El entrenamiento puede construir x_t directamente y pedir al modelo que prediga el ruido ε.",
        ],
        sources: [diffusion],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La generación invierte el ruido con muchos pasos",
        items: [
          "Denoising — el modelo predice el ruido en una muestra ruidosa y un paso dados. En inferencia parte de ruido puro y aplica el paso inverso repetido.",
          "El condicionamiento por texto guía la salida; el DDPM original ilustra el mecanismo sin ese condicionamiento.",
        ],
        sources: [diffusion],
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "En el paso t queda una mezcla de señal y ruido",
        latex: String.raw`x_t=\sqrt{\bar{\alpha}_t}\,x_0+\sqrt{1-\bar{\alpha}_t}\,\varepsilon,\qquad \varepsilon\sim\mathcal{N}(0,I)`,
        explanation: "x_0 es la imagen limpia. El programa ᾱ_t controla cuánta señal queda en el paso t. Más t, menos señal. La ecuación no extrae montos: explica por qué más pasos cuestan.",
        sources: [diffusion],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Del ruido a la imagen hay una secuencia de pasos",
        viz: "uai08-diffusion",
        caption: "Ilustración didáctica. Los estados dibujados explican el mecanismo. No son una corrida real de DDPM.",
        sources: [diffusion],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Ho et al. fijan los algoritmos de entrenamiento y de muestreo",
        paragraphs: [
          "Algs. 1–2 del paper: muestrear t, construir x_t, predecir ε; en inferencia, iterar el paso inverso desde ruido. El número de pasos es un hiperparámetro de inferencia.",
          "El DDPM original no es el producto de imagen que uses en el lab. El mecanismo sí se lee ahí.",
        ],
        sources: [diffusion],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Dos corridas, misma semilla, distinto número de pasos",
        paragraphs: [
          "Mismo modelo, resolución, prompt y semilla. Por ejemplo 10 y 25 pasos cuando el modelo lo admite. Calentamiento, orden alternado, latencia total y costo si hay tarifa.",
          "Se evalúan legibilidad y dos características visuales pactadas antes. Se compara qué se ganó por el tiempo adicional.",
        ],
        sources: [diffusion],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "La ficha del modelo de imagen se lee como en la unidad 4",
        paragraphs: [
          "Licencia de pesos, términos del proveedor y qué se documenta sobre datos de entrenamiento. Si falta evidencia, la defensa lo declara.",
          "Generar una orden «parecida» a OC-2041 no es extraerla. El bloque no sustituye el canal de lectura del bloque 1.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Cambiar pasos, semilla y prompt a la vez no atribuye el efecto",
        paragraphs: [
          "Sin semilla fija, la diferencia visual no es el número de pasos. Sin ficha, no hay licencia que defender.",
          "Si no hay entorno de generación, se usa la figura de clase para el mecanismo y se marcan los casilleros empíricos como pendientes.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Subes de 10 a 25 pasos y cambia el prompt. ¿Puedes atribuir la calidad a los pasos?",
        paragraphs: [
          "A) Sí, más pasos siempre ganan. B) No: cambiaste dos factores. C) Sí, si el logo es nítido.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el laboratorio pide un solo cambio",
        paragraphs: [
          "A no es una medición. C es gusto. El README fija modelo, resolución, texto y semilla.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "La ficha no documenta procedencia de datos. ¿Qué escribe la defensa?",
        paragraphs: [
          "A) Que es seguro porque genera bien. B) Que falta evidencia de procedencia y eso limita el uso. C) Nada, no es un LLM.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la ausencia de evidencia es un hallazgo, no un detalle",
        paragraphs: [
          "A confunde calidad visual con licencia. C ignora el programa. Coincide con el filtro de fichas de la unidad 4.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué puede extraerse de los pesos",
        paragraphs: [
          "Trade-off: ajustar con datos internos puede enseñar el formato de la orden y también memorizar montos o identificadores. La instrucción no es un mecanismo de control robusto.",
          "Pregunta guía: ¿este riesgo vive en el modelo o en el sistema que lo usa?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Memorizar es guardar un ejemplo del entrenamiento",
        items: [
          "Memorización — el modelo conserva información específica de ejemplos de entrenamiento. La extracción literal es una forma observable.",
          "Carlini et al. recuperaron texto de GPT-2 presente en pocos documentos de entrenamiento. Eso demuestra posibilidad en ese escenario, no en todo modelo.",
        ],
        sources: [memorization],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Alucinación y control por instrucción no son el mismo fallo",
        items: [
          "Alucinación — salida no fiel a la fuente o no verificable. Sus determinantes incluyen evidencia ausente, posición y entrenamiento.",
          "La instrucción no es un mecanismo de control robusto: una consigna de «no inventes» no impide copiar el subtotal ni extraer un secreto memorizado.",
        ],
        sources: [memorization],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El fallo del modelo no es el único lugar para actuar",
        viz: "risk-layers",
        caption: "El modelo puede memorizar o alucinar. El sistema decide quién revisa, cuándo se abstiene y qué se registra. Este curso mide el primero; el segundo se nombra para no confundirlo.",
        sources: [memorization],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Carlini et al. extraen texto de GPT-2 que estaba en el corpus",
        paragraphs: [
          "El estudio (§5) muestra secuencias recuperadas que aparecen en pocos documentos de entrenamiento. No prueba que tu adaptador de la unidad 3 filtre OC-2041; prueba que la extracción es un riesgo medible.",
          "Consecuencia para el ajuste fino con datos internos: minimizar, acotar acceso y no asumir que «el modelo no va a repetirlo».",
        ],
        sources: [memorization],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Ajustar con órdenes reales no es el laboratorio de este curso",
        paragraphs: [
          "El corpus labs/08/ordenes/ es sintético y sin datos personales. Si un proyecto propone ajustar con datos sensibles, se justifica el uso, se minimizan los datos y se acota el acceso.",
          "Una demostración de extracción sobre datos internos no se hace en sala con documentos reales.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Cuando falta evidencia, se abstiene o escala; la consigna no basta",
        paragraphs: [
          "Una salida coherente puede inventar fecha o monto. Para cada riesgo se escribe una señal verificable, un revisor y la condición de abstención.",
          "Eso ya es borde de sistema. Aquí se declara; Diseño de Sistemas lo convierte en arquitectura.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Confiar en «no reveles datos de entrenamiento» como control",
        paragraphs: [
          "Carlini muestra extracción pese a que el modelo no está diseñado para devolver el corpus. La instrucción de rechazo es un filtro frágil.",
          "El riesgo de modelo se mitiga con menos datos sensibles en el ajuste, evaluación de extracción y abstención. El riesgo de sistema se mitiga con quién ve la salida.",
        ],
        sources: [memorization],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Proponen LoRA con órdenes reales de proveedores. ¿Qué riesgo de modelo nombras primero?",
        paragraphs: [
          "A) El color del PDF. B) Memorización y extracción de montos o identificadores. C) El DNS del clúster.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el adaptador puede guardar el ejemplo, no solo el formato",
        paragraphs: [
          "A irrelevante. C es otro curso. B es Carlini aplicado al hilo: el hecho no debería vivir en los pesos (unidad 3) y además puede extraerse.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El modelo copia 225000 pese a la consigna «usa solo el monto aprobado». ¿Qué no concluyes?",
        paragraphs: [
          "A) Que la instrucción no controló el campo. B) Que hace falta evidencia o un patrón enseñado. C) Que la consigna ya es un control robusto.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C es la que no concluyes: el programa dice que no es robusta",
        paragraphs: [
          "A y B son diagnósticos de unidades 1–3. C contradice este bloque.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Para un riesgo, escribe señal, revisor y condición de abstención",
        paragraphs: [
          "Elige memorización, alucinación de monto o pérdida de columna OCR. No uses documentos reales. Intercambia el mapa con otro equipo y ensaya una pregunta que pruebe el límite declarado.",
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
      type: "viz",
      kicker: "Punch",
      title: "Cada afirmación lleva claim, medición y techo de validez",
      viz: "claim-evidence",
      caption: "Problema, alternativa descartada, candidatos comparados y la condición que invalida la recomendación.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué evidencia sostiene la selección",
        paragraphs: [
          "Trade-off: una demo genérica impresiona y no cierra el curso. La defensa muestra conjunto, métrica, costo unitario y el límite de uso.",
          "Pregunta guía: ¿qué medición haría cambiar tu recomendación?",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Cada afirmación lleva medición y límite de uso",
        viz: "uai08-defense",
        caption: "Problema, alternativa descartada, candidatos comparados y condición en la que la recomendación deja de valer.",
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Defender es mostrar un resultado verificable, no una preferencia",
        items: [
          "Defensa — presentación de una decisión de selección y adaptación con evidencia propia reproducible.",
          "Límite de uso — condición (calidad, latencia, costo, canal, soberanía) bajo la cual la recomendación deja de valer.",
        ],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "El hilo de las órdenes vuelve: subtotal versus monto aprobado",
        paragraphs: [
          "Si la defensa solo muestra subtotales correctos y nunca el monto aprobado, no cierra el curso. OC-2041, OC-2042 reservada y OC-2043 de abstención son el mínimo narrativo.",
          "Se articula lo medido: vía (u03), aprovisionamiento (u04), inferencia (u05), conjunto propio (u06) y canal (u07).",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Se muestra el conjunto, la métrica y el costo unitario",
        paragraphs: [
          "La presentación incluye problema, adaptación, comparación de al menos dos candidatos y acceso a configuración y resultados para reproducir.",
          "Un hallazgo que movió la recomendación: por ejemplo, el fragmento que omitía el monto, el cruce fuera de capacidad, o el OCR que perdía la columna.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Los cursos siguientes operan lo que aquí se midió",
        paragraphs: [
          "En el 09 la instrucción pasa a especificación y contexto. En el 10 el límite del modelo se traduce a arquitectura y revisión humana.",
          "En el 11 entran despliegue, observabilidad y costo en producción. La ética retoma exposición de datos y decisiones de uso. Aquí no se dictan esos cursos.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Una defensa sin protocolo congelado es una demo",
        paragraphs: [
          "Sin rúbrica, sin reservado y sin la medida que invertiría la elección, el tribunal no puede falsar la recomendación.",
          "El capstone usa labs/capstone/DESIGN.md. La cohorte versiona su copia, no el scaffold vacío.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué pieza no puede faltar en la defensa del hilo OC?",
        paragraphs: [
          "A) Un ranking público como única prueba. B) El monto aprobado versus el subtotal, medido en al menos dos candidatos. C) Un diagrama de Kubernetes.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: ese es el error que el curso siguió hasta aquí",
        paragraphs: [
          "A lo desmontó la unidad 6. C es el curso 11. B cierra u01–u07.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué entrega cierra la unidad 7?",
        paragraphs: [
          "A) Una captura de chat. B) Recomendación, resultado verificable sobre dos candidatos, alternativa descartada y límite de uso. C) Solo la viz de difusión.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: coincide con la plantilla del proyecto",
        paragraphs: [
          "A y C no defienden una selección. El README de u07 apunta a labs/capstone/DESIGN.md.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Ensayen una pregunta que pruebe el límite declarado",
        paragraphs: [
          "Intercambien el mapa con otro equipo. La pregunta debe poder responderse con una medición ya hecha o con un «no se midió».",
          "Lab: labs/08/u07/README.md. Guion: labs/hours/guiones/08-genai-llms-u07.md.",
        ],
      },

  {
        type: "bullets",
        kicker: "Lecturas",
        title: "Tres papers, tres capacidades distintas",
        items: [
          "Bommasani et al. — cómo una representación visual entra al espacio del lenguaje.",
          "Ho et al. — qué ocurre al añadir ruido y al generar imagen.",
          "Carlini et al. — qué se observó en GPT-2 y qué habría que medir en el caso propio.",
        ],
        sources: [vision, diffusion, memorization],
      },

  {
        type: "prose",
        kicker: "Síntesis",
        title: "El modelo como artefacto: vía, acceso, inferencia, prueba y canal",
        paragraphs: [
          "Siete unidades para responder cuatro preguntas: qué explica el comportamiento; qué vía corresponde; qué modelo y con qué compromiso; cómo saber si basta para el dominio.",
          "La recomendación termina donde termina la evidencia. El subtotal nunca fue el monto aprobado.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "La recomendación termina donde termina la evidencia",
        subtitle: "Elegir canal, control y abstención con el mismo hilo OC del curso",
      },
];
