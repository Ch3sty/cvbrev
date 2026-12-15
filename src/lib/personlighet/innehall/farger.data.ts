// GENERERAD FIL, redigeras aldrig för hand.
// Källa: docs/design/personlighet-resultat-2026-12-15/innehall-farg-och-delar.md
// Kör om: npx tsx scripts/personlighet/importera-innehall.ts

import type { Facet } from '@/lib/personalityTest/types'
import type { Farg, Riktning } from '../typer'
import type { DelInnehall, FargInnehall, MittemellanInnehall, SkiljerKort, TvaFargerText } from './typer'

export const FARGER: Record<Farg, FargInnehall> = {
  "rod": {
    "namn": "Röd",
    "typnamn": "Pådrivaren",
    "djur": "lejonet",
    "djurObestamd": "Lejon",
    "kort": "Utåtriktad och rak. Tar plats och driver på beslut.",
    "beskrivning": "Utåtriktad och rak. Du tar plats, säger vad du tycker och vill att det händer något. När en grupp står och stampar är det ofta du som föreslår vägen framåt.",
    "iJobbet": "Den som får ett beslut fattat.",
    "baksidan": "Du kan köra över dem som behöver längre tid på sig."
  },
  "gul": {
    "namn": "Gul",
    "typnamn": "Kontaktskaparen",
    "djur": "uttern",
    "djurObestamd": "Utter",
    "kort": "Utåtriktad och omtänksam. Skapar kontakt och stämning.",
    "beskrivning": "Utåtriktad och omtänksam. Du får energi av människor, tar kontakt först och märker hur andra har det. När du kommer in i ett rum börjar folk prata med varandra.",
    "iJobbet": "Den som får ett nytt team att prata med varandra.",
    "baksidan": "Du kan säga ja till för mycket, så att ingen ska bli besviken."
  },
  "gron": {
    "namn": "Grön",
    "typnamn": "Lyssnaren",
    "djur": "golden retrievern",
    "djurObestamd": "Golden retriever",
    "kort": "Eftertänksam och omtänksam. Låter andra tala till punkt och stöttar.",
    "beskrivning": "Eftertänksam och omtänksam. Du låter andra tala till punkt, lyssnar klart innan du svarar och märker när någon har det tungt. Folk hittar till dig när de behöver någon som verkligen hör vad de säger.",
    "iJobbet": "Den som får nya kollegor att landa.",
    "baksidan": "Du tar sällan striden, även när du borde."
  },
  "bla": {
    "namn": "Blå",
    "typnamn": "Iakttagaren",
    "djur": "bävern",
    "djurObestamd": "Bäver",
    "kort": "Eftertänksam och rak. Håller distans och tänker själv.",
    "beskrivning": "Eftertänksam och rak. Du lyssnar först och säger sedan det du tycker, utan omsvep. Du bildar dig en egen uppfattning och dras inte med av stämningen i rummet.",
    "iJobbet": "Den som ställer frågan ingen annan har ställt.",
    "baksidan": "Du kan uppfattas som avvaktande, och din invändning kan komma när de andra redan bestämt sig."
  }
}

export const MITTEMELLAN: MittemellanInnehall = {
  "namn": "Mittemellan",
  "typnamn": "Du rör dig mellan färgerna",
  "djur": "lite av alla fyra",
  "beskrivning": "Du ligger nära mitten både i hur utåtriktad och i hur omtänksam du är. Det betyder inte att profilen är tom. Du väljer sätt efter läget i stället för att ha ett som alltid gäller.",
  "iJobbet": "Den som kan ta rollen som saknas i gruppen.",
  "baksidan": "Andra kan ha svårt att veta vilken sida av dig de får i dag.",
  "avslut": "För dig säger de fem personlighetsdragen ovanför mer än färgen. Där syns det som verkligen utmärker dig.",
  "toppen": "Din färg: mittemellan / Läs mer längre ned"
}

export const TVA_FARGER: Record<Farg, Partial<Record<Farg, TvaFargerText>>> = {
  "gron": {
    "gul": {
      "forsta": "Omtänksam och nära mitten i hur utåtriktad du är.",
      "inslag": "Inslaget av gul betyder att du också tar kontakt själv när det behövs."
    },
    "bla": {
      "forsta": "Eftertänksam och lika rak som omtänksam.",
      "inslag": "Inslaget av blå betyder att du också säger emot när du inte håller med."
    }
  },
  "gul": {
    "gron": {
      "forsta": "Omtänksam och nära mitten i hur utåtriktad du är.",
      "inslag": "Inslaget av grön betyder att du också trivs med att lyssna och låta andra ta ordet."
    },
    "rod": {
      "forsta": "Utåtriktad och lika rak som omtänksam.",
      "inslag": "Inslaget av röd betyder att du också säger vad du tycker när det behövs."
    }
  },
  "bla": {
    "gron": {
      "forsta": "Eftertänksam och nära mitten i hur rak eller omtänksam du är.",
      "inslag": "Inslaget av grön betyder att du också märker hur andra har det och tar hänsyn till det."
    },
    "rod": {
      "forsta": "Rak och nära mitten i hur utåtriktad du är.",
      "inslag": "Inslaget av röd betyder att du också tar ordet när något måste avgöras."
    }
  },
  "rod": {
    "gul": {
      "forsta": "Utåtriktad och nära mitten i hur rak eller omtänksam du är.",
      "inslag": "Inslaget av gul betyder att du också bryr dig om stämningen i gruppen."
    },
    "bla": {
      "forsta": "Rak och nära mitten i hur utåtriktad du är.",
      "inslag": "Inslaget av blå betyder att du också kan vänta och tänka innan du driver på."
    }
  }
}

export const DELAR: Record<Facet, DelInnehall> = {
  "c1_self_efficacy": {
    "namn": "Tilltro till egen förmåga",
    "undertext": "Tror att du klarar uppgiften",
    "hogFras": "du litar på att du klarar det",
    "lagFras": "du tvivlar oftare på att du klarar det",
    "situation": "du fick en uppgift du inte gjort förut"
  },
  "c2_orderliness": {
    "namn": "Ordning",
    "undertext": "Vill ha saker på sin plats",
    "hogFras": "du vill ha ordning omkring dig",
    "lagFras": "ordning för ordningens skull lockar dig mindre",
    "situation": "du hade många saker att hålla reda på samtidigt"
  },
  "c3_dutifulness": {
    "namn": "Pålitlighet",
    "undertext": "Håller löften och åtaganden",
    "hogFras": "ditt ord håller",
    "lagFras": "du tar lättare på regler och åtaganden",
    "situation": "ett åtagande blev svårare att hålla än du trott"
  },
  "c4_achievement_striving": {
    "namn": "Målmedvetenhet",
    "undertext": "Sätter mål och driver mot dem",
    "hogFras": "du driver mot mål",
    "lagFras": "du jagar inte nästa mål",
    "situation": "du satte ett mål och drev mot det"
  },
  "c5_self_discipline": {
    "namn": "Självdisciplin",
    "undertext": "Fullföljer det du börjat",
    "hogFras": "du gör klart det du börjat",
    "lagFras": "du har lättare att släppa en uppgift halvvägs",
    "situation": "en uppgift var tråkig men måste bli klar"
  },
  "c6_cautiousness": {
    "namn": "Försiktighet",
    "undertext": "Tänker igenom innan du handlar",
    "hogFras": "du tänker igenom innan du handlar",
    "lagFras": "du fattar beslut snabbt",
    "situation": "du fick fatta ett beslut utan all information"
  },
  "e1_friendliness": {
    "namn": "Värme",
    "undertext": "Hur lätt du blir varm i kontakten med andra",
    "hogFras": "du blir lätt varm i kontakten",
    "lagFras": "du är mer återhållsam i kontakten",
    "situation": "du skulle få en ny kollega att känna sig välkommen"
  },
  "e2_gregariousness": {
    "namn": "Sällskaplighet",
    "undertext": "Hur gärna du är bland många människor",
    "hogFras": "du trivs bland många människor",
    "lagFras": "du trivs inte i stora gäng",
    "situation": "du jobbade i en stor grupp under lång tid"
  },
  "e3_assertiveness": {
    "namn": "Att ta ledningen",
    "undertext": "Hur gärna du kliver fram och styr",
    "hogFras": "du kliver fram när något måste avgöras",
    "lagFras": "du låter gärna andra styra",
    "situation": "ingen tog ledningen i en grupp"
  },
  "e4_activity_level": {
    "namn": "Tempo",
    "undertext": "Hur högt tempo du trivs med",
    "hogFras": "du trivs med högt tempo",
    "lagFras": "du föredrar ett lugnare tempo",
    "situation": "det var högt tempo under en längre period"
  },
  "e5_excitement_seeking": {
    "namn": "Spänningslust",
    "undertext": "Hur mycket du dras till fart och spänning",
    "hogFras": "du dras till fart och spänning",
    "lagFras": "du söker inte spänning",
    "situation": "du tog dig an något nytt med ett osäkert utfall"
  },
  "e6_cheerfulness": {
    "namn": "Glädje",
    "undertext": "Hur ofta du är på gott humör",
    "hogFras": "du sprider gott humör",
    "lagFras": "du visar inte glädjen lika mycket utåt",
    "situation": "stämningen i gruppen var låg"
  },
  "o1_imagination": {
    "namn": "Fantasi",
    "undertext": "Hur gärna tankarna vandrar och bygger nytt",
    "hogFras": "du låter tankarna bygga nytt",
    "lagFras": "du håller dig till det som finns",
    "situation": "du behövde hitta på en lösning som inte fanns"
  },
  "o2_artistic_interests": {
    "namn": "Känsla för form",
    "undertext": "Hur mycket konst, musik och skönhet betyder för dig",
    "hogFras": "form och skönhet betyder mycket för dig",
    "lagFras": "form och skönhet betyder mindre för dig",
    "situation": "hur något såg ut eller kändes spelade roll för resultatet"
  },
  "o3_emotionality": {
    "namn": "Kontakt med känslorna",
    "undertext": "Hur tydligt du märker och sätter ord på dina känslor",
    "hogFras": "du sätter lätt ord på det du känner",
    "lagFras": "du håller känslorna mer för dig själv",
    "situation": "du behövde säga hur något påverkade dig"
  },
  "o4_adventurousness": {
    "namn": "Lust att pröva nytt",
    "undertext": "Hur gärna du byter vanor och provar nytt",
    "hogFras": "du byter gärna vanor",
    "lagFras": "du trivs med dina vanor",
    "situation": "du fick byta arbetssätt helt"
  },
  "o5_intellect": {
    "namn": "Idéintresse",
    "undertext": "Hur gärna du grubblar på svåra frågor och idéer",
    "hogFras": "du tycker om att grubbla på svåra frågor",
    "lagFras": "du är mer intresserad av det praktiska än av teorin",
    "situation": "du behövde sätta dig in i något svårt"
  },
  "o6_liberalism": {
    "namn": "Öppenhet för andra synsätt",
    "undertext": "Hur gärna du ifrågasätter hur saker alltid gjorts",
    "hogFras": "du ifrågasätter gärna hur saker alltid gjorts",
    "lagFras": "du håller gärna fast vid hur saker brukar göras",
    "situation": "någon ville ändra något som alltid fungerat"
  },
  "a1_trust": {
    "namn": "Tillit",
    "undertext": "Hur lätt du litar på andra",
    "hogFras": "du litar lätt på andra",
    "lagFras": "du vill se innan du litar",
    "situation": "du skulle börja jobba med någon du inte kände"
  },
  "a2_morality": {
    "namn": "Uppriktighet",
    "undertext": "Säger det du menar, utan baktankar",
    "hogFras": "du spelar med öppna kort",
    "lagFras": "du kan hålla korten nära kroppen",
    "situation": "det hade varit lättare att inte säga allt"
  },
  "a3_altruism": {
    "namn": "Hjälpsamhet",
    "undertext": "Hur gärna du ställer upp för andra",
    "hogFras": "du ställer upp för andra",
    "lagFras": "du håller dig mer till ditt eget",
    "situation": "en kollega behövde hjälp med något som inte var ditt"
  },
  "a4_cooperation": {
    "namn": "Samarbetsvilja",
    "undertext": "Hur gärna du ger efter för att undvika bråk",
    "hogFras": "du ger gärna efter för sämjans skull",
    "lagFras": "du viker inte i sakfrågor",
    "situation": "ni var oense och någon behövde ge sig"
  },
  "a5_modesty": {
    "namn": "Ödmjukhet",
    "undertext": "Hur lite du lyfter fram dig själv",
    "hogFras": "du lyfter sällan fram dig själv",
    "lagFras": "du står för det du kan",
    "situation": "du behövde berätta om något du gjort bra"
  },
  "a6_sympathy": {
    "namn": "Medkänsla",
    "undertext": "Hur mycket du berörs av hur andra har det",
    "hogFras": "du berörs av hur andra har det",
    "lagFras": "du håller känslor och beslut isär",
    "situation": "någon i din närhet hade det svårt"
  },
  "n1_anxiety": {
    "namn": "Trygghet",
    "undertext": "Hur sällan oro tar över",
    "hogFras": "oro tar sällan över",
    "lagFras": "du oroar dig lättare",
    "situation": "något stod på spel och utfallet var osäkert"
  },
  "n2_anger": {
    "namn": "Tålamod",
    "undertext": "Hur sent irritationen kommer",
    "hogFras": "du behåller tålamodet länge",
    "lagFras": "du tappar tålamodet snabbare i små saker",
    "situation": "något drog ut på tiden eller gick fel för tredje gången"
  },
  "n3_depression": {
    "namn": "Grundstämning",
    "undertext": "Hur ljus vardagen känns",
    "hogFras": null,
    "lagFras": null,
    "situation": null
  },
  "n4_self_consciousness": {
    "namn": "Social trygghet",
    "undertext": "Hur bekväm du är bland nya människor",
    "hogFras": "du är trygg bland nya människor",
    "lagFras": "det tar tid innan du är bekväm bland nya människor",
    "situation": "du skulle presentera dig för en grupp du inte kände"
  },
  "n5_immoderation": {
    "namn": "Måttfullhet",
    "undertext": "Hur lätt du står emot impulser",
    "hogFras": "du står lätt emot impulser",
    "lagFras": "du följer lättare en impuls",
    "situation": "du fick välja mellan det roliga nu och det viktiga sedan"
  },
  "n6_vulnerability": {
    "namn": "Tålighet under press",
    "undertext": "Hur väl du fungerar när det hettar till",
    "hogFras": "du fungerar när det hettar till",
    "lagFras": "press slår hårdare mot dig i stunden",
    "situation": "det blev akut och du behövde agera"
  }
}

export const SKILJER_KORT: Partial<Record<Facet, Partial<Record<Riktning, SkiljerKort>>>> = {
  "c2_orderliness": {
    "mindre": {
      "rubrik": "Du levererar, men inte genom pärmar",
      "forklaring": "Du gör det du lovat och håller tiden. Ordning för ordningens skull lockar dig mindre än de flesta. Var beredd på en fråga om hur du håller koll när det blir många trådar."
    },
    "mer": {
      "rubrik": "Spontan, men med ordning omkring dig",
      "forklaring": "Du jobbar gärna utan fast plan, men du vill ha saker på sin plats. Det är ett eget sätt att hålla ihop ett rörigt läge. Var beredd på en fråga om hur de två går ihop."
    }
  },
  "c6_cautiousness": {
    "mindre": {
      "rubrik": "Strukturerad, men snabb i besluten",
      "forklaring": "Du planerar och gör klart det du börjat, men du väntar inte in all information innan du bestämmer dig. Var beredd på en fråga om hur du väger fart mot risk."
    }
  },
  "c3_dutifulness": {
    "mer": {
      "rubrik": "Flexibel, men ditt ord håller",
      "forklaring": "Du tar saker som de kommer och ändrar gärna planen. Det du lovat håller du ändå, mer än de flesta. Var beredd på en fråga om ett löfte som var svårt att hålla."
    }
  },
  "a4_cooperation": {
    "mindre": {
      "rubrik": "Omtänksam, men du viker inte i sakfrågor",
      "forklaring": "Du bryr dig om hur folk har det, och säger ändå emot när något är fel. Det ger dig ett starkt exempel när någon frågar när du sa emot."
    }
  },
  "a1_trust": {
    "mindre": {
      "rubrik": "Omtänksam, men du vill se innan du litar",
      "forklaring": "Du märker hur andra har det och hjälper gärna till. Förtroende ger du ändå i steg, mer än de flesta. Var beredd på en fråga om hur du bygger förtroende med någon ny."
    }
  },
  "a5_modesty": {
    "mindre": {
      "rubrik": "Omtänksam, och du står för det du kan",
      "forklaring": "Du tar hänsyn till andra men gömmer inte dina egna styrkor. Det är en ovanlig kombination. Var beredd på en fråga om vad du är bäst på."
    }
  },
  "a3_altruism": {
    "mer": {
      "rubrik": "Rak i tonen, först att ställa upp",
      "forklaring": "Du säger som det är och lägger inte mycket tid på stämningen. Ändå ställer du upp för andra mer än de flesta. Var beredd på en fråga om när du hjälpte någon utan att bli tillfrågad."
    }
  },
  "a2_morality": {
    "mer": {
      "rubrik": "Rak i sak, och du spelar med öppna kort",
      "forklaring": "Du driver din linje, men utan baktankar. Den som jobbar med dig vet var du står. Var beredd på en fråga om när ärligheten kostade något."
    }
  },
  "e3_assertiveness": {
    "mer": {
      "rubrik": "Tyst i rummet, tar ledningen när det gäller",
      "forklaring": "Du söker inte sällskap för sällskapets skull, men kliver fram när något måste avgöras."
    },
    "mindre": {
      "rubrik": "Social, men du låter gärna andra styra",
      "forklaring": "Du får energi av människor och tar gärna kontakt, men du kliver inte fram för att leda. Var beredd på en fråga om hur du väljer roll i en grupp."
    }
  },
  "e1_friendliness": {
    "mer": {
      "rubrik": "Tystlåten, men varm när ni väl pratar",
      "forklaring": "Du tar inte mycket plats och hämtar energi i lugnare stunder. I kontakten med andra är du ändå varmare än de flesta. Var beredd på en fråga om hur andra märker att du bryr dig."
    }
  },
  "e4_activity_level": {
    "mer": {
      "rubrik": "Lugn utåt, högt tempo i arbetet",
      "forklaring": "Du söker inte rampljuset, men du trivs med att mycket händer och att det går undan. Var beredd på en fråga om hur du håller tempot när du jobbar på egen hand."
    }
  },
  "e2_gregariousness": {
    "mindre": {
      "rubrik": "Utåtriktad, men inte i stora gäng",
      "forklaring": "Du tar plats och får energi av människor, men helst några åt gången. Var beredd på en fråga om var du kommer till din rätt."
    }
  },
  "o5_intellect": {
    "mindre": {
      "rubrik": "Nytänkande i praktiken, inte i teorin",
      "forklaring": "Du prövar gärna nya sätt att jobba, men grubblar mindre än de flesta på abstrakta frågor. Dina idéer kommer ur verkliga problem. Var beredd på en fråga om hur en av dem uppstod."
    },
    "mer": {
      "rubrik": "Praktisk, men du tycker om att grubbla",
      "forklaring": "Du litar på det beprövade, men svåra frågor lockar dig mer än de flesta. Var beredd på en fråga om ett problem du tänkt länge på."
    }
  },
  "o4_adventurousness": {
    "mindre": {
      "rubrik": "Nyfiken på idéer, trogen dina vanor",
      "forklaring": "Nya tankar lockar dig, men du byter inte gärna hur du lägger upp dagen. Var beredd på en fråga om vad som ger dig stadga när mycket förändras."
    }
  },
  "n4_self_consciousness": {
    "mindre": {
      "rubrik": "Lugn under press, men nya människor tar tid",
      "forklaring": "Hög belastning och motgångar rubbar dig sällan. Det som tar tid är att bli bekväm bland människor du inte känner. Var beredd på en fråga om hur du kommer in i en ny grupp."
    },
    "mer": {
      "rubrik": "Tar intryck, men trygg bland nya människor",
      "forklaring": "Du känner av stämningar starkt, men det tar inte tid för dig att bli bekväm med nya människor. Var beredd på en fråga om ett första möte med en kund eller kollega."
    }
  },
  "n2_anger": {
    "mindre": {
      "rubrik": "Lugn i det stora, kortare tålamod i det lilla",
      "forklaring": "Du behåller lugnet när det verkligen gäller, men småsaker som drar ut på tiden kan irritera dig mer än de flesta. Var beredd på en fråga om vad som irriterar dig och vad du gör då."
    }
  },
  "n6_vulnerability": {
    "mer": {
      "rubrik": "Känner mycket, fungerar när det gäller",
      "forklaring": "Du tar intryck och bär jobbet med dig. När det blir akut fungerar du ändå bättre än de flesta. Var beredd på en fråga om en gång när du höll ihop det mitt i en kris."
    }
  }
}
