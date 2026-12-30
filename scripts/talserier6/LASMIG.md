# Talserierna, bankversion 6

- `gen.cjs` bygger banken (900 frågor), `kontroll.cjs` prövar den: exakt ett svar, feltexterna, dubbletter, gissning. Kör båda i en egen tom mapp med de fyra filerna, aldrig här: de skriver `bank-<nivå>.json`, `gamla.json` och `rapport.json` i mappen de körs från.
- `losare.cjs` letar andra regler som passar raden. `motor.cjs` är reglerna och bilden i en fil.
- Appen använder `src/lib/talserierV1/m6/` och `bank6.json`. `version6.test.ts` jämför dem med `motor.cjs`, fråga för fråga, så att texterna som prövades är de som visas.
