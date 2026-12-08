# Kottenboten

**Mål (en sak):** eleven ska kunna styra något med ett program – en följd av kommandon – och förstå att
programmet måste delas upp i steg och riktningar för att nå fram.

**Målgrupp:** teknik åk 4–6 (ca 10–12 år). Spelas på iPad, funkar även med mus/tangentbord.

**Kärnmekanik (touch först):** barnet trycker på pilar (sväng vänster, framåt, sväng höger) som läggs i en
programrad, trycker **Kör** och ser Kottenboten utföra programmet steg för steg. En sten eller skogens kant
stoppar roboten; programmet finns kvar så att barnet kan ändra ett steg och köra igen.

**5-minuterssession:** 3 nivåer × 5 banor, från tre raka steg till banor som kräver 10–15 kommandon.

**Belöning barnet kan berätta om:** stjärnor per nivå och att det själv har "skrivit ett program som
robotar kan följa".

**Vad barnet lär:** sekvens, riktning, felsökning (ändra ett steg, inte allt), att datorn gör precis det man
säger – inte det man menar.

**Lgr22 (Teknik åk 4–6):** ”Styrning av egna konstruktioner eller andra föremål med programmering.”
(Kunskapskravet för programmering i teknik, TK.4-6.3.3.)

**Varför iPad:** allt ritas i canvas (ingen bildfil), hela appen ryms på en skärm utan scroll, knapparna är
minst 64 px, rösten är förinspelade mp3 (omni) och ingen talsyntes används.

## Testplan (mätbar)
- Spelbart med bara fingrar: hela bana 1 och 2 klaras med `Input.dispatchTouchEvent`.
- Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` vid 1024×768, 768×1024,
  390×844, 1440×900.
- Alla synliga knappar ≥ 44 px, kommandoknapparna ≥ 64 px.
- Varje mening appen säger har en mp3 (`verify.cjs`), `grep -c speechSynthesis` = 0.
- Varje bana har en lösning som når nöten, och den är den kortaste (BFS i `verify.cjs`).
- Ingen inloggning, ingen reklam, inga länkar ut, ingen analytics utöver kodsnutten.
- Kottens hörn (80×80 px uppe till vänster) tomt på start-, spel- och nivåklar-skärmen.
