---
type: synthesis
course: 08
sources:
  - tmp/acid-test-08-u01-sesion1.md
  - src/content/slides/08-genai-llms/u01.ts
  - labs/hours/guiones/08-genai-llms-u01.md
  - wiki/synthesis/teach-08-u01.md
  - wiki/sources/programa-08.md
updated: 2026-12-16
---

# Síntesis — Prueba ácida sesión 1 (vigente post-deck)

Scratch de diálogos: `tmp/acid-test-08-u01-sesion1.md` (simulación sobre **49** slides; **no** reescribir). Esta página = aprendizajes + backlog vs presentación **actual** (~94 slides en `u01.ts` tras P0).

## P0 aplicado (2026-12-16)

- Acto 0 **antes** de la portada técnica de u01.
- Copia duplicada de Acto 0 al final **eliminada**.
- Guion: sección **0. Administrativo 15–20 min** + anti-teleprompter.

## P1 aplicado (2026-12-16)

- Tesis con historia (quién paga mal) antes de mecanismos; portada suavizada («Cada token nuevo solo ve lo ya escrito»).
- Eval → u03/u05/u06; sintético + *por qué*; puente Roberto u04/u05.
- Rótulos retitulados; viz + metáfora **antes** de def causal; isoFLOP ≠ TCO (u05) en bloque 4.

## Story rewrite (2026-12-16)

- `u01.ts` reescrito ~50 láminas: **cold open OC** → Acto 0 corto → bloques TED (setup→tensión→punch→callback→1 diagnóstico→lab).
- Eliminado catálogo Definición/Implicancia/Arquitectura en serie. Section heroes = tesis narrativa, no «Bloque N».

## Elenco (de la simulación)

Camila (sin contexto) · Fernanda (apuntes/eval) · Diego (escéptico) · Sofía (metáfora) · Andrés (ML) · Roberto (manager) · Elena (compliance) · Mateo · Javier (tips) · Patricio (par) · Dra. Alicia Vargas (programa↔clase).

## Qué aprendimos (diseño)

| Voz | Aprendizaje | ¿Sigue vigente? |
|-----|-------------|-----------------|
| Camila | Mundo/historia antes que jerga; sin eso la portada es inventario | **Mitigado (P0)** — Acto 0 primero; portada u01 después |
| Camila/Sofía | Definición densa sin metáfora/viz falla prelectura | **Mitigado (P1)** — viz + metáfora antes de def causal |
| Roberto | Notas + puente CLP → u04/u05 o reaparece en labs | **Mitigado (P1)** — lámina puente en Acto 0 |
| Fernanda | Talleres ↔ Eval 1/2/3 (u03/u05/u06) | **Mitigado (P1)** — mapeo en eval |
| Diego | Sintético **+ por qué**; tensión → lab medible | **Mitigado (P1)** — por qué en Historia; lab sigue en guion |
| Andrés | isoFLOP ≠ TCO de inferencia | **Mitigado (P1)** — título/ítems bloque 4 |
| Elena | Contrato JSON + PII | **Parcial** — 21.719 + contrato presentes |
| Javier | Diagnósticos matan temp0/prompt mágico | **OK** — patrón presente; mantener |
| Patricio | Si reformula en voz alta, la lámina no se sostiene sola | Señal de edición, no de más oral |
| Alicia | Programa ↔ cita ↔ formativa | Contenido u01 OK; Bommasani en malla opcional |

## Delta vs acid original (49 slides)

| Hallazgo acid | Estado en `u01.ts` hoy |
|---------------|-------------------------|
| Acto 0 ausente | **Resuelto en contenido** (28/92/4, eval, proyecto, OC, dual-stack, 21.719) |
| Historia OC tarde | Mejor: OC pronto post-admin |
| Tres defs en una lámina | Mejor: token / AR / causal separadas (~L196–225) |
| Sin «sintético» | Parcial: palabra + Ley; falta motivación anti-teatro |
| Orden admin primero | **Hecho (P0)** — Acto 0 abre el array |
| Guion sin admin | **Hecho (P0)** — §0 Administrativo |
| Densidad 49 vs ~100 | Hoy ~94; riesgo **teleprompter** vs teach ~8–14/bloque |
| Acto 0 duplicado | **Hecho (P0)** — eliminado |

## Backlog presentación (priorizado)

### P0 — hecho

1. ~~Reordenar Acto 0 antes de title jerga~~
2. ~~Borrar Acto 0 duplicado~~
3. ~~Guion §0 Administrativo + anti-teleprompter~~

### P1 — hecho

4–10. ~~Portada, tesis, rótulos, viz/metáfora causal, sintético+por qué, puente Roberto, Eval→unidades~~ (+ isoFLOP≠TCO adelantado).

### P2

11. Recortar prosa oral / fusionar relleno; alinear a [teach-08-u01](teach-08-u01.md).
12. Cita Bommasani en delimitación de malla (opcional).
13. Verificar id viz `uai08-isoflop` vs registry `VizId` (compliance).

## Ver también

- [teach-08-u01.md](teach-08-u01.md) — plantilla mecánica
- [authoring-08.md](../pedagogy/authoring-08.md)
- [entities/08-u01.md](../entities/08-u01.md)
