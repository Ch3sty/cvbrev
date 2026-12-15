/**
 * PDF-knappen (P5): bara när resultatsidan satt rapportHref (Premium efter
 * 120), aldrig för gratiskontot, och report_downloaded vid tryck.
 */
import { cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import ResultatVy from '../ResultatVy'
import { byggResultatVy } from '../vy'
import { sara } from './personer'
import { rapportHref } from '@/lib/personlighet/rapport/lankar'

afterEach(cleanup)

const bygg = (premium: boolean, antal: 50 | 120) =>
  byggResultatVy({ resultat: sara(antal), testType: antal === 120 ? 'personlighet-avancerad' : 'personlighet-grund', completedAt: null, premium })

describe('rapporten som PDF i resultatet', () => {
  it('visas för Premium efter 120 och mäter hämtningen', () => {
    const { container } = render(<ResultatVy vy={{ ...bygg(true, 120), rapportHref: rapportHref('s1') }} />)
    const lank = container.querySelector('a[data-rapport-pdf]') as HTMLAnchorElement
    expect(lank.getAttribute('href')).toBe('/api/personlighet/rapport/s1')
    expect(lank.hasAttribute('download')).toBe(true)
    fireEvent.click(lank)
    expect(capture).toHaveBeenCalledWith('report_downloaded', {})
  })

  it('saknas utan rapportHref: gratiskontot och resultatet efter 50', () => {
    for (const vy of [bygg(false, 120), bygg(false, 50), bygg(true, 50)]) {
      const { container, unmount } = render(<ResultatVy vy={vy} />)
      expect(container.querySelector('[data-rapport]')).toBeNull()
      unmount()
    }
  })
})
