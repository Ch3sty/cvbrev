// @vitest-environment jsdom
/**
 * Övningsarkets svarsval (plan v3 5.13, skiss b7): alternativen står i
 * serverns HTML som knappar, ett klick visar rätt eller fel, och varje
 * uppgift på övningsarket har ett svarsval med samma facit som lösningen.
 */
import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import Svarsval from '../Svarsval'

afterEach(cleanup)

describe('Svarsval', () => {
  it('alternativen står i serverns HTML, utan valt svar', () => {
    const html = renderToStaticMarkup(<Svarsval ratt="C" alternativ="21|23|24|29" />)
    for (const t of ['A. 21', 'B. 23', 'C. 24', 'D. 29']) expect(html).toContain(t)
    expect(html).not.toContain('data-svar="ratt"')
    expect((html.match(/<button/g) ?? []).length).toBe(4)
  })

  it('fel svar visar fel, rätt svar visar rätt, och det går att försöka igen', () => {
    render(<Svarsval ratt="C" alternativ="21|23|24|29" />)
    fireEvent.click(screen.getByRole('button', { name: 'A. 21' }))
    expect(screen.getByRole('button', { name: 'A. 21' }).getAttribute('data-svar')).toBe('fel')
    expect(screen.getByText(/Inte rätt/)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'C. 24' }))
    expect(screen.getByRole('button', { name: 'C. 24' }).getAttribute('data-svar')).toBe('ratt')
    expect(screen.getByRole('button', { name: 'C. 24' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(/Rätt, C är rätt svar/)).toBeTruthy()
  })

  it('bokstäver till en ritad uppgift', () => {
    render(<Svarsval ratt="E" antal="6" />)
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['A', 'B', 'C', 'D', 'E', 'F'])
    fireEvent.click(screen.getByRole('button', { name: 'E' }))
    expect(screen.getByRole('button', { name: 'E' }).getAttribute('data-svar')).toBe('ratt')
  })

  it('knapparna har minst 44 px träffyta (min-h-11) och synligt fokus', () => {
    const html = renderToStaticMarkup(<Svarsval ratt="A" antal="4" />)
    expect(html).toContain('min-h-11')
    expect(html).toContain('min-w-11')
    expect(html).toContain('focus-visible:outline')
  })
})

describe('övningsarket', () => {
  const mdx = fs.readFileSync(path.join(process.cwd(), 'content/artiklar/logiktest-exempel-med-losningar.mdx'), 'utf8').replace(/\r\n/g, '\n')
  const delar = mdx.split(/^### Uppgift /m).slice(1)

  it('20 uppgifter, var och en med ett svarsval vars facit är lösningens', () => {
    expect(delar).toHaveLength(20)
    for (const d of delar) {
      const val = d.match(/<Svarsval ratt="([A-F])"/)
      const losning = d.match(/\*\*Rätt svar: ([A-F])\b/)
      expect(val?.[1], d.slice(0, 20)).toBe(losning?.[1])
    }
  })

  it('inga statiska alternativlistor kvar', () => {
    expect(mdx).not.toMatch(/^- [A-F]\. /m)
  })
})
