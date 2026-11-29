
const app = document.getElementById("app");

/**
 * Mostra la schermata iniziale.
 */
export function renderHome() {
    app.innerHTML = `
        <main class="home-screen">

            <div class="home-background-decoration" aria-hidden="true">
                <div class="decoration-circle decoration-circle-one"></div>
                <div class="decoration-circle decoration-circle-two"></div>
            </div>

            <header class="home-header">
                <div class="home-brand">
                    <div class="brand-mark">
                        <span>B</span>
                    </div>

                    <div class="brand-text">
                        <span class="brand-name">BRISCOLA</span>
                        <span class="brand-subtitle">IL GIOCO ITALIANO</span>
                    </div>
                </div>

                <div class="home-edition">
                    EDIZIONE DIGITALE
                </div>
            </header>

            <section class="home-content">

                <div class="home-title">
                    <span class="eyebrow">
                        UN CLASSICO SENZA TEMPO
                    </span>

                    <h1>
                        La partita<br>
                        <span>comincia qui.</span>
                    </h1>

                    <p>
                        Strategia, intuito e un pizzico di fortuna.
                        Le carte sono sul tavolo.
                    </p>
                </div>

                <div class="home-card-display" aria-hidden="true">

                    <div class="decorative-card decorative-card-left">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♠</span>
                            <span class="decorative-card-detail">VII</span>
                        </div>
                    </div>

                    <div class="decorative-card decorative-card-center">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♦</span>
                            <span class="decorative-card-detail">III</span>
                        </div>
                    </div>

                    <div class="decorative-card decorative-card-right">
                        <div class="decorative-card-inner">
                            <span class="decorative-card-symbol">♣</span>
                            <span class="decorative-card-detail">A</span>
                        </div>
                    </div>

                </div>

                <div class="home-actions">

                    <button
                        class="button button-primary"
                        id="new-game-button"
                    >
                        <span>Nuova partita</span>
                        <span class="button-arrow">→</span>
                    </button>

                    <button
                        class="button button-secondary"
                        id="online-game-button"
                    >
                        <span>Gioca online</span>
                        <span class="coming-soon">PRESTO</span>
                    </button>

                    <button
                        class="button button-quiet"
                        id="settings-button"
                    >
                        Impostazioni
                    </button>

                </div>

            </section>

            <footer class="home-footer">
                <span>40 CARTE</span>
                <span class="footer-separator">•</span>
                <span>2 GIOCATORI</span>
                <span class="footer-separator">•</span>
                <span>INFINITE PARTITE</span>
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
