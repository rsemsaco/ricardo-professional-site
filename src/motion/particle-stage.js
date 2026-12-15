import { createParticleRenderer } from './particle-renderer.js'

export function createParticleStage() {
  const frame = { mode: 1, elapsed: 0, x: 0, y: 0, progress: 0 }
  const cursor = { x: 0, y: 0 }
  let renderer
  let hero
  let overlay
  let detachObservers
  let visible = true
  let paused = false
  let raf = 0
  let last = 0
  let bridgeLast = 0
  let bridgeFrame

  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
    last = 0
  }

  const draw = () => renderer?.draw(frame)

  const resize = () => {
    const target = overlay || hero
    if (!target || !renderer) return
    const { canvas } = renderer
    const w = Math.max(target.clientWidth, 1)
    const h = Math.max(target.clientHeight, 1)
    const ratio = Math.min(window.devicePixelRatio || 1, renderer.name === 'webgl' ? 1.5 : 1, 1760 / w, 1280 / h)
    const width = Math.max(1, Math.round(w * ratio))
    const height = Math.max(1, Math.round(h * ratio))
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    renderer.resize(ratio)
    draw()
  }

  const release = () => {
    stop()
    if (!renderer) return
    renderer.canvas.removeEventListener('webglcontextlost', useCanvas)
    renderer.canvas.remove()
    renderer.dispose()
    renderer = null
  }

  function useCanvas(event) {
    event.preventDefault()
    release()
    renderer = createParticleRenderer(true)
    moveToActiveHost()
    if (overlay && bridgeFrame) renderBridge(bridgeFrame, performance.now(), true)
    refresh()
  }

  function moveToActiveHost() {
    const target = overlay || hero
    if (!target) return
    if (!renderer) renderer = createParticleRenderer()
    if (!renderer) return

    if (renderer.canvas.parentElement !== target) {
      target.append(renderer.canvas)
      target.dataset.renderer = renderer.name
      renderer.canvas.addEventListener('webglcontextlost', useCanvas)
    }
    resize()
  }

  const advance = (now) => {
    raf = 0
    if (renderer?.name === 'canvas2d' && last && now - last < 30) {
      start()
      return
    }
    const step = last ? Math.min((now - last) / 1000, .05) : 0
    last = now
    const ease = 1 - Math.exp(-step * 5)
    frame.elapsed += step
    frame.x += (cursor.x - frame.x) * ease
    frame.y += (cursor.y - frame.y) * ease
    frame.progress = Math.max(0, Math.min(window.scrollY / Math.max(hero.clientHeight, 1), 1))
    draw()
    start()
  }

  const start = () => {
    if (!raf && !overlay && hero && renderer && visible && !document.hidden && !paused) {
      raf = requestAnimationFrame(advance)
    }
  }

  function refresh() {
    if (paused && !overlay) {
      stop()
      frame.x = 0
      frame.y = 0
      frame.progress = 0
      draw()
    } else {
      start()
    }
  }

  function attachHero(node) {
    hero = node
    visible = true
    const surface = node.parentElement
    const move = (event) => {
      if (event.pointerType !== 'mouse' || paused) return
      cursor.x = (event.clientX / window.innerWidth - .5) * 2
      cursor.y = (event.clientY / window.innerHeight - .5) * 2
    }
    const reset = () => { cursor.x = 0; cursor.y = 0 }
    const visibility = () => { if (document.hidden) stop(); else refresh() }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) refresh()
      else stop()
    })
    const sizes = new ResizeObserver(() => { if (!overlay) resize() })
    intersection.observe(node)
    sizes.observe(node)
    surface.addEventListener('pointermove', move, { passive: true })
    surface.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', visibility)
    detachObservers = () => {
      intersection.disconnect()
      sizes.disconnect()
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', visibility)
    }
    if (!overlay) moveToActiveHost()
    refresh()

    return () => {
      detachObservers?.()
      detachObservers = null
      hero = null
      if (!overlay) release()
    }
  }

  function renderBridge(values, now, force = false) {
    if (!renderer) return
    const delta = bridgeLast ? now - bridgeLast : 0
    if (!force && renderer.name === 'canvas2d' && bridgeLast && delta < 29) return
    bridgeLast = now
    bridgeFrame = values
    frame.elapsed += Math.min(delta / 1000, .065)
    frame.x *= .88
    frame.y *= .88
    frame.progress = 0
    frame.bridge = values
    draw()
  }

  return {
    attachHero,
    setPaused(value) {
      paused = value
      refresh()
    },
    begin(node, initialFrame) {
      overlay = node
      stop()
      bridgeLast = 0
      frame.progress = 0
      frame.bridge = initialFrame
      moveToActiveHost()
      return Boolean(renderer)
    },
    renderBridge,
    resize,
    finish() {
      overlay = null
      bridgeFrame = null
      frame.bridge = undefined
      frame.progress = 0
      if (hero) {
        moveToActiveHost()
        refresh()
      } else {
        release()
        frame.x = 0
        frame.y = 0
      }
    },
  }
}
