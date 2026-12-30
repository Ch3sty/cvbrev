# Artefakterna för testtyperna (2026-12-30)

Före och efter för åtta testtyper. Artefakterna är privata och öppnas av ägaren. Källfilerna (banker, generatorer, kontroller, planer) ligger på grenen `feat/testtyper-lyft` i `docs/design/testtyper-lyft-2026-12-30/<typ>/`.

| Testtyp | Artefakt | Läge |
|---|---|---|
| Matriser | https://claude.ai/artifact/6wxLeWuBfXojAPAx3zM6rz | Införd överallt 2026-12-30: träning, Nivåkollen, övningsprov, vanliga test och fria provet |
| Figurserier | https://claude.ai/artifact/GmyVTs5gj9zPkRLbLJyBhU | Väntar på ägaren |
| Deduktivt | https://claude.ai/artifact/FZBKaBjDp3CFfSJKNc8kvc | Väntar på ägaren |
| Talserier | https://claude.ai/artifact/RNzEr3XHevqj9fBbPpNDoy | Väntar på ägaren |
| Verbalt | https://claude.ai/artifact/6zy3J6ZhbRXeM4JhMAhVJ5 | Väntar på ägaren |
| Ordförråd | https://claude.ai/artifact/Gjj6jYwDuJY42v3mqfC676 | Väntar på ägaren |
| Numeriskt | https://claude.ai/artifact/TNzYHYVChg3aq8VfXC97cb | Väntar på ägaren |
| Kroppar | https://claude.ai/artifact/DBSTMxeQMPW8jU2W7P33WZ | Väntar på ägaren |

## Matriserna: att göra senare

- Räkna om `src/data/prov-utfall.json` och siffrorna i `logiska-tester.mdx` på version 4 när minst några hundra har gjort det nya provet. Ändra då också texterna som säger att siffrorna gäller den förra omgången.
- Jämförelsen med andra börjar om av sig själv: 25 slutförda test per nivå, 200 för det fria provet.

Tillbaka: sätt `BANK_VERSION = 3` och `TRANINGSVERSION = 7` i `selectQuestions.v7.ts`. Låt bankfilerna ligga kvar, påbörjade test läser dem.
