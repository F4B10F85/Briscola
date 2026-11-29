
const app = document.getElementById("app");

/**
 * Mostra la schermata iniziale.
 */
export function renderHome() {

    app.innerHTML = `
        <main class="home-screen">

            <header class="home-header">
                <div class="brand-mark">B</div>
                <span>IL GIOCO DELLA BRISCOLA</span>
            </header>

            <section class="home-content">

                <div class="home-title">
                    <span class="eyebrow">UN CLASSICO SENZA TEMPO</span>

                    <h1>BRISCOLA</h1>

                    <p>
                        Strategia, intuito e un pizzico di fortuna.
                        La partita comincia da qui.
                    </p>
                </div>

                <div class="home-actions">

                    <button class="button button-primary" id="new-game-button">
                        Nuova partita
                    </button>

                    <button class="button button-secondary" id="online-game-button">
                        Gioca online
                        <span class="coming-soon">PRESTO</span>
                    </button>

                    <button class="button button-secondary" id="settings-button">
                        Impostazioni
                    </button>

                </div>

            </section>

            <footer class="home-footer">
                BRISCOLA · EDIZIONE DIGITALE
            </footer>

        </main>
    `;

    // Nuova partita contro il BOT.
    document
        .getElementById("new-game-button")
        .addEventListener("click", async () => {
            const module = await import("./game.js");
            module.renderGame();
        });

    // Multiplayer non ancora disponibile.
    document
        .getElementById("online-game-button")
        .addEventListener("click", () => {
            console.log("Multiplayer online non ancora disponibile");
        });

    // Impostazioni da sviluppare.
    document
        .getElementById("settings-button")
        .addEventListener("click", () => {
            console.log("Impostazioni");
        });
}
