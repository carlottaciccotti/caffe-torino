# Torino al tavolino

Atlante dei caffè storici di Torino. Progetto d'esame per il corso Ipermedia e AI.

## A chi si rivolge

A chi visita Torino e a chi ci vive e vuole conoscere i suoi caffè storici. Sul sito si può:

- entrare in una sala storica, muovere la luce e accendere i lampadari;
- vedere un bicerin che si riempie scorrendo la pagina;
- scoprire dieci locali, con storia, foto, indirizzo e specialità;
- filtrarli per zona, periodo e specialità o farsene proporre uno a caso;
- seguire una passeggiata di sei tappe, con la mappa che si sposta da una all'altra;
- leggere un approfondimento su ogni tappa.

## Pagine

- `index.html`: Home, con sala interattiva, racconto del bicerin, vetrina dei locali e fonti.
- `atlante.html`: Atlante, con i filtri e le schede dei locali.
- `itinerario.html`: Itinerario, con tappe, mappa e storie da Wikipedia.

## Dati

I dati sono in un foglio Google pubblicato sul web in formato CSV, con due schede: `locali` e `zone`. Per aggiornare il sito basta modificare una riga del foglio, senza toccare il codice; la modifica compare online dopo qualche minuto. I CSV in `dati/` sono una copia e non vengono letti dalle pagine.

La struttura dei dati è descritta in `dati/SCHEMA.md`.

## API esterna

**API di Wikipedia in italiano** (MediaWiki Action API). Non richiede una chiave e si può leggere da un altro sito con il parametro `origin=*`. Nella pagina Itinerario mostra l'inizio della voce sul locale scelto. Fonte e licenza compaiono sotto il testo. Se Wikipedia non risponde, il messaggio appare solo in quella sezione.

## Librerie da CDN

- **Papa Parse 5.4.1:** legge i file CSV, gestendo virgole e virgolette nei testi.
- **Leaflet 1.9.4:** mostra la mappa interattiva delle tappe.

## Strumenti AI

- ChatGPT, modello GPT-6 Luna: idea iniziale e struttura delle pagine.
- Claude, modello Claude Opus 5.6: analisi dei requisiti, moodboard, dati, codice e controlli.

Il resoconto è in `progettazione/resoconto-ai.md`.

## Fonti e licenze

| Contenuto | Autore e fonte | Licenza |
|---|---|---|
| Foto Al Bicerin | [Jorge Franganillo](https://commons.wikimedia.org/wiki/File:Torino_Caff%C3%A8_Al_Bicerin_%2852738271224%29.jpg) | CC BY 2.0 |
| Foto Caffè Fiorio | [Stijn Nieuwendijk](https://commons.wikimedia.org/wiki/File:Caff%C3%A8_Fiorio.jpg) | CC BY-SA 2.0 |
| Foto Caffè San Carlo | [K. Weise](https://commons.wikimedia.org/wiki/File:Caff%C3%A9San_CarloTo.jpg) | CC BY-SA 4.0 |
| Foto Baratti & Milano | [Enryonthecloud](https://commons.wikimedia.org/wiki/File:Baratti_Milano1.jpg) | Pubblico dominio |
| Foto Caffè Mulassano | [Herbert wie](https://commons.wikimedia.org/wiki/File:Caff%C3%A8_Mulassano_Piazza_Castello_Torino_Italien.jpg) | CC BY-SA 4.0 |
| Foto della sala di Baratti & Milano (Home) | [Salvatore Costa](https://commons.wikimedia.org/wiki/File:Baratti_%26_Milano_in_Turino.jpg) | CC BY-SA 2.0 |
| Foto Stratta | [Olivia & Marino](https://www.flickr.com/photos/43336239@N08/4642015949) | CC BY-NC-SA 2.0 |
| Foto Platti | [aljuarez](https://www.flickr.com/photos/43547009@N00/38808810441) | CC BY 2.0 |
| Foto Pepino | [AnticoMu90](https://commons.wikimedia.org/wiki/File:Gelateria.Pepino.jpg) | CC BY-SA 4.0 |
| Foto Caffè Elena (piazza Vittorio Veneto) | [Alain Rouiller](https://commons.wikimedia.org/wiki/File:Torino_2007_63_%288192126191%29.jpg) | CC BY-SA 2.0 |
| Foto Caffè Torino | [Lorenzo Salinari](https://www.flickr.com/photos/32239795@N00/2091951824) | CC BY-NC-SA 2.0 |
| Testi di approfondimento | [Wikipedia](https://it.wikipedia.org/) | CC BY-SA 4.0 |
| Mappa e coordinate | [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | ODbL |
| Raleway e Lora | [Google Fonts](https://fonts.google.com/) | SIL Open Font License |

Le foto sono caricate da Wikimedia Commons e Flickr e ritagliate dalla pagina. Quelle con licenza CC BY-NC-SA sono usate in un progetto didattico senza scopo di lucro. Il bicerin, le icone, la cornice e gli ornamenti sono originali, realizzate con l'AI per questo progetto. Il panorama di Torino (`assets/torino-panorama.webp`) è ricavato dalla bozza grafica del progetto.
