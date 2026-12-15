import { useState } from 'react'
import ActionLink from '../components/content/ActionLink.jsx'
import { DisclosureList, Heading, Selection } from '../components/design/Editorial.jsx'
import Hero, { DataDiagram, Portrait } from '../components/design/Hero.jsx'
import Icon from '../components/design/Icon.jsx'
import LineArt from '../components/design/LineArt.jsx'
import { dataContent as content } from '../data/dataContent.js'

const projectOrder = [4, 0, 2, 1, 3]
const projectArtwork = ['cif', 'network', 'archive', 'flow', 'network']
const projectTabs = ['My Little CIF', 'Thalora', 'Escolarize', 'Pesquisa HCor', 'COPSOQ II']
const projects = projectOrder.map((index, position) => ({
  ...content.projects[index],
  tab: projectTabs[position],
  art: projectArtwork[position],
}))

function Projects() {
  return (
    <section id="projetos" className="paper-section" tabIndex={-1}>
      <div className="wrap editorial-section">
        <Heading label="Portfólio" title="Projetos em prática">
          Saúde digital, ciência aberta e automação aplicada a problemas reais.
        </Heading>
        <Selection items={projects} label="Projetos do portfólio" className="portfolio">
          {(project) => (
            <article className="portfolio-project">
              <div className="portfolio-cover" data-art={project.art}>
                <LineArt kind={project.art} />
                <span>{project.tab}</span>
              </div>
              <div className="portfolio-copy">
                <p className="eyebrow">{project.type}</p>
                <h3>{project.title}</h3>
                <strong>{project.kicker}</strong>
                <p>{project.text}</p>
                {project.href && <ActionLink href={project.href}>{project.cta}</ActionLink>}
              </div>
            </article>
          )}
        </Selection>
      </div>
    </section>
  )
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const { testimonials } = content
  const change = (step) => setIndex((active) => (active + step + testimonials.length) % testimonials.length)
  const current = testimonials[index]

  return (
    <section id="cases" className="wrap editorial-section" tabIndex={-1}>
      <div className="testimonial-scene">
        <Heading label="Cases" title="O trabalho, pela voz de quem participou" />
        <div className="testimonial-scene__content">
          <div aria-live="polite" aria-atomic="true">
            <figure key={current.name} className="testimonial">
              <blockquote>“{current.quote}”</blockquote>
              <figcaption><strong>{current.name}</strong><span>{current.role}</span></figcaption>
            </figure>
          </div>
          <div className="testimonial-controls">
            <button type="button" onClick={() => change(-1)} aria-label="Depoimento anterior"><Icon name="back" /></button>
            <span>{index + 1} / {testimonials.length}</span>
            <button type="button" onClick={() => change(1)} aria-label="Próximo depoimento"><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function DataPage() {
  return (
    <>
      <Hero
        mode="data"
        label={content.hero.eyebrow}
        title={<>Da informação<br className="hero-desktop-break" /> dispersa à decisão.</>}
        text="Organizo operações, estruturo dados e desenvolvo automações para apoiar decisões em negócios, pesquisa e saúde."
        primary={content.hero.primaryCta}
        secondary={content.hero.secondaryCta}
      >
        <DataDiagram />
      </Hero>

      <div className="proof-band">
        <p className="wrap data-positioning">{content.positioning.title}</p>
      </div>

      <section id="solucoes" className="wrap editorial-section" tabIndex={-1}>
        <div className="room red-field">
          <Heading label="Soluções" title="Três maneiras de estruturar o trabalho">
            Da operação cotidiana aos fluxos de pesquisa, o ponto de partida é o problema que a equipe precisa resolver.
          </Heading>
          <Selection items={content.services} label="Frentes de atuação" className="room-selection" numbered>
            {(service, index) => (
              <div className="practice-scene">
                <LineArt kind={['network', 'archive', 'flow'][index]} className="practice-scene__art" />
                <div className="practice-note">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <ActionLink messageKey={service.messageKey}>{service.cta}</ActionLink>
                </div>
              </div>
            )}
          </Selection>
        </div>
      </section>

      <Projects />

      <section className="wrap editorial-section">
        <div className="profile-feature">
          <figure className="profile-feature__photo" id="data-profile">
            <Portrait mode="data" />
            <figcaption>Ricardo Maggessi</figcaption>
          </figure>
          <div className="profile-feature__content">
            <Heading label="Atuação profissional" title="Entre o humano e o tecnológico.">
              Em saúde, as escolhas técnicas passam pela ética, pelo sigilo e pela rotina de quem usa a tecnologia.
            </Heading>
            <DisclosureList items={content.roles.map((item) => ({
              title: `${item.organization} · ${item.role}`, text: item.text,
            }))} />
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="skills" className="paper-section" tabIndex={-1}>
        <div className="wrap editorial-section split-section">
          <Heading label="Competências técnicas" title="Ferramentas para cada problema">
            Formação complementar em andamento em Análise e Desenvolvimento de Sistemas.
          </Heading>
          <DisclosureList items={content.skills.map((group) => ({ title: group.title, text: group.items.join(' · ') }))} />
        </div>
      </section>

      <section id="cursos" className="wrap editorial-section split-section" tabIndex={-1}>
        <Heading label="Cursos e educação" title="Tecnologia na prática da Psicologia">
          Conteúdos para profissionais, pesquisadores e equipes.
        </Heading>
        <DisclosureList items={[
          ...content.courses.map((course) => ({
            title: course.title,
            text: course.subtitle,
            children: <ActionLink href={course.href} messageKey={course.messageKey}>{course.cta}</ActionLink>,
          })),
          {
            title: 'Palestras e workshops',
            text: content.speaking.topics.join(' · '),
            children: <ActionLink messageKey={content.speaking.messageKey}>{content.speaking.cta}</ActionLink>,
          },
        ]} />
      </section>

      <section className="wrap editorial-section data-closing">
        <div className="closing-panel">
          <Heading label={content.finalCta.eyebrow} title="Vamos começar pelo seu problema?">
            Podemos organizar o fluxo e escolher a tecnologia que faz sentido para o seu projeto.
          </Heading>
          <ActionLink messageKey={content.finalCta.messageKey}>{content.finalCta.cta}</ActionLink>
        </div>
      </section>
    </>
  )
}
