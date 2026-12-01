import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Capabilities from './components/Capabilities'
import Background from './components/Background'
import Contact from './components/Contact'
import { content } from './data/content'

gsap.registerPlugin(ScrollTrigger)

function getInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search)
    const qLang = params.get('lang')
    if (qLang && content[qLang]) return qLang
    const stored = localStorage.getItem('stanislav-cv-lang')
    if (stored && content[stored]) return stored
  } catch {
    // Fallback cleanly in restricted storage contexts
  }
  return 'fi'
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage)
  const safeLang = content[lang] ? lang : 'fi'
  const t = useMemo(() => content[safeLang], [safeLang])
  const appRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem('stanislav-cv-lang', safeLang)
    } catch {
      // Ignore storage failures
    }
    document.documentElement.lang = safeLang
    document.title = t.meta.title
    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) descMeta.setAttribute('content', t.meta.description)
  }, [safeLang, t])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray('.revealCard')
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 16 },
            {
              y: 0,
              duration: 0.48,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true,
              },
            },
          )
        })
      }, appRef)
      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <div ref={appRef}>
      <a href="#main-content" className="skipLink">
        {t.skipLink}
      </a>

      <Header lang={safeLang} setLang={setLang} t={t} />

      <main id="main-content">
        <Hero t={t} />
        <Projects t={t} />
        <Capabilities t={t} />
        <Background t={t} />
        <Contact t={t} />
      </main>

      <footer className="siteFooter">
        <div className="container footerInner">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.note}</span>
          <a href="#top">{t.footer.backToTop}</a>
        </div>
      </footer>
    </div>
  )
}
