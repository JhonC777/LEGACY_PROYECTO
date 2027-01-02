import { ArrowRight, Check, Compass, Layers3, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react'
import { withLegacyName } from '@/components/brand/LegacyName'
import { HomeTestimonials } from './HomeTestimonials'

type HomeExpansionProps = { onInstitutions: () => void }

const DIFFERENTIATORS = [
  { Icon: Compass, title: 'Identidad propia', text: 'Cada espacio refleja la esencia, la historia y el carácter de su comunidad educativa.' },
  { Icon: Layers3, title: 'Todo en un mismo entorno', text: 'Proyectos, contenidos e iniciativas organizados para encontrarse y compartirse con claridad.' },
  { Icon: WandSparkles, title: 'Diseño a la medida', text: 'Una experiencia visual y funcional adaptada a las necesidades de cada institución.' },
  { Icon: ShieldCheck, title: 'Acompañamiento real', text: 'Alpha Core Solutions desarrolla, implementa y respalda la continuidad de la solución.' },
]

const ADVANTAGES = [
  'Una presencia digital coherente con la identidad institucional.',
  'Información y proyectos organizados en una experiencia clara.',
  'Un espacio que facilita comunicar, compartir y preservar el trabajo educativo.',
  'Una solución implementada y acompañada por Alpha Core Solutions.',
]

export function HomeExpansion({ onInstitutions }: HomeExpansionProps) {
  return (
    <>
      <section className="home-expansion home-expansion-overview" aria-labelledby="home-overview-title">
        <div className="home-container">
          <div className="home-overview-layout">
            <header className="home-expansion-heading home-reveal">
              <p className="home-eyebrow">Una nueva forma de proyectar lo que somos</p>
              <h2 id="home-overview-title" className="home-section-title">
                {withLegacyName('LEGACY')} convierte la identidad institucional en una experiencia digital.
              </h2>
              <p className="home-section-sub">
                Una plataforma creada para dar presencia, estructura y continuidad a la historia, los proyectos y el trabajo de las comunidades educativas.
              </p>
            </header>
            <div className="home-overview-note home-reveal">
              <span className="home-overview-symbol"><Sparkles aria-hidden /></span>
              <p>No es solo un sitio web. Es un espacio digital pensado para representar lo que una institución construye.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-difference" aria-labelledby="home-difference-title">
        <div className="home-container">
          <header className="home-expansion-heading home-reveal">
            <p className="home-eyebrow">Lo que hace diferente a LEGACY</p>
            <h2 id="home-difference-title" className="home-section-title">Tecnología con identidad. Experiencias con propósito.</h2>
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

      <section className="home-expansion home-expansion-advantages" aria-labelledby="home-advantages-title">
        <div className="home-container">
          <div className="home-advantages-panel home-reveal">
            <div>
              <p className="home-eyebrow">El valor de una solución integral</p>
              <h2 id="home-advantages-title" className="home-section-title">Una presencia que trabaja a favor de su comunidad.</h2>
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
              <p className="home-company-name">ALPHA CORE SOLUTIONS</p>
              <h2 id="home-company-title" className="home-section-title">Una idea digital, desarrollada con visión y responsabilidad.</h2>
              <p className="home-section-sub">
                Alpha Core Solutions es el equipo detrás de {withLegacyName('LEGACY')}: diseña, desarrolla, implementa y acompaña la solución para que cada institución tenga un espacio propio.
              </p>
            </div>
            <div className="home-company-signature" role="group" aria-label="Alpha Core Solutions desarrolla y respalda LEGACY">
              <span>Desarrolla · Implementa · Respalda</span>
              <strong>{withLegacyName('LEGACY')}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-contact" aria-labelledby="home-contact-title">
        <div className="home-container">
          <div className="home-contact-panel home-reveal">
            <p className="home-eyebrow">El siguiente paso</p>
            <h2 id="home-contact-title" className="home-section-title">Conozca lo que puede llegar a ser su espacio en LEGACY.</h2>
            <p className="home-section-sub">
              Descubra las instituciones que ya cuentan con un espacio dentro del ecosistema {withLegacyName('LEGACY')}.
            </p>
            <button type="button" className="home-btn is-gold" onClick={onInstitutions}>
              Conocer instituciones <ArrowRight className="home-btn-icon" aria-hidden />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
