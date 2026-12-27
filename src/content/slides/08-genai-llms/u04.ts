import type { Slide } from "../../../lib/slides";

const bommasani = {
  key: "bommasani2021foundation",
  label: "Bommasani et al. (2021)",
  locator: "§§1.1, 5.5.3 y 5.6.4",
  url: "https://arxiv.org/html/2108.07258",
};
const homogeneizacion = {
  ...bommasani,
  locator: "§5.5.3",
  url: "https://arxiv.org/html/2108.07258#S5.SS5.SSS3",
};
const acceso = {
  ...bommasani,
  locator: "§5.6.4",
  url: "https://arxiv.org/html/2108.07258#S5.SS6.SSS4",
};

export const slides: Slide[] = [
  {
        type: "title",
        kicker: "Curso 08 · Unidad 4",
        title: "Abierto no es una etiqueta: es acceso, licencia y control",
        subtitle: "Aprovisionamiento, cruce de costo y soberanía · prelectura",
      },

  {
        type: "prose",
        kicker: "Tesis",
        title: "El precio no rescata a quien no puede ver el dato ni acertar el monto",
        paragraphs: [
          "Pesos, código, datos y licencia describen el acceso al artefacto. Local o API describen quién opera. Solo entre candidatos que cumplen el mínimo se comparan volumen, costo total y vía de salida.",
          "Esta unidad estudia el modelo como artefacto de aprovisionamiento. No despliega nubes ni orquesta agentes.",
        ],
      },

  {
        type: "bullets",
        kicker: "Al finalizar",
        title: "Al terminar debes recomendar con cruce, supuesto y alternativa",
        items: [
          "Distinguir grados de apertura y leer restricciones de licencia para un uso comercial.",
          "Comparar costo, latencia, control, soberanía del dato y estabilidad solo entre candidatos viables.",
          "Calcular el punto de cruce por volumen y probar un supuesto que invierte la elección.",
          "Identificar dependencia de proveedor y proponer una alternativa ya medida.",
        ],
      },

  {
        type: "prose",
        kicker: "Hilo",
        title: "OC-2041 sigue siendo el mínimo: 180000, no el subtotal 225000",
        paragraphs: [
          "Corpus: labs/08/ordenes/. El monto aprobado se trata como dato interno. Pegarlo en un chat público no cumple soberanía, aunque el modelo acierte.",
          "El número de costo es perecible: las tarifas cambian. Lo que se entrega es el cruce, el supuesto que lo mueve y la vía de salida ya probada.",
        ],
      },

  {
        type: "bullets",
        kicker: "Contrato",
        title: "Un candidato que copia el subtotal no entra a la tabla de costos",
        items: [
          "Mínimo de calidad: folio, fecha y monto aprobado con evidencia, o null si falta.",
          "Mínimo de control: el documento se procesa donde la restricción lo permite.",
          "Sin esos mínimos, el precio mensual no decide.",
        ],
      },

  {
        type: "prose",
        kicker: "Arco",
        title: "Cuatro bloques, un mismo chiste: el precio llega después del permiso",
        paragraphs: [
          "Bloque 1 lee la ficha. Bloque 2 filtra quién puede ver OC-2041. Bloque 3 cruza rectas con estimate_cost.py. Bloque 4 ensaya la salida antes de que el proveedor cambie.",
          "Guion vivo: labs/hours/guiones/08-genai-llms-u04.md.",
        ],
      },

  { type: "section", title: "Bloque 1", subtitle: "60 min — Qué significa abierto" },

  {
      type: "bullets",
      kicker: "Setup",
      title: "Dos modelos dicen «open» en la portada del workshop",
      items: [
        "Uno publica pesos con cláusula que limita uso comercial. Otro publica arquitectura pero no datos.",
        "La pregunta no es cuál suena más moderno: es qué piezas puedes operar, adaptar y redistribuir el día de la decisión.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "Descargar el .safetensors no es lo mismo que poder facturar con él",
      paragraphs: [
        "En Chile la lectura comercial se hace con URL y fecha en la ficha — no de memoria del webinar.",
        "Si la licencia excluye compras o retiene el texto del documento, el candidato cae antes de abrir la hoja de costos.",
      ],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "Para extraer 180000 de OC-2041 primero importa si el PDF puede entrar",
      paragraphs: [
        "Separar tres permisos en la ficha del lab: operar, adaptar, redistribuir. Anotar versión, enlace y fecha de consulta.",
        "Sin eso, comparar tarifas entre Qwen2.5-0.5B-Instruct y GPT-4.1 mini es teatro de spreadsheet.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es qué se puede obtener del artefacto",
        paragraphs: [
          "Trade-off: publicar pesos acelera la especialización y el control local; no implica permiso comercial, ni datos de entrenamiento, ni estabilidad de versión.",
          "Pregunta guía: ¿esta ficha te deja operar, adaptar y redistribuir, o solo descargar?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Apertura es acceso al artefacto, no una etiqueta de marketing",
        items: [
          "Apertura — qué se puede obtener: pesos, código, datos de entrenamiento, y con qué permiso lo dice la licencia de cada pieza.",
          "Publicar los pesos no implica poder usarlos en un producto comercial, ni adaptarlos, ni redistribuirlos.",
        ],
        sources: [acceso],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Local y API nombran quién opera el servicio, no cuán abierto es el peso",
        items: [
          "Operación local — el equipo controla el entorno donde corre el modelo: máquina, imagen y claves.",
          "API gestionada — el proveedor opera el servicio. El equipo envía el documento y recibe la respuesta. No posee los pesos.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Soberanía del dato es poder decir dónde se procesa OC-2041",
        items: [
          "Soberanía del dato — cumplir, durante la ejecución, requisitos de ubicación, acceso y control del documento.",
          "En OC-2041 el monto aprobado se trata como dato interno. Un acierto en un chat público no cumple el requisito.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "Los cuatro ejes no se mueven juntos",
        viz: "openness-axes",
        caption: "Una ficha puede publicar los pesos y reservar los datos. Leer un solo eje no describe el acceso.",
        sources: [acceso],
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Bommasani llama homogeneización al uso de una misma base en muchos sistemas",
        paragraphs: [
          "La transferencia ayuda a construir rápido. El mismo fallo se copia en todos los sistemas que comparten esa base.",
          "La pregunta de dependencia es de ecosistema: quién controla la base, quién puede adaptarla y qué ocurre si se pierde el acceso.",
        ],
        sources: [homogeneizacion],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Tres fichas distintas pueden decirse abiertas",
        paragraphs: [
          "Una publica pesos con licencia permisiva. Otra publica pesos y prohíbe ciertos usos comerciales. Una tercera publica la arquitectura y guarda los datos.",
          "Para extraer órdenes, la diferencia decide si el documento puede salir del equipo y si el adaptador se conserva cuando cambie el proveedor.",
        ],
        sources: [acceso],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "En Chile la lectura comercial se hace el día de la decisión, no de memoria",
        paragraphs: [
          "Las fichas del lab (Qwen2.5-0.5B-Instruct y un modelo de API) se abren con URL y fecha. Sin fecha, la ficha no se puede volver a leer.",
          "Se separan tres permisos: operar, adaptar y redistribuir. La etiqueta open no sustituye esa lectura.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Tratar «open-weight» como permiso comercial es un error de ficha",
        paragraphs: [
          "Un peso descargable con cláusula de uso aceptable puede prohibir el caso de compras. Descubrirlo después del cruce de costo invalida el memo.",
          "La restricción se anota antes de comparar precios. Si excluye al candidato, su tarifa ya no decide.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Pesos descargables con prohibición de uso comercial?",
        paragraphs: [
          "A) Usarlos si se ejecutan en local. B) Descartarlos para el servicio comercial previsto. C) Usarlos si la descarga es gratuita.",
          "Identifica la cláusula y qué evidencia cambiaría tu decisión.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Descargar y explotar son permisos distintos",
        paragraphs: [
          "El modo de ejecución y el precio de descarga no modifican la restricción. Adjunta texto, versión y fecha.",
          "Una licencia alternativa explícita para ese uso permitiría reevaluarlo.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El dato debe permanecer en el equipo. ¿Qué opción cumple?",
        paragraphs: [
          "A) API externa sin retención. B) API externa cifrada en tránsito. C) Procesamiento local verificado sin envío de datos.",
          "Indica qué flujo revisarías, incluso si la respuesta es correcta.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · El requisito limita dónde se procesa el dato",
        paragraphs: [
          "Borrar después o cifrar el trayecto aún implica enviar el dato. Comprueba destino, registros y telemetría.",
          "Si falla la restricción, acertar $180.000 no basta para admitir la oferta.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "De una ficha se extrae qué se puede operar, adaptar y redistribuir",
        paragraphs: [
          "Anota versión, enlace y fecha de consulta. Separa los tres permisos. Verifica condiciones de datos que aplican al caso de las órdenes.",
          "Lab: labs/08/u04/README.md — fichas de Qwen2.5-0.5B-Instruct y GPT-4.1 mini.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Guarda URL, fecha y el dato que falta para cerrar cada ficha",
        lines: [
          "$ make lab-08-u04",
          "# labs/08/u04/README.md. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u04.md",
          "# Fichas: Qwen2.5-0.5B-Instruct y GPT-4.1 mini. Sin evidencia de licencia o de retención de datos, el candidato no está listo para el cruce"
        ],
      },

  { type: "section", title: "Bloque 2", subtitle: "60 min — Dimensiones que deciden" },

  {
      type: "prose",
      kicker: "Setup",
      title: "Dos candidatos pasan la demo del vendedor con el mismo prompt",
      paragraphs: [
        "Uno devuelve 225000 en OC-2041. El otro devuelve 180000 en el entorno permitido.",
        "Antes de hablar de CLP por mes, el equipo congela el mismo protocolo: monto aprobado, abstención y latencia mediana.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "La API más barata que falla el monto no es «casi viable»",
      paragraphs: [
        "Mezclar costo entre quien no puede ver el documento y quien sí es dos decisiones en una tabla.",
        "Quien inventa el monto de un pendiente queda fuera, aunque sea más rápido — el README trae A1–A3 para practicar ese corte.",
      ],
    },

  {
      type: "viz",
      kicker: "Punch",
      title: "¿Local o por API?",
      viz: "make-buy",
      caption: "Compara los dos modos de acceso. ¿Cuál cumple las condiciones de calidad y tratamiento del dato?",
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "OC-2042 y OC-2043 son el mismo contrato con otros números o sin monto",
      paragraphs: [
        "OC-2042: subtotal 96000, aprobado 70000. OC-2043: sin monto aprobado — la salida correcta es abstenerse.",
        "Los dos lados del lab leen el mismo corpus con el mismo formato de salida. Declara si una corrida es medida o calculada.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es el filtro de admisibilidad",
        paragraphs: [
          "Trade-off: comparar costos entre un modelo que no puede ver el documento y otro que sí mezcla dos decisiones. Primero se excluye; después se ordena.",
          "Pregunta guía: ¿este candidato pasa exactitud, latencia y control del dato con el mismo protocolo?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Costo total junta el fijo del mes y el variable por documento",
        items: [
          "Costo total — lo que se paga en el período: un costo fijo más un costo variable que crece con el volumen.",
          "Una API sin cargo fijo puede ser más cara al mes si el costo por documento es alto y el volumen no es chico.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La capacidad ociosa sigue costando",
        items: [
          "Utilización — fracción de la capacidad reservada que ocupa trabajo efectivo.",
          "Si la máquina local está pagada y procesa poco, parte del fijo se mantiene. Ese ocioso entra en la comparación.",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Respuesta aceptable es el monto aprobado, no el subtotal",
        items: [
          "Respuesta aceptable — campos correctos, formato válido, y abstención cuando el dato falta.",
          "En OC-2041 la respuesta aceptable del monto es 180000. Devolver 225000 o 267750 es fallar el mínimo.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "¿Quién supera el mínimo?",
        viz: "uai08-model-screening",
        caption: "Identifica el requisito que excluye al candidato más barato antes de calcular el costo.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "Perder la base no es solo un cambio de precio",
        paragraphs: [
          "Si el proveedor retira la versión, cambia la licencia o deja de responder, el sistema que no tiene otra vía medida se detiene.",
          "Bommasani et al. sitúan esa dependencia en el ecosistema de modelos fundacionales, no en una factura aislada.",
        ],
        sources: [homogeneizacion],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "Local y API deben resolver los mismos casos",
        paragraphs: [
          "Compara los mismos documentos sintéticos y la misma instrucción en local y en una API autorizada. Registra versiones, salidas, ubicación, latencia y costo.",
          "Si falta acceso, ensaya con la tabla A1–A3 y declara pendiente la medición. ¿Qué falta comprobar antes de recomendar?",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Especialización y estabilidad de versión entran después del filtro",
        paragraphs: [
          "Un peso local permite el adaptador de la unidad 3. Una API puede no darte esa palanca. Eso es capacidad de especialización, no un extra estético.",
          "Estabilidad: poder fijar un snapshot. Sin versión fija, el cruce de costo se calcula sobre un artefacto que puede cambiar mañana.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Quien acierta el subtotal no entra a la tabla de costos",
        paragraphs: [
          "Un lado que devuelve 225000 no pasa el mínimo de calidad. Se anota el motivo y se detiene ahí.",
          "Solo si ambos cumplen se comparan el costo mensual y el costo por respuesta aceptable.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "B acierta dos de tres, pero inventa el monto pendiente. ¿Pasa?",
        paragraphs: [
          "A) Queda fuera por la abstención obligatoria. B) Pasa por alcanzar el promedio mínimo. C) Pasa si su mediana es inferior a un segundo.",
          "Usa A2 para explicar por qué conviene fijar los requisitos antes.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · Una omisión crítica decide la comparación",
        paragraphs: [
          "En A2 se solicitaron $12.400 sin aprobación. La salida debe ser null. La rapidez y los otros dos aciertos no compensan este incumplimiento.",
          "B tendría que superar el mismo protocolo en otra evaluación.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué necesitas además de la tarifa por token?",
        paragraphs: [
          "A) Uso mensual, costos fijos y límites operativos. B) Solo la cantidad de documentos. C) Solo el tamaño de cada respuesta.",
          "Identifica otro requisito que el precio no pueda acreditar.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · Una tarifa necesita un escenario",
        paragraphs: [
          "Mide tokens de entrada y salida, volumen, capacidad y costos fijos. Una misma tarifa puede dar totales distintos.",
          "La ubicación y la retención requieren evidencia contractual o técnica independiente.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "En A2, ¿basta con acertar dos de tres órdenes?",
        paragraphs: [
          "La pauta exige dos o más aciertos, una mediana de hasta 1,8 s y abstenerse si falta aprobación. Aplica los tres criterios de la guía antes de mirar precios.",
          "A2 figura pendiente. B entrega $12.400 y A responde null. Anota qué candidato sigue y por qué.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "B queda fuera por A2. ¿Y si corrige ese error?",
        lines: [
          "# A cumple. B devuelve un monto pendiente.",
          "# Escenario hipotético con ambos admisibles",
          "$ REQ_PER_DAY=4000 python3 labs/08/u04/estimate_cost.py --json",
          "# labs/08/u04/README.md · A1–A3 y control de abstención",
        ],
      },

  { type: "section", title: "Bloque 3", subtitle: "60 min — Punto de cruce y sensibilidad" },

  {
      type: "prose",
      kicker: "Setup",
      title: "¿Cuándo compensa pagar un costo fijo mensual?",
      paragraphs: [
        "Supón que una nueva versión de B superó los mismos controles. El equipo local cuesta $40.000 al mes más $0,20 por documento. La API cuesta $0,60 por documento.",
        "Compara 80.000 con 120.000 órdenes mensuales. ¿Cuál cambia más al aumentar la demanda?",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "Un cruce bonito en el papel puede quedar fuera de capacidad",
      paragraphs: [
        "Si LOCAL_HOURS_PER_DAY=1, el q* calculado puede no ser operable: pagas el fijo y no llegas al volumen donde compensaría.",
        "El número es perecible: bajar la tarifa de la API puede borrar el cruce sin cambiar una línea de tu código de extracción.",
      ],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "A 120.000 órdenes, el ahorro hipotético es de $8.000",
      paragraphs: [
        "El costo local es $64.000 y la API suma $72.000 si hay capacidad suficiente. Comprueba qué ocurre con 100.000 órdenes.",
        "El B original sigue excluido. Para admitir una revisión hay que volver a medir abstención, calidad, latencia y tratamiento del dato.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es el volumen donde las rectas se cruzan",
        paragraphs: [
          "Trade-off: a volúmenes bajos el consumo suele ser más barato; a volúmenes altos con carga estable, un modelo propio puede serlo. El número es perecible.",
          "Pregunta guía: ¿qué supuesto —tarifa, utilización o capacidad— invierte tu recomendación?",
        ],
      },

  {
        type: "equation",
        kicker: "Mecanismo",
        title: "El cruce iguala el costo mensual de las dos vías",
        latex: String.raw`C_{\mathrm{local}}(q)=F+v_Lq,\quad C_{\mathrm{API}}(q)=v_Aq,\qquad q^*=\frac{F}{v_A-v_L}`,
        explanation: "F es el costo fijo local en CLP por mes. v es el costo marginal en CLP por documento. q es el volumen mensual. El cruce existe cuando la API es más cara por documento y q* cabe en la capacidad local.",
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "q estrella no es una tarifa: es un volumen",
        items: [
          "Punto de cruce — cantidad de documentos al mes en la que el costo total local iguala al de la API.",
          "Si v_A ≤ v_L, el denominador no es positivo: no hay volumen en el que el local resulte más barato.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "¿Dónde se cruzan los costos?",
        viz: "uai08-cost-crossing",
        caption: "Ejemplo en CLP. El equipo cuesta $40.000 al mes más $0,20 por orden. La API cobra $0,60 por orden.",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "En la simulación el cruce queda en cien mil documentos",
        paragraphs: [
          "q* = 40000 / (0,60 − 0,20) = 100000 documentos al mes. Por debajo, en estos números, la API cuesta menos. Por encima, el local cuesta menos si la máquina alcanza ese volumen.",
          "El script usa depreciación, energía ociosa y marginales ilustrativos. No son tarifas vigentes.",
        ],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "¿Qué supuesto mueve el punto de cruce?",
        paragraphs: [
          "El comando por defecto usa 10.000 órdenes diarias durante 30 días. El cruce se calcula en documentos por mes. Distingue ese volumen del ejemplo de 4.000 al día.",
          "La opción --json imprime el escenario. Guarda la salida y registra qué cambió al bajar la tarifa o reducir las horas de equipo.",
        ],
      },

  {
        type: "viz",
        kicker: "Comparación",
        title: "El volumen cambia el costo",
        viz: "cost-crossover",
        caption: "Antes del cruce conviene la API. Después, la opción local si tiene capacidad. ¿Se admiten ambas?",
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "Bajar la tarifa de la API puede borrar el cruce sin cambiar el modelo",
        paragraphs: [
          "Si el costo marginal de la API baja hasta igualar o quedar bajo el local, el denominador deja de ser positivo. La recomendación se invierte.",
          "Ese supuesto —la tarifa— se escribe al lado del número. Sin él, el cruce no se puede defender el mes siguiente.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "La capacidad puede dejar el cruce fuera de alcance",
        paragraphs: [
          "Si las horas disponibles no alcanzan para cien mil documentos, el cruce calculado no es una opción operable. El local sigue pagando el fijo y no llega al volumen donde compensaría.",
          "El ejercicio pide recalcular por debajo y por encima del cruce, y después cortar las horas.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Con igual costo marginal y $40.000 fijos locales, ¿dónde empatan?",
        paragraphs: [
          "A) En 100.000 órdenes. B) En el origen. C) En ningún volumen finito.",
          "Compara el costo de cero y de una orden adicional.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción C · La distancia entre costos se mantiene",
        paragraphs: [
          "A volumen cero la diferencia es $40.000. Cada orden agrega $0,20 a los dos lados. El costo local siempre conserva esa diferencia.",
          "Solo un cambio de supuestos puede producir un cruce.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El cruce está en 100.000 y la capacidad en 40.000. ¿Es viable?",
        paragraphs: [
          "A) Sí, repartiendo el volumen en turnos ya contados. B) No con la capacidad presupuestada. C) Sí, porque baja el costo medio local.",
          "Indica qué recalcularías al sumar otro equipo.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · El cruce queda fuera del rango factible",
        paragraphs: [
          "El equipo actual procesa hasta 40.000 al mes. Duplicar turnos ya presupuestados cuenta dos veces los mismos recursos.",
          "Con más capacidad cambian el costo fijo y quizá la pendiente. Recalcula antes de decidir.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Guarda el escenario y ensaya un cambio de capacidad",
        lines: [
          "$ make lab-08-u04",
          "$ REQ_PER_DAY=4000 python3 labs/08/u04/estimate_cost.py --json > costos.json",
          "$ LOCAL_HOURS_PER_DAY=1 python3 labs/08/u04/estimate_cost.py",
          "# labs/08/u04/README.md · Contrasta la tarifa reducida",
        ],
      },

  { type: "section", title: "Bloque 4", subtitle: "60 min — Dependencia y mitigación" },

  {
      type: "prose",
      kicker: "Setup",
      title: "El proveedor retira la versión el mismo mes que ganaste el RFP",
      paragraphs: [
        "El memo decía «migraremos». Nadie corrió el segundo candidato con el mismo protocolo de monto y abstención.",
        "Ensayar la salida cuesta una corrida hoy; no ensayarla cuesta el proceso de órdenes cuando cambian las condiciones.",
      ],
    },

  {
      type: "prose",
      kicker: "Tensión",
      title: "Un wrapper con otra URL no es mitigación si la rúbrica cambió",
      paragraphs: [
        "El README simula retiro de A y sustituto C: acierta montos pero toma fecha de recepción en un distractor.",
        "Tres documentos bastan para discutir; no bastan para cerrar aceptación amplia — el memo debe decir qué prueba falta.",
      ],
    },

  {
      type: "prose",
      kicker: "Callback",
      title: "El entregable cierra ficha fechada, mínimo de OC-2041 y JSON de costo",
      paragraphs: [
        "Dos perfiles con fuente y fecha. Costo total en CLP, q* y un supuesto —precio, utilización o capacidad— que cambia la recomendación.",
        "Recomendación para dos volúmenes y prueba de salida sobre el caso documental. Sin esos tres artefactos, el memo no es reproducible.",
      ],
    },

  {
        type: "prose",
        kicker: "Encuadre",
        title: "La variable de este bloque es poder seguir si esa vía se corta",
        paragraphs: [
          "Trade-off: una sola vía barata concentra el riesgo. Ensayar la salida cuesta una corrida ahora; no ensayarla cuesta el proceso cuando el proveedor cambia.",
          "Pregunta guía: ¿tu alternativa ya pasó el mismo protocolo de monto, formato y abstención?",
        ],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "Dependencia es no poder continuar si esa vía desaparece",
        items: [
          "Dependencia de proveedor — el sistema se detiene si se retira la versión, cambian las condiciones o el dato deja de poder salir.",
          "No es una frase sobre el proveedor. Es concreto: sin segunda vía medida, el proceso de órdenes se para.",
        ],
        sources: [homogeneizacion],
      },

  {
        type: "bullets",
        kicker: "Definición",
        title: "La mitigación de esta unidad es una alternativa ya medida",
        items: [
          "Alternativa evaluada — segundo candidato que ya pasó el mismo protocolo: monto de la orden, formato y abstención.",
          "Decir que se podría cambiar de proveedor, sin esa corrida, no es un plan de salida.",
        ],
      },

  {
        type: "viz",
        kicker: "Mecanismo",
        title: "¿Serviría el sustituto?",
        viz: "portability-edge",
        caption: "Aplica el mismo protocolo a las dos versiones. ¿Qué error impediría reemplazar al proveedor?",
      },

  {
        type: "prose",
        kicker: "Teoría",
        title: "La homogeneización hace que perder la base corte muchos sistemas a la vez",
        paragraphs: [
          "Si varias aplicaciones comparten el mismo modelo fundacional, un retiro de versión no es un incidente local: es un corte de ecosistema.",
          "El memo nombra esa segunda vía antes de recomendar la primera.",
        ],
        sources: [homogeneizacion, acceso],
      },

  {
        type: "prose",
        kicker: "Evidencia",
        title: "El README ensaya el retiro de A y un sustituto C que falla una fecha",
        paragraphs: [
          "C resuelve dos casos y toma la fecha de recepción en el tercero. Latencias 1,7, 1,8 y 2,0 s. Cumple la mediana ilustrativa de 1,8 s y falla un distractor.",
          "Eso justifica una prueba dirigida, no un recambio automático. Tres documentos no cierran la aceptación amplia.",
        ],
      },

  {
        type: "prose",
        kicker: "Implicancia",
        title: "El contrato de entrada y salida viaja con el candidato",
        paragraphs: [
          "Se versionan el esquema, la configuración y los casos que cuentan como aceptación. Se simula el retiro: corre el otro candidato y se verifica exactitud, latencia y costo.",
          "Aviso, exportación y reversión se anotan como condiciones a verificar. No se dan por cumplidas.",
        ],
      },

  {
        type: "prose",
        kicker: "Modo de falla",
        title: "Si el local falla OC-2042 y la API no, la alternativa no está mantenida",
        paragraphs: [
          "Una vía de salida que no extrae el monto aprobado no mitiga. El memo lo dice.",
          "Tampoco mitiga un wrapper que cambia de URL sin la misma rúbrica. La abstracción sin protocolo es cosmética.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "Retiran una versión. ¿Qué demuestra una salida viable?",
        paragraphs: [
          "A) El sustituto pasa los controles y la latencia exigida. B) Ocupa el mismo puesto público. C) Acepta la misma solicitud.",
          "Propón una prueba que detecte confundir emisión con recepción.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción A · El reemplazo debe sostener el servicio",
        paragraphs: [
          "Una interfaz compatible no garantiza los mismos campos. En A3 cambia solo la fecha de recepción y comprueba que la emisión permanezca estable.",
          "Mide latencia bajo la misma carga y registra la versión.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué haría revisable la recomendación?",
        paragraphs: [
          "A) Una tarifa actual. B) Un supuesto cuantificado y el resultado que invierte la elección. C) Un segundo precio sin comparar calidad.",
          "Da un ejemplo con demanda mensual y capacidad.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B · Se puede anticipar cuándo volver a decidir",
        paragraphs: [
          "Con ambas opciones admisibles y capacidad suficiente, una demanda por debajo o por encima del cruce puede invertir la elección.",
          "Muestra dos volúmenes, la restricción dominante y qué ensayo del sustituto falta.",
        ],
      },

  {
        type: "bullets",
        kicker: "Entregable",
        title: "La recomendación debe indicar cuándo cambiaría",
        items: [
          "Adjunta las dos fichas fechadas y la comparación local y por API en los mismos casos. Distingue los datos medidos de los ilustrativos.",
          "Documenta exclusiones, costo mensual en CLP, capacidad, cruce hipotético y sensibilidad a un supuesto.",
          "Prueba el reemplazo C con una segunda fecha de recepción. ¿Qué condición impide recomendarlo todavía?",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Redacta el memo con cruce, supuesto y sustituto C del README",
        lines: [
          "$ make lab-08-u04",
          "# labs/08/u04/estimate_cost.py y labs/08/u04/README.md. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u04.md",
          "# Incluye qué prueba pedirías antes de aceptar C y qué modo mantienes mientras tanto"
        ],
      },

  {
        type: "bullets",
        kicker: "Lecturas",
        title: "La homogeneización y el acceso se leen en Bommasani",
        items: [
          "Bommasani et al. (2021) — acceso al artefacto y efecto de compartir una misma base (§§1.1, 5.5.3, 5.6.4).",
          "Las fichas vigentes de los dos candidatos se vuelven a abrir el día de la decisión: la licencia no se copia de memoria.",
        ],
        sources: [bommasani],
      },

  {
        type: "prose",
        kicker: "Síntesis",
        title: "Filtro, cruce y salida: tres números, una recomendación",
        paragraphs: [
          "Primero la ficha y el mínimo de OC-2041. Después q* y el supuesto que lo mueve. Al final una vía ya medida.",
          "La siguiente unidad descompone lo que el cruce trató como un costo por documento: latencia, tokens y cuantización.",
        ],
      },

  {
        type: "title",
        kicker: "Cierre",
        title: "Sin el supuesto que invierte el cruce, no hay recomendación",
        subtitle: "Siguiente · medir costo, latencia y contexto",
      },
];
