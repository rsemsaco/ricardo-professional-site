export function Icon({ type, size = 19 }) {
  const path = {
    right: 'M4 12h15m-6-6 6 6-6 6',
    left: 'M20 12H5m6-6-6 6 6 6',
    external: 'M5 19 19 5M8 5h11v11',
    down: 'M12 4v15m-6-6 6 6 6-6',
    pause: 'M9 5v14m6-14v14',
    play: 'm8 5 11 7-11 7z',
    close: 'm6 6 12 12M18 6 6 18',
    menu: 'M4 8h16M4 16h16',
    plus: 'M5 12h14m-7-7v14',
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d={path[type]} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Signal() {
  return (
    <svg className="signal-mark" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <path d="m8 13 39 31M10 44 46 12M26 3l4 49M3 26l50 3" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="28.4" cy="27.6" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

const contours = {
  field: ['M28 96q66-73 143-16t139 5', 'M23 124q81-68 149-17t145 6', 'M27 151q72-57 146-15t135 7', 'M28 179q78-47 151-9t130 2', 'M52 208q70-37 124-1t107 4'],
  rings: ['M65 135a105 56 0 1 0 210 0 105 56 0 1 0-210 0Z', 'M103 89a98 51 31 1 0 134 92 98 51 31 1 0-134-92Z', 'M103 179a98 51-31 1 0 134-92 98 51-31 1 0-134 92Z', 'M170 51v168M60 135h220'],
  archive: ['m48 120 119-64 122 62-123 70Z', 'm48 146 118 68 123-70m-241 28 118 68 123-70', 'm80 122 90-47 85 43-91 51Z', 'm101 112 85 45m-61-57 85 45m-62-58 85 45'],
  branch: ['M43 135h92l45-49h116M135 135l45 49h116M180 86v98M69 92v86m201-105v123', 'M43 92h26m-26 86h26m111-43h116'],
  measure: ['M46 196h238M55 64v137M67 168l46-37 45 16 41-56 40 23 39-43', 'M66 161v34m47-60v60m45-46v46m41-101v101m40-77v77m39-119v119', 'M63 95h59m-59 16h45'],
  cross: ['M169 45v180M80 135h180M106 73l126 124M106 198 232 72', 'M169 85a50 50 0 1 0 0 100 50 50 0 1 0 0-100Z', 'M169 65a70 70 0 1 0 0 140 70 70 0 1 0 0-140Z'],
}

export function Diagram({ type = 'field' }) {
  return (
    <svg className="diagram" viewBox="0 0 340 270" aria-hidden="true" focusable="false">
      <path className="diagram__grid" d="M20 35h300M20 85h300M20 135h300M20 185h300M20 235h300M30 25v220m70-220v220m70-220v220m70-220v220m70-220v220" />
      <g className="diagram__traces">
        {contours[type].map((path) => <path key={path} d={path} pathLength="1" />)}
      </g>
      <rect className="diagram__point" x="166" y="131" width="8" height="8" />
    </svg>
  )
}
