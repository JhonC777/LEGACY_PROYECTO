import { ArrowRight } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { createHero, SLOGAN_ENDINGS } from '@/components/home/particles/heroController'
import { SHAPE_TOTAL } from '@/components/home/particles/shapes'
import { withLegacyName } from '@/components/brand/LegacyName'

type HomeHeroProps = {
  onExplore: () => void
  onInstitutions?: () => void
  onScrollCue: () => void
}

/**
 * Hero comercial de LEGACY. Conserva el sistema original de partículas,
 * figuras, interacción y animación tipográfica.
 */
export function HomeHero({ onExplore, onInstitutions, onScrollCue }: HomeHeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bloomRef = useRef<HTMLCanvasElement>(null)
  const backdropRef = useRef<HTMLCanvasElement>(null)
  const textureRef = useRef<HTMLCanvasElement>(null)
  const typeTextRef = useRef<HTMLElement>(null)
  const caretRef = useRef<HTMLSpanElement>(null)
  const captionRef = useRef<HTMLParagraphElement>(null)
  const capNumRef = useRef<HTMLSpanElement>(null)
  const capNameRef = useRef<HTMLSpanElement>(null)
  const capFillRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const hero = heroRef.current
    const inner = innerRef.current
    const content = contentRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const bloom = bloomRef.current
    const backdrop = backdropRef.current
    const texture = textureRef.current
    const typeText = typeTextRef.current
    const caret = caretRef.current
    const caption = captionRef.current
    const capNum = capNumRef.current
    const capName = capNameRef.current
    const capFill = capFillRef.current
    if (
      !hero || !inner || !content || !stage || !canvas || !bloom || !backdrop || !texture ||
      !typeText || !caret || !caption || !capNum || !capName || !capFill
    )
      return
    return createHero({
      hero, inner, content, stage, canvas, bloom, backdrop, texture,
      typeText, caret, caption, capNum, capName, capFill,
      scrollRoot: hero.closest<HTMLElement>('.home-entry-stage'),
    })
  }, [])

  return (
    <section ref={heroRef} className="home-hero" aria-labelledby="home-hero-title">
      <canvas ref={backdropRef} className="home-hero-layer is-backdrop" aria-hidden />
      <canvas ref={bloomRef} className="home-hero-layer is-bloom" aria-hidden />
      <canvas ref={canvasRef} className="home-hero-layer is-particles" aria-hidden />
      <canvas ref={textureRef} className="home-hero-layer is-texture" aria-hidden />

      <div ref={innerRef} className="home-hero-inner">
        <div ref={contentRef} className="home-hero-content">
          <p className="home-hero-kicker" data-intro="1">
            <span className="home-hero-kicker-line" aria-hidden />
            Solución digital para instituciones educativas
          </p>

          <div className="home-hero-wordmark" data-intro="2" aria-hidden>
            <span className="home-hero-wordmark-text">Legacy</span>
          </div>

          <h1 id="home-hero-title" className="home-hero-main-title" data-intro="3">
            Transformamos la presencia digital de las instituciones educativas.
          </h1>

          <p className="home-hero-slogan" data-intro="4">
            <span className="home-slogan-fixed">El legado de una institución </span>
            <span className="home-slogan-end">
              {SLOGAN_ENDINGS.map((ending) => (
                <span key={ending} className="home-slogan-ghost">{ending}</span>
              ))}
              <span className="home-slogan-live">
                <em ref={typeTextRef} className="home-slogan-typed">{SLOGAN_ENDINGS[0]}</em>
                <span ref={caretRef} className="home-caret" />
              </span>
            </span>
          </p>

          <p className="home-hero-lede" data-intro="5">
            Una solución digital para construir identidad, proyectar comunidades y preservar historias institucionales.
          </p>

          <div className="home-hero-cta" data-intro="6">
            <button type="button" className="home-btn is-gold" onClick={onExplore}>
              {withLegacyName('Conocer LEGACY')}
              <ArrowRight className="home-btn-icon" aria-hidden />
            </button>
            {onInstitutions ? (
              <button type="button" className="home-btn is-ghost" onClick={onInstitutions}>
                Soy una institución
              </button>
            ) : null}
          </div>

          <div className="home-hero-relationship" data-intro="7" role="group" aria-label="Alpha Core Solutions desarrolla, implementa y respalda LEGACY">
            <div className="home-relationship-company">
              <span className="home-relationship-label">Empresa responsable</span>
              <strong>ALPHA CORE SOLUTIONS</strong>
              <span className="home-relationship-services">Desarrolla · Implementa · Respalda</span>
            </div>
            <span className="home-relationship-connector" aria-hidden>
              <i />
            </span>
            <div className="home-relationship-product">
              <strong>{withLegacyName('LEGACY')}</strong>
              <span>Solución digital educativa</span>
            </div>
          </div>
        </div>

        <div ref={stageRef} className="home-hero-stage" aria-hidden>
          <p ref={captionRef} className="home-stage-caption">
            <span className="home-cap-num">
              <span ref={capNumRef}>I</span>
              <span className="home-cap-of">&thinsp;/&thinsp;{SHAPE_TOTAL}</span>
            </span>
            <span className="home-cap-track"><i ref={capFillRef} /></span>
            <span ref={capNameRef} className="home-cap-name">El escudo</span>
          </p>
        </div>
      </div>

      <button type="button" className="home-scroll-cue" data-intro="8" onClick={onScrollCue}>
        <span>{withLegacyName('Descubre LEGACY')}</span>
        <i aria-hidden><b /></i>
      </button>
    </section>
  )
}
