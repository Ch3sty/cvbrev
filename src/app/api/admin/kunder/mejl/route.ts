/**
 * POST /api/admin/kunder/mejl { nyckel, ids, amne, text, granska? }
 *
 * Mejl till en eller flera kunder. granska: svarar med mejlet som första
 * mottagaren får det, utan att skicka något. Den som tackat nej hoppas över,
 * och urvalet läses på nytt här, oavsett vad listan visade.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { MAX_MOTTAGARE, MAX_TEXT, byggMejl, lasMottagare, rensaAmne, skickaMejl } from '@/lib/admin/kunder/mejl.server'
import { UUID, fel, loggFel, vakt } from '@/lib/admin/kunder/rutt.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(request: NextRequest) {
  const v = await vakt(request)
  if (!v.ok) return v.svar
  const { ids, granska } = v.body
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every((x) => typeof x === 'string' && UUID.test(x))) {
    return fel(400, 'Välj minst en mottagare.')
  }
  const unika = [...new Set(ids as string[])]
  if (unika.length > MAX_MOTTAGARE) return fel(400, `Högst ${MAX_MOTTAGARE} mottagare per utskick.`)
  const amne = rensaAmne(v.body.amne)
  const text = typeof v.body.text === 'string' ? v.body.text.trim() : ''
  if (!amne) return fel(400, 'Skriv ett ämne.')
  if (!text || text.length > MAX_TEXT) return fel(400, `Skriv en text på högst ${MAX_TEXT} tecken.`)

  let lista: Awaited<ReturnType<typeof lasMottagare>>
  try {
    lista = await lasMottagare(v.admin, unika)
  } catch {
    return fel(500, 'Mottagarna kunde inte läsas. Inget mejl har skickats.')
  }
  const bort = { avbojda: lista.avbojda, utanAdress: lista.utanAdress }
  if (lista.skicka.length === 0) {
    return fel(
      400,
      unika.length > 1
        ? 'Ingen av användarna kan få mejl. De har tackat nej eller saknar adress.'
        : lista.avbojda.length
          ? 'Användaren har tackat nej till mejl.'
          : 'Användaren saknar en giltig e-postadress.',
      bort
    )
  }
  if (granska === true) {
    return NextResponse.json({ ok: true, html: byggMejl(lista.skicka[0], amne, text), antal: lista.skicka.length, ...bort })
  }

  const ensam = unika.length === 1 ? unika[0] : null
  const u = await medLogg(
    v.admin,
    {
      adminId: v.adminId,
      typ: 'mejl',
      userId: ensam,
      beskrivning: ensam ? 'Skickade ett mejl' : `Skickade mejl till ${lista.skicka.length} kunder`,
      metadata: { antal: lista.skicka.length, avbojda: lista.avbojda.length },
      nyckel: v.nyckel,
    },
    () => skickaMejl(v.admin, lista.skicka, amne, text)
  )
  if (!u.ok) return loggFel(u, 'Inget mejl har skickats.')
  return NextResponse.json({ ok: true, ...u.varde, ...bort })
}
