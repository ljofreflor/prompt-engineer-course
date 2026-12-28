---
type: synthesis
course: 08
sources:
  - programs/08_GenAI_y_LLMs.docx
  - programs/08_GenAI_y_LLMs_planificacion.md
  - src/data/programs/08-genai-llms.json
  - references/bibliography.bib
  - wiki/entities/08-u01.md
  - wiki/pedagogy/authoring-08.md
updated: 2026-12-28
---

# 08/U1 · ¿Cuánto pasado necesitamos para predecir el futuro?

[Programa, §7](../../programs/08_GenAI_y_LLMs.docx) · [Planificación](../../programs/08_GenAI_y_LLMs_planificacion.md) · [Resultados textuales](../entities/08-u01.md) · [Clase](../../src/content/slides/08-genai-llms/u01.ts) · [Guion](../../labs/hours/guiones/08-genai-llms-u01.md) · [Hoja](../../labs/08/u01/hoja.md) · [Laboratorio](../../labs/08/u01/README.md)

Una persona puede adivinar una letra mirando el sujeto. Autorizar un gasto exige además localizar una aprobación. Conserva durante toda la jornada las dos apuestas sobre [OC-2041](../../labs/08/ordenes/oc-2041.json), la continuación probable y la cifra que admite la fuente. En las ilustraciones, el aprendiz azul muestra el problema y la estrella indica una pista. El conteo, la intervención o el registro ponen a prueba cada analogía.

## Secuencia de la clase 1

**Lunes 7 de junio de 2027, hora de Santiago.** Cuatro bloques de 60 minutos. Las láminas cuentan desde 1. La lectura, el diagnóstico y la instalación son autónomos. Las duraciones son estimaciones para ensayo.

| Hora | Láminas | Problema, intervención y producto |
|---|---|---|
| 17:00–17:12 | 1–5 | Votar el pago con una cita de la orden. Leer la tesis y los cinco resultados. Ubicar las siete unidades y las evaluaciones. |
| 17:12–17:23 | 6, 10, 13, 14 | Distinguir clase de letra, letra, token y monto autorizado. Recuperar el voto al descubrir la última línea. |
| 17:23–17:36 | 18–21 | Cambiar el importe y conservar el sufijo. Explicar dos continuaciones posibles y cómo la elegida se incorpora al prefijo. |
| 17:36–17:46 | 23, 31, 33, 34 | Contrastar resumen fijo y atención. Dibujar la consulta antes de revelar la siguiente palabra. |
| 17:46–18:00 | 36, 38, 40, 42, 45 | Traducir, separar entrenamiento de generación y anticipar el efecto de cambiar el valor futuro de 100 a 1.000. |
| 18:00–18:15 | 45 | Pausa. Conservar el estado de la pizarra. |
| 18:15–18:35 | 46–51 | Completar la fila, cambiar el valor futuro, restaurarlo y quitar la máscara. Distinguir peso, acceso y posición. Entregar el cálculo, el código y una conclusión limitada a la cabeza estudiada. |
| 18:35–19:15 | 53, 54, 56–66 | A, 15 min. Segmentar, estimar costo y contrastar con dos tokenizadores reales. B, 25 min. Leer los aciertos de Liu por posición. Mover la pista con el multiconjunto de IDs fijo. Conservar el error y un posible empate. |
| 19:15–19:55 | 67–80 | C, 40 min. Apuesta individual, contraste por parejas y auditoría conjunta. Registrar tres núcleos y separar repetición, sintaxis, esquema y respaldo. |
| 19:55–20:15 | 81, 83–87 | Presupuestar dos entrenamientos, leer la curva y guardar una hipótesis de pérdida. |
| 20:15–20:30 | 87 | Pausa. Dejar ambos planes visibles. |
| 20:30–20:45 | 88–92 | Recuperar la hipótesis y defender una medición antes de decidir qué modelo servir. |
| 20:45–21:30 | 93–99 y 101 | Pilotos y línea base de equipo, 20 min. Explicaciones rivales y repetición por pares, 15 min. Documento nuevo, justificación individual y cierre, 10 min. |

El [programa](../../src/data/programs/08-genai-llms.json) agrupa arquitectura, tokenización y contexto, decodificación y escalamiento. La práctica que abre B2 concluye un problema de B1. La decisión que abre B4 concluye el de B3. La ruta de proyección con `?aula` recorre 74 láminas en los cuatro bloques, 22 en la primera hora. Los atajos N y P siguen esa ruta, que salta los rótulos «Prelectura», «Consulta» y «Lecturas». El índice mantiene las 102, incluidas compuertas, aprendizaje de la tabla de vectores y tabla histórica. Recurrencia y atención ocupan 24 min antes de la primera pausa y 20 después. Escalamiento se reparte en 20 y 15. Suma lectiva de 36 + 44 + 40 + 40 + 35 + 45 = 240 minutos. Las dos pausas completan 270.

El ejercicio de OC-2041 crece en nueve pasos (láminas 2, 13, 18–20, 23, 40, 42, 45, 47–50, 56 y 93) y P01 en cinco (63, 68, 70, 75 y 79). La atención usa siempre las claves 0 y ln 2 y los valores 4 y 10. La máscara agrega una tercera línea y conserva la salida 8. El [guion](../../labs/hours/guiones/08-genai-llms-u01.md#dos-ejercicios-que-crecen) resume en qué queda cada paso.

## Matriz de los cinco resultados oficiales

| Resultado y explicación | Actividades del alumno | Evidencia | Corrección y recuperación |
|---|---|---|---|
| 1 · Generación autorregresiva. Láminas 2, 6–22 y 23–52. [Vaswani](../sources/vaswani2017attention.md), figura 1, ecuación 1 y tabla 1. | Construir el mismo sufijo, comparar dos rutas de acceso, calcular y perturbar una fila causal. | Dos apuestas, producto de probabilidades, dibujo, fila calculada, código y tres salidas. | Justifica qué se puede ver y qué se debe generar. Separa una intervención de su control y limita la afirmación causal. Si hay fuga futura, rehacer la máscara antes de normalizar. |
| 2 · Tokenización, español, costo y cifras. Láminas 13–18 y 53–58. [Jurafsky y Martin](../sources/jurafskymartin2026slp.md), §2.4. | Prueba A. Contar dígitos y presupuestar mil órdenes con dos vocabularios. Copiar el total en español e inglés, con un límite de 48 tokens y sin recorte. | Versión, IDs, segmentos, reconstrucción, discrepancia de conteo, tarifa en CLP y acierto de copia por texto y condición. | Reconstrucción exacta, unidades de precio coherentes y un error de conteo. Delimita el efecto del recorte a estas dos frases. Si infiere calidad a partir del costo, pedir una tarea y una métrica independientes. |
| 3 · Posición y uso de evidencia. Láminas 48–50 y 59–66. [Liu](../sources/liu2024lostmiddle.md), figura 1 y tablas 1 y 6. | Prueba B. Mover una oración entre tres posiciones y anticipar los resultados de dos políticas de acceso. | Frecuencias de IDs, acierto y cita por ubicación, propuesta de rediseño. | Longitud y multiplicidad constantes. Admite empates e identifica qué impone el simulador. Si atribuye el efecto al modelo, pedir los IDs del motor y comprobar truncamiento. |
| 4 · Decodificación, variación y reproducibilidad. Láminas 67–80 y 93–99. [Holtzman](https://arxiv.org/abs/1904.09751), §§3.1 y 3.3, y [Atil](https://arxiv.org/abs/2408.04667). | Prueba C. Cambiar T y p por separado, contrastar con la opción voraz y evaluar contenido y formato. | Logits, masas, núcleo, probabilidades finales, respuestas distintas y aciertos sobre tres intentos por configuración. | Aplica temperatura primero, incluye la opción que alcanza o supera p, renormaliza y justifica la configuración y el límite de la semilla. Si confunde validez y verdad, dejar las claves y cambiar el importe. |
| 5 · Escalamiento y elección de tamaño. Láminas 81–92. [Kaplan](../sources/kaplan2020scaling.md), §2, y [Hoffmann](../sources/hoffmann2022chinchilla.md), tablas 1, 2 y 6 y apéndice D.2. | Calcular ambos planes, contrastar la hipótesis con el ajuste e identificar una condición que cambiaría la decisión. | Dos presupuestos, ejes y unidades, umbral de revisiones humanas para mil órdenes y medición pendiente. | Separa igualdad de FLOP, pérdida estimada y costo de uso. Condiciona la decisión al mínimo de calidad y plazo. Si lee exponentes como porcentajes, pedir los factores al cuadruplicar el presupuesto. |

### Antes, durante y después

- **Antes.** La [guía autónoma](../../labs/08/u01/prelectura.md) propone una primera pasada de 35 minutos incluida en las 11 horas autónomas de U1. La planificación distribuye 2 h de lectura, 3 h de práctica, 4 h de proyecto y 2 h de preparación individual.
- **En la sesión.** Cada bloque empieza con una apuesta individual. Las parejas alternan ejecución y revisión. La puesta en común conserva también los empates y los casos que contradicen la hipótesis. Quien participa a distancia usa la misma hoja y puede entregar el dibujo en una foto.
- **Salida formativa.** Resolver una orden inédita sin ayuda. Exigir tres razones independientes, una por evidencia, otra por mecanismo y otra por la decisión de decodificación. Si falta alguna, devolver una observación específica y entregar otra orden. Las tarjetas y la pauta de respuestas permanecen en la copia del docente. La guía ofrece un caso autónomo distinto.
- **Después.** Repetir con otro folio, registrar la variable modificada y conservar ambas corridas. La tabla de nueve filas de P01–P03 y el JSON abren el registro del proyecto. Son pilotos conocidos. Guardar aparte los documentos de evaluación, incluso si falla la demostración.

## Qué cambia en cada transición

| Hipótesis previa | Prueba que la tensiona | Aporte y límite |
|---|---|---|
| Una clase de letra o una terminación basta. | Comparar APROBADA y APROBADO, luego dos prefijos con «ad». | Márkov (1913) y Shannon (1948, 1951) permiten plantear preguntas distintas. Un conteo local sigue siendo útil con repertorios pequeños y estables. |
| La recurrencia siempre pierde el primer dato. | Contrastar una nota que reemplaza toda cifra con otra que protege una aprobación. | El estado de Elman (1990) y las compuertas de LSTM (1997) permiten conservar señales. Representar palabras con vectores en una ventana fija, como Bengio (2003), aborda la generalización. |
| Una única nota sirve para toda la traducción. | Traducir «orden aprobada» a partir de una nota y luego con acceso a cada pista. | En 2014 Cho usa un resumen fijo, Bahdanau pondera posiciones por salida y Sutskever invierte la entrada. Volver a consultar cuesta espacio. El resumen puede bastar para una frase corta. |
| Toda consulta necesita un recorrido en serie. | Proponer una ruta antes de ver la figura 1. Marcar acceso futuro y contar pares para cuatro y ocho posiciones. | Vaswani (2017) paraleliza el trabajo por capa al entrenar. Generar mantiene la dependencia del prefijo. BERT y GPT (2018) disponen de información diferente. |
| Más contexto, mejor formato o más parámetros garantizan fidelidad. | Pedir una cita al mover la autorización, validar una cifra falsa y comparar pérdida a cómputo fijo. | El costo de la memoria, la precisión documental y el presupuesto de entrenamiento son magnitudes distintas. La elección exige una medida de la tarea. |

## Continuidad y material de referencia

[Mapa de cobertura de U2 a U7](mapa-08-u02-u07.md) · [Bibliografía con claves](../../references/bibliography.bib) · [Pasajes, curso, práctica con licencia y blogs](../../labs/08/u01/prelectura.md#material-de-referencia) · [Cronología en el sitio](../../src/components/Cronologia08.astro).

La prueba de la afirmación de Google sobre rutas cortas distingue pasos en serie de operaciones por pares. Cronometrar hardware y lotes sería otra prueba. La curva de DeepMind se contrasta con el ajuste publicado y requiere validación fuera del ejemplo. La tarea 1 de Stanford CS336 permite adaptar código conservando el aviso MIT. Los diagramas de Cho y Vaswani se dibujaron aquí para la orden. Los artículos y recursos de terceros se enlazan.
