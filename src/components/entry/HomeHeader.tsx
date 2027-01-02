import { Menu, UserRound, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '@/styles/header.css'
import { LegacyMark } from '@/components/brand/LegacyMark'
import { LegacyWordmark } from '@/components/brand/LegacyWordmark'
import { withLegacyName } from '@/components/brand/LegacyName'
import { MobileNavDrawer, usePublishHeaderHeight } from '@/components/navigation/MobileNavDrawer'

type HomeHeaderProps = { onInstitutions: () => void }

export function HomeHeader({ onInstitutions }: HomeHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  usePublishHeaderHeight(headerRef)

  const goToInstitutions = () => {
    setMenuOpen(false)
    onInstitutions()
  }

  return (
    <header ref={headerRef} className="glass-header legacy-header sticky top-0 z-40">
      <div className="explore-header-main home-header-main">
        <Link to="/" className="legacy-brand flex shrink-0 items-center gap-2.5 rounded-xl" aria-label="LEGACY, inicio">
          <LegacyMark size="sm" />
          <span className="legacy-brand-rule" aria-hidden />
          <span className="leading-tight">
            <LegacyWordmark className="block" />
            <span className="header-brand-sub hidden text-xs text-legacy-muted sm:block">
              Solución digital para instituciones educativas
            </span>
          </span>
        </Link>

        <nav className="explore-header-nav home-header-nav hidden lg:flex" aria-label="Navegación principal">
          <Link to="/#home-propuesta" className="nav-liquid pickup inline-flex items-center text-sm font-medium">Conocer LEGACY</Link>
          <button type="button" className="nav-liquid pickup inline-flex items-center text-sm font-medium" onClick={goToInstitutions}>
            Instituciones afiliadas
          </button>
          <Link to="/admin/login" className="nav-liquid pickup inline-flex items-center gap-2 text-sm font-medium">
            <UserRound className="h-4 w-4" aria-hidden /> Administración
          </Link>
        </nav>

        <div className="explore-header-tools home-header-tools">
          <button type="button" className="btn btn-secondary btn-sm pickup home-header-cta" onClick={goToInstitutions}>
            Conocer instituciones
          </button>
          <button
            type="button" className="nav-menu-toggle" aria-expanded={menuOpen}
            aria-controls="home-mobile-nav" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      <MobileNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} id="home-mobile-nav" label="Navegación principal">
        <p className="nav-drawer-label">{withLegacyName('LEGACY')}</p>
        <nav className="flex flex-col gap-2" aria-label="Secciones principales">
          <Link to="/#home-propuesta" className="nav-drawer-link" onClick={() => setMenuOpen(false)}>Conocer LEGACY</Link>
          <button type="button" className="nav-drawer-link text-left" onClick={goToInstitutions}>Instituciones afiliadas</button>
          <Link to="/admin/login" className="nav-drawer-link" onClick={() => setMenuOpen(false)}>Administración</Link>
        </nav>
        <button type="button" className="btn btn-secondary btn-md nav-drawer-admin" onClick={goToInstitutions}>Conocer instituciones</button>
      </MobileNavDrawer>
    </header>
  )
}
