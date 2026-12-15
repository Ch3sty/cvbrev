/**
 * Delningens texter (skissen G1 till G7, textfacit copy-personlighet-
 * 2026-12-15.md G1 till G7, beslut 4 med ägarens ändringar). Där skissen
 * och facit skiljer sig gäller skissen. Inga tankstreck, "personlighetsdrag".
 *
 * Inga meningar om datalagring utöver den beslutade raden i dialogen.
 */

export const PUBLIK_TEST_HREF = '/verktyg/personlighetstest'
export const PUBLIK_TEST_TEXT = 'jobbcoach.ai/verktyg/personlighetstest'

export const DELNING = {
  dialog: {
    rubrik: 'Dela ditt resultat',
    flikOrd: 'Ord som beskriver mig',
    flikFarg: 'Min färg och mitt djur',
    ordHjalp: 'Välj två eller tre.',
    ordForFa: 'Din profil har för få ord att välja bland. Du kan dela din färg och ditt djur.',
    sparaBild: 'Spara bild',
    kopieraLank: 'Kopiera länk',
    /** Beslutad av ägaren 2026-12-15, ordagrant. */
    rad: 'Bara det du valt syns. Du kan ta bort länken när du vill.',
    stang: 'Stäng',
    fel: 'Det gick inte. Försök igen.',
    bildFel: 'Bilden gick inte att spara. Försök igen.',
    forhand: 'Så här ser det ut för den som öppnar länken',
  },
  klar: {
    rubrik: 'Länken är klar.',
    kopiera: 'Kopiera länken',
    kopierad: 'Kopierad',
    taBort: 'Ta bort länken',
  },
  taBort: {
    rubrik: 'Ta bort länken?',
    ja: 'Ta bort',
    avbryt: 'Avbryt',
  },
  /** Resultatets kort (C6) och färgkortets knapp. */
  knapp: {
    ey: 'Dela ditt resultat',
    text: 'Välj några ord ur profilen, eller din färg och ditt djur. Inget namn syns.',
    dela: 'Dela ditt resultat',
    harLank: 'Din länk är delad',
    fargAria: 'Dela din färg och ditt djur',
  },
  /** G4: sidan mottagaren landar på. */
  sida: {
    titelOrd: 'Någon delade sina styrkor i jobbet',
    titelFarg: 'Någon delade sin färg och sitt djur',
    fargEy: 'Min färg och mitt djur',
    djurEtikett: 'Mitt djur',
    ey: 'Vilka är dina?',
    rubrik: 'Gör testet själv, gratis',
    text: '20 påståenden utan konto, ungefär tre minuter. Du ser direkt vilka personlighetsdrag som sticker ut hos dig jämfört med hur jobbsökare brukar svara.',
    knapp: 'Gör testet',
    ordEy: 'Vad orden betyder',
    fargForklaringEy: 'Vad färgen betyder',
    iJobbet: 'I jobbet',
    fotOrd: 'Den som delade har själv valt vad som visas. Orden kommer från personlighetstestet på jobbcoach.ai. Det är personens egen beskrivning av sig själv och inget urvalstest.',
    fotFarg: 'Den som delade har själv valt vad som visas. Färgen och djuret kommer från personlighetstestet på jobbcoach.ai. Det är personens egen beskrivning av sig själv och inget urvalstest.',
    beskrivning: 'Ett resultat ur personlighetstestet på jobbcoach.ai. Gör testet själv, gratis.',
  },
  /** G7: borttagen eller okänd länk. */
  borttagen: {
    titel: 'Delningen är borttagen',
    rubrik: 'Den här delningen är borttagen.',
    ey: 'Vilka är dina?',
    kortRubrik: 'Se vad som utmärker dig på jobbet',
    text: '20 påståenden utan konto, ungefär tre minuter.',
    knapp: 'Gör testet själv',
  },
} as const

/** Texterna på delningsbilderna och förhandsbilden (G1 till G3). */
export const BILD_TEXT = {
  ordEy: 'Mina styrkor i jobbet',
  fargEy: 'Min färg och mitt djur',
  ordFotLank: 'Ur ett personlighetstest',
  ordFotIg: 'Gör testet själv',
  fargFot: 'Ur två av fem personlighetsdrag',
  fargFotIg: ['Ur två av fem', 'personlighetsdrag'],
  djur: (djur: string) => `Mitt djur: ${djur}`,
  sajt: 'jobbcoach.ai',
} as const
