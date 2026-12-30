# Nya uppgifter till ordförrådet

Testet övar vuxna jobbsökande inför rekryteringstest och I-provet. Många har aldrig gjort ett test förut. Allt ska vara enkelt, korrekt och entydigt.

## Radformat (en rad per uppgift, exakt nio fält skilda av |)
form|nivå|ordklass|ord|rätt svar|fyra fel svar|ordets betydelse|exempelmening|minnesknep

- form: S synonym, M motsats, L ord i mening, P ordpar. nivå: g, a, e. ordklass: a adjektiv, v verb, s substantiv, b adverb.
- Fel svar skiljs med ; och skrivs ord=betydelse. Sätt ! före motsatsen (i S) eller en synonym till ordet (i M). Sätt ~ före ett ord som liknar uppslagsordet i ljud eller stavning.
- S: `S|g|v|berömma|prisa|belöna=ge något som tack för en insats;~drömma=se bilder när man sover;tacka=säga att man är tacksam;!kritisera=peka på det som är dåligt|säga att något eller någon är bra|Chefen berömde laget för den snabba leveransen.|`
- M: rätt svar har betydelse med =. `M|g|a|feg|modig=som vågar göra det som är svårt|!rädd=som känner fara;elak=som vill göra andra illa;svag=som har lite kraft;ärlig=som talar sanning|som inte vågar|Han kände sig feg när han inte sa ifrån.|`
- L: ordet ÄR rätt svar, fältet rätt svar är ett bindestreck. Exempelmeningen har exakt ett ___ där ordet passar i sin grundform. `L|g|v|spara|-|!slösa=använda för mycket av något;låna=få använda och sedan lämna tillbaka;tjäna=få pengar för arbete;betala=ge pengar för något|lägga undan till senare|Vi har för lite ved kvar, så vi måste ___ på den om den ska räcka hela vintern.|`
- P: ord är a:b:c, svaret d så att a hör till b som c hör till d. Fel svar har en kort förklaring i stället för betydelse (efter "Du valde X, men ..."). Betydelsefältet är två meningar: en om a och b, en om c och d, med SAMMA satsbyggnad. Exempelfältet tomt. `P|g|s|finger:hand:tå|fot|ben=tårna sitter på foten, inte direkt på benet;sko=en sko har man på sig;nagel=nageln sitter på tån, inte tvärtom;häl=hälen är en annan del av foten|Fingret är en del av handen. Tån är en del av foten.||`

## Krav på varje uppgift
1. Exakt ETT svar är rätt. Pröva varje fel svar på allvar: kan någon försvara det med en ordbok är det fel att ha med. Inget fel svar får vara synonym till ordet (i S), motsats till ordet (i M) eller passa i meningen (i L). I L ska meningen innehålla en tydlig ledtråd som utesluter de andra fyra, både i betydelse och grammatik.
2. Alla fem svar har samma ordklass och samma form som ordet: verb i infinitiv, adjektiv i grundform, substantiv i obestämd form singular.
3. Rätt svar ska vara en vedertagen synonym eller motsats. Undvik motsatser som bildas med o-, in-, miss- eller som delar ordstam med ordet (förstärka och försvaga). Undvik fackord och ord ingen möter.
4. Betydelser skrivs med egna, enkla ord, aldrig avskrivna ur en ordbok, och utan ordet självt. Adjektiv: "som ...". Verb: "göra ..." utan "att". Substantiv: beskrivning utan "som" först. Liten bokstav först, ingen punkt. De fem svaren ska ha olika betydelser, och ingen annan betydelse än det rättas får stämma på ordet.
5. Exempelmeningen är naturlig, innehåller ordet (gärna böjt), visar betydelsen och slutar med punkt. Ingen upprepar en annan mening i banken.
6. Minnesknepet är frivilligt. Skriv det bara när det är sant och hjälper: ordets ursprung eller en tydlig koppling. Hellre tomt.
7. Rätt svar ska inte sticka ut: inte alltid längst, kortast, vanligast eller ovanligast. Lägg gärna fel svar på samma svårighet som det rätta. Ungefär varannan uppgift har ett ~ord, och nästan alla S och M har ett !ord.
8. Ordet får inte redan finnas i `.tarn-tmp/ord/anvanda.txt` som uppslagsord i någon nivå, och inte två gånger hos dig. Samma ordpar i omvänd ordning räknas också som upprepning.
9. Inga långa tankstreck. Inga namn på riktiga företag eller personer. Inget om politik, religion, sjukdom eller stötande ämnen.

## Nivåer
- g: ord de flesta vuxna möter varje vecka men som kräver eftertanke (hänsyn, granska, påtaglig).
- a: ord i tidningar, avtal och arbetsliv (avvakta, förlika, ansenlig, prekär).
- e: ovanliga ord i skriven svenska, som i högskoleprovets ORD (persistent, uppväga, frugal). Verkliga ord som finns i Svenska Akademiens ordlista.

## Så här arbetar du
Skriv filerna med ett verktyg för filskrivning, UTF-8 utan BOM, en rad per uppgift och inget annat. När allt är skrivet: läs varje rad en gång till utan att titta på facit, lös den själv, och byt ut den om du tvekar. Räkna raderna och kontrollera med ett litet node-skript att varje rad har nio fält och fyra fel svar (L har ___ en gång). Ändra inga andra filer. Kör inget mot nätet.
