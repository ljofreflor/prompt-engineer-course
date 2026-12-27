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
        title: "¿Cuánto cuesta una respuesta correcta?",
        subtitle: "Inferencia, latencia y contexto",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "El costo de equivocarse de campo",
        paragraphs: [
          "La orden OC-2041 autoriza $180.000. Si el modelo copia el subtotal de $225.000, el pago sería $45.000 mayor.",
          "¿Cuánto tarda la respuesta, cuánto cuesta y qué dato del documento permite aceptarla?",
        ],
      },

  {
        type: "bullets",
        kicker: "Al finalizar",
        title: "Cómo elegir una configuración de inferencia",
        items: [
          "Distinguir la espera inicial del ritmo de generación y medirlas cuando haya datos por token.",
          "Calcular costo por aceptación y proyectarlo al mes con reintentos.",
          "Medir memoria, velocidad y aciertos de dos precisiones. Comparar también dos tamaños con reglas comunes.",
          "Comprobar si los fragmentos contienen el dato necesario.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "Del monto aprobado al total vigente",
        paragraphs: [
          "En OC-2041 buscamos el monto aprobado. En las tres órdenes del Taller 2 buscamos el total vigente y excluimos las cotizaciones.",
          "La regla común exige identificar el campo y citar su respaldo. En OC-073 solo una de las dos entradas contiene el total vigente.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "¿Qué intentos entran en la cuenta?",
        items: [
          "Suma lo que costaron todos los intentos, incluidos los rechazados.",
          "Divide ese gasto por el número de intentos para estimar el costo medio, o por las respuestas aceptadas para estimar el costo por aceptación.",
          "Si ninguna respuesta cumple, informa gasto y cero aceptaciones. El cociente queda sin definir.",
        ],
      },

  {
        type: "prose",
        kicker: "Recorrido",
        title: "¿Qué cambia al reducir la entrada?",
        paragraphs: [
          "Un fragmento más corto puede ahorrar tiempo y dinero. Si omite la frase que autoriza el pago, ¿cómo cambia el costo por respuesta aceptada?",
          "Mediremos la espera y el gasto. Luego cambiaremos la precisión de los pesos y la parte del documento que recibe el modelo.",
        ],
      },

  {
        type: "section",
        title: "Bloque 1",
        subtitle: "60 min — Anatomía de la latencia",
      },

  {
      type: "bullets",
      kicker: "Caso",
      title: "¿Quién espera la respuesta?",
      items: [
        "En pantalla, el primer texto indica que empezó la respuesta. Para autorizar un pago necesitamos el monto y su respaldo completos.",
        "En el lote nocturno importa cuántas órdenes válidas completamos por minuto.",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "¿Qué demora añadir un anexo?",
      paragraphs: [
        "Conserva la instrucción y el monto de OC-2041. Agrega al final un anexo que no modifique ningún campo.",
        "Predice cuándo aparecerá el primer texto y cuánto tardará en completarse la respuesta.",
      ],
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "El primer texto puede ser una llave",
      paragraphs: [
        "Ver «{» confirma que el modelo empezó a responder. El monto y su respaldo pueden llegar mucho después.",
        "¿Qué marca de tiempo usarías para informar que el pago ya se puede revisar?",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Dos etapas para explicar la espera",
        paragraphs: [
          "Para responder, el modelo primero procesa la entrada y después genera la salida. La red y la cola del servidor también consumen tiempo.",
          "Con una salida breve, ¿qué etapa conviene medir si alargamos el documento?",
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
        title: "Del texto al primer token",
        viz: "latency-ttft-tpot",
        caption: "La entrada afecta el prellenado. ¿Cuántos pasos más hacen falta para completar la salida?",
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
        title: "Prueba con una entrada larga y otra corta",
        paragraphs: [
          "Añade un anexo neutro a la misma orden. Alterna el orden de ejecución y mantén fijos modelo, plantilla, temperatura y límite de salida.",
          "Registra versión, equipo, concurrencia y estado de la caché. Contrasta las marcas de tiempo sin cambiar la regla de acierto.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "La primera entrega de texto puede agrupar tokens",
        paragraphs: [
          "El cliente registra los tiempos hasta el primer y el último evento con texto. Resume cada serie con mediana y rango.",
          "Para informar TTFT o TPOT exige marcas por token o telemetría equivalente. Si solo hay eventos, deja esos dos indicadores pendientes.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "¿Qué demora acepta el usuario?",
        paragraphs: [
          "Fija el límite antes de medir. Para mostrar un avance usa el tiempo al primer texto. Para revisar un pago mide hasta recibir el documento completo.",
          "Para el lote cuenta documentos aceptados por minuto. Pocas repeticiones dicen poco sobre las esperas extremas.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "El efecto de la carga simultánea",
        paragraphs: [
          "Agrupar solicitudes puede aumentar el rendimiento y también la espera de una orden concreta.",
          "¿Qué carga de trabajo tendrías que reproducir para evaluar el cierre de mes?",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Los anexos retrasan el primer texto. ¿Qué mediste?",
        paragraphs: [
          "A) Preparación exacta del modelo. B) Tiempo por token de salida. C) Demora hasta el primer texto recibido.",
          "Propón un control para separar preparación y cola del servidor.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · El cliente incluye varias esperas",
        paragraphs: [
          "El primer evento puede agrupar varios tokens. Una entrada larga sugiere más trabajo inicial, pero también hay red y espera.",
          "Fija carga y salida, alterna longitudes y pide marcas del servidor para aislar fases.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El lote debe terminar antes de las seis. ¿Qué compruebas?",
        paragraphs: [
          "A) Mediana hasta el primer texto. B) Cuándo termina el lote y cuántas órdenes pasan. C) Tokens por segundo de una orden.",
          "Explica cómo incluirías los reintentos.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · El plazo incluye reintentos y validación",
        paragraphs: [
          "Cronometra desde el envío inicial hasta el cierre. Cuenta órdenes únicas aceptadas y pendientes.",
          "El primer evento y el ritmo de una solicitud no dicen cuándo terminó todo el trabajo.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Compara las marcas del cliente",
        lines: [
          "# Ensayo con tiempos simulados",
          "$ make lab-08-u05",
          "# Medición real con el ID del servidor y el equipo registrados",
          "$ python3 labs/08/u05/measure_inference.py --model \"$MODELO\" --hardware \"$EQUIPO\" --repeats 5",
          "# Lee first_event_ms y last_event_ms. Reserva TTFT y TPOT para marcas por token.",
        ],
      },

  {
        type: "section",
        title: "Bloque 2",
        subtitle: "60 min — Anatomía del costo",
      },

  {
      type: "bullets",
      kicker: "Caso",
      title: "¿Cuánto cuesta corregir una respuesta?",
      items: [
        "La entrada incluye documento e instrucción. La salida incluye folio, fecha, monto y evidencia.",
        "Si el sistema vuelve a consultar porque falta una cita, suma también esa segunda llamada.",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "Diez intentos por ocho respuestas aceptables",
      paragraphs: [
        "Ejemplo. Diez llamadas cuestan $100 en total. Ocho cumplen la rúbrica. El costo medio por intento es $10.",
        "¿Cuánto se gastó por respuesta aceptable? Los $100 se reparten entre ocho aciertos. Cada uno costó $12,50.",
      ],
    },

  {
      type: "viz",
      kicker: "Resultado",
      title: "¿Cómo influye el volumen mensual?",
      viz: "cost-crossover",
      caption: "Compara el costo de API y operación propia al variar el número de órdenes. Comprueba que cada alternativa cumpla el mínimo de calidad.",
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "¿Qué se pierde al acortar la entrada?",
      paragraphs: [
        "El texto completo de OC-073 incluye una cifra preliminar y otra vigente. Si solo llega el primer fragmento, ¿podemos verificar el total?",
        "Para decidir si conviene ahorrar tokens, registra el costo junto con los aciertos y las omisiones.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Cómo reconocer un costo repetido",
        paragraphs: [
          "Reenviar el mismo prefijo puede generar un cobro en cada solicitud. Revisa si existe una tarifa para el contenido reutilizado.",
          "¿Qué multiplicarías por el volumen mensual si algunas órdenes requieren dos llamadas?",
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
        title: "¿Cuándo hay descuento por caché?",
        items: [
          "El servidor puede reutilizar el cálculo de un prefijo común. El descuento depende de la tarifa y del número de tokens que el proveedor declara reutilizados.",
          "Separa esos tokens del resto de la entrada para evitar cobrarlos dos veces.",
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
        title: "Costo por respuesta aceptada",
        viz: "uai08-inference-cost",
        caption: "Ejemplo simulado. Ocho respuestas cumplen la regla después de diez intentos. Los dos fallidos igual se pagaron.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Cómo comparar configuraciones con rechazos",
        paragraphs: [
          "Calcula primero la proporción de documentos que cumplen la rúbrica. Una respuesta válida en JSON puede citar la cifra equivocada.",
          "Entre las configuraciones que superan el umbral, compara la demora y el gasto por aceptación.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Proyección del gasto mensual",
        paragraphs: [
          "Si cada orden requiere en promedio 1,2 llamadas de $10 y recibes 1.000 órdenes al mes, proyectas $12.000. Añade los costos externos que correspondan.",
          "Adjunta volumen, moneda, fecha y fuente de tarifa. Si el servidor omite el consumo, deja el costo sin estimar.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Qué cuenta como una orden resuelta",
        paragraphs: [
          "Dos intentos sobre el mismo folio pueden aportar dos observaciones de latencia. Para estimar cuántos pagos resolviste, cuenta cada folio una sola vez.",
          "En un protocolo de reintento suma ambos costos y registra la primera respuesta aceptable.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Cómo cambia el costo al omitir los fallos",
        paragraphs: [
          "Si sumas solo las ocho llamadas exitosas del ejemplo, informas $80 en vez de $100. El gasto por aceptación baja artificialmente de $12,50 a $10.",
          "Comprueba qué pagos y qué intentos contiene cada suma.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Diez intentos cuestan $100 y dejan ocho órdenes válidas. ¿Costo por orden válida?",
        paragraphs: [
          "A) $12,50. B) $10. C) $8.",
          "Explica qué ocurre si ningún documento supera la pauta.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · Cada fallo consume presupuesto",
        paragraphs: [
          "Divide los $100 de los diez intentos por ocho órdenes aceptadas. Dividir por diez describe costo por intento.",
          "Con cero aceptaciones informa gasto y cero éxitos. El costo por éxito queda indefinido.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Cómo proyectas el costo mensual desde el piloto?",
        paragraphs: [
          "A) Usar solo intentos exitosos. B) Multiplicar el mínimo por la demanda. C) Incluir mezcla de casos, reintentos y tarifa fechada.",
          "Nombra un supuesto que invalidaría la extrapolación.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · La mezcla de documentos cambia el costo",
        paragraphs: [
          "Un mes con más anexos puede consumir más tokens por orden válida. Conserva volumen, fecha y unidades de precio.",
          "Recalcula con otra tasa de rechazo y compara ambos presupuestos.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Calcula el costo para un mes de trabajo",
        lines: [
          "$ make lab-08-u05",
          "# En summary compara cost_per_attempt y cost_per_acceptable_attempt.",
          "# La simulación usa USD ficticios. Con un modelo real declara ambas tarifas,",
          "# moneda y fuente fechada. Adjunta el volumen y los reintentos del mes.",
        ],
      },

  {
        type: "section",
        title: "Bloque 3",
        subtitle: "60 min — Cuantización, KV y agrupación",
      },

  {
      type: "bullets",
      kicker: "Caso",
      title: "¿Qué ocupa la memoria del acelerador?",
      items: [
        "Además de los pesos del modelo, cada solicitud activa ocupa memoria para reutilizar información de su contexto.",
        "¿Qué ahorro esperarías si redujeras a la mitad los bits por peso y mantuvieras el mismo contexto?",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "Un modelo más liviano que copia el subtotal",
      paragraphs: [
        "Supón que al guardar cada peso con cuatro bits el modelo responde antes, pero devuelve $225.000 donde la orden autoriza $180.000.",
        "¿Qué condición de aceptación incumple? ¿Qué comparación permitiría atribuir el cambio a la precisión?",
      ],
    },

  {
      type: "viz",
      kicker: "Resultado",
      title: "¿Qué cuesta agrupar órdenes?",
      viz: "inference-regimes",
      caption: "El lote puede resolver más órdenes por minuto. ¿Cuánto espera la primera solicitud?",
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "Dos tamaños bajo los mismos límites",
      paragraphs: [
        "Ejemplo ilustrativo. Exigimos al menos 95 aciertos en 100 órdenes y mediana de tiempo total de hasta 2 segundos.",
        "El modelo de 7 mil millones de parámetros logra 96 aciertos en 1,7 s de mediana. El de 14 mil millones logra 98 en 2,3 s. ¿Cuál cumple ambos límites?",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Cómo separar tamaño y precisión",
        paragraphs: [
          "Para estudiar el tamaño, compara dos modelos de la misma familia con igual precisión. Para estudiar los bits por peso, usa la misma versión del modelo.",
          "Mantén el equipo y las órdenes. Si cambias ambas variables a la vez, ¿qué podrías atribuir a cada una?",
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
        title: "El efecto de reducir los bits por peso",
        viz: "quant-ladder",
        caption: "Compara la memoria de los pesos con los aciertos del monto. El tamaño del archivo por sí solo no indica la calidad de la extracción.",
        sources: [gptq],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Cómo se reparte la caché KV",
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
        title: "Dos precisiones de la misma base",
        paragraphs: [
          "Carga dos versiones de la misma base con distinta precisión. Mantén equipo, casos, instrucción, decodificación y carga. Haz un calentamiento y alterna el orden.",
          "Registra memoria pico en MiB con su alcance, tiempo hasta el último texto y aciertos por campo. Conserva ambas corridas.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "¿Qué modelo cumple el límite de tiempo?",
        paragraphs: [
          "En el ejemplo, solo el modelo de 7 mil millones de parámetros cumple ambos límites. Si admitimos hasta 2,5 s, los dos cumplen. ¿Cuál cuesta menos por acierto?",
          "Aplica las mismas reglas a tus dos tamaños y declara qué medición cambiaría tu elección.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "INT4 ahorra memoria pero copia el subtotal prohibido. ¿Pasa?",
        paragraphs: [
          "A) Falla el umbral del monto. B) Pasa si reduce la memoria a la mitad. C) Pasa si mantiene la latencia.",
          "Diseña una comparación que aísle la precisión de los pesos.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · El ahorro se evalúa con el mismo umbral",
        paragraphs: [
          "Si se exigen $180.000, la respuesta $225.000 falla. Registra también la mejora de memoria.",
          "Fija base, equipo, documentos y decodificación al cambiar precisión. Para estudiar tamaño, fija la precisión.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué separa PagedAttention de GPTQ?",
        paragraphs: [
          "A) Ambos reducen el número de parámetros. B) Ambos acortan la entrada. C) Uno gestiona la caché y el otro cuantiza pesos.",
          "Predice qué medirías al alargar el contexto con la misma base.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · Los consumos tienen orígenes distintos",
        paragraphs: [
          "PagedAttention organiza bloques de claves y valores. GPTQ reduce la precisión de los pesos.",
          "Compara memoria al cargar y bajo generación a diferentes longitudes. Registra ocupación de caché si el motor la expone.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Mide dos precisiones con el mismo equipo",
        lines: [
          "# Define BASE_P y BASE_Q con los dos ID reales y EQUIPO con el entorno.",
          "$ python3 labs/08/u05/measure_inference.py --model \"$BASE_P\" --hardware \"$EQUIPO\" --output p.json",
          "$ python3 labs/08/u05/measure_inference.py --model \"$BASE_Q\" --hardware \"$EQUIPO\" --output q.json",
          "# Anota el pico de memoria de cada corrida y compara tiempo y aciertos.",
        ],
      },

  {
        type: "section",
        title: "Bloque 4",
        subtitle: "60 min — Contexto extenso (Evaluación 2)",
      },

  {
      type: "bullets",
      kicker: "Caso",
      title: "Taller 2. ¿Conviene enviar fragmentos?",
      items: [
        "En labs/08/u05/cases.json, cada documento tiene una versión completa y un recorte. Extrae folio, fecha de emisión y total vigente con sus citas.",
        "Prueba ambas entradas en el mismo modelo. La orden OC-073 distingue la cifra preliminar del total vigente.",
      ],
    },

  {
      type: "prose",
      kicker: "Pregunta",
      title: "¿Qué recibió el modelo para OC-073?",
      paragraphs: [
        "En el documento completo figura un total vigente de $21.800. El recorte incluye $18.000 de la versión preliminar y omite el total.",
        "Si el modelo responde null, ¿qué parte del sistema habría que mejorar?",
      ],
    },

  {
      type: "viz",
      kicker: "Resultado",
      title: "Costo y cobertura de los fragmentos",
      viz: "context-stack",
      caption: "El documento entero requiere más entrada. Al enviar fragmentos hay que sumar el costo de recuperarlos y comprobar si contienen la evidencia.",
    },

  {
      type: "prose",
      kicker: "Aplicación",
      title: "Nueve intentos por condición, tres órdenes",
      paragraphs: [
        "El ensayo simula tres repeticiones por documento. Con el texto completo acepta nueve intentos. Con los fragmentos acepta seis.",
        "Las tres pérdidas corresponden a OC-073. ¿Qué cambiaría si midiéramos solo la conducta del modelo ante información incompleta?",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "Dos explicaciones para un monto ausente",
        paragraphs: [
          "Si el texto enviado omitió el total vigente, revisa la recuperación. Si lo incluyó, cambia únicamente la posición del dato y repite la medición.",
          "Antes de atribuir el error guarda el texto que recibió el modelo y la cita que devolvió.",
        ],
      },

  {
        type: "viz",
        kicker: "Evidencia",
        title: "¿Influye la posición de la evidencia?",
        viz: "lost-middle",
        caption: "En los experimentos de Liu et al., varios modelos acertaron más cuando la evidencia estaba cerca del principio o del final del contexto.",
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
        title: "Un control para medir el efecto de la posición",
        paragraphs: [
          "Crea tres versiones completas de OC-073. Desplaza el fragmento con $21.800 al inicio, al medio y al final. Conserva los mismos fragmentos, pregunta y modelo.",
          "Compara las tres respuestas. Evalúa por separado el recorte que omite el monto.",
        ],
        sources: [contextPosition],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Una abstención adecuada puede dejar una orden sin resolver",
        paragraphs: [
          "OC-073 tiene un monto verificable en el original. Si falta en el recorte, responder null evita inventarlo y revela un fallo de recuperación.",
          "OC-109 tiene un monto ilegible desde el origen. Allí responder null satisface la tarea completa.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "La recomendación necesita un límite verificable",
        paragraphs: [
          "Informa calidad por campo, latencia y costo por aceptación en cada condición. Identifica las órdenes en que cambió la decisión.",
          "¿Cuántos casos adicionales tendrían que resolverse para que convenga pagar la entrada completa?",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Un monto preliminar carece de respaldo vigente",
        paragraphs: [
          "En OC-073, informar $18.000 como total vigente añade un error de interpretación al fallo de recuperación. La propia cita lo llama preliminar.",
          "Guarda tanto el recorte como la respuesta para distinguir los dos errores.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "La aprobación está en el medio y el modelo falla. ¿Qué aísla la posición?",
        paragraphs: [
          "A) Cambiar longitud y modelo. B) Mover la misma pista sin perder texto ni cambiar longitud. C) Usar un resumen más corto.",
          "Indica qué debes inspeccionar antes de comparar los aciertos.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Primero verifica qué recibió el modelo",
        paragraphs: [
          "Guarda la entrada efectiva y comprueba que contiene la misma aprobación en las tres posiciones. Controla longitud en tokens y decodificación.",
          "Si la pista desapareció al recortar, esa corrida no mide posición.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "En OC-073 solo llegan el folio y el borrador de $18.000. ¿Qué falló primero?",
        paragraphs: [
          "A) La recuperación omitió el total vigente. B) La decodificación ocultó el monto correcto. C) El modelo ignoró una pista presente.",
          "¿Qué debería responder con ese recorte? ¿Cómo lo probarías?",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · El total de $21.800 quedó fuera",
        paragraphs: [
          "Con el recorte, abstenerse es razonable. El sistema completo sigue debiendo el total vigente. Copiar el borrador añade un error de selección.",
          "Repite incluyendo el fragmento vigente y mantén el resto fijo.",
        ],
      },

  {
        type: "prose",
        kicker: "Taller",
        title: "Entrega del Taller 2",
        paragraphs: [
          "Entrega el protocolo, los JSON originales con sus citas y las tablas de latencia, costo y calidad. Compara precisiones y tamaños por separado.",
          "Justifica la elección y su límite. Si solo hubo simulación, identifica la medición pendiente. Lab: labs/08/u05/README.md.",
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
        title: "¿Qué probarías con órdenes nuevas?",
        paragraphs: [
          "Una configuración puede cumplir en las tres órdenes y fallar con otras plantillas. Conserva las respuestas originales junto al texto que recibió el modelo.",
          "En la próxima clase usaremos esas salidas para comprobar si cambia el veredicto al cambiar de evaluador.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "¿Qué configuración recomendarías?",
        subtitle: "La próxima clase pondrá a prueba la elección con documentos reservados",
      },
];
