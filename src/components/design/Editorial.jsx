import { useId, useState } from 'react'
import Icon from './Icon.jsx'

export function Heading({ id, label, title, children }) {
  return (
    <div className="editorial-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p className="editorial-heading__description">{children}</p>}
    </div>
  )
}

export function DisclosureList({ items }) {
  return (
    <div className="disclosures">
      {items.map(({ title, text, children }) => (
        <details key={title}>
          <summary>{title}<Icon name="plus" /></summary>
          <div className="disclosures__answer">{text && <p>{text}</p>}{children}</div>
        </details>
      ))}
    </div>
  )
}

export function Selection({ items, label, children, className = '', numbered = false }) {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const panelId = `${id}-panel`

  const handleKey = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }
    const destination = {
      Home: 0,
      End: items.length - 1,
    }
    if (!(event.key in step) && !(event.key in destination)) return
    event.preventDefault()
    const next = destination[event.key] ?? (selected + step[event.key] + items.length) % items.length
    setSelected(next)
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus()
  }

  return (
    <div className={`selection ${className}`}>
      <div className="selection__tabs" role="tablist" aria-label={label} onKeyDown={handleKey}>
        {items.map((item, index) => (
          <button
            key={item.title}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            tabIndex={index === selected ? 0 : -1}
            aria-selected={index === selected}
            aria-controls={panelId}
            onClick={() => setSelected(index)}
          >
            {numbered && <span className="selection__number" aria-hidden="true">{item.index}</span>}
            <span>{item.tab || item.title}</span>
            <Icon name="arrow" size={18} />
          </button>
        ))}
      </div>
      <div className="selection__panel" id={panelId} role="tabpanel" aria-labelledby={`${id}-tab-${selected}`} tabIndex={0}>
        <div key={selected} className="selection__content">{children(items[selected], selected)}</div>
      </div>
    </div>
  )
}
