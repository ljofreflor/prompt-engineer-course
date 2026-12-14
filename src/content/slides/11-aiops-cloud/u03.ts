import type { Slide } from "../../../lib/slides";

/** Clase Reveal — Curso 11 Unidad 3. */
export const slides: Slide[] = [
  {
    type: "title",
    kicker: "Curso 11 · Unidad 3",
    title: "Inferencia y despliegue",
    subtitle: "4 hrs · Serving · canary · orquestación — UAI",
  },
  {
    type: "bullets",
    kicker: "Tesis",
    title: "Implementar lo que el curso 10 especificó",
    items: [
      "El patrón de servicio (batch, online, streaming o edge) sale de los requisitos no funcionales: latencia, costo y volumen.",
      "Promover o revertir una versión es una regla automática sobre una métrica, no una decisión tomada en el chat del incidente.",
      "Cold start es la espera de una instancia que no estaba despierta. Si el presupuesto de latencia no la admite, el diseño la mitiga.",
      "La contingencia local usa el mismo contrato: un modelo en la máquina, una imagen y un smoke en el pipeline.",
    ],
  },
  {
    type: "bullets",
    kicker: "Al finalizar",
    title: "Resultados de aprendizaje",
    items: [
      "Seleccionar patrón de servicio (batch/online/stream/edge).",
      "Configurar autoscaling y mitigar cold start.",
      "Implementar despliegue progresivo con criterios de rollback.",
    ],
  },
  {
    type: "section",
    title: "Bloque 1",
    subtitle: "60 min — Patrones",
  },
  {
    type: "bullets",
    kicker: "Definiciones",
    title: "El patrón se elige antes de la plataforma",
    items: [
      "Patrón de servicio — batch, online, streaming o edge, elegido desde los requisitos no funcionales (latencia, costo, volumen).",
      "Cold start — latencia extra al despertar una instancia que no estaba en marcha. Incumple el presupuesto si no se mitiga.",
      "Despliegue progresivo — sombra, canaria o azul-verde: la versión nueva entra con una regla de promoción y de vuelta atrás.",
      "Orquestación — coordinación de pasos y de fallos parciales. No reemplaza el presupuesto de latencia ni de costo.",
    ],
  },
  {
    type: "bullets",
    kicker: "Teoría",
    title: "Latencia, costo y volumen eligen cómo se sirve",
    items: [
      "Huyen (2022), capítulos 7 y 9: el patrón de servicio se deriva de esos tres presupuestos, no de la herramienta que el equipo ya tiene.",
      "Kreuzberger et al. (2023) ubican serving y deployment en el mapa de MLOps: son componentes con contrato, no un paso informal al final.",
      "La promoción y la reversión son automáticas. Decidirlas por chat, bajo presión, es no tener un despliegue.",
    ],
  },
  {
    type: "bullets",
    kicker: "Serving",
    title: "El tamaño se juzga contra la latencia de una solicitud",
    items: [
      "Batch espera un lote. Online responde una solicitud. Streaming mantiene la conexión. Edge corre junto al dato.",
      "Más instancias y el autoscaling suben la capacidad. Agrupar solicitudes baja el costo y puede subir la espera de una sola.",
      "Si el presupuesto no admite cold start, algo tiene que quedarse despierto o no se usa escala a cero.",
      "Un acelerador se justifica cuando CPU no cumple el presupuesto de latencia o de costo al volumen declarado.",
    ],
  },
  {
    type: "viz",
    kicker: "Patrones",
    title: "El patrón de servicio sale del presupuesto",
    viz: "inference-regimes",
    caption: "Misma lógica que en diseño (curso 10): presupuesto primero, plataforma después.",
  },
  {
    type: "section",
    title: "Bloque 2",
    subtitle: "60 min — Despliegue",
  },
  {
    type: "viz",
    kicker: "Estrategias",
    title: "Canaria con rollback automático",
    viz: "canary-deploy",
    caption: "Promoción y reversión por métrica — no por chat bajo presión.",
  },
  {
    type: "bullets",
    kicker: "Criterios",
    title: "Sombra observa, canaria arriesga una fracción, azul-verde corta",
    items: [
      "Sombra: la versión nueva recibe una copia del tráfico y no le responde al usuario. Sirve para comparar sin cambiar el resultado.",
      "Canaria: una fracción del tráfico real usa la versión nueva. Se promueve solo si la métrica escrita se mantiene.",
      "Azul-verde: hay dos entornos completos. Cambiar es mover el corte de tráfico; volver atrás es devolver ese corte.",
      "La regla de promoción y la de reversión se escriben antes. No se improvisan en el incidente.",
    ],
  },
  {
    type: "section",
    title: "Bloque 3",
    subtitle: "60 min — Orquestación",
  },
  {
    type: "bullets",
    kicker: "Pipelines",
    title: "Un paso que ya ocurrió no se arregla reintentando",
    items: [
      "Una canalización de varios pasos declara qué pasa si uno falla a mitad de camino.",
      "Reintentar sirve cuando el paso se puede repetir sin duplicar el efecto. Compensar es deshacer un paso que ya ocurrió.",
      "Orquestar contenedores es coordinar esos pasos y sus fallos. El diálogo con la plataforma se queda en ese concepto.",
      "Administrar un clúster no es el objetivo. El presupuesto de latencia y de costo sigue mandando.",
    ],
  },

  {
    type: "viz",
    kicker: "Latencia",
    title: "El tiempo hasta el primer token también es un presupuesto",
    viz: "latency-ttft-tpot",
    caption: "Cold start alarga el tiempo hasta el primer token. Si el presupuesto no lo admite, la instancia no puede arrancar de cero.",
  },
  {
    type: "section",
    title: "Bloque 4",
    subtitle: "60 min — Lab",
  },
  {
    type: "bullets",
    kicker: "Stack 11",
    title: "La contingencia local usa el mismo contrato que la nube",
    items: [
      "AWS, Azure o GCP entran como práctica, con un crédito fijo. El diseño no depende de cuál de los tres esté disponible.",
      "Lo que se imagena es el health wrapper de labs/11/u01/health_wrapper.py.",
      "GitHub Actions corre el mismo smoke. Si el proveedor no responde, el fallback local tiene que pasar esa misma prueba.",
      "Caso de práctica: una API de scoring interna (banca o retail). Canaria al 10% y reversión si la latencia p95 pasa el presupuesto. Sin datos personales.",
    ],
  },
  {
    type: "image",
    kicker: "Lab",
    title: "El backend local se mide con el mismo health",
    src: "labs/screenshots/lmstudio-server-status.png",
    alt: "LM Studio server status",
    caption: "Lab: labs/11/u01/health_wrapper.py · misma API OpenAI-compatible que la nube",
  },
  {
    type: "bullets",
    kicker: "Entregable",
    title: "El entregable es un smoke verde y una vuelta atrás escrita",
    items: [
      "El health queda en verde en local, con make smoke o con el wrapper de labs/11/u01/health_wrapper.py.",
      "Queda anotada la etiqueta de la imagen y qué se hace si el proveedor cloud no responde.",
      "La evidencia es un JSON en labs/11/runs/ o una captura en /herramientas. Sin eso, el despliegue no está mostrado.",
    ],
  },
  {
    type: "bullets",
    kicker: "Lecturas",
    title: "Tres lecturas: servicio, mapa MLOps y orquestación",
    items: [
      "Huyen (2022), capítulos 7 y 9 — huyen2022designing. El patrón de servicio sale de latencia, costo y volumen.",
      "Kreuzberger et al. (2023) — kreuzberger2023mlops. Serving y deployment son componentes del mapa, no un cierre informal.",
      "Burns et al. — burns2022kubernetes. Solo los conceptos de orquestación. No es un manual de administración del clúster.",
    ],
  },
  {
    type: "title",
    kicker: "Cierre",
    title: "Desplegado significa regla de promoción y de vuelta atrás",
    subtitle: "Siguiente: observabilidad y deriva (Unidad 4)",
  },
];
