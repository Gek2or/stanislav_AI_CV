import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import { sharedProfile } from '../data/content'
import SpatialCanvas from './SpatialCanvas'

export default function Hero({ t }) {
  const { hero } = t
  const base = import.meta.env.BASE_URL
  const cvFiUrl = `${base}${sharedProfile.cvFiles.fi}`
  const cvEnUrl = `${base}${sharedProfile.cvFiles.en}`

  return (
    <section className="heroSection" id="top">
      <div className="container">
        <div className="availabilityBar">
          <span className="availabilityDot" aria-hidden="true" />
          <span>{hero.availability}</span>
        </div>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <p className="heroName">{hero.greeting}</p>
            <h1>{hero.headline}</h1>
            <p className="heroLead">{hero.lead}</p>

            <div className="heroActions">
              <a href="#projects" className="btnPrimary">
                <span>{hero.ctaPrimary}</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="btnSecondary">
                <span>{hero.ctaSecondary}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="heroCvRow">
              <a href={cvFiUrl} download={sharedProfile.cvFiles.fi} className="btnGhost">
                <Download size={15} aria-hidden="true" />
                <span>{hero.cvFiLabel}</span>
              </a>
              <a href={cvEnUrl} download={sharedProfile.cvFiles.en} className="btnGhost">
                <Download size={15} aria-hidden="true" />
                <span>{hero.cvEnLabel}</span>
              </a>
            </div>
          </div>

          <aside className="heroVisualPanel">
            <SpatialCanvas
              label={hero.panelLabel}
              title={hero.panelTitle}
              togglePauseText={hero.panelTogglePause}
              togglePlayText={hero.panelTogglePlay}
              fallbackHint={hero.panelFallbackHint}
            />
            <div className="heroHighlights">
              {hero.highlights.map(([kicker, title, detail]) => (
                <article key={kicker} className="highlightItem">
                  <span>{kicker}</span>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
