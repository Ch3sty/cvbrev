/**
 * Det som gör profilen din (skissen D1, bara Premium efter 120): högst tre
 * delar som drar åt andra hållet än sitt personlighetsdrag. Meningen först,
 * bilden som stöd: personlighetsdraget som fylld punkt, delen som ring.
 * Ord, aldrig tal. Känsliga delar tas aldrig med (skiljer.ts).
 */

import { IkonInfo } from './Bilder'
import { Skillnad } from './Diagram'
import { COPY } from './resultat-copy'
import type { VySkillnad } from './vy'

export default function Skiljer({ skiljer }: { skiljer: VySkillnad[] }) {
  const S = COPY.skiljer
  return (
    <section className="pers-skiljer" aria-labelledby="pers-skiljer-h" data-skiljer="">
      <div className="pers-skiljer-huvud">
        <p className="pers-kort-ey">{S.ey}</p>
        <h2 className="pers-avsnitt-h" id="pers-skiljer-h">
          {skiljer.length ? S.rubrik(skiljer.length) : S.ey}
        </h2>
        <p className="pers-text">{S.text}</p>
        <p className="pers-info-rad">
          <IkonInfo storlek={16} />
          {S.prelim}
        </p>
      </div>
      {skiljer.length ? (
        skiljer.map((s) => (
          <div key={s.delNamn} className="pers-sk-kort pers-kort-lyft">
            <h3>{s.rubrik}</h3>
            <p>{s.text}</p>
            <Skillnad zDrag={s.zDrag} zDel={s.zDel} dragNamn={s.dragNamn} delNamn={s.delNamn} />
          </div>
        ))
      ) : (
        <div className="pers-kort">
          <p className="pers-text">{S.ingen}</p>
        </div>
      )}
    </section>
  )
}
