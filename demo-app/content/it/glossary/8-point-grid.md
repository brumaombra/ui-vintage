---
term: "Griglia a 8 punti"
definition: "Una regola per gli spazi: ogni margine, padding e dimensione è un multiplo di 8 pixel."
example: "Una card ha 24px di padding, 16px tra una riga e l'altra e un pulsante alto 40px. Sono tutti multipli di 8, quindi le parti si allineano."
aliases: ["griglia 8pt"]
relatedTerms: ["design-token"]
relatedPosts: ["designing-a-reusable-editorial-system"]
sources:
  - title: "Tailwind CSS: theme variables"
    url: "https://tailwindcss.com/docs/theme"
language: "it"
---

Il vantaggio della griglia è avere meno decisioni da prendere. Con otto valori ammessi invece di ottanta, due persone che non si conoscono danno lo stesso ritmo a due schermate.

I dettagli piccoli, come lo spazio tra un'icona e la sua etichetta, spesso richiedono un mezzo passo di 4 pixel. Quasi tutti i sistemi danno un nome a questi passi con un design token, così nessuno scrive il numero a mano.