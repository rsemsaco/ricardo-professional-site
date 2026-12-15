import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { getAnalyticsConsent, setAnalyticsConsent } from '../../analytics/ga4.js'

const ConsentContext = createContext(null)

export function ConsentProvider({ children }) {
  const [choice, setChoice] = useState(getAnalyticsConsent)
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null)
  const reviewing = useRef(false)

  useEffect(() => {
    const show = () => {
      reviewing.current = true
      setOpen(true)
    }
    window.addEventListener('rm:analytics-preferences', show)
    return () => window.removeEventListener('rm:analytics-preferences', show)
  }, [])

  const choose = (value) => {
    setAnalyticsConsent(value)
    setChoice(value)
    setOpen(false)
  }

  return <ConsentContext.Provider value={{ choice, open, setOpen, choose, reviewing }}>{children}</ConsentContext.Provider>
}

export function useConsentControls() {
  const { choice, open, setOpen, choose, reviewing } = useContext(ConsentContext)
  const heading = useRef(null)
  const trigger = useRef(null)
  const previouslyOpen = useRef(open)

  useEffect(() => {
    if (previouslyOpen.current !== open && reviewing.current) {
      const control = open ? heading : trigger
      control.current?.focus({ preventScroll: true })
    }
    previouslyOpen.current = open
  }, [open, reviewing])

  return { choice, open, setOpen, choose, heading, trigger }
}
