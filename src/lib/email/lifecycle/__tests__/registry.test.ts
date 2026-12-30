// Registret (beslut-mejl-och-radering 1c): kampanjen "Vi ändrar gratisnivån" är
// pensionerad, så en kvarglömd rad i email_schedule hittar ingen mall.
import { describe, expect, it } from 'vitest'

import { resolveLifecycleEmail } from '../registry'

describe('resolveLifecycleEmail', () => {
  it('känner inte längre till gratisnivåns kampanj', () => {
    expect(resolveLifecycleEmail('campaign_gratisniva_andras')).toBeNull()
  })

  it('hittar de nya mejlen med datumsuffix', () => {
    for (const t of ['veckans_uppgift', 'veckans_jobb', 'forsta_uppgiften', 'winback_30', 'fore_dragningen']) {
      expect(resolveLifecycleEmail(`${t}_2027-01-05`)?.type).toBe(t)
    }
  })

  it.each(['komigang_2026-12-31', 'paket_fornyas_2026-12-31', 'vecka_utan_datum_2026-12-31', 'winback_14', 'weekly_digest_2027w1', 'quota_wall_2027w1', 'cancel_followup'])(
    '%s är borttaget: raden i kön avbryts',
    (typ) => expect(resolveLifecycleEmail(typ)).toBeNull()
  )
})
