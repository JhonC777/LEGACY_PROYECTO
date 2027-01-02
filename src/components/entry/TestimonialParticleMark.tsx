import { useEffect, useRef } from 'react'
import { ParticleField, type Targets } from '@/components/home/particles/field'

type Props = { text: string }

/**
 * The testimonial is the particle shape itself. Text is rasterized offscreen,
 * sampled into particle targets, then formed and dissolved by LEGACY's field.
 */
function makeTextTargets(text: string, width: number, height: number, coarse: boolean): Targets {
  const scale = Math.min(2, window.devicePixelRatio || 1)
  const w = Math.max(1, Math.round(width * scale))
  const h = Math.max(1, Math.round(height * scale))
  const source = document.createElement('canvas')
  source.width = w
  source.height = h
  const ctx = source.getContext('2d', { willReadFrequently: true })
  if (!ctx) return { pts: new Float32Array(0), count: 0, box: { x: 0, y: 0, w: width, h: height } }

  const padding = Math.max(12, Math.round(w * 0.025))
  const maxWidth = w - padding * 2
  let fontSize = Math.min(coarse ? 25 : 34, Math.max(17, Math.round(w * (coarse ? 0.073 : 0.045))))
  const words = text.trim().split(/\\s+/)
  let lines: string[] = []

  const wrap = () => {
    ctx.font = `600 ${fontSize}px Georgia, 'Times New Roman', serif`
    lines = []
    let line = ''
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word
      if (line && ctx.measureText(candidate).width > maxWidth) {
        lines.push(line)
        line = word
      } else line = candidate
    }
    if (line) lines.push(line)
  }

  wrap()
  while (lines.length * fontSize * 1.42 > h - padding * 2 && fontSize > 14) {
    fontSize -= 1
    wrap()
  }

  const lineHeight = fontSize * 1.42
  const totalHeight = lines.length * lineHeight
  const startY = (h - totalHeight) / 2 + fontSize * 0.88
  ctx.clearRect(0, 0, w, h)
  ctx.font = `600 ${fontSize}px Georgia, 'Times New Roman', serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#fff'
  lines.forEach((line, i) => ctx.fillText(line, w / 2, startY + i * lineHeight, maxWidth))

  const pixels = ctx.getImageData(0, 0, w, h).data
  const step = coarse ? 4 : 3
  const points: number[] = []
  for (let y = padding; y < h - padding; y += step) {
    for (let x = padding; x < w - padding; x += step) {
      const alpha = pixels[(y * w + x) * 4 + 3]
      if (alpha > 105) {
        points.push(x / scale, y / scale, alpha > 210 ? 2 : 1)
      }
    }
  }
  return {
    pts: new Float32Array(points),
    count: points.length / 3,
    box: { x: 0, y: 0, w: width, h: height },
  }
}

export function TestimonialParticleMark({ text }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    let dead = false
    let raf = 0
    let last = 0
    let field: ParticleField | null = null
    let resizeObserver: ResizeObserver | null = null
    let formed = false

    const setup = () => {
      try {
        field = new ParticleField(canvas, {
          coarse,
          seed: 2027 + text.length,
          autopilot: false,
          celebrate: !reduced,
          nearGlow: true,
        })

        const form = () => {
          if (!field || dead || formed) return
          const rect = canvas.getBoundingClientRect()
          if (rect.width < 2 || rect.height < 2) return
          const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5)
          field.resize(rect.width, rect.height, dpr)
          const targets = makeTextTargets(text, rect.width, rect.height, coarse)
          if (!targets.count) return
          if (reduced) {
            field.placeStatic(targets)
            field.render(true)
          } else {
            field.formShape(targets, {
              mode: 'center',
              gather: 1.55,
              hold: 2.35,
              dissolve: 1.1,
              maxDelay: 0.8,
              everywhere: true,
            })
          }
          formed = true
        }

        form()
        resizeObserver = new ResizeObserver(() => {
          if (!formed) form()
        })
        resizeObserver.observe(canvas)

        if (reduced) return
        const loop = (now: number) => {
          if (dead || !field) return
          raf = requestAnimationFrame(loop)
          const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
          last = now
          field.step(dt)
          field.render(false)
        }
        raf = requestAnimationFrame(loop)
      } catch {
        // Keep the accessible text available if canvas initialization fails.
      }
    }

    setup()
    return () => {
      dead = true
      if (raf) cancelAnimationFrame(raf)
      resizeObserver?.disconnect()
    }
  }, [text])

  return <canvas ref={canvasRef} className="home-testimonial-particle-text" aria-hidden="true" />
}
