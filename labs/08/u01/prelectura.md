# ¿Cuánto pasado necesitamos para predecir el futuro?

**UAI · Magíster en Inteligencia Artificial · Curso 08 · Guía autónoma de la clase 1**

Completa «La orden fue aprobad_» y «El pago fue aprobad_». Tapa todo salvo «ad». ¿Cambiarías tu apuesta? Una máquina que cuenta terminaciones recibe la misma pista dos veces. Tus ojos pudieron volver al sujeto. La clase investiga qué operaciones permiten a un modelo hacer algo parecido y cuánto cuesta consultar más pasado.

## Antes de la jornada

Reserva una primera pasada de 35 minutos autónomos, como estimación. Dedica 5 a las preguntas siguientes, 15 a las figuras y 15 al entorno y la orden de compra. Si estudias sin asistir, recorre luego los cuatro bloques de la [guía de laboratorio](README.md) al ritmo que necesites y entrega la [hoja](hoja.md) junto con las corridas.

- Si observas los pares CV, CC y CV, ¿cuál es la frecuencia de V entre las letras que siguen a C? Comprueba que el denominador cuenta oportunidades y no letras aisladas.
- Una función Python recibe una lista de probabilidades. ¿Cómo verificarías que suman uno sin comparar decimales con igualdad estricta? Revisa `math.isclose` si lo necesitas.
- ¿Qué diferencia hay entre un objeto JSON sin la clave `monto`, uno con el valor `null` y uno con el texto `"null"`? Relee la consigna antes de elegir.
- Abre el capítulo 7 de Jurafsky y Martin y la figura 1 de Vaswani et al. Dibuja las flechas que salen del texto ya leído. Marca cuál volverías a dibujar si tuvieras que producir una pieza todavía desconocida.
- Haz la comprobación de entorno de la guía. En el campo `texto` de [OC-2041](../ordenes/oc-2041.json) localiza dos posibles fechas. Anota el criterio para distinguirlas. No consultes los resultados de la práctica todavía.

El programa tiene 28 horas lectivas en siete sesiones, 92 autónomas y 4 créditos. La línea base de hoy es formativa. Los talleres de U3, U5 y U6 pesan juntos 30 %, la prueba escrita individual 25 %, el proyecto grupal 40 % y la participación 5 %. El programa establece asistencia mínima de 75 % presencial y 60 % híbrida o en línea. Los atrasos mayores a 15 minutos cuentan como inasistencia. Consulta el programa y a la coordinación para el calendario y las normas completas.

## Una ruta para estudiar sin grabación

### 1 · De las letras a una predicción

En 1913, Márkov comparó categorías de letras en 20.000 letras de *Eugenio Oneguin*. Al reducir una secuencia a vocales y consonantes se pueden contar dependencias y se pierde la identidad de cada letra. En 1948 Shannon generó aproximaciones al inglés con estadísticas de distinto orden. En 1951 midió predicciones de lectores. Reconstruimos la pregunta en español con datos distintos.

Un **token** es una unidad del vocabulario, representada por un identificador. El prefijo contiene la entrada disponible y lo que ya se emitió. La generación **autorregresiva** calcula una distribución para el token que sigue, elige uno y lo agrega al prefijo. La probabilidad de una secuencia ordenada se obtiene multiplicando las probabilidades condicionales sucesivas. Si el primer paso tiene probabilidad 0,5 y el segundo, dado el primero, 0,4, la ruta tiene probabilidad 0,2. Eso no es la probabilidad de que el monto esté autorizado.

Un trigrama conserva dos unidades. Una red recurrente transforma el estado anterior con cada entrada. El estado puede preservar una pista o perderla. Una LSTM añade una ruta de memoria controlada por compuertas. Un modelo neuronal con ventana fija puede compartir información entre palabras semejantes y aun así perder de vista el sujeto. **Prueba** dos reglas de memoria en la misma frase. Una conserva el último número y otra el asociado a «se aprobaron». En una secuencia corta y repetitiva, ¿qué aporta el sencillo conteo que se perdería al complicar el mecanismo?

### 2 · Consultar una posición cuesta trabajo

En traducción se intentó comprimir la entrada en un vector. Bahdanau y colaboradores permitieron consultar representaciones de distintas palabras al producir cada salida. Los estados aún se construían de manera recurrente. En 2017 el Transformer sustituyó esa cadena por atención y transformaciones por posición. Su codificador relaciona palabras de la entrada. Su decodificador consulta las salidas previas y, con atención cruzada, la entrada codificada. GPT conserva la generación causal. BERT aprende a reconstruir posiciones ocultas con contexto a ambos lados.

Una cabeza es una operación de consulta y mezcla. La **consulta** describe qué se busca, la **clave** ofrece una señal de coincidencia y el **valor** aporta información para combinar. Una máscara causal excluye posiciones futuras. La función *softmax* transforma los puntajes permitidos en pesos positivos que suman uno. Con dos puntajes iguales, los valores 4 y 8 aportan la mitad cada uno. La salida 6 es una representación intermedia. Faltan capas y la proyección al vocabulario para obtener probabilidades de tokens.

Una ruta directa puede unir dos posiciones distantes en una capa. La atención densa relaciona todos los pares, de modo que duplicar la longitud cuadruplica las celdas de la matriz completa. Durante la generación, la caché conserva claves y valores anteriores para reutilizarlos. Una **ventana de contexto** limita las posiciones disponibles, mientras que el éxito al recuperar una pista dentro de ella es una cuestión experimental. **Prueba** conservar las unidades de entrada, incluidas sus repeticiones, y mover una sola frase. ¿Qué otra explicación queda si una posición falla una sola vez?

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
