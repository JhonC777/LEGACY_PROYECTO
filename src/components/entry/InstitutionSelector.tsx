import { Compass } from 'lucide-react'
import type { Institution } from '@/data/mockInstitutions'
import { InstitutionCard } from './InstitutionCard'
import { withLegacyName } from '@/components/brand/LegacyName'

type InstitutionSelectorProps = {
  institutions: Institution[]
  onSelect: (institution: Institution) => void
  onExploreAll: () => void
}

const VISIBLE_COUNT = 3

/** Presenta los espacios institucionales de LEGACY sin lenguaje de disponibilidad limitada. */
export function InstitutionSelector({
  institutions,
  onSelect,
  onExploreAll,
}: InstitutionSelectorProps) {
  const visible = institutions.filter((institution) => institution.isActive).slice(0, VISIBLE_COUNT)

  return (
    <div className="home-houses">
      <header className="home-section-head home-reveal">
        <p className="home-eyebrow">Presencia institucional</p>
        <h2 className="home-section-title">Espacios que representan comunidades.</h2>
        <p className="home-section-sub">
          Cada implementación de {withLegacyName('LEGACY')} se adapta a la identidad, la estructura y las necesidades de su institución.
          Un entorno digital propio para comunicar, organizar y proyectar su trabajo.
        </p>
      </header>

      {visible.length > 0 ? (
        <div className={visible.length === 1 ? 'home-houses-grid is-single' : 'home-houses-grid'}>
          {visible.map((institution, index) => (
            <InstitutionCard
              key={institution.id}
              institution={institution}
              index={index}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <p className="home-section-sub" role="status">
          Los espacios institucionales se presentan desde una experiencia unificada de LEGACY.
        </p>
      )}

      <div className="home-houses-more home-reveal">
        <button type="button" className="home-text-link" onClick={onExploreAll}>
          <Compass className="home-text-link-icon" aria-hidden />
          {withLegacyName('Explorar LEGACY')}
        </button>
      </div>
    </div>
  )
}
