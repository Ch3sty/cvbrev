/**
 * Gallerisystemet (docs/design/skiss-gallerisystem-2026-12-14.html): mallkortet,
 * yrkeskortet, branschchippen, sökfältet, filtren, förhandsvisningen och
 * ikonfamiljen. Alla tar data som argument och vet ingenting om sidan de
 * står på; adresserna byggs i data.ts.
 *
 *   import { YrkesKort, galleriYrken } from '@/components/galleri'
 *
 * Yrkeskortens bilder ritas av scripts/galleri/yrkeskort-bilder.ts.
 */
import './galleri.css'

export * from './data'
export { BRANSCH_IKONER, YRKES_IKONER, type BranschIkon } from './ikon-data'
export { GalleriIkon, IkonDisk, SmaIkon, type SmaIkonNamn } from './GalleriIkon'
export { YrkesKort } from './YrkesKort'
export { BranschChips, BranschGrupp, BranschRader } from './Bransch'
export { YrkesSok } from './YrkesSok'
export { GalleriFilter, type FilterVal } from './GalleriFilter'
export { MallKort, MALL_BILD, GRATIS_RAD, anvandMallHref, annanDesignHref, mallFiltertaggar, type MallKortData } from './MallKort'
export { MallForhandsvisning, arligRad } from './MallForhandsvisning'
export { GalleriHjalte, brodsmulaSchema, type GalleriBrodsmula } from './GalleriHjalte'
export { KategoriSida, kategoriMetadata, kategoriSchema, kategoriText, kategoriTitel, kategoriBeskrivning } from './KategoriSida'
