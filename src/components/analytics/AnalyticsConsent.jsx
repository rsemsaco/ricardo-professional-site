import { useEffect, useRef, useState } from 'react'
import {
  getAnalyticsConsent,
  openAnalyticsPreferences,
  setAnalyticsConsent,
} from '../../analytics/ga4.js'
import Icon from '../design/Icon.jsx'

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(getAnalyticsConsent)
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null)
  const heading = useRef(null)
  const button = useRef(null)
  const reviewing = useRef(false)

  useEffect(() => {
    const show = () => {
      reviewing.current = true
      setOpen(true)
    }
    window.addEventListener('rm:analytics-preferences', show)
    return () => window.removeEventListener('rm:analytics-preferences', show)
  }, [])

  useEffect(() => {
    if (!reviewing.current) return
    const target = open ? heading : button
    target.current?.focus({ preventScroll: true })
  }, [open])

  const choose = (value) => {
    setAnalyticsConsent(value)
    setChoice(value)
    setOpen(false)
  }

  return (
    <div className="metrics">
      <button ref={button} type="button" aria-expanded={open} aria-controls="metrics-dialog" onClick={openAnalyticsPreferences}>
        Métricas do site <Icon name="waves" size={17} />
      </button>
      <aside
        id="metrics-dialog"
        className="metrics-panel"
        hidden={!open}
        aria-labelledby="metrics-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && choice) setOpen(false)
        }}
      >
        <h2 id="metrics-title" ref={heading} tabIndex={-1}>Métricas do site</h2>
        <p>Posso usar o Google Analytics para entender quais conteúdos são mais úteis. Nome, telefone, e-mail e mensagens do WhatsApp ficam fora das métricas.</p>
        <div className="metrics-panel__actions">
          <button type="button" onClick={() => choose('denied')}>Não permitir</button>
          <button type="button" onClick={() => choose('granted')}>Permitir métricas</button>
        </div>
        {choice && <small>Preferência atual: {choice === 'granted' ? 'permitido' : 'não permitido'}</small>}
      </aside>
    </div>
  )
}
