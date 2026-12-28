# Wiki — log

Append-only. Formato: `## [YYYY-MM-DD] ingest|query|lint | resumen`

## [2026-12-16] bootstrap | Crear árbol wiki/ + overview (capas raw/wiki/schema; slides ≠ wiki)

## [2026-12-16] ingest | Seed curso 08: programa JSON→sources/programa-08 + entities u01–u07; Directivas→pedagogy/authoring-08; Reveal lessons→pedagogy/reveal-chrome; acid-test→synthesis/acid-08-u01; concepts token, autorregresion, atencion-causal, lost-middle, temperatura; index.md

## [2026-12-16] lint | Pase inicial → lint.md (gaps concepts u02+, viz-catalog pendiente, Acto 0 aún no en deck)

## [2026-12-16] query | Léxico: mazo→presentación; UI=Clase; overview § Léxico; authoring/acid/index/lint alineados

## [2026-12-16] lint | Re-pase vocab → lint.md (Acto 0 sigue gap de delivery)

## [2026-12-16] ingest | u01 papers→sources (vaswani, jurafsky stub, liu, kaplan, hoffmann) + concept escalamiento + synthesis/teach-08-u01; entity/index actualizados

## [2026-12-16] lint | u01 digesto OK; gaps: teach u02–u07, resto papers, Acto 0 delivery

## [2026-12-16] query | Acid sesión1 (tmp) vs u01.ts actual → aprendizajes elenco + backlog P0–P2; acid-08-u01.md actualizado (Acto0 contenido OK; orden/duplicado/guion/prelectura pendientes)

## [2026-12-16] query | P0 delivery: u01 Acto0 primero + dedupe; guion §0 admin; acid-08-u01 marcado P0 hecho; P1–P2 pendientes

## [2026-12-16] query | P1 delivery: tesis/historia, eval map, sintético+por qué, puente u04/u05, rótulos, viz+metáfora antes de causal, isoFLOP≠TCO; P2 densidad/Bommasani/viz-id pendientes

## [2026-12-16] query | u01 story rewrite TED (~50 slides): cold open OC → Acto0 corto → beats por bloque; sync tmp:4328

## [2026-12-16] query | Prompt editor clase ← PlexorMedia + SAGE + Winkel → wiki/pedagogy/prompt-editor-clase.md

## [2026-12-16] query | u01 copy grabación: headline test + assertion titles; teach-08-u01 spine (bloque 3 sin «dado»); L3 intacto

## [2026-12-21] query | 08/U1 · De Márkov a OC-2041. Guion de 240 minutos lectivos, dos pausas aparte, matriz de los cinco resultados y mapa de continuidad de U2 a U7 en [la guía de preparación](synthesis/teach-08-u01.md).

## [2026-12-21] lint | 08/U1 · [Historia de las versiones](synthesis/acid-08-u01.md). La nota de unas 94 láminas del día 16 precede a la reescritura. El paquete de GitHub Pages de e1d1bd4 contiene 48 y la presentación de 667533f tiene 57.

## [2026-12-21] query | 08/U1 · [Reconstrucción en 90 láminas](synthesis/acid-08-u01.md). El [guion](../labs/hours/guiones/08-genai-llms-u01.md) articula 20 tramos y 14 experimentos con los [cinco resultados](synthesis/teach-08-u01.md). El índice permite buscar por número, título, autor o año.

## [2026-12-21] ingest | 08/U1 · [Márkov, traducción de 2006](https://doi.org/10.1017/S0269889706001074), pp. 594 y 596. La lámina 4 y el [laboratorio](../labs/08/u01/README.md) distinguen el recuento de cinco pares de los 19.999 pares del estudio.

## [2026-12-22] ingest | 08/U1–U7 · [Revisión curricular](pedagogy/prompt-revision-08-u01.md#revisión-curricular). Primer contraste de consignas de Stanford, NTU, Carnegie Mellon y Princeton con las evidencias de la planificación UAI.

## [2026-12-22] ingest | 08/U1–U7 · [Doce cursos de once universidades](pedagogy/prompt-revision-08-u01.md#comparación-de-los-12-cursos). El [registro de 84 cruces](../references/referents/curso-08-comparacion-universitaria.csv) distingue temas declarados, ejercicios y evidencia insuficiente.

## [2026-12-22] query | 08/U1–U7 · [Matriz de 36 resultados](pedagogy/prompt-revision-08-u01.md#matriz-de-los-36-resultados) y [decisiones docentes](pedagogy/prompt-revision-08-u01.md#decisiones-para-las-siete-unidades) para 28 h lectivas. Se reprodujo una incompatibilidad de formato al evaluar en U6 las tres salidas simuladas de U5. Los materiales de aula quedan sin cambios.

## [2026-12-22] update | 08/U1 · [Clase de 99 láminas](../src/content/slides/08-genai-llms/u01.ts) y [guion](../labs/hours/guiones/08-genai-llms-u01.md). Se separan tabla y tríos de Márkov, reconstrucción e IDs de «casa», vectores de entrada y contexto, atención cruzada y salida. El [laboratorio](../labs/08/u01/README.md) distingue mediciones de tokenización y cálculos didácticos. La [revisión](pedagogy/prompt-revision-08-u01.md) registra intervenciones y preguntas para el ensayo.

## [2026-12-27] update | 08/U1–U7 · [Segunda pasada](pedagogy/prompt-revision-08-u01.md) y [evaluación de partida](https://github.com/ljofreflor/prompt-engineer-course/issues/2). Se revisaron los siete guiones, los diagnósticos y la [pauta del proyecto](../labs/08/proyecto.md). La transferencia U5 a U6 conserva las respuestas y sus citas. La [prueba de las clases](../scripts/check-08.mjs) comprueba que sigan presentes los dibujos y las visualizaciones.

## [2026-12-28] update | 08/U1 · [Clase de 102 láminas](../src/content/slides/08-genai-llms/u01.ts) y [guion](../labs/hours/guiones/08-genai-llms-u01.md). La orden, la tesis y los objetivos abren la clase. Se añaden tablas con tokenizadores reales, aciertos por posición (Liu, tabla 6) y reproducibilidad ([Atil et al.](https://arxiv.org/abs/2408.04667) y [Thinking Machines](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)). La ruta de sala sale de los rótulos y cubre los cuatro bloques.

## [2026-12-28] update | 08/U1 · Ejercicio que crece con OC-2041 en nueve pasos y P01 en cinco. El [laboratorio](../labs/08/u01/mecanismos.py) 1.3 unifica los números de la atención y la máscara.

## [2026-12-28] update | 08/U1 · Las 102 láminas forman un grafo que termina en la decisión individual (`necesita` en la [presentación](../src/content/slides/08-genai-llms/u01.ts), comprobado por la [prueba](../scripts/check-08.mjs)). Se reescribe la prosa para que cada lámina diga por qué aparece y qué deja pendiente. Se añade un mapa en los objetivos y al abrir los bloques 2 a 4.

## [2026-12-28] query | Curso 08 · [Otros cursos, clase por clase](../references/referents/curso-08-otros-cursos.md). Dieciséis cursos con enlaces directos, cruzados con los bloques de las siete clases. La clase 4 es la que tiene menos referentes.
