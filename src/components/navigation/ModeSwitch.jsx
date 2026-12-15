import { ANALYTICS_EVENTS, trackEvent } from '../../analytics/ga4.js'
import { getModePath, MODES } from '../../app/router.js'

const options = [
  [MODES.psychology, 'Psicologia'],
  [MODES.data, 'Dados'],
]

export default function ModeSwitch({ mode, onModeChange }) {
  const handleClick = (event, nextMode) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (mode === nextMode) return

    trackEvent(ANALYTICS_EVENTS.modeSwitch, { mode_from: mode, mode_to: nextMode })
    onModeChange(nextMode)
  }

  return (
    <nav className="experience-switch" aria-label="Alternar área profissional" data-mode={mode}>
      {options.map(([option, label]) => (
        <a key={option} href={getModePath(option)} aria-current={mode === option ? 'page' : undefined} onClick={(event) => handleClick(event, option)}>
          {label}
        </a>
      ))}
    </nav>
  )
}
