/**
 * All text i Personlighetstest Snabbtest, ordagrant ur textfacit
 * docs/design/personlighet-resultat-2026-12-15/copy-personlighet-2026-12-15.md
 * (B0, B1, B2) och den godkända skissen (skiss-personlighet-resultat-
 * 2026-12-15.html, sektion B), där skissen gäller när de skiljer sig.
 * Provets mekanik (räknaren, felen, kvoten) står kvar ur
 * docs/design/rod-trad-prov-2026-09-24.html.
 *
 * Påståendena, rubrikerna per läge och rekryterarraderna är innehåll och
 * bor i src/lib/personlighet/. Svenska facktermer, vi-form, inga
 * talstreck, inga tal av 100. Big Five nämns inte här.
 */

import { provJamforelse, type JamforelseKalla } from '@/lib/personlighet/jamforelse'

export const ANTAL = 20

export const COPY = {
  /** Panelens huvud i artiklarna (på verktygssidan står sidans h1 i stället). */
  eyebrow: 'Personlighetstest Snabbtest',
  rubrik: 'Se vad rekryteraren läser ut av dig',
  /** B0: ingången före påstående 1. */
  ingang: '20 påståenden, ungefär tre minuter. Du ser direkt var du skiljer dig mest från andra jobbsökare. Din färg och ditt djur räknas fram ur samma svar och syns när du skapar ett gratiskonto.',
  ingangBild: 'Tjugo kort, tre minuter och fyra djur bakom ett frågetecken',
  steg: {
    raknare: (n: number) => `Påstående ${n} av ${ANTAL}`,
    hoger: 'Inga rätt eller fel',
    klart: 'Klart',
  },
  instruktion: 'Tänk på hur du är på jobbet, och svara med första rimliga svaret.',
  reglage: {
    etikett: 'Hur väl stämmer påståendet',
    tom: 'Tryck på ett läge',
    /** Skärmläsarens tillägg efter lägets ord: "2 av 5". */
    lage: (n: number) => `${n} av 5`,
  },
  tillbaka: 'Föregående påstående',
  sparas: 'Svar sparas i panelen',
  fotnot: 'Inget konto behövs. Svaren sparas i sju dagar så att du kan hämta hela tolkningen.',
  laddar: { rubrik: 'Vi räknar ihop din profil', meta: 'Tar en sekund.' },
  /** Provets huvud och raden ovanför skalan på telefonen. */
  typ: 'Personlighetstest Snabbtest',
  fraga: 'Hur väl stämmer det på dig?',
  /** B1: toppen, det suddade färgkortet och de fem personlighetsdragen. */
  resultat: {
    namn: 'Personlighetstest Snabbtest',
    under: '20 påståenden · utan konto',
    eyebrow: 'Det här utmärker dig, troligen',
    text: 'En första bild ur 20 svar. Med 30 svar till blir den säker.',
    fargEy: 'Din färg och ditt djur är framräknade',
    fargKlar: 'Syns med ett gratiskonto',
    dragRubrik: 'Dina fem personlighetsdrag, troligen',
    dragUnder: 'Inget läge är bättre än ett annat.',
    stickerUt: 'Sticker ut',
    /**
     * Jämförelsen ska vara sann (samordnarens avgörande 2026-12-15): meningen
     * väljs ur provnormens version (src/lib/personlighet/jamforelse.ts).
     * Priorn bygger bara på svenska svar; våra användares svar nämns först
     * när månadsnormen finns.
     */
    bandet: (k: JamforelseKalla) =>
      `Det orange bandet visar var du troligen ligger. Med 20 påståenden är det brett, därför står det "troligen". ${provJamforelse(k)}`,
    matare: (namn: string) => `${namn}: ditt läge jämfört med hur jobbsökare brukar svara`,
  },
  /** B2: förhandsvisningen efter de fem personlighetsdragen. */
  sparr: {
    eyebrow: 'Nästa steg: Personlighetstest',
    rubrik: 'Svara på 30 till, så får du ett resultat du kan lita på',
    framsteg: { aria: '20 av 50 påståenden besvarade', vanster: '20 klara', hoger: '30 kvar, ungefär fyra minuter' },
    fargEy: 'Din färg och ditt djur',
    fargKlar: 'Framräknade ur dina svar. Syns direkt när du skapat kontot.',
    fragaEy: 'En fråga du sannolikt får på intervjun, ur dina egna svar',
    fragaAria: 'Frågan syns med konto',
    jobbEy: 'Jobb där din profil kan vara en styrka',
    jobbAria: 'Bedömningen syns med konto',
    spannEy: 'Säkrare svar med 30 påståenden till',
    spannNu: 'Nu',
    spannMed: 'Med konto',
    knapp: 'Skapa gratiskonto och se din färg och ditt djur',
    foljer: 'Dina 20 svar följer med. Du fortsätter på påstående 21 av 50.',
    exempel: 'Se ett exempel på rapporten',
    igen: 'Gör om provet',
  },
  /** Inloggad: provet ägs direkt, färgen och fortsättningen ligger i kontot. */
  inloggad: {
    knapp: 'Se din färg och ditt djur',
  },
  /** Kvotens spärr. */
  kvotKnapp: 'Skapa konto gratis',
  kvotVillkor: 'Inget kreditkort. Avsluta när du vill.',
  fel: {
    server: {
      rubrik: 'Vi kunde inte räkna ihop profilen just nu',
      text: 'Dina svar finns kvar. Försök igen om en stund.',
      lank: 'Försök igen',
    },
    natverk: {
      rubrik: 'Vi nådde inte servern',
      text: 'Kontrollera uppkopplingen och försök igen. Dina svar finns kvar.',
      lank: 'Försök igen',
    },
  },
  /**
   * L1 i personlighetsklustrets plan (2026-12-15): raden i panelens fot i
   * artiklarna, synlig från start och i HTML:en, med länken hem till verktyget.
   */
  hem: {
    fore: 'Snabbtestet är första steget i vårt ',
    lank: 'personlighetstest',
    efter: ', där du också ser hela trappan och ett exempel på resultatet.',
  },
  kvot: {
    ip: 'Tre prov på ett dygn räcker för en profil. Med ett gratiskonto gör du hela testet med 50 påståenden och sparar resultatet.',
  },
} as const

/**
 * Exempelrapporten öppnas från snabbtestets resultat (skissen B2, surface
 * snabbtest_resultat): visningen av Saras rapport (P5).
 */
export const EXEMPEL_HREF = '/personlighet/exempelrapport?fran=snabbtest_resultat'

/** Sidan /verktyg/personlighetstest. */
export const SIDA = {
  // Omtaget v3, plan 5.3 och ägarbeslut 4 (2026-12-28): Big Five i title och H1.
  title: 'Big Five personlighetstest gratis: så läser rekryteraren dig',
  h1: 'Personlighetstest enligt Big Five, gratis och utan konto',
  description:
    // Personlighetsklustrets plan 4.3, ägarens ja 2026-12-15.
    'Gratis personlighetstest på femfaktormodellen (Big Five). Tjugo påståenden utan konto, din profil direkt och din färg och ditt djur med ett gratiskonto.',
} as const
