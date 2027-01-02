import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TestimonialTextParticles } from './testimonialTextParticles'

/*
 * Perfiles y opiniones de muestra para definir la experiencia visual.
 * Sustituir únicamente por testimonios reales, revisados y autorizados antes de publicar.
 */
const SAMPLE_COMMENTS = [
  {
    initials: 'RM',
    role: 'Rectora · perfil de demostración',
    name: 'María R.',
    quote: 'Una presencia digital bien construida puede ayudar a que la identidad, los proyectos y el trabajo de toda una comunidad tengan el lugar que merecen.',
    subject: 'Identidad y proyección institucional',
  },
  {
    initials: 'JC',
    role: 'Rector · perfil de demostración',
    name: 'Julián C.',
    quote: 'Lo importante es contar con un espacio claro, organizado y pensado alrededor de las necesidades reales de una institución educativa.',
    subject: 'Organización y experiencia digital',
  },
  {
    initials: 'AL',
    role: 'Directora · perfil de demostración',
    name: 'Andrea L.',
    quote: 'Una plataforma institucional debe ser más que una vitrina: debe facilitar la comunicación y ayudar a preservar lo que la comunidad construye.',
    subject: 'Comunidad y memoria educativa',
  },
]

const SR_ONLY: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
}

export function HomeTestimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = SAMPLE_COMMENTS[active]

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const engineRef = useRef<TestimonialTextParticles | null>(null)
  const activeRef = useRef(0)
  const firstRef = useRef(true)
  const hoverPausedRef = useRef(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const move = (direction: number) => {
    setActive((index) => (index + direction + SAMPLE_COMMENTS.length) % SAMPLE_COMMENTS.length)
  }

  /* Escucha cambios de preferencia de movimiento en caliente. */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  /* Pausa del motor cuando el usuario pasa el ratón o enfoca los controles. */
  useEffect(() => {
    hoverPausedRef.current = paused
    const engine = engineRef.current
    if (!engine) return
    engine.paused = paused || document.hidden
  }, [paused])

  /* Motor de partículas tipográficas: las partículas dibujan el comentario completo.
     Se crea UNA vez; el ciclo de 5 s lo gestiona el propio motor vía onCycleEnd,
     y los cambios manuales (controles/puntos) solo reasignan el comentario. */
  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage || reducedMotion) return

    const brand = getComputedStyle(document.documentElement).getPropertyValue('--font-brand').trim()
    const fallback = getComputedStyle(stage).getPropertyValue('--font-brand').trim()
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const engine = new TestimonialTextParticles(canvas, {
      coarse,
      seed: 2027,
      family: brand || fallback || 'Georgia, "Times New Roman", serif',
      weight: 400,
      maxPx: coarse ? 26 : 32,
      minPx: 16,
    })
    engineRef.current = engine

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      /* DPR máximo 1.5 en táctil: reduce el área de píxeles del canvas (costo fijo
         de clearRect/fill en gama baja) sin perder nitidez visible de las partículas. */
      const dpr = Math.min(coarse ? 1.5 : 2, window.devicePixelRatio || 1)
      engine.resize(Math.round(rect.width), Math.round(rect.height), dpr)
    }
    resize()

    engine.onCycleEnd = () => {
      const next = (activeRef.current + 1) % SAMPLE_COMMENTS.length
      activeRef.current = next
      setActive(next)
    }

    /* Primer comentario: reunión desde el azar (solo la primera vez). */
    if (firstRef.current) {
      engine.setQuote(SAMPLE_COMMENTS[activeRef.current].quote, 'gather')
      firstRef.current = false
    } else {
      engine.setQuote(SAMPLE_COMMENTS[activeRef.current].quote, 'morph')
    }

    const observer = new ResizeObserver(resize)
    observer.observe(stage)

    /* Pausa solo con la pestaña oculta (rAF ya se detiene en segundo plano). */
    const onVisibility = () => { engine.paused = document.hidden || hoverPausedRef.current }
    document.addEventListener('visibilitychange', onVisibility)

    engine.paused = document.hidden
    engine.start()
    return () => {
      engine.stop()
      engineRef.current = null
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Al navegar con controles o puntos, las partículas se reorganizan en el comentario elegido. */
  useEffect(() => {
    activeRef.current = active
    const engine = engineRef.current
    if (!engine || reducedMotion) return
    engine.setQuote(SAMPLE_COMMENTS[active].quote, firstRef.current ? 'gather' : 'morph')
  }, [active, reducedMotion])

  return (
    <section className="home-expansion home-testimonials" aria-labelledby="home-testimonials-title">
      <div className="home-container">
        <header className="home-expansion-heading home-reveal">
          <p className="home-eyebrow">Una mirada desde la dirección educativa</p>
          <h2 id="home-testimonials-title" className="home-section-title">Lo que una buena presencia digital puede significar.</h2>
          <p className="home-section-sub">Una experiencia pensada para quienes lideran y construyen comunidad.</p>
        </header>

        <div className="home-testimonial-shell home-reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}>
          <div className="home-testimonial-card" aria-live="polite">
            <div className="home-testimonial-topline"><span>OPINIÓN · DEMOSTRACIÓN DE DISEÑO</span><span className="home-testimonial-count">0{active + 1} / 0{SAMPLE_COMMENTS.length}</span></div>
            <div className="home-testimonial-person">
              <div className="home-testimonial-avatar" aria-hidden="true">{current.initials}</div>
              <div><strong>{current.name}</strong><span>{current.role}</span></div>
            </div>
            <div className="home-testimonial-stars" role="img" aria-label="Cinco estrellas, testimonio de demostración">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} fill="currentColor" aria-hidden />)}
            </div>
            {reducedMotion ? (
              <blockquote>“{current.quote}”</blockquote>
            ) : (
              <>
                {/* El canvas es decorativo: el texto real permanece accesible para lectores de pantalla. */}
                <div ref={stageRef} className="home-testimonial-stage" aria-hidden="true">
                  <canvas ref={canvasRef} className="home-testimonial-canvas" />
                </div>
                <blockquote style={SR_ONLY}>“{current.quote}”</blockquote>
              </>
            )}
            <p className="home-testimonial-subject">{current.subject}</p>
          </div>
          <div className="home-testimonial-controls">
            <p>Los testimonios reales se incorporarán con autorización de sus autores.</p>
            <div className="home-testimonial-actions">
              <button type="button" aria-label="Comentario anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
              <button type="button" aria-label="Comentario siguiente" onClick={() => move(1)}><ChevronRight aria-hidden /></button>
            </div>
          </div>
          <div className="home-testimonial-progress" aria-label={`Comentario ${active + 1} de ${SAMPLE_COMMENTS.length}`}>
            {SAMPLE_COMMENTS.map((item, index) => <button key={item.initials} type="button" aria-label={`Ver comentario ${index + 1}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
