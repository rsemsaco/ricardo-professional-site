import { useState } from 'react'
import { siteConfig } from '../../data/siteConfig.js'
import ActionLink from './ActionLink.jsx'
import Icon from './Icon.jsx'
import LineArt from './LineArt.jsx'

export function PsychologyPortrait() {
  const [fallback, setFallback] = useState(false)
  const photo = fallback ? 'images/psychology/ricardo-psychology-portrait.webp' : siteConfig.media.psychologyProfile
  return (
    <figure className="psychology-portrait" id="psychology-profile">
      <LineArt kind="relation" className="portrait-lines" />
      <div className="portrait-window"><img
        className="portrait-image"
        src={import.meta.env.BASE_URL + photo}
        onError={() => setFallback(true)}
        alt="Ricardo Maggessi em seu retrato profissional"
        width={fallback ? 900 : 1254}
        height={fallback ? 900 : 1254}
        decoding="async"
        loading="eager"
        fetchPriority="high"
      /></div>
      <span className="portrait-context">Clínica supervisionada · FAP</span>
      <figcaption className="portrait-note">
        <span className="portrait-note__symbol"><Icon name="waves" size={23} /></span>
        <span><strong>Ricardo Maggessi</strong><small>Psicologia · USP</small></span>
      </figcaption>
    </figure>
  )
}

export default function Hero({ mode, label, title, text, primary, secondary, children }) {
  return (
    <section className={`hero hero--${mode} blue-field`} aria-labelledby="hero-title">
      <div className="wrap hero__composition">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">{label}</p>
          <h1 id="hero-title">{title}</h1>
          <p className="hero__description">{text}</p>
          <div className="hero__actions">
            <ActionLink {...primary}>{primary.label}</ActionLink>
            {secondary && <ActionLink variant="secondary" {...secondary}>{secondary.label}</ActionLink>}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
