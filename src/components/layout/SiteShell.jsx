import { useRef } from 'react'
import AnalyticsConsent from '../analytics/AnalyticsConsent.jsx'
import ActionLink from '../content/ActionLink.jsx'
import ModeSwitch from '../navigation/ModeSwitch.jsx'
import BrandMonogram from '../navigation/BrandMonogram.jsx'
import { Icon } from '../observatory/Marks.jsx'
import { ANALYTICS_EVENTS, trackEvent } from '../../analytics/ga4.js'
import { siteConfig } from '../../data/siteConfig.js'
import { navigationByMode } from '../../data/navigation.js'

const networks = { instagram: 'Instagram', linkedin: 'LinkedIn', lattes: 'Lattes' }

export default function SiteShell({ children, mode, paused, onModeChange }) {
  const navigation = navigationByMode[mode]
  const mobile = useRef(null)
  const booking = siteConfig.psychology

  const sections = (navigationType) => navigation.map(({ label, href }) => (
    <a
      key={href}
      href={href}
      onClick={() => {
        if (navigationType === 'mobile') {
          mobile.current.open = false
          document.querySelector(href)?.focus({ preventScroll: true })
        }
        trackEvent(ANALYTICS_EVENTS.sectionNavClick, {
          section_id: href.slice(1), section_label: label, navigation_type: navigationType,
        })
      }}
    >{label}</a>
  ))

  return (
    <div className="observatory" data-motion={paused ? 'paused' : 'running'}>
      <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo</a>
      <header className="header">
        <div className="wrap header__inner">
          <a className="brand" href="#conteudo-principal" aria-label="Ricardo Maggessi, início">
            <BrandMonogram fallback={
              <svg viewBox="0 0 34 32" width="30" height="29" fill="none" aria-hidden="true">
              <path d="M2 28V4h7c9 0 9 12 0 12H3m7 0 8 12V4l7 10 7-10v24" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
            </svg>
            } />
            <span>Ricardo <br />Maggessi</span>
          </a>
          <nav className="section-nav micro" aria-label="Seções da experiência">{sections('desktop')}</nav>
          <ModeSwitch mode={mode} onModeChange={(target) => {
            if (mobile.current) mobile.current.open = false
            onModeChange(target)
          }} />
          <a href="#contato" className="header__contact action-link">Contato <Icon type="external" size={14} /></a>
          <details className="mobile-nav" ref={mobile} onKeyDown={(event) => {
            if (event.key === 'Escape' && mobile.current.open) {
              mobile.current.open = false
              mobile.current.querySelector('summary').focus()
            }
          }}>
            <summary aria-label="Menu de seções"><Icon type="menu" /></summary>
            <nav className="micro" aria-label="Seções da experiência">{sections('mobile')}<a href="#contato" onClick={() => {
              mobile.current.open = false
              document.getElementById('contato').focus({ preventScroll: true })
            }}>Contato</a></nav>
          </details>
        </div>
      </header>
      <main id="conteudo-principal" tabIndex={-1}>{children}</main>
      <footer className="site-footer" id="contato" tabIndex={-1}>
        <div className="wrap site-footer__body">
          <div>
            <p className="micro">Ricardo Maggessi</p>
            <h2>{mode === 'data' ? 'Vamos Construir' : 'Contato'}<span className="accent">.</span></h2>
          </div>
          <div className="site-footer__links">
            <nav aria-label="Perfis profissionais">
              {Object.entries(siteConfig.contact.social).map(([key, href]) => (
                <a key={key} href={href} target="_blank" rel="noreferrer"
                  onClick={() => trackEvent(ANALYTICS_EVENTS.socialClick, { social_network: key, link_location: 'footer' })}>
                  {networks[key]} <Icon type="external" size={15} />
                </a>
              ))}
            </nav>
            {mode === 'data' && <ActionLink messageKey="dataGeneral">Conversar sobre um projeto</ActionLink>}
            {mode === 'psychology' && booking.bookingEnabled && booking.crp && (
              <ActionLink messageKey={booking.bookingMessageKey}>Agendar consulta</ActionLink>
            )}
          </div>
          <div className="site-footer__base"><p>{siteConfig.brand.signature}</p><AnalyticsConsent /></div>
        </div>
      </footer>
    </div>
  )
}
