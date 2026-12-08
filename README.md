# Kottenboten

Programmeringspussel i teknik för åk 4–6. Barnet bygger ett program av pilar som styr Kottenboten
genom skogen fram till nöten. Lgr22: *Styrning av egna konstruktioner eller andra föremål med
programmering.*

- 15 banor i 3 nivåer, ritade i canvas (inga bildfiler).
- Röst: förinspelade mp3 med rösten **omni** (Shipholm) – ingen talsyntes.
- `node verify.cjs` kontrollerar att varje bana går att lösa, att lösningen är kortast och att varje
  replik har en mp3.
- `python3 mp3.py` (kräver `SHIPHOLM_API_KEY`) genererar röstfilerna.
- `python3 gor_ikon.py` ritar ikonerna.

Publicerad på https://kottenboten.shipholm.dev och i katalogen på skolappar.org.
