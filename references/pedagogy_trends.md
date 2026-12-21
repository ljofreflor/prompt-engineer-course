# Tendencias pedagógicas (GenAI / magíster) — fuente del agente editor

Documento vivo. Actualizar cuando el editor pedagógico valide una tendencia con fuente real.
**No inventar citas.** Libros/guías institucionales OK sin PDF local.

## Principios operativos (para compliance + decks)

1. **Alineación constructiva / backward design** — outcomes → actividades → evidencia de logro.
2. **Definir antes de aplicar** — léxico del curso explícito (compliance: `definitions_present`).
3. **Two-lane** — distinguir tareas donde el alumno debe demostrar competencia *sin* LLM vs tareas donde el outcome *es* usar el LLM con criterio (verificar, abstener, HITL).
4. **Readiness** — fundamentos (modelo, riesgo, evaluación) antes de agentes/RAG complejos; GenAI como andamiaje, no atajo.
5. **AI literacy** — capacidades, límites, inyección, costo; criticar salidas del modelo.
6. **Proceso + producto** — versionar prompts, golden sets, design docs, defensa; no solo demos.
7. **Carga cognitiva sobria** — 1 idea / viz; motion D3 que aclara, no ornamenta.
8. **Prelectura Reveal** — el deck se estudia en silencio (tesis, definición del término en la diapositiva, título que afirma, viz/ecuación con la idea en prosa). La sesión viva es el guion, no la narración de un bullet. Marco: `COMPLIANCE.md` §4.4. Métricas agregadas: §8.
9. **Ritmo TED / stand-up** — setup (apuesta) → tensión (compromiso del alumno) → punch (mecanismo) → callback. Assertion-evidence en el título no basta si la presentación es un catálogo de “Implicancia”. Fallo típico: densificar a ~100 prosa. Barra: beats que aterrizan, no ficha técnica.

## Fuentes (orientativas)

| Tema | Referencia |
|------|------------|
| Two-lane assessment | Liu & Bridgeman (2023); UvA TLC GenAI and assessment; Npuls (2025) |
| Constructive alignment + GenAI | Redesign teaching/learning/assessment (Educ. Sci. / HE reviews 2025–26); University of Luxembourg AI teaching guidelines (2026) |
| Learning outcomes + GenAI | Microsoft Research review: learning outcomes with GenAI (readiness, literacy, scaffold, engagement) |
| Digital education / AI literacy | OECD Digital Education Outlook insights (2025); EC–OECD AI literacy framing |
| Classic alignment | Biggs — constructive alignment (marco, no GenAI-specific) |

## Historial de actualizaciones

| Fecha | Cambio |
|-------|--------|
| 2026-10-30 | Bootstrap del archivo + cable del agente editor; checks `outcomes_slide` / `formative_activity` en compliance |
| 2026-10-30 | Prelectura Reveal durable (`COMPLIANCE.md` §4.4); soft checks `prelectura_thesis` / `title_no_path` |
| 2026-10-30 | Gobernanza anti-bloat `COMPLIANCE.md` §2 + métricas pedagógicas §8 (tasas en `compliance_check.py`) |
| 2026-12-13 | Prelectura = estudiar en silencio (`COMPLIANCE.md` §4.4); manual, no gatea L |
| 2026-12-14 | Ritmo TED/stand-up (#9); cancela meta ~100 prosa; §4.4 + directivas 08 en AGENTS |
