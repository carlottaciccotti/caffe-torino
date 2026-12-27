// ---------- La sala: tende, luce che segue il puntatore, lampadari ----------
const sala = document.getElementById("sala");
const lampadari = document.getElementById("lampadari");

// Le tende si aprono appena la pagina è pronta.
requestAnimationFrame(() => requestAnimationFrame(() => sala.classList.add("aperta")));

function spostaLuce(evento) {
  const area = sala.getBoundingClientRect();
  sala.style.setProperty("--luce-x", `${evento.clientX - area.left}px`);
  sala.style.setProperty("--luce-y", `${evento.clientY - area.top}px`);
}
sala.addEventListener("pointermove", spostaLuce);
sala.addEventListener("pointerdown", spostaLuce);

lampadari.addEventListener("click", () => {
  const accesi = sala.classList.toggle("accesa");
  lampadari.setAttribute("aria-pressed", String(accesi));
  lampadari.textContent = accesi ? "Abbassa le luci" : "Accendi i lampadari";
});

// ---------- Il bicerin si riempie mentre si scorre ----------
const bicerin = document.getElementById("bicerin");
const testi = [...bicerin.querySelectorAll(".strato-testo")];
const strati = ["--cioccolata", "--caffe", "--crema-latte"];

function versa() {
  testi.forEach((testo, indice) => {
    const { top } = testo.getBoundingClientRect();
    // Lo strato inizia a salire quando il testo entra e finisce a metà schermo.
    const quota = Math.min(1, Math.max(0, (innerHeight * 0.85 - top) / (innerHeight * 0.4)));
    bicerin.style.setProperty(strati[indice], quota.toFixed(3));
    if (indice === 2) bicerin.classList.toggle("pieno", quota === 1);
  });
}

if (menoMovimento) {
  strati.forEach((strato) => bicerin.style.setProperty(strato, 1));
} else {
  let inAttesa = false;
  const aggiorna = () => {
    if (inAttesa) return;
    inAttesa = true;
    requestAnimationFrame(() => { versa(); inAttesa = false; });
  };
  addEventListener("scroll", aggiorna, { passive: true });
  addEventListener("resize", aggiorna);
  versa();
}

// ---------- Vetrina con tutti i locali ----------
const messaggio = document.getElementById("messaggio");
const vetrina = document.getElementById("vetrina");
const comandi = document.getElementById("comandi");

function scorri(verso) {
  const passo = vetrina.firstElementChild.offsetWidth * 2;
  vetrina.scrollBy({ left: verso * passo, behavior: menoMovimento ? "auto" : "smooth" });
}
document.getElementById("indietro").addEventListener("click", () => scorri(-1));
document.getElementById("avanti").addEventListener("click", () => scorri(1));

async function avvia() {
  try {
    const locali = await caricaLocali();
    if (locali.length === 0) {
      messaggio.textContent = "Al momento non ci sono locali da mostrare.";
      return;
    }
    vetrina.replaceChildren(...locali.map(creaScheda));
    comandi.hidden = false;
    messaggio.textContent = "";
  } catch (errore) {
    console.error(errore);
    messaggio.textContent = "I locali non si sono caricati. Riprova tra qualche minuto.";
  }
}

avvia();
