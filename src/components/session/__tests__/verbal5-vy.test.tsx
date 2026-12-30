import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { EXPERT5, GRUND5 } from '@/lib/verbalV5/bank'
import { VERBAL, tillVnU } from '../typer/Vn'
import { vnFacit } from '../vn/delar'
import { VN_TRE } from '@/lib/tester/vn-nivatest'

afterEach(cleanup)

const Underlag = VERBAL.underlag!.Ritare
const p = GRUND5[0]
const post = (i: number) => {
  const s = p.statements[i]
  const u = tillVnU('verbal', { nyckel: `${p.id}:${i}`, del: p.id, punkt: String(i), text: s.text, alternativ: VN_TRE, form: 'tre', iDel: i + 1, delAntal: 4 } as never, { id: p.id, typ: 'text', titel: p.title, amne: p.topic, text: p.text } as never)
  const ratt = ['true', 'false', 'cannot_say'].indexOf(s.correctAnswer)
  return { u, s, facit: vnFacit(u, ratt, ratt, s.explanation ?? null, { jamfor: s.jamfor, stod: s.stod, narmast: (s as { narmast?: string }).narmast }) }
}

describe('ord och text i version 5', () => {
  it('texten står i egna stycken och är omarkerad före svaret', () => {
    const { u } = post(0)
    const { container } = render(<Underlag u={u} />)
    expect(container.querySelectorAll('.v5-kalla > p').length).toBe(p.text.split('\n\n').length)
    expect(container.querySelector('mark')).toBeNull()
  })

  it('efter svaret markeras meningen, orden stryks under och förklaringen har tre steg', () => {
    for (const i of [0, 1, 2, 3]) {
      const { u, s, facit } = post(i)
      const F = VERBAL.Forklaring!
      const { container } = render(
        <>
          <Underlag u={u} facitData={facit.data} />
          <VERBAL.Uppgift u={u} nr={1} antal={4} vald={facit.ratt} facit={facit.ratt} last facitData={facit.data} />
          <F u={u} facit={facit} valt={facit.ratt} plats="svar" />
        </>
      )
      expect(container.querySelector('mark')?.textContent).toBe(s.jamfor.stallen[0].mening)
      expect(container.querySelector('.sess-pastaende .v5-ord')?.textContent).toBe(s.jamfor.nyckel)
      expect(container.querySelectorAll('.v5-los li').length).toBe(3)
      // Förklaringen står en gång.
      expect(facit.text).toBeNull()
      expect(container.textContent!.split(s.explanation!).length).toBe(2)
      fireEvent.click(screen.getByText('Nästa steg'))
      expect(container.querySelector('[data-verbal5]')?.getAttribute('data-steg')).toBe('2')
      expect(container.querySelector('li[data-nu] .v5-par')).not.toBeNull()
      cleanup()
    }
  })

  it('två texter står under varsin rubrik', () => {
    const e = EXPERT5.find((x) => x.kallor)!
    const { container } = render(<Underlag u={tillVnU('verbal', { nyckel: 'a', del: e.id, punkt: 'a', text: '', alternativ: [], form: 'tre', iDel: 1, delAntal: 4 } as never, { id: e.id, typ: 'argument', titel: e.title, amne: e.topic, text: e.contextText, kallor: e.kallor } as never)} />)
    expect([...container.querySelectorAll('.v5-rubrik')].map((x) => x.textContent)).toEqual(e.kallor!.map((k) => k.rubrik))
  })
})
