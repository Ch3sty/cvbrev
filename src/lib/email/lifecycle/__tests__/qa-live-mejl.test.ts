/**
 * Mejlen efter klicktestet på live 2026-11-22 (F3 till F5 och Övrigt).
 * Mallarna renderas i minnet, inget skickas.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { generatePasswordResetEmailHTML } from '@/lib/email/password-reset-email-generator'
import { generateConfirmationEmailHTML, generateConfirmationEmailText } from '@/lib/email/confirmation-email-generator'

const losen = () => generatePasswordResetEmailHTML({ userEmail: 'a@b.se', userName: 'Sara', resetUrl: 'https://www.jobbcoach.ai/x' })
const bekr = () => generateConfirmationEmailHTML({ userEmail: 'a@b.se', userName: 'Sara', confirmationUrl: 'https://www.jobbcoach.ai/y' })

/** Emoji och bildsymboler (inte typografiska pilar, punkter och mittpunkter). */
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u

describe('lösenordsmejlet (F3, F5)', () => {
  it('har ingen tom rund ikonplatta kvar', () => {
    expect(losen()).not.toMatch(/border-radius:\s*50%/)
  })

  it('ryms i 600 px: huvudtabellen är flytande med max 600', () => {
    const html = losen()
    expect(html).not.toMatch(/<table width="600"/)
    expect(html).toMatch(/<table width="100%"[^>]*max-width: 600px/)
  })
})

describe('bekräftelsemejlet (F4, F5)', () => {
  it('har ingen kuvertemoji och ingen ikonplatta', () => {
    const html = bekr()
    expect(html).not.toMatch(/✉/u)
    expect(html).not.toMatch(/border-radius:\s*50%/)
  })

  it('ryms i 600 px', () => {
    expect(bekr()).not.toMatch(/<table width="600"/)
  })

  it('textversionen har inget gammalt år', () => {
    expect(generateConfirmationEmailText({ userEmail: 'a@b.se', confirmationUrl: 'u' })).not.toMatch(/2024/)
  })
})

describe('inga emoji som bild i mallarna till användare', () => {
  const rot = path.join(__dirname, '..', '..')
  const filer: string[] = []
  const gaIgenom = (dir: string) => {
    for (const namn of fs.readdirSync(dir)) {
      const p = path.join(dir, namn)
      if (fs.statSync(p).isDirectory()) {
        if (namn !== '__tests__') gaIgenom(p)
      } else if (/\.tsx?$/.test(namn)) filer.push(p)
    }
  }
  gaIgenom(rot)

  it.each(filer.map((f) => [path.relative(rot, f), f]))('%s', (_namn, fil) => {
    expect(fs.readFileSync(fil, 'utf8')).not.toMatch(EMOJI)
  })
})
