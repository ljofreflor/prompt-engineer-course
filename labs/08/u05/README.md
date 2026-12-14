# Taller 2 · Inferencia documental

El mismo modelo extrae folio, fecha y monto de tres órdenes sintéticas. La comparación alterna documento completo y fragmentos recuperados previamente. En un caso, los fragmentos omiten el monto vigente. El ejemplo permite detectar una falla de recuperación y medir cómo afecta el costo por respuesta aceptable.

## Ejecutar

Desde la raíz del repositorio, con Python 3.10 o posterior.

```bash
python3 labs/08/u05/measure_inference.py
```

La ejecución predeterminada usa salidas y tiempos simulados. El informe permite revisar el protocolo, la regla de aceptación y las fórmulas antes de llamar a un modelo. Con tres repeticiones, el ejemplo produce nueve intentos por condición, nueve aceptaciones con el documento completo y seis con los fragmentos.

Para medir un modelo real, prepara un servidor OpenAI-compatible con API de transmisión y usa su ID exacto.

```bash
python3 labs/08/u05/measure_inference.py \
  --model ID_DEL_MODELO --hardware "Equipo y versión del entorno" --repeats 5
```

El servidor predeterminado es LM Studio local en el puerto 1234. Puedes cambiarlo con `--base-url` o `OPENAI_BASE_URL`. Si el servidor no admite `stream_options`, usa `--without-stream-usage`. El costo queda vacío cuando el proveedor no informa tokens. Si conoces la tarifa, especifica entrada, salida, moneda y fuente fechada con `--input-rate`, `--output-rate`, `--currency` y `--rate-source`. La fórmula del script cobra la tarifa general por todo token de entrada. Para una tarifa diferenciada por caché, añade el cálculo y la evidencia de esa política al informe.

## Qué medir

- Mantén el modelo, la instrucción, el límite de salida y el conjunto documental. Registra versión del servidor, hardware, estado de caché y orden de ejecución. Para estudiar cuantización, repite el protocolo con dos precisiones de la misma base y registra memoria pico mediante el medidor del entorno.
- `first_event_ms` mide el tiempo hasta el primer evento con texto desde el cliente. `last_event_ms` mide el tiempo hasta el último. Un evento puede agrupar varios tokens. Para informar TTFT o TPOT, confirma que el servidor proporciona tiempos por token o usa su telemetría.
- La rúbrica automática verifica que los valores coincidan con sus etiquetas y que su evidencia aparezca en el contexto. Revisa manualmente si el fragmento respalda el significado del campo. Las abstenciones justificadas en campos ausentes cuentan como acierto.
- La tabla de salida resume costo por intento y por intento aceptable. Para proyectar costo por documento, suma los reintentos de cada documento y cuenta una aceptación como máximo. Los casos repetidos de este ejercicio representan ensayos independientes.
- Entrega el JSON de la corrida, el protocolo y una recomendación. Compara mediana y rango, y especifica qué evidencia haría cambiar tu decisión. Una muestra de tres casos permite practicar el método y localizar errores concretos.
