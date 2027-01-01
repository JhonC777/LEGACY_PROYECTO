import { ArrowRight, Compass, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { withLegacyName } from '@/components/brand/LegacyName'

type HomeExpansionProps = {
  onInstitutions: () => void
}

const DELIVERY_STEPS = [
  {
    Icon: Compass,
    title: 'Comprender la identidad',
    text: 'Conocemos la esencia, las prioridades y la forma en que cada institución quiere proyectarse.',
  },
  {
    Icon: Layers3,
    title: 'Diseñar e implementar',
    text: 'Configuramos un espacio digital coherente con su identidad, estructura y necesidades.',
  },
  {
    Icon: ShieldCheck,
    title: 'Acompañar su continuidad',
    text: 'Respaldamos la solución dentro del alcance acordado, con soporte y mantenimiento.',
  },
]

export function HomeExpansion({ onInstitutions }: HomeExpansionProps) {
  return (
    <>
      <section className="home-expansion home-expansion-process" aria-labelledby="home-process-title">
        <div className="home-container">
          <header className="home-expansion-heading home-reveal">
            <p className="home-eyebrow">De la visión a la presencia digital</p>
            <h2 id="home-process-title" className="home-section-title">
              Una solución construida alrededor de cada institución.
            </h2>
            <p className="home-section-sub">
              Cada comunidad tiene una identidad propia. La implementación parte de comprenderla y convertirla en una experiencia digital clara, útil y sostenible.
            </p>
          </header>
          <div className="home-process-layout">
            <div className="home-process-aside home-reveal">
              <span className="home-process-mark" aria-hidden="true"><Sparkles /></span>
              <p>Más que publicar información: construir una presencia institucional con sentido.</p>
              <button type="button" className="home-text-link" onClick={onInstitutions}>
                Explorar espacios institucionales <ArrowRight aria-hidden />
              </button>
            </div>
            <div className="home-process-steps">
              {DELIVERY_STEPS.map(({ Icon, title, text }, index) => (
                <article className="home-process-step home-reveal" key={title}>
                  <span className="home-process-index">{['I', 'II', 'III'][index]}</span>
                  <Icon className="home-process-icon" strokeWidth={1.2} aria-hidden />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-company" aria-labelledby="home-company-title">
        <div className="home-container">
          <div className="home-company-panel home-reveal">
            <div className="home-company-orbit" aria-hidden="true" />
            <div className="home-company-copy">
              <p className="home-eyebrow">La empresa detrás de la solución</p>
              <p className="home-company-name">ALPHA CORE SOLUTIONS</p>
              <h2 id="home-company-title" className="home-section-title">
                Tecnología desarrollada con visión y respaldada con responsabilidad.
              </h2>
              <p className="home-section-sub">
                Alpha Core Solutions diseña, desarrolla, implementa y acompaña {withLegacyName('LEGACY')}, adaptando cada espacio a la identidad y las necesidades de la institución.
              </p>
            </div>
            <div className="home-company-signature" aria-label="Alpha Core Solutions desarrolla y respalda LEGACY">
              <span>Desarrolla · Implementa · Respalda</span>
              <strong>{withLegacyName('LEGACY')}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-expansion home-expansion-contact" aria-labelledby="home-contact-title">
        <div className="home-container">
          <div className="home-contact-panel home-reveal">
            <p className="home-eyebrow">Proyección institucional</p>
            <h2 id="home-contact-title" className="home-section-title">
              La identidad de su institución merece un espacio a su altura.
            </h2>
            <p className="home-section-sub">
              Conozca cómo una implementación de {withLegacyName('LEGACY')} puede representar y proyectar el trabajo de su comunidad educativa.
            </p>
            <button type="button" className="home-btn is-gold" onClick={onInstitutions}>
              Conocer los espacios institucionales <ArrowRight className="home-btn-icon" aria-hidden />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
