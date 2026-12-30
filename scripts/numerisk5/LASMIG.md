# Den numeriska banken, underlagsversion 6

180 underlag och 900 frågor: 60 underlag med fem frågor var på grund, avancerad och expert.

- `kalla/*.txt` är källan. Rätta alltid där, aldrig i `src/lib/numeriskV6/bank-*.json`.
- `node scripts/numerisk5/gen.cjs` räknar ut facit, felsvar och steg och skriver bankfilerna.
- `node scripts/numerisk5/kontroll.cjs` ska ge 0 fel. Den räknar om svaren på egen hand (`losare.cjs`), och prövar om ett underlag avslöjar talet som saknas eller om svaren går att gissa.
- `demo.txt` är exempel som får visas med facit. De finns aldrig i testen.

Sex svarssätt: v välj ett av fem, w peka ut, s skriv talet, f fyll i en tom ruta, t ställ in en stapel eller del, r sätt i ordning. Svaret sparas som en text: alternativets bokstav (v, w), talet gånger hundra (s, f, t) eller en etta följd av radernas platser (r). Se `src/lib/numeriskV6/kod.ts`.

Id:n följer ordningen i filerna. Lägg nya underlag sist. Tas ett bort eller flyttas pekar äldre genomgångar fel.

När en fråga har ändrats: låt någon som inte ser facit räkna den, och jämför. Alla delar av banken är blindlösta så (december 2026).
