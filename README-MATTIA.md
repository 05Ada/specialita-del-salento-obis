# Specialità del Salento — sito Base OBIS 990

Pagine: index.html, menu.html, ordina.html, fedelta.html, contatti.html.
Vanilla HTML/CSS/JS, apribile in VS Code e pubblicabile su GitHub Pages/Netlify.

## Per Mattia: collegamento n8n
1. In n8n crea un workflow con nodo Webhook (POST) e copia la Production URL.
2. Incollala in `js/config.js` in `N8N_WEBHOOK_URL` (ora è vuota: demo locale, nessuna email inviata).
3. Il sito invia JSON con `type`: `registrazione_fedelta` (nome, email, telefono, compleanno, premio, scadenza, amico, punti, invitatoDa) e `riscatto_premio` (codice, email).
4. In n8n: salva su Google Sheets (fogli Clienti, Codici, Riscatti), invia email benvenuto+premio, programma promemoria scadenza, compleanno e richiesta recensione; aggiorna punti porta-un-amico.
5. Cambia `STAFF_PIN_DEMO` e, in produzione, sposta PIN e riscatti lato server/n8n (il PIN nel browser è solo demo).
6. Sostituisci il QR demo in fedelta.html con QR al dominio definitivo.
7. Ordini: ora vanno su WhatsApp; con n8n puoi aggiungere webhook ordine -> Sheets + avviso titolare.

## Da verificare col locale prima della vendita
Prezzi bevande/birre e descrizione Panino bomba; orari definitivi; consegna (costi/tempi/minimo); foto reali dei piatti al posto delle immagini generate.
