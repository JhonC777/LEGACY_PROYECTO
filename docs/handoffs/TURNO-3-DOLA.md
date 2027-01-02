# Informe de traspaso — Turno 3 (Dola)

Integrado en `feat/legacy-home-hero-2027` el 2027-01-01.

## Cambios incorporados
- Retícula editorial de capacidades 2 × 2 en escritorio y corrección de alineación en móvil.
- Contraste del wordmark LEGACY en el CTA dorado.
- Correcciones de desbordes del titular y panel de Alpha Core Solutions.
- Roles ARIA válidos para sello, estrellas de demostración y agrupamientos etiquetados.
- Metadatos por defecto, Open Graph y Twitter alineados con «LEGACY — Solución digital para instituciones educativas».

## Archivos modificados
`src/styles/home.css`, `src/components/entry/HomeExpansion.tsx`, `src/components/entry/HomePurpose.tsx`, `src/components/entry/HomeTestimonials.tsx`, `src/components/home/HomeHero.tsx`, `index.html`, `src/lib/usePageMeta.ts`.

## Verificación reportada por Dola
Dola reportó `npm ci && npm run build` correcto, axe-core en 1440 px de 2 violaciones serias a 0, contraste del CTA de 1.45:1 a 4.63:1 y revisión visual local en 390, 768, 1024 y 1440 px. La preview de Vercel estaba protegida por SSO; esos resultados no equivalen a revisar el despliegue.

## Pendiente
- Conflicto móvil entre «Guía» y el CTA del Hero.
- Duplicación de Alpha Core Solutions en el panel de empresa.
- Decisión sobre rotación del eslogan.
- Limpieza de CSS sin uso.
- Build y revisión visual del head integrado.

No se ha fusionado el PR ni desplegado a producción.
