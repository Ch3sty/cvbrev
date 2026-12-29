// K17 och V17: ingen uppgift står på två sidor.
//
//   node scripts/ovningskort/dubbletter.mjs
//
// Grep på uppgifts-id i alla artiklar (content/artiklar/*.mdx): varje id i
// Ovning, MatrisUppgift, UttagenUppgift, SpatialUppgift, TalserieUppgift och
// OrdUppgift ska stå på en sida. Facit-komponenterna (MatrisFacit,
// SpatialFacit, TalserieUppgift med facit) räknas till sin uppgift. Ett övningskort ska dessutom bara
// stå en gång på sin sida. Avvikelser skrivs ut, slutkod 1 om någon finns.
import fs from 'node:fs'
import path from 'node:path'
import { ROT, SIDOR } from './gemensamt.mjs'

const MAPP = path.join(ROT, 'content/artiklar')
const UPPGIFT = /<(Ovning|MatrisUppgift|UttagenUppgift|SpatialUppgift|TalserieUppgift|OrdUppgift)\s([^>]*?)\/?>/g

const sidorPerId = new Map()
const avvikelser = []
for (const fil of fs.readdirSync(MAPP).filter((f) => f.endsWith('.mdx'))) {
  const slug = fil.replace(/\.mdx$/, '')
  const t = fs.readFileSync(path.join(MAPP, fil), 'utf8')
  const paSidan = new Map()
  for (const m of t.matchAll(UPPGIFT)) {
    // Facitvarianten (<TalserieUppgift id="..." facit />) hör till sin uppgift.
    if (/(^|\s)facit(\s|$|=)/.test(m[2])) continue
    const id = m[2].match(/\bid="([^"]+)"/)?.[1]
    if (!id) continue
    if (!sidorPerId.has(id)) sidorPerId.set(id, new Set())
    sidorPerId.get(id).add(slug)
    paSidan.set(id, (paSidan.get(id) ?? 0) + 1)
  }
  for (const [id, n] of paSidan) if (n > 1) avvikelser.push(`${id} står ${n} gånger på ${slug}`)
}
for (const [id, sidor] of sidorPerId) if (sidor.size > 1) avvikelser.push(`${id} står på ${[...sidor].join(', ')}`)

const pa13 = [...sidorPerId].filter(([, s]) => [...s].some((x) => SIDOR.includes(x))).length
console.log(`Uppgifts-id: ${sidorPerId.size} i alla artiklar, ${pa13} på de 13 sidorna.`)
for (const a of avvikelser) console.log(`  AVVIKELSE ${a}`)
console.log(`Dubbletter: ${avvikelser.length} avvikelser.`)
process.exit(avvikelser.length ? 1 : 0)
