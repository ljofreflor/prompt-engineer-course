# Hoja de trabajo · ¿Cuánto pasado necesitamos para predecir el futuro?

Nombre y equipo __________  Versión de Python __________  Identificador de corrida __________

Anota primero tu hipótesis. En pareja, una persona ejecuta y la otra verifica. Intercambien roles en B. Si una respuesta falla, guarda la primera versión y el cambio. Trabaja con los datos sintéticos de [la guía](README.md).

## 1 · De la letra a la orden · 17:00–18:00

1. Individual. Escribe las clases de ПРАВИЛ y APROBADA. Pares CV ___ / consonantes con sucesora ___. Pares VV ___ / vocales con sucesora ___. Reordena las seis letras rusas. Compara con Márkov. ¿Por qué podría engañarte la primera coincidencia? En español, ¿qué perderías al sustituir A por O?
2. En pareja. Con «ad» apuesto por ___ porque ___. Al recuperar el sujeto cambio ___. Construye dos contextos donde aún prefieras el trigrama.
3. OC-2041. Monto defendible ___ y cita literal ___. Continuación probable ___. Marca qué información falta en el sufijo. Compara «c | asa» y «ca | sa». ¿Qué se conserva al unir? ¿Qué puede cambiar al consultar la tabla? ¿Cuántos pasos consume cada monto con cada tokenizador? Marca la primera pieza que separa ambas rutas y explica cómo condiciona la siguiente predicción.
4. Dibuja un estado recurrente que conserve la pista y otro que la pierda. Compara el resumen fijo de Cho con dos mezclas de Bahdanau. Dibuja las tres rutas del Transformer. En «approved ___», marca de dónde salen Q, K y V. ¿Qué llega al + si la actualización vale cero? Propón una forma de prescindir de la recurrencia e indica cómo distinguir el orden.
5. Individual antes de la pausa. En fila 2 predigo que al multiplicar por diez el valor futuro ocurrirá ___ porque ___. Dibuja las posiciones permitidas. Deja esta fila visible.

## 2 · De la máscara al documento · 18:15–19:15

Antes de ejecutar, calcula a mano los tres pesos, su suma y la salida. Adjunta código y distingue qué revela cada intervención.

| Intervención | Predicción | Pesos | Salida | Qué quedó fijo |
|---|---|---|---|---|
| Referencia | | | | |
| Solo valor futuro | | | | |
| Solo sin máscara | | | | |
| Pares permutados | | | | |
| Posición añadida y permutación | | | | |

A. Folio, fecha, montos, una frase con tilde y un término técnico. A las 15 fusiones, ¿qué cifra ocupa más piezas? Adjunta la tabla de IDs, piezas y reconstrucciones. Tarifa ___ y costo de mil órdenes ___. Error de conteo ___ y un contraejemplo ___. Para las versiones breves registra por tokenizador e idioma qué pasó con 48 tokens y al retirar el límite. ¿Qué otra tarea medirías antes de hablar de desempeño en español?

| Tokenizador e idioma | Tokens de la orden breve | Final que alcanzas a leer | Copia con límite | Copia completa |
|---|---|---|---|---|
| Bytes · ES | | | | |
| Bytes · EN | | | | |
| 64 fusiones · ES | | | | |
| 64 fusiones · EN | | | | |

B. Predicción antes de mover la pista ___. Longitud ___ y comprobación de frecuencias ___. Completa una fila por lector y posición.

| Lector | Posición | Monto | Acierto | Cita literal | Respaldo | Límite |
|---|---|---|---|---|---|---|
| Extremos | Inicio | | | | | |
| Extremos | Centro | | | | | |
| Extremos | Final | | | | | |
| Todos | Inicio | | | | | |
| Todos | Centro | | | | | |
| Todos | Final | | | | | |

¿Dónde situarías la aprobación según tus resultados? Justifica tu decisión si el centro falla y si hay empate. ¿Qué dato te haría cambiar de diseño?

## 3 · Del puntaje al presupuesto · 19:15–20:15

P01. Recupera de A las piezas de $10.450 y $10.540. Último prefijo común ___ / primera elección que los separa ___ / etiqueta que permite decidir ___. ¿En qué se diferencia una distribución sobre posiciones de una distribución sobre tokens?

| T y p | Núcleo previsto | Probabilidades y acumuladas | Núcleo observado | Distribución final | Comparación con el máximo |
|---|---|---|---|---|---|
| 1 y 0,80 | | | | | |
| 2 y 0,80 | | | | | |
| 1 y 0,90 | | | | | |

Guarda tres intentos de P01 por configuración. Salidas distintas ___ y aciertos de monto ___/3. Elige cómo copiar un monto y cómo proponer titulares. Justifica la diferencia. ¿Qué dos filas puedes contrastar para aislar T? ¿Qué controla la semilla? Anota una salida con sintaxis válida, los campos que concuerdan y su evidencia.

Antes de la pausa. Anota tu predicción antes de abrir la curva. Identifica sus ejes y unidades. Guarda las dos hipótesis aunque discrepen.

| Plan | Parámetros N | Tokens D | FLOP | Pérdida estimada en nats por token |
|---|---|---|---|---|
| A | | | | |
| B | | | | |

Espero menor pérdida en ___ porque ___. Espero menos errores de aprobación en ___ porque ___. Mediría ___ para comprobarlo.

## 4 · Decidir y revisar · 20:30–21:30

- Individual. Para mil órdenes, el modelo pequeño cuesta ___ CLP y el mayor ___ CLP. El ahorro se agota con ___ revisiones adicionales. ¿Qué plan medirías primero? ¿Qué cambiaría con cuatro veces el cómputo? Distingue parámetros, datos, costo de servir y calidad observada. ¿En qué condiciones sería viable un modelo menor? ¿Qué medición cambiaría tu elección?
- En equipo. Adjunta el CSV de nueve filas y el registro de ejecución. Marca cálculo, simulación o medición. Regresa a tu predicción para OC-2041. ¿Qué respalda tu decisión?
- Revisión cruzada. Error ___ / dos explicaciones ___ / único cambio ___ / resultado ___ / prueba que refutaría mi explicación ___. Conserva ambas corridas.
- Salida individual en documento nuevo. Usa la tarjeta que entrega el docente o el [caso autónomo](prelectura.md#salida-para-quien-estudia-sin-docente). Entrega el JSON. Justifica por separado la evidencia o su ausencia, el mecanismo que puede producir una cifra plausible y tu decisión de decodificación. Añade una conclusión, su límite y la próxima prueba.

Después de clase, repite la comparación con un folio nuevo. Separa los pilotos de la evaluación reservada. Lleva a U2 una pregunta sobre el origen de un fallo.
