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
          "Costo y latencia se deciden al elegir modelo, tamaño, cuantización, longitud de contexto y estrategia de generación. La infraestructura viene después, en otro curso.",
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
          "Eso permite separar un fallo de recuperación de un fallo de posición. Guion: labs/hours/guiones/08-genai-llms-u05.md.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué reloj manda según la interfaz",
        paragraphs: [
          "Trade-off: alargar la entrada mueve el prellenado y el primer token; alargar la salida mueve el ritmo y el tiempo total. Ganas fluidez percibida o throughput; no las dos con el mismo número.",
          "Pregunta guía: ¿alguien espera el monto en pantalla o el trabajo es un lote nocturno?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "El prellenado construye el estado de la entrada",
        items: [
          "Prellenado — el modelo lee la entrada y arma el estado de atención que va a reutilizar al generar.",
          "Una orden más larga alarga esta fase aunque la respuesta siga siendo un monto corto.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "TTFT es la espera hasta el primer token",
        items: [
          "TTFT — tiempo desde que sale la solicitud hasta el primer token. Puede incluir cola, red, prellenado y el primer paso de generación.",
          "En una pantalla donde alguien espera el monto, este reloj es el que se siente.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "TPOT es el ritmo después del primer token",
        items: [
          "TPOT — tiempo medio entre tokens generados, contado después del primero.",
          "En un lote nocturno de órdenes importa más el tiempo total y cuántos documentos salen por minuto.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El primer token abre dos relojes",
        viz: "uai08-stream-timeline",
        caption: "Desde el cliente, la interfaz interactiva mira la espera inicial. El lote mira también el tiempo total y el rendimiento agregado.",
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Prefill y decode no se pagan con el mismo reloj",
        viz: "latency-ttft-tpot",
        caption: "El prellenado escala con la entrada. El decode escala con los tokens de salida. Confundirlos atribuye mal un cambio de plantilla.",
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "Con estas marcas, el ritmo es 50 ms por token",
        latex: String.raw`\mathrm{TPOT}=\frac{t_{\mathrm{final}}-t_{\mathrm{primero}}}{N_{\mathrm{salida}}-1}=\frac{1{,}6\,\mathrm{s}-0{,}4\,\mathrm{s}}{24}=50\,\mathrm{ms}`,
        explanation: "Hay 25 tokens de salida. El primero llega a los 0,4 s y el último a los 1,6 s. Los 24 intervalos restantes promedian 50 ms. Si el proveedor agrupa tokens en un evento, se nombra así.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Añadir anexos que no cambian el monto debería mover el TTFT, no la rúbrica",
        paragraphs: [
          "La predicción se escribe antes de medir. Modelo, plantilla, temperatura y límite de salida quedan iguales. Se alternan las corridas.",
          "Se anotan versión, hardware, orden, concurrencia y si la caché estaba caliente.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Con pocas repeticiones se mira mediana y rango, no un solo shot",
        paragraphs: [
          "Una sola corrida no separa el ruido del efecto. El lab usa repeticiones y reporta first_event_ms y last_event_ms desde el cliente.",
          "Un evento puede agrupar varios tokens. Para informar TTFT o TPOT hay que confirmar tiempos por token o telemetría del servidor.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "El reloj que manda se declara con la interfaz, no con el promedio",
        paragraphs: [
          "Interactivo: umbral sobre la mediana de TTFT. Lote: umbral sobre tiempo total y documentos por minuto.",
          "Mezclar los dos en un solo «latencia» hace incomparable cualquier tabla.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Medir en máquina vacía no predice la espera bajo carga",
        paragraphs: [
          "Agrupar solicitudes sube el rendimiento agregado y puede subir la espera de una orden concreta.",
          "La espera se mide bajo la carga que importa, no en un puerto libre de LM Studio a las 2 a.m.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Alargas OC-2041 con anexos y el primer token tarda más. ¿Qué fase moviste?",
        paragraphs: [
          "A) Solo TPOT. B) El prellenado y, con él, el TTFT. C) El orquestador de agentes.",
          "Elige. La respuesta sigue.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: más tokens de entrada alargan el estado inicial",
        paragraphs: [
          "A sería el síntoma de más tokens de salida. C es otro curso. B coincide con el mecanismo del bloque.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Un lote nocturno de órdenes. ¿Qué reloj usas para aceptar la configuración?",
        paragraphs: [
          "A) Solo TTFT, porque «es lo que siente el usuario». B) Tiempo total y documentos por minuto. C) El ranking de una arena pública.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: en lote nadie mira el primer carácter de cada JSON",
        paragraphs: [
          "A aplica a la pantalla interactiva. C no es el dominio. El programa pide nombrar el reloj según la interfaz.",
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
      type: "viz",
      kicker: "Punch",
      title: "A bajo volumen gana el contador; a alto volumen cambia el cruce",
      viz: "cost-crossover",
      caption: "Mismo caso, distinto volumen mensual: el punto de cruce entre API y despliegue propio mueve la recomendación aunque el monto aprobado sea el mismo.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es qué token se cobra y cuántas veces",
        paragraphs: [
          "Trade-off: el contexto repetido paga entrada en cada orden, salvo caché de prefijo. La salida suele ser más cara por token. Un reintento es otro intento: entra en la suma.",
          "Pregunta guía: ¿estás cotizando el documento procesado o la respuesta aceptable?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Entrada y salida no cuestan lo mismo",
        items: [
          "Tokens de entrada — documento e instrucción. Tokens de salida — la respuesta.",
          "Muchas tarifas cobran distinto cada lado. Repetir el mismo prefijo paga la entrada una y otra vez, salvo precio de caché.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La caché de prefijo rebaja lo ya visto, no lo nuevo",
        items: [
          "Caché de prefijo — el proveedor cobra un precio menor por la parte de la entrada que ya está en caché.",
          "n_cache es esa parte. El resto de la entrada paga tarifa llena. Sin evidencia de la política, no se inventa el descuento.",
        ],
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "Cada intento suma entrada, caché y salida",
        latex: String.raw`C_{\mathrm{intento}}=\frac{(n_{\mathrm{in}}-n_{\mathrm{cache}})r_{\mathrm{in}}+n_{\mathrm{cache}}r_{\mathrm{cache}}+n_{\mathrm{out}}r_{\mathrm{out}}}{10^6}+C_{\mathrm{otros}}`,
        explanation: "Las tarifas están por millón de tokens. C_otros suma recuperación, herramientas y lo que no sea el modelo. Un reintento es otro intento.",
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "El costo útil se reparte solo entre las respuestas aceptadas",
        viz: "uai08-inference-cost",
        caption: "Ejemplo simulado. Ocho respuestas cumplen la regla después de diez intentos. Los dos fallidos igual se pagaron.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "El costo por respuesta aceptable es el que decide la configuración",
        paragraphs: [
          "El costo por documento procesado puede verse barato si muchos JSON parsean y el monto es falso. Esos intentos se pagaron y no sirven.",
          "La rúbrica del curso exige evidencia del campo. Sin aceptación, no hay costo unitario útil.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "El lab proyecta al mes con moneda, fecha y fuente de tarifa",
        paragraphs: [
          "Se multiplica el costo por documento por el volumen mensual y se vuelve a calcular al cambiar el largo de entrada, el uso de caché o los reintentos.",
          "Una tarifa sin fecha no se puede revisar cuando el proveedor la cambie. El script deja el costo vacío si el servidor no informa tokens.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Pasar OC-2041 entera paga más entrada; el fragmento puede perder la línea",
        paragraphs: [
          "El documento completo deja subtotal y monto aprobado a la vista. El fragmento ahorra n_in y puede omitir la línea autorizada.",
          "Se comparan costo, cobertura y exactitud. Un contexto más breve no gana si deja de ver el campo que la regla exige.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Olvidar los reintentos subestima el costo por aceptación",
        paragraphs: [
          "Diez intentos para ocho aceptaciones: el numerador son diez. Reportar solo las ocho es maquillaje.",
          "Si la aceptación es cero, se informa el gasto y se detiene. No se inventa un costo unitario.",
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
        title: "La opción B: el denominador son las aceptadas; el numerador incluye las diez",
        paragraphs: [
          "A sería el costo por documento procesado. C no es un conteo de documentos. El bloque pide nombrar ambos.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué falta para defender una proyección mensual?",
        paragraphs: [
          "A) Solo el volumen. B) Moneda, fecha y fuente de la tarifa, más el protocolo de muestreo. C) Un logo del proveedor.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el número es perecible sin metadatos de tarifa",
        paragraphs: [
          "A no se puede auditar. C no enseña. Coincide con la unidad 4: el supuesto se escribe al lado del número.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es cuántos bits y cuánta caché KV",
        paragraphs: [
          "Trade-off: menos bits bajan memoria y pueden subir velocidad; la calidad del monto no está garantizada. La KV crece con el contexto vivo y con las secuencias concurrentes.",
          "Pregunta guía: ¿el ahorro de bits se midió sobre el mismo modelo y los mismos documentos?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Cuantizar es guardar los pesos con menos bits",
        items: [
          "Cuantización — reducir los bits con los que se almacenan los pesos, en general después del entrenamiento.",
          "La memoria del proceso no es solo esos pesos: también hay metadatos, activaciones y la caché de la atención.",
        ],
        sources: [gptq],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La caché KV crece con el contexto vivo",
        items: [
          "Caché KV — claves y valores de los tokens ya procesados, para no recomputarlos en cada token nuevo.",
          "Su tamaño crece con el largo del contexto y con cuántas secuencias están activas a la vez.",
        ],
        sources: [pagedAttention],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Agrupar solicitudes sube el rendimiento y puede subir la espera",
        items: [
          "Procesamiento por lotes — juntar solicitudes para usar mejor el cómputo.",
          "Las solicitudes por segundo pueden subir. La espera de una orden concreta se mide bajo la carga que importa.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "La escalera de bits no es una promesa de paridad",
        viz: "quant-ladder",
        caption: "Bajar bits ahorra memoria de pesos. Hay que medir el monto aprobado, no solo el tamaño del archivo.",
        sources: [gptq],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "La caché se reparte en bloques, no en un solo tramo",
        viz: "uai08-kv-pages",
        caption: "Esquema a partir de la figura 6 de Kwon et al. Bloques lógicos seguidos pueden quedar en posiciones físicas separadas.",
        sources: [pagedAttention],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "PagedAttention midió más rendimiento a latencia parecida",
        paragraphs: [
          "Kwon et al. compararon su manejo de la caché con las alternativas de sus experimentos y reportaron entre 2 y 4 veces el rendimiento agregado, a latencia comparable.",
          "El factor es de ese estudio, no una promesa para cualquier GPU ni para LM Studio en sala.",
        ],
        sources: [servingResults],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "GPTQ comprime los pesos después de entrenar",
        paragraphs: [
          "Frantar et al. aproximan los pesos capa por capa, ya terminado el entrenamiento, y comparan calidad y rendimiento en modelos y equipos concretos.",
          "Poner menos bits en los pesos y repartir la caché en bloques actúan sobre memorias distintas: una no sustituye a la otra.",
        ],
        sources: [gptq],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Dos precisiones, el mismo modelo y los mismos documentos",
        paragraphs: [
          "Si cambia más de una cosa, el efecto de los bits no se puede atribuir. Se anota la memoria pico y si ese número es del proceso o solo del acelerador.",
          "Se comparan tiempos y exactitud por campo, con el monto aprobado como campo crítico.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Si ambas precisiones se pasan del presupuesto, se prueba un modelo menor",
        paragraphs: [
          "Los umbrales de calidad y de latencia se escriben antes de elegir el tamaño. No se relaja el monto aprobado para que quepa el modelo grande.",
          "Un 7B que acierta 180000 gana a un 70B cuantizado que copia 225000.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "INT4 baja memoria y el monto pasa de 180000 a 225000. ¿Gana la configuración?",
        paragraphs: [
          "A) Sí, porque cabe en la GPU. B) No: falló el mínimo de calidad. C) Sí, si el TTFT mejoró.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el ahorro de bits no compra un campo falso",
        paragraphs: [
          "A y C optimizan recursos. El programa exige las tres medidas. El campo crítico no se relaja.",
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
        title: "La opción B: son mecanismos distintos y se miden aparte",
        paragraphs: [
          "A confunde artefactos. C no aplica. Kwon pagina bloques de caché; Frantar aproxima pesos post-entrenamiento.",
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
      type: "viz",
      kicker: "Punch",
      title: "Contexto largo y recuperación apilan capas distintas de costo y riesgo",
      viz: "context-stack",
      caption: "Pegar el documento entero evita un índice y paga entrada completa. Los fragmentos ahorran tokens y dependen de que el campo crítico viaje.",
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
        kicker: "Encuadre",
        title: "La variable de este bloque es dónde está la evidencia y qué se omitió",
        paragraphs: [
          "Trade-off: el contexto extenso evita un índice y paga más entrada, con degradación según la posición. El fragmento ahorra y puede perder la línea del monto.",
          "Pregunta guía: ¿el error es de posición (el dato estaba) o de selección (nunca llegó)?",
        ],
      },

  {
        type: "viz",
        kicker: "Evidencia",
        title: "La evidencia en el medio del contexto se usa peor",
        viz: "lost-middle",
        caption: "En Liu et al., varios modelos acertaron más cuando la evidencia estaba cerca del principio o del final del contexto.",
        sources: [contextPosition],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Lost in the middle es degradación por posición, no por ausencia",
        items: [
          "Degradación por posición — el modelo usa peor la información del tramo medio del contexto, aun cuando está presente.",
          "Si el fragmento recuperado no contiene el monto, el error es de selección: el modelo no llegó a ver el dato.",
        ],
        sources: [contextPosition],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Mover la evidencia no es lo mismo que no recuperarla",
        paragraphs: [
          "Modelo, pregunta, límite de salida y documentos se mantienen. Se anota qué fragmentos volvieron y si el correcto iba entre ellos.",
          "Liu et al. (Fig. 1) mueven la posición de la evidencia. El taller copia ese control sobre órdenes sintéticas, no el número del paper.",
        ],
        sources: [contextPosition],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "El demo del lab acepta nueve con documento completo y seis con fragmentos",
        paragraphs: [
          "Tres casos, tres repeticiones: nueve intentos por condición. Con fragmentos, un caso omite el monto vigente y cae la aceptación.",
          "Eso enseña el costo por respuesta aceptable: se pagaron intentos que no sirvieron porque la evidencia no estaba.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "La recomendación nombra la medida que la cambiaría",
        paragraphs: [
          "Se comparan documento completo y fragmentos en folio, fecha y monto. La tabla cierra calidad, latencia y costo con la misma regla.",
          "La recomendación dice qué medición —un TTFT peor, un costo por aceptación más alto, un monto mal leído— haría elegir la otra configuración.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Atribuir a «el modelo es tonto» un fragmento que no trae el monto",
        paragraphs: [
          "Si la línea de resmas no está en el contexto, copiar el subtotal es coherente con lo visible. Eso no se arregla cuantizando.",
          "Eval 2 exige declarar cobertura: ¿el monto aprobado estaba en la entrada sí o no?",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El monto está en el medio de un contexto largo y el modelo copia el subtotal del final. ¿Qué hipótesis es más económica?",
        paragraphs: [
          "A) Falta un Service Mesh. B) Degradación por posición. C) Hay que hacer LoRA del folio.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el dato llegó; el uso según posición es el objeto de Liu et al.",
        paragraphs: [
          "A es otro curso. C es la vía equivocada para un hecho de un documento. B se prueba moviendo la evidencia al inicio o al final.",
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
        title: "La opción B: sin el campo en el prefijo no hay degradación de posición",
        paragraphs: [
          "A exige que la evidencia esté presente. C no explica el campo. El lab está diseñado para ver esa omisión.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Eval 2 cierra calidad, latencia y costo sobre las mismas órdenes",
        paragraphs: [
          "Lab: labs/08/u05/measure_inference.py. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u05.md.",
          "Entrega el JSON, el protocolo y una recomendación que nombra qué evidencia la cambiaría.",
        ],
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
        type: "prose",
        kicker: "Síntesis",
        title: "Sin las tres medidas, la configuración no se recomienda",
        paragraphs: [
          "TTFT o TPOT según la interfaz. Costo por aceptación, no por JSON bonito. Bits y posición como variables del modelo.",
          "La siguiente unidad pregunta si esa configuración, ya medida, sirve al dominio: hay que construir el conjunto propio.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "Una configuración sin las tres medidas no se recomienda",
        subtitle: "Siguiente · un protocolo de evaluación de dominio",
      },
];
