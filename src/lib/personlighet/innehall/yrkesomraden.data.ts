// GENERERAD FIL, redigeras aldrig för hand.
// Källa: docs/design/personlighet-resultat-2026-12-15/innehall-yrkesomraden.md
// Kör om: npx tsx scripts/personlighet/importera-innehall.ts

import type { Facet } from '@/lib/personalityTest/types'
import type { Faktor } from '../typer'
import type { DragFraser, GratisMappning, Yrkesomrade } from './typer'

export const YRKESOMRADEN: Yrkesomrade[] = [
  {
    "id": "X82t_awd_Qyc",
    "namn": "Administration, ekonomi, juridik",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "openness",
        "niva": "mittPlus"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c2_orderliness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "noggrannhet, att hålla det du lovat och att vilja förstå hur saker hänger ihop",
    "kalla": "Kontor och administration (S .25, Ö .19, A .18, St .17); jurister och ekonomer i Akademiska yrken (Ö .20, S .14)",
    "styrka": "A"
  },
  {
    "id": "j7Cq_ZJe_GkT",
    "namn": "Bygg och anläggning",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c6_cautiousness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att göra det som ska göras, jobba säkert och hålla humöret när det strular",
    "kalla": "Praktiskt arbete (S .24, St .14)",
    "styrka": "B"
  },
  {
    "id": "bh3H_Y3h_5eD",
    "namn": "Chefer och verksamhetsledare",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "extraversion",
        "niva": "mittPlus"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "e3_assertiveness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att ta plats, hålla det du lovat och hålla lugnet när det blåser",
    "kalla": "Chefer (S .17, U .14); Judge m.fl. (2002) för ledarskap (U starkast, sedan S, Ö och St)",
    "styrka": "A"
  },
  {
    "id": "apaJ_2ja_LuF",
    "namn": "Data/IT",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "openness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "o5_intellect",
        "niva": "mittPlus"
      }
    ],
    "bruka": "noggrannhet, att leverera och nyfikenhet på nya lösningar",
    "kalla": "Akademiska yrken (Ö .20, S .14); Gnambs (2015) för programmering (S, Ö)",
    "styrka": "A"
  },
  {
    "id": "RPTn_bxG_ExZ",
    "namn": "Försäljning, inköp, marknadsföring",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "extraversion",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "e3_assertiveness",
        "niva": "mittPlus"
      },
      {
        "del": "c4_achievement_striving",
        "niva": "mittPlus"
      }
    ],
    "bruka": "energi i mötet, att driva mot mål och att inte ge upp efter ett nej",
    "kalla": "Försäljning (S .27, U .14); Vinchur m.fl. (1998)",
    "styrka": "A"
  },
  {
    "id": "PaxQ_o1G_wWH",
    "namn": "Hantverk",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c2_orderliness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "noggrannhet, att göra klart och ett jämnt lugn i arbetet",
    "kalla": "Praktiskt arbete (S .24, St .14)",
    "styrka": "B"
  },
  {
    "id": "ScKy_FHB_7wT",
    "namn": "Hotell, restaurang, storhushåll",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      },
      {
        "faktor": "agreeableness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "att hålla tempot utan att tappa humöret, samarbeta och göra det som ska göras",
    "kalla": "Kundservice (S .23, St .13, U .13, A .11); kockar i Praktiskt arbete",
    "styrka": "B"
  },
  {
    "id": "NYW6_mP6_vwf",
    "namn": "Hälso- och sjukvård",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "agreeableness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "omtanke, noggrannhet och lugn när det blir mycket",
    "kalla": "Vård (S .33, A .25)",
    "styrka": "A"
  },
  {
    "id": "wTEr_CBC_bqh",
    "namn": "Industriell tillverkning",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "att hålla det du lovat, ett jämnt arbetstempo och lugn när det krånglar",
    "kalla": "Praktiskt arbete (S .24, St .14); Lado & Alonso (2017)",
    "styrka": "B"
  },
  {
    "id": "yhCP_AqT_tns",
    "namn": "Installation, drift, underhåll",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c6_cautiousness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "noggrannhet, att jobba säkert och att hålla lugnet när något ska lagas fort",
    "kalla": "Praktiskt arbete (S .24, St .14)",
    "styrka": "B"
  },
  {
    "id": "Uuf1_GMh_Uvw",
    "namn": "Kropps- och skönhetsvård",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      },
      {
        "faktor": "extraversion",
        "niva": "mittPlus"
      },
      {
        "faktor": "agreeableness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "att möta människor, lyhördhet för vad kunden vill och att göra noggranna jobb",
    "kalla": "Kundservice (S .23, U .13, A .11)",
    "styrka": "B"
  },
  {
    "id": "9puE_nYg_crq",
    "namn": "Kultur, media, design",
    "krav": [
      {
        "faktor": "openness",
        "niva": "hog"
      },
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "o1_imagination",
        "niva": "mittPlus"
      }
    ],
    "bruka": "nyfikenhet, egna idéer och att leverera i tid",
    "kalla": "Akademiska yrken (Ö .20, S .14); Feist (1998) för konstnärligt skapande",
    "styrka": "B"
  },
  {
    "id": "bH5L_uXD_ZAX",
    "namn": "Militära yrken",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "hog"
      }
    ],
    "delkrav": [
      {
        "del": "n6_vulnerability",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att hålla det du lovat, fungera under press och lita på rutinerna",
    "kalla": "Militärt arbete (S .31, St .25, Ö .16); Darr (2011)",
    "styrka": "A"
  },
  {
    "id": "VuuL_7CH_adj",
    "namn": "Naturbruk",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c5_self_discipline",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att göra det som ska göras, även när ingen ser på, och att ta väder och motgångar med lugn",
    "kalla": "Praktiskt arbete (S .24, St .14)",
    "styrka": "B"
  },
  {
    "id": "kJeN_wmw_9wX",
    "namn": "Naturvetenskap",
    "krav": [
      {
        "faktor": "openness",
        "niva": "hog"
      },
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "o5_intellect",
        "niva": "mittPlus"
      }
    ],
    "bruka": "nyfikenhet på hur saker fungerar, noggrannhet och att vilja förstå på djupet",
    "kalla": "Akademiska yrken (Ö .20, S .14); Feist (1998) för forskare (mer öppna och mer samvetsgranna än andra)",
    "styrka": "A"
  },
  {
    "id": "MVqp_eS8_kDZ",
    "namn": "Pedagogik",
    "krav": [
      {
        "faktor": "extraversion",
        "niva": "mittPlus"
      },
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "att ta plats i ett klassrum, hålla en plan och orka med många människor varje dag",
    "kalla": "Kim, Jörg & Klassen (2019) för lärare (alla utom Vänlighet hänger ihop med effektiv undervisning; St, U och S med mindre utbrändhet)",
    "styrka": "A"
  },
  {
    "id": "GazW_2TU_kJw",
    "namn": "Yrken med social inriktning",
    "krav": [
      {
        "faktor": "agreeableness",
        "niva": "hog"
      },
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "a6_sympathy",
        "niva": "mittPlus"
      }
    ],
    "bruka": "omtanke, tålamod med människor och att stå stadigt när någon annan har det svårt",
    "kalla": "Vård (A .25, S .33) som närmaste grupp; ingen metaanalys för socialt arbete hittad",
    "styrka": "B"
  },
  {
    "id": "E7hm_BLq_fqZ",
    "namn": "Säkerhet och bevakning",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "hog"
      }
    ],
    "delkrav": [
      {
        "del": "n2_anger",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att följa rutiner, hålla huvudet kallt och behålla tålamodet i pressade möten",
    "kalla": "Polis och bevakning (S .23, St .14)",
    "styrka": "A"
  },
  {
    "id": "whao_Q6A_ScE",
    "namn": "Sanering och renhållning",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "mittPlus"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [],
    "bruka": "att göra det som ska göras, i tid och ordentligt",
    "kalla": "Praktiskt arbete (S .24, St .14); Lado & Alonso (2017) för enkla jobb",
    "styrka": "B"
  },
  {
    "id": "ASGV_zcE_bWf",
    "namn": "Transport, distribution, lager",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "stability",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c6_cautiousness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "att hålla tider, jobba säkert och hålla lugnet i trafik och tempo",
    "kalla": "Praktiskt arbete (S .24, St .14)",
    "styrka": "B"
  },
  {
    "id": "6Hq3_tKo_V57",
    "namn": "Yrken med teknisk inriktning",
    "krav": [
      {
        "faktor": "conscientiousness",
        "niva": "hog"
      },
      {
        "faktor": "openness",
        "niva": "mittPlus"
      }
    ],
    "delkrav": [
      {
        "del": "c6_cautiousness",
        "niva": "mittPlus"
      }
    ],
    "bruka": "noggrannhet, att tänka igenom innan du bygger och nyfikenhet på tekniska lösningar",
    "kalla": "Akademiska yrken (Ö .20, S .14) för ingenjörer",
    "styrka": "B"
  }
]

export const DRAG_FRASER: Record<Faktor, DragFraser> = {
  "agreeableness": {
    "krav": "omtanke",
    "svarRedoFras": "tar hand om människorna runt dig",
    "skalFras": "du är {något"
  },
  "extraversion": {
    "krav": "att ta plats",
    "svarRedoFras": "tar plats",
    "skalFras": "du är {något"
  },
  "conscientiousness": {
    "krav": "att hålla det du lovat",
    "svarRedoFras": "håller ordning och håller tider",
    "skalFras": "du är {något"
  },
  "openness": {
    "krav": "nyfikenhet på nytt",
    "svarRedoFras": "prövar nytt",
    "skalFras": "du är {något"
  },
  "stability": {
    "krav": "lugn under press",
    "svarRedoFras": "håller lugnet",
    "skalFras": "du är {något"
  }
}

export const DEL_SVARREDO_FRASER: Partial<Record<Facet, string>> = {
  "c2_orderliness": "håller ordning när det blir många trådar",
  "c4_achievement_striving": "driver mot mål",
  "c5_self_discipline": "gör klart det du börjat",
  "c6_cautiousness": "tänker igenom innan du handlar",
  "e3_assertiveness": "kliver fram och tar ledningen",
  "o1_imagination": "får egna idéer",
  "o5_intellect": "sätter dig in i svåra frågor",
  "a6_sympathy": "märker hur andra har det",
  "n2_anger": "behåller tålamodet",
  "n6_vulnerability": "fungerar när det hettar till"
}

export const GRATIS_MAPPNING: GratisMappning[] = [
  {
    "kravprofil": "Ekonomi och administration",
    "omradeId": "X82t_awd_Qyc"
  },
  {
    "kravprofil": "Sälj och kundkontakt",
    "omradeId": "RPTn_bxG_ExZ"
  },
  {
    "kravprofil": "Vård och omsorg",
    "omradeId": "NYW6_mP6_vwf"
  },
  {
    "kravprofil": "IT och utveckling",
    "omradeId": "apaJ_2ja_LuF"
  },
  {
    "kravprofil": "Ledarskap och projektledning",
    "omradeId": "bh3H_Y3h_5eD"
  },
  {
    "kravprofil": "Lager, produktion och drift",
    "omradeId": "ASGV_zcE_bWf"
  }
]
