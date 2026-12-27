// Indirizzi dei dati. Per usare il foglio Google basta sostituire
// i due percorsi con i link CSV delle schede pubblicate.
const CSV_LOCALI = "dati/locali.csv";
const CSV_ZONE = "dati/zone.csv";

// Scarica un CSV e lo trasforma in un elenco di oggetti con Papa Parse.
async function leggiCsv(indirizzo) {
  const risposta = await fetch(indirizzo, { signal: AbortSignal.timeout(12000) });
  if (!risposta.ok) throw new Error(`Risposta ${risposta.status} da ${indirizzo}`);

  const testo = await risposta.text();
  const { data, meta } = Papa.parse(testo, { header: true, skipEmptyLines: "greedy" });
  if (!meta.fields || !meta.fields.includes("id")) {
    throw new Error(`Il file ${indirizzo} non ha le colonne previste`);
  }
  return data;
}

// Unisce locali e zone attraverso zona_id e calcola il periodo dall'anno.
async function caricaLocali() {
  const [locali, zone] = await Promise.all([leggiCsv(CSV_LOCALI), leggiCsv(CSV_ZONE)]);
  const zonePerId = new Map(zone.map((zona) => [zona.id, zona.nome]));

  return locali.map((locale) => ({
    ...locale,
    zona: zonePerId.get(locale.zona_id) || "Zona da definire",
    periodo: periodo(Number(locale.anno)),
  }));
}

function periodo(anno) {
  if (anno >= 1700 && anno < 1800) return "Settecento";
  if (anno >= 1800 && anno < 1900) return "Ottocento";
  if (anno >= 1900 && anno < 2000) return "Novecento";
  return "Altro";
}

// Crea un elemento HTML con classe e testo.
function crea(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo) elemento.textContent = testo;
  return elemento;
}

function creaScheda(locale) {
  const scheda = crea("article", "scheda");

  if (locale.immagine) {
    const immagine = document.createElement("img");
    immagine.alt = locale.immagine_alt || "";
    immagine.width = 960;
    immagine.height = 960;
    immagine.loading = "lazy";
    immagine.src = locale.immagine;
    scheda.append(immagine);
  }

  scheda.append(
    crea("h3", "", locale.nome),
    crea("p", "dettagli", `Dal ${locale.anno}, ${locale.zona}`),
    crea("p", "", locale.descrizione),
    crea("p", "", `Da provare: ${locale.specialita}`),
    crea("p", "", locale.indirizzo)
  );

  // Sotto le foto di altri compaiono autore, licenza e fonte.
  if (locale.immagine_fonte) {
    const credito = crea("p", "credito", "Foto: ");
    const link = crea("a", "", locale.immagine_autore);
    link.href = locale.immagine_fonte;
    credito.append(link, `, ${locale.immagine_licenza}`);
    scheda.append(credito);
  }
  return scheda;
}
