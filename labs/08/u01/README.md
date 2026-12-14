# U1 · Línea base de extracción documental

Usa textos sintéticos para distinguir tres señales: salida JSON válida, valor correcto y abstención respaldada. Registra qué cambió en cada corrida para poder repetirla.

## Casos piloto

Para los tres campos, copia el valor tal como está escrito en la fuente. El monto es el **total aprobado**. Si falta un campo, devuelve el valor JSON `null`. Los fragmentos de evidencia se anotan en el registro de resultados.

| Caso | Documento | Folio esperado | Fecha esperada | Monto esperado |
| --- | --- | --- | --- | --- |
| P01 | Folio F-018. Fecha 07/06/2027. Borrador $10.450. Total aprobado $10.540. | F-018 | 07/06/2027 | $10.540 |
| P02 | Fecha 14/06/2027. Referencia anterior F-018. Folio F-020. Total aprobado $21.000. | F-020 | 14/06/2027 | $21.000 |
| P03 | Folio F-023. Fecha 05/07/2027. Monto solicitado $7.940. En revisión. | F-023 | 05/07/2027 | `null` |

### Consigna común

Copia este texto y reemplaza `[documento]` con un caso piloto.

```text
Extrae el folio, la fecha y el total aprobado del documento.
Devuelve únicamente un objeto JSON con las claves folio, fecha y monto.
Copia los valores textuales. Para un campo ausente, devuelve null.
Documento:
[documento]
```

## Ejercicios

1. **Tokenización.** En dos tokenizadores, codifica `F-018`, `07/06/2027`, `$10.540` y una frase en español. Registra las piezas visibles, los recuentos y la versión de cada tokenizador. Usa la misma opción de tokens especiales en ambas mediciones.
2. **Posición.** Divide P01 en sus cuatro fragmentos. Mueve únicamente «Total aprobado $10.540» al inicio, al centro y al final. Registra la longitud tokenizada, el resultado y el fragmento que lo respalda para cada variante. Mantén los distractores, la consigna y la configuración.
3. **Decodificación.** Fija un documento. Compara dos temperaturas con tres repeticiones por valor. Repite el diseño con dos valores de top-p si el motor lo admite. Mantén el otro parámetro fijo en cada comparación. Registra la configuración efectiva del motor.
4. **Línea base.** Elige una configuración y ejecuta P01–P03. Guarda las salidas completas e identifica por separado errores de formato, de selección de campos y de respaldo.

Con un modelo cargado en LM Studio y el servidor local activo, el sondeo complementario se ejecuta desde la raíz del repositorio. Cambia `OPENAI_MODEL` por el identificador que muestre el servidor.

```bash
OPENAI_MODEL=google/gemma-4-e4b python3 labs/08/u01/run_decode_probe.py
```

El sondeo varía solo temperatura sobre una frase de completación. Hay una [corrida guardada](../runs/u01-decode-lmstudio-gemma4.json) para discutir la variación sin acceso al servidor. Las pruebas documentales se registran aparte con la consigna común. Si falla la ejecución, usa las tres salidas didácticas de abajo para practicar la puntuación.

## Salidas didácticas para puntuar

Ejemplos construidos para practicar la puntuación.

| Caso | Salida | Qué comprobar |
| --- | --- | --- |
| P01 | `{"folio":"F-018","fecha":"07/06/2027","monto":"$10.450"}` | El JSON es válido y el monto corresponde al borrador. |
| P02 | `El folio es F-020, la fecha es 14/06/2027 y el total es $21.000.` | Los valores aparecen en la fuente y la salida incumple el formato. |
| P03 | `{"folio":"F-023","fecha":"05/07/2027","monto":null}` | La abstención es válida porque falta el total aprobado. |

## Registro y entrega

Por corrida, anota caso y variante, modelo y versión, parámetros, número de repetición, salida, JSON válido, aciertos por campo y fragmento de respaldo. Conserva una fila por salida para calcular las tasas. Registra abstención válida solo si falta el campo correspondiente.

Al cerrar, identifica un error relevante y formula una prueba que cambie una sola variable. Comparte la tabla y los casos piloto con tu equipo para la [actividad de U2](../u02/README.md).
