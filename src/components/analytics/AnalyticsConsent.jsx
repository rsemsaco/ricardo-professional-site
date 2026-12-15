import { openAnalyticsPreferences } from '../../analytics/ga4.js'
import { useConsentControls } from './ConsentState.jsx'

export default function AnalyticsConsent() {
  const { choice, open, setOpen, choose, heading, trigger } = useConsentControls()

  return (
    <div className="analytics">
      {!open && (
        <button className="micro" ref={trigger} type="button" onClick={openAnalyticsPreferences}>Preferências de métricas</button>
      )}
      <aside className="analytics__panel framed" hidden={!open} aria-labelledby="analytics-title"
        onKeyDown={(event) => { if (event.key === 'Escape' && choice) setOpen(false) }}>
        <h2 id="analytics-title" ref={heading} tabIndex={-1}>Métricas do site</h2>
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
