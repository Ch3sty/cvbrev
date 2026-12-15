# Personlighetstestets migreringar, 2026-12

## 20261216090000_personlighet_resultat (P1)

- **Körd:** 2026-12-15 cirka 15:35 UTC mot produktionen (jobbcoach, projekt mnlrpfidyzuaxxlftruf, kontrollerat med get_project_url) via Supabase-MCP:ns `apply_migration`, namn `personlighet_resultat`. Svar: `{"success": true}`.
- **Mandat:** ägarens beställning av hela svepet och det stående jaet för prodmigreringar. Strikt additiv: fyra nullbara kolumner, ett index, två nya tabeller med RLS och utan policies. Inga drops, inga ändrade rader, inga ändrade policies, inga nya funktioner. Rollbackkommentaren i filen skickades inte med.
- **Före:** 71 rader i personality_test_sessions, 0 av de nya kolumnerna, inga av tabellerna.
- **Efter:** 71 rader, 0 rader med värde i någon ny kolumn (gamla sessioner oförändrade), personality_norms 0 rader, personality_shares 0 rader, RLS på båda, 0 policies.
- Den gamla koden i produktionen läser inte kolumnerna och påverkas inte. Den nya koden kräver migreringen (den väljer `test_version` och `snabbtest_token`), så migreringen ska alltid ligga före deployen, vilket den nu gör.
