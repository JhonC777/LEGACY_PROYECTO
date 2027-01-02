# Legibilidad 100 % del texto de partículas — Manus

**Fecha:** 2027-01-01 · **Rama:** `feat/legacy-home-hero-2027` · **Agente siguiente:** ChatGPT (Dola fuera del flujo)

## Resumen

El comentario completo ahora se lee al 100 % en móvil (390 px) y en escritorio (1440 px) durante la fase de lectura estable (~5 s). La causa del reporte original («la letra no se lee») era doble: (1) el muestreo tipográfico era demasiado grueso y disperso para trazos finos, y (2) la captura del usuario coincidió con la transición, donde las partículas aún vuelan hacia su letra. Con la corrección aplicada, al llegar a lectura la letra queda fija, continua y sin temblor.

## Cambios aplicados

### `src/components/entry/testimonialTextParticles.ts`

1. **Puntos finos y densos:** radios `[1.12, 1.28, 1.42]` (antes `[1.3, 1.7, 2.0]`) con paso de muestreo fino (`coarse 1.9` / escritorio `1.8`, ajuste mínimo `1.3`). El paso es menor que el diámetro del punto, así los trazos quedan continuos sin fundir letras ni cerrar los contraformas (a, e, o).
2. **Sin jitter en el muestreo:** cada punto queda sobre su píxel real de letra (antes se desplazaba ±35 % del paso), trazo fiel a la tipografía.
3. **Objetivo fijo en lectura:** en fase `hold`, `gx/gy` son el objetivo exacto sin oscilación sinusoidal; la letra no tiembla.
4. **Centelleo casi imperceptible:** niveles `[0.92, 0.97, 1]` y alfas por clase `[0.85, 1, 1]`; nunca apaga la letra.
5. **Densidad alta:** `N = 3200` en táctil / `3400` en escritorio; las partículas de apoyo orbitan a ±0,8 px de una letra real.
6. **Optimización de lectura (hold):** como en `hold` la letra ya no se mueve, se reutiliza el último fotograma dibujado en vez de limpiar y repintar 3200 puntos por cuadro. El bucle real `step+render` en hold baja de ~7,7 ms a **1,47 ms** con CPU estrangulada 4× (8,8 % del presupuesto de 16,7 ms), sin cambiar ni un píxel de la letra. Reunión y morph sí redibujan cada cuadro.

### `src/components/entry/HomeTestimonials.tsx`

- Tipografía de muestreo serif sólida en negrita (`Georgia, "Times New Roman", Times, serif`, peso 700), en lugar de la familia decorativa: trazos anchos y regulares que las partículas reproducen con fidelidad en cualquier pantalla. `maxPx` 30 (móvil) / 34 (escritorio), `minPx` 20.

### `src/styles/home.css`

- Escenario móvil: alto 270 px (antes 215 px) para que el bloque de texto respire sin recortes.

## Verificación (antes de declarar éxito)

- `npm run build` verde (TypeScript sin errores).
- Capturas visuales en fase de lectura estable (`/tmp/check_hold.py`, descarte de intro con «Omitir» y ratón fuera de la tarjeta): móvil 390×844 y escritorio 1440×900 muestran el comentario completo legible letra por letra en ambos testimonios verificados (Julián C. en móvil, María R. en escritorio).
- El ciclo avanza 01 → 02 → 03 cada ~5 s; `prefers-reduced-motion` sin canvas con blockquote visible; sin errores en consola.
- Costo por cuadro re-medido tras subir la densidad: motor aislado ~7,7 ms (4×) en reunión/morph y **1,47 ms en lectura** gracias a la reutilización de fotograma; dentro del presupuesto de 60 FPS. El techo de ~35 FPS de la página Home completa bajo throttle 4× ya estaba diagnosticado como trabajo base de la Home (no del motor), ver `RENDIMIENTO-PARTICULAS-MOVIL-MANUS.md`.

## Límites respetados

- Sin merge a `main`, sin despliegue a producción, sin tocar Supabase.
- Textos de demostración intactos y marcados como tales; paleta negro/dorado/marfil y wordmark Ballet sin cambios.
- El texto sigue accesible: blockquote `sr-only` para lectores de pantalla y fallback estático con `prefers-reduced-motion`.

## Siguiente paso sugerido (ChatGPT)

Revisar en el preview de Vercel de la PR #39 en un móvil real Android de gama baja: confirmar que la fase de lectura se percibe estable y que la transición reunión → lectura no se siente lenta. Si el director autoriza, recién entonces mergear.
