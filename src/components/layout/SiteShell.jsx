import { useEffect, useRef, useState } from 'react'
import AnalyticsConsent from '../analytics/AnalyticsConsent.jsx'
import ModeSwitch from '../navigation/ModeSwitch.jsx'
import Icon from '../design/Icon.jsx'
import { ANALYTICS_EVENTS, trackEvent } from '../../analytics/ga4.js'
import { siteConfig } from '../../data/siteConfig.js'
import { navigationByMode } from '../../data/navigation.js'

export default function SiteShell({ children, mode, onModeChange }) {
  const navigation = navigationByMode[mode]
  const [scrolled, setScrolled] = useState(false)
  const mobileMenu = useRef(null)
  const marker = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(marker.current)
    return () => observer.disconnect()
  }, [])

  const switchMode = (nextMode) => {
    if (mobileMenu.current) mobileMenu.current.open = false
    onModeChange(nextMode)
  }

  const sectionLinks = (navigationType) => navigation.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      onClick={() => {
        if (navigationType === 'mobile') {
          mobileMenu.current.open = false
          document.querySelector(href)?.focus({ preventScroll: true })
        }
        trackEvent(ANALYTICS_EVENTS.sectionNavClick, {
          section_id: href.slice(1), section_label: label, navigation_type: navigationType,
        })
      }}
    >
      {label}
    </a>
  ))

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo</a>
      <div ref={marker} className="header-marker" aria-hidden="true" />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap site-header__inner">
          <a className="wordmark" href="#conteudo-principal">Ricardo <span>Maggessi</span></a>
          <nav className="section-nav" aria-label="Seções da experiência">{sectionLinks('desktop')}</nav>
          <ModeSwitch mode={mode} onModeChange={switchMode} />
          <details className="mobile-menu" ref={mobileMenu}>
            <summary aria-label="Menu de seções"><Icon name="menu" /></summary>
            <nav aria-label="Seções da experiência">{sectionLinks('mobile')}</nav>
          </details>
        </div>
      </header>
      <main id="conteudo-principal" tabIndex={-1}>{children}</main>
      <footer className="site-footer red-field">
        <div className="wrap site-footer__grid">
          <div>
            <a className="wordmark" href="#conteudo-principal">Ricardo <span>Maggessi</span></a>
            <p>{siteConfig.brand.signature}</p>
          </div>
          <nav aria-label="Perfis profissionais">
            {Object.entries(siteConfig.contact.social).map(([network, href]) => (
              <a
                key={network}
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent(ANALYTICS_EVENTS.socialClick, { social_network: network, link_location: 'footer' })}
              >
                {{ instagram: 'Instagram', linkedin: 'LinkedIn', lattes: 'Lattes' }[network]} <Icon name="external" size={16} />
              </a>
            ))}
          </nav>
          <AnalyticsConsent />
        </div>
      </footer>
    </>
  )
}
