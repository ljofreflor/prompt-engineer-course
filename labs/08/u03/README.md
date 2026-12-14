# Unidad 3 · Comparar instrucciones y LoRA

El ejercicio usa comprobantes sintéticos en español. El modelo extrae folio, fecha y monto. Cada campo contiene el literal del valor y su respaldo en el documento. Para un campo ausente o ilegible, se espera `no verificable` y respaldo vacío.

## Análisis sin modelo

```bash
python3 labs/08/u03/lora_lab.py --demo
```

El reporte usa salidas didácticas escritas a mano. Permite practicar el contraste de variantes de manera pareada, incluida una regresión en un caso de control. Los resultados por caso evalúan JSON, contrato, exactitud, respaldo y abstención cuando corresponde.

## Entrenamiento

En un cuaderno con GPU, clonar el repositorio y abrir el directorio raíz. Instalar las dependencias en el entorno del cuaderno con Python 3.10–3.12. Usar una versión de PyTorch compatible con CUDA en ese entorno.

```bash
python -m pip install torch 'transformers>=4.45,<5' 'peft>=0.14,<1'
python labs/08/u03/lora_lab.py --train --device cuda --steps 6 --out tmp/u03-prueba.json
python labs/08/u03/lora_lab.py --train --device cuda --out tmp/u03-lora.json
```

El script descarga [Qwen2.5-0.5B-Instruct](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct) y entrena únicamente adaptadores en las proyecciones de consulta y valor. El equipo debe descargar el modelo y ensayar la corrida breve antes de clase. `--device auto` usa CUDA cuando está disponible y permite CPU, cuyo entrenamiento puede tardar. Para repetir la corrida con exactamente la misma base, pasar la revisión registrada en el JSON con `--revision`. Guardar también las versiones del entorno.

El ajuste usa 24 documentos con identificadores y plantillas distintos de la evaluación. La base y la versión adaptada reciben la misma instrucción, entradas y decodificación determinista. El reporte registra resultados por caso, tiempo de entrenamiento y memoria CUDA cuando corresponde. Encontrar una regresión en dos tareas de control orienta qué investigar con un conjunto más amplio. El tamaño de esta práctica permite inspeccionar el mecanismo y el protocolo de comparación.

**Entregable.** Reporte y adaptador identificables, un error que convenga investigar, un costo observado y una decisión justificada sobre cuándo usar el ajuste.
