import { Building2, Layers3, Network, UsersRound } from 'lucide-react'
import { withLegacyName } from '@/components/brand/LegacyName'

const CAPABILITIES = [
  {
    key: 'identity',
    eyebrow: 'Identidad institucional',
    title: 'Una presencia que representa.',
    description: 'La esencia, la historia y la identidad de cada institución toman forma en un espacio digital propio.',
    className: 'is-identity',
    Icon: Building2,
    visual: 'architecture',
  },
  {
    key: 'community',
    eyebrow: 'Comunidad y proyección',
    title: 'El trabajo merece ser visible.',
    description: 'Proyectos, actividades e iniciativas encuentran un lugar para compartirse y trascender.',
    className: 'is-community',
    Icon: UsersRound,
    visual: 'community',
  },
  {
    key: 'management',
    eyebrow: 'Gestión de contenidos',
    title: 'Información con estructura.',
    description: 'Una experiencia organizada para publicar y mantener el contenido institucional con claridad.',
    className: 'is-management',
    Icon: Layers3,
    visual: 'structure',
  },
  {
    key: 'partnership',
    eyebrow: 'Implementación y continuidad',
    title: 'Tecnología con respaldo.',
    description: 'Alpha Core Solutions desarrolla, implementa, personaliza y acompaña cada solución institucional.',
    className: 'is-partnership',
    Icon: Network,
    visual: 'support',
  },
] as const

/** Composición editorial de la propuesta de valor de LEGACY. */
export function HomePurpose() {
  return (
    <section id="home-propuesta" className="home-purpose-v3 home-capabilities home-capabilities-editorial" aria-labelledby="home-purpose-title">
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

      <div className="home-capabilities-stage">
        <div className="home-capabilities-grid">
          {CAPABILITIES.map(({ key, eyebrow, title, description, className, Icon, visual }) => (
            <article key={key} className={`home-capability home-capability-editorial ${className} home-reveal`}>
              <div className={`home-capability-visual is-${visual}`} aria-hidden="true">
                <span className="home-capability-visual-orbit" />
                <Icon className="home-capability-icon" strokeWidth={1.15} />
                <span className="home-capability-visual-grain" />
              </div>
              <div className="home-capability-content">
                <p className="home-capability-eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
                <p className="home-capability-description">{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="home-capabilities-seal" role="img" aria-label="Emblema LEGACY">
          <img className="home-capabilities-seal-mark" src="/legacy-emblem.png" alt="" />
        </div>
      </div>
    </section>
  )
}
