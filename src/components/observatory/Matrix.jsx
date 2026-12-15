import { useEffect, useId, useRef, useState } from 'react'
import ActionLink from '../content/ActionLink.jsx'
import { Diagram, Icon } from './Marks.jsx'

export default function Matrix({ entries, heading, label, id }) {
  const [peek, setPeek] = useState(null)
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)
  const opener = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    if (selected && !element.open) element.showModal()
  }, [selected])

  return (
    <section id={id} className="wrap matrix framed" tabIndex={-1} aria-label={label}>
      <div className="matrix__cells" onPointerLeave={() => setPeek(null)}>
        <div className="matrix__art" aria-hidden="true">
          <Diagram key={peek?.title} type={peek?.art || 'cross'} />
        </div>
        {entries.map((entry) => (
          <button
            type="button"
            key={entry.title}
            aria-haspopup="dialog"
            data-current={peek === entry}
            onPointerEnter={(event) => { if (event.pointerType !== 'touch') setPeek(entry) }}
            onFocus={() => setPeek(entry)}
            onBlur={() => setPeek(null)}
            onClick={(event) => {
              opener.current = event.currentTarget
              setSelected(entry)
            }}
          >
            <span>{entry.short || entry.title}</span>
            <Icon type="external" size={15} />
          </button>
        ))}
      </div>
      <div className="matrix__caption">
        <p className="micro">{label}</p>
        <h2>{heading}</h2>
        <p className="matrix__caption-detail" aria-hidden="true">{peek?.kicker || peek?.type || ''}</p>
      </div>
      <dialog
        ref={dialog}
        className="detail-dialog framed"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect()
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current.close()
          }
        }}
        onClose={() => {
          setSelected(null)
          opener.current?.focus({ preventScroll: true })
        }}
      >
        {selected && (
          <>
            <button type="button" className="control-square detail-dialog__close" aria-label="Fechar detalhes" onClick={() => dialog.current.close()}>
              <Icon type="close" />
            </button>
            <div className="detail-dialog__art"><Diagram type={selected.art} /></div>
            <div className="detail-dialog__copy">
              {selected.type && <p className="micro">{selected.type}</p>}
              <h3 id={titleId}>{selected.title}</h3>
              {selected.kicker && <p className="detail-dialog__kicker">{selected.kicker}</p>}
              <p>{selected.text}</p>
              {selected.links?.length
                ? selected.links.map(({ href, cta }) => <ActionLink key={href} href={href}>{cta}</ActionLink>)
                : selected.href && <ActionLink href={selected.href}>{selected.cta}</ActionLink>}
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
