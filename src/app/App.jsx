import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import SiteShell from '../components/layout/SiteShell.jsx'
import DataPage from '../pages/DataPage.jsx'
import PsychologyPage from '../pages/PsychologyPage.jsx'
import { siteConfig } from '../data/siteConfig.js'
import { getModeFromPath, getModePath, isKnownModePath, MODES } from './router.js'

function setMeta(selector, attribute, value) {
  const element = document.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function updateDocumentMeta(mode) {
  const isPsychology = mode === MODES.psychology
  const title = isPsychology
    ? 'Ricardo Maggessi | Psicologia, Saúde e FAP'
    : 'Ricardo Maggessi | Dados, Automação & Tecnologia'
  const description = isPsychology
    ? 'Ricardo Maggessi — formação em Psicologia pela USP, FAP, experiência clínica supervisionada, Psicologia Hospitalar, pesquisa e saúde.'
    : 'Ricardo Maggessi — análise de dados e negócios, pesquisa, automações, saúde, tecnologia, IA aplicada e desenvolvimento de soluções.'
  const canonical = `${window.location.origin}${getModePath(mode)}`
  const imagePath = isPsychology ? siteConfig.media.psychologyProfile : siteConfig.media.dataProfile
  const socialImage = `${window.location.origin}${import.meta.env.BASE_URL}${imagePath.replace(/^\/+/, '')}`

  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[name="theme-color"]', 'content', '#BC2823')
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', canonical)
  setMeta('meta[property="og:image"]', 'content', socialImage)
  setMeta('meta[name="twitter:title"]', 'content', title)
  setMeta('meta[name="twitter:description"]', 'content', description)
  setMeta('meta[name="twitter:image"]', 'content', socialImage)

  const canonicalLink = document.querySelector('link[rel="canonical"]')
  if (canonicalLink) canonicalLink.setAttribute('href', canonical)
}

export default function App() {
  const [mode, setMode] = useState(() => getModeFromPath())
  useEffect(() => {
    if (!isKnownModePath()) {
      const { search, hash } = window.location
      window.history.replaceState(null, '', `${getModePath(MODES.psychology)}${search}${hash}`)
    }

    const handlePopState = () => setMode(getModeFromPath())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    updateDocumentMeta(mode)

    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
  }, [mode])

  const navigateToMode = (nextMode) => {
    if (nextMode === mode) return

    const update = () => {
      window.history.pushState(null, '', getModePath(nextMode))
      flushSync(() => setMode(nextMode))
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (document.startViewTransition && !reducedMotion) {
      const transition = document.startViewTransition(update)
      transition.ready.catch(() => {})
    } else {
      update()
    }
  }

  return (
    <SiteShell mode={mode} onModeChange={navigateToMode}>
      {mode === MODES.psychology ? <PsychologyPage /> : <DataPage />}
    </SiteShell>
  )
}
