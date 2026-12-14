import { useEffect, useRef, useState } from 'react'
import {
  getAnalyticsConsent,
  openAnalyticsPreferences,
  setAnalyticsConsent,
} from '../../analytics/ga4.js'

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(getAnalyticsConsent)
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null)
  const [reviewing, setReviewing] = useState(false)
  const heading = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    const handlePreferences = () => {
      setReviewing(true)
      setOpen(true)
    }
    window.addEventListener('rm:analytics-preferences', handlePreferences)
    return () => window.removeEventListener('rm:analytics-preferences', handlePreferences)
  }, [])

  useEffect(() => {
    if (reviewing) {
      const target = open ? heading : trigger
      target.current?.focus({ preventScroll: true })
    }
  }, [open, reviewing])

  const choose = (value) => {
    setAnalyticsConsent(value)
    setChoice(value)
    setOpen(false)
  }

  if (!open) {
    return (
      <button
        ref={trigger}
        type="button"
        className="analytics-preferences-link"
        onClick={openAnalyticsPreferences}
        aria-label="Revisar preferência de métricas"
      >
        Métricas
      </button>
    )
  }

  return (
    <aside
      className="analytics-consent"
      aria-labelledby="analytics-consent-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && reviewing && choice) setOpen(false)
      }}
    >
      <h2 id="analytics-consent-title" ref={heading} tabIndex={-1}>Métricas do site</h2>
      <p>
        Posso usar o Google Analytics para entender quais áreas e conteúdos são mais úteis. Não envio nome, telefone, e-mail ou texto das mensagens do WhatsApp.
      </p>
      <div className="analytics-consent__actions">
        <button type="button" onClick={() => choose('denied')}>Não permitir</button>
        <button type="button" className="analytics-consent__accept" onClick={() => choose('granted')}>Permitir métricas</button>
      </div>
      {choice && <p className="analytics-consent__current">Preferência atual: {choice === 'granted' ? 'permitido' : 'não permitido'}</p>}
    </aside>
  )
}
