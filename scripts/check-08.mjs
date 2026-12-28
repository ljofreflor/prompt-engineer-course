// Ejecutar con make test-08-slides. Esta lista protege las escenas originales
// aunque se añadan láminas, se cambien títulos o se mueva una actividad.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";

const required = [
  ["uai08-pairs", "uai08-conteo", "uai08-window", "uai08-casa", "uai08-prefix", "uai08-state", "uai08-aprender", "uai08-align", "uai08-translate", "uai08-arquitectura", "uai08-query", "uai08-mask", "uai08-pares-costo", "uai08-bpe", "uai08-position", "uai08-nucleus", "uai08-draw", "uai08-loss", "uai08-revision"],
  ["uai08-next-token-loss", "posttrain-pipeline", "sft-align", "uai08-attribution"],
  ["adapt-routes", "uai08-adaptation-decision", "lora-adapters", "uai08-lora-experiment"],
  ["openness-axes", "make-buy", "uai08-model-screening", "uai08-cost-crossing", "cost-crossover", "portability-edge"],
  ["uai08-stream-timeline", "latency-ttft-tpot", "cost-crossover", "uai08-inference-cost", "inference-regimes", "quant-ladder", "uai08-kv-pages", "context-stack", "lost-middle"],
  ["eval-levels", "uai08-helm", "eval-domain", "regression-suite", "uai08-eval-split", "uai08-judge-order", "judge-bias", "uai08-eval-invariance"],
  ["multimodal-surface", "uai08-diffusion", "risk-layers", "claim-evidence", "uai08-defense"],
];
const images = [
  "images/08/u01/00-markov-oneguin.png",
  "images/08/u01/01-ventana-trigrama.png",
  "images/08/u01/07-cajas-casa.png",
  "images/08/u01/02-maleta-recurrencia.png",
  "images/08/u01/08-vecinos-palabras.png",
  "images/08/u01/codificador-cho.svg",
  "images/08/u01/03-hilos-atencion.png",
  "images/08/u01/04-fichas-tokenizacion.png",
  "images/08/u01/05-pista-en-el-centro.png",
  "images/08/u01/06-ruleta-muestreo.png"
];

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const context = { window: {}, document: { readyState: "complete" } };
runInNewContext(read("public/scripts/reveal-viz.js"), context);
const { registry } = context.window.UaiRevealViz;
const lesson = read("public/scripts/08-u01.js");
const totals = { A: 0, B: 0, C: 0 };
let count = 0, visualCount = 0;

for (const [index, expected] of required.entries()) {
  const unit = "u0" + (index + 1);
  const { slides } = await import(new URL("src/content/slides/08-genai-llms/" + unit + ".ts", root));
  count += slides.length;
  const visuals = slides.filter(s => s.type === "viz").map(s => s.viz);
  visualCount += visuals.length;
  for (const id of expected) assert(visuals.includes(id), unit + " perdió " + id);
  for (const id of visuals) assert.equal(typeof registry[id], "function", unit + " sin registro para " + id);
  if (index === 0) {
    // El hilo es un grafo sin ciclos: cada lámina depende de anteriores y conduce al final.
    const lugar = new Map(slides.map((s, i) => [s.hito, i]));
    assert.equal(lugar.size, slides.length, "Hay claves repetidas en u01");
    const enRuta = s => !/^(Prelectura|Consulta|Lecturas)/.test(s.kicker ?? "");
    const fin = lugar.get("transferencia");
    const llega = new Set([fin]);
    for (let i = slides.length - 1; i >= 0; i--) {
      const { hito, necesita } = slides[i];
      assert(i === 0 || necesita.length, hito + " no viene de ninguna lámina");
      for (const n of necesita) assert(lugar.has(n) && lugar.get(n) < i, hito + " necesita " + n + ", que no está antes");
      if (llega.has(i)) for (const n of necesita) llega.add(lugar.get(n));
      if (i && enRuta(slides[i])) assert(necesita.some(n => enRuta(slides[lugar.get(n)])), hito + " queda suelta en la ruta de sala");
    }
    const sueltas = slides.filter((_, i) => i < fin && !llega.has(i)).map(s => s.hito);
    assert.deepEqual(sueltas, [], "Láminas que no conducen al final");
    for (const id of expected) assert(lesson.includes('"' + id + '":'), "Falta el control de " + id);
    const refs = slides.map(s => s.src ?? s.illustration?.src).filter(Boolean);
    for (const src of images) {
      assert(refs.includes(src), "Falta la lámina de " + src);
      assert(existsSync(new URL("public/" + src, root)), "Falta el archivo " + src);
    }
    continue;
  }

  const keys = [];
  for (const [i, q] of slides.entries()) {
    if (q.kicker !== "Diagnóstico") continue;
    const location = unit + " lámina " + (i + 1);
    const answer = slides[i + 1];
    assert.equal(answer?.kicker, "Respuesta", location);
    assert.deepEqual(q.paragraphs[0].match(/[ABC]\)/g), ["A)", "B)", "C)"], location);
    assert(q.paragraphs[1]?.trim().length > 15, "Falta justificar la elección en " + location);
    const key = /^La opción ([ABC])\b/.exec(answer.title)?.[1];
    assert(key && answer.paragraphs.length, "Falta la clave razonada en " + location);
    keys.push(key);
    totals[key]++;
  }
  assert.equal(keys.length, 8, unit);
  assert.equal(slides.filter(s => s.kicker === "Respuesta").length, keys.length, unit);
  for (const k of Object.keys(totals)) {
    const n = keys.filter(x => x === k).length;
    assert(n >= 2 && n <= 3, unit + " tiene " + n + " respuestas " + k);
  }
}
assert.deepEqual(totals, { A: 16, B: 16, C: 16 });
console.log({ unidades: required.length, laminas: count, visualizaciones: visualCount, claves: totals });
