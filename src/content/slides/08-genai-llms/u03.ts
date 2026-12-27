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
        title: "¿Qué le falta al modelo para responder bien?",
        paragraphs: [
          "Una instrucción precisa qué hacer. La recuperación aumentada (RAG) aporta documentos. La adaptación de bajo rango (LoRA) entrena parámetros adicionales para aprender un patrón.",
          "En una orden de compra, las tres vías pueden cambiar la respuesta. ¿Qué prueba permitiría elegir una?",
        ],
      },

  {
        type: "bullets",
        kicker: "Al finalizar",
        title: "¿Cómo justificarás la vía elegida?",
        items: [
          "Identifica qué falta y explica qué alternativa descartas.",
          "Combina una fuente actualizada con una regla de extracción.",
          "Prepara datos para LoRA y entrena un adaptador con órdenes separadas de la evaluación.",
          "Compara la calidad por campo, revisa los controles y registra el tiempo y la memoria del ajuste.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "Tres órdenes para practicar antes de evaluar",
        paragraphs: [
          "OC-2041 distingue el subtotal de $225.000 del monto aprobado de $180.000. Resolvamos OC-2042 juntos. De $96.000, solo se aprobaron $70.000.",
          "En OC-2043 falta la aprobación. Para el taller usaremos otras órdenes después de fijar el criterio de corrección.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "¿Qué debe devolver el modelo?",
        items: [
          "En el JSON, escribe el folio, la fecha de emisión en AAAA-MM-DD y el monto aprobado en CLP como texto de dígitos.",
          "En evidencia, cita el fragmento literal de cada campo. Si falta el monto aprobado, usa null para el monto y su cita.",
          "En OC-2042, el valor «70000» se justifica con «Monto aprobado: $70.000».",
        ],
      },

  {
        type: "prose",
        kicker: "Plan de clase",
        title: "Cómo llegaremos a la primera evaluación",
        paragraphs: [
          "Primero probaremos qué cambia al precisar una regla o al mostrar una línea del documento. Después elegiremos una vía de adaptación para una política que cambia cada mes.",
          "En el tercer bloque prepararemos los ejemplos de LoRA. En el cuarto mediremos qué cambia al activar el adaptador.",
        ],
      },

  {
        type: "section",
        title: "Bloque 1",
        subtitle: "60 min — Qué modifica cada vía",
      },

  {
      type: "bullets",
      kicker: "Problema",
      title: "¿Por qué aparece $225.000 en la respuesta?",
      items: [
        "OC-2041 registra $180.000 en resmas y $45.000 en tóner. Solo se autorizaron las resmas.",
        "Antes de cambiar el modelo, revisa qué pidió la consigna y qué parte de la orden llegó a la entrada.",
      ],
    },

  {
      type: "prose",
      kicker: "Hipótesis",
      title: "¿Necesitamos entrenar para identificar al proveedor?",
      paragraphs: [
        "Un equipo propone entrenar el modelo porque omitió el proveedor. La orden completa ya contiene ese nombre. ¿También figura en el fragmento que recibió el modelo?",
        "Prueba dos entradas con la misma consigna. Quita y repón la línea del proveedor. Anota cuándo el modelo puede citarlo.",
      ],
    },

  {
      type: "prose",
      kicker: "Prueba",
      title: "¿Qué ocurre si falta la autorización?",
      paragraphs: [
        "Recorta OC-2041 justo después del subtotal y quita también las líneas autorizadas. El modelo puede proponer una cifra, pero le falta el respaldo para pagar.",
        "Vuelve a incluir «Monto aprobado: $180.000». Si ahora cita la aprobación, identifica qué cambió en la entrada.",
      ],
      sources: [lewis, gao],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Tres intervenciones y sus costos",
        paragraphs: [
          "Cambiar la instrucción cuesta otra prueba. Recuperar una orden vigente exige mantener la fuente. Entrenar LoRA requiere ejemplos revisados y volver a evaluar el modelo.",
          "¿Qué intervención permitiría distinguir una regla ambigua de una línea que nunca llegó al modelo?",
        ],
      },

  {
        type: "bullets",
        kicker: "Caso",
        title: "Dos ejemplos resueltos de monto aprobado",
        items: [
          "OC-2041. Del subtotal de $225.000 se aprobaron $180.000. Quedaron fuera $45.000 de tóner.",
          "OC-2042. Del subtotal de $96.000 se aprobaron $70.000. Quedaron fuera $26.000 de flete.",
          "Tapa ambas líneas de aprobación. ¿Qué prueba literal puedes citar ahora?",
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
        title: "La recuperación aporta evidencia al modelo",
        items: [
          "En la generación aumentada por recuperación (RAG), el sistema busca pasajes y los incorpora a la entrada del generador.",
          "El texto añadido puede cambiar la salida sin actualizar los pesos. Verifica que el pasaje incluya la aprobación y corresponda a la orden.",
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
        title: "¿Dónde interviene cada técnica?",
        viz: "adapt-routes",
        caption: "Sigue la regla en la instrucción, la cita en el documento recuperado y los parámetros que agrega LoRA. ¿Qué combinación necesita cada fallo?",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "¿Cómo llega el documento al generador?",
        paragraphs: [
          "En la figura 1 de Lewis y colaboradores, el recuperador selecciona pasajes de Wikipedia que ayudan a responder preguntas.",
          "Podemos aislar el efecto de la evidencia en una orden. Selecciona a mano el pasaje con la aprobación y compara la respuesta antes y después de incluirlo.",
        ],
        sources: [lewis],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "La cita debe estar en la entrada",
        paragraphs: [
          "Supón que el fragmento de OC-2041 solo dice «Subtotal $225.000». La respuesta correcta para el monto aprobado y su evidencia es null.",
          "¿Qué ocurre si recuperas también la última línea? Comprueba por separado el valor y la cita.",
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
        title: "El riesgo de aprender un dato que cambia",
        paragraphs: [
          "Si el proveedor cambia, ¿cómo sabremos qué nombre sigue vigente? Recuperar la orden actual permite comprobarlo con una cita.",
          "Para probar si el modelo sigue la regla, cambia el proveedor en una copia de práctica y observa si la respuesta cambia con el documento.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿La palabra «monto» explica el error?",
        paragraphs: [
          "El modelo ve la orden completa y copia el subtotal. A) Añadir más órdenes. B) Entrenar con ejemplos revisados. C) Cambiar «monto» por «monto aprobado» en la consigna.",
          "¿Qué prueba aísla la ambigüedad? Anticipa el resultado en OC-2042.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C aísla el efecto de la consigna",
        paragraphs: [
          "A y B cambian también la evidencia disponible o los pesos. Con C, conserva el documento y la decodificación.",
          "Si pasa de $96.000 a $70.000 y cita la aprobación, repite con OC-2041. Si persiste el error, revisa otra hipótesis.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo recuperar una aprobación omitida?",
        paragraphs: [
          "El PDF contiene la aprobación, pero al modelo solo llegó el subtotal. A) Añadir la línea omitida. B) Pedir la cita dos veces. C) Mostrar otra orden resuelta.",
          "Elige una vía y predice qué debe ocurrir al retirar la línea otra vez.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A aporta la evidencia de esta orden",
        paragraphs: [
          "B refuerza la regla y C ilustra el formato. Solo A aporta una cita de esta aprobación.",
          "Al retirar la línea, verifica que el valor y su cita vuelvan a null. Si aparece una cifra, revisa la abstención.",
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
        title: "Corrige una respuesta de práctica",
        lines: [
          "$ make lab-08-u03",
          "# Lee el modo simulacion y ubica OC-2041.",
          "# Compara el monto y su evidencia con OC-2042.",
          "# La demostración usa respuestas escritas para el ejercicio.",
        ],
      },

  {
        type: "section",
        title: "Bloque 2",
        subtitle: "60 min — El árbol de decisión",
      },

  {
      type: "prose",
      kicker: "Decisión",
      title: "¿Qué cambiaría tu decisión?",
      paragraphs: [
        "Cuando falta un dato actualizado, busca su fuente. Si la fuente está presente, precisa la regla de extracción.",
        "Si el error persiste en varios formatos con la regla clara, ¿hay datos suficientes para probar un ajuste?",
      ],
    },

  {
      type: "prose",
      kicker: "Caso",
      title: "La circular de montos cambia cada mes",
      paragraphs: [
        "El equipo propone incorporar los topes mensuales en los pesos. ¿Qué versión aplicaría a una orden del mes pasado?",
        "Pide la fecha de vigencia de la circular y una cita que permita comprobar el tope.",
      ],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "Cómo combinar una regla con evidencia vigente",
      paragraphs: [
        "La instrucción especifica cuándo abstenerse. La recuperación aporta la circular aplicable a la fecha de la orden.",
        "Si aun así persiste un error de formato en documentos nuevos, prueba un adaptador y mide cuánto mejora.",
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
        title: "Vigencia y trazabilidad de la fuente",
        items: [
          "La vigencia depende de la fecha de la orden y del período que cubre la circular.",
          "Para comprobar la trazabilidad, conserva la versión y el fragmento que sustenta el monto. Verifica que el modelo lo cite bien.",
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
        title: "¿El modelo recibió la pista?",
        viz: "uai08-adaptation-decision",
        caption: "Si falta el fragmento, revisa la recuperación. Si llegó, prueba la instrucción antes de ajustar pesos.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "¿Qué se pierde al dividir un documento?",
        paragraphs: [
          "La revisión de Gao y colaboradores describe cómo buscar y reordenar pasajes. Un corte puede separar la cifra de su rótulo.",
          "Compara un recorte con «$70.000» y otro con «Monto aprobado: $70.000». ¿En cuál puedes verificar la autorización?",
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
        title: "¿Qué tope regía el día de la compra?",
        paragraphs: [
          "La circular cambia cada mes. Hay que citar la norma aplicable. A) Usar la última circular. B) Recuperar la versión vigente en la fecha de la orden. C) Entrenar con topes históricos.",
          "Elige y describe un caso en que dos opciones den cifras distintas.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B vincula la fecha con su fuente",
        paragraphs: [
          "La última circular puede ser posterior a la compra. Los pesos por sí solos no permiten citar el documento que rigió ese día.",
          "Prueba órdenes a ambos lados de un cambio de tope. Si se usa la misma versión para ambas, revisa la selección por fecha.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cuándo vale la pena probar LoRA?",
        paragraphs: [
          "A) El recorte pierde la aprobación. B) Con la regla y el texto completos, varias plantillas confunden folios. C) La orden usa una política que caducó.",
          "Justifica tu elección. ¿Qué resultado te haría preferir la instrucción sola?",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B describe un error repetido",
        paragraphs: [
          "En A falta evidencia y en C hay que actualizar la fuente. En B, revisa ejemplos etiquetados y compara las dos variantes en plantillas distintas.",
          "Si ambas aciertan los mismos folios, la prueba no justifica el costo de mantener el adaptador.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Decide cómo tratar una circular mensual",
        paragraphs: [
          "La política cambia cada mes y el formulario cambia una vez al año. Especifica cómo recuperarás la versión aplicable y en qué caso ensayarías LoRA.",
          "Anota una alternativa descartada, el motivo y una orden con la que podrías revisar la decisión.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Propón una prueba para cada error",
        lines: [
          "$ make lab-08-u03",
          "# Examina el subtotal copiado y la respuesta en prosa.",
          "# ¿Qué cambiarías en una sola entrada para probar la causa?",
        ],
      },

  {
        type: "section",
        title: "Bloque 3",
        subtitle: "60 min — Ajuste fino eficiente en parámetros",
      },

  {
      type: "prose",
      kicker: "Problema",
      title: "¿Qué patrón debería aprender el adaptador?",
      paragraphs: [
        "En formatos distintos, el modelo confunde el subtotal con el monto aprobado. Los dos están visibles y la instrucción ya distingue los campos.",
        "Antes de ajustar, comprueba si los ejemplos premian la cifra aprobada y la abstención cuando falta.",
      ],
    },

  {
      type: "prose",
      kicker: "Hipótesis",
      title: "El JSON es válido y el monto es incorrecto",
      paragraphs: [
        "El modelo entrega $225.000. Antes de elegir el rango del adaptador, revisa qué monto figura como objetivo en los ejemplos.",
        "Una etiqueta incorrecta y una entrada incompleta pueden producir el mismo síntoma.",
      ],
    },

  {
      type: "equation",
      kicker: "Mecanismo",
      title: "Cómo reduce LoRA los parámetros entrenables",
      latex: String.raw`W^\prime=W+\frac{\alpha}{r}BA,\qquad B\in\mathbb{R}^{d\times r},\quad A\in\mathbb{R}^{r\times k}`,
      explanation:
        "W es la matriz original de d filas y k columnas. A y B comparten una dimensión r que limita el rango de la actualización. El factor α/r ajusta su escala.",
      sources: [hu],
    },

  {
      type: "prose",
      kicker: "Preparación de datos",
      title: "Prepara una cuarta plantilla de ajuste",
      paragraphs: [
        "El generador distribuye 24 órdenes entre tres plantillas. Agrega otra combinación de etiquetas y conserva el total de órdenes.",
        "Pide a otra pareja que revise una aprobación y una ausencia. Justifica por qué separas folios y plantillas de la prueba.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "¿Cuántos parámetros cambian con LoRA?",
        paragraphs: [
          "Al entrenar dos matrices pequeñas se reducen los parámetros actualizables. El ahorro de memoria y tiempo depende de la configuración.",
          "Para la misma proyección, compara el recuento de parámetros con el costo que midas durante el ajuste.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "LoRA mantiene fija la matriz original",
        items: [
          "El ajuste modifica los factores A y B. Su producto tiene rango a lo sumo r.",
          "El laboratorio añade estos factores a las proyecciones de consulta y valor de la atención.",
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
        title: "LoRA aprende dos matrices",
        viz: "lora-adapters",
        caption: "La base permanece fija. ¿Cuánto cambia el ahorro si adaptas más capas?",
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "¿Qué tiempo midió el estudio de LoRA?",
        paragraphs: [
          "Con GPT-2 Medium, secuencias de 128 tokens y lote 1, Hu y colaboradores reportaron 19,8 ms por pasada con ajuste completo o LoRA fusionado y 23,9 ms con otro adaptador sin fusionar.",
          "El taller mide los segundos de entrenamiento y la memoria pico del ajuste. ¿Por qué esos valores no son comparables con la latencia por pasada?",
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
        title: "Cómo comprobar las etiquetas antes del ajuste",
        paragraphs: [
          "Contrasta una orden aprobada y una pendiente con sus etiquetas. En la pendiente, el monto y su evidencia deben ser null.",
          "Las 24 órdenes sirven para ensayar el procedimiento. Para justificar el tamaño de otra muestra, revisa la variedad de plantillas y errores.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "¿Cómo se investiga el olvido tras el ajuste?",
        paragraphs: [
          "El olvido catastrófico implica una pérdida importante de capacidades previas. Un fallo aislado solo indica qué conviene investigar.",
          "Repite tareas ajenas al ajuste con ambas variantes. Distingue errores de contenido y formato. Si la caída se repite, prueba una tasa de aprendizaje menor en un nuevo ensayo.",
        ],
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿El modelo copia la primera cifra?",
        paragraphs: [
          "Una orden presenta primero el subtotal, luego el monto aprobado. A) Cambiar ambas cifras. B) Bajar el rango del adaptador. C) Intercambiar las líneas completas.",
          "¿Qué prueba distingue seguir la posición de seguir el rótulo «subtotal»?",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C separa posición y etiqueta",
        paragraphs: [
          "A mantiene el orden y B modifica el modelo. En C las cifras viajan con sus rótulos.",
          "Si la respuesta cambia al nuevo primer valor, gana fuerza la hipótesis de posición. Si sigue el subtotal, revisa cómo usa las etiquetas.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Se perdió una capacidad tras el ajuste?",
        paragraphs: [
          "Pedimos SUR y recibimos la palabra dentro de un JSON. A) Probar otras palabras y puntuar contenido y formato por separado. B) Aumentar el rango. C) Permitir JSON solo a LoRA.",
          "Elige una prueba y anticipa qué verías si solo cambió el formato.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A distingue dos tipos de error",
        paragraphs: [
          "Si conserva las mayúsculas pero agrega JSON, el error afecta la instrucción de formato. B cambia el modelo y C aplica criterios distintos.",
          "Repite con ambas variantes. Incluye también sumas para investigar si el cambio afecta otra tarea.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Cuenta los parámetros de una proyección",
        paragraphs: [
          "Una matriz de 1024 por 1024 tiene 1.048.576 parámetros. Con r = 8, los dos factores de LoRA suman 8 × (1024 + 1024) = 16.384.",
          "Repite con r = 64. ¿Qué tendrías que medir para saber si el rango adicional mejora la extracción?",
        ],
        sources: [hu],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Comprueba el entorno con órdenes conocidas",
        lines: [
          "$ python3 labs/08/u03/lora_lab.py --train --steps 6 --out tmp/prueba.json",
          "# Prueba técnica con OC-2041 a OC-2043. Revisa tiempo y memoria.",
          "# Si falta el entorno, ensaya la corrección con make lab-08-u03.",
        ],
      },

  {
        type: "section",
        title: "Bloque 4",
        subtitle: "60 min — Taller (Evaluación 1)",
      },

  {
      type: "prose",
      kicker: "Taller 1",
      title: "¿Qué cambia cuando activamos LoRA?",
      paragraphs: [
        "Compara el mismo modelo con y sin adaptador sobre las mismas entradas. Fija la instrucción y la forma de generar cada respuesta.",
        "Antes de abrir las órdenes de evaluación, escribe qué mejora esperas y qué regresión te haría descartar el ajuste.",
      ],
    },

  {
      type: "prose",
      kicker: "Práctica",
      title: "OC-2042 ya tiene una solución conocida",
      paragraphs: [
        "Si una respuesta dice $96.000, la orden permite identificar el error. El flete de $26.000 quedó fuera del pago autorizado de $70.000.",
        "Ya usamos esta respuesta para discutir la regla. ¿Con qué documentos podríamos probar que la aprendimos?",
      ],
    },

  {
      type: "prose",
      kicker: "Protocolo",
      title: "Registra la decisión antes del ajuste",
      paragraphs: [
        "Completa la frase «La orden muestra… El modelo falla en… Elegimos probar… Cambiaríamos de decisión si…».",
        "Guarda una muestra revisada de la nueva plantilla y el criterio usado para separar los documentos.",
      ],
    },

  {
        type: "prose",
        kicker: "Taller",
        title: "Cómo iniciar la evaluación con órdenes nuevas",
        paragraphs: [
          "Usa --train --evaluar con el archivo de prueba que entregue el docente. La guía del laboratorio incluye el comando completo y una reserva de ejemplo.",
          "La ejecución compara ambas variantes y guarda el adaptador. Si solo dispones de la simulación, deja la medición pendiente.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Solo cambia el adaptador",
        viz: "uai08-lora-experiment",
        caption: "Fija consigna, entradas y decodificación. Puntúa órdenes nuevas y una tarea de control.",
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "¿Qué reservamos para la evaluación?",
        items: [
          "Las órdenes nuevas quedan fuera del ajuste y de la elección de instrucciones. Incluyen un caso sin monto autorizado.",
          "Los controles de cálculo y escritura examinan otras capacidades. Informa sus resultados por separado.",
        ],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "¿Mejoró la extracción con el adaptador?",
        paragraphs: [
          "La línea base usa el modelo de instrucciones. La otra variante añade LoRA. Compara cada monto y su cita en el mismo documento.",
          "Si solo mejora el formato, ¿compensa el costo del ajuste? Declara qué resultado cambiaría tu decisión.",
        ],
        sources: [hu],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Lee cada fila de la comparación",
        paragraphs: [
          "Para cada orden y variante, revisa JSON, folio, fecha de emisión y monto con evidencia. Cuando falta la aprobación, comprueba la abstención.",
          "Revisa los seis controles por separado. ¿La respuesta conserva el contenido aunque cambie el formato?",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Qué hacer si falla un control",
        paragraphs: [
          "Una regresión aparece cuando la base acertaba y la variante ajustada falla. Revisa las dos salidas literales para saber qué cambió.",
          "Si el problema persiste en más ejemplos, prueba una tasa menor con datos de desarrollo. Reserva documentos nuevos para evaluar ese cambio.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "¿Qué invalida una prueba de generalización?",
        paragraphs: [
          "Reutilizar una orden de prueba para elegir el rango convierte esa orden en material de desarrollo. Repite la evaluación con otra reserva.",
          "Mostrar en clase una respuesta permite que la conozca el equipo. Solo el proceso de entrenamiento determina qué ejemplos modificaron los pesos.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo evaluar tras elegir el rango?",
        paragraphs: [
          "El equipo eligió r con los resultados de su primera reserva. A) Repetir con otra semilla. B) Reordenar esos mismos casos. C) Usar documentos independientes.",
          "Explica qué información de la primera prueba influyó en el modelo elegido.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C conserva una prueba independiente",
        paragraphs: [
          "Cambiar el orden o la semilla conserva los casos que influyeron en la elección. Trátalos como datos de desarrollo.",
          "Fija el rango y puntúa otra reserva una sola vez. Comprueba que todos los folios sean nuevos.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué comparación permite atribuir el cambio a LoRA?",
        paragraphs: [
          "A) Base y adaptador sobre dos lotes equivalentes. B) Mismas entradas y configuración, con y sin adaptador. C) Mismas órdenes y una instrucción distinta para cada variante.",
          "Elige y explica cómo detectarías una regresión que el promedio oculte.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B permite comparar cada caso",
        paragraphs: [
          "A cambia los documentos y C cambia la regla. En B, busca una fila donde la base acertó y el adaptador falló.",
          "Contrasta el valor, la cita y los controles. Una ganancia en otro folio puede ocultar esa pérdida en el promedio.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Taller 1 de ajuste y comparación",
        paragraphs: [
          "Dedica 20 minutos a iniciar el ajuste, 25 a comparar las salidas y 15 a defender tu decisión. Registra segundos y memoria pico disponible.",
          "Si falta tiempo o falla el entorno, analiza la simulación en clase. Completa el entrenamiento y la comparación real en la ventana autónoma.",
        ],
      },

  {
        type: "bullets",
        kicker: "Entregable",
        title: "Evidencia para decidir si conviene usar LoRA",
        items: [
          "Entrega el cuaderno, la plantilla revisada, la partición, la versión del modelo y el adaptador entrenado.",
          "Adjunta el informe real por campo con citas, abstención, controles y costo de cómputo.",
          "Justifica tu decisión y señala qué otra prueba podría cambiarla.",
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
        title: "¿Qué mejora justifica mantener el adaptador?",
        subtitle: "En la próxima unidad compararemos licencias, costos y control de los datos",
      },
];
