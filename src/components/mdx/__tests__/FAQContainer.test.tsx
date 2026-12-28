/**
 * FAQ-rubriken (validering 1 och 3, 2026-12-28): utan attribut som förut,
 * utanRubrik utan egen H2, rubrik med texten och id vanliga-fragor.
 */
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import FAQContainer from '../FAQContainer'

describe('FAQContainer', () => {
  it('utan attribut: rubriken som förut', () => {
    const html = renderToStaticMarkup(<FAQContainer><p>x</p></FAQContainer>)
    expect(html.match(/<h2/g)).toHaveLength(1)
    expect(html).toContain('Vanliga Frågor (FAQ)')
  })
  it('utanRubrik: ingen H2', () => {
    expect(renderToStaticMarkup(<FAQContainer utanRubrik="ja"><p>x</p></FAQContainer>)).not.toContain('<h2')
  })
  it('rubrik: egen text med stabilt id', () => {
    const html = renderToStaticMarkup(<FAQContainer rubrik="Vanliga frågor"><p>x</p></FAQContainer>)
    expect(html).toContain('<h2 id="vanliga-fragor"')
    expect(html).toContain('>Vanliga frågor</h2>')
  })
})
