---
type: synthesis
course: cross
sources: [programs/08_GenAI_y_LLMs.docx, src/data/programs/08-genai-llms.json, AGENTS.md]
updated: 2026-12-16
---

# Overview — Wiki LLM del Magíster

Patrón [Karpathy LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f): fuentes raw inmutables → wiki compilada (esta carpeta) → entrega (presentaciones / guiones).

## Léxico (no usar «mazo»)

| Término | Uso |
|---------|-----|
| **Clase** | Chrome del alumno/profesor («Abrir clase») |
| **Presentación** | Artefacto de diapositivas (`src/content/slides/…`); prelectura |
| **Guion** | Hora viva (`labs/hours/guiones/`) |
| **Reveal** | Solo docs de implementación; nunca UI |

## Regla presentación ≠ wiki

- **Presentaciones** (`src/content/slides/`): prelectura assertion-evidence. Definición 1–2 líneas, una idea, `sources` al paper. No son el glosario ni el syllabus.
- **Guiones** (`labs/hours/guiones/`): tensión, lab, corrección en vivo.
- **Wiki** (`wiki/`): conocimiento compilado — programa digerido, pedagogía, conceptos profundos, síntesis de acid-tests, entidades. El LLM mantiene; el humano cura fuentes y pregunta.

## Capas

| Capa | Path | Quién escribe |
|------|------|----------------|
| Raw | `programs/`, `src/data/programs/`, `references/papers/`, `references/referents/` | Humanos / fetch; **no** reescribir desde el wiki |
| Wiki | `wiki/` | Agente (ingest / query / lint) |
| Schema | `AGENTS.md` § Wiki | Co-evolución humana + agente |
| Delivery | presentaciones, guiones, labs | Autores de clase usando el wiki |

## Prioridad actual

Curso **08** primero (28 h lectivas). Hilo longitudinal: órdenes sintéticas `labs/08/ordenes/` (subtotal vs monto aprobado).

**u01 digerido para autoría:** partir de [teach-08-u01.md](synthesis/teach-08-u01.md) (no del Word). Delivery pendiente: Acto 0 ([acid-08-u01.md](synthesis/acid-08-u01.md)).

## Cómo navegar

Empezar por [index.md](index.md). Timeline en [log.md](log.md). Lint: [lint.md](lint.md).
