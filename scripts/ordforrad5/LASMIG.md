# Ordförrådets bank, version 5

900 uppgifter, 300 per nivå, i fyra former: synonym, motsatsord, ord i mening och ordpar.

- `ord/*.txt` är källan. Rätta alltid där, aldrig i `src/lib/ordforradV1/v5/bank-*.json`. Radformatet står i `SKRIVBRIEF.md`.
- `behallna.json` är de 184 frågor som är kvar från den gamla banken. De har samma id, svar och ordning som förut, så att gamla resultat stämmer. Betydelser och exempel är omskrivna på enkel svenska.
- `node scripts/ordforrad5/gen.cjs` bygger bankfilerna.
- `node scripts/ordforrad5/kontroll.cjs [mapp med Folkets lexikon]` ska ge 0 fel. Den stoppar dubbletter, fel antal svar, betydelser i fel form och ord som står med facit i en publik artikel (`src/lib/artikelfigurer/ordforrad.json`).

Id:n följer ordningen i filerna. Byt en rad på plats, eller lägg nya sist. Tas en rad bort pekar äldre genomgångar fel.

När en fråga har ändrats: låt någon som inte ser facit svara på den, och jämför. Alla uppgifter är lästa så (december 2026).
