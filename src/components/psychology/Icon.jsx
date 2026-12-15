const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M5 19 19 5M8 5h11v11',
  down: 'M12 4v15m-6-6 6 6 6-6',
  menu: 'M4 8h16M4 16h16',
  plus: 'M5 12h14m-7-7v14',
  waves: 'M3 13h3l2-6 4 11 3-10 2 5h4',
  back: 'M20 12H5m6 6-6-6 6-6',
  dot: 'M12 3v18M3 12h18M5.65 5.65l12.7 12.7M5.65 18.35l12.7-12.7',
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
