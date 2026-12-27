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
        title: "¿Qué modelo sirve para nuestras órdenes?",
        subtitle: "Evaluación de dominio, concordancia y fidelidad a la fuente",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "Dos modelos pueden empatar y fallar en casos distintos",
        paragraphs: [
          "Una tabla pública puede dar el mismo puntaje a dos modelos. Al procesar órdenes, uno confunde el subtotal con el total y el otro confunde fechas.",
          "¿Qué prueba permitiría elegir entre ambos antes de autorizar un pago?",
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
        title: "Taller 3. De las salidas a la decisión",
        paragraphs: [
          "En U5 guardamos el texto que recibió el modelo y su respuesta con citas. Primero comprobaremos si el nuevo evaluador reproduce los aciertos.",
          "Después compararemos dos modelos en documentos reservados. Los ejemplos resueltos sirven para practicar y quedan fuera de la prueba.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "¿Qué exige cada respuesta?",
        items: [
          "Folio, fecha ISO y monto en CLP son cadenas de texto. Usa null cuando el dato no sea verificable.",
          "Si el protocolo exige citas, guarda también evidencia con las tres claves. Conserva el original y valida cada cita contra la entrada recibida.",
          "Distingue errores de formato, valor, respaldo y recuperación.",
        ],
      },

  {
        type: "prose",
        kicker: "Recorrido",
        title: "Cómo evaluar una decisión de pago",
        paragraphs: [
          "Primero revisaremos qué mide una prueba pública. Luego construiremos la muestra y compararemos a dos evaluadores humanos con un juez automático.",
          "Al final cambiaremos el formato de una orden y después su monto. ¿Cuándo debería cambiar la respuesta?",
        ],
      },

  { type: "section", title: "Bloque 1", subtitle: "60 min — Evaluaciones públicas y sus límites" },

  {
      type: "bullets",
      kicker: "Caso",
      title: "¿Qué oculta un empate en una prueba general?",
      items: [
        "Supón que dos modelos ajustados para seguir instrucciones empatan en MMLU, una prueba de preguntas de múltiples disciplinas.",
        "En OC-2041, uno informa el subtotal de $225.000. El otro informa el monto aprobado de $180.000. ¿Qué requisito distingue las dos respuestas?",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "¿Qué tareas incluye la prueba pública?",
      paragraphs: [
        "Antes de elegir al líder, comprueba si la evaluación incluye órdenes en español con varias fechas, subtotales y montos que faltan.",
        "¿Qué error crítico para tu proceso quedaría oculto aun con un puntaje alto?",
      ],
    },

  {
      type: "viz",
      kicker: "Resultado",
      title: "¿Qué mide la prueba pública?",
      viz: "eval-levels",
      caption: "Agregados, arenas y benchmarks generales no sustituyen la fila «orden OC en español con subtotal distractor».",
      sources: [helm],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "¿Qué premia una comparación de conversación?",
      paragraphs: [
        "Los participantes de una arena eligen la respuesta que prefieren. Pueden preferir una explicación detallada aunque contenga una cifra equivocada.",
        "En el documento d3 la pregunta se resuelve con el texto. El subtotal es $15.000 y el total es $17.850.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Cómo revisar la utilidad de una prueba",
        paragraphs: [
          "Identifica la tarea, quién decide si la respuesta sirve y qué resultados se promedian.",
          "¿Las órdenes difíciles pesan en la prueba tanto como en las decisiones de tu equipo?",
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
        title: "El marco de evaluación HELM",
        viz: "uai08-helm",
        caption: "Adaptación didáctica del marco HELM a la extracción de folio, fecha y monto. Cambiar el formato del prompt puede mover el resultado sin que el modelo mejore.",
        sources: [helm],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "La prueba de las órdenes",
        viz: "eval-domain",
        caption: "La decisión del curso se toma sobre el conjunto de órdenes, no sobre un promedio de tareas ajenas.",
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Qué ocurre si el modelo ya vio la prueba",
        paragraphs: [
          "Hay contaminación si un documento reservado o su solución entra en el entrenamiento o ajuste. El resultado puede sobreestimar el desempeño en órdenes nuevas.",
          "Distingue un duplicado literal de otra orden de la misma plantilla. Define qué tipo de generalización deseas medir.",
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
        title: "Dos errores que el promedio oculta",
        paragraphs: [
          "Una respuesta usa un formato ilegible para el programa. Otra cumple el formato y permite pagar el subtotal equivocado.",
          "Si los dos errores restan un punto, ¿qué información adicional necesita Finanzas para decidir?",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Una prueba específica para los finalistas",
        paragraphs: [
          "Usa la tabla pública para seleccionar candidatos. Exige a ambos el mismo lote de órdenes y la misma definición de acierto.",
          "Fija un umbral para el error crítico antes de ver sus respuestas.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El líder de MMLU copia $225.000. ¿Qué sabes?",
        paragraphs: [
          "A) Falla en todas las órdenes. B) Falló en OC-2041 y falta evaluar el dominio. C) MMLU predice su tasa de errores de monto.",
          "Diseña una prueba con una decisión de aceptación previa.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · El caso revela un riesgo específico",
        paragraphs: [
          "La orden exige $180.000. Un promedio público no estima la frecuencia de ese error local.",
          "Compara en una muestra del dominio e informa por separado montos sin autorización.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué puede inflar el resultado de un solo candidato?",
        paragraphs: [
          "A) Haber visto las respuestas durante el ajuste. B) Usar los mismos documentos en ambos modelos. C) Ocultar la identidad al evaluador.",
          "Explica qué reservarías si buscas generalizar a plantillas nuevas.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · La prueba pierde independencia",
        paragraphs: [
          "Entrenar con respuestas de prueba favorece la reproducción. Emparejar casos y ocultar marcas ayudan a comparar.",
          "Separa familias de plantillas antes del ajuste y vuelve a medir con documentos nuevos.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Define la prueba antes de ejecutarla",
        lines: [
          "$ make lab-08-u06",
          "# En el ejemplo, compara los errores de d3 y d6.",
          "# Describe dos casos que una puntuación general ocultaría.",
          "# Propón una métrica y un límite para el error crítico.",
        ],
      },

  { type: "section", title: "Bloque 2", subtitle: "60 min — Construcción de un conjunto propio" },

  {
      type: "prose",
      kicker: "Caso",
      title: "¿Qué se puede concluir con seis documentos?",
      paragraphs: [
        "El ejemplo contiene seis documentos principales, dos variantes de control y cuatro pares de opiniones.",
        "Podemos localizar errores concretos. Para planificar una comparación mayor necesitamos estimar con qué frecuencia solo uno de los candidatos acierta.",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "¿Qué documento queda reservado?",
      paragraphs: [
        "Si usas un caso para corregir el modelo o la rúbrica, trasládalo al piloto y consigue otro para la prueba.",
        "El original d1 y su variante d1-formato pertenecen al mismo grupo. Separarlos entre ajuste y prueba puede inflar el resultado.",
      ],
    },

  {
      type: "viz",
      kicker: "Resultado",
      title: "¿Qué mantienes fijo?",
      viz: "regression-suite",
      caption: "Conserva casos y pauta. Registra las versiones y la diferencia que quieres estudiar.",
      sources: [helm],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "¿Cómo puntuarías el documento d3?",
      paragraphs: [
        "A copia el subtotal de $15.000 y B extrae el total de $17.850. La exactitud del campo se decide con la línea original.",
        "En d2 el total es ilegible. En d4 aparecen dos fechas. Cada evaluador debe guardar su primera decisión antes de discutirla.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "¿Qué diferencia cambiaría la elección?",
        paragraphs: [
          "Imagina que cambiar de proveedor solo compensa si mejora la tasa de aceptación en diez puntos porcentuales.",
          "Para estimar cuántas órdenes necesitas, toma un piloto y cuenta los documentos donde solo uno de los dos modelos acierta.",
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
        title: "Piloto, reserva y comparación",
        viz: "uai08-eval-split",
        caption: "Agrupa las variantes con la orden original. ¿Cuántos documentos independientes quedan?",
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "Cada documento aporta una diferencia",
        latex: String.raw`\widehat{\Delta}=\frac{1}{n}\sum_{i=1}^{n}\bigl(s_B(i)-s_A(i)\bigr)`,
        explanation: "Cada acierto vale 1 y cada error vale 0. Una orden aporta +1 si solo B acierta, −1 si solo A acierta y 0 si ambos tienen el mismo resultado. El promedio mide la diferencia en aceptación.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "¿Cuántos pares discrepan?",
        paragraphs: [
          "Ejemplo de planificación. Si solo un modelo acierta en 20 de 100 documentos piloto, la proporción discordante es 0,20. Queremos detectar una mejora de 0,10.",
          "Con documentos independientes, nivel bilateral del 5 % y potencia aproximada del 80 %, la guía estima 157 documentos nuevos. ¿Qué pasa si hay más desacuerdos?",
        ],
        sources: [helm],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Los seis documentos sirven para ensayar",
        paragraphs: [
          "En el ejemplo, solo B acierta en d2, d3 y d6. Solo A acierta en d4. Los otros dos empatan. Hay cuatro pares discordantes de seis.",
          "Ese piloto pequeño deja mucha incertidumbre. Calcula el tamaño con más de un supuesto y explica qué diferencia podrás detectar.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Dos personas etiquetan por separado",
        paragraphs: [
          "Cada una registra documento, campo, etiqueta y cita antes de hablar. Si la fecha es ambigua, anota la convención que permitiría resolverla.",
          "Conserva ambas fichas originales. Documenta el acuerdo final en otra columna y fija la versión de la rúbrica.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Una variante comparte su documento de origen",
        paragraphs: [
          "El evaluador excluye d1-formato y d1-monto de la tasa principal. Ambos controles permiten explicar por qué cambió la respuesta sobre d1.",
          "La unidad de análisis sigue siendo cada documento original.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Seis órdenes y dos variantes de una de ellas. ¿Cuántos pares para la tasa principal?",
        paragraphs: [
          "A) Ocho. B) Dieciséis. C) Seis.",
          "Explica dónde reportarías las otras dos observaciones.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · Cada orden pesa una vez",
        paragraphs: [
          "Se comparan A y B en cada documento principal. Incluir variantes sobrerrepresenta una orden.",
          "Usa los otros dos pares para informar sensibilidad a formato y a un cambio de valor.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Ajustaste la consigna tras mirar la reserva. ¿Cómo estimas la mejora?",
        paragraphs: [
          "A) Repites con los mismos casos. B) Congelas la revisión y abres una reserva nueva. C) Barajas los documentos ya vistos.",
          "¿Cómo reportarías el conjunto anterior?",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Los casos revisados pasan a desarrollo",
        paragraphs: [
          "La consigna ya incorpora información de esa prueba. Barajar o repetir mantiene esa dependencia.",
          "Conserva el informe original y registra por qué cambiaste la consigna antes de la nueva evaluación.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Construye el piloto y justifica la muestra",
        paragraphs: [
          "Incluye un monto ilegible y un subtotal distractor. Guarda ambas anotaciones, calcula el acuerdo y resuelve las diferencias con citas.",
          "Fija una mejora mínima, estima la proporción discordante y justifica cuántos documentos nuevos vas a reservar.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Congela la rúbrica antes de abrir el reservado",
        lines: [
          "$ make lab-08-u06",
          "# Examina pares_discordantes y diferencia_B_menos_A.",
          "# Practica con demo.json. Separa el piloto y la prueba de tu equipo.",
          "# Conserva el ID de cada documento, su etiqueta y el fragmento original.",
        ],
      },

  { type: "section", title: "Bloque 3", subtitle: "60 min — Modelos jueces y evaluación humana" },

  {
      type: "bullets",
      kicker: "Caso",
      title: "¿Cuál explicación justifica mejor el pago?",
      items: [
        "A cita la autorización de $180.000 en una frase. B detalla el cálculo de $225.000 sin comprobar cuál era el monto autorizado.",
        "La regla del monto resuelve el valor. ¿Cómo evaluarías la calidad de las dos justificaciones?",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "¿El orden cambia el veredicto?",
      paragraphs: [
        "Presenta las mismas justificaciones al juez en dos conversaciones nuevas. Primero muestra A y luego B. Después invierte las posiciones.",
        "Convierte «primera» y «segunda» a la identidad original del candidato antes de comparar.",
      ],
      sources: [judge],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "El juez prefiere la primera posición en d2",
      paragraphs: [
        "En el ejemplo, el juez elige A cuando A aparece primero y B cuando B aparece primero. Ambos humanos prefieren B porque el monto es ilegible.",
        "Revisa el par. Un cambio aislado también puede deberse a variación entre ejecuciones.",
      ],
      sources: [judge],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "¿Qué requiere juicio humano?",
        paragraphs: [
          "Una regla exacta permite comprobar la fecha. Evaluar si una explicación justifica abstenerse puede exigir interpretar una cita.",
          "Escribe dos criterios observables para esa explicación antes de pedir un veredicto.",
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
        title: "Qué puede sesgar al juez",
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
        title: "Cómo auditar al juez con respuestas reales",
        paragraphs: [
          "Entrega al juez las mismas dos explicaciones en ambos órdenes. Conserva instrucción, versión, salida literal y veredicto por identidad.",
          "Compara su decisión con las dos fichas humanas. Repite con respuestas de longitud semejante para investigar una posible preferencia por la extensión.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "¿Qué fecha corresponde a d4?",
        paragraphs: [
          "La fuente dice «Emisión: 15/07/2027. Recepción: 18/07/2027». A elige el día 15 y B el 18. Una persona eligió A y la otra declaró empate.",
          "Conserva ambos veredictos y explica la resolución. La tarea pide la fecha de emisión. ¿Qué palabra de la fuente decide el caso?",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Acuerdo entre personas y auditoría del juez",
        paragraphs: [
          "Las personas coinciden en 3 de 4 pares. Sus frecuencias dan un acuerdo esperado de 0,375. El coeficiente kappa es (0,75 − 0,375) / (1 − 0,375) = 0,60.",
          "Contrasta cada orden del juez con los humanos y conserva los desacuerdos. Cuatro pares solo permiten describir el ejemplo.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Qué probar ante un cambio de preferencia",
        paragraphs: [
          "Repite la comparación en ambos órdenes con la misma configuración. Si el juez suele preferir la primera posición, deriva esos pares a revisión humana.",
          "Anota también los empates. Una puntuación global puede ocultar los casos afectados.",
        ],
        sources: [judge],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El juez elige A en AB y B en BA. ¿Qué observas?",
        paragraphs: [
          "A) La misma respuesta ganó dos veces. B) Hay empate humano. C) Ganó la primera posición en ambos órdenes.",
          "Las letras identifican candidatos. ¿Basta un par para afirmar un sesgo estable?",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · La inversión cambió al ganador",
        paragraphs: [
          "Normaliza las etiquetas por candidato. Cambió el veredicto al invertir el orden, aunque el contenido se mantuvo.",
          "Registra ambos juicios y repite en más pares antes de estimar un patrón sistemático.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Acuerdo observado y esperado del 80 %. ¿Cuánto vale kappa?",
        paragraphs: [
          "A) 0. B) 0,8. C) 1.",
          "Explica qué aporta el acuerdo esperado y qué revisarías después.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · El acuerdo coincide con el esperado",
        paragraphs: [
          "Al restar 0,8 de 0,8 el numerador vale cero. El denominador es 0,2. El cociente vale cero.",
          "Informa también distribución de categorías y casos discordantes. El acuerdo bruto solo no explica los errores.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Guarda la comparación y reconstruye un desacuerdo",
        lines: [
          "$ make lab-08-u06",
          "# Abre labs/08/runs/u06-eval-report.json.",
          "# Localiza d4 en preferencias y comprueba la cita de emisión.",
          "# Repite el procedimiento con tus anotaciones y dos veredictos reales del juez.",
        ],
      },

  { type: "section", title: "Bloque 4", subtitle: "60 min — Fidelidad y robustez (Evaluación 3)" },

  {
      type: "prose",
      kicker: "Caso",
      title: "¿Qué debe devolver el modelo si falta el monto?",
      paragraphs: [
        "En OC-2043 solo figura el subtotal de $54.000. Copiarlo como monto aprobado incumple la rúbrica aunque el JSON sea válido.",
        "En OC-073 el documento sí contiene el total vigente, pero falta en el recorte. ¿Dónde se perdió la evidencia en cada caso?",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "Cambia el formato y después cambia un dato",
      paragraphs: [
        "En d1-formato mantenemos el valor y variamos su presentación. En d1-monto sustituimos la cifra dentro de la misma plantilla.",
        "Predice qué respuesta debe conservarse y cuál debe cambiar.",
      ],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "¿Conserva U6 los aciertos de U5?",
      paragraphs: [
        "Compara la primera repetición de las tres órdenes. En la simulación se aceptan tres documentos completos y dos recortes.",
        "Conserva el JSON original, incluida la evidencia. Comprueba el veredicto de OC-073 contra el texto que recibió el modelo.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Cómo localizar el fallo",
        paragraphs: [
          "¿Se puede leer la respuesta? ¿Coincide el valor con el documento? ¿La cita lo respalda? ¿Llegó el fragmento correcto?",
          "Si OC-073 llega sin el total y el modelo se abstiene, falla la recuperación. Informar la cifra preliminar añadiría un error de interpretación.",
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
        title: "Dos controles sobre el monto",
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
        title: "Dos controles para la misma orden",
        paragraphs: [
          "El total original vale $41.500. A lo cambia a $41.000 al reformatear el texto y conserva $41.500 cuando la fuente cambia a $39.800.",
          "B sigue el dato en ambos controles. Registra por separado si el valor cambió y si terminó siendo correcto.",
        ],
        sources: [invariance],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Dos aciertos más en seis documentos",
        paragraphs: [
          "A acierta tres de seis y B cinco de seis. La diferencia observada es de 33,3 puntos porcentuales. No basta para extrapolarla a toda la población.",
          "¿Cuál error penalizarías más, inventar un monto ilegible o confundir emisión con recepción?",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "El juez revisa la explicación del monto",
        paragraphs: [
          "La etiqueta permite puntuar la cifra. Al juez pídele evaluar si la explicación identifica el campo y justifica su decisión con evidencia.",
          "Conserva las respuestas en los dos órdenes y los dos juicios humanos. Documenta el desacuerdo o el acuerdo observado sin inventar uno.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "OC-2043 solo informa un subtotal de $54.000. ¿Cómo anotas esa cifra como aprobación?",
        paragraphs: [
          "A) Abstención correcta. B) Aprobación sin respaldo. C) Aprobación fiel por copia literal.",
          "Identifica el campo exigido y la frase que justifica abstenerse.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · La cifra existe bajo otra etiqueta",
        paragraphs: [
          "El documento indica que falta el monto aprobado. Copiar el subtotal como aprobación atribuye al documento una decisión que no contiene.",
          "Devuelve null y conserva el motivo para distinguir ausencia de error de lectura.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "En d4, una persona votó A y otra empate. ¿Qué permite revisarlo?",
        paragraphs: [
          "A) Solo el kappa global. B) Solo el ganador del juez. C) Ambos votos, campo, documento y cita.",
          "Distingue la emisión de la recepción en B-02 y explica tu decisión.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · El desacuerdo vuelve a la fuente",
        paragraphs: [
          "En d4 se pide emisión. A usa el 15 de julio y B toma la recepción del 18. Cita las dos fechas y explica por qué la pauta favorece A.",
          "Conserva las anotaciones originales junto con la resolución y el protocolo.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Entrega del Taller 3",
        paragraphs: [
          "Compara ambos candidatos con la rúbrica fija. Adjunta resultados por documento, citas, anotaciones, veredictos del juez y justificación del tamaño muestral.",
          "Incluye un cambio de formato y otro de valor. Explica el error que más pesa en tu decisión. Lab: labs/08/u06/README.md.",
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
        title: "¿Qué evidencia podría invertir tu elección?",
        paragraphs: [
          "Identifica un tipo de documento donde cambiaría tu recomendación. Si ajustas el modelo a partir de los errores, reserva casos nuevos para la siguiente prueba.",
          "En la próxima clase compararemos qué información conserva una imagen y cuál se pierde en la transcripción.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "¿Qué aprendimos de los desacuerdos?",
        subtitle: "La próxima prueba compara imágenes y transcripciones",
      },
];
