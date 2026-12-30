// Skapar banken. node gen.cjs   (samma frö ger alltid samma bank)
const fs = require('fs'); const O = require('./src/ordna.cjs'); const { M, S, stor, lista } = O;
const NIV = ['grund', 'avancerad', 'expert'], KN = { grund: 'g', avancerad: 'a', expert: 'e' };
const R = M.slump(20261230);
const bank = { grund: [], avancerad: [], expert: [] }, sett = new Set(), scenTyp = new Set(), rapport = {};
const kl = (h) => `${8 + Math.floor(h / 2)}.${h % 2 ? '30' : '00'}`;
const langd = (h) => (h === 1 ? '30 minuter' : h === 2 ? 'en timme' : h % 2 ? `${Math.floor(h / 2)},5 timmar` : `${h / 2} timmar`);
/** Form utan namn: Weisfeiler-Lehman på villkorsgrafen. Kan bara slå ihop för mycket, aldrig missa en dubblett. */
function wl(noder, kanter) {
  let f = [...noder]; const h = (s) => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
  for (let r = 0; r < 4; r++) f = f.map((c, i) => h(c + '#' + kanter.filter((k) => k.x.includes(i)).map((k) => k.t + (k.sym ? '' : k.x.indexOf(i)) + '(' + k.x.filter((y) => y !== i).map((y) => f[y]).join() + ')').sort().join('|')));
  return h([...f].sort().join() + '//' + kanter.map((k) => k.t + (k.sym ? k.x.map((i) => f[i]).sort() : k.x.map((i) => f[i])).join()).sort().join('|'));
}
O.sattWL(wl);
const spara = (niva, sort, q) => { const l = bank[niva]; const nr = l.filter((x) => x.sort === sort).length + 1; const kort = { ordna: 'or', schema: 'sc', placera: 'pl', para: 'pa', sortera: 'so', tid: 'ti', slutsats: 'sl', villkor: 'vi', mojligt: 'mo' }[sort]; l.push({ id: `d6-${KN[niva]}-${kort}-${String(nr).padStart(2, '0')}`, niva, sort, ...q }); };
/** Kör ett försök tills antalet är nått. */
function fyll(niva, sort, antal, scener, forsok, maxPerScen = Math.ceil(antal / scener.length) + 1) {
  let n = 0, varv = 0; const per = {}; let ko = R.blanda(scener);
  while (n < antal && varv++ < (sort === 'slutsats' ? 900 : 4000)) {
    if (!ko.length) ko = R.blanda(scener.filter((s) => (per[s.id] || 0) < maxPerScen));
    if (!ko.length) break;
    const sc = ko.pop(); if ((per[sc.id] || 0) >= maxPerScen) continue;
    let q = null; for (let t = 0; t < ({ slutsats: 1500, tid: 200 }[sort] || 60) && !q; t++) q = forsok(sc, niva);
    if (!q) continue;
    const st = sort + niva + sc.id + q._typ; if (sett.has(sort + q._form) || scenTyp.has(st)) continue;
    sett.add(sort + q._form); scenTyp.add(st); q._acc?.(); delete q._form; delete q._typ; delete q._acc;
    per[sc.id] = (per[sc.id] || 0) + 1; spara(niva, sort, q); n++;
  }
  rapport[`${sort}/${niva}`] = n; if (n < antal) console.log('KORT', sort, niva, n, 'av', antal);
}
/** Minsta uppsättning villkor som fortfarande ger exakt en lösning. */
function minska(dom, vill, grund) { let v = [...vill]; for (const c of R.blanda(vill)) { const u = v.filter((x) => x !== c); if (M.varldar(dom, u, grund, 2).length === 1) v = u; } return v; }
const alla = (n) => Array.from({ length: n }, () => new Set([...Array(n).keys()]));
const inteLika = (n) => [{ alla: [...Array(n).keys()], fullt: [...Array(n).keys()] }];
/** Motorns steg blir facitsteg. Ett försök visas led för led, med prov = saken som prövas. */
const pack = (l, text, pro) => l.steg.flatMap((s) => (s.typ !== 'prov' ? [{ nr: s.nr, text: text(s), dom: s.efter }] : [{ nr: [], text: pro(s.x, s.v), prov: s.x, dom: s.ke.forsta }, ...s.ke.led.map((q) => ({ nr: q.nr, text: text(q), prov: s.x, dom: q.efter })), { nr: s.ke.brist ? [s.ke.brist] : [], text: text(s), dom: s.efter, slutprov: 1 }]));

/* ------------------------------------------------------------ Sätt i ordning */
const KRAV = { grund: { n: [4, 5], v: [3, 4], prov: [0, 0], steg: [2, 5] }, avancerad: { n: [5, 6], v: [4, 5], prov: [0, 0], steg: [4, 7] }, expert: { n: [6, 6, 7], v: [4, 6], prov: [1, 2], steg: [4, 9] } };
const niva = (l, K) => l && l.prov >= K.prov[0] && l.prov <= K.prov[1] && l.steg.length >= K.steg[0] && l.steg.length <= K.steg[1];
function samla(R, sant, dom, grund, max) {
  const v = []; const nyckel = new Set(); let ant = 1e9;
  for (let i = 0; i < 60 && v.length < max; i++) {
    const c = sant(); if (!c) continue; const k = c.typ + [...c.x].sort() + (c.k ?? ''); if (nyckel.has(k)) continue;
    if (v.filter((y) => y.typ === c.typ).length >= 2) continue;
    const w = M.varldar(dom, [...v, c], grund, 800).length; if (w >= ant) continue;
    nyckel.add(k); v.push(c); ant = w; if (w === 1) return v;
  }
  return null;
}
function ordna(sc, niv) {
  const K = KRAV[niv], n = R.av(K.n), pos = R.blanda([...Array(n).keys()]), dom = alla(n), grund = inteLika(n);
  let v = samla(R, () => O.sant(R, sc, pos, n), dom, grund, 9); if (!v) return null;
  v = minska(dom, v, grund); if (v.length < K.v[0] || v.length > K.v[1]) return null;
  if (v.filter((c) => c.typ === 'plats').length > (niv === 'grund' ? 1 : niv === 'avancerad' ? 1 : 0)) return null;
  v = R.blanda(v); v.forEach((c, i) => (c.nr = i + 1));
  const l = M.los(dom, v, grund); if (!niva(l, K)) return null;
  if (niv === 'avancerad' && !l.steg.some((s) => s.efter.every((d, i) => !(d.length === 1 && s.fore[i].length > 1)))) return null;
  const N = O.namnval(R, sc, n), omv = v.map(() => R.r() < 0.4), t = v.map((c, i) => O.text(sc, N.full, c, n, omv[i])); if (t.some((x) => !x)) return null;
  const pl = (k) => O.plts(sc, k, n);
  return { scen: sc.id, intro: sc.intro.replace('{N}', O.Ord[n]), fraga: sc.fraga, hjalp: sc.kl === 'rank' ? `${sc.obj ? `${sc.ett ? 'Det' : 'Den'} ${sc.enhet} som` : 'Den som'} ${sc.be} ${sc.mest} ligger överst.` : sc.kl === 'hojd' ? (sc.id === 'hyllplan' ? 'Lägg varje vara på rätt hylla.' : 'Lägg varje namn på rätt våning.') : sc.kl === 'tid' ? 'Plats 1 är först.' : 'Plats 1 är längst till vänster.', villkor: t, tydning: O.tydning(sc, v.map((c) => c.typ)), data: { form: sc.kl === 'hojd' || sc.kl === 'rank' ? 'lod' : 'rad', saker: N.kort, full: N.full.map(stor), andar: O.andar(sc) }, bricka: R.blanda([...Array(n).keys()]), ratt: pos, steg: pack(l, (s) => O.stegtext(s, N.full, pl), (x, v) => `Här räcker inte villkoren ett i taget. Pröva ${N.full[x]} på ${pl(v)}.`), typer: v.map((c) => c.typ), formell: v.map((c) => ({ typ: c.typ, x: c.x, k: c.k })), matt: { n, villkor: v.length, prov: l.prov }, _form: O.form(v, n), _typ: n + v.map((c) => c.typ).sort().join() };
}

/* ---------------------------------------------- Flera ordningar är möjliga */
function mojligt(sc, niv) {
  const n = niv === 'grund' ? 4 : niv === 'avancerad' ? 5 : R.av([5, 6]), dom = alla(n), grund = inteLika(n), pos = R.blanda([...Array(n).keys()]);
  const mal = niv === 'grund' ? [2, 6] : niv === 'avancerad' ? [3, 12] : [4, 30], antal = niv === 'grund' ? R.av([2, 3]) : R.av([3, 4]);
  let v = []; for (let i = 0; i < 40 && v.length < antal; i++) { const c = O.sant(R, sc, pos, n); if (!c || v.some((y) => y.typ === c.typ && ('' + [...y.x].sort() === '' + [...c.x].sort() || v.filter((z) => z.typ === c.typ).length > 1))) continue; const f = M.varldar(dom, v, grund).length, w = M.varldar(dom, [...v, c], grund).length; if (w < f && w >= mal[0]) v.push(c); }
  if (v.length < antal || v.filter((c) => c.typ === 'plats').length > 1) return null;
  v.forEach((c, i) => (c.nr = i + 1));
  const ant = null; let V = [...v], bas = M.varldar(dom, v, grund);
  if (ant) { const k = R.av(bas)[ant.x]; if (sc.kl === 'rank' && k !== 0 && k !== n - 1) return null; const c = O.lag('plats', [ant.x], n, k); c.nr = v.length + 1; if (bas.every((w) => w[ant.x] === k)) return null; V.push(c); bas = M.varldar(dom, V, grund); if (bas.length < 2) return null; }
  if (bas.length > mal[1]) return null;
  for (const c of V) if (M.varldar(dom, V.filter((y) => y !== c), grund).length === bas.length) return null; // varje villkor gör skillnad
  const fr = R.av(['maste', 'kaninte']), p = [];
  for (let i = 0; i < 400; i++) { const typ = R.av(sc.kl === 'rank' ? ['fore', 'fore', 'plats', 'ejplats', 'enmellan'] : ['fore', 'fore', 'plats', 'plats', 'ejplats', 'direkt', 'enmellan', sc.kl === 'hojd' ? 'direkt' : 'granne']); const b = R.blanda([...Array(n).keys()]); const x = ['plats', 'ejplats'].includes(typ) ? [b[0]] : b.slice(0, 2); if (typ === 'enmellan' || typ === 'granne') x.sort((a, b) => a - b); const c = O.lag(typ, x, n, ['plats', 'ejplats'].includes(typ) ? (sc.kl === 'rank' ? R.av([0, n - 1]) : R.n(n)) : undefined); const key = typ + x + (c.k ?? ''); if (p.some((y) => y.key === key) || V.some((y) => y.typ === typ && '' + [...y.x].sort() === '' + [...x].sort() && y.k === c.k)) continue; const h = bas.filter((w) => c.ok(...x.map((j) => w[j]))).length; p.push({ key, c, st: h === bas.length ? 'alltid' : h ? 'ibland' : 'aldrig' }); }
  const direktUr = (c) => V.some((y) => { const w = M.varldar(dom, [y], grund), t = w.filter((z) => c.ok(...c.x.map((j) => z[j]))).length; return t === w.length || t === 0; }); // följer redan av ett enda villkor
  const ut = p.filter((y) => y.st === (fr === 'maste' ? 'alltid' : 'aldrig') && !direktUr(y.c)); if (!ut.length) return null;
  const r = R.av(ut), antalAlt = niv === 'grund' ? 4 : 5;
  const andra = R.blanda(p.filter((y) => (y.st === 'ibland' || (fr === 'kaninte' && y.st === 'alltid' && R.r() < 0.3)) && y !== r)); const fel = [];
  for (const y of andra) { if (fel.length === antalAlt - 1) break; if ([r, ...fel].filter((z) => z.c.typ === y.c.typ).length >= 2) continue; fel.push(y); }
  if (fel.length < antalAlt - 1) return null;
  // Beviset: motsatsen till rätt svar ska falla.
  const bevis = fr === 'kaninte' ? { ...r.c, nr: 0 } : { scope: r.c.x, nr: 0, ok: (...a) => !r.c.ok(...a) };
  let anv = [...V]; for (const c of V) { const u = anv.filter((y) => y !== c); if (!M.varldar(dom, [...u, bevis], grund, 1).length) anv = u; }
  const N = O.namnval(R, sc, n), pl = (k) => O.plts(sc, k, n), txt = (c) => O.text(sc, N.full, c, n, false);
  const T = [...v.map((c) => O.text(sc, N.full, c, n, R.r() < 0.4)), ...(ant ? [txt(V[V.length - 1])] : [])], alt = R.blanda([r, ...fel]), at = alt.map((y) => txt(y.c)); if ([...T, ...at].some((x) => !x)) return null;
  const vis = (w) => { const u = []; w.forEach((k, i) => (u[k] = i)); return u; };
  const ordn = (w) => lista(vis(w).map((i) => N.kort[i]));
  const d0 = M.klon(dom); M.tyst(d0, V, grund);
  const steg = []; const fast = d0.map((d, i) => (d.size === 1 ? i : -1)).filter((i) => i >= 0);
  steg.push({ nr: V.map((c) => c.nr), text: fast.length ? `Säkert är att ${lista(fast.map((i) => `${N.full[i]} hamnar på ${pl([...d0[i]][0])}`))}. Resten kan ordnas på ${bas.length} sätt.` : `Ingen plats är helt säker. Villkoren tillåter ${bas.length} ordningar.`, dom: d0.map((d) => [...d]) });
  steg.push({ nr: anv.map((c) => c.nr), text: `${fr === 'maste' ? 'Pröva motsatsen till' : 'Pröva'} ”${txt(r.c)}” Då går villkor ${lista(anv.map((c) => c.nr))} inte att uppfylla${anv.length > 1 ? ' samtidigt' : ''}. ${fr === 'maste' ? 'Alltså måste det stämma.' : 'Alltså kan det inte stämma.'}`, dom: d0.map((d) => [...d]) });
  const ex = R.av(bas); steg.push({ nr: [], text: `Så här kan det se ut: ${ordn(ex)}. Alla villkor följs.`, dom: ex.map((k) => [k]) });
  const felx = alt.map((y) => { if (y === r) return null; const w = bas.find((z) => y.c.ok(...y.c.x.map((j) => z[j])) === (fr === 'kaninte')); return { monster: fr === 'maste' ? 'Möjligt men inte säkert' : y.st === 'alltid' ? 'Måste stämma' : 'Fullt möjligt', text: y.st === 'alltid' && fr !== 'maste' ? `Påståendet stämmer i alla ordningar som följer villkoren, till exempel ${ordn(w)}.` : fr === 'maste' ? `Påståendet behöver inte stämma. Det är fel i ordningen ${ordn(w)}, som följer alla villkor.` : `Påståendet kan stämma. Det är rätt i ordningen ${ordn(w)}, som följer alla villkor.`, varld: w }; });
  const _t = [n, ...V.map((c) => c.typ).sort(), fr].join();
  return { scen: sc.id, intro: `${sc.intro.replace('{N}', O.Ord[n])} Alla ${O.Ord[n].toLowerCase()}: ${lista([...N.full].sort((a, b) => a.localeCompare(b, 'sv')))}.`, antagande: ant ? T[T.length - 1] : undefined, fraga: ant ? (fr === 'maste' ? 'Vilket påstående måste då stämma?' : 'Vilket påstående kan då inte stämma?') : fr === 'maste' ? 'Vilket påstående måste stämma?' : 'Vilket påstående kan inte stämma?', hjalp: fr === 'maste' ? 'Det ska stämma i alla ordningar som följer villkoren.' : 'Det ska vara fel i alla ordningar som följer villkoren.', villkor: T, tydning: O.tydning(sc, [...V, ...alt.map((y) => y.c)].map((c) => c.typ)), data: { form: sc.kl === 'hojd' || sc.kl === 'rank' ? 'lod' : 'rad', saker: N.kort, full: N.full.map(stor), andar: O.andar(sc) }, alternativ: at, ratt: alt.indexOf(r), fel: felx, steg, typer: V.map((c) => c.typ), formell: V.map((c) => ({ typ: c.typ, x: c.x, k: c.k })), formellAlt: alt.map((y) => ({ typ: y.c.typ, x: y.c.x, k: y.c.k })), matt: { n, villkor: V.length, varldar: bas.length, form: fr }, _form: O.form(V, n) + fr + O.form([...V, r.c], n), _typ: _t };
}

/* ------------------------------------------------------------ Lägg in i dagen */
function schema(sc, niv) {
  const antal = niv === 'grund' ? 3 : niv === 'avancerad' ? 4 : R.av([4, 5]), slut = 18, L = [8, 9]; // lunch 12 till 13
  const bokat = [{ namn: 'lunchen', fran: 8, langd: 2 }]; const upptagen = Array(slut).fill(false); [8, 9].forEach((h) => (upptagen[h] = true));
  for (const b of R.blanda(sc.bokat).slice(0, niv === 'grund' ? 2 : R.av([1, 2]))) { const l = R.av([1, 2, 2, 3]), f = R.av([0, 2, 3, 4, 10, 11, 12, 13, 14, 15, 16]); if (f + l > slut || (f < 8 && f + l > 8) || Array.from({ length: l }, (_, i) => upptagen[f + i]).some(Boolean)) return null; for (let i = 0; i < l; i++) upptagen[f + i] = true; bokat.push({ namn: b, fran: f, langd: l }); }
  const T = R.blanda(sc.t).slice(0, antal), len = T.map(() => R.av([1, 2, 2, 3, 3, 4, 5])), pos = [], tagen = [...upptagen];
  for (const i of R.blanda([...Array(antal).keys()]).sort((a, b) => len[b] - len[a])) { const m = []; for (let h = 0; h + len[i] <= slut; h++) if (!Array.from({ length: len[i] }, (_, j) => tagen[h + j]).some(Boolean)) m.push(h); if (!m.length) return null; pos[i] = R.av(m); for (let j = 0; j < len[i]; j++) tagen[pos[i] + j] = true; }
  const dom = len.map((l) => { const s = new Set(); for (let h = 0; h + l <= slut; h++) if (!Array.from({ length: l }, (_, j) => upptagen[h + j]).some(Boolean)) s.add(h); return s; });
  const grund = []; for (let i = 0; i < antal; i++) for (let j = i + 1; j < antal; j++) grund.push({ scope: [i, j], ok: (a, b) => a + len[i] <= b || b + len[j] <= a });
  const sant = () => {
    const typ = R.av(['senast', 'tidigast', 'fore', 'fore', 'direkt', 'gap', 'slutar_vid', 'borjar_vid', 'fm', 'em', 'inte_efter', 'forst', 'sist']), [i, j] = R.blanda([...Array(antal).keys()]); const s = pos[i], e = s + len[i]; let c;
    if (typ === 'senast') { const k = e + R.av([0, 1, 1, 2]); c = { x: [i], k, ok: (a) => a + len[i] <= k, t: `${stor(T[i])} ska sluta senast ${kl(k)}.` }; if (k > 17 || k === 8) return null; }
    if (typ === 'tidigast') { const k = s - R.av([0, 1, 1, 2]); c = { x: [i], k, ok: (a) => a >= k, t: `${stor(T[i])} kan börja tidigast ${kl(k)}.` }; if (k < 1 || k === 10 || k === 9) return null; }
    if (typ === 'fore') c = { x: [i, j], ok: (a, b) => a + len[i] <= b, t: `${stor(T[i])} ska ligga före ${T[j]}.` };
    if (typ === 'direkt') c = { x: [i, j], ok: (a, b) => a + len[i] === b, t: `${stor(T[j])} ska börja direkt när ${T[i]} slutar.` };
    if (typ === 'gap') { const k = R.av([2, 2, 3, 4]); c = { x: [i, j], k, ok: (a, b) => (a < b ? b - a - len[i] : a - b - len[j]) >= k, t: `Det ska gå minst ${k === 2 ? 'en timme' : k === 3 ? 'en och en halv timme' : 'två timmar'} mellan ${T[i]} och ${T[j]}.` }; }
    if (typ === 'slutar_vid') { const b = R.av(bokat); c = { x: [i], k: b.fran, ok: (a) => a + len[i] === b.fran, t: `${stor(T[i])} ska sluta precis när ${b.namn} börjar.` }; }
    if (typ === 'borjar_vid') { const b = R.av(bokat), k = b.fran + b.langd; c = { x: [i], k, ok: (a) => a === k, t: `${stor(T[i])} ska börja precis när ${b.namn} slutar.` }; }
    if (typ === 'inte_efter') { const b = R.av(bokat), k = b.fran + b.langd; c = { x: [i], k, ok: (a) => a !== k, t: `${stor(T[i])} får inte börja precis när ${b.namn} slutar.` }; }
    if (typ === 'fm') c = { x: [i], ok: (a) => a + len[i] <= 8, t: `${stor(T[i])} ska ligga på förmiddagen.` };
    if (typ === 'em') c = { x: [i], ok: (a) => a >= 10, t: `${stor(T[i])} ska ligga på eftermiddagen.` };
    if (typ === 'forst') c = { x: [i], ok: (a) => a === 0, t: `${stor(T[i])} ska börja klockan 8.00.` };
    if (typ === 'sist') c = { x: [i], ok: (a) => a + len[i] === slut, t: `${stor(T[i])} ska sluta klockan 17.00.` };
    if (!c || !c.ok(...c.x.map((y) => pos[y]))) return null; return { ...c, typ, scope: c.x };
  };
  let v = samla(R, sant, dom, grund, 8); if (!v) return null; v = minska(dom, v, grund);
  const K = { grund: { v: [2, 4], prov: [0, 0], steg: [2, 5] }, avancerad: { v: [3, 5], prov: [0, 1], steg: [3, 7] }, expert: { v: [4, 6], prov: [1, 3], steg: [4, 9] } }[niv];
  if (v.length < K.v[0] || v.length > K.v[1]) return null;
  if (v.filter((c) => ['slutar_vid', 'borjar_vid', 'forst', 'sist'].includes(c.typ)).length > (niv === 'expert' ? 0 : 1)) return null;
  v = R.blanda(v); v.forEach((c, i) => (c.nr = i + 1)); const l = M.los(dom, v, grund); if (!niva(l, K)) return null;
  const pl = (i, h) => `${kl(h)}`; const tid = (i, h) => `${T[i]} ${kl(h)} till ${kl(h + len[i])}`, ligger = (l, f) => lista(l.map((i, j) => `${T[i]}${j ? '' : ' ligger'} ${kl(f(i))} till ${kl(f(i) + len[i])}`));
  const intervall = (i, d) => { const s = [...d].sort((a, b) => a - b); if (s.length <= 3) return lista(s.map(kl), 'eller'); return `tidigast ${kl(s[0])} och senast ${kl(s[s.length - 1])}`; };
  const text = (s) => {
    const ny = s.efter.map((d, i) => (d.length === 1 && s.fore[i].length > 1 ? i : -1)).filter((i) => i >= 0), kr = s.efter.map((d, i) => (d.length > 1 && d.length < s.fore[i].length ? i : -1)).filter((i) => i >= 0);
    if (s.typ === 'prov') return `${s.ke.brist ? `Det går inte ihop med villkor ${s.ke.brist}.` : 'Då ryms inte allt.'} Alltså kan ${T[s.x]} inte börja ${kl(s.v)}.${ny.length ? ` Då ligger ${lista(ny.map((i) => tid(i, s.efter[i][0])))}.` : ''}`;
    if (ny.length) { const d = ny.filter((i) => s.satta.includes(i)), r = ny.filter((i) => !s.satta.includes(i)); return [d.length ? `${stor(ligger(d, (i) => s.efter[i][0]))}.` : '', r.length ? `Då finns bara en tid kvar: ${lista(r.map((i) => tid(i, s.efter[i][0])))}.` : ''].filter(Boolean).join(' '); }
    const an = kr.filter((i) => intervall(i, s.efter[i]) !== intervall(i, s.fore[i])).slice(0, 2); return an.length ? an.map((i) => `${stor(T[i])} kan börja ${intervall(i, s.efter[i])}.`).join(' ') : `${stor(lista(kr.slice(0, 2).map((i) => T[i])))} har färre starttider kvar.`;
  };
  const steg = [{ nr: [], text: `${stor(T[len.indexOf(Math.max(...len))])} tar ${langd(Math.max(...len))} och kan ${dom[len.indexOf(Math.max(...len))].size > 3 ? '' : 'bara '}börja ${intervall(0, dom[len.indexOf(Math.max(...len))])}.`, dom: dom.map((d) => [...d]) }, ...pack(l, text, (x, v) => `Här räcker inte villkoren ett i taget. Pröva att låta ${T[x]} börja ${kl(v)}.`)];
  return { scen: sc.id, intro: `${sc.intro} Lägg in ${lista(T)}. Varje uppgift görs utan avbrott, och inget får krocka med något annat.`, fraga: 'När ska varje uppgift börja?', hjalp: 'Lägg alla uppgifter på rätt tid. Längden står på kortet.', villkor: v.map((c) => c.t), tydning: `Dagen är 8.00 till 17.00. ${v.some((c) => c.typ === 'fm' || c.typ === 'em') ? 'Förmiddag är före lunchen och eftermiddag efter. ' : ''}${v.some((c) => c.typ === 'fore') ? 'Före betyder någon gång före. ' : ''}${v.some((c) => c.typ === 'gap') ? 'Mellan säger inget om vilken ordning de två har.' : ''}`.trim(), data: { form: 'dag', saker: T.map(stor), langd: len, bokat: bokat.sort((a, b) => a.fran - b.fran).map((b) => ({ ...b, namn: stor(b.namn) })) }, bricka: R.blanda([...Array(antal).keys()]), ratt: pos, steg, typer: v.map((c) => c.typ), formell: v.map((c) => ({ typ: c.typ, x: c.x, k: c.k })), matt: { n: antal, villkor: v.length, prov: l.prov }, _form: wl(len.map(String), v.map((c) => ({ t: c.typ + (c.k ?? ''), x: c.x, sym: c.typ === 'gap' }))) , _typ: antal + v.map((c) => c.typ).sort().join() + bokat.length };
}

/* --------------------------------------------------------------- Placera ut */
function placera(sc, niv) {
  const kol = niv === 'grund' ? 2 + R.n(2) : niv === 'avancerad' ? 3 : R.av([3, 4]), n = kol * 2, pos = R.blanda([...Array(n).keys()]), rad = (p) => (p < kol ? 0 : 1), k_ = (p) => p % kol;
  const fasta = niv === 'grund' && kol === 3 ? 2 : niv === 'expert' && kol === 4 ? 2 : niv === 'avancerad' ? 1 : 0;
  const dom = alla(n), grund = inteLika(n); const f = R.blanda([...Array(n).keys()]).slice(0, fasta); f.forEach((i) => (dom[i] = new Set([pos[i]]))); if (!M.stada(dom, grund)) return null;
  const OK = { mitt: (a, b) => k_(a) === k_(b), ejmitt: (a, b) => k_(a) !== k_(b), bredvid: (a, b) => rad(a) === rad(b) && Math.abs(k_(a) - k_(b)) === 1, ejbredvid: (a, b) => !(rad(a) === rad(b) && Math.abs(k_(a) - k_(b)) === 1), samma: (a, b) => rad(a) === rad(b), olika: (a, b) => rad(a) !== rad(b) };
  const enkel = { sida: (k) => (a) => rad(a) === k, ande: (k) => (a) => k_(a) === (k ? kol - 1 : 0), ejande: (k) => (a) => k_(a) !== (k ? kol - 1 : 0), mitten: () => (a) => k_(a) > 0 && k_(a) < kol - 1 };
  const N = O.namnval(R, sc, n);
  const sant = () => {
    let typ = R.av(['mitt', 'mitt', 'bredvid', 'bredvid', 'samma', 'olika', 'ejbredvid', 'ejmitt', 'sida', 'sida', 'ande', 'ande', 'ejande', 'mitten']); const b = R.blanda([...Array(n).keys()]).filter((i) => !f.includes(i)).concat(f.length ? R.blanda(f) : []); if (kol === 2 && ['mitten', 'ejande', 'ejbredvid', 'ejmitt', 'olika'].includes(typ)) return null;
    let x, k, ok; if (OK[typ]) { x = [b[0], R.r() < 0.75 ? b[1] : b[R.n(b.length - 1) + 1]]; ok = OK[typ]; } else { x = [b[0]]; k = R.n(2); ok = enkel[typ](k); if (typ === 'mitten') k = undefined; }
    if (!ok(...x.map((i) => pos[i]))) return null; return { typ, x, k, scope: x, ok };
  };
  let v = samla(R, sant, dom, grund, 10); if (!v) return null; v = minska(dom, v, grund);
  const K = { grund: { v: [3, 4], prov: [0, 0], steg: [2, 5] }, avancerad: { v: [4, 6], prov: [0, 1], steg: [4, 8] }, expert: { v: [5, 7], prov: [1, 3], steg: [5, 10] } }[niv];
  if (v.length < K.v[0] || v.length > K.v[1] || v.filter((c) => c.x.length === 1).length > (niv === 'expert' ? 2 : 3)) return null;
  v = R.blanda(v); v.forEach((c, i) => (c.nr = i + 1)); const l = M.los(dom, v, grund); if (!niva(l, K)) return null;
  const V = sc.v, txt = (c) => { const [a, b] = c.x.map((i) => N.full[i]), A = stor(a); return { mitt: `${A} ${V} mittemot ${b}.`, ejmitt: `${A} ${V} inte mittemot ${b}.`, bredvid: `${A} ${V} bredvid ${b}.`, ejbredvid: `${A} ${V} inte bredvid ${b}.`, samma: `${A} och ${b} ${V} på samma sida.`, olika: `${A} och ${b} ${V} på var sin sida.`, sida: `${A} ${V} ${sc.sida[c.k]}.`, ande: `${A} ${V} ${sc.ande[c.k]}.`, ejande: `${A} ${V} inte ${sc.ande[c.k]}.`, mitten: `${A} ${V} inte i någon av ändarna.` }[c.typ]; };
  const pl = (p) => `plats ${p + 1}`, tp = v.map((c) => c.typ), h = (...t) => t.some((x) => tp.includes(x));
  const ty = [h('mitt', 'ejmitt') ? `Mittemot betyder rakt över ${sc.over}.` : '', h('bredvid', 'ejbredvid') ? 'Bredvid betyder intill, på samma sida.' : '', h('mitten') ? 'Ändarna är första och sista platsen på varje sida.' : '', h('ande', 'ejande') ? `En plats på varje sida är ${sc.ande[0]}, och en på varje sida ${sc.ande[1]}.` : ''].filter(Boolean).join(' ');
  return { scen: sc.id, intro: `${sc.intro} ${f.length ? `${stor(lista(f.map((i) => N.full[i])))} har redan ${f.length > 1 ? 'sina platser' : 'sin plats'}.` : ''}`.trim(), fraga: `${sc.obj ? 'Vad' : 'Vem'} ${sc.v} på varje plats?`, hjalp: `Flytta ${sc.obj ? 'sakerna' : 'namnen'} till ${f.length ? 'de tomma platserna' : 'rätt plats'} i skissen.`, villkor: v.map(txt), tydning: ty, data: { form: 'plan', kol, saker: N.kort, full: N.full.map(stor), sida: sc.sida.map(stor), ande: sc.ande.map(stor), fasta: f }, bricka: R.blanda([...Array(n).keys()].filter((i) => !f.includes(i))), ratt: pos, steg: pack(l, (s) => O.stegtext(s, N.full, pl), (x, v) => `Här räcker inte villkoren ett i taget. Pröva ${N.full[x]} på ${pl(v)}.`), typer: tp, formell: v.map((c) => ({ typ: c.typ, x: c.x, k: c.k })), matt: { n, villkor: v.length, prov: l.prov }, _form: kol + wl(Array.from({ length: n }, (_, i) => (f.includes(i) ? 'fast' : 'fri')), v.map((c) => ({ t: c.typ, x: c.x, sym: c.x.length > 1 }))), _typ: n + v.map((c) => c.typ).sort().join() };
}

/* ------------------------------------------------------------- Para ihop */
function para(sc, niv) {
  const n = niv === 'grund' ? 3 : 4, ia = R.blanda([0, 1, 2, 3]).slice(0, n), A = { ...sc.A, o: ia.map((i) => sc.A.o[i]), k: ia.map((i) => sc.A.k[i]) }, B = { ...sc.B, o: sc.B.o.slice(0, n), k: sc.B.k.slice(0, n) };
  const P = O.namnval(R, {}, n).full, pos = [...R.blanda([...Array(n).keys()]), ...R.blanda([...Array(n).keys()])], dom = Array.from({ length: 2 * n }, () => new Set([...Array(n).keys()]));
  const i1 = [...Array(n).keys()], i2 = i1.map((i) => i + n), grund = [{ alla: i1, fullt: i1 }, { alla: i2, fullt: i1 }], G = (x) => (x < n ? A : B), O_ = (x) => G(x).o[x % n];
  const den = (x) => `den som ${G(x).v} ${O_(x)}`;
  const sant = () => {
    const typ = R.av(['ar', 'inte', 'inte', 'kopp', 'kopp', 'ejkopp', 'varken', 'antingen', ...(B.fore ? ['fore', 'dfore', 'fore', 'dfore'] : ['kopp', 'varken'])]), x = R.n(2 * n), y = x < n ? n + R.n(n) : R.n(n), [p, q] = R.blanda(i1); let c;
    if (typ === 'ar') c = { x: [x], p: [p], ok: (a) => a === p, t: `${P[p]} ${G(x).v} ${O_(x)}.` };
    if (typ === 'inte') c = { x: [x], p: [p], ok: (a) => a !== p, t: `${P[p]} ${G(x).v} inte ${O_(x)}.` };
    if (typ === 'varken') { if (n < 4) return null; c = { x: [x], p: [p, q].sort(), ok: (a) => a !== p && a !== q, t: `Varken ${P[p]} eller ${P[q]} ${G(x).v} ${O_(x)}.` }; }
    if (typ === 'kopp') c = { x: [x, y], ok: (a, b) => a === b, t: `${stor(den(x))} ${G(y).v} ${O_(y)}.` };
    if (typ === 'ejkopp') c = { x: [x, y], ok: (a, b) => a !== b, t: `${stor(den(x))} ${G(y).v} inte ${O_(y)}.` };
    if (typ === 'antingen') { const z = (x < n ? 0 : n) + R.n(n); if (z === x || n < 4) return null; c = { x: [x, z], p: [p], ok: (a, b) => a === p || b === p, t: `${P[p]} ${G(x).v} ${O.ihop(O_(Math.min(x, z)), O_(Math.max(x, z)))}.` }; }
    if (typ === 'fore' || typ === 'dfore') {
      const m = R.n(3), ax = R.n(n), ay = R.n(n), dir = typ === 'dfore', cmp = (u, w) => (dir ? w === u + 1 : u < w); // m 0 person-person, 1 värde-person, 2 person-värde
      const nX = m === 1 ? den(ax) : P[p], nY = m === 2 ? den(ay) : P[q], sc_ = [...(m ? [m === 1 ? ax : ay] : []), ...i2];
      c = { x: sc_, p: m === 0 ? [p, q] : m === 1 ? [q] : [p], m, ok: (...a) => { const b = m ? a.slice(1) : a, u = m === 1 ? a[0] : p, w = m === 2 ? a[0] : q; return u !== w && cmp(b.indexOf(u), b.indexOf(w)); }, t: `${stor((dir ? B.dfore : B.fore)(nX, nY))}.` };
    }
    if (!c || !c.ok(...c.x.map((i) => pos[i]))) return null; return { ...c, typ, scope: c.x, k: JSON.stringify([c.p, c.m]) };
  };
  let v = samla(R, sant, dom, grund, 9); if (!v) return null; v = minska(dom, v, grund);
  const K = { grund: { v: [3, 4], prov: [0, 0], steg: [2, 6] }, avancerad: { v: [4, 6], prov: [0, 0], steg: [4, 8] }, expert: { v: [5, 7], prov: [1, 3], steg: [4, 10] } }[niv];
  if (v.length < K.v[0] || v.length > K.v[1] || v.filter((c) => c.typ === 'ar').length > (niv === 'expert' ? 0 : 1)) return null;
  v = R.blanda(v); v.forEach((c, i) => (c.nr = i + 1)); const l = M.los(dom, v, grund); if (!niva(l, K)) return null;
  const sats = (x, p) => `${P[p]} ${G(x).v} ${O_(x)}`;
  const text = (s) => {
    const ny = s.efter.map((d, i) => (d.length === 1 && s.fore[i].length > 1 ? i : -1)).filter((i) => i >= 0), kr = s.efter.map((d, i) => (d.length > 1 && d.length < s.fore[i].length ? i : -1)).filter((i) => i >= 0);
    const vem = (i) => `${stor(den(i))} är ${lista(s.efter[i].map((p) => P[p]), 'eller')}.`;
    if (s.typ === 'prov') return `${s.ke.brist ? `Det går inte ihop med villkor ${s.ke.brist}.` : 'Då räcker personerna inte till.'} Försöket stämmer alltså inte.${ny.length ? ` Då vet vi att ${lista(ny.map((i) => sats(i, s.efter[i][0])))}.` : ` ${vem(s.x)}`}`;
    if (ny.length) { const d = ny.filter((i) => s.satta.includes(i)), r = ny.filter((i) => !s.satta.includes(i)); return [d.length ? `Alltså: ${lista(d.map((i) => sats(i, s.efter[i][0])))}.` : '', r.length ? `Kvar blir att ${lista(r.map((i) => sats(i, s.efter[i][0])))}.` : ''].filter(Boolean).join(' '); }
    return kr.sort((a, b) => s.efter[a].length - s.efter[b].length).slice(0, 2).map(vem).join(' ');
  };
  const ordnad = !!B.fore, noder = [...i1.map(() => 'P'), ...i1.map(() => 'A'), ...i1.map((i) => 'B' + (ordnad ? '' : ''))];
  const kant = v.map((c) => ({ t: c.typ + (c.m ?? ''), x: [...(c.p || []), ...(c.typ.includes('fore') ? (c.m ? [n + c.x[0]] : []) : c.x.map((i) => i + n))], sym: ['kopp', 'ejkopp'].includes(c.typ) }));
  const fraga = `Vem ${A.v} och ${B.v} vad?`;
  return { scen: sc.id, intro: sc.intro.replace('{N}', O.Ord[n]), fraga: `${stor(sc.fA)} och ${B.f} hör till varje person?`, hjalp: 'Lägg ett kort av varje slag hos varje person.', villkor: v.map((c) => c.t), tydning: v.some((c) => c.typ === 'fore') ? 'Tidigare betyder någon gång tidigare, inte alltid närmast före.'.replace('Tidigare betyder någon gång tidigare', sc.B === undefined ? '' : B.namn === 'Våning' ? 'Längre ner betyder någonstans under' : 'Tidigare betyder någon gång tidigare').replace('närmast före', B.namn === 'Våning' ? 'direkt under' : 'närmast före') : '', data: { form: 'para', personer: P, A: { namn: A.namn, k: A.k }, B: { namn: B.namn, k: B.k } }, bricka: [...R.blanda(i1), ...(ordnad ? i2 : R.blanda(i2))], ratt: pos, steg: pack(l, text, (x, v) => `Här räcker inte villkoren ett i taget. Pröva att ${sats(x, v)}.`), typer: v.map((c) => c.typ), formell: v.map((c) => ({ typ: c.typ, x: c.x, p: c.p, m: c.m })), matt: { n, villkor: v.length, prov: l.prov }, _form: n + (ordnad ? 'o' : '') + wl(noder, kant), _typ: n + v.map((c) => c.typ).sort().join() };
}

/* --------------------------------------------------------- Sortera efter regler */
const tkr = (x) => (x >= 1000 ? String(x).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') : String(x));
function sortera(sc, niv) {
  const nr = { grund: 2, avancerad: 3, expert: 4 }[niv], nf = { grund: 4, avancerad: 5, expert: 6 }[niv];
  const falt = R.blanda(sc.f).slice(0, niv === 'grund' ? 3 : 4); if (!falt.some((f) => f.typ === 'tal')) return null;
  const gr = R.av(falt.find((f) => f.typ === 'tal').granser), gr2 = niv === 'expert' && R.r() < 0.5 ? R.av(falt.find((f) => f.typ === 'tal').granser) : gr;
  const atom = (fi, ja, g) => { const f = falt[fi]; return f.typ === 'tal' ? { fi, ja, g, t: (ja ? f.over : f.hogst).replace('{x}', tkr(g)), ok: (c) => c[fi] > g === ja } : { fi, ja, t: ja ? f.ja : f.nej, ok: (c) => !!c[fi] === ja }; };
  const reg = [], anv = new Set();
  for (let i = 0; i < nr; i++) { const dubbel = niv === 'grund' ? i === 0 && R.r() < 0.6 : R.r() < 0.65, fs = R.blanda(falt.map((_, j) => j)).slice(0, dubbel ? 2 : 1), at = fs.map((j) => atom(j, R.r() < 0.62, i ? gr2 : gr)).sort((a, b) => /^(har )?inte /.test(a.t) - /^(har )?inte /.test(b.t)); // ”inte” sist, så att det bara gäller sitt eget led
    const k = at.map((a) => a.fi + '' + a.ja + (a.g || '')).sort().join(); if (anv.has(k)) return null; anv.add(k); reg.push({ at, bin: R.n(3) }); }
  const def = R.n(3); for (let i = 1; i < nr; i++) if (reg[i].bin === reg[i - 1].bin) return null; if (reg[nr - 1].bin === def) return null; if (new Set([...reg.map((r) => r.bin), def]).size < 3) return null;
  if (new Set(reg.flatMap((r) => r.at.map((a) => a.fi))).size < falt.length) return null; // varje kolumn används
  const forsta = (c, rr = reg) => rr.findIndex((r) => r.at.every((a) => a.ok(c)));
  let fall = null;
  for (let t = 0; t < 80 && !fall; t++) { const F = []; const tal = falt.findIndex((f) => f.typ === 'tal'), vv = R.blanda(falt[tal].varden); for (let i = 0; i < nf; i++) F.push(falt.map((f, j) => (j === tal ? vv[i] : R.r() < 0.5 ? 1 : 0)));
    if (new Set(F.map((c) => c.filter((_, j) => j !== tal).join())).size < Math.min(4, nf - 1)) continue;
    const tr = F.map((c) => forsta(c)), ut = tr.map((i) => (i < 0 ? def : reg[i].bin)); if (new Set(tr).size < nr + 1 || new Set(ut).size < 3) continue;
    if ([0, 1, 2].some((b) => ut.filter((x) => x === b).length > Math.ceil(nf / 2))) continue;
    // ordningen spelar roll, och varje delvillkor behövs
    if (!F.some((c) => { const m = reg.filter((r) => r.at.every((a) => a.ok(c))); return m.length > 1 && m[0].bin !== m[1].bin; })) continue;
    const lös = (rr) => F.map((c) => { const i = forsta(c, rr); return i < 0 ? def : rr[i].bin; }).join();
    if (reg.some((r, i) => r.at.length > 1 && r.at.some((_, j) => lös(reg.map((q, h) => (h === i ? { ...q, at: q.at.filter((_, g) => g !== j) } : q))) === ut.join()))) continue;
    if (reg.some((_, i) => lös(reg.filter((_, h) => h !== i)) === ut.join())) continue;
    fall = { F, tr, ut };
  }
  if (!fall) return null;
  const bn = (b) => sc.bins[b], mening = (r) => (sc.omv ? `${sc.plural} som ${r.at.map((a) => a.t).join(' och ')} ${sc.verb} ${bn(r.bin)}.` : `${sc.plural} som ${r.at.map((a) => a.t).join(' och ')} ${sc.verb} ${bn(r.bin)}.`);
  const T = [...reg.map(mening), `Alla andra ${sc.plural.toLowerCase()} ${sc.verb} ${bn(def)}.`];
  const vis = (f, x) => (f.typ === 'tal' ? `${tkr(x)}${f.enhet ? ' ' + f.enhet : ''}` : f.vis[x ? 0 : 1]);
  const bok = 'ABCDEF', ett = sc.sak;
  const steg = fall.F.map((c, i) => { const t = fall.tr[i], miss = reg.slice(0, t < 0 ? nr : t).map((r, j) => { const a = r.at.find((a) => !a.ok(c)); return `Regel ${j + 1} stämmer inte, för på kortet står ”${falt[a.fi].kol}: ${vis(falt[a.fi], c[a.fi])}”.`; }); return { nr: [t < 0 ? nr + 1 : t + 1], text: `${ett} ${bok[i]}. ${miss.length ? miss.join(' ') + ' ' : ''}${t < 0 ? `Då gäller den sista regeln, regel ${nr + 1}.` : `Regel ${t + 1} stämmer.`} Svar: ${sc.fack[fall.ut[i]]}.`, fall: i }; });
  return { scen: sc.id, intro: `${sc.intro} Läs reglerna uppifrån. Den första som stämmer gäller.`, fraga: sc.fraga, hjalp: 'Välj ett svar på varje kort.', villkor: T, tydning: (() => { const s = T.join(' '); return [/mer än|högre än/.test(s) ? 'Mer än betyder över gränsen.'.replace('Mer', /högre än/.test(s) ? 'Högre' : 'Mer') : '', /högst/.test(s) ? 'Högst betyder upp till och med gränsen.' : '', /inom \d/.test(s) ? 'Inom 14 dagar betyder dag 14 eller tidigare.'.replace(/14/g, s.match(/inom (\d+)/)?.[1]) : ''].filter(Boolean).join(' '); })(), data: { form: 'fack', sak: ett, kol: falt.map((f) => f.kol), fall: fall.F.map((c) => c.map((x, j) => vis(falt[j], x))), fack: sc.fack }, ratt: fall.ut, steg, typer: reg.map((r) => (r.at.length > 1 ? 'och' : 'enkel')).concat('annars'), formell: { regler: reg.map((r) => ({ at: r.at.map((a) => ({ fi: a.fi, ja: a.ja, g: a.g })), bin: r.bin })), def, fall: fall.F }, matt: { n: nf, villkor: nr + 1 }, _form: JSON.stringify([falt.map((f) => (f.typ === 'tal' ? 't' : 'j')), reg.map((r) => [r.at.map((a) => [falt[a.fi].typ, a.ja]), r.bin]), def]), _typ: reg.map((r) => r.at.map((a) => falt[a.fi].kol + a.ja).sort().join('&')).join() };
}

/* ------------------------------------------------------------ Gemensam tid */
function tid(sc, niv) {
  const np = { grund: 3, avancerad: 4, expert: 5 }[niv], len = R.av(niv === 'grund' ? [1, 2] : [2, 2, 3]), slut = 18, P = O.namnval(R, {}, np).full, facit = R.n(slut - len + 1), kal = [];
  for (let i = 0; i < np; i++) { const b = Array(slut).fill(0), taket = niv === 'grund' ? 8 : R.av([3, 4, 5, 6]); let ant = 0; for (let k = 0; k < 9 && ant < taket; k++) { const l = R.av([1, 2, 2, 3, 4]), f = R.n(slut - l + 1); if (f < facit + len && f + l > facit && !(i >= np - 2 && niv === 'expert')) continue; for (let j = 0; j < l; j++) b[f + j] = 1; ant = b.reduce((x, y) => x + y, 0); } kal.push(b); }
  const fri = (i, s, l = len) => s >= 0 && s + l <= slut && kal[i].slice(s, s + l).every((x) => !x);
  const V = []; const lagg = (typ, t, ok, d) => { if (ok(facit)) V.push({ typ, t, ok, d }); };
  const kand = R.blanda(niv === 'grund' ? ['tidigast', 'senast', 'hel', 'lunch'] : niv === 'avancerad' ? ['tidigast', 'senast', 'hel', 'fore', 'efter', 'lunch'] : ['tidigast', 'senast', 'hel', 'fore', 'efter', 'minst', 'om_em', 'minst', 'om_em']);
  const villkorad = new Set(); const M2 = sc.sak2;
  for (const k of kand) { if (V.length >= { grund: 2, avancerad: 2, expert: 3 }[niv]) break; const p = R.n(np);
    if (V.some((x) => x.typ === k)) continue;
    if (k === 'tidigast') { const h = R.av([2, 3, 4, 5]); lagg(k, `${sc.sak} kan börja tidigast ${kl(h)}.`, (s) => s >= h, h); }
    if (k === 'senast') { const h = R.av([12, 14, 15, 16]); lagg(k, `${sc.sak} ska sluta senast ${kl(h)}.`, (s) => s + len <= h, h); }
    if (k === 'hel') lagg(k, `${sc.sak} ska börja på hel timme.`, (s) => s % 2 === 0);
    if (k === 'lunch') lagg(k, `${sc.sak} får inte ligga under lunchen, 12.00 till 13.00.`, (s) => s + len <= 8 || s >= 10);
    if (k === 'fore') lagg(k, `${P[p]} måste vara ledig också halvtimmen närmast före ${M2}.`, (s) => fri(p, s - 1, 1), p);
    if (k === 'efter') lagg(k, `${P[p]} måste vara ledig också halvtimmen närmast efter ${M2}.`, (s) => fri(p, s + len, 1), p);
    if (k === 'minst' && !villkorad.size) { const [a, b] = [np - 2, np - 1]; villkorad.add(a).add(b); lagg(k, `Minst en av ${P[a]} och ${P[b]} måste vara med.`, (s) => fri(a, s) || fri(b, s), [a, b]); if (!V.some((x) => x.typ === k)) return null; }
    if (k === 'om_em' && !villkorad.size) { const a = np - 1; villkorad.add(a); lagg(k, `${P[a]} behöver vara med bara om ${M2} börjar 12.00 eller senare.`, (s) => s < 8 || fri(a, s), a); if (!V.some((x) => x.typ === k)) return null; }
  }
  if (V.length < { grund: 2, avancerad: 2, expert: 3 }[niv]) return null; if (niv === 'expert' && !villkorad.size) return null; if (V.some((v) => ['fore', 'efter'].includes(v.typ) && villkorad.has(v.d))) return null; // kravet får bara gälla någon som måste vara med
 
  const fasta = [...Array(np).keys()].filter((i) => !villkorad.has(i)); const start = [...Array(slut - len + 1).keys()];
  const kvar = (per, vs) => start.filter((s) => per.every((i) => fri(i, s)) && vs.every((v) => v.ok(s)));
  if (kvar(fasta, V).length !== 1) return null; for (const i of fasta) if (kvar(fasta.filter((x) => x !== i), V).length === 1) return null; for (const v of V) if (kvar(fasta, V.filter((x) => x !== v)).length === 1) return null;
  const efterKal = kvar(fasta, []); if (efterKal.length > (niv === 'grund' ? 8 : 10) || efterKal.length < 3) return null; if (kal.some((b) => b.reduce((x, y) => x + y, 0) < 3)) return null;
  const order = R.blanda(V.filter((v) => !['om_em', 'minst'].includes(v.typ))); const Vs = [...order, ...V.filter((v) => ['om_em', 'minst'].includes(v.typ))]; Vs.forEach((v, i) => (v.nr = i + 2));
  const T = [`${villkorad.size ? `${lista(fasta.map((i) => P[i]))} måste vara med hela tiden.` : 'Alla måste vara med hela tiden.'}`, ...Vs.map((v) => v.t)];
  const steg = [{ nr: [1], text: `${villkorad.size ? lista(fasta.map((i) => P[i])) : 'Alla'} är lediga i ${langd(len)} i sträck om ${M2} börjar ${lista(efterKal.map(kl), 'eller')}.`, starter: efterKal }]; let k = efterKal;
  for (const v of Vs) { const ny = k.filter(v.ok), bort = k.filter((s) => !v.ok(s)); steg.push({ nr: [v.nr], text: bort.length ? `${lista(bort.map(kl))} går bort. ${ny.length > 1 ? `Kvar: ${lista(ny.map(kl), 'eller')}.` : `Bara ${kl(ny[0])} är kvar.`}` : `Det stryker inget mer just här.`, starter: ny }); k = ny; }
  if (steg.some((s) => s.text.startsWith('Det stryker'))) return null;
  return { scen: sc.id, intro: `${sc.intro}. Det tar ${langd(len)}. Streckade fält är upptagna.`, fraga: `När kan ${M2} börja?`, hjalp: `Alla som behövs ska vara lediga i ${langd(len)} från starttiden.`, villkor: T, tydning: [V.some((v) => v.typ === 'minst') ? 'Minst en betyder en eller båda.' : '', V.some((v) => v.typ === 'fore' || v.typ === 'efter') ? 'Dagen är 8.00 till 17.00. Också den extra halvtimmen måste ligga inom dagen.' : ''].filter(Boolean).join(' '), data: { form: 'kal', personer: P, kal: kal.map((b) => b.join('')), langd: len, valfria: [...villkorad] }, ratt: facit, steg, typer: ['alla', ...Vs.map((v) => v.typ)], formell: Vs.map((v) => ({ typ: v.typ, d: v.d })), matt: { n: np, villkor: V.length + 1, starter: efterKal.length }, _form: kal.map((b) => b.join('')).join('/') , _typ: [len, facit, ...V.map((v) => v.typ).sort()].join() };
}

/* -------------------------------------------------- Stämmer slutsatsen? */
const SL = require('./src/slutsats.cjs')(R, S, O, wl);
const VI = require('./src/villkor.cjs')(R, S, O, wl);

/** Flervalen: pröva flera frön och ta det där ingen enkel gissningsregel sticker ut. */
function snedhet(l) { const ord = (s) => new Set(s.toLowerCase().replace(/[.,]/g, '').split(' ')), lik = (a, b) => { const A = ord(a), B = ord(b); return [...A].filter((x) => B.has(x)).length / Math.max(A.size, B.size); }; const S2 = {}; let g = 0;
  for (const q of l) { const A = q.alternativ, m = (k, f) => { const v = A.map(f), x = Math.max(...v), i = v.flatMap((y, j) => (y === x ? [j] : [])); S2[k] = (S2[k] || 0) + (i.includes(q.ratt) ? 1 / i.length : 0); }, an = (a, i) => A.reduce((s, b, j) => s + (i === j ? 0 : lik(a, b)), 0), vi = (a) => q.villkor.reduce((s, v) => s + lik(a, v), 0); g += 1 / A.length; m(1, (a) => a.length); m(2, (a) => -a.length); m(3, an); m(4, (a, i) => -an(a, i)); m(5, (a) => +/ inte /.test(a)); m(6, (a) => -/ inte /.test(a)); m(7, vi); m(8, (a) => -vi(a)); }
  return Math.max(...Object.values(S2).map((x) => (x - g) / l.length)); }
function valjFro(s) { let b = null; for (let k = 0; k < 14; k++) { R.omstart(777 + k * 31); const a = new Set(sett), c = new Set(scenTyp); for (const n of NIV) bank[n] = bank[n].filter((q) => q.sort !== s); NIV.forEach((n, i) => fyll(n, s, PLAN[s][i], F[s][0], F[s][1])); const l = NIV.flatMap((n) => bank[n].filter((q) => q.sort === s)), v = snedhet(l) + (l.length < PLAN[s].reduce((x, y) => x + y) ? 1 : 0); if (!b || v < b.v) b = { v, l }; if (k < 13) { sett.clear(); a.forEach((x) => sett.add(x)); scenTyp.clear(); c.forEach((x) => scenTyp.add(x)); } } for (const n of NIV) bank[n] = [...bank[n].filter((q) => q.sort !== s), ...b.l.filter((q) => q.niva === n)]; console.log(s, 'största försprång för en gissningsregel', Math.round(b.v * 100), 'procentenheter'); }
const T0 = Date.now(); const PLAN = { ordna: [30, 30, 30], schema: [25, 25, 25], placera: [25, 25, 25], para: [25, 25, 25], sortera: [20, 20, 20], tid: [20, 20, 20], slutsats: [30, 30, 30], villkor: [30, 30, 30], mojligt: [24, 24, 24] };
const F = { ordna: [S.ORDNA, ordna], schema: [S.SCHEMA, schema], placera: [S.PLACERA, placera], para: [S.PARA, para], sortera: [S.SORTERA, sortera], tid: [S.TID, tid], slutsats: [S.SLUTSATS, SL], villkor: [S.VILLKOR, VI], mojligt: [S.ORDNA, mojligt] };
const bara = process.argv[2]?.split(',');
for (const s in PLAN) if (!bara || bara.includes(s)) { const t = Date.now(); R.omstart(20261230 + Object.keys(PLAN).indexOf(s) * 97); if (s === 'villkor' || s === 'mojligt') valjFro(s); else NIV.forEach((n, i) => fyll(n, s, PLAN[s][i], F[s][0], F[s][1])); console.log(s, NIV.map((n) => rapport[s + '/' + n]).join(' '), Date.now() - t, 'ms'); }
if (!bara) {
  // Rätt plats jämnt fördelad: rotera alternativen i flervalsfrågorna.
  let pas = []; // jämnt fördelat men utan mönster
  for (const n of NIV) for (const s of ['villkor', 'mojligt']) bank[n].filter((q) => q.sort === s).forEach((q, i) => { const a = q.alternativ.length; if (!pas.length || pas.a !== a) { pas = R.blanda([...Array(a).keys()]); pas.a = a; } const mal = pas.pop(), per = q.alternativ.map((_, j) => j).filter((j) => j !== q.ratt); per.splice(mal, 0, q.ratt); for (const f of ['alternativ', 'fel', 'formellAlt']) if (q[f]) q[f] = per.map((j) => q[f][j]); q.ratt = mal; });
  const beh = fs.existsSync(__dirname + '/kalla/behallna.json') ? JSON.parse(fs.readFileSync(__dirname + '/kalla/behallna.json', 'utf8')) : {};
  // Den godkända banken är fryst i kalla/. Skriv över den bara medvetet: SKRIV_BANK=1 node gen.cjs
  if (process.env.SKRIV_BANK) for (const n of NIV) fs.writeFileSync(__dirname + `/kalla/bank-${n}.json`, JSON.stringify({ niva: n, version: 6, nya: bank[n], behallna: (beh[n] || {}).behallna || [] }).replace(/\{"id"/g, '\n{"id"'));
}
// Artiklarnas egna uppgifter visas med facit. De görs efter banken, så samma form finns aldrig i den.
if (!bara) {
  R.omstart(20261231); const art = [];
  for (const [id, s, n, scen] of [['ded-ordna', 'ordna', 'grund', 'tid'], ['ded-schema', 'schema', 'grund'], ['ded-para', 'para', 'grund']]) {
    const fore = bank[n].length, scener = scen ? F[s][0].filter((x) => x.kl === scen) : F[s][0];
    fyll(n, s, 1, scener, F[s][1]); if (bank[n].length !== fore + 1) throw new Error(id); art.push({ ...bank[n].pop(), id });
  }
  fs.writeFileSync(__dirname + '/kalla/artiklar.json', JSON.stringify(art).replace(/\{"id"/g, '\n{"id"'));
}
if (bara) fs.writeFileSync('prov.json', JSON.stringify(bank)); console.log('klart', Date.now() - T0, 'ms');
