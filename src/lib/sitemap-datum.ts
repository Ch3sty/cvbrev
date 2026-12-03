// Datumet som sitemapen anger som lastModified för en artikel eller insikt.
// Frontmatterns `updated` är senaste innehållsändringen och går före `date`
// (samma regel som dateModified i artikelns schema). Ett ogiltigt datum eller
// ett datum efter `nu` hoppas över, så att Google aldrig får ett datum i
// framtiden. Finns inget giltigt datum alls utelämnas lastModified.

type Datumfalt = string | Date | undefined | null;

function giltigtDatum(varde: Datumfalt, nu: Date): Date | undefined {
  if (varde === undefined || varde === null || varde === '') return undefined;
  // gray-matter gör om ett ociterat YAML-datum till ett Date-objekt.
  const datum = varde instanceof Date ? new Date(varde.getTime()) : new Date(varde);
  if (Number.isNaN(datum.getTime())) return undefined;
  if (datum.getTime() > nu.getTime()) return undefined;
  return datum;
}

export function senastAndrad(
  falt: { date?: Datumfalt; updated?: Datumfalt },
  nu: Date = new Date(),
): Date | undefined {
  return giltigtDatum(falt.updated, nu) ?? giltigtDatum(falt.date, nu);
}
