# Sito psicologo con prenotazione (demo)

Pagina unica: apri `index.html` in un browser. Tutti i dati sono di esempio.

- Sito pubblico: presentazione, tariffe, FAQ, prenotazione.
- Area riservata (`#area`): appuntamenti, orari settimanali, ferie, canali di provenienza.
- Giorno di apertura, orari iniziali e preavviso: costanti in cima allo script.

## Limiti della demo
Le prenotazioni restano nel `localStorage` del singolo browser, l'area riservata **non è protetta**
e non partono email o SMS. Non usarla con dati reali.

## Prima della pubblicazione
1. Server e database con controllo atomico dell'orario, oppure un servizio di prenotazione esterno.
2. Accesso protetto all'area riservata.
3. Email/SMS di conferma, promemoria e annullamento.
4. Nome, Ordine e numero di Albo, sede, contatti, tariffe, partita IVA.
5. Informativa privacy completa e accordi con i fornitori; font ospitati in locale (ora da Google Fonts).
6. Verifica dei testi e della chiamata gratuita con l'Ordine.

## Landing page
`landing.html`: versione breve per il link in bio. In fondo al file vanno compilati `PRENOTA`
(pagina di prenotazione di Google Calendar), `ALBO`, `PIVA` e `PRIVACY`; la barra "Bozza" sparisce
quando sono tutti presenti. Senza `PRENOTA` i pulsanti aprono Instagram.
