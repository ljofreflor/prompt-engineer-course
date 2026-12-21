---
type: source
course: 08
sources: [vaswani2017attention, references/papers/vaswani2017attention/, https://arxiv.org/abs/1706.03762]
updated: 2026-12-16
---

# Fuente — Vaswani et al. (2017) Attention Is All You Need

Raw: `references/papers/vaswani2017attention/` · bib `vaswani2017attention` · [arXiv:1706.03762](https://arxiv.org/abs/1706.03762).

## Claim útil para clase (1 frase)

El Transformer reemplaza recurrencia/convolución por **atención** (scaled dot-product + multi-head); el decoder es **autorregresivo** y la self-attention del decoder se **enmascara** para no ver el futuro.

## Takeaways para 08/u01

| Idea | Qué enseñar | Qué no meter en la lámina |
|------|-------------|---------------------------|
| Self-attention | Dependencias globales sin paso a paso RNN | Derivación completa de BLEU WMT |
| Scaled dot-product | Softmax de \(QK^\top/\sqrt{d_k}\) sobre \(V\) | Ablations de \(d_k\) |
| Multi-head | Varias proyecciones en paralelo | Contar cabezas del paper |
| Máscara causal (decoder) | Posición \(i\) solo ve \(< i\) | Encoder-decoder MT completo |
| Costo | Atención densa ~cuadrática en longitud | Optimizaciones hardware |

## Definición lista para presentación (copiar ≤2 líneas)

- **Atención** — combina valores ponderados por compatibilidad query–key.
- **Atención causal** — en el decoder, cada posición atiende solo a sí y al pasado.

## Puente OC / lab

Atribuir “el modelo inventó el monto” a generación token a token (autorregresión), no a “la API”.

## Enlaces wiki

- Concepts: [atencion-causal](../concepts/atencion-causal.md), [autorregresion](../concepts/autorregresion.md)
- Enseñar: [teach-08-u01](../synthesis/teach-08-u01.md) bloque 1
