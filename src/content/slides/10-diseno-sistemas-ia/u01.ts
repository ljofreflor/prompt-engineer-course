import type { Slide } from "../../../lib/slides";

/** Clase Reveal — Curso 10 Unidad 1. */
export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 10 · Unidad 1",
    title: "De la decisión al sistema",
    subtitle: "4 hrs · Especificación y requisitos — UAI",
  },
  {
    type: "bullets",
    kicker: "Tesis",
    title: "Empezamos por la decisión, no por el modelo",
    items: [
      "Todo sistema de IA mejora, o debería mejorar, una decisión que ya existe.",
      "Sin línea base medible — el desempeño del proceso actual — no hay criterio de éxito.",
      "Latencia, costo y tolerancia al error son diseño. No se dejan para después de elegir el modelo.",
      "A veces la respuesta correcta es no usar aprendizaje automático.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Resultados de aprendizaje",
    items: [
      "Identificar la decisión y su línea base.",
      "Distinguir predicción, decisión y acción.",
      "Establecer presupuestos no funcionales cuantitativos.",
      "Argumentar cuándo el problema no justifica aprendizaje automático.",
      "Redactar una especificación evaluable por un tercero.",
    ],
  },
  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Decisión y línea base",
  },
  {
    type: "bullets",
    kicker: "Definiciones",
    title: "La ficha distingue anticipar de causar",
    items: [
      "Decisión — elección que un actor toma bajo incertidumbre y que tiene un resultado medible.",
      "Línea base — desempeño del proceso actual (humano, reglas o azar) contra el que se compara el sistema.",
      "Política de predicción — cuando anticipar basta, como llevar paraguas si el pronóstico dice lluvia. El modelo no causa el resultado.",
      "Política causal — cuando la acción pretende cambiar el mundo. Hace falta inferencia causal, no solo un score.",
    ],
  },
  {
    type: "bullets",
    kicker: "Teoría",
    title: "Predecir la lluvia no es hacer que llueva",
    items: [
      "Kleinberg et al. (2015): hay políticas donde basta la predicción (el paraguas) y otras que exigirían causalidad (una danza para que llueva).",
      "Huyen (2022), capítulos 1–2: se parte de la decisión y de la línea base. El modelo llega después, si es que llega.",
      "Si no hay una acción ni un resultado que se pueda medir, la predicción no crea valor.",
    ],
  },
  {
    type: "viz",
    kicker: "Concepto",
    title: "¿Paraguas o danza de la lluvia?",
    viz: "prediction-policy",
    caption: "Kleinberg et al. (2015): predicción útil ≠ intervención causal.",
  },
  {
    type: "bullets",
    kicker: "Ficha",
    title: "La ficha empieza por quién decide y cuánto cuesta equivocarse",
    items: [
      "Qué decisión se toma y quién la toma.",
      "Cómo se decide hoy y cada cuánto ocurre.",
      "Cuánto cuesta un falso positivo y un falso negativo, con unidad. Si el número no existe, se escribe el plan para medirlo.",
      "Qué alternativas hay sin un modelo: una regla, otro orden de trabajo, o no cambiar el proceso.",
    ],
  },
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — Predicción → acción",
  },
  {
    type: "viz",
    kicker: "Cadena",
    title: "El valor aparece en la acción, no en el score",
    viz: "decision-chain",
    caption: "Sin acción (y sin resultado medible) la predicción no crea valor.",
  },
  {
    type: "bullets",
    kicker: "Implicancias",
    title: "La ventana de la decisión acota la arquitectura",
    items: [
      "Una predicción correcta sin acción no crea valor.",
      "La ventana temporal de la decisión acota la arquitectura.",
      "Capacidad de ejecución de la organización = restricción.",
      "Definir éxito antes de construir.",
    ],
  },
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Requisitos no funcionales",
  },
  {
    type: "bullets",
    kicker: "Presupuestos",
    title: "Variables que admiten o matan arquitecturas",
    items: [
      "La latencia de extremo a extremo, partida en tramos, admite o descarta responder en línea.",
      "El costo por decisión se compara con el valor de acertar. Si el costo gana, el sistema no se justifica.",
      "La disponibilidad dice qué degradación es aceptable cuando una parte no responde.",
      "Volumen, concurrencia, trazabilidad y retención fijan cuánto se procesa y qué se guarda, por cuánto tiempo.",
    ],
  },
  {
    type: "equation",
    kicker: "Presupuestos",
    title: "El costo del error es una suma ponderada",
    latex: String.raw`C = c_{FP}\, FP + c_{FN}\, FN`,
    explanation: "FP y FN son conteos de la política. Los pesos los declara la ficha como supuesto, con unidad. Sin pesos no hay comparación entre llamar de más y dejar una deuda sin contacto.",
  },
  {
    type: "viz",
    kicker: "NFR",
    title: "Latencia también es diseño",
    viz: "latency-ttft-tpot",
    caption: "El presupuesto de latencia acota batch vs online vs streaming.",
  },
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Taller de especificación",
  },
  {
    type: "bullets",
    kicker: "Taller",
    title: "La ficha la puede evaluar alguien que no estuvo en la sala",
    items: [
      "Lab: plantilla en labs/10/u01/ficha_especificacion.md. Ejemplo resuelto: labs/10/u01/ficha_ejemplo.md. Guion: labs/hours/guiones/10-diseno-sistemas-ia-u01.md.",
      "El caso es una decisión de cobranza o un trámite, con línea base y presupuestos. No es extracción de campos.",
      "La crítica cruzada marca una afirmación que un tercero no podría verificar en la ficha.",
      "El entregable es la sección 1 del design doc, versionada. Este curso especifica. El curso 11 despliega.",
    ],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Tres lecturas: predicción, decisión y el paso a producción",
    items: [
      "Kleinberg et al. (2015) — kleinberg2015prediction. Predicción útil no es intervención causal. Copia de autor en acceso abierto.",
      "Huyen (2022), capítulos 1–2 — huyen2022designing. Se parte de la decisión y de la línea base. El libro no es de acceso abierto.",
      "Paleyes et al. (2022) — paleyes2022challenges. Qué se rompe cuando el prototipo intenta llegar a producción. Complementaria.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Sin línea base medible, la especificación se detiene",
    subtitle: "Siguiente: patrones de arquitectura (Unidad 2)",
  },
];
