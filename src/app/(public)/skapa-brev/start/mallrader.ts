/**
 * Mallraderna i startflödet för brev (klicktestet på live 2026-11-22, F2).
 *
 * Regeln sedan ägarens beslut 2026-12-14 (lib/quota/brevExport): ett brev per
 * konto laddas ner gratis i gratismallarna, som PDF eller Word. Fler
 * nedladdningar och de övriga mallarna ingår i Premium. Startflödet är
 * noindex, så raderna här är fria.
 */
import { namnradMening } from '@/components/publikt/brevvisare/visare-data'

/** Raden efter mallens namn: i panelen, under arket och i väljarens fot. */
export function startMallRad(gratis: boolean, word: boolean, premium: string): string {
  if (!gratis) return namnradMening(false, word)
  return `Gratis att skriva och spara brevet i, och ett brev laddar du ner gratis${word ? ' som PDF eller Word' : ''}. Fler nedladdningar ingår i ${premium}.`
}

/** Raden överst i väljaren med alla mallar. */
export function startValjareRad(gratisNamn: string, premiumAntal: number, premium: string): string {
  return `${gratisNamn} är gratis att skriva och spara brev i, och ett brev per konto laddar du ner gratis i dem. De övriga ${premiumAntal} ingår i ${premium}, och du provar dem med ditt eget brev.`
}
