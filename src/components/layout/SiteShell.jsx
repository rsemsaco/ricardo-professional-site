import { useEffect, useState } from 'react'
import AnalyticsConsent from '../analytics/AnalyticsConsent.jsx'
import ModeSwitch from '../navigation/ModeSwitch.jsx'
import { ANALYTICS_EVENTS, trackEvent } from '../../analytics/ga4.js'
import { siteConfig } from '../../data/siteConfig.js'
import { navigationByMode } from '../../data/navigation.js'

export default function SiteShell({ children, mode, onModeChange }) {
  const navigation = navigationByMode[mode]
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean)
    setActiveHref(window.location.hash)
    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting)
      if (active) setActiveHref(`#${active.target.id}`)
    }, { rootMargin: '-22% 0px -76% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [navigation])

  const followSection = ({ href, label }) => {
    setActiveHref(href)
    trackEvent(ANALYTICS_EVENTS.sectionNavClick, {
      section_id: href.slice(1),
      section_label: label,
      navigation_type: window.matchMedia('(width >= 1101px)').matches ? 'desktop' : 'mobile',
    })
  }

  const socialLink = (network, href, label) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEvent(ANALYTICS_EVENTS.socialClick, {
        social_network: network,
        link_location: 'footer',
      })}
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  )

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo</a>

      <header className="site-header">
        <div className="page-container site-header__inner">
          <a className="brand-lockup" href="#conteudo-principal" aria-label="Ricardo Maggessi — início da página">
            <span className="brand-lockup__name">{siteConfig.brand.name}</span>
            <span className="brand-lockup__descriptor">{siteConfig.brand.descriptor}</span>
          </a>
          <ModeSwitch mode={mode} onModeChange={onModeChange} />
          <nav className="section-nav" aria-label={`Seções da experiência ${mode === 'psychology' ? 'Psicologia' : 'Dados'}`}>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? 'location' : undefined}
                onClick={() => followSection(item)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo-principal" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="page-container site-footer__inner">
          <div>
            <strong>{siteConfig.brand.name}</strong>
            <p>{siteConfig.brand.signature}</p>
          </div>
          <nav className="footer-links" aria-label="Perfis profissionais">
            {socialLink('instagram', siteConfig.contact.social.instagram, 'Instagram')}
            {socialLink('linkedin', siteConfig.contact.social.linkedin, 'LinkedIn')}
            {socialLink('lattes', siteConfig.contact.social.lattes, 'Lattes')}
          </nav>
          <AnalyticsConsent />
        </div>
      </footer>
    </>
  )
}
