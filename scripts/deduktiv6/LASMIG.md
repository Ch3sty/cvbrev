# Deduktivt, bankversion 6

758 frågor: 675 nya och 83 behållna ur tidigare versioner med tydligare fråga och svar.

- `kalla/bank-<nivå>.json` är den godkända banken och är fryst. `gen.cjs` ger inte exakt samma frågor varje gång och skriver därför bara över den med `SKRIV_BANK=1`.
- `node scripts/deduktiv6/gen.cjs` gör om artiklarnas egna uppgifter (`kalla/artiklar.json`).
- `node scripts/deduktiv6/bygg.cjs` skriver `src/lib/deduktivV1/bank6.json` och `src/lib/artikelfigurer/deduktiv6.json`.
- `node scripts/deduktiv6/kontroll.cjs` läser frågornas text, räknar upp alla lösningar och jämför med facit. Ska visa 0 fel.
- `valj-behallna.cjs` väljer vilka äldre frågor som står kvar.

Rättningen på sajten (`src/lib/deduktivV1/d6/svar.ts`) och `bedom.cjs` ska säga samma sak, det vaktas av `version6.test.ts`.
Ändra aldrig ett id som finns: sparade svar pekar på det.
