// Sätta i ordning, och samma villkor när flera ordningar är möjliga.
const M = require('./motor.cjs'); const S = require('./scener.cjs');
const ORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju'], Ord = ORD.map((x) => x[0].toUpperCase() + x.slice(1));
const stor = (t) => (t ? t[0].toUpperCase() + t.slice(1) : '');
const OK = {
  fore: () => (a, b) => a < b, direkt: () => (a, b) => b === a + 1, granne: () => (a, b) => Math.abs(a - b) === 1, ejgranne: () => (a, b) => Math.abs(a - b) > 1,
  enmellan: () => (a, b) => Math.abs(a - b) === 2, mellan: () => (a, c, b) => a < c && c < b, plats: (k) => (a) => a === k, ejplats: (k) => (a) => a !== k,
  ande: (k, n) => (a) => a === 0 || a === n - 1, tva: () => (a) => a < 2, tvasist: (k, n) => (a) => a >= n - 2,
};
const lag = (typ, x, n, k) => ({ typ, x, k, scope: x, ok: OK[typ](k, n) });
/** Texten. omv byter håll där det går ("efter" i stället för "före"). */
function text(sc, namn, v, n, omv) {
  const [a, b, c] = v.x.map((i) => namn[i]), A = stor(a), B = b && stor(b), t = v.typ, e = sc.enhet;
  const sist = v.k === n - 1, ett = sc.ett;
  if (sc.kl === 'tid') {
    const V = sc.v;
    return { fore: () => (omv ? `${B} ${V} efter ${a}.` : `${A} ${V} före ${b}.`), direkt: () => (omv ? `${B} ${V} direkt efter ${a}.` : `${A} ${V} direkt före ${b}.`),
      granne: () => `${A} ${V} direkt före eller direkt efter ${b}.`, ejgranne: () => `${A} och ${b} ${V} inte direkt efter varandra.`,
      enmellan: () => `Precis ${ett ? 'ett' : 'en'} ${e} ${V} mellan ${a} och ${b}.`, mellan: () => `${B} ${V} efter ${a} men före ${c}.`,
      plats: () => (v.k === 0 ? `${A} ${V} först.` : sist ? `${A} ${V} sist.` : `${A} ${V} som nummer ${ORD[v.k + 1]}.`),
      ejplats: () => (v.k === 0 ? `${A} ${V} inte först.` : sist ? `${A} ${V} inte sist.` : `${A} ${V} inte som nummer ${ORD[v.k + 1]}.`),
      ande: () => `${A} ${V} antingen först eller sist.`, tva: () => `${A} ${V} som nummer ett eller två.`, tvasist: () => `${A} ${V} som nummer ${ORD[n - 1]} eller ${ORD[n]}.` }[t]();
  }
  if (sc.kl === 'rank') {
    const V = sc.be;
    return { fore: () => (omv ? `${B} ${V} ${sc.mindre} än ${a}.` : `${A} ${V} ${sc.mer} än ${b}.`), direkt: () => `${A} ${V} ${sc.mer} än ${b}, och ingen annan ${e} ligger emellan.`.replace(/ingen annan (hus)/, 'inget annat $1'),
      ejgranne: () => `Minst ${ett ? 'ett' : 'en'} ${e} ligger mellan ${a} och ${b} ${sc.i}.`, enmellan: () => `Precis ${ett ? 'ett' : 'en'} ${e} ligger mellan ${a} och ${b} ${sc.i}.`,
      mellan: () => `${B} ${V} ${sc.mindre} än ${a} men ${sc.mer.replace(/^(sålt|tagit|jobbat där|bor) /, '')} än ${c}.`, plats: () => (v.k === 0 ? `${A} ${V} ${sc.mest}.` : `${A} ${V} ${sc.minst}.`),
      ejplats: () => (v.k === 0 ? `${A} ${V} inte ${sc.mest}.` : `${A} ${V} inte ${sc.minst}.`), ande: () => `${A} ${V} ${ihop(sc.mest, sc.minst)}.` }[t]?.();
  }
  if (sc.kl === 'rad') {
    const V = sc.v, kant = (k) => (k === 0 ? 'längst till vänster' : 'längst till höger');
    return { fore: () => (omv ? `${B} ${V} till höger om ${a}.` : `${A} ${V} till vänster om ${b}.`), direkt: () => (omv ? `${B} ${V} direkt till höger om ${a}.` : `${A} ${V} direkt till vänster om ${b}.`),
      granne: () => `${A} ${V} bredvid ${b}.`, ejgranne: () => `${A} ${V} inte bredvid ${b}.`, enmellan: () => `Precis ${ett ? 'ett' : 'en'} ${e} ${V} mellan ${a} och ${b}.`,
      mellan: () => `${B} ${V} till höger om ${a} men till vänster om ${c}.`, plats: () => (v.k === 0 || sist ? `${A} ${V} ${kant(v.k)}.` : `${A} ${V} som nummer ${ORD[v.k + 1]} från vänster.`),
      ejplats: () => (v.k === 0 || sist ? `${A} ${V} inte ${kant(v.k)}.` : `${A} ${V} inte som nummer ${ORD[v.k + 1]} från vänster.`), ande: () => `${A} ${V} antingen längst till vänster eller längst till höger.` }[t]?.();
  }
  const V = sc.v, [best, ob] = sc.plan, vn = (k) => n - k;
  return { fore: () => (omv ? `${B} ${V} längre ner än ${a}.` : `${A} ${V} högre upp än ${b}.`), direkt: () => (omv ? `${B} ${V} på ${best} direkt under ${a}.` : `${A} ${V} på ${best} direkt ovanför ${b}.`),
    ejgranne: () => `Det finns minst en ${ob} mellan ${a} och ${b}.`, enmellan: () => `Det finns precis en ${ob} mellan ${a} och ${b}.`, mellan: () => `${B} ${V} längre ner än ${a} men högre upp än ${c}.`,
    plats: () => (v.k === 0 ? `${A} ${V} högst upp.` : sist ? `${A} ${V} längst ner.` : `${A} ${V} på ${ob} ${vn(v.k)}.`), ejplats: () => (v.k === 0 ? `${A} ${V} inte högst upp.` : sist ? `${A} ${V} inte längst ner.` : `${A} ${V} inte på ${ob} ${vn(v.k)}.`),
    ande: () => `${A} ${V} antingen högst upp eller längst ner.` }[t]?.();
}
/** 'sålt mest', 'sålt minst' blir 'sålt antingen mest eller minst' */
function ihop(a, b) { const x = a.split(' '), y = b.split(' '); const g = []; while (x.length > 1 && x[0] === y[0] && !/^(i|på|till|vid|vecka|klockan|våning|linje|plan|port|rum|från)$/.test(x[0])) { g.push(x.shift()); y.shift(); } while (x.length > 1 && y.length > 1 && x[x.length - 1] === y[y.length - 1]) x.pop(); return [...g, 'antingen', ...x, 'eller', ...y].join(' '); }
/** Orden som kan läsas på två sätt förklaras under villkoren. */
function tydning(sc, typer) {
  const h = (t) => typer.includes(t), ut = [];
  if (sc.kl === 'tid') { if (h('direkt') || h('granne') || h('ejgranne')) ut.push('Direkt före och direkt efter betyder att ingen kommer emellan.'); if (h('fore') || h('mellan')) ut.push('Före och efter betyder någon gång före eller efter.'); }
  if (sc.kl === 'rad') { if (h('direkt')) ut.push('Direkt till vänster om betyder att inget finns emellan.'); if (h('fore') || h('mellan')) ut.push('Till vänster om betyder någonstans till vänster, inte alltid bredvid.'); if (h('granne') || h('ejgranne')) ut.push('Bredvid betyder direkt intill.'); }
  if (sc.kl === 'hojd') { ut.push(`${stor(sc.plan[0])} längst ner är ${sc.plan[1]} 1.`); if (h('fore') || h('mellan')) ut.push('Högre upp och längre ner betyder någonstans ovanför eller nedanför, inte alltid direkt intill.'); }
  if (sc.kl === 'rank') ut.push(sc.id === 'offert' ? 'Alla offerter har olika pris.' : 'Två kan aldrig dela plats.');
  if (h('enmellan') || (h('ejgranne') && ['rank', 'hojd'].includes(sc.kl))) ut.push('Mellan säger inget om vilken ordning de två har.');
  return ut.join(' ');
}
const plts = (sc, k, n) => (sc.kl === 'tid' ? `plats ${k + 1}` : sc.kl === 'hojd' ? `${sc.plan[1]} ${n - k}` : sc.kl === 'rank' ? `plats ${k + 1}` : `plats ${k + 1}`);
const lista = (l, o = 'och') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} ${o} ${l[l.length - 1]}`);
const andar = (sc) => sc.and || { tid: ['Först', 'Sist'], rad: ['Vänster', 'Höger'], hojd: ['Högst upp', 'Längst ner'], rank: [stor(sc.mest || ''), stor(sc.minst || '')] }[sc.kl];
/** Stegens text ur motorns lägen. */
function stegtext(s, K, pl) {
  // K = korta namn, pl(v) = platsens namn
  const nySatt = s.efter.map((d, i) => (d.length === 1 && s.fore[i].length > 1 ? i : -1)).filter((i) => i >= 0);
  const krympt = s.efter.map((d, i) => (d.length > 1 && d.length < s.fore[i].length ? i : -1)).filter((i) => i >= 0);
  if (s.typ === 'prov') {
    const [x, v] = [s.x, s.v];
    let t = `${s.ke.brist ? `Det går inte ihop med villkor ${s.ke.brist}.` : 'Då räcker platserna inte till för de andra.'} `;
    t += s.efter[x].length === 1 ? `Alltså hör ${K[x]} hemma på ${pl(s.efter[x][0])}.` : `Alltså går den platsen bort för ${K[x]}.`;
    const fler = nySatt.filter((i) => i !== x); if (fler.length) t += ` Då hamnar ${lista(fler.map((i) => `${K[i]} på ${pl(s.efter[i][0])}`))}.`;
    return t;
  }
  if (nySatt.length) {
    const dir = nySatt.filter((i) => s.satta.includes(i)), rest = nySatt.filter((i) => !s.satta.includes(i));
    let t = '';
    if (dir.length) t = `${lista(dir.map((i, j) => `${K[i]} ${j ? 'på' : 'hamnar på'} ${pl(s.efter[i][0])}`))}.`;
    if (rest.length) t += `${t ? ' ' : ''}Kvar blir ${lista(rest.map((i) => `${pl(s.efter[i][0])} för ${K[i]}`))}.`;
    return stor(t);
  }
  const v = krympt.sort((p, q) => s.efter[p].length - s.efter[q].length).slice(0, 2);
  return v.map((i) => { const bort = s.fore[i].filter((q) => !s.efter[i].includes(q)); return s.efter[i].length <= 3 ? `${stor(K[i])} kan bara ha ${lista(s.efter[i].map(pl), 'eller')}.` : `${stor(K[i])} kan inte ha ${lista(bort.slice(0, 3).map(pl), 'eller')}.`; }).join(' ');
}
/** Form utan namn och utan riktning: samma uppgift med bytta namn eller bakvänd räknas som samma. */
let WL = null; const sattWL = (f) => (WL = f);
function form(vill, n) {
  const sym = new Set(['granne', 'ejgranne', 'enmellan']);
  const vand = (v) => { const t = { tva: 'tvasist', tvasist: 'tva' }[v.typ] || v.typ; return { typ: t, x: ['fore', 'direkt', 'mellan'].includes(v.typ) ? [...v.x].reverse() : v.x, k: v.k == null ? undefined : n - 1 - v.k }; };
  const f = (vs) => WL(Array(n).fill('p'), vs.map((v) => ({ t: v.typ + (v.k ?? ''), x: v.x, sym: sym.has(v.typ) })));
  return n + ':' + [f(vill), f(vill.map(vand))].sort()[0];
}
const TYPER = { tid: ['fore', 'fore', 'direkt', 'granne', 'ejgranne', 'enmellan', 'mellan', 'plats', 'ejplats', 'ande', 'tva', 'tvasist'], rank: ['fore', 'fore', 'fore', 'direkt', 'ejgranne', 'enmellan', 'mellan', 'plats', 'ejplats', 'ande'], rad: ['fore', 'direkt', 'granne', 'granne', 'ejgranne', 'enmellan', 'mellan', 'plats', 'ejplats', 'ande'], hojd: ['fore', 'fore', 'direkt', 'ejgranne', 'enmellan', 'mellan', 'plats', 'ejplats', 'ande'] };
/** Ett slumpat villkor som är sant i ordningen pos. */
function sant(R, sc, pos, n) {
  const typ = R.av(TYPER[sc.kl]), b = R.blanda([...Array(n).keys()]);
  const ettplus = ['plats', 'ejplats', 'ande', 'tva', 'tvasist'].includes(typ);
  let x = ettplus ? [b[0]] : typ === 'mellan' ? b.slice(0, 3) : b.slice(0, 2), k;
  if (typ === 'plats') k = sc.kl === 'rank' ? R.av([0, n - 1]) : pos[x[0]];
  if (typ === 'ejplats') k = sc.kl === 'rank' ? R.av([0, n - 1]) : R.n(n);
  const v = lag(typ, x, n, k); return v.ok(...x.map((i) => pos[i])) ? v : null;
}
const namnval = (R, sc, n) => { if (sc.obj) { const o = R.blanda(sc.obj).slice(0, n); return { full: o.map((x) => x[0]), kort: o.map((x) => x[1]) }; } const ut = []; for (const x of R.blanda(S.NAMN)) if (!ut.some((y) => y[0] === x[0]) && ut.length < n) ut.push(x); return { full: ut, kort: ut }; };
module.exports = { sattWL, M, S, ORD, Ord, stor, OK, lag, text, tydning, plts, lista, andar, stegtext, form, sant, namnval, ihop };
