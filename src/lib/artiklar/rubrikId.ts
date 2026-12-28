/**
 * Uttryckligt id på en rubrik i MDX (omtaget av testklustret, plan v3 avsnitt
 * 4.2): en H2 som tar emot en 301 eller har visningar på sin hopplänk ska ha
 * ett stabilt id som inte räknas fram ur rubriktexten.
 *
 *   ## Adaptive Matrigma: så fungerar testet på 12 minuter [#adaptive-matrigma]
 *
 * Suffixet tas bort ur den synliga rubriken och ur innehållsförteckningen.
 * MDX läser [#id] som vanlig text (ingen länkdefinition), så syntaxen kan
 * inte fälla bygget. Klamrar ({#id}) går inte, de är uttryck i MDX.
 * Rubriker utan suffix får id som förut, ur texten.
 */

const SUFFIX = /\s*\[#([a-z0-9][a-z0-9-]*)\]\s*$/

export function delaRubrik(text: string): { text: string; id: string | null } {
  const m = text.match(SUFFIX)
  if (!m) return { text, id: null }
  return { text: text.slice(0, m.index).trimEnd(), id: m[1] }
}

/** Rubrikens id ur texten, som artikelsidan alltid har räknat fram det. */
export function idUrText(text: string, reserv: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[åä]/g, 'a')
      .replace(/ö/g, 'o')
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || reserv
  )
}

/**
 * Barnen till en h2 eller h3 i MDX: suffixet står i sista textbiten. Ger
 * barnen utan suffix och id:t, eller barnen orörda och null.
 */
export function rubrikBarn(children: unknown): { children: unknown; id: string | null } {
  if (typeof children === 'string') {
    const d = delaRubrik(children)
    return { children: d.text, id: d.id }
  }
  if (Array.isArray(children) && children.length > 0) {
    const sista = children[children.length - 1]
    if (typeof sista === 'string') {
      const d = delaRubrik(sista)
      if (d.id) return { children: [...children.slice(0, -1), d.text], id: d.id }
    }
  }
  return { children, id: null }
}
