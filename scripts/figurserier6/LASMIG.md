# Figurserierna, bankversion 6

900 frågor i `src/lib/figurserierV1/bank6.json`: tre nivåer, sex frågeformer
(härnäst, lucka i raden, lägg ihop, bryter mönstret, hör inte ihop, bygg själv).

- `motor.cjs` är källan: ritning, regler, frågor, förklaringar och feltexter.
  `src/lib/figurserierV1/f6/ritare.ts` och `f6/motor.ts` är samma kod delad i en
  del för webbläsaren (ingen regel) och en del för servern. De är gjorda ur
  motor.cjs och ändras aldrig för hand. `version6.test.ts` jämför bilder och
  texter för alla 900 frågor, så en avvikelse syns direkt.
- `losare.cjs` löser varje fråga utan att känna regeln: exakt ett svar ska gå att försvara.
- `lika.cjs` ger frågor som liknar varandra samma nyckel. Gruppen står i `g` och
  urvalet lägger aldrig två ur samma grupp i samma test (`urval6.ts`).
- `gen-fler.cjs`, `blandning.cjs` och `kontroll.cjs` byggde och granskade banken.
- `artiklar.cjs` är artiklarnas egna uppgifter. De visas med facit och får aldrig
  finnas i banken: `node scripts/figurserier6/artiklar.cjs`.
