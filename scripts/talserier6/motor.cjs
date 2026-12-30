/* Talseriernas motor: raden ur regeln, förklaringen i steg, de typiska felen och bilden.
   I införandet ligger rad/forklara/felFor på servern och bara rita() i webbläsaren. */
(function (rot, f) { if (typeof module === 'object' && module.exports) module.exports = f(); else rot.Tal = f(); })(typeof self !== 'undefined' ? self : this, function () {
  const m = (x) => (x < 0 ? '−' + -x : String(x));
  const par = (x) => (x < 0 ? `(${m(x)})` : m(x));
  const opT = ([o, v]) => (o === '+' ? (v < 0 ? '−' + -v : '+' + v) : o === '*' ? '×' + m(v) : '÷' + v);
  const gor = (a, [o, v]) => (o === '+' ? a + v : o === '*' ? a * v : a / v);
  const inv = ([o, v]) => (o === '+' ? ['+', -v] : o === '*' ? ['/', v] : ['*', v]);
  const rakna = (a, op) => `${m(a)} ${op[0] === '+' ? (op[1] < 0 ? '−' : '+') : op[0] === '*' ? '×' : '÷'} ${op[0] === '+' ? Math.abs(op[1]) : m(op[1])} = ${m(gor(a, op))}`;
  const lista = (a, o = 'och') => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${o} ` + a[a.length - 1]);
  const ord = ([o, v]) => (o === '+' ? (v < 0 ? `minus ${-v}` : `plus ${v}`) : o === '*' ? `gånger ${v}` : `delat med ${v}`);

  const SORT = {
    steg: 'Samma steg', ganger: 'Gånger eller delat', vaxer: 'Steget ändras jämnt', turas2: 'Två steg turas om', turas3: 'Tre steg turas om',
    rakna2: 'Två räknesätt turas om', dubblas: 'Steget dubblas eller halveras', serier: 'Två serier turas om', summa: 'Summan av talen före',
    hall: 'Steget växer och byter håll', faktor: 'Gånger ett tal som ändras', potens: 'Kvadrattal och kubiktal',
    trappa: 'Samma steg två gånger, sedan ett nytt', varannan: 'Vartannat steg ändras', rakna3: 'Två räknesätt, ett ändras', skillnad: 'Skillnaden mellan talen före',
    stegsumma: 'Två steg läggs ihop', vaxer3: 'Steget ändras mer och mer',
  };
  /** Steget från tal i till tal i+1. Gäller alla sorter utom serier, summa, skillnad och potens. */
  function op(r, i) {
    if (r.t === 'steg') return ['+', r.d];
    if (r.t === 'ganger') return r.op;
    if (r.t === 'vaxer') return ['+', r.d + i * r.s];
    if (r.t === 'turas') return r.ops[i % r.ops.length];
    if (r.t === 'trappa') return ['+', r.d + (i >> 1) * r.s];
    if (r.t === 'varannan') return i % 2 === r.f ? r.fast : ['+', r.d + (i >> 1) * r.s];
    if (r.t === 'stegsumma') { let [a, b] = r.d; for (let k = 0; k < i; k++) [a, b] = [b, a + b]; return ['+', a]; }
    if (r.t === 'vaxer3') return ['+', r.d + i * r.s + (r.u * i * (i - 1)) / 2];
    if (r.byt) return ['+', r.d * (-r.k) ** i];
    if (r.t === 'dubblas') return ['+', r.ned ? r.d / r.k ** i : r.d * r.k ** i];
    if (r.t === 'hall') return ['+', (i % 2 ? -1 : 1) * r.v * (r.d + i * r.s)];
    if (r.t === 'faktor') return [r.op, r.k + i * r.s];
  }
  /** Två serier: räknesättet in i tal i. I serien r.vx ändras steget med r.s varje gång. */
  function serOp(r, i) { const o = [r.a, r.b][i % 2]; return r.s && i % 2 === r.vx ? ['+', o[1] + ((i >> 1) - 1) * r.s] : o; }
  /** Hur serien u går, i ord. */
  const serOrd = (r, u) => (r.s && u === r.vx ? `${lista([0, 1, 2].map((k) => ord(serOp(r, 2 + u + 2 * k))), 'sedan').replace(/ sedan /, ', ')} och så vidare` : `${ord([r.a, r.b][u])} varje gång`);
  function rad(r, start, n) {
    const x = [];
    for (let i = 0; i < n; i++) {
      if (r.t === 'potens') x.push((r.n0 + i * r.v) ** r.p + r.c);
      else if (r.t === 'serier') x.push(i < 2 ? start[i] : gor(x[i - 2], serOp(r, i)));
      else if (r.t === 'skillnad') x.push(i < 2 ? start[i] : x[i - 2] - x[i - 1]);
      else if (r.t === 'summa') x.push(i < r.n ? start[i] : x.slice(i - r.n, i).reduce((a, b) => a + b, r.c));
      else x.push(i ? gor(x[i - 1], op(r, i - 1)) : start[0]);
    }
    return x;
  }

  /** Bågarna: från, till, text. u = rör en tom ruta och visas först när regeln är klar. */
  function bagar(q, x) {
    const r = q.regel, n = x.length, tom = (i) => q.rad[i] === null, ut = [];
    if (r.t === 'potens') return x.map((_, i) => ({ f: [i], t: i, x: `${r.n0 + i * r.v}${r.p === 2 ? '²' : '³'}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''}`, u: tom(i) }));
    if (r.t === 'serier') { for (let i = 2; i < n; i++) ut.push({ f: [i - 2], t: i, x: opT(serOp(r, i)), s: i % 2, u: tom(i) || tom(i - 2) }); return ut; }
    if (r.t === 'summa') { for (let i = r.n; i < n; i++) { const f = Array.from({ length: r.n }, (_, k) => i - r.n + k); ut.push({ f, t: i, x: f.map((k, j) => (j ? par(x[k]) : m(x[k]))).join(' + ') + (r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''), u: tom(i) || f.some(tom) }); } return ut; }
    if (r.t === 'skillnad') { for (let i = 2; i < n; i++) ut.push({ f: [i - 2, i - 1], t: i, x: `${m(x[i - 2])} − ${par(x[i - 1])}`, u: tom(i) || tom(i - 1) || tom(i - 2) }); return ut; }
    for (let i = 1; i < n; i++) ut.push({ f: [i - 1], t: i, x: opT(op(r, i - 1)), u: tom(i) || tom(i - 1) });
    return ut;
  }
  /** Andra raden bågar: hur stegen själva ändras. */
  function andra(q) {
    const r = q.regel, n = q.rad.length - 2;
    if (r.t === 'vaxer') return Array.from({ length: n }, () => opT(['+', r.s]));
    if (r.t === 'vaxer3') return Array.from({ length: n }, (_, i) => opT(['+', r.s + i * r.u]));
    if (r.byt) return null;
    if (r.t === 'dubblas') return Array.from({ length: n }, () => (r.ned ? '÷' : '×') + r.k);
    if (r.t === 'faktor') return Array.from({ length: n }, () => opT(['+', r.s]));
    return null;
  }

  function regeltext(r, n = 7) {
    switch (r.t) {
      case 'steg': return `Varje tal är ${Math.abs(r.d)} ${r.d > 0 ? 'större' : 'mindre'} än talet före.`;
      case 'ganger': return r.op[0] === '*' ? `Varje tal är talet före gånger ${r.op[1]}.` : `Varje tal är talet före delat med ${r.op[1]}.`;
      case 'vaxer': { const st = Array.from({ length: n - 1 }, (_, i) => r.d + i * r.s); if (st.every((v) => v > 0)) return `Ökningen blir ${Math.abs(r.s)} ${r.s > 0 ? 'större' : 'mindre'} för varje tal.`; if (st.every((v) => v < 0)) return `Minskningen blir ${Math.abs(r.s)} ${r.s < 0 ? 'större' : 'mindre'} för varje tal.`; return `Steget ändras med ${opT(['+', r.s])} varje gång.`; }
      case 'turas': return r.ops.length === 3 ? `Tre steg turas om: ${lista(r.ops.map(opT))}. Sedan börjar de om.` : r.ops.every((o) => o[0] === '+') ? `Två steg turas om: ${lista(r.ops.map(opT))}.` : `Två räknesätt turas om: ${lista(r.ops.map(ord))}.`;
      case 'trappa': return `Samma steg kommer två gånger i rad. Sedan blir ${r.d > 0 ? 'ökningen' : 'minskningen'} ${Math.abs(r.s)} ${r.s > 0 === r.d > 0 ? 'större' : 'mindre'}.`;
      case 'varannan': return `Vartannat steg är ${r.fast[0] === '+' ? opT(r.fast) : ord(r.fast)}. Stegen däremellan är ${[0, 1, 2].map((k) => opT(['+', r.d + k * r.s])).join(', ')} och så vidare.`;
      case 'skillnad': return 'Titta på de två talen före. Det första minus det andra blir nästa tal.';
      case 'stegsumma': return 'Varje steg är summan av de två stegen före.';
      case 'vaxer3': return `Steget ändras med ${[0, 1, 2].map((k) => opT(['+', r.s + k * r.u])).join(', sedan ')} och så vidare.`;
      case 'dubblas': if (r.byt) return 'Steget dubblas varje gång, och plus och minus turas om.'; return r.ned ? (r.k === 2 ? 'Steget halveras för varje tal.' : `Steget delas med ${r.k} för varje tal.`) : r.k === 2 ? 'Steget dubblas för varje tal.' : `Steget blir ${r.k} gånger så stort för varje tal.`;
      case 'serier': return `Två serier turas om i raden. I den första är det ${serOrd(r, 0)}, i den andra ${serOrd(r, 1).replace(/ varje gång$/, '')}.`;
      case 'summa': return `Varje tal är summan av de ${r.n === 2 ? 'två' : 'tre'} talen före${r.c ? `, ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)}` : ''}.`;
      case 'hall': return `Plus och minus turas om, och steget blir ${r.s} större varje gång.`;
      case 'faktor': return `Talet man ${r.op === '*' ? 'multiplicerar' : 'delar'} med blir ${Math.abs(r.s)} ${r.s > 0 ? 'större' : 'mindre'} för varje steg.`;
      case 'potens': return `Talen är ${r.p === 2 ? 'kvadrattal: ett tal gånger sig självt' : 'kubiktal: samma tal tre gånger, som 2 × 2 × 2'}${r.c ? `, ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)}` : ''}.`;
    }
  }
  const luckor = (q) => q.rad.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);
  const hela = (q) => { let k = 0; return q.rad.map((v) => (v === null ? q.facit[k++] : v)); };

  /** Uträkningen av talet på plats g, och vad det bygger på. */
  function utr(r, x, g) {
    if (r.t === 'potens') { const b = r.n0 + g * r.v; return `${Array(r.p).fill(b).join(' × ')}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''} = ${m(x[g])}`; }
    if (r.t === 'serier') return rakna(x[g - 2], serOp(r, g));
    if (r.t === 'skillnad') return `${m(x[g - 2])} − ${par(x[g - 1])} = ${m(x[g])}`;
    if (r.t === 'summa') return `${x.slice(g - r.n, g).map((v, j) => (j ? par(v) : m(v))).join(' + ')}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''} = ${m(x[g])}`;
    return rakna(x[g - 1], op(r, g - 1));
  }

  /** Tre steg, alltid samma ordning: titta, hitta regeln, räkna ut. */
  function forklara(q) {
    const r = q.regel, x = hela(q), L = luckor(q), g = L[0], mitt = q.form === 'mitt', B = bagar(q, x), ut = [];
    const ks = B.filter((b) => !b.u).map((b) => b.x), fore = B.filter((b) => !b.u && b.t < g).map((b) => b.x), efter = B.filter((b) => !b.u && b.t > g).map((b) => b.x);
    if (r.t === 'serier') {
      const rd = (u) => q.rad.filter((_, i) => i % 2 === u).map((v) => (v === null ? '?' : m(v))).join(', ');
      ut.push(['Läs vartannat tal för sig', `Första serien: ${rd(0)}. Andra serien: ${rd(1)}.`]);
      ut.push(['Hitta regeln', `I första serien är det ${serOrd(r, 0)}. I andra serien är det ${serOrd(r, 1)}.`]);
    } else if (r.t === 'skillnad') {
      const e = B.filter((b) => !b.u).slice(0, 2);
      ut.push(['Ta ett tal minus talet efter', `${e.map((b) => `${b.x} = ${m(x[b.t])}`).join(' och ')}. Båda svaren står i raden.`]);
      ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
    } else if (r.t === 'summa') {
      const e = B.filter((b) => !b.u).slice(0, 2);
      ut.push(['Lägg ihop talen före', `${e.map((b) => `${b.x} = ${m(x[b.t])}`).join(' och ')}. Båda svaren står i raden.`]);
      ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
    } else if (r.t === 'potens') {
      ut.push(['Känn igen talen', `${B.filter((b) => !b.u).slice(0, 3).map((b) => `${m(x[b.t])} är ${b.x}`).join(', ')}.`]);
      ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
    } else {
      ut.push(['Se vad som händer mellan talen', mitt && fore.length && efter.length ? `Före den tomma rutan: ${lista(fore)}. Efter den: ${lista(efter)}.` : mitt ? `Mellan talen du ser: ${lista(ks)}.` : `Från tal till tal: ${lista(ks)}.`]);
      ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
    }
    let t;
    if (L.length === 2) t = `Ruta 1: ${utr(r, x, g)}. Ruta 2: ${utr(r, x, L[1])}.`;
    else {
      t = `${utr(r, x, g)}.`;
      const nasta = r.t === 'serier' ? g + 2 : r.t === 'potens' ? -1 : g + 1;
      if (mitt && nasta > 0 && nasta < x.length) t += ` Kontroll: ${utr(r, x, nasta)}, och ${m(x[nasta])} står i raden.`;
    }
    ut.push([L.length === 2 ? 'Räkna ut båda talen' : 'Räkna ut talet', t]);
    return { steg: ut, regel: regeltext(r, q.rad.length), alt: annat(q, x) };
  }
  /** En annan läsning som ger samma svar, när en människa lika gärna kan se den. */
  function annat(q, x) {
    const r = q.regel;
    if (r.t === 'turas' && r.ops.length === 2 && r.ops.every((o) => o[0] === '+') && r.ops[0][1] + r.ops[1][1]) { const s = r.ops[0][1] + r.ops[1][1]; return `Du kan också läsa vartannat tal för sig. Då går båda serierna ${ord(['+', s])}. Svaret blir detsamma.`; }
    if (r.t === 'vaxer3' && r.u === 2 && r.s % 2 === 1 && r.d === ((r.s - 1) / 2) ** 2) return `Stegen är också kvadrattal: ${[0, 1, 2].map((i) => `${(r.s - 1) / 2 + i} × ${(r.s - 1) / 2 + i} = ${op(r, i)[1]}`).join(', ')}. Svaret blir detsamma.`;
    if (r.t === 'stegsumma') { const c = x[2] - x[1] - x[0]; return c ? `Du kan också lägga ihop de två talen före och sedan räkna ${ord(['+', c])}. Svaret blir detsamma.` : null; }
    if (r.t === 'dubblas' && !r.ned && !r.byt) { const c = x[1] - r.k * x[0]; return c === 0 ? null : `Du kan också räkna talet före ${ord(['*', r.k])}, ${ord(['+', c])}. Svaret blir detsamma.`; }
    if (r.t === 'potens' && r.p === 2) return 'Du kan också se det på stegen, som blir 2 större för varje tal. Svaret blir detsamma.'.replace('större', r.v > 0 ? 'större' : 'mindre');
    return null;
  }
  const TIPS = {
    trappa: 'Skriv ner stegen mellan talen. Kommer samma steg två gånger i rad?', varannan: 'Skriv ner stegen mellan talen. Titta på vartannat steg för sig.',
    rakna3: 'Prova både plus och gånger. Titta sedan på vartannat steg för sig.', skillnad: 'Ta ett tal minus talet efter. Jämför med nästa tal i raden.',
    stegsumma: 'Skriv ner stegen mellan talen. Lägg ihop två steg som kommer efter varandra.', vaxer3: 'Skriv ner stegen mellan talen. Skriv sedan ner hur mycket stegen ändras.',
    serier: 'Talen hoppar fram och tillbaka. Prova att läsa vartannat tal för sig.', summa: 'Lägg ihop två tal som står bredvid varandra. Jämför med talet efter.',
    potens: 'Vilket tal gånger sig självt ligger nära varje tal i raden?', turas3: 'Skriv ner vad som händer mellan talen. Leta efter tre steg som kommer igen i samma ordning.',
    rakna2: 'Prova både plus och gånger. Det är inte samma räknesätt varje gång.', faktor: 'Dela varje tal med talet bredvid. Vad händer med svaren?',
    ganger: 'Dela varje tal med talet bredvid. Får du samma svar?', hall: 'Skriv ner stegen mellan talen, med plus och minus. Titta på hur stora de är.',
  };
  const tips = (q) => TIPS[q.sort] || 'Skriv ner skillnaden mellan talen. Vad händer med skillnaderna?';

  // ------------------------------------------------------------ de typiska felen
  const FEL = {
    samma: 'Samma steg en gång till', tur: 'Fel steg i turordningen', hall: 'Åt fel håll', langt: 'Ett tal för långt', slarv: 'Räknefel', mitten: 'Mitt emellan grannarna',
    serie: 'Fel serie', halv: 'Bara halva regeln', raknesatt: 'Fel räknesätt', mycket: 'Regeln för många gånger',
  };
  /** Alla typiska fel för platsen g: värde, sort, och vad man i så fall har gjort. x är hela raden. */
  function felFor(r, x, g, form) {
    const ut = [], P = x[g - 1], F = x[g], add = (v, typ, text) => { if (Number.isInteger(v) && v !== F) ut.push({ v, typ, text: `${m(v)} får du om du ${text}` }); };
    const sist = g >= 2 ? P - x[g - 2] : null, gr = (a, o) => rakna(a, o).split(' = ')[0];
    if (r.t === 'serier') {
      const o = serOp(r, g), an = serOp(r, g + 1), Q = x[g - 2], vx = r.s && g % 2 === r.vx;
      if (vx && g >= 4) add(gor(Q, serOp(r, g - 2)), 'samma', `tar steget ${opT(serOp(r, g - 2))} en gång till. Steget i den här serien ändras: nu är det ${opT(o)}.`);
      add(gor(P, an), 'serie', `fortsätter från ${m(P)}, talet precis före. Det hör till den andra serien.`);
      add(gor(Q, an), 'serie', `räknar ${gr(Q, an)}. Så går den andra serien, inte den här.`);
      add(gor(P, o), 'serie', `räknar ${gr(P, o)}. Rätt regel, men ${m(P)} hör till den andra serien.`);
      if (g >= 4 && o[0] !== '+') add(Q + (Q - x[g - 4]), 'raknesatt', `räknar ${Q - x[g - 4] < 0 ? 'minus' : 'plus'} i stället för ${o[0] === '*' ? 'gånger' : 'delat'}: ${m(Q)} ${Q - x[g - 4] < 0 ? '−' : '+'} ${Math.abs(Q - x[g - 4])}.`);
      add(gor(gor(Q, o), serOp(r, g + 2)), 'langt', `räknar regeln två gånger från ${m(Q)}. Då hoppar du över ett tal i serien.`);
      if (o[0] === '+') add(Q - o[1], 'hall', `går åt fel håll från ${m(Q)}. I den serien är det ${vx ? 'nu ' : ''}${ord(o)}.`);
      add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. De hör till olika serier.`);
      slarv(Q, o);
    } else if (r.t === 'skillnad') {
      add(P + x[g - 2], 'raknesatt', `lägger ihop ${m(x[g - 2])} och ${m(P)}. Här ska det vara minus.`);
      add(P - x[g - 2], 'hall', `räknar åt fel håll: ${m(P)} − ${par(x[g - 2])}. Det första talet ska stå först.`);
      if (g >= 3) add(x[g - 3] - P, 'serie', `räknar ${m(x[g - 3])} − ${par(P)}. Det ska vara de två talen precis före.`);
      if (g >= 3) add(P + 2 * sist - (x[g - 2] - x[g - 3]), 'halv', `tittar på stegen och låter dem ändras lika mycket som sist. Här räknar du med själva talen i stället.`);
      if (P > 5 && F > P * 0.3 && F < P * 0.75) add(P / 2, 'raknesatt', `halverar ${m(P)}. Talen blir ungefär hälften så stora, men inte exakt.`);
      if (form !== 'mitt') add(P - F, 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
      slarv2();
    } else if (r.t === 'summa') {
      add(P + x[g - 3], 'serie', `lägger ihop ${m(x[g - 3])} och ${m(P)}. Det ska vara talen precis före.`);
      add(2 * P, 'samma', `dubblar ${m(P)}. Talen närmast före ska läggas ihop.`);
      add(P + sist, 'samma', `lägger till skillnaden mellan de två senaste talen en gång till.`);
      if (r.c) add(F - r.c, 'halv', `glömmer att det är ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)} efter summan.`);
      if (r.n === 3) add(P + x[g - 2], 'halv', `bara lägger ihop två tal. Här är det tre.`);
      else if (g >= 3) add(P + x[g - 2] + x[g - 3], 'mycket', `lägger ihop tre tal. Här är det två.`);
      if (form !== 'mitt') add(F + P + (r.n === 3 ? x[g - 2] : 0) + r.c, 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
      slarv2();
    } else if (r.t === 'potens') {
      const b = r.n0 + g * r.v;
      add(P + sist, 'samma', `tar steget ${m(sist)} en gång till. Steget ändras för varje tal.`);
      if (r.c) add(b ** r.p, 'halv', `glömmer ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)} efteråt.`);
      add((b + r.v) ** r.p + r.c, 'langt', `räknar med ${b + r.v} i stället för ${b}. Då hoppar du över ett tal i raden.`);
      if (r.p === 3) add(b * b + r.c, 'raknesatt', `räknar ${b} × ${b}. Här är det tre lika tal som multipliceras.`);
      slarv2(); for (const d of [2, -2, 5]) ut.push({ v: F + d, typ: 'slarv', text: `${m(F + d)} är nära, men räkna igen: ${utr(r, x, g)}.` });
    } else {
      const o = op(r, g - 1), forra = g >= 2 ? op(r, g - 2) : null, nasta = op(r, g);
      const samma = forra && forra.join() !== o.join();
      if (r.t === 'steg') {
        add(P + 2 * r.d, 'langt', `tar steget ${opT(o)} två gånger. Då hoppar du över ett tal i raden.`);
        add(P + r.d + Math.sign(r.d), 'slarv', `tar steget ${opT(['+', r.d + Math.sign(r.d)])}. Steget är ${opT(o)} hela vägen.`);
        add(P + r.d - Math.sign(r.d), 'slarv', `tar steget ${opT(['+', r.d - Math.sign(r.d)])}. Steget är ${opT(o)} hela vägen.`);
        for (const z of [2, -2]) add(P + r.d + z, 'slarv', `tar steget ${opT(['+', r.d + z])}. Steget är ${opT(o)} hela vägen.`);
      } else if (r.t === 'ganger') {
        add(P + sist, 'raknesatt', `tar steget ${opT(['+', sist])} en gång till. Här är det ${ord(o)}, inte plus eller minus.`);
        add(gor(gor(P, o), o), 'langt', `räknar ${ord(o)} två gånger. Då hoppar du över ett tal i raden.`);
        add(gor(P, [o[0], o[1] + 1]), 'slarv', `räknar ${ord([o[0], o[1] + 1])}. Regeln är ${ord(o)}.`);
        add(gor(P, [o[0], o[1] - 1]), 'slarv', `räknar ${ord([o[0], o[1] - 1])}. Regeln är ${ord(o)}.`);
        if (o[0] === '/') { add(P - o[1], 'raknesatt', `räknar minus ${o[1]}. Regeln är ${ord(o)}.`); add(P * 3 / 4, 'slarv', `tar bort en fjärdedel. Regeln är ${ord(o)}.`); add(P / 2 + P / 4 / 2, 'slarv', `tar för lite. Regeln är ${ord(o)}.`); }
      } else if (r.t === 'vaxer') {
        add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
        add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
        add(P + forra[1] - r.s, 'hall', `ändrar steget åt fel håll, till ${opT(['+', forra[1] - r.s])}. Nu är det ${opT(o)}.`);
        add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      } else if (r.t === 'turas') {
        const k = r.ops.length, n2 = r.ops[g % k];
        add(gor(P, n2), 'tur', `räknar ${gr(P, n2)}. Det steget kommer sedan. Nu är det ${opT(o)}.`);
        if (k === 3) add(gor(P, forra), 'tur', `räknar ${gr(P, forra)}. Det steget var nyss. Nu är det ${opT(o)}.`);
        const allt = r.ops.reduce((a, q) => gor(a, q), P);
        add(k === 2 ? gor(gor(P, o), n2) : allt, 'mycket', k === 2 ? `tar båda stegen på en gång. De kommer ett i taget.` : `tar alla tre stegen på en gång. De kommer ett i taget.`);
        if (o[0] === '+') add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
        else add(P + (gor(x[g - 1 - k], o) - x[g - 1 - k]), 'raknesatt', `lägger till lika mycket som förra gången. Här är det ${ord(o)}.`);
        add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. Nu är det ${opT(o)}.`);
        if (o[0] === '*') add(P * (o[1] + 1), 'slarv', `räknar gånger ${o[1] + 1}. Regeln är gånger ${o[1]}.`);
      } else if (r.t === 'trappa') {
        const ny = (g - 1) % 2 === 0;
        if (ny) { add(gor(P, forra), 'samma', `tar steget ${opT(forra)} en gång till. Det har redan kommit två gånger. Nu är det ${opT(o)}.`); add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(['+', o[1] + r.s])}. Nu är det ${opT(o)}.`); }
        else { add(P + o[1] + r.s, 'mycket', `ändrar steget för tidigt, till ${opT(['+', o[1] + r.s])}. Steget ${opT(o)} ska komma en gång till.`); if (g >= 3) add(P + o[1] - r.s, 'tur', `tar steget ${opT(['+', o[1] - r.s])}. Det har redan kommit två gånger. Nu är det ${opT(o)}.`); }
        add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      } else if (r.t === 'varannan') {
        const fast = (g - 1) % 2 === r.f, f2 = g >= 3 ? op(r, g - 3) : null;
        if (!fast && f2) add(gor(P, f2), 'samma', `räknar ${gr(P, f2)}, som förra gången. Det steget ändras: nu är det ${opT(o)}.`);
        add(gor(P, nasta), 'tur', `räknar ${gr(P, nasta)}. Det steget kommer sedan. Nu är det ${opT(o)}.`);
        add(gor(P, forra), 'tur', `räknar ${gr(P, forra)}. Det steget var nyss. Nu är det ${opT(o)}.`);
        if (!fast) add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(['+', o[1] + r.s])}. Nu är det ${opT(o)}.`);
        if (o[0] === '+') add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
        else { if (g >= 3) add(P + x[g - 2] - x[g - 3], 'raknesatt', `lägger till lika mycket som förra gången. Här är det ${ord(o)}.`); if (o[0] === '*') add(P * (o[1] + 1), 'slarv', `räknar gånger ${o[1] + 1}. Regeln är gånger ${o[1]}.`); }
        add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. Nu är det ${opT(o)}.`);
      } else if (r.t === 'stegsumma' || r.t === 'vaxer3') {
        const ss = r.t === 'stegsumma';
        add(gor(P, forra), 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
        if (g >= 3) { const l = ['+', 2 * forra[1] - op(r, g - 3)[1]]; add(gor(P, l), 'halv', `låter steget ändras lika mycket som sist, till ${opT(l)}. ${ss ? `De två stegen före blir tillsammans ${opT(o)}` : `Ändringen blir också större, så nu är det ${opT(o)}`}.`); }
        add(gor(P, nasta), 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
        if (ss) add(P + x[g - 2], 'halv', `lägger ihop de två talen före. Det är stegen som ska läggas ihop.`);
        add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      } else if (r.byt) {
        add(P - o[1], 'hall', `går åt fel håll. Plus och minus turas om, och nu är det ${opT(o)}.`);
        add(P - forra[1], 'samma', `byter håll men låter steget vara lika stort. Det ska också dubblas, till ${opT(o)}.`);
        add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Nu är det ${opT(o)}.`);
        add(P + 2 * o[1], 'mycket', `dubblar steget två gånger, till ${opT(['+', 2 * o[1]])}. Nu är det ${opT(o)}.`);
      } else if (r.t === 'dubblas') {
        add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
        if (g >= 3) { const ff = op(r, g - 3); add(P + 2 * forra[1] - ff[1], 'halv', `låter steget ändras lika mycket som sist, till ${opT(['+', 2 * forra[1] - ff[1]])}. Steget ${r.ned ? (r.k === 2 ? 'halveras' : `delas med ${r.k}`) : r.k === 2 ? 'dubblas' : `blir ${r.k} gånger så stort`}, så nu är det ${opT(o)}.`); }
        add(P + nasta[1], 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
        if (!r.ned) add(P * r.k, 'halv', `${r.k === 2 ? 'dubblar' : 'multiplicerar'} hela talet ${m(P)}. Det är steget som ${r.k === 2 ? 'dubblas' : `blir ${r.k} gånger så stort`}.`);
        add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      } else if (r.t === 'hall') {
        add(P - o[1], 'hall', `går åt fel håll. Steget byter håll varje gång, och nu är det ${opT(o)}.`);
        add(P - forra[1], 'samma', `byter håll men låter steget vara lika stort. Det ska också bli ${r.s} större.`);
        add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Nu är det ${opT(o)}.`);
        add(P + (o[1] > 0 ? 1 : -1) * (Math.abs(o[1]) + r.s), 'mycket', `gör steget för stort. Nu är det ${opT(o)}.`);
      } else if (r.t === 'faktor') {
        add(gor(P, forra), 'samma', `räknar ${ord(forra)} en gång till. Nu är det ${ord(o)}.`);
        if (nasta[1] > 0) add(gor(P, nasta), 'mycket', `räknar ${ord(nasta)}. Nu är det ${ord(o)}.`);
        add(P + sist, 'raknesatt', `tar steget ${opT(['+', sist])} en gång till. Här är det ${ord(o)}.`);
        if (nasta[1] > 0) add(gor(gor(P, o), nasta), 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
      }
      if (form !== 'mitt' && !['steg', 'ganger', 'faktor'].includes(r.t)) add(gor(gor(P, o), nasta), 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
      slarv(P, o);
    }
    if (form === 'mitt' && r.t !== 'serier') add((P + x[g + 1]) / 2, 'mitten', `tar talet mitt emellan ${m(P)} och ${m(x[g + 1])}. Då blir stegen lika stora, och det är de inte här.`);
    if (form === 'mitt' && r.t === 'serier') { add((P + x[g + 1]) / 2, 'mitten', `tar talet mitt emellan grannarna. De hör till den andra serien.`); }
    // räknefel: tiotalet tappas bara där uträkningen faktiskt växlar, annars ett svar strax intill
    function nara(u) { const v = F + (F % 2 ? 2 : -2); ut.push({ v, typ: 'slarv', text: `${m(v)} är nära, men räkna igen: ${u}.` }); }
    function slarv(a, o) {
      const u = rakna(a, o), e = (y) => Math.abs(y) % 10;
      if (a >= 0 && F >= 0 && o[0] === '+' && o[1] > 0 && e(a) + e(o[1]) >= 10) add(F - 10, 'slarv', `tappar tiotalet när du räknar ihop. ${u}.`);
      else if (a >= 0 && F >= 0 && o[0] === '+' && o[1] < 0 && e(a) < e(o[1])) add(F + 10, 'slarv', `glömmer att du har lånat ett tiotal. ${u}.`);
      else if (a >= 0 && o[0] === '*' && e(a) * o[1] >= 10) add(F - 10, 'slarv', `tappar tiotalet när du multiplicerar. ${u}.`);
      else nara(u);
    }
    function slarv2() { const l = r.t === 'summa' ? x.slice(g - r.n, g) : []; if (r.t === 'skillnad' && F >= 0 && P >= 0 && x[g - 2] >= 0 && x[g - 2] % 10 < P % 10) add(F + 10, 'slarv', `glömmer att du har lånat ett tiotal. ${utr(r, x, g)}.`); else if (l.length && l.every((y) => y >= 0) && l.reduce((p, y) => p + (y % 10), 0) >= 10) add(F - 10, 'slarv', `tappar tiotalet när du räknar ihop. ${utr(r, x, g)}.`); else nara(utr(r, x, g)); }
    const sedda = new Set(); return ut.filter((e) => !sedda.has(e.v) && sedda.add(e.v));
  }

  // --------------------------------------------------------------------- bilden
  const BW = 66, BH = 62, G = 12, PAD = 8;
  const F1 = '#93A0EC', F2 = '#F4B98A', INK = '#1B2246', ORANGE = '#E8843C';
  const kl = (v) => Math.max(0, Math.min(1, v)), r1 = (v) => Math.round(v * 10) / 10;
  const fs = (t) => (t.length > 4 ? 19 : t.length > 3 ? 23 : 27);
  /** Tidslinjen: hur många delar varje steg har. */
  function tidslinje(q) { const B = q.bagar, a = B.filter((b) => !b.u).length, u = B.filter((b) => b.u).length; return { a: a, b: 2, c: u + 1, tot: a + 2 + u + 1 }; }
  /**
   * Raden som SVG. t = 0 till 1: 0 är frågan, 1 är hela facit. o.fyllt = egna tal i luckorna under frågan,
   * o.ditt = det egna svaret när det var fel, o.facit = visa bågar (platsen för dem finns då från början).
   */
  function rita(q, o = {}) {
    const n = q.rad.length, cols = Math.min(o.cols || n, n), rader = Math.ceil(n / cols), L = luckor(q), t = o.t || 0, fac = !!o.facit;
    const ser = q.sort === 'serier', summa = q.sort === 'summa' || q.sort === 'skillnad', pot = q.sort === 'potens', tva = q.andra, ditt = o.ditt || null;
    const OVER = !fac ? 6 : ser ? 50 : tva ? 84 : summa ? 44 : pot ? 38 : 52, UNDER = !fac ? (L.length > 1 ? 24 : 2) : ser ? 50 : summa ? 50 : 10, DU = fac && ditt ? 58 : 0;
    const RH = OVER + BH + UNDER, MEL = rader > 1 ? (fac ? 8 : 6) : 0, W = cols * BW + (cols - 1) * G + 2 * PAD, H = rader * RH + (rader - 1) * MEL + DU;
    const rr = (i) => Math.floor(i / cols), cx = (i) => PAD + (i % cols) * (BW + G) + BW / 2, dRad = DU ? rr(L.find((i, k) => ditt[k] !== q.facit[k]) ?? n - 1) : 99, ty = (i) => rr(i) * (RH + MEL) + OVER + (rr(i) > dRad ? DU : 0);
    const T = fac ? tidslinje(q) : { a: 0, b: 0, c: 0, tot: 1 }, nu = t * T.tot;
    let under = '', over = '';
    const B = fac ? q.bagar : [], kanda = B.filter((b) => !b.u), okanda = B.filter((b) => b.u);
    const pb = new Map(); kanda.forEach((b, i) => pb.set(b, kl(nu - i))); okanda.forEach((b, i) => pb.set(b, kl(nu - T.a - T.b - i)));
    const regelP = kl((nu - T.a) / T.b), svarP = kl(nu - T.a - T.b - okanda.length), aktiv = [...pb].find(([, p]) => p > 0 && p < 1);
    // luckan fylls när bågen in i den är ritad (sista luckan sist)
    const fylld = (i) => { if (!fac) return 0; const b = okanda.find((z) => z.t === i); return b ? kl((pb.get(b) - 0.75) * 4) : svarP; };
    const LIT = n > 5 && rader > 1 && cols < 5 ? 14 : cols > 4 && rader > 1 || n <= 5 ? 17 : 14; // läsbart också när bilden krymps på telefon
    const pill = (x, y, s, farg, p, stor = s.length > 5 ? 13.5 : LIT) => { if (p <= 0) return ''; const w = s.length * stor * 0.6 + 14; return `<g opacity="${r1(p)}"><rect x="${r1(x - w / 2)}" y="${r1(y - 11)}" width="${r1(w)}" height="22" rx="8" fill="${farg}"/><text x="${r1(x)}" y="${r1(y + 4.8)}" font-size="${stor}" text-anchor="middle" fill="${INK}">${s}</text></g>`; };
    const linje = (d, farg, p, w = 2.8) => (p <= 0 ? '' : `<path d="${d}" pathLength="1" fill="none" stroke="${farg}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${p >= 1 ? 'none' : `${r1(p * 100) / 100} 2`}"/>`);
    const spets = (x, y, ned, farg, p) => (p < 0.95 ? '' : `<path d="M${x - 5} ${y - 6 * ned}L${x} ${y}L${x + 5} ${y - 6 * ned}" fill="none" stroke="${farg}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`);
    const mitt = []; // pillernas platser, för andra raden bågar
    for (const b of B) {
      const p = pb.get(b), a = b.f[b.f.length - 1], z = b.t, farg = b.s === 1 ? F2 : F1;
      if (pot) { over += pill(cx(z), ty(z) - 19, b.x, F1, kl(p * 2)); continue; }
      if (summa) {
        const visas = t >= 1 ? z === L[L.length - 1] : p > 0 && (aktiv ? aktiv[0] === b : p >= 1 && b === (okanda.length && pb.get(okanda[0]) > 0 ? okanda.filter((q) => pb.get(q) > 0).pop() : kanda[kanda.length - 1]));
        // En uträkning i taget. När luckan är fylld står dess uträkning kvar, ruta 2 på en egen rad under.
        if (visas || (L.includes(z) && p >= 1)) {
          const stl = cols <= 4 ? 15.5 : rader > 1 || n <= 5 ? 19.5 : 17, hb = b.x.length * stl * 0.29 + 4, rad2 = b.u && z !== L[0];
          under += `<text x="${r1(Math.min(W - hb, Math.max(hb, cx(z))))}" y="${ty(z) + BH + (rad2 ? 41 : 19)}" font-size="${stl}" text-anchor="middle" fill="#F5F6FC" opacity="${r1(kl(p * 2))}">${b.x}</text>`;
        }
        if (visas) {
          const y = ty(a) - 10; let x0 = cx(b.f[0]) - 22, x1 = cx(a) + 22;
          if (rr(b.f[0]) !== rr(a)) x0 = Math.min(...b.f.filter((i) => rr(i) === rr(a)).map(cx)) - 22;
          over += linje(`M${x0} ${y}v-7h${x1 - x0}v7`, F1, kl(p * 2));
          b.f.filter((i) => rr(i) !== rr(a)).forEach((i) => (over += linje(`M${cx(i) - 22} ${ty(i) - 10}v-7h44v7`, F1, kl(p * 2))));
          const mx = (x0 + x1) / 2;
          if (rr(a) === rr(z)) over += linje(`M${mx} ${y - 7}C${mx} ${y - 34} ${cx(z)} ${y - 34} ${cx(z)} ${y + 5}`, F1, kl(p * 2 - 0.6)) + spets(cx(z), y + 5, 1, F1, p);
          else over += linje(`M${mx} ${y - 7}C${mx} ${y - 24} ${W - 14} ${y - 26} ${W - 2} ${y - 20}`, F1, kl(p * 2 - 0.4)) + linje(`M2 ${ty(z) - 28}Q${cx(z)} ${ty(z) - 34} ${cx(z)} ${ty(z) - 5}`, F1, kl(p * 2 - 1)) + spets(cx(z), ty(z) - 5, 1, F1, p);
        }
        continue;
      }
      const ned = b.s === 1, dir = ned ? 1 : -1, h = ser ? 38 : 38, ya = ned ? ty(a) + BH + 5 : ty(a) - 5, yz = ned ? ty(z) + BH + 5 : ty(z) - 5, xa = cx(a) + (ser ? 8 : 7), xz = cx(z) - (ser ? 8 : 7);
      if (rr(a) === rr(z)) {
        under += linje(`M${xa} ${ya}C${xa + 6} ${ya + dir * h} ${xz - 6} ${ya + dir * h} ${xz} ${yz}`, farg, p) + spets(xz, yz, -dir, farg, p);
        const px = (xa + xz) / 2, py = ya + dir * h * 0.75; over += pill(px, py, b.x, farg, kl(p * 2 - 0.8)); mitt.push([px, py, rr(a), p, b]);
      } else {
        const kant = W - 1, my = ya + dir * h * 0.75;
        under += linje(`M${xa} ${ya}C${xa + 4} ${ya + dir * h * 0.7} ${kant - 14} ${my} ${kant} ${my}`, farg, kl(p * 2)) + linje(`M1 ${yz + dir * h * 0.75}C14 ${yz + dir * h * 0.75} ${xz - 3} ${yz + dir * h * 0.6} ${xz} ${yz}`, farg, kl(p * 2 - 1)) + spets(xz, yz, -dir, farg, p);
        const w = b.x.length * 13.5 * 0.6 + 14, px = Math.min(ser ? (xa + kant) / 2 : cx(a) + BW / 2 - 2, W - w / 2); over += pill(px, my, b.x, farg, kl(p * 2 - 0.5)); mitt.push([px, my, rr(a), p, b]);
      }
    }
    // stegens egna steg
    if (tva && fac) for (let i = 0; i + 1 < mitt.length; i++) {
      const [x0, y0, ra, p0, b0] = mitt[i], [x1, , rb, p1, b1] = mitt[i + 1]; if (ra !== rb) continue;
      const kand = !b0.u && !b1.u, p = kand ? regelP : Math.min(p0, p1, regelP); if (p <= 0) continue;
      under += linje(`M${x0 + 4} ${y0 - 13}Q${(x0 + x1) / 2} ${y0 - 34} ${x1 - 4} ${y0 - 13}`, F2, p, 2.2);
      over += `<text x="${r1((x0 + x1) / 2)}" y="${y0 - 30}" font-size="13.5" text-anchor="middle" fill="${F2}" opacity="${r1(kl(p * 2 - 1))}">${tva[i]}</text>`;
    }
    // rutorna
    let rut = '';
    q.rad.forEach((v, i) => {
      const x = cx(i) - BW / 2, y = ty(i), k = L.indexOf(i);
      const ruta = (yta, kant, text, extra = '', ink = INK) => `<g ${extra}><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="13" fill="${kant}"/><rect x="${x}" y="${y}" width="${BW}" height="${BH - 5}" rx="13" fill="${yta}"/><text x="${cx(i)}" y="${r1(y + (BH - 5) / 2 + fs(text) * 0.36)}" font-size="${fs(text)}" text-anchor="middle" fill="${ink}">${text}</text></g>`;
      if (k < 0) {
        const kant = ser && fac && nu > 0 ? (i % 2 ? F2 : F1) : '#C3C9E6';
        rut += ruta('#FFFFFF', kant, m(v));
      } else {
        const p = fylld(i), eget = !fac && o.fyllt && o.fyllt[k] != null ? String(o.fyllt[k]).replace('-', '−') : null;
        const tom = `<rect x="${x + 1.5}" y="${y + 1.5}" width="${BW - 3}" height="${BH - 3}" rx="12" fill="#2B3470" stroke="${ORANGE}" stroke-width="3" ${eget ? '' : 'stroke-dasharray="7 6"'}/>`;
        rut += `<g data-lucka="${k}">` + (p < 1 ? tom + `<text x="${cx(i)}" y="${r1(y + BH / 2 + (eget ? fs(eget) : 28) * 0.36)}" font-size="${eget ? fs(eget) : 28}" text-anchor="middle" fill="#FFC79B">${eget ?? '?'}</text>` : '') + (p > 0 ? ruta('#D5F0DF', '#3FA071', m(q.facit[k]), `opacity="${r1(p)}"`) : '') + '</g>';
        if (!fac && L.length > 1) rut += `<text x="${cx(i)}" y="${y + BH + 18}" font-size="13" text-anchor="middle" fill="#FFC79B">ruta ${k + 1}</text>`;
        if (fac && ditt && ditt[k] !== q.facit[k]) {
          const yy = rr(i) * (RH + MEL) + RH + 4, s = m(ditt[k]), w = Math.min(74, Math.max(60, s.length * 11 + 36));
          const xx = Math.min(W - w - 2, Math.max(2, cx(i) - w / 2));
          rut += `<g><path d="M${cx(i)} ${ser || summa ? yy - 8 : y + BH + 3}V${yy}" stroke="#F0A39A" stroke-width="2.4" stroke-dasharray="4 4"/><rect x="${xx}" y="${yy}" width="${w}" height="34" rx="10" fill="#FBE6E3" stroke="#F0A39A" stroke-width="2.4"/><path d="M${xx + 10} ${yy + 12}l10 10m0 -10l-10 10" stroke="#8A2A22" stroke-width="2.6" stroke-linecap="round"/><text x="${xx + w / 2 + 9}" y="${yy + 23.5}" font-size="18" text-anchor="middle" fill="#8A2A22">${s}</text></g>`;
        }
      }
    });
    if (aktiv && nu > 0) { const z = aktiv[0].t; rut += `<rect x="${cx(z) - BW / 2 - 3}" y="${ty(z) - 3}" width="${BW + 6}" height="${BH + 6}" rx="16" fill="none" stroke="#FFC79B" stroke-width="2.6"/>`; }
    const las = q.rad.map((v, i) => (v === null ? (fac && t >= 1 ? `rätt svar ${m(q.facit[L.indexOf(i)])}` : L.length > 1 ? `tom ruta ${L.indexOf(i) + 1}` : 'tom ruta') : m(v))).join(', ');
    return `<svg viewBox="0 0 ${W} ${r1(H)}" role="img" aria-label="Talraden: ${las}" style="max-width:${Math.round(W * (o.skala || 1.18))}px" font-family="inherit" font-weight="800">${under}${rut}${over}</svg>`;
  }
  /** Hur länge ett steg spelas på smal skärm, i millisekunder. */
  function stegtid(q, s) { const k = q.bagar.filter((b) => !b.u).length, u = q.bagar.length - k; return s === 1 ? Math.max(1400, k * 480) : s === 2 ? 1500 : Math.max(1100, u * 650); }
  /**
   * Facit på smal skärm. Raden ser ut som i frågan: samma rutor på samma plats. Under den visas lösningen.
   * o.nu = 0 till 3: steg 1 är klart vid 1, steg 2 vid 2 och steg 3 vid 3.
   */
  function ritaSmal(q, o) {
    const n = q.rad.length, cols = Math.ceil(n / 2), L = luckor(q), P1 = kl(o.nu), P2 = kl(o.nu - 1), P3 = kl(o.nu - 2), par2 = L.length > 1;
    const ser = q.sort === 'serier', summa = q.sort === 'summa' || q.sort === 'skillnad', pot = q.sort === 'potens', grann = !ser && !summa && !pot, tva = q.andra;
    const W = cols * BW + (cols - 1) * G + 2 * PAD, f = W / 316, LAPP = par2 ? 24 : 2, OV = grann ? 46 : pot ? 32 : 6, KAN = grann ? 98 : pot ? LAPP + 32 : LAPP + 12;
    const rr = (i) => Math.floor(i / cols), cx = (i) => PAD + (i % cols) * (BW + G) + BW / 2, ty = (i) => OV + rr(i) * (BH + KAN);
    const kanda = q.bagar.filter((b) => !b.u), okanda = q.bagar.filter((b) => b.u), del = (lista, b, p) => kl(p * lista.length - lista.indexOf(b));
    const pb = (b) => (b.u ? del(okanda, b, P3) : del(kanda, b, ser ? P2 : P1));
    const fylld = (i) => { if (P3 >= 1) return 1; const b = okanda.find((z) => z.t === i); return b ? kl((pb(b) - 0.7) * 4) : kl((P3 - 0.85) * 7); };
    const linje = (d, farg, p, w = 2.8) => (p <= 0 ? '' : `<path d="${d}" pathLength="1" fill="none" stroke="${farg}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${p >= 1 ? 'none' : `${r1(p * 100) / 100} 2`}"/>`);
    const spets = (x, y, farg, p) => (p < 0.95 ? '' : `<path d="M${r1(x - 5)} ${r1(y - 6)}L${r1(x)} ${r1(y)}L${r1(x + 5)} ${r1(y - 6)}" fill="none" stroke="${farg}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`);
    const pill = (x, y, s, farg, p, stl = Math.min(18, 15 * f)) => { if (p <= 0) return ''; const w = s.length * stl * 0.6 + 13; return `<g opacity="${r1(p)}"><rect x="${r1(x - w / 2)}" y="${r1(y - 11)}" width="${r1(w)}" height="22" rx="8" fill="${farg}"/><text x="${r1(x)}" y="${r1(y + stl * 0.35)}" font-size="${r1(stl)}" text-anchor="middle" fill="${INK}">${s}</text></g>`; };
    const text = (x, y, s, stl, farg, p = 1, ank = 'middle') => (p <= 0 ? '' : `<text x="${r1(x)}" y="${r1(y)}" font-size="${r1(stl)}" text-anchor="${ank}" fill="${farg}" opacity="${r1(p)}">${s}</text>`);
    const ring = (i, farg, p) => (p <= 0 ? '' : `<rect data-ring x="${cx(i) - BW / 2 - 3.5}" y="${ty(i) - 3.5}" width="${BW + 7}" height="${BH + 7}" rx="16" fill="none" stroke="${farg}" stroke-width="3.4" opacity="${r1(p)}"/>`);
    let under = '', over = '', ner = '', H = ty(n - 1) + BH + LAPP + 2;

    // Stegen som turas om får varsin färg när regeln visas.
    const r = q.regel, antalTur = r.t === 'turas' ? r.ops.length : r.t === 'varannan' || r.t === 'hall' ? 2 : 1, TUR = [F1, F2, '#9ED8B4'];
    const tur = (i) => (antalTur > 1 && P2 > 0.35 ? TUR[i % antalTur] : F1);
    if (grann) for (const b of q.bagar) {
      const p = pb(b), a = b.f[0], z = b.t, farg = tur(a), pp = kl(p * 2 - 0.8); if (p <= 0) continue;
      if (rr(a) === rr(z)) {
        const xa = cx(a) + 8, xz = cx(z) - 8, y = ty(a) - 5;
        under += linje(`M${xa} ${y}C${xa + 6} ${y - 38} ${xz - 6} ${y - 38} ${xz} ${y}`, farg, p) + spets(xz, y, farg, p); over += pill((xa + xz) / 2, y - 28, b.x, farg, pp);
      } else { // radbytet: en hel pil ner till nästa rad
        const xa = cx(a) + 27, ya = ty(a) + BH + 3, xz = cx(z) - 16, yz = ty(z) - 5, ym = ty(a) + BH + 30;
        under += linje(`M${xa} ${ya}V${ym - 9}Q${xa} ${ym} ${xa - 9} ${ym}H${xz + 9}Q${xz} ${ym} ${xz} ${ym + 9}V${yz}`, farg, p) + spets(xz, yz, farg, p); over += pill(W / 2, ym, b.x, farg, pp);
      }
    }
    if (pot) for (const b of q.bagar) over += pill(cx(b.t), ty(b.t) - 17, b.x, F1, b.u ? pb(b) : del(kanda, b, P1), 13.5);

    // Det som växer eller krymper: stegen för sig, på en egen rad.
    if (grann && tva) {
      const s = q.bagar, k = s.length, d = Math.min(56, 300 / k), x = (i) => 158 + (i - (k - 1) / 2) * d, stl = Math.min(15, (d - 7) / (Math.max(...s.map((b) => b.x.length)) * 0.6)), y = 62;
      ner += text(158, 14, 'Så ändras stegen', 14, '#C9CFF0', kl(P2 * 4));
      s.forEach((b, i) => {
        const pi = b.u ? pb(b) : kl(P2 * 2.5 - i * 0.15), w = d - 5; if (pi > 0) ner += `<g opacity="${r1(pi)}"><rect x="${r1(x(i) - w / 2)}" y="${y - 12}" width="${r1(w)}" height="24" rx="8" fill="${F1}"/>${text(x(i), y + stl * 0.35, b.x, stl, INK)}</g>`;
        if (i) { const e = s[i - 1], p = b.u || e.u ? Math.min(b.u ? pb(b) : 1, e.u ? pb(e) : 1) * (P3 > 0 ? 1 : 0) : kl(P2 * 3 - 1.2 - i * 0.15); ner += linje(`M${r1(x(i - 1) + 3)} ${y - 15}Q${r1((x(i - 1) + x(i)) / 2)} ${y - 29} ${r1(x(i) - 3)} ${y - 15}`, F2, p, 2.2) + text((x(i - 1) + x(i)) / 2, y - 26, tva[i - 1], Math.min(13.5, (d - 4) / (tva[i - 1].length * 0.6)), F2, kl(p * 2 - 1)); }
      });
      H += 78 * f + 8;
    }
    // Två serier: var och en på en egen rad under, från vänster till höger.
    if (ser) {
      const x = hela(q); [0, 1].forEach((s) => {
        const idx = q.rad.map((_, i) => i).filter((i) => i % 2 === s), farg = s ? F2 : F1, d = 62, bw = 52, bh = 36, y = 50 + s * 98, px = (j) => 158 + (j - (idx.length - 1) / 2) * d, syn = kl(P1 * 2.2 - s * 1.1);
        ner += text(px(0) - bw / 2, y - 38, s ? 'Andra serien' : 'Första serien', 14, farg, kl(syn * 4), 'start');
        idx.forEach((i, j) => {
          const k = L.indexOf(i), p = kl(syn * idx.length - j), ff = k >= 0 ? fylld(i) : 0, t = k < 0 ? m(x[i]) : ff > 0.5 ? m(x[i]) : '?', X = px(j) - bw / 2; if (p <= 0) return;
          ner += `<g opacity="${r1(p)}">` + (k >= 0 && ff <= 0.5 ? `<rect x="${X + 1.5}" y="${y + 1.5}" width="${bw - 3}" height="${bh - 3}" rx="9" fill="#2B3470" stroke="${ORANGE}" stroke-width="2.6" stroke-dasharray="6 5"/>` : `<rect x="${X}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${k >= 0 ? '#3FA071' : farg}"/><rect x="${X}" y="${y}" width="${bw}" height="${bh - 4}" rx="10" fill="${k >= 0 ? '#D5F0DF' : '#fff'}"/>`) + text(px(j), y + 23.5, t, t.length > 3 ? 17 : 20, k >= 0 && ff <= 0.5 ? '#FFC79B' : INK) + '</g>';
        });
        q.bagar.filter((b) => b.s === s).forEach((b) => { const p = pb(b), j = idx.indexOf(b.t), xa = px(j - 1) + 7, xz = px(j) - 7, y0 = y - 4; ner += linje(`M${xa} ${y0}C${xa + 5} ${y0 - 24} ${xz - 5} ${y0 - 24} ${xz} ${y0}`, farg, p, 2.5) + spets(xz, y0, farg, p) + pill((xa + xz) / 2, y0 - 17, b.x, farg, kl(p * 2 - 0.8), 13.5); });
        // samma serie lyser upp i raden medan den läses
        if (syn > 0 && syn < 1) idx.forEach((i, j) => (over += ring(i, farg, kl(syn * idx.length - j))));
      });
      H += 190 * f + 6;
    }
    // Summa och skillnad: räkningen skrivs ut, och talen som används får en ring.
    if (summa) {
      const x = hela(q), visa = kanda.slice(0, 2), sv = okanda.filter((b) => L.includes(b.t)), nyss = P3 > 0 ? sv : visa, pp = P3 > 0 ? P3 : P1;
      const rader = nyss.map((b) => `${b.x} = ${m(x[b.t])}`), langst = Math.max(...[...visa, ...sv].map((b) => `${b.x} = ${m(x[b.t])}`.length)), stl = Math.min(21, 300 / ((langst + (par2 ? 8 : 0)) * 0.55));
      nyss.forEach((b, i) => {
        const p = kl(pp * nyss.length - i), aktiv = pp < 1 ? p > 0 && p < 1 : i === nyss.length - 1; if (p <= 0) return;
        ner += text(158, 24 + i * 32, (P3 > 0 && par2 ? `Ruta ${L.indexOf(b.t) + 1}: ` : '') + rader[i], stl, aktiv ? '#fff' : '#B9C0E6', kl(p * 3));
        if (aktiv) { b.f.forEach((k) => (over += ring(k, F1, kl(p * 3)))); over += ring(b.t, F2, kl(p * 3 - 1)); }
      });
      H += 66 * f + 8;
    }

    let rut = '';
    q.rad.forEach((v, i) => {
      const x = cx(i) - BW / 2, y = ty(i), k = L.indexOf(i);
      const ruta = (yta, kant, s, extra = '') => `<g ${extra}><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="13" fill="${kant}"/><rect x="${x}" y="${y}" width="${BW}" height="${BH - 5}" rx="13" fill="${yta}"/><text x="${cx(i)}" y="${r1(y + (BH - 5) / 2 + fs(s) * 0.36)}" font-size="${fs(s)}" text-anchor="middle" fill="${INK}">${s}</text></g>`;
      if (k < 0) { rut += ruta('#FFFFFF', ser && P1 > (i % 2 ? 0.5 : 0) ? (i % 2 ? F2 : F1) : '#C3C9E6', m(v)); return; }
      const p = fylld(i);
      rut += `<g data-lucka="${k}">` + (p < 1 ? `<rect x="${x + 1.5}" y="${y + 1.5}" width="${BW - 3}" height="${BH - 3}" rx="12" fill="#2B3470" stroke="${ORANGE}" stroke-width="3" stroke-dasharray="7 6"/><text x="${cx(i)}" y="${r1(y + BH / 2 + 10)}" font-size="28" text-anchor="middle" fill="#FFC79B">?</text>` : '') + (p > 0 ? ruta('#D5F0DF', '#3FA071', m(q.facit[k]), `opacity="${r1(p)}"`) : '') + '</g>';
      if (par2) rut += text(cx(i), y + BH + 18, `ruta ${k + 1}`, 13 * Math.max(1, Math.min(1.2, f)), '#FFC79B');
    });
    const las = q.rad.map((v, i) => (v === null ? (P3 >= 1 ? `rätt svar ${m(q.facit[L.indexOf(i)])}` : par2 ? `tom ruta ${L.indexOf(i) + 1}` : 'tom ruta') : m(v))).join(', ');
    return `<svg data-smal viewBox="0 0 ${W} ${r1(H)}" role="img" aria-label="Talraden: ${las}" style="max-width:${Math.round(W * 1.18)}px" font-family="inherit" font-weight="800">${under}${rut}${over}${ner ? `<g transform="translate(0 ${r1(ty(n - 1) + BH + LAPP + 8)}) scale(${r1(f * 1000) / 1000})">${ner}</g>` : ''}</svg>`;
  }
  /** Allt klienten behöver för att visa facit (skickas av servern efter svaret). */
  function facitbild(q) { const x = hela(q); return { ...q, bagar: bagar(q, x), andra: andra(q) }; }

  return { SORT, FEL, serOp, m, rad, op, opT, gor, bagar, andra, regeltext, forklara, tips, felFor, luckor, hela, rita, ritaSmal, stegtid, facitbild, tidslinje, utr };
});
