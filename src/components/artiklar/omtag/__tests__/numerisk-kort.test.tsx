import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import NumeriskOvning from '../NumeriskOvning'

afterEach(cleanup)

it.each([['num-regioner', '25'], ['num-bibliotek', '150']])('%s: underlaget, svaren och hela lösningen står i serverns HTML', (id, ratt) => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<NumeriskOvning id={id} slug="x" />), 'text/html')
  expect(doc.querySelectorAll('button').length).toBe(5)
  expect(doc.querySelector('[data-ratt]')!.textContent).toContain(ratt)
  expect(doc.querySelectorAll('details ol > li').length).toBe(3)
  expect(doc.querySelectorAll('.ov-felen li').length).toBe(4)
  expect(doc.querySelector('table, svg[role="img"]')).not.toBeNull()
  expect(doc.querySelectorAll('.ov-anv').length).toBe(2)
  expect(doc.querySelectorAll('h1,h2,h3,h4').length).toBe(0)
})

it('ett fel svar får sin egen förklaring', () => {
  const { container } = render(<NumeriskOvning id="num-regioner" slug="x" />)
  fireEvent.click(container.querySelectorAll('button')[2])
  expect(container.querySelector('.ov-dom')?.getAttribute('data-dom')).toBe('fel')
  expect(container.querySelector('.ov-d3')?.textContent).toContain('Dela med talet från början')
})
