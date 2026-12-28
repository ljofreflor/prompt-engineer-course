# Hoja de trabajo · ¿Cuánto pasado necesitamos para predecir el futuro?

Nombre y equipo __________  Versión de Python __________  Identificador de corrida __________

Anota primero tu hipótesis. En pareja, una persona ejecuta y la otra verifica. Intercambien roles en B. Si una respuesta falla, guarda la primera versión y el cambio. Trabaja con los datos sintéticos de [la guía](README.md).

## El ejercicio de la orden, paso a paso

Completa una fila cada vez que la clase vuelva a OC-2041. La pregunta es siempre la misma, «Monto aprobado: $___».

| Paso | Lo que agrega | Tu resultado |
|---|---|---|
| 1 · Voto | La línea que autoriza el pago | |
| 2 · Piezas | El lugar donde se separan $180.000 y $225.000 | |
| 3 · Trigrama | La probabilidad de «$180» y lo que no alcanza a ver | |
| 4 · Una nota | Lo que se pierde al guardar una sola cifra | |
| 5 · Atención | Los pesos del subtotal y de la aprobación, y la mezcla | |
| 6 · Máscara | El efecto de agregar la respuesta y ocultarla | |
| 7 · Orden | El efecto de intercambiar las líneas, con y sin posición | |
| 8 · Costo | Tokens de la orden completa y costo de mil órdenes | |
| 9 · Decisión | Tu voto final y la prueba que lo sostiene | |

## 1 · De la letra a la orden · 17:00–18:00

1. OC-2041. ¿Firmarías el pago de $225.000? ___ Monto que defenderías ___ y cita literal ___. Dibuja una estrella junto a la pista. Tapa tu voto y anota una continuación probable del modelo ___.
2. ПРАВИЛ. Pares CV ___ / consonantes con sucesora ___. ¿Qué cambia si añades А? Completa «aprobad_» y explica qué pista necesitas para elegir la vocal. ¿Qué línea de OC-2041 cumple ese papel? Tras el signo $, ¿qué token sigue en cada lectura?
3. Cambia solo el monto inicial. Últimos dos tokens ___ y fila del trigrama ___. ¿Por qué dos historias distintas reciben la misma predicción? Calcula la probabilidad de «$» seguido de «180». Tras «$2», anota dos continuaciones posibles y una que exija corregir el prefijo.
4. Dibuja la nota que usarías para conservar el monto autorizado. Compara el resumen fijo con las mezclas de la lámina 34. Antes de cada revelación anota el prefijo ___, la pista con más peso ___ y la palabra que propones ___. Dibuja qué información determina los pesos. En el Transformer, ¿qué parte aporta la consulta Q y cuál entrega las claves K y los valores V? ¿Qué distingue entrenar de generar?
5. Antes de la pausa. Dibuja las posiciones que puede consultar la fila 2. Si el valor futuro pasa de 100 a 1.000, predigo que ___ porque ___. Conserva tu predicción.

**Ampliación autónoma.** Compara «c | asa» y «ca | sa». ¿Qué se conserva al unir? ¿Qué puede cambiar al consultar la tabla? Dibuja las tres rutas del Transformer. En el paso «Sumar» de la lámina 37, ¿qué queda si la actualización vale cero?

## 2 · De la máscara al documento · 18:15–19:15

Antes de ejecutar, calcula a mano los tres pesos, su suma y la salida. Adjunta código y distingue qué revela cada intervención.

| Intervención | Predicción | Pesos | Salida | Qué quedó fijo |
|---|---|---|---|---|
| Referencia | | | | |
| Solo valor futuro | | | | |
| Solo sin máscara | | | | |
| Solo consulta −1 | | | | |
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
