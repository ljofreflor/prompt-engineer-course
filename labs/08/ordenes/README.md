# Órdenes de compra sintéticas (hilo del curso 08)

Un solo paquete para u01–u07. No hay datos personales. El error que se sigue hasta la defensa es **confundir el subtotal con el monto aprobado**.

Documento canónico: `oc-2041.json`.

| Campo | Valor | Trampa |
|-------|-------|--------|
| Folio | OC-2041 | — |
| Fecha de emisión | 2026-03-12 | También aparece la fecha de recepción 2026-03-18 |
| Subtotal líneas | 225000 | Incluye tóner no autorizado |
| Monto aprobado | 180000 | Solo las resmas |
| Total con IVA | 267750 | No es lo que se pagó |

`oc-2042.json` repite el mismo contraste (subtotal 96000, aprobado 70000) como **ejemplo resuelto**, fuera de la reserva de evaluación de U3. `oc-2043.json` deja el monto aprobado ausente: la salida correcta es abstenerse, no copiar el subtotal.

La [guía de U3](../u03/README.md) separa práctica, entrenamiento y reserva. En U5 se pide el total vigente en otros documentos. En U7 se compara la imagen de OC-027 con su propia transcripción. Nunca puntúes una orden con el monto de otra.

La evaluación pareada de u06 (`labs/08/u06/demo.json`, caso `d3`) es el mismo fallo en un fixture corto: el modelo A se queda con el subtotal y el B con el total. No reemplazar estos JSON por documentos nuevos en cada lab.
