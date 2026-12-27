# Guion 08/U6. Evaluación de modelos generativos

Cuatro horas lectivas. Pausas de 18:00 a 18:15 y de 20:15 a 20:30. Antes de clase prepara los documentos piloto, una partición reservada y formularios separados para ambos evaluadores. Comprueba el acceso a dos candidatos y al juez. Ten disponibles las salidas originales de contingencia. El [Taller 3](../../08/u06/README.md) distingue la simulación, la transferencia de U5 y la comparación propia. Los dos primeros conjuntos ya son conocidos.

## Bloque 1. Utilidad de una prueba pública, 17:00 a 18:00 (60 min)

- Apertura, 10 min. Láminas 1 a 8. Compara una respuesta imposible de procesar con una que permite pagar un subtotal incorrecto. Recuerda OC-2041. Pide identificar cuál error detecta un validador de estructura.
- Análisis, 25 min. Láminas 9 a 21. Aplica el marco de Liang et al. al escenario de extracción. Revisa contaminación, saturación y distancia al dominio. Pregunta qué significa preferir una respuesta y qué significa verificar una cifra.
- Aplicación, 25 min. Láminas 22 a 26. Cada pareja propone dos ejemplos que una media general ocultaría. Registra tarea, riesgo crítico, métrica y umbral. Ejecuta el ejemplo local y distingue formato inválido en d6 de subtotal incorrecto en d3.

## Bloque 2. Muestra y rúbrica, 18:15 a 19:15 (60 min)

- Diseño, 20 min. Láminas 27 a 38. Cuenta diferencias por documento. En el ejemplo hay cuatro discordancias de seis. Para planificar usa un segundo escenario hipotético de 20 en 100, mejora mínima de diez puntos y la aproximación de la guía. Reproduce 157 documentos y prueba 30 en 100. Pregunta cuándo la independencia deja de ser defendible.
- Etiquetado, 20 min. Láminas 39, 40 y 45. Dos personas anotan por separado identidad, campo, valor y fragmento en un piloto que incluya un monto ilegible y un subtotal. Guarda ambas fichas antes de discutir. Calcula el acuerdo inicial y registra qué casos explican la diferencia.
- Acuerdo, 20 min. Láminas 41 a 46. Resuelve los desacuerdos contra la fuente y conserva la decisión aparte. Fija versión de rúbrica, muestra, candidatos y regla de abstención. Abre el reservado solo cuando todo esté registrado. Las variaciones de una orden permanecen en el mismo grupo.

## Bloque 3. Juicio automático y humano, 19:15 a 20:15 (60 min)

- Explicación, 20 min. Láminas 47 a 56. Usa una regla exacta para el monto y una rúbrica para la explicación. Anticipa posibles preferencias de posición, estilo y longitud. Distingue el acuerdo observado del esperado por las frecuencias de cada persona.
- Práctica, 25 min. Láminas 57 a 59 y 65. Ejecuta `make lab-08-u06` y abre `labs/08/runs/u06-eval-report.json`. Reproduce el acuerdo 3/4 y κ = 0,60. Comprueba en d4 qué fecha corresponde a emisión. Después solicita dos veredictos reales sobre explicaciones del piloto en orden A/B y B/A. Conserva las salidas y traduce posiciones a identidad.
- Discusión, 15 min. Láminas 60 a 64. En el ejemplo el juez cambia en d2. Contrasta tus veredictos con las dos decisiones humanas originales. Pregunta si el cambio se repite y cuándo derivar un caso. Registra los datos pendientes si el juez estuvo indisponible.

## Bloque 4. Taller 3, 20:30 a 21:30 (60 min)

- Comparación, 25 min. Láminas 66 a 72. Primero ejecuta el puente de la guía con la repetición fijada de U5. Comprueba los 3/3 y 2/3 de la simulación y lee el recorte de OC-073. A continuación evalúa ambos modelos sobre los mismos reservados. Guarda entrada, respuesta, citas, formato y corrección por campo.
- Controles, 20 min. Láminas 73 a 75 y 82. Cambia únicamente el formato de un documento. En otra variante cambia únicamente el monto. Evalúa ambas predicciones sin añadir documentos al denominador. Justifica por qué la estabilidad por sí sola podría ocultar un error.
- Interpretación, 15 min. Láminas 76 a 81 y 83 a 85. Solicita distribución de fallos, diferencia pareada e incertidumbre compatible con el diseño. Discute abstención, recuperación y contradicción. Recoge conjunto versionado, rúbrica, anotaciones y juicio en ambos órdenes, análisis por caso y recomendación. Si el equipo ajustará el modelo, explica cómo renovará su prueba.

Lecturas del programa. Liang et al. (2023), Zheng et al. (2023), Ji et al. (2023) y la lectura sobre estabilidad de la planificación. [Referente de la práctica](../../../references/referents/curso-08-practicas.md).
