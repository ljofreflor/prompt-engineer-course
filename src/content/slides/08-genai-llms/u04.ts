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
    kicker: "Punch",
    title: "Los cuatro ejes no se mueven juntos",
    viz: "openness-axes",
    caption: "Una ficha puede publicar los pesos y reservar los datos. Leer un solo eje no describe el acceso.",
    sources: [acceso],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Bommasani separa acceso al artefacto de homogeneización del ecosistema",
    paragraphs: [
      "§5.6.4 describe qué se publica y con qué licencia. §5.5.3 advierte que muchos sistemas comparten la misma base: perderla no es un incidente aislado.",
      "La ficha responde «¿puedo operar?». La homogeneización responde «¿cuántos procesos caen si cambia la base?».",
    ],
    sources: [acceso, homogeneizacion],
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
      "A confunde descarga con permiso. C es de otro curso. B es el primer filtro del bloque 2.",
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
    title: "Respuesta aceptable es el monto aprobado, no el subtotal",
    items: [
      "Respuesta aceptable — campos correctos, formato válido, y abstención cuando el dato falta.",
      "En OC-2041 la respuesta aceptable del monto es 180000. Devolver 225000 o 267750 es fallar el mínimo.",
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
    kicker: "Teoría",
    title: "Perder la base no es solo un cambio de precio",
    paragraphs: [
      "Si el proveedor retira la versión, cambia la licencia o deja de responder, el sistema sin otra vía medida se detiene.",
      "Bommasani sitúa esa dependencia en el ecosistema de modelos fundacionales, no en una factura aislada.",
    ],
    sources: [homogeneizacion],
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
    type: "equation",
    kicker: "Punch",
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
    kicker: "Punch",
    title: "A la izquierda de q* gana el consumo; a la derecha, el fijo amortizado",
    viz: "cost-crossover",
    caption: "Simulación docente: F=40.000 CLP/mes, v_L=0,20 y v_A=0,60 por documento → q*=100.000. No son tarifas vigentes.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "estimate_cost.py escribe el JSON; una captura del chat no",
    paragraphs: [
      "Caso base del README: 10.000 solicitudes por día, 30 días, cruce 100.000. Variables API_IN_USD_PER_1M o LOCAL_HOURS_PER_DAY invierten la recomendación.",
      "El entregable lleva el supuesto junto al número. Sin él, el cruce no se defiende el mes siguiente.",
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
    kicker: "Diagnóstico",
    title: "q* = 100.000 y la capacidad local es 40.000. ¿Qué recomiendas?",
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
    kicker: "Punch",
    title: "La sustitución se prueba con el mismo protocolo de aceptación",
    viz: "portability-edge",
    caption: "Dos candidatos, un criterio. Un protocolo distinto no demuestra que se pueda salir.",
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "La homogeneización hace que perder la base corte muchos sistemas a la vez",
    paragraphs: [
      "Si varias aplicaciones comparten el mismo modelo fundacional, un retiro de versión no es un incidente local: es un corte de ecosistema.",
      "El memo nombra la segunda vía antes de recomendar la primera.",
    ],
    sources: [homogeneizacion, acceso],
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
      "A y C no son mitigación. B es el criterio del bloque y del entregable del README.",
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
      "La unidad 5 descompone lo que el cruce trató como un costo por documento: TTFT, tokens y cuantización.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin el supuesto que invierte el cruce, no hay recomendación",
    subtitle: "Siguiente · medir costo, latencia y contexto",
  },
];