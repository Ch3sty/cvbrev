import { readFileSync } from 'node:fs'
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import VerbalOvning from '../VerbalOvning'

afterEach(cleanup)

it('texten, påståendena, svaren och lösningen står i serverns HTML', () => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<VerbalOvning id="verb-replokal" slug="x" />), 'text/html')
  expect(doc.querySelectorAll('.ov-lastext p').length).toBe(3)
  expect(doc.querySelectorAll('button').length).toBe(9)
  expect(doc.querySelectorAll('details').length).toBe(3)
  expect(doc.querySelectorAll('details li').length).toBe(9)
  expect(doc.querySelectorAll('.ov-mening').length).toBe(3)
  expect(doc.querySelectorAll('h1,h2,h3,h4').length).toBe(0)
  expect(doc.body.textContent).toContain('Ingen mening i texten säger något om')
})

it('ett svar gäller bara sitt påstående', () => {
  const { container } = render(<VerbalOvning id="verb-replokal" slug="x" />)
  const del = [...container.querySelectorAll('[data-ov-del]')]
  fireEvent.click(del[1].querySelectorAll('button')[1])
  expect(del[1].querySelector('.ov-dom')?.getAttribute('data-dom')).toBe('ratt')
  expect(del[0].querySelector('.ov-dom')?.getAttribute('data-dom')).toBe('tom')
})

it('CSS: en öppnad lösning visar bara facit för sitt eget påstående', () => {
  const css = readFileSync('src/app/globals.css', 'utf8')
  for (const rad of css.split('\n').filter((r) => /^\.ov[:.[].*has\(details\[open\]\).*(ov-kloss|ov-dom)/.test(r) && !r.includes('sess-alt-matris'))) {
    expect(rad).toContain(':not([data-form="verbal"])')
  }
})
