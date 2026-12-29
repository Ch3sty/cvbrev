// Delat för kontrollskripten till övningskortet
// (docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md, K15 till K17).
import fs from 'node:fs'
import path from 'node:path'

export const ROT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..')

export const VAG_A = [
  'matrigma-test',
  'alva-labs-logiktest',
  'logiktest-exempel-med-losningar',
  'matrislogik-test-guide',
  'logiskt-test-figurer',
  'rotation-test-guide',
]
export const VAG_B = [
  'aon-cut-e-test',
  'cubiks-logiks-test',
  'deduktivt-induktivt-test',
  'logiska-tester',
  'numeriskt-test-guide',
  'shl-test',
  'verbalt-test-guide',
]
export const SIDOR = [...VAG_A, ...VAG_B]

/** Sidans huvudord för fraskvoten (V18). */
export const HUVUDORD = {
  'matrigma-test': 'matrigma',
  'alva-labs-logiktest': 'alva',
  'logiktest-exempel-med-losningar': 'logiktest',
  'matrislogik-test-guide': 'matris',
  'logiskt-test-figurer': 'figur',
  'rotation-test-guide': 'spatial',
  'aon-cut-e-test': 'aon',
  'cubiks-logiks-test': 'cubiks',
  'deduktivt-induktivt-test': 'deduktiv',
  'logiska-tester': 'logisk',
  'numeriskt-test-guide': 'numerisk',
  'shl-test': 'shl',
  'verbalt-test-guide': 'verbal',
}

/** MDX-texten utan frontmatter, med LF. */
export function lasMdx(slug) {
  const t = fs.readFileSync(path.join(ROT, 'content/artiklar', `${slug}.mdx`), 'utf8').replace(/\r\n/g, '\n')
  const m = t.match(/^---\n[\s\S]*?\n---\n/)
  return m ? t.slice(m[0].length) : t
}

export const attribut = (s) => Object.fromEntries([...s.matchAll(/(\w+)="([^"]*)"/g)].map((a) => [a[1], a[2]]))

/** Datafilerna i src/lib/artikelfigurer, id till rad. */
export function data() {
  const las = (f) => JSON.parse(fs.readFileSync(path.join(ROT, 'src/lib/artikelfigurer', f), 'utf8'))
  const figur = new Map()
  for (const f of ['matriser.json', 'serier.json', 'analogier.json', 'omtag-exempel.json', 'bild-matriser.json', 'bild-serier.json']) {
    if (!fs.existsSync(path.join(ROT, 'src/lib/artikelfigurer', f))) continue
    for (const q of las(f)) figur.set(q.id, { ...q, fil: f })
  }
  for (const f of ['spatial.json', 'talserier.json', 'ordforrad.json']) {
    for (const q of las(f)) figur.set(q.id, { ...q, fil: f })
  }
  return figur
}

export const BOKSTAV = (i) => String.fromCharCode(65 + i)
