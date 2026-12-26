// Collega la landing page a Google Calendar. Va incollato su script.google.com
// con l'account Google che possiede l'agenda. Istruzioni nel README.

// ===== IMPOSTAZIONI =====
const NOME = 'Anna Esempio';       // compare nell'invito che riceve il cliente
const APERTURA = '2027-01-07';     // primo giorno prenotabile
const GIORNI = 56;                 // quanti giorni in avanti
const PREAVVISO_ORE = 24;
const MAX_AL_GIORNO = 15;          // nuove prenotazioni accettate in un giorno
// 1 = lunedì ... 7 = domenica. dove: 'entrambi', 'online' oppure 'studio'
const ORARI = {
  1: {dove: 'entrambi', ore: ['10:00','11:00','15:00','16:00','17:00','18:00','19:30']},
  2: {dove: 'online',   ore: ['14:00','15:00','16:00','17:00','18:00','19:30']},
  3: {dove: 'entrambi', ore: ['10:00','11:00','12:00','16:00','17:00','19:30']},
  4: {dove: 'studio',   ore: ['09:00','10:00','11:00','15:00','16:00','17:00','18:00','19:30']},
  5: {dove: 'online',   ore: ['09:00','10:00','11:00','14:00','15:00','19:30']}
};
const FESTE = ['01-01','01-06','04-25','05-01','06-02','08-15','11-01','12-08','12-25','12-26'];
// ========================

const TZ = 'Europe/Rome', MIN = 60000, BLOCCO = 50;
const DURATA = {chiamata: 15, colloquio: 50};

// Esegui questa funzione una volta dall'editor per dare i permessi.
function prova() { Logger.log('Orari liberi trovati: ' + liberi_().length); }

function doGet() {
  try { return json_({ok: true, liberi: liberi_()}); }
  catch (e) { console.error(e); return json_({ok: false, errore: 'agenda'}); }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const p = JSON.parse(e.postData.contents);
    if (p.sito) return json_({ok: false, errore: 'dati'}); // campo nascosto: lo compilano solo i bot
    const nome = String(p.nome || '').trim(), email = String(p.email || '').trim().toLowerCase(), tel = String(p.tel || '').trim();
    if (!/^[\p{L}\p{M}'’. -]{2,60}$/u.test(nome) || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || email.length > 120 ||
        !/^[+\d\s().-]{8,25}$/.test(tel) || !Object.hasOwn(DURATA, p.tipo) || p.eta !== true || p.privacy !== true ||
        (p.tipo === 'colloquio' && !['online', 'studio'].includes(p.dove))) return json_({ok: false, errore: 'dati'});
    lock.waitLock(15000);

    // Si ricontrolla l'agenda: due persone possono scegliere lo stesso orario.
    const s = liberi_().find(x => x.d === p.d && x.h === p.h);
    if (!s || (p.tipo === 'colloquio' && s.dove !== 'entrambi' && s.dove !== p.dove)) return json_({ok: false, errore: 'occupato'});

    const cal = CalendarApp.getDefaultCalendar(), ora = new Date();
    const gia = cal.getEvents(ora, new Date(ora.getTime() + (GIORNI + 400) * 1440 * MIN))
      .some(v => v.getTag('sito') === email && !disdetto_(v));
    if (gia) return json_({ok: false, errore: 'gia'});
    const props = PropertiesService.getScriptProperties(), oggi = fmt_(ora, 'yyyy-MM-dd');
    const [g, n] = (props.getProperty('conta') || '').split('|'), fatte = g === oggi ? Number(n) : 0;
    if (fatte >= MAX_AL_GIORNO) return json_({ok: false, errore: 'limite'});

    const inizio = data_(p.d, p.h), fine = new Date(inizio.getTime() + DURATA[p.tipo] * MIN);
    const come = p.tipo === 'chiamata' ? 'Chiamata telefonica' : p.dove === 'online' ? 'Colloquio online' : 'Colloquio in studio';
    const canale = ['Instagram','Google','Medico o collega','Passaparola','Altro'].includes(p.canale) ? p.canale : 'non indicato';
    // Titolo e testo sono visibili anche al cliente: restano neutri.
    const ev = cal.createEvent(nome + ' / ' + NOME, inizio, fine, {
      description: come + '\nTelefono: ' + tel + '\nProvenienza: ' + canale + '\n\nPer disdire rispondi No a questo invito.',
      guests: email, sendInvites: true});
    ev.setTag('sito', email);
    props.setProperty('conta', oggi + '|' + (fatte + 1));
    return json_({ok: true});
  } catch (err) { console.error(err); return json_({ok: false, errore: 'agenda'}); }
  finally { lock.releaseLock(); }
}

function liberi_() {
  const ora = new Date(), ap = data_(APERTURA, '12:00'), oggi = data_(fmt_(ora, 'yyyy-MM-dd'), '12:00');
  const primo = ap > oggi ? ap : oggi, fine = new Date(primo.getTime() + (GIORNI + 1) * 1440 * MIN);
  const occupati = CalendarApp.getDefaultCalendar().getEvents(new Date(primo.getTime() - 1440 * MIN), fine)
    .filter(v => v.getTransparency() !== CalendarApp.EventTransparency.TRANSPARENT && !disdetto_(v))
    .map(v => [v.getStartTime().getTime(), v.getEndTime().getTime()]);
  const out = [];
  for (let i = 0; i < GIORNI; i++) {
    const g = new Date(primo.getTime() + i * 1440 * MIN), d = fmt_(g, 'yyyy-MM-dd'), o = ORARI[fmt_(g, 'u')];
    if (!o || FESTE.includes(d.slice(5)) || d === pasquetta_(Number(d.slice(0, 4)))) continue;
    for (const h of o.ore) {
      const a = data_(d, h).getTime(), b = a + BLOCCO * MIN;
      if (a >= ora.getTime() + PREAVVISO_ORE * 60 * MIN && !occupati.some(x => x[0] < b && x[1] > a)) out.push({d: d, h: h, dove: o.dove});
    }
  }
  return out;
}

// Prenotazione dal sito a cui il cliente ha risposto No, oppure evento rifiutato da te.
function disdetto_(v) {
  if (v.getMyStatus() === CalendarApp.GuestStatus.NO) return true;
  const mail = v.getTag('sito'); if (!mail) return false;
  const c = v.getGuestByEmail(mail); return !!c && c.getGuestStatus() === CalendarApp.GuestStatus.NO;
}
function pasquetta_(y) {
  const a=y%19,b=Math.floor(y/100),c=y%100,d=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,
    e=(32+2*(b%4)+2*Math.floor(c/4)-d-c%4)%7,f=d+e-7*Math.floor((a+11*d+22*e)/451)+114;
  return fmt_(new Date(Date.UTC(y, Math.floor(f/31)-1, f%31+2, 12)), 'yyyy-MM-dd');
}
function data_(d, h) { return Utilities.parseDate(d + ' ' + h, TZ, 'yyyy-MM-dd HH:mm'); }
function fmt_(d, f) { return Utilities.formatDate(d, TZ, f); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
