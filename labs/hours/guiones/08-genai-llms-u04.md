# Guion 08/u04 · Abierto y cerrado

Corpus: las tres órdenes de `labs/08/ordenes/`. Referente: Full Stack Deep Learning, LLMOps (https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/). Lab: `labs/08/u04/estimate_cost.py`. Guía: `references/referents/curso-08-practicas.md`.

Usa la [práctica y pauta](../../08/u04/README.md) para contrastar el piloto ilustrativo con las mediciones de cada equipo.

## Bloque 1 · Apertura y licencias (60 min)

- 20 min. Distingue acceso a pesos, código, datos y licencia. ¿Qué permiso falta para uso comercial?
- 25 min. Verifica dos fichas y conserva enlace, cláusula, versión y fecha. Pide una evidencia pendiente.
- 15 min. Supón que la orden debe permanecer en el equipo. Vuelve a filtrar los candidatos. Usa datos sintéticos.

## Bloque 2 · Admisibilidad (60 min)

- 20 min. Define costos fijos, variables y capacidad. Fija dos aciertos sobre tres como mínimo, mediana de hasta 1,8 s y abstención obligatoria sin aprobación.
- 25 min. Puntúa A1–A3. A pasa. B acierta dos y es más rápido, pero atribuye $12.400 a la solicitud pendiente en A2. Justifica la exclusión.
- 15 min. Compara local y API en OC-2041 a OC-2043. Si falta acceso, identifica qué medición completar en el trabajo autónomo.

## Bloque 3 · Cruce condicional (60 min)

- 20 min. Supón que un reemplazo de B ya pasó los controles. Deriva el cruce de 100.000 órdenes al mes.
- 25 min. Ejecuta el caso de 4.000 órdenes diarias y contrasta $64.000 y $72.000 mensuales. Cambia solo la tarifa y guarda el JSON de cada escenario.
- 15 min. Fija `LOCAL_HOURS_PER_DAY=1`. ¿Se puede operar al volumen de cruce?

## Bloque 4 · Dependencia (60 min)

- 15 min. Retira la versión de A y entrega la ficha de C. ¿Qué salidas hay que volver a observar?
- 25 min. Repite A3 modificando solo la recepción. Si C sigue esa fecha, falla la emisión. Evalúa la abstención en A2 y revisa la mediana con igual carga.
- 20 min. Contrasta recomendaciones entre sala y chat. Pide un supuesto que cambie la decisión, los casos que la sostienen y un plan si el sustituto falla.
