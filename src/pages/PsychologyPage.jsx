import ActionLink from '../components/content/ActionLink.jsx'
import { Accordion, SectionTitle, Statement } from '../components/observatory/Editorial.jsx'
import Journey from '../components/observatory/Journey.jsx'
import Matrix from '../components/observatory/Matrix.jsx'
import { psychologyContent as content } from '../data/psychologyContent.js'
import { siteConfig } from '../data/siteConfig.js'

const hospitalArt = ['branch', 'measure', 'rings', 'field', 'cross', 'archive']
const areas = content.hospital.areas.map((area, index) => ({ ...area, art: hospitalArt[index], type: 'Psicologia Hospitalar · HCor' }))

const journey = [
  { label: 'Clínica supervisionada', title: 'Psicoterapia Analítica Funcional', text: content.formation.cards[0].text, art: 'rings' },
  { label: 'Psicologia · USP', title: 'Ricardo Maggessi', text: 'Formação em Psicologia — Bacharelado e Licenciatura — com prática clínica supervisionada em FAP, pesquisa e experiência no HCor.', portrait: 'psychology' },
  { label: 'Saúde · HCor', title: 'Psicologia Hospitalar', text: 'Experiência assistencial em diferentes unidades de cuidado e atuação docente no módulo de Inovação e Novas Tecnologias.', art: 'measure' },
]

export default function PsychologyPage() {
  const { bookingEnabled, crp, bookingMessageKey, pendingNotice } = siteConfig.psychology
  const canBook = bookingEnabled && Boolean(crp)

  return (
    <>
      <Statement id="abordagem" label="Psicoterapia Analítica Funcional" words={['A clínica', 'acontece', 'na relação.']}>
        <p>O que aparece nas nossas relações também pode aparecer em terapia. Na FAP, perceber esses padrões abre espaço para experimentar outras formas de responder.</p>
      </Statement>

      <Matrix
        id="experiencia"
        label="Hospital do Coração · HCor"
        heading={<>Psicologia <span className="accent">vivida</span> na prática.</>}
        entries={areas}
      />

      <Journey id="formacao" label="Formação e prática" title={<>Uma trajetória em <span className="accent">Psicologia</span></>} slides={journey} />

      <div className="wrap metric-strip" aria-label="Experiência em números">
        {content.experience.metrics.slice(0, 2).map(({ value, label }) => (
          <div key={value}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>

      <section id="pesquisa" className="wrap editorial-grid" tabIndex={-1}>
        <SectionTitle label="Pesquisa e abordagem">Da relação ao <span className="accent">contexto.</span></SectionTitle>
        <Accordion entries={[...content.fap.principles, ...content.research.items, { title: 'Docência no HCor', text: content.education.text }]} />
      </section>

      <section id="atendimentos" className="wrap notice framed" tabIndex={-1}>
        <SectionTitle label={canBook ? `Atendimento · CRP ${crp}` : 'Atendimento · Pré-lançamento'}>
          {canBook ? 'Psicoterapia' : 'Psicoterapia em breve'}
        </SectionTitle>
        <div>
          <p>{canBook ? content.finalCta.text : pendingNotice}</p>
          {canBook && <ActionLink messageKey={bookingMessageKey}>Agendar consulta</ActionLink>}
        </div>
      </section>
    </>
  )
}
