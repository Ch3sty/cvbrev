{
const T = Tarning, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lugn = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Stor = (t) => t[0].toUpperCase() + t.slice(1);

/** Genomgången: två tärningar, metodens steg och vridningen. Samma del används i facit och i exemplet. */
function genomgang(el, a, b, A, B, { auto = true } = {}) {
  const nat = Array.isArray(a) ? a : null; // en utvikt tärning viks ihop i stället för att vridas
  const f = nat ? T.forklaraNat(nat, b, B) : T.forklara(a, b, A, B), m = nat ? { Q: f.Q, kropp: T.vikIhop(nat) } : T.rorelse(a, b), VERB = nat ? 'Vik ihop' : 'Vrid';
  const lika = Object.fromEntries(f.gemensamma.map((s) => [s, 'lika']));
  // när vridningen är klar: vilka synliga sidor krockar med den andra tärningen?
  const krock = T.krockar(m.kropp, m.Q, b), gissad = m.kropp.some((x) => x.gissad);
  el.innerHTML = `<div class="gen"><div class="brade"><div class="scen"><div class="rad"><figure><div data-a></div><figcaption>${Stor(A)}</figcaption></figure><figure><div data-b></div><figcaption>${Stor(B)}</figcaption></figure></div></div>
    <div class="styr"><button type="button" data-spela>${VERB}</button><input type="range" min="0" max="100" value="0" aria-label="${VERB} ${A}"></div>${gissad ? '<p class="not">Bleka symboler är sidor som ingen av bilderna visar. De är bara exempel.</p>' : ''}</div>
    <div><ol class="steg">${f.steg.map(([r, t], i) => `<li><button type="button" data-steg="${i}" aria-pressed="false"><b>${r}</b><span>${t}</span></button></li>`).join('')}</ol><p class="slut ${f.lika ? 'ja' : 'nej'}">${f.slut}</p></div></div>`;
  const ra = $('[data-a]', el), rb = $('[data-b]', el), dra = $('input', el), knapp = $('[data-spela]', el); let t = 0, ram = 0;
  const BAGE = '<path d="M50 44.5A7.5 7.5 0 1 1 42.9 49.6" fill="none" stroke="#E8590C" stroke-width="2.4" stroke-linecap="round"/><path d="M39.8 51.6L43 48.2L46 52" fill="none" stroke="#E8590C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  const rita = (ton, extra = '') => {
    const slut = t > 0.995, tx = slut ? { ...ton, ...krock } : ton;
    ra.innerHTML = T.svg((nat ? T.ritaVikning(nat, m.Q, t, tx) : T.rita(m.kropp, T.delvis(m.Q, t), tx)) + (t || nat ? '' : extra), nat ? 'Utvikt tärning' : T.beskriv(a));
    rb.innerHTML = T.svg(T.rita(T.iKropp(b, T.I), T.I, tx) + extra, T.beskriv(b));
    dra.value = Math.round(t * 100); knapp.textContent = slut ? VERB + ' igen' : VERB;
  };
  const valj = (i) => $$('[data-steg]', el).forEach((k) => k.setAttribute('aria-pressed', String(+k.dataset.steg === i)));
  const spela = () => { cancelAnimationFrame(ram); valj(-1); if (lugn) { t = 1; return rita(lika); } const s = performance.now(), tid = nat ? 2600 : 1900; const g = (nu) => { const x = Math.min(1, Math.max(0, (nu - s) / tid)); t = x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; rita(lika); if (x < 1 && el.isConnected) ram = requestAnimationFrame(g); }; ram = requestAnimationFrame(g); };
  knapp.onclick = spela;
  dra.oninput = () => { cancelAnimationFrame(ram); valj(-1); t = dra.value / 100; rita(lika); };
  $$('[data-steg]', el).forEach((k) => (k.onclick = () => {
    cancelAnimationFrame(ram); const i = +k.dataset.steg; valj(i); t = nat ? 1 : 0;
    if (nat) rita(lika, i === 1 ? BAGE : '');
    else if (i === 1) rita({ ...lika, ...(f.steg.length === 2 && !f.lika ? Object.fromEntries(f.brott.map((s) => [s, 'fel'])) : {}) }, f.gemensamma.length > 1 ? BAGE : '');
    else rita(i === 2 && !f.lika ? { ...lika, ...Object.fromEntries(f.brott.map((s) => [s, 'fel'])) } : lika);
  }));
  // dra i tärningen
  const fig = $('.scen figure', el); let x0 = null, t0 = 0;
  fig.onpointerdown = (e) => { x0 = e.clientX; t0 = t; fig.setPointerCapture(e.pointerId); cancelAnimationFrame(ram); };
  fig.onpointermove = (e) => { if (x0 === null) return; t = Math.max(0, Math.min(1, t0 + (e.clientX - x0) / 180)); valj(-1); rita(lika); };
  fig.onpointerup = fig.onpointercancel = () => (x0 = null);
  rita(lika); if (auto) spela();
}

// ------------------------------------------------------------- provet
const NIVA = { grund: 'Grund', avancerad: 'Avancerad', expert: 'Expert' }, FORMAT = { A: 'Två tärningar', B: 'Tre tärningar', C: 'Fyra svar', D: 'Utvikt' };
const FEM = ['1 och 2', '2 och 3', '1 och 3', 'Alla kan vara lika', 'Alla är olika'];
const TYP = { ordning: 'Ordningen runt hörnet', riktning: 'Riktningen', plats: 'Samma plats, fel sida', 'motstående': 'Motstående sidor' };
let niva = 'grund', format = 'A', nr = {}, logg = [];
/** Vad man missar: varje besvarad fråga räknas på de fel den innehåller. */
function oversikt() {
  if (!logg.length) return;
  const rader = Object.entries(TYP).map(([k, namn]) => { const l = logg.filter((x) => x.typ.includes(k)); return [namn, l.filter((x) => x.ratt).length, l.length]; }).filter((r) => r[2]);
  $('#missar').innerHTML = `<h3>Så går det för dig</h3><div class="mal">${[['Alla frågor', logg.filter((x) => x.ratt).length, logg.length], ...rader].map(([n, r, a]) => `<span>${n}</span><i><u style="width:${(r / a) * 100}%"></u></i><b>${r} av ${a}</b>`).join('')}</div>`;
}
const prov = $('#prov');
function visa() {
  const lista = BANK.filter((q) => q.niva === niva && q.format === format), nk = niva + format, i = (nr[nk] ?? 0) % lista.length, q = lista[i];
  const D = q.format === 'D', C = q.format === 'C' || D, V = C ? [q.ref] : q.v;
  const knappar = (o, vald, d) => Object.entries(o).map(([k, t]) => `<button type="button" data-${d}="${k}" aria-pressed="${k === vald}">${t}</button>`).join('');
  prov.innerHTML = `<div class="val"><div role="group" aria-label="Nivå">${knappar(NIVA, niva, 'niva')}</div><div role="group" aria-label="Frågeform">${knappar(FORMAT, format, 'format')}</div></div>
   <div class="brade"><div class="rad">${D ? `<figure class="nat">${T.svg(T.rita2d(q.nat), 'Utvikt tärning med ' + q.nat.map((c) => T.BEST[c[2]]).join(', '))}</figure>` : V.map((v, k) => `<figure>${T.ritaVy(v, {}, T.beskriv(v))}${V.length > 1 ? `<figcaption>${k + 1}</figcaption>` : ''}</figure>`).join('')}</div></div>
   <h3 class="fraga" tabindex="-1">${D ? 'Vilken tärning får du när du viker ihop den?' : C ? 'Vilken tärning kan vara samma som den här?' : V.length === 2 ? 'Kan tärningarna vara lika?' : 'Vilka tärningar kan vara lika?'}</h3>
   <div class="under"><p class="regel">${D ? 'Mönstret är på utsidan.' : 'Varje tärning har sex olika symboler. Du ser tre av dem.'}</p><button type="button" class="led">Ledtråd</button></div>
   <div class="svar ${C ? 't' : V.length === 2 ? 'tva' : 'fem'}">${(C ? q.v : V.length === 2 ? ['Lika', 'Olika'] : FEM).map((s, k) => `<button type="button" data-svar="${k}">${C ? T.ritaVy(s, {}, T.beskriv(s)) + 'ABCD'[k] : s}</button>`).join('')}</div><div data-facit></div>`;
  $$('[data-niva]', prov).forEach((b) => (b.onclick = () => { niva = b.dataset.niva; visa(); $(`[data-niva=${niva}]`, prov).focus(); }));
  $$('[data-format]', prov).forEach((b) => (b.onclick = () => { format = b.dataset.format; visa(); $(`[data-format=${format}]`, prov).focus(); }));
  // ledtråden: första steget i metoden, utan att svaret avslöjas
  $('.led', prov).onclick = (e) => {
    const sym = D ? [] : T.SIDOR.map((x) => V[0][x][0]).filter((s) => (C ? q.v : V.slice(1)).every((v) => T.SIDOR.some((x) => v[x][0] === s))), ton = Object.fromEntries(sym.map((s) => [s, 'lika']));
    if (!D) $$('.brade .rad svg', prov).forEach((s, k) => (s.outerHTML = T.ritaVy(V[k], ton, T.beskriv(V[k]))));
    if (C && !D) $$('[data-svar] svg', prov).forEach((s, k) => (s.outerHTML = T.ritaVy(q.v[k], ton, T.beskriv(q.v[k]))));
    $('.regel', prov).textContent = D ? 'Börja med motstående sidor. Två rutor i rad med en ruta emellan hamnar mittemot varandra och syns aldrig samtidigt.' : sym.length ? 'Orange symboler finns på alla tärningar. Börja där och jämför grannarna.' : 'Ingen symbol finns på alla tärningar. Jämför dem två och två.';
    e.currentTarget.hidden = true;
  };
  $$('[data-svar]', prov).forEach((b) => (b.onclick = () => {
    const s = +b.dataset.svar, ratt = s === q.svar; $('.led', prov).hidden = true; logg.push({ ratt, typ: q.typ }); oversikt();
    $$('[data-svar]', prov).forEach((x) => { x.disabled = true; if (+x.dataset.svar === q.svar) x.classList.add('ratt'); else if (x === b) x.classList.add('fel'); });
    const par = C ? q.v.map((v, k) => [D ? q.nat : q.ref, v, D ? 'utvikt' : 'den första', `alternativ ${'ABCD'[k]}`, `Alternativ ${'ABCD'[k]}`]) : V.length === 2 ? [[V[0], V[1], 'tärning 1', 'tärning 2', '']] : [[0, 1], [1, 2], [0, 2]].map(([x, y]) => [V[x], V[y], `tärning ${x + 1}`, `tärning ${y + 1}`, `${x + 1} och ${y + 1}`]);
    const start = C ? s : V.length === 2 ? 0 : q.svar < 3 ? q.svar : s < 3 ? s : 0;
    const F = $('[data-facit]', prov);
    F.innerHTML = `<div class="dom" role="status"><b>${ratt ? 'Rätt svar' : `Fel. Rätt svar är ${C ? 'ABCD'[q.svar] : V.length === 2 ? ['lika', 'olika'][q.svar] : FEM[q.svar].toLowerCase()}`}</b><button type="button" class="nasta">Nästa fråga</button></div>
      ${par.length > 1 ? `<div class="flik" role="group" aria-label="Jämför">${par.map((p, k) => `<button type="button" data-par="${k}" aria-pressed="${k === start}">${p[4]}: ${D ? (k === q.svar ? 'rätt' : 'fel') : T.kanVara(p[0], p[1]) ? 'kan vara lika' : 'olika'}</button>`).join('')}</div>` : '<div style="height:16px"></div>'}<div data-gen></div>`;
    const G = $('[data-gen]', F); genomgang(G, ...par[start].slice(0, 4));
    $$('[data-par]', F).forEach((k) => (k.onclick = () => { $$('[data-par]', F).forEach((z) => z.setAttribute('aria-pressed', String(z === k))); genomgang(G, ...par[+k.dataset.par].slice(0, 4)); }));
    $('.nasta', F).onclick = () => { nr[nk] = i + 1; visa(); $('.fraga', prov).focus({ preventScroll: true }); prov.scrollIntoView({ behavior: lugn ? 'auto' : 'smooth', block: 'start' }); };
  }));
}
visa();

// ------------------------------------------------- exemplet före första frågan
const exA = { t: ['pil', 3], r: ['ring', 0], l: ['kvadrat', 0] };
const exKropp = [...T.iKropp(exA, T.I), { n: [0, 0, -1], s: 'kors', upp: [1, 0, 0] }, { n: [1, 0, 0], s: 'triangel', upp: [0, 0, 1] }, { n: [0, 1, 0], s: 'prick', upp: [0, 0, 1] }];
const exQ = T.VRIDNINGAR.filter((Q) => T.gemensamma(exA, T.vy(exKropp, Q)).join() === 'pil,ring')[0];
genomgang($('#exempel'), exA, T.vy(exKropp, exQ), 'tärning 1', 'tärning 2', { auto: false });

// utvikt tärning
const natQ = BANK.find((q) => q.format === 'D' && q.niva === 'grund' && T.SIDOR.some((s) => T.RIKTADE.has(q.v[q.svar][s][0])));
genomgang($('#natet'), natQ.nat, natQ.v[natQ.svar], 'utvikt', 'rätt tärning', { auto: false });

// samma expertfråga som i dag, med den nya genomgången
genomgang($('#samma'), SAMMA[0], SAMMA[1], 'den första', 'alternativ A', { auto: false });
}
