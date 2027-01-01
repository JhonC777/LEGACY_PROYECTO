import { ArrowRight } from 'lucide-react'
import { InstitutionLogo } from '@/components/institution/InstitutionLogo'
import type { Institution } from '@/data/mockInstitutions'

type InstitutionCardProps = {
  institution: Institution
  index: number
  onSelect: (institution: Institution) => void
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

/**
 * Ficha de espacio institucional. Nombres y descripciones completos (sin recortes);
 * en móvil el contenido se apila para que nada quede apretado.
 */
export function InstitutionCard({ institution, index, onSelect }: InstitutionCardProps) {
  const number = String(index + 1).padStart(2, '0')

  if (!institution.isActive) {
    return (
      <div className="home-house is-soon home-reveal" aria-label={`${institution.name}, próximamente`}>
        <div className="home-house-top">
          <span className="home-house-num" aria-hidden>
            {number}
          </span>
          <span className="home-badge">Próximamente</span>
        </div>
        <div className="home-house-id">
          <span className="home-house-seal is-empty" aria-hidden />
          <div className="min-w-0">
            <h3 className="home-house-name is-soon">{institution.name}</h3>
            <p className="home-house-sub">{institution.description}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      type="button"
      className="home-house is-open home-reveal"
      aria-haspopup="dialog"
      onClick={() => onSelect(institution)}
    >
      <span className="home-house-top">
        <span className="home-house-num" aria-hidden>
          {number}
        </span>
        <span className="home-badge is-live">
          <span className="home-dot" aria-hidden />
          Disponible
        </span>
      </span>
      <span className="home-house-id">
        <InstitutionLogo
          name={institution.name}
          logoUrl={institution.logoUrl}
          fallback={initials(institution.name)}
          decorative
          className="home-house-seal"
          imageClassName="home-house-logo"
        />
        <span className="min-w-0">
          <span className="home-house-name">{institution.name}</span>
          <span className="home-house-sub">{institution.description}</span>
        </span>
      </span>
      <span className="home-house-cta">
        Conocer institución
        <ArrowRight className="home-btn-icon" aria-hidden />
      </span>
    </button>
  )
}
