import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Archive, Building2, Check, Compass, FolderKanban, History, Layers3, Search, Settings2, UploadCloud } from 'lucide-react'
import { Link } from 'react-router-dom'
import { withLegacyName } from '@/components/brand/LegacyName'
import { TestimonialParticleMark } from '@/components/entry/TestimonialParticleMark'

const DIFFERENTIATORS = [
  { Icon: Building2, title: 'Un espacio para cada institución', text: 'Cada institución cuenta con una portada propia para presentar su identidad y dar contexto a los proyectos de su comunidad.' },
  { Icon: Archive, title: 'Memoria académica organizada', text: 'Los proyectos se reúnen en un archivo consultable, con información que permite reconocer su autoría, contexto y recorrido.' },
  { Icon: Search, title: 'Exploración con criterios claros', text: 'El catálogo permite descubrir contenidos por institución, año, área, categoría, etiquetas, colecciones y tipo de recurso.' },
  { Icon: Layers3, title: 'Una experiencia conectada', text: 'Portadas institucionales, proyectos destacados, colecciones y fichas de proyecto forman parte de un mismo entorno.' },
]

const DEMO_TESTIMONIALS = [
  {
    role: 'Perspectiva de rectoría',
    initial: 'R',
    quote: 'Es importante contar con un espacio que presente la identidad de la institución y permita conservar el trabajo que construye su comunidad.',
  },
  {
    role: 'Perspectiva docente',
    initial: 'D',
    quote: 'Organizar los proyectos en un mismo lugar facilita compartir procesos, reconocer la autoría y volver a consultar lo que se ha desarrollado.',
  },
  {
    role: 'Perspectiva estudiantil',
    initial: 'E',
    quote: 'Poder explorar proyectos de otros cursos ayuda a conocer las ideas y el trabajo que hacen parte de la vida de la institución.',
  },
] as const

const WORKFLOW = [
  { number: '01', title: 'La institución tiene su espacio', text: 'Su portada presenta la identidad institucional y sirve como punto de entrada a su archivo académico.' },
  { number: '02', title: 'El equipo organiza los proyectos', text: 'Los administradores crean y editan proyectos, incorporan recursos y mantienen organizada la información.' },
  { number: '03', title: 'La comunidad puede explorar', text: 'Visitantes y estudiantes consultan los espacios públicos, descubren proyectos y recorren sus contenidos.' },
]

const ADMIN_TOOLS = [
  { Icon: FolderKanban, label: 'Proyectos', text: 'Crear, editar y organizar fichas de proyectos.' },
  { Icon: UploadCloud, label: 'Cargas', text: 'Gestionar los archivos y recursos asociados.' },
  { Icon: History, label: 'Historial', text: 'Consultar el registro disponible de actividad administrativa.' },
  { Icon: Settings2, label: 'Ajustes', text: 'Administrar la configuración del espacio institucional.' },
]

const ADVANTAGES = [
  'Una presencia digital alineada con la identidad de la institución.',
  'Proyectos y recursos reunidos en un archivo fácil de recorrer.',
  'Herramientas de búsqueda y filtros para encontrar contenidos.',
  'Un entorno administrativo para mantener actualizado el espacio.',
]


function HomeTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = DEMO_TESTIMONIALS[activeIndex]

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % DEMO_TESTIMONIALS.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  const showNext = () => setActiveIndex((current) => (current + 1) % DEMO_TESTIMONIALS.length)
  const showPrevious = () => setActiveIndex((current) => (current - 1 + DEMO_TESTIMONIALS.length) % DEMO_TESTIMONIALS.length)

  return (
    <section className="home-expansion home-testimonials" aria-labelledby="home-testimonials-title">
      <div className="home-container">
        <header className="home-expansion-heading home-reveal">
          <p className="home-eyebrow">Perspectivas de la comunidad</p>
          <h2 id="home-testimonials-title" className="home-section-title">Una idea de lo que LEGACY puede representar.</h2>
          <p className="home-section-sub">Una mirada desde distintos roles de una comunidad educativa.</p>
        </header>
        <div
          className="home-testimonial-banner"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
          }}
        >
          <div className="home-testimonial-shell">
            <div className="home-testimonial-topline">
              <span>TESTIMONIO DE DEMOSTRACIÓN</span>
              <span className="home-testimonial-count">{String(activeIndex + 1).padStart(2, '0')} / 03</span>
            </div>
            <div className="home-testimonial-layout">
              <div className="home-testimonial-mark" key={activeIndex}>
                <TestimonialParticleMark index={activeIndex} />
              </div>
              <div className="home-testimonial-slide" key={activeIndex} aria-live="polite" aria-atomic="true">
                <div className="home-testimonial-person">
                  <div className="home-testimonial-avatar" aria-hidden="true">{active.initial}</div>
                  <div>
                    <strong>{active.role}</strong>
                    <span>Ejemplo conceptual · No es una opinión real</span>
                  </div>
                </div>
                <blockquote>“{active.quote}”</blockquote>
              </div>
            </div>
            <div className="home-testimonial-controls">
              <p>El siguiente comentario aparece automáticamente cada 5 segundos.</p>
              <div className="home-testimonial-actions" aria-label="Controles de testimonios">
                <button type="button" onClick={showPrevious} aria-label="Comentario anterior"><ArrowLeft aria-hidden /></button>
                <button type="button" onClick={showNext} aria-label="Siguiente comentario"><ArrowRight aria-hidden /></button>
              </div>
            </div>
            <div className="home-testimonial-progress" role="group" aria-label="Seleccionar comentario">
              {DEMO_TESTIMONIALS.map((item, index) => (
                <button
                  type="button"
                  key={item.initial}
                  aria-label={`Mostrar comentario ${index + 1}`}
                  aria-current={activeIndex === index ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="home-testimonials-disclaimer">Contenido ilustrativo. Se reemplazará por testimonios auténticos únicamente cuando existan opiniones autorizadas.</p>
      </div>
    </section>
  )
}

type HomeExpansionProps = { onInstitutions: () => void }

export function HomeExpansion({ onInstitutions }: HomeExpansionProps) {
  return (
    <>
      <section className="home-expansion home-expansion-overview" aria-labelledby="home-overview-title">
        <div className="home-container">
          <div className="home-overview-layout">
            <header className="home-expansion-heading home-reveal">
              <p className="home-eyebrow">Qué es LEGACY</p>
              <h2 id="home-overview-title" className="home-section-title">
                {withLegacyName('LEGACY')} conecta la identidad institucional con la memoria de sus proyectos.
              </h2>
              <p className="home-section-sub">
                Es una plataforma digital para presentar espacios institucionales y organizar, publicar y explorar proyectos académicos en un archivo estructurado.
              </p>
            </header>
            <div className="home-overview-note home-reveal">
              <span className="home-overview-symbol"><Archive aria-hidden /></span>
              <p>El trabajo de una comunidad educativa no debería quedar disperso. LEGACY le da un espacio donde puede consultarse, reconocerse y permanecer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-difference" aria-labelledby="home-difference-title">
        <div className="home-container">
          <header className="home-expansion-heading home-reveal">
            <p className="home-eyebrow">Qué permite hacer</p>
            <h2 id="home-difference-title" className="home-section-title">De la identidad institucional a los proyectos que la construyen.</h2>
            <p className="home-section-sub">Las herramientas actuales de LEGACY reúnen presentación institucional, archivo académico y exploración de contenidos.</p>
          </header>
          <div className="home-difference-grid">
            {DIFFERENTIATORS.map(({ Icon, title, text }, index) => (
              <article className="home-difference-item home-reveal" key={title}>
                <span className="home-difference-index">0{index + 1}</span>
                <Icon className="home-difference-icon" strokeWidth={1.25} aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-workflow" aria-labelledby="home-workflow-title">
        <div className="home-container">
          <header className="home-expansion-heading home-reveal">
            <p className="home-eyebrow">Cómo funciona</p>
            <h2 id="home-workflow-title" className="home-section-title">Un recorrido sencillo: organizar, publicar y descubrir.</h2>
          </header>
          <div className="home-difference-grid">
            {WORKFLOW.map((step) => (
              <article className="home-difference-item home-reveal" key={step.number}>
                <span className="home-difference-index">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-platform" aria-labelledby="home-platform-title">
        <div className="home-container">
          <div className="home-advantages-panel home-reveal">
            <div>
              <p className="home-eyebrow">Herramientas de administración</p>
              <h2 id="home-platform-title" className="home-section-title">El espacio público se mantiene desde un entorno de gestión.</h2>
              <p className="home-section-sub">Los administradores autorizados disponen de secciones para gestionar proyectos, recursos, historial y ajustes de su espacio institucional.</p>
              <Link to="/admin/login" className="home-btn is-ghost mt-5 inline-flex">
                Acceso de administración <ArrowRight className="home-btn-icon" aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ADMIN_TOOLS.map(({ Icon, label, text }) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <Icon className="mb-3 h-5 w-5 text-[#d6b878]" strokeWidth={1.5} aria-hidden />
                  <h3 className="text-sm font-semibold text-white">{label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-advantages" aria-labelledby="home-advantages-title">
        <div className="home-container">
          <div className="home-advantages-panel home-reveal">
            <div>
              <p className="home-eyebrow">Valor para la institución</p>
              <h2 id="home-advantages-title" className="home-section-title">Una presencia que ayuda a dar continuidad al trabajo educativo.</h2>
            </div>
            <ul className="home-advantages-list">
              {ADVANTAGES.map((item) => (
                <li key={item}><Check aria-hidden /><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HomeTestimonials />
      <section className="home-expansion home-expansion-company" aria-labelledby="home-company-title">
        <div className="home-container">
          <div className="home-company-panel home-reveal">
            <div className="home-company-orbit" aria-hidden="true" />
            <div className="home-company-copy">
              <p className="home-eyebrow">Desarrollado por Alpha Core Solutions</p>
              <h2 id="home-company-title" className="home-section-title">La tecnología detrás de LEGACY.</h2>
              <p className="home-section-sub">
                Alpha Core Solutions es el equipo responsable del desarrollo, la implementación, la personalización y el respaldo tecnológico de LEGACY. Su labor conecta la plataforma con las necesidades y la identidad de cada institución.
              </p>
            </div>
            <div className="home-company-signature" role="group" aria-label="Alpha Core Solutions desarrolla e implementa LEGACY">
              <span>Desarrollo · Implementación · Respaldo</span>
              <strong>{withLegacyName('LEGACY')}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-contact" aria-labelledby="home-contact-title">
        <div className="home-container">
          <div className="home-contact-panel home-reveal">
            <p className="home-eyebrow">Conozca el ecosistema</p>
            <h2 id="home-contact-title" className="home-section-title">Cada institución tiene una historia. LEGACY le da un espacio.</h2>
            <p className="home-section-sub">Explore los espacios institucionales y descubra cómo se presentan los proyectos y la memoria académica dentro de LEGACY.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="home-btn is-gold" onClick={onInstitutions}>
                Conocer instituciones <ArrowRight className="home-btn-icon" aria-hidden />
              </button>
              <Link to="/explorar" className="home-btn is-ghost inline-flex">
                Explorar el archivo <Compass className="home-btn-icon" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
