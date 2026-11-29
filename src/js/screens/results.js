
const app = document.getElementById("app");

/**
 * Mostra il risultato della partita.
 */
export function renderResults(result) {

    const human = result.players[0];
    const bot = result.players[1];

    let title = "PARTITA TERMINATA";
    let message = "La partita è finita in pareggio.";

    if (result.winner === human.id) {
        title = "HAI VINTO!";
        message = "Complimenti, hai conquistato la vittoria.";
    }

    if (result.winner === bot.id) {
        title = "HA VINTO IL COMPUTER";
        message = "Questa volta il BOT ha avuto la meglio.";
    }

    app.innerHTML = `
        <main class="home-screen">

            <header class="home-header">
                <div class="brand-mark">B</div>
                <span>IL GIOCO DELLA BRISCOLA</span>
            </header>

            <section class="home-content">

                <div class="home-title">
                    <span class="eyebrow">RISULTATO FINALE</span>

                    <h1>${title}</h1>

                    <p>${message}</p>
                </div>

                <div class="results-score">

                    <div class="result-player">
                        <span>${human.name}</span>
                        <strong>${human.points}</strong>
                        <small>PUNTI</small>
                    </div>

                    <div class="result-separator">-</div>

                    <div class="result-player">
                        <span>${bot.name}</span>
                        <strong>${bot.points}</strong>
                        <small>PUNTI</small>
                    </div>

                </div>

                <div class="home-actions">

                    <button class="button button-primary" id="new-game-button">
                        Nuova partita
                    </button>

                    <button class="button button-secondary" id="home-button">
                        Torna al menu
                    </button>

                </div>

            </section>

            <footer class="home-footer">
                BRISCOLA · EDIZIONE DIGITALE
            </footer>

        </main>
    `;

    document
        .getElementById("new-game-button")
        .addEventListener("click", async () => {
            const module = await import("./game.js");
            module.renderGame();
        });

    document
        .getElementById("home-button")
        .addEventListener("click", async () => {
            const module = await import("./home.js");
            module.renderHome();
        });
}
