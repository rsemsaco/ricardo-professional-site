import { useState } from 'react'
import ActionLink from '../components/content/ActionLink.jsx'
import { Accordion, SectionTitle, Statement } from '../components/observatory/Editorial.jsx'
import Journey from '../components/observatory/Journey.jsx'
import Matrix from '../components/observatory/Matrix.jsx'
import { Icon } from '../components/observatory/Marks.jsx'
import { dataContent as content } from '../data/dataContent.js'

const order = [4, 0, 2, 1, 3]
const marks = ['rings', 'field', 'archive', 'measure', 'branch']
const labels = ['My Little CIF', 'Thalora Diagnóstico', 'Escolarize', 'COPSOQ II — HCor', 'Automações HCor']
const projects = order.map((index, position) => ({ ...content.projects[index], art: marks[position], short: labels[position] }))
const portfolio = [...projects, {
  title: 'Do problema à solução.', short: 'Como trabalho', type: 'Metodologia · Pesquisa e desenvolvimento', art: 'cross',
  text: 'Meu trabalho começa pela compreensão do problema, das pessoas e do contexto em que uma solução será utilizada. A partir dessa investigação, estruturo requisitos, dados e possibilidades tecnológicas, desenvolvendo soluções por meio de ciclos de modelagem, prototipagem, validação e implementação.',
}]

const journey = [
  { label: content.roles[0].role, title: content.roles[0].organization, text: content.roles[0].text, art: 'field' },
  { label: content.roles[1].organization, title: content.roles[1].role, text: content.roles[1].text, link: content.roles[1].link, portrait: 'data' },
  { label: content.roles[3].role, title: content.roles[3].organization, text: content.roles[3].text, link: content.roles[3].link, art: 'archive' },
]

function Cases() {
  const [active, setActive] = useState(0)
  const item = content.testimonials[active]
  const step = (direction) => setActive((index) => (index + direction + content.testimonials.length) % content.testimonials.length)

  return (
    <section id="cases" className="wrap editorial-grid testimonials" tabIndex={-1}>
      <SectionTitle label="Cases" mark>O trabalho, em <span className="accent">primeira pessoa.</span></SectionTitle>
      <div className="testimonials__copy">
        <div aria-live="polite" aria-atomic="true">
          <figure key={item.name}>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption>
              <strong>{item.name}</strong>
              <p>{item.role}</p>
              <p className="testimonials__project">Projeto: {item.project}</p>
            </figcaption>
          </figure>
        </div>
        <div className="testimonials__controls">
          <button className="control-square" type="button" aria-label="Depoimento anterior" onClick={() => step(-1)}><Icon type="left" /></button>
          <span className="micro">{active + 1} / {content.testimonials.length}</span>
          <button className="control-square" type="button" aria-label="Próximo depoimento" onClick={() => step(1)}><Icon type="right" /></button>
        </div>
      </div>
    </section>
  )
}

function Credentials() {
  const { title, intro, items } = content.credentials

  return (
    <section id="formacao-complementar" className="credentials" aria-labelledby="credentials-title" tabIndex={-1}>
      <div className="credentials__heading">
        <h3 id="credentials-title">{title}</h3>
        <p>{intro}</p>
      </div>
      <div className="credentials__grid">
        {items.map((item, index) => (
          <article className="credential-card framed" key={item.title}>
            <div className="credential-card__header">
              <p className="micro">{item.type}</p>
              <span className="micro" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="credential-card__identity">
              <h4>{item.title}</h4>
              <p>{item.organization}</p>
            </div>
            <p className="credential-card__description">{item.text}</p>
            <dl className="credential-card__facts">
              <div>
                <dt className="micro">Situação</dt>
                <dd className="credential-card__status">{item.status}</dd>
              </div>
              {item.workload && (
                <div><dt className="micro">Carga horária</dt><dd>{item.workload}</dd></div>
              )}
              {item.completion && (
                <div><dt className="micro">Conclusão</dt><dd>{item.completion}</dd></div>
              )}
            </dl>
            {item.link && <ActionLink href={item.link.href}>{item.link.label}</ActionLink>}
          </article>
        ))}
      </div>
    </section>
  )
}

export default function DataPage() {
  return (
    <>
      <Statement id="solucoes" label="Dados · Automação · Saúde digital" words={['Da análise', 'à', 'ação.']}>
        <p>Desenvolvo soluções que conectam ciência de dados, inteligência artificial e tecnologia a problemas reais de negócios, pesquisa e saúde.</p>
        <ActionLink messageKey={content.hero.primaryCta.messageKey}>{content.hero.primaryCta.label}</ActionLink>
      </Statement>

      <Matrix
        id="projetos"
        label="Portfólio"
        heading={<>Projetos em <span className="accent">prática.</span></>}
        entries={portfolio}
      />

      <Journey id="trajetoria" label="Trajetória profissional" title={<>Onde saúde, dados e <span className="accent">tecnologia</span> se encontram.</>} slides={journey} />

      <Cases />

      <section id="skills" className="wrap editorial-grid" tabIndex={-1}>
        <SectionTitle label="Competências e serviços">Do problema à <span className="accent">entrega.</span></SectionTitle>
        <div>
          <Accordion entries={[
            ...content.services.map((item) => ({ title: item.title, text: item.text, children: <ActionLink messageKey={item.messageKey}>{item.cta}</ActionLink> })),
            ...content.skills.map((item) => ({ title: item.title, text: item.items.join(' · ') })),
          ]} />
        </div>
      </section>

      <section id="cursos" className="wrap editorial-grid" tabIndex={-1}>
        <SectionTitle label="Docência e formação">Conhecimento em <span className="accent">circulação.</span></SectionTitle>
        <Accordion entries={[
          ...content.courses.map((course) => ({
            title: course.title,
            text: course.subtitle,
            children: (
              <div className="course-details">
                {course.launch && <p className="micro">{course.type}</p>}
                <p>{course.text}</p>
                {course.launch && <p className="micro">Lançamento: {course.launch}.</p>}
                <ActionLink href={course.href} messageKey={course.messageKey}>{course.cta}</ActionLink>
              </div>
            ),
          })),
          {
            title: 'Palestras e workshops',
            text: content.speaking.topics.join(' · '),
            children: <ActionLink messageKey={content.speaking.messageKey}>{content.speaking.cta}</ActionLink>,
          },
        ]} />
        <Credentials />
      </section>
    </>
  )
}
