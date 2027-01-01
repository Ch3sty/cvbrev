/**
 * Kortet "Vill du öva mer?", en gång per artikel. Vad som är gratis och vad
 * som ingår i Premium står i var sin lista. Antalen läses ur BANK_PER_TYP.
 * Inga länkar: kortet ska inte bli en säljyta till på sidan.
 *
 *   <OvaMer typ="deduktiv" />
 */
import { BANK_PER_TYP as B, BANK_TEXT, bankTal } from '@/lib/tester/bankbredd'
import './ovningar.css'

const STEG = 'Efter varje svar kan du följa lösningen steg för steg.'
const TEXT: Record<string, string> = {
  deduktiv: `Vi har ${bankTal(B.deduktiv)} deduktiva uppgifter på samma bräden som här. ${STEG}`,
  numerisk: `Vi har ${bankTal(B.numeriskt)} numeriska uppgifter på samma bräden som här. ${STEG}`,
  iprov: `Hos oss övar du synonymer, motsatsord, talserier, pappersvikning och tärningar på samma bräden som här. ${STEG}`,
  spatial: `Vi har ${bankTal(B.spatial)} spatiala uppgifter i flera sorter, från pappersvikning till kroppar av kuber. ${STEG}`,
  verbal: `Vi har ${bankTal(B.verbalt)} verbala uppgifter till texter som vi har skrivit själva. ${STEG}`,
  aon: `Hos oss övar du på figurserier, numeriska och verbala uppgifter. Uppgifter i samma form som switchChallenge och gapChallenge har vi inte. ${STEG}`,
  cubiks: `Hos oss övar du på alla tre delarna: ${bankTal(B.verbalt)} verbala uppgifter, ${bankTal(B.numeriskt)} numeriska och ${bankTal(B.figurer)} figurserier. ${STEG}`,
  shl: `Hos oss övar du på alla tre deltesten: ${bankTal(B.deduktiv)} deduktiva uppgifter, ${bankTal(B.numeriskt)} numeriska och ${bankTal(B.figurer)} figurserier. ${STEG}`,
  logik: `Hos oss övar du på ${bankTal(B.matris)} matriser, ${bankTal(B.talserier)} talserier och ${bankTal(B.deduktiv)} deduktiva uppgifter. ${STEG}`,
  alla: `Vi har ${BANK_TEXT} i åtta testtyper, bland annat alla sju som du nyss prövade. ${STEG}`,
}

export default function OvaMer({ typ }: { typ: string }) {
  const text = TEXT[typ]
  if (!text) throw new Error(`OvaMer: ${typ} finns inte`)
  return (
    <section className="tk-kort tk-mer not-prose" aria-label="Vill du öva mer?">
      <p className="tk-merrub">Vill du öva mer?</p>
      <p className="tk-merin">{text}</p>
      <div className="tk-tva">
        <div>
          <b>Gratis med konto</b>
          <ul>
            <li>Nivåkollen, en gång per testtyp</li>
            <li>Ett test på grundnivå varje dag</li>
          </ul>
        </div>
        <div>
          <b>Med Premium</b>
          <ul>
            <li>Träna: uppgifterna följer din nivå, och varje svar förklaras</li>
            <li>De svårare nivåerna</li>
            <li>{typ === 'iprov' ? 'Övningsprovet med de sex deltesten i provets ordning och tid' : 'Övningsprovet mot klockan'}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
