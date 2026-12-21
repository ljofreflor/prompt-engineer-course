# Curso 08 · Clase 1 · Preparación para ensayo

**21 de diciembre de 2026.** ¿Cuánto pasado necesitamos para predecir el futuro? El objetivo es que el alumno explique una continuación del modelo, compruebe qué cifra autoriza una orden y conserve la evidencia de su decisión.

[Programa](programs/08_GenAI_y_LLMs.docx) · [Planificación](programs/08_GenAI_y_LLMs_planificacion.md) · [Guion de clase](labs/hours/guiones/08-genai-llms-u01.md) · [Cinco resultados y corrección](wiki/synthesis/teach-08-u01.md) · [Mapa de U2 a U7](wiki/synthesis/mapa-08-u02-u07.md)

## Revisión ampliada · Partida en 8bd27fb

El guion y el programa mantienen 240 minutos lectivos. Se conserva la pregunta de Márkov y la orden OC-2041. La versión de 49 láminas aporta la separación entre apuesta y resolución, la de 48 aporta el conflicto de pago y la de 57 aporta la reconstrucción histórica y las pruebas de aula. La nueva edición se construye sobre esas tres fuentes.

**Primera entrega · 69 láminas.** Se rehizo el primer bloque, láminas 1–36. Antes de combinar los valores de atención se distinguen las notas de Cho, las consultas de Bahdanau y las tres rutas del Transformer. Se añadió una comparación de recuentos con las mismas letras en distinto orden. El índice resuelve sus enlaces por tema. Se verificaron el programa, la compilación, los 20 tramos del guion, la proyección y la lectura continua. Siguen tokenización, posición, decodificación, escalamiento y transferencia.

**Segunda entrega · 76 láminas.** El segundo bloque llega hasta la 55. La demostración de pares contrapone la longitud de una ruta a las celdas de la matriz. La de BPE coincide con `Tokenizador(n)` para 0, 1, 8, 15 y 64 fusiones en los dos importes de OC-2041. La hoja separa las cuatro condiciones de copia y las seis de posición. La clase conserva los contrastes de tiempo e IDs incluso cuando los lectores empatan.

**Tercera entrega · 84 láminas.** En las láminas 56–75 se pasa de la primera pieza que distingue dos montos a un sorteo de cuatro respuestas. Los nueve resultados de P01 con semillas 0, 1 y 2 coinciden con el simulador de Python. Los equipos separan sintaxis, esquema y respaldo. Antes de la pausa, distinguen dos hipótesis sobre pérdida media y errores de aprobación. Pasaron las 18 pruebas y las 11 celdas de código del cuaderno desde el ZIP.

**Cuarta entrega · 90 láminas.** En el último bloque se comparan Gopher y Chinchilla con las tablas 1 y 6 de Hoffmann et al. (2022). El umbral de costo distingue revisiones comunes y adicionales. El equipo recupera su apuesta sobre OC-2041, deja nueve filas reproducibles, cambia una regla y busca un ejemplo que discrimine las causas. Cada alumno resuelve una orden nueva, justifica tres decisiones y plantea una prueba para U2. El guion conserva 20 tramos, cuatro horas de clase y las dos pausas aparte.

**Índice y comprobaciones.** La [página de la unidad](https://ljofreflor.github.io/prompt-engineer-course/cursos/08-genai-llms/u01/#indice) y la [presentación](https://ljofreflor.github.io/prompt-engineer-course/cursos/08-genai-llms/u01/clase/) permiten buscar por número, título, autor o año. Se comprobaron los 90 destinos en móvil y proyección, cinco ecuaciones centradas, 35 láminas con revelado y 69 combinaciones con teclado en 14 experimentos. Se verificó la lectura con y sin JavaScript. Los resultados del programa se contrastaron con el Word. El ensayo en la sala, la medición en un modelo real y el tiempo que requiere cada grupo siguen pendientes.

**Contraste con la fuente de 1913.** Las láminas 3 y 4 permiten contar los pares CV y VV y contrastarlos con 19.999 pares del estudio de Márkov. La versión 1.2 del laboratorio calcula el 43,19 % de vocales, el 66,3 % tras consonante y el 12,8 % tras vocal a partir de las páginas 594 y 596 de la traducción de 2006. Coinciden tabla, código y cuaderno. Se ejecutaron 19 pruebas y las 11 celdas desde la descarga.

## Registro anterior · Preparación de las 57 láminas

### 1 · Diagnóstico

La revisión inicial `3fb5dd40901846c1b8329cb402357815ee1477ae` conserva el código de la presentación de `e1d1bd4` y añade cuatro ilustraciones. Se conservaron las imágenes, el caso OC-2041, las órdenes piloto y el sondeo histórico de temperatura. El control automático ya daba L3. La página de unidad declaraba cuatro de los cinco resultados del programa. Faltaba explicitar el efecto de la posición de la información.

El principal obstáculo para el aprendizaje era atribuir el error al mecanismo correcto. La prueba exige predecir el efecto, variar una cosa, comprobar qué se mantuvo fijo y admitir resultados que contradigan la hipótesis. Una respuesta bien formada puede citar una cifra que figura en la orden y aun así usar el campo equivocado.

La [historia de la presentación](wiki/synthesis/acid-08-u01.md) separa la versión intermedia de unas 94 láminas anotada el 16 de diciembre, las 48 publicadas con `e1d1bd4` y las 57 de `667533f`. El archivo de la versión intermedia sigue sin localizarse.

### 2 · Laboratorio y primera secuencia

- [Práctica](labs/08/u01/README.md) y [cuaderno](labs/08/u01/clase1.ipynb). La preparación del entorno es autónoma. Python ejecuta los cálculos de la sesión sin conexión. Se separan los resultados calculados, la simulación, la estimación con un ajuste publicado y la medición opcional en un servidor.
- [Presentación](src/content/slides/08-genai-llms/u01.ts) y [guía de lectura](labs/08/u01/prelectura.md). La primera versión de 57 láminas incluyó seis experimentos. Al revisar los cambios de estado se corrigieron textos de fuentes recortados y una ecuación que desbordaba en el teléfono. La lectura continua ofrece la explicación y el respaldo estático de cada prueba.
- [Iteración de la apertura](https://github.com/ljofreflor/prompt-engineer-course/commit/3b09b9d). El alumno clasifica letras en Oneguin, compara «orden» y «pago», toma dos decisiones sobre OC-2041 y pregunta qué información debe conservar. Se declara por separado la evidencia de los cinco resultados.
- [Iteración de atención](https://github.com/ljofreflor/prompt-engineer-course/commit/7f06bf1). Con una misma orden se cambia la consulta y se construye una fila de atención antes de aplicar la máscara. La [última iteración de las láminas](https://github.com/ljofreflor/prompt-engineer-course/commit/667533f) retoma el primer token distinto de P01, separa formato y fidelidad y estima el costo de revisar errores. La clase cuenta ahora con ocho experimentos.

### 3 · Seis saltos conceptuales revisados

Se siguieron los mismos seis problemas desde la apertura hasta el ensayo técnico. La numeración corresponde a `667533f`. Para los seis hay ahora un ejemplo o intervención antes de pedir la explicación. Falta comprobar con alumnos si pueden transferirla.

| Dificultad de la versión inicial | Comprobación en la clase |
|---|---|
| Suponer que cada dígito es un token | 7–9 y 30–32. Dos vocabularios segmentan los mismos pesos chilenos. Cambia la primera pieza que distingue dos montos. |
| Presentar Q, K y V antes del problema | 11–21. Intentar transmitir una sola nota, consultar distintas partes de la fuente y cambiar la consulta dejando las claves y los valores fijos. |
| Normalizar sin explicar de dónde salen los pesos | 20–27. Pasar de masas 1 y 2 a pesos que suman uno. Repetir con un dato prohibido y controlar el efecto de la máscara. |
| Predecir siempre una caída en el centro | 33–36. El lector parcial falla en el centro y el lector completo empata en las tres posiciones. Ambos son reglas de aula. |
| Usar un logit antes de explicar qué puntúa | 37–42. Distinguir las posiciones de entrada de las piezas del vocabulario y ensayar la selección con cuatro alternativas explícitas. |
| Interpretar una pérdida sin unidades ni decisión | 45–51. Comparar nats por token al mismo costo de entrenamiento y revisar por separado el costo de servir las solicitudes. |

### 4 · Verificación técnica

| Prueba reproducible | Resultado |
|---|---|
| `npm run build` | 94 páginas HTML en el sitio completo. La presentación de 08/U1 tiene 57 láminas. |
| `python3 scripts/compliance_check.py --strict` | Las 25 unidades alcanzan L3. El cotejo de la primera unidad verificó cinco resultados textuales y su evidencia. |
| `make test-08-u01` | 18 pruebas. Incluyen controles de máscara, orden, copiado con límite de entrada, decodificación y validación documental. |
| `make lab-08-u01` | La simulación de referencia acepta 7 de 9 filas. El control que busca la autorización acepta 9 de 9. Ambas cifras describen los pilotos del ejercicio. |
| Descomprimir `dist/labs/08/u01.zip` en una ubicación nueva | 13 archivos cotejados con sus fuentes. La comprobación, las siete etapas y la ejecución conjunta funcionaron sin red. Con un kernel de Python aparte se ejecutaron las 11 celdas de código del cuaderno. |
| Proyectar las 57 láminas en Chromium | Recorrido a 1024 × 768, 1280 × 720, 1366 × 768 y 1920 × 1080. Se probaron 38 estados de ocho experimentos, 24 láminas con revelaciones, navegación por teclado y la transición entre las tablas 23 y 24. |
| Abrir la lectura y los accesos directos | Lectura a 390 y 1100 píxeles con y sin JavaScript. Se revisaron los 26 enlaces, el cambio de formato en la lámina 17 y el centrado de las cuatro ecuaciones. |
| Sumar los intervalos del guion | 20 tramos consecutivos. 20 + 60 + 40 + 40 + 35 + 45 = 240 minutos lectivos. Descansos de 18:00 a 18:15 y de 20:15 a 20:30. Jornada de 17:00 a 21:30 en Santiago. |

### 5 · Preparación del material

Autoevaluación editorial. La nota ponderada suma el peso de cada dimensión multiplicado por su puntaje y dividido por tres. Se considera preparada para ensayo desde 85 puntos y un mínimo de 2 en cada dimensión.

| Dimensión | Peso | Sobre 3 | Evidencia y límite |
|---|---:|---:|---|
| Rigor científico y matemático | 20 % | 3 | [Pruebas](labs/08/u01/tests/test_u01.py) y cálculos independientes de los controles de atención y muestreo. |
| Pedagogía | 20 % | 2 | [Guion](labs/hours/guiones/08-genai-llms-u01.md) con diez transiciones y cuatro comprobaciones. Falta ensayo en sala. |
| Cobertura oficial | 15 % | 3 | Programa y [matriz](wiki/synthesis/teach-08-u01.md) cotejados con los productos de la hoja. |
| Laboratorio reproducible | 15 % | 3 | Ejecución limpia del ZIP y del cuaderno. El servidor local es una extensión. |
| Historia y conceptos | 10 % | 3 | [Cronología](src/components/Cronologia08.astro) y revisión de los seis puntos anteriores con sus contraejemplos. |
| Visualización e interacción | 10 % | 3 | Pruebas de estados, tamaños, teclado y respaldo de lectura en Chromium. |
| Evaluación del aprendizaje | 5 % | 2 | [Hoja](labs/08/u01/hoja.md), rúbrica y transferencia individual. Faltan respuestas reales de estudiantes. |
| Calidad editorial | 5 % | 3 | Revisión comparada de las versiones de 49, 48 y 57 láminas. Se corrigieron referencias, términos y recorridos entre formatos. |

**Resultado estimado para ensayo · 91,7/100.** No se midió la eficacia en aula. Las duraciones lectivas son estimaciones. La corrección detallada y las tarjetas de evaluación se mantienen fuera del sitio y del ZIP estudiantil.

### 6 · Tres comprobaciones para el ensayo

1. Cronometrar el paso de la letra al monto. Antes de la lámina 11, pedir dos respuestas distintas y una cita que autorice el pago.
2. Retomar la fila tras la primera pausa. Verificar la salida a mano y en el Mac del docente. Confirmar que se puede seguir en papel y, si se usa LM Studio, registrar modelo, plantilla y configuración.
3. Reservar los últimos diez minutos para una orden nueva. Comprobar que cada persona identifica el campo, justifica la decisión y explica cuándo abstenerse. Guardar la primera respuesta y la corrección.
