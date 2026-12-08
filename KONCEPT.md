# Tidsstegen – förr, nu och sedan

**Mål (en sak):** barnet ska kunna skilja på dåtid, nutid och framtid genom att lägga vardagliga
saker i rätt ordning i tiden.

**Målgrupp:** historia åk 1–3 (katalogen: 3–6, Spel, Alla enheter). Läses inte – allt är bilder,
två till tre kort och en uppläst fråga.

**Kärnmekanik (touch först):** korten ligger blandade. Barnet trycker på det som är äldst, sedan
näst äldst. Rätt kort flyttar upp i tidslinjen med en siffra; fel kort skakar och kostar ingenting.
Nivå 1: två kort, "vilket är äldst?". Nivå 2: tre kort i ordning. Nivå 3: tre kort där det sista är
något som prövas i dag och kanske blir vanligt i framtiden (drönarleverans, självkörande buss).

**Session:** tolv uppgifter, tre nivåer, ca 5 minuter. Stjärna bara när barnet svarar rätt på första
försöket; efter två fel pulserar rätt kort.

**Belöning barnet kan berätta om:** "Jag vet att baljan kom före tvättmaskinen och att brevet kom
före mobilen."

**Vad barnet lär:** tidslinje och tidsbegreppen dåtid/nutid/framtid, och att vardagliga föremål
berättar om hur människor levde förr.

**Lgr22 (historia åk 1–3):**
- HI.1-3.4.4 – Tidslinjer och tidsbegreppen dåtid, nutid och framtid.
- HI.1-3.2.2 – Hemortens historia och vad närområdets platser, byggnader och vardagliga föremål kan berätta om livet där under olika tider.
- HI.1-3.1.2 – Skildringar av människors levnadsvillkor förr i tiden, till exempel i barnlitteratur, sånger och filmer. Minnen berättade av människor som lever nu.

**Varför iPad:** inga ord att läsa i spelplanen, två till tre stora kort per uppgift, allt ryms utan
scroll i landskap och porträtt, ljudet är förrenderade mp3 (omni) och appen fungerar helt tyst.

## Testplan (mätbar)
1. Spelbar med bara fingrar: alla tolv uppgifter går att lösa med tryck; ingen dra-eller-släpp.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768,
   768×1024, 390×844 och 1440×900, både före och efter att förklaring och Nästa visas.
3. Svenska i barnets nivå, "du", å ä ö; frågan både skriven och uppläst.
4. Återkoppling + nytt försök: fel → "Inte den. Tänk efter: vad fanns först?", andra felet → rätt
   kort pulserar; ingen bestraffning, ingen game over.
5. Ingen inloggning, inga länkar ut, ingen reklam, ingen analytics utöver kottens kodsnutt.
6. Korrekt fakta: ordningen är vedertagen svensk teknik- och vardagshistoria; inga årtal påstås i
   spelplanen, och de årtal som nämns i vuxenrutan är belagda.
7. Ljud: varje replik har en mp3; `grep -c speechSynthesis` i public/ ger 0.
8. Kottens 80×80-hörn tomt i start, spel och slutskärm.

## Testresultat (2026-12-08)
- Hela sessionen 12/12 spelad lokalt via `__spel`-kroken genom alla tre nivåer till slutrutan
  (12 stjärnor), felvägen prövad (två fel → puls på rätt kort, ingen stjärna).
- 0 px scroll i alla fyra storlekar; minsta synliga tryckyta 52 px (ljudknappen), korten 495×492
  på 1024×768.
- 32 repliker, 32 mp3, 0 `speechSynthesis`.
- Kortbild 1200×900 tagen från nivå 1 med ett placerat kort i tidslinjen.

## Källor
Vedertagen svensk teknik- och vardagshistoria (tvättmaskinen i hemmen under 1900-talet,
mikrovågsugnen på 1970-talet, mobiltelefonen från 1990-talet). Inga bilder eller figurer är
kopierade; allt ritas i kod.
