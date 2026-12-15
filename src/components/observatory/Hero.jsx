import { useEffect, useState } from 'react'
import ParticleField from './ParticleField.jsx'
import { Icon } from './Marks.jsx'

const titles = {
  psychology: { label: 'Psicologia · Ciência · Saúde', lines: ['Psicologia em', 'relação.'], accent: 1, anchor: '#abordagem', action: 'Explorar a abordagem' },
  data: { label: 'Dados · Negócios · Tecnologia', lines: ['Dados para', 'decisões reais.'], accent: 1, anchor: '#solucoes', action: 'Explorar as soluções' },
  intro: { lines: ['Ricardo', 'Maggessi'], accent: 1 },
}

export default function Hero({ mode, paused, reducedMotion, onToggle }) {
  const [intro, setIntro] = useState(!paused)
  const [initialMode] = useState(mode)

  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), 1750)
    return () => clearTimeout(timer)
  }, [])

  const active = intro && !paused && mode === initialMode ? 'intro' : mode
  const selected = titles[mode]

  return (
    <section className="hero" aria-labelledby="hero-heading" data-mode={mode}>
      <ParticleField mode={mode} paused={paused} />
      <div className="hero__scope" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <div className="hero__center wrap">
        <p className="micro hero__label">{selected.label}</p>
        <h1 id="hero-heading" className="sr-only">{selected.lines.join(' ')}</h1>
        <div className="hero__titles" aria-hidden="true">
          {Object.entries(titles).map(([key, title]) => (
            <div key={key} className="hero__title" data-active={key === active} data-title={key}>
              {title.lines.map((line, index) => (
                <span key={line} className={`hero__mask ${index === title.accent ? 'accent' : ''}`}>
                  <span>{line}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="wrap hero__controls">
        <a href={selected.anchor} className="hero__scroll control-square" aria-label={selected.action}>
          <Icon type="down" />
        </a>
        {!reducedMotion && (
          <button type="button" className="hero__motion control-square" onClick={onToggle}
            aria-label={paused ? 'Retomar animações' : 'Pausar animações'}>
            <Icon type={paused ? 'play' : 'pause'} size={16} />
          </button>
        )}
      </div>
    </section>
  )
}
