# Scheda dati — Torino al tavolino

## Fonte dei dati

I locali e le zone sono conservati in un foglio Google pubblicato sul web, con due schede: `locali` e `zone`. Il sito le legge in formato CSV. I file CSV nella cartella `dati/` sono una copia e non vengono letti dalle pagine.

- CSV locali: https://docs.google.com/spreadsheets/d/e/2PACX-1vTH8FzZ_zmZB2Ojp4hxMDIQLDXWbYB-psa5PrYYgVV4_CdF0GedECjOA9mqxdXb1bls0RDC6u-r1ShO/pub?gid=0&single=true&output=csv
- CSV zone: https://docs.google.com/spreadsheets/d/e/2PACX-1vTH8FzZ_zmZB2Ojp4hxMDIQLDXWbYB-psa5PrYYgVV4_CdF0GedECjOA9mqxdXb1bls0RDC6u-r1ShO/pub?gid=1560370152&single=true&output=csv

Il foglio è pubblicato in sola lettura e non contiene dati personali di privati.

## Entità e campi

Nel CSV tutti i valori sono testo. I formati descrivono il significato atteso.

### Locale

| Campo | Significato e formato atteso | Esempio |
|---|---|---|
| `id` | Identificatore, testo numerico univoco | `1` |
| `nome` | Testo | `Al Bicerin` |
| `indirizzo` | Testo, senza la città | `Piazza della Consolata 5` |
| `zona_id` | Identificatore della zona, testo numerico | `1` |
| `anno` | Anno di fondazione, `AAAA` | `1763` |
| `specialita` | Testo, usato dal filtro | `Bicerin` |
| `descrizione` | Testo | `Piccolo locale davanti al santuario…` |
| `latitudine` | Numero decimale con il punto | `45.076236` |
| `longitudine` | Numero decimale con il punto | `7.678984` |
| `tappa` | Posizione nell'itinerario; vuoto se il locale non ne fa parte | `1` |
| `wiki_titolo` | Titolo della voce di Wikipedia in italiano sul locale o sulla sua piazza | `Caffè Fiorio` |
| `immagine` | Percorso dell'immagine; foto su Wikimedia Commons o illustrazione in `assets/` | `assets/stratta.svg` |
| `immagine_alt` | Testo alternativo; vuoto per le illustrazioni decorative | `Tavolini e ombrelloni chiari davanti…` |
| `immagine_autore` | Autore della foto; vuoto per le illustrazioni | `Jorge Franganillo` |
| `immagine_licenza` | Licenza della foto | `CC BY 2.0` |
| `immagine_fonte` | Indirizzo della pagina su Wikimedia Commons | `https://commons.wikimedia.org/…` |

### Zona

| Campo | Significato e formato atteso | Esempio |
|---|---|---|
| `id` | Identificatore, testo numerico univoco | `1` |
| `nome` | Testo | `Quadrilatero Romano` |

## Chiavi e relazione

`Locale.id` e `Zona.id` sono le chiavi primarie. `Locale.zona_id` fa riferimento a `Zona.id`: una zona può contenere più locali, ogni locale appartiene a una zona.

## Quantità

Dieci locali e cinque zone. Sei locali fanno parte dell'itinerario.

## Aggiornamento dei dati

Chi cura il sito modifica le righe nel foglio Google, senza toccare il codice. Le illustrazioni nuove vanno invece aggiunte alla cartella `assets/`.

## Che cosa mostra la pagina

La pagina Atlante mostra una scheda per locale, con filtri per zona, periodo e specialità. Il periodo si ricava da `anno`. La pagina Itinerario mostra i locali con `tappa` compilata, in ordine. La Home mostra i primi tre locali. La sezione dei dati prevede quattro stati: caricamento, dati, nessun dato, errore.

## Fonti

- Coordinate: Wikipedia e © OpenStreetMap contributors (ODbL), ricavate con Nominatim.
- Date e indirizzi: Turismo Torino, Italia.it, Gambero Rosso, Guida Torino, Wikipedia.
- Dove le fonti non concordano: per Al Bicerin è usato 1763 (altrove 1793); per Platti 1875 (Wikipedia riporta 1870); per Baratti & Milano 1858, anno di fondazione (la sede attuale è del 1875); per Mulassano 1907, anno della sede attuale (l'attività è precedente).

## Schema Locale–Zona

```mermaid
erDiagram
    ZONA ||--o{ LOCALE : contiene
    ZONA {
        string id PK
        string nome
    }
    LOCALE {
        string id PK
        string nome
        string indirizzo
        string zona_id FK
        string anno
        string specialita
        string descrizione
        string latitudine
        string longitudine
        string tappa
        string wiki_titolo
        string immagine
        string immagine_alt
        string immagine_autore
        string immagine_licenza
        string immagine_fonte
    }
```
