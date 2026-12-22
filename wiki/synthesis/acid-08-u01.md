---
type: synthesis
course: 08
sources:
  - tmp/acid-test-08-u01-sesion1.md
  - src/content/slides/08-genai-llms/u01.ts
  - labs/hours/guiones/08-genai-llms-u01.md
  - wiki/synthesis/teach-08-u01.md
  - wiki/sources/programa-08.md
updated: 2026-12-22
---

# Revisión del 16 de diciembre de 2026 · Antecedente de la clase 1

Las cifras de esta revisión corresponden a etapas distintas. Para preparar la clase de hoy, consulta la [secuencia y la matriz de los cinco resultados](teach-08-u01.md).

## Qué versión corresponde a cada cifra

| Fecha de 2026 | Láminas | Evidencia |
|---|---:|---|
| 14 de diciembre | 49 | La [versión anterior](https://github.com/ljofreflor/prompt-engineer-course/blob/c164b9194641e437645182d02d5fea1b5afff218/src/content/slides/08-genai-llms/u01.ts) separaba el diagnóstico de la respuesta en las láminas 14 y 15. El diálogo de ensayo guardado en `tmp/acid-test-08-u01-sesion1.md` también se refiere a 49. |
| 16 de diciembre | ≈94 | La [nota original](https://github.com/ljofreflor/prompt-engineer-course/blob/e1d1bd46bb12584072e6782553787cc09ebb0aa8/wiki/synthesis/acid-08-u01.md#L15-L32) menciona «~94 slides en `u01.ts` tras P0». Es la cifra de una etapa intermedia. |
| 16 de diciembre | ≈50 | La [bitácora](https://github.com/ljofreflor/prompt-engineer-course/blob/e1d1bd46bb12584072e6782553787cc09ebb0aa8/wiki/log.md#L21-L25) registra después una reescritura que abre con la orden de compra y abrevia el mapa del curso. |
| 21 de diciembre | 48 | En [e1d1bd4](https://github.com/ljofreflor/prompt-engineer-course/blob/e1d1bd46bb12584072e6782553787cc09ebb0aa8/src/content/slides/08-genai-llms/u01.ts) coinciden el código, el [paquete publicado por GitHub Pages](https://github.com/ljofreflor/prompt-engineer-course/actions/runs/50780814357), el contador y la impresión. Abre «El contrato y la orden no coinciden» y cierra «La línea base es la traza». |
| 21 de diciembre | 57 | La [revisión 667533f](https://github.com/ljofreflor/prompt-engineer-course/blob/667533f2622e29fa0e7affdf489e9d42c507152f/src/content/slides/08-genai-llms/u01.ts) parte con Márkov, retoma la orden en la lámina 6 y presenta *Attention Is All You Need* en la 17. |
| 21 de diciembre | 90 | La [edición ampliada](https://github.com/ljofreflor/prompt-engineer-course/blob/66e41e4176d090d7130a1f1303f72771e73c1a67/src/content/slides/08-genai-llms/u01.ts) reúne el contraste de las láminas 8 y 9, la secuencia histórica de la 1 a la 30, el laboratorio y la transferencia. Se publicó en cuatro entregas de 69, 76, 84 y 90 láminas. El [despliegue de las 90](https://github.com/ljofreflor/prompt-engineer-course/actions/runs/50874934281) permite identificar esta reconstrucción por separado. |
| 22 de diciembre | 99 | La [edición d0befb1](https://github.com/ljofreflor/prompt-engineer-course/commit/d0befb1) añade el mapa inicial, la lectura de tablas, la invarianza y el aprendizaje de vectores. El Transformer se recorre en 35 y 36. |

El paquete de e1d1bd4 contiene, además, 94 archivos HTML entre **todas** las páginas del sitio, de los cuales 25 son presentaciones. La cifra que aparece en la nota del 16 se refiere expresamente a las láminas de `u01.ts`.

Hasta 667533f se reconstruyeron las 149 revisiones distintas asociadas a 150 ejecuciones del flujo de Pages. De estas, 138 finalizaron con éxito y 12 se cancelaron. El máximo observado en la ruta de 08/U1 fue 57. Entre las publicaciones del 14 y el 21 de diciembre no aparece otra revisión. Sigue sin localizarse el archivo de unas 94 láminas. La mención en la bitácora permite acotar la búsqueda al historial local del editor del día 16.

## Qué recuperar de e1d1bd4 para el ensayo

La numeración de esta sección corresponde a la versión de 48 láminas. Para dirigir la edición de 90, usa el [guion de 20 tramos](../../labs/hours/guiones/08-genai-llms-u01.md).

En e1d1bd4, 40 de las 48 láminas presentan juntos el chequeo y su respuesta. La orden hace visible la diferencia entre una cifra plausible y un gasto autorizado. Para discutirla en sala, registrar primero la predicción y la línea que justifica el pago. Mostrar la resolución después del intercambio en parejas.

- **Lámina 13.** Si la orden cabe en el prefijo, el modelo puede consultarla completa. El acceso por sí solo no garantiza que elija la cifra autorizada.
- **Láminas 17–20.** Separar la máscara causal de la generación que añade una pieza por vez. Una primera cifra «2» descarta «180000» en esa misma posición y admite muchas continuaciones. Pide otra distinta de «225000».
- **Lámina 30.** Al trasladar la evidencia de posición puede haber un empate. Exigir una predicción y conservar el resultado aunque la contradiga.

## Apuntes históricos del 16 de diciembre

Los rótulos P0, P1 y P2 que siguen describen el trabajo de aquel día. El guion, las duraciones y las actividades vigentes están en [la guía docente](../../labs/hours/guiones/08-genai-llms-u01.md).

## P0 aplicado (2026-12-16)

- Acto 0 **antes** de la portada técnica de u01.
- Copia duplicada de Acto 0 al final **eliminada**.
- Guion: sección **0. Administrativo 15–20 min** + anti-teleprompter.

## P1 aplicado (2026-12-16)

- Tesis con historia (quién paga mal) antes de mecanismos; portada suavizada («Cada token nuevo solo ve lo ya escrito»).
- Eval → u03/u05/u06; sintético + *por qué*; puente Roberto u04/u05.
- Rótulos retitulados; viz + metáfora **antes** de def causal; isoFLOP ≠ TCO (u05) en bloque 4.

## Story rewrite (2026-12-16)

- `u01.ts` reescrito ~50 láminas: **cold open OC** → Acto 0 corto → bloques TED (setup→tensión→punch→callback→1 diagnóstico→lab).
- Eliminado catálogo Definición/Implicancia/Arquitectura en serie. Section heroes = tesis narrativa, no «Bloque N».

## Elenco (de la simulación)

Camila (sin contexto) · Fernanda (apuntes/eval) · Diego (escéptico) · Sofía (metáfora) · Andrés (ML) · Roberto (manager) · Elena (compliance) · Mateo · Javier (tips) · Patricio (par) · Dra. Alicia Vargas (programa↔clase).

## Qué aprendimos (diseño)

| Voz | Aprendizaje | ¿Sigue vigente? |
|-----|-------------|-----------------|
| Camila | Mundo/historia antes que jerga; sin eso la portada es inventario | **Mitigado (P0)** — Acto 0 primero; portada u01 después |
| Camila/Sofía | Definición densa sin metáfora/viz falla prelectura | **Mitigado (P1)** — viz + metáfora antes de def causal |
| Roberto | Notas + puente CLP → u04/u05 o reaparece en labs | **Mitigado (P1)** — lámina puente en Acto 0 |
| Fernanda | Talleres ↔ Eval 1/2/3 (u03/u05/u06) | **Mitigado (P1)** — mapeo en eval |
| Diego | Sintético **+ por qué**; tensión → lab medible | **Mitigado (P1)** — por qué en Historia; lab sigue en guion |
| Andrés | isoFLOP ≠ TCO de inferencia | **Mitigado (P1)** — título/ítems bloque 4 |
| Elena | Contrato JSON + PII | **Parcial** — 21.719 + contrato presentes |
| Javier | Diagnósticos matan temp0/prompt mágico | **OK** — patrón presente; mantener |
| Patricio | Si reformula en voz alta, la lámina no se sostiene sola | Señal de edición, no de más oral |
| Alicia | Programa ↔ cita ↔ formativa | Contenido u01 OK; Bommasani en malla opcional |

## Delta vs acid original (49 slides)

| Hallazgo acid | Estado en `u01.ts` hoy |
|---------------|-------------------------|
| Acto 0 ausente | **Resuelto en contenido** (28/92/4, eval, proyecto, OC, dual-stack, 21.719) |
| Historia OC tarde | Mejor: OC pronto post-admin |
| Tres defs en una lámina | Mejor: token / AR / causal separadas (~L196–225) |
| Sin «sintético» | Parcial: palabra + Ley; falta motivación anti-teatro |
| Orden admin primero | **Hecho (P0)** — Acto 0 abre el array |
| Guion sin admin | **Hecho (P0)** — §0 Administrativo |
| Densidad 49 vs ~100 | Tras P0 se anotaron unas 94 láminas. El riesgo era leer la presentación en voz alta. |
| Acto 0 duplicado | **Hecho (P0)** — eliminado |

## Backlog presentación (priorizado)

### P0 — hecho

1. ~~Reordenar Acto 0 antes de title jerga~~
2. ~~Borrar Acto 0 duplicado~~
3. ~~Guion §0 Administrativo + anti-teleprompter~~

### P1 — hecho

4–10. ~~Portada, tesis, rótulos, viz/metáfora causal, sintético+por qué, puente Roberto, Eval→unidades~~ (+ isoFLOP≠TCO adelantado).

### P2

11. Recortar prosa oral / fusionar relleno; alinear a [teach-08-u01](teach-08-u01.md).
12. Cita Bommasani en delimitación de malla (opcional).
13. Verificar id viz `uai08-isoflop` vs registry `VizId` (compliance).

## Ver también

- [teach-08-u01.md](teach-08-u01.md) — plantilla mecánica
- [authoring-08.md](../pedagogy/authoring-08.md)
- [entities/08-u01.md](../entities/08-u01.md)
