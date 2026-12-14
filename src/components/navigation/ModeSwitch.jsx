import { ANALYTICS_EVENTS, trackEvent } from '../../analytics/ga4.js'
import { getModePath, MODES } from '../../app/router.js'

const options = [
  { mode: MODES.psychology, label: 'Psicologia' },
  { mode: MODES.data, label: 'Dados' },
]

export default function ModeSwitch({ mode, onModeChange }) {
  const handleClick = (event, nextMode) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()

    if (nextMode !== mode) {
      trackEvent(ANALYTICS_EVENTS.modeSwitch, {
        mode_from: mode,
        mode_to: nextMode,
      })
    }

    onModeChange(nextMode)
  }

  return (
    <nav className="mode-switch" aria-label="Alternar área profissional">
      {options.map((option) => (
        <a
          key={option.mode}
          className="mode-switch__option"
          href={getModePath(option.mode)}
          aria-current={mode === option.mode ? 'page' : undefined}
          onClick={(event) => handleClick(event, option.mode)}
        >
          {option.label}
        </a>
      ))}
    </nav>
  )
}
