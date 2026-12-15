/**
 * Startskärmen för personlighetstestet (skissen B3, H4 och H6, textfacit
 * copy-personlighet-2026-12-15.md B3 och H4). Svenska facktermer, inga
 * talstreck, inga tal av 100.
 */

export const PERSONLIGHET_START = {
  /** H4: eyebrow säger vilket steg man är på. */
  eyebrow: 'Personlighetstest · steg 2 av 3',
  /** Fördjupat upplåst: tredje steget. */
  eyebrowFordjupat: 'Personlighetstest Fördjupat · steg 3 av 3',
  /** B3: direkt efter kontot, när knappen lovade färgen. */
  b3: {
    eyebrow: 'Ditt konto är klart',
    rubrik: 'Här är din färg och ditt djur',
    under: 'Ur dina 20 svar. När du svarat klart blir de säkra.',
    kortEy: 'Nästa: 30 påståenden till',
    kortRubrik: 'Du är redan nästan halvvägs',
    darfor: 'Fler svar ger ett smalare band. Allt sparas i ditt konto.',
  },
  fargEy: 'Din färg, troligen',
  regler: {
    franSnabbtest: {
      titel: '50 påståenden, 20 redan besvarade.',
      text: '30 kvar, ungefär fyra minuter. Du kan gå tillbaka och ändra.',
    },
    ny: (antal: number, minuter: number) => ({
      titel: `${antal} påståenden, cirka ${minuter} minuter.`,
      text: 'Ett tryck per påstående. Du kan gå tillbaka och ändra.',
    }),
    inget: {
      titel: 'Inget rätt eller fel.',
      text: 'Tänk på hur du är på jobbet, och svara med första rimliga svaret. Ingen klocka.',
    },
    serDu: {
      titel: 'När du svarat klart ser du',
      text: 'Ett resultat du kan lita på, din färg och ditt djur, tre frågor du sannolikt får på intervjun och jobb där din profil är en styrka. Allt sparas i ditt konto.',
    },
  },
  framsteg: { aria: '20 av 50 påståenden besvarade', vanster: '20 av 50', hoger: '30 kvar' },
  kvar: 'Du har 30 påståenden kvar.',
  fortsatt: 'Fortsätt på påstående 21',
  fotnot: 'Avbryter du sparas svaren, och du fortsätter här.',
  spann: {
    ey: 'Fler påståenden, säkrare svar',
    nu: 'Nu',
    efter: 'Efter detta',
  },
  gammal: {
    ey: 'Ditt snabbtest',
    text: (datum: string) =>
      `Ditt snabbtest är från ${datum}. Svar som är äldre än 90 dagar räknar vi inte med, så personlighetstestet börjar från början. Resultatet från snabbtestet ligger kvar.`,
  },
  /**
   * H4b: Personlighetstest Fördjupat, låst. PaywallCard med löfte 1, 2 och 5
   * (skissen H4b v7, facit H4b; skissen gäller där de skiljer sig). Paketnamn
   * och pris ur PLANS, talen ur testConfig och innehållet.
   */
  h4b: {
    eyebrow: (premium: string) => `Personlighetstest Fördjupat · ${premium}`,
    rubrik: 'Gå förberedd till intervjun',
    ingress: (antal: number, minuter: string, premium: string) => `${antal} påståenden, ungefär ${minuter} minuter, i ${premium}. När du svarat klart ser du:`,
    lofte1: { titel: 'Vilka frågor du kan få, och vad rekryteraren vill höra.', text: 'Tio till tretton frågor för din profil, med exempel att ha redo.' },
    lofte2: (antal: number) => `Var din profil är en styrka, i alla ${antal} yrkesområden hos Arbetsförmedlingen.`,
    lofte5: { titel: 'En detaljerad rapport om dig.', text: 'Hur du jobbar bäst, var din profil är stark och frågorna med exempel, att spara och läsa igen.' },
    knapp: 'Gör det fördjupade testet',
    ingar: (paketMedPris: string) => `Ingår i ${paketMedPris}`,
    exempel: 'Se ett exempel på rapporten',
    grund: 'Personlighetstest',
    grundRad: 'med 50 påståenden ingår i ditt konto.',
  },
  /**
   * Snabbtestet för inloggade (P6): de första 20 påståendena i
   * Personlighetstest version 2, i appens sessionsram. Startskärmen när
   * kortets "Börja med snabbtestet" leder hit (?snabbtest=1).
   */
  snabbtest: {
    eyebrow: 'Personlighetstest Snabbtest · steg 1 av 3',
    rubrik: 'Personlighetstest Snabbtest',
    regel1: { titel: '20 påståenden, ungefär tre minuter.', text: 'Ett tryck per påstående. Du kan gå tillbaka och ändra.' },
    regel3: {
      titel: 'Efter 20 ser du',
      text: 'Det som sticker ut hos dig, och din färg och ditt djur, troligen. Sedan fortsätter du på påstående 21, och dina svar följer med.',
    },
    knapp: 'Börja med snabbtestet',
  },
  /** Delresultatet efter påstående 20, i sessionsramen (skissen B3:s ord). */
  delresultat: {
    ey: 'Ditt snabbtest',
    under: 'Ur dina 20 svar. När du svarat klart blir de säkra.',
    stickerUtEy: 'Det som sticker ut, troligen',
    inget: 'Inget personlighetsdrag sticker ut ännu. Med 30 påståenden till blir bilden säkrare.',
    foljer: 'Dina 20 svar följer med. Du fortsätter på påstående 21 av 50.',
    fel: 'Delresultatet gick inte att räkna fram just nu. Dina svar är sparade.',
    laddar: 'Vi räknar fram ditt snabbtest.',
    knapp: 'Fortsätt på påstående 21',
  },
  /** Läget klar: den senaste profilen i tre korta svar (samma som kortet H3). */
  senaste: 'Din senaste profil',
  seProfil: 'Se din profil',
} as const
