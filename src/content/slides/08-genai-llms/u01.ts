import type { Slide } from "../../../lib/slides";

const attention = {
  key: "vaswani2017attention",
  label: "Vaswani et al. (2017)",
  locator: "§§3.1–3.2, ec. 1",
  url: "https://arxiv.org/html/1706.03762#S3",
};
const tokens = {
  key: "jurafskymartin2026slp",
  label: "Jurafsky y Martin (2026)",
  locator: "cap. 2, borrador del 19 de agosto",
  url: "https://web.stanford.edu/~jurafsky/slp3/2.pdf",
};
const decoding = {
  ...tokens,
  locator: "cap. 7, borrador del 19 de agosto",
  url: "https://web.stanford.edu/~jurafsky/slp3/7.pdf",
};
const position = {
  key: "liu2024lostmiddle",
  label: "Liu et al. (2024)",
  locator: "Fig. 1, §2",
  url: "https://arxiv.org/html/2307.03172#S2",
};
const scaling = {
  key: "kaplan2020scaling",
  label: "Kaplan et al. (2020)",
  locator: "§1.1",
  url: "https://arxiv.org/abs/2001.08361",
};
const isoflop = {
  key: "hoffmann2022chinchilla",
  label: "Hoffmann et al. (2022)",
  locator: "§3.2, Fig. 3",
  url: "https://arxiv.org/html/2203.15556#S3.SS2",
};

export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 08 · Unidad 1",
    title: "El transformer generativo condiciona cada token al prefijo",
    subtitle: "Arquitectura, contexto, decodificación y escalamiento · prelectura",
  },
  {
    type: "prose",
    kicker: "Tesis",
    title: "Una respuesta plausible puede llevar el monto equivocado",
    paragraphs: [
      "Tokenización, atención causal y muestreo explican qué información llega a influir en cada token. Verificar contra el documento no es opcional: es el criterio de aceptación del curso.",
      "Esta unidad estudia el modelo como artefacto. No despliega infra ni orquesta agentes.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar debes atribuir el error al mecanismo correcto",
    items: [
      "Explicar generación autorregresiva y atención causal sobre un prefijo dado.",
      "Medir el efecto de la tokenización en español y del orden de la evidencia.",
      "Justificar temperatura y top-p, y separar su efecto de la segmentación.",
      "Interpretar una ley de escalamiento y registrar una línea base repetible.",
    ],
  },
  {
    type: "prose",
    kicker: "Hilo",
    title: "OC-2041 fija el error que el curso seguirá hasta la defensa",
    paragraphs: [
      "Corpus: labs/08/ordenes/. OC-2041 autoriza resmas por 180000 CLP e incluye un tóner no pedido de 45000. Subtotal impreso 225000; monto aprobado 180000.",
      "Confundir subtotal con monto aprobado es el fallo canónico. Aquí se entiende qué lo condiciona token a token.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "JSON válido con monto falso sigue siendo un fallo",
    items: [
      "La tarea pide folio, fecha y monto aprobado, cada uno con evidencia en el texto.",
      "Si el campo no es verificable, la salida es null, no una suposición.",
      "Esta regla se mantiene hasta la defensa de la unidad 7.",
    ],
  },
  {
    type: "prose",
    kicker: "Arco",
    title: "Misma orden, cuatro punches: prefijo, tokens, muestreo, cómputo",
    paragraphs: [
      "Cada bloque apuesta con OC-2041, te hace elegir, muestra el mecanismo y cierra en el lab — no un glosario en serie.",
    ],
  },

  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Cómo se genera el siguiente token",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "OC-2041 pone dos cifras a la vista: solo una es el monto aprobado",
    items: [
      "Resmas autorizadas: 180000 CLP. Tóner no pedido: 45000. Subtotal impreso: 225000.",
      "La tarea pide el monto aprobado con evidencia en el texto — no el subtotal ni el total con IVA.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Escribe dos continuaciones de «El total aprobado es» sin abrir el modelo",
    paragraphs: [
      "Una que copie el subtotal. Otra que copie el monto aprobado. Ambas pueden sonar fluidas.",
      "Marca cuál pasaría el contrato del curso. Solo 180000 es correcta.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Tres piezas: token, autorregresión y atención causal",
    items: [
      "Token — unidad del vocabulario; el modelo no opera sobre «la palabra» ni sobre caracteres sueltos.",
      "Generación autorregresiva — predice un token y lo reinyecta al prefijo antes del siguiente paso.",
      "Atención causal — cada posición solo mezcla el pasado; el futuro está enmascarado. Prefijo = entrada + lo ya generado.",
    ],
    sources: [attention, decoding],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "El token elegido vuelve a entrar como contexto",
    viz: "autoregressive",
    caption: "Paso 0: prefijo. Paso 1: elige un token. Paso 2: esa elección ya es entrada. Un «2» del subtotal condiciona el resto del monto.",
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "La máscara M pone −∞ en el futuro antes del softmax",
    latex: String.raw`\operatorname{Attn}(Q,K,V)=\operatorname{softmax}\!\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    explanation: "Q consulta, K identifica posiciones, V aporta contenido. Con M, el peso solo se reparte sobre el prefijo ya escrito — el modelo no «corrige» un dígito futuro que aún no existe.",
    sources: [attention],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Si el paso 1 emite «2», el resto completa 225000 — no 180000",
    paragraphs: [
      "No hace falta temperatura alta ni un fallo de API: el prefijo ya condicionó la cifra.",
      "Un codificador bidireccional vería ambos lados de un texto fijo; el chat contemporáneo es decodificador solo-causal y no mira el futuro.",
    ],
    sources: [attention, decoding],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Puede el modelo enmendar solo el dígito ya emitido?",
    paragraphs: [
      "A) Sí, la atención futura lo corrige. B) No: lo emitido ya es prefijo; hay que regenerar o editar fuera del paso. C) Sí, si se sube la temperatura.",
      "Elige antes de pasar.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: lo emitido ya condiciona; temperatura no inventa el dígito inicial",
    paragraphs: [
      "A contradice la máscara causal. C se estudia en el bloque 3 y no explica un «2» tomado del subtotal.",
      "La cura es cambiar evidencia o consigna, o verificar el campo fuera del modelo — no «más sampling».",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Anota el token que cambió la entrada del paso 2",
    lines: [
      "$ make lab-08-u01",
      "# labs/08/u01/README.md",
      "$ python labs/08/u01/run_decode_probe.py",
      "# corpus labs/08/ordenes/oc-2041.json",
      "# Misma plantilla y temperatura. Métrica: token₁ del monto y si cae en 180000 o 225000"
    ],
  },

  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — Tokenización y posición",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "Misma cifra, dos escrituras: 180000 versus $180.000",
    items: [
      "En OC-2041 el monto aprobado es 180000. El subtotal impreso sigue siendo 225000.",
      "La apuesta: ¿falla el conteo de tokens, la posición de la evidencia, o ambos?",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Antes del modelo: ¿cuál escritura gasta más tokens?",
    paragraphs: [
      "Anota tu predicción para «180000» y «$180.000» con el mismo vocabulario.",
      "Luego cuenta. Si tu intuición falla, el mecanismo no es «el número» — es la segmentación.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Subpalabra, ventana y caché KV",
    items: [
      "Subpalabra — fragmento del vocabulario; «$180.000» suele partir símbolo, dígitos y puntos.",
      "Ventana de contexto — máximo de posiciones juntas, en tokens — no en caracteres.",
      "Caché KV — reutiliza claves/valores del prefijo; acelera, no acorta la secuencia tokenizada.",
    ],
    sources: [tokens, decoding],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "La evidencia en el medio del contexto se usa peor",
    viz: "lost-middle",
    caption: "Patrón de Liu et al.: inicio y final suelen ir mejor que el centro. Aquí es el esquema; las escalas están en el paper.",
    sources: [position],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Primero se tokeniza; después la atención mezcla esas posiciones",
    paragraphs: [
      "Temperatura no cambia la partición. Dos escrituras del monto producen ids distintos y un prefijo distinto.",
      "Mover solo el fragmento «monto aprobado 180000» (inicio / centro / final) aísla la posición: mismos distractores y mismo decoding.",
    ],
    sources: [tokens, position],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Si «$180.000» y «180000» dan montos distintos, culpaste mal al muestreo",
    paragraphs: [
      "La atención opera sobre la secuencia de ids, no sobre «el número» abstracto.",
      "Si el monto aprobado queda al medio entre tablas, Liu et al. predicen peor uso — sin que el dato haya desaparecido del documento.",
    ],
    sources: [tokens, position],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Qué prueba aísla «lost in the middle» en OC-2041?",
    paragraphs: [
      "A) Cambiar solo la temperatura. B) Mover el fragmento del monto y fijar distractores y decoding. C) Entrenar LoRA.",
      "Elige antes de pasar.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: una sola variable — la posición",
    paragraphs: [
      "A mezcla muestreo con posición. C es otra vía de adaptación (unidad 3).",
      "B mantiene modelo, consulta y decodificación; solo mueve dónde está la evidencia.",
    ],
    sources: [position],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Cuenta tokens y prueba tres posiciones del monto aprobado",
    lines: [
      "$ make lab-08-u01",
      "# labs/08/u01/README.md",
      "# corpus labs/08/ordenes/. Mismo tokenizador que servirá la corrida",
      "# Métrica: tokens de entrada, monto extraído, fragmento citado en inicio / centro / final"
    ],
  },

  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Cómo se elige la salida",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "JSON válido con monto 225000 sigue fallando el contrato",
    items: [
      "El formato puede estar verde y el campo ser el subtotal.",
      "La apuesta: ¿el muestreo «arregla» un prefijo sesgado?",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Predice: greedy a temperatura baja, ¿puede devolver 225000?",
    paragraphs: [
      "Si el prefijo + documento empujan al subtotal, el modo casi determinista se estabiliza en el error.",
      "Escribe sí o no. Luego corre el lab.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Temperatura, top-p y decodificación restringida",
    items: [
      "Temperatura — reescala logitos; baja concentra, alta aplana — no reescribe el vocabulario.",
      "Top-p — muestrea solo el núcleo de masa acumulada p; no valida el monto aprobado.",
      "Decodificación restringida — admite tokens de un formato (p. ej. JSON); no verifica contenido contra el documento.",
    ],
    sources: [decoding],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "Subir temperatura aplana la masa; no cura el prefijo",
    viz: "decode-controls",
    caption: "El muestreo elige dentro de candidatos ya condicionados. JSON válido todavía puede llevar 225000.",
    sources: [decoding],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "Atención y tokenización fijan la distribución; el muestreo solo elige",
    paragraphs: [
      "Si el prefijo empuja a 225000, repetir sampling no sustituye evidencia ni consigna.",
      "Cambia un solo control por serie: primero dos temperaturas (top-p fijo); luego dos top-p (temperatura fija).",
    ],
    sources: [decoding],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Top-p=0.9 no es un validador de negocio",
    paragraphs: [
      "267750 (total con IVA) puede ser probable tras un prefijo sesgado. El núcleo no conoce «monto aprobado».",
      "Etiqueta cada discrepancia: tokenización, posición o muestreo — una etiqueta por diferencia.",
    ],
    sources: [decoding],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "JSON válido con monto 225000: ¿qué falló?",
    paragraphs: [
      "A) El validador de esquema. B) La verificación de contenido contra el documento. C) La ausencia de GPU.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "B: el formato pasó; el campo no es fiel a la fuente",
    paragraphs: [
      "A puede estar en verde con el subtotal. C no explica un monto incorrecto bien tipado.",
      "225000 contradice el monto aprobado 180000 — criterio del curso hasta la unidad 7.",
    ],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Cinco continuaciones por temperatura con un solo control",
    lines: [
      "$ make lab-08-u01",
      "$ python labs/08/u01/run_decode_probe.py",
      "# corpus labs/08/ordenes/. Registra temperature, top_p, modelo y plantilla",
      "# Métrica: parseo OK, monto correcto, abstención — sin mezclar dos motores en un promedio"
    ],
  },

  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Qué compra el cómputo",
  },
  {
    type: "bullets",
    kicker: "Setup",
    title: "A igual cómputo, más parámetros dejan menos tokens de entrenamiento",
    items: [
      "La apuesta: ¿un modelo más grande borra el error del subtotal en OC-2041?",
      "El entregable de la unidad es traza y línea base — no un ranking de tamaños.",
    ],
  },
  {
    type: "prose",
    kicker: "Tensión",
    title: "Escribe qué fallaría igual en un modelo más grande sobre OC-2041",
    paragraphs: [
      "Si el prefijo ya empujó a 225000, el mecanismo autorregresivo sigue vigente.",
      "Una frase basta. Luego mira el valle isoFLOP.",
    ],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Ley de escalamiento e isoFLOP",
    items: [
      "Ley de escalamiento — relación empírica entre pérdida y recursos bajo un protocolo fijo (Kaplan et al.).",
      "Perfil isoFLOP — mismo presupuesto de FLOPs; varían tamaño del modelo y tokens vistos (Hoffmann et al.).",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "viz",
    kicker: "Punch",
    title: "A igual presupuesto, el valle marca el reparto — no «el más grande»",
    viz: "uai08-isoflop",
    caption: "Esquema inspirado en Hoffmann et al. Fig. 3. Alejarse del óptimo medido sube la pérdida.",
    sources: [isoflop],
  },
  {
    type: "prose",
    kicker: "Teoría",
    title: "El óptimo isoFLOP se mide; no se inventa para el caso local",
    paragraphs: [
      "Elegir «el más grande disponible» sin mirar datos es una asignación, no una ley.",
      "Kaplan describe tendencias; Hoffmann fija FLOPs para comparar pares. Ninguno midió órdenes sintéticas en español: tu línea base manda.",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "prose",
    kicker: "Callback",
    title: "Más parámetros no borran un prefijo que nombra el subtotal",
    paragraphs: [
      "Escalar puede mejorar capacidad general; no sustituye evidencia bien colocada ni verificación del monto.",
      "Extraer folio, fecha y monto es una tarea acotada: un modelo chico competente es hipótesis medible, no fe.",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "prose",
    kicker: "Diagnóstico",
    title: "¿Qué no cura un modelo con más parámetros en OC-2041?",
    paragraphs: [
      "A) Un prefijo que ya empujó al subtotal. B) La falta de VRAM. C) La ausencia de un orquestador de agentes.",
      "Elige.",
    ],
  },
  {
    type: "prose",
    kicker: "Respuesta",
    title: "A: el condicionamiento al prefijo no desaparece al escalar",
    paragraphs: [
      "B y C son AIOps / agentes — otros cursos. Aquí el objeto es el mecanismo del modelo.",
      "Entregable: traza anotada + línea base fiel, no un leaderboard.",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Cierra la traza con OC-2041 antes de pasar de unidad",
    lines: [
      "$ make lab-08-u01",
      "# labs/08/u01/README.md",
      "$ python run_decode_probe.py",
      "# corpus labs/08/ordenes/",
      "# Entrega: una discrepancia etiquetada (tokenización o muestreo) + acierto del monto aprobado con evidencia citada"
    ],
  },

  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Vaswani, Jurafsky, Liu, Kaplan y Hoffmann",
    items: [
      "Vaswani et al. (2017) — atención y máscara causal. Jurafsky y Martin, caps. 2 y 7 — tokens y decoding.",
      "Liu et al. (2024) — posición en el contexto. Kaplan (2020) y Hoffmann (2022) — escalamiento e isoFLOP.",
    ],
    sources: [attention, decoding, position, scaling, isoflop],
  },
  {
    type: "prose",
    kicker: "Síntesis",
    title: "Cuatro punches, un criterio: el monto aprobado con evidencia",
    paragraphs: [
      "Autorregresión reinyecta el error. Tokenización y posición cambian qué se ve. Muestreo elige dentro. Escalar no borra un prefijo sesgado.",
      "Siguiente unidad: otra señal de entrenamiento — la instrucción.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "La línea base comprueba traza y evidencia, no solo un número",
    subtitle: "Siguiente · seguir una instrucción requiere otra señal de entrenamiento",
  },
];
