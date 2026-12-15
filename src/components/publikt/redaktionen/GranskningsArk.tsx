/**
 * Granskningsarket (skissen docs/design/redaktionen-2026-12, del C och D):
 * redaktionens märke över ett ark där varje rad bockas av mot en källa och
 * raden som inte går att belägga stryks. Dekor: hela bilden är aria-hidden,
 * texten på sidan säger samma sak.
 */

import RedaktionsMarke, { Bock } from '@/components/publikt/innehall/RedaktionsMarke'
import './redaktionen.css'

type Rad = { bredd: readonly number[]; stryk?: boolean }

const RADER_KORT: readonly Rad[] = [
  { bredd: [94, 70] },
  { bredd: [88, 52] },
  { bredd: [80], stryk: true },
  { bredd: [91, 64] },
]

const RADER_LANG: readonly Rad[] = [
  { bredd: [92, 66] },
  { bredd: [86, 58] },
  { bredd: [78], stryk: true },
  { bredd: [94, 40] },
  { bredd: [83, 71] },
]

export default function GranskningsArk({ kalla, lang = false }: { kalla: string; lang?: boolean }) {
  return (
    <div className="rd-illu" aria-hidden="true">
      <RedaktionsMarke className="rd-stort-marke" storlek={92} />
      <div className="rd-ark">
        {(lang ? RADER_LANG : RADER_KORT).map((r, i) => (
          <div key={i} className={`rd-ark-rad${r.stryk ? ' rd-stryk' : ''}`}>
            <div>
              {r.bredd.map((b, j) => (
                <span key={j} style={{ width: `${b}%` }} />
              ))}
            </div>
            <i className="rd-ok">{r.stryk ? '×' : <Bock />}</i>
          </div>
        ))}
        <span className="rd-ark-kalla">Källa: {kalla}</span>
        <span className="rd-ark-lapp">Går inte att belägga, stryks</span>
      </div>
    </div>
  )
}
