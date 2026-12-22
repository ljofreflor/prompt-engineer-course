import type { Slide as BaseSlide, SlideSource } from "../../../lib/slides";

const source = (key: string, label: string, locator: string, url: string): SlideSource =>
  ({ key, label, locator, url });
const markov = source("markov1913onegin", "Márkov (1913)", "trad. de 2006, pp. 591, 594 y 596", "https://doi.org/10.1017/S0269889706001074");
const recuento = { ...markov, locator: "traducción de 2006, pp. 594 y 596 · PDF", url: "https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf#page=6" };
const tablaMarkov = { ...markov, locator: "pp. 592–593 · tabla 1", url: recuento.url.replace("#page=6", "#page=3") };
const triples = { ...markov, locator: "p. 597 · VVV y CCC", url: recuento.url.replace("#page=6", "#page=7") };
const conteos = source("kneser1995improved", "Kneser y Ney (1995)", "respaldo", "https://doi.org/10.1109/ICASSP.1995.479394");
const word2vec = source("mikolov2013efficient", "Mikolov et al. (2013)", "fig. 1 · word2vec", "https://arxiv.org/abs/1301.3781");
const glove = source("pennington2014glove", "Pennington et al. (2014)", "§3 · GloVe", "https://aclanthology.org/D14-1162/");
const tiktoken = source("openaitiktoken", "OpenAI · tiktoken", "o200k_base · 0.14.0", "https://github.com/openai/tiktoken");
const regularizar = source("kudo2018subword", "Kudo (2018)", "§3", "https://aclanthology.org/P18-1007/");
const dropout = source("provilkov2020dropout", "Provilkov et al. (2020)", "BPE-Dropout", "https://aclanthology.org/2020.acl-main.170/");
const consistencia = source("wang2021multi", "Wang et al. (2021)", "consistencia entre vistas", "https://aclanthology.org/2021.naacl-main.40/");
const composicion = source("chai2024falling", "Chai et al. (2024)", "fig. 1", "https://aclanthology.org/2024.findings-emnlp.86/");
const geometria = source("peng2025compositionality", "Peng et al. (2025)", "fig. 1 y §3", "https://aclanthology.org/2025.emnlp-main.1146/");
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
const preNorm = source("xiong2020layer", "Xiong et al. (2020)", "fig. 1 · pre y post", "https://proceedings.mlr.press/v119/xiong20b.html");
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
    prompt: "Traduce «orden aprobada» en seis pasos. Luego localiza las tres consultas en la figura 1. Calcula una fila con la ecuación 1 y usa la tabla 1 para discutir su costo.",
    links: [transformer, preNorm, cabeza, posicion],
  },
  {
    title: "De la letra al estado",
    prompt: "Con las páginas 594 y 596, compara la frecuencia de vocales en el texto y después de otra vocal. ¿Qué problema distinto plantea Shannon a sus lectores?",
    links: [markov, tablaMarkov, recuento, triples, shannon, lectores, conteos, elman, lstm, historiaLSTM],
  },
  {
    title: "De una pieza a un vector",
    prompt: "Compara «casa» y « casa». ¿Qué controla el tokenizador y qué aprende el modelo? Dibuja los objetivos de CBOW y skip-gram.",
    links: [bengio, word2vec, glove, bpe, tiktoken],
  },
  {
    title: "¿Qué se conserva cuando cambia la segmentación?",
    prompt: "Compara «c | asa» y «ca | sa». Distingue reconstrucción del texto, parecido de vectores y estabilidad de la predicción. ¿Cuál de las tres mide cada trabajo?",
    links: [regularizar, dropout, consistencia, composicion, geometria],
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

// El índice de la unidad, la cronología y el guion enlazan por tema, aunque cambie el número.
export type HitoU01 =
  | "inicio"
  | "curso"
  | "tabla"
  | "casa"
  | "invarianza"
  | "embedding"
  | "aprender"
  | "word2vec"
  | "pares"
  | "genero"
  | "ventana"
  | "orden"
  | "prefijo"
  | "estado"
  | "memoria"
  | "lstm"
  | "cho"
  | "bahdanau"
  | "arquitectura"
  | "transformer"
  | "gpt"
  | "consulta"
  | "atencion"
  | "bloque2"
  | "mascara"
  | "costo"
  | "segmentacion"
  | "fusiones"
  | "pruebaA"
  | "copia"
  | "estudio"
  | "posicion"
  | "control"
  | "pruebaB"
  | "bloque3"
  | "salida"
  | "muestreo"
  | "semillas"
  | "pruebaC"
  | "auditoria"
  | "escala"
  | "perdida"
  | "curva"
  | "bloque4"
  | "chinchilla"
  | "economia"
  | "revision"
  | "laboratorio"
  | "pilotos"
  | "registro"
  | "contraste"
  | "transferencia"
  | "criterio"
  | "referencias";

type Slide = BaseSlide & { hito?: HitoU01 };

// La misma secuencia sirve para proyección y lectura continua. Las soluciones se corrigen aparte.
export const slides: Slide[] = [
  // 17:00–18:00 · De una letra a una fila de atención.
  {
    type: "title",
    hito: "inicio",
    kicker: "Curso 08 · Clase 1 · Bloque 1 de 4 · 17:00–18:00",
    title: "¿Cuánto pasado necesitamos para predecir el futuro?",
    subtitle: "En una página de Eugenio Oneguin hay seis letras que nos servirán de laboratorio. А e И son vocales. Clasifica las letras de ПРАВИЛ como vocales o consonantes. Tras una consonante, ¿esperas una vocal u otra consonante?",
    illustration: {
      src: "images/08/u01/00-markov-oneguin.png",
      reveal: "C C V C V C · ¿Cuántas consonantes tienen una letra después?",
      alt: "El aprendiz azul ordena las seis letras П, Р, А, В, И, Л frente al libro de Pushkin.",
    },
    sources: [markov],
  },
  {
    type: "table",
    hito: "curso",
    kicker: "Curso 08 · Siete unidades · ¿Confiarías un pago a un modelo de lenguaje?",
    title: "De una predicción a una decisión con evidencia",
    headers: ["Unidades", "Pregunta del equipo", "Producto"],
    rows: [
      ["1 y 2", "¿Cómo genera y cómo aprende a seguir instrucciones?", "Extraer folio, fecha y monto. Registrar errores."],
      ["3 y 4", "¿Adaptar el modelo? ¿Abierto o cerrado?", "Comparar alternativas y justificar la elección."],
      ["5, 6 y 7", "¿Cuánto tarda y cuesta? ¿Falla con un escaneo?", "Medir, evaluar riesgos y defender el proyecto."],
    ],
    caption: "Usaremos Python y probabilidad en parejas. Talleres 30 %, escrita individual 25 %, proyecto 40 % y participación 5 %. Empecemos con una sola apuesta. Tras C, ¿cuándo elegirías V?",
  },
  {
    type: "prose",
    kicker: "23 de enero de 1913 · San Petersburgo · Andréi Márkov",
    title: "¿Sirve conocer la letra anterior?",
    examples: [
      { label: "Seis letras", focus: "П Р А В И Л", after: "   →   C C V C V C" },
      { label: "Cinco pares", focus: "ПР", after: "   ·   РА   ·   АВ   ·   ВИ   ·   ИЛ" },
    ],
    paragraphs: [
      "Márkov estudió 20.000 letras del primer capítulo y las primeras dieciséis estrofas del segundo. ¿Cambia la frecuencia de una vocal según la clase de la letra anterior?",
      "En nuestra muestra hay cuatro consonantes. ¿En cuántas puedes observar lo que viene después?",
    ],
    reveal: "Solo en tres. La Л final no abre un par dentro de esta muestra. Señala los pares en que una consonante va seguida de una vocal.",
    sources: [markov],
  },
  {
    type: "viz",
    hito: "pares",
    kicker: "Experimento · Seis letras del texto de Pushkin",
    title: "¿Qué cambia si reordenamos las letras?",
    viz: "uai08-pairs",
    fallback: "ПРАВИЛ da CC, CV, VC, CV y VC. Hay dos CV de tres pares que empiezan con C y cero VV de dos que empiezan con V. Repite con АИПРВЛ y con ПРАВИЛА.",
    caption: "Cuenta por separado los pares que empiezan en C y los que empiezan en V. En cada grupo, ¿cuántos terminan en vocal? Reordena sin cambiar las letras. Luego añade А. ¿Por qué ahora cuenta la Л?",
    sources: [markov],
  },
  {
    type: "viz",
    hito: "tabla",
    kicker: "1913 · Primera de las 40 tablas de Eugenio Oneguin · Página 593",
    title: "¿Qué cuenta el 6 de la esquina?",
    viz: "uai08-conteo",
    fallback: "Por cada 100 letras, Márkov forma un cuadrado de 10 × 10. Cuenta vocales en las columnas 1 y 6, luego 2 y 7, y así sucesivamente. El primer grupo tiene 6. Al sumar los cinco obtiene 42. Las cinco centenas tienen 42, 46, 40, 44 y 43. El 15 impreso equivale a 215 menos 200.",
    caption: "Los puntos indican posiciones. Para saber cuántas vocales siguieron a otra vocal necesitamos volver al texto y contar pares consecutivos.",
    sources: [tablaMarkov],
  },
  {
    type: "table",
    kicker: "1913 · De las frecuencias de la página 594 a los tríos de la página 597",
    title: "¿Cuánto cambia la apuesta al mirar atrás?",
    headers: ["Historia conocida", "Recuento de Márkov", "Frecuencia estimada de vocal"],
    rows: [
      ["Ninguna", "8.638 vocales entre 20.000 letras", "43,19 %"],
      ["Una clase", "7.534 CV y 1.104 VV", "Tras C ≈ 66,3 %. Tras V ≈ 12,8 %."],
      ["Dos clases", "115 VVV y 505 CCC", "Tras VV ≈ 10,4 %. Tras CC ≈ 86,8 %."],
    ],
    caption: "Para VV divide 115 por 1.104. Para CC, resta de 1 la fracción 505/3.827. Márkov estudió dependencias entre clases. ¿Podrías distinguir las vocales A y O con esa clasificación?",
    sources: [recuento, triples],
  },
  {
    type: "image",
    hito: "genero",
    kicker: "17:07 · Pollito en pana · Ejemplo de aula",
    title: "¿Qué vocal sigue a «ad»?",
    src: "images/08/u01/01-ventana-trigrama.png",
    alt: "«La orden fue aprobad_» y «El pago fue aprobad_». El marco rojo encierra la a y la d. El pollito duda entre las fichas a y o para completar la tercera casilla.",
    prompt: "Un trigrama reúne tres letras seguidas. El pollito ve dos y predice la tercera.\n\nCompleta las frases. ¿Qué pista usaste?",
    caption: "Tú lees «orden» y «pago» y eliges entre «ada» y «ado». El pollito solo ve «ad» en ambos casos. Le falta la pista que cambia la respuesta.",
    sources: [shannon],
  },
  {
    type: "table",
    kicker: "1948 y 1951 · Dos experimentos de Shannon",
    title: "¿Quién dijo que había que predecir letras?",
    headers: ["Experimento", "Qué se hace", "Qué se aprende"],
    rows: [
      ["Julio de 1948", "Shannon genera muestras con letras y luego con palabras.", "Con más contexto, las muestras imitan secuencias más largas."],
      ["Enero de 1951", "Una persona adivina la letra siguiente.", "Los intentos revelan cuánto puede anticipar el lector."],
    ],
    caption: "Un carácter es un signo como «a». Un token es la unidad que el modelo trata como una pieza. Puede ser una letra, una palabra o parte de ella. En 1948 ya coexistían varias elecciones. Probemos primero con letras.",
    sources: [shannon, lectores],
  },
  {
    type: "viz",
    hito: "ventana",
    kicker: "Experimento · Modelo de lenguaje",
    title: "¿Cuántas letras necesitas para elegir A u O?",
    viz: "uai08-window",
    fallback: "Dos letras → «ad» en ambos casos. Siete → «aprobad» en ambos. Entrada completa → «La orden fue aprobad» y «El pago fue aprobad». Compara las dos continuaciones sin tapar el sujeto.",
    caption: "Un modelo de lenguaje asigna probabilidades a las continuaciones. Un trigrama de letras usa las dos anteriores para predecir la tercera. La concordancia depende de un sustantivo anterior. Para completar «Monto aprobado: $___», ¿qué línea anterior necesitarías leer?",
    sources: [shannon, lectores],
  },
  {
    type: "prose",
    hito: "orden",
    kicker: "17:12 · Andes Insumos · Orden de compra OC-2041 · Caso sintético",
    title: "Finanzas va a pagar $225.000. ¿Firmarías?",
    examples: [
      { label: "Línea 1", before: "Resmas carta, ", focus: "$180.000", after: " · Autorizada" },
      { label: "Línea 2", before: "Tóner, ", focus: "$45.000", after: " · Sin autorización" },
      { label: "Resumen", before: "Subtotal ", focus: "$225.000", after: "   ·   IVA $42.750   ·   Total $267.750" },
    ],
    paragraphs: [
      "Escribe qué monto aprobarías y subraya el pasaje que lo respalda. Tapa esa respuesta.",
      "Ahora imagina que un modelo completa la última línea «Monto aprobado: $___». ¿Qué podría escribir? Conserva tus dos respuestas hasta el cierre.",
    ],
  },
  {
    type: "table",
    kicker: "OC-2041 · Contraste con la última línea del original",
    title: "El subtotal incluye una compra sin autorización",
    headers: ["Importe", "Cómo se obtuvo", "Qué permite afirmar"],
    rows: [
      ["$180.000", "Solo las resmas.", "Es el monto aprobado."],
      ["$225.000", "Resmas más $45.000 de tóner.", "Es el subtotal impreso."],
      ["$267.750", "Subtotal más $42.750 de IVA.", "Es el total con impuesto."],
    ],
    caption: "El documento termina con «Monto aprobado: $180.000». Si un modelo devuelve $225.000 ha copiado una cifra real en el campo equivocado. ¿En qué paso de la escritura se separan las dos respuestas?",
  },
  {
    type: "prose",
    kicker: "Definición · La unidad de predicción",
    title: "¿El modelo elige una cifra entera o una parte?",
    examples: [
      { label: "Lectura A", focus: "$", after: "  |  1  |  8  |  0  |  .  |  0  |  0  |  0" },
      { label: "Lectura B", focus: "$", after: "  |  180  |  .  |  000" },
    ],
    paragraphs: [
      "Un token es una pieza del vocabulario que el modelo puede elegir en un paso. El tokenizador divide el texto y asigna a cada pieza un número de identificación, su ID.",
      "Aquí dos tokenizadores del laboratorio representan el mismo monto. Si ya apareció «$», ¿cuál es la próxima pieza en cada caso?",
    ],
    reveal: "En A sigue «1». En B sigue «180». El prefijo es lo que ya está escrito, incluida la entrada del usuario.",
    sources: [tokens],
  },
  {
    type: "image",
    kicker: "De letras a palabras y subpalabras · Tres vocabularios posibles",
    title: "¿Cuántas piezas tiene «casa»?",
    src: "images/08/u01/07-cajas-casa.png",
    alt: "El pollito señala tres estantes. Arriba están c, a, s y a. En el centro c y asa. Abajo casa en una pieza.",
    prompt: "Lee cada fila de izquierda a derecha. ¿Cuál requiere menos pasos? ¿Qué harías si llega «casita» y falta esa palabra?",
    caption: "Las tres filas reconstruyen «casa». Las piezas disponibles dependen del vocabulario. Probemos uno real.",
    sources: [bpe, tiktoken],
  },
  {
    type: "viz",
    hito: "casa",
    kicker: "o200k_base · Medición con tiktoken · La raya baja ▁ indica espacio",
    title: "La misma palabra puede ocupar uno o dos tokens",
    viz: "uai08-casa",
    fallback: "«casa» → c | asa → [66, 5643]. «Casa» → [72701]. «▁casa» → [10859]. «casas» → cas | as. En «La orden fue aprobada» el final es ▁aprob | ada. En «El pago fue aprobado» la última pieza es ▁aprobado.",
    caption: "Un ID es una etiqueta entera. La distancia entre dos IDs no mide parecido. Cambia el espacio, la mayúscula y el plural. ¿En qué pieza se decide el género en las dos frases?",
    sources: [tiktoken],
  },
  {
    type: "equation",
    hito: "invarianza",
    kicker: "Invarianza ante la segmentación · g concatena en orden · ε es el texto vacío",
    title: "¿Qué podemos garantizar al volver a unir?",
    latex: String.raw`g(\text{c},\text{asa})=g(\text{casa},\varepsilon)=g(\varepsilon,\text{casa})=\text{casa}`,
    explanation: "Unir antes de tokenizar da siempre [66, 5643] con esta codificación. Si tokenizas «ca» y «sa» por separado, obtienes [3743, 4578]. Ambas listas reconstruyen «casa». Un espacio sí cambia el texto. ¿Qué se conserva al separar un monto?",
    sources: [tiktoken, consistencia],
  },
  {
    type: "viz",
    hito: "prefijo",
    kicker: "OC-2041 · Sigue la primera diferencia",
    title: "Las dos respuestas empiezan por el mismo signo",
    viz: "uai08-prefix",
    fallback: "Con un ID por byte, lee $ | 1 | 8 | 0 | . | 0 | 0 | 0 y $ | 2 | 2 | 5 | . | 0 | 0 | 0. Con 64 fusiones, lee $ | 180 | . | 000 y $ | 225 | . | 000. Tapa todo salvo la primera pieza. Descubre una a la vez.",
    caption: "Cambia el vocabulario y avanza una pieza por vez. Un byte es una unidad de datos. El segundo vocabulario une pares frecuentes de piezas en 64 pasos. ¿Cuándo dejan de ser iguales los prefijos? ¿Qué leerá el paso siguiente?",
    sources: [tokens],
  },
  {
    type: "prose",
    kicker: "Control de aula · Dos historias construidas a partir de la orden",
    title: "El signo $ nos devuelve al problema de «ad»",
    examples: [
      { label: "Inicio A", before: "Se aprobaron ", focus: "$180.000" },
      { label: "Inicio B", before: "Se aprobaron ", focus: "$225.000" },
      { label: "Mismo final", before: "para las resmas y, tras revisar el tóner, el subtotal y el IVA, el monto aprobado ", focus: "fue $", after: "___" },
    ],
    paragraphs: ["En esta reconstrucción solo cambiamos el importe inicial. El trigrama usa los dos tokens anteriores, aquí el espacio y el signo $. ¿Podrá preferir una cifra distinta para cada historia?"],
    reveal: "Consulta la misma fila. Con 1.000 tokens hay un millón de pares posibles. Si un par nunca apareció, podemos recurrir a una historia más corta. La pista lejana sigue fuera.",
    sources: [shannon, conteos],
  },
  {
    type: "table",
    kicker: "Modelo de aula · Tres continuaciones observadas",
    title: "El trigrama repite la apuesta aunque cambie el aprobado",
    headers: ["Dos tokens previos", "Siguiente pieza", "Frecuencia observada"],
    rows: [
      ["«fue» y espacio", "«$»", "3 de 3"],
      ["Espacio y «$»", "«180»", "2 de 3"],
      ["Espacio y «$»", "«225»", "1 de 3"],
    ],
    caption: "El modelo usa esas frecuencias como probabilidades. En los dos inicios elige «$» con probabilidad 1. Después, «180» tiene probabilidad 2/3. ¿Cuánto vale la probabilidad conjunta de esos dos pasos?",
    sources: [shannon, tokens],
  },
  {
    type: "equation",
    kicker: "Teoría · Generación autorregresiva",
    title: "Cada elección cambia la pregunta siguiente",
    latex: String.raw`P(y_{1:m}\mid x)=\prod_{t=1}^{m}P(y_t\mid x,y_{<t})`,
    explanation: "En la generación autorregresiva cada pieza elegida vuelve al prefijo. Dada la entrada x, la probabilidad de generar las m piezas de y se obtiene multiplicando las de cada paso t, condicionado a lo anterior. Para «$» y «180» resulta 1 × 2/3 = 2/3. Si ya se escribió «$180», ¿qué ve el paso siguiente?",
    sources: [gpt, generacion],
  },
  {
    type: "prose",
    kicker: "Diagnóstico individual · Un token por dígito",
    title: "El modelo ya escribió «$2». ¿Está decidido el resto?",
    examples: [
      { label: "Prefijo", before: "Monto aprobado: ", focus: "$2", after: "___" },
    ],
    paragraphs: [
      "Elige una explicación. A · El resto debe ser «25.000». B · Todavía puede completar «$180.000» sin borrar nada. C · Quedan varias cifras posibles.",
      "Antes de votar, escribe dos continuaciones compatibles con el prefijo.",
    ],
    reveal: "C. «$225.000» y «$267.750» encajan. «$180.000» exige corregir o reiniciar el campo. Cada paso añade una pieza y conserva las anteriores.",
    sources: [generacion],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "¿Cómo explicaríamos que se copió el subtotal?",
    items: [
      "Seguir la generación paso a paso y comprobar si la pista llega a tiempo.",
      "Contar tokens y medir el costo de leer y copiar cifras en español.",
      "Mover la pista, medir el acierto y decidir dónde ponerla.",
      "Elegir cómo se genera la respuesta y comprobar si el error se repite.",
      "Decidir si valdría la pena entrenar o usar un modelo más grande.",
    ],
  },
  {
    type: "image",
    hito: "estado",
    kicker: "17:23 · De la ventana al estado",
    title: "¿Qué guardarías si solo pudieras leer una vez?",
    src: "images/08/u01/02-maleta-recurrencia.png",
    alt: "El aprendiz azul lleva una maleta que primero muestra una estrella y después otras figuras.",
    prompt: "El trigrama olvidó el inicio. Prueba otra regla. Lee «Se aprobaron $180.000… subtotal $225.000» y pasa una sola nota al siguiente lector. ¿Qué escribes?",
    caption: "En una red neuronal recurrente (RNN), esa nota es el estado, un vector de números. Cada paso combina la entrada nueva con el estado que recibió.",
    sources: [elman],
  },
  {
    type: "viz",
    hito: "memoria",
    kicker: "Marzo de 1990 · Elman · Memoria dinámica",
    title: "La misma lectura puede conservar o borrar la pista",
    viz: "uai08-state",
    fallback: "Tres pasos de aula, aprobación $180.000 → subtotal $225.000 → total $267.750. Una memoria copia la última cifra. Otra conserva la autorizada. Recorre ambas a mano sin saltarte pasos.",
    caption: "Sigue las tres cifras, primero guardando la más reciente y luego la autorizada. Estas reglas son nuestras. Una RNN aprende a actualizar su estado. En ambos casos, el tercer paso debe esperar al segundo.",
    sources: [elman],
  },
  {
    type: "prose",
    hito: "lstm",
    kicker: "Definición · Noviembre de 1997 · Hochreiter y Schmidhuber",
    title: "¿Cómo se protege una pista al llegar otra cifra?",
    paragraphs: [
      "Una LSTM (Long Short-Term Memory) es una red recurrente con una celda que puede conservar información durante muchos pasos.",
      "Una compuerta es un control aprendido. La de entrada regula cuánto se escribe. La de salida regula cuánto de la celda se muestra.",
      "Si ya guardaste «aprobado $180.000» y lees «subtotal $225.000», ¿qué compuerta limitarías para conservar el primer dato?",
    ],
    reveal: "Limitar la escritura protege la aprobación. Si luego pido el subtotal, ¿qué más tendría que guardar la celda?",
    sources: [lstm, historiaLSTM],
  },
  {
    type: "prose",
    kicker: "LSTM · Una celda con compuerta de olvido en una variante posterior",
    title: "Guardar, actualizar y mostrar son decisiones distintas",
    examples: [
      { label: "Mantener", before: "Estado anterior 6 · Conservar el 100 % y añadir 0 → ", focus: "6" },
      { label: "Actualizar", before: "Conservar la mitad de 6 y añadir 1 → ", focus: "4" },
    ],
    paragraphs: [
      "En una LSTM con compuerta de olvido, esta regula qué parte del estado permanece. La entrada regula el aporte nuevo. Aquí redondeamos las compuertas para hacer cuentas.",
      "Si la salida muestra poco de la celda, ¿se ha perdido necesariamente el dato?",
    ],
    reveal: "Puede seguir guardado. Conservar una pista y poder usarla al responder son problemas distintos. ¿Qué números recibe la red cuando lee «casa»?",
    sources: [historiaLSTM],
  },
  {
    type: "prose",
    hito: "embedding",
    kicker: "2003 · Bengio et al. · Representaciones distribuidas",
    title: "¿Qué hay en la fila 10859?",
    examples: [
      { label: "Tokenizador", before: "«▁casa» → ", focus: "10859" },
      { label: "Tabla de aula", before: "Fila 10859 → ", focus: "(0,2  ·  −0,7  ·  0,4)" },
    ],
    paragraphs: [
      "Un embedding de entrada es el vector que el modelo aprende para un token. El ID indica qué fila leer. Las coordenadas son parámetros del modelo. Aquí inventamos tres para poder verlos.",
      "Con 50.000 filas de 768 números, ¿cuántos parámetros habría en esa tabla?",
    ],
    reveal: "38.400.000. Es una tabla hipotética. Si intercambias dos IDs y todas sus filas correspondientes, el cálculo puede seguir siendo idéntico. ¿De dónde salen las coordenadas?",
    sources: [bengio, tiktoken],
  },
  {
    type: "viz",
    hito: "aprender",
    kicker: "Entrenamiento de aula · Tras «▁casa» observamos «azul»",
    title: "¿Cómo aprende una fila de la tabla?",
    viz: "uai08-aprender",
    fallback: "Solo dos salidas, azul y gris. La fila sirve directamente de puntajes. (0, 0) da un empate. Con tasa 1 y objetivo azul, el gradiente es (−0,5, 0,5). Al restarlo queda (0,5, −0,5) y P(azul) sube de 50 % a 73,1 %.",
    caption: "Las filas suelen comenzar con valores aleatorios. Aquí partimos en cero y usamos dos números como puntajes. Cada paso los ajusta para reducir el error de predicción.",
    sources: [bengio],
  },
  {
    type: "table",
    hito: "word2vec",
    kicker: "2013 · Word2vec y el contexto · Comparemos con GPT de 2018",
    title: "«Mi nueva casa tiene jardín»",
    headers: ["Tarea", "Qué recibe", "Qué aprende a predecir"],
    rows: [
      ["CBOW", "Mi, nueva, tiene, jardín", "El centro omitido, «casa»."],
      ["Skip-gram", "casa", "Cada vecino por separado, por ejemplo «jardín»."],
      ["GPT", "El prefijo «Mi nueva casa»", "La próxima pieza, que podría ser «▁tiene»."],
    ],
    caption: "Word2vec aprende vectores de palabras a partir de sus vecinos. GPT aprende su propia tabla de tokens junto con las capas que procesan el prefijo. ¿Qué comparten dos palabras rodeadas de los mismos vecinos?",
    sources: [word2vec, gpt],
  },
  {
    type: "image",
    kicker: "Una palabra y varios sentidos · Del vector de entrada a la representación contextual",
    title: "¿Dónde pondrías «banco»?",
    src: "images/08/u01/08-vecinos-palabras.png",
    alt: "El pollito agrupa casa con edificio, perro con gato y automóvil con camión. Son vecindades ilustrativas.",
    prompt: "«Fui al banco a depositar».\n«Fui al banco a sentarme».\n\n¿En qué momento se puede distinguir el sentido?",
    caption: "La misma pieza parte de la misma fila. Tras leer la frase completa, un codificador puede distinguir usos. Un modelo causal en «banco» aún no ve el verbo.",
    sources: [word2vec, bert, gpt],
  },
  {
    type: "image",
    hito: "cho",
    kicker: "17:34 · Cho y colaboradores · Prepublicación del 3 de junio de 2014",
    title: "Cho y sus colegas traducen con un resumen fijo",
    src: "images/08/u01/codificador-cho.svg",
    alt: "El codificador lee «orden», «aprobada» y fin. Su último estado c llega a cada paso del decodificador. El segundo paso usa también el estado previo y la salida «approved» para proponer «order».",
    prompt: "Traduce «orden aprobada» como «approved order». El codificador es una RNN que lee una pieza por vez. Al llegar al fin entrega su último estado c, un vector de tamaño fijo.",
    caption: "Otra RNN, el decodificador, recibe el mismo c en cada paso. Usa también su estado y la salida previa. Si al escribir «order» falta una pista, ¿puede releer el original?",
    sources: [cho],
  },
  {
    type: "table",
    kicker: "Cho et al. · 2014 · Codificador y decodificador recurrentes",
    title: "La segunda palabra recibe el mismo resumen",
    headers: ["Paso", "Qué información llega", "Qué se obtiene"],
    rows: [
      ["Leer", "«orden», luego «aprobada» y la señal de fin.", "El último estado del codificador es el resumen c."],
      ["Traducir 1", "Señal de inicio, estado del decodificador y c.", "Una distribución que puede elegir «approved»."],
      ["Traducir 2", "«approved», estado actualizado y el mismo c.", "Una distribución que puede elegir «order»."],
    ],
    caption: "Tapa el original. ¿Qué pasa si la nota guarda «aprobada» y pierde qué se aprobó? El decodificador de Cho solo recibe la fuente a través de c. Diseña una forma de volver a consultarla.",
    sources: [cho],
  },
  {
    type: "image",
    hito: "bahdanau",
    kicker: "1 de septiembre de 2014 · Prepublicación · ICLR 2015",
    title: "¿Y si la nota pudiera cambiar con cada palabra?",
    src: "images/08/u01/03-hilos-atencion.png",
    alt: "El aprendiz conecta una posición a varias pistas con hilos. Uno de ellos llega a la estrella lejana.",
    prompt: "Para «approved» interesa «aprobada». Para «order» interesa «orden». Si conservas un estado por palabra, ¿a cuál volverías en cada paso?",
    caption: "En Bahdanau, la atención asigna pesos a esos estados y los mezcla en un resumen nuevo por paso. Ahora cada palabra puede usar una pista distinta.",
    sources: [alineacion],
  },
  {
    type: "viz",
    kicker: "Bahdanau et al. · Atención en traducción · Ejemplo de aula",
    title: "Una palabra de salida, una mezcla diferente",
    viz: "uai08-align",
    fallback: "Para producir «approved», mezcla los estados de «orden» y «aprobada» con pesos 0,20 y 0,80. Para «order», prueba 0,90 y 0,10. Con el resumen fijo de Cho ambos pasos reciben el mismo c.",
    caption: "Compara una nota fija con dos consultas a los estados del codificador. Los pesos son ilustrativos y suman uno por salida. Aunque cambie la mezcla, ¿qué cálculo sigue esperando a la palabra anterior?",
    sources: [cho, alineacion],
  },
  {
    type: "table",
    kicker: "Junio a septiembre de 2014 · Comparación",
    title: "Consultar la entrada aún requiere leerla en serie",
    headers: ["En 2014", "Para traducir «orden aprobada»", "Qué sigue en serie"],
    rows: [
      ["Cho · 3 jun.", "«approved» y «order» reciben el mismo resumen.", "Cada lectura depende de la anterior."],
      ["Bahdanau · 1 sep.", "Cada palabra de salida usa su propia mezcla de estados.", "Las dos redes siguen siendo recurrentes."],
      ["Sutskever · 10 sep.", "Otra vía invierte la entrada para acortar algunas distancias.", "Se mantiene la cadena de pasos."],
    ],
    caption: "Las fechas corresponden a las prepublicaciones. Dibuja una red en que cada palabra pueda consultar las demás sin recorrer la cadena de estados. ¿Cómo distinguiría «orden aprobada» de «aprobada orden»?",
    sources: [cho, alineacion, inversion],
  },
  {
    type: "viz",
    hito: "transformer",
    kicker: "Vaswani et al. · 12 de junio de 2017 · Del español al inglés",
    title: "Attention Is All You Need",
    viz: "uai08-translate",
    fallback: "Entrada completa «orden aprobada». El codificador relaciona ambas piezas. El decodificador ve «inicio, approved», consulta la entrada codificada y puntúa posibles continuaciones. Al elegir «order» lo incorpora al prefijo y puede predecir el fin.",
    caption: "Una palabra por ficha en este ejemplo. Avanza del 1 al 6. ¿En qué paso se consulta el español? ¿Por qué «order» debe estar oculto justo antes de elegirlo?",
    sources: [transformer],
  },
  {
    type: "viz",
    hito: "arquitectura",
    kicker: "Lectura de abajo arriba · Una capa por lado · Variante pre-norm",
    title: "¿Cómo llega «orden» al decodificador?",
    viz: "uai08-arquitectura",
    fallback: "Suma posición a cada vector. Izquierda, autoatención y red por fila sobre el español. Derecha, atención causal a «inicio, approved», atención cruzada (Q del inglés, K y V del español) y red por fila. En cada subcapa se suma x a F(Norm(x)). Tras la normalización final, una proyección y softmax dan probabilidades para elegir, por ejemplo, «order».",
    caption: "En 2017 se normalizaba tras sumar. Aquí, antes de la atención o la red FFN.",
    sources: [transformer, preNorm],
  },
  {
    type: "table",
    kicker: "2017 · El orden y el paralelismo en el Transformer",
    title: "¿Por qué entrenar en paralelo y generar paso a paso?",
    headers: ["En traducción", "Entradas del decodificador", "Trabajo posible"],
    rows: [
      ["Entrenamiento", "Inicio y «approved» ya están en los datos.", "Predecir «approved» y «order» en paralelo, ocultando el futuro en cada fila."],
      ["Generación", "Al comenzar solo tenemos la señal de inicio.", "Elegir «approved» antes de usarla para proponer «order»."],
    ],
    caption: "La posición se representa añadiendo una señal a cada pieza de entrada. La máscara causal impide leer posiciones futuras. Si dejamos ver la respuesta al entrenar, ¿qué atajo aprendería la red?",
    sources: [transformer, posicion],
  },
  {
    type: "prose",
    hito: "gpt",
    kicker: "2018 · GPT, anuncio del 11 de junio · BERT, prepublicación del 11 de octubre",
    title: "¿Y si la orden y la respuesta van juntas?",
    examples: [
      { label: "GPT", before: "… Total $267.750. Monto aprobado: $", focus: "___" },
      { label: "BERT", before: "… Total $267.750. Monto ", focus: "[hueco]", after: ": $180.000." },
    ],
    paragraphs: [
      "GPT usa un decodificador causal. Cada posición ve el prefijo hasta ella misma. La orden ya está allí y se consulta sin atención cruzada.",
      "BERT es un codificador bidireccional. Para recuperar una pieza oculta puede usar ambos lados, incluso la cifra de la derecha.",
    ],
    reveal: "Si el texto de la orden cabe completo en el prefijo de GPT, todas sus posiciones anteriores son accesibles. ¿Eso garantiza que use la autorización?",
    sources: [gpt, bert],
  },
  {
    type: "prose",
    kicker: "Tesis de la sesión",
    title: "Que la cifra esté a la vista no garantiza que se use",
    examples: [
      { label: "Entrada", before: "Resmas autorizadas ", focus: "$180.000", after: " · Subtotal $225.000" },
      { label: "Consulta", before: "Monto ", focus: "aprobado", after: " $___" },
    ],
    paragraphs: [
      "En un Transformer de solo decodificador, la pregunta y la orden forman un único prefijo. Hay acceso a las dos cifras. Si cambiaras «aprobado» por «subtotal», ¿qué debería cambiar dentro de la red?",
    ],
    reveal: "Queremos que al cambiar la pregunta cambien los pesos de las pistas. ¿Qué habría que guardar junto a cada cifra?",
    sources: [gpt, cabeza],
  },
  {
    type: "table",
    kicker: "17:50 · De una pregunta de Finanzas a una cabeza de atención",
    title: "Cada pista ofrece una clave y un valor",
    headers: ["Función", "En la orden de compra", "En la operación de atención"],
    rows: [
      ["Consulta Q", "¿Cuánto se aprobó?", "Un vector que expresa qué se busca."],
      ["Clave K", "¿Es un subtotal o una aprobación?", "El vector con que se compara la consulta."],
      ["Valor V", "Información asociada a esa línea.", "El vector que aporta esa posición a la mezcla."],
    ],
    caption: "La red aprende transformaciones que producen los tres vectores. Una cabeza compara la consulta con las claves y mezcla los valores. Si solo cambio la pregunta y mantengo dos pistas, ¿qué espero que cambie?",
    sources: [cabeza],
  },
  {
    type: "viz",
    hito: "consulta",
    kicker: "Una cabeza con vectores de una coordenada · Ejemplo de aula",
    title: "Cambia la pregunta y conserva la misma orden",
    viz: "uai08-query",
    fallback: "Subtotal $225.000 y aprobación $180.000. Sus claves son 0 y ln 2. Sus valores son 4 y 10. Para consultar la aprobación usamos Q igual a 1. El reparto es un tercio y dos tercios. Con Q igual a −1 los pesos se invierten. Con Q igual a 0 hay empate. Reconstruye cada mezcla.",
    caption: "Para la aprobación, la consulta vale 1. Cada comparación multiplica la consulta por la clave de la pista. Son números de aula. Cambia la consulta a −1 y luego a 0. ¿Cuándo pesa más el subtotal? ¿Cuándo hay empate?",
    sources: [cabeza],
  },
  {
    type: "prose",
    kicker: "Cómo se calcula el peso de una pista",
    title: "Sigamos la consulta de aprobación hasta el 8",
    examples: [
      { label: "Subtotal", before: "Puntaje 0 → exponencial 1 → peso ", focus: "1/3", after: " → valor 4" },
      { label: "Aprobación", before: "Puntaje ln 2 → exponencial 2 → peso ", focus: "2/3", after: " → valor 10" },
    ],
    paragraphs: [
      "La consulta vale 1. Al multiplicarla por cada clave obtenemos los puntajes 0 y ln 2. El logaritmo natural ln deshace la exponencial.",
      "Softmax convierte los puntajes en pesos. Calcula las exponenciales y divide cada una por la suma, que aquí es 3.",
    ],
    reveal: "Un tercio de 4 más dos tercios de 10 da 8. Es una señal interna. ¿Cómo impedimos que participe una pista futura, aunque su puntaje sea enorme?",
    sources: [cabeza],
  },
  {
    type: "equation",
    hito: "atencion",
    kicker: "Teoría",
    title: "La máscara excluye el futuro antes de calcular los pesos",
    latex: String.raw`\operatorname{softmax}_{\rm fila}\!\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    explanation: "Hay n posiciones. Q y K tienen n filas de ancho dₖ. El producto escalar suma productos de coordenadas y la raíz de dₖ modera el puntaje. La máscara M añade 0 o −∞. Softmax da n × n pesos por filas. V tiene n filas de ancho dᵥ. La salida conserva esa forma. ¿Por qué sumar cero no bloquearía una pista?",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "Ensayo con tres posiciones · Consulta 1 · Una coordenada",
    title: "Si la respuesta ya estuviera escrita, ¿la copiaría?",
    headers: ["Columna", "Clave", "Valor", "Acceso desde la fila 2"],
    rows: [
      ["1 · pasado", "0", "2", "Disponible"],
      ["2 · presente", "ln 3", "6", "Disponible"],
      ["3 · futuro", "9", "100", "Disponible"],
    ],
    animate: "fila-causal",
    caption: "Al entrenar, el texto completo está disponible. La fila 2 debe preparar la predicción de la posición 3. Antes de aplicar la máscara, la clave 9 tiene el mayor puntaje. ¿Qué problema habría si el valor 100 pudiera participar?",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "17:59 · Pausa de 18:00 a 18:15",
    title: "Oculta el futuro y conserva las otras dos pistas",
    headers: ["Columna", "Clave", "Valor", "Acceso desde la fila 2"],
    rows: [
      ["1 · pasado", "0", "2", "Visible · suma 0"],
      ["2 · presente", "ln 3", "6", "Visible · suma 0"],
      ["3 · futuro", "9", "100", "Bloqueada · suma −∞"],
    ],
    animate: "fila-causal",
    caption: "La fila 2 puede consultar el pasado y el presente. Por tu cuenta, predice qué pasará al cambiar 100 por 1.000. Deja la predicción escrita antes de la pausa. Volveremos a esta misma fila.",
    sources: [cabeza],
  },

  // 18:15–19:15 · Atención, tokenización y uso de la ventana.
  {
    type: "section",
    hito: "bloque2",
    title: "Bloque 2",
    subtitle: "60 min — ¿Puede influir un dato que quedó fuera?",
    prompt: "18:15 · Abre tu hoja por la fila 2. La consulta vale 1. Las claves son 0, ln 3 y 9. Los valores son 2, 6 y 100. Antes de calcular, recuerda tu predicción. Si el 100 se convierte en 1.000, ¿qué parte de la operación podría cambiar?",
  },
  {
    type: "table",
    kicker: "En parejas · Una fila de atención causal",
    title: "Completa la fila antes de ejecutar el código",
    headers: ["Posición", "Puntaje tras la máscara", "Masa exponencial", "Valor"],
    rows: [
      ["1 · Pasado", "0", "exp(0)", "2"],
      ["2 · Presente", "ln 3", "exp(ln 3)", "6"],
      ["3 · Futuro", "−∞", "0", "100"],
    ],
    caption: "Divide cada masa por la suma de las tres. Comprueba que los pesos sumen uno. Multiplica cada valor por su peso y suma. Si obtienes tres números como salida de esta cabeza de ancho uno, ¿qué operación te falta?",
    sources: [cabeza],
  },
  {
    type: "viz",
    hito: "mascara",
    kicker: "18:20 · En parejas · Visibilidad",
    title: "¿Qué se vuelve visible al cambiar de fila?",
    viz: "uai08-mask",
    fallback: "Dibuja tres columnas. Fila 1 → solo la primera. Fila 2 → primera y segunda. Fila 3 → las tres. Repite en la fila 2 sin máscara. Una posición permitida puede recibir muy poco peso.",
    caption: "La máscara decide quién puede participar. El puntaje decide con qué peso. Pasa de la fila 2 a la 3 y vuelve a la 2. Al retirar la máscara, ¿por qué hay que recalcular también los pesos de las dos primeras posiciones?",
    sources: [cabeza],
  },
  {
    type: "terminal",
    kicker: "Práctica · Cambia una sola variable en cada llamada",
    title: "Separa el efecto del valor del efecto del acceso",
    lines: [
      "cd labs/08/u01",
      "python3 -i mecanismos.py",
      ">>> atencion()",
      ">>> atencion(valores=(2, 6, 1000))",
      ">>> atencion(causal=False)",
      ">>> exit()",
      "cd ../../..",
    ],
    caption: "Primero mide la referencia. Luego cambia solo el valor bloqueado. La tercera llamada restaura 100 y abre el acceso. Guarda código y salidas. Si solo cambia la tercera, ¿qué explicación puedes descartar?",
    sources: [cabeza],
  },
  {
    type: "table",
    kicker: "Control · Mueve cada clave junto con su valor",
    title: "Ver dos pistas no equivale a conocer su orden",
    headers: ["Prueba", "Qué mantienes", "Qué pones a prueba"],
    rows: [
      ["Sin posición", "Fila 2, consulta 1 y los dos pares visibles.", "¿Cambia la suma al invertir sus términos?"],
      ["Con posición", "Los mismos pares. Suma ln 2 al puntaje de la columna 2 en ambas corridas.", "¿A qué valor favorece ahora ese lugar?"],
      ["Cambia a fila 1", "Repite el intercambio sin sumar ln 2.", "¿Siguen visibles las mismas pistas?"],
    ],
    caption: "En la práctica, el sesgo de aula favorece el segundo lugar. El Transformer original añade una señal de posición al vector de entrada. Explica por qué permutar dos pares visibles y pasar a la primera fila son pruebas diferentes.",
    sources: [posicion],
  },
  {
    type: "viz",
    hito: "costo",
    kicker: "18:30 · Vaswani et al. · Tabla 1 · Alcance y costo",
    title: "Una ruta corta puede exigir muchos cálculos",
    viz: "uai08-pares-costo",
    fallback: "Con 4 posiciones, la cadena tiene 3 pasos, la matriz tiene 16 celdas y el triángulo causal admite 10 pares. Con 8 son 7 pasos, 64 celdas y 36 pares. La última posición puede consultar la primera en un paso de atención.",
    caption: "Recorre la cadena desde la aprobación hasta la última palabra. Luego cuenta los pares de consulta y clave en una capa de atención. Al duplicar la longitud, ¿qué pasa con los pasos en serie y con el tamaño de la matriz?",
    sources: [posicion],
  },
  {
    type: "prose",
    kicker: "Una afirmación de Google Research · 2017",
    title: "¿Cuatro veces más pares implica cuatro veces más demora?",
    examples: [
      { label: "Entrada de 4", before: "4 × 4 = ", focus: "16", after: " pares en la matriz completa" },
      { label: "Entrada de 8", before: "8 × 8 = ", focus: "64", after: " pares en la matriz completa" },
    ],
    paragraphs: [
      "A ancho fijo, comparar todos los pares cuesta trabajo cuadrático en la longitud. La atención permite resolver muchas comparaciones en paralelo. ¿Cómo medirías si se ahorra tiempo?",
    ],
    reveal: "Fija equipo, modelo y lote. Repite la lectura de entradas de ambas longitudes y cronometra. Antes de comparar, hay que saber cuántos tokens ocupa la orden.",
    sources: [posicion, blog],
  },
  {
    type: "image",
    hito: "segmentacion",
    kicker: "18:35 · Prueba A · Sennrich et al. · 2015/16",
    title: "¿Cuántas fichas hacen $180.000?",
    src: "images/08/u01/04-fichas-tokenizacion.png",
    alt: "El pollito separa $, 180, punto y 000.",
    prompt: "Para representar palabras raras con piezas conocidas, BPE fusiona el par vecino más frecuente y vuelve a contar.",
    caption: "El laboratorio aprende las fusiones en un corpus. Al leer otra orden aplica las reglas aprendidas en orden. ¿Cuántos dígitos hay en cada ficha?",
    sources: [bpe, tokens],
  },
  {
    type: "viz",
    hito: "fusiones",
    kicker: "A · BPE sobre bytes · Vocabulario entrenado en el laboratorio",
    title: "Una fusión cambia las piezas y conserva el importe",
    viz: "uai08-bpe",
    fallback: "Con cero fusiones, $180.000 ocupa ocho piezas. Tras una regla, dos ceros forman «00». Con ocho reglas aparece «000». Con 15 aparece «18». Con 64 quedan cuatro piezas, $ | 180 | . | 000. En $225.000, la regla 15 aún deja «2», «2» y «5» separados.",
    caption: "Cada recuadro representa una pieza y debajo figura su ID. Aplica las primeras reglas aprendidas. Compara los montos con 15 reglas y luego con 64. ¿Por qué dos textos del mismo largo pueden costar distinto?",
    sources: [bpe, tokens],
  },
  {
    type: "table",
    kicker: "A · Dos representaciones locales de $180.000",
    title: "Seis dígitos pueden ocupar solo dos piezas numéricas",
    headers: ["Tokenizador", "IDs en orden", "Piezas"],
    rows: [
      ["Bytes · v1", "36, 49, 56, 48, 46, 48, 48, 48", "$  1  8  0  .  0  0  0"],
      ["BPE de aula · v1", "36, 275, 46, 263", "$  |  180  |  .  |  000"],
    ],
    caption: "Prueba a contar los dígitos sumando uno por cada pieza formada solo por cifras. ¿Cuándo se equivoca esa regla? Reconstruye el texto con los IDs y vuelve a contar. Comprueba también «$10.540».",
    sources: [tokens],
  },
  {
    type: "terminal",
    hito: "pruebaA",
    kicker: "A · Parejas · 15 min incluida la explicación",
    title: "Presupuesta mil órdenes y verifica una copia",
    lines: [
      "python3 labs/08/u01/laboratorio.py a",
      "# Compara UAI-bytes-0-v1 con UAI-bytes-64-v1",
      "# Conserva los IDs, las piezas y el texto reconstruido",
    ],
    caption: "La tarifa de aula es 2 CLP por mil tokens de entrada. Si una orden tiene 250, mil órdenes cuestan 500 CLP. Calcula el costo real del ejercicio con OC-2041. Contrasta el folio, la fecha, los montos, una frase con tilde y un término técnico. ¿Siempre ahorra el segundo vocabulario?",
    sources: [tokens],
  },
  {
    type: "prose",
    hito: "copia",
    kicker: "A · Español e inglés · Copia literal con un límite de 48 tokens",
    title: "¿Cuándo llega a leerse la cifra completa?",
    examples: [
      { label: "ES", before: "La orden de compra incluyó tóner y papel. ", focus: "Total aprobado $10.540." },
      { label: "EN", before: "The purchase order included toner and paper. ", focus: "Approved total $10.540." },
    ],
    paragraphs: [
      "Para cada vocabulario, predice qué monto podrá copiar el lector con el límite de 48 tokens. Compara la última pieza visible con la copia sin recorte.",
    ],
    reveal: "Una diferencia entre estas frases puede deberse al vocabulario aprendido y al recorte. ¿Qué más habría que controlar para comparar el desempeño en dos idiomas?",
    sources: [tokens, bpe],
  },
  {
    type: "prose",
    kicker: "18:50 · Prueba B · Ventana de contexto y caché KV",
    title: "¿Qué parte del documento sigue disponible?",
    paragraphs: [
      "La ventana de contexto limita cuántos tokens están disponibles. Si el recorte elimina la aprobación, ninguna cabeza puede consultar directamente ese fragmento.",
      "La caché KV guarda las claves y los valores de las posiciones previas en cada capa. Al añadir «$» a la respuesta se calculan los nuevos y se reutilizan los de la orden. El ahorro de cálculo exige memoria que crece con la longitud.",
    ],
    reveal: "La caché permite reutilizar trabajo. La atención todavía debe comparar la consulta nueva con las claves visibles. ¿Cuántas comparaciones hace al escribir una pieza más?",
    sources: [cache, posicion],
  },
  {
    type: "table",
    kicker: "B · Una cabeza de atención causal densa con caché de claves y valores",
    title: "Al añadir una pieza hace falta una fila nueva",
    headers: ["Paso", "Qué se conserva", "Qué se calcula"],
    rows: [
      ["Leer 100 tokens", "Se guardan 100 claves y 100 valores.", "Se procesan las posiciones de la entrada."],
      ["Incorporar «$»", "Se reutilizan los 100 pares anteriores.", "Se añaden una clave y un valor. La nueva consulta compara 101 claves."],
    ],
    caption: "La fila nueva crece con el prefijo. Guardar los pares consume memoria y evita volver a calcularlos. Si la orden cabe completa y todas las pistas están disponibles, ¿importará dónde pusimos la aprobación?",
    sources: [cache],
  },
  {
    type: "image",
    hito: "estudio",
    kicker: "Prepublicación del 6 de julio de 2023 · TACL 2024",
    title: "Lost in the Middle",
    src: "images/08/u01/05-pista-en-el-centro.png",
    alt: "El pollito busca una estrella entre los pliegues de un documento.",
    prompt: "Liu y colegas movieron el documento con la respuesta entre distractores. En varios casos hubo más aciertos en los extremos.",
    caption: "Si la pista queda en el centro, ¿cómo distinguirías una pista ignorada de una que se perdió por recorte?",
    sources: [liu],
  },
  {
    type: "viz",
    hito: "posicion",
    kicker: "B · Una segunda orden, P01 · Simulación",
    title: "¿Importa dónde ponemos la aprobación?",
    viz: "uai08-position",
    fallback: "Secuencia fija de distractores: folio, fecha, borrador, copia. Inserta «Total aprobado $10.540.» en el lugar 1, 3 o 5. Tapa los tres bloques interiores y vuelve a leer. Después destápalos todos.",
    caption: "En P01 compiten el borrador de $10.450 y la aprobación de $10.540. Un lector consulta solo los extremos y otro lee los cinco bloques. Mueve la aprobación. ¿Qué resultado depende de la regla que programamos?",
  },
  {
    type: "prose",
    hito: "control",
    kicker: "B · Diseñar un control antes de comparar",
    title: "Dos entradas de igual longitud pueden dar pistas distintas",
    examples: [
      { label: "Original", focus: "A A B", after: "   ·   Dos apariciones de A" },
      { label: "Prueba 1", focus: "A B B", after: "   ·   Dos apariciones de B" },
      { label: "Prueba 2", focus: "B A A", after: "   ·   Dos apariciones de A" },
    ],
    paragraphs: [
      "El multiconjunto de IDs conserva la cantidad de veces que aparece cada pieza. ¿Con cuál de las dos pruebas puedes estudiar el orden sin cambiar esas cantidades?",
    ],
    reveal: "Con la segunda. En la orden conserva también la pregunta y el orden relativo de los distractores. Comprueba los IDs después de unir los fragmentos.",
  },
  {
    type: "terminal",
    kicker: "B · 25 minutos en pareja, incluida la discusión",
    title: "Mueve el aprobado y registra tanto la cifra como la cita",
    lines: ["python3 labs/08/u01/laboratorio.py b"],
    caption: "En P01, predice el resultado al inicio, al centro y al final. Verifica los recuentos de IDs. Cambia de rol en la pareja. Completa seis filas, una por posición y lector. Anota cuándo se copió el monto correcto y qué frase lo respalda.",
  },
  {
    type: "prose",
    hito: "pruebaB",
    kicker: "B · Discusión de resultados · Límite del simulador",
    title: "¿Qué harías si las tres posiciones empatan?",
    paragraphs: [
      "El lector de extremos omite el centro por diseño. El que revisa cada bloque puede empatar en las tres posiciones. Ambos son reglas de aula. Liu y colaboradores midieron modelos de lenguaje.",
      "Si falla el centro, propone una nueva ubicación para la aprobación. Si hay empate, explica qué conservarías y qué nuevo caso pondrías a prueba.",
    ],
    reveal: "Con un modelo real, verifica su plantilla, recorte e IDs y repite las mediciones. Aun cuando pueda leer el aprobado y el borrador, ¿por qué podría elegir el segundo?",
    sources: [liu],
  },

  // 19:15–20:15 · Elegir una salida y repartir el cómputo.
  {
    type: "section",
    hito: "bloque3",
    title: "Bloque 3",
    subtitle: "60 min — Si leyó la aprobación, ¿por qué copió el borrador?",
    prompt: "19:15 · P01 contiene «Borrador $10.450. Total aprobado $10.540.». Decide por tu cuenta si conviene tomar siempre la continuación más probable o sortear entre varias. ¿Elegirías lo mismo para proponer tres títulos?",
  },
  {
    type: "prose",
    kicker: "C · Antes de elegir una regla de generación",
    title: "¿En qué paso empieza el error de P01?",
    examples: [
      { label: "Borrador", focus: "$  |  1  |  0  |  .", after: "  |  4  |  5  |  0" },
      { label: "Aprobado", focus: "$  |  1  |  0  |  .", after: "  |  5  |  4  |  0" },
    ],
    paragraphs: [
      "Estos son los tokens de los dos montos con ambos vocabularios de aula. Ya se escribió «$10.». ¿Qué dos piezas compiten ahora? ¿Qué línea del documento debería inclinar la elección?",
    ],
    reveal: "El quinto paso separa «4» de «5». La aprobación respalda «5». ¿Cómo pasa el modelo de las pistas que leyó a elegir un token del vocabulario?",
    sources: [tokens, generacion],
  },
  {
    type: "prose",
    hito: "salida",
    kicker: "Del vector al vocabulario",
    title: "Los pesos de atención y la probabilidad de salida",
    examples: [
      { label: "Al leer", before: "La atención reparte peso entre ", focus: "posiciones del texto", after: "." },
      { label: "Al escribir", before: "La salida reparte probabilidad entre ", focus: "tokens del vocabulario", after: "." },
    ],
    paragraphs: [
      "Tras la última capa, una suma ponderada de las coordenadas del vector final da un puntaje por token. Se llama logit. Softmax convierte esos puntajes en probabilidades.",
      "Decodificar es elegir la siguiente pieza. La regla voraz toma la más probable. El muestreo sortea según las probabilidades.",
    ],
    reveal: "En P01, si «4» tiene un puntaje mayor que todas las demás piezas, la regla voraz lo elige. Para darle a «5» alguna oportunidad, ¿qué podríamos cambiar sin volver a entrenar?",
    sources: [generacion, nucleo],
  },
  {
    type: "table",
    kicker: "Simulación de P01 · Cuatro respuestas completas para estudiar un solo sorteo",
    title: "La opción más probable copia el borrador",
    headers: ["Opción", "Regla del simulador", "Probabilidad de partida"],
    rows: [
      ["A", "Usa la primera cifra monetaria, $10.450.", "0,60"],
      ["B", "Busca «Total aprobado» y copia $10.540.", "0,25"],
      ["C", "Deja el campo sin valor, null.", "0,10"],
      ["D", "Contesta en prosa con la primera cifra.", "0,05"],
    ],
    caption: "Aquí sorteamos respuestas enteras. Un modelo de lenguaje normalmente sortea un token cada vez. ¿Cómo repartirías la probabilidad entre las cuatro opciones para dar más variedad al sorteo?",
    sources: [generacion],
  },
  {
    type: "equation",
    kicker: "Temperatura T · Reutiliza las probabilidades de A, B, C y D",
    title: "La temperatura regula cuánto domina una opción",
    latex: String.raw`P_T(i)=\frac{\exp(z_i/T)}{\sum_{j=1}^{4}\exp(z_j/T)},\quad T>0`,
    explanation: "Tomamos como puntajes z los logaritmos naturales de 0,60, 0,25, 0,10 y 0,05. La temperatura divide cada puntaje antes de aplicar softmax. Con T = 1 recuperamos el reparto inicial. Con T = 2 las diferencias se reducen y A sigue en primer lugar. ¿Aumentar T puede convertir a B en la favorita?",
    sources: [generacion, nucleo],
  },
  {
    type: "image",
    kicker: "22 de abril de 2019 · Holtzman et al. · ICLR 2020",
    title: "¿Quién entra al sorteo?",
    src: "images/08/u01/06-ruleta-muestreo.png",
    alt: "El pollito junto a una ruleta de cuatro sectores ilustrativos.",
    prompt: "Top-p o muestreo por núcleo. Tras aplicar temperatura, ordena de mayor a menor probabilidad. Suma hasta alcanzar o superar p.",
    caption: "Divide cada probabilidad retenida por la suma del grupo. Con p = 0,80, ¿bastan 0,60 y 0,25? Usa las cifras de la tabla para calcular.",
    sources: [nucleo],
  },
  {
    type: "viz",
    hito: "muestreo",
    kicker: "19:25 · C · Comprobación en parejas",
    title: "¿Qué opción cruza el umbral del núcleo?",
    viz: "uai08-nucleus",
    fallback: "En P01, A copia la primera cifra monetaria, B busca la aprobación, C se abstiene y D responde en prosa. Sus probabilidades iniciales son 0,60, 0,25, 0,10 y 0,05. Comienza con T = 1 y p = 0,80. Cambia solo T a 2. Vuelve al inicio y sube solo p a 0,90. Marca el primer cruce y renormaliza.",
    caption: "Compara el núcleo con tu apuesta. En el primer reparto, A acumula 0,60 y A con B suma 0,85. Para p = 0,80, ¿por qué se incluye B? Cambia una sola variable y vuelve a dividir por la masa retenida.",
    sources: [nucleo],
  },
  {
    type: "prose",
    kicker: "C · De las probabilidades a un resultado",
    title: "¿Cómo se sortea una opción dentro del núcleo?",
    examples: [
      { label: "A · Borrador", before: "0,60 ÷ 0,85 ≈ ", focus: "0,706", after: " del intervalo" },
      { label: "B · Aprobación", before: "0,25 ÷ 0,85 ≈ ", focus: "0,294", after: " del intervalo" },
    ],
    paragraphs: [
      "En una recta de 0 a 1, reserva el primer tramo para A y el resto para B. Sortea un número uniforme entre 0 y 1. Si sale 0,844, ¿qué opción le corresponde?",
    ],
    reveal: "Cae en B. La semilla fija el punto de partida del generador de números pseudoaleatorios. Podemos repetir el mismo sorteo y cambiar solo el tamaño de los tramos.",
    sources: [nucleo],
  },
  {
    type: "viz",
    hito: "semillas",
    kicker: "C · P01 · Tres sorteos reproducibles del laboratorio",
    title: "La misma semilla puede llevar a otra respuesta",
    viz: "uai08-draw",
    fallback: "En Python, el primer número de las semillas 0, 1 y 2 es aproximadamente 0,844, 0,134 y 0,956. Divide la recta según la distribución final de cada configuración. Marca los tres puntos y lee qué opción corresponde a cada uno.",
    caption: "Mantén la semilla 0 y cambia la temperatura. Después vuelve al primer reparto y cambia solo la semilla. Explica cuándo se mueve el punto y cuándo se mueve el límite. ¿Qué candidato recupera la aprobación?",
    sources: [nucleo],
  },
  {
    type: "terminal",
    hito: "pruebaC",
    kicker: "C · Comparación en parejas",
    title: "¿Repetir la respuesta significa acertar?",
    lines: ["python3 labs/08/u01/laboratorio.py c"],
    caption: "Guarda probabilidades, masas acumuladas y tres salidas por configuración. Cuenta por separado respuestas distintas y montos correctos. Algunas interfaces llaman T = 0 a la selección voraz. Un empate, un cambio de motor o una plantilla distinta pueden cambiar la salida. ¿Por qué registrarías la versión?",
    sources: [generacion],
  },
  {
    type: "table",
    kicker: "19:45 · C · Tres controles distintos",
    title: "¿El esquema impediría copiar el borrador?",
    headers: ["Control", "Pregunta", "Ejemplo ante P01"],
    rows: [
      ["Sintaxis JSON", "¿Puede leerse como dato?", "Un objeto usa claves entre comillas y valores válidos."],
      ["Esquema", "¿Son los campos y tipos pedidos?", "Se exigen folio, fecha y monto como texto o null."],
      ["Fidelidad", "¿La fuente autoriza ese valor?", "Borrador $10.450. Total aprobado $10.540."],
    ],
    caption: "JSON es un formato para intercambiar datos. Forzar un esquema descarta pasos incompatibles con los campos y tipos pedidos. Como ambos montos caben en un campo de texto, aún hay que verificar la fuente.",
    sources: [json, formato],
  },
  {
    type: "prose",
    hito: "auditoria",
    kicker: "C · Auditoría en parejas",
    title: "¿Pasaría esta respuesta los tres controles?",
    examples: [
      { label: "P01", before: "Folio F-018. Fecha 07/06/2027. Borrador ", focus: "$10.450", after: ". Total aprobado $10.540." },
      { label: "Simulación", before: "{\"folio\":\"F-018\", \"fecha\":\"07/06/2027\", \"monto\":\"", focus: "$10.450", after: "\"}" },
    ],
    paragraphs: [
      "En parejas, revisen sintaxis, esquema y respaldo de cada valor. Localicen la frase que decide el caso. Si falta la aprobación, el campo debe quedar en null y pasar a revisión.",
    ],
    reveal: "El JSON se puede leer y cumple el esquema. El número pertenece al borrador. ¿Qué cambio mínimo en el contenido repararía el campo sin tocar el formato?",
    sources: [json],
  },
  {
    type: "prose",
    kicker: "C · Corrección cruzada · Mismos campos, distinta evidencia",
    title: "¿Cuándo es correcto dejar el monto en null?",
    examples: [
      { label: "P01", before: "Borrador $10.450. ", focus: "Total aprobado $10.540." },
      { label: "P03", before: "Monto solicitado $7.940. ", focus: "En revisión." },
    ],
    paragraphs: [
      "Con el mismo esquema y la misma regla de extracción, escribe el valor de cada campo monto. ¿Qué evidencia exigirías para aceptar una cifra?",
    ],
    reveal: "P01 exige «$10.540». En P03, una solicitud pendiente deja el monto en null y requiere revisión. Si el modelo confundiera ambas etiquetas, ¿ayudaría hacerlo más grande?",
    sources: [json, formato],
  },
  {
    type: "prose",
    hito: "escala",
    kicker: "19:55 · Del error en una orden a la pérdida media",
    title: "¿Entrenar un modelo mayor resolvería ese error?",
    paragraphs: [
      "Durante el entrenamiento se ajustan números llamados parámetros. Se busca que el modelo dé más probabilidad al token observado. Si le asignó 0,2, la sorpresa es mayor que si le asignó 0,8.",
      "Esa sorpresa se mide con la pérdida, el negativo del logaritmo natural de la probabilidad, en nats. Las leyes de escalamiento describen cómo cambia la pérdida media con el tamaño, los datos y el cómputo.",
    ],
    reveal: "Si solo entrenáramos para que P01 saliera bien, ¿cómo sabríamos si el modelo aprendió a leer otras órdenes? Necesitamos medir la pérdida en texto reservado.",
    sources: [kaplan, chinchilla],
  },
  {
    type: "equation",
    hito: "perdida",
    kicker: "Entrenamiento y evaluación · Sorpresa media por token",
    title: "¿Cuánto cuesta equivocarse con mucha confianza?",
    latex: String.raw`L=-\frac{1}{m}\sum_{t=1}^{m}\ln P(y_t\mid y_{<t})`,
    explanation: "En m posiciones, yₜ es el token observado y la condición a la derecha de la barra es el prefijo observado. Si el modelo asigna 0,2 al primer token observado y 0,8 al segundo, las sorpresas son 1,609 y 0,223 nats. La media es 0,916 nats por token. Si baja la pérdida en un texto de prueba, ¿qué sigue sin saberse sobre el monto aprobado en P01?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "table",
    kicker: "Entrenamiento · Una decisión antes de hacer las cuentas",
    title: "El doble de parámetros o el doble de texto",
    headers: ["Plan", "Parámetros del modelo (N)", "Tokens leídos al entrenar (D)"],
    rows: [
      ["A", "1.000 millones", "20.000 millones"],
      ["B", "2.000 millones", "10.000 millones"],
    ],
    caption: "Supón que cada parámetro activo requiere unas seis operaciones de punto flotante (FLOP) por token entre el cálculo de la predicción y el de los gradientes. ¿Qué plan cuesta más? Apuesta también por cuál tendrá menor pérdida.",
    sources: [kaplan, chinchilla],
  },
  {
    type: "equation",
    kicker: "Presupuesto de entrenamiento · Modelo denso",
    title: "Dos maneras de gastar el mismo presupuesto",
    latex: String.raw`C\approx 6ND`,
    explanation: "Para un Transformer denso, aproximamos el trabajo de entrenamiento C con N parámetros sin contar la tabla de entrada y D tokens. En A, 6 × 1.000 millones × 20.000 millones da 1,2 × 10²⁰ FLOP. En B, duplicar N y reducir D a la mitad da el mismo producto. Esto estima el entrenamiento. ¿Qué reparto aprovechará mejor esas operaciones?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "table",
    kicker: "23 de enero de 2020 y 29 de marzo de 2022 · Prepublicaciones",
    title: "¿Más parámetros o más datos?",
    headers: ["Estudio", "Si el presupuesto se cuadruplica", "Exponentes de N y D"],
    rows: [
      ["Kaplan et al.", "Favorecen aumentar más el tamaño y detener antes el entrenamiento.", "0,73 y 0,27"],
      ["Hoffmann et al.", "Ajustan la duración a cada tamaño. Ambos crecen casi a la par.", "0,49 y 0,51"],
    ],
    caption: "Los autores ensayaron tamaños y duraciones distintos. Una curva IsoFLOP compara repartos con igual cómputo. Para cada presupuesto se busca el mínimo de pérdida. Si el cómputo crece por un factor de cuatro, eleva cuatro a cada exponente. ¿En qué difieren las dos recetas?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "viz",
    hito: "curva",
    kicker: "Hoffmann et al. · 2022 · Curva reconstruida con el ajuste de la ecuación 10",
    title: "Más grande puede significar menos entrenado",
    viz: "uai08-loss",
    fallback: "Eje horizontal N en miles de millones de parámetros, de 0,5 a 4. Eje vertical en nats por token. A cómputo fijo, para N de 0,5, 0,75, 1, 2 y 4 se estiman 2,580, 2,575, 2,580, 2,621 y 2,701. Valores calculados con la ec. 10.",
    caption: "Elige A y B. Al moverte a la derecha, ¿cuántos datos puedes pagar? Ubica el mínimo aproximado. La curva es una estimación con coeficientes redondeados. ¿Por qué podría aumentar la pérdida al agregar parámetros?",
    sources: [ajuste, deepmind],
  },
  {
    type: "prose",
    kicker: "Hasta las 20:15 · Decisión provisional",
    title: "Dos hipótesis para poner a prueba",
    examples: [
      { label: "Sobre el texto", before: "El plan ___ tendrá ", focus: "menor pérdida", after: " porque ___." },
      { label: "Sobre el pago", before: "El plan ___ cometerá ", focus: "menos errores", after: " de aprobación porque ___." },
    ],
    paragraphs: [
      "Anota el valor de N y de D de cada plan. ¿Qué medirías en órdenes nuevas antes de confiar en tu segunda hipótesis?",
    ],
    reveal: "Conserva tu elección. A las 20:30 la contrastaremos con el laboratorio. Pausa de 20:15 a 20:30.",
    sources: [ajuste, chinchilla],
  },

  // 20:30–21:30 · Economía, línea base y transferencia.
  {
    type: "section",
    hito: "bloque4",
    title: "Bloque 4",
    subtitle: "60 min — ¿Qué modelo probarías con las órdenes?",
    prompt: "20:30 · Recupera tu elección y defiéndela individualmente. La curva estima pérdida media. ¿Qué necesitas medir para saber si un modelo más pequeño distingue una aprobación de un borrador?",
  },
  {
    type: "table",
    hito: "chinchilla",
    kicker: "2021–2022 · Un contraste publicado con cómputo de entrenamiento comparable",
    title: "Chinchilla leyó más con menos parámetros",
    headers: ["Modelo", "Parámetros", "Tokens de entrenamiento", "Aciertos en MMLU"],
    rows: [
      ["Gopher", "280 mil millones", "300 mil millones", "60,0 %"],
      ["Chinchilla", "70 mil millones", "1,4 billones", "67,6 %"],
    ],
    caption: "La tabla 6 promedia 57 tareas de opción múltiple con cinco ejemplos por tarea. También cambiaron los datos y el entrenamiento. ¿Qué conclusión permite esta comparación? ¿Cómo pondrías a prueba si el modelo pequeño reconoce mejor una aprobación?",
    sources: [{ ...chinchilla, locator: "tablas 1 y 6, §4.2.2" }, deepmind],
  },
  {
    type: "terminal",
    kicker: "20:30–20:45 · Escalamiento en equipo",
    title: "La curva orienta qué medir primero",
    lines: ["python3 labs/08/u01/laboratorio.py escala"],
    caption: "Compara A y B. Con cuatro veces el presupuesto, ¿cuánto crecen parámetros y tokens según Kaplan y según Hoffmann? Contrasta tus predicciones con el cálculo. Para probar la curva, mide pérdida en el mismo texto con el mismo tokenizador. Para decidir sobre pagos, mide errores en órdenes nuevas.",
    sources: [ajuste, chinchilla],
  },
  {
    type: "prose",
    hito: "economia",
    kicker: "Decisión · Ejemplo hipotético para mil órdenes",
    title: "¿Cuánto cuesta usar el modelo cada día?",
    examples: [
      { label: "Pequeño", focus: "2 CLP", after: " por orden · Cabe en el equipo local." },
      { label: "Mayor", focus: "5 CLP", after: " por orden · Requiere más memoria." },
    ],
    paragraphs: [
      "Un modelo pequeño con suficiente entrenamiento puede competir con uno mayor. Servirlo es usarlo para responder. Supón que ambos cumplen el mínimo de calidad y plazo.",
      "El pequeño ahorra 3.000 CLP por mil órdenes. Si revisar una duda cuesta 500 CLP, ¿cuántas revisiones adicionales agotarían ese ahorro?",
    ],
    reveal: "Calcula primero el punto de equilibrio. Después prueba una revisión más y explica qué dato haría que descartaras de inmediato uno de los modelos.",
    sources: [chinchilla, cache],
  },
  {
    type: "viz",
    hito: "revision",
    kicker: "Hasta las 20:45 · Costo de uso en pesos chilenos · Ejemplo hipotético",
    title: "¿Cuánto pesa la revisión humana?",
    viz: "uai08-revision",
    fallback: "Dibuja dos barras. La primera vale 2.000 CLP más 500 por cada revisión adicional que necesita el modelo pequeño. La segunda vale 5.000 CLP. Compara 0, 5, 6, 7 y 10 revisiones por cada mil órdenes. Omite costos comunes.",
    caption: "Cambia el número de revisiones adicionales por mil órdenes. Las revisiones comunes se cancelan al comparar. ¿En qué punto cambia tu decisión? ¿Qué ocurriría si un pago incorrecto pasara inadvertido?",
    sources: [chinchilla, cache],
  },
  {
    type: "table",
    hito: "laboratorio",
    kicker: "20:45 · Laboratorio integrador · 20 minutos en equipo",
    title: "Volvamos al primer monto que anotaste",
    headers: ["Decisión", "Qué recuperar", "Qué entregar"],
    rows: [
      ["A · ¿Se recortó la orden?", "Revisa piezas y reconstrucción.", "Costo, error al contar y copia con y sin recorte."],
      ["B · ¿Dónde estaba la pista?", "Comprueba longitud y frecuencias de IDs.", "Aciertos, citas y orden propuesto."],
      ["C · ¿Qué se eligió?", "Contrasta máximo y muestreo.", "Configuración y variación entre intentos."],
    ],
    caption: "Regresa a OC-2041. ¿Mantuviste tu decisión sobre los $225.000? Señala la línea autorizada y distingue subtotal, IVA y total. Compara tu justificación de las 17:12 con la que darías ahora. Elige una explicación para contrastarla con tres órdenes piloto.",
  },
  {
    type: "table",
    hito: "pilotos",
    kicker: "Proyecto · Tres documentos sintéticos · Antes de ejecutar",
    title: "¿Qué fragmento autoriza cada valor?",
    headers: ["Caso", "Documento completo", "Riesgo que anticipas"],
    rows: [
      ["P01", "Folio F-018. Fecha 07/06/2027. Borrador $10.450. Total aprobado $10.540.", "Dos importes casi iguales."],
      ["P02", "Fecha 14/06/2027. Referencia anterior F-018. Folio F-020. Total aprobado $21.000.", "Un folio de otra orden."],
      ["P03", "Folio F-023. Fecha 05/07/2027. Monto solicitado $7.940. En revisión.", "Una cifra pendiente."],
    ],
    caption: "Extrae folio, fecha y monto aprobado. Copia el texto exacto. Usa null cuando falte un campo. En pareja, anoten la cita que permitirá comprobar cada respuesta. ¿Qué error pasaría una revisión que solo comprobara el formato?",
  },
  {
    type: "terminal",
    kicker: "Entregable",
    title: "Una línea base para reconocer el próximo error",
    lines: [
      "python3 labs/08/u01/laboratorio.py pilotos --temperatura 1 --top-p 0.8",
      "python3 labs/08/u01/laboratorio.py pilotos --voraz",
    ],
    caption: "La línea base es el resultado con el que compararás un cambio. Elige un comando para empezar. El primero usa muestreo y el segundo toma el máximo. Cada ejecución guarda linea-base.csv y registro.json en su propia carpeta. ¿Qué diferencias esperas al repetir tres veces una orden?",
  },
  {
    type: "table",
    hito: "registro",
    kicker: "Hasta las 21:05 · Auditoría de la línea base",
    title: "¿Puede otro equipo reproducir estas nueve filas?",
    headers: ["Archivo", "Qué dejar registrado", "Qué revisar"],
    rows: [
      ["registro.json", "Consigna, versión del laboratorio y de Python, regla y parámetros.", "¿Se puede repetir la ejecución?"],
      ["linea-base.csv", "Tres casos por tres intentos. Semilla, candidato y salida.", "¿Varió la respuesta? ¿Mejoró el monto?"],
      ["Hoja de trabajo", "Comprueba formato, acierto y cita por campo. Identifica una duda.", "¿Qué tendría que mirar una persona?"],
    ],
    caption: "Etiqueta los resultados de UAI-extractor como simulaciones. Separa los documentos que reservarás para evaluar. Si corriges la regla mirando estos tres casos, ¿qué podrías concluir al volver a probarla en ellos?",
  },
  {
    type: "prose",
    kicker: "21:05 · Revisión cruzada · 15 minutos",
    title: "¿Cambió el sorteo o la lectura del documento?",
    paragraphs: ["Dos hipótesis para P01. Una atribuye el error al candidato sorteado y otra a la manera en que A busca el monto. ¿Qué observarías si cambias solo la segunda?", "Intercambia tablas. Repite el mismo comando de pilotos añadiendo --regla etiqueta. Así se exige a A que busque «Total aprobado». Mantén los documentos, los parámetros y las semillas."],
    reveal: "Busca dos filas del mismo caso e intento. ¿Se conserva la letra elegida? ¿Cambia el monto? ¿En qué fila habría sido imposible distinguir las dos explicaciones?",
  },
  {
    type: "prose",
    hito: "contraste",
    kicker: "Revisión cruzada · Después de repetir el experimento",
    title: "¿Qué demuestra una respuesta que no cambia?",
    examples: [
      { label: "P01", before: "A puede copiar ", focus: "el borrador", after: " o buscar la aprobación." },
      { label: "P02", before: "Para A, el primer monto ", focus: "ya es el aprobado", after: "." },
    ],
    paragraphs: [
      "En P02, las dos reglas dan la misma cifra. Elige una fila que sí distinga las reglas. Explica qué causa apoyan tus datos y qué seguiría abierto al probar un modelo real.",
    ],
    reveal: "Una hipótesis útil predice cuándo cambiará la salida y cuándo se mantendrá. Entrega las dos ejecuciones y una prueba con un documento distinto que podría refutar tu explicación.",
  },
  {
    type: "prose",
    hito: "transferencia",
    kicker: "21:20 · Salida individual · 10 minutos",
    title: "Una orden nueva exige una decisión propia",
    paragraphs: [
      "Usa la tarjeta del docente o el caso de la guía autónoma. Sin asistente, escribe un JSON con folio, fecha y monto aprobado. Justifica cada valor o su ausencia con el texto.",
      "Explica por qué un generador podría proponer una cifra plausible. Elige una regla de decodificación y di qué verificarías antes de que alguien use la respuesta.",
    ],
    reveal: "Entrega primero tu respuesta y las tres justificaciones. Después compara tu razonamiento con el criterio de revisión.",
  },
  {
    type: "table",
    hito: "criterio",
    kicker: "Después de entregar · Revisión individual",
    title: "Tres razones para defender tu decisión",
    headers: ["Razón", "Qué debería poder señalar otra persona", "Si falta una razón"],
    rows: [
      ["Evidencia", "Qué texto respalda cada campo o por qué falta un valor.", "Busca la etiqueta y comprueba el documento completo."],
      ["Mecanismo", "Cómo una cifra plausible podría ganar al generar el siguiente token.", "Separa el acceso a la pista de la elección de salida."],
      ["Decisión", "Qué regla usarías y qué comprobarías antes de aceptar el resultado.", "Indica un caso que enviarías a revisión."],
    ],
    caption: "Revisa cada razón por separado. Si falta alguna, vuelve a intentarlo con otra tarjeta. ¿Qué límite de tu propuesta investigarías primero?",
  },
  {
    type: "prose",
    kicker: "Cierre · De Márkov al modelo que sigue instrucciones",
    title: "¿Cuánto pasado necesitamos para predecir el futuro?",
    examples: [
      { label: "Una clase de letra", before: "Miramos ", focus: "la letra anterior", after: " y contamos transiciones." },
      { label: "Una terminación", before: "Volvimos a ", focus: "«orden» o «pago»", after: " para elegir la vocal." },
      { label: "Una cifra", before: "Buscamos ", focus: "qué se autorizó", after: ", incluso si otra cifra era más probable." },
    ],
    paragraphs: [
      "La atención abre una ruta a la pista. La decodificación elige la continuación. La decisión de usarla exige comprobar la evidencia. ¿Qué parte de tu explicación calculaste y cuál solo simulaste?",
    ],
    reveal: "Próxima clase · Cuando falta la aprobación, ¿qué señal de entrenamiento puede enseñar al modelo a seguir la instrucción de abstenerse?",
  },
  {
    type: "bullets",
    hito: "referencias",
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

export function numeroU01(hito: HitoU01): number {
  const i = slides.findIndex(slide => slide.hito === hito);
  if (i < 0 || slides.some((slide, j) => j !== i && slide.hito === hito)) {
    throw new Error("Revisar la referencia de la clase 08/U1 a " + hito);
  }
  return i + 1;
}

export const bloquesU01 = (["inicio", "bloque2", "bloque3", "bloque4"] as const).map(numeroU01);
