# Den verbala banken, version 5

225 texter och 900 uppgifter: grund 75 texter, avancerad 75, expert 47 textpar och 28 texter med flerval.

- `kalla/*.txt` är källan. Rätta alltid där, aldrig i `src/lib/verbalV5/bank-*.json`.
- `node scripts/verbal5/gen.cjs` bygger bankfilerna. ` ¶ ` i källan blir ett nytt stycke och tusental får hårt mellanslag.
- `node scripts/verbal5/kontroll.cjs` ska ge 0 fel. Den räknar uppgifter och svar och prövar hur långt man kommer på att gissa utan att läsa texten.

Id:n följer ordningen i filerna. Lägg nya texter sist. Tas en text bort eller flyttas pekar äldre genomgångar fel.

Raden för en uppgift, med fält skilda av `|`:

`svar | sort | påstående med [de avgörande orden] | ställe i texten ;; ställe 2 | förklaring`

Svar: S sant, F falskt, G går inte att avgöra. Q är en flervalsfråga med fyra rader under, `+` för rätt svar och `-` för fel, var och en med sin förklaring. Ställena måste stå ordagrant i texten.

När en text har ändrats: låt någon som inte ser facit svara på uppgifterna, och jämför. Alla uppgifter är blindlästa så (december 2026). Ett tjugotal meningar putsades språkligt efteråt, utan att svaren ändrades.
