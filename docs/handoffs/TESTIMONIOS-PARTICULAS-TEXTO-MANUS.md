# Testimonios con partículas tipográficas — Traspaso Manus → ChatGPT

**Fecha:** 2027-01-01 · **Rama:** `feat/legacy-home-hero-2027` · **PR:** #39 (sin mergear, sin despliegue a producción)

## Qué se hizo

Reconstrucción completa del efecto de testimonios de la Home según la instrucción del director: **las partículas forman el texto completo del comentario** (sin escudos, libros, bombillas ni símbolos de ningún tipo, y sin icono + texto).

- Nuevo motor `src/components/entry/testimonialTextParticles.ts` (Canvas 2D, sin dependencias): dibuja el comentario real en un lienzo oculto, muestrea su alfa (borde = clase 2 en marfil, cuerpo = clase 1 en oro suave, apoyo = clase 0 en oro) y hace volar cada partícula con muelle de amortiguamiento crítico — la misma técnica del campo del hero (`src/components/home/particles/field.ts`).
- Ciclo exacto pedido: reunión → **lectura legible ~5 s** → dispersión orgánica y reorganización en el siguiente comentario, sin cortes. Emparejamiento por ángulo alrededor del centro para que cada partícula llegue desde su lado.
- Adaptación responsive: el tamaño de fuente se reduce hasta que el bloque quebrado cabe en el escenario (escritorio y móvil sin recortes). En móvil, menos partículas (pointer coarse) para cuidar el rendimiento.
- Accesibilidad: el canvas es decorativo (`aria-hidden`); el texto real permanece en un `blockquote` solo para lectores de pantalla. Con `prefers-reduced-motion`, se muestra el texto estático visible y no se crea el canvas. Los comentarios siguen identificados como demostración.
- Controles conservados (anterior/siguiente y puntos): al navegar, las partículas se reorganizan en el comentario elegido. Hover/foco pausa el ciclo.

## Integración con la rama remota

Mientras se trabajaba, la rama avanzó en remoto con 31 commits (incluido un enfoque anterior de *símbolo de partículas + texto*, `TestimonialParticleMark`, que el director rechazó expresamente). Se integró todo ese trabajo de Home **sin revertirlo** y se retiró solo la pieza del símbolo:

- `src/components/entry/HomeExpansion.tsx`: se eliminó el carrusel duplicado con símbolo y se conecta el componente real `HomeTestimonials`.
- `src/components/entry/TestimonialParticleMark.tsx`: eliminado.
- Commits: `8d1e32e` (efecto tipográfico), `2217cd2` (merge remoto), `73a60ac` (integración final).

## Verificación (visual, con Chromium headless)

- Escritorio 1440 y móvil 390: el texto se forma letra por letra, permanece legible y el contador avanza cada ~5 s (01 → 02 → 03). Sin errores de consola.
- `prefers-reduced-motion`: sin canvas, texto visible estático. Correcto.
- `npm run build` (tsc + vite): verde.

## Pendiente / notas para el siguiente turno

- SIGUE: ChatGPT — verificar en el Preview de Vercel el efecto en dispositivos reales y ajustar densidad/tamaño si alguna frase larga queda justa en pantallas pequeñas.
- No se hizo merge a `main` ni despliegue a producción (prohibido sin autorización del director).
- Los testimonios siguen siendo de demostración; no inventar testimonios reales.
