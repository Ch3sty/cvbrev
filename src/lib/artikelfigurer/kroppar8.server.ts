/**
 * Artiklarnas egna kroppar av kuber. De visas med facit och finns därför inte
 * i testernas bank, inte ens vridna eller spegelvända (vaktas av
 * artiklar/omtag/__tests__/kropp-kort.test.tsx).
 */
import type { Kropp8 } from '@/lib/spatialV1/kropp8/typer'

export interface ArtikelKropp {
  id: string
  /** Kroppen i ord, för den som inte ser bilden. */
  beskrivning: string
  /** Svaren i ord. */
  svarText: string[]
  k: Kropp8
}

export const ARTIKELKROPPAR: Readonly<Record<string, ArtikelKropp>> = {
  'kropp-fran-framsidan': {
    id: 'kropp-fran-framsidan',
    beskrivning: 'Kroppen står på en platta med tre rader och tre platser i varje rad. Den bakersta raden är 3, 3 och 1 klossar hög från vänster. Den mellersta är 2, 2 och 0. Den främsta är 2, 1 och 1. En pil pekar på framsidan.',
    svarText: ['höjderna 2, 2 och 1 från vänster', 'höjderna 3, 3 och 1 från vänster', 'höjderna 3, 3 och 2 från vänster', 'höjderna 2, 1 och 1 från vänster'],
    k: {
      sort: 'vy',
      h: [[3, 3, 1], [2, 2, 0], [2, 1, 1]],
      hall: 'fram',
      nat: [3, 3],
      alt: [
        [[0, 1], [1, 1], [0, 2], [1, 2], [2, 2]],
        [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2]],
        [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]],
        [[0, 1], [0, 2], [1, 2], [2, 2]],
      ],
      svar: 1,
      fel: [
        'Höjderna i svar § är 2, 2 och 1 från vänster. De ska vara 3, 3 och 1.',
        '',
        'I svar § är kolumn 3 från vänster en kloss för hög.',
        'Svar § visar bara den främsta raden. Högre staplar längre bak syns också.',
      ],
    },
  },
  'kropp-vriden': {
    id: 'kropp-vriden',
    beskrivning: 'Kroppen har sex klossar i två lager. Överst ligger tre klossar på rad, med en kloss framför den högra. Under den vänstra klossen och under den främre sitter en kloss var.',
    svarText: ['kropp A', 'kropp B', 'kropp C', 'kropp D'],
    k: {
      sort: 'vrid',
      ref: [[0, 0, 0], [2, 1, 0], [0, 0, 1], [1, 0, 1], [2, 0, 1], [2, 1, 1]],
      alt: [
        [[1, 0, 0], [0, 2, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [0, 2, 1]],
        [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 0, 2], [0, 1, 2], [1, 1, 2]],
        [[1, 0, 0], [1, 0, 1], [0, 0, 2], [1, 0, 2], [0, 1, 2], [1, 1, 2]],
        [[2, 0, 0], [0, 0, 1], [1, 0, 1], [2, 0, 1], [1, 1, 1], [1, 2, 1]],
      ],
      svar: 0,
    },
  },
}
