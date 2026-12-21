---
type: concept
course: 08
sources: [jurafskymartin2026slp, programa-08 u01 bloque 2]
updated: 2026-12-16
---

# Concepto — Token (subpalabra)

**Definición (clase):** unidad atómica que el modelo ve; no es carácter ni palabra completa. Un tokenizer (p. ej. BPE) parte el texto en subpalabras según frecuencias del corpus de entrenamiento.

## Mecanismo / consecuencias

- Español y dominios especializados suelen **fragmentarse más** que el inglés → más tokens por documento → más costo y menos ventana efectiva.
- Conteos, RUT, montos y código sufren si el tokenizer parte dígitos o símbolos de forma opaca.
- El costo de inferencia se cotiza en tokens de entrada y de salida, no en palabras humanas.

## En el curso

- 08/u01 bloque 2; hilo OC: comparar tokenización de «monto aprobado» vs montos numéricos.
- Deck: 1–2 líneas + lab de conteo; profundidad aquí y en papers.

## Sources

- [jurafskymartin2026slp](../sources/jurafskymartin2026slp.md) · [teach-08-u01](../synthesis/teach-08-u01.md)

## Ver también

- [autorregresion.md](autorregresion.md) · [lost-middle.md](lost-middle.md) · [entities/08-u01.md](../entities/08-u01.md)
