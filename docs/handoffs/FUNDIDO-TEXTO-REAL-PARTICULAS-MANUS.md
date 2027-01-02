# Fundido de partículas a texto real — Manus

**Fecha:** 2027-01-01 · **Rama:** `feat/legacy-home-hero-2027` · **Agente siguiente:** ChatGPT (Dola fuera del flujo)

## Resumen

Por instrucción del director («las partículas solo sean el diseño; al final se ve letra normal»), el efecto cambió de contrato visual: las partículas ahora son **solo el efecto de llegada** que forma la letra, y al completarse la formación se funden revelando el **texto real, normal y nítido** encima. La lectura larga (~5 s) ya no se ve como puntos, sino como texto corriente en minúsculas.

## Flujo por comentario

1. **Reunión/morph:** las partículas vuelan y dibujan el comentario (efecto de llegada, sin texto real visible).
2. **Entrada a hold:** el motor dispara `onHoldStart`; el componente revela el blockquote real (`.home-testimonial-realquote.is-visible`) y el canvas se desvanece debajo (`.home-testimonial-canvas.is-revealed`, opacidad 0, transición 0,9 s).
3. **Lectura (~5 s):** se ve letra normal en Cormorant Garamond (`--font-display`), minúsculas, centrada.
4. **Fin de ciclo / navegación manual:** `onHoldEnd` (o el cambio de `active`) oculta el texto real antes de que las partículas se dispersen y formen el siguiente comentario.

## Cambios

- `src/components/entry/testimonialTextParticles.ts`: nuevos callbacks públicos `onHoldStart` / `onHoldEnd`, invocados al entrar/salir de la fase `hold`. Sin cambios de física ni de muestreo.
- `src/components/entry/HomeTestimonials.tsx`: estado `revealed`; el escenario ahora contiene el canvas decorativo (`aria-hidden`) y el blockquote real superpuesto. El texto real es el único blockquote (ya no hay `sr-only` duplicado): queda invisible con `visibility: hidden` fuera de hold y visible en hold, accesible para lectores de pantalla durante la lectura. Se eliminó la constante `SR_ONLY` sin uso.
- `src/styles/home.css`: fundido 0,9 s canvas↔texto. Regla con especificidad `.home-v3 .home-testimonial-card blockquote.home-testimonial-realquote` para ganarle a los overrides v3 del tema (que aplicaban Cinzel/mayúsculas vía `--font-brand`); se fija `font: 500 … var(--font-display)`, `text-transform: none`, `font-variant: normal`.

## Verificación

- `npm run build` verde (TypeScript sin errores).
- Estilo computado en móvil 390 y escritorio 1440: `fontFamily: "Cormorant Garamond", "Times New Roman", serif`, `textTransform: none`, `opacity: 1` en hold.
- Capturas visuales: (a) partículas formando la letra en transición (móvil), (b) texto real normal revelado en móvil y escritorio. Sin errores de consola.
- `prefers-reduced-motion` sin cambios: fallback estático con blockquote visible.

## Límites respetados

Sin merge a `main`, sin producción, sin Supabase. Textos de demostración intactos. La optimización de hold (reutilización de fotograma) y el rendimiento medido en `LEGIBILIDAD-100-PARTICULAS-MANUS.md` se conservan.

## Siguiente paso sugerido (ChatGPT)

Confirmar en el preview de Vercel de la PR #39, en un móvil real, que el fundido partículas → texto se percibe suave y sin salto de posición entre la letra de puntos y el texto real.
