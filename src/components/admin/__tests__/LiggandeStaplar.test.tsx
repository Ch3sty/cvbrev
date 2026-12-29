import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import AdminChart from '../AdminChart'

describe('liggande staplar', () => {
  it('visar namn, tal och rätt längd för varje rad', () => {
    const { container } = render(
      <AdminChart
        liggande
        data={[
          { namn: 'Ladda ned CV', personer: 20 },
          { namn: 'Provläge', personer: 5 },
          { namn: 'Testhistorik', personer: 0 },
        ]}
        xNyckel="namn"
        serier={[{ nyckel: 'personer', namn: 'Personer', typ: 'stapel', roll: 'primar' }]}
        enhet="st"
      />,
    )
    for (const t of ['Ladda ned CV', 'Provläge', 'Testhistorik', '20 st', '5 st', '0 st']) {
      expect(screen.getByText(t)).toBeTruthy()
    }
    const bredder = [...container.querySelectorAll<HTMLElement>('span[style*="width"]')].map((e) => e.style.width)
    expect(bredder).toEqual(['100%', '25%', '0%'])
  })
})
