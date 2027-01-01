import { usePageMeta } from '@/lib/usePageMeta'
import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import '@/styles/home.css'
import { HomePurpose } from '@/components/entry/HomePurpose'
import { HomeExpansion } from '@/components/entry/HomeExpansion'
import { HomeHeader } from '@/components/entry/HomeHeader'
import { LegacyMark } from '@/components/brand/LegacyMark'
import { LegacyWordmark } from '@/components/brand/LegacyWordmark'
import { withLegacyName } from '@/components/brand/LegacyName'
import { HomeHero } from '@/components/home/HomeHero'

export function HomeEntry() {
  usePageMeta({})
  const navigate = useNavigate()
  const stageRef = useRef<HTMLDivElement>(null)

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

  const goToInstitutions = () => navigate('/instituciones')
  const scrollToPurpose = () => {
    document.getElementById('home-propuesta')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="app-shell home-v3">
      <HomeHeader onInstitutions={goToInstitutions} />
      <div ref={stageRef} className="home-entry-stage legacy-hidden-scroll home-v3-stage">
        <HomeHero
          onExplore={() => navigate('/explorar')}
          onInstitutions={goToInstitutions}
          onScrollCue={scrollToPurpose}
        />

        <div className="home-section">
          <div className="home-container">
            <HomePurpose />
            <HomeExpansion onInstitutions={goToInstitutions} />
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
              <Link to="/instituciones">Conocer instituciones</Link>
              <Link to="/explorar">Explorar la plataforma</Link>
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
    </main>
  )
}
