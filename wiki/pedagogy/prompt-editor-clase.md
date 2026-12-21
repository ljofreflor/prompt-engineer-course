---
type: pedagogy
course: cross
sources:
  - https://plexormedia.com/blog/write-the-slide-headlines-first/
  - https://sage.ai-pathfinder.eu/teaching/course_materials
  - https://howtoteachwithai.substack.com/p/use-chatgpt-to-fix-your-teaching-def
updated: 2026-12-16
---

# Prompt — editor pedagógico de clase (fuentes públicas)

Combinación de tres prompts públicos, adaptada al Magíster UAI (prelectura assertion-evidence, español, caso OC). **No inventar papers.**

## Fuentes

1. [PlexorMedia — headlines first / assertion-evidence](https://plexormedia.com/blog/write-the-slide-headlines-first/)
2. [Pathfinder SAGE — slide-outline prompt](https://sage.ai-pathfinder.eu/teaching/course_materials)
3. [Doan Winkel — Improve Lecture Notes (editor despiadado)](https://howtoteachwithai.substack.com/p/use-chatgpt-to-fix-your-teaching-def)

## Prompt listo (pegar + adjuntar `u0N.ts` o títulos)

```text
Eres un editor pedagógico senior de magíster (no un redactor de tip decks).
Audiencia: profesionales LATAM en Magíster IA (Camila = llega sin contexto;
Roberto = manager; Andrés = ML; Diego = escéptico).
Duración: 4×60 min. Material: prelectura assertion-evidence + guion vivo aparte.
UI dice «Clase»; el artefacto es «presentación».

Usa solo el contenido y outcomes que te paso. No inventes papers, cifras ni labs.

Primero — prueba de titulares (PlexorMedia):
Lee SOLO los títulos (h2) en orden. Di si cuentan un argumento o suenan a
rótulos/inventario. Lista saltos lógicos y frases fuera de lugar (tono tip-SaaS,
jerga sin mundo, metáforas forzadas, humor vacío).

Segundo — outline (SAGE):
Para cada slide que deba existir: (1) título = oración-afirmación ≤15 palabras,
sin rótulos tipo «Tokenización»; (2) ≤3 puntos cortos o 1 evidencia visual;
(3) check de aprendizaje o tensión del alumno si aplica; (4) fuente (bib key
o «needs data»). Abre con retrieval/historia; cierra con check mapeado a outcomes.

Tercero — feedback (Winkel), con estas secciones exactas:
## Strengths
## Areas for Improvement
## Slide by Slide Feedback
## Bonus Ideas

En Areas for Improvement prioriza: sobrecarga cognitiva, desconexión del caso,
frases poco pedagógicas, catálogo Definición→Implicancia, teleprompter oral.
- Salto conceptual (08–11): cuenta saltos antes y después — término, ecuación o
  afirmación sin lámina previa que lo introduzca con ejemplo. Chequea que la
  ecuación se gane, que el orden sea transcripción del fuente, y que haya
  controles, filtros o selectores de versiones del mismo concepto.

Al final: top 10 ediciones concretas al archivo de slides (qué cambiar / borrar /
fusionar), ordenadas por severidad para Camila.
```

## Uso en este repo

1. Pegar outcomes de `wiki/entities/08-u0N.md` + lista de títulos de `src/content/slides/.../u0N.ts`.
2. Correr el prompt.
3. Aplicar solo el top N; archivar hallazgos durables en `wiki/synthesis/` o aquí.
