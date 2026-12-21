// @vitest-environment node
/**
 * Tabellramen i artiklarna (2026-12-21): varje tabell med full bredd står i
 * div.overflow-x-auto, ingen får två, små rutnät lämnas.
 */
import { describe, expect, it } from 'vitest'
import { compile } from '@mdx-js/mdx'
import remarkTabellram from '../remarkTabellram'

const kompilera = async (mdx: string) => String(await compile(mdx, { remarkPlugins: [remarkTabellram], jsx: true }))
const antal = (s: string, monster: RegExp) => (s.match(monster) ?? []).length
const RAM = /div className="overflow-x-auto my-6"><table className="w-full[^"]*">/g

describe('remarkTabellram', () => {
  it('lägger ramen runt en ensam tabell', async () => {
    const ut = await kompilera('Text.\n\n<table className="w-full border-collapse my-6">\n<tbody><tr><td>a</td></tr></tbody>\n</table>\n')
    expect(antal(ut, RAM)).toBe(1)
  })

  it('lämnar en tabell som redan har ramen', async () => {
    const ut = await kompilera('<div className="my-8 overflow-x-auto">\n<table className="w-full">\n<tbody><tr><td>a</td></tr></tbody>\n</table>\n</div>\n')
    expect(antal(ut, /overflow-x-auto/g)).toBe(1)
  })

  it('ramar in tabeller inne i andra element', async () => {
    const ut = await kompilera('<section>\n<table className="w-full">\n<tbody><tr><td>a</td></tr></tbody>\n</table>\n</section>\n')
    expect(antal(ut, RAM)).toBe(1)
  })

  it('lämnar små rutnät utan full bredd', async () => {
    const ut = await kompilera('<table className="border-collapse my-4 text-center">\n<tbody><tr><td>a</td></tr></tbody>\n</table>\n')
    expect(ut).not.toContain('overflow-x-auto')
  })

  it('rör inte texten i tabellen', async () => {
    const ut = await kompilera('<table className="w-full">\n<thead><tr><th>C-poäng</th></tr></thead>\n<tbody><tr><td>Andel 4 %</td></tr></tbody>\n</table>\n')
    expect(ut).toContain('C-poäng')
    expect(ut).toContain('Andel 4 %')
  })
})
