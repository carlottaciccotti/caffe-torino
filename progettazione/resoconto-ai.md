# Resoconto del lavoro con l'AI

Strumenti: ChatGPT (GPT-6 Luna) per l'idea iniziale; Claude (Opus 5.6) per il progetto.

## Sessione 1
- **Che cosa ho chiesto:** un parere sul tema e una struttura in tre pagine (ChatGPT); poi l'analisi dei requisiti d'esame, la moodboard, la tabella dei locali e la ricerca di immagini con licenza libera (Claude).
- **Che cosa ho usato:** la struttura Home, Atlante, Itinerario; la palette e i caratteri scelti da me (Raleway e Lora); i file dell'esercitazione Segnale come modello per la scheda dati e il resoconto.
- **Che cosa è stato modificato o scartato:** Antique Gold non è usato per i testi normali su Champagne, perché il contrasto è 3,1; scelto il foglio Google al posto di Supabase; scelta l'API di Wikipedia al posto del meteo.
- **Come è stato verificato:** contrasti calcolati (Espresso su Champagne 8,2; Rich Wine su Champagne 10,6); date e indirizzi confrontati tra più fonti; licenze lette su Wikimedia Commons; API di Wikipedia interrogata dal browser da un sito diverso, con risposta corretta. La prova da GitHub Pages è ancora da fare.
- **Problemi e soluzioni:** le fonti riportano anni diversi per alcuni locali: le scelte sono annotate in `dati/SCHEMA.md`. Per cinque locali non sono state trovate foto con licenza libera.

## Sessione 2
- **Che cosa ho chiesto:** di realizzare tutto il sito e il foglio Google al posto mio.
- **Che cosa ho usato:** la moodboard, le tabelle dei locali e delle zone, le foto di Wikimedia Commons, Papa Parse, Leaflet e l'API di Wikipedia.
- **Che cosa è stato modificato o scartato:** le foto sono caricate da Wikimedia Commons invece che dalla repository; per i cinque locali senza foto libera sono state disegnate illustrazioni originali; la colonna `tappa` ordina la passeggiata.
- **Come è stato verificato:** pagine provate a 375, 768 e 1280 px senza scorrimento orizzontale; un solo h1 per pagina; navigazione con Tab e focus visibile; caricamento, dati, nessun dato ed errore provati uno alla volta; errore di Wikipedia e della mappa simulati, con il resto della pagina funzionante.
- **Problemi e soluzioni:** le foto apparivano allungate per l'altezza indicata nell'HTML; corretto con `height: auto` nel CSS.
- **Collegamento del foglio:** ho pubblicato il foglio sul web; l'AI ha inserito gli indirizzi CSV in `dati.js` e verificato che i dati pubblicati siano identici alle copie in `dati/` e leggibili da un altro sito.
- **Da completare:** pubblicare su GitHub Pages e ripetere i controlli sul sito pubblico.
