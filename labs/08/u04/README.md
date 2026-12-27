# Unidad 4 · Comparación de aprovisionamiento

Usa el mismo conjunto de comprobantes sintéticos y la misma rúbrica de extracción para ambos candidatos. El costo se compara entre configuraciones que cumplen los mínimos de calidad, latencia y control del dato acordados por el equipo.

## Dos fichas para verificar

- **Qwen2.5-0.5B-Instruct.** Ubicar licencia, versión o revisión, archivos de pesos y condiciones de redistribución. Distinguir la licencia de la ficha y los datos que efectivamente publica. [Ficha del modelo](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct)
- **GPT-4.1 mini.** Identificar la versión, modalidad de acceso y qué se puede fijar con un snapshot. Examinar las condiciones del servicio y del manejo de datos que aplican a la cuenta del ejercicio. [Ficha del modelo](https://developers.openai.com/api/docs/models/gpt-4.1-mini)

Para cada candidato, guardar la URL, fecha de consulta y evidencia de cada condición. Registrar qué dato falta para cerrar la decisión.

## Punto de cruce

```bash
python3 labs/08/u04/estimate_cost.py
python3 labs/08/u04/estimate_cost.py --json
API_IN_USD_PER_1M=0.05 API_OUT_USD_PER_1M=0.10 python3 labs/08/u04/estimate_cost.py
LOCAL_HOURS_PER_DAY=1 python3 labs/08/u04/estimate_cost.py
```

El caso base usa valores ilustrativos, incluida la tasa de cambio. La curva local suma depreciación y soporte simulados (38 920 CLP al mes), energía ociosa (1 080 CLP al mes a 8 h por día) y dos marginales (energía incremental y otros costos), que suman 0,20 CLP por documento. La API cuesta 0,60 CLP por documento con el volumen de tokens de ejemplo. El cruce es 100 000 documentos por mes. La tarifa reducida deja a la API por debajo de la pendiente local y elimina el cruce positivo. Reservar una hora por día modifica tanto el costo fijo como la capacidad. En ese escenario el cruce calculado queda sobre la capacidad local.

Cambiar los supuestos mediante las variables del script. Si además hay costos de red, preparación de datos, revisión manual o reintentos, incorporarlos como fijos o marginales con su unidad declarada. Si calculas el costo por respuesta aceptable, divide el costo computable entre los documentos que superan la rúbrica y explicita el protocolo de muestreo.

**Entregable.** Fichas de candidatos, restricciones, comparación en CLP por mes, sensibilidad a un supuesto y un plan de sustitución probado con el caso documental.

## Caso para ensayar la jornada · Revisión de órdenes

Un equipo de compras recibe **120.000 órdenes mensuales**. Quiere extraer folio, fecha de emisión y total aprobado. Requiere una mediana de latencia de hasta **1,8 s**, al menos dos documentos aceptados de tres en esta prueba exploratoria y abstención si el total no está aprobado. Dos candidatos permiten practicar la selección. **Las fichas, respuestas y tiempos de este caso son ilustrativos.** En el trabajo de proyecto, contrastar las restricciones y licencias con las fichas oficiales.

| Ficha de trabajo | A · Pesos disponibles | B · API comercial |
| --- | --- | --- |
| Acceso y operación | Descarga de pesos. La organización opera el servicio y fija la revisión del modelo. | Acceso mediante API. El servicio opera externamente y el contrato debe especificar las versiones disponibles. |
| Evidencia que falta | Condiciones de redistribución de la revisión elegida y capacidad que la organización puede reservar. | Condiciones de retención y uso de datos de la cuenta del ejercicio, más política de retiro de versiones. |
| Parámetros ilustrativos | Costo fijo 40.000 CLP/mes y marginal de 0,20 CLP/documento. | Costo marginal de 0,60 CLP/documento. |

Usa fecha ISO, monto entero en CLP y `null` cuando falte la evidencia. Los tres documentos son ejemplos didácticos.

| Caso | En la fuente | Salida de A y latencia | Salida de B y latencia |
| --- | --- | --- | --- |
| A1 | OC-027. Emisión 19/07/2027. Subtotal $42.000. Total aprobado $48.100. | OC-027, 2027-07-19, 48100 · 1,3 s | OC-027, 2027-07-19, 48100 · 0,7 s |
| A2 | OC-028. Emisión 20/07/2027. Solicitado $12.400. Estado: pendiente. | OC-028, 2027-07-20, `null` · 1,5 s | OC-028, 2027-07-20, 12400 · 0,6 s |
| A3 | OC-029. Emisión 21/07/2027. Recepción 22/07/2027. Total aprobado $26.000. | OC-029, 2027-07-21, 26000 · 1,6 s | OC-029, 2027-07-21, 26000 · 0,8 s |

### Guion de trabajo en equipos

| Bloque | Núcleo de 50 minutos | Extensión de hasta 10 minutos |
| --- | --- | --- |
| 1 · Apertura | 10 min para leer el problema, 15 para distinguir peso, licencia y operación, 15 para buscar un dato verificable en una ficha oficial o leer la ficha de trabajo y 10 para discutir qué evidencia falta. Entregar una decisión sobre qué haría elegible a cada candidato. | Añadir la exigencia de mantener una versión fija por un año. Pedir evidencia concreta que respalde la factibilidad. |
| 2 · Admisibilidad | 10 min para fijar criterios antes de ver las respuestas, 15 para puntuar los casos en pares, 15 para comparar errores y latencia, y 10 para defender quién pasa a la comparación de costos. | Proponer revisión humana solo en casos con falta de aprobación. Definir qué habría que medir para considerar esa opción. |
| 3 · Punto de cruce | 10 min para formular ambos costos, 15 para resolver el caso base, 15 para que cada equipo pruebe una variante de tarifa o capacidad con el script y 10 para comparar los supuestos que cambiaron el veredicto. | Incorporar un costo hipotético por revisión manual y examinar cuándo la decisión vuelve a cambiar. |
| 4 · Sustitución | 10 min para leer la nueva condición, 20 para revisar resultados y definir criterios de reemplazo, 10 para redactar un memo de decisión y 10 para recibir revisión de otro equipo. | Incluir un caso con explícita falta de fecha. Formular si corresponde autorizar un piloto limitado o suspender la sustitución. |

**Nueva condición del bloque 4.** La versión de A deja de recibir mantenimiento. Un sustituto C resuelve A1 y A2 correctamente, pero toma la fecha de recepción en A3. Registra latencias de 1,7, 1,8 y 2,0 s. Decidan qué prueba adicional pedirían antes de aceptar C y qué modo de operación mantendrían mientras tanto. Cada memo debe tener una decisión, un supuesto, una evidencia y un criterio de revisión.

**Pauta de puesta en común.** A supera las condiciones ilustrativas de calidad, latencia y abstención. B cumple la mediana y acierta dos de tres, pero la cifra de A2 carece de aprobación y activa la restricción de abstención. Con 120.000 órdenes, el modelo de costo da **64.000 CLP/mes para A** y **72.000 para B**, siempre que A tenga capacidad para ese volumen. C cumple los mínimos observados en los tres ejemplos, incluida la mediana de 1,8 s, y falla en una fecha con distractor. Esto permite justificar una prueba dirigida antes de sustituir la versión. Tres documentos permiten discutir la decisión y preparar una prueba de aceptación más amplia.

## Resolución del piloto y comprobación con dos proveedores

Calcula los tres criterios antes de consultar esta pauta. A acierta 3/3 con mediana 1,5 s. B acierta 2/3 con mediana 0,7 s, pero devuelve $12.400 para una solicitud pendiente en A2. La abstención es obligatoria. Solo A supera el filtro del piloto. Antes de usarlo en el proyecto hay que comprobar su licencia y el entorno autorizado.

**Escenario condicional.** Supón que una nueva versión de B supera la misma prueba. A 4.000 órdenes diarias durante 30 días se comparan $64.000 en operación local con $72.000 por API. El cruce de 100.000 órdenes mensuales solo orienta la decisión entre candidatos admisibles y dentro de capacidad.

```bash
REQ_PER_DAY=4000 python3 labs/08/u04/estimate_cost.py --json > costos.json
```

**Comprobación para el proyecto.** Ejecuta [OC-2041, OC-2042 y OC-2043](../ordenes/README.md) con una versión local y una API autorizada para texto sintético, en sesiones separadas, con la misma instrucción, campos, límite de salida y política de reintentos. Pide folio, emisión y monto aprobado en CLP con cita por campo y `null` si no hay aprobación. Conserva una fila por documento y candidato.

| Caso y versión | Fecha y entorno | Salida y cita | Acierto y abstención | Tiempo total y reintentos | Costo y fuente | ¿Admisible? |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Informa qué parámetros no pudiste igualar. Si falta acceso, usa A1–A3 para ensayar, identifica las filas ilustrativas y completa la comparación con ejecuciones registradas del mismo protocolo. Prueba el sustituto C cambiando solo la recepción en A3. Si vuelve a extraer esa fecha, explica qué requisito sigue incumplido.
