const G = Math.PI / 180,
  KAM = { psi: 33, phi: 31 },
  VY = { fram: { psi: 0, phi: 0 }, hoger: { psi: 90, phi: 0 }, upp: { psi: 0, phi: 90 } }
const FARG = {
  topp: '#FBFBFF',
  fram: '#AFB9EC',
  hoger: '#7A84C2',
  under: '#6F79B8',
  ink: '#1B2246',
  or: '#F08A3C',
  brade: '#1B2246',
  platta: '#8A93CC',
  golv: '#2B3470',
  bricka: '#FFFFFF',
}
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])),
  app = (A, v) => A.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2])
const I = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
/** Vridning grader runt en axel. z: medurs sett uppifrån. x: toppen går framåt. y: toppen går åt höger. */
const vrid = (ax, grader) => {
  const c = Math.cos(grader * G),
    s = Math.sin(grader * G)
  return ax === 'z'
    ? [
        [c, -s, 0],
        [s, c, 0],
        [0, 0, 1],
      ]
    : ax === 'x'
      ? [
          [1, 0, 0],
          [0, c, s],
          [0, -s, c],
        ]
      : [
          [c, 0, s],
          [0, 1, 0],
          [-s, 0, c],
        ]
}
const hel = (M) => M.map((r) => r.map((v) => Math.round(v) + 0))
// de 24 vridningarna med kortaste väg
const DRAG = ['z', 'x', 'y'].flatMap((a) => [1, 3, 2].map((q) => ({ a, q, M: hel(vrid(a, q * 90)) })))
const ROT = (() => {
  const ut = [{ M: I, vag: [] }],
    sett = new Set([JSON.stringify(I)])
  for (let i = 0; i < ut.length; i++)
    for (const d of DRAG) {
      const M = hel(mul(d.M, ut[i].M)),
        k = JSON.stringify(M)
      if (!sett.has(k)) {
        sett.add(k)
        ut.push({ M, vag: [...ut[i].vag, { a: d.a, q: d.q }] })
      }
    }
  return ut
})()
const cmp = (a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]
const norm = (c) => {
  const m = [0, 1, 2].map((i) => Math.min(...c.map((p) => p[i])))
  return c.map((p) => p.map((v, i) => v - m[i])).sort(cmp)
}
const str = (c) => c.map((p) => p.join('')).join(' ')
const pose = (c, M) => norm(c.map((p) => app(M, p)))
const kanon = (c) => ROT.map((r) => str(pose(c, r.M))).sort()[0]
const spegel = (c) => norm(c.map(([x, y, z]) => [-x, y, z]))
const staplar = (h) => h.flatMap((r, y) => r.flatMap((n, x) => Array.from({ length: n }, (_, z) => [x, y, z])))
/** Bästa passning av A på B över vridningarna i R: flest klossar på samma plats. */
const passa = (A, B, R = ROT) => {
  let b = { n: -1 }
  const S = new Set(B.map((p) => p.join()))
  for (const r of R) {
    const P = pose(A, r.M)
    const prov = new Set()
    for (const p of P)
      for (const q of B) {
        const d = q.map((v, i) => v - p[i]),
          k = d.join()
        if (prov.has(k)) continue
        prov.add(k)
        const n = P.filter((c) => S.has(c.map((v, i) => v + d[i]).join())).length
        if (n > b.n) b = { n, r, d, P: P.map((c) => c.map((v, i) => v + d[i])) }
      }
  }
  return b
}

// ---------- kamera och ritning
const kam = ({ psi, phi }) => {
  const a = Math.cos(psi * G),
    b = Math.sin(psi * G),
    c = Math.cos(phi * G),
    s = Math.sin(phi * G)
  return { e1: [a, -b, 0], ner: [b * s, a * s, -c], d: [b * c, a * c, s] }
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  r2 = (v) => Math.round(v * 100) / 100
/** Ljuset står stilla: färgen beror bara på åt vilket håll ytan vetter i rummet. */
const ton = (n, bas) => {
  const v = [n[2] > 0 ? 'topp' : 'under', n[1] > 0 ? 'fram' : 'topp', n[0] > 0 ? 'hoger' : 'topp'].map((k) => hex(FARG[k])),
    w = [n[2] ** 2, n[1] ** 2, n[0] ** 2]
  let c = [0, 1, 2].map((i) => v[0][i] * w[0] + v[1][i] * w[1] + v[2][i] * w[2])
  if (bas) {
    const o = hex(bas),
      l = 0.62 + 0.38 * (w[0] * (n[2] > 0 ? 1 : 0) + w[1] * 0.62 + w[2] * 0.22)
    c = o.map((x) => x * l + (l > 0.9 ? 255 - x : 0) * 0.25)
  }
  return `rgb(${c.map(Math.round).join()})`
}
const NORM = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
]
/** Ordning bakifrån och fram för lådor som inte går in i varandra. */
const ordna = (L, d) => {
  const n = L.length,
    ut = [],
    klar = new Set(),
    bak = (A, B) => {
      let f = 0,
        b = 0
      for (let i = 0; i < 3; i++) {
        if (Math.abs(d[i]) < 1e-6) {
          if (A.p[i] + A.m[i] <= B.p[i] + 1e-6 || B.p[i] + B.m[i] <= A.p[i] + 1e-6) return false
          continue
        }
        const [u, v] = d[i] > 0 ? [A, B] : [B, A]
        if (u.p[i] + u.m[i] <= v.p[i] + 1e-6) f = 1
        if (v.p[i] + v.m[i] <= u.p[i] + 1e-6) b = 1
      }
      return f && !b
    }
  const ga = (i) => {
    if (klar.has(i)) return
    klar.add(i)
    for (let j = 0; j < n; j++) if (!klar.has(j) && bak(L[j], L[i])) ga(j)
    ut.push(L[i])
  }
  for (let i = 0; i < n; i++) ga(i)
  return ut
}
const lada = (p, o = {}) => ({ p, m: [1, 1, 1], ...o })
const mitt = (L) => [0, 1, 2].map((i) => (Math.min(...L.map((l) => l.p[i])) + Math.max(...L.map((l) => l.p[i] + l.m[i]))) / 2)
/** Ritar lådor i rutan [x, y, b, h]. s: största skala. extra: punkter som ska få plats. Ger svg och funktionen som avbildar punkter. */
function rita(L, { cam = KAM, R = I, piv, ruta, s = 99, sw = 1.1, platta, extra = [], fast, linje, golv } = {}) {
  const K = kam(cam),
    c = piv ?? mitt(L.length ? L : [lada([0, 0, 0])]),
    varld = (p) => {
      const q = app(
        R,
        p.map((v, i) => v - c[i]),
      )
      return q.map((v, i) => v + c[i])
    },
    pr = (p) => {
      const q = varld(p)
      return [dot(q, K.e1), dot(q, K.ner)]
    }
  const horn = (l) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => l.p.map((v, i) => v + ((k >> i) & 1) * l.m[i]))
  const PL = platta
    ? [
        [0, 0, 0],
        [platta[0], 0, 0],
        [platta[0], platta[1], 0],
        [0, platta[1], 0],
      ]
    : []
  const alla = [...L.flatMap(horn), ...PL, ...extra].map(pr),
    xs = alla.map((p) => p[0]),
    ys = alla.map((p) => p[1]),
    x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys)
  const [rx, ry, rb, rh] = ruta,
    k = fast?.k ?? Math.min(s, (rb - 2 * sw) / Math.max(x1 - x0, 0.01), (rh - 2 * sw) / Math.max(y1 - y0, 0.01)),
    mx = fast?.mx ?? (x0 + x1) / 2,
    my = fast?.my ?? (y0 + y1) / 2
  const T = (p) => {
      const [a, b] = pr(p)
      return [r2(rx + rb / 2 + (a - mx) * k), r2(ry + rh / 2 + (b - my) * k)]
    },
    bana = (P) => 'M' + P.map((p) => T(p).join(' ')).join('L') + 'Z'
  let h = ''
  if (platta) {
    h += `<path d="${bana(PL)}" fill="${golv ?? FARG.golv}" stroke="${FARG.platta}" stroke-width="${r2(sw * 0.9)}" stroke-linejoin="round"/>`
    let g = ''
    for (let i = 1; i < platta[0]; i++) g += `M${T([i, 0, 0]).join(' ')}L${T([i, platta[1], 0]).join(' ')}`
    for (let i = 1; i < platta[1]; i++) g += `M${T([0, i, 0]).join(' ')}L${T([platta[0], i, 0]).join(' ')}`
    h += `<path d="${g}" stroke="${FARG.platta}" stroke-width="${r2(sw * 0.6)}" fill="none"/>`
  }
  if (linje) h += linje(T, 'platta')
  const dk = [0, 1, 2].map((j) => R[0][j] * K.d[0] + R[1][j] * K.d[1] + R[2][j] * K.d[2]),
    S = new Set(L.map((l) => l.p.map(r2).join() + '|' + l.m.join()))
  for (const l of ordna(L, dk))
    NORM.forEach((n) => {
      if (dot(n, dk) < 1e-4) return
      const a = n.findIndex(Boolean),
        u = l.m.every((v) => v === 1) && S.has(l.p.map((v, i) => r2(v + n[i])).join() + '|1,1,1')
      if (u) return
      const [b, d] = [0, 1, 2].filter((i) => i !== a),
        y = l.p[a] + (n[a] > 0 ? l.m[a] : 0),
        P = [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ].map(([q, w]) => {
          const v = [0, 0, 0]
          v[a] = y
          v[b] = l.p[b] + q * l.m[b]
          v[d] = l.p[d] + w * l.m[d]
          return v
        })
      const o = l.o ?? 1
      h += `<path d="${bana(P)}" fill="${l.yta?.[NORM.indexOf(n)] ?? ton(app(R, n), l.f)}" stroke="${FARG.ink}" stroke-width="${sw}" stroke-linejoin="round"${o < 1 ? ` opacity="${r2(o)}"` : ''}/>`
      if (linje) h += linje(T, l, n)
    })
  return { svg: h, T, k, mx, my, bredd: (x1 - x0) * k, hojd: (y1 - y0) * k }
}
/** Största gemensamma skala för flera kroppar i samma ruta. */
const skala = (LL, ruta, o = {}) => Math.min(...LL.map((L) => rita(L, { ...o, ruta }).k))
const pil = (a, b, sw = 2.6) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
    q = 7,
    m = [b[0] - u[0] * q, b[1] - u[1] * q]
  return `<path data-pil d="M${a.map(r2).join(' ')}L${m.map(r2).join(' ')}" stroke="${FARG.or}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${b.map(r2).join(' ')}L${r2(m[0] - u[1] * 4)} ${r2(m[1] + u[0] * 4)}L${r2(m[0] + u[1] * 4)} ${r2(m[1] - u[0] * 4)}Z" fill="${FARG.or}"/>`
}
/** Platta rutor. c: [kolumn, rad]. */
const platt = (c, { ruta, s = 99, f = FARG.fram, sw = 1.1, nat, fast, vin = 0, piv, mark, farger, punkt = [] }) => {
  const w = nat ? nat[0] : Math.max(...c.map((p) => p[0])) + 1,
    h = nat ? nat[1] : Math.max(...c.map((p) => p[1])) + 1,
    [rx, ry, rb, rh] = ruta,
    k = fast ?? Math.min(s, (rb - 2 * sw) / w, (rh - 2 * sw) / h),
    X = rx + rb / 2 - (w * k) / 2,
    Y = ry + rh / 2 - (h * k) / 2
  let u = nat
    ? `<path d="M${r2(X)} ${r2(Y)}h${r2(w * k)}v${r2(h * k)}h${r2(-w * k)}Z${Array.from({ length: w - 1 }, (_, i) => `M${r2(X + (i + 1) * k)} ${r2(Y)}v${r2(h * k)}`).join('')}${Array.from({ length: h - 1 }, (_, i) => `M${r2(X)} ${r2(Y + (i + 1) * k)}h${r2(w * k)}`).join('')}" fill="none" stroke="${FARG.platta}" stroke-width="${r2(sw * 0.6)}"/>`
    : ''
  const cx = r2(X + (w * k) / 2),
    cy = r2(Y + (h * k) / 2)
  u +=
    `<g${vin ? ` transform="rotate(${r2(vin)} ${cx} ${cy})"` : ''}>` +
    c
      .map(
        ([x, y], i) =>
          `<path d="M${r2(X + x * k)} ${r2(Y + y * k)}h${r2(k)}v${r2(k)}h${r2(-k)}Z" fill="${farger?.[i] ?? f}" stroke="${FARG.ink}" stroke-width="${sw}" stroke-linejoin="round"/>` +
          (mark === i ? `<circle cx="${r2(X + (x + 0.5) * k)}" cy="${r2(Y + (y + 0.5) * k)}" r="${r2(k * 0.22)}" fill="${FARG.ink}"/>` : ''),
      )
      .join('') +
    '</g>'
  return { svg: u, k, X, Y }
}

// ---------- regler
const N = (h) => h.flat().reduce((a, b) => a + b, 0)
/** Vyer som fyllda rutor [kolumn, rad], rad 0 överst. */
const vyC = (h, hall, H) => {
  const ny = h.length,
    nx = h[0].length,
    kol =
      hall === 'fram' ? Array.from({ length: nx }, (_, x) => Math.max(...h.map((r) => r[x]))) : Array.from({ length: ny }, (_, i) => Math.max(...h[ny - 1 - i]))
  return hall === 'upp' ? h.flatMap((r, y) => r.flatMap((n, x) => (n ? [[x, y]] : []))) : hojd(kol, H)
}
const hojd = (kol, H) => kol.flatMap((n, x) => Array.from({ length: n }, (_, i) => [x, H - 1 - i])).sort((a, b) => a[1] - b[1] || a[0] - b[0])
const snittK = (h, hall, k) => (hall === 'fram' ? h[k] : h.map((r) => r[k]).reverse())
const HALL = { upp: 'uppifrån', fram: 'framifrån', hoger: 'från höger' },
  BOK = 'ABCD',
  SORT = {
    vrid: 'Samma kropp, vriden',
    udda: 'Kroppen som avviker',
    vy: 'Kroppen från ett håll',
    vyer: 'Kroppen till tre bilder',
    antal: 'Antal klossar',
    snitt: 'Snittyta',
    fattas: 'Biten som fattas',
    platt: 'Platt figur, vriden',
    ihop: 'Lägg ihop delar',
  }
const ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio'],
  uppr = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' och ' + l.at(-1)),
  stor = (s) => s[0].toUpperCase() + s.slice(1)
const kl = (n) => `${ORD[n] ?? n} ${n === 1 ? 'kloss' : 'klossar'}`
const FRAGA = {
  vrid: () => 'Vilket svar visar samma kropp, fast vriden?',
  udda: () => 'Vilken kropp är inte likadan som de andra?',
  vy: (q) => `Hur ser kroppen ut ${HALL[q.hall]}?`,
  vyer: () => 'Vilken kropp stämmer med alla tre bilderna?',
  antal: () => 'Hur många klossar är kroppen byggd av?',
  snitt: (q) => `Hur ser snittytan ut ${HALL[q.hall]}?`,
  fattas: () => 'Vilken bit fyller hålet i kuben?',
  platt: () => 'Vilket svar visar samma figur, fast vriden?',
  ihop: (q) => `Vilken figur kan du lägga med de ${ORD[q.delar.length]} delarna?`,
}
const ORANGE = ' Det som skiljer är orange.',
  VILAR = 'Varje kloss vilar på plattan eller på en annan kloss.'
const HJALP = {
  vrid: (q) => `Kroppen har ${kl(q.ref.length)}, och alla syns. Den får vridas åt alla håll. En spegelbild är inte samma kropp.`,
  udda: (q) =>
    `Tre av kropparna är likadana, men vridna åt olika håll. Den fjärde går inte att vrida så att den blir likadan. Varje kropp har ${kl(q.alt[0].length)}, och alla syns.`,
  vy: (q) =>
    `Du tittar åt pilens håll. Varje fylld ruta i svaret är en kloss som syns därifrån.${q.hall === 'upp' ? ' Framsidan är nedåt i svaren.' : ''} ${VILAR}`,
  vyer: () => `Bilderna visar en och samma kropp. Pilen i svaren pekar på kroppens framsida. ${VILAR}`,
  antal: () => `${VILAR} Räkna även klossarna som ligger under eller bakom andra.`,
  snitt: (q) => `Kroppen sågas rakt igenom längs den orange linjen, och delen närmast pilen tas bort. Snittytan är ytan där sågen gick. ${VILAR}`,
  fattas: (q) =>
    `Hela kuben är tre klossar bred, tre djup och tre hög. Biten har ${kl(q.hal.length)} och får vridas åt alla håll. En spegelbild är inte samma bit.`,
  platt: (q) =>
    `Figuren ligger platt och får vridas hur långt som helst, men inte vändas med baksidan upp. En spegelbild är inte samma figur.${q.mark != null ? ' Den svarta pricken följer med när figuren vrids.' : ''}`,
  ihop: () => 'Använd alla delar. De får vridas hur långt som helst, men inte vändas med baksidan upp eller ligga på varandra.',
}
const DRTEXT = (d, sak = 'kroppen') =>
  d.a === 'z'
    ? d.q === 2
      ? `Vrid ${sak} ett halvt varv, så att baksidan kommer fram.`
      : `Vrid ${sak} ett kvarts varv ${d.q === 1 ? 'medurs' : 'moturs'}, sett uppifrån.`
    : d.a === 'x'
      ? d.q === 2
        ? `Tippa ${sak} ett halvt varv framåt, så att den hamnar upp och ned.`
        : `Tippa ${sak} ett kvarts varv ${d.q === 1 ? 'framåt, mot dig' : 'bakåt, från dig'}.`
      : d.q === 2
        ? `Tippa ${sak} ett halvt varv åt höger, så att den hamnar upp och ned.`
        : `Tippa ${sak} ett kvarts varv åt ${d.q === 1 ? 'höger' : 'vänster'}.`
const vag = (A, B) => {
  const m = str(norm(B))
  return ROT.find((r) => str(pose(A, r.M)) === m)
}
const P2 = (c) => c.map(([x, y]) => [x, y, 0]),
  ROT2 = [0, 1, 2, 3].map((q) => ({ q, M: hel(vrid('z', q * 90)) }))
const mjuk = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
const svg = (w, h, i, etikett) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${i}</svg>`
const txt = (x, y, t, o = {}) =>
  `<text x="${r2(x)}" y="${r2(y)}" font-family="Inter,sans-serif" font-size="${o.s ?? 7}" font-weight="700" fill="${o.f ?? '#FFC79C'}" text-anchor="${o.a ?? 'middle'}">${t}</text>`

// ---------- svarens bilder (ruta 100 x 62)
const AR = [3, 2, 94, 58],
  ladL = (c, o) => c.map((p) => lada(p, o)),
  VK = { upp: 'upp', fram: 'fram', hoger: 'hoger' }
const framM = (T, nx, ny) => {
  const a = T([nx / 2, ny + 1.55, 0]),
    c = T([nx / 2, ny + 0.2, 0]),
    l = Math.hypot(c[0] - a[0], c[1] - a[1]),
    u = [(c[0] - a[0]) / l, (c[1] - a[1]) / l],
    m = [c[0] - u[0] * 4.4, c[1] - u[1] * 4.4],
    p = (x) => x.map((v) => v.toFixed(2)).join(' ')
  return `<path d="M${p(a)}L${p(m)}" stroke="#D9480F" stroke-width="1.7" stroke-linecap="round"/><path d="M${p([m[0] - u[1] * 2.5, m[1] + u[0] * 2.5])}L${p([m[0] + u[1] * 2.5, m[1] - u[0] * 2.5])}L${p(c)}Z" fill="#D9480F"/>`
}
function altBild(q, i) {
  const o = q.alt[i]
  if (q.sort === 'udda') return null
  if (['vrid', 'fattas'].includes(q.sort)) {
    const LL = q.alt.map((c) => ladL(c))
    const s = Math.min(16, skala(LL, AR))
    return svg(100, 62, rita(LL[i], { ruta: AR, s }).svg)
  }
  if (q.sort === 'vyer') {
    const nx = o[0].length,
      ny = o.length,
      ex = [[nx / 2, ny + 1.55, 0]],
      pl = [nx, ny],
      LL = q.alt.map((h) => ladL(staplar(h))),
      s = skala(LL, AR, { platta: pl, extra: ex })
    const r = rita(LL[i], { ruta: AR, s, platta: pl, extra: ex, golv: '#E6E9F7' })
    return svg(100, 62, r.svg + framM(r.T, nx, ny))
  }
  if (q.sort === 'vy' || q.sort === 'snitt') return svg(100, 62, platt(o, { ruta: AR, nat: q.nat, s: 18, f: q.sort === 'snitt' ? '#F4A872' : FARG.fram }).svg)
  if (q.sort === 'antal') return null
  const b = q.alt.map((c) => [Math.max(...c.map((p) => p[0])) + 1, Math.max(...c.map((p) => p[1])) + 1]),
    s = Math.min(14, ...b.map(([w, h]) => Math.min(91 / w, 55 / h)))
  return svg(100, 62, platt(o, { ruta: AR, s, mark: q.altmark?.[i] }).svg)
}

// ---------- brädet (ruta 200 x 116). Tillstånd: steg n, tid t mellan 0 och 1. n = -1 är frågan.
const BR = [8, 6, 184, 104]
const camMot = (hall, t) => {
  const V = VY[hall]
  return { psi: KAM.psi + (V.psi - KAM.psi) * t, phi: KAM.phi + (V.phi - KAM.phi) * t }
}
const blick = (h, hall) => {
  const nx = h[0].length,
    ny = h.length,
    H = Math.max(...h.flat())
  return hall === 'fram'
    ? [
        [nx / 2, ny + 2.1, 0],
        [nx / 2, ny + 0.45, 0],
      ]
    : hall === 'hoger'
      ? [
          [nx + 2.1, ny / 2, 0],
          [nx + 0.45, ny / 2, 0],
        ]
      : [
          [nx / 2, ny / 2, H + 2],
          [nx / 2, ny / 2, H + 0.5],
        ]
}
const blickTxt = (T, B, hall) => {
  const [a, b] = B.map(T)
  return (
    pil(a, b) +
    (hall === 'upp'
      ? txt(a[0] + 6, a[1] + 5, 'uppifrån', { a: 'start' })
      : hall === 'fram'
        ? txt(a[0] - 5, a[1] + 1, 'framifrån', { a: 'end' })
        : txt(a[0] + 5, a[1] + 2, 'från höger', { a: 'start' }))
  )
}
/** Snittlinjen på kroppens ytor och på plattan. */
const saglinje = (h, hall, k) => (T, l, n) => {
  const nx = h[0].length,
    ny = h.length,
    m = k + 0.5,
    L = (a, b, w = 2) => {
      const p = T(a),
        q = T(b)
      return `<path data-sag d="M${p.join(' ')}L${q.join(' ')}" stroke="#E8590C" stroke-width="${w}" stroke-linecap="round"/>`
    }
  const f = hall === 'fram'
  if (l === 'platta') return f ? L([-0.6, m, 0], [nx + 0.6, m, 0]) : L([m, -0.6, 0], [m, ny + 0.6, 0])
  const [x, y, z] = l.p
  if ((f ? y : x) !== k) return ''
  if (n[2] === 1) return f ? L([x, m, z + 1], [x + 1, m, z + 1]) : L([m, y, z + 1], [m, y + 1, z + 1])
  if (f && n[0] === 1) return L([x + 1, m, z], [x + 1, m, z + 1])
  if (!f && n[1] === 1) return L([m, y + 1, z], [m, y + 1, z + 1])
  return ''
}
const RUT4 = [
    [6, 4, 92, 52],
    [102, 4, 92, 52],
    [6, 60, 92, 52],
    [102, 60, 92, 52],
  ],
  RUT3 = [
    [6, 22, 60, 78],
    [70, 22, 60, 78],
    [134, 22, 60, 78],
  ]

function steg(q, valt) {
  const S = [],
    fel = valt != null && valt !== q.svar,
    B = BOK[q.svar],
    V = BOK[valt]
  if (q.sort === 'vrid') {
    const v = vag(q.ref, q.alt[q.svar])
    v.vag.forEach((d, i) => S.push({ typ: 'drag', i, text: DRTEXT(d) + (i === v.vag.length - 1 ? ` Nu ser den ut precis som svar ${B}.` : '') }))
    if (fel) S.push({ typ: 'fel', text: felText(q, valt) + ORANGE })
  }
  if (q.sort === 'udda') {
    const A = q.alt.findIndex((_, i) => i !== q.svar)
    q.alt.forEach((c, i) => {
      if (i === A || i === q.svar) return
      const v = vag(c, q.alt[A])
      S.push({
        typ: 'drag4',
        k: i,
        vag: v.vag,
        text:
          v.vag
            .map((d) => DRTEXT(d, 'kropp ' + BOK[i]))
            .join(' Sedan: ')
            .replace(/Sedan: (.)/g, (_, a) => 'Sedan: ' + a.toLowerCase()) + ` Nu ser den ut precis som ${BOK[A]}.`,
      })
    })
    const p = passa(q.alt[q.svar], q.alt[A])
    const m = p.P.length - p.n
    S.push({
      typ: 'udda',
      A,
      text: `Vrid kropp ${B} så lik ${BOK[A]} som det går. Då ${m === 1 ? 'hamnar ändå en kloss' : `hamnar ändå ${ORD[m]} klossar`} på fel plats, markerat med orange. ${q.sp ? `Kropp ${B} är en spegelbild av de andra.` : `En kloss sitter på en annan plats än i de andra.`}`,
    })
  }
  if (q.sort === 'vy') {
    S.push({
      typ: 'kam',
      text:
        q.hall === 'upp'
          ? 'Flytta blicken rakt ovanför kroppen, med framsidan nedåt.'
          : q.hall === 'fram'
            ? 'Flytta blicken till framsidan, i höjd med klossarna.'
            : 'Flytta blicken till kroppens högra sida, i höjd med klossarna.',
    })
    S.push({
      typ: 'las',
      text:
        q.hall === 'upp'
          ? `Från det här hållet syns inte höjden. Varje plats med minst en kloss blir en fylld ruta. Det är svar ${B}.`
          : `I varje kolumn syns den högsta stapeln, även om den står längst bak. Från vänster är höjderna ${uppr(kolH(q.alt[q.svar], q.nat))}. Det är svar ${B}.`,
    })
    if (fel) S.push({ typ: 'egen', text: felText(q, valt) + ORANGE })
  }
  if (q.sort === 'vyer') {
    ;[
      ['upp', 'Titta uppifrån'],
      ['fram', 'Titta framifrån'],
      ['hoger', 'Titta från höger'],
    ].forEach(([h, t], i) => S.push({ typ: 'vyer', i, h, text: `${t} på kropp ${B}. Den blir likadan som bild ${i + 1}.` }))
    if (fel) {
      const i = ['upp', 'fram', 'hoger'].findIndex((h) => str(P2(vyC(q.alt[valt], h, q.H))) !== str(P2(vyC(q.alt[q.svar], h, q.H))))
      S.push({ typ: 'vyerfel', i, h: ['upp', 'fram', 'hoger'][i], text: felText(q, valt) })
    }
  }
  if (q.sort === 'antal') {
    const H = Math.max(...q.h.flat())
    let s = 0
    for (let z = H - 1; z >= 0; z--) {
      const n = q.h.flat().filter((v) => v > z).length
      s += n
      S.push({
        typ: 'lager',
        z,
        n,
        text: `${H === 1 ? 'Enda lagret' : z === H - 1 ? 'Översta lagret' : z === 0 ? 'Nedersta lagret' : H === 3 ? 'Mellersta lagret' : `Lager ${z + 1} nedifrån`} har ${kl(n)}.${z < H - 1 ? ` Tillsammans blir det ${s}.` : ''}`,
      })
    }
  }
  if (q.sort === 'snitt') {
    S.push({ typ: 'sag', text: `Kroppen sågas itu. Delen närmast pilen tas bort. Den orange ytan är snittytan.` })
    S.push({ typ: 'sagkam', text: `Titta rakt på snittytan ${HALL[q.hall]}. Från vänster är höjderna ${uppr(kolH(q.alt[q.svar], q.nat))}. Det är svar ${B}.` })
    if (fel) S.push({ typ: 'egen', text: felText(q, valt) + ORANGE })
  }
  if (q.sort === 'fattas') {
    const v = vag(q.alt[q.svar], q.hal)
    S.push({ typ: 'bit', text: `Det här är bit ${B}, som den ser ut i svaret.` })
    v.vag.forEach((d, i) => S.push({ typ: 'bitdrag', i, vag: v.vag, text: DRTEXT(d, 'biten') }))
    S.push({
      typ: 'in',
      vag: v.vag,
      text:
        { x: 'Skjut in biten från höger.', y: 'Skjut in biten framifrån.', z: 'Sänk ned biten uppifrån.' }[q.in] + ' Den fyller hela hålet och kuben blir hel.',
    })
    if (fel) S.push({ typ: 'bitfel', text: felText(q, valt) + ORANGE })
  }
  if (q.sort === 'platt') {
    const v = ROT2.find((r) => str(pose(P2(q.ref), r.M)) === str(norm(P2(q.alt[q.svar]))) && (q.mark == null || markOk(q, r)))
    S.push({
      typ: 'plattdrag',
      q: v.q === 3 ? -1 : v.q,
      text: `Vrid figuren ett ${v.q === 2 ? 'halvt varv' : `kvarts varv ${v.q === 1 ? 'medurs' : 'moturs'}`}. Nu ser den ut precis som svar ${B}.`,
    })
    if (fel) S.push({ typ: 'plattfel', text: felText(q, valt) + ORANGE })
  }
  if (q.sort === 'ihop') {
    q.lagg.forEach((l, i) =>
      S.push({
        typ: 'lagg',
        i,
        text: `${['Lägg ut', 'Lägg till', 'Lägg till'][i]} del ${i + 1}${l.q ? `, vriden ett ${l.q === 2 ? 'halvt varv' : `kvarts varv ${l.q === 1 ? 'medurs' : 'moturs'}`}` : ', utan att vrida den'}.${i === q.lagg.length - 1 ? ` Figuren är klar och ser ut som svar ${B}.` : ''}`,
      }),
    )
    if (fel) S.push({ typ: 'ihopfel', text: felText(q, valt) })
  }
  return S
}
const markOk = (q, r) => {
  const c = norm(P2(q.ref).map((p) => app(r.M, p))),
    m0 = [0, 1].map((i) => Math.min(...P2(q.ref).map((p) => app(r.M, p)[i]))),
    m = app(r.M, P2(q.ref)[q.mark])
  return q.alt[q.svar][q.altmark[q.svar]].join() === [m[0] - m0[0], m[1] - m0[1]].join()
}
const kolH = (c, nat) => Array.from({ length: nat[0] }, (_, x) => c.filter((p) => p[0] === x).length)
const mirr = (c) => {
  const m = Math.max(...c.map((p) => p[0]))
  return c.map(([x, y]) => [m - x, y])
}
/** Varför ett svar är fel. Räknas ur samma data som bilden. */
function felText(q, i) {
  const b = BOK[i]
  if (q.sort === 'vrid' || q.sort === 'fattas') {
    const K = q.sort === 'vrid' ? q.ref : q.hal,
      p = passa(q.alt[i], K),
      m = K.length - p.n,
      sp = kanon(spegel(q.alt[i])) === kanon(K)
    const sak = q.sort === 'vrid' ? 'Kropp' : 'Bit'
    return sp
      ? `${sak} ${b} är en spegelbild. Hur du än vrider den hamnar minst ${kl(m)} fel.`
      : `${sak} ${b} är byggd på ett annat sätt. Som bäst passar ${ORD[p.n]} av ${ORD[K.length]} klossar ${q.sort === 'vrid' ? 'med bilden' : 'i hålet'}.`
  }
  if (q.sort === 'udda') {
    const A = q.alt.findIndex((_, j) => j !== q.svar && j !== i)
    return `Kropp ${b} går att vrida så att den ser ut som ${BOK[A]}. Den är alltså likadan som de andra två.`
  }
  if (q.sort === 'antal') return q.fel[i]
  if (q.sort === 'vyer') {
    const d = ['upp', 'fram', 'hoger'].filter((h) => str(P2(vyC(q.alt[i], h, q.H))) !== str(P2(vyC(q.alt[q.svar], h, q.H)))),
      ok = 3 - d.length
    return `Kropp ${b} stämmer ${ok === 0 ? 'inte med någon' : ok === 1 ? 'bara med en' : 'med två'} av bilderna. ${stor(HALL[d[0]])} ser den ut på ett annat sätt.`
  }
  if (q.sort === 'platt') {
    const k = (c) => str(norm(P2(c))),
      sp = ROT2.some((r) => str(pose(P2(mirr(q.alt[i])), r.M)) === k(q.ref)),
      ro = ROT2.some((r) => str(pose(P2(q.alt[i]), r.M)) === k(q.ref))
    if (sp) return `Figur ${b} är en spegelbild${ro ? ', och det syns på pricken' : ''}. Den går bara att få fram om du vänder figuren med baksidan upp.`
    if (ro) return `Figur ${b} har rätt form, men pricken sitter på fel ruta.`
    const p = passa(P2(q.alt[i]), P2(q.ref), ROT2),
      m = q.ref.length - p.n
    return `I figur ${b} sitter ${m === 1 ? 'en ruta' : ORD[m] + ' rutor'} på fel plats, hur du än vrider den.`
  }
  return q.fel[i].replace('§', b)
}

function brade(q, n = -1, t = 1, valt) {
  const S = n >= 0 ? steg(q, valt)[n] : null,
    e = mjuk(Math.min(1, Math.max(0, t))),
    W = (i) => svg(200, 116, i)
  const efter = (M0, d, e) => mul(vrid(d.a, (d.q === 3 ? -90 : d.q * 90) * e), M0),
    delM = (vg, k) => vg.slice(0, k).reduce((M, d) => hel(mul(vrid(d.a, d.q * 90), M)), I)
  if (q.sort === 'vrid') {
    const L = ladL(q.ref),
      s0 = Math.min(26, rita(L, { ruta: BR }).k)
    if (!S) return W(rita(L, { ruta: BR }).svg)
    if (S.typ === 'drag') {
      const vg = vag(q.ref, q.alt[q.svar]).vag
      return W(rita(L, { ruta: BR, s: s0, R: efter(delM(vg, S.i), vg[S.i], e) }).svg)
    }
    return W(tva(q.ref, q.alt[valt], ['Bilden', 'Ditt svar, vridet'], e))
  }
  if (q.sort === 'udda') {
    const LL = q.alt.map((c) => ladL(c)),
      s = Math.min(15, ...LL.map((L, i) => rita(L, { ruta: RUT4[i].map((v, j) => v + [8, 1, -9, -2][j]) }).k))
    // Före svaret finns inget facit att räkna steg ur.
    const st = n > 0 ? steg(q) : [],
      pos = {}
    st.slice(0, Math.max(0, n)).forEach((x) => {
      if (x.typ === 'drag4') pos[x.k] = x.vag
    })
    let u = `<path d="M100 6V110M8 58H192" stroke="#4A548F" stroke-width=".8"/>`
    q.alt.forEach((c, i) => {
      let R = I,
        L = LL[i]
      if (pos[i]) R = delM(pos[i], 9)
      if (S?.typ === 'drag4' && S.k === i) {
        const g = S.vag,
          x = Math.min(0.9999, e) * g.length,
          j = Math.floor(x)
        R = e >= 1 ? delM(g, 9) : efter(delM(g, j), g[j], x - j)
      }
      let o = {}
      if (S?.typ === 'udda' && i === q.svar) {
        const p = passa(c, q.alt[S.A]),
          g = p.r.vag,
          x = e * g.length,
          j = Math.min(g.length - 1, Math.floor(x))
        R = e >= 1 || !g.length ? delM(g, 9) : efter(delM(g, j), g[j], x - j)
        const ref = new Set(q.alt[S.A].map((v) => v.join()))
        const Pi = c.map((v) => app(p.r.M, v)),
          m = [0, 1, 2].map((a) => Math.min(...Pi.map((v) => v[a])))
        L = c.map((v, a) => lada(v, e >= 1 && !ref.has(Pi[a].map((w, b) => w - m[b] + p.d[b]).join()) ? { f: FARG.or } : {}))
      }
      u += txt(RUT4[i][0] + 5, RUT4[i][1] + 10, BOK[i], { s: 9, f: '#fff' }) + rita(L, { ruta: RUT4[i].map((v, j) => v + [8, 1, -9, -2][j]), s, R, ...o }).svg
    })
    return W(u)
  }
  if (q.sort === 'vy' || q.sort === 'snitt' || q.sort === 'antal') {
    const h = q.h,
      nx = h[0].length,
      ny = h.length,
      L = ladL(staplar(h)),
      pl = [nx, ny]
    if (q.sort === 'antal') {
      if (!S) return W(rita(L, { ruta: BR, platta: pl }).svg)
      const H = Math.max(...h.flat()),
        Z = S.z,
        lyft = 1.15,
        dz = (z) => (z > Z ? lyft * (z - Z) : z === Z ? 0 : 0)
      const st = steg(q),
        L2 = staplar(h).map(([x, y, z]) =>
          lada([x, y, z + (H - 1 - Z ? 0 : 0) + (z >= Z ? lyft * (z - Z + (z >= Z ? e : 0)) : 0) - 0], z === Z ? { f: FARG.or } : {}),
        )
      const topp = [0, 0, H + lyft * H]
      const r = rita(L2, { ruta: [8, 6, 150, 104], platta: pl, extra: [[0, 0, H + lyft * (H - 1) + 0.2]] })
      const y = 58 - (H * 13) / 2
      return W(
        r.svg +
          st.map((x, i) => (i <= n ? txt(180, y + 13 * i + 9, x.n, { s: 11, a: 'end', f: i === n ? '#FFC79C' : '#fff' }) : '')).join('') +
          (n === st.length - 1
            ? `<path d="M160 ${y + 13 * st.length + 0.5}H182" stroke="#fff" stroke-width="1"/>` +
              txt(180, y + 13 * st.length + 12, N(h), { s: 11, a: 'end', f: '#fff' })
            : ''),
      )
    }
    const Bk = blick(h, q.hall),
      ru = q.hall === 'fram' ? [40, 6, 152, 104] : q.hall === 'hoger' ? [6, 6, 150, 104] : BR,
      sag = q.sort === 'snitt' ? saglinje(h, q.hall, q.k) : null
    if (!S) {
      const r = rita(L, { ruta: ru, platta: pl, extra: Bk, linje: sag })
      return W(r.svg + blickTxt(r.T, Bk, q.hall))
    }
    const r0 = rita(L, { ruta: ru, platta: pl, extra: Bk })
    if (S.typ === 'kam' || S.typ === 'las') {
      const cam = camMot(q.hall, S.typ === 'kam' ? e : 1),
        r = rita(L, { ruta: BR, cam, platta: pl, s: r0.k * 1.25 })
      let x = ''
      if (S.typ === 'las' && q.hall !== 'upp')
        kolH(q.alt[q.svar], q.nat).forEach((v, i) => {
          const p = r.T(q.hall === 'fram' ? [i + 0.5, ny, 0] : [nx, ny - i - 0.5, 0])
          if (t >= (i + 1) / (q.nat[0] + 1)) x += txt(p[0], p[1] + 9, v, { s: 9 })
        })
      return W(r.svg + x)
    }
    if (S.typ === 'sag' || S.typ === 'sagkam') {
      const f = q.hall === 'fram',
        a = f ? 1 : 0,
        u = S.typ === 'sag' ? e : 1,
        cam = S.typ === 'sagkam' ? camMot(q.hall, e) : KAM,
        L2 = []
      for (const [x, y, z] of staplar(h)) {
        const v = f ? y : x
        if (v < q.k) L2.push(lada([x, y, z]))
        else if (v === q.k) {
          const m = [1, 1, 1]
          m[a] = 0.5
          L2.push({ p: [x, y, z], m, yta: { [f ? 2 : 0]: FARG.or } })
          if (u < 1) {
            const p = [x, y, z]
            p[a] += 0.5 + u * 2.4
            L2.push({ p, m, o: 1 - u })
          }
        } else if (u < 1) {
          const p = [x, y, z]
          p[a] += u * 2.4
          L2.push(lada(p, { o: 1 - u }))
        }
      }
      const r = rita(L2, { ruta: BR, cam, platta: pl, s: r0.k * (S.typ === 'sagkam' ? 1 + 0.25 * e : 1), extra: S.typ === 'sag' ? Bk : [] })
      let x = ''
      if (S.typ === 'sagkam' && t >= 1)
        kolH(q.alt[q.svar], q.nat).forEach((v, i) => {
          const p = r.T(f ? [i + 0.5, q.k + 0.5, 0] : [q.k + 0.5, ny - i - 0.5, 0])
          x += txt(p[0], p[1] + 9, v, { s: 9 })
        })
      return W(r.svg + x)
    }
    const s = Math.min(80 / q.nat[0], 80 / q.nat[1], 22),
      fa = (c, d) => c.map((p) => (d.some((v) => v.join() === p.join()) ? FARG.fram : FARG.or))
    return W(
      txt(54, 14, `Rätt svar, ${BOK[q.svar]}`, { f: '#fff' }) +
        platt(q.alt[q.svar], { ruta: [10, 20, 88, 90], nat: q.nat, s, farger: fa(q.alt[q.svar], q.alt[valt]) }).svg +
        txt(146, 14, `Ditt svar, ${BOK[valt]}`, { f: '#fff' }) +
        platt(q.alt[valt], { ruta: [102, 20, 88, 90], nat: q.nat, s, farger: fa(q.alt[valt], q.alt[q.svar]) }).svg,
    )
  }
  if (q.sort === 'vyer') {
    const K = ['upp', 'fram', 'hoger']
    let u = ''
    K.forEach((h, i) => {
      u += txt(RUT3[i][0] + 30, 15, `${i + 1}. ${stor(HALL[h])}`, { f: '#fff' })
      const vis = S && S.i === i,
        nat = h === 'upp' ? [q.nx, q.ny] : [h === 'fram' ? q.nx : q.ny, q.H],
        s = Math.min(58 / Math.max(q.nx, q.ny), 76 / Math.max(q.ny, q.H), 19)
      if (!vis) {
        u += platt(q.bilder?.[i] ?? vyC(q.alt[q.svar], h, q.H), { ruta: RUT3[i], nat, s }).svg
        return
      }
      const A = S.typ === 'vyer' ? q.alt[q.svar] : q.alt[valt]
      u += rita(ladL(staplar(A)), { ruta: RUT3[i], cam: camMot(h, e), platta: [q.nx, q.ny], s }).svg
    })
    if (S) u += txt(100, 112, S.typ === 'vyer' ? `Kropp ${BOK[q.svar]}` : `Ditt svar, kropp ${BOK[valt]}`, { s: 7 })
    return W(u)
  }
  if (q.sort === 'fattas') {
    const box = [],
      H = new Set(q.hal.map((p) => p.join()))
    for (let z = 0; z < 3; z++) for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) if (!H.has([x, y, z].join())) box.push([x, y, z])
    if (!S) return W(rita(ladL(box), { ruta: BR }).svg)
    const RK = [6, 10, 100, 96],
      RB = [112, 18, 82, 80],
      K = ladL(q.alt[q.svar], { f: FARG.or }),
      kub = rita(ladL(box), { ruta: RK }),
      s = Math.min(kub.k, rita(K, { ruta: RB }).k)
    if (S.typ === 'bit') return W(kub.svg + rita(K, { ruta: RB, s }).svg)
    if (S.typ === 'bitdrag') return W(kub.svg + rita(K, { ruta: RB, s, R: efter(delM(S.vag, S.i), S.vag[S.i], e) }).svg)
    if (S.typ === 'in') {
      const a = 'xyz'.indexOf(q.in),
        D = (1 - e) * 3.4,
        L = [
          ...ladL(box),
          ...q.hal.map((p) => {
            const v = [...p]
            v[a] += D
            return lada(v, { f: FARG.or })
          }),
        ]
      return W(
        rita(L, {
          ruta: BR,
          extra: [0, 1].map((j) => {
            const v = [1.5, 1.5, 1.5]
            v[a] = 3 + 3.4 * j
            return v
          }),
          s: kub.k,
        }).svg,
      )
    }
    return W(tva(q.hal, q.alt[valt], ['Biten som fattas', 'Ditt svar, vridet'], e))
  }
  if (q.sort === 'platt') {
    const s = 20
    if (!S) return W(platt(q.ref, { ruta: BR, s, mark: q.mark, f: FARG.topp }).svg)
    if (S.typ === 'plattdrag') {
      const d = Math.max(Math.max(...q.ref.map((p) => p[0])), Math.max(...q.ref.map((p) => p[1]))) + 1
      return W(platt(q.ref, { ruta: BR, s: Math.min(s, 102 / d), mark: q.mark, f: FARG.topp, vin: S.q * 90 * e }).svg)
    }
    const p = passa(P2(q.alt[valt]), P2(q.ref), ROT2),
      R = new Set(q.ref.map((c) => c.join())),
      Q = p.P.map((c) => [c[0], c[1]]),
      mx = Math.min(0, ...Q.map((c) => c[0])),
      my = Math.min(0, ...Q.map((c) => c[1])),
      mm =
        q.altmark &&
        (() => {
          const o = P2(q.alt[valt]),
            c = app(p.r.M, o[q.altmark[valt]]),
            m = [0, 1].map((i) => Math.min(...o.map((v) => app(p.r.M, v)[i]))),
            z = [c[0] - m[0] + p.d[0], c[1] - m[1] + p.d[1]].join()
          return p.P.findIndex((v) => v[0] + ',' + v[1] === z)
        })()
    const b = (c, o) => c.map(([x, y]) => [x - mx, y - my]),
      nat = [
        Math.max(...q.ref.map((c) => c[0] - mx), ...Q.map((c) => c[0] - mx)) + 1,
        Math.max(...q.ref.map((c) => c[1] - my), ...Q.map((c) => c[1] - my)) + 1,
      ],
      s2 = Math.min(20, 86 / nat[0], 86 / nat[1])
    return W(
      txt(54, 14, 'Bilden', { f: '#fff' }) +
        platt(b(q.ref), { ruta: [10, 20, 88, 90], nat, s: s2, mark: q.mark, f: FARG.topp }).svg +
        txt(146, 14, 'Ditt svar, vridet', { f: '#fff' }) +
        platt(b(Q), { ruta: [102, 20, 88, 90], nat, s: s2, mark: mm ?? undefined, farger: Q.map((c) => (R.has(c.join()) ? FARG.topp : FARG.or)) }).svg,
    )
  }
  // ihop
  const nd = q.delar.length,
    FA = ['#FBFBFF', '#7A84C2', '#AFB9EC'],
    bw = 184 / nd,
    dim = (c) => [Math.max(...c.map((p) => p[0])) + 1, Math.max(...c.map((p) => p[1])) + 1]
  if (!S) {
    const s = Math.min(17, ...q.delar.map((c) => Math.min((bw - 12) / dim(c)[0], 84 / dim(c)[1])))
    return W(
      q.delar
        .map((c, i) => txt(8 + bw * (i + 0.5), 14, `Del ${i + 1}`, { f: '#fff' }) + platt(c, { ruta: [8 + bw * i, 18, bw, 94], s, f: FA[i] }).svg)
        .join(''),
    )
  }
  if (S.typ === 'ihopfel')
    return W(
      txt(54, 14, `Rätt svar, ${BOK[q.svar]}`, { f: '#fff' }) +
        platt(q.alt[q.svar], {
          ruta: [10, 20, 88, 90],
          s: 15,
          farger: q.alt[q.svar].map((c) => FA[q.lagg.findIndex((l) => l.c.some((v) => v.join() === c.join()))]),
        }).svg +
        txt(146, 14, `Ditt svar, ${BOK[valt]}`, { f: '#fff' }) +
        platt(q.alt[valt], { ruta: [102, 20, 88, 90], s: 15 }).svg,
    )
  const A = q.alt[q.svar],
    [aw, ah] = dim(A),
    k = Math.min(100 / aw, 92 / ah, 17),
    X = 142 - (aw * k) / 2,
    Y = 58 - (ah * k) / 2
  let u = `<g>${A.map(([x, y]) => `<path d="M${r2(X + x * k)} ${r2(Y + y * k)}h${r2(k)}v${r2(k)}h${r2(-k)}Z" fill="none" stroke="#5A65A6" stroke-width=".7"/>`).join('')}</g>`
  q.delar.forEach((c, i) => {
    const l = q.lagg[i],
      [w, h] = dim(c),
      rk = Math.min(k, 68 / w, (100 / nd - 4) / h),
      hx = 42,
      hy = 8 + (100 / nd) * (i + 0.5),
      tx = X + (Math.min(...l.c.map((p) => p[0])) + dim(norm(P2(l.c)))[0] / 2) * k,
      ty = Y + (Math.min(...l.c.map((p) => p[1])) + dim(norm(P2(l.c)))[1] / 2) * k,
      a = i < S.i ? 1 : i > S.i ? 0 : e,
      K = rk + (k - rk) * a,
      px = hx + (tx - hx) * a,
      py = hy + (ty - hy) * a,
      v = (l.q === 3 ? -90 : l.q * 90) * a
    u +=
      `<g data-del="${i}" transform="translate(${r2(px)} ${r2(py)}) rotate(${r2(v)}) scale(${r2(K)})">` +
      c
        .map(
          ([x, y]) =>
            `<path d="M${x - w / 2} ${y - h / 2}h1v1h-1Z" fill="${FA[i]}" stroke="${FARG.ink}" stroke-width="${r2(1.1 / K)}" stroke-linejoin="round"/>`,
        )
        .join('') +
      '</g>'
  })
  return W(u)
}
/** Två kroppar i samma läge bredvid varandra, skillnaden i orange. */
function tva(A, B, T, e = 1) {
  const p = passa(B, A),
    S = new Set(A.map((c) => c.join())),
    S2 = new Set(p.P.map((c) => c.join())),
    alla = [...A, ...p.P].map((c) => lada(c)),
    r = (x) => [x, 18, 88, 92],
    K = rita(alla, { ruta: r(0) }),
    fast = { k: K.k, mx: K.mx, my: K.my },
    piv = mitt(alla)
  return (
    txt(54, 13, T[0], { f: '#fff' }) +
    rita(
      A.map((c) => lada(c, S2.has(c.join()) ? {} : { yta: null })),
      { ruta: r(10), fast, piv },
    ).svg +
    txt(146, 13, T[1], { f: '#fff' }) +
    rita(
      p.P.map((c) => lada(c, S.has(c.join()) ? {} : { f: FARG.or })),
      { ruta: r(102), fast, piv },
    ).svg
  )
}
export {
  FRAGA,
  HJALP,
  SORT,
  HALL,
  BOK,
  FARG,
  KAM,
  VY,
  ROT,
  ROT2,
  I,
  kam,
  rita,
  platt,
  lada,
  brade,
  altBild,
  steg,
  felText,
  vrid,
  hel,
  mul,
  app,
  norm,
  str,
  pose,
  kanon,
  spegel,
  staplar,
  passa,
  vyC,
  hojd,
  snittK,
  kolH,
  vag,
  kl,
  ORD,
  P2,
  mirr,
  ton,
  camMot,
  NORM,
  svg,
}
