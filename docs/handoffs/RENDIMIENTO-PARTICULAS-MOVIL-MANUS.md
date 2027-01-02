# Rendimiento del motor de partículas en móvil gama baja — Manus

**Fecha:** 2027-01-01 · **Rama:** `feat/legacy-home-hero-2027` · **Commit:** `eaab62f`

## Resumen

El motor de testimonios ya no es el cuello de botella en gama baja. Aislado, cuesta **~3,9 ms por cuadro** (step + render) con la CPU estrangulada 4× — menos del 25 % del presupuesto de 16,7 ms para 60 FPS. La página real de la Home, en cambio, rinde ~35 FPS bajo el mismo estrangulamiento **con cualquier canvas oculto**, así que ese límite viene del trabajo base de la Home (no del motor de testimonios) y no debe atribuirse a este efecto.

## Mediciones (Chromium headless, CPU throttle 4× ≈ gama baja)

| Escenario | step | render | total | Lectura |
|---|---|---|---|---|
| Móvil 288×215 DPR2, N=1500 (antes) | 0,55 ms | 4,06 ms | 4,68 ms | Correcto, mejorable |
| Móvil 288×215 DPR2, N=1500 (ahora) | 0,55 ms | 3,22 ms | 3,87 ms | −17 % |
| Móvil DPR1.5 (cap nuevo en táctil) | 0,55 ms | 3,43 ms | 4,12 ms | Área de píxeles −44 % |
| Escritorio 806×260 DPR1, N=2800 (ahora) | 0,25 ms | 1,37 ms | 1,66 ms | Holgado |
| Página real Home, móvil DSF2, 4× | — | — | ~35 FPS | Mismo FPS ocultando cualquier canvas: límite de la Home, no del motor |

## Cambios aplicados (`eaab62f`)

1. **Centelleo cacheado por cuadro** en `testimonialTextParticles.ts`: antes se calculaba un `Math.sin` por partícula por cuadro en `render()` (1500–2800 senos/cuadro); ahora los niveles se precomputan una vez por cuadro (24 veces/seg) en un `Uint8Array` reutilizado, sin asignaciones por cuadro.
2. **Tope de DPR 1.5 en táctil** en `HomeTestimonials.tsx`: reduce el área de píxeles del canvas (costo fijo de `clearRect`/`fill`) sin pérdida visible de nitidez en las partículas.

El bucle sigue siendo de un solo pase con lotes por clase × nivel, sin `shadowBlur` ni filtros, con arreglos tipados reutilizados — la misma disciplina del campo del hero.

## Hallazgo para el siguiente turno (fuera de testimonios)

La Home completa rinde ~35 FPS con CPU 4× aunque se oculten todos los canvas (hero, intro y testimonios). El costo está en el resto de la página (animaciones CSS, capas, scroll). Si el director quiere 60 FPS en gama baja en la Home entera, el trabajo es sobre esa base, no sobre este motor. No se tocó por estar fuera del alcance de esta tarea.

## Verificación

- `npm run build` verde.
- Remedición tras optimizar: motor aislado 3,87 ms/cuadro (4×); página real sin cambios atribuibles al motor.
- Sin merge a `main` ni despliegue a producción.
