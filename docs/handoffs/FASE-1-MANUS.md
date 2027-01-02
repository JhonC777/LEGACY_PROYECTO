# Informe de traspaso — Fase 1 · Turno Manus (desarrollo visual)

- **Agente y fecha:** Manus · 2027-01-01 (sesión iniciada 19:58 -05:00, tras recibir `Plan_Fase_1_Diseno_Web_LEGACY_ChatGPT_Manus_Dola.docx`)
- **Objetivo del turno:** ejecutar directamente en código la primera mejora visual de mayor impacto de la Fase 1, sin tocar textos aprobados, tipografía Ballet, Hero, Supabase ni producción.

## Punto de partida verificado (no asumido)

- No existía aún Turno 1 de Fase 1 de ChatGPT en el repo: HEAD = `0c8c777` (mi informe del plan anterior), rama `feat/legacy-home-hero-2027`, PR #39 OPEN/MERGEABLE, producción 200. Se continuó desde ese estado exacto.

## Auditoría visual realizada

Recorrido completo con Chromium headless + puppeteer-core sobre el dev server local (onboarding saltado solo en local vía `localStorage`): Home por scroll escalonado (7765px escritorio / 7909px móvil), `/instituciones` y `/admin/login`, en 1440×900 y 390×844.

**Hallazgo principal (bloqueante de presentación):** en escritorio, varios títulos se cortaban en el borde derecho de sus tarjetas/paneles:

- h3 de las 4 tarjetas de capacidades («UNA PRESENCIA QUE REPRESENTA.», «INFORMACIÓN CON ESTRUCTURA.»…): `scrollWidth > clientWidth` (p. ej. 198 > 112px) a 33,8px en columnas de texto de 112-200px; el `overflow:hidden` de la tarjeta recortaba la última palabra.
- Título del panel de empresa («Una idea digital, desarrollada con visión y responsabilidad.»): 402 > 228px.
- En móvil: h3 «Acompañamiento real» (152 > 133px).

**Causa raíz del panel de empresa (diagnóstico DOM):** `.home-company-orbit` (elemento decorativo, primer hijo del grid) estaba **en flujo** y ocupaba la primera columna (602px), empujando `.home-company-copy` a la segunda columna de 228px. Su regla original nunca lo declaró `position:absolute`. Por eso intentos previos de ensanchar columnas o reordenar con `order` no surtían efecto: el orbit seguía consumiendo la columna 1.

**Lo que está bien (no tocar):** Hero aprobado íntegro (textos, jerarquía, partículas, tarjeta Alpha Core → LEGACY); navegación y «Conocer instituciones» → `/instituciones`; página de instituciones coherente (hero, stats reales del archivo, categorías); login sobrio y legible; móvil del Home sin desborde horizontal; testimonios identificados como demostración.

## Mejora implementada (commit `f25ad99`)

Mensaje: `Phase 1: fix clipped Home headings on desktop and mobile`. Solo `src/styles/home.css` (+37/−1). Sin cambios de textos, tipografía, componentes ni dependencias.

1. **Panel de empresa:** `.home-company-orbit` fuera del flujo del grid (`position:absolute; inset:0 auto auto auto; z-index:0; pointer-events:none`) y columnas `minmax(0,1.45fr) minmax(200px,.55fr)` al final del archivo (ganan la cascada frente a las reglas `.home-v3` previas). La copia recupera su columna ancha (602px medidos) y la firma queda secundaria a la derecha.
2. **Título del panel de empresa:** `clamp(30px,3vw,42px)`, `max-width:22ch` (antes 56px/18ch en 228px).
3. **h3 de tarjetas de capacidades (≥761px):** de `clamp(25px,2.35vw,34px)` (33,8px reales) a `clamp(20px,1.45vw,24px)` (20,88px reales a 1440px), y columna visual del 37% al 30% para ensanchar el texto (180px medidos, `scrollWidth == clientWidth` en las 4).
4. **h3 de diferenciadores:** base `clamp(17px,1.35vw,20px)`; en móvil (≤760px) 14px para que «Acompañamiento» (152px a 16px) quepa en su columna de 133px sin partirse.
5. **Descartado explícitamente:** `overflow-wrap:break-word` — se probó y partía palabras («PRESENCIA», «DESARROLLADA»); se retiró. Ningún título se corta por la mitad: o cabe entera la palabra o no hay cambio.

## Pruebas ejecutadas y resultado real

- `npm run build` local tras el cambio: **OK** (`tsc -b` + Vite; aviso preexistente de chunk >500kB).
- Medición DOM post-cambio (escritorio y móvil): **BAD: []** — ningún `.home-capability-editorial h3`, `.home-section-title`, `.home-difference-item h3`, `.home-capability-content` ni `.home-company-panel` con `scrollWidth > clientWidth`.
- Revisión visual post-cambio: tarjetas de capacidades legibles en escritorio y móvil; panel de empresa con título completo en 4 líneas («UNA IDEA DIGITAL, / DESARROLLADA / CON VISIÓN Y / RESPONSABILIDAD.») y firma a la derecha sin recorte.
- CI del PR tras el push: `build` SUCCESS (24s), `Vercel` SUCCESS (Preview `2Un8UPFg5CJPoWY2Rqn2RDjhY9s8`), `Vercel Preview Comments` SUCCESS, `Supabase Preview` SKIPPED. PR #39 OPEN (mergeable en recálculo tras el push).
- Producción `https://legacy-proyecto.vercel.app/` = 200 antes y después. **Sin merge, sin despliegue a producción.**

## Qué no se pudo verificar

- El Preview de Vercel de forma interactiva: la verificación visual fue sobre el dev server local equivalente; el Preview desplegó correctamente pero no se navegó en él. Dola debería confirmarlo allí.
- Anchos intermedios (768-1280px): la corrección se midió en 1440 y 390; los `clamp` fluidos cubren el rango intermedio, pero no se capturó cada breakpoint.
- Contraste numérico y recorrido de teclado: no ejecutados en este turno (el foco visible global ya existía; la corrección de targets 44px fue del turno anterior).
- El orbit reposicionado conserva su decoración superior; su aspecto exacto en reposo debería confirmarlo Dola en el Preview (en las capturas locales el panel se ve correcto, con el arco decorativo visible tras la copia).

## Riesgos o decisiones pendientes

- **Rotación de eslóganes del Hero** («merece trascender.» / «inspira a su comunidad.» / «perdura en el tiempo.»): el texto aprobado es solo el primero. Sigue pendiente de decisión del director; no se modificó.
- **Reducción tipográfica de h3 de capacidades** (33,8px → ~21px a 1440px): necesaria para que las palabras quepan en la columna editorial sin partirse. Si el director prefiere títulos mayores, la alternativa es rediseñar la tarjeta (texto bajo el visual en escritorio), fuera del alcance mínimo de este turno.

## Backlog actualizado (impacto / esfuerzo / dependencias / riesgo)

1. **Confirmar en el Preview de Vercel** las secciones corregidas (capacidades, empresa, diferenciadores) en escritorio/móvil — impacto medio, esfuerzo bajo, sin dependencias, riesgo bajo. *(Siguiente tarea natural de ChatGPT.)*
2. **Revisión visual de anchos intermedios** (768/1024/1280px) del Home — impacto medio, esfuerzo bajo, riesgo bajo.
3. **Decisión del director sobre la rotación de eslóganes** — impacto medio (marca), esfuerzo bajo (decisión), riesgo bajo si se documenta.
4. **Pulido editorial siguiente:** ritmo vertical entre secciones del Home y consistencia de eyebrows — impacto medio, esfuerzo medio, requiere revisión visual comparativa.
5. **Auditoría de contraste y teclado** sobre el Preview — impacto medio, esfuerzo medio, riesgo bajo.
6. **Merge del PR #39 y despliegue:** requiere autorización explícita. No ejecutar sin ella.

## Instrucción explícita para el siguiente agente (ChatGPT)

> **Actualización de coordinación (2027-01-01, por instrucción del director Jhon Castro):** Dola queda fuera del flujo de trabajo. De ahora en adelante la coordinación es únicamente entre **ChatGPT y Manus**. Donde este informe u otros documentos del repo mencionen a Dola como siguiente agente, debe leerse «ChatGPT».

Continuar desde el estado real: rama `feat/legacy-home-hero-2027` en `f25ad99…` (HEAD actual en `ec171b7…` con este informe ya commiteado), PR #39 OPEN con Preview de Vercel desplegado. No repetir la corrección de recortes (verificada: BAD vacío en DOM y visualmente correcta) ni la de fallbacks/targets del turno anterior. Prioridad: (1) verificar en el Preview las secciones corregidas y los anchos intermedios; (2) ejecutar la siguiente mejora visual de mayor impacto dentro de los límites del plan (sin mergear, sin producción, sin Supabase, sin inventar contenido, sin tocar textos/tipografía aprobados); (3) dejar informe de traspaso con este formato.

TURNO COMPLETADO. SIGUE: ChatGPT
