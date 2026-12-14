import type { Slide } from "../../../lib/slides";

const pagedAttention = {
  key: "kwon2023pagedattention",
  label: "Kwon et al. (2023)",
  locator: "§§4.2–4.3, Fig. 6",
  url: "https://arxiv.org/html/2309.06180#S4.SS2",
};
const servingResults = {
  ...pagedAttention,
  locator: "§6, evaluación",
  url: "https://arxiv.org/html/2309.06180#S6",
};
const gptq = {
  key: "frantar2023gptq",
  label: "Frantar et al. (2023)",
  locator: "§§4–5",
  url: "https://arxiv.org/html/2210.17323#S4",
};
const contextPosition = {
  key: "liu2024lostmiddle",
  label: "Liu et al. (2024)",
  locator: "§2, Fig. 1",
  url: "https://aclanthology.org/2024.tacl-1.9/",
};

export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 08 · Unidad 5",
    title: "Latencia, costo y contexto se deciden en el modelo, no en la nube",
    subtitle: "Inferencia: TTFT, tokens y cuantización · prelectura",
  },
  {
    type: "prose",
    kicker: "Tesis",
    title: "Una configuración más rápida que se equivoca de campo no gana",
    paragraphs: [
      "Costo y latencia se fijan al elegir modelo, tamaño, cuantización, longitud de contexto y estrategia de generación. La infraestructura viene después, en otro curso.",
      "El caso sigue siendo OC-2041. Aceptar es devolver 180000, no el subtotal 225000. Las tres medidas —calidad, tiempo y costo— se leen juntas.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar debes recomendar con las tres medidas del mismo caso",
    items: [
      "Descomponer la latencia en TTFT y TPOT y decir cuál importa según la interfaz.",
      "Estimar el costo unitario distinguiendo entrada, salida, caché y reintentos.",
      "Medir el efecto de la cuantización sobre calidad, memoria y velocidad.",
      "Comparar documento completo y fragmentos, declarando el compromiso de posición y cobertura.",
    ],
  },
  {
    type: "prose",
    kicker: "Hilo",
    title: "Eval 2 mide las mismas órdenes con configuraciones distintas",
    paragraphs: [
      "Corpus: labs/08/ordenes/. El script measure_inference.py compara documento completo y fragmentos. En un caso los fragmentos omiten el monto vigente.",
      "Eso separa un fallo de recuperación de un fallo de posición. Guion: labs/hours/guiones/08-genai-llms-u05.md.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "El numerador incluye los intentos que se rechazaron",
    items: [
      "Costo por documento procesado divide el gasto por los enviados.",
      "Costo por respuesta aceptable divide el mismo gasto solo por quienes pasaron la rúbrica.",
      "Si ninguno se acepta, se informa el gasto total y aceptación cero. No se divide por cero.",
    ],
  },
  {
    type: "prose",
    kicker: "Arco",
    title: "Cuatro apuestas con OC-2041: reloj, token, bit y cobertura",
    paragraphs: [
      "Cada bloque plantea la tensión, muestra el mecanismo, devuelve el callback al monto aprobado y cierra en el lab — no un catálogo de términos en fila.",
    ],
  },

  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Anatomía de la latencia",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "La pantalla de aprobación espera el primer token; el lote espera el turno completo",
    items: [
      "Misma orden OC-2041: folio, fecha y monto aprobado con evidencia.",
      "Interfaz interactiva: alguien mira la espera hasta ver «180000». Lote nocturno: importan documentos por minuto.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Añades anexos que no cambian el monto y el primer token tarda más",
    paragraphs: [
      "La rúbrica sigue pidiendo 180000. La salida sigue siendo corta. Solo creció la entrada.",
      "Antes de abrir el profiler: ¿moviste el reloj de la pantalla o el ritmo después del primer token?",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Prellenado, TTFT y TPOT nombran fases distintas de la misma corrida",
    items: [
      "Prellenado — el modelo lee la entrada y arma el estado de atención que reutiliza al generar.",
      "TTFT — tiempo hasta el primer token; en pantalla, este reloj es el que se siente.",
      "TPOT — tiempo medio entre tokens después del primero; gobierna el ritmo y el tiempo total de salida.",
    ],
    sources: [pagedAttention],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Prefill y decode no se pagan con el mismo reloj",
    viz: "latency-ttft-tpot",
    caption: "El prellenado escala con la entrada. El decode escala con los tokens de salida. Confundirlos atribuye mal un cambio de plantilla.",
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "Con estas marcas, el ritmo es 50 ms por token",
    latex: String.raw`\mathrm{TPOT}=\frac{t_{\mathrm{final}}-t_{\mathrm{primero}}}{N_{\mathrm{salida}}-1}=\frac{1{,}6\,\mathrm{s}-0{,}4\,\mathrm{s}}{24}=50\,\mathrm{ms}`,
    explanation:
      "Hay 25 tokens de salida. El primero llega a los 0,4 s y el último a los 1,6 s. Los 24 intervalos restantes promedian 50 ms. Si el proveedor agrupa tokens en un evento, se nombra así.",
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "El primer token abre dos relojes según la interfaz",
    viz: "uai08-stream-timeline",
    caption: "La vista interactiva prioriza TTFT. El lote prioriza tiempo total y rendimiento agregado bajo la misma configuración.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Kwon separa el costo de leer la entrada del de emitir la salida",
    paragraphs: [
      "El prellenado procesa todos los tokens de entrada antes del primer token de salida. Alargar anexos mueve esa fase aunque el JSON final siga siendo un monto corto.",
      "Medir en máquina vacía no predice la espera bajo carga: la agrupación sube el throughput y puede subir la espera de una orden concreta.",
    ],
    sources: [pagedAttention],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "OC-2041 con anexos legales: el fallo de UX no es copiar 225000, es hacer esperar",
    paragraphs: [
      "Si el monto sigue siendo 180000 pero el TTFT cruza el umbral, la configuración pierde en pantalla aunque «acierte».",
      "En lote, el mismo alargamiento puede ser irrelevante si el tiempo total por documento sigue dentro del turno.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Alargas la entrada con anexos y el primer token tarda más. ¿Qué fase moviste?",
    paragraphs: [
      "A) Solo TPOT. B) El prellenado y, con él, el TTFT. C) El orquestador de agentes.",
      "Elige antes de pasar.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: más tokens de entrada alargan el estado inicial, no el ritmo de un monto corto",
    paragraphs: [
      "A sería el síntoma de más tokens de salida. C es otro curso. El bloque pide nombrar el reloj según la interfaz, no mezclar ambos en un solo «latencia».",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "measure_inference.py registra primer y último evento por condición",
    lines: [
      "$ make lab-08-u05",
      "# labs/08/u05/measure_inference.py. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u05.md",
      "# Por defecto usa tiempos simulados para practicar el protocolo. Con --model mide un servidor OpenAI-compatible"
    ],
  },

  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — Anatomía del costo",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Cada intento sobre OC-2041 suma tokens aunque el JSON sea rechazado",
    items: [
      "Entrada: documento e instrucción. Salida: el JSON con folio, fecha y monto.",
      "Un reintento por formato inválido o monto sin evidencia es otro intento en el numerador.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Diez corridas, ocho pasan la rúbrica: ¿cuál es el costo «unitario» que recomiendas?",
    paragraphs: [
      "Ocho JSON bonitos. Diez facturas pagadas al proveedor. Dos montos falsos que igual consumieron entrada y salida.",
      "Si divides solo entre ocho, el negocio cree que extracción fiel es más barata de lo que es.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Entrada, salida y caché de prefijo no se cobran como un solo token genérico",
    items: [
      "Tokens de entrada — documento e instrucción. Tokens de salida — la respuesta; muchas tarifas cobran más por ellos.",
      "Caché de prefijo — precio menor por la parte de la entrada ya vista; n_cache es esa parte, el resto paga tarifa llena.",
    ],
  },
  {
    type: "equation",
    kicker: "Punch",
    title: "Cada intento suma entrada, caché y salida",
    latex: String.raw`C_{\mathrm{intento}}=\frac{(n_{\mathrm{in}}-n_{\mathrm{cache}})r_{\mathrm{in}}+n_{\mathrm{cache}}r_{\mathrm{cache}}+n_{\mathrm{out}}r_{\mathrm{out}}}{10^6}+C_{\mathrm{otros}}`,
    explanation:
      "Las tarifas están por millón de tokens. C_otros suma recuperación, herramientas y lo que no sea el modelo. Un reintento es otro intento.",
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "A bajo volumen gana el contador; a alto volumen cambia el cruce",
    viz: "cost-crossover",
    caption: "Mismo caso, distinto volumen mensual: el punto de cruce entre API y despliegue propio mueve la recomendación aunque el monto aprobado sea el mismo.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "El costo por respuesta aceptable es el que decide la configuración",
    paragraphs: [
      "El costo por documento procesado puede verse barato si muchos JSON parsean y el monto es falso. Esos intentos se pagaron y no sirven.",
      "Proyectar al mes exige moneda, fecha y fuente de la tarifa. Un número sin metadatos no se puede revisar cuando el proveedor lo cambie.",
    ],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Pegar OC-2041 entera paga más entrada; el fragmento barato puede no traer 180000",
    paragraphs: [
      "El documento completo deja subtotal y monto aprobado a la vista. El fragmento ahorra n_in y puede omitir la línea autorizada.",
      "Se comparan costo, cobertura y exactitud. Un contexto más breve no gana si deja de ver el campo que la regla exige.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Diez intentos, ocho aceptados. ¿Cuál es el denominador del costo útil?",
    paragraphs: [
      "A) Diez. B) Ocho. C) El número de tokens de salida.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el denominador son las aceptadas; el numerador incluye las diez corridas",
    paragraphs: [
      "A sería costo por documento procesado. C no es un conteo de documentos. Olvidar los rechazados es maquillar el costo por extracción fiel.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "La tabla del script resume costo por intento y por intento aceptable",
    lines: [
      "$ make lab-08-u05",
      "# labs/08/u05/measure_inference.py. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u05.md",
      "# Si conoces la tarifa, pasa --input-rate, --output-rate, --currency y --rate-source"
    ],
  },

  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Cuantización, KV y agrupación",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "La GPU tiene presupuesto de memoria: pesos, KV y solicitudes en paralelo compiten",
    items: [
      "Mismo modelo, mismos documentos OC-2041: cambias bits o carga, no la rúbrica.",
      "El campo crítico sigue siendo 180000. Un ahorro que copia 225000 no es victoria.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "INT4 libera VRAM y el modelo empieza a citar el subtotal impreso",
    paragraphs: [
      "La latencia mejoró. La factura entra. El JSON es válido. El monto es 225000.",
      "¿Recomiendas esa configuración porque «cabe» o porque cumple las tres medidas?",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Cuantización, caché KV y lote actúan sobre memorias distintas",
    items: [
      "Cuantización — menos bits en los pesos, en general después del entrenamiento; no garantiza el mismo monto.",
      "Caché KV — claves y valores de tokens ya procesados; crece con el contexto vivo y con secuencias concurrentes.",
      "Procesamiento por lotes — juntar solicitudes para mejorar uso del cómputo; puede subir la espera de una orden concreta.",
    ],
    sources: [gptq, pagedAttention],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La escalera de bits no es una promesa de paridad en el monto",
    viz: "quant-ladder",
    caption: "Bajar bits ahorra memoria de pesos. Hay que medir el monto aprobado, no solo el tamaño del archivo.",
    sources: [gptq],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La caché se reparte en bloques, no en un solo tramo",
    viz: "uai08-kv-pages",
    caption: "Esquema a partir de la figura 6 de Kwon et al. Bloques lógicos seguidos pueden quedar en posiciones físicas separadas.",
    sources: [pagedAttention],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "PagedAttention y GPTQ responden preguntas distintas en el mismo servidor",
    paragraphs: [
      "Kwon et al. reportan entre 2 y 4 veces el rendimiento agregado a latencia comparable en sus experimentos — no una promesa para cualquier GPU en sala.",
      "Frantar et al. comprimen pesos capa por capa post-entrenamiento. Menos bits y KV paginada no son el mismo botón.",
    ],
    sources: [servingResults, gptq],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Interactivo y lote no comparten el mismo régimen de servicio",
    viz: "inference-regimes",
    caption: "Bajo agrupación, el throughput sube y la cola de una pantalla concreta puede alargarse. El reloj que importa depende de la interfaz.",
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Un 7B que acierta 180000 gana a un 70B cuantizado que copia 225000",
    paragraphs: [
      "Los umbrales de calidad y latencia se escriben antes de elegir tamaño. No se relaja el monto aprobado para que quepa el modelo grande.",
      "Si ambas precisiones exceden presupuesto, se prueba un modelo menor — no un campo falso más rápido.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿PagedAttention y GPTQ optimizan la misma memoria?",
    paragraphs: [
      "A) Sí, ambas comprimen pesos. B) No: una pagina la KV y la otra cuantiza pesos. C) Solo en API cerrada.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: mecanismos distintos; se miden aparte sobre los mismos documentos",
    paragraphs: [
      "A confunde artefactos. C no aplica. Cuantizar no restaura un campo ausente; paginar KV no corrige un monto leído del subtotal.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Repite el protocolo con dos precisiones y anota memoria pico",
    lines: [
      "$ make lab-08-u05",
      "# labs/08/u05/README.md y measure_inference.py. Misma base, mismos documentos, mismo hardware",
      "# Guion: labs/hours/guiones/08-genai-llms-u05.md"
    ],
  },

  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Contexto extenso (Evaluación 2)",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Eval 2 enfrenta documento completo y fragmentos sobre las mismas órdenes",
    items: [
      "Corpus: labs/08/ordenes/. Condiciones: OC-2041 entera versus trozos recuperados.",
      "La entrega compara calidad, latencia y costo con la misma regla de 180000.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "El modelo copia 225000: ¿falló porque no vio 180000 o porque lo vio en el medio?",
    paragraphs: [
      "Sin cobertura declarada, «lost in the middle» y «el fragmento no trajo el campo» se confunden.",
      "La pregunta económica: ¿el dato estaba en la entrada sí o no?",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Degradación por posición y error de selección no son el mismo diagnóstico",
    items: [
      "Degradación por posición — el modelo usa peor la información del tramo medio aun cuando está presente.",
      "Error de selección — el fragmento recuperado no contiene el monto; el modelo nunca llegó a ver 180000.",
    ],
    sources: [contextPosition],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Contexto largo y recuperación apilan capas distintas de costo y riesgo",
    viz: "context-stack",
    caption: "Pegar el documento entero evita un índice y paga entrada completa. Los fragmentos ahorran tokens y dependen de que el campo crítico viaje.",
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La evidencia en el medio del contexto se usa peor en varios modelos medidos",
    viz: "lost-middle",
    caption: "Liu et al. movieron la posición de la evidencia. El taller replica el control sobre órdenes sintéticas, no el número del paper.",
    sources: [contextPosition],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Liu separa mover la evidencia de no recuperarla",
    paragraphs: [
      "Modelo, pregunta, límite de salida y documentos se mantienen. Se anota qué fragmentos volvieron y si el correcto iba entre ellos.",
      "Atribuir a «el modelo es tonto» un fragmento sin la línea del monto es incoherente: copiar el subtotal es coherente con lo visible.",
    ],
    sources: [contextPosition],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "El demo acepta nueve con documento completo y seis con fragmentos porque un caso omite el monto",
    paragraphs: [
      "Tres casos, tres repeticiones por condición. Con fragmentos, la omisión enseña el costo por respuesta aceptable: se pagaron intentos inútiles.",
      "La recomendación dice qué medición —TTFT, costo por aceptación o monto mal leído— haría elegir la otra configuración.",
    ],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "Los fragmentos no incluyen 180000 y el modelo escribe 225000. ¿Qué falló?",
    paragraphs: [
      "A) Lost in the middle. B) Selección: el modelo no vio el campo. C) La tarifa de la API.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: sin el campo en el prefijo no hay degradación de posición que invocar",
    paragraphs: [
      "A exige evidencia presente en un contexto largo. C no explica el campo. Eval 2 exige declarar cobertura antes de culpar al modelo.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Eval 2 cierra calidad, latencia y costo sobre las mismas órdenes",
    lines: [
      "$ make lab-08-u05",
      "# labs/08/u05/measure_inference.py. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u05.md",
      "# Entrega el JSON, el protocolo y una recomendación que nombra qué evidencia la cambiaría. Un factor por corrida",
      "# mediana y rango"
    ],
  },

  {
    type: "prose",
    kicker: "Teoría",
    title: "Tres papers, tres palancas: KV, bits y posición de la evidencia",
    paragraphs: [
      "Kwon optimiza cómo se almacena la caché durante el servicio. Frantar comprime pesos después de entrenar. Liu mide cómo la posición cambia el uso de un hecho presente.",
      "Ninguno sustituye la rúbrica de 180000 ni el protocolo de Eval 2. La unidad 6 pregunta si esa configuración se sostiene en un conjunto propio.",
    ],
    sources: [pagedAttention, gptq, contextPosition],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Tres papers, tres preguntas distintas",
    items: [
      "Kwon et al. (2023) — bloques de KV desde el prellenado hasta el token siguiente.",
      "Liu et al. (2024) — qué posición de la evidencia se movió y en qué modelos.",
      "Frantar et al. (2023) — comprimir pesos frente a mediciones en un hardware concreto.",
    ],
    sources: [pagedAttention, contextPosition, gptq],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin las tres medidas, la configuración no se recomienda",
    subtitle: "Siguiente · un protocolo de evaluación de dominio",
  },
];