
import {
    createSinglePlayerGame,
    playHumanTurn
} from "../game/single-player.js";

let game = null;
let view = null;
let isAnimating = false;
let animatedCardId = null;

// Durata delle animazioni, in millisecondi.
const CARD_PLAY_DELAY = 1800;
const TRICK_RESULT_DELAY = 3000;
const TRICK_CLEAR_DELAY = 700;
const CARD_DRAW_DELAY = 1400;

const HUMAN_PLAYER = 0;
const BOT_PLAYER = 1;

function delay(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}


/**
 * Crea lo stato visivo iniziale.
 * È separato dallo stato effettivo del motore:
 * permette di animare le azioni una alla volta.
 */

function createViewState(game) {

    return {
        players: game.players.map(player => ({
            name: player.name,
            hand: [...player.hand],
            points: player.points,
            capturedCards: [...player.capturedCards]
        })),

        // IMPORTANTE:
        // conserva le carte già giocate nella presa corrente.
        // Se il computer ha iniziato la presa, la sua carta
        // deve rimanere visibile fino alla risposta umana.
        currentTrick: game.currentTrick.map(play => ({
            playerIndex: play.playerIndex,
            playerName: play.playerName,
            card: play.card
        })),

        deckCount: game.deck.length,
        trumpAvailable: game.trumpAvailable,
        message: "La partita è iniziata."
    };
}



/**
 * Avvia una nuova partita.
 */
export function renderGame() {

    game = createSinglePlayerGame();

    view = createViewState(game);

    isAnimating = false;

    renderGameScreen();
}


/**
 * Restituisce il nome leggibile di una carta.
 */
function getCardLabel(card) {

    const rank = card.label ?? card.rank ?? "?";

    const suit = card.suit
        ? card.suit.charAt(0).toUpperCase() + card.suit.slice(1)
        : "";

    return `${rank} di ${suit}`;
}



/**
 * Genera il codice HTML delle carte scoperte.
 */
function renderCard(card, extraClass = "") {

    if (!card) {
        return `<div class="card-placeholder empty-card"></div>`;
    }

    const imagePath =
        `assets/images/cards/${card.suit}/${card.rank}.png`;

    return `
        <div class="playing-card ${extraClass}">
            <img
                class="playing-card-image"
                src="${imagePath}"
                alt="${card.label} di ${card.suit}"
                draggable="false"
            >
        </div>
    `;
}


/**
 * Genera il codice HTML delle carte coperte.
 */
function renderCardBack() {

    return `
        <div class="playing-card card-back">
            <div class="card-back-design"></div>
        </div>
    `;
}


/**
 * Disegna la schermata di gioco.
 */
function renderGameScreen() {

    const app = document.getElementById("app");

    const human = view.players[HUMAN_PLAYER];
    const bot = view.players[BOT_PLAYER];

    const firstPlay = view.currentTrick[0] ?? null;
    const secondPlay = view.currentTrick[1] ?? null;

    const trumpCard = view.trumpAvailable
        ? game.trumpCard
        : null;

    app.innerHTML = `
        <main class="game-screen">

            <header class="game-header">
                <button
                    class="button button-secondary"
                    id="home-button"
                    ${isAnimating ? "disabled" : ""}
                >
                    Menu
                </button>

                <strong>BRISCOLA</strong>

                <strong>${human.points} - ${bot.points}</strong>
            </header>


            <section class="game-table">

                <div class="player-area bot-area">

                    <h2>${bot.name}</h2>

                    <p>
                        ${bot.points} punti
                        · ${bot.capturedCards.length} carte raccolte
                    </p>

                    <div class="player-hand bot-hand">
                        ${bot.hand.map(() => renderCardBack()).join("")}
                    </div>

                </div>


                <div class="game-center-area">

                    <div class="table-info">

                        <div class="deck-area">
                            <span class="table-label">MAZZO</span>

                            <div class="deck-stack">
                                ${view.deckCount > 0
                                    ? renderCardBack()
                                    : `<div class="card-placeholder empty-card"></div>`
                                }
                            </div>

                            <span class="deck-count">
                                ${view.deckCount} carte
                            </span>
                        </div>


                        <div class="trump-area">
                            <span class="table-label">BRISCOLA</span>

                            <div class="trump-card">
                                ${trumpCard
                                    ? renderCard(trumpCard)
                                    : `<div class="card-placeholder empty-card"></div>`
                                }
                            </div>
                        </div>

                    </div>


                    <div class="table-play-area">

                        <div class="played-card-slot">
                            ${firstPlay
                                ? `
                                    <div class="played-card">
                                        ${renderCard(
                                            firstPlay.card,
                                            firstPlay.card.id === animatedCardId
                                                ? "played-card-animation"
                                                : ""
                                        )}
                                        <span>${firstPlay.playerName}</span>
                                    </div>
                                `
                                : `<div class="card-placeholder empty-card"></div>`
                            }
                        </div>


                        <div class="played-card-slot">
                            ${secondPlay
                                ? `
                                    <div class="played-card">
                                        ${renderCard(
                                            secondPlay.card,
                                            secondPlay.card.id === animatedCardId
                                                ? "played-card-animation"
                                                : ""
                                        )}
                                        <span>${secondPlay.playerName}</span>
                                    </div>
                                `
                                : `<div class="card-placeholder empty-card"></div>`
                            }
                        </div>

                    </div>


                    <div class="game-message">
                        ${view.message}
                    </div>

                </div>


                <div class="player-area human-area">

                    <h2>${human.name}</h2>

                    <p>
                        ${human.points} punti
                        · ${human.capturedCards.length} carte raccolte
                    </p>

                    <div class="player-hand human-hand">

                        ${human.hand.map(card => `
                            <button
                                class="playing-card human-card"
                                data-card-id="${card.id}"
                                ${isAnimating ? "disabled" : ""}
                            >
                                <img
                                    class="playing-card-image"
                                    src="assets/images/cards/${card.suit}/${card.rank}.png"
                                    alt="${card.label} di ${card.suit}"
                                    draggable="false"
                                >
                            </button>
                        `).join("")}

                    </div>

                </div>

            </section>


            <footer class="game-footer">
                ${isAnimating
                    ? "Attendi il completamento della giocata..."
                    : "Seleziona una carta per giocare."
                }
            </footer>

        </main>
    `;


    document.getElementById("home-button").addEventListener("click", async () => {

        if (isAnimating) return;

        const module = await import("./home.js");

        module.renderHome();
    });


    document.querySelectorAll(".human-card").forEach(button => {

        button.addEventListener("click", () => {
            handleHumanMove(button.dataset.cardId);
        });

    });
}


/**
 * Gestisce la giocata del giocatore.
 */
async function handleHumanMove(cardId) {

    if (isAnimating) return;

    isAnimating = true;

    try {

        // Il motore calcola tutte le mosse.
        // L'interfaccia le mostrerà una alla volta.
        const result = playHumanTurn(
            game,
            cardId,
            HUMAN_PLAYER
        );

        await animateEvents(result.events);

        if (result.status === "finished") {

            const module = await import("./results.js");

            module.renderResults(result.gameResult);

            return;
        }

        // Allinea la schermata allo stato reale del motore.
        view = createViewState(game);

        isAnimating = false;
        animatedCardId = null;

        renderGameScreen();

    } catch (error) {

        console.error("Errore durante la giocata:", error);

        view = createViewState(game);

        isAnimating = false;

        renderGameScreen();
    }
}


/**
 * Riproduce gli eventi nell'ordine corretto.
 */
async function animateEvents(events) {

    for (const event of events) {

        if (event.type === "card-played") {

            await animateCardPlayed(event);

        } else if (event.type === "trick-completed") {

            await animateTrickCompleted(event);

        } else if (event.type === "card-drawn") {

            await animateCardDrawn(event);

        }

    }
}


/**
 * Mostra una carta giocata sul tavolo.
 */
async function animateCardPlayed(event) {

    const player = view.players[event.playerIndex];

    const cardIndex = player.hand.findIndex(
        card => card.id === event.card.id
    );

    if (cardIndex !== -1) {
        player.hand.splice(cardIndex, 1);
    }

    view.currentTrick.push({
        playerIndex: event.playerIndex,
        playerName: event.playerName,
        card: event.card
    });

    view.message = `${event.playerName} gioca ${getCardLabel(event.card)}.`;

    // Anima esclusivamente la carta appena giocata.
    animatedCardId = event.card.id;

    renderGameScreen();

    await delay(CARD_PLAY_DELAY);

    // La carta rimane sul tavolo, ma non deve più animarsi.
    animatedCardId = null;
}


/**
 * Mostra la presa completata.
 */
async function animateTrickCompleted(event) {

    const winner = view.players[event.winnerIndex];

    winner.points += event.points;

    winner.capturedCards.push(...event.cards);

    view.message =
        `${event.winnerName} vince la presa e raccoglie ${event.points} punti.`;

    renderGameScreen();

    // Le due carte rimangono visibili prima di essere raccolte.
    await delay(TRICK_RESULT_DELAY);

    view.currentTrick = [];

    renderGameScreen();

    await delay(TRICK_CLEAR_DELAY);
}


/**
 * Mostra la pesca di una carta.
 */
async function animateCardDrawn(event) {

    const player = view.players[event.playerIndex];

    player.hand.push(event.card);

    if (event.isTrump) {

        view.trumpAvailable = false;

        view.message =
            `${event.playerName} pesca l'ultima briscola dal tavolo.`;

    } else {

        view.deckCount--;

        view.message =
            `${event.playerName} pesca una carta dal mazzo.`;
    }

    renderGameScreen();

    await delay(CARD_DRAW_DELAY);
}
