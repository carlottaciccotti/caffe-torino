const messaggio = document.getElementById("messaggio");
const elencoTappe = document.getElementById("tappe");
const mappa = document.getElementById("mappa");
const messaggioMappa = document.getElementById("messaggio-mappa");
const scelte = document.getElementById("scelte");
const messaggioWiki = document.getElementById("messaggio-wiki");
const testoWiki = document.getElementById("testo-wiki");

// Distanza in metri tra due punti, in linea d'aria (formula dell'emisenoverso).
function distanza(a, b) {
  const rad = (gradi) => (gradi * Math.PI) / 180;
  const dLat = rad(b.latitudine - a.latitudine);
  const dLon = rad(b.longitudine - a.longitudine);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitudine)) * Math.cos(rad(b.latitudine)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

function creaTappa(tappa, indice, tappe) {
  const voce = document.createElement("li");
  voce.append(
    crea("span", "numero", String(indice + 1)),
    crea("h3", "", tappa.nome),
    crea("p", "dettagli", tappa.indirizzo),
    crea("p", "", `Da provare: ${tappa.specialita}`)
  );
  const prossima = tappe[indice + 1];
  if (prossima) {
    const metri = Math.max(10, Math.round(distanza(tappa, prossima) / 10) * 10);
    voce.append(crea("p", "nota", `Prossima tappa a circa ${metri} m`));
  }
  return voce;
}

function mostraMappa(tappe) {
  try {
    const punti = tappe.map((t) => [Number(t.latitudine), Number(t.longitudine)]);
    const carta = L.map(mappa, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(carta);

    const stile = getComputedStyle(document.documentElement);
    L.polyline(punti, { color: stile.getPropertyValue("--rich-wine").trim(), weight: 3, dashArray: "6 8" }).addTo(carta);
    tappe.forEach((tappa, indice) => {
      const icona = L.divIcon({ className: "numero", html: String(indice + 1), iconSize: [38, 38] });
      L.marker(punti[indice], { icon: icona, title: tappa.nome, alt: `Tappa ${indice + 1}: ${tappa.nome}` })
        .bindPopup(crea("strong", "", tappa.nome))
        .addTo(carta);
    });
    carta.fitBounds(punti, { padding: [35, 35] });
  } catch (errore) {
    console.error(errore);
    mappa.hidden = true;
    messaggioMappa.textContent = "La mappa non è disponibile. Puoi seguire l’elenco delle tappe.";
  }
}

// API esterna: chiede a Wikipedia l'inizio della voce. origin=* abilita la
// lettura da un altro sito (CORS) e non serve alcuna chiave.
const API_WIKIPEDIA = "https://it.wikipedia.org/w/api.php";
let ultimaRichiesta = 0;

async function mostraStoria(tappa) {
  const richiesta = ++ultimaRichiesta;
  testoWiki.replaceChildren();
  messaggioWiki.textContent = `Caricamento della storia di ${tappa.nome}…`;

  try {
    const parametri = new URLSearchParams({
      action: "query", prop: "extracts", titles: tappa.wiki_titolo, redirects: "1",
      explaintext: "1", exsectionformat: "plain", exchars: "900",
      format: "json", formatversion: "2", origin: "*",
    });
    const risposta = await fetch(`${API_WIKIPEDIA}?${parametri}`, { signal: AbortSignal.timeout(12000) });
    if (!risposta.ok) throw new Error(`Wikipedia ha risposto ${risposta.status}`);
    const dati = await risposta.json();
    if (richiesta !== ultimaRichiesta) return; // nel frattempo è stata scelta un'altra tappa

    const voce = dati.query?.pages?.[0];
    if (!voce) throw new Error("Risposta di Wikipedia non valida");
    if (!voce.extract) {
      messaggioWiki.textContent = `Wikipedia non ha ancora un testo su ${tappa.nome}.`;
      return;
    }

    const righe = voce.extract.split("\n").map((riga) => riga.trim()).filter((riga) => riga.length > 40);
    const fonte = crea("p", "nota", "Testo da ");
    const link = crea("a", "", `Wikipedia, voce “${voce.title}”`);
    link.href = `https://it.wikipedia.org/wiki/${encodeURIComponent(voce.title.replaceAll(" ", "_"))}`;
    const licenza = crea("a", "", "CC BY-SA 4.0");
    licenza.href = "https://creativecommons.org/licenses/by-sa/4.0/deed.it";
    fonte.append(link, ", estratto, licenza ", licenza);

    testoWiki.replaceChildren(crea("h3", "", tappa.nome), ...righe.map((riga) => crea("p", "", riga)), fonte);
    messaggioWiki.textContent = "";
  } catch (errore) {
    if (richiesta !== ultimaRichiesta) return;
    console.error(errore);
    messaggioWiki.textContent = "Wikipedia non risponde. Il resto della pagina funziona: riprova più tardi.";
  }
}

function preparaStorie(tappe) {
  const pulsanti = tappe.filter((tappa) => tappa.wiki_titolo).map((tappa) => {
    const pulsante = crea("button", "", tappa.nome);
    pulsante.type = "button";
    pulsante.setAttribute("aria-pressed", "false");
    pulsante.addEventListener("click", () => {
      pulsanti.forEach((altro) => altro.setAttribute("aria-pressed", String(altro === pulsante)));
      mostraStoria(tappa);
    });
    return pulsante;
  });
  scelte.replaceChildren(...pulsanti);
  if (pulsanti.length > 0) pulsanti[0].click();
}

async function avvia() {
  try {
    const locali = await caricaLocali();
    const tappe = locali.filter((l) => l.tappa).sort((a, b) => a.tappa - b.tappa);
    if (tappe.length === 0) {
      messaggio.textContent = "La passeggiata non ha ancora tappe.";
      messaggioMappa.textContent = "La mappa comparirà quando ci saranno le tappe.";
      messaggioWiki.textContent = "Non ci sono tappe da raccontare.";
      mappa.hidden = true;
      return;
    }
    elencoTappe.replaceChildren(...tappe.map(creaTappa));
    messaggio.textContent = "";
    mostraMappa(tappe);
    preparaStorie(tappe);
  } catch (errore) {
    console.error(errore);
    messaggio.textContent = "Le tappe non si sono caricate. Riprova tra qualche minuto.";
    messaggioMappa.textContent = "La mappa non è disponibile senza le tappe.";
    messaggioWiki.textContent = "Le storie non sono disponibili senza le tappe.";
    mappa.hidden = true;
  }
}

avvia();
