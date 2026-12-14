export default function ProfilePortrait({ mode, label, path, id, aboveFold = false }) {
  const isPsychology = mode === 'psychology'

  return (
    <figure id={id} className={`profile-portrait profile-portrait--${mode}`}>
      <img
        src={`${import.meta.env.BASE_URL}${path}`}
        alt={isPsychology
          ? 'Retrato de Ricardo Maggessi na experiência Psicologia'
          : 'Ricardo Maggessi em evento profissional, segurando um microfone, na experiência Dados'}
        width={900}
        height={isPsychology ? 900 : 1125}
        loading={aboveFold ? 'eager' : 'lazy'}
        fetchPriority={aboveFold ? 'high' : undefined}
        decoding="async"
      />
      <figcaption>
        <strong>{label}</strong>
        <span>{isPsychology ? 'Humano · clínico · científico' : 'Dados · método · tecnologia'}</span>
      </figcaption>
    </figure>
  )
}
