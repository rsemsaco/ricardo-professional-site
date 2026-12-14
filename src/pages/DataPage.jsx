import ActionLink from '../components/content/ActionLink.jsx'
import SectionHeader from '../components/content/SectionHeader.jsx'
import ProfilePortrait from '../components/media/ProfilePortrait.jsx'
import FoundationHero from '../sections/FoundationHero.jsx'
import { dataContent as content } from '../data/dataContent.js'

function Project({ project, featured = false }) {
  return (
    <article className={featured ? 'project project--featured contrast-band' : 'project'}>
      <div className="project__title">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project__kicker">{project.kicker}</p>
      </div>
      <div className="project__details">
        <p>{project.text}</p>
        <ul className="topics-list">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {project.href && (
          <ActionLink href={project.href} variant={featured ? 'primary' : 'secondary'}>
            {project.cta || 'Conhecer projeto'}
          </ActionLink>
        )}
      </div>
    </article>
  )
}

export default function DataPage() {
  const featuredProject = content.projects.find((project) => project.title === 'My Little CIF — MLCIF')

  return (
    <div className="experience-page">
      <div className="page-container">
        <FoundationHero
          {...content.hero}
          mode="data"
          primaryAction={content.hero.primaryCta}
          secondaryAction={content.hero.secondaryCta}
          credential="Análise de Dados & Negócios · Psicologia · Tecnologia"
        />
      </div>

      <section className="contrast-band">
        <div className="page-container content-section data-positioning">
          <div>
            <SectionHeader eyebrow={content.positioning.eyebrow} title={content.positioning.title} text={content.positioning.text} />
            <ol className="method-flow">
              <li>problema</li><li>estrutura</li><li>dado</li><li>decisão</li>
            </ol>
          </div>
          <ProfilePortrait
            mode="data"
            label="Ricardo · Dados"
            path="images/data/ricardo-data-editorial.webp"
            id="data-profile"
          />
        </div>
      </section>

      <section id="solucoes" className="page-container content-section">
        <SectionHeader eyebrow="Soluções" title="Três frentes para organizar, analisar e construir." />
        <div className="service-list">
          {content.services.map((service) => (
            <article key={service.title} className="service">
              <span className="service__index">{service.index}</span>
              <div>
                <h3>{service.title}</h3>
                <p className="service__tagline">{service.tagline}</p>
              </div>
              <div className="service__detail">
                <p>{service.text}</p>
                <ActionLink messageKey={service.messageKey} variant="secondary">{service.cta}</ActionLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projetos" className="paper-band">
        <div className="page-container content-section">
          <SectionHeader eyebrow="Projetos" title="Problemas reais transformados em estrutura." text="Projetos em saúde, pesquisa, automação, ciência aberta e IA aplicada." />
          {featuredProject && <Project project={featuredProject} featured />}
          <div className="project-grid">
            {content.projects.filter((project) => project !== featuredProject).map((project) => (
              <Project key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-container content-section data-health">
        <SectionHeader eyebrow={content.health.eyebrow} title={content.health.title} text={content.health.text} />
        <ul className="topics-list">
          {content.health.chips.map((chip) => <li key={chip}>{chip}</li>)}
        </ul>
      </section>

      <section className="page-container content-section data-roles">
        <SectionHeader eyebrow="Atuação" title="Cargos que conectam produto, saúde, educação e dados." />
        <div className="role-list">
          {content.roles.map((item) => (
            <article key={item.role + item.organization} className="role">
              <div><p className="eyebrow">{item.role}</p><h3>{item.organization}</h3></div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cases" className="contrast-band">
        <div className="page-container content-section">
          <SectionHeader eyebrow="Cases" title="Projetos que começaram com um problema concreto." text="Experiências de projetos em pesquisa, automação e organização de processos." />
          <div className="testimonial-grid">
            {content.testimonials.map((item) => (
              <figure key={item.name} className="testimonial">
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <strong>{item.name}</strong><span>{item.role}</span>
                </figcaption>
                <p className="testimonial__project"><strong>Projeto realizado por Ricardo</strong>{item.project}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="page-container content-section">
        <SectionHeader eyebrow="Hard Skills" title="Ferramentas são meios. O foco continua sendo o problema." />
        <div className="skill-grid">
          {content.skills.map((cluster) => (
            <article key={cluster.title}>
              <h3>{cluster.title}</h3>
              <ul className="topics-list">
                {cluster.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="editorial-note">
          <div><p className="eyebrow">{content.computingEducation.eyebrow}</p><h3>{content.computingEducation.title}</h3></div>
          <p>{content.computingEducation.text}</p>
        </div>
      </section>

      <section id="cursos" className="paper-band">
        <div className="page-container content-section">
          <SectionHeader eyebrow="Cursos & Educação" title="Conhecimento também é produto." />
          <div className="course-list">
            {content.courses.map((course) => (
              <article key={course.title} className="course">
                <p className="eyebrow">{course.type}</p>
                <h3>{course.title}</h3>
                <strong>{course.subtitle}</strong>
                <p>{course.text}</p>
                <ActionLink href={course.href} messageKey={course.messageKey} variant="secondary">{course.cta}</ActionLink>
              </article>
            ))}
          </div>

          <div className="editorial-note speaking-panel">
            <div>
              <p className="eyebrow">{content.speaking.eyebrow}</p>
              <h3>{content.speaking.title}</h3>
              <ActionLink messageKey={content.speaking.messageKey}>{content.speaking.cta}</ActionLink>
            </div>
            <ul className="topics-list">
              {content.speaking.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="contrast-band">
        <div className="page-container content-section final-call">
          <SectionHeader eyebrow={content.finalCta.eyebrow} title={content.finalCta.title} text={content.finalCta.text} />
          <ActionLink messageKey={content.finalCta.messageKey}>{content.finalCta.cta}</ActionLink>
        </div>
      </section>
    </div>
  )
}
