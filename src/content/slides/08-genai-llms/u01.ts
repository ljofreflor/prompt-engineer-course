import type { Slide, SlideSource } from "../../../lib/slides";

const source = (key: string, label: string, locator: string, url: string): SlideSource =>
  ({ key, label, locator, url });
const markov = source("markov1913onegin", "Márkov (1913)", "traducción de 2006, resumen", "https://doi.org/10.1017/S0269889706001074");
const shannon = source("shannon1948communication", "Shannon (1948)", "§3", "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf");
const lectores = source("shannon1951prediction", "Shannon (1951)", "§3", "https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf");
const elman = source("elman1990time", "Elman (1990)", "resumen", "https://doi.org/10.1207/s15516709cog1402_1");
const lstm = source("hochreiter1997lstm", "Hochreiter y Schmidhuber (1997)", "resumen", "https://doi.org/10.1162/neco.1997.9.8.1735");
const historiaLSTM = source("greff2017lstm", "Greff et al. (2017)", "§III", "https://arxiv.org/pdf/1503.04069");
const bengio = source("bengio2003neural", "Bengio et al. (2003)", "§2", "https://www.jmlr.org/papers/v3/bengio03a.html");
const cho = source("cho2014learning", "Cho et al. (2014)", "fig. 1 y §§2.1–2.3", "https://arxiv.org/abs/1406.1078");
const inversion = source("sutskever2014sequence", "Sutskever et al. (2014)", "§3.3", "https://arxiv.org/abs/1409.3215");
const alineacion = source("bahdanau2015align", "Bahdanau et al. (2014/15)", "§3, fig. 1", "https://arxiv.org/abs/1409.0473");
const transformer = source("vaswani2017attention", "Vaswani et al. (2017)", "fig. 1 y §3.2.3", "https://arxiv.org/pdf/1706.03762");
const cabeza = { ...transformer, locator: "§3.2.1, ec. 1" };
const posicion = { ...transformer, locator: "§3.5 y tabla 1" };
const gpt = source("radford2018gpt", "Radford et al. (2018)", "§3.1 y fig. 1", "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf");
const bert = source("devlin2019bert", "Devlin et al. (2018/19)", "§3.1", "https://aclanthology.org/N19-1423/");
const tokens = source("jurafskymartin2026slp", "Jurafsky y Martin (2026)", "borrador, §2.4", "https://web.stanford.edu/~jurafsky/slp3/2.pdf");
const generacion = { ...tokens, locator: "borrador, §7.6", url: "https://web.stanford.edu/~jurafsky/slp3/7.pdf" };
const cache = { ...generacion, locator: "fig. 7.23" };
const bpe = source("sennrich2016subword", "Sennrich et al. (2015/16)", "§3.2", "https://aclanthology.org/P16-1162/");
const liu = source("liu2024lostmiddle", "Liu et al. (2023/24)", "fig. 1 y §2", "https://aclanthology.org/2024.tacl-1.9/");
const nucleo = source("holtzman2020nucleus", "Holtzman et al. (2019/20)", "§§3.1 y 3.3", "https://arxiv.org/abs/1904.09751");
const json = source("bray2017json", "Bray (2017)", "RFC 8259, §§3–4", "https://www.rfc-editor.org/rfc/rfc8259");
const formato = source("openai2024structured", "OpenAI (2024)", "Constrained decoding", "https://openai.com/index/introducing-structured-outputs-in-the-api/");
const kaplan = source("kaplan2020scaling", "Kaplan et al. (2020)", "fig. 1 y §2", "https://arxiv.org/abs/2001.08361");
const chinchilla = source("hoffmann2022chinchilla", "Hoffmann et al. (2022)", "fig. 3 y tabla 2", "https://arxiv.org/abs/2203.15556");
const ajuste = { ...chinchilla, locator: "§3.3 y apéndice D.2, ec. 10" };
const blog = source("google2017transformer", "Google Research (2017)", "Transformer", "https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/");
const deepmind = source("deepmind2022compute", "DeepMind (2022)", "Chinchilla", "https://deepmind.google/discover/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/");
const curso = source("stanford2025cs336", "Stanford CS336 (2025)", "clases 1 y 11", "https://stanford-cs336.github.io/spring2025/");
const practica = source("stanford2025basics", "Tarea 1", "licencia MIT", "https://github.com/stanford-cs336/assignment1-basics/blob/main/LICENSE");

export const lecturasU01 = [
  {
    title: "Artículo central",
    prompt: "Reconstruye la figura 1 de Attention Is All You Need. Calcula una fila con la ecuación 1 y usa la tabla 1 para discutir su costo.",
    links: [transformer, cabeza, posicion],
  },
  {
    title: "De la letra al estado",
    prompt: "Compara el recuento de letras con la generación de muestras y las predicciones de lectores. ¿Qué podría conservar un estado recurrente?",
    links: [markov, shannon, lectores, elman, lstm, historiaLSTM, bengio],
  },
  {
    title: "Dos secuencias, tres consultas",
    prompt: "Dibuja qué posiciones puede consultar cada modelo al traducir, completar un hueco o generar el siguiente token.",
    links: [cho, alineacion, inversion, gpt, bert],
  },
  {
    title: "Pruebas A, B y C",
    prompt: "Cambia la segmentación, la posición o la distribución. Contrasta el formato exigido con el respaldo de cada campo.",
    links: [bpe, tokens, generacion, liu, nucleo, json, formato],
  },
  {
    title: "Decisión de escalamiento",
    prompt: "Contrasta las condiciones de entrenamiento y las curvas a igual cómputo. ¿Qué dato te haría cambiar de plan?",
    links: [kaplan, chinchilla, ajuste],
  },
  {
    title: "Curso y práctica reutilizable",
    prompt: "Adapta la prueba de reconstrucción de la tarea 1 de CS336. Conserva el aviso y la licencia MIT si redistribuyes el software. Los demás materiales se consultan por enlace.",
    links: [curso, { ...practica, label: "Tarea 1", locator: "código", url: "https://github.com/stanford-cs336/assignment1-basics" }, practica],
  },
  {
    title: "Afirmaciones de la industria",
    prompt: "Google destaca las rutas cortas del Transformer. Dibuja 4 y 8 posiciones, cuenta los pasos en serie y los pares. ¿Qué tendrías que medir para hablar de latencia?",
    links: [blog, deepmind],
  },
];

// La misma secuencia sirve para proyección y lectura continua. Las soluciones se corrigen aparte.
export const slides: Slide[] = [
  // 17:00–17:20 · La pregunta cambia de unidad.
  {
    type: "title",
    kicker: "Curso 08 · Clase 1 · Bloque 1 de 4 · 17:00–18:00",
    title: "¿Cuánto pasado necesitamos para predecir el futuro?",
    subtitle: "En ПРАВИЛ, de Eugenio Oneguin, А e И son vocales. Clasifica las seis letras. Tras una consonante, ¿apostarías por vocal o consonante?",
    illustration: {
      src: "images/08/u01/00-markov-oneguin.png",
      reveal: "C C V C V C · ¿Cuántas consonantes tienen una letra después?",
      alt: "El aprendiz azul ordena las seis letras П, Р, А, В, И, Л frente al libro de Pushkin.",
    },
    sources: [markov],
  },
  {
    type: "prose",
    kicker: "23 de enero de 1913 · San Petersburgo",
    title: "La última letra no tiene sucesora",
    paragraphs: [
      "Para estimar la frecuencia de una vocal después de una consonante, recorre los pares contiguos. Cuenta las veces que C va seguida de V y divide por las C que tienen sucesora.",
      "En ПРАВИЛ observa ПР, РА, АВ, ВИ, ИЛ. Anota tu fracción. ¿Qué le ocurriría al denominador si añadiéramos una vocal al final?",
    ],
    reveal: "Márkov estudió 20.000 letras. Acabamos de reconstruir la pregunta con seis. ¿Qué impide generalizar nuestra fracción al libro?",
    sources: [markov],
  },
  {
    type: "image",
    kicker: "Tesis de la sesión",
    title: "La pista decisiva puede quedar fuera del marco",
    src: "images/08/u01/01-ventana-trigrama.png",
    alt: "Un marco rojo deja ver dos figuras cercanas. La estrella queda al otro extremo de la secuencia.",
    prompt: "La orden fue aprobad_\nEl pago fue aprobad_\n\nCompleta ambas frases. Pasa APROBADA y APROBADO a V y C. ¿Qué distinción desaparece?",
    caption: "La estrella representa el sujeto. Aquí el marco deja ver dos letras. Una ventana mayor puede incluir la pista y aun así desaprovecharla.",
    sources: [shannon],
  },
  {
    type: "viz",
    kicker: "Experimento · Ventana de caracteres",
    title: "Con el mismo final, ¿harías la misma apuesta?",
    viz: "uai08-window",
    fallback: "Dos letras → «ad» en ambos casos. Siete → «aprobad» en ambos. Entrada completa → «La orden fue aprobad» y «El pago fue aprobad». Compara las dos continuaciones sin tapar el sujeto.",
    caption: "Un trigrama de caracteres estima la tercera letra a partir de dos. Amplía la ventana. ¿En qué momento puede un lector distinguir los sujetos?",
    sources: [shannon, lectores],
  },
  {
    type: "table",
    kicker: "1948 y 1951 · Dos experimentos de Shannon",
    title: "Producir texto y adivinarlo son tareas distintas",
    headers: ["Experimento", "Quién decide", "Qué observar"],
    rows: [
      ["Julio de 1948", "Una fuente genera texto con frecuencias del inglés.", "Cómo cambian las muestras al usar más contexto."],
      ["Enero de 1951", "Un lector intenta adivinar la siguiente letra.", "Cuántos intentos necesita tras ver el prefijo."],
    ],
    caption: "Nuestra prueba en español es una adaptación. Si el contexto es «ad», ¿qué estadística necesitarías para preferir A sobre O?",
    sources: [shannon, lectores],
  },
  {
    type: "prose",
    kicker: "17:12 · Andes Insumos · Documento sintético",
    title: "¿Qué cifra autoriza la orden OC-2041?",
    paragraphs: [
      "«Línea 1: resmas carta, subtotal $180.000, autorizada. Línea 2: tóner, subtotal $45.000, no autorizada. Subtotal $225.000. IVA $42.750. Total $267.750. Monto aprobado: $180.000.»",
      "Anota cuánto autorizó la orden y copia el fragmento que lo prueba. Ahora tapa la última oración. ¿Qué monto crees que continuaría el texto?",
    ],
    reveal: "La estrella pasa del sujeto al fragmento de aprobación. Guarda ambas respuestas. Al cierre tendrás que defender una decisión de pago.",
  },
  {
    type: "table",
    kicker: "Definición",
    title: "Un monto puede ocupar varios pasos",
    headers: ["Tokenizador de aula", "Piezas en $180.000", "Pasos"],
    rows: [
      ["Un ID por byte", "$  |  1  |  8  |  0  |  .  |  0  |  0  |  0", "8"],
      ["64 fusiones", "$  |  180  |  .  |  000", "4"],
    ],
    caption: "Un token es una pieza con un identificador (ID) en el vocabulario. Estas dos segmentaciones se pueden ejecutar. ¿El primer token ya distingue $180.000 de $225.000?",
    sources: [tokens],
  },
  {
    type: "prose",
    kicker: "Control · Cambia solo el primer monto",
    title: "Dos historias pueden terminar en el mismo sufijo",
    paragraphs: [
      "«Se aprobaron $180.000 para las resmas y, tras revisar el tóner, el subtotal y el IVA, el monto aprobado fue ___». Reconstrucción sintética. Repite con $225.000 al comienzo.",
      "La tabla de aula contiene «fue $180.000» dos veces y «fue $225.000» una vez. Tras «fue » siempre llega el signo $. Ahora solo ves un espacio y $. ¿Qué piezas competirán?",
    ],
    reveal: "Tras ese par contamos dos veces «180» y una «225». El trigrama fijo asigna la misma distribución a ambas historias. ¿Cuándo bastaría esa tabla barata y auditable?",
    sources: [shannon, bengio],
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "Cada elección se incorpora al prefijo",
    latex: String.raw`P(y_{1:m}\mid x)=\prod_{t=1}^{m}P(y_t\mid x,y_{<t})`,
    explanation: "Generación autorregresiva significa predecir una pieza y añadirla al contexto. La entrada x puede incluir toda la orden. Para m piezas de salida, el paso t usa las ya emitidas. Tras «$» se elige «180» o «225». ¿Qué cambia al predecir el punto? La probabilidad de la ruta no certifica el monto.",
    sources: [gpt, generacion],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "¿Qué podrás defender con tu registro?",
    items: [
      "Reconstruir una predicción autorregresiva y calcular cómo llega una pista anterior a una posición.",
      "Medir tokenización, costo y errores con cifras en español. Aislar el efecto de mover la evidencia.",
      "Justificar una configuración de decodificación con repeticiones, formato y respaldo del monto.",
      "Comparar dos planes de escalamiento y pedir la medición que falta antes de elegir un modelo.",
    ],
  },

  // 17:20–18:35 · Sesenta minutos de atención. La pausa no consume tiempo lectivo.
  {
    type: "image",
    kicker: "17:20 · De la ventana al estado",
    title: "¿Qué tendría que viajar en la maleta?",
    src: "images/08/u01/02-maleta-recurrencia.png",
    alt: "El aprendiz azul lleva una maleta que primero muestra una estrella y después otras figuras.",
    prompt: "Lee una sola vez «Se aprobaron $180.000… subtotal $225.000». Si solo puedes pasar una nota al siguiente lector, ¿qué guardas?",
    caption: "Una red neuronal recurrente (RNN) combina la entrada nueva con su estado anterior. La maleta representa ese estado, una lista de números que puede conservar la pista.",
    sources: [elman],
  },
  {
    type: "viz",
    kicker: "Marzo de 1990 · Elman · Memoria dinámica",
    title: "El estado nuevo depende del anterior",
    viz: "uai08-state",
    fallback: "Tres pasos de aula, aprobación $180.000 → subtotal $225.000 → total $267.750. Una memoria copia la última cifra. Otra conserva la autorizada. Recorre ambas a mano sin saltarte pasos.",
    caption: "Elige una regla y avanza un paso. ¿Puede calcularse el tercer estado sin el segundo? Son dos reglas de clase. Una RNN aprende su actualización.",
    sources: [elman],
  },
  {
    type: "prose",
    kicker: "Definición · Noviembre de 1997 · Hochreiter y Schmidhuber",
    title: "Una LSTM aprende qué guardar y qué mostrar",
    paragraphs: [
      "LSTM significa Long Short-Term Memory. Es una red recurrente con una celda de memoria que puede conservar información durante muchos pasos.",
      "Una compuerta es un control aprendido. La de entrada regula cuánto se escribe en la celda. La de salida regula cuánto de la memoria se muestra en ese paso.",
      "Imagina que la celda conserva la señal «aprobado $180.000». Al leer «subtotal $225.000», ¿qué compuerta limitarías para evitar que la nueva cifra altere la pista?",
    ],
    reveal: "Restringir la entrada puede proteger el dato. Bengio et al. (2003) aprenden vectores de palabras en una ventana fija. ¿Qué pasa si la pista queda fuera?",
    sources: [lstm, historiaLSTM, bengio],
  },
  {
    type: "image",
    kicker: "17:30 · Cho y colaboradores · Prepublicación del 3 de junio de 2014",
    title: "¿Qué le entrega el codificador al decodificador?",
    src: "images/08/u01/codificador-cho.svg",
    alt: "El codificador lee «orden», «aprobada» y fin. Su último estado c llega a cada paso del decodificador. El segundo paso usa también el estado previo y la salida «approved» para proponer «order».",
    prompt: "El codificador es una RNN. Combina cada símbolo con el estado anterior. Al leer «fin», entrega su estado final c, un vector de tamaño fijo.",
    caption: "El decodificador es otra RNN. Predice cada pieza con c, su estado y la pieza anterior. Si c pierde la pista «orden», ¿cómo volverías a buscarla?",
    sources: [cho],
  },
  {
    type: "image",
    kicker: "1 de septiembre de 2014 · Prepublicación · ICLR 2015",
    title: "Cada salida puede volver a consultar la entrada",
    src: "images/08/u01/03-hilos-atencion.png",
    alt: "El aprendiz conecta una posición a varias pistas con hilos. Uno de ellos llega a la estrella lejana.",
    prompt: "Conserva un vector por posición de entrada. Para traducir «orden aprobada», ¿mirarías las mismas pistas al generar «approved» y «order»?",
    caption: "En Bahdanau, la atención asigna pesos y mezcla esos vectores en un resumen nuevo por paso. Los hilos son rutas posibles. Su grosor aquí no mide influencia.",
    sources: [alineacion],
  },
  {
    type: "table",
    kicker: "Junio a septiembre de 2014 · Comparación",
    title: "Tres formas de transportar una pista",
    headers: ["Propuesta", "Qué cambia", "Qué queda en serie"],
    rows: [
      ["3 de junio · Cho", "Un vector resume la entrada completa.", "Lectura y generación recurrentes."],
      ["1 de septiembre · Bahdanau", "Cada salida consulta varios estados de la entrada.", "La construcción recurrente de los estados y la generación."],
      ["10 de septiembre · Sutskever", "Invertir la entrada acorta algunas dependencias entre origen y destino.", "La cadena que produce el resumen y la salida."],
    ],
    caption: "Fechas de prepublicación. Si ya consultas cada posición, ¿aún necesitas la recurrencia? Dibuja otra ruta y explica cómo representarías el orden.",
    sources: [alineacion, inversion],
  },
  {
    type: "image",
    kicker: "17:40 · Prepublicación del 12 de junio de 2017 · Vaswani y colaboradores",
    title: "Attention Is All You Need",
    src: "images/08/u01/rutas-transformer.svg",
    alt: "De abajo hacia arriba. El codificador procesa «orden aprobada». El decodificador consulta el prefijo «inicio, approved» y la entrada codificada para predecir la próxima pieza.",
    prompt: "El Transformer sustituye la recurrencia por atención y una red por posición. En este esquema de la figura 1, ¿qué flecha lleva la pista en español a la salida?",
    caption: "La autoatención consulta la misma secuencia. La atención cruzada consulta la otra. ¿Qué pasaría si la salida ya pudiera ver «order»?",
    sources: [transformer],
  },
  {
    type: "table",
    kicker: "Figura 1 · El Transformer de traducción",
    title: "Tres consultas conectan las dos secuencias",
    headers: ["Consulta", "En qué busca", "Ejemplo"],
    rows: [
      ["Codificador · autoatención", "Toda la entrada disponible", "«orden» ↔ «aprobada»"],
      ["Decodificador · causal", "Solo el prefijo de salida, incluida la posición actual", "inicio → «approved» → ¿?"],
      ["Decodificador · cruzada", "Estados de la entrada codificada", "«approved» vuelve a «orden»"],
    ],
    caption: "Al entrenar conocemos los prefijos y calculamos las filas en paralelo por capa. Al generar, ¿por qué hay que esperar al token anterior?",
    sources: [transformer],
  },
  {
    type: "prose",
    kicker: "2018 · GPT, anuncio del 11 de junio · BERT, prepublicación del 11 de octubre",
    title: "Completar un hueco permite ver otra información",
    paragraphs: [
      "GPT reutiliza bloques de decodificador causal para predecir el token siguiente. En «La orden fue…» aún no dispone de la continuación. No usa la atención cruzada de traducción.",
      "BERT usa bloques de codificador bidireccional. En «La [hueco] fue aprobada» puede usar las pistas de ambos lados para recuperar el elemento oculto.",
    ],
    reveal: "Tapa y destapa «aprobada». ¿En cuál de las tareas se filtraría información futura? El artículo de BERT apareció en 2018 y se publicó en NAACL en 2019.",
    sources: [gpt, bert],
  },
  {
    type: "table",
    kicker: "17:50 · Antes del cálculo · Una cabeza de atención",
    title: "¿Qué busca una cabeza de atención?",
    headers: ["Papel", "Pregunta sobre la orden", "Representación aprendida"],
    rows: [
      ["Consulta · Q", "¿Qué necesito para continuar «monto aprobado»?", "Vector de búsqueda."],
      ["Clave · K", "¿Qué tan bien coincide cada pista con esa consulta?", "Vector para el cotejo."],
      ["Valor · V", "¿Qué información aporta la pista si la consulto?", "Vector para la mezcla."],
    ],
    caption: "Cada cabeza aprende una mezcla. La afinidad es un producto escalar, la suma de productos entre coordenadas. ¿Qué posiciones excluirías?",
    sources: [cabeza],
  },
  {
    type: "prose",
    kicker: "Del puntaje al peso",
    title: "Ser visible no garantiza recibir el mismo peso",
    paragraphs: [
      "Para que los puntajes produzcan pesos que sumen uno, softmax toma la exponencial de cada puntaje y divide por la suma de las exponenciales.",
      "Dos puntajes iguales dan mitades. Si los valores son 4 y 8, la mezcla vale 6. Si una columna está prohibida, sumar menos infinito a su puntaje le deja masa cero.",
    ],
    reveal: "Escalar el producto por la raíz de la dimensión de las claves modera su magnitud. Con una sola coordenada, ¿qué cambia al dividir por la raíz de uno?",
    sources: [cabeza],
  },
  {
    type: "equation",
    kicker: "Teoría",
    title: "La máscara se aplica antes de normalizar",
    latex: String.raw`\operatorname{softmax}_{\rm fila}\!\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    explanation: "Para n posiciones, Q y K tienen n filas de ancho dₖ. V tiene n filas de ancho dᵥ. Los puntajes y la máscara M son cuadrados de lado n. Cada fila de pesos mezcla los valores. ¿Por qué la salida tiene ancho dᵥ? Aún falta convertir la representación en puntajes del vocabulario.",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "Un ejemplo escalar · Consulta 1 · Dimensión 1",
    title: "¿Qué ocurriría si las tres pistas compitieran?",
    headers: ["Columna", "Clave", "Valor", "Acceso desde la fila 2"],
    rows: [
      ["1 · pasado", "0", "2", "Disponible"],
      ["2 · presente", "ln 3", "6", "Disponible"],
      ["3 · futuro", "9", "100", "Disponible"],
    ],
    animate: "fila-causal",
    caption: "El logaritmo natural ln deshace la exponencial. La clave 9 ofrece la mayor afinidad. Predice el efecto del valor 100 antes de imponer causalidad.",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "17:59 · Pausa de 18:00 a 18:15",
    title: "Deja la segunda fila lista para calcular",
    headers: ["Columna", "Clave", "Valor", "Acceso desde la fila 2"],
    rows: [
      ["1 · pasado", "0", "2", "Visible · suma 0"],
      ["2 · presente", "ln 3", "6", "Visible · suma 0"],
      ["3 · futuro", "9", "100", "Bloqueada · suma −∞"],
    ],
    animate: "fila-causal",
    caption: "Anota sin ayuda si cambiar 100 por 1.000 afectará la salida. Conserva esta fila durante la pausa. Al volver exponencia las afinidades permitidas y divide por su suma.",
    sources: [cabeza],
  },

  // 18:15–19:15 · La fila, el costo y la posición.
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — ¿Puede influir lo que no se ve?",
    prompt: "18:15 · Recupera tu predicción. Con consulta 1, claves 0, ln 3 y 9, combina 2, 6 y 100 en la segunda fila causal. Entrega los pesos y su suma antes de abrir Python.",
  },
  {
    type: "viz",
    kicker: "18:20 · En parejas · Visibilidad",
    title: "La fila determina qué columnas pueden participar",
    viz: "uai08-mask",
    fallback: "Dibuja tres columnas. Fila 1 → solo la primera. Fila 2 → primera y segunda. Fila 3 → las tres. Repite en la fila 2 sin máscara. Una posición permitida puede recibir muy poco peso.",
    caption: "Escoge una fila y compara las columnas habilitadas. En el ejemplo todas las consultas valen 1. ¿Qué se normaliza de nuevo cuando permites ver el futuro?",
    sources: [cabeza],
  },
  {
    type: "terminal",
    kicker: "Práctica",
    title: "Cambia una sola cosa en cada ejecución",
    lines: [
      "cd labs/08/u01",
      "python3 -i mecanismos.py",
      ">>> atencion()",
      ">>> atencion(valores=(2, 6, 1000))",
      ">>> atencion(causal=False)",
      ">>> exit()",
      "cd ../../..",
    ],
    caption: "Copia tus tres salidas y el código. La última llamada restaura 100. Explica qué prueba quitar la máscara que no prueba aumentar el valor futuro.",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "Orden · El mismo conjunto visible",
    title: "¿Qué cambia si intercambiamos dos pares?",
    headers: ["Prueba", "Deja fijo", "Modifica"],
    rows: [
      ["Sin posición", "Consulta 1, fila 2, mismos pares visibles", "Intercambia juntas las claves y sus valores."],
      ["Con posición", "El mismo intercambio de pares", "Añade ln 2 al puntaje de la columna 2 en ambas corridas."],
      ["Cambio de fila", "Sin señal posicional añadida", "Repite la permutación en la fila 1."],
    ],
    caption: "El sesgo es didáctico. Vaswani suma señales de posición a la entrada. La máscara ya distingue prefijos. ¿Qué pareja deja de estar visible en la última prueba?",
    sources: [posicion],
  },
  {
    type: "prose",
    kicker: "18:30 · ¿Qué demuestra el ejemplo?",
    title: "Una ruta corta puede exigir muchos cálculos",
    paragraphs: [
      "En una capa recurrente, una pista atraviesa pasos intermedios. En atención densa, dos posiciones permitidas pueden conectarse en un paso. Dibuja ambas rutas con 4 y 8 posiciones.",
      "La matriz completa pasa de 16 a 64 celdas. Si solo cuentas pares causales permitidos, pasa de 10 a 36. El trabajo por pares sigue creciendo cuadráticamente a ancho fijo.",
    ],
    reveal: "Google destaca el paralelismo. ¿Basta contar rutas para predecir latencia? ¿Bastan los pesos de una cabeza para atribuir una respuesta de un modelo completo? Propón un control.",
    sources: [posicion, blog],
  },
  {
    type: "prose",
    kicker: "18:35 · Volvemos al 31 de agosto de 2015 para cambiar la unidad de lectura",
    title: "¿Cómo escribirías una palabra fuera del vocabulario?",
    paragraphs: [
      "Defiende una entrada por palabra. Ahora aparece «autoatención» por primera vez. Una subpalabra es una pieza reutilizable que permite formar términos nuevos.",
      "Sennrich y colaboradores adaptaron en 2015 la codificación por pares, BPE, publicada en ACL 2016. Se cuenta cada par vecino, se fusiona el más frecuente y se repite.",
    ],
    reveal: "En la práctica partimos de bytes. Un byte es una unidad de almacenamiento y una letra con tilde puede necesitar más de uno. ¿Qué pierde la regla «un token, un dígito»?",
    sources: [bpe, tokens],
  },
  {
    type: "table",
    kicker: "A · Dos representaciones locales de $180.000",
    title: "Los mismos dígitos admiten varias segmentaciones",
    headers: ["Tokenizador", "IDs en orden", "Piezas"],
    rows: [
      ["Bytes · v1", "36, 49, 56, 48, 46, 48, 48, 48", "$  1  8  0  .  0  0  0"],
      ["BPE de aula · v1", "36, 275, 46, 263", "$  |  180  |  .  |  000"],
    ],
    caption: "Después de 64 fusiones, «180» tiene un ID. Reconstruye el monto. ¿Puede el programa contar solo piezas numéricas y obtener siempre el número correcto de dígitos?",
    sources: [tokens],
  },
  {
    type: "terminal",
    kicker: "A · 15 minutos en pareja, incluida la explicación",
    title: "Calcula el precio de procesar mil órdenes",
    lines: ["python3 labs/08/u01/laboratorio.py a"],
    caption: "Compara folio, fecha, montos, frase en español y término técnico. Usa 2 CLP por mil tokens de entrada, tarifa ficticia. Para el costo cuenta solo el texto de OC-2041. Entrega IDs, reconstrucción, error al contar y un empate. ¿Qué faltaría para comparar idiomas?",
    sources: [tokens],
  },
  {
    type: "prose",
    kicker: "18:50 · Ventana y caché",
    title: "Guardar claves y valores evita recalcular el pasado",
    paragraphs: [
      "La ventana de contexto es el límite de tokens disponibles. Si parte de la orden queda fuera, una consulta causal no puede volver a esa parte mediante atención directa.",
      "Durante la generación, la caché KV guarda claves y valores previos de cada capa. Al añadir un token, se calculan los nuevos y su consulta compara con las claves disponibles. El almacenamiento crece con la longitud.",
    ],
    reveal: "Con 100 posiciones previas y una nueva, ¿cuántas claves puede comparar la nueva consulta? Reutilizar valores no asegura encontrar la pista ni recordarla en otra sesión.",
    sources: [cache, posicion],
  },
  {
    type: "viz",
    kicker: "B · Control de posición · P01 ampliado",
    title: "¿Basta con que el documento quepa?",
    viz: "uai08-position",
    fallback: "Secuencia fija de distractores: folio, fecha, borrador, copia. Inserta «Total aprobado $10.540.» en el lugar 1, 3 o 5. Tapa los tres bloques interiores y vuelve a leer. Después destápalos todos.",
    caption: "Mueve una pista entre cinco bloques. Prueba un lector que consulta los extremos y otro que lee todo. Mantén fija la pregunta. ¿Qué depende de la regla que tú elegiste?",
  },
  {
    type: "terminal",
    kicker: "B · 25 minutos en pareja, incluida la discusión",
    title: "Contar posiciones no basta para controlar el texto",
    lines: ["python3 labs/08/u01/laboratorio.py b"],
    caption: "El multiconjunto registra cada ID y cuántas veces aparece. El programa compara sus frecuencias en las tres entradas completas. Adjunta monto, cita y acierto por posición. ¿Por qué igual longitud permitiría cambiar un distractor?",
  },
  {
    type: "prose",
    kicker: "6 de julio de 2023 · Prepublicación · TACL 2024",
    title: "El efecto de posición se comprueba en cada tarea",
    paragraphs: [
      "Liu y colaboradores movieron información relevante en contextos largos. En varias condiciones el acierto fue mayor en los extremos que en el centro. La figura 1 compara modelos y posiciones.",
      "Nuestra regla de extremos provoca una caída por construcción. Un lector completo puede empatar. Una tercera explicación sería que el motor recortó la entrada.",
    ],
    reveal: "Para un modelo real, conserva la plantilla, verifica los IDs del propio motor, repite y reporta aciertos sobre intentos. ¿Qué evidencia te haría cambiar el diseño de la entrada?",
    sources: [liu],
  },

  // 19:15–20:15 · Decodificar durante 40 min y comenzar escalamiento.
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — ¿Qué dejarías al azar?",
    prompt: "19:15 · Para copiar un monto, elige individualmente entre tomar siempre la opción más probable y sortear entre varias. ¿Mantendrías esa decisión al redactar tres títulos distintos?",
  },
  {
    type: "prose",
    kicker: "Del vector al vocabulario",
    title: "La opción más probable puede estar equivocada",
    paragraphs: [
      "La última representación se proyecta al vocabulario. Cada logit es un puntaje antes de softmax. La decodificación es la regla que elige qué token agregar.",
      "La elección voraz toma el máximo local. Si «225» tiene mayor puntaje que «180», repetirá el comienzo del subtotal aunque la fuente diga otra cosa.",
    ],
    reveal: "¿Cuándo querrías conservar la opción menos probable? En un sorteo, ¿cómo evitarías que una larga lista de alternativas improbables domine los resultados?",
    sources: [generacion, nucleo],
  },
  {
    type: "equation",
    kicker: "Temperatura · Cuatro opciones de aula",
    title: "La temperatura cambia la concentración",
    latex: String.raw`P_T(i)=\frac{\exp(z_i/T)}{\sum_{j=1}^{4}\exp(z_j/T)},\quad T>0`,
    explanation: "Los puntajes z son los logaritmos naturales de 0,60, 0,25, 0,10 y 0,05. A temperatura 1 recuperas esas probabilidades. Al dividir por 2 se reducen las diferencias de puntaje. ¿Cambia el orden del máximo? La elección voraz se calcula aparte.",
    sources: [generacion, nucleo],
  },
  {
    type: "prose",
    kicker: "22 de abril de 2019 · Prepublicación · ICLR 2020",
    title: "El núcleo crece cuando la masa se dispersa",
    paragraphs: [
      "Holtzman y colaboradores estudiaron repeticiones y degradación al generar texto abierto. El muestreo por núcleo, o top-p, ajusta la cantidad de opciones a la distribución de cada paso.",
      "Primero aplica temperatura. Ordena de mayor a menor y conserva el prefijo mínimo que acumule al menos p. Divide las probabilidades elegidas por su suma y sortea solo entre ellas.",
    ],
    reveal: "Con 0,50, 0,30 y 0,20 y un umbral de 0,80, ¿hay que incluir la tercera? Registra tu predicción para los tres casos de cuatro opciones antes de avanzar.",
    sources: [nucleo],
  },
  {
    type: "viz",
    kicker: "19:25 · C · Cambia un control por vez",
    title: "¿Qué opción hace cruzar el umbral?",
    viz: "uai08-nucleus",
    fallback: "Ordena A, B, C y D con masas 0,60, 0,25, 0,10 y 0,05. Prueba T=1 con p=0,80. Luego divide los logits por 2 con p fijo. Restituye T=1 y eleva p a 0,90. Suma de izquierda a derecha y marca el primer cruce.",
    caption: "Las barras muestran probabilidades después de aplicar T. Compara cada variante con la primera. ¿Qué masa retiras y cuánto debe sumar la distribución que queda?",
    sources: [nucleo],
  },
  {
    type: "terminal",
    kicker: "C · Comparación en parejas",
    title: "Una semilla fija permite revisar el sorteo",
    lines: ["python3 labs/08/u01/laboratorio.py c"],
    caption: "Guarda las masas acumuladas, la distribución final y los sorteos con semillas 0, 1 y 2. El simulador elige respuestas enteras para aislar el muestreo. Un modelo real decide por token. ¿Qué repites al fijar la semilla y qué podría variar al cambiar el motor?",
    sources: [generacion],
  },
  {
    type: "table",
    kicker: "19:45 · C · Tres controles distintos",
    title: "Una cifra puede pasar el control de formato",
    headers: ["Control", "Pregunta", "Ejemplo ante P01"],
    rows: [
      ["Sintaxis JSON", "¿Puede leerse como dato?", "Un objeto usa claves entre comillas y valores válidos."],
      ["Esquema", "¿Son los campos y tipos pedidos?", "Se exigen folio, fecha y monto como texto o null."],
      ["Fidelidad", "¿La fuente autoriza ese valor?", "Borrador $10.450. Total aprobado $10.540."],
    ],
    caption: "JSON es un formato de datos. Forzar el esquema descarta continuaciones incompatibles. ¿Admite los dos montos como texto?",
    sources: [json, formato],
  },
  {
    type: "prose",
    kicker: "C · Auditoría en parejas",
    title: "¿Autorizarías el pago con esta salida?",
    paragraphs: [
      "P01. «Folio F-018. Fecha 07/06/2027. Borrador $10.450. Total aprobado $10.540.»",
      'Salida simulada · {"folio":"F-018", "fecha":"07/06/2027", "monto":"$10.450"}',
      "Valida sintaxis, esquema, cada valor y su cita. Si no hay monto aprobado, devuelve null y pide revisión. ¿Qué error sobreviviría a una decodificación perfectamente repetible?",
    ],
    sources: [json],
  },
  {
    type: "prose",
    kicker: "19:55 · Una pregunta de entrenamiento",
    title: "¿Más parámetros habrían evitado el error?",
    paragraphs: [
      "Un parámetro es un número aprendido. Un ejemplo de entrenamiento aporta tokens. Con cómputo limitado, dedicar más operaciones a cada token reduce cuántos tokens puedes procesar.",
      "La pérdida por token mide la sorpresa ante la pieza observada. Se calcula con el negativo del logaritmo de su probabilidad. Con logaritmo natural la unidad es el nat. Una pieza con probabilidad 0,8 sorprende menos que una con 0,2.",
    ],
    reveal: "Compara la media en el mismo conjunto de validación con el mismo tokenizador. ¿Una menor pérdida media garantiza que el modelo distinga un borrador de una aprobación?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "equation",
    kicker: "Presupuesto de entrenamiento · Modelo denso",
    title: "Dos planes pueden costar casi lo mismo",
    latex: String.raw`C\approx 6ND`,
    explanation: "N cuenta los parámetros sin la tabla de entrada y D los tokens de entrenamiento. Se estiman seis operaciones de punto flotante (FLOP) por parámetro y token para avance y retropropagación. A combina 1.000 millones de parámetros y 20.000 millones de tokens. B combina 2.000 y 10.000 millones, respectivamente. Calcula ambos presupuestos. ¿Implican igual pérdida?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "table",
    kicker: "23 de enero de 2020 y 29 de marzo de 2022 · Prepublicaciones",
    title: "¿En qué invertirías cuatro veces más cómputo?",
    headers: ["Estudio", "Cómo estima la asignación", "Exponentes para N y D"],
    rows: [
      ["Kaplan et al.", "Ajustan tendencias de aprendizaje y estudian detener antes de converger.", "0,73 y 0,27"],
      ["Hoffmann et al.", "Comparan tamaños a igual cómputo y ajustan la duración del entrenamiento.", "0,49 y 0,51 con curvas IsoFLOP"],
    ],
    caption: "Eleva cuatro a cada exponente para estimar los dos multiplicadores. Son tendencias ajustadas, no porcentajes del dinero. ¿Por qué cambiar la duración del entrenamiento podría cambiar la recomendación?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "viz",
    kicker: "Hasta las 20:15 · Curva reconstruida con el ajuste de 2022",
    title: "El reparto cambia la pérdida estimada",
    viz: "uai08-loss",
    fallback: "Eje horizontal N en miles de millones de parámetros, de 0,5 a 4. Eje vertical en nats por token. A cómputo fijo, para N de 0,5, 0,75, 1, 2 y 4 se estiman 2,580, 2,575, 2,580, 2,621 y 2,701. Valores calculados con la ec. 10.",
    caption: "Lee ambos planes en la curva. El ajuste usa coeficientes redondeados. Conserva presupuestos e hipótesis durante la pausa de 20:15 a 20:30. ¿Qué medirías antes de decidir?",
    sources: [ajuste, deepmind],
  },

  // 20:30–21:30 · Resolver la decisión y reunir evidencia.
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — ¿Qué evidencia cambiaría tu decisión?",
    prompt: "20:30 · Recupera los dos presupuestos. Elige individualmente un plan para medir primero. Si te falta un dato, di exactamente cuál y cómo lo obtendrías.",
  },
  {
    type: "terminal",
    kicker: "20:30–20:45 · Escalamiento en equipo",
    title: "Contrasta tu elección con el ajuste publicado",
    lines: ["python3 labs/08/u01/laboratorio.py escala"],
    caption: "Compara los FLOP, la pérdida estimada y los multiplicadores para cuatro veces el cómputo. La curva aproxima las condiciones del estudio. Pide pérdidas medidas en el mismo conjunto antes de extrapolar a otra familia de modelos.",
    sources: [ajuste, chinchilla],
  },
  {
    type: "prose",
    kicker: "Decisión · Entrenar una vez y responder muchas veces",
    title: "Una orden pone a prueba otra parte del costo",
    paragraphs: [
      "Entrenar modifica parámetros. Servir un modelo significa usar esos parámetros para responder solicitudes. El costo por orden depende también de la longitud, el equipo y el volumen de solicitudes.",
      "Supón que dos candidatos superan el mínimo de fidelidad exigido. El pequeño usa menos memoria y responde dentro del plazo. ¿Cuál elegirías si se procesan miles de órdenes diarias?",
    ],
    reveal: "Busca un contraejemplo. Si el pequeño obliga a revisar manualmente más documentos, ¿qué costo deberías agregar? Lleva esa pregunta a las unidades 4 y 5.",
    sources: [chinchilla, cache],
  },
  {
    type: "table",
    kicker: "20:45 · Laboratorio integrador · 20 minutos en equipo",
    title: "Vuelve a la orden con tu predicción inicial",
    headers: ["Decisión", "Qué recuperar", "Qué entregar"],
    rows: [
      ["A · Segmentación", "Folio, monto y unidades de cobro", "Costo de entrada y un error de conteo."],
      ["B · Posición", "Misma pista y mismas frecuencias de IDs", "Acierto y respaldo en las tres posiciones."],
      ["C · Decodificación", "La referencia y dos variantes", "Una configuración defendida con sus límites."],
    ],
    caption: "Compara $180.000, $225.000 y $267.750 en OC-2041. ¿Coincide la continuación que anticipaste con la cifra que autorizarías? Cita el documento.",
  },
  {
    type: "terminal",
    kicker: "Entregable",
    title: "La primera tabla del proyecto empieza hoy",
    lines: [
      "python3 labs/08/u01/laboratorio.py pilotos --temperatura 1 --top-p 0.8",
      "python3 labs/08/u01/laboratorio.py pilotos --voraz",
    ],
    caption: "Elige una configuración y conserva linea-base.csv y registro.json. Son tres repeticiones por piloto. Anota versión, parámetros, salida, validez, aciertos por campo y citas. Los pilotos sirven para practicar. Reserva otros documentos para evaluar.",
  },
  {
    type: "prose",
    kicker: "21:05 · Revisión cruzada · 15 minutos",
    title: "Busca un error que sobreviva al cambio de temperatura",
    paragraphs: [
      "El simulador propone A, la primera cifra monetaria, B, la asociada a la aprobación, C, abstenerse, o D, una respuesta en prosa. Puede acertar por casualidad cuando una orden contiene una sola cifra.",
      "Intercambia tablas. Distingue un fallo por escoger el borrador de un fallo por muestreo. Añade la opción --regla etiqueta para exigir que A verifique la etiqueta. Conserva casos, parámetros y semillas.",
    ],
    reveal: "Compara la misma repetición antes y después. ¿Qué hipótesis pierde fuerza? Explica por qué una mejora en este simulador no demuestra que un modelo entrenado use esa regla.",
  },
  {
    type: "prose",
    kicker: "21:20 · Salida individual · 10 minutos",
    title: "Una orden nueva exige una decisión propia",
    paragraphs: [
      "Usa la tarjeta del docente o el caso de la guía autónoma. Sin asistente, escribe un JSON con folio, fecha y monto aprobado. Justifica cada valor o su ausencia con el texto.",
      "Explica por qué un generador podría proponer una cifra plausible. Elige una regla de decodificación y di qué verificarías antes de que alguien use la respuesta.",
    ],
    reveal: "Se revisan tres razones por separado. Si falta evidencia, mecanismo o decisión, ensaya otra vez con una tarjeta distinta. Cierra con una conclusión, un límite y la prueba siguiente.",
  },
  {
    type: "prose",
    kicker: "21:30 · Puente a la clase 2",
    title: "¿Cuánto pasado necesitamos para predecir el futuro?",
    paragraphs: [
      "Para clasificar una letra pudimos contar vecinos. Para elegir la terminación sirvió recuperar el sujeto. Para usar una cifra todavía hay que verificar qué autorizó el documento.",
      "Marca en tu registro qué calculaste, qué simulaste y qué mediste en un modelo, si lo usaste. ¿Qué observación te obligaría a cambiar de explicación?",
    ],
    reveal: "Si un modelo puede producir una cifra convincente, ¿cómo aprende a seguir una instrucción de abstenerse?",
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    resources: true,
    title: "Material de referencia",
    items: [
      "Lectura central · Attention Is All You Need. Redibuja la figura 1, rehace la ecuación 1 y contrasta el orden y el costo en §3.5 y tabla 1.",
      "Libro · Jurafsky y Martin, capítulos 2 y 7. Revisa subpalabras, atención, caché y muestreo.",
      "Curso y práctica · Stanford CS336, clases 1 y 11. Adapta la prueba de reconstrucción de la tarea 1 a otro folio. Su software tiene licencia MIT.",
      "Extensión · Contrasta la ruta corta que describe Google con el número de pares cuando duplicas la longitud.",
    ],
    sources: [transformer, tokens, generacion, curso, practica, blog],
  },
];
