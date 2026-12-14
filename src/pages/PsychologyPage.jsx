import ActionLink from '../components/content/ActionLink.jsx'
import SectionHeader from '../components/content/SectionHeader.jsx'
import ProfilePortrait from '../components/media/ProfilePortrait.jsx'
import FoundationHero from '../sections/FoundationHero.jsx'
import { psychologyContent as content } from '../data/psychologyContent.js'
import { siteConfig } from '../data/siteConfig.js'

export default function PsychologyPage() {
  const { bookingEnabled: canBook, bookingMessageKey, crp, pendingNotice } = siteConfig.psychology
  const bookingEnabled = canBook && Boolean(crp)
  const credential = crp
    ? `Ricardo Maggessi · Psicólogo · CRP ${crp}`
    : 'Psicologia USP · FAP · Saúde e contexto hospitalar'

  const hero = bookingEnabled
    ? content.hero
    : {
        ...content.hero,
        title: 'Psicologia que acontece na relação.',
        description:
          'Minha trajetória em Psicologia conecta formação clínica supervisionada em FAP, experiência hospitalar, pesquisa e uma leitura contextual do comportamento humano.',
      }

  return (
    <div className="experience-page">
      <div className="page-container">
        <FoundationHero
          {...hero}
          mode="psychology"
          portrait={(
            <ProfilePortrait
              mode="psychology"
              label="Ricardo · Psicologia"
              path="images/psychology/ricardo-psychology-editorial.webp"
              id="psychology-profile"
              aboveFold
            />
          )}
          primaryAction={{
            label: bookingEnabled ? 'Agendar consulta' : 'Psicoterapia — em breve',
            messageKey: bookingMessageKey,
            disabled: !bookingEnabled,
            ariaLabel: bookingEnabled ? 'Agendar consulta por WhatsApp' : 'Psicoterapia em breve',
          }}
          secondaryAction={content.hero.secondaryCta}
          credential={credential}
          notice={bookingEnabled ? null : pendingNotice}
        />
      </div>

      <div className="psychology-statement">
        <div className="page-container">
          <blockquote>O que acontece nas nossas relações muitas vezes também aparece dentro da terapia.</blockquote>
        </div>
      </div>

      <section id="abordagem" className="page-container content-section">
        <SectionHeader eyebrow={content.fap.eyebrow} title={content.fap.title} text={content.fap.lead} />
        <div className="principle-list">
          {content.fap.principles.map((item) => (
            <article key={item.title} className="principle">
              <div className="principle__label"><span>{item.index}</span><span>{item.label}</span></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="therapy-phrases">
          {content.fap.phrases.map((phrase) => <blockquote key={phrase}>{phrase}</blockquote>)}
        </div>
      </section>

      {bookingEnabled ? (
        <section id="atendimentos" className="page-container content-section psychology-care">
          <SectionHeader eyebrow={content.demands.eyebrow} title={content.demands.title} text={content.demands.intro} />
          <ul className="topics-list">
            {content.demands.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="modality-block">
            <SectionHeader eyebrow={content.modalities.eyebrow} title={content.modalities.title} />
            <ol className="modality-list">
              {content.modalities.items.map((item) => (
                <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>
              ))}
            </ol>
          </div>
        </section>
      ) : (
        <section id="atendimentos" className="contrast-band">
          <div className="page-container content-section">
            <SectionHeader
              eyebrow="Área clínica · pré-lançamento"
              title="Psicoterapia — em breve."
              text="Esta versão pública apresenta minha trajetória, abordagem e experiência em Psicologia. Informações de atendimento, modalidades e agendamento serão disponibilizadas quando a área profissional estiver habilitada para publicação."
            />
          </div>
        </section>
      )}

      <section id="experiencia" className="page-container content-section">
        <SectionHeader eyebrow={content.experience.eyebrow} title={content.experience.title} />
        <dl className="metric-list">
          {content.experience.metrics.map((item) => (
            <div key={item.value + item.label}>
              <dt>{item.label}</dt><dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="hospital-layout">
          <SectionHeader eyebrow={content.hospital.eyebrow} title={content.hospital.title} text={content.hospital.intro} />
          <ol className="hospital-list" aria-label="Áreas de experiência no HCor">
            {content.hospital.areas.map((area) => (
              <li key={area.title}><h3>{area.title}</h3><p>{area.text}</p></li>
            ))}
          </ol>
        </div>
        <div className="spotlight-grid">
          {content.hospital.spotlights.map((item) => (
            <article key={item.label}>
              <p className="eyebrow">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="formacao" className="paper-band">
        <div className="page-container content-section">
          <SectionHeader eyebrow={content.formation.eyebrow} title={content.formation.title} text={content.formation.intro} />
          <div className="formation-list">
            {content.formation.cards.map((item) => (
              <article key={item.title}>
                <strong>{item.value}</strong><h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pesquisa" className="page-container content-section">
        <SectionHeader eyebrow={content.research.eyebrow} title={content.research.title} />
        <div className="research-grid">
          {content.research.items.map((item) => (
            <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
        <div className="editorial-note">
          <div><p className="eyebrow">{content.education.eyebrow}</p><h3>{content.education.title}</h3></div>
          <p>{content.education.text}</p>
        </div>
      </section>

      <section className="paper-band">
        <div className="page-container content-section final-call">
          <SectionHeader
            eyebrow={bookingEnabled ? content.finalCta.eyebrow : 'Próxima etapa'}
            title={bookingEnabled ? content.finalCta.title : 'Psicoterapia — em breve.'}
            text={bookingEnabled ? content.finalCta.text : 'A área de atendimento será ativada nesta mesma experiência quando as informações profissionais forem atualizadas.'}
          />
          {bookingEnabled && <ActionLink messageKey={bookingMessageKey}>Agendar consulta</ActionLink>}
          <p className="clinical-note">
            Conteúdo profissional e informativo. O atendimento psicológico não está habilitado nesta versão pública de pré-lançamento.
          </p>
        </div>
      </section>
    </div>
  )
}
