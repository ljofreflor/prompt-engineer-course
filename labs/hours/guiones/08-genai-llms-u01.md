# Guion 08/U1 · ¿Cuánto pasado necesitamos para predecir el futuro?

**Uso docente · 17:00–21:30, hora de Santiago.** Cuatro bloques de 60 minutos lectivos y dos descansos de 15 minutos fuera de clase. Los tiempos de sala son **estimaciones para ensayar**. Las pruebas de software miden ejecución, no aprendizaje. Los números de lámina empiezan en 1.

[Guía autónoma](../../08/u01/prelectura.md) · [Hoja de trabajo](../../08/u01/hoja.md) · [Práctica](../../08/u01/README.md) · [Matriz y continuidad](../../../wiki/synthesis/teach-08-u01.md)

## Un relato para ensayar en voz alta

Mantén en la pizarra dos columnas, «qué podría seguir» y «qué permite afirmar el documento». Sitúa la primera apuesta en cada columna y vuelve a ellas después de la prueba C. Estas transiciones forman parte de los tiempos de abajo.

| Momento | Palabras para pasar al problema siguiente |
|---|---|
| 2 → 5 | «Acertamos la clase de letra. Ahora escríbanla. ¿Por qué dos lectores que dijeron “vocal” pueden escribir letras distintas?» |
| 6 → 8 | «A ustedes les bastó volver a “orden” y “pago”. Ahora taparé la última línea de una orden. ¿A qué parte del texto volverían para completarla?» |
| 12 → 17 | «La respuesta cambió al principio del documento, y nuestra tabla sigue apostando igual. Pueden enviarse una sola nota de un paso al siguiente. ¿Qué guardan?» |
| 19 → 23 | «Conserven la aprobación. Ahora les pido el subtotal. Para entender el problema de una nota única, traduzcan “orden aprobada”. ¿Qué parte del original necesitan en cada paso?» |
| 25 → 29 | «Ya podemos consultar varias notas. ¿Hace falta que cada lector espere al anterior para escribir la suya? Marquen el orden antes de dibujar las conexiones.» |
| 29 → 34 | «Volvamos a la orden. No toquen el documento. Primero les pido la aprobación y después el subtotal. ¿Qué cambió en la mezcla y qué permaneció fijo?» |
| 42 → 52 | «Acortamos la ruta, pero pagamos por los pares. Contemos las piezas reales. Si el recorte se llevó la aprobación, ya tenemos una causa. Ahora hagamos que quepa entera.» |
| 55 → 58 | «Puedo ver el borrador y la aprobación a la vez. Al escribir la cifra, ¿sobre qué elementos se reparte ahora la probabilidad?» |
| 67 → 72 | «El formato pasó todas las pruebas y el valor era del borrador. Antes de pedir un modelo más grande, digan qué mejora realmente al entrenar y con qué dato la medirían.» |
| 79 → 89 | «Comparen la cifra de las 17:12 con la que usarían ahora. Cambien una sola causa posible del error. Por último, prueben la regla con un documento que nadie ha visto.» |

## Antes de proyectar

Envía a lectura autónoma la orientación del programa, el diagnóstico y la puesta a punto. Prepara la presentación en la lámina 1, la orden sintética, el cuaderno sin resultados y la hoja común. Verifica que cada pareja pueda abrirlos. Mantén la copia docente de la pauta y las dos tarjetas finales fuera de la ventana compartida. Se distribuyen por separado. Para el estudio autónomo hay un ejemplo diferente en la prelectura. Para la sala híbrida, acepta un dibujo compartido o una foto de la hoja. Haz rotar ejecución, registro y revisión. Si una mayoría falla, usa el último tramo de discusión para la recuperación indicada y vuelve a preguntar con otro ejemplo.

**Ancla del docente.** «Este lector azul quiere anticipar algo muy pequeño. ¿Le basta la letra anterior? Al final de la tarde tendrá que decidir si se puede usar una cifra para pagar. ¿Qué tendría que conservar para justificarla?». La estrella es una pista útil, primero el sujeto y luego la aprobación. Revela cada imagen después de recoger la apuesta correspondiente. Vuelve a la misma entrada al cambiar el mecanismo.

**Controles.** En la presentación, flecha derecha para avanzar y revelar, izquierda para volver. Tab lleva a un selector. Dentro de un grupo, flechas laterales, espacio o Intro. Sal con Tab. La versión «Lectura continua» reúne el texto, los estados intermedios y los controles de papel. Si falla el proyector, usa las tablas del solucionario y entrega las preguntas oralmente. Si falla Python, dos estudiantes ejecutan la regla a mano y un tercero lee el registro de contingencia. Evita sustituir una medición con un resultado inventado.

### Correspondencia con los cuatro bloques del programa

El [Word, §7](../../../programs/08_GenAI_y_LLMs.docx) determina los cinco resultados. La [planificación](../../../programs/08_GenAI_y_LLMs_planificacion.md) aporta los horarios, los pilotos y la modalidad. La redistribución del [índice histórico](../../../wiki/synthesis/teach-08-u01.md#secuencia-de-la-clase-1) conserva las cuatro horas. La máscara iniciada en B1 permite separar acceso y uso en B2. La decisión de B3 sobre cuánto cómputo asignar se resuelve en B4 antes de integrar los resultados.

| Tramo lectivo | B1 | B2 | B3 | B4 | Total |
|---|---:|---:|---:|---:|---:|
| Letra, ventana y OC-2041 | 20 | | | | 20 |
| Attention Is All You Need y antecedentes | 40 | 20 | | | 60 |
| A y B · Tokenización, caché y posición | | 40 | | | 40 |
| C · Decodificación y formato | | | 40 | | 40 |
| Escalamiento | | | 20 | 15 | 35 |
| Laboratorio integrador | | | | 45 | 45 |
| **Minutos sin contar dos veces las pruebas** | **60** | **60** | **60** | **60** | **240** |

## Bloque 1 · 17:00–18:00 · De una letra a una máscara

### Actividades del alumno

**Individual → parejas → pizarra.** Con las láminas 1–36 y la primera parte de la hoja, entrega dos predicciones, una cita y tres rutas dibujadas. Logro si justificas el denominador, localizas la pista que un sufijo pierde y distingues el acceso a estados del cálculo en serie. Sin asistente durante la apuesta.

- **17:00–17:05 · 5 min · 1–4.** ¿Cuántas C podrían anunciar una vocal? Pide una clasificación individual (1), revela las etiquetas y cuenta en parejas (2), compara los cinco pares con las frecuencias de Márkov (2). Tras C, 2/3 se acerca al 66,3 %. Reordena las letras y pregunta si esa coincidencia basta para generalizar. Espera que cuenten solo pares completos. Si incluyen la Л final, desplaza una tira de dos casillas y añade una vocal. ¿Qué cambió en el denominador?
- **17:05–17:12 · 7 min · 5–7.** ¿Se puede elegir entre A y O? Defiende el conteo de clases y recoge dos apuestas (2). Compara dos, siete y todas las letras del prefijo (3). Separa generación de muestras en 1948 y predicción humana en 1951 (2). Si confunden clase con letra, haz que codifiquen APROBADA y APROBADO. Pide una situación en que usar dos letras ahorre trabajo.
- **17:12–17:20 · 8 min · 8–16.** ¿Qué aprobarías y qué continuaría el texto? Registra ambas respuestas con la cita (2). Avanza una pieza a la vez en la lámina 11. Señala la primera separación y repite con el otro tokenizador. En la lámina 12 cambia solo el primer monto y cuenta sucesoras (4). Reconstruye el producto de probabilidades y el objetivo de la jornada (2). Si confunden el primer token con un dígito, tapa todo salvo el signo de pesos. ¿Qué rutas siguen abiertas?
- **17:20–17:30 · 10 min · 17–20.** ¿Qué transportarías en una nota? Predice dónde se perdería la estrella (2), ensaya los tres pasos con dos reglas de actualización (4), define la LSTM y representa sus compuertas con dos tarjetas, «escribir» y «mostrar». Pide ahora un dato distinto de la misma orden (4). Espera un ejemplo de conservación y otro de pérdida. Si dicen que la RNN siempre olvida, programa una nota que solo se actualiza con «se aprobaron». ¿Qué sigue obligando a esperar?
- **17:30–17:40 · 10 min · 21–25.** ¿Para qué entradas sirve resumir en un vector? Una persona recorre «orden aprobada» como el codificador y entrega una sola nota c. La otra traduce con c y su propia salida anterior. Repite con el insumo y el monto de la orden (3). Permite consultas distintas por paso y compara con invertir la entrada (4). Recoge un dibujo que elimine la recurrencia antes de mostrar el artículo de 2017 (3). Si llaman autoatención a toda consulta, colorea origen y destino y pide que marquen quién pregunta. Si confunden los estados, pide que rodeen en la lámina 21 las dos flechas que nacen en la misma c.
- **17:40–17:50 · 10 min · 26–30.** ¿Cómo expresar el orden sin una cadena de estados? Compara la propuesta de la sala con la figura 1 de Vaswani (4). Reconstruye las tres rutas en «orden aprobada» (3). Tapa el futuro para GPT y permite ambos lados del hueco para BERT (3). Si afirman que la generación se paraleliza igual que el entrenamiento, retira el token anterior y pregunta quién lo suministra.
- **17:50–18:00 · 10 min · 31–36.** ¿Cómo repartirías peso entre pistas? Mantén las dos pistas y pide primero la aprobación y luego el subtotal. Identifica consulta, claves y valores (3). Recupera los dos pesos de aprobación a partir de las exponenciales, calcula la mezcla y generaliza a la ecuación (4). Pasa de la tabla libre a la causal y guarda la predicción sobre 100 y 1.000 (3). Si tapan el presente, marca qué salida debe predecir la posición 2. Deja la lámina 36 visible.

**18:00–18:15 · Pausa.** No avanzar el cálculo. Mantener los tres pares y la hipótesis.

## Bloque 2 · 18:15–19:15 · De la fila al documento

### Actividades del alumno

**Individual → parejas → puesta en común.** Usa la segunda parte de la hoja, el cuaderno o las etapas `atencion`, `a` y `b`. Entrega código, pesos, tres salidas, una tabla de recuentos y otra de exactitud y citas. Logro si la fila se normaliza, la tarifa tiene unidades y se distingue una pista recortada de una pista desplazada. Pide el orden elegido y un dato que lo haría cambiar.

- **18:15–18:20 · 5 min · 37–38.** ¿Cambiarías tu predicción? Recupera la fila, calcula masas y pesos a mano (3), contrasta el resultado con la pareja y explica el ancho de salida (2). Si una columna enmascarada conserva masa, distingue poner el puntaje en cero de anular su exponencial. Junto con los diez minutos previos son quince de cálculo guiado.
- **18:20–18:30 · 10 min · 39–41.** ¿Qué intervención permite entrar al tercer valor? Selecciona la fila causal (2), ejecuta la referencia y dos controles con Python (4). Permuta pares, añade posición, vuelve a permutar y cambia de fila (4). Espera una explicación que separe acceso, posición y peso. Si intercambian solo claves, ata cada clave a su valor y repite. La tercera ejecución restaura 100.
- **18:30–18:35 · 5 min · 42–43.** ¿Una ruta de un paso implica tiempo constante? Cuenta rutas y celdas para cuatro y ocho posiciones (3). Revisa la afirmación de Google y pide una conclusión, un límite y una prueba alternativa (2). Si infieren causalidad de un peso, pregunta qué ocurriría al cambiar un valor o una cabeza. Se completan los 60 minutos del artículo y sus antecedentes.
- **18:35–18:50 · 15 min · 44–48 · A.** ¿Cuántos tokens ocupa una cifra? Anticipa y contrasta el vocabulario de Bengio con las subpalabras (3). Compara reconstrucción, conteo de dígitos y costo por mil órdenes (6). Revisa las dos órdenes breves con 48 tokens y sin recorte. Busca también un empate (6). Si generalizan al español completo, exige una muestra equivalente y un control de dominio. Registra el error, incluso si la reconstrucción fue exacta.
- **18:50–19:15 · 25 min · 49–55 · B.** ¿La caché garantiza que la pista se use? Separa ventana, reutilización y recuperación (4). Predice, cambia roles y comprueba frecuencias de IDs (5). Mueve la pista entre tres lugares y registra monto y cita con dos lectores (9). Contrasta con la figura de Liu y justifica un orden incluso si hay empate. Pide una observación que refutaría el rediseño (7). Si usan un conjunto sin recuentos, compara «A A B» y «A B B». Un empate es un resultado admisible.

## Bloque 3 · 19:15–20:15 · De una distribución a dos presupuestos

### Actividades del alumno

**Individual → parejas → revisión.** Usa las cuatro probabilidades, la hoja y las etapas `c` y `escala`. Entrega los núcleos anticipados, una comparación que aísle T, otra que aísle p y dos estimaciones de cómputo. Logro si se conserva el candidato que cruza el umbral, se distingue el máximo del sorteo y se separa el formato de la evidencia.

- **19:15–19:25 · 10 min · 56–61 · C.** ¿Qué dejarías al azar al copiar y al redactar? Vota antes de ver los puntajes (2). Encuentra la primera pieza distinta de P01. Contrasta máximo y muestreo, define temperatura y núcleo (4). Predice por escrito el prefijo mínimo para las tres configuraciones (4). Si tratan p como número fijo de candidatos, compara una distribución uniforme con otra muy concentrada.
- **19:25–19:45 · 20 min · 62–65 · C.** ¿Qué candidato cruza el umbral? Calcula masas en pareja (5), contrasta el gráfico y las salidas de Python con semillas emparejadas (8). Reconstruye la distribución final, compara con el máximo y cuenta por separado salidas distintas y aciertos sobre tres intentos (7). Si cambian T y p a la vez, vuelve a la primera configuración como referencia en ambas pruebas.
- **19:45–19:55 · 10 min · 66–68 · C.** ¿Una salida que cumple el esquema autoriza el pago? Puntúa el ejemplo por sintaxis, esquema y cita (4). Intercambia roles y corrige el campo equivocado (3). Predice qué sucedería con una salida idéntica repetida cien veces (3). Si confunden JSON válido con respaldo, conserva las claves y cambia solo la cifra.
- **19:55–20:15 · 20 min · 69–75.** ¿Duplicar parámetros compensa leer menos datos? Formula hipótesis y define pérdida (4). Calcula ambos presupuestos y compara exponentes de Kaplan y Hoffmann (8). Lee ejes, identifica la fuente del ajuste y registra una decisión provisional (8). Si interpretan 0,49 como porcentaje de dinero, multiplica C por cuatro y aplica la potencia. Conserva ambos planes y la hipótesis.

**20:15–20:30 · Pausa.** Deja las dos hipótesis en pantalla. No solicites trabajo durante el descanso.

## Bloque 4 · 20:30–21:30 · Decisión, revisión y transferencia

### Actividades del alumno

**Individual → equipo → pares → individual.** Usa los dos planes, OC-2041, P01–P03, la etapa `pilotos` y la tarjeta que se entrega al final. Cada equipo entrega el CSV, el registro y el contraste de dos explicaciones. Cada estudiante entrega un JSON y tres justificaciones. Logro si el equipo reproduce una comparación y el alumno puede transferir el criterio a un documento nuevo.

- **20:30–20:45 · 15 min · 76–80.** ¿Cuál medirías primero? Recupera la hipótesis sin mirar al vecino (2), contrasta con el ajuste y los multiplicadores (6), estima el umbral de revisiones humanas por mil órdenes y defiende qué tamaño probar primero (7). Espera una medición de validación y otra de servicio. Si equiparan entrenamiento y servir, añade muchas consultas y pregunta qué gasto se repite. Se cierran los 35 minutos de escalamiento.
- **20:45–21:05 · 20 min · 81–84.** ¿Qué autoriza usar el monto? Recupera la apuesta inicial y la cita de OC-2041 (3). Elige una configuración y procesa los tres pilotos con tres repeticiones (8). Audita la tabla y separa los casos reservados (9). Si falta la evidencia, marca revisión, aunque el resultado coincida. El CSV y el JSON son la línea base formativa del proyecto.
- **21:05–21:20 · 15 min · 85–86.** ¿Qué error sobreviviría a otra temperatura? Intercambia tablas, selecciona un fallo y escribe dos explicaciones (5). Repite cambiando solo una regla (6). Decide cuál hipótesis pierde apoyo y qué queda sin probar (4). Si todos los pilotos aciertan, repite la referencia voraz con la primera cifra o usa la fila de contingencia. No mezcles medición y simulación.
- **21:20–21:30 · 10 min · 87–90.** ¿Autorizarías una cifra en la tarjeta de salida? Entrega la tarjeta S solo ahora (1). Trabajo individual sin asistente (4), revisión de las tres razones y reintento R si falta una (3). Concluye qué se sabe, su límite y la próxima prueba. Deja abierta la pregunta sobre seguir instrucciones y muestra las lecturas (2). Quien no complete las tres razones entrega otro intento después de la sesión.

## Cuatro comprobaciones durante la discusión

Usa una pregunta en el cierre ya asignado a cada bloque. Pide una elección individual y una razón. Si la mayoría duda, vuelve al caso indicado antes de avanzar.

| Bloque | Alternativas | Prueba para resolver el desacuerdo |
|---|---|---|
| 1 | ¿Una nota que olvida el subtotal demuestra que toda RNN olvida o describe esa regla particular? | En la lámina 18 cambia la regla y conserva el documento. |
| 2 | ¿La pista del centro desapareció del texto o dejó de consultarse? | Reconstruye la entrada completa y cambia solo el lector en la lámina 52. |
| 3 | ¿Tres montos idénticos prueban repetibilidad, fidelidad o las dos? | En la lámina 67 señala la etiqueta literal de la cifra. |
| 4 | Si dos planes consumen los mismos FLOP, ¿basta ese dato para elegir cuál servir? | Compara la tabla de MMLU con lo que mide el equipo en los pilotos. Separa pérdida media, acierto en órdenes y costo de revisión en las láminas 76–80. |

## Material de referencia

La [guía de lectura](../../08/u01/prelectura.md#material-de-referencia) separa el artículo central, CS336, su tarea MIT, documentación y blogs. La [matriz](../../../wiki/synthesis/teach-08-u01.md) enlaza cada resultado al índice y al instrumento. Transformer Explainer, la derivación de los ajustes y la medición en LM Studio son extensiones fuera de los 240 minutos.
