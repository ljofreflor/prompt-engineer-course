# Ejemplo resuelto — contrato de datos (sintético)

Plantilla vacía: `contrato_datos.md`. Sin datos personales. El caso es la lista semanal de cobranza de `../u01/ficha_ejemplo.md`.

## Productor ↔ consumidor
- Productor: extracto semanal de cuentas vencidas, armado por rentas.
- Consumidor: el puntaje que ordena la lista de llamados.
- Owner: jefatura de rentas. El equipo del modelo no reescribe el extracto.

## Esquema
| Campo | Tipo | Semántica | Nullable | Ejemplo sintético |
|-------|------|-----------|----------|-------------------|
| cuenta_id | string | Identificador opaco, no RUT | no | c-1044 |
| dias_atraso | int | Días desde el vencimiento, al cierre del domingo | no | 21 |
| monto_vencido_clp | int | Capital vencido, sin intereses punitorios | no | 85000 |
| telefono_validado | bool | Hubo un contacto exitoso en 90 días | no | true |
| compromiso_7d | bool | Etiqueta: compromiso de pago dentro de 7 días del llamado | sí, hasta que el plazo cierra | null |

## SLAs
- Frecuencia / frescura: un archivo por semana, disponible el domingo a las 22:00.
- Completitud mínima: supuesto 98% de cuentas con los cuatro campos de entrada. Por debajo, no se puntúa el lote.
- Estabilidad de esquema: agregar un campo es compatible. Renombrar `monto_vencido_clp` o cambiar su unidad es ruptura y exige versión nueva.

## Train / serve
- ¿Misma base de código de features? sí, el mismo cálculo para el archivo de entrenamiento y el del lunes.
- Features no disponibles en inferencia: `compromiso_7d` es etiqueta, no entrada.
- Joins con riesgo de fuga temporal: no se une el resultado del llamado de la misma semana.

## Etiquetas y feedback
- Fuente de etiqueta / latencia: el registro de llamados, 7 días después.
- Proxy si la etiqueta tarda: no se usa «contestó el teléfono» como si fuera compromiso.
- Reserva no intervenida: sí — supuesto, 10% de las cuentas quedan en la lista por antigüedad para poder comparar. El tamaño se mide, no se declara como hecho.

## Validación en entrada
- Checks automáticos: tipos, monto ≥ 0, días de atraso ≥ 0, sin identificador nacional en claro.
- Qué hacer si falla: la fila va a cuarentena. El lote no se reemplaza en silencio por la semana anterior.
