import { afterEach, expect, it, vi } from 'vitest'
vi.mock('server-only', () => ({}))
import { cleanup, render } from '@testing-library/react'
import { ALLA5 } from '@/lib/ordforradV1/v5/bank'
import { genomgaOrd } from '@/lib/ordforradV1/fragor.server'
import { OrdLosning, OrdMening, type OrdData5 } from '../typer/Ord5'

afterEach(cleanup)
const g = (typ: string) => genomgaOrd(ALLA5.find((q) => q.typ === typ)!, 'x') as unknown as OrdData5

it.each(['synonym', 'antonym', 'ordmening', 'ordpar'])('%s: lösningen visar rätt svar och det egna svaret', (typ) => {
  const d = g(typ)
  const fel = (d.rattVisat + 1) % 5
  const { container } = render(<OrdLosning data={d} valt={fel} />)
  expect(container.querySelector('[data-ratt]')?.textContent).toContain(d.options[d.rattVisat])
  expect(container.querySelector('[data-fel]')?.textContent).toContain(`Du valde ${d.options[fel]}`)
})

it('rätt svar visar ingen rad om det egna svaret', () => {
  const d = g('synonym')
  expect(render(<OrdLosning data={d} valt={d.rattVisat} />).container.querySelector('[data-fel]')).toBeNull()
})

it('luckan är tom före svaret och har en text för skärmläsare', () => {
  const { container } = render(<OrdMening text="Ett ___ här." />)
  expect(container.querySelector('[aria-label="tom ruta"]')).not.toBeNull()
})
