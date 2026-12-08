/* data.js – Kottenboten: banor, programkommandon och repliker.
   Teknik åk 4–6, Lgr22 TK.4-6.3.3 (styrning av egna konstruktioner med programmering). */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;
  G.LF = {
 "FRASER": {
  "start": "Kottenboten är redo. Bygg ett program med pilarna och tryck på Kör.",
  "kor": "Kottenboten kör!",
  "ratt": "Rätt! Kottenboten är framme vid nöten.",
  "stopp": "Aj, där är en sten. Ändra i programmet och kör igen.",
 "kant": "Aj, där tar skogen slut. Ändra i programmet och kör igen.",
  "slut": "Programmet tog slut och Kottenboten är inte framme. Prova igen.",
  "tomt": "Programmet är tomt. Lägg till pilar först.",
  "klarniva": "Nivån är klar!",
  "klar": "Alla nivåer är klara! Nu kan du programmera.",
  "framat": "Framåt",
  "vanster": "Sväng vänster",
  "hoger": "Sväng höger"
 },
 "ANTAL": 15,
 "KOMMANDON": [
  {
   "id": "V",
   "namn": "Sväng vänster",
   "ikon": "↰"
  },
  {
   "id": "F",
   "namn": "Framåt",
   "ikon": "▲"
  },
  {
   "id": "H",
   "namn": "Sväng höger",
   "ikon": "↱"
  }
 ],
 "nivaer": [
  {
   "namn": "Nivå 1: rakt fram och sväng",
   "banor": [
    {
     "nr": 1,
     "namn": "Rakt fram",
     "intro": "Nivå 1. Kör rakt fram till nöten. Tre steg framåt räcker.",
     "start": {
      "x": 0,
      "y": 2,
      "d": "O"
     },
     "mal": {
      "x": 3,
      "y": 2
     },
     "stenar": [],
     "losning": [
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 2,
     "namn": "Sväng vänster",
     "intro": "Nivå 2. Nöten ligger ovanför. Sväng först, kör sedan framåt.",
     "start": {
      "x": 2,
      "y": 5,
      "d": "O"
     },
     "mal": {
      "x": 2,
      "y": 2
     },
     "stenar": [],
     "losning": [
      "V",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 3,
     "namn": "Sväng höger",
     "intro": "Nivå 3. Nöten ligger snett nedåt. Kör, sväng och kör igen.",
     "start": {
      "x": 0,
      "y": 0,
      "d": "O"
     },
     "mal": {
      "x": 3,
      "y": 3
     },
     "stenar": [],
     "losning": [
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 4,
     "namn": "Vänd om",
     "intro": "Nivå 4. Nöten ligger bakom Kottenboten. Två svängar vänder den om.",
     "start": {
      "x": 5,
      "y": 5,
      "d": "O"
     },
     "mal": {
      "x": 2,
      "y": 5
     },
     "stenar": [],
     "losning": [
      "V",
      "V",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 5,
     "namn": "Upp till vänster",
     "intro": "Nivå 5. Kör först, sväng sedan och kör upp till nöten.",
     "start": {
      "x": 0,
      "y": 3,
      "d": "O"
     },
     "mal": {
      "x": 3,
      "y": 0
     },
     "stenar": [],
     "losning": [
      "F",
      "F",
      "F",
      "V",
      "F",
      "F",
      "F"
     ]
    }
   ]
  },
  {
   "namn": "Nivå 2: runt stenarna",
   "banor": [
    {
     "nr": 6,
     "namn": "Runt stenen",
     "intro": "Nivå 6. En sten ligger i vägen. Kör runt den.",
     "start": {
      "x": 0,
      "y": 2,
      "d": "O"
     },
     "mal": {
      "x": 4,
      "y": 2
     },
     "stenar": [
      {
       "x": 2,
       "y": 2
      }
     ],
     "losning": [
      "V",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F",
      "H",
      "F"
     ]
    },
    {
     "nr": 7,
     "namn": "Genom gången",
     "intro": "Nivå 7. Stenen spärrar den raka vägen. Hitta en gång runt.",
     "start": {
      "x": 0,
      "y": 4,
      "d": "O"
     },
     "mal": {
      "x": 5,
      "y": 4
     },
     "stenar": [
      {
       "x": 2,
       "y": 4
      },
      {
       "x": 3,
       "y": 1
      },
      {
       "x": 3,
       "y": 2
      },
      {
       "x": 3,
       "y": 3
      }
     ],
     "losning": [
      "H",
      "F",
      "V",
      "F",
      "F",
      "F",
      "F",
      "F",
      "V",
      "F"
     ]
    },
    {
     "nr": 8,
     "namn": "Runt stenarna",
     "intro": "Nivå 8. Flera stenar står i vägen. Kör runt dem.",
     "start": {
      "x": 0,
      "y": 0,
      "d": "O"
     },
     "mal": {
      "x": 5,
      "y": 5
     },
     "stenar": [
      {
       "x": 1,
       "y": 1
      },
      {
       "x": 2,
       "y": 1
      },
      {
       "x": 3,
       "y": 1
      },
      {
       "x": 3,
       "y": 2
      },
      {
       "x": 1,
       "y": 3
      },
      {
       "x": 2,
       "y": 3
      },
      {
       "x": 3,
       "y": 3
      },
      {
       "x": 1,
       "y": 4
      }
     ],
     "losning": [
      "F",
      "F",
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 9,
     "namn": "Hela vägen över",
     "intro": "Nivå 9. Nöten ligger i motsatt hörn. Bygg en lång väg.",
     "start": {
      "x": 5,
      "y": 0,
      "d": "O"
     },
     "mal": {
      "x": 0,
      "y": 5
     },
     "stenar": [
      {
       "x": 4,
       "y": 1
      },
      {
       "x": 4,
       "y": 2
      },
      {
       "x": 2,
       "y": 2
      },
      {
       "x": 2,
       "y": 3
      },
      {
       "x": 2,
       "y": 4
      },
      {
       "x": 1,
       "y": 4
      }
     ],
     "losning": [
      "H",
      "F",
      "F",
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 10,
     "namn": "Mellan stenarna",
     "intro": "Nivå 10. Stenarna står tätt. Kör mellan dem.",
     "start": {
      "x": 3,
      "y": 5,
      "d": "O"
     },
     "mal": {
      "x": 3,
      "y": 0
     },
     "stenar": [
      {
       "x": 3,
       "y": 3
      },
      {
       "x": 2,
       "y": 2
      },
      {
       "x": 4,
       "y": 2
      },
      {
       "x": 1,
       "y": 1
      },
      {
       "x": 5,
       "y": 1
      }
     ],
     "losning": [
      "V",
      "V",
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F"
     ]
    }
   ]
  },
  {
   "namn": "Nivå 3: långa vägar",
   "banor": [
    {
     "nr": 11,
     "namn": "Trappan",
     "intro": "Nivå 11. Stenarna bildar en trappa. Kör runt dem.",
     "start": {
      "x": 0,
      "y": 5,
      "d": "O"
     },
     "mal": {
      "x": 5,
      "y": 0
     },
     "stenar": [
      {
       "x": 1,
       "y": 4
      },
      {
       "x": 2,
       "y": 3
      },
      {
       "x": 3,
       "y": 2
      },
      {
       "x": 4,
       "y": 1
      }
     ],
     "losning": [
      "F",
      "F",
      "F",
      "F",
      "F",
      "V",
      "F",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 12,
     "namn": "Ut ur ringen",
     "intro": "Nivå 12. Kottenboten står inringad. Hitta ut först.",
     "start": {
      "x": 2,
      "y": 2,
      "d": "O"
     },
     "mal": {
      "x": 5,
      "y": 5
     },
     "stenar": [
      {
       "x": 3,
       "y": 2
      },
      {
       "x": 2,
       "y": 3
      },
      {
       "x": 4,
       "y": 4
      },
      {
       "x": 1,
       "y": 1
      }
     ],
     "losning": [
      "V",
      "F",
      "H",
      "F",
      "F",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 13,
     "namn": "Stenröset",
     "intro": "Nivå 13. Många stenar. Tänk efter innan du trycker på Kör.",
     "start": {
      "x": 0,
      "y": 0,
      "d": "O"
     },
     "mal": {
      "x": 4,
      "y": 4
     },
     "stenar": [
      {
       "x": 1,
       "y": 0
      },
      {
       "x": 2,
       "y": 2
      },
      {
       "x": 3,
       "y": 3
      },
      {
       "x": 5,
       "y": 4
      },
      {
       "x": 4,
       "y": 5
      },
      {
       "x": 1,
       "y": 3
      },
      {
       "x": 3,
       "y": 1
      }
     ],
     "losning": [
      "H",
      "F",
      "F",
      "F",
      "F",
      "V",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 14,
     "namn": "Långt bort",
     "intro": "Nivå 14. Nöten ligger längst bort. Dela upp vägen i bitar.",
     "start": {
      "x": 5,
      "y": 5,
      "d": "O"
     },
     "mal": {
      "x": 0,
      "y": 0
     },
     "stenar": [
      {
       "x": 4,
       "y": 4
      },
      {
       "x": 4,
       "y": 5
      },
      {
       "x": 3,
       "y": 3
      },
      {
       "x": 2,
       "y": 2
      },
      {
       "x": 1,
       "y": 1
      },
      {
       "x": 2,
       "y": 4
      },
      {
       "x": 3,
       "y": 1
      }
     ],
     "losning": [
      "V",
      "F",
      "F",
      "F",
      "F",
      "F",
      "V",
      "F",
      "F",
      "F",
      "F",
      "F"
     ]
    },
    {
     "nr": 15,
     "namn": "Sista hindret",
     "intro": "Nivå 15. Sista banan. Stenarna ligger i två rader.",
     "start": {
      "x": 0,
      "y": 3,
      "d": "O"
     },
     "mal": {
      "x": 5,
      "y": 1
     },
     "stenar": [
      {
       "x": 1,
       "y": 3
      },
      {
       "x": 2,
       "y": 3
      },
      {
       "x": 3,
       "y": 3
      },
      {
       "x": 4,
       "y": 3
      },
      {
       "x": 2,
       "y": 1
      },
      {
       "x": 3,
       "y": 1
      },
      {
       "x": 1,
       "y": 5
      },
      {
       "x": 4,
       "y": 5
      }
     ],
     "losning": [
      "V",
      "F",
      "H",
      "F",
      "F",
      "F",
      "F",
      "F",
      "V",
      "F"
     ]
    }
   ]
  }
 ]
};
})();
