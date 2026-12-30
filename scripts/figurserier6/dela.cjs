// Delar motor.cjs i ritningen (webbläsaren) och reglerna (servern).
// node scripts/figurserier6/dela.cjs, från repots rot. version6.test.ts jämför resultatet med motor.cjs.
const fs=require('fs');const src=fs.readFileSync('scripts/figurserier6/motor.cjs','utf8').split(/\r?\n/);
const ix=(re,fran=0)=>{const i=src.findIndex((l,n)=>n>=fran&&re.test(l));if(i<0)throw re;return i};
const start=ix(/const mod = \(a, n\)/), v0=ix(/^  const V = \{/), v1=ix(/^  \};/,v0), slut=ix(/^  return \{ PERM/);
const huvud=src.slice(start,v0), varld=src.slice(v0+1,v1), rest=src.slice(v1+1,slut);
// världarna: namn+del till motorn, rita+giltig till ritaren
const R=[],M=[];for(const l of varld){if(/^    \w+: \{/.test(l)){R.push(l.replace(/ \/\/.*/,''));M.push(l.replace(/ \/\/.*/,''))}else if(/^      namn:/.test(l))M.push(l);else if(/^    \},?$/.test(l)){R.push(l);M.push(l)}else R.push(l)}
const rs=rest.findIndex(l=>/Figuren som svg/.test(l)), re=rest.findIndex(l=>/^  const giltig = /.test(l));
const dela=s=>s.map(l=>l.replace(/^  /,''));
const BITAR=({huvud:dela(huvud),R,M,rest:dela(rest),rs,re});
const b=BITAR;
const H=b.huvud.join('\n').replace(/\n\/\/ -+ .*$/gm,'').replace(/^const (vink|PERM|FORM|FORMNAMN|FORMBEST|FYLL|VRIDNAMN|PLUR|TARN|STR)\b/gm,'export const $1').replace('const mod = (a, n) => ((a % n) + n) % n, f1 =','export const mod = (a, n) => ((a % n) + n) % n;\nconst f1 =').replace(/^const cyk = /m,'export const cyk = ').replace(/^const fyllkat/m,'export const fyllkat');
const topp=(namn,text)=>`// @ts-nocheck\n/* eslint-disable */\n// src/lib/figurserierV1/f6/${namn}\n${text}\n`;
let rita=topp('ritare.ts',`// Ritningen av figurserierna i bankversion 6. Skriven av
// scripts/figurserier6/dela.cjs ur motor.cjs, ändra där och inte här.
// Får ligga i klienten: här finns varken frågor, regler eller rätt svar.
// Skrivna typer finns i rita.ts.`)+`
${H}

/** Världarna: rita(val, S, G) där S(k) ger delens värde och G(k, svg) lägger svg i delens grupp. */
const V = {
${b.R.map(l=>l.replace(/^  /,'')).join('\n').replace(/^  (\w+): \{\n(?=  \},)/gm,'')}
};

/** Figuren som svg-innehåll. ton: delen som lyfts, bara: de delar som visas. */
export function ritaInre(w, val, k, s, o = {}) {
  const S = (x) => { const i = k.indexOf(x); return i < 0 ? undefined : s[i]; };
  const G = (x, svg) => { const ks = Array.isArray(x) ? x : [x]; if (o.ton === undefined && !o.bara) return \`<g>\${svg}</g>\`; const h = o.ton !== undefined && ks.includes(k[o.ton]), syns = o.bara && ks.every((y) => k.indexOf(y) < 0 || o.bara.includes(k.indexOf(y))); return \`<g class="\${h ? 'ton' : o.bara ? (syns ? '' : 'bort') : 'dim'}">\${svg}</g>\`; };
  return V[w].rita(val, S, G);
}
/** Går värdena att rita ihop? Två delar får till exempel inte stå på samma plats. */
export const giltigt = (w, val, k, s) => !V[w].giltig || V[w].giltig(val, (x) => { const i = k.indexOf(x); return i < 0 ? undefined : s[i]; });
`;
const kvar=[...b.rest.slice(0,b.rs),...b.rest.slice(b.re+1)].join('\n');
let motorUt=topp('motor.ts',`// Reglerna och texterna till figurserierna i bankversion 6. Skriven av
// scripts/figurserier6/dela.cjs ur motor.cjs, ändra där och inte här.
// Bara serverkod: här finns reglerna. Genomgången byggs i genomgang.ts.`)+`
import { mod, PERM, FORMNAMN, FORMBEST, FYLL, VRIDNAMN, PLUR, cyk, lin, kat, fyllkat } from './ritare'

/** Vad varje del heter och vilka värden den kan ha. */
const V = {
${b.M.map(l=>l.replace(/^  /,'')).join('\n')}
};
${kvar}
export { FORMAT, REL, OPT, TAL, St, HALL, varde, meta, lage, regeltext, feltext, forklara, varfor, fraga, rorelse, tecken, vdtext }
`;
fs.writeFileSync('src/lib/figurserierV1/f6/ritare.ts',rita);fs.writeFileSync('src/lib/figurserierV1/f6/motor.ts',motorUt);
