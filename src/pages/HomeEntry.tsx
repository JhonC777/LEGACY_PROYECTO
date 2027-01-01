import { usePageMeta } from '@/lib/usePageMeta'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import '@/styles/home.css'
import { AccessModeDialog } from '@/components/entry/AccessModeDialog'
import { HomePurpose } from '@/components/entry/HomePurpose'
import { HomeExpansion } from '@/components/entry/HomeExpansion'
import { InstitutionSelector } from '@/components/entry/InstitutionSelector'
import { HomeHeader } from '@/components/entry/HomeHeader'
import { LegacyMark } from '@/components/brand/LegacyMark'
import { LegacyWordmark } from '@/components/brand/LegacyWordmark'
import { withLegacyName } from '@/components/brand/LegacyName'
import { HomeHero } from '@/components/home/HomeHero'
import { scrollLegacyElementIntoView } from '@/lib/legacyScroll'
import { MOCK_INSTITUTIONS, type Institution } from '@/data/mockInstitutions'

export function HomeEntry() {
  usePageMeta({})
  const navigate = useNavigate()
  const [selected, setSelected] = useState<Institution | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  /* Revelado suave de las secciones al entrar en vista (solo clases; nada inline). */
  useEffect(() => {
    const root = stageRef.current
    if (!root) return
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('.home-reveal'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }
    root.classList.add('has-reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { root, rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [])

  const handleSelect = (institution: Institution) => {
    if (!institution.isActive) return
    setSelected(institution)
    setDialogOpen(true)
  }

  const handleExploreAll = () => navigate('/explorar')

  const handleGuestAccess = (institution: Institution) => {
    setDialogOpen(false)
    navigate(`/instituciones/${institution.slug}`)
  }

  const handleAdminAccess = (institution: Institution) => {
    setDialogOpen(false)
    navigate(`/admin/login?institution=${institution.slug}`)
  }

  const scrollToId = (id: string, fallback?: string) => {
    const section = document.getElementById(id)
    if (section && scrollLegacyElementIntoView(section, 'start')) return
    if (fallback) navigate(fallback)
  }

  return (
    <main className="app-shell home-v3">
      <HomeHeader onInstitutions={() => scrollToId('home-instituciones')} />

      <div
        ref={stageRef}
        className="home-entry-stage legacy-hidden-scroll home-v3-stage"
      >
        <HomeHero
          onExplore={() => navigate('/instituciones')}
          onInstitutions={() => scrollToId('home-instituciones')}
          onScrollCue={() => scrollToId('home-instituciones')}
        />

        <section id="home-instituciones" className="home-section" aria-label="Instituciones">
          <div className="home-container">
            <InstitutionSelector
              institutions={MOCK_INSTITUTIONS}
              onSelect={handleSelect}
              onExploreAll={handleExploreAll}
            />
          </div>
        </section>

        <div className="home-section">
          <div className="home-container">
            <HomePurpose />
            <HomeExpansion onInstitutions={() => scrollToId('home-instituciones')} />
            <div className="home-closing home-reveal">
              <p className="home-closing-line">
                <span>Una identidad propia</span>
                <i aria-hidden>◆</i>
                <span>Una presencia digital que trasciende</span>
              </p>
              <button type="button" className="home-btn is-gold" onClick={() => scrollToId('home-instituciones')}>
                Conocer los espacios institucionales
                <ArrowRight className="home-btn-icon" aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <footer className="home-footer">
          <div className="home-container home-footer-grid">
            <div className="home-footer-brand">
              <Link to="/" className="legacy-brand home-footer-mark" aria-label="LEGACY, volver al inicio">
                <LegacyMark size="sm" />
                <span className="legacy-brand-rule" aria-hidden />
                <LegacyWordmark className="block" />
              </Link>
              <p className="home-footer-slogan">
                El legado de una institución <em>merece trascender.</em>
              </p>
            </div>
            <nav className="home-footer-nav" aria-label="LEGACY">
              <p className="home-footer-h">LEGACY</p>
              <Link to="/instituciones">Instituciones</Link>
              <Link to="/explorar">Explorar</Link>
              <Link to="/explorar#categorias">Categorías</Link>
            </nav>
            <nav className="home-footer-nav" aria-label="Plataforma">
              <p className="home-footer-h">Plataforma</p>
              <Link to="/explorar#mision">{withLegacyName('Sobre LEGACY')}</Link>
              <Link to="/admin/login">Administración</Link>
            </nav>
          </div>
          <div className="home-container home-footer-bottom">
            <p>{withLegacyName(`© ${new Date().getFullYear()} LEGACY · Solución digital para instituciones educativas`)}</p>
          </div>
        </footer>
      </div>

      <AccessModeDialog
        institution={selected}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onGuestAccess={handleGuestAccess}
        onAdminAccess={handleAdminAccess}
      />
    </main>
  )
}
