// Mostra tutti i locali e li filtra per zona, periodo e specialità.
const messaggio = document.getElementById("messaggio");
const griglia = document.getElementById("griglia");
const filtri = document.getElementById("filtri");
const campi = {
  zona: document.getElementById("filtro-zona"),
  periodo: document.getElementById("filtro-periodo"),
  specialita: document.getElementById("filtro-specialita"),
};
let locali = [];

// Riempie i menu con i valori presenti nei dati, senza ripetizioni.
function preparaFiltri() {
  for (const [campo, menu] of Object.entries(campi)) {
    const valori = [...new Set(locali.map((locale) => locale[campo]).filter(Boolean))];
    menu.append(...valori.map((valore) => new Option(valore, valore)));
  }
  filtri.hidden = false;
}

function mostraLocali() {
  const trovati = locali.filter((locale) =>
    Object.entries(campi).every(([campo, menu]) => !menu.value || locale[campo] === menu.value)
  );
  griglia.replaceChildren(...trovati.map(creaScheda));

  if (trovati.length === 0) {
    messaggio.textContent = "Nessun locale con questi filtri. Prova a toglierne uno.";
  } else {
    messaggio.textContent = trovati.length === 1 ? "1 locale" : `${trovati.length} locali`;
  }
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
  } catch (errore) {
    console.error(errore);
    messaggio.textContent = "I locali non si sono caricati. Riprova tra qualche minuto.";
  }
}

filtri.addEventListener("change", mostraLocali);
filtri.addEventListener("submit", (evento) => evento.preventDefault());
// Il reset svuota i menu subito dopo l'evento, quindi aspettiamo un istante.
filtri.addEventListener("reset", () => setTimeout(mostraLocali));

avvia();
