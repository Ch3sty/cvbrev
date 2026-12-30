# Artefakterna för testtyperna (2026-12-30)

Före och efter för åtta testtyper. Artefakterna är privata och öppnas av ägaren. Källfilerna (banker, generatorer, kontroller, planer) ligger på grenen `feat/testtyper-lyft` i `docs/design/testtyper-lyft-2026-12-30/<typ>/`.

| Testtyp | Artefakt | Läge |
|---|---|---|
| Matriser | https://claude.ai/artifact/6wxLeWuBfXojAPAx3zM6rz | Godkänd. Träning, Nivåkollen och övningsprov: införd 2026-12-30. Vanliga test och fria provet: 2027-01-06 |
| Figurserier | https://claude.ai/artifact/GmyVTs5gj9zPkRLbLJyBhU | Väntar på ägaren |
| Deduktivt | https://claude.ai/artifact/FZBKaBjDp3CFfSJKNc8kvc | Väntar på ägaren |
| Talserier | https://claude.ai/artifact/RNzEr3XHevqj9fBbPpNDoy | Väntar på ägaren |
| Verbalt | https://claude.ai/artifact/6zy3J6ZhbRXeM4JhMAhVJ5 | Väntar på ägaren |
| Ordförråd | https://claude.ai/artifact/Gjj6jYwDuJY42v3mqfC676 | Väntar på ägaren |
| Numeriskt | https://claude.ai/artifact/TNzYHYVChg3aq8VfXC97cb | Väntar på ägaren |
| Kroppar | https://claude.ai/artifact/DBSTMxeQMPW8jU2W7P33WZ | Väntar på ägaren |

## Matriserna: steget den 6 januari 2027

Version 4 för de vanliga testen och det fria provet är byggd och testad men avstängd.

1. Sätt `BANK_VERSION = 4` i `src/lib/logicTestV7/selectQuestions.v7.ts`. Artiklarnas fasta första uppgift följer med i samma deploy.
2. Uppdatera `ProvUtfall` (versionen och texten om antalet uppgifter) och testerna som räknar med version 3: `m8.test.ts`, `traningsversion.test.ts`, `prov-utfall.test.tsx`.
3. Läs igenom sidorna om det fria provet: det går då från två lätta till en svår uppgift.
4. Jämförelsen med andra börjar om av sig själv och visas först vid 25 slutförda test.

Tillbaka: sätt `BANK_VERSION = 3` (och `TRANINGSVERSION = 7` för träningen). Låt bankfilerna ligga kvar, påbörjade test läser dem.
