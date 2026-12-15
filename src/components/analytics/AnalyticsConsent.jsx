import { useEffect, useRef, useState } from 'react'
import {
  getAnalyticsConsent,
  openAnalyticsPreferences,
  setAnalyticsConsent,
} from '../../analytics/ga4.js'

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(getAnalyticsConsent)
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null)
  const title = useRef(null)
  const trigger = useRef(null)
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
    const control = open ? title : trigger
    control.current?.focus({ preventScroll: true })
  }, [open])

  const choose = (value) => {
    setAnalyticsConsent(value)
    setChoice(value)
    setOpen(false)
  }

  return (
    <div className="analytics">
      {!open && (
        <button className="micro" ref={trigger} type="button" onClick={openAnalyticsPreferences}>Preferências de métricas</button>
      )}
      <aside className="analytics__panel framed" hidden={!open} aria-labelledby="analytics-title"
        onKeyDown={(event) => { if (event.key === 'Escape' && choice) setOpen(false) }}>
        <h2 id="analytics-title" ref={title} tabIndex={-1}>Métricas do site</h2>
        <p>O Google Analytics ajuda a entender quais conteúdos são mais úteis. Nome, telefone, e-mail e mensagens do WhatsApp ficam fora das métricas.</p>
        <div className="analytics__actions">
          <button className="action-link action-link--quiet" type="button" onClick={() => choose('denied')}>Não permitir</button>
          <button className="action-link" type="button" onClick={() => choose('granted')}>Permitir métricas</button>
        </div>
        {choice && <p className="micro">Preferência atual · {choice === 'granted' ? 'Permitido' : 'Não permitido'}</p>}
      </aside>
    </div>
  )
}
