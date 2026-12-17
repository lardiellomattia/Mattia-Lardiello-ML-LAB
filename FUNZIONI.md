# ML LAB — Gestionale: descrizione delle funzioni

Web app per la gestione dello studio di personal training e coaching ML LAB.
È un'unica pagina, utilizzabile da Mac, PC, iPhone e tablet, anche aggiunta alla schermata Home come app.

---

## 1. Panoramica

| Area | A cosa serve |
|---|---|
| **Oggi** | La giornata in una sola vista: appuntamenti, scadenze, promemoria, compleanni |
| **Anagrafica** | Ogni persona una volta sola, collegata a tutti i suoi percorsi |
| **Percorsi coaching** | Clienti in coaching: check, pagamenti a rate, rinnovi, misure, note |
| **Solo visite** | Clienti seguiti con visite singole a pagamento |
| **Sedute personal** | Pacchetti di PT letti da Google Calendar, pagamenti e rinnovi |
| **Nutrizione** | Cartelle e piani nutrizionali, con storico |
| **Allenamento** | Protocolli (mesocicli, workout, esercizi) e volume di lavoro |
| **Consulenze** | Prime consulenze con anamnesi, check e passaggio a un percorso |
| **Appuntamenti** | Agenda settimanale sincronizzata con Google Calendar |
| **Ingressi** | Prenotazioni della postazione ("Prenota il tuo spazio in ML LAB") |
| **Collaboratori** | Fasce orarie settimanali di ogni collaboratore |
| **Promemoria** | Cose da fare con data, priorità e calendario |
| **Previsionale & Finanze** | Incassi, previsioni, costi, affitti, utile del mese |
| **Virtual ML Coach** | Assistente AI che legge e aggiorna i dati su richiesta |

---

## 2. Clienti e cartelle

### Anagrafica
- Una scheda per persona con contatti, anamnesi, check dettagliati e diario.
- La stessa persona può avere più percorsi (coaching, PT, nutrizione, allenamento) senza dati doppi.
- **Diario del cliente**: segnalazioni nel tempo (dolori, infortuni, feedback), condiviso da tutti i percorsi.
- Compleanni in evidenza.

### Cartella cliente (coaching e visite)
- **Pacchetto attivo**: data di inizio, rinnovo, servizio, tipo di pagamento.
- **Percorso 🏋🏻 / 🍏**: due caselle per indicare allenamento, nutrizione o entrambi (360°). L'icona compare anche nell'elenco.
- **Check**:
  - piano generato in automatico, con cadenza in settimane e sequenza di tipi (Live+PT, Online, Live…);
  - date prevista, fissata ed effettiva;
  - pulsante **📅 Agenda**: griglia oraria con gli appuntamenti di Google Calendar, per scegliere il giorno. Puoi proporre più date al cliente via WhatsApp (orari a passi di 15 minuti), poi fissarne una e creare l'appuntamento;
  - **📥 Consegnato**: per il check online da revisionare, che non risulta scaduto. Crea il promemoria "Revisionare check *Nome*" al primo venerdì disponibile;
  - **✓ Revisionato**: il check risulta svolto e il promemoria si spunta da solo.
- **Visite**: prezzo per visita personalizzabile e opzione contanti (incasso a parte).
- **Misure**:
  - peso, pliche, circonferenze, massa grassa e magra;
  - **import del PDF di CoachPlus**, anche trascinando il file, con le pliche aggiuntive per l'uomo (ascellare, pettorale);
  - controllo dei doppioni quando una misura con la stessa data esiste già;
  - collegamento della misura a un'anamnesi o a un check.
- **🧍 Body scanner 3D**:
  - figura uomo o donna in base al genere, con le zone di grasso colorate;
  - confronto tra due misure (differenze per zona);
  - data e collegamento ad anamnesi o check modificabili.
- **Pagamenti a rate**:
  - indicando il numero di rate, le successive si generano all'ultimo venerdì dei mesi seguenti;
  - data di pagamento effettiva: in Finanze l'incasso cade nel mese in cui è stato pagato;
  - **richiesta di pagamento inviata**: crea due promemoria al venerdì successivo, "Verificare pagamento *Nome*" e "Fattura pagamento *Nome*". Il primo si spunta da solo quando la rata risulta pagata.
- **⏸ Pausa**: sospende il cliente per un periodo (es. 1 mese). Sposta check e scadenze e alla ripresa ricalcola i giorni non usati.
- **📝 Note**: appunti datati (messaggio del cliente, prossimo step, nota libera), con indicatore degli step da fare.
- **Contatto**: "contattato oggi", "ieri" o in un'altra data con un tocco.
- **Anamnesi e check dettagliati**: moduli compilabili, esportabili in PDF.

### Colori di urgenza (con legenda cliccabile)
| Colore | Significato |
|---|---|
| 🔴 Rosso | Scaduto (check passato o pagamento in ritardo) |
| 🟠 Arancione | Check da fissare entro 15 giorni |
| 🔵 Blu | Check già fissato nei prossimi 7 giorni |
| 🟣 Viola | Check consegnato, da revisionare |
| 🟢 Verde | Tutto in regola |
| ⚪ Grigio tratteggiato | Cliente in pausa |

---

## 3. Sedute personal
- Legge da Google Calendar gli appuntamenti "1a PT *Nome*", "2a PT"… e le "Consulenza *Nome*".
- Pacchetti da 1, 5 o 10 PT e consulenze.
- **Tariffa libera**: scegli dal tariffario (70/150/250/300/330/400 €) o scrivi l'importo, anche con i decimali.
- **Prezzo della consulenza per cliente** (di base 70 €). Cambiandolo, le consulenze già fatte restano al prezzo di prima.
- Pagamenti: saldato, acconti, importo modificabile, note.
- **Pagamento in anticipo del pacchetto successivo**: l'incasso è registrato nel mese giusto e il rinnovo non viene più stimato.
- PT di coppia: scelta di chi paga.
- "Incasso a parte" (contanti), escluso dai totali del mese.
- Barra di avanzamento delle sedute del pacchetto e stima del prossimo rinnovo.
- Stato del cliente: attivo, in pausa, interrotto, con Riccardo.

---

## 4. Consulenze
- Scheda con anamnesi e check della prima consulenza, esportabili in PDF.
- Tipo a pagamento o gratuita, con importo.
- **➜ Inizia un percorso**: crea la cartella in Coaching, Solo visite o Sedute personal copiando nome, anamnesi e check. In alternativa collega la consulenza a una cartella esistente, oppure affida la persona a Riccardo.
- **⏳ Conferma (o Collega) · deve ancora pagare**: con importo e data entro cui incassare. Crea il promemoria "Incassare pagamento *Nome*" e, nel coaching, la rata da pagare.
- Grafico mensile delle consulenze e dei percorsi iniziati.

---

## 5. Nutrizione
- Cartelle nutrizionali sul modello "Reset", con piani, pasti e alimenti.
- **Storico** consultabile in un pannello laterale senza chiudere il piano.
- Calcolatrice sopra i piani: il risultato si inserisce nella casella su cui stai lavorando.
- Misure collegate alla cartella cliente.
- PDF del piano per il cliente.

## 6. Allenamento
- Protocolli: macrociclo, mesocicli, workout ed esercizi.
- Dalla data di inizio calcola mesociclo e settimana in corso.
- Grafici del volume (serie per gruppo muscolare e settimana).
- In **Oggi**: avviso dei mesocicli che finiscono entro 7 giorni.
- PDF con esercizi, serie e ripetizioni.

---

## 7. Agenda e promemoria

### Appuntamenti (Google Calendar)
- Vista settimanale sincronizzata: crea, modifica e cancella appuntamenti.
- Ospiti con stato della risposta (accettato, rifiutato, forse).
- **WhatsApp**:
  - conferma dell'appuntamento pronta al salvataggio (testo modificabile, un tocco per inviarla);
  - sollecito il giorno prima, con avviso quando è ora di mandarlo.
- Controllo degli appuntamenti non riconosciuti (possibili PT o consulenze scritte in modo diverso).

### Promemoria
- Promemoria con data, nota, priorità e menzione dei clienti (@nome).
- Mini calendario con i giorni che hanno promemoria.
- Promemoria creati in automatico dall'app: revisione check, verifica pagamento, fattura, incasso.
- Import di promemoria da testo.

### Oggi
- Appuntamenti del giorno, scadenze, promemoria, compleanni e mesocicli in chiusura.

---

## 8. Ingressi e Collaboratori
- **Ingressi**: prenotazioni della postazione lette dall'agenda, con prezzo, pagato o da pagare e ingressi aggiunti a mano. Restano salvati anche se l'appuntamento viene cancellato.
- **Collaboratori**: fasce orarie settimanali per collaboratore. Gli stati sono confermata (verde), con cliente da confermare (azzurro) e libera (giallo).

---

## 9. Previsionale & Finanze
- Incassato e da incassare del mese, per fonte: Coaching, Visite, Personal, Consulenze, Ingressi.
- **Previsioni**: rate in scadenza e rinnovi stimati.
- **💸 Costi dell'attività** per mese:
  - categorie: affitto, mutuo, utenze luce/gas/acqua/Wi-Fi, ricarica telefonica, Nexi, commissioni bonifico, software di gestione, attrezzatura, lavori e manutenzione, marketing, commercialista, tasse, collaboratori, formazione, assicurazione, altro;
  - pulsante per copiare una spesa;
  - **utile del mese** (incassi meno costi).
- **🏠 Affitti** della postazione.
- **Tariffe clienti**: pacchetto e tariffa di ogni cliente in un'unica schermata.
- **CSV degli incassi del mese** per il commercialista.
- **Avvisi "da fatturare"** per l'app ML LAB — Business: quando un pagamento risulta saldato, lascia un avviso nella cartella Google Drive "ML LAB - da fatturare".
- Clic sul nome del cliente: apre la sua cartella.

---

## 10. Virtual ML Coach (assistente AI)
Assistente Claude integrato che, su richiesta, può:
- cercare clienti e dare un **riepilogo** della situazione;
- creare e modificare clienti, check e rate (pagata, richiesta inviata, nuova rata);
- leggere l'agenda e preparare o modificare appuntamenti;
- aggiungere consulenze e promemoria;
- gestire la cartella delle sedute, il diario del cliente e i protocolli di allenamento.

---

## 11. Strumenti generali
- **Sincronizzazione** tra Mac, iPhone e altri dispositivi tramite l'account Claude.
- **Annulla** (Ctrl+Z / Cmd+Z) delle ultime modifiche.
- **Backup completo su Google Drive** (file "ML LAB - backup.json").
- **Import ed export CSV** dei clienti.
- **Ricerca globale** di clienti in tutte le sezioni.
- **Banner delle scadenze** (rosso e arancione) con elenco filtrato.
- **Notifiche del Mac** con l'app aperta: scadenze e solleciti WhatsApp.
- Riordino degli elementi trascinandoli; calendario personalizzato per i campi data.
- Funziona da computer (menu laterale) e da telefono (menu in basso).

---

## 12. Privacy e sicurezza dei dati
- I dati dei clienti restano nell'account Claude del titolare e nel suo Google Calendar e Google Drive. Il codice dell'app non contiene dati dei clienti.
- Anamnesi, misure e check sono **dati sanitari**: servono il consenso scritto del cliente e un'informativa privacy aggiornata.
- Proteggere i dispositivi con Face ID o un codice, attivare la verifica in due passaggi sugli account Google e Claude, non condividere la cartella "ML LAB - da fatturare".
- Nei messaggi WhatsApp e nelle notifiche: solo nome, data e ora. Mai peso, misure o informazioni sanitarie.
- Esportazioni CSV e PDF: inviarle con canali sicuri e cancellare le copie che non servono più.
