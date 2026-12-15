import { useState } from 'react'
import ActionLink from '../components/psychology/ActionLink.jsx'
import { DisclosureList, Heading, Selection } from '../components/psychology/Editorial.jsx'
import Hero, { PsychologyPortrait } from '../components/psychology/Hero.jsx'
import Icon from '../components/psychology/Icon.jsx'
import LineArt from '../components/psychology/LineArt.jsx'
import { psychologyContent as content } from '../data/psychologyContent.js'
import { siteConfig } from '../data/siteConfig.js'

export default function PsychologyPage() {
  const { bookingEnabled, crp, bookingMessageKey, pendingNotice } = siteConfig.psychology
  const canBook = bookingEnabled && Boolean(crp)
  const [researchPhotoUnavailable, setResearchPhotoUnavailable] = useState(false)

  return (
    <>
      <Hero
        mode="psychology"
        label="Psicologia · Psicoterapia Analítica Funcional"
        title={canBook ? content.hero.title : <>Psicologia que<br className="hero-desktop-break" /> acontece na relação.</>}
        text="Compreender nossas emoções, comportamentos e relações também é compreender nossa história. Minha trajetória na Psicologia reúne formação clínica pela USP, experiência hospitalar e pesquisa científica, com um olhar atento à singularidade de cada pessoa."
        primary={canBook ? { label: 'Agendar consulta', messageKey: bookingMessageKey } : { ...content.hero.secondaryCta, label: 'Conheça minha abordagem' }}
        secondary={canBook ? content.hero.secondaryCta : { label: 'Entenda a psicoterapia', href: '#atendimentos' }}
      >
        <PsychologyPortrait />
      </Hero>

      <section className="proof-band" aria-label="Experiência em números">
        <dl className="wrap proof-band__items">
          {content.experience.metrics.map(({ value, label }) => (
            <div key={value}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap editorial-section" id="abordagem" tabIndex={-1}>
        <div className="room blue-field">
          <Heading label="Minha abordagem" title="Comportamento. Contexto. Relação.">
            Na FAP, padrões das relações cotidianas podem aparecer na relação terapêutica. Percebê-los abre espaço para experimentar novas respostas.
          </Heading>
          <Selection items={content.fap.principles} label="Princípios da abordagem" className="room-selection" numbered>
            {(item, index) => (
              <div className="practice-scene">
                <LineArt kind="relation" className={`practice-scene__art practice-scene__art--${index}`} />
                <div className="practice-note">
                  <p className="eyebrow">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            )}
          </Selection>
        </div>
      </section>

      <section id="experiencia" className="wrap editorial-section split-section" tabIndex={-1}>
        <Heading label={content.clinicalTopics.eyebrow} title={content.clinicalTopics.title}>
          {content.clinicalTopics.intro}
        </Heading>
        <DisclosureList items={content.clinicalTopics.items} />
      </section>

      <div className="wrap">
        <figure className="statement">
          <Icon name="waves" size={38} />
          <blockquote>O que acontece nas nossas relações muitas vezes também aparece dentro da terapia.</blockquote>
          <LineArt kind="relation" className="statement__art" />
        </figure>
      </div>

      <section id="formacao" className="wrap editorial-section split-section" tabIndex={-1}>
        <Heading label={content.formation.eyebrow} title={content.formation.title}>
          {content.formation.intro}
        </Heading>
        <DisclosureList items={content.formation.cards.map(({ title, text, links }) => ({
          title,
          text,
          children: links?.length ? (
            <ul className="formation-evidence">
              {links.map(({ label, href }) => (
                <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
              ))}
            </ul>
          ) : null,
        }))} />
      </section>

      <section id="pesquisa" className="paper-section" aria-labelledby="research-heading" tabIndex={-1}>
        <div className={`wrap editorial-section split-section research-layout${researchPhotoUnavailable ? ' research-layout--without-photo' : ''}`}>
          {!researchPhotoUnavailable && (
            <figure className="research-portrait">
              <img
                src={import.meta.env.BASE_URL + 'images/psychology/ricardo-siicusp.webp'}
                alt={content.research.portrait.alt}
                width={1086}
                height={1448}
                loading="lazy"
                decoding="async"
                onError={() => setResearchPhotoUnavailable(true)}
              />
              <figcaption>{content.research.portrait.caption}</figcaption>
            </figure>
          )}
          <div className="research-copy">
            <div className="research-introduction">
              <Heading id="research-heading" label={content.research.eyebrow} title={content.research.title}>
                {content.research.intro}
              </Heading>
              <a className="research-profile-link" href={siteConfig.contact.social.lattes} target="_blank" rel="noreferrer">
                {content.research.profileLinkLabel} <Icon name="external" size={16} />
              </a>
            </div>
            <DisclosureList items={content.research.items.map(({ title, text, links }) => ({
              title,
              text,
              children: links?.length ? (
                <ul className="research-evidence">
                  {links.map(({ label, href }) => (
                    <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
                  ))}
                </ul>
              ) : null,
            }))} />
          </div>
        </div>
      </section>

      <section id="atendimentos" className="wrap editorial-section" tabIndex={-1}>
        <div className="closing-panel">
          {canBook ? (
            <>
              <Heading label={`Psicoterapia · CRP ${crp}`} title={content.finalCta.title}>{content.finalCta.text}</Heading>
              <ActionLink messageKey={bookingMessageKey}>Agendar consulta</ActionLink>
              <DisclosureList items={content.modalities.items} />
            </>
          ) : (
            <>
              <Heading label={content.therapy.eyebrow} title={content.therapy.title}>
                {content.therapy.intro}
              </Heading>
              <DisclosureList items={content.therapy.steps} />
              <div className="therapy-notice">
                <h3>{content.therapy.noticeTitle}</h3>
                <p>{pendingNotice}</p>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="wrap editorial-section split-section therapy-faq" id="perguntas-frequentes" aria-labelledby="therapy-faq-title" tabIndex={-1}>
        <Heading id="therapy-faq-title" title={content.therapy.faqTitle} />
        <DisclosureList items={content.therapy.faq} />
      </section>
    </>
  )
}
