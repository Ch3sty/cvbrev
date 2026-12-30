# Kroppar och platta figurer, bankversion 8

900 uppgifter i nio sorter, 300 per nivå. Kör i den här mappen:

1. `node gen.cjs` bygger `arb/fore-lage/ny-<nivå>.json`. Antal per sort och nivå står i `antal.json`.
2. `node lagen.cjs` vrider kroppar där en kloss nästan är dold och skriver `ny-<nivå>.json`.
3. `node kontroll.cjs` löser varje uppgift med egen kod och skriver `rapport.json`. 0 fel krävs.
4. `node till-sajten.cjs` skriver `src/lib/spatialV1/kropp8/bank-<nivå>.json`.

`motor.js` läser sajtens motor, så att det som kontrolleras är det som visas.
