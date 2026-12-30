import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ALLA6, type Question6 } from '@/lib/numeriskV6/bank'
import type { Form6 } from '@/lib/numeriskV6/typer'
import { NUMERISK, type VnU } from '../typer/Vn'
import { vnFacit } from '../vn/delar'
import { vnIndex } from '@/lib/tester/vn-nivatest'

beforeEach(() => {
  window.matchMedia = ((q: string) => ({ matches: q.includes('reduce'), addEventListener() {}, removeEventListener() {} })) as never
})
afterEach(cleanup)

const uppgift = (q: Question6): VnU => {
  const p = ALLA6.find((x) => x.questions.includes(q))!
  return {
    kind: 'numerisk', nyckel: q.id, del: p.id, punkt: q.id,
    underlag: { id: p.id, typ: 'siffror', titel: p.title, amne: null, num6: p.num6 },
    text: q.questionText, alternativ: q.options.map((o) => ({ id: o.id, text: o.text })), form: 'rader', fraga6: q.fraga6, iDel: 1, delAntal: 5,
  }
}
const forsta = (f: Form6) => ALLA6.flatMap((p) => p.questions).find((q) => q.fraga6.form === f)!
const Underlag = NUMERISK.underlag!.Ritare
const Forklaring = NUMERISK.Forklaring!

describe('siffror och tabeller i version 6', () => {
  it.each(['v', 'w', 's', 'f', 't', 'r'] as const)('svarssättet %s: rätt svar går att ange', (form) => {
    const q = forsta(form)
    const u = uppgift(q)
    const onValj = vi.fn()
    const { container } = render(<><Underlag u={u} /><NUMERISK.Uppgift u={u} nr={1} antal={1} vald={null} facit={null} onValj={onValj} last={false} /></>)
    const ratt = vnIndex(u, q.correctAnswerId)!
    if (form === 'v' || form === 'w') fireEvent.click(screen.getAllByRole('radio')[ratt])
    else if (form === 't') fireEvent.change(container.querySelector('[data-num6-stall] input')!, { target: { value: String(q.facit6.facit) } })
    else if (form === 'r') for (const i of q.facit6.ordning!) fireEvent.click(container.querySelectorAll('[data-num6-ordna] [role="group"] button')[i])
    else for (const s of String(q.facit6.facit).replace('.', ',')) fireEvent.click(screen.getByRole('button', { name: s === ',' ? 'Kommatecken' : s }))
    expect(onValj).toHaveBeenLastCalledWith(ratt)
  })

  it.each(['v', 'w', 's', 'f', 't', 'r'] as const)('svarssättet %s: efter svaret visas uträkningen och rätt svar', (form) => {
    const q = forsta(form)
    const u = uppgift(q)
    const ratt = vnIndex(u, q.correctAnswerId)!
    const facit = vnFacit(u, ratt, ratt, q.explanation, { num6: q.facit6 })
    const { container } = render(
      <>
        <Underlag u={u} facitData={facit.data} />
        <NUMERISK.Uppgift u={u} nr={1} antal={1} vald={ratt} facit={ratt} last facitData={facit.data} />
        <Forklaring u={u} facit={facit} valt={ratt} plats="svar" />
      </>
    )
    expect(container.querySelector('.n6-remsa')).not.toBeNull()
    expect(container.querySelectorAll('.n6-los li').length).toBeGreaterThan(1)
    expect(container.textContent).not.toMatch(/undefined|NaN/)
  })

  it('alla frågor ritas utan facit före svaret', () => {
    for (const p of ALLA6.filter((_, i) => i % 6 === 0)) for (const q of p.questions) {
      const { container } = render(<><Underlag u={uppgift(q)} /><NUMERISK.Uppgift u={uppgift(q)} nr={1} antal={1} vald={null} facit={null} last={false} /></>)
      expect(container.querySelector('.n6-remsa, .ratt, [data-tillstand="ratt"]'), q.id).toBeNull()
      expect(container.textContent, q.id).not.toMatch(/undefined|NaN/)
      cleanup()
    }
  }, 60000)
})
