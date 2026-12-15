import { useEffect, useLayoutEffect, useState } from 'react'
import PsychologyShell from '../components/psychology/SiteShell.jsx'
import { ConsentProvider } from '../components/analytics/ConsentState.jsx'
import { useExperienceTransition } from '../motion/use-experience-transition.js'
import { createParticleStage } from '../motion/particle-stage.js'
import ExperienceBridge from '../motion/ExperienceBridge.jsx'
import Hero from '../components/observatory/Hero.jsx'
import SiteShell from '../components/layout/SiteShell.jsx'
import DataPage from '../pages/DataPage.jsx'
import PsychologyPage from '../pages/PsychologyPage.jsx'
import { siteConfig } from '../data/siteConfig.js'
import { getModeFromPath, getModePath, isKnownModePath, MODES } from './router.js'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function setMeta(selector, attribute, value) {
  const element = document.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function updateDocumentMeta(mode) {
  const isPsychology = mode === MODES.psychology
  const title = isPsychology
    ? 'Ricardo Maggessi — Psicologia, FAP e Ciência'
    : 'Ricardo Maggessi | Dados, Automação & Tecnologia'
  const description = isPsychology
    ? 'Conheça a trajetória de Ricardo Maggessi na Psicologia pela USP, sua formação clínica em FAP, experiência hospitalar e pesquisa científica.'
    : 'Ricardo Maggessi — análise de dados e negócios, pesquisa, automações, saúde, tecnologia, IA aplicada e desenvolvimento de soluções.'
  const canonical = new URL(isPsychology ? 'psicologia' : 'dados', siteConfig.deployment.githubPagesUrl).href
  const imagePath = isPsychology ? siteConfig.media.psychologyProfile : siteConfig.media.dataProfile
  const socialImage = new URL(imagePath, siteConfig.deployment.githubPagesUrl).href

  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[name="theme-color"]', 'content', isPsychology ? '#2855A6' : '#000000')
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
  const [experience, setExperience] = useState(() => ({ mode: getModeFromPath(), animateEntry: false }))
  const [stage] = useState(createParticleStage)
  const { mode, animateEntry } = experience
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion)
  const [motionPaused, setMotionPaused] = useState(false)
  const paused = motionPaused || reducedMotion
  const { navigate, surface, layer, field } = useExperienceTransition({ mode, paused, stage, setExperience })

  useEffect(() => {
    if (!isKnownModePath()) {
      const { search, hash } = window.location
      window.history.replaceState(null, '', `${getModePath(MODES.psychology)}${search}${hash}`)
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const changeMotion = (event) => setReducedMotion(event.matches)
    media.addEventListener('change', changeMotion)
    return () => {
      media.removeEventListener('change', changeMotion)
    }
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.experience = mode
    updateDocumentMeta(mode)
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
  }, [mode])

  return (
    <ConsentProvider>
      <div className="experience-surface" ref={surface}>
        {mode === MODES.psychology ? (
          <PsychologyShell mode={mode} onModeChange={navigate}><PsychologyPage /></PsychologyShell>
        ) : (
          <SiteShell mode={mode} paused={paused} onModeChange={navigate}>
            <Hero stage={stage} animateEntry={animateEntry} paused={paused} reducedMotion={reducedMotion}
              onToggle={() => setMotionPaused((value) => !value)} />
            <DataPage />
          </SiteShell>
        )}
      </div>
      <ExperienceBridge layer={layer} field={field} />
    </ConsentProvider>
  )
}
