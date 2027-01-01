import { withLegacyName } from '@/components/brand/LegacyName'

const PILLARS = [
  { key: 'identidad', num: 'I', label: 'Representar', hint: 'Un espacio digital que refleja la identidad, la historia y la esencia de cada institución.' },
  { key: 'proyectar', num: 'II', label: 'Proyectar', hint: 'Actividades, proyectos y logros que permiten mostrar el trabajo de toda la comunidad educativa.' },
  { key: 'gestionar', num: 'III', label: 'Organizar', hint: 'Contenido estructurado y herramientas para que el personal autorizado mantenga la información institucional.' },
  { key: 'acompanar', num: 'IV', label: 'Acompañar', hint: 'Implementación, personalización, publicación, soporte y mantenimiento a cargo de Alpha Core Solutions.' },
] as const

/** Los cuatro pilares de la propuesta institucional de LEGACY. */
export function HomePurpose() {
  return (
    <section className="home-purpose-v3" aria-labelledby="home-purpose-title">
      <header className="home-section-head is-center home-reveal">
        <p className="home-eyebrow">{withLegacyName('Sobre LEGACY')}</p>
        <h2 id="home-purpose-title" className="home-section-title">
          Una presencia digital con propósito
        </h2>
        <p className="home-pillars-line" aria-hidden>
          Representar <i>·</i> Proyectar <i>·</i> Organizar <i>·</i> Acompañar
        </p>
      </header>
      <ol className="home-pillars">
        {PILLARS.map((pillar) => (
          <li key={pillar.key} className="home-pillar home-reveal">
            <span className="home-pillar-num" aria-hidden>
              {pillar.num}
            </span>
            <h3>{pillar.label}</h3>
            <p>{pillar.hint}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
