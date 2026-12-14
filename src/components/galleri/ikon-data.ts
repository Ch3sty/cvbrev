/**
 * Ikonfamiljen i gallerisystemet (skissen docs/design/skiss-gallerisystem-2026-12-14.html,
 * del A): tio branschikoner och 23 yrkesillustrationer. 48-rutnät, 2,5 px linje
 * med runda ändar och en fylld yta (klassen f) i sidans ljusa ton; klassen v
 * är vit fyllning. Ritas inline (GalleriIkon) och av scripts/galleri/yrkeskort-bilder.ts.
 * Ren data, klientsäker.
 */

export type BranschIkon = "vard" | "tech" | "industri" | "ekonomi" | "service" | "logistik" | "utbildning" | "offentlig" | "hantverk" | "student"

/** Branschikonerna, nyckel som i skissen. */
export const BRANSCH_IKONER: Record<BranschIkon, string> = {
  "vard": "<path class=\"f\" d=\"M24 40s-15-8.6-15-19.4A8.4 8.4 0 0 1 24 15.2a8.4 8.4 0 0 1 15 5.4C39 31.4 24 40 24 40z\"/><path d=\"M24 40s-15-8.6-15-19.4A8.4 8.4 0 0 1 24 15.2a8.4 8.4 0 0 1 15 5.4C39 31.4 24 40 24 40z\"/><path d=\"M24 21v10M19 26h10\"/>",
  "tech": "<rect class=\"f\" x=\"10\" y=\"11\" width=\"28\" height=\"20\" rx=\"3\"/><rect x=\"10\" y=\"11\" width=\"28\" height=\"20\" rx=\"3\"/><path d=\"M5 37h38\"/><path d=\"M20 17.5l-4 3.5 4 3.5M28 17.5l4 3.5-4 3.5\"/>",
  "industri": "<circle class=\"f\" cx=\"24\" cy=\"24\" r=\"11\"/><circle cx=\"24\" cy=\"24\" r=\"11\"/><circle cx=\"24\" cy=\"24\" r=\"4.5\"/><path d=\"M35 24h5M31.8 31.8l3.5 3.5M24 35v5M16.2 31.8l-3.5 3.5M13 24H8M16.2 16.2l-3.5-3.5M24 13V8M31.8 16.2l3.5-3.5\" stroke-width=\"3.6\"/>",
  "ekonomi": "<rect class=\"f\" x=\"29\" y=\"13\" width=\"8\" height=\"25\" rx=\"1.5\"/><rect x=\"11\" y=\"26\" width=\"8\" height=\"12\" rx=\"1.5\"/><rect x=\"20\" y=\"19\" width=\"8\" height=\"19\" rx=\"1.5\"/><rect x=\"29\" y=\"13\" width=\"8\" height=\"25\" rx=\"1.5\"/><path d=\"M7 38h34\"/>",
  "service": "<path class=\"f\" d=\"M11 18h26l-2 21H13z\"/><path d=\"M11 18h26l-2 21H13z\"/><path d=\"M18.5 18v-3.5a5.5 5.5 0 0 1 11 0V18\"/><path d=\"M19 25a5 5 0 0 0 10 0\"/>",
  "logistik": "<path class=\"f\" d=\"M24 8l15 7.5-15 7.5-15-7.5z\"/><path d=\"M24 8l15 7.5v17L24 40 9 32.5v-17z\"/><path d=\"M9 15.5L24 23l15-7.5M24 23v17\"/><path d=\"M16.5 11.8l15 7.5\"/>",
  "utbildning": "<path class=\"f\" d=\"M24 14c-4-3-10-4-16-3v24c6-1 12 0 16 3z\"/><path d=\"M24 14c-4-3-10-4-16-3v24c6-1 12 0 16 3 4-3 10-4 16-3V11c-6-1-12 0-16 3z\"/><path d=\"M24 14v24\"/>",
  "offentlig": "<rect x=\"12\" y=\"10\" width=\"24\" height=\"30\" rx=\"3\"/><rect class=\"f\" x=\"18\" y=\"7\" width=\"12\" height=\"6\" rx=\"2\"/><rect x=\"18\" y=\"7\" width=\"12\" height=\"6\" rx=\"2\"/><path d=\"M17.5 21h13M17.5 27h13M17.5 33h7\"/>",
  "hantverk": "<path class=\"f\" d=\"M20 39V29h8v10z\"/><path d=\"M8 23L24 10l16 13\"/><path d=\"M12.5 20v19h23V20\"/><path d=\"M20 39V29h8v10\"/>",
  "student": "<path class=\"f\" d=\"M4 19l20-9 20 9-20 9z\"/><path d=\"M4 19l20-9 20 9-20 9z\"/><path d=\"M13 23.5V31c0 3 5 5.5 11 5.5S35 34 35 31v-7.5\"/><path d=\"M40 21v9\"/>"
}

/** Yrkesillustrationerna, nyckel = yrkets slug (servitris står för servitris-restaurangbitrade). */
export const YRKES_IKONER: Record<string, string> = {
  "lakare": "<path d=\"M12 7h4M26 7h4\"/><path d=\"M14 7v9a7 7 0 0 0 14 0V7\"/><path d=\"M21 23v5a8.5 8.5 0 0 0 17 0v-2.5\"/><circle class=\"f\" cx=\"38\" cy=\"20.5\" r=\"5\"/><circle cx=\"38\" cy=\"20.5\" r=\"5\"/>",
  "sjukskoterska": "<g transform=\"rotate(45 24 24)\"><rect class=\"f\" x=\"19\" y=\"13\" width=\"10\" height=\"19\" rx=\"1.5\"/><rect x=\"19\" y=\"13\" width=\"10\" height=\"19\" rx=\"1.5\"/><path d=\"M15.5 13h17M24 13V6M19.5 6h9M24 32v10M19 19h4.5M19 25h4.5\"/></g>",
  "underskoterska": "<circle class=\"f\" cx=\"19\" cy=\"31\" r=\"9\"/><circle cx=\"19\" cy=\"31\" r=\"9\"/><circle cx=\"19\" cy=\"31\" r=\"2\"/><path d=\"M11 8l3 15h14l5 11h5\"/><path d=\"M13 15h11\"/><circle class=\"v\" cx=\"37\" cy=\"38.5\" r=\"2.5\"/><circle cx=\"37\" cy=\"38.5\" r=\"2.5\"/>",
  "personlig-assistent": "<circle class=\"f\" cx=\"16\" cy=\"15\" r=\"5.5\"/><circle cx=\"16\" cy=\"15\" r=\"5.5\"/><circle cx=\"32.5\" cy=\"17\" r=\"4.5\"/><path d=\"M6 39v-3.5a10 10 0 0 1 20 0V39\"/><path d=\"M24.5 31.5a8 8 0 0 1 16 2.5V39\"/><path d=\"M20 30.5l5 3.5\"/>",
  "forskollarare": "<rect class=\"f\" x=\"7\" y=\"25\" width=\"15\" height=\"15\" rx=\"2\"/><rect x=\"7\" y=\"25\" width=\"15\" height=\"15\" rx=\"2\"/><rect x=\"26\" y=\"25\" width=\"15\" height=\"15\" rx=\"2\"/><rect x=\"16.5\" y=\"8\" width=\"15\" height=\"15\" rx=\"2\" transform=\"rotate(9 24 15.5)\"/><path d=\"M29.5 36.5l4-8 4 8M31 33.5h5\"/><circle cx=\"14.5\" cy=\"32.5\" r=\"2.5\"/>",
  "larare": "<rect class=\"f\" x=\"6\" y=\"8\" width=\"36\" height=\"23\" rx=\"2\"/><rect x=\"6\" y=\"8\" width=\"36\" height=\"23\" rx=\"2\"/><path d=\"M12 15.5h12M12 22h8\"/><path d=\"M28 23l4-7 3 5 2-3\"/><path d=\"M17 31l-4 9M31 31l4 9\"/>",
  "butikssaljare": "<path class=\"f\" d=\"M10 8h12l18 18-14 14L8 22V10a2 2 0 0 1 2-2z\"/><path d=\"M10 8h12l18 18-14 14L8 22V10a2 2 0 0 1 2-2z\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/><path d=\"M22 27l7-7\"/>",
  "kassorska": "<rect class=\"f\" x=\"13\" y=\"7\" width=\"15\" height=\"9\" rx=\"1.5\"/><rect x=\"13\" y=\"7\" width=\"15\" height=\"9\" rx=\"1.5\"/><path d=\"M20.5 16v4\"/><path d=\"M8 20h32l-2 11H10z\"/><rect x=\"5\" y=\"31\" width=\"38\" height=\"9\" rx=\"2\"/><path d=\"M15 25.5h2M22.5 25.5h2M30 25.5h2M19 35.5h10\"/>",
  "kock": "<path class=\"f\" d=\"M14 28h20v10H14z\"/><path d=\"M14 28h20v10H14zM14 33h20\"/><path d=\"M14 28c-5 0-8-3.6-8-7.6a7 7 0 0 1 9.2-6.6 9 9 0 0 1 17.6 0A7 7 0 0 1 42 20.4c0 4-3 7.6-8 7.6\"/>",
  "barista": "<path class=\"f\" d=\"M9 21h24v7a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 28z\"/><path d=\"M9 21h24v7a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 28z\"/><path d=\"M33 24h3a4.5 4.5 0 0 1 0 9h-4\"/><path d=\"M16 7c-2.4 3 2.4 5 0 9M24 7c-2.4 3 2.4 5 0 9\"/><path d=\"M6 42h30\"/>",
  "servitris": "<circle cx=\"28\" cy=\"25\" r=\"12\"/><circle class=\"f\" cx=\"28\" cy=\"25\" r=\"7\"/><circle cx=\"28\" cy=\"25\" r=\"7\"/><path d=\"M7 8v8a3.5 3.5 0 0 0 7 0V8M10.5 8v32\"/>",
  "receptionist": "<path class=\"f\" d=\"M10 33a14 14 0 0 1 28 0z\"/><path d=\"M10 33a14 14 0 0 1 28 0z\"/><path d=\"M5 33h38v5H5z\"/><path d=\"M24 19v-4M20 14h8\"/><path d=\"M15.5 28a9 9 0 0 1 5-5\"/>",
  "kundtjanst": "<path d=\"M10 27v-3a14 14 0 0 1 28 0v3\"/><rect class=\"f\" x=\"6\" y=\"24\" width=\"8\" height=\"12\" rx=\"3.5\"/><rect x=\"6\" y=\"24\" width=\"8\" height=\"12\" rx=\"3.5\"/><rect x=\"34\" y=\"24\" width=\"8\" height=\"12\" rx=\"3.5\"/><path d=\"M38 36c0 4-4 6-10 6h-3\"/><circle cx=\"23\" cy=\"42\" r=\"1.5\"/>",
  "lokalvardare": "<path class=\"f\" d=\"M10 22h24l-3 18H13z\"/><path d=\"M10 22h24l-3 18H13z\"/><path d=\"M13 22a9 9 0 0 1 18 0\"/><path d=\"M40 5L30 33\"/><path d=\"M27 31l7 3 2 5\"/>",
  "lagerarbetare": "<rect class=\"f\" x=\"8\" y=\"19\" width=\"15\" height=\"14\" rx=\"1\"/><rect x=\"8\" y=\"19\" width=\"15\" height=\"14\" rx=\"1\"/><rect x=\"25\" y=\"19\" width=\"15\" height=\"14\" rx=\"1\"/><rect x=\"16.5\" y=\"5\" width=\"15\" height=\"14\" rx=\"1\"/><path d=\"M13.5 19v4M32.5 19v4M22 5v4M5 33h38M7 33v6M24 33v6M41 33v6M5 39h38\"/>",
  "truckforare": "<path class=\"f\" d=\"M7 22h18v12H7z\"/><path d=\"M7 34V22h18v12\"/><path d=\"M9 22l1.5-11h10L25 22\"/><path d=\"M31 6v31h12\"/><path d=\"M25 26h6\"/><circle class=\"v\" cx=\"12\" cy=\"36.5\" r=\"4.5\"/><circle cx=\"12\" cy=\"36.5\" r=\"4.5\"/><circle class=\"v\" cx=\"22.5\" cy=\"37\" r=\"3.5\"/><circle cx=\"22.5\" cy=\"37\" r=\"3.5\"/>",
  "chauffor": "<rect class=\"f\" x=\"4\" y=\"12\" width=\"24\" height=\"20\" rx=\"2\"/><rect x=\"4\" y=\"12\" width=\"24\" height=\"20\" rx=\"2\"/><path d=\"M28 18h7.5l7 7.5V32H28z\"/><path d=\"M31 21v5h7\"/><circle class=\"v\" cx=\"12\" cy=\"34\" r=\"4.5\"/><circle cx=\"12\" cy=\"34\" r=\"4.5\"/><circle class=\"v\" cx=\"35\" cy=\"34\" r=\"4.5\"/><circle cx=\"35\" cy=\"34\" r=\"4.5\"/>",
  "logistiker": "<path d=\"M5 12l11-4 16 5 11-4v27l-11 4-16-5-11 4z\"/><path d=\"M16 8v27M32 13v27\"/><path class=\"f\" d=\"M24 32s-6-5.6-6-10.5a6 6 0 0 1 12 0C30 26.4 24 32 24 32z\"/><path d=\"M24 32s-6-5.6-6-10.5a6 6 0 0 1 12 0C30 26.4 24 32 24 32z\"/><circle cx=\"24\" cy=\"21.5\" r=\"2\"/>",
  "systemutvecklare": "<rect class=\"f\" x=\"5\" y=\"9\" width=\"38\" height=\"8\" rx=\"3\"/><rect x=\"5\" y=\"9\" width=\"38\" height=\"30\" rx=\"3\"/><path d=\"M5 17h38\"/><path d=\"M13 24l5 4-5 4M22 32h10\"/><circle cx=\"10\" cy=\"13\" r=\".6\"/><circle cx=\"14\" cy=\"13\" r=\".6\"/>",
  "ekonomiassistent": "<rect x=\"10\" y=\"5\" width=\"28\" height=\"38\" rx=\"3\"/><rect class=\"f\" x=\"14.5\" y=\"9.5\" width=\"19\" height=\"9\" rx=\"1.5\"/><rect x=\"14.5\" y=\"9.5\" width=\"19\" height=\"9\" rx=\"1.5\"/><path d=\"M16.5 25h1M24 25h1M31.5 25h0M16.5 31h1M24 31h1M16.5 37h1M24 37h1M31.5 30v8\" stroke-width=\"3.4\"/>",
  "elektriker": "<path class=\"f\" d=\"M27 4L11 27h11l-3 17 18-24H26z\"/><path d=\"M27 4L11 27h11l-3 17 18-24H26z\"/>",
  "snickare": "<path d=\"M27 19L9 37a3.2 3.2 0 0 0 4.5 4.5L31.5 23.5\"/><path class=\"f\" d=\"M21 13l7-7c4 0 8 1.5 11 4.5l-2.5 2.5-3-1L30 16l4 4-4 4z\"/><path d=\"M21 13l7-7c4 0 8 1.5 11 4.5l-2.5 2.5-3-1L30 16l4 4-4 4z\"/>",
  "handlaggare": "<path class=\"f\" d=\"M8 33h32v7H8z\"/><path d=\"M8 33h32v7H8z\"/><path d=\"M13 33v-4h22v4\"/><path d=\"M20 29v-8h8v8\"/><circle cx=\"24\" cy=\"14\" r=\"6\"/>"
}
