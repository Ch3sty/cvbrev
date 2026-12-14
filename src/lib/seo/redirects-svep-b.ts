/**
 * Spår B i SEO-svepet december 2026 (docs/seo-avstamning-2026-12-14.md, 4.2,
 * 5.1 och 5.7 punkt 2): yrkessidornas permanenta omdirigeringar. next.config.ts
 * läser listan. Alla går i ett hopp till slutmålet, utan kedjor.
 *
 *  1. Varje /cv-mallar/{yrke} slås ihop med /cv-exempel/{yrke}, där mallsidans
 *     innehåll nu står. Listan är explicit: /cv-mallar/enkla, /foto, /word och
 *     /prova är egna sidor och står inte här. Pilotens fem (saljare,
 *     butikssaljare, barnskotare, ingenjor, larare) omdirigeras sedan
 *     2026-11-17 i next.config.ts och står inte heller här.
 *  2. Synonymerna slås ihop till den sida som datan pekar ut (5.1):
 *     hemtjänst till hemtjänstpersonal, kundtjänst till kundtjänstmedarbetare
 *     och CV för städare till lokalvårdare (brevet för städare omdirigeras
 *     redan i next.config.ts).
 */
import type { SvepOmdirigering } from './svep-typer'

/** Yrkesmallsidorna och deras exempelsida. Synonymerna går direkt till slutmålet. */
const CV_MALLAR_TILL_EXEMPEL: [string, string][] = [
  ['lakare', 'lakare'],
  ['specialistsjukskoterska', 'specialistsjukskoterska'],
  ['barnmorska', 'barnmorska'],
  ['fysioterapeut', 'fysioterapeut'],
  ['sjukskoterska', 'sjukskoterska'],
  ['underskoterska', 'underskoterska'],
  ['vardbitrade', 'vardbitrade'],
  ['hemtjanst', 'hemtjanstpersonal'],
  ['hemtjanstpersonal', 'hemtjanstpersonal'],
  ['personlig-assistent', 'personlig-assistent'],
  ['psykolog', 'psykolog'],
  ['kurator', 'kurator'],
  ['boendestod', 'boendestod'],
  ['vardadministrator', 'vardadministrator'],
  ['forskollarare', 'forskollarare'],
  ['grundskollarare', 'grundskollarare'],
  ['specialpedagog', 'specialpedagog'],
  ['elevassistent', 'elevassistent'],
  ['fritidspedagog', 'fritidspedagog'],
  ['fritidsledare', 'fritidsledare'],
  ['student', 'student'],
  ['butiksbitrade', 'butiksbitrade'],
  ['butikschef', 'butikschef'],
  ['kassorska', 'kassorska'],
  ['kundtjanstmedarbetare', 'kundtjanstmedarbetare'],
  ['kundtjanst', 'kundtjanstmedarbetare'],
  ['hotellvard', 'hotellvard'],
  ['receptionist', 'receptionist'],
  ['kundradgivare', 'kundradgivare'],
  ['lagerarbetare', 'lagerarbetare'],
  ['truckforare', 'truckforare'],
  ['logistiker', 'logistiker'],
  ['lagerchef', 'lagerchef'],
  ['terminalarbetare', 'terminalarbetare'],
  ['logistikassistent', 'logistikassistent'],
  ['fastighetsskotare', 'fastighetsskotare'],
  ['servicemedarbetare', 'servicemedarbetare'],
  ['lokalvardare', 'lokalvardare'],
  ['kock', 'kock'],
  ['bartender', 'bartender'],
  ['konditor', 'konditor'],
  ['barista', 'barista'],
  ['servitris-restaurangbitrade', 'servitris-restaurangbitrade'],
  ['koksbitrade', 'koksbitrade'],
  ['account-manager', 'account-manager'],
  ['sommarjobb', 'sommarjobb'],
  ['systemutvecklare', 'systemutvecklare'],
  ['devops-engineer', 'devops-engineer'],
  ['it-konsult', 'it-konsult'],
  ['projektledare-it', 'projektledare-it'],
  ['scrum-master', 'scrum-master'],
  ['produktchef', 'produktchef'],
  ['automationsingenior', 'automationsingenior'],
  ['konstruktor', 'konstruktor'],
  ['ekonomiassistent', 'ekonomiassistent'],
  ['administrativ-assistent', 'administrativ-assistent'],
  ['redovisningsekonom', 'redovisningsekonom'],
  ['controller', 'controller'],
  ['ekonom', 'ekonom'],
  ['hr-specialist', 'hr-specialist'],
  ['administrator', 'administrator'],
  ['handlaggare', 'handlaggare'],
  ['lss-handlaggare', 'lss-handlaggare'],
  ['socialsekreterare', 'socialsekreterare'],
  ['kontorsassistent', 'kontorsassistent'],
  ['chef', 'chef'],
  ['enhetschef', 'enhetschef'],
  ['projektledare', 'projektledare'],
  ['teamledare', 'teamledare'],
]

/** Synonymerna (5.1): källa och mål per sidtyp. */
const SYNONYMER: [string, string][] = [
  ['/cv-exempel/hemtjanst', '/cv-exempel/hemtjanstpersonal'],
  ['/cv-exempel/kundtjanst', '/cv-exempel/kundtjanstmedarbetare'],
  ['/cv-exempel/stadare', '/cv-exempel/lokalvardare'],
  ['/personligt-brev-exempel/hemtjanst', '/personligt-brev-exempel/hemtjanstpersonal'],
  ['/personligt-brev-exempel/kundtjanst', '/personligt-brev-exempel/kundtjanstmedarbetare'],
]

export const CV_MALLAR_SAMMANSLAGNA: readonly string[] = CV_MALLAR_TILL_EXEMPEL.map(([fran]) => fran)

export const OMDIRIGERINGAR_SVEP_B: SvepOmdirigering[] = [
  ...CV_MALLAR_TILL_EXEMPEL.map(([fran, till]) => ({ source: `/cv-mallar/${fran}`, destination: `/cv-exempel/${till}`, permanent: true as const })),
  ...SYNONYMER.map(([source, destination]) => ({ source, destination, permanent: true as const })),
]
