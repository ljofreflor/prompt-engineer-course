# Guion 08/u03. Vías de adaptación y Taller 1

**Antes de clase.** Revisar las lecturas de Hu y Lewis, probar el entorno y conservar una corrida sobre las órdenes de práctica. Preparar una reserva docente distinta de los ejemplos publicados. Entregarla después de que cada equipo fije sus reglas. El [laboratorio](../../08/u03/README.md) documenta las entradas, el formato, la instalación y los comandos. La [guía de referentes](../../../references/referents/curso-08-practicas.md) enlaza la ficha de DeepLearning.AI y AWS.

## Bloque 1. Qué modifica cada vía (60 min)

- **10 min, láminas 1 a 6.** Pregunta cuánto pagar en OC-2041. Recoge cifra y cita. Resuelve OC-2042 en voz alta. De $96.000, el flete de $26.000 queda sin autorizar. El monto aprobado es $70.000. En OC-2043 falta la autorización y corresponde registrar `null` en monto y cita.
- **20 min, láminas 7 a 20.** Muestra cómo cambia la entrada al precisar la instrucción y al recuperar la línea omitida. Explica qué quedaría fijo si se entrenara el adaptador. Distingue la consigna, el documento y los parámetros.
- **30 min, láminas 21 a 26.** Pide que cada pareja prediga qué ocurrirá al cambiar solo la consigna y al retirar la aprobación. Clasifiquen tres fallos y corrijan por campo una respuesta de `make lab-08-u03`. El grupo debe identificar qué dato sostiene su elección.

## Bloque 2. Árbol de decisión (60 min)

- **20 min, láminas 27 a 35.** Dibuja el árbol con la clase. Comprueba disponibilidad y vigencia de la fuente, regla de salida, calidad de ejemplos, presupuesto y control de versiones.
- **25 min, láminas 36 a 43.** Contrasta una circular que cambia mensualmente y una plantilla que confunde folios. Pide una orden para cada escenario y una predicción que distinga dos alternativas.
- **15 min, láminas 44 a 45.** Cada equipo deja por escrito la combinación elegida, una alternativa descartada y la prueba que cambiaría su decisión.

## Bloque 3. Preparar y probar LoRA (60 min)

- **25 min, láminas 46 a 58.** Descompón una proyección de 1024 por 1024 en dos factores de dimensión interna 8. Calculen los parámetros entrenables y distingan el ahorro teórico de memoria y tiempo medidos. Explica qué cuantiza QLoRA.
- **20 min, láminas 59 a 65.** Cada equipo agrega una plantilla a las 24 órdenes de ajuste. Otra pareja revisa la fecha, el monto y la cita en una autorización y una ausencia. Deben justificar la separación por folio y plantilla. Revisa los controles de suma y escritura.
- **15 min, lámina 66.** Lanza la prueba de seis pasos con `--train` sobre casos conocidos. Guarda revisión, tiempo y memoria. Comprueba que el informe diga `prueba`. Si falla el entorno, usa las salidas didácticas e identifica qué medición sigue pendiente.

## Bloque 4. Taller 1 (60 min)

- **20 min, láminas 67 a 72.** Antes de mostrar las órdenes nuevas, registra la consigna, las reglas de aceptación y el costo que se medirá. Entrega la reserva y lanza `--train --evaluar` con su ruta y la misma revisión de la base. El programa compara las variantes con idénticas entradas y decodificación.
- **25 min, láminas 73 a 81.** Contrasta las filas de ambas variantes. Pide un acierto o error de monto con cita y una abstención. Examina por separado los seis controles. Si uno empeora, comprueba si cambió el contenido o el formato y diseña otra prueba.
- **15 min, láminas 82 a 87.** Cada equipo defiende su recomendación con resultados por caso, costo y limitaciones. Verifica el cuaderno, la plantilla revisada, el informe de evaluación y el adaptador. Introduce la pregunta de U4 sobre licencia y operación.

**Contingencia.** Si una corrida sigue en curso, conserva el trabajo del equipo y analiza las respuestas de respaldo. Completa el ajuste y entrega el informe real en la ventana autónoma prevista en la planificación. Una respuesta discutida en clase pasa a ser ejemplo de práctica. Mostrarla al grupo, por sí solo, no cambia los pesos del modelo.
