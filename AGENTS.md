## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Site `base` is `/prompt-engineer-course/` (GitHub Pages). Always resolve public URLs with `asset()` from `src/lib/base.ts` — never hardcode root-relative paths that ignore the base.

Do not commit secrets, MCP dumps, one-shot probes, or loop scratch: keep them under `tmp/` (gitignored). Teacher gate credentials live only in env / local notes, not in the repo.

### Observaciones sobre las láminas (`?notas`)

La clase 08/u01 abierta con `?notas` muestra un panel para dejar observaciones por lámina. Con `astro dev` se guardan en `tmp/observaciones/08-u01.json` (gitignored). En el sitio publicado quedan solo en el navegador y se descargan en Markdown.

- Cuando el docente pida aplicar las observaciones, leer ese archivo y tomar las de `estado: "pendiente"`. Ubicar la lámina por `titulo` y `cita`. El número `lamina` puede haber cambiado.
- Corregir la fuente en `src/content/slides/`, no el HTML. Después marcar esas observaciones como `"resuelta"`, sin borrarlas.
- El guardado vive en `scripts/observaciones-dev.mjs`. Al cambiarlo, reiniciar con `astro dev stop` y `astro dev --background`, porque la recarga automática no lo vuelve a leer.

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
- Avoid “tech dark” decks, purple glow, left accent rails (incluye el `border-left` de color en recuadros de ejemplo), and floating badge clutter — they read as generic product UI, not UAI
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
- **Texto que se completa:** cuando el modelo o el alumno completa un texto, usar `completa` (láminas `prose` e `image`, hoy solo dibujado en 08/u01) y no «___». La partida se escribe sola al entrar y el resultado aparece pieza por pieza al avanzar. Con movimiento reducido y en `?lectura` se ve completo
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
- **Ids de viz:** la lista vigente es `VizId` en `src/lib/slides.ts`; no copiarla aquí. Antes de dibujar, buscar ahí y en las otras unidades si ya existe el diagrama. Si falta el concepto, ampliar el registry; no dejar bloques de teoría sin visual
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
- **Labs 1 comando:** `Makefile` en la raíz (`make smoke`, `make lab-09-u02`, `make labs-09`). Documentar nuevos labs ahí y en `/herramientas`. Los comandos en láminas y guías usan `python3`; la primera lámina con terminal y el README del lab dicen qué escribir en Windows (`python` o `py`)
- **Eval-first (programa):** rúbrica transversal en `labs/RUBRIC.md` (08–11); detalle 09 en `labs/09/RUBRIC.md` (formato · calidad · seguridad · costo); golden sets en el repo; scripts de regresión escriben JSON en `labs/09/runs/`. Extender el mismo patrón a 08/10/11 cuando toque el lab
- **Casos Chile / LATAM:** preferir escenarios locales (SII, ClaveÚnica, minería, banca, sector público, PII) en golden sets y talleres — misma teoría OA; no inventar papers “locales”
- **Capstone:** scaffold en `labs/capstone/` (README + `DESIGN.md`); enlazar desde 10/u06 y cierres 08/11; cohorte versiona su copia, no el scaffold vacío
- **Changelog:** `/cambios/` ← `src/data/changelog.ts`; al cerrar un hito de market/compliance, añadir 1 ítem (fecha + tags); no inventar
- **Competencias:** `/competencias/` ← `src/data/competencies.ts` (literacidad → aplicado → artefacto); alinear labs/capstone con las celdas “certificado”
- **Señal externa:** `/senal/` ← `src/data/external-signal.ts` (cupos de invitado + defensa); solo publicar nombres/fechas confirmadas por el Magíster
- Screenshots/evidence: `public/labs/screenshots/` and `public/labs/runs/` when attaching to slides or `/herramientas`
- **Teoría en clase:** cada deck Reveal debe enseñar conceptos con base bibliográfica. Usar `sources` (clave, autor/año, localizador y URL primaria) en la diapositiva que usa la evidencia. Fuente de verdad: `references/bibliography.bib` + `units.readings`. Si falta un paper OA, descargarlo a `references/papers/<key>/` vía skill `papers-download-mathpix` (solo OA; no versionar PDFs).
- **Definiciones (es un curso):** todo concepto que se introduce en clase lleva **definición explícita** (1–2 líneas) antes de tips, labs o viz. Formas válidas: kicker `Definición` / `Definiciones` / `Concepto` / `Glosario`, o bullets `Término — definición…` / `X es un/una…`. No asumir léxico previo; no dejar solo jerga + paper. Chequeo auto: `definitions_present` (L2).
- **Prelectura (se estudia sin el docente):** manda «La lámina es el libro» (mismo rango que la jerarquía): cada lámina es autosuficiente (concepto + ejemplo + chequeo) y nada del contenido queda solo en el guion hablado. Quien lo lee en silencio dice qué se afirma, qué significa cada término nuevo y qué va a practicar. Un bullet telegráfico no reemplaza esa lámina. Compliance pedagógico de la presentación: `COMPLIANCE.md` §4.4. El editor lee el deck sin narrarlo y falla un título que solo nombra el tema, un término sin definición en esa diapositiva o antes, un viz o una ecuación sin la idea en prosa, o una nota de orador como único contenido. No gatea L2.

### Jerarquía al armar la presentación

Orden fijo. Sin el 1 no se escribe; la capa pedagógica sola es humo.

1. **Inventario del programa (prerrequisito).** Papers, páginas, cursos en línea y el resto del raw ya existente, reordenado de forma sistemática hasta cubrir el programa de punta a punta. Sin ese inventario completo, no hay guion ni láminas.
2. **Capa pedagógica (después).** El ancla del docente — escena, personaje y momento de tensión que abren la clase — dicha en voz alta antes de armar láminas. El agente no empieza la presentación hasta que el docente declara esa ancla.
3. **La lámina, de arriba hacia abajo.** Primero esa ancla; después el contenido que la sirve. Nunca al revés.

El raw se puede reordenar para cumplir el programa de forma exhaustiva. Todo queda explícito en la presentación: un gancho sin sustancia no vale.

**Se cumple si** el ancla, la tesis y «Al finalizar» están, en ese orden, dentro de las primeras cinco láminas. Si la clase tiene una ruta abreviada (`?aula`), las tres también están en ella. `prelectura_thesis` y `outcomes_slide` solo comprueban que existan, no dónde.

### La lámina es el libro

Mismo rango que la jerarquía. La presentación es el libro de estudio: muchos alumnos están fuera de Santiago, no asisten a la clase y a veces no pueden ver la grabación; queda solo la lámina. Nada del contenido se parte entre voz y pantalla. Cada lámina es autosuficiente — concepto, ejemplo y chequeo en la misma — para estudiarla como libro y cumplir la prelectura. El guion (`labs/hours/guiones/`) es el dictado, no el único lugar de la idea.

**Se cumple si:**

- **Toda pregunta se cierra.** La respuesta está en la misma lámina (`reveal`, `caption`, `explanation`) o abre la siguiente. El `fallback` de un viz dice el resultado, no solo qué hacer. Una pregunta que solo se resuelve conversando va al guion.
- **El título afirma.** Pueden ser pregunta la portada, las `section` y los diagnósticos con respuesta. En teoría, definición, tabla, ecuación y viz, la pregunta baja al texto y el título dice la idea.
- **La lámina entrega lo que anuncia.** Si el título o el kicker nombra una afirmación, un autor o una unidad («cada día»), el texto trae esa afirmación o calcula en esa unidad.

### La ecuación se gana

Mismo rango que la jerarquía y el libro. Vale para toda presentación del repo (08–11), no solo el curso 08. Toda ecuación, fórmula o notación técnica va precedida del andamiaje conceptual que la hace necesaria. Nunca una ecuación de la nada. Antes de Q, K, V, softmax o cualquier fórmula, la secuencia de láminas establece por qué un token —o el objeto de ese curso— necesita preguntar, buscar y combinar información. La fórmula es la culminación de esa cadena, no su punto de partida.

### Transcripción ordenada

Mismo rango que la jerarquía, el libro y la ecuación. Vale para toda presentación del repo (08–11), no solo el curso 08. La presentación es una transcripción de los documentos fuente (el programa Word, los papers, las lecturas asignadas), reordenada para servir el objetivo pedagógico del curso. El contenido sale de los documentos. El orden lo fija ese objetivo, no la secuencia propia del documento.

**Se cumple si:**

- **Cobertura.** Cada tema de `session[]` y cada resultado de `outcomes` tiene al menos una lámina cuya idea central es ese tema. Una frase en un `caption` no cuenta. Hacer el mapa tema → lámina antes de editar.
- **Evidencia.** Un hallazgo empírico muestra su cifra o curva, la condición en que se midió y la fuente. Un simulador de aula enseña el mecanismo y se rotula como simulación; no demuestra el fenómeno.
- **Medida real.** Toda conclusión sobre costo, idioma, latencia o calidad se apoya en una herramienta real (tokenizador, modelo) o en una cifra publicada. El modelo de juguete puede acompañarla, no reemplazarla.

### Salto conceptual

Mismo rango que la jerarquía, el libro, la ecuación y la transcripción. Vale para toda presentación del repo (08–11), no solo el curso 08. Un salto conceptual es un término, una ecuación o una afirmación que no se rastrea a una lámina previa que lo introdujo con un ejemplo. Cuenta los saltos antes y después de cada reescritura. Es métrica de calidad de la presentación; no la conviertas en gate de `COMPLIANCE.md`.

Contar en el orden numérico y también en la ruta abreviada, que puede mostrar una lámina antes que su definición. Entran los rótulos y botones de los viz, los kickers y los símbolos propios de la clase (un personaje, una estrella). Las siglas se despliegan en su primer uso.

### Hilo hasta el final

Mismo rango. Vale para toda presentación del repo (08–11), no solo el curso 08. La presentación es un grafo dirigido y sin ciclos que termina en la decisión que toma el alumno. Cada lámina nombra en `necesita` las anteriores que la hacen necesaria.

- **Primero el grafo, después la prosa.** Se arma desde la lámina final hacia atrás. Una lámina que no conduce al final se conecta, se une a otra o se retira. No se inventa una dependencia para salvarla.
- **La prosa muestra la arista.** El texto dice qué dejó pendiente la lámina anterior, explica la idea con el ejemplo y deja abierto lo que retoma la siguiente. `entrada` es la línea bajo el título para decir por qué hace falta ahora.
- **La explicación manda sobre el formato.** Es una presentación de clase que se proyecta. No se recorta una idea para que quepa. Se divide la lámina.

En 08/u01, `scripts/check-08.mjs` exige que cada dependencia exista y sea anterior, que todas lleguen a «transferencia» y que ninguna lámina de sala quede suelta. El checker no juzga si la arista es verdadera. Eso se lee. El alumno ve los enlaces «Viene de» y «Lleva a» en `?lectura`.

### Patrones interactivos

Mismo rango. Vale para toda presentación del repo (08–11), no solo el curso 08. Pon en Reveal controles, filtros y selectores que ofrezcan versiones o ejemplos distintos del mismo concepto, construidos desde un molde de referencia compartido. Si el control no cambia la versión ni el ejemplo, no va.

### Ritmo de sala

Mismo rango. Que la presentación sea un libro completo no significa proyectarla entera: la ruta de sala es un subconjunto y el resto lleva kicker `Prelectura` o `Consulta`.

Por cada tramo del guion, sumar los minutos de sus láminas con `MIN_BY_TYPE` de `scripts/hours_fill.py` (tipo ausente = 3) y dividir por los minutos del tramo. Sobre **1,5**, sacar láminas de la ruta o citar un ensayo cronometrado que lo justifique. El umbral es provisional hasta tener ensayos. `hours_fill_pct` no sirve para esto: se corta en 100 % y solo detecta falta de material.

### Ejercicio que crece (deseable)

Vale para toda presentación del repo (08–11). Es un deseable, no una regla del mismo rango que las anteriores ni un gate. Tomar un ejercicio simple e irlo ampliando a medida que se aprenden más conceptos y contenidos. Pueden ser varios ejercicios.

- **Parte simple.** La primera versión se resuelve con lo que el alumno ya sabe.
- **Crece con el concepto.** Cada ampliación usa el concepto recién visto y conserva los datos y el resultado anterior, para que se note qué cambió.
- **Se retoma por su nombre.** La lámina recuerda en una línea en qué quedó el ejercicio, para quien estudia sin la clase.
- **Varios, si hace falta.** Abrir otro ejercicio cuando el concepto no cabe en el primero sin forzarlo.

### Al mover o agregar láminas

Enlazar por clave (`numeroU01("…")`), no por número. En el mismo cambio, actualizar lo que cita números u horas: guion, hoja, README y prelectura del lab, vista profesor, ruta abreviada (`public/scripts/08-u01.js`) y `scripts/check-08.mjs`. Buscar también las horas citadas en frases del guion, no solo en los encabezados.

### Antes de cerrar una presentación

L3 en verde no prueba nada de lo anterior: el checker busca señales, no calidad. Leer la presentación completa en silencio y anotar en `tmp/pedagogy-critique.md`, antes y después del cambio:

| Qué contar | Meta |
|---|---|
| Posición de ancla, tesis y «Al finalizar» | ≤ 5, y en la ruta abreviada |
| Preguntas sin respuesta en su lámina o la siguiente | 0 |
| Títulos en pregunta fuera de portada, `section` y diagnóstico | 0 |
| Temas del programa sin lámina propia | 0 |
| Hallazgos sin cifra, condición o fuente | 0 |
| Saltos conceptuales, en ambos órdenes | 0 |
| Láminas que no conducen al final o no dicen por qué aparecen | 0 |
| Tramos con ritmo sobre 1,5 sin ensayo | 0 |

Citar los números de lámina de cada falla. Si una meta no se alcanza, decir cuál y por qué. No son gates de `COMPLIANCE.md`.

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

**Curso 08 (prioridad hasta llenar las 28 h):** raw = Word `programs/08_GenAI_y_LLMs.docx` + JSON `src/data/programs/08-genai-llms.json` (no inventar temas). Compilado: `wiki/sources/programa-08.md` + `wiki/entities/08-u0N.md`. Referentes → `references/referents/`; práctica → `references/referents/curso-08-practicas.md`; órdenes → `labs/08/ordenes/`; guiones → `labs/hours/guiones/`. Ritmo y chrome: `wiki/pedagogy/authoring-08.md` (su «historia antes que inventario» queda retirado; manda **Jerarquía al armar la presentación**). 09–11 esperan salvo bloqueo de dictado del 08.

### Knowledge — Wiki LLM (Karpathy)

Capas: **raw** (`programs/`, `src/data/programs/`, `references/papers|referents/`; los archivos no se reescriben; el inventario de la presentación sí puede reordenarlos) → **wiki/** markdown que el agente mantiene → **delivery** (presentaciones / guiones). Schema abajo. **No** re-pegar syllabus ni ensayos en este archivo. COMPLIANCE no absorbe el wiki (solo pointer si hace falta, add⇒merge). Léxico: UI = **Clase**; artefacto = **presentación** (no «mazo»); Reveal solo en docs — ver `wiki/overview.md`.

#### Wiki schema

| Path | Rol |
|------|-----|
| `wiki/index.md` | Catálogo (link + 1 línea + categoría) |
| `wiki/log.md` | Append-only `## [YYYY-MM-DD] ingest\|query\|lint \| …` |
| `wiki/overview.md` | Mapa; regla **presentación ≠ wiki** + léxico |
| `wiki/concepts/` | Glosario profundo (presentación = 1–2 líneas) |
| `wiki/entities/` | Unidades, labs, papers, viz |
| `wiki/sources/` | Resumen por fuente ingerida |
| `wiki/synthesis/` | Cómo enseñar, acid-tests, contradicciones |
| `wiki/pedagogy/` | Assertion-evidence, beats, chrome de clase |

Frontmatter: `type`, `course`, `sources`, `updated`. Enlaces relativos / `[[wiki/…]]`. Páginas cortas; citas al raw.

**Operaciones:** **ingest** (1 raw → discuss → `sources/` → concepts/entities → index → log) · **query** (index → páginas → citar; archivar durable en `synthesis/`) · **lint** (huérfanos, gaps vs programa, claims vs raw nuevo → `wiki/lint.md`).

**Reglas:** no modificar raw desde el wiki; no usar presentaciones como almacén de programa/glosario (la lámina igual deja la sustancia explícita; el archivo raw sigue siendo la fuente); hallazgos acid-test → `wiki/synthesis/` o `pedagogy/`, no bullets eternos aquí. v1 sin RAG/embeddings. Audiencia: agentes course-build + humano (Obsidian/git); no `/profesor/wiki/` aún.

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
3. **Pedagogy editor:** critique one unit vs learning outcomes + `references/pedagogy_trends.md` (rule `.cursor/rules/pedagogy-editor.mdc`); count with «Antes de cerrar una presentación» and log `tmp/pedagogy-critique.md`; apply highest-severity fix; promote durable criteria to `COMPLIANCE.md` (+ checker when stable)
4. **D3 exemplify (mandatory unless blocked):** add or upgrade ≥1 ilustración animada (`type: "viz"` + registry) en la unidad con peor densidad (1 viz / muchos bloques, orden 08→11). Concepto primero; no relleno ornamental
5. Advance the worst compliance gaps (raise units toward L2, then L3; incluir gaps soft prelectura / programa↔deck) **and** theory OA downloads when keys are missing
6. Advance **one** small slice of **Market differentiation** (table above); log in `tmp/market-backlog.md` — el slice #8 (D3) puede coincidir con el paso 4. For an **external practice / tip-theater sweep**, use skill `course-practice-auditor` → `tmp/practice-audit.md` (does not replace step 1)
7. **Update docs when a learning is durable:** calidad/prelectura/auditor compliance → `COMPLIANCE.md` (**§2 add⇒merge/retire**; prefer ≤320 líneas); brand/Astro/LM/loop ops → `AGENTS.md` (short); do not dump tick noise
8. Build + push if there are repo changes; never version `tmp/` (incl. `tmp/compliance.md`, `tmp/compliance-audit.md`, `tmp/practice-audit.md`, `tmp/market-backlog.md`, `tmp/pedagogy-critique.md`, `tmp/hours-audit.md`, `tmp/hours/`)
