# Sito de Il Sellino Spiritato APS

Versione di prova. Sito statico: nessun programma da installare, nessun cookie, nessun servizio esterno.

- `index.html`: testi e struttura
- `stile.css`: colori e impaginazione
- `sito.js`: modulo che prepara l'email
- `pagamenti.js`: importo della quota e collegamenti Stripe e IBAN, unico punto da compilare
- `iscrizione.html`, `iscrizione.js`: domanda di ammissione, da stampare o salvare in PDF
- `privacy.html`: informativa
- `assets/statuto.pdf`: statuto depositato al RUNTS, senza l'immagine della firma
- `assets/`: logo, foto, caratteri

Prima di passare al dominio definitivo: togliere la riga `robots` in `index.html` e mettere l'indirizzo completo in `og:image`.

Prima di aprire le iscrizioni: quota approvata dall'assemblea, informativa approvata dal direttivo, collegamenti Stripe e IBAN in `pagamenti.js`, riquadri "prova" tolti da `iscrizione.html` e `privacy.html`. Se cambia l'informativa, aggiornare la versione anche nella domanda.

Caratteri: Anton e Archivo, licenza SIL Open Font License 1.1.
Logo, testi e foto: Il Sellino Spiritato APS.
