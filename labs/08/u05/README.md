# Taller 2. ¿Conviene enviar el documento entero?

La orden OC-2041 nos enseñó a distinguir el monto aprobado del subtotal. En este taller el campo solicitado cambia al **total vigente**. Procesa las tres órdenes sintéticas de [cases.json](cases.json). Extrae también el folio y la fecha de emisión. Conserva la respuesta y las citas literales de cada campo.

## 1. Ensayo sin proveedor

Desde la raíz del repositorio, con Python 3.10 o posterior, ejecuta `make lab-08-u05`. También puedes ejecutar directamente el programa.

```bash
python3 labs/08/u05/measure_inference.py --output labs/08/runs/u05-inference.json
```

El modo sin `--model` simula respuestas, tiempos, consumo y tarifas. Con tres repeticiones hay nueve intentos por condición y tres documentos distintos. La versión completa acepta 9/9 intentos y los recortes 6/9. Identifica antes de mirar el informe qué condiciones cambiarían la decisión.

| Documento | Total vigente | Qué comprobar |
| --- | --- | --- |
| OC-031 | $48.000 | La cotización previa de $45.000 queda fuera de la respuesta. |
| OC-073 | $21.800 | El recorte conserva $18.000 de la versión preliminar. Ante la omisión, devolver `null` es adecuado para lo recibido. El sistema aún debe recuperar el dato. |
| OC-109 | `null` | El total es ilegible en la propia orden. La abstención también resuelve la tarea completa. |

El JSON de cada respuesta tiene `folio`, `fecha`, `monto` y `evidencia`. Los valores son cadenas o `null`. La fecha usa AAAA-MM-DD. El monto usa dígitos de pesos chilenos sin separadores. Dentro de `evidencia`, las mismas tres claves contienen una cita literal o `null` si corresponde abstenerse. La regla automática comprueba valor y coincidencia literal. Revisa que la cita respalde el **significado** del campo. Una cifra preliminar también podría aparecer literalmente.

Para auditar la recuperación, `support` identifica por campo el índice del fragmento correcto desde cero. Un índice nulo indica ausencia en el original. `retrieved` enumera los fragmentos del recorte. La entrada que recibió el modelo se conserva como `context` en cada intento y `coverage` registra presencia, omisión o ausencia de origen. Las etiquetas y los índices quedan fuera de la consulta.

## 2. Medición con un modelo

Utiliza un servidor autorizado con API compatible con OpenAI y transmisión de texto. El valor predeterminado es LM Studio local en el puerto 1234. Para otro servidor configura `--base-url` o `OPENAI_BASE_URL`. Usa solo órdenes públicas o sintéticas. Mantén las credenciales fuera de los archivos.

Define `BASE_P` y `BASE_Q` con los ID exactos de **dos precisiones de la misma versión** y `EQUIPO` con hardware y versión del servidor. Antes de cada medición carga solo la configuración prevista y haz un calentamiento separado. Repite en orden inverso con nombres de salida nuevos.

```bash
python3 labs/08/u05/measure_inference.py --model "${BASE_P:?indica el primer ID}" \
  --hardware "${EQUIPO:?indica el equipo}" --cache caliente --repeats 5 --output p.json
python3 labs/08/u05/measure_inference.py --model "${BASE_Q:?indica el segundo ID}" \
  --hardware "$EQUIPO" --cache caliente --repeats 5 --output q.json
```

Indica `--cache caliente` únicamente si la verificaste. En caso contrario, omite el argumento. Mantén casos, plantilla, límite de salida, temperatura, equipo y carga. Si el proveedor rechaza `stream_options`, añade `--without-stream-usage` y revisa si informó consumo. El programa alterna el orden entre documento completo y fragmentos en cada repetición.

| Qué comparar | Evidencia que se entrega |
| --- | --- |
| Latencia | Mediana y rango desde la solicitud hasta el primer y el último evento con texto, en ms. Identifica si el usuario necesita ver un avance o disponer de toda la respuesta. |
| Reloj de tokens | Con marcas por token, calcula TTFT hasta el primero y TPOT como tiempo entre primero y último dividido por N − 1, si N > 1. Un evento puede incluir varios tokens. Si falta telemetría, deja ambos indicadores pendientes. |
| Cuantización | Registra versión de la base, bits, herramienta de memoria, alcance del medidor, pico en MiB, tiempos y aciertos por campo en ambas precisiones. Mide el proceso de inferencia o el acelerador con el mismo procedimiento. |
| Elección de tamaño | En una segunda comparación mantén la precisión y usa dos tamaños de la misma familia. Fija calidad mínima, demora máxima y presupuesto antes de abrir los resultados. Excluye los candidatos que incumplan. |
| Disponibilidad | Si hay un solo modelo o faltan mediciones, identifica qué comparación queda pendiente y cómo la completarás. La simulación solo acredita que el protocolo se entiende. |

**Control de longitud y posición.** Trabaja sobre una copia de `cases.json`. Para longitud añade un anexo neutro a las órdenes completas y deja los demás campos fijos. Para posición, prepara tres copias con la frase del total vigente de OC-073 al principio, en el medio o al final. Reordena los índices de `support` y `retrieved` para que estos últimos sigan seleccionando los mismos fragmentos en el mismo orden. Ejecuta cada variante con `--cases ruta.json`, el mismo modelo real y un archivo de salida propio. Compara las versiones completas entre sí. Después contrástalas con el recorte que omite la frase. Los tres textos breves ensayan el control. Para estudiar contexto largo usa anexos idénticos y registra la longitud. La simulación reproduce las etiquetas por construcción.

## 3. Costo y entrega

Usa `--input-rate`, `--output-rate`, `--currency` y `--rate-source` para documentar tarifas por millón, moneda, fuente y fecha. Sin consumo o tarifa, el informe deja el costo en blanco. Para operación local adjunta un cálculo con precio por hora, tiempo utilizado y supuestos. Corrige por caché solo cuando la política y el consumo reutilizado estén documentados. Incluye recuperación si tiene costo.

- Divide el gasto de todos los intentos entre el número de intentos y después entre las aceptaciones. Si ninguna respuesta pasa, informa el gasto y deja el segundo cociente sin definir.
- Separa repeticiones de medición y reintentos operativos. En producción suma los intentos por folio y cuenta a lo sumo una aceptación por documento. Proyecta el costo por documento recibido al volumen mensual. Por ejemplo, 1.000 órdenes con 1,2 llamadas de $10 en promedio cuestan $12.000 antes de costos adicionales.
- Entrega protocolo, informes originales, tabla comparativa por documento, fuente de tarifas y recomendación. Indica número de documentos, repeticiones, dispersión, fallos de cobertura y la condición que invertiría la decisión. Con pocas repeticiones no se puede caracterizar bien la cola de latencia.

Conserva el JSON completo para la [transferencia al Taller 3](../u06/README.md). El evaluador acepta las cuatro claves y comprueba la entrada de cada condición.
