/* Rättningen. Räknar ut vilka villkor ett svar bryter mot, ur frågans formella form.
   Samma funktion ska köras på servern. Här i skissen ligger den i sidan. */
var DED_ORDNING = {
  fore: function (a, b) { return a < b; }, direkt: function (a, b) { return b === a + 1; }, granne: function (a, b) { return Math.abs(a - b) === 1; }, ejgranne: function (a, b) { return Math.abs(a - b) > 1; },
  enmellan: function (a, b) { return Math.abs(a - b) === 2; }, mellan: function (a, c, b) { return a < c && c < b; }
};
function brutnaVillkor(q, v) {
  var ut = [], D = q.data;
  if (q.sort === 'tid') {
    var L = D.langd, val = D.valfria || [], fri = function (p, a, b) { if (a < 0 || b > 18) return false; for (var i = a; i < b; i++) if (D.kal[p][i] === '1') return false; return true; };
    if (!D.personer.every(function (_, i) { return val.indexOf(i) >= 0 || fri(i, v, v + L); })) ut.push(1);
    q.formell.forEach(function (f, i) {
      var d = f.d, ok = { tidigast: function () { return v >= d; }, senast: function () { return v + L <= d; }, hel: function () { return v % 2 === 0; }, lunch: function () { return v + L <= 8 || v >= 10; }, fore: function () { return fri(d, v - 1, v); }, efter: function () { return fri(d, v + L, v + L + 1); }, minst: function () { return fri(d[0], v, v + L) || fri(d[1], v, v + L); }, om_em: function () { return v < 8 || fri(d, v, v + L); } }[f.typ]();
      if (!ok) ut.push(i + 2);
    }); return ut;
  }
  if (q.sort === 'sortera') { return v.map(function (b, i) { return b === q.ratt[i] ? -1 : i; }).filter(function (i) { return i >= 0; }); }
  q.formell.forEach(function (f, i) {
    var x = f.x, a = v[x[0]], b = v[x[1]], k = f.k, ok = true;
    if (q.sort === 'ordna' || q.sort === 'mojligt') { var n = D.saker.length; ok = f.typ === 'plats' ? a === k : f.typ === 'ejplats' ? a !== k : f.typ === 'ande' ? a === 0 || a === n - 1 : f.typ === 'tva' ? a < 2 : f.typ === 'tvasist' ? a >= n - 2 : DED_ORDNING[f.typ].apply(null, x.map(function (y) { return v[y]; })); }
    if (q.sort === 'schema') { var la = D.langd[x[0]], lb = D.langd[x[1]]; ok = { senast: function () { return a + la <= k; }, tidigast: function () { return a >= k; }, fore: function () { return a + la <= b; }, direkt: function () { return a + la === b; }, gap: function () { return (a < b ? b - a - la : a - b - lb) >= k; }, slutar_vid: function () { return a + la === k; }, borjar_vid: function () { return a === k; }, inte_efter: function () { return a !== k; }, fm: function () { return a + la <= 8; }, em: function () { return a >= 10; }, forst: function () { return a === 0; }, sist: function () { return a + la === 18; } }[f.typ](); }
    if (q.sort === 'placera') { var K = D.kol, r = function (p) { return p < K ? 0 : 1; }, c = function (p) { return p % K; }; ok = { bredvid: r(a) === r(b) && Math.abs(a - b) === 1, ejbredvid: !(r(a) === r(b) && Math.abs(a - b) === 1), samma: r(a) === r(b), olika: r(a) !== r(b), mitt: c(a) === c(b) && r(a) !== r(b), ejmitt: !(c(a) === c(b) && r(a) !== r(b)), ande: c(a) === (k ? K - 1 : 0), ejande: c(a) !== (k ? K - 1 : 0), sida: r(a) === k, mitten: c(a) > 0 && c(a) < K - 1 }[f.typ]; }
    if (q.sort === 'para') { var p = f.p || [], N = D.personer.length;
      if (f.typ === 'fore' || f.typ === 'dfore') { var nar = v.slice(N), u = f.m === 1 ? a : p[0], w = f.m === 2 ? a : f.m === 1 ? p[0] : p[1], tu = nar.indexOf(u), tw = nar.indexOf(w); ok = u !== w && (f.typ === 'dfore' ? tw === tu + 1 : tu < tw); }
      else ok = { ar: a === p[0], inte: a !== p[0], kopp: a === b, ejkopp: a !== b, varken: p.indexOf(a) < 0, antingen: a === p[0] || b === p[0] }[f.typ]; }
    if (!ok) ut.push(i + 1);
  }); return ut;
}
if (typeof module !== 'undefined') module.exports = brutnaVillkor;
