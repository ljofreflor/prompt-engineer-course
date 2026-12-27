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
        title: "Dos preguntas distintas para dos órdenes",
        paragraphs: [
          "En OC-2041 buscamos el monto aprobado. En la práctica visual, OC-027, buscamos el total vigente entre dos columnas. ¿Qué rótulo autoriza cada elección?",
          "Para comparar los canales usa solo la imagen y la transcripción de OC-027. Guarda cada predicción antes de abrir la pauta.",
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
        title: "¿Qué evidencia respalda una decisión?",
        paragraphs: [
          "Compara texto e imagen en la misma orden. Después modifica los pasos de difusión y analiza qué riesgos requieren intervención humana.",
          "Prepara la defensa antes de clase. En el bloque final reservamos 48 minutos a los equipos y 12 a la síntesis.",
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
      title: "¿Qué información pierde una tabla al leerla por filas?",
      items: [
        "OC-027 tiene una columna de cotización anterior y otra de orden vigente. La transcripción conserva el texto sin su geometría.",
        "En los dos canales pide folio, fecha de emisión, total vigente y respaldo. ¿Qué dato depende más de la columna?",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿En qué canal sería más fácil confundir los montos?",
      paragraphs: [
        "Imagina dos rótulos seguidos de dos cifras. Antes de ver el resultado, dibuja la relación que se pierde cuando las columnas desaparecen.",
        "Registra una predicción para cada canal. ¿Qué fragmento o región la refutaría?",
      ],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "¿Dónde apareció el primer error de lectura?",
      paragraphs: [
        "Compara caracteres, orden de lectura y columna con la imagen. Si la entrada ya perdió la asociación, registra la pérdida antes de puntuar la extracción.",
        "Usa dos conversaciones independientes. Una respuesta anterior podría servir de pista.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Compara lo que conserva cada canal",
        paragraphs: [
          "La transcripción permite buscar cadenas. La imagen conserva la posición y exige que el modelo procese información visual.",
          "Fija modelo, instrucción y parámetros. ¿Qué parte de la diferencia se podría atribuir al canal si también cambias de modelo?",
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
        title: "Pauta de OC-027 · ¿A qué columna pertenece cada monto?",
        paragraphs: [
          "La orden vigente muestra emisión el 19 de julio de 2027 y total de $48.100. Los $44.200 son de la cotización anterior. Marca las dos regiones.",
          "En OC-2041 el monto aprobado es $180.000. Esa cifra solo sirve para comprobar el caso anterior del curso.",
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
        title: "Puntúa cada campo con la región que lo justifica",
        paragraphs: [
          "Guarda modelo, versión, instrucción, configuración y salida por canal. Si cambias de modelo, limita la conclusión a las dos configuraciones.",
          "Comprueba folio, emisión y total vigente. ¿Qué respaldo permite descartar la cotización anterior?",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Copiar todos los dígitos aún permite elegir mal",
        paragraphs: [
          "Si el sistema lee $44.200 y $48.100 pero devuelve la primera cifra, revisa la asociación con la columna «Orden vigente».",
          "Restaura solo los encabezados junto a cada valor. ¿Cambió la extracción?",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "La transcripción mezcla columnas. ¿Cómo localizas el fallo?",
        paragraphs: [
          "A) Revisar la región y alinearla con el texto. B) Cambiar de modelo y de formato. C) Contar solo caracteres erróneos.",
          "Explica cómo pueden estar bien todos los dígitos y fallar el importe.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · La posición vincula una cifra con su rótulo",
        paragraphs: [
          "En OC-027 la cotización anterior dice $44.200 y la orden vigente $48.100. La lectura por filas conserva cifras y pierde agrupaciones.",
          "Marca ambas regiones y comprueba cuál respalda el campo solicitado.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo comparas imagen y texto de OC-027?",
        paragraphs: [
          "A) Reutilizar el hilo que ya contiene la respuesta. B) Dar una pista adicional solo al texto. C) Usar sesiones nuevas, el mismo modelo y consigna.",
          "Nombra un factor que invalidaría atribuir la diferencia al canal.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · Cada sesión recibe una sola versión",
        paragraphs: [
          "Un historial compartido deja que la segunda respuesta copie la primera. Cambiar de modelo introduce otra diferencia.",
          "Guarda las entradas y el respaldo por campo. Alterna el orden al repetir.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Guarda los dos resultados de OC-027",
        lines: [
          "# labs/08/u07/README.md · OC-027",
          "# orden-visual.png y orden-transcripcion.txt",
          "# Dos sesiones, un mismo modelo y la misma instrucción",
          "# Sin proveedor, registra la revisión manual y deja la medición pendiente.",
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
        title: "Del ruido a la imagen",
        viz: "uai08-diffusion",
        caption: "Los dibujos ilustran pasos de difusión. ¿Qué dato exige una corrida real para poder medirlo?",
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
        title: "Modifica los pasos y conserva la semilla",
        paragraphs: [
          "Mantén fijos modelo, texto, resolución, semilla y planificador. Alterna el orden de las dos configuraciones tras el calentamiento.",
          "Compara tiempo, costo y criterios visuales acordados. Cita licencia y procedencia documentada. Si falta el entorno, deja las mediciones pendientes.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Cambiaste los pasos y la consigna. ¿Cómo aíslas los pasos?",
        paragraphs: [
          "A) Comparar únicamente las imágenes iniciales. B) Repetir con texto y semilla fijos. C) Cambiar también el planificador.",
          "Especifica qué medirás antes de mirar las imágenes.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Solo se altera el número de pasos",
        paragraphs: [
          "Fija modelo, resolución, consigna, planificador y semilla. Compara 10 y 25 pasos si el modelo los admite.",
          "Registra tiempo, costo y dos criterios visuales acordados. Repite por pares con otras semillas si vas a generalizar.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué haces si falta la procedencia de los datos?",
        paragraphs: [
          "A) Dejar el origen sin verificar y pedir documentación. B) Inferirla de la licencia de pesos. C) Asumirla por el estilo de la imagen.",
          "Distingue la restricción observada de lo que queda por averiguar.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · La ficha delimita lo que puedes afirmar",
        paragraphs: [
          "Cita la versión y separa permisos de uso, términos del servicio e información sobre datos. Las imágenes por sí solas no documentan el origen.",
          "Indica si la decisión debe esperar esa información y quién la revisará.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "¿Qué cambia al pasar de 10 a 25 pasos?",
        lines: [
          "# labs/08/u07/README.md · Comparar pasos de difusión",
          "# Guarda semilla, configuración, tiempo y costo por intento.",
          "# Evalúa legibilidad y dos atributos acordados. Adjunta la ficha de uso.",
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
        title: "¿Quién revisa el resultado?",
        viz: "risk-layers",
        caption: "El modelo puede inventar un monto. El sistema decide cuándo derivar a revisión. Define una señal.",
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
        title: "¿Qué riesgo investigar al ajustar con órdenes internas?",
        paragraphs: [
          "A) Que el OCR recorte el margen. B) Que se reproduzcan datos de ejemplos de ajuste. C) Que la API cambie de precio.",
          "Define una señal y una mitigación con documentos sintéticos.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Un ejemplo podría quedar memorizado",
        paragraphs: [
          "Una señal sería repetir detalles singulares de entrenamiento sin que estén en la entrada. Una coincidencia aislada exige comprobar otras fuentes.",
          "Minimiza datos y controla el acceso al adaptador. Ensaya con material ficticio.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El modelo copia el subtotal pese a la instrucción. ¿Qué sigue?",
        paragraphs: [
          "A) Exigir respaldo y derivar si falla. B) Repetir la instrucción como única garantía. C) Aceptar cualquier cifra presente en el documento.",
          "Identifica la decisión del sistema y el error del modelo.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · La revisión es una decisión del sistema",
        paragraphs: [
          "Generar $225.000 como monto aprobado es el error del modelo. Bloquear el pago y pedir revisión son controles del sistema.",
          "Prueba el control con una orden sin aprobación y otra válida.",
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
      title: "Defiende una elección que la evidencia podría cambiar",
      paragraphs: [
        "Con hasta seis equipos, cada grupo tiene cinco minutos para exponer y tres para preguntas. Los últimos doce minutos son de síntesis.",
        "Muestra la adaptación implementada, una alternativa descartada y dos candidatos sobre casos propios. ¿Qué resultado cambiaría la decisión?",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "¿Qué error mostrarías primero al comité?",
      paragraphs: [
        "Un ranking público no indica con qué frecuencia se confunde el subtotal en tus documentos. Presenta un error con su cita y explica cuánto cambia la decisión.",
        "Distingue los casos de práctica de tu conjunto reservado. ¿Qué cambiaría al aumentar el volumen?",
      ],
    },

  {
      type: "viz",
      kicker: "Punch",
      title: "De la afirmación a la prueba",
      viz: "claim-evidence",
      caption: "Muestra la alternativa descartada y la comparación que respalda tu elección.",
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "Elige un caso que ponga en duda tu recomendación",
      paragraphs: [
        "Una orden pendiente revela si tu solución se abstiene. Una orden con dos fechas prueba qué rótulo sigue.",
        "Muestra el resultado que más debilitó tu elección. ¿Cómo cambiaría tu propuesta si ese caso fuera habitual?",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "¿Qué evidencia sostiene la selección?",
        paragraphs: [
          "En el conjunto propio compara calidad, latencia y costo por respuesta aceptada. Explica qué mediste y qué quedó pendiente.",
          "¿Qué error activaría una revisión humana? Indica un umbral y la razón para elegirlo.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "¿Qué cambiaría tu decisión?",
        viz: "uai08-defense",
        caption: "Señala una medición y el umbral que te haría cambiar de candidato.",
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
        title: "De los ejemplos de aula a la prueba independiente",
        paragraphs: [
          "OC-2041 distingue subtotal y aprobación. OC-2042 es un ejemplo resuelto. OC-2043 exige abstenerse. Ninguna de las tres es una prueba inédita.",
          "Usa tus casos reservados para defender la adaptación y el proveedor. Presenta la comparación visual de OC-027 por separado.",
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
        title: "¿Qué evidencia podría cambiar tu elección de canal?",
        paragraphs: [
          "A) Un promedio de otro dominio. B) La imagen más legible para el equipo. C) Errores de asociación y costo en los mismos casos.",
          "Declara un umbral antes de ver el resultado.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · La decisión tiene una condición de revisión",
        paragraphs: [
          "Compara con la misma pauta cuántas veces cada canal confunde una referencia con la orden vigente. Registra latencia y costo.",
          "Si ambos superan el mínimo de calidad, comprueba qué ventaja justifica el costo adicional.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué permite reproducir la defensa del proyecto?",
        paragraphs: [
          "A) Una tabla final sin entradas. B) Casos versionados, parámetros, salidas y pauta. C) Un ejemplo acertado por candidato.",
          "Explica qué evidencia usarías para defender la alternativa descartada.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · La comparación se reconstruye por documento",
        paragraphs: [
          "Identifica los dos candidatos, la adaptación implementada y la alternativa descartada. Repite la evaluación propia con la misma configuración.",
          "Vincula el resultado con un límite de uso y la medición que cambiaría la recomendación.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "¿Qué afirmación de otro equipo pondrías a prueba?",
        paragraphs: [
          "Antes de la defensa, ensaya una pregunta sobre el límite declarado. Durante el intercambio anota qué dato permitió responder y qué queda por medir.",
          "Lab: labs/08/u07/README.md. Pauta común en labs/08/proyecto.md.",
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
