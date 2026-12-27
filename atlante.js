// Mostra tutti i locali e li filtra per zona, periodo e specialità.
const messaggio = document.getElementById("messaggio");
const griglia = document.getElementById("griglia");
const filtri = document.getElementById("filtri");
const campi = {
  zona: document.getElementById("filtro-zona"),
  periodo: document.getElementById("filtro-periodo"),
  specialita: document.getElementById("filtro-specialita"),
};
const schedaGrande = document.getElementById("scheda-grande");
let locali = [];
let visibili = []; // locali che passano i filtri, nell'ordine della pagina

// Riempie i menu con i valori presenti nei dati, senza ripetizioni.
function preparaFiltri() {
  for (const [campo, menu] of Object.entries(campi)) {
    const valori = [...new Set(locali.map((locale) => locale[campo]).filter(Boolean))];
    menu.append(...valori.map((valore) => new Option(valore, valore)));
  }
  filtri.hidden = false;
}

function mostraLocali() {
  visibili = locali.filter((locale) =>
    Object.entries(campi).every(([campo, menu]) => !menu.value || locale[campo] === menu.value)
  );
  griglia.replaceChildren(...visibili.map(creaScheda));

  if (visibili.length === 0) {
    messaggio.textContent = "Nessun locale con questi filtri. Prova a toglierne uno.";
  } else {
    messaggio.textContent = visibili.length === 1 ? "1 locale" : `${visibili.length} locali`;
  }
}

// Le schede scivolano al nuovo posto, se il browser lo permette.
function filtra() {
  if (document.startViewTransition && !menoMovimento) document.startViewTransition(mostraLocali);
  else mostraLocali();
}

// ---------- Scheda grande ----------
// L'indirizzo atlante.html#locale-3 apre il locale con id 3: così ogni
// scheda ha un link e il tasto indietro del browser funziona.
function leggiIndirizzo() {
  const id = location.hash.match(/^#locale-(\w+)$/)?.[1];
  const locale = locali.find((voce) => voce.id === id);
  if (!locale) {
    if (schedaGrande.open) schedaGrande.close();
    return;
  }

  const foto = document.getElementById("foto-scheda");
  foto.src = locale.immagine;
  foto.alt = locale.immagine_alt || "";
  document.getElementById("titolo-scheda").textContent = locale.nome;

  const mappa = crea("a", "", locale.indirizzo);
  mappa.href = `https://www.openstreetmap.org/?mlat=${locale.latitudine}&mlon=${locale.longitudine}#map=18/${locale.latitudine}/${locale.longitudine}`;
  const indirizzo = crea("p", "", "Indirizzo: ");
  indirizzo.append(mappa);

  document.getElementById("testo-scheda").replaceChildren(
    crea("p", "dettagli", `Dal ${locale.anno}, ${locale.zona}`),
    crea("p", "", locale.descrizione),
    crea("p", "", `Da provare: ${locale.specialita}`),
    indirizzo,
    creaCredito(locale)
  );
  if (!schedaGrande.open) schedaGrande.showModal();
}

function apri(locale) {
  history.replaceState(null, "", `#locale-${locale.id}`);
  leggiIndirizzo();
}

function cambiaScheda(verso) {
  const elenco = visibili.length > 0 ? visibili : locali;
  const attuale = elenco.findIndex((locale) => `#locale-${locale.id}` === location.hash);
  apri(elenco[(attuale + verso + elenco.length) % elenco.length]);
}

function scegliACaso() {
  const elenco = visibili.length > 0 ? visibili : locali;
  apri(elenco[Math.floor(Math.random() * elenco.length)]);
}

async function avvia() {
  try {
    locali = await caricaLocali();
    if (locali.length === 0) {
      messaggio.textContent = "L’Atlante è ancora vuoto: non ci sono locali da mostrare.";
      return;
    }
    preparaFiltri();
    mostraLocali();
    leggiIndirizzo();
  } catch (errore) {
    console.error(errore);
    messaggio.textContent = "I locali non si sono caricati. Riprova tra qualche minuto.";
  }
}

filtri.addEventListener("change", filtra);
filtri.addEventListener("submit", (evento) => evento.preventDefault());
// Il reset svuota i menu subito dopo l'evento, quindi aspettiamo un istante.
filtri.addEventListener("reset", () => setTimeout(filtra));

document.getElementById("sorpresa").addEventListener("click", scegliACaso);
document.getElementById("scheda-indietro").addEventListener("click", () => cambiaScheda(-1));
document.getElementById("scheda-avanti").addEventListener("click", () => cambiaScheda(1));
document.getElementById("scheda-chiudi").addEventListener("click", () => schedaGrande.close());
schedaGrande.addEventListener("click", (evento) => {
  if (evento.target === schedaGrande) schedaGrande.close(); // clic fuori dalla scheda
});
schedaGrande.addEventListener("close", () => {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
});
addEventListener("hashchange", leggiIndirizzo);

avvia();
