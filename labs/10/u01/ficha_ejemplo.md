# Ejemplo resuelto — cobranza municipal (sintético)

Supuestos declarados. No es una medición real. La plantilla vacía del alumno es `ficha_especificacion.md`.

## Decisión
- Decisión objetivo: qué cuentas vencidas entran esta semana a gestión telefónica.
- Actor decisor: jefatura de rentas del municipio (equipo de 4 personas).
- Proceso actual / frecuencia: lista semanal armada por antigüedad de la deuda, los lunes.
- Costo del error: un falso positivo ocupa una llamada (supuesto: 8 minutos de ejecutivo). Un falso negativo deja la deuda sin contacto otra semana (supuesto: se usa el monto vencido como peso, no como hecho medido).

## Línea base
- Cómo se decide hoy: ordenar por días de atraso y llamar a las 40 primeras.
- Métrica observable hoy: proporción de cuentas contactadas que registran un compromiso de pago dentro de 7 días.
- Valor actual: desconocido — plan de medición: extraer dos meses del registro de llamados, sin subir datos personales a un proveedor.

## Predicción → acción
- Qué se predice: probabilidad de que un contacto esta semana obtenga un compromiso de pago.
- Qué acción habilita: incluir la cuenta en la lista de llamados. No debita, no publica, no denuncia.
- Ventana temporal: la lista se cierra a las 9:00 del lunes. Una respuesta después de esa hora no cambia la acción.

## NFR (presupuestos)
| Variable | Umbral | Unidad | Fuente / supuesto |
|----------|--------|--------|-------------------|
| Latencia e2e | 15 | minutos para las ~2.000 cuentas del lote | supuesto de operación; no es un SLO medido |
| Costo unitario | 2 | CLP por cuenta puntuada, orden de magnitud | supuesto para comparar; se reemplaza con tarifa vigente |
| Disponibilidad | el lote puede correr de nuevo el mismo lunes | — | si el servicio no responde, se usa la lista por antigüedad |
| Volumen | 2000 | cuentas / semana | supuesto de cartera chica |

Costo relativo del error, para comparar políticas, no para presupuestar:

\[
C = c_{FP}\, FP + c_{FN}\, FN
\]

\(c_{FP}\) y \(c_{FN}\) son los pesos de la fila «Costo del error». No se inventan tasas de error.

## Alternativas (incl. no-ML)
1. Seguir ordenando por antigüedad (la línea base).
2. Regla: llamar solo deudas mayores a un monto y con teléfono ya validado.

## Criterio de éxito (evaluable por un tercero)
En un mes retenido, la lista nueva obtiene más compromisos por hora de ejecutivo que la lista por antigüedad, sin aumentar los llamados a cuentas que ya tenían convenio. Si ese registro no existe, el proyecto no pasa de la ficha.

## Cuándo no usar un modelo
Si el equipo no puede decir qué cuenta como compromiso de pago en el registro, no hay etiqueta. Se mide la línea base y se deja el modelo para después.
