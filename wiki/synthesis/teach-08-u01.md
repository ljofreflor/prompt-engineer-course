---
type: synthesis
course: 08
sources:
  - wiki/sources/programa-08.md
  - wiki/sources/vaswani2017attention.md
  - wiki/sources/jurafskymartin2026slp.md
  - wiki/sources/liu2024lostmiddle.md
  - wiki/sources/kaplan2020scaling.md
  - wiki/sources/hoffmann2022chinchilla.md
  - wiki/synthesis/acid-08-u01.md
  - wiki/pedagogy/authoring-08.md
updated: 2026-12-16
---

# Enseñar — 08/u01 (mínimo razonamiento → presentación)

Abrir esta página + [08-u01](../entities/08-u01.md). Traducir filas a láminas assertion-evidence. No re-leer el Word.

**Artefacto:** `src/content/slides/08-genai-llms/u01.ts` (**48** láminas) · **Guion:** `labs/hours/guiones/08-genai-llms-u01.md` · **UI:** Clase.

## Espina (orden en deck) — 2026-12-16, lámina = libro

1. **Apertura, escena antes de la cifra** (3 láminas): portada «El contrato y la orden no coinciden» (Andes Insumos, OC-2041) → «OC-2041 opone el aprobado al subtotal impreso» (dos campos, sin dígito) → «La línea no pedida arma el subtotal» (recién aquí 180000 / 225000).
2. **Mapa** (kicker `Mapa · 15 min`, héroe «El mapa del curso»): créditos 28/92/4, eval 30/25/40/5, puente u04–u05. No se duplica al cierre.
3. **Unidad**: portada «Cada token nuevo solo ve lo ya escrito», tesis, Al finalizar, contrato JSON/evidencia.
4. **Cuatro bloques.** Kicker `Bloque N · 60 min`; héroe = la afirmación corta. Cada lámina de contenido lleva concepto, ejemplo OC-2041 y «Chequeo: … Respuesta: …» en la misma lámina. El guion solo dicta eso.
5. **Cierre**: lecturas (cinco papers; Karpathy clases 7–8 es referente del bloque 3, no sexta lectura) + síntesis + portada.

No catálogo en serie Teoría/Definición/Implicancia. Detalle acid: [acid-08-u01](acid-08-u01.md).

## Mapa bloque → concepto → source → viz

| Héroe section (deck) | Conceptos | Sources | Viz |
|----------------------|-----------|---------|-----|
| El prefijo miente primero | [autorregresion](../concepts/autorregresion.md), [atencion-causal](../concepts/atencion-causal.md) | [vaswani](../sources/vaswani2017attention.md) | `autoregressive` |
| La misma cifra, distinto costo | [token](../concepts/token.md), [lost-middle](../concepts/lost-middle.md) | [jurafsky](../sources/jurafskymartin2026slp.md) cap. 2, [liu](../sources/liu2024lostmiddle.md) | `lost-middle` |
| Temperatura no reescribe | [temperatura](../concepts/temperatura.md) | Jurafsky cap. 7; Karpathy clases 7–8 (referente, no paper) | `decode-controls` |
| Escalar no borra el prefijo | [escalamiento](../concepts/escalamiento.md) | [kaplan](../sources/kaplan2020scaling.md), [hoffmann](../sources/hoffmann2022chinchilla.md) | `uai08-isoflop` |

## Beats por bloque (ideas; ya no son láminas sueltas)

Cada idea de abajo vive en la lámina que la define, con ejemplo OC-2041 y chequeo con respuesta. No reabrir un catálogo Teoría / Definición / Implicancia. Meta de densidad: [authoring-08](../pedagogy/authoring-08.md).

### Bloque 1 — El prefijo miente primero

| Beat | Tesis (h2 ≤2 líneas) | Definición en lámina | `sources` |
|------|----------------------|---------------------|-----------|
| Setup | La OC-2041 falla por cómo el modelo **genera**, no por el hosting | — | — |
| Punch AR | El modelo predice **solo el siguiente token** dado el prefijo | Autorregresión — … | vaswani2017attention |
| Punch attn | La máscara causal **prohíbe** mirar el futuro; el costo crece fuerte con la longitud | Atención causal — … | vaswani2017attention |
| Callback | Un token malo temprano contamina el resto del “monto” | — | — |
| Lab | Contar tokens / traza greedy vs sample | — | Lab: path local |

### Bloque 2 — La misma cifra, distinto costo

| Beat | Tesis | Definición | `sources` |
|------|-------|------------|-----------|
| Punch tok | El modelo no ve palabras: ve **subpalabras**; el español suele costar más | Token — … | jurafskymartin2026slp |
| Punch mid | La ventana larga **no** usa el medio igual que los extremos | Lost in the middle — … | liu2024lostmiddle |
| Tensión OC | ¿Dónde pongo “monto aprobado”? | — | — |
| Lab | Mismo prompt, hecho crítico al medio vs al final | — | — |

### Bloque 3 — Temperatura no reescribe

| Beat | Tesis | Definición | `sources` |
|------|-------|------------|-----------|
| Punch T | Temperatura reescala logits: alta = más diversidad/riesgo | Temperatura — … | (programa) |
| Punch repro | temperature=0 **no** garantiza reproducibilidad total | — | — |
| Lab | Fijar decode params; repetir runs; registrar variabilidad | — | terminal |

### Bloque 4 — Escalar no borra el prefijo

| Beat | Tesis | Definición | `sources` |
|------|-------|------------|-----------|
| Punch Kaplan | Escala (\(N,D,C\)) manda; forma del net importa poco | Ley de escalamiento — … | kaplan2020scaling |
| Punch Chin | Compute-óptimo: escalar **parámetros y tokens a la par** | Compute-óptimo — … | hoffmann2022chinchilla |
| Diagnóstico | ¿Más parámetros siempre gana con el mismo cómputo? | — | contraste Kaplan↔Hoffmann |
| Puente | Modelos pequeños competentes existen si el train es adecuado → u04/u05 | — | — |

## Checklist prelectura (editor)

- [ ] Ningún h2 rótulo («Tokenización»)
- [ ] Cada término nuevo definido en esa lámina o antes
- [ ] Viz/ecuación acompañada de prosa
- [ ] Claims con `sources` / cite
- [ ] Path solo en `Lab:` o terminal, nunca como título
- [ ] Cold open + Acto 0 únicos al inicio (sesión 1)
- [x] (Compliance) kicker `Teoría` en la ecuación de atención — L3 tras sweep grabación (2026-12-16)

## No hacer

- Inflar glosario multi-paper en la presentación (vive en `wiki/concepts` + `sources`).
- Sustituir este archivo por notas de orador como único contenido.
