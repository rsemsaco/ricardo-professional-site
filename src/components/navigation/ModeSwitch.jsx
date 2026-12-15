import { getModePath, MODES } from '../../app/router.js'

const modes = [
  [MODES.psychology, 'Psicologia'],
  [MODES.data, 'Dados'],
]

export default function ModeSwitch({ mode, onModeChange }) {
  const handleClick = (event, nextMode) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (mode !== nextMode) onModeChange(nextMode)
  }

  const className = mode === MODES.psychology ? 'experience-switch' : 'mode-switch micro'
  return (
    <nav className={className} aria-label="Alternar área profissional" data-mode={mode}>
      {modes.map(([option, label]) => (
        <a key={option} href={getModePath(option)} aria-current={mode === option ? 'page' : undefined} onClick={(event) => handleClick(event, option)}>{label}</a>
      ))}
    </nav>
  )
}
