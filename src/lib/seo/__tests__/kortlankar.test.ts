/**
 * Korta adresser för YouTube-filmernas länkar (/yt/<namn>): tillfälliga,
 * märkta som YouTube-trafik, ett hopp, och målet finns i koden.
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import nextConfig from '../../../../next.config'

const ROT = path.resolve(__dirname, '../../../..')

type Rad = { source: string; destination: string; permanent?: boolean; has?: unknown }

/** Finns sidan? Artiklar är mdx-filer, övriga sidor en page.tsx under (public). */
const malFinns = (sokvag: string) => {
  const artikel = sokvag.match(/^\/artiklar\/([a-z0-9-]+)$/)
  if (artikel) return fs.existsSync(path.join(ROT, 'content', 'artiklar', `${artikel[1]}.mdx`))
  return fs.existsSync(path.join(ROT, 'src', 'app', '(public)', ...sokvag.split('/').filter(Boolean), 'page.tsx'))
}

describe('korta adresser för YouTube', () => {
  it('finns för filmerna som är ute eller på väg ut', async () => {
    const lista = (await nextConfig.redirects!()) as Rad[]
    for (const kalla of ['/yt/matrigma', '/yt/matrigma-guide', '/yt/matrigma-ova', '/yt/alva', '/yt/alva-guide', '/yt/alva-ova', '/yt/logiktest', '/yt/logiktest-guide', '/yt/logiktest-ova',
      '/yt/nivaer', '/yt/nivaer-guide', '/yt/nivaer-ova', '/yt/matrigma10', '/yt/matrigma10-guide', '/yt/matrigma10-ova',
      '/yt/personlighet', '/yt/personlighet-guide', '/yt/personlighet-ova', '/yt/map', '/yt/map-guide', '/yt/map-ova',
      '/yt/iprov', '/yt/iprov-guide', '/yt/iprov-ova',
      '/yt/personlighet-intervju', '/yt/personlighet-intervju-guide', '/yt/personlighet-intervju-ova',
      '/yt/farg', '/yt/farg-guide', '/yt/farg-ova', '/yt/testet', '/yt/testet-guide', '/yt/testet-ova', '/yt/bla',
      '/yt/polis', '/yt/polis-guide', '/yt/polis-ova', '/yt/ai', '/yt/ai-guide', '/yt/ai-ova']) {
      expect(lista.filter((r) => r.source === kalla), kalla).toHaveLength(1)
    }
  })

  it('är tillfälliga, märkta som YouTube och pekar med ett hopp på en sida som finns', async () => {
    const lista = (await nextConfig.redirects!()) as Rad[]
    const kallor = new Set(lista.filter((r) => !r.has).map((r) => r.source))
    const korta = lista.filter((r) => r.source.startsWith('/yt/'))
    expect(korta.length).toBeGreaterThan(0)
    expect(new Set(korta.map((k) => k.source)).size).toBe(korta.length)
    for (const k of korta) {
      expect(k.source).toMatch(/^\/yt\/[a-z0-9-]+$/)
      expect(k.permanent, k.source).toBe(false)
      const mal = new URL(k.destination, 'https://www.jobbcoach.ai')
      expect(mal.searchParams.get('utm_source'), k.source).toBe('youtube')
      expect(mal.searchParams.get('utm_medium'), k.source).toBe('video')
      expect(mal.searchParams.get('utm_campaign'), k.source).toBeTruthy()
      expect(['beskrivning', 'kommentar'], k.source).toContain(mal.searchParams.get('utm_content'))
      expect(kallor.has(mal.pathname), `${k.source} → ${mal.pathname}`).toBe(false)
      expect(malFinns(mal.pathname), `${k.source} → ${mal.pathname}`).toBe(true)
    }
  })
})
