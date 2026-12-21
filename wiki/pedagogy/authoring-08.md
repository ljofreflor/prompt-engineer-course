---
type: pedagogy
course: 08
sources: [AGENTS.md (histórico), COMPLIANCE.md §4.4, references/pedagogy_trends.md]
updated: 2026-12-16
---

# Pedagogía — Cómo autorar presentaciones del curso 08

Compilado desde las Directivas que vivían en `AGENTS.md`. El chrome del alumno dice **Clase**, no Reveal.

## Principios

1. **El modelo como artefacto.** Explicar atención, tokenización, gradientes, cuantización, economía de inferencia, modos de falla. No derivar a MLOps, cloud, agentes o diseño de sistemas (otros cursos).
2. **Assertion-Evidence.** Todo título (`h2`/`h3`) es una tesis declarativa ≤2 líneas. Prohibido rótulo temático («Tokenización»).
3. **Inventario, luego ancla.** El orden lo fija `AGENTS.md` («Jerarquía al armar la presentación»): (1) inventario exhaustivo del raw del programa, sin el cual no se escribe; (2) ancla del docente — escena, personaje, tensión — dicha en voz alta antes de las láminas; (3) la lámina de arriba hacia abajo, ancla y después contenido. El caso con cifras (`labs/08/ordenes/`) → apuesta → mecanismo abre esa ancla y queda en la lámina. «Historia antes que inventario» queda retirado: un gancho sin sustancia no vale. Quien llega sin contexto (perfil «Camila») es el test de detalle.
4. **La lámina es el libro.** Mismo rango que el orden de arriba. Muchos alumnos están fuera de Santiago, no asisten y a veces no ven la grabación: queda solo la lámina. Nada del contenido se parte entre voz y pantalla. Cada lámina es autosuficiente — concepto, ejemplo y chequeo en la misma — para estudiarla como libro y cumplir la prelectura. El guion es el dictado, no el único lugar de la idea. Camila, sin hora viva, estudia esa lámina.
5. **La ecuación se gana.** Instancia del curso 08 de la regla transversal en `AGENTS.md`. Mismo rango que «La lámina es el libro». Toda ecuación, fórmula o notación técnica va precedida del andamiaje conceptual que la hace necesaria. Nunca una ecuación de la nada. Antes de Q, K, V, softmax o cualquier fórmula, la secuencia establece por qué un token necesita preguntar, buscar y combinar información. La fórmula es la culminación de esa cadena, no su punto de partida.
6. **Transcripción ordenada.** Instancia del curso 08 de la regla transversal en `AGENTS.md`. Mismo rango que «La ecuación se gana». La presentación es una transcripción de los documentos fuente (el programa Word, los papers, las lecturas asignadas), reordenada para servir el objetivo pedagógico del curso. El contenido sale de los documentos. El orden lo fija ese objetivo, no la secuencia propia del documento.
7. **Salto conceptual.** Instancia del curso 08 de «Salto conceptual» en `AGENTS.md`. Un salto es un término, una ecuación o una afirmación que Camila no puede rastrear a una lámina previa que lo introdujo con un ejemplo (el caso OC, el token que pregunta). Cuenta los saltos antes y después de cada reescritura. Métrica de calidad de la presentación; no es un gate.
8. **Patrones interactivos.** Instancia del curso 08 de «Patrones interactivos» en `AGENTS.md`. En la clase, controles, filtros y selectores de Reveal ofrecen versiones o ejemplos distintos del mismo concepto (el caso OC, el mismo mecanismo), construidos desde un molde de referencia compartido. Si el control no cambia la versión ni el ejemplo, no va.
9. **Presentación ≠ wiki.** Glosario profundo, programa completo y síntesis multi-paper viven en `wiki/`. La presentación trae 1–2 líneas de definición + `sources`.
10. **Citas.** Papers del syllabus en `sources` / pie cite (Vaswani, Liu, Hu, …). No inventar papers.

## Ritmo por bloque (~60 min)

Arco TED / stand-up (no catálogo):

| Beat | Qué hace |
|------|----------|
| Setup | Caso OC + apuesta falsable |
| Tensión | El alumno predice/elige *antes* del mecanismo |
| Punch | Una viz/ecuación; una idea |
| Callback | Mismo caso con el modo de falla nombrado |
| Diagnóstico | Un A/B/C + respuesta (no batería) |
| Lab | Path, hiperparámetro, métrica |

Meta orientativa: ~8–14 láminas que enseñan por bloque. Densidad por lámina: 90–110 palabras (excl. código/terminal). Listas ≤4 ítems. Terminal = `type: "terminal"`.

## Arquitectura de clase (implementación)

- Horizontal = bloques; vertical = profundidad (paso a paso, diagnóstico).
- Base 1280×720, `margin: 0.04`. Una idea visual dominante; evitar muro de tres columnas fijas.
- D3/SVG UAI; `slideNumber: 'c/t'`; notas de relator para Zoom (dictado; concepto, ejemplo y chequeo están en la lámina).
- Dual-stack cuando el programa lo pide (abierto `transformers`/`vLLM`/`Ollama` vs APIs cerradas). Solo datos públicos/sintéticos (Ley 21.719).

## Relacionado

- [acid-08-u01.md](../synthesis/acid-08-u01.md) — fallas de primera clase
- [programa-08.md](../sources/programa-08.md)
- Brand operativo corto: `AGENTS.md` Brand UAI; lecciones Reveal → [reveal-chrome.md](reveal-chrome.md)
