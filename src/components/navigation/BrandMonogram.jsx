import { useState } from 'react'

export default function BrandMonogram({ fallback = null }) {
  const [unavailable, setUnavailable] = useState(false)
  if (unavailable) return fallback
  return (
    <img
      className="rm-monogram"
      src={import.meta.env.BASE_URL + 'images/brand/rm-monogram.webp'}
      alt=""
      aria-hidden="true"
      width={384}
      height={214}
      decoding="async"
      onError={() => setUnavailable(true)}
    />
  )
}
