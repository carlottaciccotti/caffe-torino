// Schede del foglio Google pubblicate in formato CSV.
// Le copie in dati/ servono solo come archivio.
const CSV_LOCALI = 
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTH8FzZ_zmZB2Ojp4hxMDIQLDXWbYB-psa5PrYYgVV4_CdF0GedECjOA9mqxdXb1bls0RDC6u-r1ShO/pub?gid=0&single=true&output=csv";
const CSV_ZONE = 
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTH8FzZ_zmZB2Ojp4hxMDIQLDXWbYB-psa5PrYYgVV4_CdF0GedECjOA9mqxdXb1bls0RDC6u-r1ShO/pub?gid=1560370152&single=true&output=csv";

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
  scheda.style.viewTransitionName = `locale-${locale.id}`;

  const cornice = crea("div", "cornice");
  cornice.append(creaFoto(locale));

  // Il link apre la scheda grande nell'Atlante e copre tutta la scheda.
  const titolo = crea("h3");
  const link = crea("a", "", locale.nome);
  link.href = `atlante.html#locale-${locale.id}`;
  titolo.append(link);

  scheda.append(
    cornice,
    titolo,
    crea("p", "dettagli", `Dal ${locale.anno}, ${locale.zona}`),
    crea("p", "", `Da provare: ${locale.specialita}`),
    creaCredito(locale)
  );
  return scheda;
}

function creaFoto(locale) {
  const immagine = document.createElement("img");
  immagine.alt = locale.immagine_alt || "";
  immagine.width = 960;
  immagine.height = 768;
  immagine.loading = "lazy";
  immagine.src = locale.immagine;
  return immagine;
}

// Autore, licenza e fonte accanto a ogni foto.
function creaCredito(locale) {
  const credito = crea("p", "credito", "Foto: ");
  const link = crea("a", "", locale.immagine_autore);
  link.href = locale.immagine_fonte;
  credito.append(link, `, ${locale.immagine_licenza}`);
  return credito;
}

// Vero se la persona ha chiesto al sistema di ridurre le animazioni.
const menoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
