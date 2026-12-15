import { openAnalyticsPreferences } from '../../analytics/ga4.js'
import { useConsentControls } from '../analytics/ConsentState.jsx'
import Icon from './Icon.jsx'

export default function AnalyticsConsent() {
  const { choice, open, setOpen, choose, heading, trigger } = useConsentControls()

  return (
    <div className="metrics">
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="metrics-dialog" onClick={openAnalyticsPreferences}>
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
