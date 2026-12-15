import ActionLink from '../content/ActionLink.jsx'
import Icon from './Icon.jsx'
import LineArt from './LineArt.jsx'

const profilePhotos = {
  psychology: {
    src: 'images/psychology/ricardo-psychology-portrait.webp',
    alt: 'Ricardo Maggessi em seu retrato profissional',
    height: 900,
  },
  data: {
    src: 'images/data/ricardo-data-portrait.webp',
    alt: 'Ricardo Maggessi com um microfone em evento profissional',
    height: 1125,
  },
}

export function Portrait({ mode, priority = false }) {
  const photo = profilePhotos[mode]
  return (
    <img
      className="portrait-image"
      src={import.meta.env.BASE_URL + photo.src}
      alt={photo.alt}
      width="900"
      height={photo.height}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  )
}

export function PsychologyPortrait() {
  return (
    <figure className="psychology-portrait" id="psychology-profile">
      <LineArt kind="relation" className="portrait-lines" />
      <div className="portrait-window"><Portrait mode="psychology" priority /></div>
      <span className="portrait-context">Clínica supervisionada · FAP</span>
      <figcaption className="portrait-note">
        <span className="portrait-note__symbol"><Icon name="waves" size={23} /></span>
        <span><strong>Ricardo Maggessi</strong><small>Psicologia · USP</small></span>
      </figcaption>
    </figure>
  )
}

export function DataDiagram() {
  return (
    <figure className="data-diagram">
      <div className="diagram-paper" aria-hidden="true" />
      <div className="diagram-field">
        <span className="diagram-title"><Icon name="dot" size={15} /> Como trabalho</span>
        <div className="diagram-map">
          <svg className="diagram-lines" viewBox="0 0 600 240" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
            <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
              <path vectorEffect="non-scaling-stroke" pathLength="1" d="M0 69H102C192 69 214 120 307 120H522M0 120H307M0 171H102C192 171 214 120 307 120" />
              <circle cx="307" cy="120" r="4" fill="currentColor" />
            </g>
          </svg>
          <div className="diagram-inputs"><span>Processos</span><span>Pesquisa</span><span>Saúde</span></div>
          <ol className="diagram-steps"><li>Estruturar</li><li>Decidir <Icon name="arrow" size={15} /></li></ol>
        </div>
      </div>
      <figcaption className="diagram-caption">Do contexto ao problema. Do dado à decisão.</figcaption>
    </figure>
  )
}

export default function Hero({ mode, label, title, text, primary, secondary, children }) {
  return (
    <section className={`hero hero--${mode} red-field`} aria-labelledby="hero-title">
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
