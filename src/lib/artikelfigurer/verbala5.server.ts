/**
 * Artiklarnas egna verbala uppgifter. De visas med facit och finns därför
 * inte i testernas banker (vaktas av __tests__/verbala5.test.ts).
 */
export interface ArtikelPastaende {
  text: string
  svar: 'sant' | 'falskt' | 'går inte att avgöra'
  /** Meningen som avgör, ordagrant ur texten. Går inte att avgöra: den som ligger närmast. */
  mening: string
  /** Orden som jämförs: i texten och i påståendet. */
  iTexten: string
  iPastaendet: string
  /** Går inte att avgöra: vad texten inte säger något om. */
  saknas?: string
  varfor: string
}
export interface ArtikelVerbal {
  id: string
  titel: string
  stycken: string[]
  pastaenden: ArtikelPastaende[]
}

export const ARTIKELVERBAL: Readonly<Record<string, ArtikelVerbal>> = {
  'verb-replokal': {
    id: 'verb-replokal',
    titel: 'Replokalerna i Musikhuset',
    stycken: [
      'Musikhuset i Norrby hyr ut tre replokaler till band och körer. Ett pass är tre timmar långt och kostar 120 kronor, och då ingår trummor och högtalare. Strängar och notställ tar man med sig själv.',
      'I höstas började bokningen skötas i en app. Tidigare ringde man till receptionen och fick vänta i upp till en vecka på besked. Nu kommer svaret samma dag. Lokalerna är öppna alla dagar utom söndagar. Den som uteblir utan att avboka får betala 50 kronor.',
    ],
    pastaenden: [
      {
        text: 'Den som hyr en replokal får använda trummor utan extra kostnad.',
        svar: 'sant',
        mening: 'Ett pass är tre timmar långt och kostar 120 kronor, och då ingår trummor och högtalare.',
        iTexten: 'då ingår trummor',
        iPastaendet: 'trummor utan extra kostnad',
        varfor: 'Det som ingår i priset kostar inget extra.',
      },
      {
        text: 'Den som bokar får numera vänta en vecka på besked.',
        svar: 'falskt',
        mening: 'Nu kommer svaret samma dag.',
        iTexten: 'samma dag',
        iPastaendet: 'numera vänta en vecka',
        varfor: 'Upp till en vecka gällde före appen. Nu kommer svaret samma dag.',
      },
      {
        text: 'De flesta som hyr replokalerna är band.',
        svar: 'går inte att avgöra',
        mening: 'Musikhuset i Norrby hyr ut tre replokaler till band och körer.',
        iTexten: 'till band och körer',
        iPastaendet: 'de flesta',
        saknas: 'hur många av dem som hyr som är band',
        varfor: 'Texten säger att både band och körer hyr, men inte vilka som är flest.',
      },
    ],
  },
}

/** Hubbens smakprov: två meningar och ett påstående som är sant. */
export const HUBBVERBAL = {
  text: 'Musikhuset i Norrby hyr ut tre replokaler till band och körer. Ett pass är tre timmar långt och kostar 120 kronor, och då ingår trummor och högtalare.',
  pastaende: 'Den som hyr en replokal får använda trummor utan extra kostnad.',
}
