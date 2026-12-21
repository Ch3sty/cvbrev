/**
 * Varje tabell i en artikel får ramen runt sig (2026-12-21).
 *
 * Artikelsidans stilar (innehall.css) ritar tabellramen på två sätt. Står
 * tabellen i <div className="overflow-x-auto"> är diven ramen och skrollar i
 * sidled, och tabellen är display: table med full bredd. Står tabellen ensam
 * blir tabellen själv ramen med display: block för att kunna skrolla, och då
 * krymper raderna till innehållet: rubrikraden och raderna slutar vid kanske
 * 70 procent och resten av ramen blir tom.
 *
 * Insticket lägger den fungerande diven runt varje tabell som saknar den, när
 * MDX-filen läses. Texten och tabellinnehållet rörs inte. Tabeller som redan
 * står i en sådan div lämnas som de är, så att ingen får dubbel ram. Bara
 * tabeller som ska vara fulla i bredd (w-full eller min-w-full) får ramen;
 * de små rutnäten i uppgifterna (aon-cut-e-test) behåller sin egen bredd.
 */

type Attribut = { type: string; name?: string; value?: unknown }
type Nod = { type: string; name?: string | null; attributes?: Attribut[]; children?: Nod[] }

const klass = (n: Nod): string => {
  const a = n.attributes?.find((x) => x.type === 'mdxJsxAttribute' && (x.name === 'className' || x.name === 'class'))
  return typeof a?.value === 'string' ? a.value : ''
}

const arTabell = (n: Nod) => n.type === 'mdxJsxFlowElement' && n.name === 'table' && /(^|\s)(min-)?w-full(\s|$)/.test(klass(n))
const arRam = (n: Nod) => n.type === 'mdxJsxFlowElement' && n.name === 'div' && /(^|\s)overflow-x-auto(\s|$)/.test(klass(n))

const ram = (tabell: Nod): Nod => ({
  type: 'mdxJsxFlowElement',
  name: 'div',
  attributes: [{ type: 'mdxJsxAttribute', name: 'className', value: 'overflow-x-auto my-6' }],
  children: [tabell],
})

function ga(n: Nod): void {
  if (!n.children) return
  if (arRam(n)) {
    for (const c of n.children) if (!arTabell(c)) ga(c)
    return
  }
  n.children = n.children.map((c) => {
    if (arTabell(c)) return ram(c)
    ga(c)
    return c
  })
}

export default function remarkTabellram() {
  return (trad: Nod) => {
    ga(trad)
  }
}
