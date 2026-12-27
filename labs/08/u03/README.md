# Unidad 3. ¿Qué cambia al activar LoRA?

Compara la misma base de instrucciones con y sin un adaptador. Mantén fijos la plantilla de chat, la consigna, las entradas y la decodificación. Antes de evaluar, escribe qué mejora en el monto aprobado justificaría el costo de entrenar y qué regresión te haría revisar la decisión.

## Una consigna para ambas variantes

Extrae el folio, la fecha de emisión en formato ISO y el monto **aprobado** en CLP como cadena de dígitos. En `evidencia` incluye los tres fragmentos literales, conservando el rótulo de emisión y el de aprobación. Si el monto carece de respaldo, tanto `monto` como `evidencia.monto` deben valer `null`. En este ejercicio las fechas con barras siguen día/mes/año y el rótulo «Fecha» por sí solo indica emisión.

Ejemplo resuelto con [OC-2042](../ordenes/oc-2042.json). El subtotal incluye $26.000 de flete sin autorizar.

```json
{
  "folio": "OC-2042",
  "fecha": "2026-04-02",
  "monto": "70000",
  "evidencia": {
    "folio": "OC-2042",
    "fecha": "Emisión 02/04/2026",
    "monto": "Monto aprobado: $70.000"
  }
}
```

La corrección verifica la estructura, luego el valor de cada campo y su cita. Acepta un fragmento literal que contenga la cita de referencia. Si otro fragmento también justifica el dato pero el comparador lo rechaza, conserva la salida y registra el desacuerdo en el cuaderno. Una orden cuenta como aceptada si cumple los tres campos con su respaldo o abstención.

## Preparación y separación de datos

| Uso | Qué contiene | Qué puedes hacer |
| --- | --- | --- |
| Práctica | OC-2041 a OC-2043 y dos controles | Resolver ejemplos, ajustar la instrucción y verificar el entorno. |
| Entrenamiento | 24 órdenes sintéticas de OC-2300 a OC-2323 | Revisar las etiquetas y practicar la adaptación. Es un tamaño didáctico. |
| Evaluación | Órdenes nuevas con y sin autorización y seis controles | Comparar una vez los modelos con el protocolo ya fijado. |

En una copia de [lora_lab.py](lora_lab.py), agrega una cuarta terna de rótulos a `patterns` dentro de `training_cases()`. Por ejemplo, usa `("Solicitud", "Emitida con fecha", "Total con aprobación")`. El generador seguirá produciendo 24 órdenes. Otra pareja debe comprobar un caso con monto y otro pendiente en esa plantilla. Guarda las dos etiquetas revisadas y explica por qué separaste las plantillas y los folios. Para inspeccionar los casos, ejecuta desde la raíz del repositorio en el entorno del cuaderno.

```python
from importlib import import_module

lab = import_module("labs.08.u03.lora_lab")
for case in lab.training_cases()[3::4]:
    print(case["document"], case["expected"], sep="\n")
```

Los casos de prueba quedan fuera del ajuste y de la elección de instrucciones. El archivo `reserva.json` ofrece tres órdenes nuevas, OC-2044 a OC-2046, para un ensayo reproducible. Está a la vista de quienes acceden al repositorio. Para una evaluación a ciegas, el docente entrega otro archivo de igual estructura una vez fijado el protocolo. El script detecta folios repetidos y exige casos con y sin aprobación. El docente comprueba la separación de plantillas y revisa las etiquetas.

## Cómo ejecutar cada etapa

Ejecuta desde la raíz del repositorio. Usa un cuaderno con Python 3.10 a 3.12. Para entrenar, instala una versión de PyTorch compatible con tu entorno y prueba la descarga del modelo antes de clase.

**1. Simulación sin GPU ni descargas.** Las salidas se escribieron para practicar la corrección. Busca un subtotal copiado y un control que conserva la palabra pero cambia el formato. Este comando no entrena ni abre la reserva. Las pruebas unitarias verifican también el archivo de ejemplo.

```bash
make lab-08-u03
python3 -m unittest discover -s labs/08/u03 -v
```

**2. Prueba técnica con entrenamiento.** Solo se puntúan órdenes de práctica. Guarda la revisión de la base que aparece en el JSON. El ensayo usa seis pasos y una parte de las 24 órdenes de ajuste.

```bash
python3 -m pip install torch 'transformers>=4.45,<5' 'peft>=0.14,<1'
python3 labs/08/u03/lora_lab.py --train --device cuda --steps 6 --out tmp/prueba.json
```

**3. Taller evaluado.** Fija la revisión obtenida en el ensayo. El archivo entregado por el docente ocupa el lugar de `tmp/reserva-docente.json`. Para practicar el procedimiento con la reserva incluida, quita solo la ruta que sigue a `--evaluar`. En CPU cambia `--device cuda` por `--device cpu` y calcula más tiempo para el ajuste.

```bash
REVISION=$(python3 -c 'import json; print(json.load(open("tmp/prueba.json"))["revision"])')
python3 labs/08/u03/lora_lab.py --train --device cuda --revision "$REVISION" \
  --evaluar tmp/reserva-docente.json --out tmp/taller1.json
```

El programa predice primero con [Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct). Entrena LoRA en las proyecciones de consulta y valor durante 24 pasos por defecto y vuelve a predecir sobre los mismos casos. Las referencias de prueba solo intervienen en la corrección. El reporte identifica el modo (`simulacion`, `prueba` o `evaluacion`), la consigna, cada entrada y las salidas completas. En las corridas reales guarda el adaptador, las versiones, el dispositivo, el orden de los folios usados, el tiempo de entrenamiento y el pico de memoria CUDA en MiB. En CPU ese último valor queda en `null`. Si conoces la tarifa, añade `--tarifa-clp-hora` seguida del precio por hora en CLP. El reporte estima el costo del bucle de ajuste a partir de los segundos medidos. Descarga, inferencia y espera quedan fuera. Sin tarifa, el costo monetario queda en `null`. Identifica también en el reporte si se usó la reserva de ejemplo.

## Entrega y decisión

Adjunta el cuaderno, la copia del generador con la plantilla revisada, la partición justificada, el informe real de evaluación y el directorio del adaptador. Si falta tiempo o falla el entorno, trabaja con la simulación en clase y completa la corrida real en la ventana autónoma. El modo queda registrado en el informe.

- Para cada orden, compara formato, folio, fecha, monto y cita. Cuenta abstenciones correctas sobre órdenes sin aprobación. Conserva las respuestas rechazadas.
- Informa por separado los controles de suma y mayúsculas. Distingue contenido incorrecto de formato incorrecto. Un control que empeora merece una prueba más amplia antes de hablar de olvido general.
- Justifica si mantendrías la instrucción o el adaptador. Incluye un caso que explique tu decisión, el costo observado y una limitación. Si revisas el ajuste tras consultar la reserva, usa otros casos para una nueva evaluación.
