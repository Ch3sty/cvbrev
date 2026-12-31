/**
 * Övningsrutan i testartiklarna, en per sida:
 *
 *   <Ovningar uppgifter="dt-slutsats,dt-kedja,ded-ordna" />
 *
 * Serverkomponent. Varje övning står färdig i serverns HTML, med fråga,
 * svar, rätt svar, varför de andra är fel och lösningen i ord. Läsaren ser en
 * i taget. Inga rubrikelement: artikelns rubriker och innehållsförteckning
 * ändras inte. Okänt id stoppar bygget.
 *
 * Uppgifterna är artiklarnas egna (artikelfigurer/ovningar.server.ts), så
 * facit får stå på sidan. Inget ur bankerna.
 */
import type { ReactNode } from 'react'
import { artikelOvning, type ArtikelOvning, type EnkelOvning } from '@/lib/artikelfigurer/ovningar.server'
import { artikelFigur } from '@/lib/artikelfigurer/figurer6.server'
import { ARTIKELKROPPAR } from '@/lib/artikelfigurer/kroppar8.server'
import { FRAGA, HJALP, altBild, brade, felText, steg as kroppSteg } from '@/lib/spatialV1/kropp8/motor'
import { SpatialSvg } from '@/lib/spatialV1/ritare'
import { SekvensBild } from '@/lib/spatialV1/VikPapper'
import { antalOrd } from '@/components/session/copy'
import { arProvTyp, provAntal } from '@/lib/tests/prov-typer'
import Fs6Figur from '../omtag/Fs6Figur'
import { KroppBild } from '../omtag/KroppOvning'
import { SpatialFacit, TarningVand, TarningsFacit, spatialUppgift, tarningsUppgift } from '../Steg2Uppgift'
import OvningBild, { PrickHorn } from './bilder'
import OvningarKlient from './OvningarKlient'
import { DeduktivKort, EnkelKort, FigurSteg, KroppSteg, NumeriskKort, OrdKort, TalKort } from './OvningKort'
import './ovningar.css'

const BOKSTAV = (i: number) => 'ABCDEF'[i]
const punkt = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`)

/* ------------------------------------------------ lösningen i ord */

/** Hela lösningen som text, hopfälld. Finns alltid i HTML:en. */
function Fakta({ svar, steg, fel }: { svar: string; steg?: ReactNode[]; fel?: { namn: string; text: string }[] }) {
  const f = (fel ?? []).filter((x) => x.text)
  return (
    <details className="yt-text">
      <summary>{steg ? 'Läs lösningen som text' : 'Därför är de andra svaren fel'}</summary>
      <div>
        <p>
          <b>Rätt svar:</b> {punkt(svar)}
        </p>
        {steg ? (
          <ol>
            {steg.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        ) : null}
        {f.length ? (
          <>
            {steg ? (
              <p>
                <b>Därför är de andra svaren fel</b>
              </p>
            ) : null}
            <ul>
              {f.map((x) => (
                <li key={x.namn}>
                  <b>{punkt(x.namn)}</b> {x.text}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </details>
  )
}

/* ------------------------------------------------ figurerna */

const SP_FRAGA = { B: 'Hur ser arket ut när det har vikts upp?', C: 'Vilken tärning kan vara samma som den första?', D: 'Hur ser arket ut när det är ihopvikt?' } as const

/** Regeln som behövs för att bara ett svar ska stämma. */
const SP_UNDER: Record<string, string> = {
  'sp-art-iprov-ihop': 'Hålen är ritade på den första bilden. När arket är ihopvikt syns bara hål som går genom alla lager.',
  'sp-art-u1-ihop': 'När arket är ihopvikt syns bara hål som går genom båda lagren.',
  'sp-art-iprov-klipp': 'Arket viks tre gånger. Sedan klipps ett hörn bort och ett hål stansas genom alla lager.',
  'sp-art-u1-kub': 'Varje symbol finns på bara en sida av tärningen.',
}

function SpatialBild({ id }: { id: string }) {
  const u = spatialUppgift(id)
  const n = u.sekvens?.length ?? 0
  if (u.sekvens)
    return (
      <div className="yt-spfig matrisyta">
        <div className="yt-sekvens">
          {u.sekvens.map((_, i) => (
            <figure key={i}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <SekvensBild form={u.form as 'B' | 'D'} sekvens={u.sekvens!} i={i} />
              </svg>
              <figcaption>{u.form === 'B' && i === n - 1 ? 'Stansa' : n > 2 || (u.form === 'D' && n > 1) ? `Vik ${i + 1}` : 'Vik'}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    )
  return (
    <div className="yt-spfig matrisyta">
      <div className="yt-kub">
        <SpatialSvg fig={u.referens!} className="block h-full w-full" />
      </div>
    </div>
  )
}

function EnkelBild({ o }: { o: EnkelOvning }) {
  return (
    <div className="yt-underlag">
      {o.tabell ? (
        <div className="yt-tabell" data-bred={o.tabell.kol.length > 3 ? '' : undefined}>
          <table>
            <thead>
              <tr>
                {o.tabell.kol.map((k) => (
                  <th key={k} scope="col">
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {o.tabell.rader.map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) =>
                    i ? (
                      <td key={i} data-kol={o.tabell!.kol[i]}>
                        {v}
                      </td>
                    ) : (
                      <th key={i} scope="row">
                        {v}
                      </th>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {o.bild ? <OvningBild bild={o.bild} /> : null}
      {o.text ? <p>{o.text}</p> : null}
      {o.pastaende ? (
        <p className="yt-pastaende">
          <b>Påstående</b> {o.pastaende}
        </p>
      ) : null}
    </div>
  )
}

const Losrub = () => <p className="yt-losrub">Så här löser du den</p>
const Steg = ({ steg }: { steg: string[] }) => (
  <ol className="yt-steg">
    {steg.map((s, i) => (
      <li key={i}>{s}</li>
    ))}
  </ol>
)

/* ------------------------------------------------ varje sort */

function Ovningen({ o }: { o: ArtikelOvning }) {
  if (o.slag === 'ded') {
    const alt = o.u.options
    const ratt = alt.length ? alt[o.g.ratt as number] : null
    const fel = (o.g as { fel?: ({ text: string } | null)[] }).fel
    return (
      <>
        <DeduktivKort u={o.u} g={o.g} />
        <Fakta
          svar={ratt ?? 'se det sista steget'}
          steg={o.steg.map((s) => (
            <>
              {s.nr.length ? <b>Villkor {s.nr.join(' och ')}. </b> : null}
              {s.text}
            </>
          ))}
          fel={alt.map((a, i) => ({ namn: a, text: fel?.[i]?.text ?? '' }))}
        />
      </>
    )
  }
  if (o.slag === 'num') {
    const f = o.q.facit6
    return (
      <>
        <NumeriskKort u={o.u} ratt={o.ratt} facit6={f} />
        <Fakta svar={f.facittext} steg={o.q.explanation.split('\n').filter(Boolean)} fel={o.q.options.length ? o.q.options.map((x, i) => ({ namn: x.text, text: f.fel[i]?.text ?? '' })) : f.fel.flatMap((x) => (x?.v !== undefined ? [{ namn: `${x.v} ${f.enhet}`.trim(), text: x.text }] : []))} />
      </>
    )
  }
  if (o.slag === 'tal')
    return (
      <>
        <TalKort id={o.id} v={o.v} g={o.g} ratt={o.ratt} dom={o.dom} />
        <Fakta
          svar={o.g.facit.join(' och ')}
          steg={o.g.steg.map(([rubrik, text]) => (
            <>
              <b>{punkt(rubrik)}</b> {text}
            </>
          ))}
        />
      </>
    )
  if (o.slag === 'ord')
    return (
      <>
        <OrdKort d={o.d} />
        <Fakta svar={o.d.options[o.d.rattVisat]} fel={o.d.options.map((x, i) => ({ namn: x, text: o.d.misstag[i] }))} />
      </>
    )
  if (o.slag === 'spatial') {
    const u = spatialUppgift(o.id)
    const fel = u.misstag ?? []
    return (
      <>
        <EnkelKort
          bild={<SpatialBild id={o.id} />}
          fraga={SP_FRAGA[u.form as 'B' | 'C' | 'D']}
          under={SP_UNDER[o.id]}
          fig
          alt={u.options.map((f, i) => (
            <SpatialSvg key={i} fig={f} className="block h-full w-full" />
          ))}
          ratt={u.correctAnswer}
          fel={fel}
          dom={o.dom}
          losning={
            <>
              <Losrub />
              <SpatialFacit id={o.id} />
            </>
          }
        />
        <Fakta svar={BOKSTAV(u.correctAnswer)} steg={o.steg} fel={fel.map((text, i) => ({ namn: BOKSTAV(i), text }))} />
      </>
    )
  }
  if (o.slag === 'tarningar') {
    const u = tarningsUppgift(o.id)
    const alt = ['Ja, lika', 'Nej, olika']
    return (
      <>
        <EnkelKort
          bild={
            <div className="yt-spfig matrisyta">
              <div className="yt-tvakub">
                {u.vyer.map((v, i) => (
                  <figure key={i}>
                    <SpatialSvg fig={{ kind: 'kub', ...v }} className="block h-full w-full" />
                    <figcaption>Tärning {i + 1}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          }
          fraga="Kan tärningarna vara lika?"
          under="Lika betyder samma tärning, bara vriden. Varje symbol finns på bara en sida."
          alt={alt}
          ratt={u.correctAnswer}
          fel={alt.map((_, i) => (i === u.correctAnswer ? '' : o.fel))}
          dom={o.dom}
          losning={
            <>
              <Losrub />
              <TarningsFacit id={o.id} />
            </>
          }
        />
        <Fakta svar={alt[u.correctAnswer]} steg={o.steg} />
      </>
    )
  }
  if (o.slag === 'kropp') {
    const { k, beskrivning, svarText } = ARTIKELKROPPAR[o.id]
    const fel = k.alt.map((_, i) => (i === k.svar ? '' : felText(k, i)))
    return (
      <>
        <EnkelKort
          bild={
            <div className="sess-brade yt-kropp8" role="img" aria-label={beskrivning} data-kropp-brade="">
              <KroppBild svg={brade(k)} className="k8-bild" />
            </div>
          }
          fraga={FRAGA[k.sort](k)}
          under={HJALP[k.sort](k)}
          fig
          namn={svarText}
          alt={k.alt.map((_, i) => (
            <KroppBild key={i} svg={altBild(k, i) ?? ''} className="yt-k8alt" />
          ))}
          ratt={k.svar}
          fel={fel}
          dom="Lösningen visas på brädet, ett steg i taget."
          losning={
            <>
              <Losrub />
              <KroppSteg k={k} steg={kroppSteg(k).map((s) => s.text)} />
            </>
          }
        />
        <Fakta svar={BOKSTAV(k.svar)} fel={fel.map((text, i) => ({ namn: BOKSTAV(i), text }))} />
      </>
    )
  }
  if (o.slag === 'figur') {
    const f = artikelFigur(o.id)!
    const nr = f.alternativ.map((_, i) => String(i + 1))
    return (
      <>
        <EnkelKort
          bild={null}
          fraga={f.fraga}
          under={f.hjalp ?? undefined}
          fig
          tecken={f.udda ? nr : undefined}
          alt={f.alternativ.map((c, i) => (
            <Fs6Figur key={i} c={c} />
          ))}
          ratt={f.ratt}
          fel={f.fel}
          losning={
            <>
              <Losrub />
              <FigurSteg g={f.facit}>
                <Steg steg={f.facit.steg.map((s) => `${punkt(s.rubrik)} ${s.text}`)} />
              </FigurSteg>
            </>
          }
        />
        <p className="sr-only">{f.beskrivning}</p>
        <Fakta svar={f.udda ? `figur ${f.ratt + 1}` : BOKSTAV(f.ratt)} steg={f.facit.steg.map((s) => `${punkt(s.rubrik)} ${s.text}`)} />
      </>
    )
  }
  return (
    <>
      <EnkelKort
        bild={<EnkelBild o={o} />}
        fraga={o.fraga}
        fig={!!o.altBild}
        namn={o.altBild ? o.alt : undefined}
        alt={o.altBild ? o.alt.map((_, i) => <PrickHorn key={i} i={i} />) : o.alt}
        ratt={o.ratt}
        fel={o.fel}
        losning={
          <>
            <Losrub />
            <Steg steg={o.steg} />
            {o.vand ? <TarningVand /> : null}
          </>
        }
      />
      <Fakta svar={o.alt[o.ratt]} fel={o.alt.map((namn, i) => ({ namn, text: o.fel[i] }))} />
    </>
  )
}

/* ------------------------------------------------ rutan */

/** Utan JavaScript syns alla övningar och lösningar, och knapparna som inte fungerar döljs. */
const UTAN_JS = '.yt .yt-huv,.yt .yt-fore,.yt-kroppsteg button{display:none}.yt .yt-ov,.yt .yt-splos,.yt .yt-text,.yt .yt-ovnamn{display:block!important}.yt .yt-ov+.yt-ov{margin-top:40px}.tk-hur{display:block!important}.tk-visa{display:none!important}'

export default function Ovningar({ uppgifter, slug = '', provovanfor }: { uppgifter: string; slug?: string; provovanfor?: string }) {
  const lista = uppgifter.split(',').map((x) => artikelOvning(x.trim()))
  const tillProv = arProvTyp(provovanfor) ? `Gör ${antalOrd(provAntal(provovanfor))} nya uppgifter` : null
  return (
    <section id="ovningar" className="yt not-prose prov-rum" aria-label="Övningar med lösning">
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: UTAN_JS }} />
      </noscript>
      <OvningarKlient
        slug={slug}
        tillProv={tillProv}
        poster={lista.map((o) => ({ id: o.id, namn: o.namn, tips: o.tips, typ: o.slag }))}
        ovningar={lista.map((o) => (
          <Ovningen key={o.id} o={o} />
        ))}
      />
    </section>
  )
}
