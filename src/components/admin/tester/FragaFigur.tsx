/** En liten bild av frågetypen: figurer i rutnät eller text. Ren dekoration. */

const FIGURTYPER = ['matris', 'figurserie', 'spatial']
const INK = { fill: 'var(--ton-ink)' }

function Form({ form, x, y, stor }: { form: number; x: number; y: number; stor: boolean }) {
  if (form === 0) return <circle cx={x + 10.5} cy={y + 10.5} r={stor ? 6 : 4} style={INK} />
  if (form === 1) return <rect x={x + 5} y={y + 5} width="11" height="11" fill="none" strokeWidth="2" style={{ stroke: 'var(--ton-ink)' }} />
  return <path d={`M${x + 10.5} ${y + 4}l7 12h-14z`} style={INK} opacity={stor ? 0.9 : 0.6} />
}

export default function FragaFigur({ kind, nr, className }: { kind: string; nr: number; className?: string }) {
  const kant = { fill: 'var(--papper)', stroke: 'var(--kant-stark)' }
  if (!FIGURTYPER.includes(kind)) {
    return (
      <svg viewBox="0 0 84 84" aria-hidden="true" className={className}>
        <rect x="6" y="6" width="72" height="72" rx="10" style={kant} />
        {[48, 42, 30].map((b, i) => (
          <rect key={b} x="18" y={20 + i * 12} width={b} height="5" rx="2.5" opacity=".55" style={INK} />
        ))}
        <rect x="18" y="58" width="22" height="8" rx="4" style={{ fill: 'var(--koppar)' }} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 84 84" aria-hidden="true" className={className}>
      {Array.from({ length: 9 }, (_, i) => {
        const x = 7 + (i % 3) * 24
        const y = 7 + Math.floor(i / 3) * 24
        return (
          <g key={i}>
            <rect x={x} y={y} width="21" height="21" rx="4" style={i === 8 ? { ...kant, fill: 'var(--koppar)' } : kant} />
            {i < 8 ? <Form form={(i + nr) % 3} x={x} y={y} stor={i % 2 === 1} /> : null}
          </g>
        )
      })}
    </svg>
  )
}
