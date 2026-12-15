export default function ExperienceBridge({ layer, field }) {
  return (
    <div className="experience-bridge" ref={layer} aria-hidden="true" hidden>
      <div className="experience-bridge__dark" />
      <div className="experience-bridge__blue" />
      <div className="experience-bridge__field" ref={field} />
      <svg className="experience-bridge__fallback" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice">
        <path pathLength="1" d="M-110 400C140 700 520-40 1100 240" />
        <path pathLength="1" d="M-140 460C180 705 490-35 1120 250" />
        <path pathLength="1" d="M-110 100C210-40 550 720 1110 370" />
        <path pathLength="1" d="M-90 180C325-205 627 583 1110 446" />
        <path pathLength="1" d="M-125 505C180 310 532 660 1100 80" />
      </svg>
    </div>
  )
}
