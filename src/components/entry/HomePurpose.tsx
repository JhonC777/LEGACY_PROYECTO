import { withLegacyName } from '@/components/brand/LegacyName'

const CAPABILITIES = [
  {
    key: 'identity',
    index: '01',
    eyebrow: 'Identidad institucional',
    title: 'Una presencia que representa.',
    description: 'La esencia, la historia y la identidad de cada institución toman forma en un espacio digital propio.',
    className: 'is-featured',
  },
  {
    key: 'community',
    index: '02',
    eyebrow: 'Comunidad y proyección',
    title: 'El trabajo merece ser visible.',
    description: 'Proyectos, actividades e iniciativas encuentran un lugar para compartirse y trascender.',
    className: 'is-community',
  },
  {
    key: 'management',
    index: '03',
    eyebrow: 'Gestión de contenidos',
    title: 'Información con estructura.',
    description: 'Una experiencia organizada para publicar y mantener el contenido institucional con claridad.',
    className: 'is-management',
  },
  {
    key: 'partnership',
    index: '04',
    eyebrow: 'Implementación y continuidad',
    title: 'Tecnología con respaldo.',
    description: 'Alpha Core Solutions desarrolla, implementa, personaliza y acompaña cada solución institucional.',
    className: 'is-partnership',
  },
] as const

/** Presentación editorial de la propuesta de valor de LEGACY. */
export function HomePurpose() {
  return (
    <section className="home-purpose-v3 home-capabilities" aria-labelledby="home-purpose-title">
      <header className="home-capabilities-intro home-reveal">
        <div>
          <p className="home-eyebrow">{withLegacyName('La propuesta LEGACY')}</p>
          <h2 id="home-purpose-title" className="home-section-title">
            Una plataforma. Una identidad propia. Una presencia que trasciende.
          </h2>
        </div>
        <p className="home-capabilities-lede">
          Tecnología, diseño y acompañamiento para que cada institución proyecte quién es y el valor de lo que construye.
        </p>
      </header>

      <div className="home-capabilities-grid">
        {CAPABILITIES.map((item) => (
          <article key={item.key} className={`home-capability ${item.className} home-reveal`}>
            <div className="home-capability-top">
              <span className="home-capability-index">{item.index}</span>
              <span className="home-capability-rule" aria-hidden />
            </div>
            <p className="home-capability-eyebrow">{item.eyebrow}</p>
            <h3>{item.title}</h3>
            <p className="home-capability-description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
