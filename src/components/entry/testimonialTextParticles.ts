/*
  LEGACY · Partículas tipográficas de testimonios (Canvas 2D, sin dependencias).

  El comentario completo es la figura: se dibuja el texto real en un lienzo fuera
  de pantalla, se muestrea su alfa y cada partícula vuela (muelle con
  amortiguamiento crítico, misma técnica del campo del hero) hasta su punto de
  letra. Ciclo: reunión → lectura (~5 s) → dispersión y reorganización en el
  siguiente comentario, sin cortes. Sin símbolos ni elementos decorativos.
*/
import { mulberry32 } from '../home/particles/field'

type Phase = 'gather' | 'hold' | 'morph'

const KS = 30 // rigidez del muelle (ω ≈ 5,5 rad/s), amortiguamiento crítico
const GATHER_DUR = 1.9
const HOLD_DUR = 5 // segundos de texto legible
const MORPH_DUR = 1.7

const smoother = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10))

/* Paleta Legacy: marfil para bordes nítidos, oro para el cuerpo, oro tenue de apoyo. */
const CLASS_COLORS = ['214,184,120', '240,217,160', '247,245,239'] // clase 0 · 1 · 2 (borde)
/* Legibilidad 100 %: puntos finos y muy densos (paso menor que el diámetro) que
   forman trazos continuos sin fundir letras ni cerrar los contraformas.
   El centelleo es casi imperceptible y nunca apaga la letra. */
const CLASS_RADIUS = [1.12, 1.28, 1.42]
const TWINKLE = [0.92, 0.97, 1] // multiplicadores de alfa por nivel de centelleo
const CLASS_ALPHA = [0.85, 1, 1]

type Targets = { pts: Float32Array; count: number }

function wrapLines(ctx: CanvasRenderingContext2D, quote: string, maxWidth: number): string[] {
  const words = quote.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

/**
 * Dibuja el comentario en un lienzo del tamaño del escenario y muestrea los
 * píxeles de letra. El tamaño de fuente se reduce hasta que el bloque quebrado
 * cabe en la caja (nunca recorta: se adapta a móvil y escritorio).
 */
function sampleQuote(
  quote: string,
  W: number,
  H: number,
  family: string,
  weight: number,
  maxPx: number,
  minPx: number,
  want: number,
  coarse: boolean,
): Targets {
  const scratch = document.createElement('canvas')
  scratch.width = Math.max(2, Math.round(W))
  scratch.height = Math.max(2, Math.round(H))
  const ctx = scratch.getContext('2d', { willReadFrequently: true })
  if (!ctx) return { pts: new Float32Array(0), count: 0 }

  const maxW = W - 28
  const maxH = H - 24
  let px = maxPx
  let lines: string[] = []
  for (; px >= minPx; px -= 1) {
    ctx.font = `${weight} ${px}px ${family}`
    lines = wrapLines(ctx, quote, maxW)
    if (lines.length * px * 1.34 <= maxH) break
  }
  if (px < minPx) px = minPx
  const lh = px * 1.34
  const blockH = lines.length * lh
  const startY = (H - blockH) / 2

  ctx.clearRect(0, 0, W, H)
  ctx.font = `${weight} ${px}px ${family}`
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  lines.forEach((line, i) => {
    ctx.fillText(line, W / 2, startY + px * 0.82 + i * lh)
  })

  const data = ctx.getImageData(0, 0, scratch.width, scratch.height).data
  const iw = scratch.width
  const ih = scratch.height
  const alphaAt = (x: number, y: number) => (x < 0 || y < 0 || x >= iw || y >= ih ? 0 : data[(y * iw + x) * 4 + 3])

  const collect = (step: number) => {
    const pts: number[] = []
    for (let y = step / 2; y < ih; y += step) {
      for (let x = step / 2; x < iw; x += step) {
        /* Sin jitter: cada punto queda sobre su píxel de letra real (trazo fiel). */
        const jx = x
        const jy = y
        const a = alphaAt(Math.round(jx), Math.round(jy))
        if (a < 100) continue
        const edge =
          alphaAt(Math.round(jx - step), Math.round(jy)) < 100 ||
          alphaAt(Math.round(jx + step), Math.round(jy)) < 100 ||
          alphaAt(Math.round(jx), Math.round(jy - step)) < 100 ||
          alphaAt(Math.round(jx), Math.round(jy + step)) < 100
        pts.push(jx, jy, edge ? 2 : 1)
      }
    }
    return pts
  }

  /* Paso fino (< diámetro del punto): trazos continuos sin huecos ni fusión. */
  let step = coarse ? 1.9 : 1.8
  let pts = collect(step)
  const count = pts.length / 3
  if (count > 0) {
    const adjusted = Math.max(1.3, Math.min(6, step * Math.sqrt(count / want)))
    if (Math.abs(adjusted - step) > 0.15) pts = collect(adjusted)
  }
  const out = Float32Array.from(pts)
  return { pts: out, count: out.length / 3 }
}

export class TestimonialTextParticles {
  /** Se invoca al terminar la lectura: el dueño decide el siguiente comentario. */
  onCycleEnd: (() => void) | null = null
  /** Se invoca al entrar en lectura estable: el dueño puede revelar el texto real. */
  onHoldStart: (() => void) | null = null
  /** Se invoca al abandonar la lectura: el dueño oculta el texto real antes de dispersar. */
  onHoldEnd: (() => void) | null = null
  paused = false

  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private rand: () => number
  private coarse: boolean
  private W = 1
  private H = 1
  private dpr = 1
  private raf = 0
  private lastTs = 0
  private time = 0
  private running = false

  private phase: Phase = 'gather'
  private t = 0
  private dur = GATHER_DUR
  private quote = ''
  private family = 'serif'
  private weight = 400
  private maxPx = 30
  private minPx = 17

  private N = 0
  private x = new Float32Array(0)
  private y = new Float32Array(0)
  private vx = new Float32Array(0)
  private vy = new Float32Array(0)
  private tx = new Float32Array(0)
  private ty = new Float32Array(0)
  private cls = new Uint8Array(0)
  private delay = new Float32Array(0)
  private ph = new Float32Array(0)
  private tw = new Float32Array(0)
  /* Nivel de centelleo cacheado por cuadro (evita Math.sin por partícula en render). */
  private twLevel = new Uint8Array(0)
  private twFrame = -1
  /* En lectura (hold) la letra ya no se mueve: se reutiliza el último fotograma
     dibujado en vez de limpiar y repintar 3200 puntos por cuadro. En móviles de
     gama baja esto libera presupuesto sin cambiar ni un píxel de la letra. */
  private holdFrameDrawn = false
  private holdPhaseKey = ''

  constructor(
    canvas: HTMLCanvasElement,
    opts: { coarse?: boolean; seed?: number; family?: string; weight?: number; maxPx?: number; minPx?: number } = {},
  ) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) throw new Error('Canvas 2D no disponible')
    this.ctx = ctx
    this.coarse = Boolean(opts.coarse)
    this.rand = mulberry32(opts.seed ?? 2027)
    this.family = opts.family ?? 'serif'
    this.weight = opts.weight ?? 400
    this.maxPx = opts.maxPx ?? 30
    this.minPx = opts.minPx ?? 17
    /* Densidad muy alta: trazos continuos de puntos finos (legibilidad al 100 %). */
    this.N = this.coarse ? 3200 : 3400
    this.alloc(this.N)
  }

  private alloc(n: number) {
    const grow = (a: Float32Array) => {
      const b = new Float32Array(n)
      b.set(a.subarray(0, Math.min(a.length, n)))
      return b
    }
    this.x = grow(this.x); this.y = grow(this.y); this.vx = grow(this.vx); this.vy = grow(this.vy)
    this.tx = grow(this.tx); this.ty = grow(this.ty); this.delay = grow(this.delay)
    this.ph = grow(this.ph); this.tw = grow(this.tw)
    const oldCls = this.cls
    this.cls = new Uint8Array(n)
    this.cls.set(oldCls.subarray(0, Math.min(oldCls.length, n)))
    const oldTwLevel = this.twLevel
    this.twLevel = new Uint8Array(n)
    this.twLevel.set(oldTwLevel.subarray(0, Math.min(oldTwLevel.length, n)))
    const r = this.rand
    for (let i = 0; i < n; i++) {
      if (!this.ph[i] && !this.tw[i]) {
        this.ph[i] = r() * Math.PI * 2
        this.tw[i] = 0.6 + r() * 1.4
      }
      if (!this.x[i] && !this.y[i]) {
        this.x[i] = r() * this.W
        this.y[i] = r() * this.H
      }
    }
  }

  resize(w: number, h: number, dpr: number) {
    this.W = Math.max(1, w)
    this.H = Math.max(1, h)
    this.dpr = dpr
    this.canvas.width = Math.round(this.W * dpr)
    this.canvas.height = Math.round(this.H * dpr)
    if (this.quote) this.assign(this.quote, this.phase === 'hold' ? 'hold' : 'morph', true)
  }

  /** Muestra un comentario: 'gather' desde el azar inicial, 'morph' desde la lectura anterior. */
  setQuote(quote: string, mode: 'gather' | 'morph') {
    this.quote = quote
    this.assign(quote, mode, false)
  }

  private assign(quote: string, mode: 'gather' | 'morph' | 'hold', keepPhase: boolean) {
    const { W, H, N } = this
    const targets = sampleQuote(quote, W, H, this.family, this.weight, this.maxPx, this.minPx, Math.round(N * 1.1), this.coarse)
    if (!targets.count) return
    const r = this.rand
    const cx = W / 2
    const cy = H / 2
    const P = targets.pts
    const TC = targets.count

    // Elige los objetivos: bordes primero (contorno nítido), luego cuerpo, con cobertura uniforme.
    const chosen: number[] = []
    if (TC >= N) {
      const edges: number[] = []
      const body: number[] = []
      for (let i = 0; i < TC; i++) (P[i * 3 + 2] >= 2 ? edges : body).push(i)
      const takeEven = (pool: number[], k: number) => {
        if (k >= pool.length) { chosen.push(...pool); return }
        const stride = pool.length / k
        for (let i = 0; i < k; i++) chosen.push(pool[Math.floor(i * stride + r() * stride * 0.5)])
      }
      takeEven(edges, Math.min(edges.length, Math.round(N * 0.32)))
      takeEven(body, N - chosen.length)
      if (chosen.length < N) takeEven(edges, Math.min(edges.length, N - chosen.length))
    } else {
      for (let i = 0; i < TC; i++) chosen.push(i)
    }

    // Emparejamiento por ángulo alrededor del centro: cada partícula llega desde su lado.
    const order = Array.from({ length: N }, (_, i) => i)
    order.sort((a, b) => Math.atan2(this.y[a] - cy, this.x[a] - cx) - Math.atan2(this.y[b] - cy, this.x[b] - cx))
    const tAng = chosen.map((id) => Math.atan2(P[id * 3 + 1] - cy, P[id * 3] - cx))
    const tOrder = chosen.map((_, i) => i).sort((a, b) => tAng[a] - tAng[b])

    const diag = Math.sqrt(W * W + H * H)
    for (let rank = 0; rank < N; rank++) {
      const p = order[rank]
      let gx: number, gy: number, gc: number
      if (rank < chosen.length) {
        const id = chosen[tOrder[rank]]
        gx = P[id * 3]; gy = P[id * 3 + 1]; gc = P[id * 3 + 2]
      } else {
        // Partículas de apoyo: orbitan junto a una letra muestreada al azar.
        const id = (r() * TC) | 0
        gx = P[id * 3] + (r() - 0.5) * 1.6
        gy = P[id * 3 + 1] + (r() - 0.5) * 1.6
        gc = 0
      }
      this.tx[p] = gx
      this.ty[p] = gy
      this.cls[p] = gc
      if (mode === 'gather') {
        this.delay[p] = Math.max(0, Math.min(0.9, 0.9 * (0.75 * (gy / H) + 0.25 * (gx / W)) + (r() - 0.5) * 0.15))
      } else if (mode === 'morph') {
        const d = Math.min(1, Math.hypot(this.x[p] - gx, this.y[p] - gy) / (diag * 0.55))
        this.delay[p] = Math.max(0, d * 0.65 + (r() - 0.5) * 0.12)
        // Empujón orgánico de dispersión al abandonar la lectura anterior.
        const ox = this.x[p] - cx
        const oy = this.y[p] - cy
        const od = Math.hypot(ox, oy) + 1
        const f = 26 + r() * 46
        this.vx[p] += (ox / od) * f
        this.vy[p] += (oy / od) * f - 8
      } else {
        this.delay[p] = 0
      }
    }

    if (!keepPhase) {
      this.phase = mode === 'gather' ? 'gather' : 'morph'
      this.t = 0
      this.dur = mode === 'gather' ? GATHER_DUR : MORPH_DUR
    } else if (this.phase !== 'hold') {
      this.phase = 'morph'
      this.t = 0
      this.dur = Math.min(this.dur, MORPH_DUR)
    }
  }

  start() {
    if (this.running) return
    this.running = true
    this.lastTs = 0
    const loop = (ts: number) => {
      if (!this.running) return
      const dt = this.lastTs ? Math.min(0.05, (ts - this.lastTs) / 1000) : 0.016
      this.lastTs = ts
      if (!this.paused) this.step(dt)
      this.render()
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  private step(dt: number) {
    this.time += dt
    this.t += dt
    const t = this.time

    if (this.t >= this.dur) {
      if (this.phase === 'gather' || this.phase === 'morph') {
        this.phase = 'hold'
        this.t = 0
        this.dur = HOLD_DUR
        this.onHoldStart?.()
      } else {
        // Fin de la lectura: el dueño aporta el siguiente comentario y aquí se dispersa hacia él.
        this.t = 0
        this.onHoldEnd?.()
        const cb = this.onCycleEnd
        if (cb) cb()
        else { this.phase = 'morph'; this.dur = MORPH_DUR }
        return
      }
    }

    const phase = this.phase
    const ramp = phase === 'hold' ? 0 : 1 / Math.max(0.05, this.dur - 0.85)
    const { N } = this
    for (let i = 0; i < N; i++) {
      let w: number
      if (phase === 'hold') w = 1
      else if (phase === 'gather') w = smoother((this.t - this.delay[i]) * ramp)
      else w = smoother((this.t - this.delay[i] * 0.6) * ramp)

      /* En lectura el objetivo queda fijo (sin temblor): la letra se lee al 100 %. */
      const gx = phase === 'hold' ? this.tx[i] : this.tx[i] + Math.sin(t * 0.9 + this.ph[i]) * 0.35
      const gy = phase === 'hold' ? this.ty[i] : this.ty[i] + Math.cos(t * 0.8 + this.ph[i] * 1.7) * 0.35
      let vx = this.vx[i]
      let vy = this.vy[i]
      const kk = KS * Math.max(w, 0.04)
      const cc = 2 * Math.sqrt(kk)
      vx += (kk * (gx - this.x[i]) - cc * vx) * dt
      vy += (kk * (gy - this.y[i]) - cc * vy) * dt
      // Durante la espera previa a la llegada, deriva suave en lugar de quedarse inmóvil.
      if (w < 0.02) {
        vx += Math.sin(t * 0.7 + this.ph[i]) * 6 * dt
        vy += Math.cos(t * 0.6 + this.ph[i] * 1.3) * 6 * dt - 3 * dt
      }
      const s2 = vx * vx + vy * vy
      if (s2 > 490000) { const sc = 700 / Math.sqrt(s2); vx *= sc; vy *= sc }
      this.vx[i] = vx
      this.vy[i] = vy
      this.x[i] += vx * dt
      this.y[i] += vy * dt
    }
  }

  private render() {
    const { ctx, W, H, dpr, N } = this
    /* Lectura estable: fotograma ya dibujado y letra fija → no repintar.
       La clave incluye fase/tiempo/ciclo para que reunión y morph sí redibujen. */
    const key = `${this.phase}|${this.quote}|${Math.round(this.time * 2)}|${W}x${H}|${N}`
    if (this.phase === 'hold' && this.holdFrameDrawn && this.holdPhaseKey === key) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    const t = this.time
    const scale = this.coarse ? 0.92 : 1

    /* Centelleo: se calcula una sola vez por cuadro (9 Math.sin por cuadro, no por partícula). */
    const frame = Math.floor(t * 24)
    if (frame !== this.twFrame) {
      this.twFrame = frame
      const tt = frame / 24
      for (let i = 0; i < N; i++) {
        const tw = 0.5 + 0.5 * Math.sin(tt * this.tw[i] + this.ph[i])
        this.twLevel[i] = tw > 0.72 ? 2 : tw > 0.38 ? 1 : 0
      }
    }

    // Lotes por clase × nivel de centelleo: pocos rellenos por cuadro.
    for (let cls = 0; cls < 3; cls++) {
      const radius = CLASS_RADIUS[cls] * scale
      for (let lv = 0; lv < 3; lv++) {
        const alpha = CLASS_ALPHA[cls] * TWINKLE[lv]
        ctx.fillStyle = `rgba(${CLASS_COLORS[cls]},${alpha.toFixed(3)})`
        ctx.beginPath()
        let any = false
        for (let i = 0; i < N; i++) {
          if (this.cls[i] !== cls) continue
          if (this.twLevel[i] !== lv) continue
          const x = this.x[i]
          const y = this.y[i]
          ctx.moveTo(x + radius, y)
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          any = true
        }
        if (any) ctx.fill()
      }
    }
    if (this.phase === 'hold') {
      this.holdFrameDrawn = true
      this.holdPhaseKey = key
    } else {
      this.holdFrameDrawn = false
    }
  }
}
