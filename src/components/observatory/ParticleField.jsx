import { useLayoutEffect, useRef } from 'react'

export default function ParticleField({ stage, paused }) {
  const mount = useRef(null)
  useLayoutEffect(() => stage.attachHero(mount.current), [stage])
  useLayoutEffect(() => stage.setPaused(paused), [stage, paused])
  return <div className="particle-field" ref={mount} aria-hidden="true" />
}
