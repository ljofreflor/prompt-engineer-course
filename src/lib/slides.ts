import type { Program, ProgramUnit } from "../data/programs";
import type { Course } from "../data/courses";

/** Claves registradas en public/scripts/reveal-viz.js */
export type VizId =
  | "react-loop"
  | "autoregressive"
  | "eval-levels"
  | "notebook-to-service"
  | "multiagent"
  | "claim-evidence"
  | "make-buy"
  | "guardrails"
  | "reliability-product"
  | "decision-chain"
  | "rag-pipeline"
  | "train-serve-skew"
  | "ci-pipeline"
  | "canary-deploy"
  | "obs-layers"
  | "posttrain-pipeline"
  | "adapt-routes"
  | "cost-crossover"
  | "latency-ttft-tpot"
  | "eval-domain"
  | "risk-layers"
  | "prompt-anatomy"
  | "prompt-sensitivity"
  | "cot-verify"
  | "injection-surface"
  | "automation-levels"
  | "abstain-escalate"
  | "lost-middle"
  | "sft-align"
  | "lora-adapters"
  | "openness-axes"
  | "quant-ladder"
  | "context-stack"
  | "context-compaction"
  | "judge-bias"
  | "self-consistency"
  | "agent-budget"
  | "multimodal-surface"
  | "regression-suite"
  | "prediction-policy"
  | "inference-regimes"
  | "data-cascades"
  | "design-doc-spine"
  | "repro-bundle"
  | "container-artifact"
  | "concept-drift"
  | "portability-edge"
  | "decode-controls"
  | "align-tax"
  | "uai08-mapa"
  | "uai08-translate"
  | "uai08-arquitectura"
  | "uai08-conteo"
  | "uai08-casa"
  | "uai08-aprender"
  | "uai08-pairs"
  | "uai08-align"
  | "uai08-pares-costo"
  | "uai08-bpe"
  | "uai08-window"
  | "uai08-prefix"
  | "uai08-state"
  | "uai08-query"
  | "uai08-mask"
  | "uai08-position"
  | "uai08-nucleus"
  | "uai08-draw"
  | "uai08-loss"
  | "uai08-revision"
  | "uai08-isoflop"
  | "uai08-next-token-loss"
  | "uai08-attribution"
  | "uai08-adaptation-decision"
  | "uai08-lora-experiment"
  | "uai08-model-screening"
  | "uai08-cost-crossing"
  | "uai08-stream-timeline"
  | "uai08-inference-cost"
  | "uai08-kv-pages"
  | "uai08-diffusion"
  | "uai08-defense"
  | "uai08-eval-split"
  | "uai08-helm"
  | "uai08-judge-order"
  | "uai08-eval-invariance";

export type SlideSource = {
  key: string;
  label: string;
  locator: string;
  url: string;
};

/** Una línea que se completa. Cada elemento de `resultado` es una pieza que aparece por separado. */
export type LineaCompleta = { label: string; partida: string | string[]; resultado: string[] };

export type Slide = { sources?: SlideSource[]; /** Texto que se completa como en un terminal, en láminas prose e image. */ completa?: LineaCompleta[]; /** Por qué hace falta esta lámina ahora. Va bajo el título. */ entrada?: string; /** Respuesta que se revela al avanzar. */ respuesta?: string; /** Mapa de la clase con el bloque actual destacado. 0 lo muestra completo. */ mapa?: number } & (
  | { type: "title"; kicker: string; title: string; subtitle?: string; illustration?: { src: string; alt: string; reveal: string } }
  | { type: "bullets"; kicker?: string; title: string; items: string[]; resources?: boolean }
  | {
      type: "prose";
      kicker?: string;
      title: string;
      /** Breves pasajes que se comparan antes de explicar la diferencia. */
      examples?: { label: string; before?: string; focus: string; after?: string }[];
      paragraphs: string[];
      reveal?: string;
    }
  | { type: "equation"; kicker?: string; title: string; latex: string; explanation?: string }
  | { type: "section"; title: string; subtitle?: string; prompt?: string }
  | {
      type: "table";
      kicker: string;
      title: string;
      headers: string[];
      rows: string[][];
      caption: string;
      animate?: string;
    }
  | {
      type: "image";
      kicker?: string;
      title: string;
      src: string;
      alt: string;
      prompt?: string;
      caption?: string;
    }
  | {
      type: "viz";
      kicker?: string;
      title: string;
      viz: VizId;
      fallback?: string;
      caption?: string;
    }
  | {
      /** Comandos / salidas de consola — se renderizan como panel terminal (AGENTS). */
      type: "terminal";
      kicker?: string;
      title: string;
      lines: string[];
      caption?: string;
    }
);

/** Deck por defecto a partir del programa de la unidad (4 bloques × 60 min). */
export function slidesFromUnit(course: Course, program: Program, unit: ProgramUnit): Slide[] {
  const slides: Slide[] = [
    {
      type: "title",
      kicker: `Curso ${course.code} · Unidad ${unit.number}`,
      title: unit.title,
      subtitle: `${unit.hours} hrs · Magíster en Inteligencia Artificial — UAI`,
    },
    {
      type: "prose",
      kicker: "Contexto",
      title: "Qué trabajamos hoy",
      paragraphs: unit.narrative.length ? unit.narrative : [program.introduccion[0] || course.short],
    },
  ];

  if (unit.outcomes.length) {
    slides.push({
      type: "bullets",
      kicker: "Al finalizar",
      title: "Resultados de aprendizaje",
      items: unit.outcomes,
    });
  }

  unit.session.forEach((block, i) => {
    const match = block.match(/^Bloque\s+(\d+)\s*\((\d+)\s*min\)\s*—\s*(.+)$/i);
    const title = match ? match[3] : `Bloque ${i + 1}`;
    const mins = match ? match[2] : "60";
    const rest = match ? block.slice(block.indexOf("—") + 1).trim() : block;
    // Detail after em-dash often includes the title again; use full block text as bullets split by ". "
    const detail = rest.replace(/^[^.]+\.\s*/, ""); // drop first sentence if it's the title repeat
    const items = detail
      .split(/(?<=\.)\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 12)
      .slice(0, 6);
    slides.push({
      type: "section",
      title: `Bloque ${match?.[1] || i + 1}`,
      subtitle: `${mins} min`,
    });
    slides.push({
      type: "bullets",
      kicker: `${mins} min`,
      title,
      items: items.length ? items : [block],
    });
  });

  if (unit.readings.length) {
    slides.push({
      type: "bullets",
      kicker: "Antes / después",
      title: "Lecturas de la unidad",
      items: unit.readings,
    });
  }

  slides.push({
    type: "title",
    kicker: "Cierre",
    title: "Preguntas y próximo paso",
    subtitle: "Laboratorio local · LM Studio / Ollama · sin datos sensibles",
  });

  return slides;
}
