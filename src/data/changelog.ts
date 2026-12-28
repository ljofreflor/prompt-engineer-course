/** Changelog trimestral del material (site + labs). Actualizar cada tick de market #7. */

export type ChangelogItem = {
  date: string; // ISO date
  title: string;
  detail: string;
  tags?: string[];
};

export type ChangelogQuarter = {
  id: string;
  label: string;
  summary: string;
  items: ChangelogItem[];
};

export const changelogQuarters: ChangelogQuarter[] = [
  {
    id: "2026-q4",
    label: "2026 · Q4",
    summary:
      "Compliance L3 en 08–11, ilustraciones D3/GSAP en clase, rúbrica eval-first, casos Chile y scaffold de capstone transversal.",
    items: [
      {
        date: "2026-12-28",
        title: "Curso 08 · La clase 1 abre con la orden de compra",
        detail: "La orden, la tesis y los objetivos pasan a las primeras cuatro láminas y cada pregunta trae su respuesta. Se añaden mediciones con tokenizadores reales, los aciertos de Liu por posición y dos estudios de reproducibilidad. La ruta de sala cubre los cuatro bloques. La orden OC-2041 crece en nueve pasos con los mismos números, del voto a la decisión. Cada lámina declara de cuáles viene, un mapa ordena los bloques y la prosa explica por qué hace falta cada paso.",
        tags: ["08", "Pedagogía"],
      },
      {
        date: "2026-12-27",
        title: "Curso 08 · Del monto autorizado a la defensa del proyecto",
        detail: "La primera hora incorpora una ruta de aula y la traducción revela cada palabra después de la consulta. Los 48 diagnósticos piden justificar la decisión. LoRA se prueba con órdenes nuevas y la evaluación conserva las citas y los recortes de inferencia.",
        tags: ["08", "Pedagogía", "Laboratorios"],
      },
      {
        date: "2026-12-22",
        title: "Curso 08 · De los tríos de Márkov a la atención cruzada",
        detail:
          "La clase 1 incorpora la tabla de Oneguin, los cortes de «casa», word2vec y una guía para leer el Transformer. Las 99 láminas incluyen 19 actividades interactivas. El laboratorio permite comprobar qué se conserva al cambiar la segmentación.",
        tags: ["08", "clase 1", "laboratorio"],
      },
      {
        date: "2026-12-21",
        title: "Curso 08 · De una letra de Oneguin al monto aprobado en 90 láminas",
        detail:
          "La clase 1 sigue una orden de compra desde la predicción de una letra hasta la revisión de un pago. Permite buscar una lámina por número, título, autor o año. Los cinco resultados del programa se trabajan con 14 experimentos interactivos, un laboratorio sin conexión y una decisión individual.",
        tags: ["08", "clase 1", "laboratorio"],
      },
      {
        date: "2026-10-30",
        title: "Piso 3 viz + eval-first 11 + referentes",
        detail:
          "Todas las unidades 08–11 con ≥3 ilustraciones; health 11/u01 reporta rúbrica; índice transfer issue #1.",
        tags: ["viz", "11", "eval", "referentes"],
      },
      {
        date: "2026-10-30",
        title: "Editor pedagógico + regression-suite",
        detail:
          "Agente editor (rule + trends); compliance outcomes/formative; viz regression-suite en 09/u02.",
        tags: ["pedagogía", "09", "viz"],
      },
      {
        date: "2026-10-30",
        title: "Densidad viz 08/09",
        detail:
          "multimodal-surface (08/u07); self-consistency, agent-budget, guardrails (09).",
        tags: ["08", "09", "viz"],
      },
      {
        date: "2026-10-29",
        title: "Señal externa",
        detail:
          "Página /senal/ — defensa de capstone + cupos de invitado por curso (sin nombres inventados).",
        tags: ["programa", "capstone"],
      },
      {
        date: "2026-10-29",
        title: "Matriz de competencias",
        detail:
          "Página /competencias/ — literacidad → aplicado → certificado por artefacto (08–11).",
        tags: ["programa", "capstone"],
      },
      {
        date: "2026-10-29",
        title: "Viz juez LLM",
        detail: "Ilustración judge-bias (posición · longitud · familia) en 08/u06.",
        tags: ["08", "viz", "eval"],
      },
      {
        date: "2026-10-29",
        title: "Labs con Makefile",
        detail:
          "make smoke / make lab-09-u0N / make labs-09 — un comando por lab contra LM Studio.",
        tags: ["labs", "09"],
      },
      {
        date: "2026-10-29",
        title: "Capstone transversal",
        detail:
          "Scaffold labs/capstone/ (README + DESIGN.md) enlazado desde la clase 10/u06.",
        tags: ["capstone", "10"],
      },
      {
        date: "2026-10-29",
        title: "Casos Chile en labs 09",
        detail:
          "Golden set con boleta SII, ClaveÚnica y abstención PII; regresión 7/7 contra LM Studio.",
        tags: ["09", "LATAM", "eval"],
      },
      {
        date: "2026-10-29",
        title: "Eval-first",
        detail:
          "labs/09/RUBRIC.md (formato · calidad · seguridad · costo) y reportes JSON de regresión.",
        tags: ["09", "eval"],
      },
      {
        date: "2026-10-29",
        title: "Context engineering",
        detail:
          "Marco prompt ⊂ contexto de inferencia (viz context-stack) en 09/u01.",
        tags: ["09", "viz"],
      },
      {
        date: "2026-10-29",
        title: "Ilustraciones 08",
        detail:
          "Nuevos viz: sft-align, lora-adapters, openness-axes, quant-ladder (además de adapt-routes, latency, etc.).",
        tags: ["08", "viz"],
      },
    ],
  },
];
