/**
 * Artiklarnas egna numeriska uppgifter. De visas med facit och finns därför
 * inte i testernas bank (vaktas av tester/__tests__/underlagVersion6.test.ts).
 */
export interface ArtikelNumerisk {
  id: string
  titel: string
  intro: string
  /** Tabell: rubrikerna och raderna. anv: cellerna som behövs, "rad,kolumn". */
  tabell?: { kol: string[]; rader: string[][]; anv: string[] }
  /** Stapeldiagram utan tal på staplarna, så att skalan måste läsas. */
  staplar?: { steg: number; max: number; enhet: string; varden: { namn: string; v: number; anv?: boolean }[] }
  fraga: string
  svar: string[]
  ratt: number
  /** Varför svaret är fel, i svarens ordning. Tomt för det rätta. */
  fel: string[]
  steg: { rubrik: string; rader: string[] }[]
  genvag: string
}

export const ARTIKELNUMERISK: Readonly<Record<string, ArtikelNumerisk>> = {
  'num-regioner': {
    id: 'num-regioner',
    titel: 'Försäljning per region',
    intro: 'Tabellen visar försäljningen i kronor under tre kvartal.',
    tabell: {
      kol: ['Region', 'Kvartal 1', 'Kvartal 2', 'Kvartal 3'],
      rader: [
        ['Nord', '240 000', '216 000', '252 000'],
        ['Syd', '180 000', '225 000', '207 000'],
        ['Väst', '150 000', '165 000', '198 000'],
      ],
      anv: ['1,1', '1,2'],
    },
    fraga: 'Hur många procent ökade försäljningen i region Syd från kvartal 1 till kvartal 2?',
    svar: ['10 %', '15 %', '20 %', '25 %', '125 %'],
    ratt: 3,
    fel: [
      'Så mycket ökade region Väst. Frågan gäller raden Syd.',
      'Så mycket ökade Syd från kvartal 1 till kvartal 3. Frågan gäller kvartal 2.',
      'Då har ökningen delats med 225 000. Dela med talet från början, 180 000.',
      '',
      'Så stor del är 225 000 av 180 000. Frågan gäller bara ökningen.',
    ],
    steg: [
      { rubrik: 'Läs av', rader: ['Syd, kvartal 1: 180 000 kr', 'Syd, kvartal 2: 225 000 kr'] },
      { rubrik: 'Räkna ut skillnaden', rader: ['225 000 − 180 000 = 45 000'] },
      { rubrik: 'Dela med talet från början', rader: ['45 000 ÷ 180 000 = 0,25', '0,25 är samma sak som 25 %'] },
    ],
    genvag: 'en fjärdedel av 180 000 är 45 000, och en fjärdedel är 25 %.',
  },
  'num-bibliotek': {
    id: 'num-bibliotek',
    titel: 'Lånade böcker på biblioteket',
    intro: 'Diagrammet visar hur många böcker som lånades varje dag.',
    staplar: {
      steg: 50,
      max: 250,
      enhet: 'böcker',
      varden: [
        { namn: 'Mån', v: 100, anv: true },
        { namn: 'Tis', v: 150 },
        { namn: 'Ons', v: 200 },
        { namn: 'Tor', v: 150 },
        { namn: 'Fre', v: 250, anv: true },
      ],
    },
    fraga: 'Hur många fler böcker lånades på fredagen än på måndagen?',
    svar: ['3', '30', '50', '150', '250'],
    ratt: 3,
    fel: [
      'Det är tre streck mellan staplarna, men varje streck är 50 böcker.',
      'Då har varje streck räknats som 10. På den här axeln är ett streck 50.',
      'Så många fler lånades på onsdagen än på torsdagen. Frågan gäller fredagen och måndagen.',
      '',
      'Så många böcker lånades på fredagen. Dra bort måndagens 100.',
    ],
    steg: [
      { rubrik: 'Se hur stort ett streck är', rader: ['Axeln går 0, 50, 100 och så vidare. Ett streck är 50 böcker.'] },
      { rubrik: 'Läs av', rader: ['Fredag: 5 streck, 250 böcker', 'Måndag: 2 streck, 100 böcker'] },
      { rubrik: 'Räkna ut skillnaden', rader: ['250 − 100 = 150'] },
    ],
    genvag: 'det skiljer tre streck, och 3 × 50 är 150.',
  },
}

/** Hubbens smakprov: en rad ur tabellen ovan med en egen fråga. */
export const HUBBNUMERISK = {
  rubrik: 'Försäljning i region Väst (kr)',
  data: [
    ['Kvartal 1', '150 000'],
    ['Kvartal 2', '165 000'],
    ['Kvartal 3', '198 000'],
  ],
  fraga: 'Hur många procent ökade försäljningen från kvartal 1 till kvartal 2?',
  svar: ['9 %', '10 %', '15 %', '32 %'],
  ratt: 1,
}
