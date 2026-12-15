/**
 * Bilden på startskärmen för Personlighetstest Fördjupat, låst (skissen
 * H4b): resultatkortet, frågan, rapporten och yrkesområdena. Ritad av ur
 * skissen, inte nyritad. Ren svg med fasta proportioner (CLS 0).
 */

export default function H4bBild() {
  return (
    <svg className="pers-h4b-bild" width="360" height="120" viewBox="0 0 360 120" aria-hidden="true" focusable="false">
      <g transform="translate(8 14) rotate(-5 60 40)">
        <rect width="118" height="74" rx="14" fill="#F5F6FC" />
        <rect x="12" y="12" width="44" height="9" rx="4.5" fill="#DFE3F6" />
        <rect x="12" y="30" width="90" height="7" rx="3.5" fill="#1B2246" />
        <rect x="12" y="42" width="62" height="7" rx="3.5" fill="#1B2246" />
        <rect x="12" y="56" width="80" height="6" rx="3" fill="#C9CEEA" />
      </g>
      <g transform="translate(108 2)">
        <circle cx="15" cy="15" r="15" fill="#F4B98A" />
        <text x="15" y="22" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="19" fill="#1A1206">
          ?
        </text>
      </g>
      <g transform="translate(148 6) rotate(3 40 54)">
        <rect x="8" y="6" width="80" height="104" rx="6" fill="#2B3470" />
        <rect width="80" height="104" rx="6" fill="#FFFFFF" />
        <rect width="80" height="9" rx="3" fill="#E07A2F" />
        <rect x="10" y="18" width="40" height="7" rx="3" fill="#1B2246" />
        <path d="M10 52 C22 52 28 32 40 32 C52 32 58 52 70 52 Z" fill="#E4E7F4" />
        <circle cx="40" cy="50" r="3.5" fill="#E07A2F" />
        <rect x="10" y="62" width="58" height="4" rx="2" fill="#DAD7D0" />
        <rect x="10" y="72" width="44" height="4" rx="2" fill="#DAD7D0" />
        <rect x="10" y="82" width="60" height="14" rx="3" fill="#EEF0F9" />
      </g>
      <g transform="translate(262 14)" fill="rgba(255,255,255,.12)">
        <rect width="20" height="20" rx="5" />
        <rect x="24" width="20" height="20" rx="5" />
        <rect x="48" width="20" height="20" rx="5" />
        <rect y="24" width="20" height="20" rx="5" />
        <rect x="24" y="24" width="20" height="20" rx="5" />
        <rect x="48" y="24" width="20" height="20" rx="5" />
        <rect y="48" width="20" height="20" rx="5" />
        <rect x="24" y="48" width="20" height="20" rx="5" />
        <rect x="48" y="48" width="20" height="20" rx="5" />
      </g>
      <g transform="translate(262 14)">
        <rect width="20" height="20" rx="5" fill="#6CC79A" />
        <rect x="48" width="20" height="20" rx="5" fill="#6CC79A" />
        <rect x="24" y="24" width="20" height="20" rx="5" fill="#6CC79A" />
        <rect x="48" y="48" width="20" height="20" rx="5" fill="#F4B98A" />
        <rect y="48" width="20" height="20" rx="5" fill="#6CC79A" />
      </g>
    </svg>
  )
}
