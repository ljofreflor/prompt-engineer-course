# Práctica de multimodalidad · Unidad 7

## Comparar imagen y transcripción

**El folio determina qué se puntúa.** OC-2041 pide el importe aprobado de $180.000. Aquí se usa **OC-027 en ambos canales**. Antes de consultar el control de la lámina 16, registra tu predicción y la región que crees decisiva.

Usa [la imagen de la orden](orden-visual.png) y [su transcripción por filas](orden-transcripcion.txt). La transcripción conserva los caracteres y pierde la relación entre las dos columnas. La imagen conserva la estructura espacial. Envía primero un canal y luego el otro al mismo modelo multimodal, en conversaciones independientes.

Usa la misma instrucción en ambos casos.

> Extrae el folio, la fecha de emisión y el monto total vigente en CLP. Para cada campo, cita el texto o indica la región que lo respalda. Usa `null` y registra el motivo «no verificable» si el campo es ilegible o no se puede asociar con la orden vigente.

Antes de ejecutar, anota qué información esperas que cada canal conserve. Después, registra versión del modelo, configuración, salida y fuente por campo. Verifica contra folio **OC-027**, fecha **2027-07-19** y monto **48100 CLP**. Los $44.200 corresponden a la cotización anterior. Clasifica los errores de caracteres, orden de lectura, asociación de columna y extracción. La comparación controla el modelo cuando este admite ambos canales. Si necesitas dos modelos distintos, registra ese cambio y explica cómo limita la interpretación.

Si el proveedor no está disponible, evalúa ambos insumos manualmente y describe qué parte de la comparación quedó pendiente. La imagen se puede regenerar desde [el SVG](orden-visual.svg) con `rsvg-convert -f png -o orden-visual.png orden-visual.svg`.

## Comparar pasos de difusión

Con un mismo modelo y resolución, generar dos imágenes con el mismo texto y semilla usando menos y más pasos, por ejemplo 10 y 25 cuando el modelo admita ese rango. Mantener fijados el planificador y el resto de parámetros. Hacer una corrida de calentamiento, alternar el orden y anotar la latencia total observada y el costo de cada intento si se dispone de tarifa.

Evalúa legibilidad y dos características visuales pactadas antes del ejercicio. Compara qué se ganó por el tiempo o costo adicional. Si no hay un entorno de generación, usa la figura de la clase para explicar el mecanismo y deja los casilleros empíricos marcados como pendientes. Verifica licencia de los pesos, términos de uso de la plataforma y lo que documenta la ficha sobre procedencia de datos.

| Configuración | Pasos | Semilla | Latencia | Costo | Criterios visuales |
| --- | ---: | ---: | ---: | ---: | --- |
| Menos pasos | | | | | |
| Más pasos | | | | | |

## Preparar la defensa

Sigue la [pauta común del proyecto y la defensa](../proyecto.md). Lleva una recomendación, un resultado verificable sobre dos candidatos, una alternativa descartada y un límite de uso. Incluye un fallo que activaría abstención o revisión humana y una medición que haría cambiar la recomendación.
