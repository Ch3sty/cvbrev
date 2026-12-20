/**
 * Tabellen "Sök ditt yrke" i /artiklar/sakra-yrken-ai: alla 429 yrken med anställda, utveckling,
 * AI-exponering enligt ILO 2025 (med percentil) och DAIOE 2025, AF 2020 och yrkesbarometern. Metoden står i
 * data/ai-jobben/METOD.md.
 *
 * Serverkomponent. Den läser den bantade filen (public/ai-jobben/yrken.json, byggd av
 * scripts/ai-jobben/bygg-tabelldata.mjs) vid bygget och skickar bara de STEG största yrkena,
 * antalen per fält och Jobbkartans senaste kvartal till klientdelen. Klientdelen laddas med
 * next/dynamic (mdx-klient.tsx) och serverrenderas, så de första raderna står i HTML för
 * Google. Resten hämtar webbläsaren som statisk fil när tabellen närmar sig skärmen.
 * Filen importeras här och ingen annanstans: den följer med serverbygget, inte klientens JavaScript.
 */
import data from '../../../public/ai-jobben/yrken.json'
import oversikt from '@/lib/jobbkartan/data/oversikt.json'
import { AiExponeringTabellKlient } from '@/components/artiklar/mdx-klient'
import { STEG, type AiData } from './ai-exponering'

const DATA = data as unknown as AiData

export default function AiExponeringTabell() {
  const forsta = [...DATA.yrken].sort((a, b) => b.a - a.a).slice(0, STEG)
  const oense = DATA.yrken.filter((y) => y.o).length
  return (
    <AiExponeringTabellKlient
      forsta={forsta}
      antal={DATA.antal}
      falt={DATA.falt}
      oense={oense}
      kvartal={oversikt.kvartal.length - 1}
      ar={DATA.ar}
      barometer={DATA.barometer}
    />
  )
}
