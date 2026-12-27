# Guion 08/U5. Inferencia, costo, latencia y contexto

Cuatro horas lectivas. Pausas de 18:00 a 18:15 y de 20:15 a 20:30. Antes de clase prepara dos precisiones de la misma versión y un segundo tamaño de la misma familia con una precisión común. Prueba el acceso, las tarifas y el medidor de memoria. Conserva una corrida real de contingencia con sus metadatos. Si falta una medición, regístrala como pendiente.

El caso de apertura es OC-2041. El [Taller 2](../../08/u05/README.md) usa [tres órdenes diferentes](../../08/u05/cases.json) para comprobar transferencia. En ellas se solicita el total vigente. Los tiempos sin modelo son ficticios. Usa las láminas de consulta cuando surja la duda y deja el resto como prelectura.

## Bloque 1. Latencia, 17:00 a 18:00 (60 min)

- Explicación, 20 min. Láminas 1 a 17. Pregunta qué significa ver una llave de apertura antes que el monto. Traza solicitud, primer token y último token. Con 25 tokens entre 0,4 y 1,6 segundos, los 24 intervalos promedian 50 ms.
- Medición, 25 min. Láminas 18 a 21 y 26. Alterna entrada corta y entrada con un anexo neutro a igual modelo y carga. Registra el primer y último evento con texto, la mediana y el rango. Si hay marcas por token, obtiene TTFT y TPOT. Señala qué queda sin medir si solo llegan eventos agrupados.
- Discusión, 15 min. Láminas 22 a 25. Pide un umbral para el primer avance en pantalla y otro para completar el lote. Pregunta cuándo se podría revisar el pago y qué prueba refutaría la explicación de la demora.

## Bloque 2. Costo, 18:15 a 19:15 (60 min)

- Explicación, 20 min. Láminas 27 a 36. Con diez llamadas de $10 y ocho aceptaciones, calcula $10 por intento y $12,50 por aceptación. Identifica tokens de entrada nuevos, reutilizados y de salida.
- Cálculo, 25 min. Láminas 37 a 40 y 45. Anota fuente y fecha de tarifa. Estima gasto por documento y al mes con el volumen y la política de reintentos. Cuenta cada orden resuelta una sola vez. Si faltan tokens o precio, deja explícito qué dato necesitas.
- Revisión, 15 min. Láminas 41 a 44. Intercambia el cálculo entre equipos. Cambia una hipótesis de volumen, caché o reintento. Comprueba si se sumaron también los fallos y cómo se informa aceptación cero.

## Bloque 3. Cuantización y tamaño, 19:15 a 20:15 (60 min)

- Explicación, 20 min. Láminas 46 a 58. Distingue pesos, memoria de claves y valores, carga simultánea y tamaño. Compara la intervención de Kwon et al. con la de Frantar et al. Cada equipo fija sus límites de calidad y latencia.
- Medición, 25 min. Láminas 59 y 65. Compara dos precisiones de la misma base. Fija hardware, órdenes, decodificación y carga. Registra memoria pico en MiB, tiempo y calidad por campo. Exige los dos archivos originales. Si se trabaja con la simulación, agenda la medición real.
- Elección, 15 min. Láminas 50 y 60 a 64. Primero resuelve el ejemplo de 7 y 14 mil millones de parámetros. Después compara los dos tamaños disponibles a igual precisión. Aplica umbrales comunes y anota qué configuración queda descartada y por qué.

## Bloque 4. Taller 2, 20:30 a 21:30 (60 min)

- Experimento, 30 min. Láminas 66 a 75. Compara las tres órdenes completas con sus recortes. En OC-073 prueba también la misma frase al principio, al medio y al final manteniendo el resto. Contrasta el control de posición de Liu et al. con la ausencia de la frase en el recorte.
- Evidencia, 20 min. Láminas 76 a 82. Conserva el texto recibido y las citas. Explica por qué la abstención de OC-073 deja una omisión del sistema y la de OC-109 resuelve el caso. Completa calidad, latencia, costo y proyección mensual con sus supuestos.
- Defensa, 10 min. Láminas 83 a 85. Pide una recomendación y una medición que la invertiría. Reúne protocolo, informe original, tablas de ambas comparaciones y fallos pendientes. Conserva el JSON para U6.

Lecturas del programa. Kwon et al. (2023), Liu et al. (2024) y Frantar et al. (2023). [Referente de la práctica](../../../references/referents/curso-08-practicas.md).
