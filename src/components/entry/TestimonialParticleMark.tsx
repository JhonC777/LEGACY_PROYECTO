import { useEffect, useRef } from 'react'
import { ParticleField } from '@/components/home/particles/field'
import { getShape, shapeTargets, SHAPE_MODES, type ShapeName } from '@/components/home/particles/shapes'

const MARKS: ShapeName[] = ['escudo', 'libro', 'bombilla']

/** Small companion to the Home hero: the same particle engine, curated for the testimonial banner. */
export function TestimonialParticleMark({ index }: { index: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    let dead = false
    let raf = 0
    let last = 0
    let nextIndex = ((index % MARKS.length) + MARKS.length) % MARKS.length
    let field: ParticleField | null = null
    let forming = false
    let resizeObserver: ResizeObserver | null = null

    const setup = async () => {
      try {
        field = new ParticleField(canvas, {
          coarse,
          seed: 2027 + nextIndex,
          autopilot: false,
          celebrate: !reduced,
          nearGlow: true,
        })
        const size = () => {
          if (!field || dead) return
          const rect = canvas.getBoundingClientRect()
          if (rect.width < 2 || rect.height < 2) return
          field.coarse = coarse
          field.resize(rect.width, rect.height, Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5))
        }
        size()
        resizeObserver = new ResizeObserver(size)
        resizeObserver.observe(canvas)

        const form = async (n: number) => {
          if (!field || dead || forming) return
          forming = true
          const name = MARKS[n % MARKS.length]
          const shape = await getShape(name)
          if (!field || dead) { forming = false; return }
          const box = { x: 8, y: 8, w: Math.max(1, field.W - 16), h: Math.max(1, field.H - 16) }
          const targets = shapeTargets(shape, box, coarse ? 460 : 760, 71 + n * 19, 1.18)
          if (reduced) {
            field.placeStatic(targets)
            field.render(true)
            forming = false
            return
          }
          field.formShape(targets, {
            mode: SHAPE_MODES[name],
            gather: 1.55,
            hold: 2.05,
            dissolve: 1.15,
            maxDelay: 0.85,
            everywhere: true,
          })
          forming = false
        }

        await form(nextIndex)
        if (reduced) return
        const loop = (now: number) => {
          if (dead || !field) return
          raf = requestAnimationFrame(loop)
          const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
          last = now
          field.step(dt)
          field.render(false)
          if (field.shapePhase() === 'drift' && !forming) {
            nextIndex = (nextIndex + 1) % MARKS.length
            void form(nextIndex)
          }
        }
        raf = requestAnimationFrame(loop)
      } catch {
        // The banner remains readable if Canvas or particle initialization is unavailable.
      }
    }

    void setup()
    return () => {
      dead = true
      if (raf) cancelAnimationFrame(raf)
      resizeObserver?.disconnect()
    }
  }, [index])

  return <canvas ref={canvasRef} className="home-testimonial-particle-mark" aria-hidden="true" />
}
