import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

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

export function HomeTestimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = SAMPLE_COMMENTS[active]

  const move = (direction: number) => {
    setActive((index) => (index + direction + SAMPLE_COMMENTS.length) % SAMPLE_COMMENTS.length)
  }

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => move(1), 4200)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section className="home-expansion home-testimonials" aria-labelledby="home-testimonials-title">
      <div className="home-container">
        <header className="home-expansion-heading home-reveal">
          <p className="home-eyebrow">Una mirada desde la dirección educativa</p>
          <h2 id="home-testimonials-title" className="home-section-title">Lo que una buena presencia digital puede significar.</h2>
          <p className="home-section-sub">Una experiencia pensada para quienes lideran y construyen comunidad.</p>
        </header>

        <div className="home-testimonial-shell home-reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false) }}>
          <div key={active} className="home-testimonial-card" aria-live="polite">
            <div className="home-testimonial-topline"><span>OPINIÓN · DEMOSTRACIÓN DE DISEÑO</span><span className="home-testimonial-count">0{active + 1} / 0{SAMPLE_COMMENTS.length}</span></div>
            <div className="home-testimonial-person">
              <div className="home-testimonial-avatar" aria-hidden="true">{current.initials}</div>
              <div><strong>{current.name}</strong><span>{current.role}</span></div>
            </div>
            <div className="home-testimonial-stars" role="img" aria-label="Cinco estrellas, testimonio de demostración">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} fill="currentColor" aria-hidden />)}
            </div>
            <blockquote>“{current.quote}”</blockquote>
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
