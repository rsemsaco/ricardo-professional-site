import { useEffect, useRef } from 'react'
import { Icon, Signal } from './Marks.jsx'

export function SectionTitle({ label, children, mark = false }) {
  return (
    <div className={`section-title ${mark ? 'section-title--marked' : ''}`}>
      {mark && <Signal />}
      <div>
        {label && <p className="micro section-title__label">{label}</p>}
        <h2>{children}</h2>
      </div>
    </div>
  )
}

export function Statement({ id, label, words, children }) {
  const heading = useRef(null)

  useEffect(() => {
    const line = heading.current
    const parts = Array.from(line.children)
    const measure = () => {
      const widths = parts.map((part) => part.offsetWidth)
      const gap = Math.round(parseFloat(getComputedStyle(line).fontSize) * .2)
      let cursor = (line.clientWidth - widths.reduce((sum, width) => sum + width, 0) - gap * (parts.length - 1)) / 2
      const measurements = parts.map((part, index) => {
        const displacement = cursor - part.offsetLeft
        cursor += widths[index] + gap
        return displacement
      })
      parts.forEach((part, index) => part.style.setProperty('--compact-offset', `${measurements[index]}px`))
    }

    const observer = new ResizeObserver(measure)
    observer.observe(line)
    parts.forEach((part) => observer.observe(part))
    measure()
    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} className="wrap statement" tabIndex={-1}>
      <p className="micro statement__label">{label}</p>
      <h2 className="statement__words" ref={heading} aria-label={words.join(' ')}>
        {words.map((word, index) => <span key={word} className={index === words.length - 1 ? 'accent' : undefined}>{word}</span>)}
      </h2>
      <div className="statement__body">{children}</div>
    </section>
  )
}

export function Accordion({ entries }) {
  return (
    <div className="accordion">
      {entries.map(({ title, text, children }) => (
        <details key={title}>
          <summary><span>{title}</span><Icon type="plus" size={17} /></summary>
          <div className="accordion__body">{text && <p>{text}</p>}{children}</div>
        </details>
      ))}
    </div>
  )
}
