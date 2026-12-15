/**
 * Startskärmen för personlighetstestet (skissen B3, H4 och H6, textfacit
 * copy-personlighet-2026-12-15.md B3 och H4). Svenska facktermer, inga
 * talstreck, inga tal av 100.
 */

export const PERSONLIGHET_START = {
  /** H4: eyebrow säger vilket steg man är på. */
  eyebrow: 'Personlighetstest · steg 2 av 3',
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
} as const
