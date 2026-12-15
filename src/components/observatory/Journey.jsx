import { useRef, useState } from 'react'
import ActionLink from '../content/ActionLink.jsx'
import { Diagram, Icon } from './Marks.jsx'
import { SectionTitle } from './Editorial.jsx'

const portraits = {
  data: ['images/data/ricardo-data-observatorio.webp', 'Ricardo Maggessi com um microfone em evento profissional', 940, 1175],
}

function SlideImage({ slide }) {
  if (!slide.portrait) return <Diagram type={slide.art} />

  const [source, alt, width, height] = portraits[slide.portrait]
  return <img src={import.meta.env.BASE_URL + source} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
}

export default function Journey({ id, label, title, slides }) {
  const [current, setCurrent] = useState(1)
  const start = useRef(null)

  const shift = (step) => setCurrent((index) => (index + step + slides.length) % slides.length)

  return (
    <section className="journey" id={id} tabIndex={-1} aria-roledescription="carrossel" aria-label={label}>
      <div className="wrap"><SectionTitle label={label} mark>{title}</SectionTitle></div>
      <div
        className="journey__viewport"
        onPointerDown={(event) => {
          if (event.pointerType === 'mouse' || event.target.closest('a')) return
          start.current = { x: event.clientX, y: event.clientY }
        }}
        onPointerUp={(event) => {
          if (!start.current) return
          const x = start.current.x - event.clientX
          const y = start.current.y - event.clientY
          if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y) * 1.2) shift(Math.sign(x))
          start.current = null
        }}
        onPointerCancel={() => { start.current = null }}
      >
        <div className="journey__track" style={{ '--current-slide': current }}>
          {slides.map((slide, index) => (
            <figure key={slide.title} className="journey__slide" data-active={index === current} aria-hidden={index !== current}>
              <div className="journey__frame framed"><SlideImage slide={slide} /></div>
              <figcaption>
                <p className="micro">{slide.label}</p>
                <h3>{slide.title}</h3>
                <p>{slide.text}</p>
                {index === current && slide.link && <ActionLink href={slide.link.href}>{slide.link.label}</ActionLink>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="journey__controls">
        <button className="control-square" type="button" aria-label="Quadro anterior" onClick={() => shift(-1)}><Icon type="left" /></button>
        {slides.map((slide, index) => (
          <button className="journey__dot" key={slide.title} type="button" aria-label={`Mostrar ${slide.title}`}
            aria-current={index === current ? 'true' : undefined} onClick={() => setCurrent(index)}><span /></button>
        ))}
        <button className="control-square" type="button" aria-label="Próximo quadro" onClick={() => shift(1)}><Icon type="right" /></button>
        <span className="sr-only" aria-live="polite">{slides[current].title}</span>
      </div>
    </section>
  )
}
