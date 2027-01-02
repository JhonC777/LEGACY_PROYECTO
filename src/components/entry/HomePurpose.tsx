import { Archive, Building2, Network, Search } from 'lucide-react'
import { withLegacyName } from '@/components/brand/LegacyName'
import '@/styles/home-capabilities-fix.css'

const CAPABILITIES = [
  {
    key: 'identity',
    eyebrow: 'Espacios institucionales',
    title: 'Una identidad con espacio propio.',
    description: 'Cada institución cuenta con una portada que presenta su identidad y conduce a los proyectos de su comunidad.',
    className: 'is-identity',
    Icon: Building2,
    visual: 'architecture',
  },
  {
    key: 'archive',
    eyebrow: 'Memoria académica',
    title: 'Proyectos que permanecen.',
    description: 'El archivo reúne proyectos académicos con sus autores, descripciones, categorías y recursos asociados.',
    className: 'is-community',
    Icon: Archive,
    visual: 'community',
  },
  {
    key: 'discovery',
    eyebrow: 'Búsqueda y exploración',
    title: 'Contenido fácil de descubrir.',
    description: 'El catálogo permite explorar por institución, año, área, categoría, etiquetas, colecciones y tipo de recurso.',
    className: 'is-management',
    Icon: Search,
    visual: 'structure',
  },
  {
    key: 'partnership',
    eyebrow: 'Desarrollo e implementación',
    title: 'Tecnología con respaldo.',
    description: 'Alpha Core Solutions desarrolla, implementa y personaliza LEGACY para responder a la identidad y las necesidades de cada institución.',
    className: 'is-partnership',
    Icon: Network,
    visual: 'support',
  },
] as const

/** Presenta las capacidades verificadas de LEGACY sin atribuir funciones futuras. */
export function HomePurpose() {
  return (
    <section id="home-propuesta" className="home-purpose-v3 home-capabilities home-capabilities-editorial" aria-labelledby="home-purpose-title">
      <header className="home-capabilities-intro home-reveal">
        <div>
          <p className="home-eyebrow">{withLegacyName('La propuesta LEGACY')}</p>
          <h2 id="home-purpose-title" className="home-section-title">
            Una plataforma para representar instituciones y preservar su memoria académica.
          </h2>
        </div>
        <p className="home-capabilities-lede">
          Espacios institucionales, proyectos organizados y herramientas de exploración reunidos en una experiencia digital.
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
      </div>
    </section>
  )
}
