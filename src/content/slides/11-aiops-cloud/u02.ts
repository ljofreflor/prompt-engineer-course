import type { Slide } from "../../../lib/slides";

/** Clase Reveal — Curso 11 Unidad 2. */
export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 11 · Unidad 2",
    title: "Empaquetado y automatización",
    subtitle: "4 hrs · Contenedores y CI — UAI",
  },
  {
    type: "bullets",
    kicker: "Tesis",
    title: "Si no está automatizado, no está listo",
    items: [
      "La imagen, o un entorno fijado, es el artefacto que se despliega: lleva runtime, código y configuración no secreta.",
      "La integración continua falla el merge si los tests, el health o la versión no cumplen el contrato.",
      "Las claves viven fuera del repositorio. Lo que cambia entre ambientes es configuración, no un parche a mano.",
      "Un modelo local puede responder el smoke. No hace falta un proveedor cloud para saber si el servicio arranca.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Resultados de aprendizaje",
    items: [
      "Empaquetar un servicio de inferencia reproducible.",
      "Definir pipeline CI mínimo (build, test, smoke).",
      "Separar secretos de configuración.",
    ],
  },
  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Contenedores",
  },
  {
    type: "bullets",
    kicker: "Definiciones",
    title: "El artefacto es lo que se puede promover y revertir",
    items: [
      "Artefacto de despliegue — imagen o entorno fijado (runtime, código y configuración) con etiqueta, que se promueve y se puede volver atrás.",
      "CI — integración continua: el merge falla si los tests, el health o el contrato no pasan.",
      "Smoke — prueba mínima, después del build, de que el servicio responde (por ejemplo /health).",
      "Secret store — lugar fuera del repositorio para las claves. La configuración que no es secreta sí se versiona.",
    ],
  },
  {
    type: "bullets",
    kicker: "Teoría",
    title: "Un build verde no dice que el servicio responda",
    items: [
      "Kreuzberger et al. (2023) ponen la automatización de integración y entrega como principio P1 de MLOps: sin ese gate, el sistema no está operado.",
      "Beyer et al. (2016) tratan el release como un artefacto que se promueve y se revierte, no como un servidor que alguien configura a mano.",
      "El smoke de health es la prueba que falta: compiló, y además /health responde.",
    ],
  },
  {
    type: "bullets",
    kicker: "Imagen",
    title: "La imagen lleva runtime y código; las claves se quedan afuera",
    items: [
      "El runtime y las dependencias van fijados en la imagen, para que otro equipo obtenga el mismo proceso.",
      "Entran el código y la configuración que no es secreta.",
      "El proceso no corre como root, y el healthcheck forma parte de la imagen.",
      "La etiqueta junta el git sha con una versión semántica: es lo que se promueve y lo que se revierte.",
    ],
  },
  {
    type: "viz",
    kicker: "Artefacto",
    title: "Qué va en la imagen — y qué no",
    viz: "container-artifact",
    caption: "Secretos fuera; etiquetas git sha + semver para rollback.",
  },
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — CI",
  },
  {
    type: "viz",
    kicker: "Gates",
    title: "El pipeline mínimo es el que puede fallar el merge",
    viz: "ci-pipeline",
    caption: "Sin smoke de health, el build verde no garantiza servicio usable.",
  },
  {
    type: "bullets",
    kicker: "Checks",
    title: "El merge falla si el servicio no cumple el contrato",
    items: [
      "El lint y los tests del wrapper frenan el merge cuando el código no cumple lo que el pipeline exige.",
      "El smoke contra /health falla si el modelo no es alcanzable, aunque la imagen haya compilado.",
      "Una regresión del contrato compatible con la API de chat falla aunque el proceso siga en pie.",
      "Secretos y pesos grandes no entran al repositorio: el pipeline también vigila eso.",
    ],
  },
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Config",
  },
  {
    type: "bullets",
    kicker: "Ambientes",
    title: "El ambiente cambia la URL y las claves, no la imagen",
    items: [
      "OPENAI_BASE_URL apunta al backend de ese ambiente. La imagen puede ser la misma.",
      "Las claves viven solo en el secret store. El archivo versionado dice el nombre de la variable, no el valor.",
      "Un modelo distinto puede entrar por configuración, sin reconstruir la imagen, si el contrato de la API se mantiene.",
      "El rollback es volver a la etiqueta anterior. Se escribe antes del incidente, no durante el incidente.",
    ],
  },

  {
    type: "viz",
    kicker: "Promoción",
    title: "Build verde ≠ servicio listo",
    viz: "canary-deploy",
    caption: "Tras CI: promoción/rollback por métrica, no por chat.",
  },
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Taller",
  },
  {
    type: "prose",
    kicker: "Lab",
    title: "El smoke exige status ok y latencia bajo el umbral",
    paragraphs: [
      "El mismo health wrapper de la unidad anterior corre en un job de CI o en un script local. Pasa si el estado es ok y la latencia queda bajo el umbral que el equipo escribió.",
      "Lab: labs/11/u01/health_wrapper.py",
      "El caso de práctica es un asistente interno del sector público. Los logs no llevan datos personales: el smoke prueba el servicio, no el contenido de una consulta real.",
    ],
  },
  {
    type: "image",
    kicker: "Backend local",
    title: "El smoke puede correr contra un modelo local",
    src: "labs/screenshots/lmstudio-server-status.png",
    alt: "Servidor LM Studio",
    caption: "Smoke sin proveedor cloud · localhost:1234",
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Dos lecturas: el principio y el release",
    items: [
      "Kreuzberger et al. (2023) — kreuzberger2023mlops. De ahí sale P1: sin automatización de integración y entrega no hay MLOps.",
      "Beyer et al. (2016), SRE — beyer2016sre, capítulos de release. El artefacto se promueve y se revierte. Texto abierto en sre.google.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Listo significa imagen etiquetada y smoke verde",
    subtitle: "Siguiente: servicio de inferencia y despliegue (Unidad 3)",
  },
];
