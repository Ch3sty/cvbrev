// Tärningsmotorn i skissen: geometri, lösare, förklaring och ritare. Samma fil används av frågegeneratorn och av sidan.
(function (rot, bygg) { if (typeof module === 'object') module.exports = bygg(); else rot.Tarning = bygg(); })(globalThis, function () {
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const neg = (u) => u.map((x) => -x);
  const lik = (u, v) => dot(u, v) > 0.99;
  const mul = (M, v) => M.map((r) => dot(r, v));
  const mul3 = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const transp = (M) => [0, 1, 2].map((j) => M.map((r) => r[j]));
  const POS = { t: { n: [0, 0, 1], h: [0, -1, 0], ner: [-1, 0, 0] }, l: { n: [-1, 0, 0], h: [0, -1, 0], ner: [0, 0, -1] }, r: { n: [0, -1, 0], h: [1, 0, 0], ner: [0, 0, -1] } };
  const SIDOR = ['t', 'r', 'l']; // medurs runt det närmaste hörnet
  const uppFor = (p, k) => [neg(POS[p].ner), POS[p].h, POS[p].ner, neg(POS[p].h)][((k % 4) + 4) % 4];
  const RIKTADE = new Set(['pil', 'triangel', 'halvcirkel', 'hjarta']);
  const BEST = { prick: 'pricken', ring: 'ringen', kvadrat: 'kvadraten', ram: 'ramen', kors: 'korset', fyra: 'fyran', pil: 'pilen', triangel: 'triangeln', halvcirkel: 'halvcirkeln', hjarta: 'hjärtat' };
  const FRAM = (s) => (s === 'halvcirkel' ? 'åt den runda sidans håll' : 'åt spetsens håll');
  const VRIDNINGAR = [];
  for (const p of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) for (let s = 0; s < 8; s++) {
    const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (j === p[i] ? (s & (1 << i) ? -1 : 1) : 0)));
    const d = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    if (d === 1) VRIDNINGAR.push(M);
  }
  const vinkel = (Q) => Math.acos(Math.max(-1, Math.min(1, (Q[0][0] + Q[1][1] + Q[2][2] - 1) / 2)));
  VRIDNINGAR.sort((a, b) => vinkel(a) - vinkel(b));

  // En vy är { t, r, l }, var och en [symbol, riktning 0 till 3]. En kropp är en lista { n, s, upp }.
  const vy = (kropp, Q) => {
    const Qt = transp(Q), ut = {};
    for (const p of SIDOR) {
      const f = kropp.find((x) => lik(x.n, mul(Qt, POS[p].n))), u = mul(Q, f.upp);
      ut[p] = [f.s, RIKTADE.has(f.s) ? [0, 1, 2, 3].find((k) => lik(uppFor(p, k), u)) : 0];
    }
    return ut;
  };
  const iKropp = (v, Q) => { const Qt = transp(Q); return SIDOR.map((p) => ({ n: mul(Qt, POS[p].n), s: v[p][0], upp: mul(Qt, uppFor(p, v[p][1])) })); };
  const I = VRIDNINGAR[0];
  /** Slår ihop kroppssidor, eller null om de säger emot varandra. */
  const ihop = (a, b) => {
    const ut = [...a];
    for (const y of b) {
      const x = ut.find((q) => lik(q.n, y.n));
      if (x) { if (x.s !== y.s || (RIKTADE.has(x.s) && !lik(x.upp, y.upp))) return null; }
      else { if (ut.some((q) => q.s === y.s)) return null; ut.push(y); }
    }
    return ut;
  };
  const losning = (a, b) => { for (const Q of VRIDNINGAR) { const k = ihop(iKropp(a, I), iKropp(b, Q)); if (k) return { Q, kropp: k }; } return null; };
  const kanVara = (a, b) => Boolean(losning(a, b));
  const allaKan = (a, b, c) => VRIDNINGAR.some((Q) => { const k = ihop(iKropp(a, I), iKropp(b, Q)); return k && VRIDNINGAR.some((W) => ihop(k, iKropp(c, W))); });
  const gemensamma = (a, b) => SIDOR.map((p) => a[p][0]).filter((s) => SIDOR.some((q) => b[q][0] === s));
  const plats = (v, s) => SIDOR.find((p) => v[p][0] === s);
  /** Var ligger grannen X när man står på S och tittar åt spetsens håll: 0 framför, 1 till höger, 2 bakom, 3 till vänster. */
  const lage = (v, s, x) => { const p = plats(v, s), n = POS[plats(v, x)].n; return [0, 1, 2, 3].find((d) => lik(uppFor(p, v[p][1] + d), n)); };
  const LAGE = ['framför', 'till höger', 'bakom', 'till vänster'];
  const fran = (v, s) => { const i = SIDOR.indexOf(plats(v, s)); return [0, 1, 2].map((k) => v[SIDOR[(i + k) % 3]][0]); };
  const Stor = (t) => t[0].toUpperCase() + t.slice(1);

  /** Metoden i ord: gemensam sida, grannar, riktning. Räknas ur tärningarna, så att texten alltid stämmer. */
  function forklara(a, b, A = 'den första', B = 'den andra') {
    const g = gemensamma(a, b), N = (s) => BEST[s], steg = [], brott = [];
    const klar = (lika, slut) => ({ lika, steg, slut, brott, gemensamma: g });
    steg.push(['Gemensam sida', g.length === 3 ? 'Alla tre symbolerna syns på båda tärningarna.' : g.length === 2 ? `${Stor(N(g[0]))} och ${N(g[1])} syns på båda.` : g.length === 1 ? `Bara ${N(g[0])} syns på båda.` : 'Ingen symbol syns på båda.']);
    if (!g.length) { steg.push(['Grannar', 'Tärningarna visar sex olika symboler, och en tärning har sex sidor. De kan vara tre sidor framtill och tre baktill.']); return klar(true, 'Inget säger emot, så de kan vara lika.'); }
    if (g.length === 3) {
      const x = fran(a, g[0]), y = fran(b, g[0]);
      if (x[1] !== y[1]) { steg.push(['Grannar', `Läs medurs runt hörnet från ${N(g[0])}. På ${A} kommer ${N(x[1])} och sedan ${N(x[2])}, på ${B} är ordningen omvänd.`]); brott.push(x[1], x[2]); return klar(false, 'Omvänd ordning är en spegelbild. Tärningarna är olika.'); }
      steg.push(['Grannar', `Läs medurs runt hörnet: ${x.map(N).join(', ')}. Ordningen är densamma på båda.`]);
    } else if (g.length === 2) {
      let [s, t] = g; if (fran(a, s)[1] !== t) [s, t] = [t, s];
      const P = fran(a, s)[2], y = fran(b, s), R = y.find((q) => q !== s && q !== t);
      if (y[1] === t) { steg.push(['Grannar', `Läs medurs runt hörnet: ${N(s)}, ${N(t)} och sedan ${N(P)} på ${A}. På ${B} kommer ${N(R)} på samma plats.`]); brott.push(R); return klar(false, 'En sida kan inte ha två symboler. Tärningarna är olika.'); }
      steg.push(['Grannar', `${Stor(N(s))} och ${N(t)} kommer i omvänd ordning runt hörnet, så vi ser dem från andra hållet. ${Stor(N(R))} är då sidan mittemot ${N(P)}.`]);
    } else {
      const [p, q] = fran(a, g[0]).slice(1), [r, u] = fran(b, g[0]).slice(1);
      steg.push(['Grannar', `Bredvid ${N(g[0])} ligger ${N(p)} och ${N(q)} på ${A}, men ${N(r)} och ${N(u)} på ${B}. Då måste ${N(r)} och ${N(u)} vara sidor som var dolda.`]);
      if (!RIKTADE.has(g[0])) { steg.push(['Riktning', `${Stor(N(g[0]))} har ingen riktning och kan inte avslöja något.`]); return klar(true, 'Inget säger emot, så de kan vara lika.'); }
      const la = [p, q].map((x) => [x, lage(a, g[0], x)]), lb = [r, u].map((x) => [x, lage(b, g[0], x)]);
      for (const [x, d] of la) for (const [y, e] of lb) if (d === e) { steg.push(['Riktning', `Ställ dig på ${N(g[0])} och titta ${FRAM(g[0])}. På ${A} ligger ${N(x)} ${LAGE[d]}, på ${B} ligger ${N(y)} där.`]); brott.push(y); return klar(false, 'En sida kan inte ha två symboler. Tärningarna är olika.'); }
      steg.push(['Riktning', `Ställ dig på ${N(g[0])} och titta ${FRAM(g[0])}. På ${A} ligger ${N(p)} ${LAGE[la[0][1]]} och ${N(q)} ${LAGE[la[1][1]]}, på ${B} ligger ${N(r)} ${LAGE[lb[0][1]]} och ${N(u)} ${LAGE[lb[1][1]]}. Fyra olika platser.`]);
      return klar(true, 'Allt går ihop, så de kan vara lika.');
    }
    const rik = g.filter((s) => RIKTADE.has(s));
    for (const s of rik) { const x = g.find((q) => q !== s), d = lage(a, s, x), e = lage(b, s, x); if (d !== e) { steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. ${Stor(N(x))} ligger ${LAGE[d]} på ${A}, men ${LAGE[e]} på ${B}.`]); brott.push(s); return klar(false, `${Stor(N(s))} har fel riktning. Tärningarna är olika.`); } }
    if (rik.length) { const s = rik[0], x = g.find((q) => q !== s); steg.push(['Riktning', `Ställ dig på ${N(s)} och titta ${FRAM(s)}. ${Stor(N(x))} ligger ${LAGE[lage(a, s, x)]} på båda.${rik.length > 1 ? ` ${Stor(rik.slice(1).map(N).join(' och '))} stämmer också.` : ''}`]); }
    else steg.push(['Riktning', 'De gemensamma symbolerna ser likadana ut från alla håll, så riktningen avslöjar inget.']);
    return klar(true, 'Allt går ihop, så de kan vara lika.');
  }

  /** Fyller de sidor som ingen bild visar med lediga symboler (gissad: true), så att ingen sida är tom när tärningen vrids. */
  const fyll = (kropp, upptagna) => {
    const lediga = Object.keys(BEST).filter((x) => !upptagna.includes(x)).sort((x, y) => RIKTADE.has(x) - RIKTADE.has(y)), ut = [...kropp];
    for (const ax of AXLAR) if (!ut.some((x) => lik(x.n, ax))) ut.push({ n: ax, s: lediga.shift(), upp: AXLAR.find((x) => Math.abs(dot(x, ax)) < 0.1), gissad: true });
    return ut;
  };
  const syns = (...v) => v.flatMap((x) => SIDOR.map((p) => x[p][0]));
  /** Vridningen som facit spelar upp: lösningen, eller den vridning där flest sidor stämmer. */
  function rorelse(a, b) {
    const l = losning(a, b); if (l) return { Q: l.Q, kropp: fyll(l.kropp, syns(a, b)), lika: true };
    const A = iKropp(a, I); let bast = null;
    for (const Q of VRIDNINGAR) { const n = iKropp(b, Q).reduce((m, y) => { const x = A.find((q) => lik(q.n, y.n)); return m + (x && x.s === y.s ? (RIKTADE.has(x.s) && !lik(x.upp, y.upp) ? 1 : 2) : 0); }, 0); if (Q !== I && (!bast || n > bast.n)) bast = { Q, n }; }
    const k = [...A]; for (const y of iKropp(b, bast.Q)) if (!k.some((x) => lik(x.n, y.n) || x.s === y.s)) k.push(y);
    return { Q: bast.Q, kropp: fyll(k, syns(a, b)), lika: false };
  }
  /** De symboler som krockar när vridningen är klar. */
  const krockar = (kropp, Q, b) => { const ut = {}; for (const y of iKropp(b, Q)) { const x = kropp.find((q) => lik(q.n, y.n)); if (x.s !== y.s || (RIKTADE.has(x.s) && !lik(x.upp, y.upp))) { ut[y.s] = 'fel'; if (!x.gissad) ut[x.s] = 'fel'; } } return ut; };

  // --------------------------------------------------------- utvikt tärning
  // Ett nät är sex celler [x, y]. Cellerna viks bakåt runt sina gemensamma kanter; mönstret är på utsidan.
  const lagg = (a, b, x, y) => a.map((v, i) => v * x + b[i] * y), plus = (a, b) => a.map((v, i) => v + b[i]);
  const DRAG = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  /** Cellernas lägen vid vikningen th (0 platt, PI/2 klar): mitt c, höger u, ner v, normal n. */
  function vikt(celler, th) {
    const C = Math.cos(th), S = Math.sin(th), rot = celler[2], ut = new Map(), nyck = (c) => c[0] + ',' + c[1];
    ut.set(nyck(rot), { cell: rot, c: [0, 0, 0], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1] });
    const ko = [rot];
    while (ko.length) {
      const c = ko.shift(), f = ut.get(nyck(c));
      for (const [dx, dy] of DRAG) {
        const g = celler.find((q) => q[0] === c[0] + dx && q[1] === c[1] + dy); if (!g || ut.has(nyck(g))) continue;
        const e = dx ? f.u.map((x) => x * dx) : f.v.map((x) => x * dy), e2 = lagg(e, f.n, C, -S), n2 = lagg(f.n, e, C, S);
        ut.set(nyck(g), { cell: g, c: plus(plus(f.c, e), e2), u: dx ? e2.map((x) => x * dx) : f.u, v: dy ? e2.map((x) => x * dy) : f.v, n: n2 }); ko.push(g);
      }
    }
    return celler.map((c) => ut.get(nyck(c)));
  }
  const rund = (v) => v.map((x) => Math.round(x) + 0);
  /** Den färdiga tärningen ur ett nät. En cell är [x, y, symbol, riktning]. */
  const vikIhop = (nat) => vikt(nat, Math.PI / 2).map((f) => ({ n: rund(f.n), s: f.cell[2], upp: rund([f.v.map((x) => -x), f.u, f.v, f.u.map((x) => -x)][f.cell[3]]) }));
  const rita2d = (nat, ton = {}) => {
    const X = nat.map((c) => c[0]), Y = nat.map((c) => c[1]), x0 = Math.min(...X), y0 = Math.min(...Y), b = Math.max(...X) - x0 + 1, h = Math.max(...Y) - y0 + 1, z = Math.min(48 / b, 48 / h, 13);
    const P = (c) => ([x, y]) => [50 + ((c[0] - x0) * 2 + 1 - b + x) * z, 50 + ((c[1] - y0) * 2 + 1 - h + y) * z];
    return nat.map((c) => `<path d="${bana(rundruta(0.98, 0.1).map(P(c)))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="1.6" stroke-linejoin="round"/>`).join('') + nat.map((c) => { const p = P(c), T = ton[c[2]], v = ([x, y]) => { let q = [x, y]; for (let k = 0; k < c[3]; k++) q = [-q[1], q[0]]; return p(q); }; return `<path d="${bana(rundruta(0.89, 0.19).map(p))}" fill="${T ? FARG[T] : '#F3F5FD'}"/>` + symbol({ s: c[2] }, v, '#fff'); }).join('');
  };
  /** Vikningen från platt nät till tärningen sedd i vridningen Q, t från 0 till 1. */
  function ritaVikning(nat, Q, t, ton = {}) {
    if (t <= 0) return rita2d(nat, ton);
    if (t >= 1) return rita(vikIhop(nat), Q, ton);
    const F = vikt(nat, (Math.min(1, t * 1.25) * Math.PI) / 2), mitt = [0, 1, 2].map((i) => F.reduce((m, f) => m + f.c[i], 0) / 6);
    const a = 0.7071, b = 0.40825, d = 0.57735; // skärmens höger, upp och mot kameran i rummet
    const M0 = [[a, b, -d], [-a, b, -d], [0, 2 * b, d]], w = t < 0.35 ? 0 : (t - 0.35) / 0.65, M = mul3(delvis(mul3(Q, transp(M0)), w * w * (3 - 2 * w)), M0);
    const rum = F.map((f) => { const c = mul(M, f.c.map((x, i) => x - mitt[i])); return { f, c, u: mul(M, f.u), v: mul(M, f.v), n: mul(M, f.n) }; });
    const pkt = (g, [x, y], sk) => skarm([0, 1, 2].map((i) => g.c[i] + g.u[i] * x + g.v[i] * y), t, sk);
    const horn = rum.flatMap((g) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => pkt(g, q, 1))), vidd = Math.max(...horn.flatMap(([x, y]) => [Math.abs(x - 50), Math.abs(y - 51)]));
    const sk = Math.min(1, 46 / vidd);
    return rum.sort((p, q) => djup(p.c) - djup(q.c)).map((g) => {
      const P = (q) => pkt(g, q, sk), kant = `<path d="${bana([[-0.97, -0.97], [0.97, -0.97], [0.97, 0.97], [-0.97, 0.97]].map(P))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="2.6" stroke-linejoin="round"/>`;
      if (djup(g.n) < 0.02) return kant;
      const T = ton[g.f.cell[2]], bas = T ? FARG[T] : '#F3F5FD', v = (q) => { for (let k = 0; k < g.f.cell[3]; k++) q = [-q[1], q[0]]; return P(q); };
      return kant + `<path d="${bana(rundruta(0.89, 0.19).map(P))}" fill="${bas}"/>` + symbol({ s: g.f.cell[2] }, v, bas);
    }).join('');
  }
  /** Förklaringen för en utvikt tärning mot ett alternativ, och vridningen som visar den. */
  function forklaraNat(nat, v, B = 'alternativet') {
    const K = vikIhop(nat), S = SIDOR.map((p) => v[p][0]), sida = (s) => K.find((x) => x.s === s), N = (s) => BEST[s];
    for (const [x, y] of [[0, 1], [1, 2], [0, 2]]) if (dot(sida(S[x]).n, sida(S[y]).n) < -0.5) {
      const Q = VRIDNINGAR.map((W) => [W, SIDOR.filter((p) => vy(K, W)[p][0] === v[p][0]).length]).sort((p, q) => q[1] - p[1])[0][0];
      return { lika: false, Q, brott: [S[x], S[y]], gemensamma: S, sant: vy(K, Q), slut: 'De två kan aldrig synas samtidigt. Alternativet är fel.', steg: [['Motstående sidor', `Vik ihop i tanken. ${Stor(N(S[x]))} och ${N(S[y])} hamnar mittemot varandra.`]] };
    }
    const l = VRIDNINGAR.filter((W) => SIDOR.every((p) => S.includes(vy(K, W)[p][0]))).map((W) => [W, SIDOR.filter((p) => vy(K, W)[p].join() === v[p].join()).length * 2 + SIDOR.filter((p) => vy(K, W)[p][0] === v[p][0]).length]).sort((p, q) => q[1] - p[1]);
    const Q = l[0][0], f = forklara(vy(K, Q), v, 'den ihopvikta tärningen', B);
    f.steg[0] = ['Motstående sidor', `Vik ihop i tanken. ${S.map((s) => N(s)).map((s, i) => (i ? s : Stor(s))).join(', ').replace(/, ([^,]*)$/, ' och $1')} möts i samma hörn, så de kan synas samtidigt.`];
    return { ...f, Q, sant: vy(K, Q), slut: f.lika ? 'Allt går ihop. Det här är rätt tärning.' : f.slut.replace('Tärningarna är olika.', 'Alternativet är fel.') };
  }
  /** Delvis vridning, t från 0 till 1 (Rodrigues formel). */
  function delvis(Q, t) {
    const th = vinkel(Q); if (th < 1e-6) return I;
    let x;
    if (Math.PI - th < 1e-6) { const k = [0, 1, 2].reduce((m, i) => (Q[i][i] > Q[m][m] ? i : m), 0); x = [0, 1, 2].map((i) => Q[i][k] + (i === k ? 1 : 0)); }
    else x = [Q[2][1] - Q[1][2], Q[0][2] - Q[2][0], Q[1][0] - Q[0][1]];
    const L = Math.hypot(...x), [a, b, c] = x.map((v) => v / L), w = th * t, C = Math.cos(w), S = Math.sin(w), D = 1 - C;
    return [[C + a * a * D, a * b * D - c * S, a * c * D + b * S], [b * a * D + c * S, C + b * b * D, b * c * D - a * S], [c * a * D - b * S, c * b * D + a * S, C + c * c * D]];
  }

  // ------------------------------------------------------------- ritaren
  const r = (x) => Math.round(x * 100) / 100;
  const cirkel = (R, n = 28) => Array.from({ length: n }, (_, i) => [R * Math.cos((i / n) * 2 * Math.PI), R * Math.sin((i / n) * 2 * Math.PI)]);
  const bage = (cx, cy, R, a, b, n = 7) => Array.from({ length: n }, (_, i) => { const w = ((a + ((b - a) * i) / (n - 1)) * Math.PI) / 180; return [cx + R * Math.cos(w), cy + R * Math.sin(w)]; });
  const rundruta = (s, R) => [...bage(s - R, -s + R, R, -90, 0), ...bage(s - R, s - R, R, 0, 90), ...bage(-s + R, s - R, R, 90, 180), ...bage(-s + R, -s + R, R, 180, 270)];
  const k = 0.17;
  const FORM = {
    prick: [cirkel(0.4)], ring: [cirkel(0.56), cirkel(0.32)], dubbelring: [cirkel(0.6), cirkel(0.44), cirkel(0.22)],
    kvadrat: [rundruta(0.44, 0.05)], ram: [rundruta(0.5, 0.05), rundruta(0.3, 0.03)],
    kors: [[[-k, -0.58], [k, -0.58], [k, -k], [0.58, -k], [0.58, k], [k, k], [k, 0.58], [-k, 0.58], [-k, k], [-0.58, k], [-0.58, -k], [-k, -k]]],
    pil: [[[0, -0.66], [0.52, -0.08], [0.18, -0.08], [0.18, 0.6], [-0.18, 0.6], [-0.18, -0.08], [-0.52, -0.08]]],
    triangel: [[[0, -0.62], [0.54, 0.46], [-0.54, 0.46]]],
    fyra: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => cirkel(0.21, 18).map(([a, b]) => [a + x * 0.33, b + y * 0.33])),
    halvcirkel: [[...bage(0, 0.27, 0.6, 180, 360, 20)]],
    hjarta: [[[0, -0.6], ...bage(0.29, 0.2, 0.31, -35, 160, 14), ...bage(-0.29, 0.2, 0.31, 20, 215, 14)]],
  };
  const AVST = 9; // kamerans avstånd i halva kantlängder: lite perspektiv, som en riktig tärning
  const skarm = (v, st = 1, sk = 1) => { const p = (sk * 23) / (1 - (st * (-v[0] - v[1] + v[2])) / 1.7321 / AVST); return [50 + (v[0] - v[1]) * 0.7071 * p, 51 - ((v[0] + v[1] + 2 * v[2]) / 2.4495) * p]; };
  const djup = (n) => (-n[0] - n[1] + n[2]) / 1.7321;
  const blanda = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const hull = (p) => { p = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const h = (q) => { const u = []; for (const x of q) { while (u.length > 1 && c(u[u.length - 2], u[u.length - 1], x) <= 0) u.pop(); u.push(x); } u.pop(); return u; }; return [...h(p), ...h([...p].reverse())]; };
  const bana = (p) => 'M' + p.map(([x, y]) => `${r(x)} ${r(y)}`).join('L') + 'Z';
  const FARG = { kant: '#7A84C2', ljus: '#FFFFFF', skugga: '#BFC7EC', ink: '#1B2246', lika: '#FFC58F', fel: '#FF9C93' };
  const HORN = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? 0.95 : -0.95, i & 2 ? 0.95 : -0.95, i & 4 ? 0.95 : -0.95]);
  const AXLAR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  /** Symbolen, präglad: en ljus kant under. En sida som ingen av bilderna visar ritas blekare. */
  const symbol = (f, P, botten) => { const d = (dx) => FORM[f.s].map((q) => bana(q.map(([x, y]) => P([x, y + dx])))).join(''); return `<path d="${d(0.045)}" fill="#fff" fill-opacity=".75" fill-rule="evenodd"/><path d="${d(0)}" fill="${f.gissad ? blanda(FARG.ink, botten, 0.55) : FARG.ink}" fill-rule="evenodd"/>`; };
  /** SVG-innehållet för en kropp i orienteringen M. `ton` ger en sida färg: symbol → 'lika' eller 'fel'. */
  function rita(kropp, M = I, ton = {}) {
    let ut = `<ellipse cx="50" cy="90.5" rx="27" ry="4.6" fill="#000" opacity=".2"/>`;
    ut += `<path d="${bana(hull(HORN.map((h) => skarm(mul(M, h)))))}" fill="${FARG.kant}" stroke="${FARG.kant}" stroke-width="5.4" stroke-linejoin="round"/>`;
    for (const ax of AXLAR) {
      const n = mul(M, ax); if (djup(n) < 1 / AVST + 0.03) continue;
      const f = kropp.find((x) => lik(x.n, ax)), upp = f ? f.upp : AXLAR.find((x) => Math.abs(dot(x, ax)) < 0.1);
      const u = mul(M, upp), h = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
      const P = ([x, y]) => skarm([0, 1, 2].map((i) => n[i] + h[i] * x - u[i] * y));
      const ljus = Math.max(0, Math.min(1, 0.5 - (n[2] * 0.75 - n[1] * 0.28 + n[0] * 0.22) * 0.62));
      const T = f && ton[f.s], bas = blanda(FARG.ljus, FARG.skugga, ljus);
      ut += `<path d="${bana(rundruta(0.89, 0.19).map(P))}" fill="${T ? blanda(FARG[T], '#B9785A', ljus * 0.22) : bas}"/>`;
      if (f) ut += symbol(f, P, T ? FARG[T] : bas);
    }
    return ut;
  }
  const svg = (inre, namn = '') => `<svg viewBox="0 0 100 100" ${namn ? `role="img" aria-label="${namn}"` : 'aria-hidden="true"'}>${inre}</svg>`;
  const ritaVy = (v, ton, namn) => svg(rita(iKropp(v, I), I, ton), namn);
  const beskriv = (v) => 'Tärning med ' + SIDOR.map((p) => `${BEST[v[p][0]]} ${{ t: 'överst', r: 'till höger', l: 'till vänster' }[p]}`).join(', ');
  return { krockar, vikIhop, vikt, rita2d, ritaVikning, forklaraNat, POS, SIDOR, RIKTADE, BEST, AXLAR, VRIDNINGAR, I, FORM, FARG, dot, lik, mul, vy, iKropp, losning, kanVara, allaKan, gemensamma, forklara, rorelse, delvis, rita, ritaVy, svg, beskriv, blanda };
});
