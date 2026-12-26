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

## Landing page con prenotazione
`landing.html`: presentazione breve e calendario. `prenotazioni.gs`: script Google gratuito che legge gli
impegni da Google Calendar, mostra solo gli orari liberi e crea l'appuntamento con invito al cliente.

1. Con l'account dell'agenda: script.google.com, Nuovo progetto, incolla `prenotazioni.gs`, aggiorna le impostazioni.
2. Esegui `prova` e concedi i permessi.
3. Esegui il deployment, Nuovo deployment, App web. Esegui come: Io. Accesso: Chiunque.
4. Copia l'indirizzo che finisce con `/exec` in `AGENDA`, in fondo a `landing.html`.
5. Compila `PREZZO`, `ALBO`, `PIVA`, `PRIVACY`: la barra "Bozza" sparisce quando c'e' tutto.

Senza `AGENDA` la pagina funziona in prova e non crea appuntamenti. Dopo ogni modifica allo script serve
una nuova versione del deployment. Lo script e' stato provato con servizi Google simulati, non su un account reale.
