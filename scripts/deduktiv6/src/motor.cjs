// Resonemangsmotorn: variabler med möjliga värden, villkor som stryker värden ett i taget.
// Stegen som visas i facit är motorns egna steg, så de kan aldrig säga emot svaret.
const klon = (d) => d.map((s) => new Set(s));
/** Stryk alla värden i c:s variabler som saknar stöd. Returnerar antal strukna, -1 vid motsägelse. */
function stryk(dom, c) {
  const sc = c.scope, stod = sc.map(() => new Set()), val = [];
  const rek = (i) => {
    if (i === sc.length) { if (c.ok(...val)) val.forEach((v, j) => stod[j].add(v)); return; }
    for (const v of dom[sc[i]]) { val[i] = v; rek(i + 1); }
  };
  rek(0);
  let n = 0;
  sc.forEach((x, j) => { for (const v of [...dom[x]]) if (!stod[j].has(v)) { dom[x].delete(v); n++; } });
  return sc.some((x) => !dom[x].size) ? -1 : n;
}
/** Grundreglerna (en sak per plats): stryk upptagna värden och sätt den som ensam kan ha ett värde. */
function stada(dom, grund) {
  for (let andrat = true; andrat; ) {
    andrat = false;
    for (const g of grund) {
      if (g.alla) {
        for (const x of g.alla) if (dom[x].size === 1) { const v = [...dom[x]][0]; for (const y of g.alla) if (y !== x && dom[y].delete(v)) { andrat = true; if (!dom[y].size) return false; } }
        if (g.fullt) for (const v of g.fullt) { const k = g.alla.filter((x) => dom[x].has(v)); if (!k.length) return false; if (k.length === 1 && dom[k[0]].size > 1) { dom[k[0]] = new Set([v]); andrat = true; } }
      } else { const n = stryk(dom, g); if (n < 0) return false; if (n) andrat = true; }
    }
  }
  return true;
}
/** Kör till stopp, tyst. false = motsägelse. */
function tyst(dom, vill, grund) {
  if (!stada(dom, grund)) return false;
  for (let a = true; a; ) { a = false; for (const c of vill) { const n = stryk(dom, c); if (n < 0) return false; if (n) { a = true; if (!stada(dom, grund)) return false; } } }
  return true;
}
/** Följ ett försök tills det brister: varje led med villkor och läge, och villkoret som inte går ihop (0 = platserna räcker inte). */
function kedja(dom, x, v, vill, grund) {
  const led = []; dom = klon(dom); dom[x] = new Set([v]); const forsta = bild(dom);
  if (!stada(dom, grund)) return { forsta, led, brist: 0 };
  for (;;) {
    for (const c of vill) if (stryk(klon(dom), c) < 0) return { forsta, led, brist: c.nr };
    let bast = null;
    for (const c of vill) { const d = klon(dom); if (!stryk(d, c)) continue; const satta = c.scope.filter((i) => dom[i].size > 1 && d[i].size === 1), hel = stada(d, grund); const p = (hel ? 0 : 1e6) + d.reduce((s, q, i) => s + (q.size <= 1 && dom[i].size > 1 ? 100 : 0) + dom[i].size - q.size, 0); if (!bast || p > bast.p) bast = { p, c, d, satta, hel }; }
    if (!bast) return null;
    if (!bast.hel) return { forsta, led, brist: bast.c.nr };
    led.push({ typ: 'villkor', nr: [bast.c.nr], satta: bast.satta, fore: bild(dom), efter: bild(bast.d) }); dom = bast.d;
  }
}
const klar = (dom) => dom.every((d) => d.size === 1);
const bild = (dom) => dom.map((d) => [...d]);
/** Lös steg för steg. {steg, dom, prov} eller null vid motsägelse eller om det kräver mer än maxProv prövningar. */
function los(dom0, vill, grund, maxProv = 3, mal = klar) {
  const dom = klon(dom0), steg = []; let prov = 0;
  if (!stada(dom, grund)) return null;
  while (!mal(dom)) {
    let bast = null;
    for (const c of vill) {
      const d = klon(dom), n = stryk(d, c);
      if (n < 0) return null;
      if (!n) continue;
      const satta = c.scope.filter((x) => dom[x].size > 1 && d[x].size === 1);
      if (!stada(d, grund)) return null;
      const nya = dom.reduce((s, q, i) => s + (q.size > 1 && d[i].size === 1 ? 1 : 0), 0);
      const kvar = dom.reduce((s, q, i) => s + q.size - d[i].size, 0);
      const p = nya * 1000 + kvar - c.nr * 0.01;
      if (!bast || p > bast.p) bast = { p, c, d, satta };
    }
    if (bast) {
      const fore = bild(dom); bast.d.forEach((s, i) => (dom[i] = s));
      steg.push({ typ: 'villkor', nr: [bast.c.nr], satta: bast.satta, fore, efter: bild(dom) });
      continue;
    }
    if (prov >= maxProv) return null;
    // Pröva ett fall: det som ger motsägelse med minst antal villkor.
    let b = null;
    dom.forEach((q, x) => { if (q.size < 2 || q.size > 3) return; for (const v of q) {
      const d = klon(dom); d[x] = new Set([v]);
      if (tyst(d, vill, grund)) continue;
      let anv = [...vill];
      for (const c of vill) { const u = anv.filter((y) => y !== c), e = klon(dom); e[x] = new Set([v]); if (!tyst(e, u, grund)) anv = u; }
      const ke = kedja(dom, x, v, anv, grund); if (!ke) continue; const p = ke.led.length * 10 + q.size; if (!b || p < b.p) b = { p, x, v, anv, ke };
    } });
    if (!b) return null;
    prov++;
    if (b.ke.led.length > 4) return null;
    const fore = bild(dom);
    dom[b.x].delete(b.v);
    if (!stada(dom, grund)) return null;
    steg.push({ typ: 'prov', nr: b.anv.map((c) => c.nr).sort((p, q) => p - q), x: b.x, v: b.v, fore, ke: b.ke, efter: bild(dom) });
  }
  return { steg, dom: bild(dom), prov };
}
/** Räkna lösningar (högst max), med enkel framåtsökning. Varje villkor prövas när dess sista variabel får värde. */
function varldar(dom0, vill, grund, max = 1e9) {
  const ut = [], n = dom0.length, val = Array(n).fill(-1), vid = Array.from({ length: n }, () => []), grupp = Array(n).fill(-1), tagen = [];
  grund.forEach((g) => { if (g.alla) { tagen.push(new Set()); g.alla.forEach((i) => (grupp[i] = tagen.length - 1)); } });
  for (const c of [...vill, ...grund]) if (!c.alla) vid[Math.max(...c.scope)].push(c);
  const D = dom0.map((d) => [...d]);
  const rek = (i) => {
    if (i === n) { ut.push([...val]); return ut.length >= max; }
    const g = grupp[i] < 0 ? null : tagen[grupp[i]];
    for (const v of D[i]) {
      if (g && g.has(v)) continue; val[i] = v; let ok = true;
      for (const c of vid[i]) { const s = c.scope; if (!(s.length === 1 ? c.ok(val[s[0]]) : s.length === 2 ? c.ok(val[s[0]], val[s[1]]) : c.ok(...s.map((x) => val[x])))) { ok = false; break; } }
      if (!ok) continue; if (g) g.add(v); const slut = rek(i + 1); if (g) g.delete(v); if (slut) return true;
    }
    return false;
  };
  rek(0); return ut;
}
const mul = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function slump(fro) { let m = mul(fro); const r = () => m(); const f = { r, omstart: (x) => { m = mul(x); }, n: (k) => Math.floor(r() * k), av: (l) => l[Math.floor(r() * l.length)], blanda: (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } }; return f; }
module.exports = { kedja, stryk, stada, tyst, los, varldar, klon, slump, klar };
