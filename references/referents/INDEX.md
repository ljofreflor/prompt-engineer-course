# Referentes públicos (transfer → presentación UAI)

Issue: https://github.com/ljofreflor/prompt-engineer-course/issues/1

Metáfora: capas de conocimiento congeladas; **última capa** = decks UAI / casos Chile / rúbricas.

| id | capa | fuente | licencia | mapeo UAI | estado |
|----|------|--------|----------|-----------|--------|
| cs329z | E | https://cs329z.github.io/ | syllabus/slides públicos | 09–10 | mirror + [outline transfer](cs329z-outline.md) |
| anthropic-agents | E | https://www.anthropic.com/engineering/building-effective-agents | público web | 09 | mirror + [outline transfer](anthropic-agents-outline.md) |
| hf-agents | B* | https://huggingface.co/learn/agents-course | HF Learn | 09 | mirror + [outline](hf-agents-outline.md) |
| dlai-genai-llm | B* | https://www.deeplearning.ai/courses/generative-ai-with-llms | página curso | 08/u03 | mirror + [outline](dlai-genai-llm-outline.md); notebook Coursera no se versiona |
| karpathy-z2h | B* | https://github.com/karpathy/nn-zero-to-hero | código público (clases 7–8) | 08/u01 | bookmark; guía [curso-08-practicas.md](curso-08-practicas.md) |
| hf-llm-ch11 | B* | https://huggingface.co/learn/llm-course/chapter11/1 | HF Learn | 08/u02 | bookmark; post-entrenamiento |
| fsdl-llmops | B* | https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/llmops/ | página pública | 08/u04 | bookmark |
| fsdl-ask | B* | https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/ | página pública | 08/u05 | bookmark; recorrido askFSDL |
| helm | E | https://github.com/stanford-crfm/helm | código público | 08/u06 | bookmark; marco de evaluación |
| hf-multimodal-rag | B* | https://huggingface.co/learn/cookbook/en/multimodal_rag_using_document_retrieval_and_vlms | HF Cookbook | 08/u07 | bookmark |
| spec-10-u01 | E | https://cs329z.github.io/ | syllabus público + Kleinberg / Huyen / Paleyes | 10/u01 | [outline](10-u01-spec-outline.md) |
| chile-uc-gai | M | https://educacioncontinua.uc.cl/ | ficha pública (bookmark) | vs 08–09 | solo URL + nota; no scrape |
| chile-desafio-latam | M | https://desafiolatam.com/ | ficha pública (bookmark) | vs 09 | bootcamp build; gap = eval→prod |
| chile-certificate-uai | M | (Certificate Prompt UAI — messaging interno) | N/A | vs 09 | distinguir magíster 09 del certificate corto |

Dumps binarios / HTML crudo → `tmp/referents/` (gitignored). No versionar scrape de pago.

Fetch: `python3 scripts/referents_fetch.py` (opcional: ids del catálogo).

## Matriz de transferencia (última capa = presentación UAI)

| Tema referente (congelado) | Ya en UAI | Gap / solo presentación |
|----------------------------|-----------|-------------------------|
| Compound AI / agents (CS329Z) | 09 u04–u06, viz ReAct/multiagent + `lab-09-u04-harness` | MCP en más de una slide (sigue abierto) |
| Context engineering (Anthropic/CS329Z) | 09/u01 defs + context-stack + context-compaction | Lab: `make lab-09-u01-compaction` (caso SII/boletas) |
| Eval 4-tuple / judges (CS329Z) | labs/RUBRIC.md, judge-bias, 08/u06 | Extender golden sets a 10/11 |
| RAG + tools (CS329Z/HF) | 08/u03, 10/u02, 09 tools | Dual-stack abierto/cerrado en un lab |
| GenAI lifecycle (DL.AI) | 08 pipeline posttrain + adapt | No copiar notebooks Coursera |
| Design doc / ops | 10 + 11 + capstone | Defensa pública (`/senal/`) con fecha real |

## Talleres de referencia para los programas 08–11

Selección docente, diciembre de 2026. Las actividades propuestas son adaptaciones para UAI.

- **08/u01 · Tokenización.** El primer trabajo de Stanford CS336 incluye un enunciado y pruebas de implementación. Acotar el ejercicio a segmentar pares de frases equivalentes en español e inglés. Entregar los conteos y explicar qué parte de la diferencia depende del tokenizador. [Stanford CS336, Assignment 1](https://github.com/stanford-cs336/assignment1-basics)
- **09/u01–u02 · Especificación y regresión.** El tutorial interactivo de Anthropic permite modificar instrucciones y observar las respuestas. En LM Studio, cambiar solo el formato del prompt para clasificar tickets sintéticos de facturación chilena. Evaluar ambas versiones sobre los mismos casos reservados y separar errores de formato de errores de categoría. [Cuadernos y ejercicios de Anthropic](https://github.com/anthropics/prompt-eng-interactive-tutorial)
- **10/u02 y u04 · Arquitectura e interacción.** Combinar el recorrido del proyecto askFSDL con la clase de interfaces de lenguaje. Diseñar un asistente de trámites que cite el documento utilizado y derive la consulta cuando falte respaldo. Entregar el diagrama y dos recorridos de usuario, uno de respuesta y otro de derivación. [Full Stack Deep Learning, LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/spring-2023/)
- **11/u03–u04 · Despliegue y monitoreo.** Tomar la secuencia de despliegue, monitoreo y proyecto final de MLOps Zoomcamp. Simular un cambio de distribución en los tickets del curso 09 mientras el servicio sigue disponible. Entregar una alerta, la evidencia de pérdida de calidad y un criterio de reversión. [DataTalks.Club, MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)

[Curso 08 · Referentes y ejercicios para las siete unidades](curso-08-practicas.md)

[Curso 08 · Otros cursos con un camino parecido, clase por clase](curso-08-otros-cursos.md)

[Curso 08 · Comparación de 12 programas universitarios](../../wiki/pedagogy/prompt-revision-08-u01.md#comparación-de-los-12-cursos) · [84 cruces por unidad, con fuentes](curso-08-comparacion-universitaria.csv) · [36 resultados y tiempo por bloque](curso-08-resultados-aprendizaje.csv)
