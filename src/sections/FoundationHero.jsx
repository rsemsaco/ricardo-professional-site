import ActionLink from '../components/content/ActionLink.jsx'

export default function FoundationHero({
  eyebrow,
  title,
  description,
  mode,
  primaryAction,
  secondaryAction,
  credential,
  notice,
  portrait,
}) {
  return (
    <section className={`experience-hero experience-hero--${mode}`} aria-labelledby={`${mode}-hero-title`}>
      <div className="experience-hero__heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={`${mode}-hero-title`}>{title}</h1>
      </div>
      <div className="experience-hero__body">
        <p className="experience-hero__description">{description}</p>
        <div className="experience-hero__actions">
          {primaryAction && (
            <ActionLink
              href={primaryAction.href}
              messageKey={primaryAction.messageKey}
              disabled={primaryAction.disabled}
              ariaLabel={primaryAction.ariaLabel}
            >
              {primaryAction.label}
            </ActionLink>
          )}
          {secondaryAction && (
            <ActionLink href={secondaryAction.href} variant={primaryAction?.disabled ? 'primary' : 'secondary'}>
              {secondaryAction.label}
            </ActionLink>
          )}
        </div>
        <div className="experience-hero__meta">
          {credential && <p>{credential}</p>}
          {notice && <p>{notice}</p>}
        </div>
      </div>
      {portrait}
    </section>
  )
}
