// Alla, inga och några: stämmer slutsatsen, stämmer den inte eller går det inte att avgöra?
module.exports = (R, S, O, wl) => {
  const { stor } = O; const FORM = ['alla', 'inga', 'nagra', 'nagra_inte', 'ar', 'ar_inte'];
  // En person är en mängd egenskaper (bitar). Villkor är förbud mot slag av personer, och krav på att någon finns.
  const tillaten = (prem, k) => [...Array(1 << k).keys()].filter((t) => prem.every((p) => p.f === 'alla' ? !(t >> p.x & 1 && !(t >> p.y & 1)) : p.f === 'inga' ? !(t >> p.x & 1 && t >> p.y & 1) : true));
  const krav = (p) => (p.f === 'nagra' ? (t) => t >> p.x & 1 && t >> p.y & 1 : p.f === 'nagra_inte' ? (t) => t >> p.x & 1 && !(t >> p.y & 1) : null);
  const mot = { alla: 'nagra_inte', nagra_inte: 'alla', inga: 'nagra', nagra: 'inga', ar: 'ar_inte', ar_inte: 'ar' };
  /** Kan alla påståenden stämma samtidigt? opt.finns: varje grupp har någon. opt.ejalla: några betyder inte alla. */
  function gar(prem, k, opt = {}) {
    const T = tillaten(prem, k);
    for (const p of prem) { const q = krav(p); if (q && !T.some(q)) return false; if (opt.ejalla && p.f === 'nagra' && !p.slut && !T.some((t) => t >> p.x & 1 && !(t >> p.y & 1))) return false; }
    const per = prem.filter((p) => p.f === 'ar' || p.f === 'ar_inte'); if (per.length && !T.some((t) => per.every((p) => !!(t >> p.y & 1) === (p.f === 'ar')))) return false;
    if (opt.finns) for (let x = 0; x < k; x++) if (!T.some((t) => t >> x & 1)) return false;
    return true;
  }
  const dom = (prem, s, k, opt) => { const ja = gar([...prem, { ...s, slut: 1 }], k, opt), nej = gar([...prem, { ...s, f: mot[s.f], slut: 1 }], k, opt); return ja && nej ? 'kan' : ja ? 'sant' : nej ? 'falskt' : 'omojligt'; };
  /** Härledning för en tänkt person: cellerna fylls i ett villkor i taget. */
  function harled(prem, k, mal) {
    const starter = [];
    if (mal.f === 'alla' || mal.f === 'inga') starter.push({ c: { [mal.x]: 1 }, nr: 0 });
    else if (mal.f === 'ar' || mal.f === 'ar_inte') { const per = prem.filter((p) => p.f === 'ar' || p.f === 'ar_inte'); starter.push({ c: Object.fromEntries(per.map((p) => [p.y, p.f === 'ar' ? 1 : 0])), nr: per.map((p) => p.nr), pers: 1 }); }
    else { prem.forEach((p) => { if (p.f === 'nagra') starter.push({ c: { [p.x]: 1, [p.y]: 1 }, nr: p.nr, bas: p }); if (p.f === 'nagra_inte') starter.push({ c: { [p.x]: 1, [p.y]: 0 }, nr: p.nr, bas: p }); }); const per = prem.filter((p) => p.f === 'ar' || p.f === 'ar_inte'); if (per.length) starter.push({ c: Object.fromEntries(per.map((p) => [p.y, p.f === 'ar' ? 1 : 0])), nr: per.map((p) => p.nr), pers: 1 }); }
    const klar = (c) => (mal.f === 'alla' ? c[mal.y] === 1 : mal.f === 'inga' ? c[mal.y] === 0 : mal.f === 'nagra' ? c[mal.x] === 1 && c[mal.y] === 1 : mal.f === 'nagra_inte' ? c[mal.x] === 1 && c[mal.y] === 0 : mal.f === 'ar' ? c[mal.y] === 1 : c[mal.y] === 0);
    let bast = null;
    for (const s of starter) { const c = { ...s.c }, steg = [{ start: s, c: { ...c } }]; for (let a = true; a && !klar(c); ) { a = false; for (const p of prem) { let y = null, v; if (p.f === 'alla') { if (c[p.x] === 1 && c[p.y] == null) [y, v] = [p.y, 1]; else if (c[p.y] === 0 && c[p.x] == null) [y, v] = [p.x, 0]; } if (p.f === 'inga') { if (c[p.x] === 1 && c[p.y] == null) [y, v] = [p.y, 0]; else if (c[p.y] === 1 && c[p.x] == null) [y, v] = [p.x, 0]; } if (y != null) { c[y] = v; steg.push({ nr: p.nr, y, v, c: { ...c } }); a = true; break; } } } if (klar(c) && (!bast || steg.length < bast.length)) bast = steg; }
    return bast;
  }
  const antal = {};
  return function slutsats(sc, niv) {
    const np = niv === 'grund' ? R.av([2, 2, 3]) : niv === 'avancerad' ? R.av([3, 3, 4]) : R.av([3, 4, 4]), k = niv === 'grund' ? np + 1 : 4, tidx = R.blanda([0, 1, 2, 3]).slice(0, k), t = tidx.map((i) => sc.t[i]), namn = O.namnval(R, {}, 1).full[0];
    const mk = () => { const f = R.av(['alla', 'alla', 'alla', 'inga', 'inga', 'nagra', 'nagra_inte', 'ar', 'ar_inte']), [x, y] = R.blanda([...Array(k).keys()]); return f === 'ar' || f === 'ar_inte' ? { f, y } : { f, x, y }; };
    const prem = []; for (let i = 0; i < 30 && prem.length < np; i++) { const p = mk(); if (prem.some((q) => (q.x === p.x && q.y === p.y) || (q.x === p.y && q.y === p.x))) continue; prem.push(p); }
    if (prem.length < np || prem.filter((p) => p.f.startsWith('ar')).length > (niv === 'expert' ? 2 : 1) || prem.filter((p) => p.f.startsWith('nagra')).length > 2 || !prem.some((p) => p.f === 'alla' || p.f === 'inga')) return null;
    if (new Set(prem.flatMap((p) => [p.x, p.y].filter((z) => z != null))).size < k) return null; prem.forEach((p, i) => (p.nr = i + 1));
    if (!gar(prem, k, { finns: 1, ejalla: 1 })) return null;
    const s = mk(); if (s.f.startsWith('ar') && !prem.some((p) => p.f.startsWith('ar'))) return null; if (prem.some((p) => (p.x === s.x && p.y === s.y) || (p.x === s.y && p.y === s.x && s.x != null))) return null;
    const d = dom(prem, s, k); if (d === 'omojligt') return null; for (const o of [{ finns: 1 }, { ejalla: 1 }, { finns: 1, ejalla: 1 }]) if (dom(prem, s, k, o) !== d) return null;
    if (s.f === 'nagra' && dom(prem, { ...s, f: 'alla' }, k) === 'sant') return null; if (s.f === 'nagra_inte' && dom(prem, { ...s, f: 'inga' }, k) === 'sant') return null;
    const behovs = (p) => dom(prem.filter((q) => q !== p), s, k) !== d && dom(prem.filter((q) => q !== p), s, k, { finns: 1 }) !== d;
    if (d !== 'kan' && !prem.every(behovs)) return null;
    // jämnt mellan svaren för varje slags slutsats, så att ordvalet inte avslöjar svaret
    const key = niv + (['nagra', 'nagra_inte'].includes(s.f) ? 'n' : s.f.startsWith('ar') ? 'p' : 'a') + (/inte|inga/.test(s.f) ? '-' : '+'), A = (antal[key] ||= { sant: 0, falskt: 0, kan: 0 }), tot = (antal[niv] ||= { sant: 0, falskt: 0, kan: 0 });
    const matt = [3, 10]; if (A[d] >= matt[0] || tot[d] >= matt[1]) return null;
    const N = (i) => t[i], subj = (i) => N(i).s, txt = (p) => { const y = N(p.y), som = p.x != null && subj(p.x).startsWith('som'); const e = (v) => v; return { alla: () => `Alla ${subj(p.x)} ${y.p}.`, inga: () => (som ? `Ingen ${subj(p.x)} ${y.ps}.` : `Inga ${subj(p.x)} ${y.p}.`), nagra: () => `Några ${subj(p.x)} ${y.p}.`, nagra_inte: () => `Några ${subj(p.x)} ${y.pn}.`, ar: () => `${namn} ${y.ps}.`, ar_inte: () => `${namn} ${y.pns}.` }[p.f](); };
    let steg, celler = (c) => [...Array(k).keys()].map((i) => (c[i] == null ? null : c[i]));
    if (d === 'kan') {
      // Ett minne av båda världarna: få personer, alla villkor följs, alla grupper finns.
      const T = tillaten(prem, k), varld = (ss) => { const per = prem.filter((p) => p.f.startsWith('ar')), w = []; const allt = [...prem, { ...ss, slut: 1 }]; const T2 = tillaten(allt, k); const pp = allt.filter((p) => p.f === 'ar' || p.f === 'ar_inte'); if (pp.length) w.push({ namn, t: R.av(T2.filter((q) => pp.every((p) => !!(q >> p.y & 1) === (p.f === 'ar')))) }); for (const p of allt) { const q = krav(p); if (q && !w.some((z) => q(z.t))) w.push({ t: R.av(T2.filter(q)) }); } for (let x = 0; x < k; x++) if (!w.some((z) => z.t >> x & 1)) w.push({ t: R.av(T2.filter((q) => q >> x & 1)) }); const nn = O.namnval(R, {}, 8).full.filter((z) => z[0] !== namn[0]); w.forEach((z, i) => (z.namn ||= nn[i])); return w.map((z) => ({ namn: z.namn, c: [...Array(k).keys()].map((i) => z.t >> i & 1) })); };
      const v1 = varld(s), v2 = varld({ ...s, f: mot[s.f] }); if (Math.max(v1.length, v2.length) > 4) return null;
      steg = [{ nr: prem.map((p) => p.nr), text: 'Så här kan det se ut. Alla villkor följs, och slutsatsen stämmer.', rader: v1 }, { nr: prem.map((p) => p.nr), text: 'Så här kan det också se ut. Alla villkor följs även nu, men slutsatsen stämmer inte. Alltså går det inte att avgöra.', rader: v2 }];
    } else {
      const mal = d === 'sant' ? s : { ...s, f: mot[s.f] }, h = harled(prem, k, mal); if (!h) return null; if (new Set(h.flatMap((x) => (x.start ? [].concat(x.start.nr) : [x.nr])).filter(Boolean)).size !== prem.length) return null;
      const st = h[0].start, vem = st.pers ? namn : st.bas ? 'En person' : `En ${N(mal.x).s.startsWith('som') ? N(mal.x).s : 'person som ' + N(mal.x).ps}`; const kv = vem.length > 14 ? 'En person' : vem;
      const pr = (y, v) => (v ? N(y).ps : N(y).pns);
      steg = h.map((x) => x.start ? { nr: [].concat(x.start.nr).filter(Boolean), text: st.pers ? `Det vi vet om ${namn}: ${Object.entries(st.c).map(([y, v]) => pr(+y, v)).join(' och ')}.` : st.bas ? `Några betyder minst en. Tänk dig en sådan person, som ${Object.entries(st.c).sort((a, b) => b[1] - a[1]).map(([y, v]) => pr(+y, v)).join(' och ')}.` : `Tänk dig en person som ${N(mal.x).ps}.`, rader: [{ namn: kv, c: celler(x.c) }] } : { nr: [x.nr], text: `Då gäller också att ${st.pers ? namn : 'personen'} ${pr(x.y, x.v)}.`, rader: [{ namn: kv, c: celler(x.c) }] });
      steg[steg.length - 1].text += d === 'sant' ? ' Slutsatsen stämmer.' : ' Slutsatsen säger tvärtom, så den stämmer inte.';
    }
    const alt = ['sant', 'falskt', 'kan'];
    const sv = txt(s), felt = { sant: { falskt: { monster: 'Missat ett led', text: 'Villkoren leder tillsammans fram till slutsatsen. Följ villkoren ett i taget i förklaringen.' }, kan: { monster: 'För försiktig', text: 'Det går att avgöra. Villkoren leder hela vägen fram till slutsatsen.' } }, falskt: { sant: { monster: 'Tvärtom', text: 'Villkoren leder till motsatsen. Pröva slutsatsen på en person i taget.' }, kan: { monster: 'För försiktig', text: 'Det går att avgöra. Villkoren utesluter slutsatsen.' } }, kan: { sant: { monster: 'Möjligt men inte säkert', text: 'Slutsatsen kan stämma, men villkoren tvingar inte fram den.' }, falskt: { monster: 'Uteslutet för tidigt', text: 'Inget villkor hindrar att slutsatsen stämmer.' } } }[d];
    const VISA = ['Ja, den måste stämma', 'Nej, den kan inte stämma', 'Det går inte att avgöra'];
    return { scen: sc.id, intro: 'Utgå bara från villkoren.', slutsats: sv, fraga: 'Stämmer slutsatsen?', hjalp: 'Välj det sista svaret om slutsatsen kan stämma men inte måste göra det.', villkor: prem.map(txt), tydning: `${prem.some((p) => p.f.startsWith('nagra')) || s.f.startsWith('nagra') ? 'Några betyder minst en, kanske alla. ' : ''}Det finns minst en person i varje grupp.`, data: { form: 'tabell', kol: t.map((x) => x.k) }, alternativ: VISA, ratt: alt.indexOf(d), fel: alt.map((x) => felt[x] || null), steg, typer: prem.map((p) => p.f), formell: prem.map(({ f, x, y }) => ({ f, x, y })), formellAlt: { f: s.f, x: s.x, y: s.y }, termer: t.map((x) => x.s), namn, matt: { n: k, villkor: np, dom: d }, _acc: () => { A[d]++; tot[d]++; }, _form: k + wl(Array(k).fill('t'), [...prem.map((p) => ({ t: p.f, x: p.x == null ? [p.y] : [p.x, p.y], sym: p.f === 'inga' || p.f === 'nagra' })), { t: 'S' + s.f, x: s.x == null ? [s.y] : [s.x, s.y], sym: s.f === 'inga' || s.f === 'nagra' }]), _typ: prem.map((p) => p.f).sort().join() + s.f + d };
  };
};
