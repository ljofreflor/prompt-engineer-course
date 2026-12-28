# Guion 08/U1 · ¿Cuánto pasado necesitamos para predecir el futuro?

**Uso docente · 17:00–21:30, hora de Santiago.** Cuatro bloques de 60 minutos lectivos y dos descansos de 15 minutos fuera de clase. Los tiempos de sala son **estimaciones para ensayar**. Las pruebas de software miden ejecución, no aprendizaje. Los números de lámina empiezan en 1.

[Guía autónoma](../../08/u01/prelectura.md) · [Hoja de trabajo](../../08/u01/hoja.md) · [Práctica](../../08/u01/README.md) · [Matriz y continuidad](../../../wiki/synthesis/teach-08-u01.md)

## Un relato para ensayar en voz alta

Mantén en la pizarra dos columnas, «qué podría seguir» y «qué permite afirmar el documento». Sitúa la primera apuesta en cada columna y vuelve a ellas después de la prueba C. Estas transiciones forman parte de los tiempos de abajo.

| Momento | Palabras para pasar al problema siguiente |
|---|---|
| 1 y 2 | «Si Finanzas les pasara esta orden para firmarla, ¿qué línea mirarían? Dibujen la estrella junto a esa pista. Guarden por separado el monto que un modelo podría escribir». |
| 5 y 6 | «Antes de elegir entre dos cifras, probemos una decisión más pequeña. Si la última letra es una consonante, ¿cuántas veces viene una vocal?» |
| 6 y 10 | «Acertamos la clase de letra. Ahora escríbanla. ¿Por qué dos lectores que dijeron “vocal” pueden escribir letras distintas?» |
| 10 y 13 | «Para elegir entre A y O volvieron al sujeto. Recuperen su estrella. ¿Dónde está la pista para completar el monto?» |
| 14 y 18 | «La misma cifra se puede escribir en pasos distintos. ¿En cuál de ellos se separan las dos respuestas?» |
| 21 y 23 | «Ya se eligió la primera pieza de la cifra. ¿Qué debería haber conservado el modelo para elegir mejor?» |
| 23 y 31 | «Si la nota guarda solo el monto autorizado, ¿cómo recuperamos el subtotal? Traduzcamos dos palabras para probar el límite de una sola nota». |
| 33 y 34 | «Ya escribimos “approved”. Tapemos la palabra siguiente. ¿Qué información tenemos para decidir dónde mirar?» |
| 34 y 36 | «La atención combina información de distintas posiciones. Un Transformer usa atención y redes que procesan cada posición. ¿Qué podemos calcular en paralelo al entrenar? ¿Qué debemos esperar al generar?» |
| 38 y 40 | «GPT lee la orden como parte del prefijo. Si ahora pregunto por el subtotal, ¿hacia qué pista debería desplazarse la estrella?» |
| 42 y 45 | «Acabamos de mezclar dos valores. Supongamos que también está escrita la respuesta que queremos predecir. ¿Cómo evitamos que la red la copie?» |
| 51 → 63 | «Acortamos la ruta, pero pagamos por los pares. Contemos las piezas reales. Si el recorte se llevó la aprobación, ya tenemos una causa. Ahora hagamos que quepa entera.» |
| 66 → 69 | «Puedo ver el borrador y la aprobación a la vez. Al escribir la cifra, ¿sobre qué elementos se reparte ahora la probabilidad?» |
| 79 → 84 | «El formato pasó todas las pruebas y el valor era del borrador. Antes de pedir un modelo más grande, digan qué mejora realmente al entrenar y con qué dato la medirían.» |
| 91 → 101 | «Comparen la cifra que anotaron al empezar con la que usarían ahora. Cambien una sola causa posible del error. Por último, prueben la regla con un documento que nadie ha visto.» |

## Dos ejercicios que crecen

La orden OC-2041 vuelve en nueve pasos con la misma pregunta, «Monto aprobado: $___». Cada paso conserva los datos anteriores y agrega un concepto. El rótulo de la lámina indica el paso. Al llegar, pide que alguien diga en una frase en qué quedó el anterior.

| Paso | Láminas | En qué queda |
|---|---|---|
| 1 · Voto | 2 y 13 | Corresponde $180.000. |
| 2 · Piezas | 18 | Las cifras se separan justo después de «$». |
| 3 · Trigrama | 19 y 20 | Las dos historias reciben la misma predicción. |
| 4 · Una nota | 23 | Guardar la última cifra borra la autorizada. |
| 5 · Atención | 40 y 42, con 41 de consulta | Pesos 1/3 y 2/3. La mezcla da 8. |
| 6 · Máscara | 45 y 47–49, con 44 de consulta | Se agrega la respuesta. Oculta, la mezcla sigue en 8. Visible, da 99,97. |
| 7 · Orden | 50 | Sin posición sigue en 8. Con posición da 8,8 y, al intercambiar, 7. |
| 8 · Costo | 56 | 277 o 203 tokens según el vocabulario de aula. |
| 9 · Decisión | 93 | Se compara el voto inicial con una prueba. |

P01 es el segundo ejercicio, para dos montos casi iguales. Va de la posición (63) a las piezas (68), las opciones (70), el sorteo (75) y la auditoría (79).

## Antes de proyectar

Pide una primera lectura del programa, el diagnóstico y la puesta a punto. Recupera las respuestas al abrir la jornada. Prepara la presentación en la lámina 1, la orden sintética, el cuaderno sin resultados y la hoja común. Verifica que cada pareja pueda abrirlos. Mantén la copia docente de la pauta y las dos tarjetas finales fuera de la ventana compartida. Se distribuyen por separado. Para el estudio autónomo hay un ejemplo diferente en la prelectura. Para la sala híbrida, acepta un dibujo compartido o una foto de la hoja. Haz rotar ejecución, registro y revisión. Si una mayoría falla, usa el último tramo de discusión para la recuperación indicada y vuelve a preguntar con otro ejemplo.

**Ancla del docente.** «Finanzas está por pagar $225.000 con esta orden. ¿Qué línea lo autoriza?». El voto abre la clase. El lector azul de la portada empieza después por algo más pequeño, la letra que sigue a otra. La estrella es siempre la pista que autoriza una respuesta, primero la aprobación y luego el sujeto de la frase. Revela cada imagen después de recoger la apuesta correspondiente. Vuelve a la misma entrada al cambiar el mecanismo.

**Recorrido de sala.** Abre la [proyección para el ensayo](https://ljofreflor.github.io/prompt-engineer-course/cursos/08-genai-llms/u01/clase/?aula) en el computador. También puedes añadir `?aula` a la URL de la clase. Con **N** avanzas y con **P** vuelves por las 74 láminas de la ruta de sala, 22 de ellas en la primera hora, incluidas las revelaciones. La ruta cubre los cuatro bloques y salta las rotuladas «Prelectura», «Consulta» o «Lecturas». Las flechas y el índice permiten abrir las 102. Para salir de la ruta pulsa «Aula (N/P)». En pantalla pequeña usa la lectura continua.

**Antes de la clase.** Asigna la tabla histórica (8–9), las compuertas (25–26) y el ejemplo de aprendizaje (27–28) de la [prelectura](../../08/u01/prelectura.md). El resto de las láminas de apoyo se conserva para dudas o estudio autónomo. En 7, 11 y 12 están los pares, Shannon y la ventana de letras. En 15–17 hay segmentaciones alternativas, en 22 un diagnóstico sobre el prefijo, en 24 la memoria paso a paso, en 29–30 las tareas de palabras y en 32 los pasos del resumen fijo. Las láminas 35, 37, 39, 41, 43 y 44 amplían las arquitecturas, la consulta, la ecuación matricial y la máscara. Más adelante, 52, 55, 82 y 100 tratan la demora, el conteo de dígitos, la pérdida y la pauta individual. Si vuelves a una de apoyo, regresa a la última lámina de la ruta antes de continuar con N.

**Controles.** En la presentación completa, flecha derecha para avanzar y revelar, izquierda para volver. Tab lleva a un selector. Dentro de un grupo, flechas laterales, espacio o Intro. Sal con Tab. La versión «Lectura continua» reúne el texto, los estados intermedios y los controles de papel. Si falla el proyector, usa las tablas del solucionario y entrega las preguntas oralmente. Si falla Python, dos estudiantes ejecutan la regla a mano y un tercero lee el registro de contingencia. Evita sustituir una medición con un resultado inventado.

### Correspondencia con los cuatro bloques del programa

El [Word, §7](../../../programs/08_GenAI_y_LLMs.docx) determina los cinco resultados. La [planificación](../../../programs/08_GenAI_y_LLMs_planificacion.md) aporta los horarios, los pilotos y la modalidad. La redistribución del [índice histórico](../../../wiki/synthesis/teach-08-u01.md#secuencia-de-la-clase-1) conserva las cuatro horas. La máscara iniciada en B1 permite separar acceso y uso en B2. La decisión de B3 sobre cuánto cómputo asignar se resuelve en B4 antes de integrar los resultados.

| Tramo lectivo | B1 | B2 | B3 | B4 | Total |
|---|---:|---:|---:|---:|---:|
| Curso, letra, tokens y OC-2041 | 36 | | | | 36 |
| Atención, recurrencia y Transformer | 24 | 20 | | | 44 |
| A y B · Tokenización, caché y posición | | 40 | | | 40 |
| C · Decodificación y formato | | | 40 | | 40 |
| Escalamiento | | | 20 | 15 | 35 |
| Laboratorio integrador | | | | 45 | 45 |
| **Minutos sin contar dos veces las pruebas** | **60** | **60** | **60** | **60** | **240** |

## Bloque 1 · 17:00–18:00 · De una letra a una máscara

### Actividades del alumno

**Individual, parejas y pizarra.** Conserva las dos apuestas sobre OC-2041 y la cita. Al terminar esta hora, cada pareja debe poder trazar qué sabe el decodificador antes de elegir una palabra. Cada estudiante deja por escrito una predicción sobre la máscara. Pide respuestas antes de revelar la explicación.

- **17:00–17:12 · 12 min · 1–5.** Abre con la pregunta de la portada (1). Muestra OC-2041 sin la última línea. Cada persona vota, marca la evidencia con una estrella y anota una continuación posible. Pide que una pareja justifique el voto. Revela la respuesta solo después. La línea «Monto aprobado» aparece en la 13 (4). Lee la tesis y pide un ejemplo de cada fallo, no leer, leer sin darle peso y elegir otra cifra (3). Presenta los cinco resultados, las siete unidades y sus ponderaciones. Forma parejas y recoge el diagnóstico (4).
- **17:12–17:23 · 11 min · 6, 10, 13, 14.** Cuenta los pares tras C y pregunta por qué la Л final no entra en el denominador (3). Pide completar «aprobad_» con y sin sujeto (2). Recupera la primera apuesta y muestra la última línea en la 13 (3). Define token. Pide la primera pieza tras «$» con cada tokenizador (3). Si dicen que el importe es un token, haz que señalen cuántos pasos exige cada lectura.
- **17:23–17:36 · 13 min · 18–21.** Avanza por los dos montos y localiza la primera diferencia (3). Cambia solo el monto inicial. Pide a una pareja que lea los dos tokens finales y a otra que elija la fila del trigrama (4). Calcula la probabilidad conjunta y explica cómo cada elección pasa al prefijo (4). Pide dos continuaciones de «$2» y una que ya no sea posible. Escucha la razón antes del voto. La 22 tiene la respuesta (2).
- **17:36–17:46 · 10 min · 23, 31, 33, 34.** Compara guardar la última cifra con conservar la autorizada. Identifica el estado de la red recurrente (2). Dibuja el resumen fijo de la traducción. Tapa el original y pregunta qué ocurre si falta una pista (3). Presenta la atención. En la 34 elige «1. Mezclar», recoge una predicción y pulsa «1. Revelar». Repite con «2. Mezclar». Mantén la respuesta tapada mientras cada pareja dibuja qué determina los pesos. Deben señalar el estado anterior del decodificador y los estados de entrada. Pulsa «2. Revelar» solo tras la explicación (5).
- **17:46–18:00 · 14 min · 36, 38, 40, 42, 45.** Recorre la traducción. Detente en «Cruzar» y pregunta qué ocurrirá antes de «Elegir» (3). En la 38 contrasta entrenamiento y generación (2). Recupera la estrella en la 40 y calcula la mezcla de la 42. ¿El 8 es un monto, una probabilidad o una señal interna? (5). Dibuja la fila 2 antes y después de la máscara. Recoge la predicción individual al cambiar 100 por 1.000. Deja la 45 proyectada y reserva el cálculo para el regreso (4). El diagrama completo de la 37 queda para consulta.

**Ensayo con interrupciones.** Una pareja pregunta en la 34 por qué la salida futura no se necesita y en la 36 de dónde vienen las claves. Anota el minuto real de cada respuesta y la primera explicación que pudo dar sin ayuda. Si al minuto 46 aún cuesta distinguir estado previo y salida futura, repite «2. Mezclar» y usa solo «Cruzar» en la 36. Conserva los cuatro minutos de predicción y la salida individual de la jornada. Registra cualquier demora para ajustar el siguiente ensayo.

**18:00–18:15 · Pausa.** No avanzar el cálculo. Mantener los tres pares y la hipótesis.

## Bloque 2 · 18:15–19:15 · De la fila al documento

### Actividades del alumno

**Individual → parejas → puesta en común.** Usa la segunda parte de la hoja, el cuaderno o las etapas `atencion`, `a` y `b`. Entrega código, pesos, tres salidas, una tabla de recuentos y otra de exactitud y citas. Logro si la fila se normaliza, la tarifa tiene unidades y se distingue una pista recortada de una pista desplazada. Pide el orden elegido y un dato que lo haría cambiar.

- **18:15–18:20 · 5 min · 46–47.** ¿Cambiarías tu predicción? Pide recordar el 8 del paso 5. Calcula masas y pesos a mano con la tercera línea oculta y luego con consulta −1 (3). Contrasta el resultado con la pareja y explica por qué el 8 no cambió (2). Si una columna enmascarada conserva masa, distingue poner el puntaje en cero de anular su exponencial. Recupera la apuesta de la 45 antes de mostrar el resultado.
- **18:20–18:30 · 10 min · 48–50.** ¿Qué intervención permite entrar al tercer valor? Selecciona la fila causal (2), ejecuta la referencia y dos controles con Python (4). Permuta pares, añade posición, vuelve a permutar y cambia de fila (4). Espera una explicación que separe acceso, posición y peso. Si intercambian solo claves, ata cada clave a su valor y repite. La tercera ejecución restaura 100.
- **18:30–18:35 · 5 min · 51.** ¿Una ruta de un paso implica tiempo constante? Cuenta rutas y celdas para cuatro y ocho posiciones (3). Pide una conclusión, un límite y una prueba alternativa (2). La afirmación de Google queda en la 52 para consulta. Si infieren causalidad de un peso, pregunta qué ocurriría al cambiar un valor o una cabeza. Se completan 44 minutos entre la recurrencia, la atención y el Transformer.
- **18:35–18:50 · 15 min · 53, 54, 56–58 · A.** ¿Cuántos tokens ocupa una cifra? Anticipa las piezas y aplica las fusiones (3). Compara reconstrucción, conteo de dígitos y costo por mil órdenes (5). Revisa las dos órdenes breves con 48 tokens y sin recorte (4). En la 58 contrasta el vocabulario de aula con dos reales. Pide explicar por qué el español pasa de más barato a más caro (3). Si generalizan a todo el español, recuerda que son dos textos y pide medir documentos propios. Registra el error, incluso si la reconstrucción fue exacta.
- **18:50–19:15 · 25 min · 59–66 · B.** ¿La caché garantiza que la pista se use? Separa ventana, reutilización y recuperación (4). Lee en la 62 los aciertos de Liu por posición y compara los dos modelos (3). Predice, cambia roles y comprueba frecuencias de IDs (4). Mueve la pista entre tres lugares y registra monto y cita con dos lectores (8). Justifica un orden incluso si hay empate. Pide una observación que refutaría el rediseño (6). Si usan un conjunto sin recuentos, compara «A A B» y «A B B». Un empate es un resultado admisible.

## Bloque 3 · 19:15–20:15 · De una distribución a dos presupuestos

### Actividades del alumno

**Individual → parejas → revisión.** Usa las cuatro probabilidades, la hoja y las etapas `c` y `escala`. Entrega los núcleos anticipados, una comparación que aísle T, otra que aísle p y dos estimaciones de cómputo. Logro si se conserva el candidato que cruza el umbral, se distingue el máximo del sorteo y se separa el formato de la evidencia.

- **19:15–19:30 · 15 min · 67–72 · C.** ¿Qué dejarías al azar al copiar y al redactar? Vota antes de ver los puntajes (3). Encuentra la primera pieza distinta de P01. Contrasta máximo y muestreo, define temperatura y núcleo (7). Predice por escrito el prefijo mínimo para las tres configuraciones (5). Si tratan p como número fijo de candidatos, compara una distribución uniforme con otra muy concentrada.
- **19:30–19:46 · 16 min · 73–77 · C.** ¿Qué candidato cruza el umbral? Calcula masas en pareja (4), contrasta el gráfico y las salidas de Python con semillas emparejadas (5). Compara con el máximo y cuenta por separado salidas distintas y aciertos sobre tres intentos (4). En la 77, pide qué habría que informar para que otra persona repita una evaluación con temperatura cero (3). Si cambian T y p a la vez, vuelve a la primera configuración como referencia en ambas pruebas.
- **19:46–19:55 · 9 min · 78–80 · C.** ¿Una salida que cumple el esquema autoriza el pago? Puntúa el ejemplo por sintaxis, esquema y cita (4). Intercambia roles y corrige el campo equivocado (3). Escribe el valor de P03 y la frase que haría falta para cambiarlo (2). Si confunden JSON válido con respaldo, conserva las claves y cambia solo la cifra.
- **19:55–20:15 · 20 min · 81, 83–87.** ¿Duplicar parámetros compensa leer menos datos? Formula hipótesis y define pérdida (4). Calcula ambos presupuestos y compara exponentes de Kaplan y Hoffmann (8). Lee ejes, identifica la fuente del ajuste y registra una decisión provisional (8). Si interpretan 0,49 como porcentaje de dinero, multiplica C por cuatro y aplica la potencia. Conserva ambos planes y la hipótesis.

**20:15–20:30 · Pausa.** Deja las dos hipótesis en pantalla. No solicites trabajo durante el descanso.

## Bloque 4 · 20:30–21:30 · Decisión, revisión y transferencia

### Actividades del alumno

**Individual → equipo → pares → individual.** Usa los dos planes, OC-2041, P01–P03, la etapa `pilotos` y la tarjeta que se entrega al final. Cada equipo entrega el CSV, el registro y el contraste de dos explicaciones. Cada estudiante entrega un JSON y tres justificaciones. Logro si el equipo reproduce una comparación y el alumno puede transferir el criterio a un documento nuevo.

- **20:30–20:45 · 15 min · 88–92.** ¿Cuál medirías primero? Recupera la hipótesis sin mirar al vecino (2), contrasta con el ajuste y los multiplicadores (6), estima el umbral de revisiones humanas por mil órdenes y defiende qué tamaño probar primero (7). Espera una medición de validación y otra de servicio. Si equiparan entrenamiento y servir, añade muchas consultas y pregunta qué gasto se repite. Se cierran los 35 minutos de escalamiento.
- **20:45–21:05 · 20 min · 93–96.** ¿Qué autoriza usar el monto? Recupera la apuesta inicial y la cita de OC-2041 (3). Elige una configuración y procesa los tres pilotos con tres repeticiones (8). Audita la tabla y separa los casos reservados (9). Si falta la evidencia, marca revisión, aunque el resultado coincida. El CSV y el JSON son la línea base formativa del proyecto.
- **21:05–21:20 · 15 min · 97–98.** ¿Qué error sobreviviría a otra temperatura? Intercambia tablas, selecciona un fallo y escribe dos explicaciones (5). Repite cambiando solo una regla (6). Decide cuál hipótesis pierde apoyo y qué queda sin probar (4). Si todos los pilotos aciertan, repite la referencia voraz con la primera cifra o usa la fila de contingencia. No mezcles medición y simulación.
- **21:20–21:30 · 10 min · 99, 101.** ¿Autorizarías una cifra en la tarjeta de salida? Entrega la tarjeta S solo ahora (1). Trabajo individual sin asistente (4), revisión de las tres razones y reintento R si falta una (3). Concluye qué se sabe, su límite y la próxima prueba. Deja abierta la pregunta sobre seguir instrucciones y remite a las lecturas de la 102 (2). Quien no complete las tres razones entrega otro intento después de la sesión.

## Cuatro comprobaciones durante la discusión

Usa una pregunta en el cierre ya asignado a cada bloque. Pide una elección individual y una razón. Si la mayoría duda, vuelve al caso indicado antes de avanzar.

| Bloque | Alternativas | Prueba para resolver el desacuerdo |
|---|---|---|
| 1 | ¿Una nota que olvida el subtotal demuestra que toda RNN olvida o describe esa regla particular? | Abre la lámina 24 desde el índice, cambia la regla y conserva el documento. |
| 2 | ¿La pista del centro desapareció del texto o dejó de consultarse? | Reconstruye la entrada completa y cambia solo el lector en la lámina 63. |
| 3 | ¿Tres montos idénticos prueban repetibilidad, fidelidad o las dos? | En la lámina 79 señala la etiqueta literal de la cifra. |
| 4 | Si dos planes consumen los mismos FLOP, ¿basta ese dato para elegir cuál servir? | Compara la tabla de MMLU con lo que mide el equipo en los pilotos. Separa pérdida media, acierto en órdenes y costo de revisión en las láminas 88–92. |

## Material de referencia

La [guía de lectura](../../08/u01/prelectura.md#material-de-referencia) separa el artículo central, CS336, su tarea MIT, documentación y blogs. La [matriz](../../../wiki/synthesis/teach-08-u01.md) enlaza cada resultado al índice y al instrumento. Transformer Explainer, la derivación de los ajustes y la medición en LM Studio son extensiones fuera de los 240 minutos.
