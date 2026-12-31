'use client'

/** På telefon fälls stegen i kortet ut med ett tryck. På dator syns de direkt (ovningar.css). */
import { useState, type ReactNode } from 'react'

export default function KortHur({ children }: { children: ReactNode }) {
  const [oppen, setOppen] = useState(false)
  return (
    <>
      <button type="button" className="tk-visa" aria-expanded={oppen} onClick={() => setOppen((x) => !x)}>
        {oppen ? 'Dölj hur du löser den' : 'Visa hur du löser den'}
      </button>
      <div className="tk-hur" data-oppen={oppen ? '' : undefined}>
        {children}
      </div>
    </>
  )
}
