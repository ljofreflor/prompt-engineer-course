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
        title: "Una ficha publica pesos y prohíbe uso comercial. ¿Qué decides para OC-2041?",
        paragraphs: [
          "A) Es abierto, así que entra a la tabla de costos. B) No es candidato operable para el caso; se anota y se busca otro. C) Se sube a un clúster y listo.",
          "Elige. La respuesta sigue.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la licencia corta antes que el precio",
        paragraphs: [
          "A confunde descarga con permiso. C es de otro curso. B: el filtro de restricciones es el primer paso del bloque 2.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "El monto de OC-2041 se pega en un chatbot público y acierta 180000. ¿Pasa el mínimo?",
        paragraphs: [
          "A) Sí, porque el campo es correcto. B) No: el dato interno salió del entorno permitido. C) Sí, si el JSON parsea.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: soberanía es un mínimo, no un extra del memo",
        paragraphs: [
          "A y C miran solo el campo. El programa pide ubicación y control del documento durante la ejecución.",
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
      title: "Make frente a buy solo compite después del filtro de admisibilidad",
      viz: "make-buy",
      caption: "Construir local y consumir API son vías distintas. Ninguna sustituye un candidato que no cumple calidad o soberanía.",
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
        title: "El filtro deja fuera al precio hasta que el mínimo se cumple",
        viz: "uai08-model-screening",
        caption: "Si una restricción excluye un candidato, su precio ya no decide el caso.",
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
        title: "Los dos lados leen la misma orden con el mismo formato de salida",
        paragraphs: [
          "El mínimo de esta unidad es acertar el monto de OC-2041, procesar el texto en el entorno permitido y registrar los segundos.",
          "Si no hay clave de API, el lado gestionado se calcula con la planilla del lab y se declara. No se inventa una corrida.",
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
        title: "La API es más barata y falla OC-2041 con 225000. ¿Qué comparas?",
        paragraphs: [
          "A) El costo mensual igual, porque el precio manda. B) Nada de costos: el candidato no es viable. C) Solo la latencia.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el filtro de calidad precede al cruce",
        paragraphs: [
          "A y C ordenan un candidato que no extrae el monto aprobado. El programa pide excluir primero.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué dimensión no se lee en la tarifa por millón de tokens?",
        paragraphs: [
          "A) El costo variable. B) La soberanía del dato y la estabilidad de versión. C) El costo por documento de la API.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: control y ubicación no vienen en el precio unitario",
        paragraphs: [
          "A y C son el eje de costo. B es lo que el bloque 1 exige anotar en la ficha antes de estimate_cost.py.",
        ],
      },

  {
        type: "prose",
        kicker: "Actividad",
        title: "Puntúa tres documentos ilustrativos antes de ver los costos",
        paragraphs: [
          "El README trae A1–A3 con salidas de dos candidatos. Congela el mínimo (monto, abstención, latencia mediana) y decide quién pasa.",
          "Un candidato que inventa el monto de un pendiente queda fuera, aunque sea más rápido.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Puntúa A1–A3 antes de abrir estimate_cost.py",
        lines: [
          "$ make lab-08-u04",
          "# labs/08/u04/README.md. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u04.md",
          "# Congela el mínimo de monto, abstención y latencia. Solo si ambos candidatos pasan, comparas costo mensual y costo por respuesta aceptable"
        ],
      },

  { type: "section", title: "Bloque 3", subtitle: "60 min — Punto de cruce y sensibilidad" },

  {
      type: "prose",
      kicker: "Setup",
      title: "A 10.000 documentos al día el Excel dice una cosa; a 100.000, otra",
      paragraphs: [
        "El costo fijo local duerme en el mes aunque la máquina esté ociosa. El marginal de la API crece línea recta con cada orden.",
        "La pregunta del bloque no es «¿cuál es más barato hoy?» sino «¿en qué volumen se cruzan las rectas?».",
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
      title: "120.000 órdenes con q*=100.000 solo recomiendan local si la calidad ya pasó",
      paragraphs: [
        "En los números ilustrativos del README: local 64.000 CLP y API 72.000 a ese volumen — siempre que ambos cumplan monto y soberanía.",
        "Un candidato barato que retiene el texto de OC-2041 no entra al álgebra.",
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
        title: "Las dos rectas se cruzan una vez en la simulación docente",
        viz: "uai08-cost-crossing",
        caption: "Simulación docente, sin precios vigentes. Fijo local de 40 mil CLP al mes, 0,20 CLP por documento local y 0,60 CLP por API.",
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
        title: "estimate_cost.py escribe el JSON; una captura del chat no",
        paragraphs: [
          "El caso base del README: 10000 solicitudes por día, 30 días, cruce 100000. Bajar la tarifa de API puede borrar el cruce. Reservar una hora por día deja el cruce fuera de capacidad.",
          "Lab: labs/08/u04/estimate_cost.py. También --json y variables API_IN_USD_PER_1M o LOCAL_HOURS_PER_DAY.",
        ],
      },

  {
        type: "viz",
        kicker: "Comparación",
        title: "El cruce de costo es una intersección, no un ranking de modelos",
        viz: "cost-crossover",
        caption: "A la izquierda de q* gana el consumo. A la derecha gana el fijo amortizado, si hay capacidad.",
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
        title: "F=40000, v_L=0,20, v_A=0,20. ¿Dónde está el cruce?",
        paragraphs: [
          "A) En 200000 documentos. B) No hay cruce positivo: las pendientes son iguales y el local paga un fijo. C) En cero.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: el denominador es cero y el local nunca empata",
        paragraphs: [
          "A aplica una fórmula con diferencia nula. C inventa un volumen. B: hay que cambiar tarifa o fijo para que exista q*.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "q* = 100000 y la capacidad local es 40000. ¿Qué recomiendas?",
        paragraphs: [
          "A) Local, porque el cruce existe en el papel. B) API o más capacidad: el cruce no es operable. C) Ignorar la capacidad.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: un cruce fuera de capacidad no es una vía",
        paragraphs: [
          "El script marca crossing_status fuera de capacidad. A y C tratan el álgebra como si la máquina no existiera.",
        ],
      },

  {
        type: "terminal",
        kicker: "Lab",
        title: "Dos volúmenes, un supuesto que invierte, JSON como evidencia",
        lines: [
          "$ make lab-08-u04",
          "# labs/08/u04/estimate_cost.py. Corpus: labs/08/ordenes/. Guion: labs/hours/guiones/08-genai-llms-u04.md",
          "# Corre el caso base, una tarifa reducida y LOCAL_HOURS_PER_DAY=1. Compara qué supuesto cambió el veredicto"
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
        title: "Dos candidatos, un solo protocolo de aceptación",
        viz: "portability-edge",
        caption: "La sustitución se prueba con el mismo criterio. Un protocolo distinto no demuestra que se pueda salir.",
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
        title: "El proveedor retira la versión. Tu plan dice «migraremos». ¿Basta?",
        paragraphs: [
          "A) Sí, la intención cuenta. B) No: hace falta una corrida ya hecha del segundo candidato con el mismo protocolo. C) Sí, si el logo es institucional.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: la salida se ensaya antes de necesitarla",
        paragraphs: [
          "A y C no son mitigación. B es el criterio del bloque y del entregable.",
        ],
      },

  {
        type: "prose",
        kicker: "Diagnóstico",
        title: "¿Qué debe traer el memo además del cruce?",
        paragraphs: [
          "A) Solo q*. B) El supuesto que invierte la recomendación y la prueba de salida sobre el caso documental. C) Un diagrama de red.",
          "Elige.",
        ],
      },

  {
        type: "prose",
        kicker: "Respuesta",
        title: "La opción B: sin supuesto ni alternativa, no hay recomendación",
        paragraphs: [
          "El programa pide sensibilidad y mitigación. A es un número perecible. C es otro curso.",
        ],
      },

  {
        type: "bullets",
        kicker: "Entregable",
        title: "El memo trae el cruce, el supuesto que lo invierte y la salida",
        items: [
          "Dos perfiles, con fuente y fecha, y los umbrales que cada uno sí cumplió.",
          "Costo total en CLP, el volumen de cruce y un supuesto —precio, utilización o capacidad— que cambia la recomendación.",
          "La recomendación para dos volúmenes y la prueba de salida sobre el caso documental.",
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
