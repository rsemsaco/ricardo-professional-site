import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { ANALYTICS_EVENTS, trackEvent } from '../analytics/ga4.js'
import { getModeFromPath, getModePath } from '../app/router.js'
import { siteConfig } from '../data/siteConfig.js'
import { easeBetween, mix } from './filaments.js'

const preparation = new Map()

function prepare(mode) {
  if (!preparation.has(mode)) {
    const fonts = mode === 'psychology'
      ? ['600 24px Geist', '400 16px "Atkinson Hyperlegible Next"']
      : ['400 24px Inter', '400 16px "IBM Plex Mono"']
    const promises = fonts.map((font) => document.fonts.load(font))
    if (mode === 'psychology') {
      const photo = new Image()
      photo.src = import.meta.env.BASE_URL + siteConfig.media.psychologyProfile
      promises.push(photo.decode())
    }
    preparation.set(mode, Promise.allSettled(promises))
  }
  return preparation.get(mode)
}

async function prepareForDeparture(mode) {
  let deadline
  try {
    await Promise.race([prepare(mode), new Promise((resolve) => { deadline = setTimeout(resolve, 240) })])
  } finally {
    clearTimeout(deadline)
  }
}

function choreography(time, toData) {
  const ramp = (start, end) => easeBetween(start, end, time)
  return toData ? {
    dark: ramp(.09, .58) * (1 - ramp(.69, .99)),
    blue: .38 * ramp(.08, .26) * (1 - ramp(.38, .65)),
    departure: ramp(.09, .54),
    points: {
      merge: ramp(.42, .92),
      trace: mix(-.13, 1.18, ramp(.025, .47)),
      light: 1,
      visible: ramp(.015, .21),
    },
  } : {
    dark: ramp(.02, .47) * (1 - ramp(.58, .96)),
    blue: .91 * ramp(.38, .61) * (1 - ramp(.69, .99)),
    departure: ramp(.06, .50),
    points: {
      merge: 1 - ramp(.09, .61),
      trace: mix(1.17, .1, ramp(.76, 1)),
      light: 1,
      visible: 1 - ramp(.77, .99),
    },
  }
}

export function useExperienceTransition({ mode, paused, stage, setExperience }) {
  const surface = useRef(null)
  const layer = useRef(null)
  const field = useRef(null)
  const job = useRef(null)
  const activations = useRef(0)
  const current = useRef(mode)
  const motionPaused = useRef(paused)
  current.current = mode
  motionPaused.current = paused

  const reset = () => {
    if (!job.current) return
    cancelAnimationFrame(job.current.animation)
    if (job.current.running) {
      stage.finish()
      if (layer.current) {
        layer.current.hidden = true
        delete layer.current.dataset.fallback
      }
      if (surface.current) {
        surface.current.inert = false
        delete surface.current.dataset.bridge
        surface.current.style.removeProperty('--departure')
      }
    }
    job.current = null
  }

  const update = (next, animateEntry) => {
    window.history.pushState(null, '', getModePath(next))
    flushSync(() => setExperience({ mode: next, animateEntry }))
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const focusDestination = () => {
    surface.current?.querySelector('nav[aria-label="Alternar área profissional"] [aria-current="page"]')?.focus({ preventScroll: true })
  }

  const settle = () => {
    const pending = job.current
    if (!pending) return
    if (!pending.committed) update(pending.target, false)
    reset()
    if (pending.restoreFocus) focusDestination()
  }

  useEffect(() => {
    const onPop = () => {
      reset()
      setExperience({ mode: getModeFromPath(), animateEntry: false })
    }
    const onVisibility = () => { if (document.hidden && job.current?.running) settle() }
    const onResize = () => { if (job.current?.running) stage.resize() }
    const onWheel = (event) => { if (job.current?.running) event.preventDefault() }
    const onKey = (event) => {
      if (!job.current?.running) return
      if (event.key === 'Escape') {
        event.preventDefault()
        settle()
      } else if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        event.preventDefault()
      }
    }
    window.addEventListener('popstate', onPop)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      reset()
    }
  }, [stage, setExperience])

  useEffect(() => {
    if (paused && job.current?.running) settle()
  }, [paused])

  useEffect(() => {
    const id = window.setTimeout(() => prepare(mode === 'data' ? 'psychology' : 'data'), 450)
    return () => clearTimeout(id)
  }, [mode])

  const navigate = async (target) => {
    const from = current.current
    if (target === from || job.current) return
    const pending = {
      target, animation: 0, committed: false, running: false,
      restoreFocus: Boolean(document.activeElement?.closest('nav[aria-label="Alternar área profissional"]')),
    }
    job.current = pending
    trackEvent(ANALYTICS_EVENTS.modeSwitch, { mode_from: from, mode_to: target })
    await prepareForDeparture(target)
    if (job.current !== pending) return

    if (motionPaused.current || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle()
      return
    }

    const toData = target === 'data'
    const repeated = activations.current++ > 0
    const duration = repeated ? 1320 : (toData ? 1710 : 1550)
    const handoff = toData ? .62 : .56
    const canvas = stage
    pending.running = true
    surface.current.inert = true
    surface.current.dataset.bridge = 'departing'
    layer.current.hidden = false
    layer.current.dataset.direction = toData ? 'data' : 'psychology'
    layer.current.style.setProperty('--bridge-dark', '0')
    layer.current.style.setProperty('--bridge-blue', '0')
    layer.current.style.setProperty('--bridge-trace', '0')
    layer.current.style.setProperty('--bridge-wires', '0')
    if (!canvas.begin(field.current, choreography(0, toData).points)) layer.current.dataset.fallback = 'true'

    let start
    const animate = (now) => {
      if (job.current !== pending) return
      start ??= now
      const time = Math.min((now - start) / duration, 1)
      const state = choreography(time, toData)
      const overlay = layer.current
      overlay.style.setProperty('--bridge-dark', state.dark)
      overlay.style.setProperty('--bridge-blue', state.blue)
      overlay.style.setProperty('--bridge-trace', Math.min(1, Math.max(0, state.points.trace)))
      overlay.style.setProperty('--bridge-wires', state.points.visible * (1 - state.points.merge))
      surface.current.style.setProperty('--departure', state.departure)
      canvas.renderBridge(state.points, now, time === 1)

      if (time >= handoff && !pending.committed) {
        pending.committed = true
        surface.current.dataset.bridge = 'arriving'
        update(target, true)
      }
      if (time < 1) {
        pending.animation = requestAnimationFrame(animate)
      } else {
        reset()
        if (pending.restoreFocus) focusDestination()
      }
    }
    pending.animation = requestAnimationFrame(animate)
  }

  return { navigate, surface, layer, field }
}
