# Informe de traspaso — Turno 2 (Manus)

- **Agente y fecha:** Manus · 2027-01-01 (continuación de la sesión iniciada 2027-01-01 19:46 -05:00)
- **Objetivo del turno:** auditar el estado real de LEGACY (rama, PR #39, despliegue), verificar que las clases Liquid Glass correspondan a componentes montados en el Home, completar build y revisión visual escritorio/móvil, y corregir inconsistencias de accesibilidad dentro del alcance permitido. Producción intacta.

## Hallazgos importantes

1. **Estado real verificado en GitHub (no asumido):** PR #39 abierto y *mergeable*, título «Hero 2027: nueva presentación institucional de LEGACY», `headRefOid` inicial `28be16b7be4c86cd1ac6c08aea9f4a34303ea223` (coincide con el brief). Checks iniciales: build SUCCESS, Vercel SUCCESS, Vercel Preview Comments SUCCESS, Supabase Preview SKIPPED.
2. **Textos aprobados del Hero presentes en código:** título, descripción y CTAs «Conocer LEGACY» / «Soy una institución» en `src/components/home/HomeHero.tsx`; eslogan aprobado como primera entrada de `SLOGAN_ENDINGS` (`heroController.ts:32`: «merece trascender.», seguida de variantes rotativas «inspira a su comunidad.» y «perdura en el tiempo.»). El eslogan completo aprobado se ve en el footer del Home (`HomeEntry.tsx`).
3. **Liquid Glass sí está montado en el Home:** las clases `.home-v3 …` de `src/styles/home.css` (líneas ~2404-2993) aplican el material a componentes realmente renderizados por `HomeEntry` → `HomeHero`, `HomePurpose`, `HomeExpansion`, `HomeTestimonials` y `HomeHeader`. La clase utilitaria `.liquid-card` de `glass.css` no tiene uso en TSX (0 ocurrencias); el material del Home se aplica vía selectores `.home-v3`, no vía esa clase. No es un defecto: es deuda documental menor (ver backlog).
4. **Tipografía de marca intacta:** Ballet vía `--font-wordmark` / `withLegacyName` / `LegacyWordmark`; sin cambios en este turno.
5. **Vacío real de accesibilidad corregido:** `src/styles/glass.css` (sistema compartido) no tenía fallback `prefers-reduced-transparency` ni `@supports not (backdrop-filter)`, a diferencia de `buttons-glass.css` y `home.css`. Además varias reglas solo declaraban `backdrop-filter` sin el prefijo `-webkit-`.
6. **Targets táctiles bajo 44px en el Home:** controles anterior/siguiente de testimonios a 40×40px y puntos de progreso de 24×3px (`home.css:2251-2259`).
7. **Navegación y coherencia de producto OK:** «Conocer instituciones» → `/instituciones` (ruta definida en `App.tsx:69`); el Home presenta LEGACY como producto y el respaldo de Alpha Core Solutions; ninguna institución específica como protagonista. Foco global `:focus-visible` dorado en `index.css`; `button.nav-liquid` del header del Home con foco visible explícito.
8. **Sin script de lint:** `package.json` solo define `dev`, `build` (`tsc -b && vite build`) y `preview`. La verificación equivalente es `tsc -b` dentro del build.
9. **Testimonios de demostración correctamente identificados:** «OPINIÓN · DEMOSTRACIÓN DE DISEÑO» y perfiles de demostración; nota visible «Los testimonios reales se incorporarán con autorización de sus autores.» Sin cambios.

## Cambios realizados (commit `cfdd077a2ea8df81f1781a6ff9dc3af61b8b9a1e`)

Mensaje: `Improve Liquid Glass accessibility fallbacks and touch targets` (pusheado a `feat/legacy-home-hero-2027`, actualizado el PR #39).

- `src/styles/glass.css` (+57/−2 aprox.):
  - Pares `-webkit-backdrop-filter` junto a cada `backdrop-filter` en `.glass-surface`, `.glass-header`, `.liquid-card`, `.liquid-icon`, `.glass-select`/`.glass-input.liquid-field`, `.chip-liquid` y `.resource-dock`.
  - Nuevo bloque `@media (prefers-reduced-transparency: reduce), (forced-colors: active)`: superficies sólidas opacas (`#11131a`, header `#0a0b0f`) y `backdrop-filter: none` para todo el sistema compartido.
  - Nuevo bloque `@supports not ((backdrop-filter…) or (-webkit-backdrop-filter…))`: mismo fallback sólido cuando no hay soporte de desenfoque.
- `src/styles/home.css`:
  - `.home-testimonial-actions button`: 40px → 44×44px (`min-width/min-height` incluidos).
  - `.home-testimonial-progress button`: área táctil 44×44px transparente; la barra visual (24px, 48px en activo) se conserva con `::before`, sin cambio visual.

Ningún cambio de textos, tipografía, arquitectura ni dependencias. Sin tocar Supabase ni producción.

## Rama y commit resultante

- Rama: `feat/legacy-home-hero-2027` · PR #39 (base `main`, **sin mergear**, sin autorización de producción).
- Nuevo HEAD: `cfdd077a2ea8df81f1781a6ff9dc3af61b8b9a1e` (anterior: `28be16b…`).

## Pruebas ejecutadas y resultado real

- `npm ci` + `npm run build` locales **antes** del cambio: OK (`tsc -b` + Vite, con el aviso habitual de chunk >500kB en `index`).
- `npm run build` local **después** del cambio: OK.
- CI del PR tras el push: `build` SUCCESS (19s), `Vercel` SUCCESS (nuevo Preview Deployment `Hhp2PdMAvVuHTMLy9zche68vRCco`), `Vercel Preview Comments` SUCCESS, `Supabase Preview` SKIPPED. PR en estado OPEN y MERGEABLE.
- Revisión visual local (Vite en `127.0.0.1:5173`, Chromium headless + puppeteer-core, onboarding saltado solo en local vía `localStorage`):
  - Escritorio 1440×1000: Hero con textos aprobados, partículas y tarjeta de relación Alpha Core → LEGACY correctos. Captura con scroll de 1600px tomada a mitad de la animación de entrada de las tarjetas de capacidades (reveal por IntersectionObserver); diagnóstico DOM posterior confirmó que no hay desborde horizontal: documento, body y stage miden 1440px, grid 182→1258px, tarjetas dentro del viewport.
  - Móvil 390×844: Hero y secciones legibles, sin desborde; header con menú hamburguesa.
  - Las capturas de «scroll» no sirven como evidencia final de las tarjetas en reposo: recomiendo a Dola repetir la revisión visual sobre el **Preview de Vercel** del PR con scroll real.
- Producción `https://legacy-proyecto.vercel.app/` verificada en 200 antes y después; **no se desplegó nada a producción**.

## Qué no se pudo verificar

- El Preview de Vercel de forma interactiva (scroll/hover reales): la verificación visual se hizo sobre el dev server local equivalente; el Preview desplegó correctamente pero no se navegó en él.
- Contraste numérico (ratio WCAG) de textos sobre superficies glass en movimiento: no se ejecutó herramienta de contraste; la revisión fue visual.
- Lectores de pantalla y navegación por teclado completa del Home: no ejecutadas en este turno (el foco visible está definido en CSS, pero no se recorrió con teclado).
- Comportamiento real de `prefers-reduced-transparency` / `forced-colors` en un navegador del usuario: el fallback es CSS puro y compila, pero no se probó con la preferencia activada en un SO.

## Riesgos o decisiones pendientes

- **Decisión de producto pendiente (no bloqueante):** las variantes rotativas del eslogan («inspira a su comunidad.», «perdura en el tiempo.») — el brief aprueba «El legado de una institución merece trascender.» Dola/ChatGPT deberían confirmar si la rotación se mantiene como diseño aprobado o si debe fijarse el texto aprobado. No se modificó en este turno.
- `.liquid-card` definida y sin uso: mantenerla (sistema compartido, bajo coste) o retirarla en una limpieza futura; no urgente.
- Chunk principal >500kB: aviso preexistente, fuera del alcance de este turno.

## Backlog actualizado (impacto / esfuerzo / dependencias / riesgo)

1. **Revisión visual del Preview de Vercel del PR #39** (escritorio + móvil, scroll real, tarjetas en reposo y testimonios con controles a 44px) — impacto medio, esfuerzo bajo, sin dependencias, riesgo bajo. *(Siguiente tarea natural de Dola.)*
2. **Confirmar con el director la rotación de eslóganes** frente al texto aprobado — impacto medio (coherencia de marca), esfuerzo bajo (decisión), riesgo bajo si se documenta.
3. **Auditoría de contraste y teclado** sobre el Preview (ratios sobre glass, recorrido Tab completo, `forced-colors` en Windows) — impacto medio, esfuerzo medio, riesgo bajo.
4. **Limpieza de deuda CSS menor:** decidir destino de `.liquid-card` sin uso y homogeneizar prefijos `-webkit-` en el resto de hojas si Dola lo estima — impacto bajo, esfuerzo bajo, riesgo bajo.
5. **Code-splitting del chunk principal** (>500kB) — impacto medio en carga, esfuerzo medio/alto, requiere pruebas; diferir hasta tener baseline de rendimiento.
6. **Merge del PR #39 y despliegue a producción:** requiere autorización explícita del director. No ejecutar sin ella.

## Instrucción explícita para el siguiente agente (Dola — Turno 3)

Continuar desde el estado real: rama `feat/legacy-home-hero-2027` en `cfdd077…`, PR #39 OPEN/MERGEABLE con Preview de Vercel desplegado. No repetir la auditoría de fallbacks de `glass.css` ni de targets de testimonios (ya corregidos y verificados en CI). Prioridad de este turno: (1) revisión visual sobre el Preview de Vercel con scroll real en escritorio y móvil, incluidas las tarjetas de capacidades en reposo y los controles de testimonios a 44px; (2) detectar problemas y proponer mejoras dentro de los límites del plan (sin mergear, sin desplegar a producción, sin tocar Supabase, sin inventar testimonios ni métricas); (3) dejar informe de traspaso con el mismo formato.

TURNO COMPLETADO. SIGUE: Dola
