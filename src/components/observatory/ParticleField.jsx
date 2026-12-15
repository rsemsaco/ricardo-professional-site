import { useEffect, useRef } from 'react'
import { createParticleRenderer } from '../../motion/particle-renderer.js'

export default function ParticleField({ mode, paused }) {
  const mount = useRef(null)
  const engine = useRef(null)
  const state = useRef({ mode: mode === 'data' ? 1 : 0, paused })

  useEffect(() => {
    const node = mount.current
    const renderer = createParticleRenderer()
    if (!renderer) return undefined

    const { canvas } = renderer
    node.append(canvas)
    node.dataset.renderer = renderer.name

    const frameState = { mode: state.current.mode, elapsed: 0, x: 0, y: 0, progress: 0 }
    const cursor = { x: 0, y: 0 }
    let visible = true
    let raf = 0
    let last = 0

    const draw = () => renderer.draw(frameState)
    const animate = (now) => {
      raf = 0
      if (renderer.name === 'canvas2d' && last && now - last < 30) {
        start()
        return
      }
      const step = last ? Math.min((now - last) / 1000, .05) : 0
      last = now
      const ease = 1 - Math.exp(-step * 5)
      frameState.elapsed += step
      frameState.mode += (state.current.mode - frameState.mode) * ease
      frameState.x += (cursor.x - frameState.x) * ease
      frameState.y += (cursor.y - frameState.y) * ease
      frameState.progress = Math.max(0, Math.min(window.scrollY / Math.max(node.clientHeight, 1), 1))
      draw()
      start()
    }

    const start = () => {
      if (!raf && visible && !document.hidden && !state.current.paused) raf = requestAnimationFrame(animate)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }
    const refresh = () => {
      if (state.current.paused) {
        stop()
        frameState.mode = state.current.mode
        frameState.x = 0
        frameState.y = 0
        frameState.progress = 0
        draw()
      } else {
        start()
      }
    }
    engine.current = refresh

    const resize = () => {
      const w = Math.max(node.clientWidth, 1)
      const h = Math.max(node.clientHeight, 1)
      const ratio = Math.min(window.devicePixelRatio || 1, renderer.name === 'webgl' ? 1.5 : 1, 1760 / w, 1280 / h)
      canvas.width = Math.max(1, Math.round(w * ratio))
      canvas.height = Math.max(1, Math.round(h * ratio))
      renderer.resize(ratio)
      draw()
    }

    const hero = node.parentElement
    const move = (event) => {
      if (event.pointerType !== 'mouse' || state.current.paused) return
      cursor.x = (event.clientX / window.innerWidth - .5) * 2
      cursor.y = (event.clientY / window.innerHeight - .5) * 2
    }
    const reset = () => { cursor.x = 0; cursor.y = 0 }
    const visibility = () => { if (document.hidden) stop(); else refresh() }

    const onIntersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) refresh()
      else stop()
    })
    const onResize = new ResizeObserver(resize)
    onIntersection.observe(node)
    onResize.observe(node)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', visibility)
    resize()
    refresh()

    return () => {
      stop()
      onIntersection.disconnect()
      onResize.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', visibility)
      renderer.dispose()
      canvas.remove()
      engine.current = null
    }
  }, [])

  useEffect(() => {
    state.current = { mode: mode === 'data' ? 1 : 0, paused }
    engine.current?.()
  }, [mode, paused])

  return <div className="particle-field" ref={mount} aria-hidden="true" />
}
