---
type: pedagogy
course: cross
sources: [AGENTS.md Brand / Reveal lessons learned]
updated: 2026-12-16
---

# Pedagogía — Reveal / chrome de clase (UAI)

Lecciones operativas. Detalle largo no va en AGENTS; aquí se compila.

## UI

- Alumno/profesor ven **Clase** / **Abrir clase**. Reveal es detalle de implementación.
- Tokens: negro `#15171a`, primary `#00AFD8`, soft `#f3f5f7`, gray `#616365`.
- Fuentes: UAI Corporativo 300/800; body Roboto.
- No tech-dark, purple glow, rails, confetti. Diseño sigue a la función.

## Lecciones que rompen proyección

- Cargar Reveal con `<script is:inline>`; `initialize` tras `load`.
- `.reveal { font-size }` + `h1`/`h2`/`h3` explícitos; variables solas no bastan.
- Chrome **fixed** fuera de `.slides section` (absolute bottom queda a media lámina).
- Title/section: `display: flex !important` para centrar (Reveal pone `display:block`).
- Title: left-aligned (label → cyan rule → Corporativo 300 → subtitle).
- Content `h2` measure ~32ch; section heroes ~16ch.
- `Lab:` prosa → `.uai-lab`; comandos → `type: "terminal"`.
- Path nunca como `title`/h2.
- Cache-bust CSS/JS clase con `?v=<sha1-8>`.
- D3/GSAP respetan `prefers-reduced-motion`.

## Motion

Deck transition: `fade`. Motion **dentro** del viz (D3 dibuja, GSAP coreografía). Ver `AGENTS.md` Motion stack.
