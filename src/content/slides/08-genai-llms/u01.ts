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
    subtitle: "Empecemos con una letra. En ПРАВИЛ, de Eugenio Oneguin, А e И son vocales. Clasifica las seis letras. Después de una consonante, ¿por cuál de las dos clases apostarías?",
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
    title: "¿Sirve conocer la letra anterior?",
    examples: [
      { label: "Muestra", focus: "П Р А В И Л", after: " → C C V C V C" },
      { label: "Pares", focus: "ПР", after: " · РА · АВ · ВИ · ИЛ" },
    ],
    paragraphs: [
      "Márkov preguntó si saber que acabamos de leer una consonante cambia la probabilidad de hallar una vocal. Si las letras vecinas fueran independientes, la probabilidad sería la misma.",
      "Compara la proporción de vocales con la de vocales después de C. Para la segunda, cuenta solo C con sucesora. ¿Por qué?",
    ],
    reveal: "La Л final queda fuera porque no observamos qué le sigue. Márkov estudió 20.000 letras. Aquí ensayamos el método con seis. Si predices «vocal», ¿qué letra escribes?",
    sources: [markov],
  },
  {
    type: "image",
    kicker: "Tesis de la sesión",
    title: "Sabemos que viene una vocal. ¿Cuál?",
    src: "images/08/u01/01-ventana-trigrama.png",
    alt: "Un marco rojo deja ver dos figuras cercanas. La estrella queda al otro extremo de la secuencia.",
    prompt: "La orden fue aprobad_\nEl pago fue aprobad_\n\nCompleta ambas frases. Codifica APROBADA y APROBADO con V y C, como acabamos de hacer.",
    caption: "A y O dan la misma V. Para elegir la letra necesitamos conservar otra pista. La estrella señala la palabra «orden» o «pago».",
    sources: [shannon],
  },
  {
    type: "viz",
    kicker: "Experimento · Ventana de caracteres",
    title: "¿Cuántas letras necesitas para elegir A u O?",
    viz: "uai08-window",
    fallback: "Dos letras → «ad» en ambos casos. Siete → «aprobad» en ambos. Entrada completa → «La orden fue aprobad» y «El pago fue aprobad». Compara las dos continuaciones sin tapar el sujeto.",
    caption: "Un modelo de lenguaje asigna probabilidades a las continuaciones. Un trigrama de letras usa las dos últimas. Tras «ad» da las mismas probabilidades en ambas frases. Amplía la ventana hasta ver la pista que permite distinguirlas.",
    sources: [shannon, lectores],
  },
  {
    type: "table",
    kicker: "1948 y 1951 · Dos experimentos de Shannon",
    title: "Shannon separó dos maneras de predecir",
    headers: ["Experimento", "Qué se hace", "Qué se aprende"],
    rows: [
      ["Julio de 1948", "Se genera texto con frecuencias del inglés.", "Con más contexto, las muestras imitan secuencias más largas."],
      ["Enero de 1951", "Una persona adivina la letra siguiente.", "Los intentos revelan cuánto puede anticipar el lector."],
    ],
    caption: "Nuestro lector usó «orden» o «pago». La tabla limitada a «ad» perdió esa pista. Probemos el mismo problema en un documento donde equivocarse cambia una cifra.",
    sources: [shannon, lectores],
  },
  {
    type: "prose",
    kicker: "17:12 · OC-2041 · Extracto de una orden sintética",
    title: "¿Cuánto autorizó realmente la orden de compra?",
    examples: [
      { label: "Resmas", focus: "$180.000", after: " · Línea autorizada" },
      { label: "Tóner", focus: "$45.000", after: " · Línea no autorizada" },
      { label: "Resumen", before: "Subtotal ", focus: "$225.000", after: "   ·   IVA $42.750   ·   Total $267.750" },
    ],
    paragraphs: [
      "La última línea empieza con «Monto aprobado: $…». Predice cómo continuará. Por separado, anota qué cifra defenderías y cita la línea que la autoriza.",
    ],
    reveal: "El original termina en «Monto aprobado: $180.000». El subtotal incluye el tóner. ¿Cómo podría un generador acabar escribiendo $225.000?",
  },
  {
    type: "viz",
    kicker: "Definición · Dos continuaciones posibles de OC-2041",
    title: "Las dos respuestas empiezan por el mismo signo",
    viz: "uai08-prefix",
    fallback: "Con un ID por byte, lee $ | 1 | 8 | 0 | . | 0 | 0 | 0 y $ | 2 | 2 | 5 | . | 0 | 0 | 0. Con 64 fusiones, lee $ | 180 | . | 000 y $ | 225 | . | 000. Tapa todo salvo la primera pieza. Descubre una a la vez.",
    caption: "Un token es una pieza con un identificador (ID) en el vocabulario. Cada paso añade una pieza al prefijo, la parte ya escrita. Compara ambos tokenizadores. ¿Cuándo se separan las dos rutas y qué verá el paso siguiente?",
    sources: [tokens],
  },
  {
    type: "prose",
    kicker: "Control de aula · Dos historias con el mismo final",
    title: "El signo $ nos devuelve al problema de «ad»",
    examples: [
      { label: "Inicio A", before: "Se aprobaron ", focus: "$180.000" },
      { label: "Inicio B", before: "Se aprobaron ", focus: "$225.000" },
      { label: "Mismo final", before: "para las resmas y, tras revisar el tóner, el subtotal y el IVA, el monto aprobado ", focus: "fue $", after: "___" },
    ],
    paragraphs: [
      "Un trigrama de tokens solo ve el espacio y el signo $. En su tabla, a ese par le sigue «180» dos veces y «225» una vez. ¿Qué ocurre al cambiar el inicio?",
    ],
    reveal: "En las dos historias, «180» tiene probabilidad de dos tercios. El trigrama perdió la única pista que le permitiría cambiar de respuesta.",
    sources: [shannon],
  },
  {
    type: "equation",
    kicker: "Teoría · Generación autorregresiva",
    title: "Cada elección cambia la pregunta siguiente",
    latex: String.raw`P(y_{1:m}\mid x)=\prod_{t=1}^{m}P(y_t\mid x,y_{<t})`,
    explanation: "En la generación autorregresiva se predice una pieza y se añade al contexto. Con la entrada x se predice «$». Con x y «$», se predice «180». Al pedir el punto ya se ve «$180». El paso t usa las piezas anteriores. Multiplicar las probabilidades de los m pasos da la probabilidad de la respuesta completa.",
    sources: [gpt, generacion],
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

  // 17:20–18:35 · Sesenta minutos de atención. La pausa no consume tiempo lectivo.
  {
    type: "image",
    kicker: "17:20 · De la ventana al estado",
    title: "¿Qué guardarías si solo pudieras leer una vez?",
    src: "images/08/u01/02-maleta-recurrencia.png",
    alt: "El aprendiz azul lleva una maleta que primero muestra una estrella y después otras figuras.",
    prompt: "El trigrama olvidó el inicio. Prueba otra regla. Lee «Se aprobaron $180.000… subtotal $225.000» y pasa una sola nota al siguiente lector. ¿Qué escribes?",
    caption: "En una red neuronal recurrente (RNN), esa nota es el estado, un vector de números. Cada paso combina la entrada nueva con el estado que recibió.",
    sources: [elman],
  },
  {
    type: "viz",
    kicker: "Marzo de 1990 · Elman · Memoria dinámica",
    title: "La misma lectura puede conservar o borrar la pista",
    viz: "uai08-state",
    fallback: "Tres pasos de aula, aprobación $180.000 → subtotal $225.000 → total $267.750. Una memoria copia la última cifra. Otra conserva la autorizada. Recorre ambas a mano sin saltarte pasos.",
    caption: "Sigue las tres cifras, primero guardando la más reciente y luego la autorizada. Estas reglas son nuestras. Una RNN aprende a actualizar su estado. En ambos casos, el tercer paso debe esperar al segundo.",
    sources: [elman],
  },
  {
    type: "prose",
    kicker: "Definición · Noviembre de 1997 · Hochreiter y Schmidhuber",
    title: "¿Cómo se protege una pista al llegar otra cifra?",
    paragraphs: [
      "Una LSTM (Long Short-Term Memory) es una red recurrente con una celda que puede conservar información durante muchos pasos.",
      "Una compuerta es un control aprendido. La de entrada regula cuánto se escribe. La de salida regula cuánto de la celda se muestra.",
      "Si ya guardaste «aprobado $180.000» y lees «subtotal $225.000», ¿qué compuerta limitarías para conservar el primer dato?",
    ],
    reveal: "Frenar la entrada puede proteger la aprobación. Ahora te pido también el subtotal. ¿Qué tendría que conservar una sola nota para contestar ambas preguntas?",
    sources: [lstm, historiaLSTM],
  },
  {
    type: "image",
    kicker: "17:30 · Cho y colaboradores · Prepublicación del 3 de junio de 2014",
    title: "Cho y sus colegas traducen con un resumen fijo",
    src: "images/08/u01/codificador-cho.svg",
    alt: "El codificador lee «orden», «aprobada» y fin. Su último estado c llega a cada paso del decodificador. El segundo paso usa también el estado previo y la salida «approved» para proponer «order».",
    prompt: "Traduce «orden aprobada» como «approved order». El codificador es una RNN que lee una pieza por vez. Al llegar al fin entrega su último estado c, un vector de tamaño fijo.",
    caption: "Otra RNN, el decodificador, recibe el mismo c en cada paso. Usa también su estado y la salida previa. Si al escribir «order» falta una pista, ¿puede releer el original?",
    sources: [cho],
  },
  {
    type: "image",
    kicker: "1 de septiembre de 2014 · Prepublicación · ICLR 2015",
    title: "¿Y si la nota pudiera cambiar con cada palabra?",
    src: "images/08/u01/03-hilos-atencion.png",
    alt: "El aprendiz conecta una posición a varias pistas con hilos. Uno de ellos llega a la estrella lejana.",
    prompt: "Para «approved» interesa «aprobada». Para «order» interesa «orden». Si conservas un estado por palabra, ¿a cuál volverías en cada paso?",
    caption: "En Bahdanau, la atención asigna pesos a esos estados y los mezcla en un resumen nuevo por paso. Ahora cada palabra puede usar una pista distinta.",
    sources: [alineacion],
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
    caption: "Fechas de prepublicación. Si una posición ya puede consultar a las demás, ¿cómo construirías sus representaciones sin esperar una a una? ¿Cómo indicarías el orden?",
    sources: [cho, alineacion, inversion],
  },
  {
    type: "image",
    kicker: "17:40 · Prepublicación del 12 de junio de 2017 · Vaswani y colaboradores",
    title: "Attention Is All You Need",
    src: "images/08/u01/rutas-transformer.svg",
    alt: "De abajo hacia arriba. El codificador procesa «orden aprobada». El decodificador consulta el prefijo «inicio, approved» y la entrada codificada para predecir la próxima pieza.",
    prompt: "Vaswani y colaboradores quitan la recurrencia. En cada capa, las posiciones consultan otras posiciones y una red procesa el resultado en cada una. Sigamos «approved» hasta «order».",
    caption: "En la autoatención, la pista viene de la misma secuencia. En la atención cruzada viene de la otra. ¿Qué flecha trae «orden» al lado inglés?",
    sources: [transformer],
  },
  {
    type: "table",
    kicker: "Figura 1 · El Transformer de traducción",
    title: "Para predecir «order» se hacen tres consultas",
    headers: ["Dónde", "Qué puede mirar", "Para qué sirve aquí"],
    rows: [
      ["Codificador", "Autoatención sobre toda la entrada.", "Relacionar «orden» con «aprobada»."],
      ["Decodificador", "Autoatención causal sobre la salida escrita.", "Usar «approved» sin ver la respuesta «order»."],
      ["Decodificador", "Atención cruzada a la entrada codificada.", "Recuperar la pista «orden» en español."],
    ],
    caption: "Al entrenar conocemos el texto y calculamos sus filas en paralelo, ocultando el futuro. Al generar, «approved» tiene que existir para usarlo. ¿Y si la orden y la respuesta van en una única secuencia?",
    sources: [transformer],
  },
  {
    type: "prose",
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
    reveal: "Regresemos a GPT. Al llegar a «$», tanto la autorización como el subtotal son visibles. ¿Cómo se reparte la atención?",
    sources: [gpt, bert],
  },
  {
    type: "viz",
    kicker: "17:50 · Una cabeza de atención · Ejemplo de aula",
    title: "Cambia la pregunta y conserva la misma orden",
    viz: "uai08-query",
    fallback: "Subtotal $225.000 y aprobación $180.000. Sus claves son 0 y ln 2. Sus valores son 4 y 10. Para consultar la aprobación usamos Q igual a 1. El reparto es un tercio y dos tercios. Con Q igual a −1 los pesos se invierten. Con Q igual a 0 hay empate. Reconstruye cada mezcla.",
    caption: "La cabeza compara una consulta Q con la clave K de cada pista. Esa comparación determina cuánto pesa el valor V en la mezcla. La red calcula esos vectores. Aquí cada uno tiene una sola coordenada, elegida para el ejemplo. ¿Qué cambia al pedir el subtotal?",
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
    kicker: "Teoría",
    title: "La máscara excluye el futuro antes de calcular los pesos",
    latex: String.raw`\operatorname{softmax}_{\rm fila}\!\left(\frac{QK^{\mathsf T}}{\sqrt{d_k}}+M\right)V`,
    explanation: "El producto escalar suma los productos de coordenadas correspondientes. QKᵀ lo calcula para cada consulta y cada clave. Si hay n posiciones, Q y K tienen n filas de ancho dₖ. La raíz de dₖ modera los puntajes. La máscara M suma 0 para permitir o −∞ para bloquear. Softmax da una tabla de n por n pesos. Cada fila mezcla los n valores y conserva su ancho dᵥ.",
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

  // 18:15–19:15 · La fila, el costo y la posición.
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — ¿Puede influir un dato que quedó fuera?",
    prompt: "18:15 · Recupera tu predicción. En la fila 2, la consulta vale 1 y las claves son 0, ln 3 y 9. Aplica la máscara, calcula las tres exponenciales y normaliza. Combina los valores 2, 6 y 100. Guarda los pesos y su suma antes de ejecutar Python.",
  },
  {
    type: "viz",
    kicker: "18:20 · En parejas · Visibilidad",
    title: "¿Qué se vuelve visible al cambiar de fila?",
    viz: "uai08-mask",
    fallback: "Dibuja tres columnas. Fila 1 → solo la primera. Fila 2 → primera y segunda. Fila 3 → las tres. Repite en la fila 2 sin máscara. Una posición permitida puede recibir muy poco peso.",
    caption: "La máscara decide quién puede participar. El puntaje decide con qué peso. Pasa de la fila 2 a la 3 y vuelve a la 2. Al retirar la máscara, ¿por qué hay que recalcular también los pesos de las dos primeras posiciones?",
    sources: [cabeza],
  },
  {
    type: "terminal",
    kicker: "Práctica",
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
    caption: "El sesgo es un ejemplo de aula. Vaswani añade señales de posición a la entrada. La máscara causal ya distingue qué parte del texto puede consultar cada fila.",
    sources: [posicion],
  },
  {
    type: "prose",
    kicker: "18:30 · ¿Qué demuestra el ejemplo?",
    title: "Una pista llega en un paso. ¿Cuánto cuesta?",
    paragraphs: [
      "Con recurrencia, el dato de aprobación pasa por los estados intermedios. Con atención densa, la última posición puede consultarlo directamente. Dibuja ambas rutas.",
      "Pasar de 4 a 8 posiciones lleva la matriz de 16 a 64 celdas. Al contar solo pares causales se pasa de 10 a 36. A ancho fijo, el trabajo por pares crece cuadráticamente.",
    ],
    reveal: "Google destaca el paralelismo. Para medir velocidad hace falta cronometrar. Para explicar una respuesta hace falta intervenir. ¿Cuántas posiciones ocupa en realidad una orden?",
    sources: [posicion, blog],
  },
  {
    type: "prose",
    kicker: "Volvamos al vocabulario · De 2003 a 2015",
    title: "¿Cuántos tokens ocupa una palabra nueva?",
    paragraphs: [
      "Bengio y colaboradores aprendían un vector por palabra en una ventana fija. ¿Qué vector usar si «autoatención» nunca apareció? Las subpalabras permiten combinar piezas conocidas para formar palabras nuevas.",
      "En 2015, Sennrich y colaboradores adaptaron la codificación por pares (BPE) a la traducción. Se fusiona el par vecino más frecuente y se vuelve a contar. Así «t» y «o» pueden formar «to».",
    ],
    reveal: "En la práctica partimos de bytes. Una letra con tilde puede ocupar varios. ¿Qué piezas de «$180.000» se juntaron?",
    sources: [bengio, bpe, tokens],
  },
  {
    type: "table",
    kicker: "A · Dos representaciones locales de $180.000",
    title: "Recuperamos la misma cifra con menos piezas",
    headers: ["Tokenizador", "IDs en orden", "Piezas"],
    rows: [
      ["Bytes · v1", "36, 49, 56, 48, 46, 48, 48, 48", "$  1  8  0  .  0  0  0"],
      ["BPE de aula · v1", "36, 275, 46, 263", "$  |  180  |  .  |  000"],
    ],
    caption: "Tras 64 fusiones, «180» tiene un solo ID. El precio de leer el monto puede bajar. Pero un programa que cuenta piezas numéricas para contar dígitos acaba de cambiar su respuesta. ¿Dónde falla esa regla?",
    sources: [tokens],
  },
  {
    type: "terminal",
    kicker: "A · 15 minutos en pareja, incluida la explicación",
    title: "¿La orden cuesta menos? ¿Todavía se lee completa?",
    lines: ["python3 labs/08/u01/laboratorio.py a"],
    caption: "A · Calcula el costo de mil copias de OC-2041 a 2 CLP por mil tokens de entrada, tarifa ficticia. Revisa folio, fecha y montos. En dos órdenes breves equivalentes en español e inglés, intenta copiar el total leyendo solo 48 tokens. Repite sin recorte. ¿Qué explica la diferencia?",
    sources: [tokens],
  },
  {
    type: "prose",
    kicker: "18:50 · Ventana y caché",
    title: "Una cosa es conservar la pista y otra usarla",
    paragraphs: [
      "La ventana de contexto limita cuántos tokens están disponibles. Si el recorte elimina la aprobación, ninguna cabeza puede consultar directamente ese fragmento.",
      "La caché KV guarda las claves y los valores de las posiciones previas en cada capa. Al añadir «$» a la respuesta se calculan los nuevos y se reutilizan los de la orden. El ahorro de cálculo exige memoria que crece con la longitud.",
    ],
    reveal: "La nueva consulta puede mirar las pistas guardadas y su propia posición. ¿Podría equivocarse aunque la orden entera cupiera en la ventana?",
    sources: [cache, posicion],
  },
  {
    type: "viz",
    kicker: "B · Una segunda orden, P01 · Simulación",
    title: "¿Importa dónde ponemos la aprobación?",
    viz: "uai08-position",
    fallback: "Secuencia fija de distractores: folio, fecha, borrador, copia. Inserta «Total aprobado $10.540.» en el lugar 1, 3 o 5. Tapa los tres bloques interiores y vuelve a leer. Después destápalos todos.",
    caption: "En P01 compiten un borrador y un total aprobado. Mueve solo la aprobación entre cinco bloques. Un lector consulta los extremos y otro lee todo. Antes de cambiar de lector, predice cuál fallará en el centro y por qué.",
  },
  {
    type: "terminal",
    kicker: "B · 25 minutos en pareja, incluida la discusión",
    title: "Para aislar la posición, conserva las repeticiones",
    lines: ["python3 labs/08/u01/laboratorio.py b"],
    caption: "«A A B» y «A B B» miden lo mismo, pero repiten pistas distintas. El multiconjunto de IDs conserva cuántas veces aparece cada pieza. Verifica que coincida en las tres entradas. Registra acierto y cita por posición. ¿Dónde pondrías la aprobación?",
  },
  {
    type: "prose",
    kicker: "6 de julio de 2023 · Prepublicación · TACL 2024",
    title: "¿El fallo estaba en la regla o en el modelo?",
    paragraphs: [
      "Nuestro lector de extremos omite el centro por diseño. En cambio, Liu y colaboradores movieron una pista en contextos largos y midieron modelos reales. En varias condiciones, los aciertos cayeron en el centro.",
      "La figura 1 del artículo muestra diferencias entre modelos. Antes de rediseñar la orden comprueba si hubo recorte, mantén la plantilla y revisa los IDs del motor.",
    ],
    reveal: "Propón un orden si falla el centro y otro si empatan. Si el lector sí encuentra la aprobación, ¿qué podría llevarlo a escribir el borrador?",
    sources: [liu],
  },

  // 19:15–20:15 · Decodificar durante 40 min y comenzar escalamiento.
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Si leyó la aprobación, ¿por qué copió el borrador?",
    prompt: "19:15 · P01 contiene «Borrador $10.450. Total aprobado $10.540.». Decide por tu cuenta si conviene tomar siempre la continuación más probable o sortear entre varias. ¿Elegirías lo mismo para proponer tres títulos?",
  },
  {
    type: "prose",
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
    reveal: "Ambos montos de P01 empiezan por «$10.». En los tokenizadores de aula, el paso siguiente separa «4» de «5». Si «4» recibe el mayor puntaje, la regla voraz empieza a copiar el borrador.",
    sources: [generacion, nucleo],
  },
  {
    type: "equation",
    kicker: "Del puntaje a la probabilidad · Cuatro alternativas de aula",
    title: "La temperatura regula cuánto domina una opción",
    latex: String.raw`P_T(i)=\frac{\exp(z_i/T)}{\sum_{j=1}^{4}\exp(z_j/T)},\quad T>0`,
    explanation: "Los puntajes z son los logaritmos naturales de 0,60, 0,25, 0,10 y 0,05. Con T igual a 1 recuperas esas probabilidades. Con T igual a 2 se acercan los puntajes y el sorteo se reparte más. El máximo sigue siendo el mismo. Algunas interfaces llaman T igual a 0 a elegir el máximo. Es una convención, pues dividir por cero es indefinido.",
    sources: [generacion, nucleo],
  },
  {
    type: "prose",
    kicker: "22 de abril de 2019 · Prepublicación · ICLR 2020",
    title: "¿Cuántas opciones entran al sorteo?",
    paragraphs: [
      "Holtzman y colaboradores estudiaron la repetición en texto abierto. Su muestreo por núcleo, o top-p, permite descartar una larga cola de continuaciones poco probables.",
      "Después de aplicar la temperatura, ordena las opciones de mayor a menor. Suma hasta alcanzar o superar p por primera vez. Conserva ese grupo y divide cada probabilidad por la masa retenida.",
    ],
    reveal: "Anticipa el tamaño del núcleo con las cuatro opciones. Prueba T = 1 y p = 0,80. Luego sube solo T a 2. Vuelve al inicio y sube solo p a 0,90.",
    sources: [nucleo],
  },
  {
    type: "viz",
    kicker: "19:25 · C · Simulación de cuatro respuestas completas",
    title: "En P01, el borrador parte como favorito",
    viz: "uai08-nucleus",
    fallback: "En P01, A copia la primera cifra monetaria, B busca la aprobación, C se abstiene y D responde en prosa. Sus probabilidades iniciales son 0,60, 0,25, 0,10 y 0,05. Comienza con T = 1 y p = 0,80. Cambia solo T a 2. Vuelve al inicio y sube solo p a 0,90. Marca el primer cruce y renormaliza.",
    caption: "En un modelo se elige un token por paso. Para aislar el sorteo usamos cuatro respuestas enteras. A copia la primera cifra monetaria y B busca «Total aprobado». ¿En qué casos puede salir el borrador? ¿Qué cambia al subir T o p?",
    sources: [nucleo],
  },
  {
    type: "terminal",
    kicker: "C · Comparación en parejas",
    title: "¿Repetir la respuesta significa acertar?",
    lines: ["python3 labs/08/u01/laboratorio.py c"],
    caption: "Guarda las masas acumuladas y la distribución final. En P01 cuenta salidas distintas y aciertos sobre tres intentos. Las semillas 0, 1 y 2 permiten repetir los sorteos en el mismo entorno. Un cambio de motor, versión o plantilla puede cambiar el resultado. ¿Qué verificarías aunque las tres salidas coincidieran?",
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
    kicker: "C · Auditoría en parejas",
    title: "¿Pasaría esta respuesta los tres controles?",
    examples: [
      { label: "P01", before: "Folio F-018. Fecha 07/06/2027. Borrador ", focus: "$10.450", after: ". Total aprobado $10.540." },
      { label: "Simulación", before: "{\"folio\":\"F-018\", \"fecha\":\"07/06/2027\", \"monto\":\"", focus: "$10.450", after: "\"}" },
    ],
    paragraphs: [
      "En parejas, revisen sintaxis, esquema y respaldo de cada valor. Localicen la frase que decide el caso. Si falta la aprobación, el campo debe quedar en null y pasar a revisión.",
    ],
    reveal: "La cifra del borrador sí aparece en el documento. Lo que falla es la relación entre la cifra y la etiqueta. Si cambiar el sorteo no enseña esa relación, ¿qué se aprende al entrenar?",
    sources: [json],
  },
  {
    type: "prose",
    kicker: "19:55 · Del error en una orden a la pérdida media",
    title: "¿Entrenar un modelo mayor resolvería ese error?",
    paragraphs: [
      "Durante el entrenamiento se ajustan números llamados parámetros. Se busca que el modelo dé más probabilidad al token observado. Si le asignó 0,2, la sorpresa es mayor que si le asignó 0,8.",
      "Esa sorpresa se mide con la pérdida, el negativo del logaritmo natural de la probabilidad, en nats. Las leyes de escalamiento describen cómo cambia la pérdida media con el tamaño, los datos y el cómputo.",
    ],
    reveal: "Con un presupuesto fijo, usar más parámetros por token deja menos operaciones para leer datos. ¿En qué conviene gastar la siguiente operación?",
    sources: [kaplan, chinchilla],
  },
  {
    type: "equation",
    kicker: "Presupuesto de entrenamiento · Modelo denso",
    title: "Dos maneras de gastar el mismo presupuesto",
    latex: String.raw`C\approx 6ND`,
    explanation: "En un modelo denso, N cuenta parámetros sin la tabla de entrada y D cuenta tokens de entrenamiento. Estimamos seis operaciones de punto flotante (FLOP) por parámetro y token entre el avance y el cálculo de gradientes. A usa 1.000 millones de parámetros y 20.000 millones de tokens. B duplica N y reduce D a la mitad. Calcula el costo de ambos. ¿Será igual su pérdida?",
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
    caption: "Una curva IsoFLOP compara tamaños a igual cómputo. El mínimo señala el reparto con menor pérdida estimada. Eleva cuatro a cada exponente para obtener los multiplicadores de N y D.",
    sources: [kaplan, chinchilla],
  },
  {
    type: "viz",
    kicker: "Hasta las 20:15 · Curva reconstruida con el ajuste de 2022",
    title: "Más grande puede significar menos entrenado",
    viz: "uai08-loss",
    fallback: "Eje horizontal N en miles de millones de parámetros, de 0,5 a 4. Eje vertical en nats por token. A cómputo fijo, para N de 0,5, 0,75, 1, 2 y 4 se estiman 2,580, 2,575, 2,580, 2,621 y 2,701. Valores calculados con la ec. 10.",
    caption: "Elige A y B. Al moverte a la derecha, ¿qué pasa con los datos que puedes pagar? La curva reconstruye un ajuste publicado con coeficientes redondeados. Guarda tus dos presupuestos e hipótesis durante la pausa de 20:15 a 20:30.",
    sources: [ajuste, deepmind],
  },

  // 20:30–21:30 · Resolver la decisión y reunir evidencia.
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — ¿Qué modelo probarías con las órdenes?",
    prompt: "20:30 · Recupera tu elección y defiéndela individualmente. La curva estima pérdida media. ¿Qué necesitas medir para saber si un modelo más pequeño distingue una aprobación de un borrador?",
  },
  {
    type: "terminal",
    kicker: "20:30–20:45 · Escalamiento en equipo",
    title: "La curva orienta qué medir primero",
    lines: ["python3 labs/08/u01/laboratorio.py escala"],
    caption: "Contrasta los FLOP, las pérdidas estimadas y los multiplicadores al cuadruplicar el cómputo. Para validar la curva compara pérdidas observadas con el mismo texto y tokenizador. Para decidir sobre pagos, mide errores de aprobación en órdenes nuevas.",
    sources: [ajuste, chinchilla],
  },
  {
    type: "prose",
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
    reveal: "Para decidir, suma la revisión humana al costo de servir y comprueba qué errores pasarían inadvertidos. Volveremos a estos costos en las unidades 4 y 5.",
    sources: [chinchilla, cache],
  },
  {
    type: "table",
    kicker: "20:45 · Laboratorio integrador · 20 minutos en equipo",
    title: "Volvamos al primer monto que anotaste",
    headers: ["Decisión", "Qué recuperar", "Qué entregar"],
    rows: [
      ["A · ¿Se recortó la orden?", "Revisa piezas y reconstrucción.", "Costo, error al contar y copia con y sin recorte."],
      ["B · ¿Dónde estaba la pista?", "Comprueba longitud y frecuencias de IDs.", "Aciertos, citas y orden propuesto."],
      ["C · ¿Qué se eligió?", "Contrasta máximo y muestreo.", "Configuración y variación entre intentos."],
    ],
    caption: "En OC-2041, distingue la línea autorizada del subtotal y del total con IVA. Vuelve a tu predicción de las 17:12. ¿Qué hipótesis podrías poner a prueba con las tres órdenes piloto?",
  },
  {
    type: "terminal",
    kicker: "Entregable",
    title: "Una línea base para reconocer el próximo error",
    lines: [
      "python3 labs/08/u01/laboratorio.py pilotos --temperatura 1 --top-p 0.8",
      "python3 labs/08/u01/laboratorio.py pilotos --voraz",
    ],
    caption: "La línea base es el resultado con el que compararás un cambio. P01 tiene un borrador, P02 otro folio y P03 una solicitud. Guarda linea-base.csv y registro.json con tres intentos por caso, versión, parámetros, salidas, aciertos y citas. Reserva documentos distintos para evaluar.",
  },
  {
    type: "prose",
    kicker: "21:05 · Revisión cruzada · 15 minutos",
    title: "¿Fue el sorteo o fue la regla para buscar el monto?",
    paragraphs: [
      "En la simulación, A copia la primera cifra monetaria. Con P01 encuentra el borrador. Compara el mismo intento al exigir a A que busque «Total aprobado».",
      "Intercambia tablas con otro equipo. Propón dos explicaciones y cambia solo la regla. Añade la opción --regla etiqueta. Mantén los documentos, la configuración y las semillas.",
    ],
    reveal: "Si se sorteó la misma letra y cambió el monto, cambió el modo de leerlo. Esa prueba explica el simulador. ¿Qué prueba necesitarías para atribuir el error de un modelo real?",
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
    examples: [
      { label: "Una clase de letra", before: "Miramos ", focus: "la letra anterior", after: " y contamos transiciones." },
      { label: "Una terminación", before: "Volvimos a ", focus: "«orden» o «pago»", after: " para elegir la vocal." },
      { label: "Una cifra", before: "Buscamos ", focus: "qué se autorizó", after: ", incluso si otra cifra era más probable." },
    ],
    paragraphs: [
      "La atención abre una ruta a la pista. La decodificación elige la continuación. La decisión de usarla exige comprobar la evidencia. ¿Qué parte de tu explicación calculaste y cuál solo simulaste?",
    ],
    reveal: "Próxima clase · Si la aprobación falta, ¿cómo aprende un modelo a seguir la instrucción de abstenerse?",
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
