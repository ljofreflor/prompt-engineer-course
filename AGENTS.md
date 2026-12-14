## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Site `base` is `/prompt-engineer-course/` (GitHub Pages). Always resolve public URLs with `asset()` from `src/lib/base.ts` — never hardcode root-relative paths that ignore the base.

Do not commit secrets, MCP dumps, one-shot probes, or loop scratch: keep them under `tmp/` (gitignored). Teacher gate credentials live only in env / local notes, not in the repo.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Brand UAI (sitio + clase)

Source of truth: `src/styles/uai-tokens.css` (from uai.cl Magíster IA).

- **UI never names Reveal.js** — alumno/profesor see “Clase” / “Abrir clase”. Reveal is an implementation detail (dev docs / `AGENTS.md` only).

- Negro navbar `#15171a`, primary `#00AFD8`, soft bg `#f3f5f7`, gray `#616365`
- Fonts: **UAI Corporativo** 300 (h1) / 800 (h2); body **Roboto**
- Labels like site `h4.label-uai`: primary, Roboto 800, no ALL CAPS
- Brand must read in the first viewport without depending on chrome alone (logo in black top bar, same as `Header.astro`)
- Avoid “tech dark” decks, purple glow, left accent rails, and floating badge clutter — they read as generic product UI, not UAI
- **Diseño sigue a la función:** las clases deben destacarse por atractivo visual **sin exagerar**. Tipografía, espacio, un diagrama claro y motion sobrio > ornamentación. Si un elemento no enseña o no jerarquiza, no va. Nada de partículas, glow, confetti ni “wow” vacío

Reveal theme: `public/styles/reveal-uai.css` (keep in sync with `src/styles/reveal-uai.css`). Class page: `src/pages/cursos/[slug]/[unit]/clase/index.astro`.

### Reveal lessons learned

- Astro strips/bundling can drop plain `<script src>` for Reveal UMD — load with `<script is:inline src=…>` and call `Reveal.initialize()` after `load`
- We ship `reveal.css` **without** a stock Reveal theme — set `.reveal { font-size: var(--r-main-font-size); }` **and** explicit `font-size` on `h1`/`h2`/`h3`. Variables alone do nothing; without `.reveal` font-size, `em` on headings collapses to the 16px root
- LM Studio / Gemma reasoning: prefer `message.content`, fall back to `reasoning_content` (see `labs/09/common.py` and `labs/smoke_local.py`). Smoke may need `max_tokens` ≥ 64 and should not print raw CoT when a terminal `OK` is present
- Do **not** put chrome inside scaled `.slides section` (`position:absolute; bottom:0` sits mid-slide). Use **fixed** viewport topbar/footer outside Reveal
- Footer unit line uses `.slide-chrome__meta--unit` with ellipsis (`min-width:0; text-overflow:ellipsis`); org label is `--org` + `flex-shrink:0` — long `unit.title` otherwise cuts mid-word
- Section slides: kicker = `Bloque N · tiempo`; hero h2 = topic name — never make “Bloque N” the visual hero
- Do **not** repeat the section subtitle as muted text under the hero (it duplicates kicker time + topic)
- Title/section slides: flex-center content in the safe area between fixed topbar and footer; avoid “stuck in the corner” emptiness
- Reveal sets `display:block` on `section` — use `display: flex !important` on `.slide-title` / `.slide-section` or centering will silently no-op
- Title slides: left-aligned composition (label → cyan rule → Corporativo 300 title → muted subtitle), not centered void
- After visual changes: screenshot title + section + bullets locally; then verify live Pages once deploy lands (CDP/`getComputedStyle` on `h1` ≈ 80px and `.slide-topbar` present)
- `devToolbar.enabled: false` in `astro.config.mjs` — keeps clase screenshots clean; re-enable temporarily if debugging Astro islands
- Prose paragraphs that start with `Lab:` render as `.uai-lab` (mono + soft strip); keep lab paths in that form in slide copy
- **Terminal se ve terminal:** comandos, salidas de shell, `make …`, trazas CLI y prompts de REPL usan `type: "terminal"` (`lines[]` → panel `.uai-terminal` en clase). Paths cortos en prosa pueden seguir con `Lab:` → `.uai-lab`. Nunca como viñeta Roboto ni título Corporativo si el contenido es lo que se escribe o pega en consola
- Never use a filesystem path as the slide `title` / h2 — human title in Corporativo; path only in a `Lab:` prose line
- Critique log (scratch): `tmp/reveal-uai-critique.md` — promote durable lessons into **this file**
- Keep Reveal overrides registered in `src/content/slides/index.ts` whenever adding `uNN.ts` decks; pair with `src/content/units` blocks when the unit page should show full syllabus copy
- Content `h2` needs a wider measure (~32ch) than section heroes (~16ch); long Spanish titles otherwise wrap mid-phrase and look broken
- Curso 08–11 Reveal overrides are complete (`08` through `u07`; `09`–`11` through `u06`) — rotate critique; prefer visual polish + labs over new skeleton decks
- Title slides: prefer ≤2 lines for h1; portada uses `2.1em` / `22ch` — if CDP still reports ~3 lines, shorten the slide `title` further (full name stays on the unit page / footer meta)
- Reveal arrow controls stay low-opacity until hover so they don’t fight the UAI chrome in projection
- **Clase = atractivo funcional, no tip deck ni showreel:** cada unidad debe tener **más** slides `type: "viz"` (objetivo: ≥1 diagrama conceptual fuerte por bloque de 60 min cuando el tema lo admite). Motion dirigido (beats, hold, revelación) solo para aclarar el concepto; si distrae, recortar. D3 = geometría/datos; GSAP = timing. Barra: legible en proyección de magíster, no slideware SaaS ni motion-design reel
- **D3 siempre en marcha:** ejemplificar conceptos con animaciones D3 (+ GSAP sobrio) es trabajo **continuo**, no un sprint puntual. Prioridad permanente del loop: unidad con 1 viz / 4 bloques → añadir el siguiente diagrama que enseña; no sustituir con más bullets. Si el bloque es teoría abstracta (pipeline, sesgo, tope, trade-off), **primero** dibujar; el texto acompaña
- D3 illustrations: `type: "viz"` + `viz` id from `VizId` in `src/lib/slides.ts`; registry in `public/scripts/reveal-viz.js` (vendor `public/vendor/d3/d3.min.js`). Colors from UAI tokens only. Remount on `slidechanged` so animations replay when revisiting. One idea per viz — sparse, large type, readable from the back row
- Viz contrast: avoid white fills on `#f3f5f7`; use soft fills / negro / primary on white `.uai-viz` canvas. No unicode-subscript-only labels (use `x_t`)
- **Ecuaciones → LaTeX** (contenido): en clase usar `type: "equation"` con `latex` y explicación. KaTeX renderiza al compilar. Viz labels siguen en `x_t` ASCII. Marco en `COMPLIANCE.md` §4.9.
- Available viz ids: `react-loop`, `prompt-anatomy`, `prompt-sensitivity`, `cot-verify`, `injection-surface`, `automation-levels`, `abstain-escalate`, `lost-middle`, `sft-align`, `lora-adapters`, `openness-axes`, `quant-ladder`, `context-stack`, `context-compaction`, `judge-bias`, `self-consistency`, `agent-budget`, `multimodal-surface`, `regression-suite`, `prediction-policy`, `inference-regimes`, `data-cascades`, `design-doc-spine`, `repro-bundle`, `container-artifact`, `concept-drift`, `portability-edge`, `decode-controls`, `align-tax`, `autoregressive`, `eval-levels`, `notebook-to-service`, `multiagent`, `claim-evidence`, `make-buy`, `guardrails`, `reliability-product`, `decision-chain`, `rag-pipeline`, `train-serve-skew`, `ci-pipeline`, `canary-deploy`, `obs-layers`, `posttrain-pipeline`, `adapt-routes`, `cost-crossover`, `latency-ttft-tpot`, `eval-domain`, `risk-layers` — **expand the registry** when adding concepts; do not leave theory-only blocks without a visual
- Thesis slides: keep stack/tool paths out of the hero bullets — put Colab/HF/LM in `Lab:` prose or práctica; otherwise the portada reads like a tooling dump
- Slide bullets stay human prose — no bare repo paths or hash URLs as list items (put links in `Lab:` prose or unit pages)
- D3 / GSAP motion must respect `prefers-reduced-motion: reduce` (`tDelay`/`tDur` → 0; kill timelines)
- Clase page loads `reveal-uai.css` and `reveal-viz.js` with `?v=<sha1-8>` from file contents so Pages/CDN do not keep stale theme or D3 registry after deploy

### Motion stack — D3 + GSAP (sobrio)

Deck transition stays `fade` (institutional). **Motion lives inside viz**, not in Reveal transitions. Prefer fewer, clearer beats over longer timelines.

| Role | Library | Why |
|------|---------|-----|
| Geometry / data → SVG | **D3** (already) | Scales, joins, paths, force; source of truth for diagrams |
| Timeline / choreography | **GSAP** (add) | Cinematic beats, stagger, scrub-free timelines that D3 transitions alone do poorly; pairs with SVG nodes D3 creates |
| Path morph between states | **flubber** or GSAP MorphSVG | “Before → after” architecture morphs (RAG stages, train/serve) without redrawing from scratch |
| Authored hero moments (optional) | **lottie-web** / DotLottie | 1–2 signature loops designed in AE/Rive when code-drawn SVG is too costly — still UAI colors only |
| Avoid for clase projection | Three.js / particles / WebGL glow | Hard to read in bright rooms; fights UAI light institutional look unless a rare 3D-teaching exception |

Default path: **D3 draws → GSAP timelines the enter/exit**. Do not add libraries that pull purple/dark “AI product” aesthetics. Vendor under `public/vendor/` like D3; initialize after `load` with `is:inline`.

**Wired today:** `public/vendor/gsap/gsap.min.js` loaded on clase pages before `reveal-viz.js`. Every viz gets a GSAP staggered opacity enter via `enhanceCine()` after mount (interrupts D3 transitions). Bespoke timelines set `data-cine="manual"` on the host (see `react-loop` / `cineManual()`).

## Content model

- Course meta: `src/data/courses.ts` · programs/syllabi: `src/data/programs.ts` · stack: `src/data/stack.ts` · **mapa del sitio:** `src/data/sitemap.ts` → `/mapa/` (nav primary/secondary; no hardcodear rutas en Header)
- Unit copy: `src/content/units/` · Reveal overrides: `src/content/slides/<course>/<unit>.ts`
- Labs under `labs/`; LM Studio default `http://localhost:1234` (OpenAI-compatible). Prefer `content` then fall back to `reasoning_content` for models that only emit reasoning
- **Labs 1 comando:** `Makefile` en la raíz (`make smoke`, `make lab-09-u02`, `make labs-09`). Documentar nuevos labs ahí y en `/herramientas`
- **Eval-first (programa):** rúbrica transversal en `labs/RUBRIC.md` (08–11); detalle 09 en `labs/09/RUBRIC.md` (formato · calidad · seguridad · costo); golden sets en el repo; scripts de regresión escriben JSON en `labs/09/runs/`. Extender el mismo patrón a 08/10/11 cuando toque el lab
- **Casos Chile / LATAM:** preferir escenarios locales (SII, ClaveÚnica, minería, banca, sector público, PII) en golden sets y talleres — misma teoría OA; no inventar papers “locales”
- **Capstone:** scaffold en `labs/capstone/` (README + `DESIGN.md`); enlazar desde 10/u06 y cierres 08/11; cohorte versiona su copia, no el scaffold vacío
- **Changelog:** `/cambios/` ← `src/data/changelog.ts`; al cerrar un hito de market/compliance, añadir 1 ítem (fecha + tags); no inventar
- **Competencias:** `/competencias/` ← `src/data/competencies.ts` (literacidad → aplicado → artefacto); alinear labs/capstone con las celdas “certificado”
- **Señal externa:** `/senal/` ← `src/data/external-signal.ts` (cupos de invitado + defensa); solo publicar nombres/fechas confirmadas por el Magíster
- Screenshots/evidence: `public/labs/screenshots/` and `public/labs/runs/` when attaching to slides or `/herramientas`
- **Teoría en clase:** cada deck Reveal debe enseñar conceptos con base bibliográfica. Usar `sources` (clave, autor/año, localizador y URL primaria) en la diapositiva que usa la evidencia. Fuente de verdad: `references/bibliography.bib` + `units.readings`. Si falta un paper OA, descargarlo a `references/papers/<key>/` vía skill `papers-download-mathpix` (solo OA; no versionar PDFs).
- **Definiciones (es un curso):** todo concepto que se introduce en clase lleva **definición explícita** (1–2 líneas) antes de tips, labs o viz. Formas válidas: kicker `Definición` / `Definiciones` / `Concepto` / `Glosario`, o bullets `Término — definición…` / `X es un/una…`. No asumir léxico previo; no dejar solo jerga + paper. Chequeo auto: `definitions_present` (L2).
- **Prelectura (se estudia sin el docente):** el deck es material de estudio. Quien lo lea en silencio tiene que poder decir qué se afirma, qué significa cada término nuevo y qué va a practicar. La hora de clase vive en el guion (`labs/hours/guiones/`); un bullet telegráfico no la reemplaza. Compliance pedagógico de la presentación: `COMPLIANCE.md` §4.4. El editor lee el deck sin narrarlo y falla un título que solo nombra el tema, un término sin definición en esa diapositiva o antes, un viz o una ecuación sin la idea en prosa, o una nota de orador como único contenido. No gatea L2.

## Program compliance (coverage × quality)

**Fuente de verdad del marco de calidad / barrido:** [`COMPLIANCE.md`](./COMPLIANCE.md) (niveles, prelectura, programa↔deck, **gobernanza §2**, **métricas pedagógicas §8**, TODOs).  
**Qué** debe existir: syllabi en `src/data/programs/<slug>.json` (`unidades[]`). No basta “hay deck”.  
**Auditor compliance (giant sweep / program vs presentación):** skill [`.cursor/skills/course-compliance-auditor/SKILL.md`](./.cursor/skills/course-compliance-auditor/SKILL.md) → `tmp/compliance-audit.md`.  
**Auditor práctica / relevancia (web + market, no L0–L4):** skill [`.cursor/skills/course-practice-auditor/SKILL.md`](./.cursor/skills/course-practice-auditor/SKILL.md) → `tmp/practice-audit.md` — tip-theater vs producción; no sustituye al compliance auditor.

### Levels (per unit) — resumen

Detalle, checklist por dimensión y criterios de **prelectura** → `COMPLIANCE.md`.

| Level | Name | Meaning |
|------:|------|---------|
| L0 | absent / partial | Missing deck override or file, or only placeholder |
| L1 | skeleton | Deck registered + unit page with ≥3 blocks and learning outcomes |
| L2 | theory | L1 + `Teoría`/`Lecturas` + **definiciones** + **outcomes en deck** + **actividad formativa** (Lab/Taller/Eval); claims cited; bib keys resolve |
| L3 | practice | L2 + valid `viz` ids (if any) + lab present when `lab:` is declared on the unit (or `Lab:` path in deck) |
| L4 | polish | Manual: UAI brand + editor pedagógico — not auto-scored |

Target: **≥ L2** every unit; prefer **L3** where syllabus expects taller/lab. L4 = brand/pedagogy loop (rules in this file + `COMPLIANCE.md` §4.4–4.6).

### Automated check

```bash
python3 scripts/compliance_check.py          # writes tmp/compliance.md (+ Pedagogy metrics)
python3 scripts/compliance_check.py --strict # exit 1 if any unit < L2
make compliance-snapshot                     # + src/data/compliance-snapshot.json → /cumplimiento/
```

Checks (auto L1–L3): `deck_registered`, `deck_file`, `unit_page`, `outcomes`, `blocks`, `readings_listed`, `teoria_slide`, `lecturas_slide`, `definitions_present`, `outcomes_slide`, `formative_activity`, `citations_present`, `bib_keys_resolve`, `viz_valid`, `lab_ok`.  
Soft (reportan gap, aún no gatean nivel): `prelectura_thesis`, `title_no_path`, `lab_declared_in_deck`, `outcomes_keyword_hit`, `viz_density_hint` — ver `COMPLIANCE.md` §3–§7.  
Métricas pedagógicas (tasas / densidades, soft): bloque final de `tmp/compliance.md` — marco `COMPLIANCE.md` §8.  
Horas lectivas: heurística content→min (`scripts/hours_fill.py`, underfill si &lt;75% del plan) + Manim gold (`make hours-audit-demo`); `m_hours_fidelity` / devil — L3 ≠ 4 h cubiertas (`COMPLIANCE.md` §4.10).  
Notación: ecuaciones en LaTeX = **manual** hoy (`equations_latex` TODO en `COMPLIANCE.md` §7 / §4.9); no gatea L2.

`definitions_present` (L2): kicker `Definición(es)` / `Concepto(s)` / `Glosario` / `Léxico`, **o** ≥3 bullets `Término — definición` / ≥2 `X es un/una…` en el deck.

`outcomes_slide` + `formative_activity` (L2, pedagogía): slide “Al finalizar” / Resultados **y** señal Lab:/Taller/Eval/Entregable (alineación constructiva).

**Peor caso primero (regla permanente):** cada tick mejora el peor eslabón, no el más fácil ni el más reciente. Orden: (1) menor L / más ✗ en compliance → (2) **curso 08 hasta cubrir sus 28 h lectivas** (7×4; Word `programs/08_GenAI_y_LLMs.docx` + `src/data/programs/08-genai-llms.json`) → (3) peor densidad viz → (4) crítica pedagógica/brand → (5) market. Dentro del mismo nivel y ya cubiertas esas horas, 08→11. No inventar readings para “pasar” L2 — solo OA / licensed; books (Huyen, etc.) pueden citarse sin PDF local. Al subir L2: **definiciones** y **señales pedagógicas** antes que más tips. Barrido completo por dimensiones: `COMPLIANCE.md`.

**Curso 08 (prioridad hasta llenar las 28 h):** el Word (`programs/08_GenAI_y_LLMs.docx`) y el JSON (`src/data/programs/08-genai-llms.json`) dicen qué enseñar; no se agregan temas fuera del programa. El texto de abajo es ese programa. Cada tick busca en la web a quien ya dictó ese bloque, archiva outline propio en `references/referents/` (URL, fecha, licencia) y adapta solo la última capa: español, órdenes de compra sintéticas (`labs/08/ordenes/`), Reveal. Guía docente: `references/referents/curso-08-practicas.md`. Guion de sesión: `labs/hours/guiones/` (lo cuenta `hours_fill.py`). Si un referente no cubre los 60 min, se busca otro público antes de escribir de cero. Notebooks y vídeos de pago no se bajan. 09–11 esperan, salvo un hueco que impida dictar el 08.

#### Programa 08 — qué enseñar

**Generative AI y Large Language Models** (28 hrs lectivas, 92 hrs autónomas, 4 créditos). Octavo curso del programa.

Objetivo general: desarrollar en el/la estudiante la capacidad de comprender el funcionamiento de los modelos generativos de gran escala, seleccionar el modelo y la vía de adaptación apropiados a un problema concreto, implementar esa adaptación con técnicas eficientes, y evaluar el resultado con instrumentos construidos para el dominio de aplicación.

Tesis del curso: el objeto de estudio es el modelo, no la plataforma. Un profesional debe poder responder cuatro preguntas, y ninguna es de infraestructura: qué explica el comportamiento observado de un modelo dado; qué vía de adaptación corresponde a un problema concreto y bajo qué criterio; qué modelo elegir y con qué compromiso de costo, latencia y control; y cómo saber si el resultado es suficientemente bueno para el dominio en que se usará.

**u01 · Arquitectura y comportamiento del transformer generativo** (4 h). La unidad establece la base mecánica del curso. Aunque la arquitectura transformer se estudia en Deep Learning, este curso la retoma desde un ángulo distinto: no cómo se construye, sino qué de su construcción explica el comportamiento que el usuario observa. Los modos de falla más frecuentes en aplicación —sensibilidad al orden de la información en el contexto, degradación con longitud, entradas mal tokenizadas, costo cuadrático en la longitud— son consecuencias directas de decisiones arquitectónicas. La tokenización (el modelo no opera sobre caracteres ni palabras) afecta conteo, números, idiomas distintos del inglés y el costo. Cierra con las leyes de escalamiento y la asignación óptima de cómputo entre tamaño del modelo y volumen de datos.

- Bloque 1 (60 min) — Del modelo de lenguaje al transformer generativo. Modelado autorregresivo. Atención y su costo. Arquitectura de sólo decodificador. Diferencia con los modelos de tipo codificador estudiados en NLP.
- Bloque 2 (60 min) — Tokenización y ventana de contexto. Subpalabras y sus consecuencias. Efectos en español y en dominios especializados. Ventana de contexto, caché de claves y valores, y degradación del uso de la información según su posición.
- Bloque 3 (60 min) — Generación y control de la salida. Decodificación, temperatura, muestreo por núcleo. Salida estructurada y su forzamiento. Determinismo y reproducibilidad: por qué no están garantizados y qué implica para la evaluación.
- Bloque 4 (60 min) — Escalamiento. Leyes de escalamiento. Asignación óptima de cómputo entre parámetros y datos. Consecuencias sobre la disponibilidad de modelos pequeños competentes y sobre la economía del campo.
- Resultados: explicar el mecanismo de generación autorregresiva y atribuir a él comportamientos observados del modelo. Determinar el efecto de la tokenización sobre el costo, sobre el desempeño en español y sobre tareas que involucran conteo o manipulación de números. Explicar la degradación del uso de la información según su posición en el contexto y sus consecuencias para el diseño de la entrada. Configurar los parámetros de decodificación de manera justificada según la tarea, y explicar sus efectos sobre variabilidad y reproducibilidad. Interpretar las leyes de escalamiento y su consecuencia sobre la disponibilidad de modelos de distinto tamaño.
- Lectura: Vaswani et al. (2017); Jurafsky y Martin (borrador), capítulos sobre transformers y modelos de lenguaje grandes. Complementaria: Kaplan et al. (2020); Hoffmann et al. (2022); Liu et al. (2024).

**u02 · El pipeline de post-entrenamiento** (4 h). Un modelo pre-entrenado sobre texto crudo predice continuaciones plausibles; no sigue instrucciones, no rechaza solicitudes y no adopta un registro conversacional. Eso proviene de etapas posteriores. El pipeline es pre-entrenamiento auto-supervisado, ajuste supervisado por instrucciones y alineación por preferencias. Cada etapa aporta y cuesta, incluido el impuesto de alineación y el sesgo hacia respuestas extensas y complacientes. También cubre datos sintéticos para instrucción y destilación, con sus implicancias técnicas y de licenciamiento.

- Bloque 1 (60 min) — Pre-entrenamiento. Objetivo auto-supervisado. Composición y filtrado de los corpus. Contaminación de conjuntos de evaluación y sus consecuencias sobre la comparación de modelos.
- Bloque 2 (60 min) — Ajuste por instrucciones. De la continuación de texto al seguimiento de instrucciones. Construcción de conjuntos de instrucción. Datos sintéticos y destilación.
- Bloque 3 (60 min) — Alineación por preferencias. Modelo de recompensa y optimización de política. Optimización directa de preferencias. Qué se gana y qué se pierde: impuesto de alineación, sesgo de longitud, complacencia. Enfoques basados en principios declarados.
- Bloque 4 (60 min) — Razonamiento y taller de atribución. Modelos entrenados para razonamiento extendido y su compromiso de latencia y costo. Taller: dado un conjunto de comportamientos observados de un modelo, atribuir cada uno a una etapa del pipeline.
- Resultados: describir las etapas del pipeline de entrenamiento de un modelo de instrucción y el aporte específico de cada una. Atribuir un comportamiento observado del modelo a una etapa determinada del pipeline. Explicar el compromiso entre capacidad y alineación, y reconocer sus manifestaciones en la salida. Evaluar la pertinencia de datos sintéticos y de destilación para producir un modelo especializado, considerando sus restricciones de licenciamiento. Reconocer el problema de contaminación de conjuntos de evaluación y su efecto sobre las comparaciones publicadas.
- Lectura: Ouyang et al. (2022); Brown et al. (2020), secciones 1 a 3. Complementaria: Rafailov et al. (2023); Bai et al. (2022).

**u03 · Vías de adaptación y criterio de decisión** (4 h). Dado un problema, qué vía de adaptación corresponde. Instrucción, recuperación aumentada y ajuste fino no son intercambiables ni ordenables por sofisticación. La instrucción modifica el comportamiento inmediato sin alterar el conocimiento. La recuperación incorpora conocimiento sin alterar el comportamiento ni el modelo. El ajuste fino altera el modelo, y sirve mejor para formato, estilo, registro o comportamiento sistemático que para inyectar conocimiento factual. El árbol de decisión usa: naturaleza de lo que falta (conocimiento, comportamiento o formato), volumen y calidad de datos, frecuencia de actualización, trazabilidad de la fuente, presupuesto y control. La combinación de vías es el caso habitual. El diseño arquitectónico de la recuperación (indexación, segmentación, reordenamiento) no se duplica: corresponde a Diseño de Sistemas.

- Bloque 1 (60 min) — Qué modifica cada vía. Instrucción, recuperación y ajuste fino: qué altera cada una y qué no. El error frecuente de usar ajuste fino para incorporar conocimiento factual. Casos donde cada vía es la única adecuada.
- Bloque 2 (60 min) — El árbol de decisión. Criterios: naturaleza de lo que falta, datos disponibles, frecuencia de actualización, trazabilidad de la fuente, presupuesto, control. Construcción del árbol y aplicación a casos.
- Bloque 3 (60 min) — Ajuste fino eficiente en parámetros. Adaptación de bajo rango: fundamento y efecto sobre memoria y tiempo. Variantes cuantizadas. Preparación del conjunto de entrenamiento: volumen mínimo, calidad, formato. Evaluación del resultado y olvido catastrófico.
- Bloque 4 (60 min) — Taller (Evaluación 1). Los estudiantes ajustan un modelo abierto de tamaño moderado sobre una tarea específica y comparan el resultado contra la misma tarea resuelta por instrucción.
- Resultados: determinar cuál de las tres vías de adaptación corresponde a un problema dado y justificar la elección frente a las alternativas. Reconocer los casos en que el ajuste fino es la vía inadecuada pese a ser la propuesta con más frecuencia. Preparar un conjunto de datos de ajuste fino con formato, volumen y calidad apropiados a la tarea. Implementar ajuste fino eficiente en parámetros y evaluar su efecto sobre calidad, memoria y tiempo de entrenamiento. Detectar degradación de capacidades generales tras un ajuste fino y proponer medidas de mitigación. Diseñar combinaciones de vías para problemas que requieren simultáneamente conocimiento específico y comportamiento específico.
- Lectura: Hu et al. (2022); Lewis et al. (2020). Complementaria: Dettmers et al. (2023); Gao et al. (2024), secciones 1 a 3.

**u04 · Modelos abiertos y cerrados — la decisión de aprovisionamiento** (4 h). “Abierto” abarca situaciones distintas: pesos publicados con licencia permisiva, pesos con restricciones de uso, arquitectura y datos publicados. La diferencia importa para el uso comercial. Las dimensiones que deciden son costo total según volumen y su punto de cruce, latencia y control, capacidad de especialización, soberanía y ubicación del dato, estabilidad de versiones, y riesgo de discontinuidad o de modificación unilateral de condiciones. A volúmenes bajos el acceso por consumo suele ser más barato; a volúmenes altos y con carga estable, un modelo propio puede serlo. El número es perecible. Cierra con dependencia y mitigación: abstracción del proveedor, alternativa evaluada, y cláusulas contractuales (esta última se retoma en Estrategia de Productos y Presupuestos).

- Bloque 1 (60 min) — Qué significa abierto. Grados de apertura y licencias. Restricciones de uso comercial. Consecuencias para una organización que despliega en Chile.
- Bloque 2 (60 min) — Comparación en las dimensiones que deciden. Costo total y punto de cruce por volumen. Latencia y control. Capacidad de especialización. Soberanía del dato. Estabilidad de versiones.
- Bloque 3 (60 min) — Ejercicio cuantitativo. Cálculo del punto de cruce para un caso con volumen declarado. Sensibilidad del resultado a los supuestos de volumen, de precio y de utilización.
- Bloque 4 (60 min) — Dependencia y mitigación. Riesgo de discontinuidad de versión y de cambio de condiciones. Abstracción de la capa de acceso. Alternativa evaluada y mantenida. Articulación con la decisión contractual.
- Resultados: distinguir los grados de apertura de un modelo y evaluar las restricciones de licencia aplicables a un uso comercial. Comparar aprovisionamiento abierto y cerrado en las dimensiones de costo, latencia, control, soberanía del dato y estabilidad. Calcular el punto de cruce de costo entre ambas vías para un volumen dado y evaluar su sensibilidad a los supuestos. Identificar el riesgo de dependencia de proveedor y proponer mitigaciones arquitectónicas concretas.
- Lectura: Bommasani et al. (2021), secciones sobre acceso y ecosistema. Documentación de licencias de los modelos abiertos del curso, verificada al momento del dictado.

**u05 · Inferencia — costo, latencia y contexto** (4 h). La inferencia se trata como propiedad del modelo y de su configuración, no como tarea de plataforma. Costo y latencia se deciden al elegir modelo, tamaño, cuantización, longitud de contexto y estrategia de generación, antes de la infraestructura. Latencia: tiempo hasta el primer token frente a tiempo entre tokens, según la interfaz. Costo: tokens de entrada y de salida. Mecanismos: cuantización, agrupación de solicitudes, caché de prefijo y generación en flujo. El contexto extenso es alternativa parcial a la recuperación, con mayor costo por operación y degradación según la posición de la información, a cambio de menor complejidad arquitectónica.

- Bloque 1 (60 min) — Anatomía de la latencia. Fase de prellenado y fase de generación. Tiempo hasta el primer token y tiempo entre tokens. Cuál importa según la interfaz. Efecto de la longitud de entrada y de salida.
- Bloque 2 (60 min) — Anatomía del costo. Tokens de entrada y de salida. Costo del contexto repetido. Caché de prefijo. Estimación del costo unitario de una operación y su agregación a volumen mensual.
- Bloque 3 (60 min) — Mecanismos de optimización. Cuantización y su efecto medible sobre calidad. Agrupación y su compromiso con latencia individual. Tamaño de modelo como variable de diseño. Cuándo un modelo pequeño especializado supera a uno grande general.
- Bloque 4 (60 min) — Contexto extenso (Evaluación 2). Compromiso entre contexto extenso y recuperación. Degradación por posición. Taller: medición de latencia, costo y calidad sobre configuraciones alternativas de un mismo caso.
- Resultados: descomponer la latencia de una operación generativa y determinar qué componente es crítico según la interfaz de uso. Estimar el costo unitario de una operación y proyectarlo a volumen, distinguiendo entrada y salida. Evaluar el efecto de la cuantización sobre calidad, memoria y velocidad mediante medición propia. Justificar la elección de tamaño de modelo a partir de los requisitos de latencia, costo y calidad de la aplicación. Comparar la vía de contexto extenso con la de recuperación para un caso concreto, declarando el compromiso adoptado.
- Lectura: Kwon et al. (2023); Liu et al. (2024). Complementaria: Frantar et al. (2023). Documentación de precios y límites de los proveedores, verificada al momento del dictado.

**u06 · Evaluación de modelos generativos** (4 h). Las evaluaciones públicas generalistas no permiten decidir si un modelo sirve para un caso de uso concreto. Sus límites: contaminación, saturación, distancia entre la tarea evaluada y la tarea real, y sensibilidad a detalles de formato del prompt que no se reportan. El núcleo es el conjunto propio: tarea, muestreo incluidos los casos difíciles, criterios de corrección, tamaño mínimo para detectar diferencias, y variabilidad entre ejecuciones. Los modelos jueces se usan con sus sesgos (respuestas extensas, el propio estilo, efecto de posición) y con mitigación. Cierra con fidelidad a la fuente, alucinación, y sensibilidad al formato de la entrada.

- Bloque 1 (60 min) — Evaluaciones públicas y sus límites. Agregados de tareas, arenas de preferencia, marcos holísticos. Contaminación, saturación y validez externa. Por qué el liderazgo en una tabla no predice el desempeño en un dominio.
- Bloque 2 (60 min) — Construcción de un conjunto propio. Definición de la tarea y de los criterios de corrección. Muestreo de casos, incluidos los difíciles y los adversarios. Tamaño y potencia. Control de variabilidad entre ejecuciones.
- Bloque 3 (60 min) — Modelos jueces y evaluación humana. Condiciones de uso de un modelo juez. Sesgos documentados y su mitigación. Evaluación humana estructurada y concordancia entre evaluadores. Cuándo cada instrumento es apropiado.
- Bloque 4 (60 min) — Propiedades específicas (Evaluación 3). Fidelidad a la fuente y detección de alucinación. Sensibilidad al formato de la entrada. Taller: construcción y aplicación de un conjunto de evaluación de dominio.
- Resultados: interpretar críticamente los resultados de evaluaciones públicas y explicar por qué no bastan para una decisión de dominio. Construir un conjunto de evaluación específico de un dominio, con criterios de corrección declarados y tamaño justificado. Emplear un modelo juez reconociendo sus sesgos y aplicando medidas de mitigación. Diseñar una evaluación humana estructurada y medir la concordancia entre evaluadores. Evaluar fidelidad a la fuente en un sistema con recuperación y detectar alucinación de manera sistemática. Medir la sensibilidad de un modelo al formato de la entrada y valorar su consecuencia para la robustez de la aplicación.
- Lectura: Zheng et al. (2023); Liang et al. (2023), secciones 1 a 3. Complementaria: Ji et al. (2023).

**u07 · Multimodalidad, riesgos del modelo e integración** (4 h). Modelos de más de una modalidad: cómo se integran representaciones distintas, qué habilitan y cuáles son sus límites. Cubre generación de imagen por difusión y procesamiento de imagen y documento, con la extracción desde documentos como el caso de mayor demanda. Los riesgos del modelo se distinguen de los riesgos del sistema (esos van en Diseño de Sistemas): memorización y extracción, con consecuencias para el ajuste fino con datos internos sensibles; alucinación y sus determinantes; y que la instrucción no es un mecanismo de control robusto. Cierra con los proyectos finales y la articulación hacia las asignaturas siguientes.

- Bloque 1 (60 min) — Modelos multimodales. Integración de modalidades en un espacio común. Capacidades y límites actuales. Extracción de información desde documentos como caso de mayor demanda.
- Bloque 2 (60 min) — Generación de imagen y sus decisiones. Modelos de difusión: mecanismo y control. Costos y latencias características. Consideraciones de licenciamiento y de procedencia de los datos de entrenamiento.
- Bloque 3 (60 min) — Riesgos propios del modelo. Memorización y extracción; consecuencias para el ajuste fino con datos sensibles. Determinantes de la alucinación. Límites de la instrucción como mecanismo de control.
- Bloque 4 (60 min) — Presentación de proyectos y cierre. Exposición de resultados. Síntesis del curso. Articulación con Prompt Engineering, Diseño de Sistemas, AI.Ops y Ética de la IA.
- Resultados: explicar el mecanismo de integración de modalidades y evaluar la aplicabilidad de un modelo multimodal a un caso concreto. Describir el funcionamiento de los modelos de difusión y sus decisiones de control, costo y licenciamiento. Evaluar el riesgo de memorización y extracción al ajustar un modelo con datos internos sensibles. Distinguir los riesgos propios del modelo de los riesgos del sistema que lo incorpora. Presentar y defender una decisión de selección y adaptación de modelo con evidencia propia.
- Lectura: Carlini et al. (2021). Complementaria: Bommasani et al. (2021), secciones sobre modalidades.

En la interfaz que ve el alumno o el profesor el chrome sigue diciendo Clase, no Reveal; lo que sigue es cómo se autoran los mazos del curso 08.

# Directivas de Diseño Pedagógico y Técnico — Curso 08 (GenAI y LLMs)

## 1. Principios Pedagógicos y Tesis del Curso
* **El modelo como artefacto:** Toda explicación debe centrarse en los mecanismos internos del modelo (atención, tokenización, gradientes, cuantización, economía de inferencia, modos de falla). Nunca derivar hacia MLOps, infraestructura cloud, orquestación de agentes ni diseño de sistemas distribuidos (pertenecen a otros cursos de la malla).
* **Formato Assertion-Evidence (Obligatorio):** Ninguna diapositiva puede tener títulos temáticos genéricos (ej. ❌ *"Tokenización"*). Todo encabezado (`<h2>` o `<h3>`) debe ser una **tesis declarativa completa** de máximo 2 líneas que resuma el mecanismo o trade-off de la lámina (ej. ✅ *"Los subwords penalizan el costo y la ventana efectiva en español frente al inglés"*).
* **Ritmo TED / stand-up (no catálogo):** cada bloque es un arco — **setup** (apuesta / caso con números) → **tensión** (el alumno se compromete) → **punch** (mecanismo o viz que cierra) → **callback** → **un** diagnóstico → puente Lab. Fallan: tres “Implicancia/Evidencia/Modo de falla” seguidas, glosario en serie, o densificar a ~100 prosa. Prelectura = beats que aterrizan solos, no manual anotado. Meta por bloque: ~8–14 láminas que enseñan, no ~25 relleno.
* **Trazabilidad bibliográfica:** Citar explícitamente en el pie de página (`<footer class="cite">`) los papers del syllabus que respaldan la afirmación (ej. *Vaswani et al., 2017; Liu et al., 2024; Hu et al., 2022*).

## 2. Arquitectura y Uso Avanzado de Reveal.js
* **Navegación 2D (Horizontal = Bloques / Vertical = Profundidad):**
  * Utilizar `<section>` horizontales para los 4 bloques de la sesión (60 min c/u) y el encuadre/cierre.
  * Utilizar `<section>` verticales anidados para secuencias paso a paso, demostraciones matemáticas, trazas de ejecución y láminas de autoevaluación.
* **Layout Grid Asimétrico (Prohibido el muro de texto):**
  * Configurar resolución base `width: 1280, height: 720` con `margin: 0.04`.
  * Preferir una idea visual dominante por lámina (diagrama, traza, ecuación). Si hay panel de texto, es el punch del beat — no tres columnas fijas “Mecanismo / Implicancia / Modo de falla” que convierten el mazo en ficha técnica.
* **Visualizaciones Nativas y SVG:**
  * Preferir diagramas **SVG inline limpios** o bloques **Mermaid.js** estilizados con la paleta institucional sobre imágenes externas rotas o texto plano.
  * Para curvas de escalamiento, distribuciones de logits o degradación posicional (*Lost in the Middle*), generar gráficos vectoriales precisos (D3.js o SVG calculado).
* **Reveal.js Plugins y Controles de Estudio:**
  * Activar `slideNumber: 'c/t'` (ej. `24/100`) y `progress: true` para que el estudiante mida su avance en las 92 horas autónomas.
  * Usar `data-auto-animate` en transiciones de matrices, flujo tensorial o comparaciones de prompts/tokens para mostrar cambios de estado sin recargar visualmente la lámina.
  * Incluir notas del relator (`<aside class="notes">`) en todas las láminas, detallando qué discutir en los bloques síncronos de Zoom y qué preguntas hacer al curso.

## 3. Beats obligatorios por bloque (~60 min)
* **Setup:** caso con números (OC) + la apuesta falsable del bloque.
* **Tensión:** el alumno escribe, elige o predice *antes* de ver el mecanismo.
* **Punch de mecanismo:** viz D3 y/o ecuación mínima — una sola idea.
* **Callback:** el mismo caso con el modo de falla nombrado (no otra “Implicancia” genérica).
* **Un diagnóstico** (A/B/C + respuesta), no una batería.
* **Puente Lab:** path, hiperparámetro a tocar, métrica a registrar.

## 4. Restricciones de Calidad y Estilo Visual
* **Densidad máxima:** Máximo 90–110 palabras por diapositiva (excluyendo bloques de código). Si un concepto requiere más extensión, dividirlo en una secuencia vertical (`<section>` anidado).
* **Terminal se ve terminal:** todo lo que el alumno escribe o ve en consola — `make …`, curl, python, salidas JSON de labs, trazas LM Studio/Ollama — usa `type: "terminal"` con `lines` (panel `.uai-terminal`). Paths breves pueden quedar en prosa `Lab:` → `.uai-lab`. Prohibido disfrazar comandos de bullet Roboto. El título sigue assertion-evidence; el cuerpo es chrome de terminal.
* **Bloques de código legibles:** Usar `highlight.js` con números de línea (`data-line-numbers`) resaltando progresivamente las líneas clave (`data-line-numbers="1-3|5-8|10"`).
* **Consistencia de Stack:** Los ejemplos de código deben alternar explícitamente entre pesos abiertos (`transformers`, `vLLM`, `Ollama`) y APIs cerradas (`OpenAI`, `Anthropic`, `Gemini`), reflejando la dualidad metodológica de la Unidad 4 y respetando las restricciones de privacidad de datos (solo datos públicos o sintéticos, Ley N° 21.719).

### Pedagogy editor agent

Rol: criticar curso y forma de presentar vs objetivos de aprendizaje; actualizar compliance cuando un criterio sea durable.

- Rule Cursor: `.cursor/rules/pedagogy-editor.mdc` (globs slides/units/labs)
- Tendencias vivas: `references/pedagogy_trends.md` (two-lane, constructive alignment, AI literacy/readiness, process+product) — **no inventar** fuentes
- Cada tick: además de L4 brand, **una** crítica de editor en la unidad **peor** (menor L / más gaps pedagógicos; empate → 08→11). La prueba de prelectura es leer el deck en silencio (`COMPLIANCE.md` §4.4): una diapositiva que solo se entiende narrada es el fix de mayor severidad de esa unidad. Si el criterio es durable → `COMPLIANCE.md` **con presupuesto anti-bloat §2** (add ⇒ merge/retire) (+ soft/gate en `compliance_check.py` cuando estabilice) + nota en `pedagogy_trends.md`; bullet corto aquí solo si es regla operativa del loop
- Log scratch: `tmp/pedagogy-critique.md` (gitignored); tasas: `COMPLIANCE.md` §8 / final de `tmp/compliance.md`

### Manual L4 (brand) — still required in the loop

Screenshot title + section + content; verify Corporativo/Roboto, `.slide-topbar`, no purple/tech-dark. Log in `tmp/reveal-uai-critique.md`; promote durable brand rules here; promote quality/prelectura criteria to `COMPLIANCE.md` (respetando §2 gobernanza).

## Market differentiation (avance gradual)

Objetivo: magíster que forme gente que **lleva GenAI a producción con criterio** (no short-course de tips). Competencia: DL.AI (labs cortos), HF (open models), Stanford CS329Z / Anthropic (agentes + context engineering), bootcamps con capstone. Demanda LATAM: AI fluency × rediseño de procesos + gobernanza (McKinsey / avisos Chile).

**Dos auditores (roles distintos):** `course-compliance-auditor` = ¿el deck cumple el programa / L0–L4? · `course-practice-auditor` = ¿enseñamos lo que la práctica GenAI 2025–26 exige? (web search + gaps de market; salida `tmp/practice-audit.md`). No conflacionar.

Cada tick del loop, **además** de compliance/L4, avanzar **un** ítem pequeño de esta lista (rotar; no intentar todo de golpe). Marcar progreso en `tmp/market-backlog.md` (gitignored); promover a durable aquí solo cuando el patrón ya está en el repo.

| # | Tema | Qué hacer poco a poco | Dónde toca |
|--:|------|----------------------|------------|
| 1 | Capstone transversal 08→11 | Un deliverable de cohorte: problema real → design doc (10) + RAG/agente (09) + make/buy·costo (08) + deploy/obs (11); rúbrica + demo/portfolio. Scaffold: `labs/capstone/` (`README.md` + `DESIGN.md`) | `labs/capstone/`, 10/u06, cierres de curso |
| 2 | Context engineering | Prompt ⊂ contexto (tools, memoria, retrieval, historial, MCP). Renombrar/anclar hilo en 09 sin tirar u01–u02; ≥1 viz nuevo cuando el concepto lo pida | decks 09, `reveal-viz.js`, copy tesis |
| 3 | Eval-first | Cada lab: golden set chico + rúbrica (calidad / formato / seguridad / costo) + regresión al cambiar modelo/prompt. Método del programa, no solo 09/u02·u06 | `labs/**`, slides evaluación, `/herramientas` |
| 4 | Labs cero fricción | `make smoke` / `make lab-09-u0N` / `make labs-09` (Makefile raíz); evidencia en `/herramientas` y `labs/09/runs/` | `Makefile`, `labs/`, `/herramientas` |
| 5 | Casos Chile / LATAM | Misma teoría OA; escenarios minería, retail, banca, sector público, español/legal, datos sensibles — valor = rediseño de flujo, no la tool | decks `Teoría`/`Taller`, labs |
| 6 | Competency matrix | Literacidad → aplicado → certificado por artefacto. Página `/competencias/` ← `src/data/competencies.ts` | `src/data/competencies.ts`, `src/pages/competencias/` |
| 7 | Changelog trimestral | Página `/cambios/` (“Qué cambió”); editar `src/data/changelog.ts` cada trimestre (modelos, MCP, labs, papers). No inventar entradas | `src/data/changelog.ts`, `src/pages/cambios/` |
| 8 | Atractivo = claridad (D3 continuo) | Viz animado que enseña en ~30 s; 1 idea; motion sobrio. **Cada tick:** al menos un avance de densidad/registry D3 si hay bloque sin ilustrar (08→11, peor primero) | `reveal-viz.js`, decks, L4 |
| 9 | Abierto ↔ cerrado | Criterio soberanía / costo / riesgo con evidencia (08/u03–u04); no “solo GPT” | decks 08, labs dual-stack |
| 10 | Señal externa | Invitados (1/curso), defensa pública del design doc, papers OA. Página `/senal/` ← `src/data/external-signal.ts` (sin nombres inventados) | `src/data/external-signal.ts`, `src/pages/senal/` |

Prioridad 90 días si hay que elegir: **1 → 3 → 2 → 5 → 7**. No inventar citas ni papers para “rellenar” casos LATAM.

**Transfer de referentes (issue #1):** corpus público/OA = capas congeladas; UAI solo ajusta la **última capa** (presentación Reveal, español, casos Chile, rúbricas). Trabajo **continuo** en el curso 08, no un sprint: buscar material ya probado, no reinventar el tópico. No scrape de pago. Índice + outlines: `references/referents/` (`INDEX.md`, `curso-08-practicas.md`, `cs329z-outline.md`, `10-u01-spec-outline.md`, `anthropic-agents-outline.md`, `hf-agents-outline.md`, `dlai-genai-llm-outline.md`); fetch → `python3 scripts/referents_fetch.py` / `make referents-fetch`.

**Referentes internacionales (corte 2026-10):** tres capas — (M) MOOC fluency (Google Prompting Essentials, DL.AI Prompt Eng, Claude 101); (B*) MOOC build (DL.AI GenAI+LLMs, IBM GenAI Eng, HF Agents, LangChain shorts); (E) elite (Stanford CS329Z compound/agents/eval/MCP, Anthropic Academy context+evals). Propuesta Chile: no otro Coursera — magíster = rigor E + design doc + AIOps + casos LATAM + dual-stack. Gaps a cerrar vs E: eval-first en todos los labs, context engineering explícito (prompt ⊂ contexto), agente from-scratch + harness, defensa pública del design doc. No competir en capa M; distinguir Certificate Prompt UAI del curso 09.

**Competencia Chile/LATAM (corte 2026-10):** tres capas — (A) fluency/prompt corto (UC, Certificate UAI, verticales), (B) diplomado/bootcamp build (UC GAI, Desafío Latam, EdEx, UNLu), (C) magíster IA/TI amplio (MIA UC, UDP). Casi nadie vende GenAI→eval→design doc→AIOps como hilo; no competir en capa A; vs B el peor gap es evidencia de producción + casos Chile, no más tips. Distinguir messaging del Certificate Prompt UAI del curso 09 del magíster.

## Continuous improvement (coursebuild loop)

**Tendencia = mejorar el peor de los casos.** No pulir lo que ya está bien si hay unidades en L0–L1, bloques sin viz, o gaps formativos. El tick elige el peor gap y lo sube un escalón.

Every loop tick should:

1. Run `python3 scripts/compliance_check.py` and note the worst units (lowest L / most ✗). Si el curso 08 sigue bajo las 28 h lectivas (guion + práctica citada), **ese es el tick** — marco: `COMPLIANCE.md`. For a **giant sweep / program vs deck**, use skill `course-compliance-auditor` → `tmp/compliance-audit.md`
2. Screenshot + critique one Reveal clase vs UAI brand (L4); fix the highest-severity issue
3. **Pedagogy editor:** critique one unit vs learning outcomes + `references/pedagogy_trends.md` (rule `.cursor/rules/pedagogy-editor.mdc`); log `tmp/pedagogy-critique.md`; apply highest-severity fix; promote durable criteria to `COMPLIANCE.md` (+ checker when stable)
4. **D3 exemplify (mandatory unless blocked):** add or upgrade ≥1 ilustración animada (`type: "viz"` + registry) en la unidad con peor densidad (1 viz / muchos bloques, orden 08→11). Concepto primero; no relleno ornamental
5. Advance the worst compliance gaps (raise units toward L2, then L3; incluir gaps soft prelectura / programa↔deck) **and** theory OA downloads when keys are missing
6. Advance **one** small slice of **Market differentiation** (table above); log in `tmp/market-backlog.md` — el slice #8 (D3) puede coincidir con el paso 4. For an **external practice / tip-theater sweep**, use skill `course-practice-auditor` → `tmp/practice-audit.md` (does not replace step 1)
7. **Update docs when a learning is durable:** calidad/prelectura/auditor compliance → `COMPLIANCE.md` (**§2 add⇒merge/retire**; prefer ≤320 líneas); brand/Astro/LM/loop ops → `AGENTS.md` (short); do not dump tick noise
8. Build + push if there are repo changes; never version `tmp/` (incl. `tmp/compliance.md`, `tmp/compliance-audit.md`, `tmp/practice-audit.md`, `tmp/market-backlog.md`, `tmp/pedagogy-critique.md`, `tmp/hours-audit.md`, `tmp/hours/`)
