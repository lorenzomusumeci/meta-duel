/* =========================================================
   META DUEL · countdown.js
   Conto alla rovescia della Home per il prossimo grande evento.
   La data dell'evento è scritta nell'HTML, nell'attributo
   data-evento del riquadro <div class="timer">:
   per cambiare evento basta cambiare quella data.
   ========================================================= */

// 1. Prendiamo il riquadro del timer e leggiamo la data dell'evento
const timer = document.querySelector(".timer");
const dataEvento = new Date(timer.dataset.evento);

// 2. Scrive un numero sempre con due cifre: 5 diventa "05"
function dueCifre(numero) {
    return String(numero).padStart(2, "0");
}

// 3. Calcola quanto manca e aggiorna i quattro numeri
function aggiornaTimer() {
    const adesso = new Date();

    // Sottraendo due date si ottengono i millisecondi che mancano
    let mancano = dataEvento - adesso;

    // Se l'evento è già iniziato non andiamo sotto zero
    if (mancano < 0) {
        mancano = 0;
    }

    // Trasformiamo i millisecondi in giorni, ore, minuti e secondi.
    // Math.floor arrotonda per difetto; % dà il resto della divisione
    // (es. le ore oltre i giorni interi: da 0 a 23)
    const giorni = Math.floor(mancano / (1000 * 60 * 60 * 24));
    const ore = Math.floor(mancano / (1000 * 60 * 60)) % 24;
    const minuti = Math.floor(mancano / (1000 * 60)) % 60;
    const secondi = Math.floor(mancano / 1000) % 60;

    // Scriviamo i numeri nelle quattro caselle (hanno un id nell'HTML)
    document.querySelector("#giorni").textContent = dueCifre(giorni);
    document.querySelector("#ore").textContent = dueCifre(ore);
    document.querySelector("#minuti").textContent = dueCifre(minuti);
    document.querySelector("#secondi").textContent = dueCifre(secondi);
}

// 4. Lo facciamo subito una volta, poi ogni secondo (1000 millisecondi)
aggiornaTimer();
setInterval(aggiornaTimer, 1000);
