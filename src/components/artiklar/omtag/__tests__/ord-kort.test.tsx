import { readFileSync } from 'node:fs'
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import ORD from '@/lib/artikelfigurer/ordforrad.json'
import OrdOvning from '../OrdOvning'

afterEach(cleanup)
const mdx = readFileSync('content/artiklar/ordforstaelse-test.mdx', 'utf8')
const kort = [...mdx.matchAll(/<OrdOvning id="([^"]+)">\r?\n\r?\n\*\*Rätt svar: ([A-E]), ([^*]+)\.\*\*/g)]

it('artikelns nio kort har rätt bokstav och ord i lösningen', () => {
  expect(kort.length).toBe(9)
  for (const [, id, bokstav, ord] of kort) {
    const u = ORD.find((x) => x.id === id)!
    expect('ABCDE'[u.correctAnswer], id).toBe(bokstav)
    expect(u.options[u.correctAnswer], id).toBe(ord)
  }
})

it('ordet, svaren och lösningen står i serverns HTML', () => {
  const doc = new DOMParser().parseFromString(renderToStaticMarkup(<OrdOvning id="of-art-01">Texten.</OrdOvning>), 'text/html')
  expect(doc.body.textContent).toContain('FLITIG')
  expect(doc.querySelectorAll('button').length).toBe(5)
  expect(doc.querySelector('details .ov-los-kropp')?.textContent).toContain('Texten.')
  expect(doc.querySelectorAll('h1,h2,h3,h4').length).toBe(0)
})

it('ett svar rör bara det egna kortet', () => {
  const { container } = render(
    <>
      <OrdOvning id="of-art-01">a</OrdOvning>
      <OrdOvning id="of-art-11">b</OrdOvning>
    </>,
  )
  const [a, b] = [...container.querySelectorAll('.ov')]
  fireEvent.click(a.querySelectorAll('button')[1])
  expect(a.querySelector('.ov-dom')?.getAttribute('data-dom')).toBe('ratt')
  expect(b.querySelector('.ov-dom')?.getAttribute('data-dom')).toBe('tom')
  expect(b.hasAttribute('data-facit')).toBe(false)
})
