# Guion 09/u03 · Razonamiento, ensamblado y verificación

Lab: `labs/09/u03/run_verify.py` · `make lab-09-u03`. Corrida: `labs/09/runs/u03-verify-report.json`. Guía de práctica: `references/referents/INDEX.md` (Anthropic prompt tutorial / CS329Z optimization). Lecturas de unidad: Wei et al. (2022), Wang et al. (2023).

## Bloque 1 — Razonamiento explícito (60 min)

Fuente: Wei et al. (2022) — cuándo CoT aporta; compromiso de tokens y latencia.

- Exposición 20 min — CoT no es «pensar mejor» en abstracto: es pedir pasos intermedios cuando el modelo y la tarea lo aprovechan. Costo: más tokens de salida.
- Ejemplo 15 min — Misma consigna aritmética corta con y sin «razona paso a paso». Comparar acierto y longitud. Si el modelo chico no gana, CoT no es gratis.
- Trabajo 20 min — Cada pareja elige una tarea (conteo, orden de pasos o extracción con regla). Predice si CoT ayuda y por qué. Corre una vez con LM Studio.
- Cierre 5 min — Anotar: ¿la mejora justifica el costo de tokens?

## Bloque 2 — Ensamblado y descomposición (60 min)

Fuente: Wang et al. (2023) self-consistency; descomposición en subtareas.

- Exposición 20 min — Self-consistency muestrea varias cadenas y agrega. Descomponer parte la tarea; no multiplica magia si cada subpaso está mal especificado.
- Ejemplo 15 min — Tres muestras a temperatura >0 sobre el mismo ítem del lab. ¿Cuántas coinciden en FINAL=?
- Trabajo 20 min — Diseñar dos subtareas encadenadas para un caso sintético (no datos reales). Definir qué pasa si la subtarea 1 falla.
- Cierre 5 min — Ensamblado sin criterio de agregación es teatro de prompts.

## Bloque 3 — Fidelidad del razonamiento (60 min)

Fuente: límites de tomar la cadena como registro fiel (unidad + práctica Anthropic: cambiar solo el formato).

- Exposición 20 min — La cadena generada no es el proceso interno. No usarla sola como fundamento mostrado al usuario o al auditor.
- Ejemplo 15 min — Una cadena «bonita» que termina en FINAL incorrecto. El script de verificación la rechaza aunque el texto se lea coherente.
- Trabajo 20 min — Redactar una regla de producto: cuándo se muestra la cadena al usuario y cuándo solo el veredicto + evidencia externa.
- Cierre 5 min — Explicación auditable ≠ CoT pegado en la UI.

## Bloque 4 — Verificación (60 min)

Fuente: lab `run_verify.py`; segundo paso y checks programáticos.

- Exposición 20 min — Autocrítica del mismo modelo es débil. Verificación = segundo paso o programa que valida FINAL=<n> con eval (u otro oráculo).
- Ejemplo 15 min — Correr `make lab-09-u03`. Leer el JSON: casos OK vs fallidos. Separar error de formato de error de valor.
- Trabajo 20 min — Añadir o proponer un caso adversario (cadena correcta en tono, FINAL falso). Registrar si el verificador lo atrapa.
- Cierre 5 min — Entregable: reporte JSON + una frase: qué no alcanza con «la cadena se ve bien».
