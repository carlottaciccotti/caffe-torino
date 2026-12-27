// Mostra nella Home i primi tre locali del foglio.
const messaggio = document.getElementById("messaggio");
const griglia = document.getElementById("griglia");

async function avvia() {
  try {
    const locali = await caricaLocali();
    if (locali.length === 0) {
      messaggio.textContent = "Al momento non ci sono locali da mostrare.";
      return;
    }
    griglia.replaceChildren(...locali.slice(0, 3).map(creaScheda));
    messaggio.textContent = "";
  } catch (errore) {
    console.error(errore);
    messaggio.textContent = "I locali non si sono caricati. Riprova tra qualche minuto.";
  }
}

avvia();
