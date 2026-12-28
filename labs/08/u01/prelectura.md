# ¿Cuánto pasado necesitamos para predecir el futuro?

**UAI · Magíster en Inteligencia Artificial · Curso 08 · Guía autónoma de la clase 1**

Completa «La orden fue aprobad_» y «El pago fue aprobad_». Tapa todo salvo «ad». ¿Cambiarías tu apuesta? Una máquina que cuenta terminaciones recibe la misma pista dos veces. Tus ojos pudieron volver al sujeto. La clase investiga qué operaciones permiten a un modelo hacer algo parecido y cuánto cuesta consultar más pasado.

## Antes de la jornada

Reserva una primera pasada de 35 minutos autónomos, como estimación. Dedica 5 a las tres preguntas iniciales, 20 a los ejercicios de prelectura y 10 al entorno y las fechas de la orden de compra. Si estudias sin asistir, recorre luego los cuatro bloques de la [guía de laboratorio](README.md) al ritmo que necesites y entrega la [hoja](hoja.md) junto con las corridas.

- Si observas los pares CV, CC y CV, ¿cuál es la frecuencia de V entre las letras que siguen a C? Comprueba que el denominador cuenta oportunidades y no letras aisladas.
- Una función Python recibe una lista de probabilidades. ¿Cómo verificarías que suman uno sin comparar decimales con igualdad estricta? Revisa `math.isclose` si lo necesitas.
- ¿Qué diferencia hay entre un objeto JSON sin la clave `monto`, uno con el valor `null` y uno con el texto `"null"`? Relee la consigna antes de elegir.

**Ejercicios de prelectura.** Usa la [lectura continua](https://ljofreflor.github.io/prompt-engineer-course/cursos/08-genai-llms/u01/clase/?lectura) o los ejemplos de esta guía.

1. En las láminas 8 y 9 reconstruye el 42 de la tabla de Márkov. Explica qué denominador necesitas para estimar la frecuencia de una vocal tras dos vocales. Reserva seis minutos.
2. En 25 y 26 calcula cuánto queda de 6 si conservas la mitad y añades 1. Explica qué compuerta limita la escritura. Reserva cinco minutos.
3. En 27 y 28 distingue el ID del vector que recupera. Repite la primera actualización de «azul» con el apartado «¿Cómo se aprende?». Si el dato observado fuera «gris», ¿qué puntaje aumentaría? Reserva nueve minutos.

**Preparación del entorno.**
- Haz la comprobación de entorno de la guía. En el campo `texto` de [OC-2041](../ordenes/oc-2041.json) localiza dos posibles fechas. Anota el criterio para distinguirlas. No consultes los resultados de la práctica todavía.

Para consultas posteriores, conserva las láminas 15–17 (segmentación), 24 (memoria paso a paso), 29–30 (palabras y contexto), 32 (resumen fijo), 37 (una capa del Transformer), 39 (GPT y BERT), 41 (consultas) y 43 (ecuación de atención).

El programa tiene 28 horas lectivas en siete sesiones, 92 autónomas y 4 créditos. La línea base de hoy es formativa. Los talleres de U3, U5 y U6 pesan juntos 30 %, la prueba escrita individual 25 %, el proyecto grupal 40 % y la participación 5 %. El programa establece asistencia mínima de 75 % presencial y 60 % híbrida o en línea. Los atrasos mayores a 15 minutos cuentan como inasistencia. Consulta el programa y a la coordinación para el calendario y las normas completas.

## Una ruta para estudiar sin grabación

### 1 · De las letras a una predicción

En 1913, Márkov contó vocales y consonantes en 20.000 letras de *Eugenio Oneguin*. De ellas, 8.638 eran vocales. En el texto completo de esa muestra, ¿por qué apostarías por consonante? Después de responder, contrasta tu apuesta con la que harías si la letra anterior fuera una consonante. Usa los recuentos de [Márkov, traducción de 2006, pp. 594 y 596](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf#page=6). Al clasificar letras como C y V se pueden contar dependencias y se pierde la identidad de cada letra.

**La tabla y los tríos.** En las [páginas 592–593](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf#page=3), cada centena se escribe en un cuadrado de 10 × 10. En la primera centena hay seis vocales en las columnas 1 y 6 juntas. Al agregar los cinco pares de columnas hay 42. En cinco centenas hay 42 + 46 + 40 + 44 + 43 = 215. Por economía de espacio, el último número de la tabla es 215 − 200 = 15. Esa tabla no informa cuántas vocales fueron consecutivas.

Para eso hay otro conteo. Busca «vowel, vowel, vowel» en la [página 597](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf#page=7). Márkov informa 115 VVV y 505 CCC. Divide por 1.104 VV y 3.827 CC y estima 10,4 % de V tras VV y 13,2 % de C tras CC. Son **trigramas de clases**. «ada» y «ado» son **trigramas de letras** que en la clasificación de Márkov se ven iguales, VCV. Los ejemplos de Finanzas son nuestros.

En 1948 Shannon generó aproximaciones al inglés con estadísticas de distinto orden. En 1951 midió predicciones de lectores. Reconstruimos la pregunta en español con datos distintos.

Un **token** es una unidad del vocabulario, representada por un identificador. El prefijo contiene la entrada disponible y lo que ya se emitió. La generación **autorregresiva** calcula una distribución para el token que sigue, elige uno y lo agrega al prefijo. La probabilidad de una secuencia ordenada se obtiene multiplicando las probabilidades condicionales sucesivas. Si el primer paso tiene probabilidad 0,5 y el segundo, dado el primero, 0,4, la ruta tiene probabilidad 0,2. Eso no es la probabilidad de que el monto esté autorizado.

Un **trigrama** es una secuencia de tres unidades. Un modelo de trigramas usa dos para predecir la tercera. Una tabla de orden n puede necesitar hasta |V|ⁿ⁻¹ historias para un vocabulario V. Al aumentar n, muchos contextos apenas se observan. El suavizado redistribuye probabilidad y el [respaldo a órdenes menores](https://doi.org/10.1109/ICASSP.1995.479394) permite aprovechar historias más cortas. Ninguna de esas operaciones vuelve visible por sí sola un sustantivo que quedó fuera de la ventana. Este límite describe la tabla de aula.

**¿Cómo hacer que una pista siga presente?** Una **red neuronal recurrente (RNN)** lee la entrada en orden y combina cada pieza con un estado anterior. El estado es una lista de números, o vector. Si ese vector se actualiza con el último monto visto, pasará de $180.000 a $225.000. Si se actualiza solo frente a una aprobación, puede conservar $180.000. Son reglas inventadas para la comparación. Una red aprende la actualización durante el entrenamiento.

**¿Qué es una LSTM?** LSTM significa *Long Short-Term Memory*. Es una red recurrente que distingue la memoria interna de lo que muestra en cada paso. Una **celda** permite que cierta información perdure. Una **compuerta** regula cuánto pasa, como una llave que puede quedar parcialmente abierta. La de entrada controla cuánto escribir y la de salida, cuánto exponer. La señal guardada es numérica. La maleta ilustra su función, sin suponer que contiene una copia literal del documento.

Prueba con la orden. Al leer «aprobado $180.000» se podría admitir una señal y reducir después la escritura al encontrar «subtotal $225.000». ¿Qué habría que exponer al preguntar por el monto aprobado? [Hochreiter y Schmidhuber, 1997](https://doi.org/10.1162/neco.1997.9.8.1735) introdujeron las compuertas de entrada y salida. La compuerta de olvido que regula cuánto del estado anterior se retiene llegó más tarde. [Greff et al., §III](https://arxiv.org/pdf/1503.04069#page=3) reconstruyen el cambio.

En 2003, [Bengio et al., §2](https://www.jmlr.org/papers/v3/bengio03a.html) mostraron cómo aprender vectores de palabras y generalizar entre contextos semejantes. Su ventana seguía siendo de longitud fija. Una representación que relaciona «resmas» y «papel» ayuda a manejar palabras parecidas. ¿Qué ocurre si la autorización está fuera de la ventana?

#### De la letra a la palabra y a las piezas

Shannon ya alterna letras y palabras en [1948, §3](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf). Elegir palabras reduce el número de pasos, pero exige decidir qué hacer con términos nuevos. En 2015/16, [Sennrich et al.](https://aclanthology.org/P16-1162/) adaptaron BPE a la traducción con subpalabras. Una vez aprendidas las fusiones, el mismo vocabulario puede representar muchas palabras nuevas. En el BPE sobre bytes del laboratorio, los 256 bytes iniciales permiten reconstruir cualquier texto UTF-8.

**Un ID elige una fila.** Con [tiktoken](https://github.com/openai/tiktoken) y `o200k_base`, `"casa"` da [66, 5643], `"Casa"` da [72701] y `" casa"` da [10859]. Un token puede incluir el espacio. El ID 10859 no describe una vivienda. Permite consultar la fila 10859 de una matriz de parámetros. Dos modelos pueden compartir la numeración y aprender matrices diferentes.

**¿Cómo se aprende?** En el modelo de aula solo hay dos opciones tras « casa», «azul» y «gris». Para hacer la cuenta usamos la fila directamente como dos puntajes. La función *softmax* eleva e a cada puntaje y divide por la suma. Con (0, 0), las probabilidades son (0,5, 0,5). Vemos «azul». La pérdida es el negativo del logaritmo natural de su probabilidad. Su gradiente respecto de los puntajes es la predicción menos el objetivo (1, 0), es decir (−0,5, 0,5). Restarlo con tasa 1 deja (0,5, −0,5). La nueva probabilidad de «azul» es 1/(1 + exp(−1)) ≈ 0,731. El ejercicio ajusta una sola fila a un caso. Un Transformer propaga el error por muchas capas hasta la tabla de entrada.

**¿Qué aporta word2vec?** La idea de aprender vectores con una tarea de predicción ya estaba en Bengio. En [Mikolov et al., 2013, figura 1](https://arxiv.org/abs/1301.3781), CBOW usa las palabras vecinas para predecir el centro y skip-gram aprende a predecir vecinos desde la palabra central. [GloVe (2014)](https://aclanthology.org/D14-1162/) aprovecha recuentos globales de coaparición. Estas tareas pueden acercar palabras que comparten contextos. La analogía «rey − hombre + mujer ≈ reina» es una hipótesis empírica sobre vecinos del vector resultante. No es una identidad algebraica. Un modelo causal puede aprender sus propios embeddings y luego transformar cada fila a partir del prefijo.

#### ¿Hay invarianza de representación?

Fija el texto, su orden, el contexto y el modelo. Cambia solo los cortes.

| Qué comparas | Prueba | Alcance |
| --- | --- | --- |
| Texto reconstruido | `g(a,b) = a + b` concatena cadenas. `g("c","asa") = g("casa","") = g("","casa")`. | La cadena vacía es neutra. Una cadena de un espacio cambia el texto. |
| IDs | Tokenizar después de unir da [66, 5643]. Tokenizar «ca» y «sa» por separado da [3743, 4578]. | Las dos listas se decodifican como «casa». La segunda es una segmentación alternativa válida. |
| Vectores | En la tabla inventada de `representaciones.py` las sumas son (1, 1) y (3, 1). | Un solo contraejemplo descarta la garantía para tablas sin restricciones. Los vectores reales de esos tokens no se midieron. |
| Predicción | Con el mismo vocabulario de salida, compara la distribución siguiente tras cada lista. | Una misma opción ganadora puede ocultar probabilidades distintas. Con vocabularios distintos hay que acordar un evento común, como generar la misma cadena. |

**Una garantía por construcción.** Si T tokeniza de forma determinista y H es una función vectorial fija, `G(a,b) = H(T(g(a,b)))` entrega el mismo vector para cualquier corte del mismo texto. Se obtiene la garantía al volver a unir antes de tokenizar. El desafío científico es qué ocurre si entregamos directamente al modelo las dos secuencias diferentes. Para comparar estados de distinta longitud hay que definir qué fila o agregación se compara, por ejemplo la última posición de la misma capa al terminar la palabra.

**Qué ha medido la investigación.** [Kudo (2018)](https://aclanthology.org/P18-1007/) y [BPE-Dropout (2020)](https://aclanthology.org/2020.acl-main.170/) exponen al modelo a más de una segmentación. [Wang et al. (2021)](https://aclanthology.org/2021.naacl-main.40/) penalizan diferencias entre las distribuciones de salida. [Chai et al. (2024), figura 1](https://aclanthology.org/2024.findings-emnlp.86.pdf) informan similitud coseno de 0,21 entre el embedding de «assignment» y la suma de «assign» y «ment». Ese dato distingue vectores en un ejemplo. [Peng et al. (2025), §3](https://aclanthology.org/2025.emnlp-main.1146/) comparan la geometría de palabras completas y composiciones de subpalabras a través de capas. La robustez aprendida se evalúa con datos. Una igualdad para todos los cortes requiere una propiedad adicional del sistema.

### 2 · ¿Qué pasa del codificador al decodificador?

En [Cho et al., 2014, figura 1 y §§2.1–2.3](https://arxiv.org/abs/1406.1078), el **codificador** es la red recurrente que transforma una secuencia de longitud variable en un vector de longitud fija. El **decodificador** es otra red recurrente que toma ese resumen como contexto para generar una secuencia. Traza este ejemplo de aula, inspirado en la traducción de frases.

1. Lee «orden» junto al estado inicial. Combina la primera representación con «aprobada». Al leer la señal de fin, conserva el estado final, llamado **c**. Un vector de tamaño fijo contiene la misma cantidad de números tanto para dos palabras como para veinte. Sus valores sí dependen de la frase.
2. Para producir «approved», el decodificador parte de la señal de inicio y de **c**. Para proponer «order» usa su estado anterior, la pieza «approved» y el mismo **c**. El número de palabras de llegada puede diferir del de partida. En el artículo se estudia también cómo puntuar pares de frases dentro de un sistema de traducción.
3. Añade el monto y dos distractores a la frase. Pide a alguien que genere la salida a partir de una sola nota. Si esa nota omitió el monto, el decodificador carece de una ruta directa a la palabra original. Esta limitación puede aparecer incluso si algunas frases cortas se traducen bien.

**La unidad de Cho por dentro.** La compuerta de actualización combina estado previo y una propuesta nueva. La de reinicio regula cuánto del pasado interviene al construir la propuesta. Por ejemplo, en una coordenada, conservar el 75 % de un estado de valor 4 y tomar el 25 % de una propuesta de valor 8 da 5. Es la mezcla de la ecuación 7 con números de aula. Esta unidad recurrente con compuertas, conocida como GRU, tiene una estructura distinta de la celda LSTM.

**¿Cómo recuperar una pista concreta?** [Bahdanau et al., §3](https://arxiv.org/abs/1409.0473) conservan representaciones de las posiciones de entrada. El estado anterior del decodificador se compara con cada representación de entrada. Los puntajes se convierten en pesos que suman uno. La mezcla resultante y la palabra anterior intervienen en la actualización del estado. Solo entonces se elige la palabra siguiente. En la lámina 34, tras escribir «approved», predice qué posición pesará más antes de revelar el resultado. La construcción de los estados sigue siendo recurrente. El [Transformer de 2017](https://arxiv.org/pdf/1706.03762) sustituye la cadena por atención y redes por posición. Su codificador relaciona piezas de entrada. Su decodificador consulta las salidas previas y, por atención cruzada, la entrada codificada. GPT conserva la generación causal. BERT aprende a reconstruir posiciones ocultas con contexto a ambos lados.

Una cabeza es una operación de consulta y mezcla. La **consulta** describe qué se busca, la **clave** ofrece una señal de coincidencia y el **valor** aporta información para combinar. Una máscara causal excluye posiciones futuras. La función *softmax* transforma los puntajes permitidos en pesos positivos que suman uno. Con dos puntajes iguales, los valores 4 y 10 aportan la mitad cada uno. La salida 7 es una representación intermedia. Faltan capas y la proyección al vocabulario para obtener probabilidades de tokens.

Una ruta directa puede unir dos posiciones distantes en una capa. La atención densa relaciona todos los pares, de modo que duplicar la longitud cuadruplica las celdas de la matriz completa. Durante la generación, la caché conserva claves y valores anteriores para reutilizarlos. Una **ventana de contexto** limita las posiciones disponibles, mientras que el éxito al recuperar una pista dentro de ella es una cuestión experimental. **Prueba** conservar las unidades de entrada, incluidas sus repeticiones, y mover una sola frase. ¿Qué otra explicación queda si una posición falla una sola vez?

#### Cómo leer la figura 1 de *Attention Is All You Need*

Como ampliación, abre el capítulo 7 de Jurafsky y Martin y sigue las flechas que parten del texto ya leído. Empieza con «orden aprobada» y la traducción a medio hacer, «approved ___». En este dibujo didáctico usamos una palabra por ficha. Sigue primero una sola predicción en la [figura 1, página 3 del artículo](https://arxiv.org/pdf/1706.03762#page=3). Las flechas van de abajo hacia arriba.

| Paso | Dónde mirar | Qué ocurre en el ejemplo |
| --- | --- | --- |
| 1 · Preparar | Abajo, *Input Embedding* y *Positional Encoding* | Cada ID permite buscar un vector. Se suma una señal de posición para distinguir el orden de las fichas. |
| 2 · Leer | Izquierda, *Multi-Head Attention* | «orden» y «aprobada» pueden consultarse mutuamente. El codificador deja dos representaciones disponibles. |
| 3 · Tapar | Abajo a la derecha, *Outputs (shifted right)* y *Masked Multi-Head Attention* | El decodificador recibe «inicio, approved». Durante el entrenamiento se desplaza el destino una posición y se oculta el futuro. Para acertar «order» no se puede leer «order» de antemano. |
| 4 · Cruzar | Flechas de izquierda a derecha, hacia la atención intermedia | La consulta sale del lado inglés. Las claves y valores vienen de la fuente española. Tapar esas flechas deja al decodificador sin acceso a la fuente. |
| 5 · Elegir | Arriba a la derecha, *Linear* y *Softmax* | La última representación del decodificador da un puntaje por token. Se convierten en probabilidades. Una regla de decodificación elige «order» en nuestro ejemplo. |
| 6 · Repetir | Vuelve al pie derecho | Con «inicio, approved, order» se puede elegir el fin de secuencia. La fuente se conserva. |

**Segunda lectura.** En el modelo base, cada pila tiene seis capas con parámetros propios (N ×). Cada cabeza puede aprender una combinación diferente. *Feed Forward* transforma el vector de cada posición por separado con la misma red. En el diseño de 2017, *Add & Norm* suma la entrada de cada subcapa a su resultado y normaliza el vector obtenido. «Seis capas» y «seis pasos del ejemplo» son cosas distintas.

#### Dos signos +, dos operaciones que conviene separar

En el esquema **pre-norm** de la clase, empieza por la columna derecha. Señala la fila de «approved». Los símbolos de onda junto a las entradas representan posición. El primer + suma al vector de la pieza una señal de **dónde** aparece. Los + dentro de los bloques tienen otra función. Sigue con un dedo la flecha lateral y con el otro la ruta por *Norm* y *Attention*. Las dos terminan en el mismo +.

- **Ruta lateral.** Llega una copia de la fila original x. Es la conexión residual.
- **Ruta de cálculo.** *LayerNorm* centra y ajusta la escala de las características de cada fila, con escala y desplazamiento aprendidos. La operación F, atención o red por posición, calcula una actualización de la misma dimensión que x. Por ejemplo, si x = (2, 1) y la actualización es (−0,5, 1), el resultado de la suma es (1,5, 2). Si la actualización es cero, la fila sigue intacta en esa suma.
- **Orden.** En pre-norm se calcula `x + F(Norm(x))`. En el [Transformer de 2017, §3.1](https://arxiv.org/pdf/1706.03762#page=3) se calcula `Norm(x + F(x))`. En el primero también se normaliza al salir de la pila. Compara los dibujos de [Xiong et al., 2020, figura 1](https://proceedings.mlr.press/v119/xiong20b.html). Aquí omitimos el *dropout*.

**Una predicción en números.** Una cabeza de atención cruzada forma Q a partir de la fila inglesa y K y V a partir de las dos filas españolas, mediante proyecciones aprendidas. Supón que tras comparar Q con ambas K y aplicar *softmax* obtienes pesos (0,9, 0,1). Con V de «orden» = (2, 0) y V de «aprobada» = (0, 4), la mezcla es (1,8, 0,4). Son números de aula. Ese par todavía es un vector. La probabilidad de «order» se obtiene más arriba, después de combinar cabezas, pasar por las restantes operaciones, proyectar al vocabulario y aplicar otro *softmax*. El primero reparte peso entre **posiciones** y el último reparte probabilidad entre **tokens**.

**Comprueba el dibujo.** Cambia «orden aprobada» por «solicitud aprobada» y conserva «approved». ¿Cuál es la primera subcapa de la derecha que podría distinguir las entradas? En la primera capa, la atención causal aún ve el mismo inglés. La atención cruzada ya recibe otras claves y valores del codificador.

**¿Y GPT?** Dibuja el documento y la pregunta al comienzo de una sola secuencia. GPT usa una pila de decodificación causal sin el codificador separado ni la atención cruzada del traductor. El siguiente token puede consultar el documento porque está en el prefijo. Señala dónde quedó el subtotal y dónde la aprobación.

### 3 · Elegir una continuación

Un **logit** es un puntaje previo a convertirlo en probabilidad. La temperatura positiva divide esos puntajes. Un valor alto reduce las diferencias relativas. La selección voraz toma el mayor puntaje. El muestreo por núcleo (top-p) conserva el grupo mínimo más probable cuya masa alcance el umbral y redistribuye su masa antes de sortear. A menor umbral pueden desaparecer opciones. Una semilla permite repetir un sorteo bajo condiciones fijas.

Una restricción de formato excluye continuaciones incompatibles con una gramática. El validador comprueba la estructura. La persona que revisa la orden necesita además una cita. **Prueba** cambiar el monto por el borrador dejando idénticas las claves del JSON. ¿Qué detectaría cada control?

### 4 · Invertir en parámetros o datos

La pérdida media mide cuánto sorprenden al modelo los tokens de referencia. Con logaritmo natural se expresa en nats por token. Una probabilidad mayor para la continuación observada implica menor pérdida en ese paso. El promedio de entrenamiento o validación tampoco es una tasa de aciertos de extracción.

Las leyes de escalamiento ajustan tendencias a entrenamientos observados. Kaplan et al. (2020) y Hoffmann et al. (2022) difieren en el reparto estimado de un presupuesto creciente. Examina en la figura 3 qué tamaños se probaron al mantener aproximadamente fijo el cómputo. En la tabla 2 los exponentes describen cómo cambia cada cantidad al multiplicar el presupuesto. **Prueba** defender un modelo pequeño para muchas consultas cuando ambos candidatos alcanzan la calidad mínima y el pequeño consume menos memoria. ¿Qué medición invertiría tu elección?

## Salida para quien estudia sin docente

Reserva diez minutos y trabaja sin asistente. Lee una orden nueva de práctica. Durante la sesión presencial se reparte otra tarjeta.

> Folio F-064. Fecha 09/06/2027. Cotización preliminar $82.400. Tope de compra $90.000. El comité revisará la solicitud mañana.

Entrega un JSON con los campos `folio`, `fecha` y `monto`. El último solo admite el importe aprobado como texto o `null`. Añade por separado tres razones.

1. Señala qué fragmento autoriza el monto o qué prueba falta.
2. Explica por qué el mecanismo de generación podría ofrecer una cifra plausible.
3. Elige una regla de decodificación y una verificación antes de usar la respuesta.

Para revisar, cambia una sola oración por «El comité aprobó $74.200». Vuelve a extraer los tres campos. Si tus dos registros coinciden en todos los campos, revisa qué condición de aprobación usaste y vuelve a intentarlo. Anota qué puedes concluir, el límite de tu conclusión y una prueba pendiente.

## Después de la clase

Repite A con otra escritura del mismo monto. Conserva el JSON de la corrida, el CSV, la consigna, la versión del código y la intervención de revisión. En una línea, separa lo observado de la explicación que queda por comprobar. Para el proyecto guarda estos documentos como pilotos. Construye el conjunto de evaluación con documentos distintos. Utiliza solo información pública o sintética. No cargues órdenes privadas en servicios externos.

## Material de referencia

- **Lectura central.** [Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762), figura 1, ecuación 1, §§3.2.1, 3.2.3, 3.5 y tabla 1. Redibuja las rutas y elige una fila. [Jurafsky y Martin, borrador de agosto de 2026](https://web.stanford.edu/~jurafsky/slp3/), [§2.4](https://web.stanford.edu/~jurafsky/slp3/2.pdf) y [cap. 7](https://web.stanford.edu/~jurafsky/slp3/7.pdf), especialmente §§7.4, 7.6 y figura 7.23.
- **Historia.** [Márkov, comunicación de 1913 traducida en 2006](https://doi.org/10.1017/S0269889706001074), [Shannon, 1948, §3](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) y [1951, método de predicción](https://doi.org/10.1002/j.1538-7305.1951.tb01366.x). [Bahdanau et al., §3](https://arxiv.org/abs/1409.0473) para comparar el acceso con la recurrencia.
- **Contrastes.** [Liu et al., 2024, figura 1](https://aclanthology.org/2024.tacl-1.9/), [Holtzman et al., §§3.1 y 3.3](https://arxiv.org/abs/1904.09751), [Kaplan et al., figura 1 y §2](https://arxiv.org/abs/2001.08361) y [Hoffmann et al., figura 3, tabla 2 y apéndice D.2](https://arxiv.org/abs/2203.15556).
- **Curso y práctica.** [Stanford CS336, primavera de 2025](https://stanford-cs336.github.io/spring2025/), clases 1 y 11. Reutiliza el principio de probar ida y vuelta de [Assignment 1](https://github.com/stanford-cs336/assignment1-basics). Su [licencia MIT](https://github.com/stanford-cs336/assignment1-basics/blob/main/LICENSE) permite adaptar el software y documentación asociada conservando el aviso y la licencia al redistribuir copias o porciones sustanciales. Este laboratorio usa código propio. La licencia de la tarea no se extiende al resto del curso.
- **Para profundizar.** [Karpathy, lección 8](https://github.com/karpathy/nn-zero-to-hero), [Dive into Deep Learning, §§8.3.1–8.3.2](https://d2l.ai/chapter_recurrent-neural-networks/language-model.html) y [Transformer Explainer](https://poloclub.github.io/transformer-explainer/) para seguir una predicción. La derivación de los exponentes queda para extensión. Los artículos, ilustraciones de terceros, vídeos y capítulos se consultan por enlace. No se redistribuyen.
- **Afirmaciones de la industria.** [Google Research, 2017](https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/) destaca las rutas cortas. Dibuja cadenas de 4 y 8 posiciones y cuenta dependencias secuenciales y pares. Esa prueba trata la arquitectura, no la velocidad del hardware. [DeepMind, 2022](https://deepmind.google/discover/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/) invita a contrastar tamaños con cómputo fijo. Contrasta el ajuste con pérdidas independientes antes de comprar capacidad.
