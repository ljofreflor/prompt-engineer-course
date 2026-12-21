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

/**
 * Prelectura autónoma (lámina = libro).
 * Apertura: contrato y orden (OC-2041, Andes Insumos, aprobado vs subtotal)
 * antes de la cifra. Cada lámina de contenido: concepto + ejemplo + chequeo con respuesta.
 * Cuatro bloques × 60 min. Karpathy (clases 7–8) es referente del bloque 3, no paper.
 */
export const slides: Slide[] = [
  // —— Apertura: escena antes de la cifra ——
  {
    type: "title",
    kicker: "Curso 08 · primera clase",
    title: "El contrato y la orden no coinciden",
    subtitle: "Andes Insumos · OC-2041 sintética",
  },
  {
    type: "prose",
    kicker: "Escena",
    title: "OC-2041 opone el aprobado al subtotal impreso",
    paragraphs: [
      "Hay dos montos, no uno. El monto aprobado es lo que el contrato autoriza: solo la línea de resmas. El subtotal impreso suma también el tóner que nadie pidió.",
      "Proveedor Andes Insumos SpA. Orden sintética y reproducible, sin datos personales reales (Ley 21.719). Finanzas firmó a partir de un extracto de ese papel.",
      "Chequeo: ¿qué campo debe autorizar el pago? Respuesta: el monto aprobado. El subtotal impreso incluye una línea no autorizada.",
      "Lab: labs/08/ordenes/oc-2041.json es el documento de esta escena.",
    ],
  },
  {
    type: "bullets",
    kicker: "Cifras",
    title: "La línea no pedida arma el subtotal",
    items: [
      "Resmas autorizadas: 180000 CLP. Tóner no pedido: 45000 CLP.",
      "Subtotal impreso = 180000 + 45000 = 225000. El monto aprobado no se mueve: sigue en 180000.",
      "El total con IVA, 267750, también arrastra el tóner. El extracto copió 225000.",
      "Chequeo: ¿225000 es el contrato? Respuesta: no. Es el subtotal impreso. El contrato autoriza 180000.",
    ],
  },

  // —— Mapa del curso ——
  {
    type: "section",
    title: "Mapa",
    subtitle: "15 min — El mapa del curso",
  },
  {
    type: "bullets",
    kicker: "Curso",
    title: "Estudiamos el modelo, no la plataforma",
    items: [
      "28 horas lectivas, 92 autónomas, 4 créditos. Esta unidad explica qué hace el modelo y cómo falla.",
      "Pipelines van a AI.Ops. Agentes, a Prompt Engineering. Topología, a Diseño de Sistemas.",
      "Ejemplo: OC-2041 se trabaja aquí como mecanismo. El precio de servir el modelo queda para después.",
      "Chequeo: ¿hoy se elige nube o proveedor? Respuesta: no. El objeto es la orden y el modelo.",
    ],
  },
  {
    type: "bullets",
    kicker: "Evaluación",
    title: "El proyecto grupal pesa el 40%",
    items: [
      "Talleres 30%: Eval 1 = u03 · Eval 2 = u05 · Eval 3 = u06.",
      "Escrito 25% · proyecto grupal 40% · participación 5%.",
      "Asistencia 75% presencial / 60% híbrida. Atraso mayor a 15 min = inasistencia.",
      "Chequeo: ¿qué pesa más, el escrito o el proyecto? Respuesta: el proyecto, 40%. Pide evidencia por campo, como en OC-2041.",
    ],
  },
  {
    type: "bullets",
    kicker: "Puente",
    title: "Hoy la traza; el peso chileno vuelve después",
    items: [
      "CLP, soberanía y abierto o cerrado se retoman en u04–u05. No se cierran en esta unidad.",
      "Ejemplo OC-2041: el lab deja la traza de por qué salió el subtotal, no una cotización.",
      "Cuando el programa lo pida, la misma rúbrica corre en un modelo abierto y en una API cerrada.",
      "Chequeo: ¿un ranking de modelos cierra la unidad? Respuesta: no. La cierra la traza con evidencia.",
    ],
  },

  // —— Unidad ——
  {
    type: "title",
    kicker: "Unidad 1 · prelectura",
    title: "Cada token nuevo solo ve lo ya escrito",
    subtitle: "Cuatro mecanismos · la misma orden",
  },
  {
    type: "bullets",
    kicker: "Tesis",
    title: "Sonar bien no prueba el campo",
    items: [
      "Tesis: una continuación fluida puede nombrar el subtotal. Fluidez no es evidencia del contrato.",
      "Ejemplo OC-2041: el texto que dice 225000 suena a total y no es el monto aprobado.",
      "Verificar el campo contra el documento es el criterio del curso, hasta la defensa.",
      "Chequeo: ¿basta que la frase sea gramatical para firmar? Respuesta: no. Hay que señalar el campo.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Al terminar nombras la causa",
    items: [
      "Generación autorregresiva: atribuyes el 225000 al prefijo, no a un fallo sin mecanismo.",
      "Tokenización en español y posición en el contexto cambian el costo y el acierto del monto.",
      "Decodificación: temperatura y núcleo alteran variabilidad y reproducibilidad, no el contrato.",
      "Chequeo: ¿el escalamiento borra ese prefijo? Respuesta: no. Más parámetros no son otra evidencia.",
    ],
  },
  {
    type: "bullets",
    kicker: "Contrato",
    title: "JSON válido puede mentir el monto",
    items: [
      "Folio, fecha y monto aprobado salen con evidencia en el texto. Si el campo no se verifica, va null.",
      "Ejemplo OC-2041: un JSON con monto 225000 parsea y es el subtotal, no los 180000 aprobados.",
      "Ese criterio — evidencia por campo — rige hasta la defensa de u07.",
      "Chequeo: ¿el schema que acepta el JSON absuelve el monto? Respuesta: no. El formato no es evidencia.",
    ],
  },

  // ========== BLOQUE 1 · Vaswani ==========
  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — El prefijo miente primero",
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "El modelo solo continúa el prefijo",
    items: [
      "Generación autorregresiva — predice un token, lo añade al prefijo y repite. No elige la frase entera.",
      "El transformer generativo es ese lazo con atención. No busca el campo como si fuera un índice.",
      "Ejemplo OC-2041: «El total aprobado es» dispara una continuación, no una lectura del aprobado.",
      "Chequeo: ¿el paso 2 ve la orden completa de antemano? Respuesta: no. Solo el prefijo, con lo ya emitido.",
    ],
    sources: [attention],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "Dos continuaciones, un solo prefijo",
    items: [
      "Predicción A: el primer dígito sigue al aprobado, 180000. Predicción B: sigue al subtotal, 225000.",
      "Paso: si el token es «1», el prefijo nuevo no cierra en 225000. Si es «2», no cierra en 180000.",
      "El primer token ya eligió bando. La traza del lab lo muestra; la lógica no depende de correrlo.",
      "Chequeo: ¿hace falta muestrear para ver que «2» cierra la otra cifra? Respuesta: no. Ya está en el prefijo.",
    ],
    sources: [attention],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "El token emitido vuelve al contexto",
    viz: "autoregressive",
    caption:
      "Autorregresión: lo elegido se suma al prefijo y condiciona el paso siguiente. En OC-2041 un «2» empuja 225000. Chequeo: ¿subir la temperatura borra ese «2»? Respuesta: no. Hay que regenerar o verificar fuera.",
    sources: [attention],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "El decodificador no mira el futuro",
    items: [
      "Atención causal — cada posición atiende a sí misma y al pasado. El futuro queda enmascarado.",
      "Sólo decodificador — el generativo conserva esa máscara y omite el encoder. El encoder de NLP ve toda la secuencia y no arma el monto dígito a dígito.",
      "Ejemplo OC-2041: al escribir el primer dígito no puede asomarse al resto del monto, que aún no existe.",
      "Chequeo: ¿atender al «futuro» corrige el «2» ya emitido? Respuesta: no. Ese futuro está tapado a propósito.",
    ],
    sources: [attention],
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "La máscara apaga el futuro",
    latex: String.raw`\operatorname{Attn}(Q,K,V)=\operatorname{softmax}\!\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    explanation:
      "Atención escalada: el softmax reparte peso sobre los valores. M pone −∞ en el futuro, así que solo pesa lo ya escrito. En OC-2041 ese prefijo puede traer el subtotal. Chequeo: ¿M deja ver el dígito que falta? Respuesta: no.",
    sources: [attention],
  },
  {
    type: "bullets",
    kicker: "Costo",
    title: "Alargar la orden no es lineal",
    items: [
      "Costo cuadrático — la atención densa compara posiciones entre sí. Doblar el prefijo cuesta mucho más que el doble.",
      "Ejemplo OC-2041: pegar la orden, el IVA y anexos alarga la secuencia. El aprobado no entra gratis por alargar.",
      "Chequeo: ¿una ventana enorme rescata el monto sin costo? Respuesta: no. El costo crece con el cuadrado de la longitud.",
    ],
    sources: [attention],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "Un «2» cierra en el subtotal",
    items: [
      "Paso trabajado: el prefijo «El total aprobado es 2» ya no es compatible con 180000.",
      "La máscara impide corregir ese «2» mirando un futuro que no se ha escrito. Verificar es otro paso, fuera del lazo.",
      "Chequeo: ¿más VRAM permite atender al futuro? Respuesta: no. La máscara es la arquitectura, no la memoria.",
    ],
    sources: [attention],
  },
  {
    type: "bullets",
    kicker: "Diagnóstico",
    title: "Lo ya emitido no se reescribe",
    items: [
      "A) Sí: atiende al futuro del monto. B) No: lo emitido ya es prefijo y el futuro está enmascarado. C) Sí, con más VRAM.",
      "Ejemplo OC-2041: un «2» condiciona 225000. Ni A ni C deshacen ese token.",
      "Chequeo: ¿qué opción respeta la máscara causal? Respuesta: B.",
    ],
    sources: [attention],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Anota el token que cambió el paso",
    lines: [
      "$ make lab-08-u01",
      "$ python labs/08/u01/run_decode_probe.py",
      "# métrica: primer token del monto → 180000 o 225000",
    ],
    caption:
      "Lab: labs/08/u01/run_decode_probe.py anota el primer token en OC-2041. Chequeo: si es «2», ¿qué cifra queda condicionada? Respuesta: 225000, el subtotal impreso.",
    sources: [attention],
  },

  // ========== BLOQUE 2 · Jurafsky cap. 2 + Liu ==========
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — La misma cifra, distinto costo",
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "El modelo ve subpalabras, no el monto",
    items: [
      "Token — unidad del vocabulario, casi siempre una subpalabra. No es el carácter ni la palabra entera.",
      "Ejemplo OC-2041: «$180.000» y «180000» son el mismo dinero y secuencias distintas para el modelo.",
      "El conteo exacto lo da el tokenizador del lab. Esta lámina no inventa esa cifra.",
      "Chequeo: ¿la diferencia la produce la temperatura? Respuesta: no. Es la tokenización, antes de muestrear.",
    ],
    sources: [tokens],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "El punto de miles parte la cifra",
    items: [
      "En la factura en español, el punto de miles y el signo peso cortan la cadena. No son adorno tipográfico.",
      "Ejemplo: «$225.000» y «225000» no ocupan lo mismo en la ventana, aunque Finanzas lea un solo número.",
      "El costo se cobra en tokens, no en palabras. Un dominio especializado se fragmenta más que el inglés llano.",
      "Chequeo: ¿puedes decir «cuesta 4 tokens más» sin tokenizador? Respuesta: no. Sí que son secuencias distintas.",
    ],
    sources: [tokens],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "La caché acelera y no resegmenta",
    items: [
      "Caché de claves y valores — reutiliza K y V del prefijo ya atendido al emitir el token siguiente.",
      "Ventana de contexto — máximo de tokens de ese prefijo. Llenarla no obliga a usar todas las posiciones igual.",
      "Ejemplo OC-2041: repetir «El total aprobado es» aprovecha la caché. Pasar de «$180.000» a «180000» cambia la secuencia.",
      "Chequeo: ¿vaciar la caché elige el monto aprobado? Respuesta: no. La segmentación ya ocurrió.",
    ],
    sources: [attention, tokens],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "El centro del contexto rinde peor",
    viz: "lost-middle",
    caption:
      "Lost in the middle: con contexto largo el acierto cae si el dato está al medio. En OC-2041, el aprobado 180000 entre cláusulas pierde contra el subtotal. Chequeo: ¿ventana larga implica uso uniforme? Respuesta: no.",
    sources: [position],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "La ventana larga no se usa pareja",
    items: [
      "Lost in the middle — la evidencia del centro se usa peor que la del inicio o del final, aun con ventana larga.",
      "Ejemplo OC-2041: el mismo prompt. Solo se mueve «monto aprobado 180000» entre inicio, centro y final.",
      "Paso: la decodificación no cambia. Si el fallo aparece solo al centro, la causa aislada es la posición.",
      "Chequeo: ¿dónde no conviene dejar el aprobado? Respuesta: en el centro de un volcado largo.",
    ],
    sources: [position],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "El aprobado no va al medio",
    items: [
      "Diseñar la entrada es decidir la posición del campo que autoriza el pago.",
      "Ejemplo: abrir con el subtotal 225000 y esconder 180000 al medio invita a copiar el impreso.",
      "Paso: el aprobado va al inicio o al cierre. El medio queda para cláusulas que no mandan el pago.",
      "Chequeo: ¿alargar la ventana rescata el centro? Respuesta: no. La caída del medio sigue en ventanas largas.",
    ],
    sources: [position],
  },
  {
    type: "bullets",
    kicker: "Diagnóstico",
    title: "La escritura cambió la secuencia",
    items: [
      "A) Falló la temperatura. B) La tokenización cambió lo que el modelo ve. C) Faltó un agente orquestador.",
      "Ejemplo OC-2041: «$180.000» y «180000» dan conteos distintos con la misma decodificación.",
      "Chequeo: ¿qué opción explica esos conteos? Respuesta: B.",
    ],
    sources: [tokens],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Cuenta tokens y mueve el aprobado",
    lines: [
      "$ make lab-08-u01",
      "# tokens de $180.000 frente a 180000",
      "# monto extraído: aprobado al inicio, al centro y al final",
    ],
    caption:
      "Lab: labs/08/u01/ separa conteo y posición. Chequeo: al mover solo el aprobado, ¿qué cambia? Respuesta: el acierto. El vocabulario no.",
    sources: [tokens, position],
  },

  // ========== BLOQUE 3 · Karpathy referente + Jurafsky cap. 7 ==========
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Temperatura no reescribe",
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "La temperatura reescala los logits",
    items: [
      "Temperatura — divide los logits antes del softmax. Alta aplana y alarga la cola. Baja concentra el pico.",
      "Karpathy, nn-zero-to-hero, clases 7–8: la temperatura está dentro del lazo. No es paper del syllabus.",
      "Ejemplo OC-2041: un prefijo que ya empuja a 225000, con temperatura alta, baraja candidatos de ese prefijo.",
      "Chequeo: ¿subirla recupera 180000 si el primer token fue «2»? Respuesta: no. El «2» ya es contexto.",
    ],
    sources: [decoding],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "Más temperatura, más cola",
    viz: "decode-controls",
    caption:
      "La temperatura reparte masa sobre más tokens. Diversidad no es fidelidad al monto aprobado de OC-2041. Chequeo: ¿la cola diversa corrige el subtotal? Respuesta: no.",
    sources: [decoding],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "Dos temperaturas, el mismo prefijo",
    items: [
      "Predicción: temperatura baja repite el pico. Temperatura alta muestra otras continuaciones. Ninguna re-tokeniza la orden.",
      "Paso: prefijo «El total aprobado es 2». Las dos corridas siguen desde «2». Ninguna salta a 180000.",
      "El muestreo por núcleo (top-p) recorta la cola. Tampoco consulta el contrato de Andes Insumos.",
      "Chequeo: ¿qué cambió entre las dos corridas? Respuesta: la dispersión. No el campo aprobado.",
    ],
    sources: [decoding],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "El schema no valida el campo",
    items: [
      "Muestreo por núcleo (top-p) — se queda con el menor conjunto de tokens cuya probabilidad acumula p.",
      "Salida estructurada — un schema exige forma. En OC-2041, un JSON con monto 225000 puede ser válido y falso.",
      "Chequeo: ¿forzar el schema prueba que 225000 es el aprobado? Respuesta: no. Pasó el formato, no el contrato.",
    ],
    sources: [decoding],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "Cero no cierra la misma salida",
    items: [
      "temperature = 0 elige el pico. El motor, la plantilla y los empates igual pueden mover el texto.",
      "Ejemplo OC-2041: dos corridas cambian el folio y nadie anotó los controles. Aún no hay causa.",
      "Paso: registrar temperature, top_p, modelo y plantilla, y repetir.",
      "Chequeo: ¿basta decir «fue la temperatura» si cambió el folio? Respuesta: no. Primero se fijan los controles.",
    ],
    sources: [decoding],
  },
  {
    type: "bullets",
    kicker: "Diagnóstico",
    title: "Sin registro no hay atribución",
    items: [
      "A) Siempre es el muestreo. B) Sin temperature, top_p, modelo y plantilla no se atribuye. C) Culpa al tamaño.",
      "Ejemplo OC-2041: el folio cambia entre dos corridas de la misma orden.",
      "Chequeo: ¿qué haces antes de concluir? Respuesta: B. Fijas la decodificación y repites.",
    ],
    sources: [decoding],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "Cinco pasadas, un control por vez",
    lines: [
      "$ make lab-08-u01",
      "$ python labs/08/u01/run_decode_probe.py",
      "# registra temperature, top_p, modelo, plantilla",
    ],
    caption:
      "Lab: labs/08/u01/run_decode_probe.py usa el mismo prefijo de OC-2041 y varía un control. Chequeo: ¿un folio distinto sin registro es la temperatura? Respuesta: no se puede afirmar.",
    sources: [decoding],
  },

  // ========== BLOQUE 4 · Kaplan + Hoffmann ==========
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Escalar no borra el prefijo",
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "La pérdida escala de forma suave",
    items: [
      "Ley de escalamiento — relación empírica entre la pérdida y el tamaño N, los datos D o el cómputo C.",
      "Con cómputo fijo, Kaplan et al. (2020) priorizan un modelo más grande y parar antes de converger.",
      "Ejemplo OC-2041: esa ley no reescribe un prefijo que ya eligió el subtotal 225000.",
      "Chequeo: ¿la ley promete que el modelo grande lee el aprobado? Respuesta: no. Predice pérdida de entrenamiento.",
    ],
    sources: [scaling],
  },
  {
    type: "viz",
    kicker: "Mecanismo",
    title: "Igual cómputo, otro reparto",
    viz: "uai08-isoflop",
    caption:
      "IsoFLOP: con el mismo cómputo de entrenamiento, más parámetros dejan menos tokens. No es la factura de inferencia. OC-2041 conserva su prefijo. Chequeo: ¿este gráfico es el costo de servir? Respuesta: no. Eso es u05.",
    sources: [isoflop],
  },
  {
    type: "bullets",
    kicker: "Definición",
    title: "Modelo y datos escalan juntos",
    items: [
      "Compute-óptimo — para un presupuesto de FLOPs, el par de parámetros y tokens de entrenamiento que baja la pérdida.",
      "Hoffmann et al. (2022) escalan esos dos a la par. Kaplan, con el mismo cómputo, empuja a más parámetros y menos tokens.",
      "Ejemplo: un modelo mediano bien entrenado puede extraer el monto de OC-2041. Uno enorme y corto de datos no conoce el campo.",
      "Chequeo: ¿más parámetros con el mismo cómputo siempre gana? Respuesta: no. Sin más tokens de train no es el óptimo de Hoffmann.",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "bullets",
    kicker: "Ejemplo",
    title: "El tamaño no absuelve el subtotal",
    items: [
      "Consecuencia: hay modelos chicos competentes si el entrenamiento alcanza. La economía del campo no es solo más parámetros.",
      "Ejemplo OC-2041: copiar 225000 se reproduce en el chico y en el grande si el prefijo ya lo condicionó.",
      "Chequeo: ¿qué parte del error no cura el tamaño? Respuesta: el prefijo que ya eligió el subtotal impreso.",
    ],
    sources: [isoflop, scaling],
  },
  {
    type: "bullets",
    kicker: "Diagnóstico",
    title: "Más parámetros no borran el prefijo",
    items: [
      "A) Un prefijo que ya empujó a 225000. B) Falta de VRAM. C) Falta de un orquestador.",
      "Ejemplo OC-2041: el subtotal copiado sigue siendo el subtotal en un modelo más grande.",
      "Chequeo: ¿qué no cura el escalamiento? Respuesta: A. B y C son de otros cursos.",
    ],
    sources: [scaling, isoflop],
  },
  {
    type: "terminal",
    kicker: "Lab",
    title: "La entrega es la traza, no el ranking",
    lines: [
      "$ make lab-08-u01",
      "# discrepancia etiquetada + monto aprobado con evidencia en el texto",
    ],
    caption:
      "Lab: labs/08/u01/ cierra con la causa (prefijo, token, posición o muestreo) y con 180000 citado en OC-2041. Chequeo: ¿el entregable es un leaderboard? Respuesta: no.",
    sources: [scaling, isoflop],
  },

  // —— Cierre ——
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Cinco papers, cuatro mecanismos",
    items: [
      "Vaswani et al. (2017) — atención causal y máscara. Bloque 1.",
      "Jurafsky y Martin — tokens (cap. 2) y decodificación (cap. 7). Liu et al. (2024) — posición.",
      "Kaplan et al. (2020) — ley de escala. Hoffmann et al. (2022) — óptimo isoFLOP.",
      "Chequeo: en OC-2041, ¿Karpathy (clases 7–8) es la lectura que explica el 225000? Respuesta: no. Es el referente del lazo; el subtotal se atribuye con estos cinco papers.",
    ],
    sources: [attention, tokens, decoding, position, scaling, isoflop],
  },
  {
    type: "bullets",
    kicker: "Síntesis",
    title: "El criterio es el monto con evidencia",
    items: [
      "Cuatro mecanismos en OC-2041: prefijo, tokens y posición, muestreo, cómputo de entrenamiento.",
      "Ejemplo: 225000 puede ser fluido, JSON válido y salir de un modelo grande, y seguir siendo el subtotal.",
      "La unidad siguiente abre otra pregunta: seguir una instrucción exige otra señal de entrenamiento.",
      "Chequeo: ¿un truco de decodificación sustituye esa señal? Respuesta: no.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "La línea base es la traza",
    subtitle: "Siguiente · la instrucción es otra señal",
  },
];
